# Textos reales — paneles de Cuidados, Derma VII y Conoce a Leo, y contacto

> Textos del usuario (12/12). Cópialos EXACTOS a `js/contenido.js`; solo se han corregido tildes y puntos finales («Qué es», «Cada cuánto»).
> Se escribe «Derma VII» (con espacio), como en el resto de la web.
> Los títulos de las tarjetas, sus textos cortos y botones NO cambian, salvo el nombre y la edad de Leo.

## Panel Cuidados

- Imagen: `assets/img/cuidados/infografia-cuidados.webp` (infografía de 7 viñetas numeradas, 1448×1086)
- Alt: Infografía con 7 cuidados diarios de la piel de mariposa, ilustrados por la mascota: curar ampollas, apósitos, baño, crema, ropa suave, alimentación y uñas cortas.
- Titular: se mantiene («Cuidar la piel cada día»).
- Entradilla: se quita la de ejemplo (no hay texto nuevo).
- Lista numerada (el número coincide con la viñeta de la imagen; sin título, solo texto):
  1. Puncionar las ampollas para vaciar el líquido. Limpiar y secar las heridas con suavidad.
  2. Usar apósitos de silicona que no se peguen. Proteger zonas de roce frecuente con vendas suaves.
  3. Baños con agua tibia para retirar los apósitos sin dolor. Uso de jabones syndet y nunca frotar para secar.
  4. Aplicar crema hidratante y emoliente para mantener la piel elástica.
  5. Usar ropa suave y sin costuras. Tejidos de algodón holgados, costuras hacia fuera, sin etiquetas ni cremalleras.
  6. Alimentación adaptada, nutritiva y de fácil deglución. Y una buena hidratación.
  7. Mantener las uñas cortadas.

## Panel Derma VII

- Imagen: `assets/img/cajas/derma-vii-envases.webp` (dos frascos cuentagotas y sus cajas, 1312×762)
- Alt: Envases de Derma VII: dos frascos cuentagotas de gel cutáneo con sus cajas, decoradas con la mascota.
- Titular: se mantiene («Derma VII: devolver el colágeno VII a la piel»).
- Entradilla: Derma VII es un tratamiento en gel de aplicación local diseñado para ayudar a cerrar las heridas de las personas con piel de mariposa.
- Preguntas:
  - **Qué es:** Es un medicamento en gel hidratante que se aplica directamente sobre las heridas. Lleva en su interior instrucciones protegidas en microgotas para que la piel produzca colágeno VII. No altera los genes ni cura la enfermedad de forma definitiva, sino que ofrece un refuerzo temporal para reparar la piel dañada.
  - **Cómo actúa:** Al aplicarlo sobre una herida abierta, las células de la zona reciben esas instrucciones y fabrican colágeno VII durante un tiempo. Esta proteína vuelve a unir las capas de la piel con mayor resistencia, ayudando a que la herida se cierre mejor y reduciendo el dolor al cambiar los apósitos.
  - **Cómo se aplica:** Con la herida limpia y seca, se aplica en gotas directamente sobre la lesión sin frotar (al contacto con el calor de la piel se convierte en un gel). Después, se cubre con un apósito de silicona que no se adhiera y se venda para proteger la zona.
  - **Cada cuánto:** Se aplica una vez a la semana. La dosis se calcula según el tamaño de la lesión (1 gota por cada centímetro cuadrado de herida) y se repite semanalmente mientras sea necesario, ya que su efecto es temporal a medida que la piel se renueva.
- Galería antigua (placeholders derma-como-actua y derma-aplicacion): se quita.

## Tarjeta y panel Conoce a Leo (antes «Teo»)

- El niño se llama **Leo** y tiene **12 años**. Cambia «Teo» por «Leo» en TODA la web: título de la tarjeta («Conoce a Leo»), botón («Conocer a Leo»), menú, texto de bienvenida, id/ancla de la sección (`#teo` → `#leo`), aria-labels, README y PLAN.md.
- Texto de la tarjeta: Leo tiene 12 años y piel de mariposa. Esta es su historia.
- Titular del panel: La historia de Leo
- Entradilla y puntos de ejemplo (dinosaurios, cole, dibujar): se quitan. El contenido del panel son las 4 imágenes, que ya llevan el texto dentro.
- Carpeta de imágenes: renombrar `assets/img/teo/` → `assets/img/leo/` y los archivos `teo-N-*.webp` → `leo-N-*.webp` con `git mv`.
- Imágenes, en este orden:
  1. `assets/img/leo/leo-1-historia.webp` — Alt: Portada: «¿Conocías la historia de Leo?», con Leo en su silla junto a una mujer que le sonríe.
  2. `assets/img/leo/leo-2-este-es.webp` — Alt: «Este es Leo»: tiene 12 años, es de Sevilla y nació con piel de mariposa; con 12 años contó en el Parlamento Europeo cómo es vivir con la enfermedad y hoy Andalucía paga un tratamiento para él y 45 personas más.
  3. `assets/img/leo/leo-3-camiseta.webp` — Alt: Leo enseña su camiseta del Sevilla FC con el 16; él y su amigo Adrián fueron los primeros en probar una terapia génica; quiere ser periodista para dar la noticia de que existe la cura.
  4. `assets/img/leo/leo-4-encantado.webp` — Alt: Leo saluda sonriente con el texto «¡Encantado de conocerte!».
- Son pequeñas (~440×390): no ampliarlas por encima de su tamaño real.

## Contacto (pie)

- Instagram: @fundacionsietehilos → enlace https://www.instagram.com/fundacionsietehilos/ (abre en pestaña nueva, con rel="noopener").
- LinkedIn: todavía no existe → se queda la caja con el texto «Próximamente», SIN enlace (no clicable).
- Correo: info.fundacionsietehilos@gmail.com → enlace mailto:info.fundacionsietehilos@gmail.com
- El aviso de proyecto ficticio se mantiene.
