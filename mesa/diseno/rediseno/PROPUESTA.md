# Rediseño total: diagnóstico y tres direcciones (fase 1)

Maquetas navegables (servir el repo y abrir `mesa/diseno/rediseno/`):
`edicion/`, `hilo/` y `sala/`. Cada una tiene portada, bolsillo, tema, investigar, paneles, «Tu noticia» y página pública. Se navega con el hash: `#portada`, `#bolsillo`, `#tema`, `#investigar`, `#conexiones`, `#causa`, `#voces`, `#repaso`, `#noticia`, `#publica`.
Capturas en `capturas/` (`<dirección>-<escritorio|movil>-<vista>.png`; las de la app actual empiezan por `actual-`).
Fuentes nuevas (OFL) en `fuentes/`, con su licencia en `fuentes/OFL.txt`.

## 1. Diagnóstico de la app actual

Capturas: `capturas/actual-escritorio-portada.png`, `actual-escritorio-tema.png`, `actual-movil-portada.png`, `actual-movil-tema.png`.

**Look**
- No hay un lenguaje, hay capas: papel azulado con punteado, rail de vidrio, cinta nocturna con ámbar, paneles oscuros y restos de corcho. Cada zona parece de un producto distinto.
- Todo pesa lo mismo: tarjetas blancas con borde y sombra para temas, recortes, piezas y avisos. No hay jerarquía tipográfica que guíe la lectura; los títulos son pequeños y la letra que se lee (Newsreader) apenas aparece.
- El lienzo de islas en la portada parece un juguete antes de dar valor: pide aprender gestos para ver tus propios temas.
- Detalles que delatan prototipo: etiquetas que rozan islas, la cinta «Ahora» con noticias inventadas, chips y contadores sin un sistema.

**Estructura (por qué cuesta seguir)**
- Cinco puertas para abrir un tema (campo, botón de la barra, islas de propuesta, tarjeta de ejemplo, cinta).
- El bolsillo está en tres sitios con acciones distintas.
- Pantallas en columnas fijas (rail + centro + chat) que agolpan el contenido y no dejan sitio a los paneles; el chat de investigar no se puede cerrar.
- En el móvil, dos niveles de pestañas dentro del tema.
- Esperar a la IA es una pantalla muda de 15 a 40 s.

## 2. Reglas comunes a las tres direcciones

Son las decisiones del fundador y de la auditoría, y valen elija la que elija:

- **Navegación compacta arriba**: logo, Inicio, Tus temas (desplegable con buscador), Bolsillo con contador y la cuenta. Sin rail lateral ni columnas fijas: el contenido va a todo el ancho y fluye hacia abajo.
- **Una sola puerta para abrir un tema**: el campo de la portada. En un tema, «Nuevo tema» lleva a la portada.
- **Un solo bolsillo**, siempre en el mismo sitio (botón de la barra) y con las mismas acciones: llevar al tema propuesto, otro tema, tema nuevo, quitar. Se abre como capa con velo y se cierra con el velo, la X o Esc.
- **Investigar es una capa** que se abre desde la barra de preguntas flotante y se cierra; nunca una columna fija. En el móvil sube como hoja desde abajo. En el tema del móvil hay un solo nivel de pestañas.
- **La IA enseña su progreso real**: leído tu tema, buscado en la web, fuentes que llegan (cnmc.es, boe.es…), redactando.
- **Cuenta y cupo sin agobiar**: «Quedan 2 de 5 hoy» junto al avatar y en la barra de preguntas, con cinco marcas pequeñas. Sin avisos rojos.
- **«Ahora» solo con lo tuyo**: lo último que entró en el bolsillo y novedades de tus temas. Si no hay nada, no aparece.
- **Paneles**: se mantienen Conexiones, Tiempo y Causa y efecto con su lienzo oscuro, el brillo por tipo de relación, zoom y foco, ahora con todo el ancho y alto. Se suman Voces (quién dice qué), Repaso y Entre temas (en la portada), el foco que viaja («Verla en Tiempo · Causa y efecto · Voces») y «Lo que falta» con contador.
- **Tu noticia**: el resultado final del tema. La IA redacta titular, entradilla, cuerpo por apartados con cada dato citado [1][2], «Lo que no se sabe» y fuentes; cualquier frase se puede editar. Barra para compartir: enlace público, WhatsApp, X, compartir nativo, imagen vertical y cuadrada, copiar texto y PDF.
- **Página pública** (`#publica`): solo lectura, sin la app alrededor, con la noticia, sus fuentes, una nota de que la compuso una persona con ayuda de la IA y la llamada «Compón el tuyo».

## 3. Las tres direcciones

### A · Edición
**Concepto:** cada tema es tu propio periódico y tú haces de editor.
- **Paleta:** papel de prensa frío `#F3F3EE`, tinta `#121417`, grafito `#5E6269`, filetes `#CFCFC6`, lápiz azul de Prusia `#1E3F66` para relaciones, IA y enlaces, y el rotulador `#F2D35B` solo para lo tuyo (lema, contador del bolsillo, «recortes encajan»).
- **Tipografía:** Source Serif 4 (titulares y lectura, óptica variable) y Public Sans (interfaz).
- **Retícula:** cabecera de diario con doble filete y fecha; columnas de texto de 62–70 caracteres; piezas en dos columnas que se ajustan al ancho; números de apartado grandes y finos.
- **Piezas y relaciones:** sin tarjetas: separadas por filetes, como noticias; la relación va como nota al margen en azul («explica 1.1»), discontinua si contradice. Voces es una tabla de diario. Tu noticia es una página de periódico.
- **Movimiento:** solo el rotulador que subraya el lema al cargar y las capas que entran de lado.
- **Referencias:** las ediciones de fin de semana de la prensa europea, los cuadernos de corrector, las tablas de verificadores.
- **Riesgo:** sobria y muy legible, pero puede parecer «otro periódico» si no se cuida el carácter del producto.

### B · Hilo
**Concepto:** un tema es un hilo del que tiras: preguntar, guardar y coser en un solo recorrido.
- **Paleta:** niebla `#EDEFF1`, blanco para lo que se toca, tinta `#15181C`, y cinco tonos apagados, uno por apartado (pizarra, arcilla, salvia, ciruela y piedra para lo vacío). El color dice dónde estás en el hilo.
- **Tipografía:** Hanken Grotesk muy prieta y en negra para titulares y la voz de and also; Newsreader para lo que se lee.
- **Retícula:** una sola columna de recorrido con una línea vertical que une los apartados; las piezas se reparten a lo ancho dentro de cada tramo; índice de apartados en píldoras fijo arriba.
- **Piezas y relaciones:** tarjetas blancas redondeadas con foto a la derecha; la relación es una píldora («Explica · A las 12:33…»). La respuesta de la IA se cose dentro del hilo, en su apartado, con «Coser aquí». Repaso es una tarjeta grande de una en una.
- **Movimiento:** el hilo se dibuja al entrar, la respuesta entra cosiéndose, las hojas suben desde abajo.
- **Referencias:** la sensación de los lectores de feeds y de las notas encadenadas; los cuadernos de investigación.
- **Riesgo:** la más clara para seguir el recorrido, pero la menos «editorial»: hay que cuidar que no parezca una app de productividad genérica.

### C · Sala
**Concepto:** una sala de proyección: oscuro, fotos protagonistas y relaciones que se encienden.
- **Paleta:** noche `#0E1013`, superficies `#16191E`, texto cálido `#ECE8E1`, ámbar `#E2A94F` para la acción y lo tuyo, y las cinco luces de relación de los paneles actuales (explica azul, contradice coral, consecuencia oro, amplía verde, ejemplo lila), nunca saturadas.
- **Tipografía:** Spectral fina para titulares y lectura; Instrument Sans para la interfaz.
- **Retícula:** portada con el último tema como cartel a todo el ancho y el campo flotando en vidrio sobre él; carteles de temas en rejilla; en el tema, cabecera con foto que se pliega al entrar en un panel.
- **Piezas y relaciones:** tarjetas con foto arriba; la relación es una luz con su color. Es la piel que ya tienen Conexiones, Tiempo y Causa y efecto, así que app y paneles se vuelven uno.
- **Movimiento:** brillos suaves en las relaciones activas, la cabecera que se pliega, el panel de investigar que entra con desenfoque.
- **Referencias:** las pantallas de inicio de las plataformas de cine, las mesas de luz de fotografía.
- **Riesgo:** la más espectacular y coherente con los paneles; leer textos largos en oscuro cansa más y depende mucho de las fotos (con temas sin foto queda la inicial sobre color).

## 4. Recomendación

**B · Hilo**, con dos préstamos: los paneles con la piel oscura de Sala (como ya están) y la página de «Tu noticia» y la pública con el rigor tipográfico de Edición.

Por qué:
1. **Resuelve lo que el fundador dice que falla: «cuesta seguir».** El hilo es literalmente el recorrido: apartados unidos, el color dice dónde estás, la pregunta se hace abajo y la respuesta se cose en su sitio. Es la única dirección donde componer, investigar y relacionar se ven como un solo gesto, que es el objetivo del producto.
2. **Aprovecha el ancho hacia abajo** sin columnas fijas y funciona igual en el móvil (una columna, hoja inferior), que es donde se captura.
3. **Distingue bien lo tuyo, la IA y las fuentes** (tinta, ciruela para propuestas, serif para lo que se lee) sin recurrir a degradados ni a tarjetas genéricas.
4. Convive con los paneles oscuros: al entrar en Conexiones o Causa y efecto el cambio a la sala de proyección se siente como «apagar la luz para ver», no como otra app.

Si se prefiere un producto con más carácter editorial y para leer, **A · Edición** es la alternativa sólida; **C · Sala** es la más vistosa pero la menos cómoda para leer y escribir durante mucho rato.

## 5. Qué falta para la fase 2
- Elegir dirección.
- Aplicarla a `mesa/index.html` con una sola capa de estilos y tokens, borrando las capas de corcho, c2 y r3.
- Llevar Tiempo y Voces a la piel elegida en todas las maquetas (aquí Tiempo solo aparece como pestaña; se mantiene el panel actual).
- Probar con temas de 30 y 150 piezas, y en iPhone real.
