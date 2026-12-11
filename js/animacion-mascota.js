/*
 * animacion-mascota.js — intro y vuelo de la mascota (GSAP + ScrollTrigger)
 *
 * 1. Al cargar: la mascota grande (pose baile) aletea en el centro de la intro.
 * 2. Al hacer scroll (scrub): pasa a pose vuelo, se encoge y vuela en curva
 *    hasta el hueco de la cabecera, donde queda en pose frente.
 * 3. El contenido aparece con fundidos suaves al entrar en pantalla.
 * 4. Al volver arriba, el vuelo se deshace (scrub lo revierte solo).
 * 5. Con prefers-reduced-motion: reduce no hay animación: la mascota está
 *    en la cabecera y todo el contenido se ve desde el principio.
 *
 * Si GSAP no carga, la web se queda estática (que es también correcta).
 */
(function () {
  "use strict";
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const C = window.CONTENIDO || CONTENIDO;
  const intro = document.querySelector(".intro");
  const fotoIntro = document.getElementById("mascota-intro");
  const hueco = document.getElementById("hueco-mascota");
  const fotoCabecera = document.getElementById("mascota-cabecera");
  const desliza = document.querySelector(".intro__desliza");
  if (!intro || !fotoIntro || !hueco || !fotoCabecera) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    /* ---------- La mascota voladora ----------
       Es una capa fija (position: fixed) con las tres poses superpuestas.
       Se coloca encima de la mascota de la intro y viaja hasta el hueco. */
    const volador = document.createElement("div");
    volador.className = "mascota-voladora";
    volador.setAttribute("aria-hidden", "true");
    const aleteo = document.createElement("div");
    aleteo.className = "mascota-voladora__aleteo";
    const poses = {};
    ["baile", "vuelo", "frente"].forEach((nombre) => {
      const img = document.createElement("img");
      img.src = C.mascota[nombre].src;
      img.alt = "";
      img.className = `mascota-voladora__pose mascota-voladora__pose--${nombre}`;
      aleteo.append(img);
      poses[nombre] = img;
    });
    volador.append(aleteo);
    document.body.append(volador);
    document.documentElement.classList.add("con-vuelo");

    // Posición de la mascota de la intro con la página arriba del todo
    const caja = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left, y: r.top + window.scrollY, w: r.width, h: r.height };
    };
    let origen = caja(fotoIntro);
    let destino = hueco.getBoundingClientRect();
    function medir() {
      origen = caja(fotoIntro);
      destino = hueco.getBoundingClientRect();
      gsap.set(volador, { width: origen.w, height: origen.h });
    }
    medir();

    let poseActual = "";
    function ponerPose(nombre) {
      if (nombre === poseActual) return;
      poseActual = nombre;
      for (const [n, img] of Object.entries(poses)) img.classList.toggle("es-visible", n === nombre);
      aleteo.classList.toggle("aleteando", nombre !== "frente");
    }

    function alActualizar(self) {
      const p = self.progress;
      ponerPose(p < 0.04 ? "baile" : p > 0.97 ? "frente" : "vuelo");
      // Al llegar, la mascota "se posa": se ve la imagen real de la cabecera
      const posada = p >= 0.999;
      volador.style.visibility = posada ? "hidden" : "visible";
      fotoCabecera.style.visibility = posada ? "visible" : "hidden";
    }

    // Escala final: que la mascota quepa en el hueco de la cabecera
    const escalaFinal = () => Math.min(destino.width / origen.w, destino.height / origen.h);
    // Desplazamiento para centrar la mascota escalada en el hueco
    const xFinal = () => destino.left + (destino.width - origen.w * escalaFinal()) / 2;
    const yFinal = () => destino.top + (destino.height - origen.h * escalaFinal()) / 2;

    gsap.set(volador, { x: origen.x, y: origen.y, scale: 1, transformOrigin: "0 0" });

    const vuelo = gsap.timeline({
      defaults: { duration: 1 },
      scrollTrigger: {
        trigger: intro,
        start: 0,
        end: () => "+=" + Math.max(intro.offsetHeight * 0.85, 300),
        scrub: 0.6,
        invalidateOnRefresh: true,
        onRefreshInit: medir,
        onUpdate: alActualizar,
        onRefresh: alActualizar,
      },
    });
    // x e y con curvas de aceleración distintas => la trayectoria es una curva
    vuelo
      .fromTo(volador, { x: () => origen.x }, { x: xFinal, ease: "power1.out" }, 0)
      .fromTo(volador, { y: () => origen.y }, { y: yFinal, ease: "power2.in" }, 0)
      .fromTo(volador, { scale: 1 }, { scale: escalaFinal, ease: "power1.inOut" }, 0)
      .fromTo(volador, { rotation: 0 }, { rotation: -8, ease: "sine.inOut", duration: 0.5, yoyo: true, repeat: 1 }, 0);
    if (desliza) vuelo.to(desliza, { autoAlpha: 0, y: -10, duration: 0.2, ease: "none" }, 0);

    alActualizar(vuelo.scrollTrigger);

    /* ---------- Aparición progresiva del contenido ---------- */
    // Solo opacidad (nunca visibility): lo que aún no ha aparecido sigue siendo
    // enfocable con el teclado. Las tarjetas y el panel no se desplazan porque
    // son destino de anclas y un transform descolocaría el salto.
    const conDesplazamiento = gsap.utils.toArray(
      ".intro__titulo, .intro__texto, .descubre__texto, .descubre__slider, .pie .contenedor > *"
    );
    const soloFundido = gsap.utils.toArray(".tarjeta, .paneles");
    const pendientes = new Set([...conDesplazamiento, ...soloFundido]);
    const mostrar = (lote) => {
      lote = lote.filter((el) => pendientes.delete(el));
      if (lote.length)
        gsap.to(lote, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.12, overwrite: true });
    };
    gsap.set(conDesplazamiento, { opacity: 0, y: 36 });
    gsap.set(soloFundido, { opacity: 0 });
    ScrollTrigger.batch([...pendientes], { start: "top 90%", end: "max", once: true, onEnter: mostrar });
    // Si el foco del teclado llega a algo que aún no se ve, mostrarlo ya
    const alEnfocar = (evento) => {
      for (const el of pendientes) if (el.contains(evento.target)) mostrar([el]);
    };
    document.addEventListener("focusin", alEnfocar);

    // Las fuentes y las imágenes cambian alturas: recalcular al terminar de cargar
    const recalcular = () => ScrollTrigger.refresh();
    window.addEventListener("load", recalcular, { once: true });
    if (document.fonts) document.fonts.ready.then(recalcular);

    // Al quitar la animación (p. ej. si el usuario activa "reducir movimiento")
    return () => {
      volador.remove();
      document.removeEventListener("focusin", alEnfocar);
      document.documentElement.classList.remove("con-vuelo");
      fotoCabecera.style.visibility = "";
    };
  });
})();
