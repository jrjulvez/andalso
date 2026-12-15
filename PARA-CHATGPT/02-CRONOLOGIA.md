# Cronología completa: de ERA a and also, y la parada del 8 de diciembre

Cada etapa dice qué se hizo y qué dijo el fundador (entre comillas, sus palabras). Las fechas antes del 29-11-2026 salen de las notas guardadas de las conversaciones con Claude; desde el 29-11 están también en el historial de commits (`03-COMMITS.md`) y en `docs/TRASPASO.md`.

---

## Noviembre de 2026 · ERA: la idea y los primeros prototipos (antes del repositorio actual)

**La idea de partida.**
- El proyecto se llamaba **ERA** (por la era de tierra donde se trilla). Idea: una web de noticias neutrales, limpias y parametrizables. La IA localiza las noticias del día y el lector decide cómo entenderlas: consecuencias, resumen, orientación, relación con otros temas, cómo afecta a España.
- Inversión máxima de 500 €; no será sin ánimo de lucro; mercado español.
- Al principio, sin fotos; la idea y la función tenían que ser lo potente.
- Ambición: competir con El País o El Mundo con algo transgresor; ser «la fuente de noticias neutral y parametrizable del momento».
- Idea clave del fundador: que **el lector se construya su propia noticia con lenguaje natural** («qué ha pasado con Trump») y, según sus respuestas, se la monte. Esas noticias son solo suyas.
- También quería comprobar noticias virales (le pasó con una que le reenvió su madre por Instagram).
- Tendencias de X como radar de qué comprobar, no como fuente. Cubrir prensa tradicional, deportiva y económica, no solo política.

**Decisiones tempranas.**
- La revisión por pares la hace un segundo modelo, no él; la edición se publica sola.
- No se envía nada a los partidos para validar: «somos trigo sin paja, puro hecho».
- Dirección gráfica «La trilla» (descartó el fanzine por poco serio).
- Sale a su nombre; pasará a sociedad cuando crezca.
- No habrá abogado: lo legal se resuelve por diseño. Pero «si el proyecto no es viable por lo legal, no siguen».
- No quería limitarse a fuentes oficiales como el BOE o Moncloa: «no vamos a ningún sitio».

**El giro hacia la IA de cada persona.**
- Primero, una beta de app. Después, un widget donde cada persona usa los tokens de su propia IA, para quitarse el coste y el problema de propiedad intelectual.
- «Que el Claude o ChatGPT de cada persona se conecte a la app, web o widget de ERA»; no quería que ERA fuera «un Newtral más».
- Prototipo **«ERA · la criba»** (extensión de Claude Desktop en su Mac): la IA del lector pasa su respuesta por las reglas de ERA y se ve en un panel. Funcionó con la pregunta de los aviones de EE. UU. y Stephen King, pero «tardaba mucho» y el aspecto no era «para morirse».
- Aclaración: «la idea de ERA es componer, no verificar».
- Valoraciones del panel «tu noticia» dentro de Claude:
  - el primero, «poco intuitivo y deslavazado», no separa lo importante, no es transgresor, no lo volvería a usar;
  - el rehecho, «va mejor, pero no llega a ser adictivo»;
  - el de rumores y mundos, no le gusta: «hay que evolucionarlo mucho más a nivel gráfico».
- ERA tiene que cubrir también deportes, cultura y el mundo gamer.

**Maquetas móviles y la baraja.**
- Primera maqueta móvil: «no impacta y es liosa, nadie va a usarlo».
- Siguientes vueltas: «algo muy chulo a usar como base», pero faltan imagen y creatividad («banderas, guiños que la gente entienda»). Pide ponerlo todo en duda y ser rompedor, porque así «es lo que saca todo el mundo con su IA».
- **«ERA, la baraja»** (la actualidad como cartas: hecho, dicho, rumor e incógnita): «mil veces mejor». Pero «no hay que anclarse a ellas, no deja de ser simple»; la idea sigue siendo componer y entender.
- Tras decir que se estaba «dando tumbos»: ERA es «una web tipo Google»: te traes lo que quieres, conectas tu IA, construyes noticias y las compartes por X o WhatsApp. Ante la maqueta: «eso es», «era más simple».
- Exigencias: que la gente sienta orgullo al enseñar su móvil; repasar las noticias creadas; preparar algo para su grupo de WhatsApp; la composición tiene que impresionar.
- Composición para WhatsApp: «brutal», pero la parte gráfica aún no era «profesional, ni chula, ni disruptiva».
- Carteles con dirección de arte (color a sangre, cifra gigante): «espectacular»; la tarjeta de GTA, «increíble»; la camiseta de Vini, «cutre».
- Al compartir quiere añadir algo propio: casi siempre es «para contrarrebatir, defender algo o atacar otra postura». ERA está en «fase 1 de algo que pinta muy bien».
- Más protagonismo para la composición. Por WhatsApp se envía la postal, no texto; opción de adjuntar fuentes. «Queda mucho, vamos bien».
- El widget es **el compositor**, no una columna de noticias: una barra ágil para traer la idea, pegar un enlace o una captura, con una cinta de última hora. Le gusta «desde cualquier app».
- «Tirarse a la piscina»: desarrollar ERA de verdad, empezando por «pregunta y compones».
- La conexión con la IA del lector tiene que ser automática, sin poner claves. A deportes «le falta punch».
- Código abierto «sin miedo». Agnóstico de la IA; la extensión dentro de Claude no le convence: «eso lo hace cualquiera con Claude».

**17-18 de noviembre · refundación: and also.**
- Lo construido le parece «ramplón». Quiere tirarlo y reconstruir desde cero tras una auditoría.
- Público: 18-35 años, «que abre la app en su Mac en Malasaña», alternativo, preocupado por el entorno, nivel cultural alto.
- Nombre en inglés que reconceptualice. Propone «and.also». Logo con «also» en caja negra; al día siguiente ya no le dice nada.
- Probó «imprenta vieja» («es buenísimo») y luego «no está a la altura». Eligió el «fosforito» (subrayado amarillo de apuntes): «funciona, mejor que el sello».
- Construir tu noticia es el corazón, no recibir piezas hechas. Pide más «sobriedad underground».
- Caso de uso: posts virales que juntan varios sucesos y sacan una conclusión (p. ej., un post de LinkedIn sobre cinco caídas en EE. UU.).
- v2 (componer conversando, carrusel y respuesta al grupo): «lo mejor que hemos construido».

**19-21 de noviembre · la app real y el intermediario.**
- Desarrollar ya la app real. Primero, cada usuario con su propia clave de IA.
- Al día siguiente cambia: nadie debe entrar en la consola de Anthropic. Prueba cerrada con su clave escondida en un intermediario de Cloudflare y un enlace de invitación.
- 20-11: conecta su GitHub (`jrjulvez`) y crea el repositorio público `jrjulvez/andalso` (GitHub Pages).
- 21-11: tras un post viral largo que no se pudo procesar: «el núcleo es investigar» (comprobar, expandir, ampliar, relacionar, descubrir, ir más allá). La ficha, opcional y al final.

**24-29 de noviembre · dinero, AWS y el concepto definitivo.**
- 24-11: el formato de salida tiene que ser «muy and also» y generar retorno: al tocar la ficha en WhatsApp debe llevar a andalso. Los tonos «te lo explico / yo también lo pensé», «forzados».
- 28-11: primer objetivo, monetizar al menos 100 €. Internacional, en inglés y otros idiomas, marketing automatizado. Coste 0 para él y gratis para la gente.
- 28-11: lo ideal sería gastar los tokens de ChatGPT, Claude o Gemini de cada uno, fuera de la IA, y estar dentro en unos 15 segundos. Pero «tiene que haber una IA detrás sin que la gente tenga que abrirse cuenta».
- 28-11: la IA se paga con **créditos de AWS**. Compra el dominio `andalso.news` en Cloudflare, crea `hola@andalso.news` y la cuenta de AWS, y pide AWS Activate («jugársela»).
- 29-11: «no puede sostenerse solo con créditos gratis, es un castillo de naipes».
- 29-11: el plan de monetización propuesto (socios, Pro creador, equipos y aulas, widget para medios) le parece «muy poco realista, pajas mentales»; solo ve subvenciones.
- 29-11: asume pagar 35-50 €/mes cuando se acaben los créditos. Mientras, gasto 0 y pausa hasta tener créditos: lo ve «muy verde».
- 29-11: el escritorio tiene que ser una versión de verdad, «no la del móvil estirada»; «hay que trabajar mucho».

**29-11 · el concepto: la mesa, el bolsillo, el diario.**
- «La esencia es informarse, componer, investigar y relacionar», no verificar ni contestar en un chat. «Tu back page», la web que siempre tienes abierta.
- La idea es «el corcho de las películas de policías» (fotos, recortes, chinchetas, hilos) pero con IA. Ante la maqueta: «esto es lo que yo quiero, esta es la idea».
- Matiza: el corcho mapea lo que construyes, no es el fin. Lo central es construir tu noticia.
- Pide vistas parametrizables (línea del tiempo, corcho, mapa de relaciones), ramas para desviarte, «la foto» final, y un **bolsillo** para llevarte lo que subrayas en cualquier web, también para estudiar.
- Más tarde: no quiere abrir con el corcho («el menos intuitivo»). Falta una portada potente; las vistas, después.
- Fotos reales en las piezas: «un salto enorme».
- La puerta: llevarte en dos clics lo que lees (El País, El Confidencial, X, Instagram) a tu bolsillo. «Tenemos algo muy serio». Ideas: cinta de última hora, ranking de composiciones, «andalso newspaper» hecho con lo que compone la gente.
- **Esencia definitiva:** «lo primero no es visualizar sino el poder de componer». Preguntas clave que abran caminos, barra de lenguaje natural, empujar a seguir relacionando. «andalso es tu diario». Temas siempre abiertos. También para estudiar: «montarse lo que va a estudiar ya es estudiar».
- **Leitmotiv:** «Otra manera de informarte. Tu manera de informarte.»
- Pide portada profesional: «se ha abusado del corcho» y los colores son llamativos. Paneles con zoom tipo Prezi e interactivos.
- La piel «tinta sobre papel»: «no le llena el ojo, parece achatada, se nota el toque de IA, no es adictiva».
- Conexiones «sirve para ordenarse»; tiene que ser flexible. Pide un agente de diseño y otro de paneles: «hay que elevar mucho el nivel». Elige la recomendación del agente: lienzo infinito con la piel oscura en los paneles.

---

## 29-11 a 08-12 · el repositorio actual, día a día

(Detalle completo en `03-COMMITS.md`; contexto en `docs/TRASPASO.md`.)

- **29-11 (25 commits):** maqueta de la mesa con vistas Cronología y «Por qué pasó»; versión móvil; entrada «¿qué quieres entender?»; el bolsillo y la extensión de Chrome (seleccionar en cualquier web → «+ and also»); portada del tema; vistas con zoom y menús; pellizco en iPhone; prototipo de paneles (Conexiones, Tiempo, Causa).
- **30-11 (52):**
  - diagnóstico de Bedrock;
  - paneles integrados en la app; páginas legales; «Tu noticia» editable;
  - **Jot Down** como referencia de marca;
  - rediseño con `andalso.css`, Gloock y Spline Sans Mono;
  - nacen los agentes de negocio, comunidad, creativo, marca, finanzas y tecnología (`.claude/agents/`).
  - Decisión del fundador: toda la IA por Bedrock con los modelos de su cuenta (Sonnet 4.6, Haiku 4.5); Anthropic solo de respaldo. Portada fija de revista (el lienzo de islas «no funciona»).
- **01-12 (83):**
  - inventario de costes; libro de marca; cuadro de mando de comunidad; banco de 20 ideas del creativo;
  - informe financiero; modelo de amenazas y plan de fiabilidad;
  - topes de gasto, captcha, cupos (la cuenta del fundador sin límite);
  - metodología del «bucle» con IA real;
  - logotipo «Dos voces» («and» en Gloock, raya verde, «also» en Newsreader cursiva).
- **02-12 (25):**
  - escenarios completos (campo, constelación, museo, plan) y «Tu mundo»;
  - auditoría con la IA de verdad («qué falla en la idea»);
  - **motor rehecho sobre ERA**: separar el grano de la paja, investigar, relacionar y construir tu noticia.
- **03-12 (2):** banco de verificadores. AWS deniega los modelos 5.5.
- **05-12 (163):** se encarga a un **equipo de agentes** rescatar y auditar el proyecto y presentar un resultado definitivo (`docs/equipo/BRIEF.md`, 17 criterios). Presentación por capítulos en `docs/presentacion/` (mercado, aspecto, marketing, vistas, motor, intermediario, plan de negocio…). Ejemplo del euríbor con hechos reales. Se confirma que los créditos de AWS cubren Claude.
- **06-12 (114):** la app **v2** pasa a ser la definitiva (`mesa/v2/`): escenario con esquema que crece, hilos personales, «Ponte a prueba», visor de esquema. Pasadas de crítica (creativo, diseño, estudiante; `docs/equipo/criticas/`). 101 anclas de lugar verificadas con Wikipedia. Decisión del fundador: «versión definitiva».
- **08-12 (65), mañana y tarde:**
  - esquema de estudio; ampliar cada idea como tema; lienzo tipo Prezi;
  - ilustraciones con Stability; publicación con lista cerrada (el fundador lo activa y comprueba);
  - cuota de Bedrock pedida y denegada; créditos revisados; bucket de vídeos;
  - arreglo de la pregunta que se quedaba en «Buscando…» (PR #32); Tavily a básico (PR #33);
  - rediseño del marco y arreglos del móvil (PR #35, sw v70).

---

## 08-12-2026 · la noche de la 3.0, mensaje a mensaje

Todo está en `docs/rediseno/V3-PROPUESTA.md` (con el detalle de cada propuesta) y las imágenes en `docs/rediseno/v3-propuestas/`, `docs/rediseno/v3-rompedoras/` y `docs/rediseno/sesion-2026-12-08/`.

1. **Tarde.** El fundador prueba el rediseño en su iPhone.
   - «¿Esto es el nuevo diseño?»
   - «Constelación en el móvil no construye ni estructura nada, y es la que abre.»
   - «No resuelve bien el ir construyendo y relacionando. Parece que ver el gráfico es el paso final. No sientes que te llene de instrumentos para seguir investigando y relacionando. Y no está lo de crear un tema cuando ya has llegado a un punto. Tampoco veo imágenes y el rediseño no lo he notado. Esperaba una versión 3.0 adaptada a los 509 $ que me he gastado estos días.»
   - «El desplazamiento por los gráficos falla… tiene que ser algo tan potente que te apetezca seguir siempre usándolo.»
   - «En el móvil no funciona bien moverte por el gráfico. Se mueve para todos lados y se hace grande y pequeño.»
   - Se arreglan gestos y vista por defecto en el móvil (PR #35).
2. «Primero enséñame la propuesta en imágenes… 5 propuestas gráficas y 5 capturas de cada una», «formato web». Se entregan **5 propuestas × 5 pantallas**: P1 La mesa, P2 El cuaderno, P3 El tablero, P4 Hilo y mapa, P5 La lupa.
3. **20:55.** Pide más cosas:
   - «En qué han quedado las mejoras de fotos y vídeos».
   - Al pasar el ratón se superponen cosas y no se puede leer.
   - Es difícil escalar desde los gráficos, y sale por defecto el menos representativo.
   - La ciudad elegida no se queda fijada.
   - Separar mejor educación y curiosidad.
   - «Tus temas» como un gestor de contenidos.
4. «Mezcla las 3 primeras: la primera a nivel gráfico, la segunda de contraste y la tercera esquemático.» Se hace la **propuesta 6**.
5. **21:21.** «Esperaba propuestas de cambio más radicales. Son todas más de lo mismo. Dame 5 nuevas y diferentes, rompedoras.» Se hacen cinco: **el metro, la balanza, la baraja, la mesa redonda y el reportaje en dos ejes**.
6. **22:21.** «Ninguna me llena el ojo. Esa [la escena del cajero del reportaje] es la más potente a nivel visual.» Se desarrolla el **reportaje** en cinco pantallas (portada, profundizar, relacionar, investigar, publicar).
7. «Hazme con ese ejemplo una investigación desde cero con el mundo cuántico, de una persona que haya leído mucho y quiera relacionar y construir.» Siete pantallas, con modos **Curiosear / Estudiar / Ampliar** y «Lo que ya dominas».
8. «Parece que funcionan… a nivel visual me desencaja la de las letras huecas.» Se quitan (norma: nada de texto en contorno).
9. «Faltan animaciones o algo por detrás… falta el touch.» **Prototipo vivo**: electrones de la doble rendija, decoherencia en directo, curva de Bell, árbol de muchos mundos; vídeo de 45 s.
10. «Prueba con un tema de historia como la caída de Roma, un acontecimiento político y una noticia deportiva. Creo que el error es que esto funciona a nivel visual pero pierde coherencia al no poder verlo todo junto.» Se crean **dos escalas (escena ↔ «todo junto») con zoom**, con Roma, el Muro de Berlín y la Eurocopa 2024.
11. «Sigo creyendo que faltan fotos… como la del cajero.» Con su permiso («Publicarlo ya en andalso.news») se publica oculto en `andalso.news/prototipos/reportaje/` con fotos reales de Commons.
12. «Creo que está funcionando.»
13. «Haz las pruebas con los diferentes temas… y dos cosas más de actualidad y otra cosa.» Se añaden **Artemis II, precio de la vivienda y pan de masa madre** (datos comprobados).
14. **23:05.** «Me da la sensación de que va todo con calzador para ver el conjunto. Las escenas tienen sentido y visual por sí solas, pero no escalan en absoluto.» Se propone el **zoom en tres niveles** (tema → capítulo → escena) con Roma a 31 escenas.
15. «Puede ser una buena opción para representar algunas cosas, pero no el core de and also.» Claude le pregunta cuál es el momento central. Respuesta: «Sigue».
16. Se hace el **núcleo «tirar del hilo»**: el hilo a la izquierda y la pieza que se escribe sola a la derecha. Respuesta: «Eso es lo básico… no podemos quedarnos ahí».
17. Se proponen **seis capacidades** (temas que se cruzan, dieta de fuentes, apuestas con marcador, la pieza que envejece y se arregla, abogado del diablo, una pieza en muchas formas).
18. **23:39.** «Me da pereza seguir, después de 500 $ volvemos a la casilla de salida. No eres capaz.»
19. «Última oportunidad.» Se construye **una herramienta real** (`andalso.news/prototipos/hilo/`, IA real con su cuenta).
20. «No hay nada ahí» (se había publicado segundos antes).
21. **23:48.** «Paramos todo.»
22. «Estamos en un bucle infinito en el que has llegado a tu límite. Tienes todo el contexto del mundo y todas las herramientas y no eres capaz.»

**Lectura honesta de Claude:** esa noche se respondió a cada crítica con otra dirección nueva, en vez de quedarse con lo que funcionaba y construirlo hasta el final dentro de la app. Lo que falta no es otra maqueta, sino saber qué hace que la gente vuelva: probar algo sencillo con personas reales durante una semana.

## 15-12-2026 · traspaso

El fundador decide probar con ChatGPT y pide este paquete.
