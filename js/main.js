/*
 * main.js — rellena la página con CONTENIDO (js/contenido.js)
 * y gestiona el menú, el slider y las tarjetas/panel.
 */
(function () {
  "use strict";
  const C = window.CONTENIDO || CONTENIDO;
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));
  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  const vistaEscritorio = window.matchMedia("(min-width: 960px)");

  function desplazarHasta(elemento, suave = true) {
    elemento.scrollIntoView({
      behavior: suave && !movimientoReducido.matches ? "smooth" : "instant",
      block: "start",
    });
  }

  // Lee "a.b.c" dentro de CONTENIDO
  const leer = (ruta) => ruta.split(".").reduce((o, k) => (o == null ? o : o[k]), C);

  // Crea un elemento con atributos y texto (textContent: nunca HTML suelto)
  function el(etiqueta, attrs = {}, hijos = []) {
    const n = document.createElement(etiqueta);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "texto") n.textContent = v;
      else if (k === "clase") n.className = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const h of [].concat(hijos)) if (h) n.append(h);
    return n;
  }

  function imagen(datos, extra = {}) {
    return el("img", { src: datos.src, alt: datos.alt || "", loading: "lazy", decoding: "async", ...extra });
  }

  const ICONOS = {
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    correo:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  };

  /* ---------- Rellenar desde CONTENIDO ---------- */
  function rellenarTextos() {
    document.title = C.sitio.tituloPestaña;
    const meta = $('meta[name="description"]');
    if (meta) meta.content = C.sitio.descripcion;
    $$("[data-texto]").forEach((n) => {
      const v = leer(n.dataset.texto);
      if (v != null) n.textContent = v;
    });
    $$("[data-img]").forEach((n) => {
      const v = leer(n.dataset.img);
      if (v) {
        // Puede ser { src, alt } o solo la ruta (capas de la mascota)
        n.src = typeof v === "string" ? v : v.src;
        // La mascota es decorativa salvo en la cabecera
        if (n.id === "mascota-cabecera") n.alt = v.alt;
      }
    });
  }

  function rellenarMenu() {
    const lista = $("#menu-lista");
    C.menu.forEach((item) => lista.append(el("li", {}, el("a", { href: item.ancla, texto: item.texto }))));
  }

  function rellenarDescubre() {
    const slides = C.descubre.slides;
    const total = slides.length;
    const wrap = $("#slider-diapositivas");
    const bloques = $("#descubre-bloques");
    slides.forEach((s, i) => {
      // Imagen: sin width/height fijos (la imagen 3 es provisional y puede cambiar de tamaño)
      wrap.append(
        el("div", { clase: "swiper-slide", role: "group", "aria-roledescription": "slide", "aria-label": `Slide ${i + 1} de ${total}: ${s.titulo}` }, [
          el("img", { src: s.imagen.src, alt: s.imagen.alt || "", loading: i === 0 ? "eager" : "lazy", decoding: "async" }),
        ])
      );
      // Texto: los tres bloques van en la misma celda; solo se ve el activo
      bloques.append(
        el("article", { clase: "descubre__bloque", id: `descubre-slide-${i + 1}`, "aria-labelledby": `descubre-titulo-${i + 1}` }, [
          el("h2", { id: `descubre-titulo-${i + 1}`, texto: s.titulo }),
          ...s.parrafos.map((p) => el("p", { texto: p })),
        ])
      );
    });
  }

  // Cada panel usa solo los bloques que tenga en contenido.js:
  // imagen, entradilla, lista (numerada), preguntas (tarjetas) y galeria (fotos de Leo)
  function crearPanel(t) {
    const p = t.panel;
    let figura = null;
    if (p.imagen) {
      const img = imagen(p.imagen);
      // La infografía (panel con lista numerada) se puede ampliar en el visor:
      // pulsando la imagen o con el botón «Ampliar imagen» de debajo (el que usa el teclado)
      figura = p.lista
        ? el("figure", { clase: "panel__imagen panel__imagen--ampliable" }, [
            img,
            el("button", { clase: "panel__ampliar", type: "button", "aria-haspopup": "dialog" }, [
              el("span", { clase: "panel__lupa", "aria-hidden": "true" }),
              "Ampliar imagen",
            ]),
          ])
        : el("figure", { clase: "panel__imagen" }, img);
    }
    const lista = p.lista
      ? el(
          "ol",
          { clase: "panel__lista", role: "list" },
          p.lista.map((texto, i) => el("li", {}, [el("span", { clase: "panel__num", texto: String(i + 1) }), el("p", { texto })]))
        )
      : null;
    const preguntas = p.preguntas
      ? el(
          "div",
          { clase: "panel__preguntas" },
          p.preguntas.map((q) => el("article", { clase: "pregunta" }, [el("h4", { texto: q.titulo }), el("p", { texto: q.texto })]))
        )
      : null;
    // Galería: cuadrícula 2 × 2 en pantallas anchas y carrusel Swiper en móvil (iniciarGalerias)
    const galeria = p.galeria
      ? el("div", { clase: "panel__galeria swiper", role: "group", "aria-label": `Imágenes de ${p.titular}` }, [
          el(
            "div",
            { clase: "swiper-wrapper" },
            // Son pequeñas: se cargan ya, para que el carrusel no muestre huecos al deslizar
            p.galeria.map((g) => el("figure", { clase: "swiper-slide" }, imagen(g, { loading: "eager" })))
          ),
          el("div", { clase: "swiper-pagination panel__galeria-puntos" }),
        ])
      : null;
    return el(
      "div",
      {
        clase: `panel panel--${t.color}${figura ? "" : " panel--sin-imagen"}`,
        id: `panel-${t.id}`,
        role: "tabpanel",
        "aria-labelledby": `tab-${t.id}`,
        tabindex: "0",
      },
      [
        figura,
        el("div", { clase: "panel__texto" }, [
          el("h3", { texto: p.titular }),
          p.entradilla ? el("p", { clase: "panel__entradilla", texto: p.entradilla }) : null,
          lista,
        ]),
        preguntas,
        galeria,
      ]
    );
  }

  function rellenarTarjetas() {
    const lista = $("#tarjetas");
    const paneles = $("#paneles");
    if (C.panelInicial === "bienvenida") {
      paneles.append(
        el("div", { clase: "panel panel--bienvenida", id: "panel-bienvenida", role: "region", "aria-labelledby": "bienvenida-titulo", tabindex: "0" }, [
          el("figure", { clase: "panel__imagen" }, imagen(C.mascota.saludo, { alt: "", width: 322, height: 279 })),
          el("div", { clase: "panel__texto" }, [el("h3", { id: "bienvenida-titulo", texto: C.bienvenida.titular }), el("p", { texto: C.bienvenida.texto })]),
        ])
      );
    }
    C.tarjetas.forEach((t) => {
      lista.append(
        el("article", { clase: `tarjeta tarjeta--${t.color}`, id: t.id }, [
          el("h3", { clase: "tarjeta__titulo", texto: t.titulo }),
          el("p", { id: `texto-${t.id}`, texto: t.texto }),
          el("button", {
            "aria-describedby": `texto-${t.id}`,
            clase: "boton tarjeta__boton",
            type: "button",
            role: "tab",
            id: `tab-${t.id}`,
            "aria-controls": `panel-${t.id}`,
            "aria-selected": "false",
            texto: t.boton,
          }),
        ])
      );
      paneles.append(crearPanel(t));
    });
    $("#pestanas").setAttribute("aria-owns", C.tarjetas.map((t) => `tab-${t.id}`).join(" "));
  }

  // Un correo largo solo puede partirse justo después de la @ (<wbr>), nunca a mitad de palabra
  function conCorteTrasArroba(texto) {
    const i = texto.indexOf("@");
    if (i <= 0) return [texto];
    return [texto.slice(0, i + 1), document.createElement("wbr"), texto.slice(i + 1)];
  }

  function rellenarContacto() {
    const ul = $("#redes");
    C.contacto.redes.forEach((r) => {
      // Sin url (p. ej. LinkedIn, «Próximamente»): caja de texto, sin enlace ni clic
      const a = el(r.url ? "a" : "div", { clase: `red red--${r.tipo}${r.url ? "" : " red--pronto"}`, href: r.url || null }, [
        el("span", { clase: "red__icono" }),
        el("span", { clase: "red__texto" }, [el("strong", { texto: r.texto }), el("span", {}, conCorteTrasArroba(r.detalle))]),
      ]);
      a.firstChild.innerHTML = ICONOS[r.tipo] || "";
      if (/^https?:/.test(r.url || "")) {
        a.target = "_blank";
        a.rel = "noopener";
        a.append(el("span", { clase: "solo-lector", texto: " (se abre en una pestaña nueva)" }));
      }
      ul.append(el("li", {}, a));
    });
  }

  /* ---------- Menú de navegación ---------- */
  function iniciarMenu() {
    const boton = $(".hamburguesa");
    const menu = $("#menu");

    function abrirMenu(abierto) {
      menu.hidden = !abierto;
      boton.setAttribute("aria-expanded", String(abierto));
      boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    }

    boton.addEventListener("click", () => abrirMenu(menu.hidden));
    menu.addEventListener("click", (evento) => {
      if (evento.target.closest("a")) abrirMenu(false);
    });
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && !menu.hidden) {
        abrirMenu(false);
        boton.focus();
      }
    });
    document.addEventListener("click", (evento) => {
      if (!menu.hidden && !menu.contains(evento.target) && !boton.contains(evento.target)) {
        abrirMenu(false);
      }
    });
  }

  /* ---------- Slider de "Descubre": imagen, título y texto cambian a la vez ---------- */
  function iniciarSlider() {
    const seccion = $("#descubre");
    const slider = $("#slider");
    const caja = $("#descubre-bloques");
    const bloques = $$(".descubre__bloque", caja);
    const anuncio = $("#descubre-anuncio");
    const slides = C.descubre.slides;
    const total = slides.length;
    const nombre = (i) => `Slide ${i + 1} de ${total}: ${slides[i].titulo}`;

    // Oculta de verdad los bloques inactivos: ni se ven, ni se leen, ni reciben foco
    function mostrarSolo(i) {
      bloques.forEach((b, j) => {
        const activo = j === i;
        b.classList.toggle("es-activo", activo);
        b.toggleAttribute("inert", !activo);
        if (activo) b.removeAttribute("aria-hidden");
        else b.setAttribute("aria-hidden", "true");
      });
    }

    // Esta variable la aporta el CSS de Swiper; link.sheet también puede existir si falla la descarga.
    const estilosCargados = getComputedStyle(slider).getPropertyValue("--swiper-theme-color").trim();
    if (typeof window.Swiper !== "function" || !estilosCargados) {
      // Sin Swiper: las imágenes en fila con scroll horizontal y todos los textos, uno tras otro
      seccion.classList.add("sin-swiper");
      $(".swiper-wrapper", slider).tabIndex = 0;
      return;
    }
    mostrarSolo(0);

    const prev = $(".swiper-button-prev", slider);
    const next = $(".swiper-button-next", slider);
    function actualizarNombres(i) {
      // Las flechas dicen a qué slide llevan; los puntos, cuál es el actual
      prev.setAttribute("aria-label", i > 0 ? `Anterior. ${nombre(i - 1)}` : "Anterior (estás en el primer slide)");
      next.setAttribute("aria-label", i < total - 1 ? `Siguiente. ${nombre(i + 1)}` : "Siguiente (estás en el último slide)");
      $$(".swiper-pagination-bullet", $("#slider-puntos")).forEach((p, j) => {
        if (j === i) p.setAttribute("aria-current", "true");
        else p.removeAttribute("aria-current");
      });
      $$(".swiper-slide", slider).forEach((s, j) => {
        s.toggleAttribute("inert", j !== i);
        if (j === i) s.removeAttribute("aria-hidden");
        else s.setAttribute("aria-hidden", "true");
      });
      anuncio.textContent = nombre(i);
    }

    const swiper = new window.Swiper(slider, {
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: movimientoReducido.matches ? 0 : 600,
      // Sin autoplay: se cambia con flechas, puntos, deslizando y con el teclado
      navigation: { prevEl: prev, nextEl: next },
      pagination: {
        el: "#slider-puntos",
        clickable: true,
        renderBullet: (i, clase) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = clase;
          b.setAttribute("aria-label", nombre(i));
          return b.outerHTML;
        },
      },
      // Solo captura las flechas del teclado cuando el foco está en el slider
      keyboard: { enabled: false, onlyInViewport: true, pageUpDown: false },
      a11y: { enabled: false }, // los nombres accesibles los ponemos nosotros (en español y con título)
    });
    slider.tabIndex = 0;
    const zona = $(".descubre__slider");
    const conFoco = () => (zona.contains(document.activeElement) ? swiper.keyboard.enable() : swiper.keyboard.disable());
    zona.addEventListener("focusin", conFoco);
    zona.addEventListener("focusout", () => queueMicrotask(conFoco));
    actualizarNombres(0);

    // Cambio del texto: sale con un fundido y un ligero desplazamiento y entra igual.
    // En móvil (una columna) la altura de la caja se anima del bloque viejo al nuevo.
    let revisionCambio = 0;
    function cambiarTexto(hasta, animar = true) {
      const revision = ++revisionCambio;
      const viejo = bloques.find((b) => b.classList.contains("es-activo"));
      const nuevo = bloques[hasta];
      // El último destino sustituye al anterior, sin acumular slides pendientes.
      const estado = getComputedStyle(viejo);
      const inicio = { opacity: estado.opacity, transform: estado.transform };
      bloques.forEach((b) => b.getAnimations?.().forEach((a) => a.cancel()));
      if (!animar || movimientoReducido.matches || !viejo.animate) {
        caja.getAnimations?.().forEach((a) => a.cancel());
        mostrarSolo(hasta);
        return;
      }
      if (viejo === nuevo) {
        nuevo.animate([inicio, { opacity: 1, transform: "none" }], { duration: 300, easing: "ease-out" });
        return;
      }
      const unaColumna = !vistaEscritorio.matches;
      const salida = viejo.animate([inicio, { opacity: 0, transform: "translateY(-8px)" }], { duration: 200, easing: "ease-in", fill: "forwards" });
      salida.finished.then(() => {
        if (revision !== revisionCambio) return;
        const altoAntes = caja.getBoundingClientRect().height;
        caja.getAnimations?.().forEach((a) => a.cancel());
        mostrarSolo(hasta);
        salida.cancel();
        if (unaColumna) {
          const altoDespues = caja.offsetHeight;
          caja.animate([{ height: `${altoAntes}px` }, { height: `${altoDespues}px` }], { duration: 300, easing: "ease-out" });
        }
        nuevo.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 300, easing: "ease-out" });
      }).catch(() => {});
    }

    swiper.on("slideChange", () => {
      const hasta = swiper.activeIndex;
      actualizarNombres(hasta);
      cambiarTexto(hasta);
      // Si se estaba leyendo más abajo y el principio del texto ha quedado por
      // encima de la cabecera, sube hasta el principio del texto nuevo
      const cabecera = $(".cabecera").getBoundingClientRect().bottom;
      if (caja.getBoundingClientRect().top < cabecera) {
        desplazarHasta(vistaEscritorio.matches ? seccion : caja);
      }
    });
    movimientoReducido.addEventListener("change", () => {
      swiper.params.speed = movimientoReducido.matches ? 0 : 600;
      if (movimientoReducido.matches) {
        swiper.setTransition(0);
        cambiarTexto(swiper.activeIndex, false);
      }
    });
  }

  /* ---------- Visor de imagen ampliada (infografía de Cuidados) ---------- */
  // <dialog> modal: atrapa el foco, se cierra con Esc, con el botón o pulsando fuera,
  // y el foco vuelve a la imagen que lo abrió.
  function iniciarVisor() {
    const botones = $$(".panel__ampliar");
    if (!botones.length) return;
    const foto = el("img", { clase: "visor__imagen", alt: "" });
    const cerrar = el("button", { clase: "visor__cerrar", type: "button", "aria-label": "Cerrar imagen ampliada" }, [
      el("span", { "aria-hidden": "true", texto: "×" }),
    ]);
    const marco = el("div", { clase: "visor__marco", tabindex: "0", role: "group", "aria-label": "Imagen ampliada. Usa las flechas para desplazarte." }, foto);
    const visor = el("dialog", { clase: "visor", "aria-label": "Imagen ampliada" }, [
      cerrar,
      marco,
    ]);
    document.body.append(visor);
    let origen = null;

    botones.forEach((boton) => {
      const img = $("img", boton.closest("figure"));
      // La imagen también abre el visor con el ratón o el dedo; el foco vuelve al botón
      img.addEventListener("click", () => boton.click());
      boton.addEventListener("click", () => {
        origen = boton;
        foto.src = img.currentSrc || img.src;
        foto.alt = img.alt;
        visor.classList.toggle("visor--animado", !movimientoReducido.matches);
        if (typeof visor.showModal === "function") visor.showModal();
        else window.open(foto.src, "_blank", "noopener"); // navegadores muy antiguos
        marco.scrollTo(0, 0);
        cerrar.focus();
      });
    });
    cerrar.addEventListener("click", () => visor.close());
    // Tab alterna entre «Cerrar» y la imagen desplazable, sin salir del visor.
    visor.addEventListener("keydown", (evento) => {
      if (evento.key === "Tab") {
        evento.preventDefault();
        (document.activeElement === cerrar ? marco : cerrar).focus({ preventScroll: true });
      }
    });
    // Pulsar fuera de la imagen (en el fondo oscuro) cierra
    visor.addEventListener("click", (evento) => {
      if (!evento.target.closest(".visor__imagen, .visor__cerrar")) visor.close();
    });
    visor.addEventListener("close", () => {
      if (origen) origen.focus();
      origen = null;
    });
  }

  /* ---------- Galería de Leo: 2 × 2 en pantallas anchas, carrusel en móvil ---------- */
  function iniciarGalerias() {
    const galerias = $$(".panel__galeria");
    const movil = window.matchMedia("(max-width: 699px)");
    if (!galerias.length) return;
    const estilosCargados = getComputedStyle(galerias[0]).getPropertyValue("--swiper-theme-color").trim();
    if (typeof window.Swiper !== "function" || !estilosCargados) {
      // Sin Swiper: en móvil, fila con desplazamiento horizontal (ver CSS)
      galerias.forEach((g) => {
        g.classList.add("panel__galeria--sin-swiper");
        $(".swiper-wrapper", g).tabIndex = 0;
      });
      return;
    }
    const activos = new Map();
    function ajustar() {
      galerias.forEach((g) => {
        const s = activos.get(g);
        if (movil.matches && !s) {
          activos.set(
            g,
            new window.Swiper(g, {
              slidesPerView: 1,
              spaceBetween: 16,
              speed: movimientoReducido.matches ? 0 : 400,
              // El panel puede estar oculto al iniciarse: se recalcula al mostrarse
              observer: true,
              observeParents: true,
              pagination: { el: $(".panel__galeria-puntos", g), clickable: true },
              a11y: {
                enabled: true,
                containerRoleDescriptionMessage: "carrusel",
                itemRoleDescriptionMessage: "imagen",
                slideLabelMessage: "Imagen {{index}} de {{slidesLength}}",
                paginationBulletMessage: "Ir a la imagen {{index}}",
                firstSlideMessage: "Primera imagen",
                lastSlideMessage: "Última imagen",
              },
            })
          );
        } else if (!movil.matches && s) {
          s.destroy(true, true);
          activos.delete(g);
        }
      });
    }
    movil.addEventListener("change", ajustar);
    movimientoReducido.addEventListener("change", () => {
      activos.forEach((s) => { s.params.speed = movimientoReducido.matches ? 0 : 400; });
    });
    ajustar();
  }

  /* ---------- Pestañas con activación automática (WAI-ARIA) ---------- */
  function iniciarPestanas() {
    const lista = $("#tarjetas");
    const pestanas = $$('[role="tab"]', lista);
    const paneles = $$(".panel", $("#paneles"));
    let panelActual = null;

    function activar(id, { animar = true } = {}) {
      const panel = paneles.find((p) => p.id === `panel-${id}`);
      if (!panel) return null;
      if (panel === panelActual) return panel;

      pestanas.forEach((pestana, indice) => {
        const seleccionada = pestana.getAttribute("aria-controls") === panel.id;
        pestana.setAttribute("aria-selected", String(seleccionada));
        pestana.tabIndex = seleccionada || (id === "bienvenida" && indice === 0) ? 0 : -1;
      });
      paneles.forEach((p) => {
        p.hidden = p !== panel;
        p.classList.remove("panel--entrando");
      });
      if (animar && !movimientoReducido.matches) panel.classList.add("panel--entrando");
      panelActual = panel;
      return panel;
    }

    pestanas.forEach((pestana, indice) => {
      // Los botones nativos también generan click con Enter y Espacio.
      pestana.addEventListener("click", (evento) => {
        const panel = activar(pestana.id.slice(4));
        // El click de teclado tiene detail=0: las flechas y Enter/Espacio conservan la vista de las tarjetas.
        if (panel && !vistaEscritorio.matches && evento.detail > 0) desplazarHasta(panel);
      });
      pestana.addEventListener("keydown", (evento) => {
        let siguiente;
        switch (evento.key) {
          case "ArrowRight":
          case "ArrowDown": siguiente = (indice + 1) % pestanas.length; break;
          case "ArrowLeft":
          case "ArrowUp": siguiente = (indice - 1 + pestanas.length) % pestanas.length; break;
          case "Home": siguiente = 0; break;
          case "End": siguiente = pestanas.length - 1; break;
          default: return;
        }
        evento.preventDefault();
        evento.stopPropagation();
        const nueva = pestanas[siguiente];
        activar(nueva.id.slice(4));
        nueva.focus();
      });
    });

    function actualizarOrientacion() {
      $("#pestanas").setAttribute("aria-orientation", vistaEscritorio.matches ? "horizontal" : "vertical");
    }
    vistaEscritorio.addEventListener("change", actualizarOrientacion);
    actualizarOrientacion();

    const inicial = C.panelInicial || "derma-vii";
    if (!activar(inicial, { animar: false })) {
      if (!activar("derma-vii", { animar: false }) && pestanas[0]) {
        activar(pestanas[0].id.slice(4), { animar: false });
      }
    }
    return activar;
  }

  /* ---------- Enlaces directos a las tarjetas ---------- */
  function iniciarAnclas(activar) {
    const pestanas = $$('[role="tab"]', $("#tarjetas"));
    let interaccionInicial = false;
    ["pointerdown", "keydown", "wheel"].forEach((tipo) => {
      document.addEventListener(tipo, () => { interaccionInicial = true; }, { once: true, passive: true });
    });

    function pestanaDeAncla(hash) {
      const pestana = document.getElementById(`tab-${hash.slice(1)}`);
      return pestanas.includes(pestana) ? pestana : null;
    }

    function abrirAncla(hash, { enfocar = false, inicial = false } = {}) {
      const pestana = pestanaDeAncla(hash);
      if (!pestana) return;
      const id = pestana.id.slice(4);
      activar(id, { animar: !inicial });
      if (enfocar) pestana.focus({ preventScroll: true });
      // Deja que el layout y Swiper terminen de ajustarse si acaba de cambiar el viewport.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if ((!inicial || !interaccionInicial) && window.location.hash === hash && pestana.getAttribute("aria-selected") === "true") {
          desplazarHasta(document.getElementById(id), !inicial);
        }
      }));
    }

    $("#menu").addEventListener("click", (evento) => {
      if (evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      const enlace = evento.target.closest('a[href^="#"]');
      const pestana = enlace && pestanaDeAncla(enlace.hash);
      if (!pestana) return;
      if (window.location.hash === enlace.hash) {
        // Sin hashchange, gestiona también el foco al volver al mismo enlace.
        evento.preventDefault();
        abrirAncla(enlace.hash, { enfocar: true });
        return;
      }
      activar(pestana.id.slice(4));
      pestana.focus({ preventScroll: true });
      // El enlace nativo actualiza el historial y baja a la tarjeta.
    });
    window.addEventListener("hashchange", () => abrirAncla(window.location.hash, { enfocar: true }));
    const anclaInicial = window.location.hash;
    abrirAncla(anclaInicial, { inicial: true });
    window.addEventListener("load", async () => {
      // Las fuentes pueden cambiar la altura del texto después del primer salto, sobre todo en móvil.
      await document.fonts.ready;
      const pestana = pestanaDeAncla(anclaInicial);
      if (!interaccionInicial && window.location.hash === anclaInicial && pestana?.getAttribute("aria-selected") === "true") {
        desplazarHasta(document.getElementById(anclaInicial.slice(1)), false);
      }
    }, { once: true });
  }

  rellenarTextos();
  rellenarMenu();
  rellenarDescubre();
  rellenarTarjetas();
  rellenarContacto();
  iniciarMenu();
  iniciarSlider();
  iniciarVisor();
  iniciarGalerias();
  const activarPanel = iniciarPestanas();
  iniciarAnclas(activarPanel);
})();
