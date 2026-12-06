Estado: novena pasada hecha (06-12-2026; ver «Novena pasada», «Octava pasada», «Séptima pasada» y «Sexta pasada» abajo, y antes «Tercera», «Cuarta» y «Quinta pasada»). Segunda pasada: Hecho: los 10 arreglos de diseño de `docs/equipo/criticas/pasada1-diseno.md` (nombres de anillo pegados a su grupo, ningún punto sin rótulo, sin «…», encuadre que cuenta los rótulos, 28 ideas sin salirse), «ver crecer» (`enfoca`, halo «nuevo», la pregunta como nodo), abrir en la forma del tema desde el mapa de ideas, la constelación de posturas con dos ejes y polos, y en el móvil el esquema como espina, ficha a pantalla completa y huecos a la vista; API v2 abajo; `herramientas/pruebas/esquema.js` en verde en escritorio y móvil, sin errores de consola. Falta: que la app use la API v2 (abrir con `desde:'ideas'`, `ejes`/`eje` desde el motor, esconder su franja con el evento `prueba`) y probar los gestos en un iPhone de verdad.

# 16g · El visor de esquemas: el mismo esquema, visto de varias formas

Un tema es un esquema: un centro (el hecho o la pregunta), ideas con su papel, su fecha, su lugar, su estado y su fuente, y relaciones con tipo y porqué. El visor pinta ese esquema en la forma que le va al tema y deja cambiar de forma con una transición en la que **las mismas ideas viajan** de un sitio a otro. Nada se dibuja dos veces: cada idea es el mismo nodo en todas las formas.

- Código: `mesa/escenario/esquema/esquema.js` y `esquema.css` (sin dependencias, sin CDN; fuentes de `fonts/`; contorno del mundo de `vendor/d3/countries-110m.json`, sin teselas).
- Página de prueba: `mesa/escenario/esquema/` (`?ej=c-1453`, `?f=tiempo`, `?d=ruta.json`, `?limpio=1`).
- Prueba: `python3 -m http.server 8767` y `node herramientas/pruebas/esquema.js` (con `NODE_PATH` apuntando a Playwright si hace falta). Capturas en `docs/presentacion/capturas/esquema/`.

## Las formas

| Forma | Qué enseña | Cuándo la elige el tema |
|---|---|---|
| **Mapa de ideas** (`ideas`) | La constelación de articula-a: el centro grande con su comprobación («Es así», «En disputa», «No se sabe», con la fuente); alrededor, cinco anillos con nombre (lo que lo explica, quién dice qué, lo que provocó, lo que vino después, lo que no se sabe; en una pregunta: en qué se apoya, las posturas, de qué depende…). Cada rótulo mira hacia fuera, así las líneas del centro no cruzan etiquetas. Lo que llega por un hilo o pones tú nace por fuera, junto a aquello con lo que se une. En el móvil: la ficha del centro arriba y los anillos como apuntes. | hechos, noticias y lo que no encaja en otra |
| **Línea del tiempo** (`tiempo`; «Épocas» si trae salas) | El eje comprimido donde no pasa nada (con cortes «//» y los años que se salta), carriles arriba y abajo con tallos, las épocas como salas de museo, «Sin fecha» aparte. Una pregunta sin fecha se pone a la entrada de la línea. En el móvil, el tiempo baja. | historia, museo, la vida de una obra |
| **Causa y efecto** (`causa`) | Columnas por el camino causal más largo hasta el centro y desde él, flechas de causa a efecto, la columna demasiado llena se parte por papel (las posturas, junto a la pregunta), «al margen» lo que no es cadena. | ciencia, economía, decisiones, «¿por qué…?» |
| **Mapa** (`mapa`) | Contorno propio, retícula, escala que sigue al zoom, varias ideas en el mismo sitio en corro, rutas por días en un viaje, «Sin lugar» aparte a distancia fija. Si los lugares vienen solo con nombre, un nomenclátor pequeño (`Esquema.LUGARES`) les pone coordenadas. | viajes, lugares, rutas |
| **Constelación** (`constelacion`; «Posturas» si hay posturas o ejes) | Con posturas, un plano con dos ejes y sus polos: cada postura, argumento o experimento cae donde le toca (coordenadas dadas con `eje`, o calculadas). Sin posturas, las ideas brillan alrededor del centro; las contradicciones, a trazos. | filosofía, debates, la IA |
| **Actores** (`actores`) | Quién está en juego y qué quiere, en dos órbitas. | geopolítica |
| **Campo** (`campo`) | El once sobre el césped (medidas y 4-3-3 de `app.js`), banquillo y «fuera del campo». | fútbol |
| **Ponte a prueba** | Deja huecos en la forma que estés viendo; tocas una pieza y su sitio (o la arrastras). Lo que fallas vuelve antes en la siguiente ronda. | en todas |

La forma la elige el tema: el campo `visualizacion`, `forma` o `escenario` (también `escenario.principal` del motor y el texto libre de `docs/contenido/`, del que toma la primera forma que nombra y que los datos pueden pintar). La persona cambia cuando quiere; solo salen las formas que los datos permiten (`formasDe`).

## Lo que la persona hace

Tocar una idea abre su ficha (texto, matiz, cita, estado, leyenda, todas sus fuentes, con qué se une y por qué); escribir una nota la pone en verde en el esquema; arrastrar mueve (y se recuerda por forma, con «Reordenar» para volver); unir dos dibujando desde el asa (o con toque largo en el móvil) y luego decir qué relación es y por qué; doble toque o toque largo en el vacío pone una idea suya. Zoom con rueda, trackpad, pellizco (también en Safari) y botones. Con `prefers-reduced-motion` no hay animaciones.

Legibilidad sin zoom: títulos de idea a 15,5 px (15 en el móvil), lo secundario a 12 px como mínimo, el centro a 34 px en el mapa de ideas. Ninguna línea secundaria pasa por encima de un rótulo: la que lo cruza se esconde y vuelve al tocar su idea.

## API

```js
const visor = Esquema.montar(el, esquema, opciones);   // alias: Esquema.crea
```

`esquema` puede ser cualquiera de estos (los normaliza `Esquema.normaliza`):

1. **Contenido verificado** de `docs/contenido/*.json`: `{id, tipo, entrada, centro:{texto, estado, nota, fuentes}, piezas:[{id, papel, titulo, texto, fecha, lugar, estado, nota, leyenda, fuentes}], relaciones:[{de, a, tipo, porque}], opciones:[{texto, anade, relaciones}], visualizacion}`. La entrada es el título del centro; su fecha y su lugar salen de la frase si es un hecho; las `opciones` son los hilos.
2. **Salida de `motor/articular.js`** (`A.lee(...)` o `articula(...)`): `{tipo, titulo, subtitulo, centro:{n, sabe, nosabe, estado, quien, fuente, fecha}, papeles:[{id, nombre}], ideas:[{id, papel, n, d, quien, fecha, fuente, estado, lugar:{n,lat,lon}, dia, orden, sala, campo:{x,y}, cita}], relaciones, escenario:{principal, otras, salas}, sigue}`. Los nombres de `papeles` se usan como nombres de anillo; las `salas` son las épocas; `sigue` queda en `visor.esquema().sigue`. También vale su `aCapa(...)`.
3. **Tema de escenario** de `mesa/escenario/` (`capas[].elementos` con `lado, n, a, t, d, lat, lon, px, py, dorsal, marca`, `rutas`, `mios`, `lazos`).
4. **Formato propio**: `{titulo, sub, visualizacion, centro:{titulo, fecha, lugar, estado, fuente}, ideas:[{id, papel, titulo, texto, fecha, lugar:{n,lat,lon}, estado, fuente}], relaciones:[{a, b, tipo, porque}], hilos:[{q, ideas, relaciones}], epocas:[{n, desde, hasta}]}`.

Fechas que entiende: `1453`, `1453-05-29`, `29-05-1453`, `05-1453`, `1460-1461`, `145 a. C.`, `siglo III a. C.`, `siglos I-III`, `después de 976`, `66 millones de años`. Estados: comprobado o confirmado, matizado, en disputa o se discute, no se sabe, a medias, opinión, sin confirmar, especulativo, previsto, leyenda.

**Opciones**

| Opción | Qué hace |
|---|---|
| `forma` | forma con la que abre (si no, la del tema) |
| `estado` | lo tuyo guardado, tal como lo da `visor.estado()` |
| `margen: {t, r, b, l}` | píxeles que tapa la interfaz de alrededor (el encuadre los respeta) |
| `barra: false` | sin la barra «Ver como» (la pone la app) |
| `quieto: true` | sin animaciones (por defecto, según `prefers-reduced-motion`) |
| `mundo` | otra ruta al topojson del mundo |
| `onTocar, onMover, onUnir, onRelacion, onNota, onNueva, onForma, onCambio` | eventos (ver abajo) |

**Métodos**

| Método | Qué hace |
|---|---|
| `verComo(forma)` | cambia de forma con transición; acepta también `museo`, `filosofia`, `geopolitica`, `viaje`…; sin argumento devuelve la actual |
| `poner(ideas, relaciones?)` | ideas nuevas que **nacen con animación** junto a aquello con lo que se unen. Acepta una lista de ideas, un hilo `{q, ideas, relaciones}`, una opción de `docs/contenido` `{texto, anade, relaciones}` o la salida del motor con `previo` `{ideas, relaciones}`. Devuelve los ids nuevos |
| `on(evento, fn)` | se suscribe; devuelve la función para darse de baja |
| `formas()`, `suya()` | formas posibles con estos datos y la que le va al tema |
| `abre(id)`, `cierra()`, `encuadra()` | ficha de una idea, cerrarla, volver a encuadrar |
| `prueba(true/false)` | entra o sale de «Ponte a prueba» |
| `estado()` | `{pos, notas, mias, lazos}`: lo tuyo, para guardarlo |
| `esquema()`, `hilos()` | el esquema normalizado y sus hilos |
| `destruye()` | lo quita todo |
| `anade(hilo)`, `forma(f)` | nombres antiguos de `poner` y `verComo` (se mantienen) |

**Eventos** (`visor.on(nombre, fn)` u `opciones.onNombre`)

| Evento | Datos |
|---|---|
| `tocar` | la idea (`{id, titulo, papel, fecha, lugar, estado, fuentes…}`) |
| `mover` | `{id, forma, x, y}` al soltar |
| `unir` | `{a, b, tipo:'tuya', porque:''}` al unir dos dibujando |
| `relacion` | `{a, b, tipo, porque}` cuando la persona dice qué relación es |
| `nota` | `{id, texto, idea}` |
| `nueva` | `{id, titulo}`: una idea tuya |
| `forma` | la forma nueva |
| `cambio` | `estado()` tras cualquier cambio tuyo (para guardar) |

Teclado: 1-7 cambia de forma, `p` ponte a prueba, `Esc` cierra, `0` encuadra, `+`/`−` zoom.

**Cambios de API desde la primera entrega**: `Esquema.montar` (alias de `crea`), `visor.poner` (antes solo `anade`, que sigue), `visor.verComo` (antes `forma`, que sigue), `visor.on` y los eventos `tocar, mover, unir, relacion, nota, nueva, forma` (antes solo `onIdea`, `onForma` y `onCambio`; `onIdea` sigue). La pestaña «Ideas» se llama ahora «Mapa de ideas» y «Tiempo», «Línea del tiempo».

## API v2 (segunda pasada, 06-12-2026)

Todo lo anterior sigue funcionando igual; esto se añade.

**Abrir en la forma del tema, desde el esquema.** El tema se ve primero como mapa de ideas y, al momento, las mismas ideas viajan a la forma que le va (el mapa, la línea del tiempo…):

```js
const v = Esquema.montar(el, esquema, { forma: 'suya', desde: 'ideas' });   // 'suya' = la forma del tema
// opciones: espera (ms antes de transformarse; 1500 por defecto, 2200 con nace), nace: true (las ideas nacen una a una)
v.verComo('tiempo', { desde: 'ideas', espera: 800 });                        // lo mismo después de montar
```

**Ver crecer: `poner(x, opciones)`.** El segundo argumento puede ser la lista de relaciones (forma antigua) o unas opciones:

| Opción | Qué hace |
|---|---|
| `pregunta` | `false` para no poner la pregunta del hilo como nodo (por defecto, si el hilo trae `q`, la pregunta entra en el esquema en verde, Newsreader cursiva, y de ella cuelga lo que trajo) |
| `enfoca` | `false` para no mover la cámara; por defecto va a lo nuevo sin bajar de un zoom legible (en el mapa de ideas el zoom no cambia: si un lado necesita dos columnas, el bloque central se encoge hasta 0,74) |
| `halo` | `false` para no marcar lo nuevo; por defecto, halo verde y la etiqueta «nuevo» |
| `dura` | ms que dura el halo (9000 por defecto; se quita al tocar la idea) |
| `forma` | forma en la que enseñarlo (`'ideas'`, `'tiempo'`…); si no, la actual |
| `aviso` | `false` para no sacar el aviso «Hilo nuevo» (solo sale si no hay nodo de pregunta) |

La pregunta es una idea más: `id` = `'q-' + base36(hash(q))`, `papel:'pregunta'`, `pregunta:true`. Relaciones que crea: pregunta → idea nueva, tipo `trae` («trajo»), y idea de la que sale → pregunta, tipo `pregunta` («te llevó a preguntar»; sale de la idea más unida a lo nuevo o, si no, del centro). Si la misma pregunta vuelve, se reutiliza el nodo.

**`enfoca(ids, {halo, dura})`**: lleva la cámara a esas ideas (lo justo para que entren) y, con `halo:true`, las marca. Devuelve `false` si ninguna está a la vista en esta forma.

**`encuadra()`**: vuelve a encuadrar. El encuadre cuenta los rótulos de fondo (nombres de anillo, cabeceras, baldas, polos) y, si el contenido es más alto que la pantalla (móvil), lo alinea arriba.

**Evento `prueba`** (`true` al entrar en «Ponte a prueba», `false` al salir) y **evento `ficha`** (`true`/`false` al abrir y cerrar la ficha; en el móvil la ficha ocupa la pantalla con `position:fixed` y `z-index:60` dentro del visor: si la app tiene una cabecera fija por encima, que la esconda con este evento o con `.esq.con-ficha`). La app debería esconder su franja de «Sigue por aquí» mientras dura la prueba.

**Constelación de posturas con ejes** (para preguntas de ideas; la pestaña se llama «Posturas»). Con coordenadas dadas:

```js
{ ejes: { x: ['Todo está determinado', 'Hay algo libre'], y: ['Libertad y causas no casan', 'Libertad y causas casan'] },
  ideas: [{ id: 'compatibilismo', papel: 'posturas', titulo: 'La postura compatibilista', eje: [0.35, 0.82] }, …] }
```

`eje` = `[x, y]` entre −1 y 1, con `y` hacia arriba (en `docs/contenido`, el mismo campo `eje` en cada pieza y `ejes` en la raíz). Los polos se rotulan en Newsreader cursiva al final de cada eje. Sin coordenadas, se calculan: las dos posturas que se contradicen van a esquinas opuestas y las otras dos a las otras esquinas; los ejes son entonces las líneas entre posturas opuestas (sin polos con nombre, porque los extremos son las propias posturas), y cada argumento cae entre las posturas con las que se une (`contradice` aleja). Ejemplo con coordenadas: `mesa/escenario/esquema/ejemplos/ejes-albedrio.json` (propuesta para que `motor/articular.js` las pida; `?sinejes` lo quita para ver el cálculo).

**Interfaz.** En escritorio, la fila de abajo: formas a la izquierda, zoom a la derecha y la leyenda encima. El margen de abajo respeta esa fila (`margen.b` como mínimo la altura de la fila + 56, y 30 más con leyenda); con `barra:false` la app pone la suya. En el móvil, las pestañas van arriba con «Ponte a prueba» fijo a la derecha, el mapa de ideas es una espina (los anillos en orden, ideas a izquierda y derecha) y el banco de la prueba es una tira que se desliza: los huecos se eligen entre lo que se ve sin desplazarse.

**Lo que la app debería hacer con esto**: montar con `{forma:'suya', desde:'ideas'}`; pedir al motor `ejes` y `eje` en las preguntas de ideas; pasar la pregunta del hilo en `q` al hacer `poner`; esconder su franja con el evento `prueba` y su cabecera fija con `ficha` en el móvil.

## Tercera pasada (06-12-2026)

Con la app ya enchufada (`docs/presentacion/capturas/escenario/30–44`) y la crítica de la estudiante (`docs/equipo/criticas/pasada2-estudiante.md`):

- **`destruye()`** limpia todos los temporizadores (tamaño `tRs`, transformación `tDesde`, despeje, aviso, toque largo, halos), desconecta el `ResizeObserver` y deja de pintar lo que llegue tarde. La app ya puede reutilizar una sola hoja.
- **Línea del tiempo**: el eje va en el centro de la banda útil (`medioY`), con los rótulos repartidos arriba y abajo (3 o 4 niveles según el alto, más aire entre ellos). «Sin fecha» es una columna al final del eje, unida por un tramo discontinuo.
- **Causa y efecto** se lee como cadena: causas → lo que pasó → la pregunta o el hecho → lo que vino después. Las explicaciones sueltas entran con una llave y una flecha. Los matices cuelgan de la idea a la que matizan, y lo abierto cuelga del centro con una flecha discontinua. Los flujos que saltan columnas las rodean. Las cabeceras no se repiten («Las explicaciones», «Lo que pasó», «La pregunta»…).
- **Posturas en el móvil**: los polos van a los extremos del eje y nunca pisan una idea. Las ideas se colocan en el hueco libre más cercano (`coloca`), sin salirse de lo ancho. Ya están todas las posturas, también la compatibilista.
- **Ponte a prueba**: los huecos ya no enseñan fecha ni lugar, que delataban la pieza. «A la primera» cuenta piezas: si pones mal una pieza, falla esa pieza, no el hueco donde cayó. Antes, un fallo restaba dos y salía «1 de 3» con dos aciertos. Al final hay una **pregunta abierta tipo examen**, hecha con las piezas del esquema y sin IA: causas y consecuencia si es un hecho, dos posturas si es una pregunta con posturas, antes y después si es una línea del tiempo, y dos fuentes si es «quién lo cuenta». Escribes la respuesta y «Compara con el esquema» enseña qué piezas usas y cuáles te faltan (se encienden en el esquema). «Guárdalo en tu nota» la deja en la nota del centro.
- **Toque que abría otra idea** (móvil): era un clic fantasma. El clic que sigue al toque caía en la ficha a pantalla completa recién abierta, sobre un enlace de «Se une con». Ahora la ficha ignora los clics de los primeros 450 ms.

Capturas nuevas: `*-11-prueba-jugando.png`, `*-12-prueba-fin.png` (la pregunta abierta comparada), `*-17-tiempo-*.png`, `*-18-causa-roma.png`, `*-19-posturas.png`.

## Cuarta pasada (06-12-2026)

- **`prueba(true, {ids})`** (o `{solo}`): solo esas piezas se vuelven huecos, aunque sean una o dos. La cámara va a ellas y el banco dice «Repasa: ¿qué va en cada hueco?». Es lo que usa «Repásalas» en la app.
- **Un tema de estudio**: con `tipo:'tema'` o `clase:'tema de estudio'`, el centro dice «Un tema · 1836», sin el sello de «Es así», y la ficha dice «Un tema». La pregunta abierta del final pide «Desarrolla en tres líneas «…»: sus causas y sus consecuencias».
- **Sin cartel sobre los huecos**: «Ponte a prueba» ya no saca el aviso flotante. «Toca una pieza y luego su hueco, o arrástrala» va en la cabecera del banco hasta la primera pieza. En escritorio, el banco queda encima de la fila de mando, que antes tapaba (también «Ponte a prueba»).
- **Línea del tiempo más ancha que la pantalla**: primero prueba un nivel más de rótulos (hasta 5, si hay alto). Si aun así no cabe, el encuadre se va a la derecha para que «Sin fecha» se vea entera, sin perder el centro; lo más antiguo se recorre arrastrando.
- **El centro en el móvil**: ocupa el ancho útil (16 px de margen). Su etiqueta es la de la marca (Instrument Sans, sin mayúsculas) y la fecha sigue en mono.
- **Toque fantasma**: comprobado de nuevo en la app (Mapa de ideas, Línea del tiempo y al abrir): el toque abre la idea tocada.

Capturas nuevas: `*-20-tema-desamortizacion.png`, `*-21-repasalas.png`, `escritorio-22-tiempo-ancho-sinfecha.png`.

## Quinta pasada (06-12-2026)

Medido en la app (`mesa/escenario/`) con los nueve ejemplos, en cada forma y en escritorio y móvil, contra el área útil que devuelve `area()`. Lo que pedía la crítica de diseño de la tercera pasada:

- **Área útil estricta en posturas y constelación**: `separa` y `coloca` aceptan ahora un límite de alto además del de ancho, y el plano entero (ideas, polos y flechas) cabe a zoom 1. En el móvil, empieza arriba y de alto se recorre; nada se sale por los lados. Los ejes solo se dibujan si tienen nombre (unos ejes sin nombre no dicen nada).
- **Tiempo**: «Sin fecha» es una balda bajo el eje, en columnas, y no una columna más; el encuadre siempre dentro. El reparto prueba alturas de carril y huecos más estrechos hasta que cabe. En el móvil la línea empieza arriba.
- **Causa con 21 ideas**: las columnas se reparten el ancho de la pantalla (cada una mide lo que su rótulo más ancho, más el hueco de la flecha). El hueco entre ideas se estrecha hasta que cabeceras, cadena y «Al margen» caben de alto. Desde 16 ideas va en modo breve (sin fecha bajo el nombre, rótulos más estrechos). Cada cabecera tiene un nombre por nivel y nunca se repite: «De dónde viene», «Antes aún», «Más atrás»… y «Lo que provocó», «Lo que vino después»…; se mantienen «Las explicaciones», «Lo que pasó» y «Lo que sigue abierto» cuando la columna es eso. «Al margen» va 56 px bajo el rótulo más bajo de la cadena.
- **Flechas en codos**: tramos rectos con giros de 90° y radio 8, de 1,2 px, sin llaves. Los saltos de más de una columna van por un carril sobre las cabeceras, tenues (0,35), y se encienden con el foco. En el móvil solo se dibujan los saltos entre tramos seguidos; los demás, con el foco.
- **Mapa**: solo se ofrece con tres lugares distintos o más (la Constitución ya no lo ofrece). «Sin lugar» va en columnas que no pasan de la fila de mando. Las ideas de un mismo sitio forman un corro sin nadie arriba del todo, y cada rótulo mira hacia fuera.
- **Mapa de ideas con 21 ideas**: si un lado va en dos columnas y aún no cabe, los rótulos se estrechan (148 px) antes que salir del margen.
- **Ficha y bocadillos**: en escritorio, la ficha empieza donde empieza el área útil y no tapa la cabecera. Con la ficha abierta no hay bocadillos de porqué. Al pasar por encima salen solo los de esa idea, en Instrument Sans 13 px, y nunca dos encima uno de otro.
- **Fuera lo que huele a plantilla**: sin estrellas ni órbitas de fondo.
- **La comparación de la pregunta abierta, sin veredicto**: sin IA no se puede juzgar si una respuesta es correcta. Ahora solo dice «Piezas que nombras» y «Piezas que no», con el texto entero de cada pieza, y una línea honesta: «Esto mira qué piezas usas, no si tu respuesta es correcta».
- **Lo que salió de la prueba con IA real** (`docs/bucle/escenario/`):
  - Si más de la mitad de las ideas comparten año (Descartes: casi todo «1641»), la fecha no se repite en cada una, salvo en la línea del tiempo; queda en la ficha.
  - Causa y efecto solo se ofrece si al menos un tercio de las ideas entra en la cadena, y solo abre en ella si entra la mitad. El cielo azul (una causa y diez ideas al margen) abre en otra vista.
  - Por la misma lógica, la línea del tiempo no abre si más de la mitad de las ideas no tiene fecha.
- **Mapa y lugares**: dos lugares a menos de 300 m cuentan como uno; así un paseo por Oporto sigue teniendo mapa. En el móvil, el mapa se ajusta al ancho y de alto se recorre. Con lugares muy separados (Nueva York y París), uno o dos puntos pueden quedarse sin nombre de lejos; salen al acercar con los dedos, y la prueba lo admite solo ahí.
- **API**: `area()` devuelve el área útil `{t, b, l, r, W, H}` en píxeles del contenedor, y el contenedor guarda la API en `el.esquema` (la app la monta dentro de una función y no queda global).
- **Prueba**: `herramientas/pruebas/esquema.js` abre la app con los nueve ejemplos, recorre todas sus formas en escritorio y móvil y comprueba:
  - la hoja mide más de 400 px;
  - nada sale del área útil, ningún rótulo pisa a otro y ninguna cabecera se repite;
  - el mapa solo aparece con tres lugares o más;
  - no hay estrellas ni órbitas;
  - la ficha y los bocadillos cumplen lo de arriba;
  - no hay ningún error de consola.

Capturas nuevas: `app-escritorio-*.png` y `app-movil-*.png` (Constitución, desamortización y 98 en constelación, causa y tiempo) y `app-escritorio-ficha.png`.

## Novena pasada (06-12-2026): «Ponte a prueba» sin nada fuera y la flecha que tachaba

Crítica `docs/equipo/criticas/pasada6-diseno.md`, defectos 1 a 3.

- **El 98, causa y efecto en escritorio.** Desde la pasada 7, «Hasta la última peseta» va en «Causa de la causa», y su flecha hacia «Perder antes que caer» (en «Las explicaciones», más a la izquierda) iba hacia atrás y atravesaba ese rótulo. Ahora una causa que va hacia una columna más lejana del centro no se dibuja como flecha de la cadena: sale al tocar la idea, como las demás relaciones. En el móvil sigue igual (allí baja por la izquierda y no cruza nada).
- **«Ponte a prueba», con los huecos y el centro dentro del área útil:**
  - la cámara de la prueba ya no se acerca (`camaraA` con zoom fijo): al acercarse a 0,85 sobre los huecos, el mapa de Constantinopla en escritorio subía el centro hasta la fila del perfil y dejaba un hueco bajo el banco;
  - `camaraPrueba` encuadra los huecos más el centro y, si no caben, aleja la cámara (hasta el mínimo de la forma; en las formas de columnas, como mucho a 0,8). La usan la entrada en la prueba y los cambios de alto durante ella;
  - los huecos se eligen entre lo que se ve con el centro. En el móvil, si se ven pocos, se prueba con el centro más arriba o más abajo y se queda la cámara que más enseña;
  - lo que está fuera de la vista solo entra si cabe con el centro y con los demás huecos. Si no, vale un tercer hueco igual a la vista (todos los iguales son intercambiables). En 1978, en el mapa de ideas del móvil, quedan dos huecos: el centro ocupa media pantalla.
- **Prueba, bloque 12.** Recorre los nueve ejemplos en todas sus vistas, en escritorio y móvil, y comprueba tres cosas:
  - al entrar en «Ponte a prueba», todos los huecos y el centro caen dentro del área útil, bajo la cabecera y sobre el banco;
  - hay al menos dos huecos;
  - en causa y efecto (escritorio), ninguna flecha de la cadena atraviesa un rótulo.
  - Captura: `app-escritorio-98-causa-sin-tachar.png`.

## Octava pasada (06-12-2026): un solape y unas cabeceras

- **Constelación en «Ponte a prueba», sin rótulos montados.** Caso: 1978 con Bachillerato y Madrid, con el hilo «Para el examen, ¿qué dicen los artículos 1 y 2?», en la constelación y con la prueba abierta. «La matanza de Atocha» no encontraba sitio por ningún lado, el rótulo de la Amnistía había ocupado el de arriba y Atocha acababa encima (135x11 px). Ahora, en la constelación sin ejes (en el mapa o con ejes el sitio significa algo y no se toca), si ningún lado cabe, la idea entera se corre un poco (de 14 en 14 px, en ocho direcciones y hasta 56 px) hacia donde haya sitio, antes de acortar el rótulo o dejarlo encima.
- **Cabeceras que se leen en los dos sentidos.** En el móvil las columnas se leen de arriba abajo empezando por el origen, y «Antes de eso» debajo de «El origen» parecía aún más antiguo. Del más lejano al más cercano, ahora son «El origen», «Primeros pasos», «El camino», «Causa de la causa» y «Causa directa». Ya no salen «Antes de eso», «Mucho antes» ni «Lo más lejano».
- **Prueba.**
  - El bloque 11 repite el caso de la crítica en escritorio: cuatro rondas de «Ponte a prueba», sin ningún solape. Captura: `app-escritorio-1978-articulos-prueba.png`.
  - El bloque 10 rechaza las cabeceras viejas.

## Séptima pasada (06-12-2026)

Críticas `docs/equipo/criticas/pasada5-diseno.md` y `pasada5-estudiante.md`. Se respeta el `formasDe` del jefe (mapa con 6 lugares o más y más de un tercio) y los papeles nuevos de `docs/contenido/constitucion-1978.json`.

- **La causa de 1978 ya no es una lista** (N2). Si no cabe de ancho, primero «Lo que sigue abierto» deja de tener columna propia y va al pie de la última; solo después se juntan columnas del lado que más tiene. En 1978 el lado de antes queda en tres columnas («El origen», «Causa de la causa», «Causa directa»), con unos 49 px entre ideas.
- **Las columnas de antes van por fecha.** Ahora cuenta como anterior lo que acaba antes de que empiece lo otro y también lo que empezó un año antes (los tramos de más de 30 años, solo lo primero). Una columna más lejana nunca tiene algo que empezó después que lo de una columna más cercana. En el 98, Weyler (1896-1898) y «Hasta la última peseta» (1891-1898) ya no van entre el Maine y la pregunta: la reconcentración va con el Maine, encima de él; «Hasta la última peseta», en «Causa de la causa», y pegado a la pregunta solo queda el Tratado de París (diciembre de 1898). Dentro de una columna, un tramo de años cuenta por su mitad («Siete ponentes», 1977-1978, ya no va antes que Atocha).
- **Los nombres de antes, siempre de lo más lejano a lo más cercano**: «El origen», «Mucho antes», «Antes de eso», «Causa de la causa», «Causa directa» (en la octava pasada, «Primeros pasos» y «El camino» sustituyen a los dos del medio) (con una sola, «De dónde viene»). Como mucho cuatro columnas de antes, también en el móvil; ya no sale «Lo más lejano».
- **Huecos de «Ponte a prueba»**:
  - el año del hueco va en una segunda línea y el hueco no se ensancha: ya no pisa su punto ni la espina del mapa de ideas en el móvil, ni se sale por el borde;
  - al medir, un hueco ocupa lo que ocupe más, el hueco o la pieza, y al empezar la prueba todo se recoloca con esas medidas (antes se colocaba con la pieza y el hueco era más ancho: en 1978, en el móvil, dos huecos se pisaban);
  - el hueco de un tramo dice el tramo («Lo que provocó / 1835–1837»);
  - en la línea del tiempo, lo que solapa con el centro va del lado que dice su papel: «Miles de frailes en la calle» (1835-1837, «Lo que provocó») cae justo después de 1836 y su año dice «1835–1837»; lo que lo explica y empieza en el año del centro, justo antes.
- **Detalles**:
  - la pestaña se llama «Posturas» solo si hay ejes; el 98 dice «Constelación»;
  - en el escritorio, si la ficha tapa el centro (la pregunta del 98 en causa y efecto), el esquema se corre a la izquierda lo justo, sin sacar de la pantalla la idea que has tocado.
- **Abierto**: la fila de vistas que salta 130 px al entrar en «Ponte a prueba» es cosa de la app (`body.en-prueba` en `mesa/escenario/`), no del visor.
- **Prueba**:
  - en el bloque 10, el orden por fechas con la regla nueva, el 98 con Weyler y «Hasta la última peseta» no más cerca que el Maine (y París no más atrás) y los nombres de antes en orden;
  - el bloque 11 nuevo comprueba la causa de 1978 en columnas (dos o más, como mucho 6 ideas, 40 px o más entre ideas), la ficha que no tapa la pregunta del 98, la pestaña «Constelación», y los huecos en 1978 en el móvil (todas las formas), el mapa de ideas del 98 en el móvil y la línea del tiempo de Mendizábal: que no pisen nada, no se salgan, digan su tramo y caigan del lado de su pista;
  - capturas: `app-escritorio-1978-causa-columnas.png`, `movil-prueba-1978-constelacion.png` y `*-prueba-mendizabal-tiempo.png`.

## Sexta pasada (06-12-2026)

Encargo `docs/equipo/encargos/18-pasada6.md` (puntos 2 y 6) y lo que la crítica de diseño `docs/equipo/criticas/pasada4-diseno.md` marcó como bloqueo (B1, B2 y B3).

- **Mandan las fechas** (punto 2 y B3). Dos reglas, en todas las vistas:
  - **De lado.** Una idea con fecha posterior al centro no es «De dónde viene», y una anterior no es «Lo que provocó». Al normalizar, `ladoPorFecha` la cambia de lado: lo posterior pasa a «Lo que vino después» (`viene`) y lo anterior a «De dónde viene» (`explica`). Así lo dicen igual la columna, el anillo del mapa de ideas, la ficha y la pista del hueco. El papel de los datos queda en `papelDato` y el cambio en `giro`. Se compara por tramos: «1836» es todo el año, «07-1837» todo julio, «1855-1895» los cuarenta años y «siglo XIX» de 1800 a 1900. Lo que solapa con el centro no se toca. Vale también para lo que llega por un hilo (`poner`). Si lo cambiado no se une con nada, va «Al margen».
  - **Dentro de un lado.** Una columna más alejada del centro nunca tiene algo más cercano en el tiempo que la siguiente. Si la cadena causal y las fechas chocan, se recalcula el lado con las causas que no van contra las fechas, y al final solo con las fechas. Dentro de cada columna, lo que tiene fecha va de arriba abajo en orden.
  - Si no cabe de ancho, se juntan columnas vecinas (en el lado que más tiene) sin romper el orden. Una columna demasiado llena se parte por papel solo si eso no rompe las fechas; si lo rompe, se parte por fechas.
  - **Casos**: en el 98, Cavite y Santiago van en la misma columna que el Maine, debajo de él, y no más atrás. En Mendizábal, «En 1837, también las monjas», «Ahora, también los comunales (1855)» y lo demás de Madoz van después del centro, y «Casi el doble de dinero (1855-1895)», que no se une con nada, va al margen. En 1978, la Ley para la Reforma Política, el referéndum de 1976, las elecciones de 1977, la Amnistía y la Moncloa van en «De dónde viene», de arriba abajo por fecha.
- **Cabeceras que dicen el orden** (B3). Se quitan «Antes aún» y «Más atrás». Las de antes son «Causa directa», «Causa de la causa», «Antes de eso» y «El origen» (con una sola columna, «De dónde viene»). Cada columna de la cadena lleva debajo, en mono, los años que cubre (sin tramos de más de 30 años, salvo que no haya otros). En «Ponte a prueba», la pista del hueco en causa y efecto es la cabecera de su columna.
- **Móvil, el centro a la vista al entrar** (B1). Si empezar arriba deja el centro fuera (el 98 y Roma en causa, 1978 en tiempo), la cámara baja hasta él: queda hacia la mitad, con lo que lleva a él encima. Lo de antes se recorre hacia arriba. Vale para todas las formas menos el mapa, que en el móvil se ajusta al ancho y de alto se recorre (ningún ejemplo entra por él).
- **Móvil, el dedo no arrastra ideas** (punto 6). Deslizar el dedo sobre una idea recorre el esquema. Antes la movía, y así «Cuadros, libros y ruinas» acababa encima de «Primero, cerrar conventos». En el móvil no se aplican las posiciones guardadas (sus formas son fijas) ni sale «Reordenar». En el escritorio, el ratón sigue moviendo.
- **La nota no tapa** (punto 6). Al cerrar la ficha tras escribir una nota, todo se recoloca con el alto nuevo. Pasa lo mismo al salir de «Ponte a prueba» si guardaste la respuesta en la nota del centro.
- **«Ponte a prueba» sin lotería** (punto 6 y B2):
  - como mucho un hueco por rótulo; en la línea del tiempo, dos si su año es distinto;
  - si a la vista no hay rótulos bastantes, se repite un rótulo cuando el año distingue los huecos, y entonces el hueco lo dice («Lo que provocó · 1836»); si no, como mucho dos por rótulo;
  - dos huecos que no se distinguen (mismo rótulo y año) son intercambiables: la pieza vale en cualquiera de los dos, y las dos ideas se cambian de sitio para que en el hueco quede la que pusiste;
  - el evento `prueba` sale antes de elegir los huecos: la app esconde su franja, el visor cambia de alto y los huecos se eligen ya con el alto final (antes el centro y algún hueco caían bajo el banco en la constelación del móvil);
  - si el visor cambia de alto durante la prueba, la cámara vuelve a los huecos.
- **Detalles**: el centro no repite el año si ya va en su título («Mendizábal (1836)»). En la línea del tiempo del móvil, el encuadre cuenta la columna de años: «250 a. C.» ya no queda pegado al borde.
- **Rótulos que no se pisan al recorrer** (`despeja`): una idea que ya está bajo la cabecera (en el móvil, al bajar la cámara hasta el centro) no se fía de ella para elegir lado; antes, en la constelación de 1978, «Los Pactos de la Moncloa» y «Siete ponentes» se quedaban sin lado bueno y se montaban. Y un rótulo solo se da la vuelta si al otro lado se lee: en la línea del tiempo, la nota larga de Mendizábal ya no salta a la izquierda, fuera de la pantalla.
- **API**: sin cambios de firma. En `visor.esquema().ideas`, una idea que cambió de lado lleva `papelDato` (el papel original) y `giro` (`'antes'` o `'despues'`).
- **Prueba**: `herramientas/pruebas/esquema.js`, bloque 10, en escritorio y móvil (ahora con `deviceScaleFactor` 1):
  - en causa y efecto, ninguna idea al lado equivocado del centro ni más lejos de lo que le toca por fecha, en el 98, en Mendizábal tras tirar del hilo de Madoz en la app y en 1978;
  - casos concretos: Cavite y Santiago no van más atrás que el Maine; los comunales y las monjas van después; la Amnistía, la reforma, el referéndum de 1976 y las elecciones van antes, y ni su ficha ni su hueco dicen «provocó»;
  - sin «Antes aún» ni «Más atrás»;
  - en el móvil, el centro a la vista al entrar y en cada forma de los nueve ejemplos, y nada pegado al borde;
  - el dedo recorre sin mover la idea, y una nota larga no pisa ninguna pieza;
  - en «Ponte a prueba», como mucho dos huecos iguales, el centro fuera del banco en la constelación y dos huecos iguales intercambiables.
  - Capturas: `app-*-fechas-*.png`, `app-movil-entrada-*.png`, `app-movil-nota-larga.png` y `movil-prueba-constelacion.png`.

## Cómo lo enchufa `mesa/escenario/`

```js
const v = Esquema.montar(document.getElementById('lienzo'), temaOesquema, {
  forma: 'suya', desde: 'ideas',          // se ve el esquema y se transforma en la forma del tema
  barra: false, margen: { t: 120, b: 160 }, estado: guardado,
  onCambio: e => guarda(e), onTocar: i => abreFicha(i)
});
v.verComo('tiempo');                    // desde la barra de vistas de la app
const ids = v.poner({ q: pregunta, ...respuestaDelMotor }); // nacen, la pregunta queda como nodo y la cámara va a lo nuevo
v.on('prueba', on => franja.hidden = on);
```

## Las capturas

En `docs/presentacion/capturas/esquema/` (escritorio 1440 × 900 y móvil 390 × 844 táctil), todas de `herramientas/pruebas/esquema.js`:

- `*-1a-abre-ideas.png`, `*-1b-abre-transforma.png`, `*-1c-abre-mapa.png`: primera visita; el esquema sale como mapa de ideas y se transforma en el mapa (Constantinopla).
- `*-2-constantinopla-{ideas,tiempo,causa,mapa,constelacion}.png`: el mismo esquema en cada forma, sin un punto sin rótulo.
- `*-5-hilo-nace.png` y `*-6-hilo-unido.png`: tirar de un hilo; la pregunta como nodo verde, lo nuevo con halo «nuevo» y la cámara encima.
- `*-4-ficha-nota.png`: la ficha (en el móvil, a pantalla completa) con tu nota.
- `*-10-prueba.png` a `*-12-prueba-fin.png`: «Ponte a prueba» con los huecos a la vista y el banco debajo.
- `*-13-*.png`: cada tema en su forma (Guernica y Alejandría en el tiempo, Roma en causa, albedrío e IA en posturas…).
- `*-15-albedrio-ejes.png` y `*-15-albedrio-ejes-calculados.png`: la constelación de posturas con ejes y polos dados, y calculada.
- `*-16-mezcla-28.png`: 28 ideas en el mapa de ideas.
- `*-3-viaje.png`: a media transición, las ideas viajando de una forma a otra.

## Lo que queda abierto

- Con 12 ideas o más, el mapa de ideas deja solo el título (la fecha sigue en la ficha); con más de las que caben en un lado, ese lado va en dos columnas y el bloque central se encoge (hasta 0,74). Probado con 28; con muchas más, se recorre arrastrando.
- En el móvil, el mapa geográfico con lugares muy separados (Nueva York y París) puede dejar uno o dos puntos sin nombre al alejarse; las ideas de un mismo sitio van a una lista «En París» bajo el mapa, y al acercar con los dedos salen todos.
- El nomenclátor de lugares es pequeño: el motor debería mandar siempre `lugar:{n, lat, lon}`.
- Los datos de prueba de otros escenarios (`ejemplos/taiwan.json`, `dinosaurios.json`, `final-2010.json`, `ejemplo.json` por épocas) los escribí con datos comprobados con el buscador, pero no son contenido del producto: lo que se enseña sale de `docs/contenido/`.
