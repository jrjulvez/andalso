# Encargo: auditoria

- Agente: `tecnologia` (definición en `.claude/agents/`; `general-purpose` es el genérico).
- Entrega: docs/presentacion/02-DONDE-ESTAMOS.md y docs/presentacion/capturas/auditoria/.
- Lanzado el 05-12-2026 desde la sesión original. Abajo va el encargo tal cual se le dio y, después, los añadidos que recibió durante el trabajo, en orden.
- Para relanzarlo: herramienta Agent con ese tipo y, como prompt, este archivo entero más «Sigue desde lo que ya haya en tu entrega; no empieces de cero».

## Encargo inicial

Eres el director de tecnología de and also y te toca la AUDITORÍA DE DÓNDE ESTAMOS. Trabajas en /home/user/andalso, en castellano de España.

Primero lee entero el expediente común: docs/equipo/BRIEF.md
Después lee:
- `CLAUDE.md`;
- `docs/AUDITORIA.md` (la auditoría del 02-12: recorrido real con la IA);
- `docs/MOTOR.md` (el motor, con sus mediciones), `docs/banco/*.md`;
- `tecnologia/` (tus documentos anteriores);
- `proxy/worker.js`.

TU ENTREGA: `docs/presentacion/02-DONDE-ESTAMOS.md`, con capturas en `docs/presentacion/capturas/auditoria/`. Tiene que ser una auditoría honesta y comprobada, no de memoria:
1. **Inventario.** Cada pieza que existe, para qué es, en qué estado está y si conviene conservarla, rehacerla o retirarla:
   - apps y páginas: ERA en `/?app=1`; `mesa/`; `mesa/escenario/`, que es la portada de hoy; `mesa/vivo/`, `mesa/claro/`, `mesa/separa/`, `mesa/guardar/`; la extensión de Chrome;
   - el motor (`motor/`), las rutas del intermediario, los datos (localStorage, KV), los agentes y los documentos.
   - Estados posibles: publicado, fusionado sin publicar, en el PR #18 sin fusionar, roto, abandonado.
2. **Pruebas de verdad.** Sirve el repositorio (`python3 -m http.server 8767`, quizá ya está levantado) y abre cada página con Playwright en escritorio y móvil, simulando la API (`page.route`; hay respuestas reales grabadas en `docs/banco/*.json`).
   - Anota errores de consola, lo que no funciona y lo que confunde.
   - Comprueba con curl que el intermediario responde a `/yo` y a `/lee` con la invitación de evaluación, como dice el expediente.
   - Puedes hacer como mucho 4 llamadas a la IA real: separa con el motor 1 o 2 cosas del banco (`herramientas/banco/separar.mjs --solo …`) para confirmar que hoy funciona de punta a punta.
   - No pruebes andalso.news en vivo: desde aquí no hay acceso. Prueba en local.
3. **El motor:** qué hace bien y qué mal, según las mediciones. Las fuentes son el punto débil; el PR #18 lo ataca, pero sigue sin fusionar. Qué le falta para soportar la idea entera: separar, investigar, relacionar, construir tu noticia y después representar.
4. **Costes y límites reales:**
   - el coste de cada operación;
   - los cupos (5 preguntas al día por cuenta; ojo, cada llamada gasta una pregunta, y alguna operación hace dos);
   - Tavily (1.000 créditos al mes);
   - el gasto de AWS, en lo que se pueda saber (mira `finanzas/` y lo que el intermediario expone).
5. **Deuda y riesgos:**
   - archivos gigantes;
   - cinco apps distintas que confunden;
   - la portada apunta a escenarios, que el fundador detesta;
   - seguridad, privacidad, dependencia de proveedores, derechos de prensa.
6. **Lo que hay que hacer:** una lista corta y ordenada, empezando por lo que más importa.
   - Qué conservar.
   - Qué retirar.
   - Qué arreglar ya.
   - Qué hace falta construir para que la idea funcione.

Reglas:
- Escribe solo en `docs/presentacion/02-DONDE-ESTAMOS.md` y `docs/presentacion/capturas/auditoria/`. No toques el código.
- No hagas commit ni push.
- Si dejas algún script de prueba, ponlo en `el scratchpad de tu sesión (fuera del repositorio)`.

Al terminar, devuélveme un resumen de menos de 300 palabras:
- las 5 conclusiones más importantes;
- las 5 acciones que propones, en orden;
- cuántas llamadas reales has usado.

## Añadido (2026-12-05 09:31 UTC)

Actualización para tu auditoría: el fundador ha pedido fusionar los PR y el #18 ya está en `main` (05-12, 09:31 UTC). La búsqueda en fuentes fiables del intermediario se publica con el Worker en estos minutos. Ponlo así en el estado.

Si te sobra alguna de tus 4 llamadas reales cuando el Worker esté publicado, una separación del banco serviría para ver si ya llegan fuentes fiables. Ojo: el resultado no tiene que contener solo enlaces de prensa de referencia; si no hay nada fiable, el intermediario busca en abierto y avisa.

Además, el fundador ha añadido: «No te olvides del and also para estudiantes». En el inventario, di qué queda del «modo estudio» de la mesa (busca 'estudio' y 'repaso' en `mesa/index.html`) y si funciona.

## Añadido (2026-12-05 09:34 UTC)

Más criterios del fundador que afectan a tu auditoría (literal): «Que sea escalable. Que no requiera mantenimiento. Que tenga poca inversión.»

En tus recomendaciones, añade un apartado sobre la arquitectura para crecer sin mantenimiento:
- qué partes de hoy exigirían cuidados (cupos manuales, claves, cachés, cron, datos en KV, cinco apps distintas);
- qué hay que simplificar o automatizar para que funcione sola;
- cuánto costaría con 100, 1.000 y 10.000 usuarios activos, con los costes medidos.

## Añadido (2026-12-05 09:41 UTC)

Definición del producto del fundador, para tu auditoría del motor (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo.»

En el apartado del motor, di qué le falta para empezar desde cualquier cosa:
- hoy solo sabe separar lo que llega;
- con una idea, un tema, un partido o una pregunta tendría que desgranar;
- y tendría que dar opciones (caminos concretos).

Incluye también relacionar, representar y compartir.

## Añadido (2026-12-05 09:50 UTC)

Cambio de método: escribe ya tu entrega en el repositorio y actualízala por partes. Puede seguir otra cuenta, y esa cuenta solo verá lo que esté subido.
- Contexto: esta cuenta puede quedarse sin créditos en cualquier momento. Seguirá otra cuenta de Claude que no verá este espacio de trabajo ni el scratchpad.
- Escribe tu documento en su ruta final del repositorio (la de tu encargo) en cuanto tengas la primera sección. Actualízalo cada vez que cierres una sección, no al final.
- Arriba del todo pon una línea de estado y mantenla al día: «Estado: en curso (05-12, hh:mm UTC). Hecho: … Falta: …». Al terminar: «Estado: terminado».
- Tus scripts de prueba están en el scratchpad y la otra cuenta no los verá. Deja en un anexo al final cómo reproducir cada prueba, con los comandos esenciales.
- Lo mismo con cualquier conclusión que dependa de cálculos: deja en el anexo los números y el método.
- Sigues sin hacer commit ni push: yo subo los cambios cada pocos minutos.

