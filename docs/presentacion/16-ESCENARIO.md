Estado: pasada 3 lista para que la mire el coordinador (06-12). Encima de la pasada 2:
- al volver, «La última vez tiraste de «…» y añadiste N ideas. ¿Te acuerdas?», con «Repásalas» y el siguiente hilo;
- el aviso y el subtítulo nombran el hilo que tocaste, y el nombre corto de un ejemplo («el guernica») abre ese ejemplo;
- la semilla sin cuenta trae la primera frase de Wikipedia y, si hay parecido, «Se parece a…»;
- el perfil: los tres botones cambian algo a la vista, y «dónde vives» tiene un selector propio;
- tres ejemplos de Historia de España;
- traer sin cuenta ya no borra el tema anterior, «Tus temas» lleva títulos, más esquema en el móvil, etiquetas de hilos sin repetir y la nota de la pregunta abierta se queda;
- `sw.js` en v59;
- pruebas en verde: `escenario16.js` y `escenario17-capturas.js` (34 y 245 comprobaciones, 0 errores).

Pasada 2 (06-12, 01:30 UTC). Hecho:
- cada tema abre en su forma y nace con la transformación;
- al tirar de un hilo, la pregunta se vuelve nodo, lo nuevo nace con halo y la cámara va a ello;
- traer sin muro: nace la semilla y después aparece «para que crezca, entra»;
- el perfil a la vista, en una línea, y los hilos de `motor/hilos.js` cambian al momento;
- el móvil: cabecera que se pliega, esquema de más de 420 px, ficha a pantalla completa;
- lo hecho en los ejemplos se guarda («Te dejaste a medias…»);
- nada se queda colgado al cambiar de vista;
- `sw.js` en v57;
- pruebas en verde: `escenario16.js` y `escenario17-capturas.js` (64 comprobaciones, 0 errores).

Falta: lo que se apunta en «Lo que queda» de la pasada 2, y lo de abajo que siga abierto.

## Pasada 3 (06-12)

Responde a `docs/equipo/criticas/pasada2-creativo.md` (preguntas 4 y 7) y a `pasada2-estudiante.md`. Solo se han tocado `mesa/escenario/app.js`, `index.html` y `sw.js`. El visor, los hilos y articular se usan por su API. No se ha hecho ninguna llamada de IA.

**Volver (pregunta 7)**
- Al tirar de un hilo de un ejemplo se guarda `t.ultima`: el hilo tal como lo tocaste, las ideas que añadió y cuándo.
- Al volver, la cabecera dice «La última vez tiraste de «…» y añadiste 3 ideas. ¿Te acuerdas?». Debajo hay dos botones:
  - «Repásalas (3 huecos)» lanza «Ponte a prueba».
  - «O sigue: «…»» lleva al siguiente hilo que te espera.
- Si no añadiste nada, no lo dice: se queda «Lo dejaste así» o la línea de siempre.
- «Te dejaste a medias» ya no sale. En «Te espera», la fila dice «¿te acuerdas? 3 ideas».
- **Falta en el visor:** su `prueba()` no acepta qué piezas. La app ya llama a `prueba(true, {ids})` con las piezas añadidas y antes las encuadra, pero hasta que el visor filtre, los huecos salen de todo el esquema.

**Confianza**
- `creceGrabado` recibe el hilo tal como se tocó: el aviso «+3 · de tu pregunta «…»», el subtítulo «Ha crecido con «…»» y `t.ultima` lo nombran.
- `ejemploPara(q)` compara sin tildes, mayúsculas ni artículos. Si todo lo escrito está en el nombre de un ejemplo, abre ese ejemplo: «el guernica», «EL GUÉRNICA», «la biblioteca de alejandria», «la desamortizacion de mendizabal».
- Con cualquier otra palabra («¿Por qué cayó Constantinopla en 1453?») sigue siendo tu pregunta, y se abre lo grabado como tema tuyo.

**Semilla sin cuenta con Wikipedia**
- Pide a es.wikipedia.org, desde el navegador, sin IA y sin clave, dos cosas: `list=search` (1 resultado) y después `rest_v1/page/summary`. Si el resumen falla, usa `A.wikipedia()` de `motor/articular.js`.
- Solo se manda lo escrito si tiene 120 caracteres o menos y no lleva enlace ni «@».
- Se descarta si es una página de desambiguación, si el título y la frase no comparten ninguna palabra con lo escrito o si el enlace no es de es.wikipedia.org.
- Se enseña la primera frase del resumen, con «Wikipedia · <artículo> ↗».
- «Se parece a <ejemplo> →» aparece cuando comparte palabras o época (±60 años): por ejemplo, la toma de Granada se parece a Constantinopla, 1453. Si no hay parecido, no aparece nada.
- Si Wikipedia no da nada, se queda la semilla honesta.
- Sin «?» ni interrogativo, la semilla no se decide por pregunta: es «Un tema», con los apartados de un hecho (de dónde viene, quién lo cuenta, qué provocó).

**Perfil**
- «Bachillerato» ya no supone el curso.
- «Universidad» pide qué estudias en un campo corto, y los hilos cambian al decirlo.
- «Curiosidad» trae el hilo de asombro de `motor/hilos.js`. Para eso se le pasa el tema sin `grabado`, porque en los ejemplos solo da opciones grabadas.
- Los hilos que cambian brillan 0,7 s.
- «¿dónde?» es un selector propio, sin `prompt()`. Lleva una lista corta (España y sus ciudades, las comunidades y América) y un campo para escribir. Una ciudad española cuenta como España para los hilos.

**De la estudiante**
- La etiqueta del hilo ya no empieza por «º de Bachillerato»: al buscar el punto se salta «2.º». Las etiquetas largas se cortan por una coma, una «y» o un «que» antes de recurrir a «…».
- La transformación automática se explica: «Visto como línea del tiempo, porque esto va de fechas. Puedes volver al mapa de ideas…».
  - No tapa nunca el esquema. En el escritorio es texto pequeño en la fila de «Ver como», a la derecha de «Ponte a prueba». En el móvil ocupa el subtítulo de la cabecera.
  - Dura 5 s y se desvanece.
- Debajo del titular hay una línea que dice qué hace: «Pega un hecho, una pregunta o lo que estés estudiando, y lo convertimos en un esquema de ideas relacionadas, cada una con su fuente.»
- **El toque que abría otra idea** («Un sultán…» abría «Saqueo…»): no era el plegado de la cabecera, sino un *toque fantasma*.
  - El visor abre la ficha en `pointerup`. El `click` que el navegador manda justo después cae dentro de la ficha recién abierta, en un botón de «Se une con».
  - La app ahora descarta ese `click` si el `pointerup` fue en el lienzo hace menos de 0,5 s.
  - El plegado de la cabecera se hace 450 ms después del toque, no en `pointerdown`.
- Al tirar de un hilo, si alguna idea nueva queda fuera de la vista, el aviso trae «+2 más abajo →», que lleva a cada una.
- Nada supone el curso ni la PAU si no lo has dicho:
  - la etiqueta de reserva de lo grabado es «Para estudiarlo»;
  - el ejemplo del campo del perfil es «Historia, Derecho, por curiosidad…»;
  - lo tuyo lo dice `motor/hilos.js`.
- El visor vuelve a montarse en una sola hoja, porque su `destruye()` ya limpia bien.
- En el móvil, con la cabecera plegada, el esquema pasa de 500 px de alto (hay una comprobación).

**Ejemplos de Historia de España** (`docs/contenido/`)
- Son tres: desamortización de Mendizábal (línea del tiempo), desastre del 98 (causa y efecto) y Constitución de 1978 (línea del tiempo).
- Se leen `clase: "tema de estudio"`:
  - el centro dice «Un tema»;
  - no lleva sello «Es así»;
  - al visor se le pasa `tipo: 'tema'`.
- Con el perfil de Bachillerato o de universidad, los «Otros ejemplos» empiezan por estos tres.

**La pregunta como nodo**
- Se pasa siempre en `poner(…, {pregunta})`.
- Se pinta en la línea del tiempo (Constantinopla).
- En «Posturas» (libre albedrío, forma `constelacion`) también, después de tirar de un hilo. Las dos cosas tienen comprobación.

**Pulido antes de publicar** (`docs/equipo/criticas/pasada3-creativo.md`)
- **«Repásalas» siempre con los huecos de lo último.**
  - Espera a que el visor esté montado y quieto: las piezas existen y no se mueven entre dos lecturas.
  - Lanza `prueba(true, {ids})` y comprueba que los huecos son esas piezas. Si no lo son, sale de la prueba y lo intenta otra vez.
  - Se ha repetido 5 veces seguidas recargando y pulsando a 0, 250, 700, 1500 y 3000 ms: siempre 3 de 3, en escritorio y en móvil. Captura 45 rehecha.
- **«con tu cuenta» sale una sola vez.**
  - En escritorio va en la cabecera de la franja; cada hilo que la pide lleva solo un punto verde.
  - En el móvil, donde esa cabecera no se ve, va en el primer hilo que la pide.
- **«Visto como…»** no sale ni asoma mientras esté «Para que crezca, entra». Al quitar el visor se apaga.
- **Móvil, franja de hilos:** el primer hilo va entero a la vista; después «Las ideas clave» y el resto, que se desliza con el degradado.
- **La semilla:** en el móvil ocupa el ancho útil (16 px de margen). La etiqueta del centro va en Instrument Sans de 14 px, sin mayúsculas, como en el visor.
- **Choque de nombres:** el visor marcaba su hoja con la clase `barra`, que en `andalso.css` es la barra superior de la web. Ahora el visor la llama `con-barra`, y la app ya no la renombra.
- **Hilos escritos a mano:** al arrancar se lee `../../docs/contenido/hilos.json` y se pasa a `hilos.ponEjemplos()`; después se repintan las puertas. Si el archivo no llega, se sigue con el respaldo, sin errores. Hay una comprobación de que los dos primeros hilos de cada ejemplo salen de `hilos.json`.

**Críticas de la pasada 3** (`docs/equipo/criticas/pasada3-estudiante.md` con su anexo y `pasada3-diseno.md`)
- **Traer sin cuenta ya no borra nada.** Cada cosa que traes es un tema propio y se queda en «Tus temas». Solo se sustituye una semilla vacía con el mismo texto, para no duplicarla. Antes, Westfalia borraba Madoz.
- **«Tus temas» lleva el título.** Si el tema no tiene título, sale el texto de la semilla, acortado a 60 caracteres; ya no sale «Tu tema · hecho». Lo mismo en «Te espera», en el mapa de tus temas y en «Borrar…».
- **Una semilla antigua, al entrar:** tiene un botón «Que crezca» que la hace crecer con tu cuenta.
- **Móvil, más esquema al entrar:**
  - el titular va en una línea;
  - el subtítulo, en dos, con un texto más corto;
  - el perfil y la vuelta van en filas finas que se deslizan.
  - Resultado: el esquema empieza a 183 px (antes, 249) y se ven entre 458 y 477 px hasta los hilos según el ejemplo (antes, 392). Hay una comprobación para cada ejemplo.
  - Plegada, la cabecera deja el esquema en 122 px y se ven unos 520.
  - La franja de vistas (46 px, botones de 44 px para el dedo) es del visor y no se ha tocado.
- **Las etiquetas de los hilos no se repiten.** Si los porqués empiezan igual («Te falta…» en los tres), la etiqueta dice el tipo de hilo:
  - «Para entenderlo», «Lo que vino después», «La otra postura», «Lo que no se sabe», «Para comprobarlo», «Para compararlo»;
  - «Desde Valencia» si has dicho dónde vives.
  - Si dos hilos son del mismo tipo, el segundo dice lo que sigue a «Te falta» («La segunda gran venta», «El desenlace»).
- **La nota de la pregunta abierta se queda en el tema.** Al pulsar «Guárdalo en tu nota», la app la guarda al momento (`t.esq.notas`) y marca el tema como tocado. Sigue ahí al recargar y al volver desde otro ejemplo.
- **«Visto como…» en el móvil** dice «El mapa de ideas sigue en las vistas», para caber en las dos líneas del subtítulo.

**Pruebas y capturas**
- `escenario17-capturas.js` tiene comprobaciones nuevas para todo lo de arriba, con Wikipedia simulada.
- Capturas nuevas:
  - 45 (repasar);
  - 46 (universidad);
  - 47 (el guernica);
  - 48 y 49 (Wikipedia y «Se parece a»);
  - 50 (la pregunta en posturas);
  - 51 («+2 más abajo»);
  - 52 (dónde);
  - 53 (el toque);
  - 54 (Un tema);
  - 55–57 (los tres ejemplos nuevos);
  - 58 (tus temas, con sus títulos).

## Pasada 2 (encargo 17, 06-12)

Responde a las tres críticas de la pasada 1 (`docs/equipo/criticas/pasada1-*.md`). Solo `mesa/escenario/index.html`, `app.js` y `sw.js`; el visor y los hilos se usan por su API.

1. **Cada tema en su forma.** Los ejemplos abren en la `visualizacion` de `docs/contenido/`: Constantinopla, Alejandría y el Guernica en «Línea del tiempo», Roma y Bizancio en «Causa y efecto», el libre albedrío y la IA en «Posturas». Lo tuyo abre en la forma que eligió articular (`escenario.principal`). La primera vez nace como mapa de ideas y a los 1,6 s se transforma; después abre en la forma en que lo dejaste. Una pregunta filosófica o sobre la IA nunca dice «Es así» en el centro: se trata como pregunta y, si viniera comprobada, como «se discute».
2. **Ver crecer.** Al tirar de un hilo, la ficha nueva se pone con `poner({q, ideas, relaciones})`: la pregunta se vuelve nodo, lo nuevo nace con halo y la cámara va a ello (lo hace el visor v2; si no estuviera, la app llama a `enfoca` y `halo` cuando existan). Un rótulo dice «+3 · de tu pregunta «…»». Al pasar a la API v2, cada visor se monta en su propia hoja: si se rehace, la vieja se destruye después, porque los temporizadores del visor anterior daban tres errores de consola.
3. **Traer sin muro.** Si lo que traes coincide con algo grabado, se abre eso. Si no, nace la semilla con tu texto («Tu semilla · aún sin crecer») y después aparece «Para que crezca, entra», con Entrar, Crear cuenta y Ahora no. Lo escrito no se borra nunca:
   - el campo solo se vacía si lo que escribiste ha pasado a la semilla;
   - la semilla se guarda y sigue ahí al volver;
   - al entrar, crece esa misma semilla.
   Un hilo de ejemplo que no estaba grabado dice «· con tu cuenta» y, al entrar, se pregunta en ese mismo tema.
4. **Perfil a la vista.** Una línea: «¿Tú? Estudio Bachillerato · Estudio en la universidad · Por curiosidad · Vivo en [España ▾]». En el escritorio va arriba a la derecha; en el móvil, en la cabecera, con rótulos cortos. Cambiarlo rehace los hilos delante de ti, con una animación. Sin decir dónde vives, el país va vacío (`perfilH`), y la app no escribe «Porque vives en». Las puertas de lo grabado salen de `H.puertas(t, perfilH(t), historialDe(t))` en cada `pintaPuertas`, con su índice `grabada`, para que crezcan sin IA. Hay respaldo si falta el motor, y dos rótulos iguales no se repiten.
5. **Móvil.** Título de 22 px y subtítulo corto. Al tocar el esquema, la cabecera se pliega a la fila del logotipo y a una línea de título, que se despliega al tocarla. El esquema mide unos 480 px a 390×844. La ficha de una idea va a pantalla completa. «Ponte a prueba» queda fijo a la derecha de la fila de vistas. «Las ideas clave» va el primero del carrusel, y los hilos llevan un degradado de 24 px.
6. **Se guarda lo hecho en los ejemplos.** Lo que tocas se guarda en el navegador: la forma, lo que mueves y lo que crece. Al volver se abre donde lo dejaste, con «Te dejaste a medias: «…»», y aparece también en «Te espera». En la misma visita, el subtítulo dice «Ha crecido con «…»».
7. **Nada colgado.** Al entrar en «Ponte a prueba» se cierran las fichas y se apartan los hilos, los ejemplos y las herramientas. En el móvil se apartan también el título y el perfil. Al salir, se quita el cartel de la prueba. Al cambiar de vista se cierra el panel de ideas clave. Las ideas clave se encienden en el propio esquema: la cámara va a ellas, sin el halo de «nuevo», y lo demás se apaga.

**Visor v2 enchufado (06-12, después).**
- El visor se monta con `{forma: <la del tema>, desde: 'ideas'}` y él hace la transformación; se quitó el temporizador propio de 1,6 s.
- Los hilos entran con `poner(hilo, {pregunta: q, enfoca: true, halo: true})`.
- El evento `prueba` aparta la franja, los ejemplos y las herramientas.
- El evento `ficha`, en el móvil, esconde la cabecera y el pie fijos (`body.con-ficha`).
- Posturas recibe `ejes` y `eje`. En el libre albedrío salen de `esquema/ejemplos/ejes-albedrio.json`, porque `docs/contenido` aún no los trae. En lo tuyo, de articular.
- El aviso «+3 · de tu pregunta» va abajo, junto a los hilos, y no tapa la cabecera.
- Los rótulos de los hilos van en Instrument Sans, en minúscula y con color por tipo:
  - ámbar: acercar;
  - verde: estudiar y ponte a prueba;
  - azul: lo que se te escapa y después;
  - violeta: la otra postura y cruzar.
- `formaDeEsquema` mira primero `es.centro.forma` (hecho | sabe | posturas): «posturas» se pinta siempre como discutido y «sabe» va sin sello. Lo grabado conserva la regla anterior.

**Diseño (crítica de diseño, punto 1).**
- Las vistas, «Ponte a prueba» y el zoom van en una sola fila de 40 px al pie, y el zoom va sin borde.
- `#visorE` llega hasta `calc(var(--pie) + 24px)`.
- El título ocupa hasta dos líneas, con `text-wrap:balance` y `clamp(20px,1.8vw,26px)`. El subtítulo ocupa dos líneas de 70ch, sin puntos suspensivos.
- «otros ejemplos» y «tu esquema, visto como» van en Instrument Sans y en minúscula.

**Los cuatro perfiles** (Constantinopla y libre albedrío, sin API; el primero de cada fila crece sin IA):

| Perfil | Constantinopla | Libre albedrío |
|---|---|---|
| vacío | Te falta quién estaba dentro · Te falta lo que vino después · Te falta por qué esta fecha es una frontera | Te falta la diferencia de fondo · Te falta que no es nuevo · Te falta la versión de Ortega |
| Buenos Aires · Derecho | Vives en Buenos Aires (1492 y Colón) · Estudias Derecho (con tu cuenta) · Te falta quién estaba dentro | Estudias Derecho (castigar) · Te falta la diferencia de fondo · Te falta que no es nuevo |
| Valencia · 2.º de Bachillerato | Vives en Valencia (Corona de Aragón) · Estudias 2.º de Bachillerato (1453 o 1492) · 1492 | Estudias 2.º de Bachillerato (Hume y Kant) · Vives en Valencia (Molina contra Báñez) · Ortega |
| por curiosidad, sin lugar | igual que vacío | igual que vacío |

**IA real.** Se hicieron 4 llamadas de 5, por el carril de evaluación (`escenario-real.js filosofica --crece`):
- Descartes abre en «Posturas», con 19 piezas y un hilo crecido;
- son 4 llamadas, unos 30 s cada una, y 0,178 USD en total.

La IA se inventó un perfil («Porque estudias Historia y Filosofía») y `hilos.js` lo tiró con razón, así que solo quedaba un hilo. Ahora:
- si el perfil está vacío, el anexo del prompt prohíbe «Porque estudias» y «Porque vives en»;
- se normalizan tipos mal escritos («escape»);
- si las reglas dejan menos de tres hilos, se completan con las opciones del motor.

**Capturas** 30–44 en `docs/presentacion/capturas/escenario/` (escritorio y móvil):
- 30, primera visita;
- 31 y 32, tirar de un hilo, antes y después;
- 33, al volver;
- 34, ideas clave;
- 35, prueba;
- 36 a 41, cada ejemplo en su forma;
- 42 y 43, traer sin cuenta;
- 44, el perfil cambiando los hilos.

Se generan con `node herramientas/pruebas/escenario17-capturas.js`, que comprueba además cada punto.

**Lo que queda (pasada 2).**
- **Visor:**
  - `destruye()` sigue sin limpiar el temporizador del `ResizeObserver` (`tRs`) en la v2; la app lo esquiva montando cada visor en su propia hoja y destruyendo la vieja después;
  - la línea del tiempo deja vacía la parte de abajo del alto disponible (Constantinopla: el eje queda arriba y «Sin fecha» abajo a la izquierda);
  - la pregunta-nodo de un hilo no se rehace al volver, porque `normaliza` no lee `capas[k].q`; la app ya se lo pasa;
  - con muchas ideas de la IA, «Posturas» se sale por arriba y por la fila de vistas (Descartes, captura `docs/bucle/escenario/filosofica-crece-escritorio.png`).
- **Hilos:**
  - «por curiosidad» da lo mismo que el perfil vacío;
  - en un tema que no es de los dominios, con el perfil vacío, las reglas solo dan «Ponte a prueba».
- La línea del perfil solo distingue tres niveles. Lo que estudias exactamente (Derecho…) sigue en «Tu perfil», en el menú.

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
  - `sw.js` sube a v58 con estos cambios.
