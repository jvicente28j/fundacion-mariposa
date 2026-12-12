/*
 * animacion-mascota.js — intro y vuelo de la mascota (versión 2, en capas)
 *
 * 1. Al cargar: la mascota grande (pose baile) aletea en el centro de la intro.
 * 2. Al empezar el scroll, la pose de baile se funde con la mascota en capas
 *    (cuerpo + dos alas). Las alas aletean de verdad (scaleX desde la unión
 *    con el cuerpo) y aletean más deprisa cuanto más rápido se hace scroll.
 * 3. La mascota vuela por una curva (MotionPathPlugin) con scrub suavizado,
 *    balanceo, inclinación según la dirección y una estela de puntos, y se
 *    encoge de forma continua hasta posarse en el hueco de la cabecera.
 * 4. En la cabecera se queda la misma mascota, aleteando despacio.
 * 5. El titular y la frase de la intro se desvanecen al despegar.
 * 6. Al volver arriba, todo se deshace (scrub lo revierte solo).
 * 7. Con prefers-reduced-motion: reduce no hay vuelo ni aleteo: la mascota
 *    está quieta en la cabecera y el contenido se ve desde el principio.
 *
 * Si GSAP no carga, la web se queda estática (igual que en modo reducido).
 */
(function () {
  "use strict";
  if (!window.gsap || !window.ScrollTrigger || !window.MotionPathPlugin) return;
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

  const C = window.CONTENIDO || CONTENIDO;
  const intro = document.querySelector(".intro");
  const fotoIntro = document.getElementById("mascota-intro");
  const hueco = document.getElementById("hueco-mascota");
  const fotoCabecera = document.getElementById("mascota-cabecera");
  const desliza = document.querySelector(".intro__desliza");
  const textosIntro = gsap.utils.toArray(".intro__titulo, .intro__texto");
  if (!intro || !fotoIntro || !hueco || !fotoCabecera) return;

  // Proporción de las capas (las tres imágenes miden 265 × 249)
  const PROP_CAPAS = 265 / 249;
  // Recorrido en coordenadas normalizadas: (0,0) = mascota de la intro,
  // (1,1) = hueco de la cabecera. Primero sube (el titular está debajo) y
  // luego planea hacia el hueco con una curva suave.
  const RECORRIDO = [
    { x: 0, y: 0 },
    { x: 0.12, y: 0.42 },
    { x: 0.5, y: 0.72 },
    { x: 0.88, y: 0.9 },
    { x: 1, y: 1 },
  ];
  const suavizarRecorrido = gsap.parseEase("sine.inOut");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", (context) => {
    /* ---------- Montaje de la mascota voladora ----------
       volador (fixed: posición + escala)
         └ balanceo (sube/baja e inclinación)
             ├ img baile (solo al principio)
             └ capas: ala izquierda, ala derecha (detrás) y cuerpo (delante) */
    const crear = (tag, clase) => {
      const n = document.createElement(tag);
      if (clase) n.className = clase;
      return n;
    };
    const imagen = (src, clase) => {
      const img = crear("img", clase);
      img.src = src;
      img.alt = "";
      img.decoding = "async";
      return img;
    };
    const volador = crear("div", "mascota-voladora");
    volador.setAttribute("aria-hidden", "true");
    const balanceo = crear("div", "mascota-voladora__balanceo");
    const baile = imagen(C.mascota.baile.src, "mascota-voladora__baile");
    const capas = crear("div", "mascota-capas");
    const alaIzq = imagen(C.mascota.capas.alaIzquierda, "mascota-capas__ala mascota-capas__ala--izquierda");
    const alaDer = imagen(C.mascota.capas.alaDerecha, "mascota-capas__ala mascota-capas__ala--derecha");
    const cuerpo = imagen(C.mascota.capas.cuerpo, "mascota-capas__cuerpo");
    capas.append(alaIzq, alaDer, cuerpo);
    balanceo.append(baile, capas);
    volador.append(balanceo);

    // Estela: un path SVG de puntos que sigue a la mascota
    const SVG = "http://www.w3.org/2000/svg";
    const estela = document.createElementNS(SVG, "svg");
    estela.setAttribute("class", "mascota-estela");
    estela.setAttribute("aria-hidden", "true");
    const trazo = document.createElementNS(SVG, "path");
    estela.append(trazo);

    document.body.append(estela, volador);
    document.documentElement.classList.add("con-vuelo");

    /* ---------- Medidas ---------- */
    const cajaIntro = fotoIntro.parentElement; // el contenedor no aletea
    let W = 0, H = 0, S = { x: 0, y: 0 }, E = { x: 0, y: 0 }, escalaFinal = 1;
    function medir() {
      // Origen: centro de la mascota de la intro con la página arriba del todo
      const r = cajaIntro.getBoundingClientRect();
      W = r.width;
      H = r.height;
      S = { x: r.left + W / 2, y: r.top + window.scrollY + H / 2 };
      // Destino: centro del hueco de la cabecera (la cabecera es fija)
      const h = hueco.getBoundingClientRect();
      E = { x: h.left + h.width / 2, y: h.top + h.height / 2 };
      // Las capas ocupan todo el alto de la caja; que quepan en el hueco
      escalaFinal = Math.min(h.width / (H * PROP_CAPAS), h.height / H);
      gsap.set(volador, { width: W, height: H });
      estela.setAttribute("viewBox", `0 0 ${window.innerWidth} ${window.innerHeight}`);
      dibujarEstelaCompleta();
    }

    /* ---------- Estado del vuelo ----------
       La línea de tiempo (con scrub) solo mueve objetos "proxy"; render()
       traduce esos valores a píxeles. Así el recorrido se adapta solo a
       cualquier tamaño de pantalla. */
    let vuelo = null;
    let enVuelo = false;
    let posada = false;
    const punto = { x: 0, y: 0 }; // posición normalizada sobre RECORRIDO
    const estado = { escala: 0, mezcla: 0, textos: 0 };
    const ponerCss = gsap.quickSetter(volador, "css");
    const aPixeles = (p) => ({ x: S.x + p.x * (E.x - S.x), y: S.y + p.y * (E.y - S.y) });

    // Puntos de la curva ya en píxeles, para la estela
    let curva = [];
    let ultimoTramo = -1;
    function dibujarEstelaCompleta() {
      const muestra = { x: 0, y: 0 };
      const t = gsap.to(muestra, { motionPath: { path: RECORRIDO, curviness: 1.25 }, duration: 1, ease: "none", paused: true });
      curva = [];
      for (let i = 0; i <= 60; i++) {
        t.progress(i / 60);
        curva.push(aPixeles(muestra));
      }
      t.kill();
      ultimoTramo = -1; // las coordenadas cambian al redimensionar aunque el progreso sea el mismo
    }
    function actualizarEstela(p) {
      // Se va trazando mientras vuela y se desvanece al llegar
      // La muestra debe seguir la misma aceleración que el punto animado.
      const tramo = Math.round(suavizarRecorrido(p) * 60);
      if (tramo !== ultimoTramo) {
        ultimoTramo = tramo;
        const pts = curva.slice(0, Math.max(tramo, 1) + 1);
        trazo.setAttribute("d", pts.length > 1 ? "M" + pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("L") : "");
      }
      const visible = p < 0.03 ? p / 0.03 : p > 0.7 ? Math.max(0, 1 - (p - 0.7) / 0.28) : 1;
      estela.style.opacity = (0.7 * visible).toFixed(3);
    }

    function render() {
      const p = vuelo ? vuelo.progress() : 0;
      const pos = aPixeles(punto);
      const s = 1 + (escalaFinal - 1) * estado.escala;
      ponerCss({ x: pos.x - W / 2, y: pos.y - H / 2, scale: s });
      baile.style.opacity = (1 - estado.mezcla).toFixed(3);
      capas.style.opacity = estado.mezcla.toFixed(3);
      baile.classList.toggle("aleteando", estado.mezcla < 0.5);
      actualizarEstela(p);
      enVuelo = p > 0.002 && p < 0.998;
      posada = p >= 0.998;
    }

    /* ---------- Línea de tiempo del vuelo (scrub) ---------- */
    const recorridoScroll = () => Math.max(intro.offsetHeight * 0.9, 320);
    vuelo = gsap.timeline({
      defaults: { duration: 1, ease: "none" },
      onUpdate: render,
      scrollTrigger: {
        trigger: intro,
        start: 0,
        end: () => "+=" + recorridoScroll(),
        scrub: 1.2,
        invalidateOnRefresh: true,
        onRefreshInit: medir,
        onRefresh: render,
      },
    });
    vuelo
      .to(punto, { motionPath: { path: RECORRIDO, curviness: 1.25 }, ease: suavizarRecorrido }, 0)
      // Se encoge antes de acercarse a la cabecera, para no tapar el nombre
      .to(estado, { escala: 1, ease: "power2.out" }, 0)
      .to(estado, { mezcla: 1, duration: 0.08 }, 0)
      // El titular y la frase se desvanecen y suben a la mitad de velocidad que la
      // página, para no meterse debajo de la mascota mientras aún es grande.
      .to(textosIntro, { opacity: 0, y: () => recorridoScroll() * 0.3 * 0.5, duration: 0.3, ease: "none" }, 0);
    if (desliza) vuelo.to(desliza, { autoAlpha: 0, duration: 0.06 }, 0);

    /* ---------- Aleteo, balanceo e inclinación (siempre en marcha) ---------- */
    // Cada ala se pliega en horizontal desde su unión con el cuerpo
    const aleteo = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 0.16, ease: "sine.inOut" } });
    aleteo
      .fromTo(alaIzq, { scaleX: 1 }, { scaleX: 0.3 }, 0)
      .fromTo(alaDer, { scaleX: 1 }, { scaleX: 0.3 }, 0);

    const ponerRotacion = gsap.quickSetter(balanceo, "rotation", "deg");
    const ponerSubida = gsap.quickSetter(balanceo, "yPercent");
    const st = vuelo.scrollTrigger;
    let velocidadSuave = 0;
    let ritmo = 0.35;
    let inclinacion = 0;
    let fase = 0;
    function latido(tiempo, delta) {
      const dt = Math.min(delta, 50) / 1000;
      // Velocidad del scroll suavizada (px/s); baja sola al parar
      const v = st ? st.getVelocity() : 0;
      velocidadSuave += (v - velocidadSuave) * Math.min(1, dt * 6);
      const rapidez = Math.min(Math.abs(velocidadSuave) / 1500, 1.6);
      // Ritmo del aleteo: lento en reposo (cabecera), vivo en vuelo, más con scroll rápido
      const objetivo = posada ? 0.35 : enVuelo ? 1 + rapidez : 0.6;
      ritmo += (objetivo - ritmo) * Math.min(1, dt * 3);
      aleteo.timeScale(ritmo);
      // Inclinación hacia donde va: a la derecha al bajar la página, al revés al subir
      const objetivoInclinacion = enVuelo ? gsap.utils.clamp(-14, 14, velocidadSuave / 90) : 0;
      inclinacion += (objetivoInclinacion - inclinacion) * Math.min(1, dt * 5);
      ponerRotacion(inclinacion);
      // Balanceo arriba y abajo, solo mientras vuela
      fase += dt * 5.2;
      const p = vuelo.progress();
      ponerSubida(Math.sin(fase) * 6 * Math.sin(Math.PI * p));
    }
    gsap.ticker.add(latido);

    medir();
    render();

    /* ---------- Aparición progresiva del contenido ---------- */
    // Solo opacidad (nunca visibility): lo que aún no ha aparecido sigue siendo
    // enfocable con el teclado. Las tarjetas y el panel no se desplazan porque
    // son destino de anclas y un transform descolocaría el salto. El titular y
    // la frase de la intro no están aquí: los controla el vuelo (y su entrada
    // es una animación CSS).
    const conDesplazamiento = gsap.utils.toArray(".descubre__texto, .descubre__slider, .pie .contenedor > *");
    const soloFundido = gsap.utils.toArray(".tarjeta, .paneles");
    const pendientes = new Set([...conDesplazamiento, ...soloFundido]);
    // Los fundidos creados después (scroll/foco) también deben revertirse al reducir movimiento.
    context.add("mostrar", (lote) => {
      lote = lote.filter((el) => pendientes.delete(el));
      if (lote.length)
        gsap.to(lote, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.12, overwrite: true });
    });
    const mostrar = context.mostrar;
    gsap.set(conDesplazamiento, { opacity: 0, y: 36 });
    gsap.set(soloFundido, { opacity: 0 });
    ScrollTrigger.batch([...pendientes], { start: "top 90%", end: "max", once: true, onEnter: mostrar });
    // Si el foco del teclado llega a algo que aún no se ve, mostrarlo ya
    const alEnfocar = (evento) => {
      for (const el of pendientes) if (el.contains(evento.target)) mostrar([el]);
    };
    document.addEventListener("focusin", alEnfocar);
    // Lo que está muy abajo (el final del pie) puede no llegar nunca al 90 % de la
    // pantalla: al tocar el fondo de la página se muestra todo lo pendiente.
    const alFondo = () => {
      const fondo = document.documentElement.scrollHeight - window.innerHeight - 4;
      if (pendientes.size && window.scrollY >= fondo) mostrar([...pendientes]);
    };
    window.addEventListener("scroll", alFondo, { passive: true });

    // Las fuentes y las imágenes cambian alturas: recalcular al terminar de cargar
    const recalcular = () => ScrollTrigger.refresh();
    window.addEventListener("load", recalcular, { once: true });
    if (document.fonts) document.fonts.ready.then(recalcular);

    // Al quitar la animación (p. ej. si el usuario activa "reducir movimiento")
    return () => {
      gsap.ticker.remove(latido);
      aleteo.kill();
      volador.remove();
      estela.remove();
      document.removeEventListener("focusin", alEnfocar);
      window.removeEventListener("scroll", alFondo);
      document.documentElement.classList.remove("con-vuelo");
    };
  });
})();
