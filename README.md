# Fundación Siete Hilos · Derma VII

Web de un **proyecto universitario ficticio** (asignatura Nuevos Fármacos y Biomoléculas) sobre la epidermólisis bullosa («piel de mariposa») y **Derma VII**, un medicamento inventado.

> Derma VII no es un medicamento real y esta web no ofrece consejo médico.

**Web publicada:** https://jvicente28j.github.io/fundacion-mariposa/

La fundación se llama **Fundación Siete Hilos**. El repositorio conserva el nombre `fundacion-mariposa` y la URL de GitHub Pages no cambia.

---

## Cómo cambiar textos e imágenes

**Todo el contenido está en un único archivo: [`js/contenido.js`](js/contenido.js).** No hace falta tocar `index.html` ni los demás archivos.

### Cambiar un texto

1. Abre `js/contenido.js`.
2. Busca el texto que quieras cambiar (por ejemplo, `"Descubre la piel de mariposa"`).
3. Escribe el nuevo texto **entre las comillas**. No borres las comillas ni la coma del final.

```js
titulo: "Descubre la piel de mariposa",   // ← cambia solo lo que va entre comillas
```

Si el texto lleva comillas dentro, usa las españolas « » o las simples ' '.

### Cambiar una imagen

1. Copia la imagen nueva en su carpeta de `assets/img/`:
   - infografía de cuidados → `assets/img/cuidados/`
   - imágenes de Leo → `assets/img/leo/`
   - cajas del medicamento → `assets/img/cajas/`
   - diapositivas de Descubre → `assets/img/slides/`
   - otras imágenes → `assets/img/` (o crea una subcarpeta)
2. En `js/contenido.js`, cambia la ruta `src` de la imagen que quieras sustituir.
3. Cambia también el `alt`: una descripción breve de lo que se ve, para quien no pueda ver la imagen.

```js
// Antes (imagen provisional):
imagen: { src: "assets/img/placeholders/cuidados-principal.svg", alt: "Infografía de los cuidados diarios de la piel" },
// Después (imagen real):
imagen: { src: "assets/img/cuidados/infografia-cuidados.webp", alt: "Infografía con 7 cuidados diarios de la piel de mariposa" },
```

Consejos:
- Usa nombres de archivo **sin espacios, tildes ni mayúsculas** (`leo-familia.jpg`, no `Leo Familia.JPG`). GitHub Pages distingue mayúsculas de minúsculas.
- Las fotos se ven bien a unos **1200 px de ancho** y conviene que no pasen de **300 KB** (puedes reducirlas con https://squoosh.app).
- Las imágenes del slider se muestran **enteras, con su proporción, sin recorte 4:3**. Las actuales son archivos `.webp` de **1080 × ~985 px**. La tercera es provisional: se puede sustituir conservando `assets/img/slides/slide-3-equipo.webp`.
- Las imágenes de los paneles también se muestran enteras.

### Qué hay en `contenido.js`

| Bloque | Qué controla |
|---|---|
| `sitio` | Nombre de la fundación, año, título de la pestaña del navegador y descripción del sitio |
| `menu` | Enlaces del menú hamburguesa |
| `mascota` | Las poses, capas y sombra de la mascota |
| `intro` | Titular y frase de la pantalla inicial |
| `descubre` | Diapositivas de contenido en `slides`: cada una tiene `titulo`, `parrafos` e `imagen` (`src` y `alt`) |
| `tarjetas` | Las tres tarjetas (Cuidados, Derma VII, Conoce a Leo) y el contenido de su panel. Cada panel usa solo los bloques que tenga: `titular`, `entradilla`, `imagen`, `lista` (Cuidados: textos numerados del 1 al 7, como las viñetas de la infografía), `preguntas` (Derma VII: `titulo` y `texto`) y `galeria` (Leo: imágenes en orden) |
| `panelInicial` | Panel abierto al cargar: `"derma-vii"`, `"cuidados"`, `"leo"` o `"bienvenida"` (mascota saludando) |
| `bienvenida` | Titular y texto del panel de bienvenida |
| `contacto` | Instagram, LinkedIn, correo y aviso legal del pie. Una red con `url: ""` se muestra como caja sin enlace (p. ej. LinkedIn, «Próximamente») |

Puedes añadir o quitar párrafos copiando o borrando una cadena completa con su coma (`"Texto del párrafo",`). Para diapositivas o puntos, copia o borra el objeto completo (de `{` a `},`).

Si la URL termina en `#cuidados`, `#derma-vii` o `#leo`, ese tema tiene prioridad sobre `panelInicial`.

### Publicar los cambios

Sube los cambios a la rama `main` de GitHub para publicarlos en GitHub Pages:

```bash
git add .
git commit -m "textos reales de Leo"
git push
```

También puedes editar `js/contenido.js` directamente en la web de GitHub (icono del lápiz) y pulsar **Commit changes**.

La publicación suele tardar unos minutos. En este repositorio algún push no ha disparado la publicación automática; si no arranca, solicítala con GitHub CLI (`gh`, con sesión iniciada):

```bash
gh api -X POST repos/jvicente28j/fundacion-mariposa/pages/builds
```

---

## Ver la web en tu ordenador

Abre `index.html` con doble clic, o mejor, levanta un servidor local desde la carpeta del proyecto (el comando `npx` requiere Node.js y npm):

```bash
npx serve -l 8000 .
# o, si tienes Python:
python -m http.server 8000
```

y entra en http://localhost:8000/.

## Cómo está hecha

- HTML, CSS y JavaScript sin frameworks ni paso de compilación.
- [GSAP](https://gsap.com/) + ScrollTrigger (animación de la mascota) y [Swiper](https://swiperjs.com/) (slider), cargados desde jsDelivr.
- Tipografías Nunito y Baloo 2 de Google Fonts.
- Accesible: navegable con teclado, textos alternativos, contraste AA y sin animaciones si el sistema tiene activado «reducir movimiento».

```
index.html               estructura de la página (se rellena desde contenido.js)
css/styles.css           estilos; la paleta de colores está en :root, al principio
js/contenido.js          ← TEXTOS E IMÁGENES
js/main.js               menú, slider, tarjetas y panel
js/animacion-mascota.js  vuelo de la mascota y aparición del contenido
assets/img/              imágenes (mascota, cajas, cuidados, slides, leo, placeholders)
```
