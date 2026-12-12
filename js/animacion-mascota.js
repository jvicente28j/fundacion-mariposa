/*
 * animacion-mascota.js — despegue, vuelo con rizo y aterrizaje de la mascota
 *
 * La mascota es siempre la misma, en capas (ala izquierda, ala derecha y
 * cuerpo), y su sombra es un elemento aparte en el suelo de la intro.
 *
 * 1. Reposo (en la intro): aleteo lento y pequeño y una leve respiración.
 * 2. Despegue (por tiempo, ~0,7 s, al empezar el scroll): se agacha abriendo
 *    las alas, se estira y salta aleteando rápido, y vuelve a su forma en el
 *    aire. La sombra se encoge y se desvanece.
 * 3. Vuelo (con scrub, ligado al scroll): sube, hace un rizo vertical de 360°
 *    (queda boca abajo arriba del todo) y planea hasta el hueco de la
 *    cabecera mientras se encoge de forma continua. El aleteo sigue la
 *    velocidad del scroll y se acelera en el rizo.
 * 4. En la cabecera se queda aleteando despacio, en reposo.
 * 5. Si se vuelve arriba del todo, aterriza con un amortiguado y vuelve la sombra.
 * 6. Con prefers-reduced-motion: reduce no hay animación: la mascota está
 *    quieta en la cabecera (y en la intro) y el contenido se ve desde el principio.
 *
 * Si GSAP no carga, la web se queda estática (igual que en modo reducido).
 */
(function () {
  "use strict";
  if (!window.gsap || !window.ScrollTrigger || !window.MotionPathPlugin) return;
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
  const MP = MotionPathPlugin;

  const C = window.CONTENIDO || CONTENIDO;
  const intro = document.querySelector(".intro");
  const cajaIntro = document.getElementById("mascota-intro");
  const sombra = document.querySelector(".intro__sombra");
  const hueco = document.getElementById("hueco-mascota");
  const desliza = document.querySelector(".intro__desliza");
  const textosIntro = gsap.utils.toArray(".intro__titulo, .intro__texto");
  if (!intro || !cajaIntro || !hueco) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", (context) => {
    /* ---------- Montaje ----------
       volador (fixed: posición, escala y giro del rizo)
         └ salto (agacharse / estirarse / saltar, desde los pies)
             └ balanceo (sube y baja, inclinación)
                 ├ ala izquierda, ala derecha (detrás)
                 └ cuerpo (delante; respira) */
    const div = (clase) => {
      const n = document.createElement("div");
      n.className = clase;
      return n;
    };
    const imagen = (src, clase) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.className = clase;
      return img;
    };
    const volador = div("mascota-voladora");
    volador.setAttribute("aria-hidden", "true");
    const salto = div("mascota-voladora__salto");
    const balanceo = div("mascota-voladora__balanceo");
    const alaIzq = imagen(C.mascota.capas.alaIzquierda, "mascota-capas__ala mascota-capas__ala--izquierda");
    const alaDer = imagen(C.mascota.capas.alaDerecha, "mascota-capas__ala mascota-capas__ala--derecha");
    const cuerpo = imagen(C.mascota.capas.cuerpo, "mascota-capas__cuerpo");
    balanceo.append(alaIzq, alaDer, cuerpo);
    salto.append(balanceo);
    volador.append(salto);
    document.body.append(volador);
    document.documentElement.classList.add("con-vuelo");

    /* ---------- Recorrido en píxeles (se recalcula al cambiar el tamaño) ----------
       Tres tramos: subida → rizo (círculo completo) → planeo hasta el hueco.
       MotionPathPlugin convierte cada tramo en una curva medida y da la
       posición en cualquier punto (getPositionOnPath). */
    let W = 0, H = 0, escalaFinal = 1, R = 0;
    let tramos = []; // { raw, largo, rizo }
    function medir() {
      const vw = window.innerWidth;
            const r = cajaIntro.getBoundingClientRect();
      W = r.width;
      H = r.height;
      // Origen: centro de la mascota de la intro con la página arriba del todo
      const S = { x: r.left + W / 2, y: r.top + window.scrollY + H / 2 };
      // Destino: centro del hueco de la cabecera (la cabecera es fija)
      const h = hueco.getBoundingClientRect();
      const E = { x: h.left + h.width / 2, y: h.top + h.height / 2 };
      escalaFinal = Math.min(h.width / W, h.height / H);
      // Rizo: radio según la pantalla, centrado en horizontal y en la parte alta
      // (justo bajo la cabecera), para no bajar hacia el titular ni hacia Descubre
      R = Math.min(vw * 0.18, 140);
      const altoCabecera = h.bottom + 8;
      const cx = vw / 2;
      const cy = altoCabecera + R + 0.3 * H;
      const B = { x: cx, y: cy + R }; // entrada y salida del rizo (abajo)
      const n = (v) => v.toFixed(1);
      const subida = `M${n(S.x)},${n(S.y)} C${n(S.x - 0.3 * R)},${n(S.y - 0.9 * R)} ${n(B.x - 2.2 * R)},${n(B.y)} ${n(B.x)},${n(B.y)}`;
      // Rizo de montaña rusa: entra hacia la derecha, sube por la derecha,
      // pasa boca abajo por arriba y baja por la izquierda (dos semicírculos)
      const rizo = `M${n(B.x)},${n(B.y)} A${n(R)},${n(R)} 0 0 0 ${n(cx)},${n(cy - R)} A${n(R)},${n(R)} 0 0 0 ${n(B.x)},${n(B.y)}`;
      const planeo = `M${n(B.x)},${n(B.y)} C${n(B.x + 2 * R)},${n(B.y)} ${n(E.x)},${n(E.y + 2.4 * R)} ${n(E.x)},${n(E.y)}`;
      tramos = [subida, rizo, planeo].map((d, i) => {
        const raw = MP.stringToRawPath(d);
        MP.cacheRawPathMeasurements(raw);
        return { raw, largo: raw.totalLength, rizo: i === 1 };
      });
      gsap.set(volador, { width: W, height: H, xPercent: -50, yPercent: -50, transformOrigin: "50% 50%" });
    }

    // Reparto del avance entre tramos, a mano (no según su longitud): así el
    // rizo dura lo bastante para verse como una sola vuelta lenta y clara.
    const REPARTO = [0.25, 0.45, 0.3]; // subida, rizo, planeo
    const suaveTramo = gsap.parseEase("sine.inOut"); // entrada y salida suaves en cada tramo
    const suavePaso = (a, b, x) => {
      const k = Math.min(Math.max((x - a) / (b - a), 0), 1);
      return k * k * (3 - 2 * k);
    };

    // Posición, giro y "cuánto rizo" para un avance t (0..1) del recorrido
    function enRecorrido(t) {
      t = Math.min(Math.max(t, 0), 1);
      let inicio = 0;
      for (let i = 0; i < tramos.length; i++) {
        const fin = inicio + REPARTO[i];
        if (t <= fin || i === tramos.length - 1) {
          const local = suaveTramo(Math.min((t - inicio) / REPARTO[i], 1));
          const tr = tramos[i];
          const pos = MP.getPositionOnPath(tr.raw, local, false);
          // En el rizo la mascota gira siguiendo la curva (como autoRotate) con el
          // MISMO avance que su posición en el círculo: una sola vuelta, de 0° al
          // entrar a -180° (boca abajo) arriba y -360° al salir.
          const giro = tr.rizo ? -360 * local : 0;
          // Ventana suave alrededor del rizo: ahí no hay balanceo ni inclinación
          const rizo = suavePaso(0.2, 0.25, t) * (1 - suavePaso(0.7, 0.75, t));
          return { x: pos.x, y: pos.y, giro, rizo };
        }
        inicio = fin;
      }
      return { x: 0, y: 0, giro: 0, rizo: 0 };
    }

    /* ---------- Vuelo ligado al scroll (scrub) ---------- */
    const avance = { t: 0 };
    // Durante el despegue el vuelo se retiene (liberado 0 → 1): aunque el scroll
    // sea muy rápido, primero se agacha y salta, y luego alcanza al scroll.
    const retencion = { liberado: 1 };
    const estado = { escala: 0 };
    let enRizo = 0;
    let enVuelo = false;
    let posada = false;
    let fase = "suelo"; // suelo | despegando | aire | aterrizando
    let vuelo = null;
    const ponerVolador = gsap.quickSetter(volador, "css");
    function render() {
      const p = vuelo ? vuelo.progress() : 0;
      const pos = enRecorrido(avance.t * retencion.liberado);
      const s = 1 + (escalaFinal - 1) * estado.escala * retencion.liberado;
      ponerVolador({ x: pos.x, y: pos.y, scale: s, rotation: pos.giro });
      enRizo = pos.rizo;
      enVuelo = p > 0.002 && p < 0.998;
      posada = p >= 0.998;
    }

    // Recorrido corto: la sección Descubre empieza a subir mientras vuela
    const recorridoScroll = () => Math.max(intro.offsetHeight * 0.8, 360);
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
        onUpdate: (self) => {
          if (self.progress > 0 && fase === "suelo") despegar();
        },
      },
    });
    vuelo
      .to(avance, { t: 1 }, 0) // sin ease global: cada tramo lleva el suyo
      // La escala baja de forma continua durante todo el vuelo, también en el rizo
      .to(estado, { escala: 1, ease: "power1.out" }, 0)
      // El titular y la frase se desvanecen y suben a la mitad de velocidad que la
      // página, para no meterse debajo de la mascota mientras aún es grande.
      .to(textosIntro, { opacity: 0, y: () => recorridoScroll() * 0.15 * 0.5, duration: 0.15 }, 0);
    if (desliza) vuelo.to(desliza, { autoAlpha: 0, duration: 0.06 }, 0);

    /* ---------- Despegue y aterrizaje (por tiempo, no con el scroll) ---------- */
    // Las alas: frecuencia (aleteos/s) y amplitud (0 = abiertas del todo)
    const alas = { frecuencia: 1.2, amplitud: 0.16 };
    if (sombra) gsap.set(sombra, { transformOrigin: "46% 91%" });
    const despegue = gsap.timeline({
      paused: true,
      onComplete: () => { fase = "aire"; },
    });
    despegue
      // (a) Anticipación: se agacha y abre las alas del todo
      .to(salto, { scaleX: 1.06, scaleY: 0.9, duration: 0.22, ease: "power2.out" }, 0)
      .to(alas, { amplitud: 0, frecuencia: 2, duration: 0.18, ease: "power1.out" }, 0)
      // (b) Impulso: se estira y salta con aleteo rápido; la sombra se queda abajo
      .to(salto, { scaleX: 0.95, scaleY: 1.08, yPercent: -14, duration: 0.2, ease: "power2.out" }, 0.22)
      .to(alas, { amplitud: 0.75, frecuencia: 7, duration: 0.08 }, 0.22)
      // (c) Ya en el aire: vuelve a su forma y pasa al ritmo de vuelo
      .to(salto, { scaleX: 1, scaleY: 1, yPercent: 0, duration: 0.28, ease: "sine.inOut" }, 0.42)
      .to(alas, { frecuencia: 3.5, amplitud: 0.6, duration: 0.28 }, 0.42)
      // El vuelo se suelta a partir del impulso y alcanza al scroll con suavidad
      .fromTo(retencion, { liberado: 0 }, { liberado: 1, duration: 0.9, ease: "power2.inOut", onUpdate: () => render() }, 0.3);
    if (sombra) despegue.to(sombra, { scale: 0.4, opacity: 0, duration: 0.4, ease: "power1.in" }, 0.22);

    const aterrizaje = gsap.timeline({
      paused: true,
      onComplete: () => {
        fase = "suelo";
        // El scroll puede haber vuelto a bajar mientras terminaba el amortiguado.
        if (vuelo.scrollTrigger.progress > 0) despegar();
      },
    });
    aterrizaje
      .to(alas, { frecuencia: 1.2, amplitud: 0.16, duration: 0.5 }, 0)
      // Amortiguado: se aplasta un poco al tocar el suelo y recupera su forma
      .to(salto, { scaleX: 1.05, scaleY: 0.93, yPercent: 0, duration: 0.14, ease: "power2.out" }, 0.05)
      .to(salto, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1, 0.45)" }, 0.19);
    if (sombra) aterrizaje.to(sombra, { scale: 1, opacity: 1, duration: 0.35, ease: "power1.out" }, 0);

    function despegar() {
      fase = "despegando";
      aterrizaje.pause();
      despegue.restart();
    }
    function aterrizar() {
      fase = "aterrizando";
      despegue.pause();
      aterrizaje.restart();
    }

    /* ---------- Aleteo, respiración, balanceo e inclinación (por tiempo) ---------- */
    const ponerAlaIzq = gsap.quickSetter(alaIzq, "scaleX");
    const ponerAlaDer = gsap.quickSetter(alaDer, "scaleX");
    const ponerRespiracion = gsap.quickSetter(cuerpo, "scaleY");
    const ponerBalanceo = gsap.quickSetter(balanceo, "css");
    const st = vuelo.scrollTrigger;
    let velocidadSuave = 0;
    let faseAlas = 0;
    let faseRespiracion = 0;
    let faseBalanceo = 0;
    let inclinacion = 0;
    let respira = 1;
    function latido(tiempo, delta) {
      const dt = Math.min(delta, 50) / 1000;
      const suave = (k) => Math.min(1, dt * k);
      // Velocidad del scroll suavizada (px/s); baja sola al parar
      velocidadSuave += ((st ? st.getVelocity() : 0) - velocidadSuave) * suave(6);
      const rapidez = Math.min(Math.abs(velocidadSuave) / 1500, 1.5);

      // Si vuelve arriba del todo (y la animación ya ha llegado), aterriza
      if (fase === "aire" && vuelo.progress() < 0.002 && st.progress === 0) aterrizar();

      // Ritmo de las alas según la fase (en el despegue lo marca su línea de tiempo)
      if (fase === "aire") {
        const objetivo = posada
          ? { frecuencia: 1.1, amplitud: 0.2 }
          : { frecuencia: (3.2 + rapidez * 2.5) * (1 + 0.15 * enRizo), amplitud: 0.6 };
        alas.frecuencia += (objetivo.frecuencia - alas.frecuencia) * suave(3);
        alas.amplitud += (objetivo.amplitud - alas.amplitud) * suave(3);
      }
      faseAlas += dt * alas.frecuencia * Math.PI * 2;
      const pliegue = 1 - alas.amplitud * (0.5 - 0.5 * Math.cos(faseAlas));
      ponerAlaIzq(pliegue);
      ponerAlaDer(pliegue);

      // Respiración (scaleY ±1,5 %) solo en reposo: en el suelo o en la cabecera
      const enReposo = fase === "suelo" || (fase === "aire" && posada);
      respira += ((enReposo ? 1 : 0) - respira) * suave(3);
      faseRespiracion += dt * Math.PI * 2 * 0.45;
      ponerRespiracion(1 + 0.015 * Math.sin(faseRespiracion) * respira);

      // Balanceo e inclinación solo en vuelo, y nunca en el rizo ni a su entrada o
      // salida (ya gira solo): ninguna otra rotación se suma a la vuelta
      const libre = enVuelo ? 1 - enRizo : 0;
      const objetivoInclinacion = gsap.utils.clamp(-10, 10, velocidadSuave / 110) * libre;
      inclinacion += (objetivoInclinacion - inclinacion) * suave(5);
      faseBalanceo += dt * 5;
      const p = vuelo.progress();
      ponerBalanceo({ rotation: inclinacion * libre, yPercent: Math.sin(faseBalanceo) * 5 * Math.sin(Math.PI * p) * libre });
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
      volador.remove();
      document.removeEventListener("focusin", alEnfocar);
      window.removeEventListener("scroll", alFondo);
      document.documentElement.classList.remove("con-vuelo");
    };
  });
})();
