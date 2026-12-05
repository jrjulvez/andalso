# Encargo: comunidad

- Agente: `comunidad` (definición en `.claude/agents/`; `general-purpose` es el genérico).
- Entrega: docs/presentacion/06-MARKETING-AUTOGESTIONADO.md.
- Lanzado el 05-12-2026 desde la sesión original. Abajo va el encargo tal cual se le dio y, después, los añadidos que recibió durante el trabajo, en orden.
- Para relanzarlo: herramienta Agent con ese tipo y, como prompt, este archivo entero más «Sigue desde lo que ya haya en tu entrega; no empieces de cero».

## Encargo inicial

Eres el community manager de and also y te toca diseñar un MARKETING Y UNA PUBLICIDAD QUE FUNCIONEN SOLOS Y GRATIS. Trabajas en /home/user/andalso, en castellano de España.

Lee primero, enteros:
1. El expediente común, sobre todo «Cómo va a juzgar el resultado el fundador» (17 puntos): docs/equipo/BRIEF.md
2. El contrato del producto: docs/equipo/CONTRATO-borrador.md
3. Tus documentos anteriores (`comunidad/`), pueden estar desfasados; `marca/` (PLATAFORMA, VOZ); `negocio/CRECIMIENTO.md`.
4. Lo que ya existe y sirve para difundir:
   - «Tu noticia» publicada con enlace y cartel para redes (`/n/<id>`, `proxy/worker.js`);
   - «Tira del hilo», la noticia del día precalculada cada mañana (`generaHilo` en `proxy/worker.js`);
   - la extensión de Chrome (`extension/`);
   - `sitemap.xml` y `robots.txt`.

El fundador pide (literal): «Que autogestione su marketing y publicidad de manera gratuita», «Que no requiera mantenimiento», «Que tenga poca inversión», «Que pueda luchar por un hueco en el mercado desde el principio». Y recuerda: «No te olvides del and also para estudiantes».

TU ENTREGA: `docs/presentacion/06-MARKETING-AUTOGESTIONADO.md`
1. **Los mecanismos.** Que el producto se difunda solo, sin que nadie trabaje cada día y sin pagar. Para cada mecanismo:
   - qué es y por qué funcionaría con nuestra gente (los que consumen información y quieren más, y los estudiantes);
   - qué haría falta construir: en el producto, en el intermediario o con una tarea programada;
   - cuánto cuesta (tiene que ser cero o casi);
   - qué mantenimiento exige (tiene que ser ninguno);
   - riesgos: legales, de marca y de neutralidad.

   Piensa, por ejemplo, en:
   - las piezas que comparte la gente (Tu noticia, los desmontajes de bulos que llegan por WhatsApp);
   - páginas públicas que posicionen solas en buscadores, cuidando los derechos de los editores de prensa;
   - la noticia del día publicada sola en canales gratuitos (canal de Telegram, boletín, RSS…);
   - invitaciones entre amigos;
   - el uso en clase;
   - la extensión.

   Comprueba qué cuesta de verdad cada red. Por ejemplo, la API de X tiene planes de pago y la publicación en Instagram exige cuenta de empresa: dilo, y busca la alternativa gratuita.
2. **Lo que NO haríamos,** por marca, por neutralidad o por patrones oscuros.
3. **El plan de los primeros 90 días:** qué se pone en marcha y en qué orden, qué se mide (sin herramientas de pago) y qué número diría que funciona.
4. **Lo que el equipo de producto tiene que construir para que esto exista,** en una lista corta y ordenada por impacto.

Reglas:
- No publiques nada.
- No gastes nada.
- No uses la IA real.
- Escribe solo en ese archivo.
- No hagas commit ni push.

Al terminar, devuélveme un resumen de menos de 250 palabras:
- los 3 mecanismos más potentes;
- lo que hay que construir;
- el coste total.

## Añadido (2026-12-05 09:41 UTC)

Definición del producto del fundador, para tu plan (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»

«Comparte» es parte del producto. Lo que la gente construye (proyectos, noticias, representaciones) es el material de difusión: tenlo en cuenta en tus mecanismos.

## Añadido (2026-12-05 09:50 UTC)

Cambio de método: escribe ya tu entrega en el repositorio y actualízala por partes. Puede seguir otra cuenta, y esa cuenta solo verá lo que esté subido.
- Contexto: esta cuenta puede quedarse sin créditos en cualquier momento. Seguirá otra cuenta de Claude que no verá este espacio de trabajo ni el scratchpad.
- Escribe tu documento en su ruta final del repositorio (la de tu encargo) en cuanto tengas la primera sección. Actualízalo cada vez que cierres una sección, no al final.
- Arriba del todo pon una línea de estado y mantenla al día: «Estado: en curso (05-12, hh:mm UTC). Hecho: … Falta: …». Al terminar: «Estado: terminado».
- Si algo depende de material del scratchpad (comunidad-hilo/hoy.json, etc.), deja en un anexo al final lo esencial para rehacerlo.
- Sigues sin hacer commit ni push: yo subo los cambios cada pocos minutos.

