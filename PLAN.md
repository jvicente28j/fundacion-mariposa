# PLAN — Web de la Fundación Siete Hilos / Derma VII

> Documento de referencia para los agentes. Léelo entero antes de tocar nada.
> El estado real del trabajo está en `PROGRESS.md`. Si hay conflicto, manda lo que diga el usuario en el chat.

## 1. Contexto

- Trabajo universitario de la asignatura Nuevos Fármacos y Biomoléculas. **Todo es ficticio**: Derma VII no existe como medicamento.
- Enfermedad tratada: **epidermólisis bullosa ("piel de mariposa")**, en concreto la forma distrófica, causada por fallos en el **colágeno VII** (gen COL7A1). De ahí viene el nombre Derma VII.
- La web pertenece a la **Fundación Siete Hilos** (ficticia).
- Público: familias, pacientes, estudiantes y el profesor que evalúa. El tono tiene que ser cercano, claro y visual, nada clínico ni frío.
- Objetivo de esta etapa: **una base visual completa con contenido de ejemplo**. Los textos e imágenes reales los irá pasando el usuario más adelante.

## 2. Requisitos técnicos

- Web estática: **HTML + CSS + JavaScript vanilla**, sin frameworks ni paso de build. Tiene que funcionar abriendo `index.html` y en GitHub Pages.
- Hosting: **GitHub Pages** (repositorio público, rama `main`, carpeta raíz). Gratis y con acceso público.
- Librerías por CDN (jsDelivr), las dos gratuitas:
  - **GSAP + ScrollTrigger** (última versión estable 3.x) para la animación de la mascota.
  - **Swiper** (última versión estable) para el slider.
- Tipografía de Google Fonts, redondeada y amable: **Nunito** para el texto y **Baloo 2** para los títulos (o equivalentes).
- Responsive (mobile first): móvil, tablet y escritorio.
- Accesibilidad: HTML semántico, `alt` en todas las imágenes, contraste suficiente, navegable con teclado y respeto a `prefers-reduced-motion`.

## 3. Paleta (sacada de la mascota)

Defínela como variables CSS en `:root` y no uses colores sueltos fuera de ellas.

| Variable | Hex | Uso orientativo |
|---|---|---|
| `--magenta` | `#EB4F8D` | Acento principal, botones y tarjeta Derma VII |
| `--naranja` | `#F29C51` | Acento cálido y tarjeta Leo |
| `--amarillo` | `#F7D35A` | Detalles y resaltados |
| `--turquesa` | `#41BDC6` | Tarjeta Cuidados y enlaces |
| `--celeste` | `#82EAF9` | Fondos suaves y detalles |
| `--morado` | `#7E2FA2` | Títulos y acentos fuertes |
| `--lavanda` | `#896FBE` | Elementos secundarios |
| `--noche` | `#3C3F66` | Texto principal, cabecera y pie |
| `--fondo` | `#FFFFFF` / `#FBF8FD` | Fondo general |

Estilo: esquinas redondeadas, mucho espacio en blanco y formas suaves (se pueden usar manchas u ondas con los colores de las alas como decoración puntual). La mascota es muy colorida, así que el resto de la web debe ser limpio para no competir con ella.

## 4. Estructura de archivos

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── contenido.js           ← TODOS los textos y rutas de imágenes (el usuario editará aquí)
│   ├── main.js                ← menú, slider, tarjetas/panel
│   └── animacion-mascota.js   ← intro + scroll de la mascota
├── assets/
│   └── img/
│       ├── mascota/   pose-baile.png, pose-vuelo.png, pose-frente.png, pose-saludo.png (YA EXISTEN)
│       ├── cajas/     caja-frontal-ejemplo.svg y caja-3d-ejemplo.svg (YA EXISTEN, provisionales; el usuario pondrá las reales)
│       ├── cuidados/  infografía de cuidados (la añade el usuario)
│       ├── leo/       imágenes de Leo (las añade el usuario)
│       └── placeholders/  SVG de ejemplo generados por el agente
├── PLAN.md
├── PROGRESS.md
└── README.md
```

**Regla clave:** los textos y las rutas de imágenes viven en `js/contenido.js` (un objeto `CONTENIDO`) y el HTML se rellena desde ahí. Así, cambiar un texto o una imagen real no obliga a tocar el HTML ni la lógica.

**Placeholders:** genera SVG locales sencillos con colores de la paleta y una etiqueta que diga qué va ahí (por ejemplo, "Foto: caja Derma VII"). No uses servicios externos de imágenes. Ponles nombres descriptivos para que sustituirlos por la imagen real sea solo cambiar la ruta en `contenido.js`.

## 5. Secciones de la página (one-page)

### 0 · Cabecera (fija)
- Izquierda: menú hamburguesa que abre un panel con anclas (Descubre · Cuidados · Derma VII · Conoce a Leo · Contacto).
- Centro/izquierda: nombre **Fundación Siete Hilos**.
- Derecha: hueco donde queda la mascota pequeña (`pose-frente.png`) al final de la animación.
- Fondo blanco o `--noche`, con buena legibilidad.

### Animación de entrada de la mascota
1. Al cargar, pantalla inicial con la mascota grande centrada (`pose-baile.png`) y un aleteo suave en bucle (escala o rotación ligera; no hace falta separar las alas). Puede haber un texto "Desliza para descubrir" con una flecha.
2. Al hacer scroll (GSAP ScrollTrigger con `scrub`), la mascota cambia a `pose-vuelo.png`, se encoge y vuela siguiendo una curva hasta el hueco de la cabecera, donde pasa a `pose-frente.png`.
3. A la vez, el resto de la página va apareciendo con fundidos y deslizamientos suaves.
4. Si el usuario vuelve arriba del todo, la animación se revierte.
5. Con `prefers-reduced-motion: reduce` no hay animación: la mascota aparece directamente en la cabecera y el contenido se ve desde el principio.
6. Nota: `pose-vuelo.png` incluye un trazo punteado debajo; se puede recortar con CSS (`object-fit`/contenedor) u ocultar si queda raro.

### 1 · Descubre la piel de mariposa (id `descubre`)
- **Slider Swiper de contenido** con 3 diapositivas, en este orden: "Descubre la piel de mariposa", "¿Por qué Fundación Siete Hilos?" y "Nuestro equipo".
- Cada diapositiva reúne su imagen, título y párrafos, copiados exactamente de `docs/textos-descubre.md` en `CONTENIDO.descubre.slides` (`titulo`, `parrafos`, `imagen: { src, alt }`).
- Cambio por **fundido**, con flechas, puntos y soporte táctil, **sin autoplay**.
- Imagen y texto en una rejilla de 2 columnas en escritorio: los tres bloques de texto apilados en la misma celda (la columna mide lo que el más largo) y la imagen **sticky** bajo la cabecera. En móvil, imagen arriba y texto debajo, con la altura animada al cambiar.
- Las imágenes `.webp` se muestran enteras, conservando su proporción. La tercera (`slide-3-equipo.webp`) es provisional y se sustituirá con el mismo nombre de archivo.

### 2 · Tres tarjetas (ids `cuidados`, `derma-vii`, `leo`)
- Tres tarjetas en fila en escritorio y apiladas en móvil. Cada una lleva título, texto breve y botón.
  - **Cuidados** (turquesa), botón "Ver cuidados".
  - **Derma VII** (magenta), botón "Conoce Derma VII".
  - **Conoce a Leo** (naranja), botón "Conocer a Leo". Leo es **un niño de 12 años con la enfermedad**, no la mascota.
- Funcionan como **pestañas accesibles** (`role="tablist"`/`tab`/`tabpanel`, `aria-selected`, flechas de teclado). La tarjeta activa se resalta con su color.

### 3 · Panel dinámico (debajo de las tarjetas)
- Muestra el contenido de la tarjeta pulsada con una transición suave (fundido y deslizamiento).
- Al inicio aparece abierto el panel de Derma VII (o un estado de bienvenida con la mascota `pose-saludo.png`).
- Contenido real (textos en `docs/textos-paneles.md`):
  - Cuidados: infografía de 7 viñetas y, debajo (al lado en escritorio), una lista numerada del 1 al 7 cuyo número coincide con la viñeta. Al pulsar la infografía se abre ampliada en un visor accesible (`<dialog>`: Esc, botón de cerrar y clic fuera; el foco vuelve a la imagen; sin animación con movimiento reducido).
  - Derma VII: imagen de los envases, entradilla y 4 preguntas (Qué es, Cómo actúa, Cómo se aplica, Cada cuánto) en tarjetas, 2 × 2 desde tablet y apiladas en móvil, con el título en magenta.
  - Leo: titular y 4 imágenes en orden (leo-1 a leo-4, ~440 × 390, nunca ampliadas): cuadrícula 2 × 2 desde tablet y carrusel Swiper en móvil (puntos y deslizamiento, sin autoplay).
- En móvil, al pulsar un botón la página baja suavemente hasta el panel.

### 4 · Pie de página (id `contacto`)
- Tres cajas: **Instagram** (enlace a la cuenta, en pestaña nueva), **LinkedIn** («Próximamente», sin enlace) y **correo** (`mailto:` con la dirección visible), definidas en `contenido.js`.
- Aviso visible: *"Proyecto universitario ficticio. Derma VII no es un medicamento real y esta web no ofrece consejo médico."*
- Nombre de la fundación y año.

## 6. Fases de trabajo

Cada fase termina con: comprobar que funciona → actualizar `PROGRESS.md` → `git commit` → `git push`.

- **Fase 0 · Preparación del repositorio (la hace el agente).**
  1. Comprobar herramientas: `git --version`, `gh --version` y `gh auth status`. Si `gh` no está instalado o no hay sesión iniciada, **parar y pedir al usuario** que ejecute `gh auth login` (necesita navegador, el agente no puede hacerlo).
  2. Si la carpeta no es un repo git: `git init -b main`. Crear un `.gitignore` básico (`.DS_Store`, `Thumbs.db`, `node_modules/`, `.vscode/`).
  3. Primer commit con el kit: `git add . && git commit -m "kit inicial"`.
  4. Si no hay remoto `origin`: `gh repo create fundacion-mariposa --public --source=. --remote=origin --push`. Si el nombre ya existe en la cuenta, usar `fundacion-mariposa-web` y anotarlo en Decisiones.
  5. Activar GitHub Pages desde `main` en la raíz: `gh api -X POST "repos/{owner}/{repo}/pages" -f "source[branch]=main" -f "source[path]=/"` (si responde que ya existe, seguir). Obtener la URL con `gh api "repos/{owner}/{repo}/pages" --jq .html_url` y anotarla en `PROGRESS.md`.
  6. Comprobar que `git push` funciona sin pedir credenciales.

- **Fase 1 · Esqueleto visual.** Crear la estructura de archivos, `index.html` semántico con todas las secciones, `styles.css` con la paleta, las tipografías y el layout responsive, `contenido.js` con los textos de ejemplo y los placeholders SVG. Sin animaciones todavía; las tarjetas pueden mostrar todas su contenido de forma estática. **Al terminar, PARA y pide revisión al usuario.**
- **Fase 2 · Componentes interactivos.** Cabecera fija y menú hamburguesa, slider Swiper, tarjetas como pestañas y panel dinámico, y scroll suave a las anclas.
- **Fase 3 · Animación de la mascota.** Intro y recorrido con GSAP ScrollTrigger, aparición progresiva del contenido y modo `prefers-reduced-motion`.
- **Fase 4 · Pulido y revisión.** Revisión en móvil y escritorio, accesibilidad, rendimiento (`loading="lazy"` y tamaños de imagen) y revisión cruzada por el otro agente (el que no hizo el código revisa y propone arreglos).
- **Fase 5 · Publicación.** Comprobar que todo funciona con rutas relativas en GitHub Pages, escribir un `README.md` con instrucciones de cómo cambiar textos e imágenes en `contenido.js` y dejar la URL pública en `PROGRESS.md`.

## 7. Reglas para no perder trabajo

1. **Al empezar o reanudar**, lee `PLAN.md` y `PROGRESS.md`, y `git log --oneline -15`. Continúa desde el primer punto sin marcar; no rehagas lo que ya está hecho.
2. Trabaja en **pasos pequeños** y haz commit después de cada subtarea que funcione, no solo al final de la fase. Mensajes del tipo `fase 2: slider swiper funcionando`.
3. Haz **push** después de cada commit.
4. Actualiza `PROGRESS.md` en cada commit relevante: qué está hecho, qué falta, decisiones tomadas y **siguiente paso exacto**.
5. Si notas que te queda poco contexto o cuota, **para lo que estés haciendo**, deja el código en un estado que funcione, actualiza `PROGRESS.md` con el siguiente paso y haz commit + push antes de nada más.
6. No borres archivos de `assets/img/` que haya puesto el usuario. No metas dependencias que requieran build (npm, bundlers).
7. Si algo del plan es ambiguo, toma la decisión más sencilla, apúntala en `PROGRESS.md` (sección Decisiones) y sigue.
