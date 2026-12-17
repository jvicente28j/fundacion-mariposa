# PROGRESS — estado del trabajo

> Los agentes actualizan este archivo en cada commit relevante. El plan completo está en `PLAN.md`.

## Estado actual (17/12/2026)
- Web publicada: **https://fundacion-siete-hilos.github.io/** (GitHub Pages del repo escaparate de la organización). El usuario revisa en la web publicada.
- Taller: este repositorio (jvicente28j/fundacion-mariposa, público, sin GitHub Pages). Aquí se trabaja con todo el historial.
- Escaparate: fundacion-siete-hilos/fundacion-siete-hilos.github.io. Copia limpia de la web (index.html, css/, js/ y las imágenes usadas, README neutro y .nojekyll) con UN único commit firmado como «Fundación Siete Hilos» <info.fundacionsietehilos@gmail.com>, sin historial. Solo lo rellena `publicar.ps1`.
- Para publicar cambios: push a `main` del taller y después `.publicar.ps1` desde esta carpeta.
- Siguiente paso exacto: ninguno; esperar indicaciones del usuario. Las ramas de trabajo nuevas salen de `main` con upstream propio y nunca se fusionan sin su aprobación.
- Pendiente: nada.
- [x] Migración a la organización (Pista B) hecha el 17/12/2026 sin tocar la configuración del usuario (sesión de gh, git config global, remotos y config de esta carpeta intactos):
  - Acceso: `gh api user/orgs` muestra fundacion-siete-hilos.
  - Limpieza del taller: en index.html, css/ y js/ no había comentarios con rastros personales ni internos (nada que quitar). Las imágenes llevan credenciales de contenido C2PA firmadas por Anthropic (procedencia «hecho con Claude», sin datos personales); se conservan a propósito.
  - Copia limpia (Codex): quitados por no tener referencia placeholders/cuidados-principal.svg, derma-aplicacion.svg, derma-como-actua.svg, teo-principal.svg, cajas/caja-frontal-ejemplo.svg, caja-3d-ejemplo.svg, leo/.gitkeep y mascota/capas/cuerpo.png. Grep de rastros limpio. 22 archivos.
  - Escaparate creado y publicado (commit 15ec1d7, generado por la prueba real de publicar.ps1). Revisado por Claude: 1 commit, autor y committer solo «Fundación Siete Hilos», sin archivos sobrantes ni rastros. Web nueva comprobada por Claude (390 y 1366) y por Codex (390, 768 y 1366): GSAP, ScrollTrigger, MotionPathPlugin y Swiper cargan, sin 404 ni peticiones fallidas, consola limpia, mascota, slider, pestañas, anclas, visor, carrusel de Leo y enlaces del pie correctos, axe sin infracciones (21 auditorías de Codex), contenido idéntico a main 239e42e.
  - publicar.ps1 (Codex, revisado por Claude): copia limpia desde main en %TEMP%, mismo filtrado y control de rastros (se para si encuentra algo), commit único con variables de entorno solo durante el commit, `--no-gpg-sign` para que nunca lleve una firma personal, push --force SOLO al escaparate, espera a Pages, comprueba los archivos sin 404, borra la carpeta temporal e imprime la URL. Avisa si main local no coincide con origin/main.
  - URL vieja desactivada: `gh api -X DELETE repos/jvicente28j/fundacion-mariposa/pages`; https://jvicente28j.github.io/fundacion-mariposa/ responde 404. El taller sigue público y no se ha borrado nada.
- [x] Imágenes de Descubre definitivas: el usuario sustituyó las tres (mismos nombres, 1600 × ~1455 px, .webp de 129–142 KB); la 3, «Nuestro equipo», ya no es provisional. Su alt nuevo se copió EXACTO de docs/textos-descubre.md a contenido.js, y se quitaron las menciones a «provisional» del comentario de contenido.js, README y PLAN. Ya no queda ninguna imagen provisional en la web. Comprobado por Claude a 390 (DPR 3) y 1366 px: imágenes enteras, con su proporción y nítidas, altura del marco estable al cambiar de slide (326 y 464 px), axe sin fallos y consola limpia. Revisado por Codex a 390, 768 y 1366 px: naturalWidth 1600 en las tres, 78/78 comparaciones exactas con el documento, nueve auditorías axe sin infracciones, consola limpia y sin desbordes.
- [x] LinkedIn ya no está pendiente: la caja del pie enlaza a https://www.linkedin.com/in/derma-vii-258235456/ (pestaña nueva, rel="noopener") con «Derma VII» como texto secundario y el mismo estilo que Instagram y Correo. Cambio directo en `main` (solo js/contenido.js; la regla .red--pronto de styles.css se queda para futuras redes sin url, pero ya no se aplica). Revisado por Codex a 390, 768 y 1366 px: URL exacta, target _blank y rel noopener, tres cajas con el mismo estilo computado (fondo, sin borde, 84 px de alto, padding 18 × 20), consola limpia, axe sin fallos y sin desbordes.
- [x] Servidor local parado: el `npx serve -l tcp://0.0.0.0:8000` que lanzó Claude (node PID 13100 y su cmd PID 14232) se detuvo por su id; el puerto 8000 queda libre. Para volver a probar en local: `npx serve -l 8000 .`

## Contenido real de los paneles, Leo y contacto (rama contenido-paneles)
> **Aprobado por el usuario y llevado a `main` (3219aea).** La rama `contenido-paneles` se conserva.

- Siguiente paso exacto: ver «Estado actual».
- Merge: fast-forward sin force push (`git push origin contenido-paneles:main`, ec4d037 → 3219aea). GitHub Pages publicó 3219aea y se comprobó a 390 y 1366 px: pestaña y ancla #leo, menú, galería de Leo (carrusel en móvil y 2 × 2 en escritorio), lista 1–7, 4 preguntas, visor (abre y se cierra con Esc, el foco vuelve al botón), enlaces del pie, Descubre con los textos v2, sin «Teo», sin desbordes, sin peticiones fallidas y consola limpia.
- Antes, «Descubre» (aprobado por el usuario) se llevó a `main` con un fast-forward sin force push (`git push origin contenido-descubre:main`, 98ee8c1 → ec4d037). GitHub Pages publicó ec4d037. La rama `contenido-descubre` se conserva.

- [x] Textos, imágenes y alt de docs/textos-paneles.md volcados EXACTOS a contenido.js (Codex: comparación carácter a carácter 123/123 OK)
- [x] Teo → Leo (12 años) en toda la web: tarjeta, botón, menú, bienvenida, id y ancla `#leo`, aria-label de la sección, README y PLAN. `git mv` de assets/img/teo → assets/img/leo y teo-N → leo-N (Codex). grep sin «Teo» salvo en PROGRESS.md, docs/textos-paneles.md (historial) y el placeholder sin uso teo-principal.svg
- [x] A) Cuidados: infografía de 7 viñetas + lista numerada 1–7 (número en círculo turquesa oscuro); al lado en escritorio y debajo en móvil. Visor `<dialog>` al pulsar la infografía: Esc, botón «Cerrar» visible, clic fuera, foco atrapado y de vuelta a la imagen; en móvil se ve a toda la altura con desplazamiento lateral; sin animación con movimiento reducido
- [x] B) Derma VII: imagen de los envases, entradilla nueva y 4 preguntas en tarjetas (2 × 2 desde 700 px, apiladas en móvil) con el título en magenta oscuro; sin galería antigua
- [x] C) Leo: titular «La historia de Leo» y 4 imágenes en orden; cuadrícula 2 × 2 desde 700 px y carrusel Swiper en móvil (puntos y deslizamiento, sin autoplay); nunca más grandes que su tamaño real
- [x] D) Pie: Instagram enlazado (pestaña nueva, rel="noopener", aviso para lectores de pantalla), LinkedIn «Próximamente» sin enlace y correo mailto:info.fundacionsietehilos@gmail.com
- [x] E) Placeholders sin uso (no se borran todavía): placeholders/cuidados-principal.svg, derma-como-actua.svg, derma-aplicacion.svg, teo-principal.svg, cajas/caja-frontal-ejemplo.svg y cajas/caja-3d-ejemplo.svg
- [x] Comprobado por Claude a 390, 768 y 1366 px (normal y movimiento reducido): ancla #leo desde el menú, pestañas con flechas, visor (Enter, Esc, botón, clic fuera, clic en la imagen no cierra, foco), carrusel con deslizamiento y puntos, axe sin fallos en los tres paneles, consola limpia, sin desbordes; sin CDN de Swiper la galería queda en fila con scroll horizontal en móvil y 2 × 2 en escritorio
- [x] Revisión cruzada (Codex revisa lo de Claude y Claude lo de Codex)
- Revisado por Codex (parte de Claude): OK a 390, 768 y 1366 px: 115/115 textos del DOM idénticos al documento, 12 auditorías axe sin infracciones, pestañas con teclado, ancla #leo (menú y URL), visor, galería con toque, puntos y cambio de ancho en caliente, contactos, seis fallbacks sin JS o CSS de Swiper, movimiento reducido, Descubre y mascota sin regresiones, consola limpia y sin desbordes. Arreglos: el marco del visor es enfocable y se recorre con las flechas (Tab alterna entre él y «Cerrar», con contorno de foco interior); si falta el CSS de Swiper, la galería se queda en su forma nativa con scroll.
- Revisado por Claude (parte de Codex): OK. Comparación independiente sobre la página cargada: 37/37 (alt y src de las 6 imágenes, lista 1–7, entradilla y 4 preguntas, tarjeta, botón y titular de Leo, sin entradilla ni puntos sobrantes). Menú con «Conoce a Leo» → #leo, sin «Teo» en la página, intro, Descubre y mascota sin cambios en contenido.js, renombrado de imágenes correcto.
- [x] Ajustes del usuario: (1) Cuidados en escritorio con infografía al 55 % / lista al 45 %, alineada arriba y sticky bajo la cabecera; (2) botón «Ampliar imagen» debajo de la infografía, a la derecha, sin tapar ninguna viñeta (la imagen se sigue pudiendo pulsar; el foco vuelve al botón); (3) el correo del pie solo se parte tras la @ (<wbr>); cabe en una línea a 390, 768 y 1366 px y a 1024 px se parte tras la @
- [x] Revisión de Codex de los ajustes: OK a 390, 768, 1024 y 1366 px (infografía y botón sin tapar viñetas, sticky a 92 px dentro del panel, visor con Tab/Enter/Espacio/Esc y foco de vuelta al botón, clic en la imagen, movimiento reducido, correo solo partido tras la @, Instagram intacto, ocho auditorías axe sin infracciones, consola limpia, sin desbordes). Sin cambios.

### Decisiones contenido-paneles
- Estructura acordada en contenido.js: cada panel usa solo los bloques que tenga (`titular`, `entradilla`, `imagen`, `lista`, `preguntas`, `galeria`). Cuidados: `lista` de 7 cadenas sin número; Derma VII: `preguntas` [{ titulo, texto }]; Leo: `galeria` sin imagen principal. Contacto: `url: ""` = caja sin enlace.
- Solo se amplía la imagen del panel que tiene lista numerada (la infografía). El visor es un `<dialog>` nativo creado por main.js.
- La galería de Leo es carrusel por debajo de 700 px (no solo por debajo de 960): de 700 a 959 px caben ya dos imágenes por fila sin ampliarlas. Se usa el módulo a11y de Swiper con textos en español («Imagen 2 de 4», «Ir a la imagen 3»).
- Las 4 imágenes de Leo se cargan sin lazy (pesan ~150 KB en total) para que el carrusel no muestre huecos al deslizar.

## Contenido real de «Descubre» y nombre nuevo (rama contenido-descubre)
> **Aprobado por el usuario y llevado a `main` (ec4d037).** La rama `contenido-descubre` se conserva. Textos v2 de los slides 1 y 2 incluidos.

- Antes, la animación v2 (aprobada por el usuario) se llevó a `main` con un fast-forward sin force push (`git push origin animacion-v2:main`, f40a268 → 98ee8c1). GitHub Pages publicó 98ee8c1 y se comprobó sin errores a 390 y 1366 px (rizo de una sola vuelta, Fase 2 intacta). La rama `animacion-v2` se conserva.

- [x] A) Nombre «Fundación Siete Hilos» en toda la web (Codex: contenido.js, README.md, PLAN.md y las cajas SVG; Claude: index.html y comentario de styles.css). Instagram y correo de ejemplo: fundacionsietehilos. Comprobado con grep: no queda «Fundación Mariposa» ni «fundacionmariposa» fuera de PROGRESS.md y docs/. El repo y su URL siguen llamándose fundacion-mariposa.
- [x] B) Intro: frase pequeña nueva (el titular se mantiene)
- [x] Textos de docs/textos-descubre.md volcados EXACTOS a contenido.js (Codex: comparación carácter a carácter 38/38 OK)
- [x] C) Slider de contenido: 3 slides con imagen, título y párrafos; fundido cruzado de la imagen (600 ms) y del texto (sale en 200 ms, entra en 300 ms); sin autoplay ni botón de pausa; flechas, puntos, deslizar y teclado
- [x] Escritorio: bloques de texto apilados en la misma celda del grid (la columna mide lo que el más largo) e imagen sticky bajo la cabecera. Móvil: imagen arriba, texto debajo y altura animada al cambiar
- [x] Accesibilidad: anuncio aria-live con «Slide n de 3: título», flechas y puntos con nombre propio, bloques ocultos con inert y aria-hidden; axe sin fallos
- [x] Revisión cruzada (Codex revisa lo de Claude y Claude lo de Codex)
- Revisado por Codex (parte de Claude): OK a 390, 768 y 1366 px con flechas, puntos, teclado, toque emulado, cambios rápidos, proporciones, sticky, altura en móvil, árbol AX, Tab, aria-live, modo reducido, seis fallbacks sin JS o CSS de Swiper, menú, anclas, pestañas, aparición del contenido y vuelo de la mascota. Nueve auditorías axe sin infracciones, consola limpia y sin desbordes. CPU x4: vuelo 0/1009 y 0/999 (móvil y tablet), un pico aislado 1/972 en escritorio y luego 0/1009; slider sin fotogramas de más de 50 ms con caché caliente. Arreglos de Codex en main.js: al pulsar muy deprisa va al último slide elegido (antes reproducía la cola de cambios), conservando la altura animada; las imágenes inactivas también llevan inert y aria-hidden; anuncio inicial del slide 1; al activar reducir movimiento se cancelan de inmediato las transiciones de texto, altura y Swiper.
- Revisado por Claude (parte de Codex): OK. Comparación independiente sobre la página renderizada: 27/27 textos idénticos a docs/textos-descubre.md (frase de la intro, 3 títulos, 17 párrafos y 3 alt). Nombre correcto en cabecera, title, © y contactos (@fundacionsietehilos, hola@fundacionsietehilos.example); cajas SVG válidas con el nombre nuevo; grep sin restos. Arreglo: PLAN.md decía «texto sticky» y lo sticky es la imagen; corregido.

### Decisiones contenido-descubre
- Estructura acordada en contenido.js: descubre.slides = [{ titulo, parrafos: [], imagen: { src, alt } }]. Desaparecen descubre.titulo, descubre.parrafos y las diapositivas de ejemplo; se borran los SVG que ya no se usan (placeholders/slide-capas-piel, slide-teo y slide-fundacion, generados por el agente).
- Slider sin el módulo a11y de Swiper. Los nombres accesibles los pone main.js en español y con el título: puntos como <button> («Slide 2 de 3: …», con aria-current en el activo) y flechas que dicen a dónde llevan («Siguiente. Slide 3 de 3: Nuestro equipo»). Sin bucle: en los extremos la flecha correspondiente queda desactivada.
- Las imágenes no llevan width ni height (la 3 es provisional y puede cambiar de tamaño) y se muestran enteras, con su proporción.
- La transición del texto usa la Web Animations API (solo opacity y transform). En móvil la altura de la caja se anima de un bloque al otro (300 ms), como pidió el usuario: es la única animación que no es transform ni opacity. Los cambios se encadenan si se pulsa muy deprisa.
- Si se cambia de slide estando más abajo de donde empieza el texto (escritorio con la imagen sticky), la página sube suavemente al principio del texto nuevo.
- Sin Swiper (CDN caído): imágenes en fila con scroll horizontal y los tres textos uno tras otro.
- Los puntos van debajo de la imagen, fuera del recuadro, como botones de 44 × 44 px.

## Animación v2 (rama animacion-v2)
> **Aprobada por el usuario y llevada a `main` (98ee8c1).** La rama `animacion-v2` se conserva. GitHub Pages sigue publicando `main`; la rama se revisa en local con `npx serve`.

- Siguiente paso exacto: el usuario revisa el rizo en local o en el móvil y decide si se fusiona con main. NO hacer merge sin su aprobación.

### Pista A · Animación v2
- [x] Rama animacion-v2 creada con upstream propio; capas de la mascota añadidas (assets/img/mascota/capas/)
- [x] Mascota en capas con aleteo real (scaleX por ala, velocidad según el scroll)
- [x] Vuelo con MotionPathPlugin, scrub suavizado, balanceo e inclinación; aterriza la misma mascota y queda aleteando en reposo
- [x] Fundido de la pose de baile a la mascota en capas al empezar el scroll
- [x] Móvil: el recorrido no tapa el titular; titular y frase se desvanecen al despegar
- [x] Estela de puntos SVG (extra)
- [x] js/scroll-suave.js (Lenis) valorado por Codex: descartado, no se crea el archivo
- [x] Reduced-motion, fallback sin GSAP y sin desbordes revisados
- [x] Rendimiento con CPU x4 (Codex): fotogramas de más de 50 ms durante un scroll continuo de ida y vuelta: 1/994 (390 px), 3/961 (768 px) y 0/1005 (1366 px), similar a la versión anterior (1/996 y 1/993); P95 de 7,1 ms. Sin tirones atribuibles a la estela (comparado con y sin ella).
- [x] Revisión cruzada por Codex (390, 768, 1366 px)
- Revisado por Codex: OK en fundido, aleteo según la velocidad, curva, balanceo, escala continua, aterrizaje con la misma mascota, reversión, titular en móvil, teclado, anclas, modo reducido (inicial y al cambiarlo), fallback sin GSAP/MotionPath, sin desbordes y consola limpia. Fallo arreglado: la estela iba hasta 41–52 px por detrás o por delante de la mascota porque no usaba la misma aceleración (sine.inOut) que el vuelo; ahora va a 1–3 px. Además, la caché de la estela se reinicia al redimensionar.

### Ajustes de la animación v2 (12/12/2026)
- [x] Estela de puntos eliminada (SVG y lógica)
- [x] Intro con la mascota en capas (alas + cuerpo-sin-sombra.png) de pie sobre sombra.png; pose-baile.png ya no se usa en la intro
- [x] Reposo: aleteo lento de poca amplitud y respiración del cuerpo (scaleY ±1,5 %)
- [x] Despegue por tiempo (~0,7 s) en tres tiempos al empezar el scroll; aterrizaje amortiguado al volver arriba; la sombra se encoge y vuelve
- [x] Rizo vertical de 360° antes de aterrizar (boca abajo arriba), dentro de pantalla a 390 px
- [x] Recorrido más corto (0,6 × alto de la intro): Descubre sube mientras vuela
- [x] Revisión cruzada por Codex
- Revisado por Codex (a8ed464): OK a 390, 768 y 1366 px en rizo, escala, alas, sombra, vuelta arriba, teclado, anclas, modo reducido y fallbacks; sin errores ni desbordes; CPU x4 0/1009 fotogramas lentos en los tres tamaños (igual que antes). Arreglos: (1, Codex) si el scroll vuelve a bajar mientras termina el amortiguado, la mascota despega otra vez (antes podía quedarse la sombra visible con la mascota en la cabecera). (2, Claude, a partir de su aviso) con un scroll muy rápido el vuelo avanzaba mientras la mascota seguía agachada; ahora el vuelo se retiene durante el despegue y se suelta desde el impulso (0,3 s), alcanzando al scroll en 0,9 s.

### Ajuste del rizo (12/12/2026)
- [x] Una sola vuelta, lenta y clara: reparto a mano del avance (subida 25 %, rizo 45 %, planeo 30 %) con sine.inOut dentro de cada tramo; el giro (−360°) usa el mismo avance que la posición en el círculo
- [x] Ninguna otra rotación se suma: balanceo e inclinación a 0 en una ventana suave alrededor del rizo (del 20 % al 75 % del avance)
- [x] Vuelo más largo: 0,8 × alto de la intro (antes 0,6); Descubre sigue subiendo durante el vuelo
- [x] Aleteo en el rizo: como mucho +15 % (antes +35 %)
- [x] Revisión cruzada por Codex (fotogramas cada 30 px, 390 y 1366 px, consola, reduced-motion, CPU x4)
- Revisado por Codex: OK. Una vuelta monótona de 0 a −360° (móvil −6, −32, −74, −128, −187, −246, −298, −336, −357; escritorio hasta −360) con el hijo a 0°, con rueda normal y rápida en los dos sentidos. Aterrizaje suave, Descubre sube durante el vuelo, modo reducido correcto, sin desbordes y consola limpia. CPU x4: 0/1009 fotogramas lentos en ambos anchos (P95 7,1 ms). Arreglos de Codex: la ventana sin inclinación cubre el rizo entero (25–70 %) y se anula también la inclinación residual de la suavización (llegaba a 7,6° dentro del rizo); el titular y la frase se desvanecen en el primer 15 % (antes, 20 %) para evitar un solapamiento fugaz en escritorio.

### Pista B · URL pública en la organización
- Aplazada por el usuario (12/12/2026): no se transfiere ni se renombra el repositorio por ahora. El nombre de la organización venía como NOMBRE_ORG y gh no mostraba ninguna organización.

### Decisiones animación v2
- Lenis descartado (Codex): el scroll nativo más el scrub de 1,2 ya suavizan el vuelo, y otra inercia obligaría a coordinar anclas, hash, teclado y scroll anidado sin una mejora clara.
- Estructura: .mascota-voladora (fijo: x, y, escala) > .mascota-voladora__balanceo (balanceo e inclinación) > pose de baile + .mascota-capas (ala izquierda, ala derecha, cuerpo). Cada transform va en un elemento distinto para que no se pisen.
- Recorrido: MotionPathPlugin mueve un punto en coordenadas normalizadas (0,0 = mascota de la intro; 1,1 = hueco de la cabecera) y render() lo pasa a píxeles. Así la curva se adapta a cualquier pantalla sin reconstruir la línea de tiempo. Primero sube (el titular está debajo) y luego planea hacia el hueco. Scrub 1,2.
- Aleteo: línea de tiempo GSAP infinita con scaleX 1 → 0,3 en cada ala (transform-origin 53 % 50 % y 62 % 50 %). Su timeScale sigue la velocidad del scroll (ScrollTrigger.getVelocity suavizada en gsap.ticker): 0,6 en la intro, 1 a 2,6 en vuelo y 0,35 en reposo en la cabecera. La inclinación (hasta ±14°) sigue el signo de la velocidad y el balanceo (±6 %) solo actúa a mitad de vuelo.
- La mascota en capas es la que se queda en la cabecera (la imagen estática pose-frente se oculta mientras hay animación). En modo reducido y sin GSAP se ve la imagen estática.
- Intro: el titular y la frase se desvanecen en el primer 30 % del vuelo y suben a la mitad de velocidad que la página, para no meterse debajo de la mascota. Su entrada al cargar es una animación CSS con la propiedad translate, para no chocar con el transform del vuelo. Por eso ya no están en la lista de aparición progresiva.
- Estela: un SVG fijo con un path de puntos (stroke-dasharray) que sigue la curva ya calculada (61 muestras), se traza con el progreso y se desvanece del 70 % al 98 %. Actualizar el atributo d no es solo transform/opacity, pero son pocos puntos y solo cambia cuando avanza un tramo.
- Resuelto con los ajustes: el cuerpo que vuela es cuerpo-sin-sombra.png y la sombra (sombra.png) es un elemento aparte en el suelo de la intro. sombra.png traía restos de las patas a la derecha (x 150–171 de 265); se recortan con clip-path sin tocar el archivo.
- Ajustes: el despegue y el aterrizaje son líneas de tiempo GSAP por tiempo (no ligadas al scrub). El despegue se dispara cuando el ScrollTrigger del vuelo pasa de 0; el aterrizaje, cuando la animación con scrub vuelve a 0 y el scroll está arriba del todo. Fases: suelo → despegando → aire → aterrizando.
- Ajustes: el aleteo ya no es una línea de tiempo, sino una onda calculada en gsap.ticker con frecuencia y amplitud (scaleX = 1 − amplitud·(1 − cos)/2). Reposo: 1,2 Hz y amplitud 0,16. Anticipación: amplitud 0 (alas abiertas). Impulso: 7 Hz. Vuelo: 3,2 Hz más la velocidad del scroll, ×1,35 en el rizo. Cabecera: 1,1 Hz y amplitud 0,2.
- Ajustes: el recorrido se calcula en píxeles en cada refresco: subida (curva hacia la izquierda), rizo (dos semicírculos SVG, radio min(18vw, 140px), centrado en horizontal y justo bajo la cabecera) y planeo hasta el hueco. MotionPathPlugin lo mide (stringToRawPath, cacheRawPathMeasurements) y da la posición (getPositionOnPath). El giro del rizo es el equivalente a autoRotate, pero solo dentro del rizo (0° → −180° boca abajo → −360°). Con autoRotate en todo el recorrido la mascota iría tumbada al subir y al llegar a la cabecera.
- Ajustes: el titular y la frase se desvanecen en el primer 20 % del vuelo (antes, 30 %) y suben a la mitad de velocidad que la página.
- Ajustes: no existe despegue-prueba.gif en el proyecto; el despegue se ha hecho con la descripción del usuario.
- Las capas (265×249) tienen el mismo encuadre que pose-frente.png, así que la mascota en capas sustituye a pose-frente también en la cabecera.

## Resumen para mañana

**Fases 0 a 5 terminadas y revisadas.** Cada fase la revisó el agente que no la programó:

| Fase | Programó | Revisó |
|---|---|---|
| 0 · Repositorio | Claude | (no se revisa) |
| 1 · Esqueleto | Claude | tú |
| 2 · Menú, slider, pestañas | Codex | Claude |
| 3 · Animación de la mascota | Claude | Codex |
| 4 · Pulido | Claude | Codex |
| 5 · Publicación | Claude | Codex |

**Web pública:** https://jvicente28j.github.io/fundacion-mariposa/. Comprobada después del último push: carga sin errores, sin 404, y la mascota vuela hasta la cabecera.
**Repositorio:** https://github.com/jvicente28j/fundacion-mariposa

**Cómo cambiar textos e imágenes:** todo está en `js/contenido.js`. El `README.md` lo explica paso a paso.

**Qué tienes que revisar tú:**
1. **La animación de la mascota** (lo más importante). Mírala en el móvil y en el ordenador, haciendo scroll despacio y deprisa, y volviendo arriba. Decide si te gustan la trayectoria (primero va a la derecha y luego sube al hueco de la cabecera), la velocidad (dura unas 0,85 pantallas de scroll), el aleteo y el recorte del trazo punteado de `pose-vuelo.png`. En móvil la mascota pasa un momento por encima del titular al despegar.
2. Hemos probado solo en Chrome (escritorio y móvil emulado). Falta un móvil real, Safari (iPhone) y Firefox.
3. Con «reducir movimiento» activado en el sistema, la mascota grande de la intro se queda quieta y la pequeña ya aparece en la cabecera.
4. El slider tiene un botón Pausar/Reanudar (lo añadió Codex por accesibilidad: el autoplay tiene que poder pararse).
5. Al cargar se abre el panel de Derma VII. Si prefieres la bienvenida con la mascota saludando, pon `panelInicial: "bienvenida"` en `contenido.js`.

**Pendiente (en su momento; hoy resuelto salvo lo que indica «Estado actual»):** textos reales, fotos de Teo, cajas reales del medicamento y los enlaces reales de Instagram, LinkedIn y correo. Ahora son de ejemplo.

**Decisiones importantes** (detalle en Decisiones, más abajo):
- Se trabaja en la rama de este worktree y cada `git push` va directo a `main` en GitHub, que es lo que publica Pages.
- Los botones y títulos de color usan versiones más oscuras de la paleta (`--magenta-oscuro`, etc.) para cumplir el contraste AA.
- Librerías: GSAP 3.15.1 + ScrollTrigger y Swiper 11.2.10 desde jsDelivr. Si el CDN falla, la web sigue funcionando sin animaciones (el slider pasa a scroll horizontal).
- Pestañas accesibles con `aria-owns`. La auditoría axe-core (WCAG 2.1 AA) no da ningún fallo.
- Una vez, GitHub Pages no publicó tras un push. Si un cambio no aparece en unos minutos: `gh api -X POST repos/jvicente28j/fundacion-mariposa/pages/builds`.

## Animación v2 (rama animacion-v2)
> **Todo este trabajo va en la rama  (upstream origin/animacion-v2). NUNCA se hace push ni merge a  hasta que el usuario lo apruebe.** GitHub Pages sigue publicando ; la rama se revisa en local con .

- Siguiente paso exacto: Claude monta la mascota en capas (cuerpo + alas) en js/animacion-mascota.js con aleteo GSAP; Codex prepara js/scroll-suave.js (valorar Lenis) y el script de fotogramas en el scratchpad.

### Pista A · Animación v2
- [x] Rama animacion-v2 creada con upstream propio; capas de la mascota añadidas (assets/img/mascota/capas/)
- [ ] Mascota en capas con aleteo real (scaleX por ala, velocidad según el scroll)
- [ ] Vuelo con MotionPathPlugin, scrub suavizado, balanceo e inclinación; aterriza la misma mascota y queda aleteando en reposo
- [ ] Fundido de la pose de baile a la mascota en capas al empezar el scroll
- [ ] Móvil: el recorrido no tapa el titular; titular y frase se desvanecen al despegar
- [ ] Estela de puntos SVG (extra)
- [ ] js/scroll-suave.js (Lenis) valorado por Codex
- [ ] Reduced-motion, fallback sin GSAP y sin desbordes revisados
- [ ] Rendimiento con CPU x4 (Codex)
- [ ] Revisión cruzada por Codex (390, 768, 1366 px)

### Pista B · URL pública en la organización
- [ ] Repo transferido y renombrado a <org>.github.io, Pages funcionando
- [ ] Revisión por Claude

## Estado actual
- Fase en curso: **todas las fases terminadas** (0–5)
- Siguiente paso exacto: esperar los textos e imágenes reales del usuario y sustituirlos en js/contenido.js.
- Repositorio: https://github.com/jvicente28j/fundacion-mariposa
- URL pública: https://jvicente28j.github.io/fundacion-mariposa/

## Fase 0 · Preparación del repositorio
- [x] `git` y `gh` disponibles, sesión de GitHub iniciada
- [x] `git init`, `.gitignore` y commit "kit inicial"
- [x] Repo público creado en GitHub y push hecho
- [x] GitHub Pages activado (main, raíz) y URL anotada arriba

## Fase 1 · Esqueleto visual
- [x] Estructura de carpetas y archivos base
- [x] `index.html` semántico con todas las secciones e ids
- [x] `css/styles.css`: variables de paleta, tipografías, layout responsive
- [x] `js/contenido.js` con textos de ejemplo y rutas de imágenes
- [x] Placeholders SVG en `assets/img/placeholders/`
- [x] Mascota `pose-frente.png` colocada en la cabecera (estática)
- [x] Revisión del usuario (aprobada)

## Fase 2 · Componentes interactivos
- [x] Cabecera fija + menú hamburguesa con anclas
- [x] Slider Swiper
- [x] Tarjetas como pestañas accesibles + panel dinámico
- [x] Scroll suave y salto al panel en móvil
- Revisado por Claude: OK a 390 y 1366 px (menú con Escape y foco, Swiper iniciado, pestañas con flechas/Inicio/Fin, ancla #cuidados abre su pestaña, sin desbordamiento, consola sin errores ni avisos). Fallo encontrado y arreglado: al saltar a una tarjeta o panel quedaba 80 px más abajo de lo debido porque se sumaban scroll-padding-top del html y scroll-margin-top; se quitó scroll-margin-top.

## Fase 3 · Animación de la mascota
- [x] Pantalla de intro con aleteo
- [x] Recorrido con ScrollTrigger hasta la cabecera (cambio de poses)
- [x] Aparición progresiva del contenido
- [x] Modo `prefers-reduced-motion`
- Revisado por Codex: OK a 390 y 1366 px, incluyendo vuelta arriba, giro/redimensionado a mitad de vuelo, entrada con #teo/#cuidados, foco por Tab y modo reducido (inicial y al cambiar la preferencia). Fallos arreglados: el aterrizaje y las poses seguían al scroll en vez de al scrub suavizado; la curva recortaba la mascota por la derecha en móvil; los fundidos iniciados por foco seguían activos al reducir movimiento; el fallback sin GSAP conservaba animaciones CSS. Medidas del origen estabilizadas usando el contenedor sin aleteo. Comprobación breve de menú, Swiper, pestañas con teclado y anclas sin regresiones; consola sin errores ni avisos y sin desbordamiento horizontal.

## Fase 4 · Pulido y revisión
- [x] Responsive revisado (móvil, tablet, escritorio)
- [x] Accesibilidad (alt, contraste, teclado)
- [x] Rendimiento (lazy loading, tamaños)
- [x] Revisión cruzada por el otro agente
- Revisado por Codex: OK a 390, 768 y 1366 px: árbol de accesibilidad de Chrome con un tablist y tres tabs con descripciones, entrada por Tab a la activa y luego al panel, flechas/Inicio/Fin, menú/Escape/foco, Swiper, anclas, vuelo, movimiento reducido, pie visible y sin desbordamientos ni errores/avisos de consola. Corregidos el nombre del carrusel en un div sin rol (ahora role="group") y la falta de una pausa permanente del autoplay (botón Pausar/Reanudar, oculto sin Swiper o con movimiento reducido). Auditoría y límites detallados en Decisiones.

## Fase 5 · Publicación
- [x] Rutas relativas comprobadas para GitHub Pages
- [x] `README.md` con cómo cambiar textos e imágenes
- [x] URL pública anotada arriba (comprobada en GitHub Pages tras el commit 0b14e18: menú, slider, pestañas, vuelo y aparición del contenido sin errores a 390, 768 y 1366 px)
- Revisado por Codex: OK. README contrastado con el código: añadido el bloque bienvenida, corregida la instrucción de párrafos (son cadenas, no objetos) y aclarados la prioridad del fragmento sobre panelInicial, el requisito de Node/npm y cómo solicitar una publicación si no se dispara sola. Web pública comprobada a 390 y 1366 px con todas las imágenes cargadas: sin errores/avisos de consola, peticiones fallidas ni 404; vuelo y aterrizaje correctos. Apertura directa con file:// comprobada; slider recortado a 4:3 y paneles sin recorte. Solo se modificó documentación.

## Decisiones
- Entorno: esta carpeta (`C:\Users\manch\orca\workspaces\fundacion-mariposa\sponge`) es un **worktree de Orca** del repositorio local `C:\Users\manch\orca\projects\fundacion-mariposa`. Ya es repo git: no hacer `git init`. Comprobar la rama con `git branch --show-current` y el remoto con `git remote -v`. GitHub Pages publica desde `main`, así que al cerrar cada fase hay que asegurarse de que los cambios llegan a `main` en GitHub (push de la rama y merge a `main`, o push directo a `main` si es la rama del worktree).

- Fase 0: el repo es un worktree sin `main` local (solo `master` vacío). Se trabaja en la rama del worktree, que sigue a `origin/main` (`git push` = `git push origin HEAD:main`, con `push.default=upstream`). `gh repo create --source` no reconoce worktrees, así que se creó el repo vacío y se añadió `origin` a mano.
- No hay Python en el equipo: el servidor local se levanta con `npx serve` (Node 22).

- Fase 1: el HTML trae la estructura y los contenedores; js/main.js lo rellena todo desde CONTENIDO (textos con textContent, nunca HTML).
- Fase 1: las ids de ancla (cuidados, derma-vii, teo) van en las tarjetas; los paneles son panel-<id>.
- Fase 1: para contraste AA, los botones y títulos de color usan tonos oscuros (--magenta-oscuro, --turquesa-oscuro, --naranja-oscuro) definidos en :root junto a la paleta, más tonos -suave para fondos.
- Fase 1: cabecera con fondo blanco (la mascota luce más). Sin Swiper el slider funciona como fila con scroll horizontal.
- Capturas de revisión: puppeteer-core instalado solo en el scratchpad del agente (no en el proyecto), usando el Chrome del equipo.
- Fase 2: se continúa por encargo explícito del usuario; la revisión de la fase queda pendiente de Claude. Menú comprobado en el navegador: apertura/cierre, Escape con retorno de foco, enlace y clic fuera; consola sin errores.
- Fase 2: Swiper **11.2.10**, última estable 11.x comprobada en https://data.jsdelivr.com/v1/package/npm/swiper; CSS y JS fijados en jsDelivr. Autoplay de 5 s; se detiene con ratón, foco, pestaña del navegador oculta o movimiento reducido, y vuelve a empezar al salir. El teclado del carrusel solo se activa cuando tiene foco, para no capturar flechas ajenas.
- Fase 2: Swiper comprobado en Chrome: autoplay, flechas, puntos, teclado, bucle, gesto táctil a 390 px y cambio de preferencia de movimiento (también carga inicial reducida), sin errores de consola. Bloqueando por separado el JS y el CSS del CDN se conserva el scroll horizontal con teclado y el menú, sin excepciones de JavaScript. No se añadieron dependencias al proyecto.
- Fase 2: pestañas con activación por clic/Enter/Espacio y automática con flechas en ambas direcciones, Inicio/Fin y un único tabulador activo. La orientación ARIA sigue el layout (vertical por debajo de 960 px). Se conserva el foco en la pestaña; Tab entra al panel visible. El estado de bienvenida es una región con título propio, sin pestaña seleccionada; un panelInicial desconocido vuelve a Derma VII.
- Fase 2: comprobados todos los controles de pestañas y vuelta circular, estados aria-selected/tabindex/hidden, opciones iniciales Derma VII/Cuidados/bienvenida y valor no válido. Fundido con translateY de 350 ms solo sin movimiento reducido; sin animación al cargar. Pruebas a 1280 y 390 px sin errores de consola; contenido.js e imágenes intactos.
- Fase 2: scroll nativo suave solo sin movimiento reducido; el clic/toque de tarjeta baja al panel únicamente por debajo de 960 px. Con teclado se conserva la vista de las tarjetas. Los enlaces del menú y los fragmentos #cuidados/#derma-vii/#teo abren el panel y llevan a la tarjeta; el fragmento tiene prioridad sobre panelInicial. Se conserva el historial nativo, incluido Atrás/Adelante y volver a un enlace cuyo fragmento no cambia.
- Fase 2: la entrada con fragmento se alinea sin animación, después del ajuste de layout y de las fuentes, salvo que la persona ya haya interactuado. Así se evitan desplazamientos de la tarjeta al redimensionar y saltos tardíos tras un toque en móvil.
- Fase 2: comprobados anclas del menú/intro, entrada directa a los tres temas, repetición de enlaces, historial, márgenes de la cabecera y scroll de ratón/teclado a 390 y 1280 px. También toque móvil emulado, fuentes retrasadas, movimiento reducido y carga directa con file://; sin errores de consola en las cargas normales. Comprobación visual local en escritorio y móvil; sin dependencias de proyecto ni cambios en assets/img/ o contenido.js.
- Fase 2 revisada por Claude y comprobada en GitHub Pages; falta probar en Safari/Firefox y en un móvil real.

- Fase 3: GSAP 3.15.1 + ScrollTrigger por jsDelivr. La mascota voladora es una capa fija creada por js/animacion-mascota.js con las tres poses superpuestas; viaja con scrub desde la mascota de la intro hasta #hueco-mascota. x e y usan curvas distintas (power1.inOut / power2.in) para que vaya primero hacia la derecha y luego suba, sin tapar el nombre de la cabecera ni salirse del ancho móvil. Las poses y el aterrizaje siguen el progreso de la animación (incluido el retardo del scrub), no el progreso instantáneo del scroll; al llegar se oculta y se ve la imagen real de la cabecera.
- Fase 3: el trazo punteado de pose-vuelo.png se recorta con clip-path.
- Fase 3: la aparición del contenido usa solo opacidad (no visibility) para que siga siendo enfocable con teclado; tarjetas y paneles solo hacen fundido (sin desplazamiento) porque son destino de anclas. end: "max" hace que lo que se salta al entrar con #ancla se muestre igualmente.
- Fase 3: con prefers-reduced-motion la mascota grande de la intro se queda estática (sin aleteo) y la pequeña ya está en la cabecera. Sin GSAP (CDN caído) la web queda igual que en modo reducido.
- Revisión Fase 3: los fundidos creados por callbacks de scroll/foco se registran en el contexto de matchMedia para que se cancelen y reviertan al activar movimiento reducido. Pruebas locales con Chrome, capturas de intro/vuelo/aterrizaje y giro móvil emulado; no se han probado móviles físicos ni otros navegadores.

- Fase 4: las pestañas están dentro de cada tarjeta (<article>); un div#pestanas con role="tablist" las reúne con aria-owns (axe-core daba fallo crítico con el tablist alrededor de los <article>). Cada pestaña se describe con el texto de su tarjeta (aria-describedby).
- Fase 4: las diapositivas pasan de <figure> a <div> (figure no admite role="group").
- Fase 4: lo último del pie podía quedarse invisible en tablet (nunca llega al 90 % de la pantalla): al tocar el fondo de la página se muestra todo lo pendiente.
- Fase 4: los contactos del pie van en 3 columnas solo desde 960 px; en tablet se apilan (el correo se partía mal). Los números de los paneles usan el tono oscuro con texto blanco.
- Fase 4: auditoría axe-core (WCAG 2.1 AA + buenas prácticas) sin fallos a 390 y 1366 px con cada pestaña abierta.

- Fase 4 (rendimiento): lo hizo Claude porque era poco trabajo. Las imágenes de contenido generadas por main.js llevan loading="lazy", decoding="async", width y height (salvo la primera diapositiva, eager); la mascota de la intro va con fetchpriority="high"; preconnect a cdn.jsdelivr.net. Unos 300 KB transferidos en total; lo más pesado es Swiper (bundle completo, se deja así por sencillez) y los PNG de la mascota (ya están a su tamaño de uso).
- Revisión Fase 4 (Codex): axe-core 4.14.1, fuera del proyecto, con WCAG 2.1 A/AA y buenas prácticas: nueve auditorías (tres paneles por tres tamaños), cero infracciones automáticas. Los contrastes que axe deja como indeterminados por gradientes y ::before se calcularon con la paleta y la mezcla decorativa al 25 %: mínimos de 3,93:1 para títulos grandes, 5,22:1 para texto y 5,06:1 para botones/números; cumplen AA. Se comprobó el árbol AX de Chrome, sin prueba con lector de pantalla de voz ni móvil físico.
- Revisión Fase 4 (Codex): el carrusel tiene role="group" para admitir su nombre accesible y un control permanente de pausa, necesario para detener el autoplay sin mantener ratón/foco encima. La pausa manual persiste al salir del carrusel; reanudar conserva las pausas temporales por ratón/foco existentes. El botón se oculta con movimiento reducido o si Swiper no carga.
- Revisión Fase 4 (rendimiento): mediciones de Chrome local sin limitación de CPU/red, mediante PerformanceObserver (no Lighthouse ni medición en producción): FCP 108–548 ms, LCP 352–716 ms y CLS 0,020–0,038. No se añadieron dependencias al repositorio; queda comprobar GitHub Pages en la Fase 5.

- Fase 5: un push (0b14e18) no disparó la publicación de GitHub Pages; se forzó con `gh api -X POST repos/jvicente28j/fundacion-mariposa/pages/builds`. Si un cambio no aparece en la web tras unos minutos, ese comando lo republica.

## Contenido real recibido del usuario
- Mascota: 4 poses en `assets/img/mascota/` (recortadas de la ilustración original)
- Cajas del medicamento: de momento hay 2 de ejemplo en `assets/img/cajas/` (`caja-frontal-ejemplo.svg`, `caja-3d-ejemplo.svg`). Úsalas en el slider y en el panel de Derma VII. Las reales llegarán más adelante.
- Teo: (pendiente)
- Textos: (pendiente)
