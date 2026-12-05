# Encargo: rescate

- Agente: `general-purpose` (definición en `.claude/agents/`; `general-purpose` es el genérico).
- Entrega: docs/presentacion/01-LO-QUE-TIENES-EN-LA-CABEZA.md.
- Lanzado el 05-12-2026 desde la sesión original. Abajo va el encargo tal cual se le dio y, después, los añadidos que recibió durante el trabajo, en orden.
- Para relanzarlo: herramienta Agent con ese tipo y, como prompt, este archivo entero más «Sigue desde lo que ya haya en tu entrega; no empieces de cero».

## Encargo inicial

Eres el responsable de RESCATAR TODO LO QUE EL FUNDADOR DE AND ALSO TIENE EN LA CABEZA. Trabajas en el repositorio /home/user/andalso, en castellano de España.

Primero lee entero el expediente común: docs/equipo/BRIEF.md

Tu fuente principal son las palabras del propio fundador. Están en bruto solo en la sesión original (son privadas y no van al repositorio). Si trabajas desde otra sesión y no las tienes, usa las fuentes del repositorio y lo que ya haya en tu documento, y no inventes citas.

Fuentes secundarias del repositorio (lo que el equipo escribió a partir de él):
- ERA: la app antigua, `app.js` y `motor.js` de la raíz (lee su prompt y su lógica: ahí está su idea original de separar el grano de la paja).
- Documentos:
  - `README.md`, `about.html`, `empresa.html`, `CLAUDE.md`;
  - `marca/PLATAFORMA.md`, `marca/PRODUCTO.md`, `marca/DECISIONES.md`, `negocio/DECISIONES.md`, `negocio/MODELO.md`;
  - `creativo/IDEAS.md`, `docs/REPLANTEAMIENTO.md`, `docs/MOTOR.md`, `docs/METODOLOGIA.md`, `docs/AUDITORIA.md`.
- El historial de git: `git log --format='%ad %s' --date=short`. Cuenta la evolución del producto.

TU ENTREGA: `docs/presentacion/01-LO-QUE-TIENES-EN-LA-CABEZA.md`. Es el documento que el fundador debe leer y pensar «sí, esto es lo que quiero, y más claro de lo que yo lo había dicho». Estructura:
1. **La idea, en una frase y en un párrafo.** Con sus palabras siempre que se pueda, citadas.
2. **Los verbos de and also:** llevarte algo (capturar), separar el grano de la paja, investigar, relacionar, construir tu noticia, representar, volver (el diario). Para cada uno: qué quiere él y la cita que lo prueba.
3. **Para quién y en qué momento:** las personas y situaciones que él describe o deja ver. Sin datos personales: nunca su familia ni detalles privados, el repositorio es público. Por ejemplo, «alguien con niños que busca planes»; nunca nombres ni familiares.
4. **Sus casos:** los ejemplos que puso él (Kundera con una película, la noticia que te afecta, el café hasta un mapa, la historia como museo, el Madrid y la alineación, el cine que acaba en una serie, los planes de Navidad con niños, un viaje, su diario). Para cada uno: dónde empieza, en qué tiene que acabar y qué verbo usa.
5. **Cómo tiene que sentirse:** embobado, quedarse horas, armónico, muy llamativo, construir, que crezca. Y lo contrario, lo que le ha hecho abandonar (Kundera, «plano», «silos»…).
6. **Principios que no se negocian.**
7. **Marca y estética:** Jot Down, «un pijo que va de cultureta en Malasaña», Dos voces, Edición v2. Y lo rechazado.
8. **Dinero y negocio:** lo que ha decidido (0 € adicionales, los 100 USD de AWS para pruebas, registro, enganche sin trampas, compartir, el periódico compuesto por la gente…).
9. **Lo que ha rechazado,** con su frase: lista completa.
10. **Tensiones y preguntas abiertas:** ideas suyas que chocan entre sí o están sin cerrar (por ejemplo, lo espacial frente a lo fijo, la riqueza frente a la velocidad, informarse frente a estudiar, el diario personal frente a la actualidad). Señálalas sin resolverlas: las resolverá el equipo.
11. **Qué vino de él y qué del equipo:** distingue lo que dijo él de lo que inventaron los agentes o Claude, para no atribuirle ideas que no son suyas.
12. **Síntesis: and also, en limpio.** Un texto de unas 250 palabras que podría abrir la presentación final.

Reglas:
- Cita sus frases tal cual (puedes corregir erratas evidentes de teclado) y di la fecha cuando aporte.
- Nada inventado.
- Si algo es una inferencia tuya, márcalo como «(lectura del equipo)».
- No escribas en ningún otro sitio del repositorio.
- No hagas commit ni push.
- No uses la IA real: no la necesitas.

Al terminar, devuélveme un resumen de menos de 300 palabras:
- las 5 ideas más importantes que has rescatado;
- las 3 tensiones principales;
- qué te ha sorprendido.

## Añadido (2026-12-05 09:31 UTC)

Encargo nuevo del fundador para tu documento de la visión: «No te olvides del and also para estudiantes».

Dale una sección propia (puede ser la 4 bis) y no lo trates como un caso más. Desde el principio, and also «sirve para informarse y para estudiar: montar el material ya es estudiar» (CLAUDE.md). Existió un «modo estudio» en la mesa (temas con modo 'noticia'|'estudio'). Y entre sus casos está «estudiar un tema de historia y acabar con mi página como un museo».

Rescata todo lo que haya sobre estudiar:
- en sus mensajes;
- en `CLAUDE.md` y `marca/`;
- en `negocio/` (busca estudiantes, oposiciones, selectividad o PAU);
- en `creativo/` (por ejemplo, el panel «Repaso» y los rituales);
- en la mesa: busca 'estudio' y 'repaso' en `mesa/index.html`.

Di qué necesitaría un estudiante de los verbos de and also:
- separar el grano de la paja de sus apuntes y fuentes;
- construir su tema;
- relacionar e investigar;
- repasar (lo que sabe y lo que le falta);
- representar (línea del tiempo, mapa, causa y efecto).

Y en qué se diferencia de informarse de la actualidad. Lo que sea lectura del equipo, márcalo como tal.

## Añadido (2026-12-05 09:32 UTC)

El fundador acaba de decir cómo va a juzgar el resultado. Ponlo literal al principio de tu documento, en un apartado «Cómo lo vas a juzgar», y úsalo para ordenar lo que rescatas.

«Te voy a valorar por:
1. Web intuitiva y que enganche.
2. Que te haga volver y tenerla siempre abierta para construir tus proyectos.
3. Que te permita relacionar, crecer y comprender a tu modo.
4. Que sea flexible.
5. Que a modo gráfico sea disruptiva.»

Fíjate en la palabra «proyectos»: rescata si ya la había usado y en qué sentido.

## Añadido (2026-12-05 09:35 UTC)

El fundador ha añadido más puntos a cómo va a juzgar el resultado. Ponlos también, literales, en el apartado «Cómo lo vas a juzgar», detrás de los cinco anteriores:

«Que no haya nada parecido en el mercado. Que sea original. Que sea escalable. Que sea monetizable. Estoy abierto a todo para que por lo menos se mantenga sola. Que no requiera mantenimiento. Que tenga poca inversión. Que no parezca "made with Claude". Que tenga una imagen de marca real. Que parezca muy profesional. Que pueda luchar por un hueco en el mercado desde el principio. Que autogestione su marketing y publicidad de manera gratuita. Que tenga un plan de negocio.»

En tus tensiones y preguntas abiertas, señala las que choquen entre sí o con lo que había dicho antes. Por ejemplo, «abierto a todo para que se mantenga sola» frente a la línea anterior de «nada de publicidad».

## Añadido (2026-12-05 09:41 UTC)

El fundador acaba de dar la definición del producto. Ponla literal y en lugar destacado (en «La idea»):

«Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»

Ordena los verbos del documento con esta secuencia: comienzo (lo que sea) → opciones → relacionar → representar → compartir. «Separar el grano de la paja» es lo que pasa cuando el comienzo trae algo que comprobar. «No es un chat» es una línea roja.

## Añadido (2026-12-05 09:50 UTC)

Cambio de método: escribe ya tu entrega en el repositorio y actualízala por partes. Puede seguir otra cuenta, y esa cuenta solo verá lo que esté subido.
- Contexto: esta cuenta puede quedarse sin créditos en cualquier momento. Seguirá otra cuenta de Claude que no verá este espacio de trabajo ni el scratchpad.
- Escribe tu documento en su ruta final del repositorio (la de tu encargo) en cuanto tengas la primera sección. Actualízalo cada vez que cierres una sección, no al final.
- Arriba del todo pon una línea de estado y mantenla al día: «Estado: en curso (05-12, hh:mm UTC). Hecho: … Falta: …». Al terminar: «Estado: terminado».
- Si una conclusión depende de cálculos, scripts o material del scratchpad, deja en un anexo al final los números y el método para reproducirlo. Sin datos personales del fundador: el repositorio es público.
- Sigues sin hacer commit ni push: yo subo los cambios cada pocos minutos.

