# Publica una copia limpia de main en el escaparate de la fundación.
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2.0

function Invoke-PublicacionComando {
    param([string]$Programa, [string[]]$Argumentos, [switch]$PermitirError)
    $ejecutable = (Get-Command $Programa -CommandType Application -ErrorAction Stop).Source
    $preferenciaAnterior = $ErrorActionPreference
    try {
        $ErrorActionPreference = 'Continue'
        $salida = @(& $ejecutable @Argumentos 2>&1)
        $codigo = $LASTEXITCODE
    } finally {
        $ErrorActionPreference = $preferenciaAnterior
    }
    $texto = ($salida | ForEach-Object { $_.ToString() }) -join [Environment]::NewLine
    if ($codigo -ne 0 -and -not $PermitirError) {
        throw "$Programa terminó con código ${codigo}: $texto"
    }
    [pscustomobject]@{ Codigo = $codigo; Texto = $texto }
}

function Assert-PublicacionTemporal {
    param([string]$Ruta, [string]$Taller)
    $completa = [IO.Path]::GetFullPath($Ruta).TrimEnd([char[]]'\/')
    $temporal = [IO.Path]::GetFullPath($env:TEMP).TrimEnd([char[]]'\/') + [IO.Path]::DirectorySeparatorChar
    $raizTaller = [IO.Path]::GetFullPath($Taller).TrimEnd([char[]]'\/')
    if (-not $completa.StartsWith($temporal, [StringComparison]::OrdinalIgnoreCase) -or
        -not ([IO.Path]::GetFileName($completa)).StartsWith('publicacion-siete-hilos', [StringComparison]::Ordinal) -or
        $completa.Equals($raizTaller, [StringComparison]::OrdinalIgnoreCase) -or
        $completa.StartsWith($raizTaller + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
        throw 'La carpeta de publicación debe estar en TEMP y fuera del taller.'
    }
    if (Test-Path -LiteralPath $completa) {
        if ((Get-Item -LiteralPath $completa -Force).Attributes -band [IO.FileAttributes]::ReparsePoint) {
            throw 'La carpeta temporal no puede ser un enlace.'
        }
    }
    $completa
}

function Get-PublicacionRutaRelativa {
    param([string]$Raiz, [string]$Archivo)
    $prefijo = [IO.Path]::GetFullPath($Raiz).TrimEnd([char[]]'\/') + [IO.Path]::DirectorySeparatorChar
    $completa = [IO.Path]::GetFullPath($Archivo)
    if (-not $completa.StartsWith($prefijo, [StringComparison]::OrdinalIgnoreCase)) {
        throw 'Se encontró una ruta fuera de la copia.'
    }
    $completa.Substring($prefijo.Length).Replace('\', '/')
}

function New-PublicacionCopia {
    param([string]$Taller, [string]$Copia)
    $Copia = Assert-PublicacionTemporal -Ruta $Copia -Taller $Taller
    if (-not (Test-Path -LiteralPath $Copia -PathType Container) -or @(Get-ChildItem -LiteralPath $Copia -Force).Count -ne 0) {
        throw 'La carpeta de destino debe existir y estar vacía.'
    }
    $fuente = (Invoke-PublicacionComando git @('-C', $Taller, 'rev-parse', '--verify', 'refs/heads/main')).Texto.Trim()
    $archivo = Join-Path $Copia 'fuente.zip'
    $null = Invoke-PublicacionComando git @('-C', $Taller, 'archive', '--format=zip', "--output=$archivo", 'refs/heads/main', '--', 'index.html', 'css', 'js', 'assets')
    Expand-Archive -LiteralPath $archivo -DestinationPath $Copia -Force
    Remove-Item -LiteralPath $archivo -Force

    # Solo se conservan assets mencionados por la página o por su código.
    $codigo = @((Join-Path $Copia 'index.html'))
    foreach ($carpeta in @('css', 'js')) {
        $codigo += @(Get-ChildItem -LiteralPath (Join-Path $Copia $carpeta) -File -Recurse -Force |
            Where-Object { $_.Extension -in @('.css', '.js') } | ForEach-Object { $_.FullName })
    }
    $referencias = ($codigo | ForEach-Object { [IO.File]::ReadAllText($_, [Text.Encoding]::UTF8) }) -join "`n"
    $quitados = @()
    $assets = Join-Path $Copia 'assets'
    foreach ($fichero in @(Get-ChildItem -LiteralPath $assets -File -Recurse -Force)) {
        $relativa = Get-PublicacionRutaRelativa -Raiz $Copia -Archivo $fichero.FullName
        if ($referencias.IndexOf($relativa, [StringComparison]::Ordinal) -lt 0 -and
            $referencias.IndexOf($fichero.Name, [StringComparison]::Ordinal) -lt 0) {
            $quitados += $relativa
            Remove-Item -LiteralPath $fichero.FullName -Force
        }
    }
    foreach ($carpeta in @(Get-ChildItem -LiteralPath $assets -Directory -Recurse -Force | Sort-Object { $_.FullName.Length } -Descending)) {
        $null = Get-PublicacionRutaRelativa -Raiz $Copia -Archivo $carpeta.FullName
        if (@(Get-ChildItem -LiteralPath $carpeta.FullName -Force).Count -eq 0) {
            Remove-Item -LiteralPath $carpeta.FullName -Force
        }
    }
    $utf8 = New-Object Text.UTF8Encoding($false)
    [IO.File]::WriteAllText((Join-Path $Copia 'README.md'), 'Web de la Fundación Siete Hilos. Proyecto universitario ficticio; Derma VII no es un medicamento real.', $utf8)
    [IO.File]::WriteAllBytes((Join-Path $Copia '.nojekyll'), [byte[]]@())

    # PROGRESS distingue el documento interno de la API progress de la animación.
    $patron = '(?i:jvicente|manch|C:[\\/]|Users|orca|codex|claude|AppData|scratchpad|localhost|192\.168|PROGRESS\.md|PLAN\.md|revisión)|\bPROGRESS\b'
    $rastros = @()
    $textos = @(Get-ChildItem -LiteralPath $Copia -File -Recurse -Force | Where-Object { $_.Extension -in @('.html', '.css', '.js', '.md', '.svg') })
    foreach ($fichero in $textos) {
        $numero = 0
        foreach ($linea in [IO.File]::ReadAllLines($fichero.FullName, [Text.Encoding]::UTF8)) {
            $numero++
            if ([regex]::IsMatch($linea, $patron)) {
                $relativa = Get-PublicacionRutaRelativa -Raiz $Copia -Archivo $fichero.FullName
                $rastros += "${relativa}:${numero}: $linea"
            }
        }
    }
    if ($rastros.Count -gt 0) { throw ("La copia contiene rastros y no se publicará:`n" + ($rastros -join "`n")) }
    Write-Host ("Fuente: main ($fuente). Assets retirados: " + $quitados.Count)
    foreach ($relativa in $quitados) { Write-Host "  Sin referencia: $relativa" }
    Write-Host ("Control de rastros: limpio (" + $textos.Count + ' archivos de texto).')
    [pscustomobject]@{ Fuente = $fuente; Quitados = $quitados; Textos = $textos.Count }
}

function New-PublicacionCommit {
    param([string]$Copia)
    $null = Invoke-PublicacionComando git @('-C', $Copia, 'init', '-b', 'main')
    $null = Invoke-PublicacionComando git @('-C', $Copia, 'add', '--all')
    $variables = @('GIT_AUTHOR_NAME', 'GIT_AUTHOR_EMAIL', 'GIT_COMMITTER_NAME', 'GIT_COMMITTER_EMAIL')
    $anteriores = @{}
    foreach ($nombre in $variables) { $anteriores[$nombre] = [Environment]::GetEnvironmentVariable($nombre, 'Process') }
    try {
        $env:GIT_AUTHOR_NAME = 'Fundación Siete Hilos'
        $env:GIT_COMMITTER_NAME = 'Fundación Siete Hilos'
        $env:GIT_AUTHOR_EMAIL = 'info.fundacionsietehilos@gmail.com'
        $env:GIT_COMMITTER_EMAIL = 'info.fundacionsietehilos@gmail.com'
        $null = Invoke-PublicacionComando git @('-C', $Copia, 'commit', '--no-gpg-sign', '-m', 'Web de la Fundación Siete Hilos')
    } finally {
        foreach ($nombre in $variables) { [Environment]::SetEnvironmentVariable($nombre, $anteriores[$nombre], 'Process') }
    }
    if ((Invoke-PublicacionComando git @('-C', $Copia, 'rev-list', '--count', 'main')).Texto.Trim() -ne '1') {
        throw 'La copia debe tener exactamente un commit.'
    }
    (Invoke-PublicacionComando git @('-C', $Copia, 'rev-parse', 'main')).Texto.Trim()
}

function Initialize-PublicacionEscaparate {
    $consulta = Invoke-PublicacionComando gh @('api', 'repos/fundacion-siete-hilos/fundacion-siete-hilos.github.io') -PermitirError
    if ($consulta.Codigo -ne 0) {
        if ($consulta.Texto -notmatch '404') { throw $consulta.Texto }
        $creacion = Invoke-PublicacionComando gh @('repo', 'create', 'fundacion-siete-hilos/fundacion-siete-hilos.github.io', '--public', '--description', 'Fundación Siete Hilos · proyecto universitario')
        Write-Host $creacion.Texto
    }
}

function Initialize-PublicacionPages {
    $consulta = Invoke-PublicacionComando gh @('api', 'repos/fundacion-siete-hilos/fundacion-siete-hilos.github.io/pages') -PermitirError
    if ($consulta.Codigo -ne 0) {
        if ($consulta.Texto -notmatch '404') { throw $consulta.Texto }
        $null = Invoke-PublicacionComando gh @('api', '-X', 'POST', 'repos/fundacion-siete-hilos/fundacion-siete-hilos.github.io/pages', '-f', 'source[branch]=main', '-f', 'source[path]=/')
    }
}

function Wait-PublicacionPages {
    param([string]$Commit)
    $inicio = [DateTime]::UtcNow
    $forzado = $false
    $ultimo = ''
    while (([DateTime]::UtcNow - $inicio).TotalSeconds -lt 600) {
        $consulta = Invoke-PublicacionComando gh @('api', 'repos/fundacion-siete-hilos/fundacion-siete-hilos.github.io/pages/builds/latest') -PermitirError
        if ($consulta.Codigo -eq 0) {
            $build = $consulta.Texto | ConvertFrom-Json
            $estado = 'Pages: ' + $build.status + ' (' + $build.commit + ')'
            if ($estado -ne $ultimo) { Write-Host $estado; $ultimo = $estado }
            if ($build.commit -eq $Commit -and $build.status -eq 'built') { return }
            if ($build.commit -eq $Commit -and $build.status -eq 'errored') { throw ('Falló Pages: ' + $build.error.message) }
        }
        if (-not $forzado -and ([DateTime]::UtcNow - $inicio).TotalSeconds -ge 30 -and
            ($consulta.Codigo -ne 0 -or $build.commit -ne $Commit)) {
            $peticion = Invoke-PublicacionComando gh @('api', '-X', 'POST', 'repos/fundacion-siete-hilos/fundacion-siete-hilos.github.io/pages/builds') -PermitirError
            if ($peticion.Codigo -ne 0 -and $peticion.Texto -notmatch '409') { throw $peticion.Texto }
            $forzado = $true
        }
        Start-Sleep -Seconds 5
    }
    throw 'Pages no terminó la publicación en diez minutos.'
}

function Test-PublicacionWeb {
    param([string]$Copia, [string]$Commit)
    $url = 'https://fundacion-siete-hilos.github.io/'
    $inicio = [DateTime]::UtcNow
    while ($true) {
        try {
            $respuesta = Invoke-WebRequest -UseBasicParsing -Uri ($url + '?v=' + $Commit) -TimeoutSec 30
            if ($respuesta.StatusCode -ne 200) { throw 'La portada no responde 200.' }
            break
        } catch {
            if (([DateTime]::UtcNow - $inicio).TotalSeconds -ge 120) { throw }
            Start-Sleep -Seconds 5
        }
    }
    $archivos = @((Get-Item -LiteralPath (Join-Path $Copia 'index.html')))
    foreach ($carpeta in @('css', 'js', 'assets')) { $archivos += @(Get-ChildItem -LiteralPath (Join-Path $Copia $carpeta) -File -Recurse -Force) }
    foreach ($fichero in $archivos) {
        $relativa = Get-PublicacionRutaRelativa -Raiz $Copia -Archivo $fichero.FullName
        $rutaUrl = (@($relativa.Split('/') | ForEach-Object { [Uri]::EscapeDataString($_) })) -join '/'
        $recurso = Invoke-WebRequest -UseBasicParsing -Uri ($url + $rutaUrl + '?v=' + $Commit) -TimeoutSec 30
        if ($recurso.StatusCode -ne 200) { throw "Recurso no disponible: $relativa" }
    }
    Write-Host ("Web: HTTP 200; " + $archivos.Count + ' archivos comprobados sin 404.')
}

# Permite preparar la primera copia con las mismas comprobaciones.
if ($MyInvocation.InvocationName -eq '.') { return }

$taller = $PSScriptRoot
$copia = $null
$creada = $false
try {
    $main = (Invoke-PublicacionComando git @('-C', $taller, 'rev-parse', '--verify', 'refs/heads/main')).Texto.Trim()
    $remoto = Invoke-PublicacionComando git @('-C', $taller, 'rev-parse', '--verify', 'refs/remotes/origin/main') -PermitirError
    if ($remoto.Codigo -ne 0 -or $main -ne $remoto.Texto.Trim()) {
        Write-Warning 'main local difiere de origin/main; se publicará main local, incluidos sus commits aún sin subir.'
    }
    $copia = Assert-PublicacionTemporal -Ruta (Join-Path $env:TEMP ('publicacion-siete-hilos-' + [Guid]::NewGuid().ToString('N'))) -Taller $taller
    $null = New-Item -ItemType Directory -Path $copia
    $creada = $true
    $datos = New-PublicacionCopia -Taller $taller -Copia $copia
    $commit = New-PublicacionCommit -Copia $copia
    Write-Host "Commit público: $commit"
    Initialize-PublicacionEscaparate
    # El único destino de force push es este escaparate, nunca el taller.
    $envio = Invoke-PublicacionComando git @('-C', $copia, 'push', '--force', 'https://github.com/fundacion-siete-hilos/fundacion-siete-hilos.github.io.git', 'refs/heads/main:refs/heads/main')
    Write-Host $envio.Texto
    Initialize-PublicacionPages
    Wait-PublicacionPages -Commit $commit
    Test-PublicacionWeb -Copia $copia -Commit $commit
} finally {
    if ($creada -and $copia -and (Test-Path -LiteralPath $copia)) {
        $validada = Assert-PublicacionTemporal -Ruta $copia -Taller $taller
        Remove-Item -LiteralPath $validada -Recurse -Force
        Write-Host 'Carpeta temporal eliminada.'
    }
    Write-Host 'https://fundacion-siete-hilos.github.io/'
}
