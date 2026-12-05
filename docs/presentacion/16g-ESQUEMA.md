Estado: listo para enchufar (05-12-2026, noche). Hecho: el visor en `mesa/escenario/esquema/` con siete formas y «Ponte a prueba», alineado con el lenguaje de `mesa/escenario/ideas/articula-a.html` (el mapa de ideas es esa constelación con el centro grande y «Es así»); lee el contenido verificado de `docs/contenido/`, la salida de `motor/articular.js` y los temas de escenario; API estable (`montar`, `poner`, `verComo`, eventos); prueba de Playwright en verde en escritorio y móvil, sin errores de consola. Falta: que el agente de integración lo enchufe en `mesa/escenario/` y probar los gestos en un iPhone de verdad.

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
| **Constelación** (`constelacion`) | Las posturas brillan lejos unas de otras y los argumentos orbitan la que sostienen; las contradicciones, a trazos. | filosofía, debates, la IA |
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

## Cómo lo enchufa `mesa/escenario/`

```js
const v = Esquema.montar(document.getElementById('lienzo'), temaOesquema, {
  barra: false, margen: { t: 120, b: 160 }, estado: guardado,
  onCambio: e => guarda(e), onTocar: i => abreFicha(i)
});
v.verComo('tiempo');                    // desde la barra de vistas de la app
const ids = v.poner(respuestaDelMotor); // un hilo: sus ideas nacen y se unen
```

## Las capturas

En `docs/presentacion/capturas/esquema/` (escritorio 1440 × 900 y móvil 390 × 844 táctil):

- `escritorio-2-constantinopla-ideas.png`: el mapa de ideas de 1453 con «Es así».
- `escritorio-13-constantinopla-tiempo.png`: Constantinopla por épocas en la línea del tiempo.
- `escritorio-3-viaje.png`: a media transición, las ideas viajando de una forma a otra.
- `escritorio-13-c-roma-causa.png`, `escritorio-13-c-albedrio-constelacion.png`, `escritorio-13-oporto-mapa.png`, `escritorio-13-final-campo.png`: cada tema en su forma.
- `escritorio-10-prueba.png` a `-12-prueba-fin.png`: «Ponte a prueba».
- `movil-*.png`: lo mismo en el móvil (ficha abajo, pellizco por CDP, unir con toque largo).

## Lo que queda abierto

- Con más de unas 24 ideas, el mapa de ideas deja solo los títulos y, si aun así no cabe, se recorre arrastrando (no se encoge hasta lo ilegible).
- El nomenclátor de lugares es pequeño: el motor debería mandar siempre `lugar:{n, lat, lon}`.
- Los datos de prueba de otros escenarios (`ejemplos/taiwan.json`, `dinosaurios.json`, `final-2010.json`, `ejemplo.json` por épocas) los escribí con datos comprobados con el buscador, pero no son contenido del producto: lo que se enseña sale de `docs/contenido/`.
