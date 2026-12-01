# Banco de ideas: enganche (creativo)

Primera entrega: 1 de diciembre de 2026. La lleva el director creativo, que responde al fundador.

**Encargo.** El fundador lo dijo así: «Buscar maneras en las que dentro de tu usuario enganches a la gente y crees la necesidad de seguir en and also».

**Cómo puntúo.** Cada idea lleva tres notas del 1 al 5: impacto (I), confianza (C) y esfuerzo (E). La puntuación es **I × C ÷ E**. Un esfuerzo de 1 son horas en la app; uno de 5 es servidor nuevo, coste recurrente o la ayuda de otro equipo.

**Línea roja de todo el documento.** Sin patrones oscuros: nada de rachas que castigan, culpa, falsas urgencias, scroll infinito, recompensas al azar ni notificaciones compulsivas. Las ideas se apoyan en **la curiosidad que ya trae el usuario** y en **la obra que va montando**, no en la ansiedad.

---

## 0. Dónde se pierde hoy el enganche

He recorrido la app real (servida en local en `/`, con la API simulada) en escritorio (1440x900) y en móvil (390x844). También he revisado las maquetas aprobadas de Edición v2 (`mesa/diseno/rediseno/edicion2/`).

| # | Momento | Lo que pasa hoy | Por qué se pierde |
|---|---|---|---|
| D1 | **Primer minuto** | La portada «Lienzo infinito» enseña tres islas genéricas («Infórmate de algo», «Prepara una asignatura»), el tema de ejemplo, un bolsillo vacío y unos controles de zoom. Sin cuenta, al pie del campo pone «Crea tu cuenta gratis para guardar tus temas e investigar con la IA». | La primera sorpresa (una respuesta buena, con fuentes, sobre lo que a ti te importa) queda **detrás de un registro**. Antes de haber recibido nada, se pide algo. El ejemplo tiene peso de banner, pero no es tuyo. |
| D2 | **Primer tema** | Al abrirlo, la composición pone «Tu composición está vacía» y una barra de 0 de 7 apartados. La respuesta vive en el chat, a la derecha. En el móvil vive en otra pestaña («Chat»), y para que cuente hay que pulsar «+ Añadir a "Qué pasó"». | Lo primero que ve el usuario es **un vacío con siete casillas**. El gesto que convierte una respuesta en algo tuyo es un botón más, y en el móvil la pieza cae **en una pestaña que no estás mirando**: no ves cómo crece lo tuyo. |
| D3 | **Bolsillo** | Los recortes llegan y la portada dice «2 recortes encajan» con unas líneas punteadas. | Bien encaminado. Pero el recorte sigue sin **destino al guardarlo**: se decide después, y lo de después no ocurre. Es justo el cementerio de los «leer más tarde» (Pocket cerró el 8 de julio de 2025). |
| D4 | **Volver al día siguiente** | La portada repite el lema y las mismas islas. Lo único que cambia es «Lo dejaste preguntando…». | **Nada ha cambiado mientras no estabas**, así que no hay motivo para volver. La cinta «Ahora» era inventada (auditoría, U3). Edición v2 lo resuelve en la maqueta («Lo que guardaste hoy contesta a tu pregunta pendiente»), pero detrás no hay ningún mecanismo real que lo alimente. |
| D5 | **Volver tras días fuera** | Nada específico. | La vuelta pesa: hay recortes sin colocar y temas a medias, sin un resumen de lo ocurrido. Quien se va una semana, se va del todo. |
| D6 | **Fin de la sesión** | No existe. Sales cerrando la pestaña. | Una sesión **sin cierre no deja un anzuelo para mañana**. Los productos que crean hábito sano tienen un final claro: «estás al día», «vuelve mañana». |
| D7 | **Estudio** | Existe el panel Repaso, pero hay que ir a buscarlo dentro del tema. | El estudio necesita **una cita fija**, no otro panel más. |
| D8 | **Compartir** | «Tu noticia» y la página pública están bien resueltas en la maqueta (WhatsApp, imagen vertical, «Monta el tuyo»). | Quien la recibe solo puede leerla o empezar de cero. **No puede seguir ese mismo tema**, que es lo que de verdad atrae. |
| D9 | **Extensión** | Guarda en el bolsillo y no dice nada más. | La pestaña que siempre está abierta **no te habla mientras navegas**. Y es la palanca más fuerte que tenemos (auditoría, enganche 1). |
| D10 | **Cupo** | Cinco preguntas al día. En la maqueta: «Te quedan 2 preguntas hoy. Gástalas bien». | El tono está bien, pero el cupo se vive como **un muro**, no como el ritmo del día (ver Wordle). Y al agotarse no queda nada que hacer. |

**Resumen.** El producto es potente cuando ya tienes un tema con cuatro piezas, pero llegar hasta ahí cuesta esfuerzo. Y una vez allí, nada te llama de vuelta. Las ideas van a esos dos agujeros: **que el primer minuto ya sea tuyo** y **que siempre haya un hilo suelto que tú mismo has dejado**.

---

## 1. Lo que hacen bien otros (y el principio que nos llevamos)

Consultado el 1 de diciembre de 2026. Traduzco el principio, no copio la mecánica.

| Referente | Lo que hace | El principio para and also |
|---|---|---|
| **Wordle / NYT Games**: [Northeastern, ene. 2022](https://news.northeastern.edu/2022/01/21/what-makes-wordle-so-g-r-e-a-t/), [Dan Meyer, «Why Wordle works»](https://danmeyer.substack.com/p/why-wordle-works-according-to-desmos), [Penn Today](https://penntoday.upenn.edu/news/wordle-case-pure-play-cait-lamberton) | Un reto al día, igual para todos. Se comparte sin destripar el resultado. | **La escasez da ritmo y no ansiedad.** Las 5 preguntas al día son nuestro Wordle si las presentamos como la ración del día y no como un muro. |
| **Instagram, «Ya lo has visto todo»** (2018): [TechCrunch, 21-5-2018](https://techcrunch.com/2018/05/21/scroll-responsibly/), [anuncio de Instagram](https://about.instagram.com/blog/announcements/introducing-youre-all-caught-up-in-feed) | Avisa de que has terminado. Es la primera función de su programa «tiempo bien empleado». | **Un final claro es una promesa.** «Hasta aquí por hoy» deja buen sabor y abre la cita de mañana. (Aviso: en 2020 metieron publicidad debajo. No hacer eso.) |
| **Duolingo, racha y su «congelador»**: [blog de Duolingo](https://blog.duolingo.com/how-duolingo-streak-builds-habit), [crítica en Medium](https://medium.com/letter-from-taro/a-losing-streak-c72eeedf5c93) | La racha engancha, y por eso inventaron el congelador para no castigar. Se le critica que mide la vuelta y no el aprendizaje. | **No a la racha diaria.** Sí a contar **lo que has montado** (piezas, temas cerrados, preguntas respondidas): eso no se pierde por faltar un día. |
| **Readwise, repaso diario**: [documentación](https://docs.readwise.io/readwise/docs/faqs/reviewing-highlights) | Unos pocos subrayados tuyos al día, por correo o en la app, con repetición espaciada. Los usuarios dicen que lo mejor son las conexiones inesperadas entre fuentes. | **Lo tuyo vuelve a ti en dosis pequeñas.** Tres preguntas de repaso sobre tus piezas, y alguna que cruce dos temas. |
| **Are.na**: [hoja de ruta](https://are.na/roadmap), [«On Connection»](https://are.na/blog/on-connection) | Bloques que viven en varios canales a la vez. Lo financian sus miembros y no la publicidad. | **La conexión es el producto.** Que una pieza encaje en dos temas es un momento, no un detalle técnico. |
| **Spotify Wrapped**: [Clemson](https://news.clemson.edu/the-marketing-genius-of-spotify-wrapped/), [Fortune, 3-12-2025](https://fortune.com/2025/12/03/why-spotify-wrapped-marketing-genius-individuality-uniqueness-belonging-psychology/), [LSE](https://researchonline.lse.ac.uk/id/eprint/129812) | Tus datos convertidos en autorretrato para compartir: pertenecer y destacar a la vez. Se le critica que exhibe datos de escucha. | **Comparte quien sale bien en el retrato.** «Tu noticia» y el resumen de la semana deben hablar de tu criterio («contrastado con 6 fuentes y 3 voces»), nunca de tu consumo. |
| **Letterboxd, diario y año**: [preguntas frecuentes](https://letterboxd.com/about/faq/) | Un diario que acaba siendo una identidad. El resumen del año pide 10 entradas. | **La obra acumulada es el motivo para quedarse.** Tus temas son tu archivo y tu perfil. |
| **Particle (noticias)**: [Particle Stories](https://intercom.help/particlenews/en/articles/10094099-particle-stories) | Sigues personas, lugares y asuntos, y te avisa cuando hay novedades. Cada historia se desglosa en visiones opuestas y contexto. | **Seguir un tema es seguir una historia.** Las novedades deben llegar al tema, no a un feed. |
| **Efecto Ovsiankina / Zeigarnik**: [Wikipedia](https://en.wikipedia.org/wiki/Ovsiankina_effect), [NN/g](https://www.nngroup.com/videos/zeigarnik-effect/) | Lo inacabado se recuerda y tira de nosotros. Ojo: la investigación es discutida. | **El hilo suelto lo deja el usuario, no nosotros.** Una pregunta que te dejas para mañana tira de ti sin manipularte. |
| **Center for Humane Technology**: [diseño de producto humano](https://www.humanetech.com/humane-product-design) | Tratar la psicología humana como una restricción de diseño. Medir si el tiempo pasado mereció la pena. | **La métrica sana es «¿has entendido algo hoy?»**, no los minutos en pantalla. |
| **El cierre de Pocket** (8-7-2025): [Mozilla](https://support.mozilla.org/en-US/kb/future-of-pocket) | El «leer más tarde» acaba siendo un cementerio. | **Un recorte sin destino es un recorte muerto.** Hay que darle destino al guardarlo. |

---

## 2. Las ideas, ordenadas por puntuación

| # | Idea | Ámbito | I | C | E | Punt. |
|---|---|---|---|---|---|---|
| 1 | **Déjate una pregunta** | hábito diario, vuelta | 4 | 4 | 1 | **16,0** |
| 2 | **Tu primera respuesta ya es tu tema** | primer minuto | 5 | 4 | 2 | **10,0** |
| 3 | **La extensión sabe de tus temas** («esto conecta con tu tema») | extensión, hábito | 5 | 4 | 2,5 | **8,0** |
| 4 | **Te falta la otra parte** | hábito, neutralidad | 2 | 4 | 1 | **8,0** |
| 5 | **La ración del día** (cupo como ritmo) | hábito diario | 2 | 4 | 1 | **8,0** |
| 6 | **Recorte con destino** | bolsillo | 4 | 4 | 2 | **8,0** |
| 7 | **Hasta aquí por hoy** | hábito diario | 3 | 4 | 1,5 | **8,0** |
| 8 | **Tres preguntas de repaso** | estudio | 4 | 3 | 2 | **6,0** |
| 9 | **Puente entre temas** | hábito, profundidad | 4 | 3 | 2 | **6,0** |
| 10 | **Lo de hoy: tu edición finita** | hábito diario | 5 | 4 | 4 | **5,0** |
| 11 | **Sigue tú este tema** (abrir una copia desde la página pública) | compartir, atraer | 5 | 3 | 3 | **5,0** |
| 13 | **Tema cerrado, archivo vivo** | hábito, compartir | 3 | 3 | 2 | **4,5** |
| 16 | **La firma del criterio** en «Tu noticia» | compartir | 3 | 3 | 2 | **4,5** |
| 12 | **Mientras no estabas** | vuelta tras días fuera | 4 | 3 | 3 | **4,0** |
| 14 | **El examen que tú mismo te pones** | estudio | 4 | 3 | 3 | **4,0** |
| 15 | **Tu semana en una página** | hábito semanal, compartir | 3 | 3 | 2,5 | **3,6** |
| 19 | **Un aviso al día, como mucho** (push) | vuelta | 3 | 3 | 3 | **3,0** |
| 17 | **Pide una segunda opinión** | compartir, atraer | 4 | 2 | 3 | **2,7** |
| 18 | **El tema del día** (común para todos) | hábito, comunidad | 4 | 2 | 3 | **2,7** |
| 20 | **Llévatelo del papel** (foto de una página de libro) | estudio, captura | 3 | 2 | 4 | **1,5** |

Los empates se deshacen por impacto; por eso la extensión (I 5) va tercera entre las de 8,0 y es el tercer prototipo. Los números de las fichas son fijos y no cambian con el orden.

---

## 3. Fichas

### 1. Déjate una pregunta · 16,0
- **En una frase.** Al salir de un tema, and also te ofrece dejarte una pregunta para la próxima vez, y la próxima vez la portada abre con ella.
- **A quién engancha y cuándo.** A todos. Funciona al cerrar la sesión y al abrir la siguiente.
- **Por qué funcionaría.** Es el efecto Ovsiankina hecho honesto: **el hilo suelto lo ha dejado el propio usuario**, con sus palabras. No es una alerta nuestra: es su curiosidad, guardada. También da al producto un cierre (D6) y una apertura (D4) sin necesidad de novedades del servidor.
- **En el producto.**
  - Al salir de un tema con cambios (botón «Volver», otra pestaña o el gesto de salir), aparece una franja baja, nunca un modal: «Antes de irte: ¿qué querrás saber la próxima vez?». Ofrece tres preguntas sacadas de los huecos del tema, un campo libre, «Me la dejo» y «Ahora no».
  - Al día siguiente, el titular de la portada es tu pregunta: «Ayer te dejaste esto: *¿Quién pagará las baterías?*». Debajo, «Preguntar ahora · 1 de tus 5 de hoy». Si un recorte guardado después habla de eso, se dice («y desde entonces guardaste un recorte que va de eso»).
  - Al responderla: «Hecho. Está en "Qué cambia", 3.2». Y otra vez la franja para dejarte otra.
- **Cómo medirla.** Porcentaje de sesiones que terminan con una pregunta dejada. Porcentaje de preguntas dejadas que se responden en 72 horas. Vuelta al día siguiente (D1) de quien deja una pregunta frente a quien no.
- **Esfuerzo: 1.** Un campo en el tema (`t.pendiente`) y un bloque en la portada. Los huecos ya existen en `analisis.faltan`.
- **Riesgo para la marca.** Bajo. Hay que evitar que parezca deberes: siempre «Ahora no» y nunca repetir la franja en la misma sesión.

### 2. Tu primera respuesta ya es tu tema · 10,0
- **En una frase.** La primera pregunta se hace sin cuenta, y su respuesta **cae directamente como la primera pieza del tema**. Los apartados vacíos se muestran como preguntas a un toque.
- **A quién engancha y cuándo.** A quien llega por primera vez, en los primeros 60 segundos.
- **Por qué funcionaría.** Primero se da y luego se pide (reciprocidad). Se ve crecer algo tuyo desde el principio (efecto de dotación: lo que montas tú vale más para ti). Los huecos con forma de pregunta convierten la barra de «0 de 7» en curiosidad y no en deberes.
- **En el producto.**
  - Primera visita: un solo campo grande («¿Qué quieres entender?») y la línea «La primera va de nuestra parte. Sin cuenta».
  - Mientras responde, se va contando qué está haciendo («Busco en 6 fuentes… / Comparo lo que dicen… / Te lo ordeno»).
  - El tema se abre con la pieza 1.1 ya colocada en «Qué pasó» y una nota al margen con las fuentes. Debajo, los otros apartados vacíos, cada uno con su pregunta: «*¿Por qué ha pasado?* Preguntar».
  - La cuenta se pide solo cuando vas a perder algo (al salir o en la segunda pregunta): «Esto ya es tuyo. Guárdalo con tu correo para no perderlo».
- **Cómo medirla.** Porcentaje de visitas nuevas que hacen 1 pregunta, 2 preguntas y crean cuenta. Tiempo hasta la primera pieza. Vuelta a los 7 días.
- **Esfuerzo: 2.** Hace falta un cupo de «primera pregunta» por IP o huella anónima en el Worker, con su tope (a revisar con tecnología y finanzas). En la app es un cambio de flujo.
- **Riesgo.** Coste por abuso, que se acota con un tope diario global y modelo Haiku para anónimos. Hay que medirlo con finanzas.

### 3. La extensión sabe de tus temas · 8,0
- **En una frase.** Mientras navegas, si la página encaja con uno de tus temas, el icono de la extensión enseña la raya verde y, si quieres, un aviso discreto en una esquina: «Esto conecta con *El apagón del 28 de abril*: va a "Qué cambia"».
- **A quién engancha y cuándo.** Al usuario con 2 temas o más, mientras lee prensa o redes. Es la pestaña que siempre está abierta.
- **Por qué funcionaría.** Convierte la navegación normal en **material para lo tuyo**. Es una recompensa ligada a la curiosidad del usuario, nunca aleatoria. Y además da destino al recorte (idea 6).
- **En el producto.**
  - La extensión ya inyecta `seleccion.js` en todas las webs y `puente.js` en andalso.news.
  - `puente.js` copia a `chrome.storage` una huella de palabras de cada tema: título, apartados, entidades de las piezas.
  - `seleccion.js` compara **en local** el título, el h1 y la entradilla de la página. **No se envía lo que lees a ningún sitio.**
  - Por defecto solo cambia el icono. El aviso visible se activa con «Avísame cuando algo conecte». Como mucho un aviso por web y día, y siempre con «Aquí no».
- **Cómo medirla.** Avisos mostrados, porcentaje de «Llevar», recortes que acaban colocados en un apartado y temas tocados por semana. Se cuentan solo los eventos, en la extensión, sin URL.
- **Esfuerzo: 2,5.** Coincidencia por palabras sin IA: coste 0. Una versión mejor con Haiku sería opcional y pasaría por finanzas.
- **Riesgo.** Privacidad: hay que decir claramente «Todo pasa en tu navegador». También el ruido, que se controla con un umbral alto: mejor callar que acertar poco.

### 4. Te falta la otra parte · 8,0
- **En una frase.** Al entrar en un tema, la primera línea bajo el título nombra la voz que falta («Solo habla el Gobierno. Ni inquilinos ni propietarios: así cualquiera tiene razón») con una sola acción: «Preguntar por la otra parte».
- **Por qué.** La neutralidad es nuestra marca: hacer de ella un juego de completar es identidad y enganche a la vez. El hueco concreto pica más que una barra de progreso.
- **En el producto.** Usa `analisis.faltan` y el panel Voces. Se muestra un único hueco, el más importante, nunca una lista.
- **Medir.** Porcentaje de temas con más de 2 voces. Clic en el hueco.
- **Esfuerzo: 1.** **Riesgo:** sonar a sermón. La voz debe ser seca y con humor, como en la maqueta.

### 5. La ración del día · 8,0
- **En una frase.** Presentar las 5 preguntas como la ración del día, con su hora de recarga («Mañana a las 7:00 vuelves a tener 5») y algo que hacer cuando se acaban: colocar recortes, relacionar, leer tu noticia, dejarte una pregunta.
- **Por qué.** Es el principio de Wordle: la escasez marca el ritmo. Lo que hoy se vive como un muro (D10) pasa a ser una cita.
- **Medir.** Porcentaje de sesiones que siguen tras agotar el cupo. Vuelta al día siguiente de quien lo agota. **Esfuerzo: 1.** **Riesgo:** que parezca una pasarela de pago. No se menciona el plan Plus en ese momento: va en Cuenta.

### 6. Recorte con destino · 8,0
- **En una frase.** Cada recorte, al guardarse (extensión, compartir de Android o bookmarklet), se propone para un tema y un apartado concretos. Si aceptas, entra ya colocado como pieza.
- **Por qué.** Evita el cementerio de Pocket (D3). Un recorte colocado es una pieza: hace crecer el tema sin abrir la app.
- **En el producto.** En el aviso de «Guardado»: «Va a *La vivienda en Madrid* → "Qué dice cada parte". Cambiar». La coincidencia es la misma de la idea 3.
- **Medir.** Porcentaje de recortes colocados en 48 horas (hoy es desconocido; hay que medirlo antes). **Esfuerzo: 2.** **Riesgo:** colocar mal; se puede deshacer en un toque.

### 7. Hasta aquí por hoy · 8,0
- **En una frase.** Cuando la portada no tiene nada nuevo, o has hecho lo de hoy, lo dice: «Estás al día. Tu pregunta para mañana: …». Sin lista infinita debajo.
- **Por qué.** Un final claro, como el «ya lo has visto todo» de Instagram en 2018, pero sin traicionarlo con publicidad debajo. El tiempo bien empleado es parte de la marca.
- **Medir.** Satisfacción («¿Te ha servido el rato?» una vez por semana, opcional) y vuelta al día siguiente. **Esfuerzo: 1,5.**

### 8. Tres preguntas de repaso · 6,0
- **En una frase.** En el modo estudio, tres preguntas al día **sobre tus propias piezas** (repetición espaciada), en la portada, con respuesta en un toque y «La tenías en 2.1».
- **Por qué.** Es Readwise, pero activo: recordar es estudiar. Tres preguntas y nada más; sin racha, se cuenta «esta semana has repasado 11».
- **En el producto.** Las preguntas se generan una vez por pieza al añadirla (con Haiku, poco coste) y se guardan en el tema. El repaso diario es local, sin IA.
- **Medir.** Porcentaje de usuarios de estudio que repasan 3 días o más por semana. Aciertos que suben. **Esfuerzo: 2.** **Riesgo:** infantilizar. Nada de confeti: tipografía y una raya verde.

### 9. Puente entre temas · 6,0
- **En una frase.** Cuando dos temas tuyos comparten una idea, una fuente o una entidad, la portada lo enuncia en una frase («El Barroco y El estoicismo se tocan en una idea: todo pasa») con su pregunta puente.
- **Por qué.** Es lo que hace sentir que tu información crece (Are.na). Que te sorprenda **tu propio archivo** es el momento más memorable posible.
- **Medir.** Clics en la pregunta puente y piezas compartidas entre temas. **Esfuerzo: 2** (con Haiku, sin búsqueda, una vez por semana como mucho). **Riesgo:** puentes forzados. Hay que exigir un umbral alto.

### 10. Lo de hoy: tu edición finita · 5,0
- **En una frase.** Una vez al día, el servidor busca novedades de cada tema activo y la portada abre con un máximo de tres: una novedad real con su fuente, un recorte que encaja y un hueco. Después, «Hasta aquí».
- **Por qué.** Es la razón objetiva para volver: **algo ha cambiado en lo tuyo**. Sustituye la cinta inventada (U3).
- **Esfuerzo: 4.** Hace falta una tarea programada en el Worker, una búsqueda por tema activo y día (Tavily) y control del coste. **Pasa por finanzas.** Propongo empezar solo con los temas abiertos en los últimos 7 días y un máximo de 3 temas por usuario.

### 11. Sigue tú este tema · 5,0
- **En una frase.** En la página pública de «Tu noticia», el botón no es «Monta el tuyo» desde cero, sino **«Sigue tú este tema»**: abre una copia con sus piezas y fuentes en tu mesa, sin cuenta, y la primera pregunta va de nuestra parte.
- **Por qué.** Quien recibe un tema compartido ya tiene la curiosidad encendida. Empezar con 7 piezas hechas elimina el vacío (D2). Es el bucle de crecimiento.
- **Medir.** Visitas a la página pública, copias del tema, primera pregunta y cuenta. Se puede atribuir por enlace (`/n/…`), sin rastreo.
- **Esfuerzo: 3.** **Riesgo:** el autor debe poder impedirlo («Solo lectura»).

### 12. Mientras no estabas · 4,0
- **En una frase.** Si vuelves tras 4 días o más, la portada abre con una página corta: «Volviste. Esto es lo que se movió en tus 3 temas» (como mucho 3 líneas), «Tienes 6 recortes por colocar, te propongo dónde» y «Tu última pregunta era…».
- **Por qué.** Quita peso a la vuelta, sin culpa: nunca «te echábamos de menos» ni contadores de días.
- **Esfuerzo: 3** (depende de la idea 10 para las novedades; sin ella, solo recortes y pregunta).

### 13. Tema cerrado, archivo vivo · 4,5
- **En una frase.** Cuando un tema tiene sus apartados llenos, puedes darlo por cerrado: «Ya lo entiendo». Pasa a tu archivo con su noticia y **se reabre solo si hay novedades**.
- **Por qué.** Es satisfacción de logro sin gamificar, y un archivo que se convierte en identidad (Letterboxd). **Esfuerzo: 2.**

### 14. El examen que tú mismo te pones · 4,0
- **En una frase.** En estudio, «Ponme un examen de este tema»: 10 preguntas de tus piezas, corregidas y con la pieza donde estaba la respuesta. Se puede compartir con compañeros como reto.
- **Por qué.** Es el momento de la verdad del estudiante, y además es compartible entre clase. **Esfuerzo: 3** (una llamada a la IA por examen).

### 15. Tu semana en una página · 3,6
- **En una frase.** El domingo, en la portada (y por correo cuando exista el envío, M14): qué temas has movido, qué has entendido (una frase por tema), tu pregunta pendiente y una imagen opcional para compartir.
- **Por qué.** Un Wrapped semanal **del criterio, no del consumo**. **Esfuerzo: 2,5** en la app (el correo depende de M14).

### 16. La firma del criterio · 4,5
- **En una frase.** «Tu noticia» compartida lleva un pie objetivo y con orgullo: «Contrastado con 6 fuentes y 3 voces. Montado en and also». Es el sello de quien se informa bien.
- **Por qué.** La gente comparte lo que la hace quedar bien. Este sello es verificable, no es postureo. **Esfuerzo: 2.**

### 17. Pide una segunda opinión · 2,7
- **En una frase.** Envías un tema a alguien («¿Me falta algo?») y esa persona puede añadir **una** pieza o una nota, sin cuenta.
- **Por qué.** Es una conversación con un motivo. Trae a una persona con un papel claro. **Esfuerzo: 3–4** (permisos y colisiones). **Riesgo:** moderación.

### 18. El tema del día · 2,7
- **En una frase.** Cada mañana, un tema común de actualidad (elegido con criterio de neutralidad), ya sembrado con 2 piezas. Lo compones a tu manera y, más adelante, ves cómo lo compusieron otros.
- **Por qué.** Es la experiencia compartida de Wordle. **Riesgo alto** de línea editorial y de neutralidad: hay que hablarlo con marca y comunidad antes.

### 19. Un aviso al día, como mucho · 3,0
- **En una frase.** Una notificación de la aplicación instalada (PWA), **solo** para dos cosas: una novedad real de un tema tuyo o tu pregunta de ayer. Con un tope de 1 al día y una hora elegida por ti.
- **Esfuerzo: 3** (push web y servidor). En iPhone solo funciona si se instala la PWA.

### 20. Llévatelo del papel · 1,5
- **En una frase.** Haces una foto a una página de un libro o de unos apuntes y el texto entra en el bolsillo como recorte.
- **Esfuerzo: 4** (reconocimiento de texto; Claude lee imágenes, pero cuesta). Queda para más adelante.

---

## 4. Lo que llevo a prototipo
Las tres primeras: **1. Déjate una pregunta**, **2. Tu primera respuesta ya es tu tema** y **3. La extensión sabe de tus temas**. Están en `creativo/prototipos/` y las pruebas baratas en `creativo/EXPERIMENTOS.md`.

## 5. Lo que diría al resto del equipo
- **A negocio:** el cupo de 5 preguntas es bueno si se presenta como ración diaria (idea 5). Pedir la cuenta antes de la primera respuesta (D1) cuesta más usuarios de lo que ahorra en IA. Propongo **la primera pregunta gratis y sin cuenta**, con un tope global diario.
- **A marca:** la voz de Edición v2 («Casualidad, poca») es la mejor herramienta de enganche que tenemos. Las ideas 1, 4 y 7 se apoyan en ella. No hay que suavizarla.
- **A tecnología:** las ideas 3 y 6 no necesitan permisos nuevos en la extensión (ya inyecta `seleccion.js` en todas las webs). La coincidencia por palabras se hace en local.
- **A finanzas:** las ideas 2 y 10 tienen coste recurrente. Las demás, coste 0 o casi.
