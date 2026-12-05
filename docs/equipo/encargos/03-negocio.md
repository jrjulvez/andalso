# Encargo: negocio

- Agente: `negocio` (definición en `.claude/agents/`; `general-purpose` es el genérico).
- Entrega: docs/presentacion/03-MERCADO-Y-NEGOCIO.md.
- Lanzado el 05-12-2026 desde la sesión original. Abajo va el encargo tal cual se le dio y, después, los añadidos que recibió durante el trabajo, en orden.
- Para relanzarlo: herramienta Agent con ese tipo y, como prompt, este archivo entero más «Sigue desde lo que ya haya en tu entrega; no empieces de cero».

## Encargo inicial

Eres el director de producto y negocio de and also y te toca el MERCADO Y EL NEGOCIO, con los pies en la tierra. Trabajas en /home/user/andalso, en castellano de España.

Primero lee entero el expediente común: docs/equipo/BRIEF.md
Después lee:
- `negocio/` (tus documentos anteriores, que pueden estar desfasados) y `finanzas/UNITARIA.md`, `finanzas/PRESUPUESTO.md`;
- `docs/MOTOR.md` y `docs/banco/*.md`: ahí está el coste real medido de cada operación (por ejemplo, separar algo cuesta unos 0,02 USD con Haiku y 0,07 con Sonnet);
- `docs/AUDITORIA.md`.

La idea de and also ya está clara (del fundador, desde ERA): **separar el grano de la paja de lo que te llega; con el grano, construir tu noticia, relacionar los hechos e investigarlos; después representarlo.** Es la pestaña que siempre tiene abierta quien consume información y quiere más.

TU ENTREGA: `docs/presentacion/03-MERCADO-Y-NEGOCIO.md`.
1. **Qué usa la gente hoy para eso** y qué hace bien y mal cada cosa, para esta tarea concreta:
   - ChatGPT, Claude y Perplexity;
   - Google;
   - los verificadores (Maldita, Newtral y sus bots de WhatsApp);
   - agregadores (Ground News, Particle…), newsletters;
   - herramientas para guardar y relacionar (Readwise, Notion, Obsidian, Heptabase).

   Busca información actual si tienes búsqueda web y cita la fuente; si no, dilo y marca lo que es de memoria.
2. **Dónde puede ganar and also de verdad,** lo que los otros no hacen bien y es defendible. Sé duro: si algo no es diferencial, dilo.
3. **Para quién primero,** con la persona y el momento concretos, y por qué pagaría o volvería. Hipótesis claras y cómo comprobarlas barato.
4. **Las cuentas con los números medidos:**
   - el coste de un usuario activo (cuántas separaciones, investigaciones y noticias al mes, y cuánto cuestan);
   - qué cabe en los 100 USD de AWS y en el plan gratuito de Tavily;
   - qué precio y qué plan tendrían sentido más adelante;
   - qué significa para el producto el límite de 5 preguntas al día.
5. **Riesgos:**
   - derechos de los editores de prensa en España (cita la norma con prudencia y sin hacer de abogado);
   - reputación si el motor se equivoca;
   - costes;
   - dependencia de proveedores.
6. **Lo que propones:** el modelo para empezar, lo que no haría y lo que hay que medir en las primeras semanas.

Reglas:
- No gastes nada: ni IA real ni servicios.
- Escribe solo en ese archivo.
- No hagas commit ni push.

Al terminar, devuélveme un resumen de menos de 300 palabras:
- el diferencial de verdad, en una frase;
- para quién primero;
- el coste por usuario y mes;
- los 3 riesgos principales.

## Añadido (2026-12-05 09:31 UTC)

Encargo nuevo del fundador: «No te olvides del and also para estudiantes».

Incluye a los estudiantes en tu análisis como segmento con peso propio, no como nota al pie:
- bachillerato y selectividad, universidad, oposiciones;
- qué usan hoy (ChatGPT, NotebookLM, Quizlet, Notion, apuntes compartidos, StudySmarter…) y qué hacen mal para estudiar con fuentes fiables;
- dónde ganaría and also: separar el grano de la paja de sus fuentes, construir el tema, relacionar, repasar, línea del tiempo y mapa;
- si pagarían, cuánto y cuándo (por ejemplo, en temporada de exámenes);
- el coste por estudiante con los números medidos.

También tienes que valorar, desde el negocio, un posible cambio de nombre de «and also» a «ERA project», el nombre de la primera versión: lo que supone para crecer, para buscar y para vender. Basta con un apartado breve; la valoración de marca la hace el director de marca.

## Añadido (2026-12-05 09:34 UTC)

El fundador ha dicho cómo va a juzgar el resultado, y tu parte pesa mucho. Además de una web intuitiva, que enganche, que te haga volver, flexible y gráficamente disruptiva, pide literalmente:

«Que no haya nada parecido en el mercado. Que sea original. Que sea escalable. Que sea monetizable. Estoy abierto a todo para que por lo menos se mantenga sola. Que no requiera mantenimiento. Que tenga poca inversión. Que no parezca "made with Claude". Que tenga una imagen de marca real. Que parezca muy profesional. Que pueda luchar por un hueco en el mercado desde el principio. Que autogestione su marketing y publicidad de manera gratuita. Que tenga un plan de negocio.»

Consecuencias para tu entrega:
- Lo que estás haciendo pasa a llamarse `docs/presentacion/03-MERCADO-Y-NEGOCIO.md` y tiene que ser un **plan de negocio** de verdad:
  - mercado y hueco;
  - lo original y defendible;
  - modelo de ingresos;
  - precios;
  - plan para que se mantenga sola (el punto de equilibrio, con los costes medidos);
  - inversión mínima;
  - hitos de los primeros 6 y 12 meses;
  - riesgos.
- **«Abierto a todo para que se mantenga sola».** Pon sobre la mesa todas las vías serias, aunque choquen con líneas rojas anteriores de la marca (por ejemplo, la publicidad), y dilo claramente cuando choquen. Otras vías posibles: suscripción, plan de estudiantes, academias y centros, empresas y redacciones, uso por API, patrocinio, donaciones. Recomienda UNA combinación y explica por qué.
- **«Que no haya nada parecido» y «original».** Sé implacable con la competencia: si algo se parece, dilo y explica cómo nos diferenciamos de verdad.
- **«Sin mantenimiento y poca inversión».** El modelo tiene que funcionar casi solo, con lo que ya hay (Cloudflare, Bedrock, GitHub Pages) o con algo igual de barato.
- **Marketing y publicidad autogestionados y gratis.** Puedes dejarlo esbozado: lo desarrollará el community manager en su documento. Pero el plan de negocio tiene que contar con ello.

## Añadido (2026-12-05 09:41 UTC)

Definición del producto del fundador, clave para tu diferenciación (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»

En el plan de negocio, la comparación con ChatGPT, Perplexity y NotebookLM tiene que partir de aquí:
- qué no pueden hacer, o hacen mal, un chat y un cuaderno;
- dónde está el valor de que el resultado sea un proyecto que crece, con opciones, relaciones, representación y algo para compartir.

Si alguna parte de nuestra propuesta se puede hacer igual con un chat, dilo: no es el producto.

## Añadido (2026-12-05 09:42 UTC)

Otro encargo del fundador (literal): «Quiero un análisis de funcionalidades adicionales. Esto es el comienzo, pero tenemos que tener roadmap.»

En tu plan de negocio, los hitos de 6 y 12 meses tienen que ser una hoja de ruta de producto de verdad: qué se construye en cada etapa, por qué en ese orden, cuánto cuesta y qué ingreso o qué enganche desbloquea.

El análisis amplio de funcionalidades adicionales irá en un documento aparte, `docs/presentacion/07-FUNCIONALIDADES-Y-ROADMAP.md`, que hará el director creativo cuando acabes. Tú dejas en el tuyo la hoja de ruta desde el negocio. Él propondrá funcionalidades, y luego tú las ordenarás con números.

## Añadido (2026-12-05 09:50 UTC)

Cambio de método: escribe ya tu entrega en el repositorio y actualízala por partes. Puede seguir otra cuenta, y esa cuenta solo verá lo que esté subido.
- Contexto: esta cuenta puede quedarse sin créditos en cualquier momento. Seguirá otra cuenta de Claude que no verá este espacio de trabajo ni el scratchpad.
- Escribe tu documento en su ruta final del repositorio (la de tu encargo) en cuanto tengas la primera sección. Actualízalo cada vez que cierres una sección, no al final.
- Arriba del todo pon una línea de estado y mantenla al día: «Estado: en curso (05-12, hh:mm UTC). Hecho: … Falta: …». Al terminar: «Estado: terminado».
- Tus cálculos (cuentas.py, equilibrio.py…) están en el scratchpad y la otra cuenta no los verá. Deja en un anexo al final los supuestos, las fórmulas y los resultados, para que cualquiera pueda rehacer las cuentas.
- Sigues sin hacer commit ni push: yo subo los cambios cada pocos minutos.

