Estado: listo para que lo mire el coordinador (06-12, 00:50 UTC). Hecho:
- el visor del esquema (`mesa/escenario/esquema/`) es la representación central de cada hecho o pregunta, con el lenguaje de articula-a;
- la primera visita: cabecera grande arriba y el campo de traer a la vista;
- seis ejemplos que salen solo de `docs/contenido/` y crecen sin gastar;
- `motor/articular.js`, con los hilos de `motor/hilos.js` en la misma llamada;
- la franja «Sigue por aquí · pensado para ti»;
- las pruebas simuladas en verde (34 comprobaciones, 0 errores de consola en escritorio y móvil);
- la IA real con los seis casos de prueba y uno imprevisto, y el coste de Haiku frente a Sonnet.

Falta: lo que se apunta al final, en «Lo que queda».

# 16 · El escenario primero: traes algo y crece

Carril: experiencia e integración en `mesa/escenario/` (look «Noche»). Vara: `docs/equipo/CONCEPTO.md`.

## Lo que ve quien entra por primera vez
- **Arriba, grande:** «Trae algo que te interese y míralo crecer.» Debajo, en una línea: «Esto es **un ejemplo**. Toca una idea o tira de un hilo; luego trae lo tuyo abajo.» A la derecha, el perfil («Tú · ¿qué estudias? · España»).
- **En el centro, a todo el ancho:** el mapa de ideas del visor con «Constantinopla cayó el 29 de mayo de 1453».
  - Las piezas nacen, se comprueban y se sellan.
  - El centro es grande, con «Es así» y su fuente.
  - Alrededor van cinco anillos con nombre: de dónde viene, quién lo cuenta, lo que provocó, lo que vino después y lo que no se sabe.
  - Los nodos son tipográficos, sin caja.
- **Abajo a la izquierda:** «Tu esquema, visto como»: Mapa de ideas, Línea del tiempo, Causa y efecto, Mapa, Constelación y Ponte a prueba. Las vistas salen del visor.
- **Encima del campo:** la franja «Sigue por aquí · pensado para ti», con 3 hilos, cada uno con su porqué en mono («España · también pasó aquí», «Tu examen · 2.º de Bachillerato y PAU»…).
- **El campo para traer, protagonista**, y a su lado la línea discreta «Otros ejemplos»: la Biblioteca de Alejandría, ¿tenemos libre albedrío?, Roma y Bizancio, el Guernica y ¿puede una IA entender?
- **Solo contenido verificado:** los seis temas salen tal cual de `docs/contenido/`, que la app lee con un adaptador (`deContenido`). Se quitaron `mesa/escenario/ejemplos/constantinopla.json` y `alejandria.json`, que eran contenido anterior a la verificación. El café ya no sale en la primera visita.
- Cada opción de un ejemplo trae ya grabado lo que añade. Al tocarla, el tema crece con la misma coreografía, **sin IA y sin gastar**.
- «Las ideas clave» (para quien estudia) enciende las piezas que sostienen cada idea.

## El cupo no corta el primer tema (16d-MERCADO)
- Los ejemplos y sus opciones: 0 operaciones.
- Si lo que traes ya está grabado (por ejemplo, «¿Por qué cayó Constantinopla en 1453?»), se abre como tema tuyo sin gastar: «Esto ya lo teníamos comprobado: no gasta ninguna de tus preguntas».
- Lo nuevo: **una operación deja el esquema entero**. La comprobación es otra, y solo si queda cupo: la app lo mira en `/yo`, que no gasta. Si no queda, el esquema llega entero con sus marcas.
- Propuesta para tecnología, porque no toco `proxy/`: que la primera operación de `/` de una cuenta nueva no cuente, o una ruta `/articular` que cuente como una.

## Cómo nace lo tuyo
1. Lo traes con un gesto: escribirlo, pegarlo en cualquier sitio o soltarlo encima.
2. La app lo reconoce sin IA (`reconoce`).
3. Una llamada a `articular` (Haiku) devuelve el esquema y los hilos. La forma la elige la IA para esa entrada; si no dice qué es, vale lo que reconoció la app.
4. El esquema se pinta en el visor (`Esquema.montar`).
   - **Siempre se abre en el Mapa de ideas.** La vista propia del tema (tiempo, causa, constelación…) queda a un toque, abajo.
   - Lo que crece después nace por fuera con `poner`.
5. Si es un mensaje o un titular, `/empezar` comprueba la afirmación en su fuente.
- Con el visor, «Pon lo tuyo» y «Relaciona dos» se hacen en el propio esquema: doble clic y arrastrar desde una idea. Por eso salen de la barra.

## Los hilos (`motor/hilos.js`)
- **Van en la misma llamada que crea la capa:** el prompt de `articular` lleva el anexo de `hilos.prompt`.
- Las opciones `sigue` del motor **se funden** con ellos y no se suman. `afina` tira lo genérico y lo que se inventa un tema que no tienes, y deja 3.
- Cada hilo enseña su porqué corto en mono. El porqué entero va en el `title`.
- «Ponte a prueba» abre el modo prueba del visor y no gasta.

## IA real (06-12, carril de evaluación, 19 llamadas de 25)
La invitación de `.bucle` está en pausa para el uso web. Va por el carril de evaluación: sin origen y con `Authorization: Bearer`. Resultados en `docs/bucle/escenario/` y capturas vueltas a pintar sin red en `*-ver.png`.

| Caso | Forma | Piezas | USD (esquema + comprobación) |
|---|---|---|---|
| Noticia (WhatsApp del euríbor) | Una noticia | 12 | 0,034 + 0,054 (+ `/empezar`) |
| Hecho (Granada, 1492) + un hilo | Un hecho histórico | 18 | 0,097 + 0,098 |
| Filosófica (Descartes) | Una pregunta filosófica | 12 | 0,089 |
| Geopolítica (Taiwán) | Mapa de ideas (la IA no dio tipo) | 10 | 0,099 |
| Sentencia (estado de alarma) | Una decisión | 10 | 0,105 |
| IA y trabajo | Una pregunta sobre la IA | 11 | 0,105 |
| Imprevisto («¿Por qué el cielo es azul?») | Fenómeno físico (tipo libre) | 12 | 0,091 |

- **Haiku frente a Sonnet,** con la misma entrada (Granada):
  - Haiku: 0,039 USD y 31 s.
  - Sonnet: 0,144 USD y 44 s (3,7 veces más), con 10 ideas frente a 9.
  - Se queda Haiku.
- Un tema nuevo con comprobación cuesta unos 0,09–0,10 USD, y cada hilo, lo mismo.

## Pruebas
- `node herramientas/pruebas/escenario16.js`: API simulada, escritorio 1440×900 y móvil 390×844 táctil, 34 comprobaciones, 0 errores. Capturas 01–12.
- `node herramientas/pruebas/escenario16-capturas.js`: primera visita, un hecho (Constantinopla), una pregunta (Alejandría) y algo imprevisto (el cielo). Capturas 20–23 en `docs/presentacion/capturas/escenario/`.
- `herramientas/bucle/escenario-real.js` (IA real) y `escenario-ver.js` (volver a pintar sin red); `articular-modelo.mjs` (Haiku o Sonnet).

## Lo que queda
- **Visor** (lo lleva su agente):
  - los rótulos de anillo no entran en su encuadre, y el de abajo puede rozar la franja;
  - con títulos largos de la IA y más de unas 16 ideas, el mapa de ideas se sale por arriba y por los lados (Granada con un hilo, la IA y el trabajo);
  - en «Causa y efecto», algunas columnas se quedan sin rótulo (el cielo).
- **Motor:** los títulos de idea que devuelve Haiku son frases largas. Además, la IA escribe «Se cruza con tu tema…» sin que haya otros temas (lo tira `hilos.js`, y a veces solo quedan 2 hilos).
- **Para andalso.news:**
  - unir la rama a `main`;
  - que Pages sirva `docs/contenido/`, porque la app lo lee de `../../docs/contenido/`;
  - `sw.js` sube a v56 con estos cambios.
