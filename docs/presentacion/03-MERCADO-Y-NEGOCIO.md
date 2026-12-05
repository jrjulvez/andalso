# Mercado y negocio de and also

Plan de negocio · 05-12-2026 · director de producto y negocio

> Estado: terminado (05-12, 10:09 UTC). Todas las secciones escritas, con fuentes y anexo A (supuestos, fórmulas, resultados y los dos programas, comprobados: dan las mismas cifras que el texto). Pendiente fuera de este documento: confirmar en la fuente las cifras del Digital News Report y los precios marcados [tercero]; ordenar con números las propuestas de `07-FUNCIONALIDADES-Y-ROADMAP.md` cuando existan.

## Cómo leer este documento

- Cada dato externo lleva su fuente y su fecha (lista completa al final). Marcas:
  - **[tercero]**: precio o dato tomado de un comparador, un blog o la prensa, no de la página oficial. Confirmarlo antes de usarlo fuera.
  - **(de memoria)**: lo sé por conocimiento previo y no lo he podido comprobar hoy.
  - **estimación**: cuenta mía; el cálculo está en el anexo A.
- Los costes de IA están **medidos**: salen del banco de pruebas de SEPARAR (`docs/banco/`, 02 y 03-12-2026), con los tokens reales de cada llamada a precio de lista de Bedrock y sin el recargo regional de hasta un 10 %.
- No se ha gastado nada para escribirlo: ni IA real ni servicios.
- No he podido abrir las páginas del Reuters Institute ni de la Universidad de Navarra (la red de esta sesión no las resuelve). Las cifras del Digital News Report 2026 salen de los resúmenes del buscador y de la prensa que las cita: hay que confirmarlas en la fuente antes de publicarlas.
- Donde choca con `negocio/MERCADO.md`, `negocio/MODELO.md` o `negocio/ECONOMIA.md`, manda este documento. Cambian el primer segmento, la unidad de cuenta (separaciones e hilos, no «preguntas al día»), el precio de partida (de 6,99 € a 4,99 €) y el coste, que ahora está medido.
- Los nombres de los planes (Plus, Pase de exámenes, Socio fundador) son provisionales: los decide marca.
- Las funcionalidades en detalle las propondrá el director creativo en `07-FUNCIONALIDADES-Y-ROADMAP.md`; después yo las ordenaré con números. Aquí queda la hoja de ruta vista desde el negocio.

## Resumen en una página

| | |
|---|---|
| **El hueco** | Cada vez más gente se informa preguntando a una IA (en España, el 8 % cada semana; el 19 % entre los 18 y los 24 años), pero solo el 18 % se fía de las noticias hechas con IA, y con razón: en el estudio de la UER y la BBC, el 45 % de las respuestas de los asistentes sobre noticias tenía algún problema importante. Lo que te llega por WhatsApp o por redes no tiene un sitio donde comprobarse frase a frase y quedarse guardado para seguir creciendo. |
| **Lo diferencial, en una frase** | and also convierte cualquier punto de partida (un enlace, una cita, una duda, un partido) en un tema que crece sobre hechos comprobados frase a frase, cada uno con su fuente y su estado, que se relacionan, se representan y se comparten; un chat te da un párrafo que se pierde y un cuaderno da por buenas tus fuentes. |
| **Lo que no es diferencial** | Responder, resumir, explicar, sugerir preguntas, dibujar un esquema una vez, hacer tarjetas de repaso, guardar enlaces. Un chat o NotebookLM lo hacen igual y gratis. No es el producto y no hay que venderlo como tal. |
| **Para quién primero** | Para usarlo: quien recibe en un grupo de WhatsApp algo sobre pensiones, el euríbor, una huelga, una vacuna o un fichaje y quiere saber qué hay de verdad antes de reenviarlo (28–50 años). Para pagar: quien prepara un examen con fuentes de actualidad (opositores y universitarios de Derecho, Periodismo, Políticas, Economía o Historia), en temporada de exámenes. Bachillerato y PAU, a través del profesorado, nunca con venta directa a menores. |
| **Cómo gana dinero** | Una sola combinación: suscripción barata, pase de exámenes de pago único y socios fundadores en preventa, todo en autoservicio y cobrado por un vendedor registrado (*merchant of record*) que se ocupa del IVA, las facturas y las bajas. Sin publicidad y sin vender datos. Academias y centros, después, como canal. |
| **Precios (a validar)** | Gratis: todo lo que no usa IA, sin límite, más 10 separaciones y 5 hilos al mes. Plus: 4,99 €/mes o 39 €/año. Pase de exámenes: 9,99 € por tres meses, sin renovación. Socio fundador: 29 € el primer año. |
| **Coste de un usuario** | Habitual (30 separaciones, 15 hilos y 4 noticias al mes): 3,70 USD/mes hoy con Sonnet 4.6; 1,15 USD con Haiku 4.5; 0,84–1,41 USD con la pila prevista (Haiku 5.5 por la API de Anthropic, caché y búsqueda de pago). Un estudiante, toda la temporada de exámenes: 3,35–5,29 € con la pila prevista. La búsqueda acabará siendo entre el 75 % y el 85 % del coste. |
| **Lo que cabe sin gastar** | Los 90 USD de AWS que deja usar el Worker dan para unas 1.125 separaciones con Sonnet o 4.500 con Haiku. El cuello de botella es Tavily gratis: unas 190 separaciones al mes para todos los usuarios juntos (6 al día). Sin gastar, la beta no pasa de unas 5 personas. |
| **Cuándo se sostiene sola** | Pagar la infraestructura pide menos de 10 suscriptores. Pagar además la cuota de autónomo pide unos 110 de pago con tarifa plana o 260 con cuota normal (2.185 y 5.199 usuarios activos al mes si paga el 5 %). Escenario base: equilibrio en el mes 12, con 3.000 usuarios activos y 200 de pago. Un sueldo modesto (1.500 €/mes) pide entre 1.460 y 2.140 personas de pago. |
| **Inversión mínima** | 510–1.040 € de una vez (revisión legal, registro de la marca, búsqueda para la beta) y unos 90 €/mes (cuota de autónomo con tarifa plana y lo mínimo de infraestructura). Lo pueden cubrir 50 socios fundadores (unos 1.100 € netos). |
| **Riesgos principales** | 1) Reputación: un error grave del motor, dicho con seguridad en un tema sensible, se comparte y nos hunde. 2) Que no se pague: en España paga por noticias en internet en torno al 9 % y los gigantes regalan herramientas parecidas (NotebookLM; un año de Google AI Plus para universitarios). 3) Derechos de los editores de prensa (art. 129 bis LPI) en todo lo que se publique con trozos de noticias. Además, la dependencia de un solo proveedor de búsqueda y de IA. |
| **Lo que propongo** | Diciembre y enero: separar de verdad, con una beta de 5 adultos y 5 estudiantes y una puerta de precio honesta. De febrero a mayo: el tema que crece, cobrar sin mantenimiento y el pase para la temporada de mayo y junio. Este año no se construyen museo, app nativa, bot de WhatsApp, API ni planes de equipo. |

## 1. El mercado en cinco datos

**1. La gente ya pregunta a la IA por las noticias, sobre todo los jóvenes.** Según el Digital News Report 2026 del Reuters Institute, el uso semanal de chatbots de IA para informarse pasa del 7 % al 10 % en el conjunto de países; en España, del 6 % al 8 %, y llega al 19 % entre los 18 y los 24 años. Lo usan sobre todo para resumir (34 %), para entender (30 %) y para valorar si algo es fiable (33 %); el 42 % quiere más profundidad y el 39 %, más rapidez (DNR 2026, vía resúmenes; confirmar en la fuente).
*Qué significa:* el hábito existe y crece, y un tercio ya lo usa para saber si algo es fiable, que es justo nuestro trabajo.

**2. Pero no se fía.** Solo el 20 % se siente a gusto con noticias hechas sobre todo con IA (18 % en España); entre quienes ya usan chatbots para informarse sube al 44 %. El 42 % de quienes se informan con chatbots pincha en las fuentes (DNR 2026). La desconfianza tiene base: en el estudio de la UER y la BBC (10-2025; 22 medios públicos de 18 países, 14 idiomas), el 45 % de las respuestas de cuatro asistentes sobre noticias tenía al menos un problema importante; en torno a un tercio, con las fuentes; una de cada cinco, con la exactitud; Gemini fue el peor (76 %).
*Qué significa:* lo que vendemos no es «IA», es poder ver de dónde sale cada frase y en qué estado está.

**3. Pagar por informarse es raro; pagar por IA empieza.** En España paga por noticias en internet en torno al 9–9,5 % (DNR, en `negocio/MERCADO.md`). Según el panel de la CNMC del segundo trimestre de 2026, el 41,3 % de los internautas usa ChatGPT, el 17,2 % Gemini o NotebookLM y el 8,6 % paga por alguna IA (vía Xataka Móvil); según Funcas (01-2026), paga el 12 % de quienes usan IA.
*Qué significa:* precio bajo, valor evidente y momentos de pago con fecha (los exámenes). Sin pago no hay proyecto que se sostenga solo, porque la publicidad está descartada.

**4. Los estudiantes son quienes más la usan y tienen un motivo para pagar con calendario.** El 59 % de los españoles de 16 a 24 años usó la IA para estudiar en 2025, frente al 39 % de la UE (Eurostat, vía Vandal). Entre universitarios, el 90 % la usa, al 78 % le preocupa su ética y el 61 % no ha recibido formación (Fundación CYD, 05-2026, 800 estudiantes). Volumen: 341.831 matriculados en la PAU de 2024 (295.250 aprobados); en torno a 1,875 millones de universitarios (`negocio/MERCADO.md`); más de 152.000 aspirantes para 17.986 plazas de la Administración General del Estado con examen el 23-05-2026, y 27.232 plazas de la AGE en la oferta de empleo público de 2026 (más de 33.000 con las fuerzas de seguridad).
*Qué significa:* es el mayor grupo con una razón para pagar y una fecha en la que la necesidad aprieta.

**5. Los gigantes regalan mucho y las apps de noticias con IA cierran.** Son gratis NotebookLM (con límites generosos), el modo estudio de ChatGPT (07-2025), el aprendizaje guiado de Gemini (08-2025) y el Modo IA de Google en España (desde el 08-10-2025); Google da un año de Google AI Plus a universitarios de Europa, Oriente Medio y África (canjeable hasta el 31-12-2026). Han cerrado Artifact (01-2024: «la oportunidad de mercado no es lo bastante grande», según sus fundadores), Pocket (08-07-2025) y Logically entró en administración concursal (07-2025).
*Qué significa:* no se compite con «IA gratis». Se compite con un resultado que ellos no dan y con un coste por usuario tan bajo que permita cobrar poco.

## 2. Qué usa la gente hoy

Lo que hace cada uno bien y mal **para esta tarea concreta**: que lo que te llega se separe en hechos comprobados que se guardan y crecen. Precios en la fecha indicada; los de terceros, a confirmar.

### A. Chats y buscadores con IA

| Herramienta y precio | Lo que hace bien aquí | Lo que hace mal aquí |
|---|---|---|
| **ChatGPT** (OpenAI). Gratis; Go 7,99 €/mes; Plus 22,99 €/mes [tercero, 08-2026]. Proyectos (de memoria) y modo estudio (07-2025). | Responde al momento, explica, resume, busca en la web y acepta tus archivos. Con una buena instrucción separa hecho de opinión en un mensaje. | No tiene un método estable: cada vez da una cosa distinta. El resultado es un párrafo en una conversación que se pierde. No guarda hechos con estado ni avisa si cambian. Puede citar mal o inventar fuentes. |
| **Claude** (Anthropic). Gratis; Pro unos 18 € + IVA [tercero]. Proyectos y modo de aprendizaje (04-2025). | Lo mismo que ChatGPT; buena redacción. | Lo mismo que ChatGPT. |
| **Gemini y el Modo IA de Google**. Gratis; Google AI Plus a 4,99 o 7,99 €/mes [tercero; las cifras no casan]; un año gratis para universitarios. Botón para comprobar la respuesta (de memoria). | Está donde ya buscas, y es gratis. | Responde, no construye. En el estudio de la UER y la BBC fue el asistente con más problemas (76 % de las respuestas). |
| **Perplexity**. Gratis; Pro unos 20 USD/mes [tercero]; navegador Comet gratis; Comet Plus 5 USD/mes, con el 80 % para los editores (Axios, 26-08-2025). Pages y Spaces (de memoria). | Cita fuentes en cada respuesta; rápido; buen buscador. | Cita la respuesta, no comprueba la frase concreta que te llegó. Mezcla hecho y opinión en la síntesis. No guarda hechos ni relaciones. Tiene demandas de The New York Times (TechCrunch, 05-12-2025), Nikkei y Asahi. |
| **Grok en X** («@grok, ¿es verdad?»). Gratis dentro de X. | Está en el momento y en el sitio donde llega el bulo. | Se equivoca mucho y en público. Maldita y la Universidad de Jaén (27-10-2026) analizaron sus respuestas durante el Mundial: contestó menos del 40 % de las veces y, de lo que contestó, entre un tercio y un 40 % era incorrecto o parcial (según el resumen del estudio; confirmar). El DFRLab documentó errores parecidos con la guerra entre Israel e Irán (24-06-2025). Un documento de trabajo académico contó 1.671.841 peticiones a Grok y Perplexity en X entre febrero y septiembre de 2025: el hábito de preguntar «¿es verdad?» ya existe. |

### B. Verificadores

| Quién y cómo | Lo que hace bien aquí | Lo que hace mal aquí |
|---|---|---|
| **Maldita.es**: bot de WhatsApp desde 2020; le reenvías un bulo y te devuelve su desmentido. Gratis. | Veredicto de periodistas con método; está en WhatsApp, donde llega el bulo. | Solo cubre lo ya verificado (bulos virales). No dice qué parte de tu mensaje es cierta y cuál no, no sirve para lo que ha llegado hoy y nadie ha mirado, y no construye tu tema. |
| **Newtral**: servicio de verificación por WhatsApp. Meta supuso al menos el 3 % de sus ingresos de 2024 («Quiénes somos» de Newtral). | Lo mismo que Maldita. | Lo mismo que Maldita. |

Contexto: Google retiró de sus resultados los fragmentos de verificación (*ClaimReview*) (Search Central, 12-06-2025), así que las verificaciones se ven menos; Meta mantiene su programa de verificación en Europa (Maldita, 26-03-2026).
*Qué significa:* son aliados, no rivales. Cuando exista un desmentido suyo, se enlaza. and also cubre la cola larga: el mensaje sobre tu pensión, el dato del euríbor de hoy, la cita de un entrenador que nadie ha mirado.

### C. Agregadores y boletines

| Quién y precio | Lo que hace bien aquí | Lo que hace mal aquí |
|---|---|---|
| **Ground News**: Pro 9,99 USD/año; Premium 29,99–39,99; Vantage 99,99 [tercero, 08-2026]. | Ver cómo cuenta cada medio la misma noticia y con qué sesgo. | Compara medios, no comprueba frases. Pensado para Estados Unidos (de memoria). No construye nada tuyo. |
| **Particle**: Particle+ 2,99 USD/mes o 29,99 USD/año (TechCrunch, 23-02-2026). | Buenos resúmenes de cada historia a partir de varias fuentes. | Es un *feed*: te da su selección, no tu tema. En inglés (de memoria). |
| **Boletines** (Substack y otros): más de 150.000 suscripciones de pago en España (Ara, 2026). | Criterio de una persona en la que confías. | No responden a lo que te llega a ti. La señal útil: hay gente que paga por criterio. |

### D. Guardar y relacionar

| Quién y precio | Lo que hace bien aquí | Lo que hace mal aquí |
|---|---|---|
| **Readwise y Reader**: Full 9,99 USD/mes en anual (12,99 mensual), Lite 5,59; 30 días de prueba; 50 % a estudiantes [tercero]. | Guardar, subrayar y repasar lo subrayado. | Guarda lo que otros dicen; no comprueba nada. |
| **Notion**: Plus 10 USD/mes; Business 20 USD con IA; créditos de IA desde el 02-11-2026 [tercero]. | Organizarlo todo; plantillas. | Lienzo en blanco; IA genérica; no comprueba. |
| **Obsidian**: gratis; Sync 4 USD/mes; Publish 8 USD/mes; 40 % a estudiantes. Grafo de notas (de memoria). | Notas enlazadas, grafo, archivos en tu ordenador. | Todo a mano; cuesta aprenderlo; no comprueba. |
| **Heptabase**: Pro 8,99 USD/mes en anual (11,99 mensual), 100 créditos de IA, sin plan gratis (soporte de Heptabase). Pizarras (de memoria). | Lo más parecido a componer y relacionar en un lienzo. | Tú lo pones todo; no comprueba; caro para el público general. |
| **Recall**: guardar gratis; Plus unos 10 USD/mes en anual [tercero]. Resúmenes, grafo y repaso (de memoria). | Guarda y resume cualquier enlace y lo relaciona solo. | Resume lo que dice la fuente, no si es verdad. |
| **NotebookLM** (Google): gratis con 50 fuentes por cuaderno, 100 cuadernos, 50 chats al día y 10 investigaciones a fondo al mes; más con los planes de pago. Mapas mentales, informes, tarjetas, test y resúmenes en audio y vídeo. Hay noticias, sin confirmar, de que pasará a llamarse Gemini Notebook. | Lo mejor que hay para estudiar a partir de tus fuentes. | Da por buenas tus fuentes: si tus apuntes están mal o desfasados, los estudia mal contigo. No separa hecho de opinión. Lo que genera no se actualiza cuando cambia la realidad. No guarda hechos de un cuaderno a otro. |

Pocket, el «leer después» más usado, cerró el 08-07-2025.

### E. Para estudiar

| Quién y precio | Lo que hace bien | Lo que hace mal para estudiar con fuentes fiables |
|---|---|---|
| **Chats con modo estudio** (ChatGPT, Gemini, Claude). Gratis. | Explican paso a paso, preguntan, se adaptan al nivel. | Sin fuentes fiables por defecto; pueden inventar citas o artículos de una ley; la conversación no queda como material de estudio. |
| **NotebookLM**. Gratis; un año de Google AI Plus para universitarios. | Resúmenes, mapas, tarjetas y test a partir de tus apuntes. | Da por buenas las fuentes. |
| **Quizlet**: Plus 7,99 USD/mes o 35,99 USD/año en EE. UU. [tercero, 11-2026]; 9,99 €/mes o 44,99 €/año en la App Store española. | Memorizar con tarjetas; tarjetas compartidas. | Tarjetas sin fuente y con errores heredados de otros usuarios. |
| **Vaia (antes StudySmarter)**: planes de 2,99 € a 89,99 € (App Store española). | Todo en uno, con IA, a partir de tus apuntes. | Genera desde tus apuntes; no los comprueba. |
| **Apuntes compartidos** (Wuolah, gratis con publicidad y premium; Studocu, premium sin precio en euros publicado). | Apuntes de alguien del mismo curso. | Calidad desigual, errores que se heredan, apuntes desfasados. |
| **Academias y temarios de oposiciones**. Cuotas mensuales muy por encima de cualquier app (de memoria; sin cifra comprobada). | Temario ordenado, test, disciplina y compañía. | El temario se queda viejo cuando cambia la ley; los test no dicen de dónde sale cada respuesta. |

*Lo que fallan todos:* o dan por buenas tus fuentes (NotebookLM, Vaia, Quizlet, apuntes compartidos) o generan sin una fuente fiable (los chats). Ninguno te dice «esta frase de tus apuntes está mal o ya no está vigente», ni te avisa cuando cambia.

## 3. Chat, cuaderno o proyecto: dónde puede ganar and also de verdad

### Lo que quiere ser

El fundador lo define así: el punto de partida puede ser cualquier cosa (un enlace, una idea, un hecho, un partido, un tema, un comentario, una pregunta, una cita, una duda). Desde ahí, and also crece: ofrece opciones, relaciona, representa y comparte. Conversar sin más no es el producto; para eso ya está ChatGPT.

La comparación honesta, por tanto, no es «¿responde mejor que ChatGPT?», sino «¿qué queda después?». Un chat deja una respuesta. Un cuaderno (NotebookLM) deja material de estudio sobre unas fuentes que no pone en duda. and also tiene que dejar un proyecto: hechos comprobados con su estado, relaciones, vistas y algo que se comparte y otro puede continuar.

### Capacidad por capacidad

| Capacidad | Chat (ChatGPT, Claude, Gemini) | Perplexity | NotebookLM | and also | ¿Es el producto? |
|---|---|---|---|---|---|
| Responder, resumir, explicar | Sí | Sí, con fuentes | Sí, sobre tus fuentes | Sí | **No.** Un chat lo hace igual y gratis. |
| Sugerir preguntas para seguir | Sí | Sí | Sí | Sí (las «opciones») | **No**, por sí solo. Sí cuando las opciones salen de los huecos del tema: lo que falta por comprobar, la otra versión, la consecuencia. |
| Separar lo que te llega, frase a frase y copiando literal, en hecho, dicho y paja, con veredicto y fuente por frase | A medias: si se lo pides bien, pero sin método fijo, sin exigir dos fuentes fiables y con un resultado distinto cada vez | No: cita su respuesta, no tu frase | No: da por buenas tus fuentes | Sí, medido (muestra pequeña): 0 errores graves tras los arreglos del 03-12 (antes hubo 2 en una segunda pasada) y 88 % de estabilidad | **Sí. Es el núcleo.** |
| Guardar hechos con estado (confirmado, una fuente, a medias) que se juntan cuando vuelven a llegar y se actualizan si cambian | No | No | No | Sí en el motor (memoria de hechos); falta llevarlo a la persona | **Sí.** |
| Avisar cuando cambia un hecho de tu tema (el IPC definitivo, una ley nueva) | No (hay tareas programadas genéricas, de memoria) | No | No | Previsto (etapa E4) | **Sí.** |
| Relaciones guardadas y editables entre hechos (explica, contradice, consecuencia, amplía, ejemplo) | No | No | Mapa mental generado, no editable (de memoria) | Sí, en los paneles | **Sí.** |
| Vistas que se recalculan cuando el tema crece (Conexiones, Tiempo, Causa) | Una imagen o un esquema, una vez | No | Mapa y línea de tiempo, una vez (de memoria) | Sí | **Sí, si se recalculan.** Dibujar una vez no lo es. |
| Tu noticia: un texto hecho solo con tus hechos comprobados, cada frase con su fuente, que otra persona abre, comprueba y continúa | Un texto sin garantía frase a frase; compartes una conversación | Pages (de memoria) | Compartes el cuaderno | Previsto (M4) | **Sí.** |
| Tarjetas de repaso y test | Sí | No | Sí | Sí, sin IA, sobre tus hechos | **No**, por sí solo. Sí cuando las tarjetas salen de hechos comprobados con fuente. |
| Guardar enlaces y notas | Proyectos | Spaces | Sí | Bolsillo | **No.** |
| Memoria colectiva de hechos: un hecho comprobado una vez sirve a todos (sin datos personales) | No | No | No | Previsto (E5) | **Sí.** A la larga, la única ventaja que crece con el uso. |

### Lo que un chat hace igual, y por tanto no se vende

Si alguien abre and also para preguntar «¿qué pasa con las pensiones?» y leer una respuesta, ha usado un chat más lento y con menos cupo. Esa parte no es el producto. Tampoco lo es «hacer un mapa» o «una línea del tiempo»: NotebookLM o cualquier chat dibujan un esquema en segundos. Lo que no hacen es mantenerlo: un esquema generado no sabe que uno de sus hechos ha cambiado, no deja corregirlo sin perder la coherencia y no distingue lo comprobado de lo que solo alguien dijo.

Consecuencia para el producto: **la primera pantalla no puede ser un chat**. Tiene que ser «pega lo que te ha llegado» y devolver hechos, dichos y paja, con sus fuentes. Los hilos de investigación son una herramienta dentro del tema, no la puerta.

### Por qué un proyecto vale más que una respuesta

1. **Acumula.** La quinta vez que llega algo sobre el euríbor, los hechos ya están y solo se añade lo nuevo. Además sale más barato, por la caché.
2. **Se puede corregir y discutir.** Cada frase tiene su fuente y su estado; el error se ve y se arregla.
3. **Se comparte algo comprobable.** No «me lo ha dicho ChatGPT», sino una tarjeta o una noticia donde cada frase lleva su fuente, que el otro puede abrir y continuar.
4. **Sirve para estudiar.** Montar el tema ya es estudiar, y repasar los propios hechos con su fuente es repasar bien.

### ¿Hay algo parecido? De más a menos

| Competidor | Parecido | En qué se parece | En qué no | Qué haría para copiarnos |
|---|---|---|---|---|
| NotebookLM | Alto, en estudio | Fuentes, mapas, línea de tiempo, tarjetas, test, audio, investigación a fondo | No comprueba tus fuentes ni separa hecho de opinión; sin memoria de hechos entre cuadernos ni avisos | Añadir «comprobar mis fuentes» con la búsqueda de Google. Es el mayor riesgo. |
| Perplexity | Medio-alto, en el momento | Respuesta con fuentes al instante | Comprueba su respuesta, no lo que te llega; no construye | Un modo «verifica este texto». |
| ChatGPT con buena instrucción | Medio | Separa hecho y opinión si se le pide | No es estable, no guarda, no avisa | Una plantilla de verificación en Proyectos. |
| Grok en X | Medio, en el momento | «¿Es verdad?» donde llega el bulo | Muchos errores; no guarda nada | Ya lo hace, y mal. |
| Recall | Medio, en guardar y relacionar | Guarda, resume y relaciona solo | No comprueba | Añadir verificación. |
| Bot de Maldita | Medio, en el veredicto | Veredicto fiable en WhatsApp | Solo lo ya verificado; sin tema | No es su modelo. |
| Particle, Ground News | Bajo | Noticias de varias fuentes | Otro trabajo: comparar medios | — |
| Heptabase, Obsidian, Notion, Readwise | Bajo | Componer y relacionar | A mano y sin comprobar | — |

**Conclusión, sin adornos:** hoy no hay nada que haga exactamente esto, pero cada pieza existe por separado y un gigante puede juntarlas en un trimestre. La ventaja es de tiempo, no una muralla. Hay que usar ese tiempo para tener gente que vuelve, una memoria de hechos que crece y una marca de confianza.

### Qué nos defiende y cuánto

| Defensa | Cuánto defiende |
|---|---|
| El método (veredictos, frase literal, dos fuentes fiables para dar la vuelta, las reglas de ERA) | Poco: se copia en semanas. |
| El banco de pruebas, con las medidas publicadas (errores graves, estabilidad, hechos confirmados) | Medio: da confianza si se mantiene y se publica. |
| La memoria colectiva de hechos | Alto, y crece con el uso. Es la única defensa que se hace más fuerte con el tiempo. |
| Temas compartidos y plantillas (PAU, oposiciones) | Medio: contenido y comunidad. |
| Marca y tono (independiente, neutral, en castellano, de revista cultural) | Medio: a un gigante le cuesta parecer independiente. |
| Foco en España y en castellano (BOE, INE, temarios) | Medio: los gigantes no lo priorizan. |
| Coste por usuario muy bajo (caché, búsqueda en fuentes oficiales gratuitas) | Medio: permite cobrar poco. |
| El modelo de IA, la interfaz, «hacer mapas» | Nada: los tiene todo el mundo. |

## 4. Para quién primero

### 4.1 El primer usuario: el momento en que llega algo

«La que va a la fuente» (persona de `marca/PLATAFORMA.md`): entre 28 y 50 años, está en varios grupos de WhatsApp (familia, trabajo, el colegio) y le llegan mensajes sobre pensiones, el euríbor, una huelga, una vacuna, un fichaje o una frase atribuida a alguien. Quiere saber qué hay de verdad antes de opinar o reenviarlo. El momento son los dos minutos después de recibirlo.

- **Por qué volvería:** le llega algo así varias veces por semana, y el tema crece (pensiones: el dato provisional en noviembre, el definitivo el 15 de diciembre, la nómina de enero).
- **Por qué no pagaría al principio:** lo usa a ratos y tiene alternativas gratis (Maldita, un chat). Es el motor de uso y de difusión, porque comparte la tarjeta, pero no la principal pagadora. Pagará si and also se convierte en su sitio para seguir dos o tres temas que le importan, con avisos.
- **El gancho de alta frecuencia y poco riesgo político:** fichajes y frases atribuidas. El mercado de invierno (enero) llena los grupos de rumores; and also los separa en «dicho» (quién lo dice) y «hecho» (qué hay confirmado). Es buen terreno para aprender y para que se comparta sin entrar en política.

El producto acepta cualquier punto de partida; el mercado se gana con uno.

### 4.2 Estudiantes: un segmento con peso propio

| | Bachillerato y PAU | Universidad | Oposiciones |
|---|---|---|---|
| **Cuántos** | 341.831 matriculados en la PAU de 2024 | Unos 1,875 millones | Más de 152.000 aspirantes a 17.986 plazas de la AGE (examen del 23-05-2026); 27.232 plazas de la AGE en la oferta de 2026 |
| **Qué usan hoy** | Chats, apuntes del profesor, Quizlet, vídeos (de memoria) | Chats, NotebookLM (con un año de Google AI Plus regalado), Wuolah y Studocu, Notion, Quizlet, Vaia | Academias, temarios, apps de test, chats |
| **Qué les falla** | Copian sin fuente; fechas, causas y consecuencias mal atadas (Historia, Geografía) | Herramientas que dan por buenos sus apuntes; chats que inventan citas en los trabajos; apuntes heredados con errores | Temarios desfasados cuando cambia la ley; test sin fuente; la IA general inventa artículos |
| **Dónde gana and also** | Línea del tiempo y causa-efecto sobre hechos con fuente; repaso sin IA; temas de plantilla del temario | Separar el grano de la paja de sus fuentes (¿está bien citado?, ¿se sostiene?), construir el tema con hechos comprobados, relacionar, línea del tiempo y mapa, repasar, exportar con fuentes para el trabajo | «¿Sigue vigente lo que dicen mis apuntes?», contra la legislación consolidada del BOE; avisos cuando cambia una ley del temario; línea del tiempo de las reformas |
| **¿Pagarían?** | No directamente: muchos son menores. Paga el centro o la familia | Poco y por temporada | Sí: son quienes más pagan por prepararse, y durante más tiempo |
| **Cuánto y cuándo** | Gratis a través del profesorado; licencia de centro más adelante (estimación: unos 5 € por alumno y curso) | Pase de exámenes, 9,99 €, en enero y febrero, en mayo y junio y para el TFG | Plus, 4,99 €/mes todo el año, o a través de su academia (estimación: unos 3 € por alumno y mes) |
| **Cómo llegar** | Profesorado y centros, con pilotos gratis | Plantillas públicas por asignatura, asociaciones de estudiantes, boca a boca en temporada | Academias y comunidades de opositores |

Dos avisos:
- **Menores.** Nada de venta directa ni de registro de menores de 14 años sin el consentimiento de la familia (LOPDGDD, art. 7, de memoria; confirmar). En bachillerato se entra por el profesor y el centro.
- **Estudiar con el BOE no choca con los derechos de prensa.** Las leyes y las resoluciones judiciales no son objeto de propiedad intelectual (art. 13 LPI, de memoria; confirmar) y el BOE ofrece datos abiertos con API. Es la mejor materia prima para oposiciones y Derecho, y gratis.

**Coste por estudiante, con números medidos.** Perfil de una semana de exámenes (estimación de uso): 15 separaciones, 20 hilos, 2 noticias, 6 relaciones y 8 arbitrajes de memoria, que son 51 llamadas a la IA y 85 búsquedas.

| | Hoy, Sonnet 4.6 | Hoy, Haiku 4.5 | Pila prevista sin caché | Pila prevista con caché |
|---|---|---|---|---|
| Una semana de exámenes | 2,75 USD | 0,85 USD | 0,98 USD | 0,62 USD |
| Toda la temporada (4 semanas intensas y 8 al 25 %) | 16,50 USD (14,85 €) | 5,10 USD (4,59 €) | 5,88 USD (5,29 €) | 3,72 USD (3,35 €) |
| Margen del pase (9,99 €; neto 7,31 €) | −7,54 € | +2,72 € | +2,02 € | +3,96 € |

*Qué significa:* el pase solo es negocio con Haiku o con la pila prevista. Con Sonnet para todo, cada estudiante en temporada cuesta el doble de lo que paga. Por eso la comparación entre Haiku y Sonnet (H4) va antes de vender el pase.

**Si pagarían, cuánto y cuándo (hipótesis).** Los universitarios pagan por temporada, no todo el año, y comparan con lo gratis (NotebookLM, Google AI Plus regalado): 9,99 € por tres meses es lo que cuesta un solo mes de Quizlet Plus en la App Store española. Los opositores pagan durante meses o años y su referencia es la academia: a su lado, 4,99 €/mes es poco. Las fechas: enero y febrero (primer cuatrimestre), mayo y junio (segundo cuatrimestre y PAU) y el calendario de cada oposición.

### 4.3 Después

- **Academias de oposiciones** (segundo semestre de 2027): un canal con muchos alumnos de golpe; licencia por alumno.
- **Centros de secundaria:** pilotos gratis con profesores en la primavera de 2027; licencia de pago en el curso 2027-28.
- **Universidades y bibliotecas:** año 2. Las ventas son largas.
- **Redacciones y empresas:** no en estos 12 meses (piden soporte, facturas, accesos de equipo).

### 4.4 Hipótesis y pruebas baratas

| # | Hipótesis | Prueba barata | Umbral para seguir | Coste |
|---|---|---|---|---|
| H1 | Quien recibe cosas por WhatsApp separa al menos dos a la semana | Beta de 5 adultos durante 8 semanas | ≥2 separaciones por persona y semana; ≥40 % vuelve a los 7 días | Créditos; la búsqueda, ver 7.3 |
| H2 | Lo compartido trae gente | Tarjeta compartida con enlace medido | ≥1 receptor que separa algo suyo por cada 10 tarjetas compartidas | 0 € |
| H3 | El motor gana al mejor chat con la mejor instrucción | Prueba ciega con 20 entradas reales: and also frente a ChatGPT y Gemini gratis con la mejor instrucción posible | Se prefiere and also en ≥70 % y 0 errores graves | ~1,6 USD de créditos |
| H4 | Haiku basta para separar | Las mismas entradas con Haiku y con Sonnet | ≥90 % de veredictos iguales y 0 graves | ~1,5 USD (pasa por finanzas si es Haiku 5.5 por la API de Anthropic) |
| H5 | Los estudiantes encuentran errores en sus propias fuentes | 5 estudiantes separan sus apuntes o fuentes de un tema | En ≥3 de 5 aparece al menos una frase mal o desfasada | Créditos |
| H6 | El pase se quiere | Puerta de precio honesta: «Pase de exámenes, 9,99 €. Apúntate y te avisamos» (sin cobrar) | ≥20 % de los estudiantes activos se apunta | 0 € |
| H7 | Opositores y academias lo valoran | 5 conversaciones con academias (las inicia el fundador) | 2 aceptan probar con su temario; 1 pagaría | 0 € |
| H8 | 4,99 € está en el rango aceptable | Encuesta de precio (Van Westendorp) con ≥30 respuestas | El rango aceptable incluye 4,99 € | 0 € |

## 5. Modelo de ingresos

### 5.1 Todas las vías serias, sobre la mesa

| Vía | Cómo sería | ¿Choca con las líneas rojas? | ¿Sin mantenimiento? | Potencial en 12 meses | Veredicto |
|---|---|---|---|---|---|
| Suscripción individual | Plus, mensual o anual | No | Sí, con vendedor registrado | Medio | **Sí: la base.** |
| Pase de exámenes | Pago único por temporada, sin renovación | No | Sí | Medio-alto en temporada | **Sí.** |
| Socios fundadores | Preventa: 29 € el primer año, con Plus incluido y voz en la hoja de ruta | No | Sí | Bajo-medio (50 socios ≈ 1.100 € netos) | **Sí: financia el arranque.** |
| Bonos de uso | Paquete de separaciones para quien supera su cupo (por ejemplo, 50 por 2,99 €) | No | Sí | Bajo | Más adelante, como extra; al principio complica el mensaje. |
| Academias | Licencia por alumno (estimación: unos 3 € por alumno y mes) | No | No del todo: contratos, altas de alumnos, soporte | Medio | Segundo semestre de 2027, como canal. |
| Centros educativos | Pilotos gratis; después, licencia (estimación: unos 5 € por alumno y curso) | No, con cuidado con los menores | No: ventas lentas, a veces contratación pública | Bajo en 12 meses | Pilotos gratis; cobrar en el curso 2027-28. |
| Universidades y bibliotecas | Licencia de campus o de biblioteca | No | No: ventas largas | Bajo | Año 2. |
| Empresas y redacciones | Equipos que verifican y siguen temas | No | No: soporte, accesos, facturas a medida | Medio, a largo plazo | No en 12 meses. |
| API o licencia del motor | Vender «separar» a terceros | No de entrada, pero se pierde el control de para qué se usa (por ejemplo, en campañas) | No: soporte técnico y garantías | Incierto: Logically, que vendía verificación con IA, entró en administración en 07-2025 | No por ahora; en el año 2, solo licencia a medios o verificadores. |
| Patrocinio | Una marca o una fundación paga por aparecer | A medias: una empresa o un partido comprometen la independencia y la neutralidad | Sí | Bajo | Solo fundaciones culturales o educativas, sin voz en los contenidos, y no al principio. |
| Donaciones | Aportación voluntaria | No | Sí | Bajo: casi nadie dona a una herramienta que usa a diario | Solo a través de «socio fundador». |
| Ayudas y subvenciones | EMIF, Europa Creativa, ENISA, CDTI | No de entrada; el EMIF lo financia Google | No: papeleo y justificación | Medio, puntual | Opcional, como puente; nunca como modelo. |
| Créditos gratuitos | AWS Activate (hasta 1.000 USD), programas para startups de Anthropic y de Cloudflare | No | Sí | Bajan el coste; no son ingreso | Pedirlos ya (lo hace el fundador). |
| Publicidad | Anuncios en la web | **Sí, de frente**: línea roja de la marca y del fundador | Sí | Muy bajo: unos 30–90 €/mes con 1.000 usuarios activos (estimación) | **No.** Choca y además rinde poco. |
| Afiliación | Comisión por llevar a una suscripción de prensa o a un libro | A medias: si se recomienda un medio por la comisión, se rompe la neutralidad | Sí | Bajo | No por ahora. Si algún día, solo afiliación marcada que no decida qué fuente se muestra. |
| Venta de datos | Vender lo que lee o guarda la gente | **Sí, de frente** | — | — | **No, nunca.** |
| Contenido de pago | Temas premium hechos por and also | No | No: hay que mantenerlos al día | Medio | No. Las plantillas, gratis y públicas, como captación. |
| Periódico compuesto o licencias de prensa | Publicar lo que compone la gente con trozos de noticias | Riesgo legal (art. 129 bis LPI) | No | Incierto | No en 12 meses. |

### 5.2 La combinación que recomiendo

**Suscripción barata (Plus, 4,99 €/mes o 39 €/año) + Pase de exámenes (9,99 € por tres meses, pago único, sin renovación) + Socios fundadores (29 € el primer año, en preventa). Todo en autoservicio y cobrado por un vendedor registrado.**

Por qué esta y no otra:
1. **Es la única que cumple a la vez «sin mantenimiento», «poca inversión» y las líneas rojas.** El vendedor registrado (Paddle o Lemon Squeezy; los pagos gestionados de Stripe son la alternativa) cobra, aplica el IVA de cada país, emite las facturas y gestiona las bajas; and also solo recibe un aviso y cambia el plan de la cuenta. Cero euros fijos: solo una comisión por venta, en torno al 5 % + 0,50 USD.
2. **Cubre los dos segmentos.** Quien vuelve cada semana paga una suscripción; el estudiante con fecha de examen paga un pase. El pase no se renueva solo: no hay trampa, y encaja con cómo gasta un estudiante, por temporadas.
3. **Los socios fundadores financian el arranque sin inversores** (revisión legal, registro de la marca, búsqueda para la beta) y miden la disposición a pagar antes de construir de más. Si en cuatro semanas no hay 25, es una señal que hay que escuchar.
4. **Escala sola.** Cada usuario nuevo paga su coste variable si paga el 5 % (ver 7.5). No hay ventas una a una.

Lo que deja fuera a propósito: academias y centros, que pagan más de golpe pero piden vender, firmar y dar soporte; entran después como canal, no como modelo. Y la publicidad y los datos, que no entran nunca.

## 6. Precios

### 6.1 Planes (a validar)

| Plan | Precio | Qué incluye | Neto por persona y mes (vendedor registrado) | Coste de IA y búsqueda (pila prevista) | Margen |
|---|---|---|---|---|---|
| **Gratis** | 0 € | Todo lo que no usa IA, sin límite (bolsillo, temas, relaciones a mano, vistas, repaso, compartir), más 10 separaciones y 5 hilos al mes | — | 0,23 € a tope; unos 0,05 € de media | −0,05 € (es el coste de captar) |
| **Plus mensual** | 4,99 €/mes | 60 separaciones, 40 hilos y 4 noticias al mes; avisos | 3,42 € (3,76 € con Stripe directo) | 1,10 € de media; 1,57 € a tope | 1,85–2,32 € |
| **Plus anual** | 39 €/año (3,25 €/mes) | Lo mismo | 2,49 € (2,59 € con Stripe directo) | Lo mismo | 0,92–1,39 € |
| **Pase de exámenes** | 9,99 € por tres meses, sin renovación | Como Plus durante tres meses, más plantillas y repaso | 2,44 € (7,31 € por pase) | 3,35–5,29 € por temporada | 2,02–3,96 € por pase |
| **Socio fundador** | 29 € el primer año (preventa) | Plus durante 12 meses y voz en la hoja de ruta | 1,84 € (22,07 € al año) | 13,20 € al año de media | 8,87 € al año |

Notas:
- Neto = precio sin IVA (21 %) menos la comisión del vendedor registrado (5 % + 0,45 €). Con Stripe directo la comisión es menor (1,5 % + 0,25 € + 0,7 % de facturación), pero el IVA, las facturas y las bajas pasan a ser trabajo nuestro. Fórmulas en el anexo A.
- Mezcla prevista de quien paga: 40 % mensual, 30 % anual y 30 % pase. Neto medio: 2,85 € por persona y mes; coste medio: 1,10 €; margen: 1,75 €.
- Los cupos se cuentan en unidades que la persona entiende (separaciones e hilos al mes), no en llamadas. Los arbitrajes de memoria y lo que sale de la caché no cuentan. Lo que no usa IA no tiene límite.
- Para estudiantes no hay plan mensual con descuento: comprobar que alguien es estudiante cuesta dinero y trabajo. El pase es el precio de estudiante sin verificación.

### 6.2 Por qué 4,99 € y no 6,99 €

`negocio/MODELO.md` proponía 6,99 €/mes o 60 €/año. Lo bajo a 4,99 € o 39 € por cuatro razones:
1. La disposición a pagar por información en España es baja (en torno al 9 %).
2. and also complementa a un chat, no lo sustituye: tiene que costar menos que ChatGPT Go (7,99 €) o que Google AI Plus (4,99–7,99 € [tercero]), y Google regala este último a los universitarios.
3. Las referencias del sector son bajas: Particle+ a 2,99 USD/mes, Ground News Pro a 9,99 USD/año.
4. Con la pila prevista, el coste lo permite: 1,10 € de media frente a 3,42 € netos.

El riesgo de ir barato es que el margen no aguante si la gente usa mucho. El cupo de uso justo (60 separaciones y 40 hilos al mes) lo acota: 1,57 € por persona y mes a tope. La encuesta de precio (H8) decide.

### 6.3 Los momentos de pago, sin trampas ni agobio

| Momento | Lo que se ve | Lo que nunca se hace |
|---|---|---|
| Se acaba el cupo gratis del mes | «Este mes has separado 10 cosas. Puedes seguir con Plus o esperar al día 1.» | Cuentas atrás, urgencias falsas, bloquear lo ya hecho. |
| Empieza la temporada de exámenes (la fecha la pone la persona) | «Tu examen es el 3 de junio. El pase te cubre hasta entonces por 9,99 € y no se renueva.» | Renovar el pase sin preguntar. |
| Quiere avisos de un tema | «Te avisamos cuando cambie un hecho de este tema: es de Plus.» | Esconder sus hechos detrás del pago. |
| Lo usa a menudo | Al mes de uso, una sola vez: «¿Te sirve? Hazte socio fundador.» | Insistir, marcar el anual por defecto, poner difícil la baja. |

No hay prueba gratis con tarjeta: el plan gratis ya es la prueba. La baja, en dos clics (la lleva el vendedor registrado).

## 7. Las cuentas

### 7.1 Lo que cuesta cada operación

| Operación | Cómo sale | Coste | Fuente |
|---|---|---|---|
| Separar lo que llega, con Sonnet 4.6 y hasta 3 búsquedas | Tokens reales del banco × precio de Bedrock (3 y 15 USD por millón de tokens de entrada y salida) | **0,072–0,094 USD** por separación (tres series: 0,0717; 0,0835; 0,0937); mediana de 25–27 s | `docs/banco/`, 02 y 03-12-2026 |
| Separar con Haiku 4.5 | Igual (1 y 5 USD por millón) | **0,020 USD**; mediana de 18 s | `docs/banco/separar-2026-12-03-haiku.md` |
| Hilo de investigación con búsqueda, con Sonnet | Estimación de finanzas | unos 0,07 USD | `finanzas/UNITARIA.md` |
| Hilo con Haiku | Estimación (como separar con Haiku) | unos 0,02 USD | anexo A |
| Tu noticia (redacción con Sonnet) | Estimación de finanzas | unos 0,03 USD | `finanzas/UNITARIA.md` |
| Relacionar (análisis con Haiku, sin búsqueda) | Estimación de finanzas | unos 0,011 USD | `finanzas/UNITARIA.md` |
| Arbitraje de memoria (Haiku, 200 tokens de salida como máximo) | Estimación | unos 0,003 USD | anexo A |
| Búsqueda en Tavily | Precio de pago por uso | 0,008 USD por crédito; la avanzada gasta 2 | docs.tavily.com |
| Búsqueda de Anthropic | Precio de lista | 10 USD por 1.000 búsquedas | `tecnologia/RADAR.md` |
| Todo el banco de pruebas hasta hoy | Suma | 3,94 USD | anexo A |

Calidad y coste, juntos:

| | Sonnet 4.6 (tras los arreglos) | Haiku 4.5 |
|---|---|---|
| Veredictos aceptables | 8 de 8 | 13 de 13 |
| Errores graves | 0 (hubo 2 en una segunda pasada antes de los arreglos) | 0 |
| Hechos confirmados (fuente oficial o dos de referencia) | 58 % (11 de 19) | 33 % (6 de 18) |
| Estabilidad entre pasadas | 88 % | sin medir |
| Coste por separación | 0,07–0,09 USD | 0,02 USD |

*Qué significa:* Haiku acierta igual en el veredicto, pero confirma menos hechos porque busca menos a fondo. La diferencia está en la búsqueda, no en el juicio. Las muestras son pequeñas (de 5 a 13 entradas): hay que comprobarlo con más (H4) antes de decidir.

### 7.2 Lo que cuesta un usuario al mes

| Perfil (estimación de uso) | Uso al mes | Llamadas / búsquedas | Hoy, Sonnet 4.6 | Hoy, Haiku 4.5 | Pila prevista sin caché | Pila prevista con caché |
|---|---|---|---|---|---|---|
| Ligero (le llega algo 3 veces por semana) | 12 separaciones, 4 hilos, 1 noticia, 2 relaciones, 6 arbitrajes | 25 / 44 | 1,31 USD | 0,39 USD | 0,51 USD | 0,29 USD |
| **Habitual** (la pestaña abierta) | 30 separaciones, 15 hilos, 4 noticias, 8 relaciones, 15 arbitrajes | 72 / 120 | **3,70 USD** | **1,15 USD** | **1,41 USD** | **0,84 USD** |
| Al tope del cupo actual (5 llamadas al día) | 60, 50, 10, 10 y 20 | 150 / 280 | 8,77 USD | 2,67 USD | 3,30 USD | 2,04 USD |
| Estudiante, una semana de exámenes | 15, 20, 2, 6 y 8 | 51 / 85 | 2,75 USD | 0,85 USD | 0,98 USD | 0,62 USD |

«Hoy, Haiku» usa Haiku 4.5 para todo salvo Tu noticia. «Pila prevista»: API de Anthropic con Haiku 5.5 (0,10 y 0,50 USD por millón de tokens, la décima parte que Haiku 4.5) para separar e investigar, Sonnet para Tu noticia y búsqueda de pago a 0,01 USD; la versión con caché supone un 30 % de aciertos de caché y 2 búsquedas por separación en lugar de 3. La calidad de Haiku 5.5 no está medida (H4). Con la pila prevista, **la búsqueda es entre el 75 % y el 85 % del coste de un usuario** (y el 90 % de una separación): la palanca está en buscar menos y mejor, no en el modelo.

### 7.3 Lo que cabe en lo gratis

**Créditos de AWS.** El Worker corta en 90 USD (`PRESUPUESTO_AWS`) de los 100 de crédito.

| Con 90 USD | Separaciones | Personas-mes habituales | Personas-mes ligeras | Semanas de examen |
|---|---|---|---|---|
| Sonnet 4.6 | 1.125 | 24 | 69 | 33 |
| Haiku 4.5 | 4.500 | 78 | 231 | 106 |

Al ritmo que calcula finanzas (34–45 USD al mes, con el uso del propio fundador), los créditos se acaban entre mediados de febrero y principios de abril de 2027 (`finanzas/APROBACION-2026-12-01.md`). Además, el plan gratuito de AWS caduca hacia el 28-05-2027 (`finanzas/CAJA.md`): lo que no se use antes, se pierde.

**Tavily gratis.** 1.000 créditos al mes. El Worker usa la búsqueda avanzada (2 créditos) hasta los 700 y la básica (1) después, y reserva unos 120 para el hilo diario automático. Quedan unas **572 búsquedas al mes para las personas: unas 190 separaciones al mes para todos los usuarios juntos**, 6 al día.

| Perfil | Personas que caben al mes en Tavily gratis |
|---|---|
| Ligero | 13 |
| Habitual | 5 |
| Al tope del cupo | 2 |
| Estudiante en semana de exámenes | 7 |

Y el uso del propio fundador consume por sí solo unos 1.080 créditos al mes (`finanzas/APROBACION-2026-12-01.md`): a ese ritmo no queda sitio para nadie más.

*Qué significa:* el cuello de botella no es la IA, es la búsqueda. Sin gastar, la beta es de unas 5 personas, y solo si el fundador limita su propio uso. Una beta de 5 adultos y 5 estudiantes durante 8 semanas necesita unas 3.325 búsquedas frente a 1.144 gratis: faltan 2.181, que cuestan 17,4 USD en básica o 34,9 USD en avanzada (12–24 USD con un 30 % de caché). En AWS, esa beta gasta 32,8 USD si todo va con Haiku, 58,2 USD con Sonnet para los adultos y Haiku para los estudiantes, y 105,8 USD si todo va con Sonnet, que no cabe. Ese gasto pasa por finanzas y necesita el «sí» del fundador.

### 7.4 Qué significa el límite de 5 al día

- El cupo cuenta **llamadas a la IA**, no acciones. Una separación es 1 llamada más hasta 2 arbitrajes de memoria; una pregunta en Claro son 2; una noticia, 1; relacionar, 1. En la práctica, 5 llamadas son **de 2 a 5 separaciones al día**.
- Hay además un tope global de 20 llamadas al día para todas las cuentas juntas (`CUPO_CUENTAS_DIA`): 4 personas que gasten su cupo entero lo agotan.
- Para «lo que me llega», basta: casi nadie recibe más de tres cosas al día que quiera comprobar. Para estudiar se queda corto: una sesión de estudio son 10–20 llamadas.
- Como control de gasto durante la beta, está bien. Como unidad de precio, está mal: nadie entiende «llamadas», y un cupo diario castiga justo los días de más necesidad (la víspera del examen).
- Propuesta para el producto: que no cuenten los arbitrajes ni lo que sale de la caché; contar al mes y en unidades de la persona (separaciones e hilos); sin límite para lo que no usa IA.

### 7.5 Cuándo se sostiene sola

Supuestos (anexo A): quien paga deja 2,85 € netos al mes y cuesta 1,10 € (margen de 1,75 €); un usuario gratis cuesta 0,05 € al mes de media; los gastos fijos son 7 € al mes sin autónomo (dominio y Workers de pago), 87 € con la tarifa plana y 207 € con la cuota normal (estimaciones).

Usuarios activos al mes (MAU) que hacen falta para cubrir gastos, y entre paréntesis cuántos pagan:

| Conversión a pago | Solo infraestructura (7 €) | Con tarifa plana (87 €) | Con cuota normal (207 €) |
|---|---|---|---|
| 3 % | 1.801 (54) | 22.381 (671) | 53.251 (1.598) |
| 5 % | 176 (9) | 2.185 (109) | 5.199 (260) |
| 8 % | 75 (6) | 929 (74) | 2.209 (177) |
| 10,7 % | 49 (5) | 612 (65) | 1.456 (156) |

Si el usuario gratis cuesta 0,09 € en vez de 0,05 €, con el 3 % no se llega nunca y con el 8 % hacen falta 1.529 MAU (122 de pago) con tarifa plana. **Lo que más mueve el equilibrio es la conversión y lo que cuesta el plan gratis**, más que el precio.

Referencia: RevenueCat (*State of Subscription Apps 2026*) mide un 10,7 % de descargas que pagan a los 35 días en apps con muro de pago y un 2,1 % en apps con plan gratis. Nuestro 5–7 % se mide sobre usuarios activos al mes, no sobre descargas, pero aun así es exigente: con el 3 %, el equilibrio con tarifa plana se va a 22.381 MAU.

Un sueldo modesto (1.500 €/mes más la cuota normal) pide 2.144 personas de pago con un 5 % de conversión (42.876 MAU) o 1.457 con un 8 % (18.218 MAU).

**Escenarios** (resultado mensual al final del periodo; anexo A):

| Escenario | MAU | Conversión | De pago | Ingreso neto | IA y búsqueda | Fijos | Resultado |
|---|---|---|---|---|---|---|---|
| Mes 6, prudente | 400 | 4 % | 16 | 46 € | 37 € | 87 € | −78 € |
| Mes 6, base | 1.000 | 7 % | 70 | 199 € | 124 € | 87 € | −11 € |
| Mes 6, optimista | 2.500 | 8 % | 200 | 569 € | 335 € | 87 € | +147 € |
| Mes 12, prudente | 800 | 4 % | 32 | 91 € | 74 € | 207 € | −190 € |
| Mes 12, base | 3.000 | 6,7 % | 201 | 572 € | 361 € | 207 € | +4 € |
| Mes 12, optimista | 8.000 | 8 % | 640 | 1.822 € | 1.072 € | 207 € | +543 € |

En el mes 12 se cuenta la cuota normal por prudencia; si el alta de autónomo es en marzo de 2027, la tarifa plana seguiría vigente y el resultado mejora unos 120 € al mes. Los socios fundadores no están en la tabla porque son un ingreso de una vez: 50 socios son unos 1.100 € netos, que cubren la inversión inicial.

### 7.6 Inversión mínima

| De una vez | Importe | Notas |
|---|---|---|
| Revisión legal de lo que se publique (derechos de prensa, condiciones, privacidad) | 300–800 € | Estimación; abogado de propiedad intelectual |
| Registro de la marca en la OEPM | unos 150 € | Una clase (administracion.gob.es, 24-03-2026) |
| Búsqueda para la beta (8 semanas, 10 personas) | 12–35 USD | Ver 7.3 |
| Comparación Haiku-Sonnet (H4) y prueba ciega (H3) | unos 3 USD | En créditos de AWS si es posible |
| Primera recarga de la API de Anthropic, al pasar a la pila prevista | 50 USD | |
| Cuenta de desarrollador de Chrome Web Store | 5 USD | Opcional |
| **Total** | **unos 510–1.040 €** | |

| Cada mes | Importe | Notas |
|---|---|---|
| Cuota de autónomo con tarifa plana | 80–88 € | Primeros 12 meses (Wolters Kluwer, 22-05-2026); después, unos 200–230 € en el tramo más bajo (estimación) |
| Cloudflare Workers de pago | 5 USD | Cuando se supere el plan gratis (1.000 escrituras al día en KV) |
| Dominio | unos 25 USD al año | |
| **Total** | **unos 90 €/mes** | Sin contar el tiempo del fundador ni la IA, que pagan los ingresos |

Dinero gratis que pedir: AWS Activate Founders (hasta 1.000 USD en créditos; `finanzas/CAJA.md`) y los programas para startups de Anthropic y de Cloudflare (de memoria; condiciones por confirmar). Los pide el fundador.

### 7.7 «Sin mantenimiento»: lo que va solo y lo que no

| Va solo | No va solo |
|---|---|
| Cobro, IVA, facturas, bajas y reembolsos (vendedor registrado) | Cambiar de modelo o de proveedor (cada pocos meses) |
| Cupos por plan en el Worker, cachés, tareas programadas | Banco de pruebas mensual (1–2 USD) para vigilar la calidad |
| Avisos cuando cambia un hecho | Soporte: correos de usuarios |
| La web (GitHub Pages) y el Worker (se publica solo) | Correcciones públicas cuando el motor se equivoca |
| | Revisión legal y fiscal, una vez al año |

En total, unas 2–4 horas a la semana del fundador (estimación), sin contar el desarrollo de producto. «Sin mantenimiento» es posible en el cobro y la infraestructura; no en la calidad: un motor que dice qué es verdad necesita que alguien mire sus errores.

## 8. Hoja de ruta de 12 meses, vista desde el negocio

El principio: cada etapa se construye para desbloquear una medida (uso, vuelta o pago) y no se pasa a la siguiente sin cumplir su puerta. El orden: que el núcleo funcione y se use; que crezca; cobrar; el segmento que paga con fecha (estudiantes, para mayo y junio); que vuelva solo; y escalar. El desarrollo lo hace el equipo, así que su coste en euros es el de las pruebas con IA y los servicios.

| Etapa | Cuándo | Qué se construye | Por qué en este orden | Coste | Qué desbloquea | Puerta para seguir |
|---|---|---|---|---|---|---|
| **E0. Separar de verdad** | Diciembre de 2026 y enero de 2027 | Fusionar la búsqueda en fuentes fiables (PR #18). Elegir Haiku o Sonnet con la comparación (H4). «Tus hechos»: la memoria de hechos, visible para la persona. Tarjeta para compartir que se ve sin gastar IA. Cupos en unidades de la persona. Puerta de precio honesta, sin cobro. Eventos de medida (`separa`, `util`, `marca_error`, `quiere_pase`, `compartida`, `receptor_crea`). Beta de 5 adultos y 5 estudiantes. | Sin un núcleo que acierte y se use, lo demás no importa. Y es lo más barato de probar. | Créditos; 12–35 USD de búsqueda si la beta pasa de 5 personas (pasa por finanzas) | H1 a H6 | Vuelve a los 7 días ≥40 %; ≥2 separaciones por persona y semana; 0 errores graves sin corregir; ≥60 % de hechos confirmados; ≥15 % pide el pase o «avísame» |
| **E1. El tema que crece** | Febrero y marzo de 2027 | Investigar (M3) desde los huecos del tema, que son las «opciones». Relaciones entre hechos. Vistas Tiempo y Conexiones sobre hechos. Las instrucciones de la IA pasan al servidor. | Es lo que convierte un uso puntual en un proyecto al que se vuelve. Y sin instrucciones en el servidor no se puede cobrar: cualquiera podría usar el intermediario como IA gratis. | Créditos | Retención a 30 días | Vuelve a los 30 días ≥20 % |
| **E2. Cobrar sin mantenimiento** | Marzo y abril de 2027 | Alta de autónomo (fundador). Vendedor registrado; aviso de pago que cambia el plan en la cuenta del Worker; pantalla «Tu plan»; campaña de socios fundadores. Tu noticia (M4) pública solo tras la revisión legal. Registro de la marca. | Hay que cobrar antes de la temporada de mayo y junio, y los socios pagan la revisión legal y el registro. | Inversión inicial (7.6) y 80–88 €/mes de cuota | Primeros ingresos; precio validado | ≥25 socios fundadores en 4 semanas |
| **E3. Estudiar con hechos** | Abril y mayo de 2027 | Pase de exámenes. Repaso sin IA (tarjetas con los propios hechos). Línea del tiempo y mapa para estudiar. Exportar con fuentes. Plantillas públicas (PAU, oposiciones, asignaturas de actualidad). Paso a la pila prevista antes del 28-05-2027, fin del plan gratuito de AWS. | Mayo y junio es el primer gran momento de pago. Las plantillas públicas captan gratis. | 50 USD de primera recarga de la API; búsqueda de pago según uso | El pase; el segmento de estudiantes | Mes 6: 1.000 MAU y 70 de pago, cerca del equilibrio con tarifa plana |
| **E4. Que vuelva solo** | De junio a septiembre de 2027 | Avisos cuando cambia un hecho. Fuentes oficiales gratuitas (API del BOE y del INE) para buscar menos. Resumen semanal de tus temas. «Esto conecta con tu tema» en la extensión. Dos academias de prueba. | Volver sin esfuerzo es lo que retiene a quien paga, y las fuentes oficiales bajan la búsqueda, que es el 75–85 % del coste. | Créditos y búsqueda | Retención de quien paga; menos coste por usuario | Bajas mensuales ≤8 %; 1 academia paga |
| **E5. Aula y escala** | De octubre a diciembre de 2027 | Temas compartidos entre varias personas. Códigos de aula para profesores. Memoria colectiva de hechos. Páginas públicas de hechos para buscadores, solo con ≥2 fuentes fiables y tras la revisión legal. | Con el curso empieza la venta a centros y academias, y la memoria colectiva es la defensa que crece con el uso. | Más búsqueda y KV (Workers de pago) | Canal de centros y academias; tráfico de buscadores | Mes 12: 3.000 MAU y 200 de pago, equilibrio con cuota normal |

**Lo que no se construye en estos 12 meses, y por qué:**
- Museo, escenarios y constelaciones: son bonitos, pero no desbloquean ni uso ni pago.
- App nativa: la web instalable basta, y las tiendas se quedan una comisión de cada pago (de memoria: 15–30 %).
- Bot de WhatsApp: Meta veta desde el 15-01-2026 los chatbots de IA de uso general en la API de WhatsApp Business (TechCrunch, 18-10-2025); la Comisión Europea dictó medidas cautelares el 09-06-2026 y Meta las recurre. Terreno inestable, y además cada mensaje de servicio se cobra (`06-MARKETING-AUTOGESTIONADO.md`).
- API pública, *feed* de noticias, planes de equipo y para redacciones.

Las funcionalidades que proponga el director creativo en `07-FUNCIONALIDADES-Y-ROADMAP.md` las ordenaré después con números (efecto en uso o en pago, coste y esfuerzo) y las colocaré en estas etapas.

## 9. Marketing y publicidad gratis: con qué cuenta el plan

El detalle es del community manager (`06-MARKETING-AUTOGESTIONADO.md`). Desde el negocio, el plan cuenta con cinco mecanismos y con un límite.

1. **Lo compartido es el anuncio.** Cada tarjeta y cada Tu noticia lleva «hecho con and also» y una forma de empezar el tuyo. Verlo no gasta IA. Medida: al menos un receptor que crea algo por cada 10 compartidas (H2).
2. **Plantillas públicas para estudiar** (PAU, oposiciones, asignaturas de actualidad): captan en temporada sin pagar anuncios. Las hacen personas, no la máquina.
3. **Páginas públicas de hechos para buscadores**, solo con dos fuentes fiables o más y tras la revisión legal (E5).
4. **Un hecho al día en canales gratuitos** (Telegram, Bluesky, RSS), con un control de calidad en código: si no lo pasa, ese día no sale. Hoy no lo pasaría: de las 8 piezas de la noticia del día del 05-12, solo una se apoyaba en una fuente oficial o de referencia (06, anexo A).
5. **Alianzas** (verificadores, bibliotecas, profesores, academias, boletines) y una nota de prensa de lanzamiento, que envía el fundador.

Sin anuncios de pago ni *influencers* en estos 12 meses. El coste de captar es la IA de quien prueba gratis: unos 0,05 € al mes por usuario gratis, o unos 0,08 USD por cada separación sin cuenta.

**El límite:** si el marketing funciona, lo primero que se acaba no es el dinero, sino las 20 llamadas diarias del tope global y las búsquedas gratis de Tavily. Antes de empujar la difusión hay que tener el cobro y la pila prevista (E2 y E3) o un presupuesto aprobado.

## 10. Riesgos

### 10.1 Derechos de los editores de prensa

Esto no es asesoramiento jurídico: es lo que hay que llevar a un abogado de propiedad intelectual antes de publicar nada más.

**Lo que dice la norma.** El artículo 129 bis de la Ley de Propiedad Intelectual, introducido por el Real Decreto-ley 24/2021 (que transpone el artículo 15 de la Directiva (UE) 2019/790), reconoce a los editores de publicaciones de prensa y a las agencias de noticias establecidos en España derechos exclusivos sobre la reproducción y la puesta a disposición en línea de sus publicaciones por prestadores de servicios de la sociedad de la información. No alcanza a los hipervínculos ni al uso de palabras sueltas o de extractos muy breves, y dura dos años contados desde el 1 de enero siguiente a la publicación. La directiva excluye los usos privados o no comerciales de usuarios individuales (hay que confirmar cómo lo recoge el texto español en el BOE). El mismo real decreto-ley suprimió la compensación irrenunciable del antiguo artículo 32.2 (el llamado «canon AEDE»); Google News volvió a España el 22-06-2022. En diciembre de 2025, la CNMC aceptó catorce compromisos de Google sobre su relación con los editores, por cinco años, tras una denuncia de CEDRO.

**Dónde nos toca:**

| Uso | Riesgo |
|---|---|
| Leer un artículo completo para separarlo, y guardar trozos literales en la memoria privada de cada persona | Bajo, mientras sea privado y no se publique |
| Tu noticia pública y la tarjeta compartida (la página pública de Tu noticia ya existe, según `06-MARKETING-AUTOGESTIONADO.md`) | Medio: el texto es nuestro y lleva enlaces, pero puede incluir citas literales |
| Páginas públicas de hechos y un periódico compuesto | Alto si reproducen trozos de noticias |
| Contenido de pago de los medios | Alto si se salta el muro de pago |

**Medidas:** enlazar siempre a la fuente; lo público, con nuestras palabras y el enlace; los trozos literales, solo en lo privado y muy breves en lo público; no guardar el texto completo de los artículos; respetar los muros de pago; y revisión de un abogado antes de abrir nada público más allá de lo que ya existe (300–800 €, estimación). La excepción de minería de textos (artículo 4 de la directiva) importa menos, porque no entrenamos modelos.

### 10.2 El resto de riesgos

| Riesgo | Probabilidad | Impacto | Qué hacemos |
|---|---|---|---|
| **Reputación: el motor se equivoca** en algo sensible y se comparte | Media: hubo 2 errores graves en una pasada antes de los arreglos; la estabilidad está entre el 81 % y el 88 %; el sector falla mucho (45 % en el estudio de la UER y la BBC; Grok, entre un tercio y un 40 %) | Muy alto: el daño es asimétrico, un error compartido pesa más que cien aciertos | Enseñar la evidencia, no sellos de «verdadero»; usar «a medias» y «sin fuente» sin miedo; dos fuentes fiables para dar la vuelta a algo; doble pasada solo en lo disputado; botón «esto está mal» y registro público de correcciones; nada de afirmaciones políticas en abierto hasta tener un banco de pruebas equilibrado; enlazar a Maldita y Newtral cuando haya verificación; nunca nombrar a personas privadas |
| **Neutralidad política** puesta en duda | Media | Alto | Banco de pruebas con temas de todo el espectro y medidas publicadas; las mismas reglas para todos; fuentes oficiales primero |
| **Que no se pague** o que un gigante lo copie | Alta | Muy alto | Precio bajo y momentos de pago con fecha; los socios fundadores como prueba temprana; foco en España, en castellano y en fuentes oficiales; memoria colectiva de hechos; marca |
| **Costes que se disparan** (búsqueda, usuarios gratis, abusos del intermediario) | Media | Medio | Cupos por plan; instrucciones en el servidor (E1); caché; fuentes oficiales gratuitas; tope global en el Worker; banco mensual |
| **Proveedores** | Alta | Medio-alto | Ver abajo |
| **Calidad de lo que ya se publica solo** (la noticia del día, con fuentes débiles) | Alta hoy | Alto | Control de calidad en código antes de publicar nada en nombre de and also; si no lo pasa, no sale |
| **Menores** | Media, en bachillerato | Alto | Entrar por el profesor y el centro; sin venta directa ni datos de menores de 14 años sin la familia |
| **Depender de una sola persona** | Alta | Alto | Automatizar lo automatizable (7.7), documentarlo y mantener el banco mensual |

**Proveedores, uno a uno:**
- **AWS (Bedrock).** Sonnet 5.5 y Haiku 5.5 dan error 403 en esta cuenta (hay un caso abierto con AWS); los créditos se acaban entre febrero y abril de 2027, y el plan gratuito caduca hacia el 28-05-2027.
- **Anthropic.** Dependemos de su modelo y de su precio. La pila prevista se apoya en Haiku 5.5, cuya calidad para separar no está medida.
- **Tavily.** La compró Nebius el 10-02-2026: su plan gratuito puede cambiar. Alternativas: la API de Brave Search (unos 5 USD por 1.000 búsquedas [tercero]), Exa, la búsqueda de Anthropic (10 USD por 1.000) y las API abiertas del BOE y del INE, que además son las mejores fuentes.
- **Cloudflare.** El plan gratuito de KV admite 1.000 escrituras al día; con usuarios de verdad habrá que pasar a Workers de pago (5 USD al mes).
- **Google.** Su Modo IA puede añadir verificación, y NotebookLM puede aprender a comprobar fuentes.
- **WhatsApp.** No construir encima (ver 8).

## 11. ¿Cambiar «and also» por «ERA project»? La vista del negocio

La valoración de marca la hace el director de marca. Desde el negocio:

- **Para que te encuentren, es mal nombre.** «Era» es una de las palabras más frecuentes del castellano (del verbo ser) y en inglés significa «época». Además ya la usan ERA Real Estate (inmobiliarias, también en España), la Equal Rights Amendment de Estados Unidos, una estadística del béisbol y una startup de IA llamada Era que levantó 11 millones de dólares en 2026. Una búsqueda de «ERA» no nos encontraría nunca.
- **«Project» suena a provisional:** a algo en pruebas o a una startup, justo lo que el fundador quiere evitar (que parezca muy profesional y no «hecho con IA»). Y mete inglés en una marca en castellano.
- **Registro de la marca:** el término está muy ocupado; habría que buscar en la OEPM y en la EUIPO antes de nada.
- **«and also» tampoco es fácil de buscar**, pero «andalso» junto y el dominio .news son distintivos y ya están a nuestro nombre.
- **Coste del cambio:** en dinero, bajo ahora, porque no hay usuarios ni ventas. En trabajo, se pierde lo hecho en marca (el logotipo «Dos voces», el dominio, el correo y las cuentas asociadas).

**Recomendación:** mantener «and also» y usar ERA como nombre del motor y del método («el motor ERA», «comprobado con ERA»). Si el fundador decide cambiar, que sea antes de abrir la beta: después, cada semana cuesta más.

## 12. Lo que propongo

### 12.1 El modelo para empezar (de diciembre a mayo)

1. **Diciembre y enero (E0).** Beta cerrada de 5 adultos y 5 estudiantes si finanzas y el fundador aprueban 12–35 USD de búsqueda; si no, de 5 personas. Con la puerta de precio honesta y la encuesta de precio. Se elige el modelo con H4.
2. **Febrero y marzo (E1).** El tema que crece; instrucciones de la IA en el servidor.
3. **Marzo y abril (E2).** Cobro con vendedor registrado y campaña de socios fundadores (objetivo: 50; puerta: 25 en cuatro semanas).
4. **Abril y mayo (E3).** Pase de exámenes para la temporada de mayo y junio, plantillas públicas y paso a la pila prevista antes del 28-05-2027.

### 12.2 Lo que no haría

- Abrir al público sin el cobro y la pila prevista: cada usuario gratis de más es un coste sin salida.
- Vender a menores o a centros antes de un piloto con profesores.
- Publicar en abierto (páginas de hechos, periódico compuesto) antes de la revisión legal.
- Construir para redacciones, una API, una app nativa, un bot de WhatsApp o el museo este año.
- Poner publicidad, o afiliación que decida qué fuente se enseña.
- Pelear con NotebookLM en «estudiar con tus apuntes» o con ChatGPT en «responder». La pelea es «comprobar y construir sobre hechos».
- Usar el cupo diario como unidad de precio.

### 12.3 Qué medir en las primeras semanas

| Medida | Umbral | Cómo se mide |
|---|---|---|
| Activación: separa algo en la primera visita | ≥60 % | Evento `separa` |
| Vuelve a los 7 días | ≥40 % | Cohortes por semana de alta |
| Separaciones por persona y semana | ≥2 | `separa` |
| «Me ha sido útil» | ≥70 % | Botón `util` |
| «Me ha cambiado algo» (lo que creía o lo que iba a reenviar) | ≥25 % | Pregunta de una línea |
| Errores graves sin corregir en 48 horas | 0 | `marca_error` y revisión |
| Hechos confirmados (oficial o dos de referencia) | ≥60 % | Motor |
| Estabilidad entre pasadas | ≥85 % | Banco mensual |
| Tiempo de una separación (mediana) | ≤20 s | Motor |
| Separaciones que se comparten | ≥15 % | `compartida` |
| Receptores que crean algo, por cada compartida | ≥0,1 | `receptor_crea` |
| Coste por separación | ≤0,08 USD | Worker |
| Búsquedas por persona y semana | ≤15 | Worker |
| Puerta de precio (pide el pase o «avísame») | ≥15–20 % | `quiere_pase` |

Hoy la app no manda ningún evento (`06-MARKETING-AUTOGESTIONADO.md`): hay que añadirlos en E0. Las cifras de `/stats` las pasa el fundador; yo no uso el código maestro.

### 12.4 Decisiones para el fundador

| Decisión | Opciones | Recomendación |
|---|---|---|
| Primer usuario y primer cliente | Público general; estudiantes; los dos | Usuario: quien recibe algo por WhatsApp. Cliente: quien prepara un examen con fuentes |
| Combinación de ingresos | Las de 5.1 | Suscripción barata + pase de exámenes + socios fundadores, sin publicidad |
| Precios | 4,99 € y 39 €, o 6,99 € y 60 € | 4,99 € y 39 €; pase a 9,99 €; socio a 29 €; confirmar con H8 |
| Gasto de la beta | 0 € (beta de 5) o 12–35 USD de búsqueda y unos 3 USD de pruebas | Aprobar 12–35 USD, por finanzas |
| Modelo para separar | Sonnet o Haiku | Decidir con H4: Haiku si da ≥90 % de veredictos iguales y 0 graves |
| Forma jurídica | Autónomo con tarifa plana o sociedad | Autónomo antes de abril de 2027 para poder cobrar en E2; que lo valore finanzas |
| Nombre | «and also» o «ERA project» | Mantener «and also»; ERA, para el motor |
| Su propio uso de la búsqueda durante la beta | Igual o limitado | Limitarlo; si no, la beta no cabe en Tavily gratis |
| Revisión legal | Antes o después de publicar más | Antes de abrir nada público más allá de lo que ya existe |

## Fuentes

**Del repositorio**
- `docs/banco/separar-2026-12-02-sonnet.md`, `separar-2026-12-03-sonnet-x2.md`, `separar-2026-12-03-sonnet-x2-arreglos.md` y `separar-2026-12-03-haiku.md`, con sus JSON: coste, calidad y tiempos medidos.
- `finanzas/UNITARIA.md`, `finanzas/PRESUPUESTO.md`, `finanzas/APROBACION-2026-12-01.md`, `finanzas/CAJA.md`.
- `proxy/worker.js`: `CUPO_CUENTA = 5`, `CUPO_CUENTAS_DIA = 20`, `MAX_BUSQUEDAS_CUENTA = 3`, `PRESUPUESTO_AWS = 90`, `TAVILY_MES = 1000`, `TAVILY_BASICO_DESDE = 700`, `PRECIOS_BEDROCK`.
- `docs/MOTOR.md`, `docs/AUDITORIA.md`, `docs/FASES.md`, `tecnologia/RADAR.md`, `tecnologia/PROPUESTAS.md`, `marca/PLATAFORMA.md`, `negocio/MERCADO.md`, `negocio/MODELO.md`, `negocio/ECONOMIA.md`, `docs/presentacion/06-MARKETING-AUTOGESTIONADO.md`.

**Mercado y hábitos**
- Reuters Institute, *Digital News Report 2026* (06-2026): reutersinstitute.politics.ox.ac.uk/es/digital-news-report/2026/usos-de-chatbots-ia-en-noticias-y-periodismo y …/asi-se-informan-los-espanoles; citado también por Press Gazette (pressgazette.co.uk/?p=253776) y The Decoder. No se pudo abrir directamente.
- UER y BBC, *News Integrity in AI Assistants* (10-2025): ebu.ch.
- Maldita.es y Universidad de Jaén, estudio sobre Grok durante el Mundial (27-10-2026): maldita.es/investigaciones/20261027/.
- DFRLab, sobre Grok y la guerra entre Israel e Irán (24-06-2025): dfrlab.org.
- Documento de trabajo académico sobre 1.671.841 peticiones a Grok y Perplexity en X (02 a 09-2025).
- CNMC, panel de hogares del segundo trimestre de 2026, vía Xataka Móvil (enlace en `negocio/MERCADO.md`). Funcas, encuesta sobre IA (01-2026).
- Fundación CYD, estudio con 800 universitarios (05-2026). Eurostat, uso de la IA para estudiar entre los 16 y los 24 años (2025), vía Vandal.
- La Moncloa (21-05-2025): datos de la PAU de 2024. digital.gob.es: aspirantes y plazas de la AGE con examen el 23-05-2026. Real Decreto 387/2026 y La Moncloa: oferta de empleo público de 2026.
- RevenueCat, *State of Subscription Apps 2026*.

**Competidores y precios**
- ChatGPT Go y Plus: GEO Toolbox (08-2026) [tercero]; modo estudio: OpenAI (07-2025). Claude Pro [tercero]; modo de aprendizaje: Anthropic (04-2025).
- Gemini, aprendizaje guiado: Google (08-2025). Modo IA en España: blog.google (08-10-2025). Google AI Plus gratis para universitarios: Google (08-2026). Caída de tráfico de los editores con el Modo IA: Xataka.
- NotebookLM, límites del plan gratis: ayuda de Google (support.google.com/notebooklm).
- Perplexity: Comet Plus (Axios, 26-08-2025); demanda de The New York Times (TechCrunch, 05-12-2025).
- Google retira los fragmentos *ClaimReview*: Google Search Central (12-06-2025) y Nieman Lab.
- Maldita, bot de WhatsApp (maldita.es, «Recibe los desmentidos…»); Maldita sobre la verificación de Meta en Europa (26-03-2026). Newtral, «Quiénes somos» (newtral.es/quienes-somos).
- Ground News: StationX (08-2026) [tercero]. Particle: TechCrunch (23-02-2026). Substack en España: Ara (2026).
- Readwise, Notion y Recall [tercero]. Obsidian: obsidian.md/pricing. Heptabase: support.heptabase.com.
- Quizlet [tercero, 11-2026] y App Store española; Vaia, App Store española; Wuolah y Studocu, sus webs.
- Cierres: Artifact (01-2024), Pocket (08-07-2025), Logically (UKTN, 07-2025). Startup Era: prensa tecnológica (2026).

**Infraestructura, pagos y costes**
- Tavily, créditos y precios: docs.tavily.com. Compra por Nebius (10-02-2026): SiliconANGLE y sala de prensa de Nebius.
- Precios de la API de Anthropic: documentación oficial (consultada el 03-11-2026); búsqueda web: `tecnologia/RADAR.md`.
- Vendedor registrado (Paddle, Lemon Squeezy, pagos gestionados de Stripe): comisiones según Rework y Dodo Payments [tercero].
- Autónomos, tarifa plana: Wolters Kluwer (22-05-2026). OEPM, tasa de registro: administracion.gob.es (24-03-2026).
- BOE, datos abiertos: boe.es/datosabiertos/api. EMIF, convocatoria SAFE de hasta 150.000 €, cerrada el 27-02-2026: gfmd.info.
- WhatsApp: TechCrunch (18-10-2025); medidas cautelares de la Comisión Europea (09-06-2026): Irish Times y AP.

**Normas** (no es asesoramiento jurídico)
- Ley de Propiedad Intelectual, texto consolidado (arts. 13, 32 y 129 bis): boe.es/eli/es/rdlg/1996/04/12/1/con.
- Real Decreto-ley 24/2021 (BOE del 03-11-2021).
- Directiva (UE) 2019/790 (arts. 4 y 15): eur-lex.europa.eu/eli/dir/2019/790/oj.
- CNMC, compromisos de Google (12-2025): cnmc.es/prensa/google-terminacion-20251219.
- Vuelta de Google News a España (22-06-2022): blog.google.
- Ley Orgánica 3/2018 (LOPDGDD), art. 7 (de memoria).

## Anexo A. Supuestos, fórmulas y resultados para rehacer las cuentas

Todo lo de este anexo se puede rehacer con los dos programas de A.4 (Python 3, sin librerías). No gastan nada: solo hacen cuentas.

### A.1 Supuestos

| Supuesto | Valor | De dónde sale |
|---|---|---|
| Cambio | 1 USD = 0,90 € | Redondeo prudente |
| Precio de Bedrock (USD por millón de tokens, entrada/salida) | Sonnet 4.6: 3/15; Haiku 4.5: 1/5 | `PRECIOS_BEDROCK` en `proxy/worker.js`; sin el recargo regional de hasta un 10 % |
| Precio de la API de Anthropic (pila prevista) | Haiku 5.5: 0,10/0,50; Sonnet 5.5: 2/10 | Documentación de Anthropic (03-11-2026) |
| Búsqueda | Tavily 0,008 USD por crédito (avanzada = 2); Anthropic 0,01 USD por búsqueda | docs.tavily.com; `tecnologia/RADAR.md` |
| Coste por operación, hoy con Sonnet (USD) | separar 0,08; hilo 0,07; noticia 0,03; relacionar 0,011; arbitraje 0,003 | Banco (separar); `finanzas/UNITARIA.md` (hilo, noticia, relacionar); estimación (arbitraje) |
| Coste por operación, hoy con Haiku (USD) | separar 0,02; hilo 0,02; noticia 0,03 (con Sonnet); relacionar 0,011; arbitraje 0,003 | Banco (separar); estimación (resto) |
| Coste por operación, pila prevista (USD) | separar 0,003 + búsquedas × 0,01 × (1 − caché); hilo 0,002 + 2 × 0,01 × (1 − caché); noticia 0,02; relacionar 0,0011; arbitraje 0,0003 | Haiku 5.5 a una décima parte de Haiku 4.5, con un margen de 1,35 por el tokenizador |
| Variantes de la pila prevista | Sin caché y 3 búsquedas por separación; o caché del 30 % y 2 búsquedas | Estimación |
| Perfiles al mes (separaciones, hilos, noticias, relaciones, arbitrajes) | Ligero 12, 4, 1, 2, 6; habitual 30, 15, 4, 8, 15; al tope 60, 50, 10, 10, 20; estudiante en semana de exámenes (por semana) 15, 20, 2, 6, 8 | Estimación de uso |
| Búsquedas por operación | 3 por separación y 2 por hilo | `MAX_BUSQUEDAS_CUENTA` y uso medido |
| Temporada de exámenes | 4 semanas intensas y 8 al 25 % = 6 semanas equivalentes | Estimación |
| Tavily gratis | 1.000 créditos al mes; 120 reservados para el hilo diario; avanzada hasta 700 usados, básica después | `proxy/worker.js` |
| AWS | 90 USD utilizables | `PRESUPUESTO_AWS` |
| Neto con vendedor registrado | precio sin IVA menos 5 % y 0,45 € por cobro | Rework, Dodo Payments [tercero] |
| Neto con Stripe directo | precio sin IVA menos 1,5 % + 0,25 € y 0,7 % de facturación | `negocio/ECONOMIA.md` |
| Mezcla de quien paga | 40 % mensual, 30 % anual, 30 % pase | Estimación |
| Coste de IA de quien paga | 1,10 € al mes | Perfil habitual con la pila prevista (0,76–1,27 €), redondeado por arriba |
| Coste de un usuario gratis | 0,05 € al mes de media (0,09 € en la variante pesimista) | Plan gratis a tope 0,225 € × 25 % de uso medio |
| Gastos fijos al mes | 7 € sin autónomo; 87 € con tarifa plana; 207 € con cuota normal | Dominio y Workers; cuota de 80 € o de unos 200 € |
| Publicidad (solo para descartarla) | 10 páginas con anuncio por usuario y mes; 3–9 € por cada 1.000 impresiones | Estimación de memoria |

### A.2 Fórmulas

- Coste de un perfil = Σ (operaciones del mes × coste por operación).
- Temporada de un estudiante = 4 × semana + 8 × semana × 0,25.
- Neto con vendedor registrado: `p / 1,21 − 0,05 × p − 0,45`. Neto con Stripe directo: `p / 1,21 − (0,015 × p + 0,25) − 0,007 × p`. Por mes: neto ÷ meses que cubre el cobro.
- Neto medio de quien paga = 0,4 × neto(4,99) + 0,3 × neto(39) ÷ 12 + 0,3 × neto(9,99) ÷ 3 = 2,85 €. Margen m = 2,85 − 1,10 = 1,75 €.
- Usuarios activos para el equilibrio: `MAU = F / (c × m − (1 − c) × cf)`, con F los gastos fijos, c la conversión y cf el coste de un usuario gratis. Si el divisor es ≤ 0, no hay equilibrio.
- Resultado de un escenario = MAU × c × 2,85 − (MAU × c × 1,10 + MAU × (1 − c) × 0,05) − F.
- Búsquedas de Tavily gratis para las personas ≈ (700 − 0,7 × 120) ÷ 2 + (1.000 − 700 − 0,3 × 120) = 308 + 264 = 572 al mes. Separaciones = 572 ÷ 3 ≈ 191.
- Plan gratis a tope = 10 × 0,017 + 5 × 0,016 = 0,25 USD (0,225 €). Plus a tope = 60 × 0,017 + 40 × 0,016 + 4 × 0,02 = 1,74 USD (1,57 €). Un alumno de aula (60 separaciones y 60 hilos en el curso) = 1,98 USD (1,78 €). Todos con la pila prevista con caché.
- Beta (8 semanas): búsquedas = 5 adultos × 120 × 2 meses + 5 estudiantes × (85 × 4 + 85 × 0,25 × 4) = 3.325; gratis 572 × 2 = 1.144; faltan 2.181 × 0,008 (básica) o × 0,016 (avanzada), por 0,7 con caché.
- Publicidad = MAU × 10 × (3 a 9) ÷ 1.000 → 30–90 € al mes con 1.000 MAU.

### A.3 Resultados (salida de los programas, 05-12-2026)

```
Coste medido por separación (banco):
  Sonnet 02-12: 0,0717 USD · Sonnet 03-12 x2: 0,0835 · Sonnet 03-12 arreglos: 0,0937 · Haiku 03-12: 0,0200
  Gastado en el banco: 3,944 USD

Perfil (llamadas, búsquedas) | hoy Sonnet | hoy Haiku | prevista sin caché | prevista con caché
  ligero (25, 44)       | 1,31 USD | 0,39 | 0,51 | 0,29
  habitual (72, 120)    | 3,70 USD | 1,15 | 1,41 | 0,84
  al tope (150, 280)    | 8,77 USD | 2,67 | 3,30 | 2,04
  estudiante, 1 semana (51, 85) | 2,75 USD | 0,85 | 0,98 | 0,62
Temporada de exámenes: 16,50 USD (14,85 €) | 5,10 (4,59 €) | 5,88 (5,29 €) | 3,72 (3,35 €)

Tavily gratis: 572 búsquedas al mes para personas; 191 separaciones (6,4 al día)
  caben: 13 ligeros, 4,8 habituales, 2 al tope, 6,7 estudiantes en semana de exámenes
AWS 90 USD: Sonnet 1.125 separaciones (69 ligeros, 24 habituales, 10 al tope, 33 semanas de examen)
            Haiku 4.500 separaciones (231, 78, 34, 106)

Neto por persona y mes | vendedor registrado | Stripe directo
  Plus 4,99 al mes      | 3,42 € | 3,76 €
  Plus 39 al año        | 2,49 € | 2,59 €
  Pase 9,99 (3 meses)   | 2,44 € (7,31 € por pase) | 2,60 € (7,79 €)
  Socio 29 (año)        | 1,84 € (22,07 € al año)  | 1,92 €
  Neto medio de quien paga: 2,85 €; margen: 1,75 €

Equilibrio (MAU y de pago), usuario gratis a 0,05 €:
  3 %:    1.801 (54) | 22.381 (671) | 53.251 (1.598)
  5 %:      176 (9)  |  2.185 (109) |  5.199 (260)
  8 %:       75 (6)  |    929 (74)  |  2.209 (177)
  10,7 %:    49 (5)  |    612 (65)  |  1.456 (156)
Usuario gratis a 0,09 €: 3 % nunca; 5 %: 3.863 (193) | 48.011 (2.401) | 114.233 (5.712); 8 %: 123 (10) | 1.529 (122) | 3.638 (291)
Sueldo de 1.500 € + cuota normal: 42.876 MAU (2.144 de pago) al 5 %; 18.218 (1.457) al 8 %

Escenarios: ver la tabla de 7.5.
Beta: 3.325 búsquedas; faltan 2.181 → 17,4 USD (básica) o 34,9 USD (avanzada); 12,2–24,4 USD con caché
Beta en AWS: todo Sonnet 105,8 USD | todo Haiku 32,8 USD | adultos Sonnet y estudiantes Haiku 58,2 USD
```

### A.4 Los programas

`cuentas.py` (coste por operación y por perfil, capacidad de lo gratis, netos):

```python
banco = {
 'sonnet 02-12 (10 entradas, 16 llamadas con 6 arbitrajes)': (0.717, 10),
 'sonnet 03-12 x2 (26 separaciones + 3 arbitrajes)': (2.170, 26),
 'sonnet 03-12 arreglos (10 separaciones, 2 enlaces)': (0.937, 10),
 'haiku 03-12 (6 separaciones)': (0.120, 6),
}
tot = 0
for k,(c,n) in banco.items():
    tot += c
    print(f'{k}: {c/n:.4f} USD por separacion')
print(f'gastado en el banco medido: {tot:.3f} USD')

USD_EUR = 0.90
pilas = {
 'hoy_sonnet': dict(sep=0.08, inv=0.07, noti=0.03, rel=0.011, arb=0.003),
 'hoy_haiku':  dict(sep=0.02, inv=0.02, noti=0.03, rel=0.011, arb=0.003),
}
B = 0.01  # busqueda de pago
def futuro(busq_sep=3, busq_inv=2, cache=0.0, noticia_sonnet=True):
    f = 1 - cache
    return dict(sep=0.003 + busq_sep*B*f, inv=0.002 + busq_inv*B*f,
                noti=(0.02 if noticia_sonnet else 0.001), rel=0.0011, arb=0.0003)
pilas['futuro_sin_cache'] = futuro()
pilas['futuro_cache30_2busq'] = futuro(busq_sep=2, cache=0.3)

perfiles = {
 'ligero':     dict(sep=12, inv=4,  noti=1,  rel=2,  arb=6),
 'habitual':   dict(sep=30, inv=15, noti=4,  rel=8,  arb=15),
 'tope':       dict(sep=60, inv=50, noti=10, rel=10, arb=20),
 'estudiante_semana': dict(sep=15, inv=20, noti=2, rel=6, arb=8),
}
for pn,p in perfiles.items():
    llamadas = sum(p.values()); busq = p['sep']*3 + p['inv']*2
    fila = [f'{pn}: {llamadas} llamadas, {busq} busquedas']
    for k,u in pilas.items():
        c = sum(p[o]*u[o] for o in p)
        fila.append(f'{k}={c:.2f} USD ({c*USD_EUR:.2f} EUR)')
    print(' | '.join(fila))

cron = 120
busquedas_personas = (700 - cron*0.7)/2 + (1000 - 700 - cron*0.3)
print(f'busquedas al mes para personas: {busquedas_personas:.0f}')
for pn,p in perfiles.items():
    print(f'  {pn}: caben {busquedas_personas/(p["sep"]*3 + p["inv"]*2):.1f} personas al mes')
for k in ['hoy_sonnet','hoy_haiku']:
    u = pilas[k]
    print(f'{k}: con 90 USD caben {90/u["sep"]:.0f} separaciones')
    for pn,p in perfiles.items():
        print(f'   {pn}: {90/sum(p[o]*u[o] for o in p):.0f} personas-mes')

def neto(p): return p/1.21 - (0.015*p + 0.25) - 0.007*p   # Stripe directo
for nombre,p,meses in [('4,99 al mes',4.99,1),('39 al ano',39,12),('6,99 al mes',6.99,1),('60 al ano',60,12),('9,99 pase',9.99,3)]:
    print(f'{nombre}: neto {neto(p):.2f} EUR por cobro, {neto(p)/meses:.2f} EUR al mes')
```

`equilibrio.py` (vendedor registrado, equilibrio, escenarios y beta):

```python
def neto_mor(p): return p/1.21 - 0.05*p - 0.45
def neto_stripe(p): return p/1.21 - (0.015*p + 0.25) - 0.007*p
planes = {'Plus mensual 4,99': (4.99,1), 'Plus anual 39': (39,12), 'Pase 9,99 (3 meses)': (9.99,3), 'Socio 29 (ano)': (29,12)}
for n,(p,m) in planes.items():
    print(f'{n}: MoR {neto_mor(p)/m:.2f} EUR/mes | Stripe {neto_stripe(p)/m:.2f} EUR/mes')
mezcla = 0.4*neto_mor(4.99) + 0.3*neto_mor(39)/12 + 0.3*neto_mor(9.99)/3
coste_pago = 1.10
m = mezcla - coste_pago
print(f'neto medio {mezcla:.2f}; margen {m:.2f} EUR/mes')
fijos = {'sin autonomo': 7, 'tarifa plana': 87, 'cuota normal': 207}
for cf in [0.05, 0.09]:
    for c in [0.03, 0.05, 0.08, 0.107]:
        den = c*m - (1-c)*cf
        fila = [f'cf {cf} conv {c*100:.1f} %']
        for fn,F in fijos.items():
            fila.append(f'{fn}: nunca' if den <= 0 else f'{fn}: {F/den:,.0f} MAU ({F/den*c:,.0f} de pago)')
        print(' | '.join(fila))
esc = {'6 prudente': (400,0.04,87), '6 base': (1000,0.07,87), '6 optimista': (2500,0.08,87),
       '12 prudente': (800,0.04,207), '12 base': (3000,0.067,207), '12 optimista': (8000,0.08,207)}
for n,(mau,c,F) in esc.items():
    pagan = mau*c; ingreso = pagan*mezcla; coste = pagan*coste_pago + (mau-pagan)*0.05
    print(f'{n}: {pagan:.0f} de pago | ingreso {ingreso:.0f} | IA {coste:.0f} | fijos {F} | {ingreso-coste-F:+.0f} EUR/mes')
for c in [0.05, 0.08]:
    mau = (207+1500)/(c*m - (1-c)*0.05)
    print(f'sueldo 1.500 + cuota al {c*100:.0f} %: {mau:,.0f} MAU, {mau*c:,.0f} de pago')
busq = 5*(30*3 + 15*2)*2 + 5*((15*3 + 20*2)*4 + (15*3 + 20*2)*0.25*4)
falta = busq - 572*2
print(f'beta: {busq:.0f} busquedas; faltan {falta:.0f} -> {0.008*falta:.1f}-{0.016*falta:.1f} USD; con cache {0.0056*falta:.1f}-{0.0112*falta:.1f}')
print(f'beta AWS: Sonnet {5*3.70*2 + 5*2.75*5:.1f} | Haiku {5*1.15*2 + 5*0.85*5:.1f} | mixto {5*3.70*2 + 5*0.85*5:.1f} USD')
```

