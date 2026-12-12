/*
 * CONTENIDO DE LA WEB
 * -------------------
 * Aquí están TODOS los textos y las rutas de las imágenes.
 * Para cambiar un texto: edítalo entre las comillas.
 * Para cambiar una imagen: copia el archivo en assets/img/... y cambia la ruta.
 * Cada imagen lleva "alt": una descripción breve para personas que no la ven.
 * No hace falta tocar index.html ni los demás archivos .js.
 */
const CONTENIDO = {
  sitio: {
    nombre: "Fundación Mariposa",
    año: "2026",
    tituloPestaña: "Fundación Mariposa · Derma VII",
    descripcion:
      "Fundación Mariposa: información cercana sobre la piel de mariposa (epidermólisis bullosa) y Derma VII. Proyecto universitario ficticio.",
  },

  menu: [
    { texto: "Descubre", ancla: "#descubre" },
    { texto: "Cuidados", ancla: "#cuidados" },
    { texto: "Derma VII", ancla: "#derma-vii" },
    { texto: "Conoce a Teo", ancla: "#teo" },
    { texto: "Contacto", ancla: "#contacto" },
  ],

  mascota: {
    baile: { src: "assets/img/mascota/pose-baile.png", alt: "Mascota de la Fundación Mariposa bailando" },
    vuelo: { src: "assets/img/mascota/pose-vuelo.png", alt: "Mascota de la Fundación Mariposa volando" },
    frente: { src: "assets/img/mascota/pose-frente.png", alt: "Mascota de la Fundación Mariposa" },
    saludo: { src: "assets/img/mascota/pose-saludo.png", alt: "Mascota de la Fundación Mariposa saludando" },
    /* La mascota en capas que despega, vuela y aletea (las cinco miden 265 × 249) */
    capas: {
      cuerpo: "assets/img/mascota/capas/cuerpo-sin-sombra.png",
      alaIzquierda: "assets/img/mascota/capas/ala-izquierda.png",
      alaDerecha: "assets/img/mascota/capas/ala-derecha.png",
      sombra: "assets/img/mascota/capas/sombra.png",
    },
  },

  intro: {
    titulo: "Pieles tan frágiles como las alas de una mariposa",
    texto: "Acompañamos a las familias que conviven con la epidermólisis bullosa.",
    desliza: "Desliza para descubrir",
  },

  descubre: {
    titulo: "Descubre la piel de mariposa",
    parrafos: [
      "La epidermólisis bullosa es una enfermedad genética rara que hace que la piel sea muy frágil. Un pequeño roce, un golpe o incluso una costura de la ropa pueden provocar heridas y ampollas.",
      "Se la conoce como «piel de mariposa» porque la piel de quienes la tienen es tan delicada como las alas de una mariposa. En su forma distrófica, el problema está en el colágeno VII, una proteína que actúa como «grapa» entre las capas de la piel.",
      "Texto de ejemplo: se calcula que afecta a unas 500.000 personas en el mundo. Aquí irá el dato real que nos pase el equipo.",
    ],
    slides: [
      { src: "assets/img/cajas/caja-3d-ejemplo.svg", alt: "Caja del medicamento Derma VII", pie: "Derma VII, nuestro medicamento" },
      { src: "assets/img/placeholders/slide-capas-piel.svg", alt: "Ilustración de las capas de la piel", pie: "Así son las capas de la piel" },
      { src: "assets/img/placeholders/slide-teo.svg", alt: "Foto de Teo sonriendo", pie: "Teo, un niño con piel de mariposa" },
      { src: "assets/img/placeholders/slide-fundacion.svg", alt: "Equipo de la Fundación Mariposa", pie: "El equipo de la Fundación" },
    ],
  },

  /* Las tres tarjetas y el contenido de su panel. El orden aquí es el orden en la web. */
  tarjetas: [
    {
      id: "cuidados",
      color: "turquesa",
      titulo: "Cuidados",
      texto: "Pequeños gestos diarios que protegen la piel y hacen la vida más cómoda.",
      boton: "Ver cuidados",
      panel: {
        titular: "Cuidar la piel cada día",
        entradilla: "Texto de ejemplo: una rutina tranquila y constante ayuda a prevenir heridas y a que curen mejor.",
        imagen: { src: "assets/img/placeholders/cuidados-principal.svg", alt: "Infografía de los cuidados diarios de la piel" },
        puntos: [
          { titulo: "Curas", texto: "Limpiar las heridas con suavidad y usar apósitos que no se peguen." },
          { titulo: "Vendajes", texto: "Proteger las zonas que más rozan con vendas blandas." },
          { titulo: "Ropa suave", texto: "Tejidos de algodón, sin costuras ni etiquetas que rocen." },
          { titulo: "Hidratación", texto: "Crema hidratante y beber agua para mantener la piel elástica." },
        ],
      },
    },
    {
      id: "derma-vii",
      color: "magenta",
      titulo: "Derma VII",
      texto: "Un tratamiento pensado para devolver a la piel la proteína que le falta.",
      boton: "Conoce Derma VII",
      panel: {
        titular: "Derma VII: devolver el colágeno VII a la piel",
        entradilla: "Texto de ejemplo: Derma VII es un medicamento ficticio en gel que se aplica sobre las heridas.",
        imagen: { src: "assets/img/cajas/caja-frontal-ejemplo.svg", alt: "Caja de Derma VII vista de frente" },
        puntos: [
          { titulo: "Qué es", texto: "Un gel que aporta colágeno VII, la «grapa» que une las capas de la piel." },
          { titulo: "Cómo actúa", texto: "Ayuda a que la piel vuelva a estar unida y se formen menos ampollas." },
          { titulo: "Cómo se aplica", texto: "Una capa fina sobre la herida limpia, cubierta después con un apósito." },
          { titulo: "Cada cuánto", texto: "Texto de ejemplo: según indique el equipo médico." },
        ],
        galeria: [
          { src: "assets/img/placeholders/derma-como-actua.svg", alt: "Esquema de cómo actúa Derma VII en la piel" },
          { src: "assets/img/placeholders/derma-aplicacion.svg", alt: "Cómo se aplica Derma VII sobre la piel" },
        ],
      },
    },
    {
      id: "teo",
      color: "naranja",
      titulo: "Conoce a Teo",
      texto: "Teo tiene 8 años y piel de mariposa. Esta es su historia.",
      boton: "Conocer a Teo",
      panel: {
        titular: "La historia de Teo",
        entradilla: "Texto de ejemplo: Teo es un niño curioso al que le encantan los dinosaurios y dibujar.",
        imagen: { src: "assets/img/placeholders/teo-principal.svg", alt: "Teo con su familia" },
        puntos: [
          { titulo: "Su día a día", texto: "Por la mañana, cura y vendajes con su madre antes de ir al cole." },
          { titulo: "En el cole", texto: "Sus compañeros saben que hay que jugar con cuidado." },
          { titulo: "Lo que más le gusta", texto: "Dibujar mariposas de todos los colores." },
        ],
      },
    },
  ],

  /* Panel que se ve al principio: "bienvenida" o el id de una tarjeta (p. ej. "derma-vii") */
  panelInicial: "derma-vii",
  /* Texto del panel de bienvenida (solo se usa si panelInicial es "bienvenida") */
  bienvenida: {
    titular: "¡Hola! Elige una tarjeta",
    texto: "Pulsa en Cuidados, Derma VII o Conoce a Teo para ver más.",
  },

  contacto: {
    titulo: "Hablemos",
    texto: "Síguenos o escríbenos. Nos encantará saber de ti.",
    redes: [
      { tipo: "instagram", texto: "Instagram", detalle: "@fundacionmariposa", url: "#" },
      { tipo: "linkedin", texto: "LinkedIn", detalle: "Fundación Mariposa", url: "#" },
      { tipo: "correo", texto: "Correo", detalle: "hola@fundacionmariposa.example", url: "mailto:hola@fundacionmariposa.example" },
    ],
    aviso:
      "Proyecto universitario ficticio. Derma VII no es un medicamento real y esta web no ofrece consejo médico.",
  },
};
