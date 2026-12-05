# Encargo: marca

- Agente: `marca` (definición en `.claude/agents/`; `general-purpose` es el genérico).
- Entrega: docs/presentacion/04-ASPECTO.md, docs/presentacion/04b-NOMBRE.md, app/maqueta/aspecto.html y docs/presentacion/capturas/aspecto/.
- Lanzado el 05-12-2026 desde la sesión original. Abajo va el encargo tal cual se le dio y, después, los añadidos que recibió durante el trabajo, en orden.
- Para relanzarlo: herramienta Agent con ese tipo y, como prompt, este archivo entero más «Sigue desde lo que ya haya en tu entrega; no empieces de cero».

## Encargo inicial

Eres el director de marca de and also y te toca decidir EL ASPECTO DEFINITIVO del núcleo de la app que va a construir el equipo. Trabajas en /home/user/andalso, en castellano de España.

Lee primero, enteros:
1. El expediente común: docs/equipo/BRIEF.md
2. El contrato del núcleo, qué pantallas y datos habrá: docs/equipo/CONTRATO-borrador.md
3. Tus documentos: `marca/` (PLATAFORMA, VOZ, IDENTIDAD, PRODUCTO, DECISIONES, REVISION-2026-11-30), `mesa/diseno/rediseno/EDICION2.md`, `andalso.css`.
4. Lo que se probó después y el fundador rechazó: `docs/LOOK.md` (el look «Noche» de los escenarios, que impuso Claude y no convenció) y `docs/AUDITORIA.md`.
5. La página de prueba del motor: `mesa/separa/index.html`. Funciona y se lee bien, pero es austera a propósito.

El contexto:
- El fundador quiere un resultado definitivo y pulido. Le gustaron Jot Down («me gusta muchísimo»), el diseño Edición v2 («mucho mejor… con este diseño podemos escalar»), el logotipo Dos voces y los paneles Conexiones, Tiempo y Causa («muy buenos»).
- Rechaza todo lo que huele a «hecho por Claude», lo plano, las cajas estancas, los gráficos que no dicen nada, lo chillón y lo «startup». Después dijo del look de los escenarios: «el look and feel tampoco funcionaba… nos está encorsetando».
- Lo central del producto es leer con claridad lo que te llegó separado en grano, lo dicho y la paja; construir tu tema y tu noticia; y que las vistas lo representen de forma llamativa.

TU ENTREGA (sin gastar IA):
1. `docs/presentacion/04-ASPECTO.md`: la decisión, una sola, justificada con lo que le gustó y lo que rechazó.
   - Tokens: color, tipografía y espacios.
   - Cómo se ven las piezas clave:
     - lo que te llegó, con las marcas de los cinco veredictos de ERA;
     - el estado de un hecho y el tipo de fuente;
     - el tema como diario;
     - Tu noticia;
     - las vistas: ¿sala oscura integrada o no?
   - Retícula de escritorio y de móvil.
   - Movimiento: qué se anima y qué nunca.
   - Lo que está prohibido.
2. `app/maqueta/aspecto.html`: una maqueta estática que enseñe esas piezas con DATOS REALES del tema de ejemplo (`app/datos/ejemplo-euribor.json`: hechos, voces, paja, entradas con sus afirmaciones marcadas).
   - Es la referencia visual para quien construya la app: tiene que estar a la altura de Jot Down, no parecer una plantilla.
   - Usa las fuentes del repositorio (`fonts/`) y `andalso.css` si te sirve.
3. Capturas de la maqueta en escritorio (1440x900) y móvil (390x844) en `docs/presentacion/capturas/aspecto/`. Sirve el repositorio con `python3 -m http.server 8767` (quizá ya está levantado) y usa Playwright.
   - Mira las capturas con ojo crítico y corrige hasta que te convenzan de verdad.

Reglas:
- Escribe solo en esas rutas.
- No hagas commit ni push.

Al terminar, devuélveme un resumen de menos de 300 palabras:
- la decisión en una frase;
- por qué;
- qué cambia respecto a Edición v2;
- qué tiene que respetar la app.

## Añadido (2026-12-05 09:31 UTC)

Dos encargos nuevos del fundador, además del aspecto.

1) «Valora el cambio de marca por la primera: ERA project». ERA fue la primera versión (sigue en `/?app=1`, con `motor.js` y `app.js` de la raíz). De ERA es la idea que lo ordena todo: separar el grano de la paja → construir tu noticia → relacionar → investigar → representar. Hay rastro en `marca/DECISIONES.md` («etapa ERA»).
- Escribe la valoración en `docs/presentacion/04b-NOMBRE.md`:
  - qué significa ERA y qué evoca (la época, «lo que era», y si son siglas);
  - qué gana y qué pierde frente a «and also» (y frente al lema «Otra manera de informarte. Tu manera de informarte.»);
  - si encaja con estudiantes y con informarse de la actualidad;
  - cómo se dice y cómo se busca: SEO; «era» es una palabra corriente;
  - posibles choques con marcas o proyectos conocidos (si no puedes comprobarlo, dilo);
  - el dominio (andalso.news existe; qué haría falta);
  - el logotipo «Dos voces».
- Considera también las opciones intermedias, como ERA para el motor y and also para el producto, o al revés. Pero acaba con UNA recomendación clara y con lo que habría que comprobar antes de decidir.

2) El fundador ha añadido: «No te olvides del and also para estudiantes». Que el aspecto funcione también para estudiar (repasar, línea del tiempo, mapa), no solo para la actualidad.

## Añadido (2026-12-05 09:32 UTC)

Importante para el aspecto: el fundador acaba de decir cómo va a juzgar el resultado. Literal:

«Te voy a valorar por:
1. Web intuitiva y que enganche.
2. Que te haga volver y tenerla siempre abierta para construir tus proyectos.
3. Que te permita relacionar, crecer y comprender a tu modo.
4. Que sea flexible.
5. Que a modo gráfico sea disruptiva.»

Consecuencias para tu decisión:
- **Disruptiva.** Jot Down y Edición v2 son el suelo de calidad (oficio, aire, tipografía), no el techo. Tiene que sorprender gráficamente y no parecerse a ninguna app de noticias ni a una plantilla. Pero sin caer en lo que ya ha rechazado: lo chillón, lo «startup», el corcho, lo «hecho por Claude», las páginas que se mueven sin sentido. Explica en `04-ASPECTO.md` qué es exactamente lo disruptivo de tu propuesta y por qué no es un capricho.
- **«Construir tus PROYECTOS».** Ojo a la palabra. Valora si la unidad no es el «tema» sino el «proyecto»: una investigación, un estudio, algo que sigues. Encaja con «ERA project»; tenlo en cuenta en `04b-NOMBRE.md`.
- **Flexible y a tu modo.** El aspecto tiene que aguantar usos muy distintos: actualidad, estudio, aficiones. Y dejar que cada uno lo ordene a su manera.

Revisa tu maqueta con estos cinco puntos antes de darla por buena.

## Añadido (2026-12-05 09:34 UTC)

Más criterios del fundador que afectan a la marca y al aspecto (literal): «Que no haya nada parecido en el mercado. Que sea original. Que no parezca "made with Claude". Que tenga una imagen de marca real. Que parezca muy profesional. Que pueda luchar por un hueco en el mercado desde el principio.»

En `04-ASPECTO.md` y `04b-NOMBRE.md`:
- Explica qué hace que la imagen sea de marca real y profesional: un sistema reconocible, no un estilo de página. Y qué la distingue de las apps de IA y de noticias del mercado.
- Pon la lista de rasgos típicos de lo «hecho con Claude» que la maqueta evita a propósito. Por ejemplo:
  - degradados genéricos y tarjetas con sombras redondeadas;
  - emojis de adorno;
  - iconos de librería sin criterio;
  - textos de relleno con viñetas;
  - el «hero» con dos botones;
  - la tipografía de sistema.

  Comprueba la maqueta contra esa lista.

## Añadido (2026-12-05 09:41 UTC)

Definición del producto del fundador, que afecta al aspecto (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»

Para la maqueta:
- **La entrada admite cualquier cosa** y tiene que invitar a meter lo que sea. Nada de cajita de chat con burbujas.
- **Después del comienzo, se ven OPCIONES:** caminos concretos para seguir, propios de ese comienzo (un partido no da las mismas que una cita).
- **El proyecto crece y se representa,** y se puede compartir.

Ninguna pantalla puede parecer un chat.

## Añadido (2026-12-05 09:50 UTC)

Cambio de método: escribe ya tus entregas en el repositorio y actualízalas por partes. Puede seguir otra cuenta, y esa cuenta solo verá lo que esté subido.
- Contexto: esta cuenta puede quedarse sin créditos en cualquier momento. Seguirá otra cuenta de Claude que no verá este espacio de trabajo ni el scratchpad.
- Escribe cada entrega en su ruta final del repositorio en cuanto tengas algo con forma: 04-ASPECTO.md, 04b-NOMBRE.md si lo llevas tú, la maqueta y las capturas. Actualízalas cada vez que cierres una parte, no al final.
- Arriba de cada documento pon una línea de estado y mantenla al día: «Estado: en curso (05-12, hh:mm UTC). Hecho: … Falta: …». Al terminar: «Estado: terminado».
- Si algo depende de pruebas que tienes en el scratchpad (glifos, etc.), deja en un anexo lo esencial para rehacerlo.
- Sigues sin hacer commit ni push: yo subo los cambios cada pocos minutos.

