Estado: en curso (05-12, 23:00 UTC). Hecho: articulación de un hecho y una pregunta, primera visita con cuatro temas grabados de historia y cultura que crecen sin gastar, lo grabado reutilizado al traerlo, el motor común (`motor/articular.js`) con los hilos (`motor/hilos.js`) en la misma llamada, perfil, «Te espera», pegar o soltar para traer, pruebas simuladas en verde (escritorio y móvil, 0 errores). Falta: la prueba con IA real después de las 00:00 UTC y el coste Haiku frente a Sonnet.

# 16 · El escenario primero: traes algo y crece

Carril: experiencia e integración en `mesa/escenario/` (look «Noche»). Vara: `docs/equipo/CONCEPTO.md`.

## Lo que ve quien entra por primera vez
- Sin pulsar nada, nace delante de él un tema de ejemplo: **«Constantinopla cayó el 29 de mayo de 1453»**. Primero llega la frase, luego las piezas nacen como borrador («Comprobando…») y se sellan: en el centro el hecho con su marca discreta (comprobado, con su fuente y su fecha); alrededor, de dónde viene, quién lo cuenta, lo que provocó, lo que vino después y lo que no se sabe.
- Debajo: «Trae algo que te interese y míralo crecer» y cinco ejemplos: un hecho (Constantinopla, 1453), una pregunta (la Biblioteca de Alejandría), de tu temario (¿por qué Roma cayó y Bizancio no?), una obra (el Guernica, 1937) y un viaje (el café, en un mapa).
- Los cuatro primeros son los temas compuestos y comprobados a mano en `docs/contenido/` (otro agente). La app los lee tal cual con un adaptador (`deContenido`): no se copian.
- **Cada opción de un ejemplo trae ya grabado lo que añade.** Tocarla hace crecer el tema con la misma coreografía y **sin llamar a la IA ni gastar cupo** (`creceGrabado`). Así quien llega ve el esquema entero y lo ve crecer antes de tener cuenta.
- «Las ideas clave» (para quien estudia): las 3 o 4 ideas que hay que llevarse; tocar una enciende las piezas que la sostienen.

## El cupo no corta el primer tema (16d-MERCADO)
- Los ejemplos y sus opciones: 0 operaciones.
- **Si lo que traes ya está grabado** (p. ej. «¿Por qué cayó Constantinopla en 1453?»), se abre como tema tuyo, comprobado, sin cuenta y sin gastar (`grabadoPara`): «Esto ya lo teníamos comprobado: no gasta ninguna de tus preguntas».
- Lo nuevo: **una sola operación deja el esquema entero** (centro, ideas, relaciones, reflexión e hilos) con `motor/articular.js`. Antes eran dos (capa y comprobación).
- La comprobación aparte cuesta otra operación: la app mira antes cuántas quedan (`/yo`, no gasta). Si no queda, el esquema se queda entero con sus marcas y dice «se comprueba mañana». Con 5 al día: el primer tema son 2 (1 si vas justo) y cada hilo después, 2.
- Lo que no puedo hacer desde aquí (no toco `proxy/`): que el primer tema de una cuenta no cuente. Propuesta para tecnología: no cobrar la primera operación de `/` de cada cuenta nueva, o una operación `/articular` en el servidor que cuente como una aunque haga dos llamadas (como `/empezar`).

## Cómo nace lo tuyo
1. Traes algo con un gesto: escribirlo, **pegarlo en cualquier sitio de la página** o **soltarlo encima**.
2. Se reconoce sin IA (`motor/articular.js`, `reconoce`, y de respaldo `motor/empezar.js`): un hecho, una pregunta, una noticia, una sentencia…
3. Una llamada a `articular` (Haiku) devuelve el esquema con **la forma que le va**: los papeles los elige la IA para esa entrada (vale para todo, no seis plantillas). La app los coloca (`formaDeEsquema`): lo que explica o sostiene a la izquierda, las voces y posturas arriba, lo que provoca o de qué depende a la derecha, lo que no se sabe y lo que viene abajo.
4. Las piezas nacen como borrador, se comprueban (otra llamada si queda cupo) y se sellan.
5. Si es un mensaje o un titular, el motor del núcleo 2 (`/empezar`) comprueba la afirmación en su fuente y se mezcla en el centro («no es así, es X»).

## Los hilos para seguir (`motor/hilos.js`)
- Salen de lo que acaba de devolver la IA y de quién eres: dónde vives (España por defecto), qué estudias (tu perfil) y tus otros temas.
- **Van en la misma llamada que crea la capa**: el prompt de `articular` lleva un anexo con las reglas de `hilos.prompt` y la IA devuelve la clave `hilos`. La app junta los de reglas y los de la IA (`afina`), tira lo genérico y lo político, y enseña cada hilo con su **porqué** («Porque vives en España…», «Porque estudias…», «Se cruza con tu tema…»).
- «Ponte a prueba» no gasta: te pregunta con lo tuyo y enciende las piezas que lo contestan.
- Cuando se acaban las opciones grabadas de un tema tuyo, salen los hilos de reglas (sin IA) para que siempre haya por dónde seguir.

## Enganches para los demás módulos
- `window.andalsoMotor.articular` (`cuerpo`, `lee`, `jsonTolerante`, `reconoce`): si no está, la app vuelve a su camino de dos llamadas (`mesa/escenario/motor.js`).
- `window.andalsoMotor.hilos` (`hilos`, `prompt`, `deIA`, `afina`): si no está, las opciones son las que trae la capa.
- El esquema de `articular` se guarda entero en cada capa (`capa.esquema`) y la forma del tema en `tema.formaLibre` (con `ver`: el escenario que propuso la IA, mapa, tiempo, constelación…). Es lo que necesita el visor de `mesa/escenario/esquema/` para «Ver como» cuando llegue.
- Los escenarios de antes (mapa, plan, campo, constelación, museo) siguen como estaban.

## Pruebas
- `node herramientas/pruebas/escenario16.js` (API simulada; respuestas de `herramientas/articular/simuladas.mjs`). Escritorio 1440×900 y móvil 390×844 táctil. Comprueba: el ejemplo nace con centro y 14 piezas; 5 ejemplos; ficha; **el ejemplo crece al tirar de un hilo grabado sin llamar a la IA**; las ideas clave encienden sus piezas; la pregunta enseña lo que se sabe; **traer algo grabado no llama a la IA**; la filosófica y el WhatsApp del euríbor nacen con su forma en 2 llamadas; **con el cupo justo, el esquema llega entero con 1**; los hilos llevan su porqué y se tira lo genérico. 0 errores de consola.
- Capturas en `docs/presentacion/capturas/escenario/`.
- IA real: `BUCLE_CODIGO=… node herramientas/bucle/escenario-real.js` (la app de verdad contra api.andalso.news; resultados en `docs/bucle/escenario/`).
