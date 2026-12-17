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
    { texto: "Conoce a Leo", ancla: "#leo" },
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
    /* Para cambiar o añadir un slide, edita o copia su objeto completo: título, párrafos e imagen. */
    slides: [
      {
        titulo: "Descubre la piel de mariposa",
        parrafos: [
          "La epidermólisis bullosa es una enfermedad genética rara que hace que la piel sea muy frágil. Se la conoce como «piel de mariposa» porque la piel de quienes la tienen es tan delicada como las alas de una mariposa. El problema está en el colágeno VII.",
          "La piel de mariposa no se contagia, se hereda. En la forma más grave, la distrófica recesiva, el gen que da las instrucciones para fabricar el colágeno VII (el COL7A1) viene estropeado en las dos copias que tiene la persona, una de la madre y otra del padre.",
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
          "La piel tiene dos capas. Arriba la epidermis, la que ves y la que se renueva. Debajo la dermis, más gruesa, donde están los vasos y las terminaciones nerviosas. Entre las dos hay costuras. Estructuras diminutas llamadas fibrillas de anclaje, funcionan como puntadas igual que un hilo que atraviesa dos telas.",
          "Las fibrillas de anclaje están hechas de una sola cosa: colágeno de tipo VII.",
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
          alt: "Nuestro equipo: corte de la piel con cinco fibrillas de anclaje de colores, una por cada integrante: Sofia Puerta, directora de desarrollo farmacéutico y formulación; Carmen Guillomía, directora de seguridad preclínica y asuntos regulatorios; Paula Molina, directora de comunicación y desarrollo comercial; Marina Mateo, directora del departamento de bioinformática y biotecnología; y Jimena Carrillo, responsable médica de ensayos clínicos. Lema: «Cada hilo sostiene la piel. Cada una de nosotras sostiene el proyecto».",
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
        imagen: { src: "assets/img/cuidados/infografia-cuidados.webp", alt: "Infografía con 7 cuidados diarios de la piel de mariposa, ilustrados por la mascota: curar ampollas, apósitos, baño, crema, ropa suave, alimentación y uñas cortas." },
        /* Cada texto corresponde a la viñeta con ese número de la imagen (1–7). */
        lista: [
          "Puncionar las ampollas para vaciar el líquido. Limpiar y secar las heridas con suavidad.",
          "Usar apósitos de silicona que no se peguen. Proteger zonas de roce frecuente con vendas suaves.",
          "Baños con agua tibia para retirar los apósitos sin dolor. Uso de jabones syndet y nunca frotar para secar.",
          "Aplicar crema hidratante y emoliente para mantener la piel elástica.",
          "Usar ropa suave y sin costuras. Tejidos de algodón holgados, costuras hacia fuera, sin etiquetas ni cremalleras.",
          "Alimentación adaptada, nutritiva y de fácil deglución. Y una buena hidratación.",
          "Mantener las uñas cortadas.",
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
        entradilla: "Derma VII es un tratamiento en gel de aplicación local diseñado para ayudar a cerrar las heridas de las personas con piel de mariposa.",
        imagen: { src: "assets/img/cajas/derma-vii-envases.webp", alt: "Envases de Derma VII: dos frascos cuentagotas de gel cutáneo con sus cajas, decoradas con la mascota." },
        /* Preguntas de Derma VII: título y respuesta en este orden. */
        preguntas: [
          { titulo: "Qué es", texto: "Es un medicamento en gel hidratante que se aplica directamente sobre las heridas. Lleva en su interior instrucciones protegidas en microgotas para que la piel produzca colágeno VII. No altera los genes ni cura la enfermedad de forma definitiva, sino que ofrece un refuerzo temporal para reparar la piel dañada." },
          { titulo: "Cómo actúa", texto: "Al aplicarlo sobre una herida abierta, las células de la zona reciben esas instrucciones y fabrican colágeno VII durante un tiempo. Esta proteína vuelve a unir las capas de la piel con mayor resistencia, ayudando a que la herida se cierre mejor y reduciendo el dolor al cambiar los apósitos." },
          { titulo: "Cómo se aplica", texto: "Con la herida limpia y seca, se aplica en gotas directamente sobre la lesión sin frotar (al contacto con el calor de la piel se convierte en un gel). Después, se cubre con un apósito de silicona que no se adhiera y se venda para proteger la zona." },
          { titulo: "Cada cuánto", texto: "Se aplica una vez a la semana. La dosis se calcula según el tamaño de la lesión (1 gota por cada centímetro cuadrado de herida) y se repite semanalmente mientras sea necesario, ya que su efecto es temporal a medida que la piel se renueva." },
        ],
      },
    },
    {
      id: "leo",
      color: "naranja",
      titulo: "Conoce a Leo",
      texto: "Leo tiene 12 años y piel de mariposa. Esta es su historia.",
      boton: "Conocer a Leo",
      panel: {
        titular: "La historia de Leo",
        /* Cuatro imágenes en orden (~440 × 390); se muestran sin ampliarlas. */
        galeria: [
          { src: "assets/img/leo/leo-1-historia.webp", alt: "Portada: «¿Conocías la historia de Leo?», con Leo en su silla junto a una mujer que le sonríe." },
          { src: "assets/img/leo/leo-2-este-es.webp", alt: "«Este es Leo»: tiene 12 años, es de Sevilla y nació con piel de mariposa; con 12 años contó en el Parlamento Europeo cómo es vivir con la enfermedad y hoy Andalucía paga un tratamiento para él y 45 personas más." },
          { src: "assets/img/leo/leo-3-camiseta.webp", alt: "Leo enseña su camiseta del Sevilla FC con el 16; él y su amigo Adrián fueron los primeros en probar una terapia génica; quiere ser periodista para dar la noticia de que existe la cura." },
          { src: "assets/img/leo/leo-4-encantado.webp", alt: "Leo saluda sonriente con el texto «¡Encantado de conocerte!»." },
        ],
      },
    },
  ],

  /* Panel inicial: "derma-vii", "cuidados", "leo" o "bienvenida". */
  panelInicial: "derma-vii",
  /* Texto del panel de bienvenida (solo se usa si panelInicial es "bienvenida") */
  bienvenida: {
    titular: "¡Hola! Elige una tarjeta",
    texto: "Pulsa en Cuidados, Derma VII o Conoce a Leo para ver más.",
  },

  contacto: {
    titulo: "Hablemos",
    texto: "Síguenos o escríbenos. Nos encantará saber de ti.",
    /* Una url vacía muestra la caja sin enlace (estilo «Próximamente»). */
    redes: [
      { tipo: "instagram", texto: "Instagram", detalle: "@fundacionsietehilos", url: "https://www.instagram.com/fundacionsietehilos/" },
      { tipo: "linkedin", texto: "LinkedIn", detalle: "Derma VII", url: "https://www.linkedin.com/in/derma-vii-258235456/" },
      { tipo: "correo", texto: "Correo", detalle: "info.fundacionsietehilos@gmail.com", url: "mailto:info.fundacionsietehilos@gmail.com" },
    ],
    aviso:
      "Proyecto universitario ficticio. Derma VII no es un medicamento real y esta web no ofrece consejo médico.",
  },
};
