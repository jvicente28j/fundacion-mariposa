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
    nombre: "Fundación Siete Hilos",
    año: "2026",
    tituloPestaña: "Fundación Siete Hilos · Derma VII",
    descripcion:
      "Fundación Siete Hilos: información cercana sobre la piel de mariposa (epidermólisis bullosa) y Derma VII. Proyecto universitario ficticio.",
  },

  menu: [
    { texto: "Descubre", ancla: "#descubre" },
    { texto: "Cuidados", ancla: "#cuidados" },
    { texto: "Derma VII", ancla: "#derma-vii" },
    { texto: "Conoce a Teo", ancla: "#teo" },
    { texto: "Contacto", ancla: "#contacto" },
  ],

  mascota: {
    baile: { src: "assets/img/mascota/pose-baile.png", alt: "Mascota de la Fundación Siete Hilos bailando" },
    vuelo: { src: "assets/img/mascota/pose-vuelo.png", alt: "Mascota de la Fundación Siete Hilos volando" },
    frente: { src: "assets/img/mascota/pose-frente.png", alt: "Mascota de la Fundación Siete Hilos" },
    saludo: { src: "assets/img/mascota/pose-saludo.png", alt: "Mascota de la Fundación Siete Hilos saludando" },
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
    texto: "Acompañamos a las familias que conviven con epidermólisis bullosa distrófica recesiva",
    desliza: "Desliza para descubrir",
  },

  descubre: {
    /* Para cambiar o añadir un slide, edita o copia su objeto completo: título, párrafos e imagen.
       La imagen 3 es provisional: sustitúyela conservando el mismo nombre de archivo. */
    slides: [
      {
        titulo: "Descubre la piel de mariposa",
        parrafos: [
          "La epidermólisis bullosa es una enfermedad genética rara que hace que la piel sea muy frágil. Un pequeño roce, un golpe o incluso una costura de la ropa pueden provocar heridas y ampollas.",
          "Se la conoce como «piel de mariposa» porque la piel de quienes la tienen es tan delicada como las alas de una mariposa. El problema está en el colágeno VII.",
          "La piel de mariposa no se contagia, se hereda.",
          "En la forma más grave, la distrófica recesiva, el gen que da las instrucciones para fabricar el colágeno VII (el COL7A1) viene estropeado en las dos copias que tiene la persona, una de la madre y otra del padre.",
          "Para que eso ocurra, los dos progenitores tienen que ser portadores. Un portador tiene una copia buena y una estropeada: con la buena le basta, así que tiene la piel perfectamente normal y no sabe que lo es.",
          "Afecta a más de 500 personas en España y cerca de 500.000 personas en todo el mundo.",
        ],
        imagen: {
          src: "assets/img/slides/slide-1-descubre.webp",
          alt: "Ilustración del 25 de octubre, Día Internacional contra la Piel de Mariposa: la mascota junto a un corte de piel con EBDR, con una ampolla, y otro de piel sana.",
        },
      },
      {
        titulo: "¿Por qué Fundación Siete Hilos?",
        parrafos: [
          "La piel se sostiene con hilos. A la piel de mariposa le falta el séptimo.",
          "La piel tiene dos capas. Arriba la epidermis, la que ves y la que se renueva. Debajo la dermis, más gruesa, donde están los vasos y las terminaciones nerviosas.",
          "Entre las dos hay costuras. Estructuras diminutas llamadas fibrillas de anclaje, funcionan como puntadas igual que un hilo que atraviesa dos telas.",
          "Las fibrillas de anclaje están hechas de una sola cosa: colágeno de tipo VII.",
          "El colágeno no es una proteína, sino una familia de unas veintiocho, numeradas. Cada una sostiene una parte distinta del cuerpo: la tipo I está en los huesos y los tendones, la II en el cartílago, la IV forma las láminas sobre las que se apoyan los tejidos.",
          "El tipo VII tiene un único trabajo en todo el organismo: fabricar las costuras de la piel.",
          "Las personas con piel de mariposa no lo tienen, o lo tienen en una cantidad insuficiente. Sus dos capas de piel están apoyadas una sobre otra, pero sin coser.",
          "De ahí nuestro nombre: Siete Hilos.",
        ],
        imagen: {
          src: "assets/img/slides/slide-2-siete-hilos.webp",
          alt: "Esquema de la piel: epidermis, lámina densa y dermis unidas por fibrillas de anclaje de colágeno VII; sin colágeno VII la epidermis se despega y se forma una ampolla.",
        },
      },
      {
        titulo: "Nuestro equipo",
        parrafos: [
          "La Fundación Siete Hilos nace del equipo que desarrolló Derma VII, un tratamiento para la epidermólisis bullosa distrófica.",
          "Y nace de algo que aprendimos mientras lo desarrollábamos. La piel de mariposa afecta a muy pocas personas y casi nadie la conoce. No la conoce el profesor, ni el monitor del comedor, ni el niño de la mesa de al lado.",
          "Por eso creamos esta fundación: para ocuparnos de la parte del problema que no cura un medicamento. Explicamos la enfermedad a quien la necesita entender, acompañamos y damos visibilidad.",
        ],
        imagen: {
          src: "assets/img/slides/slide-3-equipo.webp",
          alt: "Nuestro equipo (imagen provisional).",
        },
      },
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
      { tipo: "instagram", texto: "Instagram", detalle: "@fundacionsietehilos", url: "#" },
      { tipo: "linkedin", texto: "LinkedIn", detalle: "Fundación Siete Hilos", url: "#" },
      { tipo: "correo", texto: "Correo", detalle: "hola@fundacionsietehilos.example", url: "mailto:hola@fundacionsietehilos.example" },
    ],
    aviso:
      "Proyecto universitario ficticio. Derma VII no es un medicamento real y esta web no ofrece consejo médico.",
  },
};
