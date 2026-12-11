# PROGRESS — estado del trabajo

> Los agentes actualizan este archivo en cada commit relevante. El plan completo está en `PLAN.md`.

## Estado actual
- Fase en curso: **Fase 1 · Esqueleto visual**
- Siguiente paso exacto: crear estructura de carpetas, `index.html`, `css/styles.css`, `js/contenido.js`.
- Repositorio: https://github.com/jvicente28j/fundacion-mariposa
- URL pública: https://jvicente28j.github.io/fundacion-mariposa/

## Fase 0 · Preparación del repositorio
- [x] `git` y `gh` disponibles, sesión de GitHub iniciada
- [x] `git init`, `.gitignore` y commit "kit inicial"
- [x] Repo público creado en GitHub y push hecho
- [x] GitHub Pages activado (main, raíz) y URL anotada arriba

## Fase 1 · Esqueleto visual
- [ ] Estructura de carpetas y archivos base
- [ ] `index.html` semántico con todas las secciones e ids
- [ ] `css/styles.css`: variables de paleta, tipografías, layout responsive
- [ ] `js/contenido.js` con textos de ejemplo y rutas de imágenes
- [ ] Placeholders SVG en `assets/img/placeholders/`
- [ ] Mascota `pose-frente.png` colocada en la cabecera (estática)
- [ ] Revisión del usuario (PARAR aquí)

## Fase 2 · Componentes interactivos
- [ ] Cabecera fija + menú hamburguesa con anclas
- [ ] Slider Swiper
- [ ] Tarjetas como pestañas accesibles + panel dinámico
- [ ] Scroll suave y salto al panel en móvil

## Fase 3 · Animación de la mascota
- [ ] Pantalla de intro con aleteo
- [ ] Recorrido con ScrollTrigger hasta la cabecera (cambio de poses)
- [ ] Aparición progresiva del contenido
- [ ] Modo `prefers-reduced-motion`

## Fase 4 · Pulido y revisión
- [ ] Responsive revisado (móvil, tablet, escritorio)
- [ ] Accesibilidad (alt, contraste, teclado)
- [ ] Rendimiento (lazy loading, tamaños)
- [ ] Revisión cruzada por el otro agente

## Fase 5 · Publicación
- [ ] Rutas relativas comprobadas para GitHub Pages
- [ ] `README.md` con cómo cambiar textos e imágenes
- [ ] URL pública anotada arriba

## Decisiones
- Entorno: esta carpeta (`C:\Users\manch\orca\workspaces\fundacion-mariposa\sponge`) es un **worktree de Orca** del repositorio local `C:\Users\manch\orca\projects\fundacion-mariposa`. Ya es repo git: no hacer `git init`. Comprobar la rama con `git branch --show-current` y el remoto con `git remote -v`. GitHub Pages publica desde `main`, así que al cerrar cada fase hay que asegurarse de que los cambios llegan a `main` en GitHub (push de la rama y merge a `main`, o push directo a `main` si es la rama del worktree).

- Fase 0: el repo es un worktree sin `main` local (solo `master` vacío). Se trabaja en la rama del worktree, que sigue a `origin/main` (`git push` = `git push origin HEAD:main`, con `push.default=upstream`). `gh repo create --source` no reconoce worktrees, así que se creó el repo vacío y se añadió `origin` a mano.
- No hay Python en el equipo: el servidor local se levanta con `npx serve` (Node 22).

## Contenido real recibido del usuario
- Mascota: 4 poses en `assets/img/mascota/` (recortadas de la ilustración original)
- Cajas del medicamento: de momento hay 2 de ejemplo en `assets/img/cajas/` (`caja-frontal-ejemplo.svg`, `caja-3d-ejemplo.svg`). Úsalas en el slider y en el panel de Derma VII. Las reales llegarán más adelante.
- Teo: (pendiente)
- Textos: (pendiente)
