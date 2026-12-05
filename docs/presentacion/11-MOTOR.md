Estado: fase 4 terminada, 05-12-2026. La sección «Fase 4», al final, manda sobre lo anterior donde se contradigan.

# 11 · El motor del núcleo 2

## Qué se ha construido

El motor es la parte que no se ve: recibe lo que alguien pega, lo convierte en un proyecto y propone qué hacer después. Todo sigue el contrato (`05-CONTRATO.md`) y funciona igual en el navegador (`window.andalsoMotor.<módulo>`) que en el servidor.

| Pieza | Qué hace |
|---|---|
| `motor/empezar.js` | Mira qué es lo que llega (un bulo, una cita, una pregunta, un plan, un tema de examen…) y decide si toca **separar** (comprobar lo que dice) o **desgranar** (montar un tema desde cero). Sin IA, con reglas: acierta los 34 casos del banco, los seis recorridos y los trece comienzos del 07. Luego mete el resultado en el proyecto y escribe la nota del corrector, que sale siempre del estado real de cada hecho. También convierte los temas viejos (Mesa y escenarios) al formato nuevo. |
| `motor/separar.js` | Lo de siempre, y ahora cada hecho trae su nombre corto, su cifra, su fecha, su lugar, si es de lo que cambia y cuándo vence si está pendiente. Cada entrada lleva una huella para no pagar dos veces por lo mismo. Las fuentes primarias (BOE, INE, Banco de España, BCE, Seguridad Social, Congreso, Cervantes Virtual, esmadrid.com) cuentan como oficiales; la web de un club o de una película, solo para lo que dice de sí misma. |
| `motor/desgranar.js` | Monta un tema desde una palabra o una pregunta: la premisa comprobada, los hechos con fuente, las piezas y la obra ya empezada con sus huecos (los epígrafes del examen, los días del plan, los once puestos). En estudio, lo que dice un autor es una voz, nunca paja. Lo que cambia (plantillas, horarios, precios) solo entra con fuente reciente. |
| `motor/memoria.js` | Guarda la entrada entera y los campos nuevos de cada hecho. El mismo dato que llega cuatro veces es un solo hecho con todas sus fuentes. |
| `motor/opciones.js` | Las 3 a 5 cosas que se pueden hacer después. Cada una nombra algo del proyecto y habla de ello; si no, no sale. Así no vuelven las «preguntas metidas con calzador»: en un proyecto de vivienda no sale nada sobre la red eléctrica. Siempre hay una para construir y una gratis. |
| `motor/investigar.js` | Trae hechos nuevos para un hilo, un hueco o una pregunta. Si el proyecto ya lo sabe, no llama a la IA y no cuesta nada. Comprueba también los pendientes que vencen: una vez por dato y día, y vale para todos los proyectos que lo tienen. |
| `motor/relacionar.js` | Lo de antes (relaciones tuyas) y dos cosas nuevas: la IA propone relaciones, pero solo quedan las que dice una fuente de los dos hechos; y `entre` encuentra el mismo dato en dos proyectos tuyos, con `une` para juntarlos. |
| `motor/componer.js` | La guarda de siempre, con dos añadidos: en estudio los años cuentan como cifras («se promulgó en 1810» con un hecho de 1812 es un error) y avisa si se cuenta como pasado algo que aún está pendiente. Y `redacta`: la IA escribe solo con los hechos elegidos; si la guarda encuentra fallos, hay un segundo intento con los fallos delante; si sigue mal, se entrega con los problemas a la vista y no se puede publicar. |

## Cómo se prueba

Sin IA (gratis, en segundos), desde la raíz del repo:

```
for t in separar desgranar empezar opciones investigar relacionar componer redacta vistas; do node herramientas/motor/$t.test.mjs | tail -1; done
node herramientas/banco/empezar.mjs --seco
```

Las nueve dan «Todo bien». Las de las vistas (las que ya había) siguen pasando.

Con IA real: `node herramientas/banco/empezar.mjs --modelo haiku --paralelo 2` con la invitación de evaluación en `BUCLE_CODIGO`. Se para solo si se acaba el cupo y nunca pasa de `--tope` llamadas (45 por defecto).

## Lo que se ha medido con la IA real (05-12-2026)

45 llamadas, ni una más: los 34 casos del banco con Haiku 4.5 (37 llamadas, contando tres repeticiones) y 8 de ellos con Sonnet 4.6. Gasto: 1,25 USD de créditos de AWS. Detalle en `docs/banco/empezar-2026-12-05.md`.

| | Haiku · 34 casos | Haiku · los 8 | Sonnet · los 8 |
|---|---|---|---|
| Casos que respondieron | 19 de 34 | 8 de 8 | 8 de 8 |
| Puerta acertada (separar o desgranar) | 100 % | 100 % | 100 % |
| De 3 a 5 opciones, todas acciones del motor, ninguna genérica | 100 % | 100 % | 100 % |
| Todos los hechos con fuente | 100 % | 100 % | 100 % |
| Opciones que tocan lo que el banco espera | 26 % | 38 % | 63 % |
| Hechos por caso | 4,4 | 4,4 | 5,3 |
| Hechos confirmados | 56 % | 69 % | 29 % |
| Afirmaciones que se quedan «sin fuente» | 7 | 4 | 1 |
| Coste por caso | 0,024 USD | 0,025 USD | 0,098 USD |
| Tiempo por caso | 17 s | 18 s | 28 s |

**15 de los 34 casos con Haiku no respondieron**: Amazon Bedrock dijo «muy ocupada» (503) con dos peticiones a la vez, y como el respaldo de pago está a 0, no hay plan B. No era el cupo. Con una petición cada vez, las 11 siguientes salieron todas.

## Haiku o Sonnet

**Haiku por defecto, para separar y para desgranar** (ya está puesto en `separar.js` y `empezar.js`; Sonnet sigue disponible con `o.modelo`).

- El contrato decía: si Haiku confirma mucho menos, Sonnet se queda para separar. No es así: en los mismos 8 casos Haiku confirma el 69 % de sus hechos y Sonnet el 29 %. Sonnet trae más hechos y más matices («a medias», «dicho»), pero de fuentes que no llegan a confirmar.
- Cuesta cuatro veces menos (0,025 frente a 0,098 USD) y tarda un tercio menos. Con 100 USD de créditos son unas 4.000 separaciones con Haiku y unas 1.000 con Sonnet.
- Lo que Sonnet hace mejor: deja menos afirmaciones sin fuente (1 frente a 4) y sus preguntas para seguir encajan más con el asunto (63 % frente a 38 %). Por eso queda como segunda opinión a petición, no por defecto.

Ocho casos son pocos: la decisión es buena para empezar y hay que volver a medirla con más casos.

## Lo que preocupa

1. **La capacidad.** La mitad de los casos falló con solo dos peticiones a la vez. Con usuarios reales eso es una pantalla de error. Lo tiene que mirar tecnología (cola o reintento con espera en el intermediario, que yo no puedo tocar).
2. **Cifras distintas para lo mismo.** El euríbor de noviembre: Haiku da por confirmado el 3,347 % y Sonnet el 3,314 %. Y en los dos casos políticos gemelos (la misma frase, dicha por un partido y por otro) Haiku da como «dato bueno» del paro juvenil un 33 % y un 40,13 %. Los dos traen fuente, pero no pueden ser los dos el dato bueno. Para la neutralidad es lo más delicado: el mismo hecho tiene que salir igual se diga quien lo diga. Propuesta: que la comprobación de una cifra oficial vaya siempre a la fuente del organismo (INE, Banco de España) y fije la serie exacta.
3. **Hechos fuera del asunto.** En el partido Real Madrid–Atlético, Sonnet trajo hechos de otros partidos y una opción «Dónde pasa: San Mamés y Riazor». La regla de las opciones la deja pasar porque nombra hechos del proyecto; el fallo está en los hechos.
4. Una pregunta para seguir con tono político («El Gobierno nuevo modificará las leyes»), que salió de la IA. Las opciones solo comprueban que hablen del asunto, no el tono.

Después del banco se han arreglado dos cosas de las opciones que salían raras (no se ha vuelto a medir): «¿Cuándo fue…?» ya no sale para un desmentido ni cuando el proyecto no tiene línea del tiempo («Cuándo fue "Limón sin eficacia demostrada"»), y nunca salen dos de «escribe».

## Lo que queda

- Volver a pasar los 15 casos que no respondieron, de uno en uno (unas 15 llamadas).
- `vistas.huecos`, `laminas.js` y `diario.js` son de la otra cuenta. Mientras no exista `vistas.huecos`, las opciones calculan los huecos con las mismas reglas.
- Desviaciones del contrato, todas pequeñas: la huella de un hecho con cifra es «cifra, unidad y mes» (puede juntar dos datos distintos del mismo mes con la misma cifra); la memoria aún no junta hechos por huella, solo por parecido; `une` (juntar dos proyectos) es un añadido que el contrato pedía como opción; investigar deja un hilo también cuando comprueba un pendiente.
- Que el intermediario ejecute el motor (`/empezar`) es de otro encargo.

## Segunda vuelta (05-12-2026, encargo 11b)

### Qué ha cambiado

- **Cifras verificadas en su fuente** (`motor/verifica.js`). Cada cifra que saldría confirmada, y siempre el dato bueno (el que corrige lo que «no es así» o es «a medias»), se lee en su fuente con `o.lee`, que no gasta IA. Se busca la cifra normalizada (3,314 = 3.314, con el redondeo de componer: un 3,31 vale para un 3,314; al revés no). Cada hecho lleva `verificada`: `true` (se vio), `false` (se leyó y no está; el estado baja a «una fuente» o «fuentes menores») o `null` (no se pudo leer). La nota solo dice «está confirmado» con `verificada: true`; si no, «está por comprobar».
- **Series oficiales** (`motor/series.js`): euríbor (Banco de España), IPC adelantado y definitivo (INE), inflación de la zona euro (Eurostat), tipos del BCE, paro EPA total y de menores de 25 (INE), paro registrado (SEPE), afiliación y pensiones (Seguridad Social) y SMI (BOE). Cada una con su definición, organismo, página oficial y cuándo sale. Van en las instrucciones de separar y desgranar, y una cifra de serie solo se verifica en el organismo (sus fuentes y su página oficial): lo que repite un comparador no cuenta. La nota dice el periodo y el organismo: «3,314 % (noviembre de 2026, Banco de España)».
- **Opciones con voz de editor** (`motor/opciones.js`). Fuera las fórmulas de plantilla («De X a Y, en el tiempo», «Qué pasó entre…», «N de mes: X», «Apunta lo tuyo sobre X», «Tu sala: X»): hay una lista negra y una prueba que la aplica. Los huecos de las vistas se quedan en las vistas. Una fecha solo sale de un `vence` real, con la frase que escribe la IA como suceso («Qué decide el BCE el 17 de diciembre»); un año suelto nunca es «1 de enero». Las preguntas las escribe la IA y el código descarta las que no comparten palabras con el proyecto, las que enseñan etiquetas internas («partido A») y las de tono político. Construir usa el verbo de su forma: «Monta tu once del Real Madrid», «Repártelo en días», «Haz tus apuntes del tema 7», «Escribe tu noticia».
- **Hechos fuera del asunto.** En desgranar, un hecho que no comparte sujeto con las piezas, `de_que_va` o el original no entra como grano (queda en `descartados`). El *also* va aparte.
- **El banco lo guarda todo** (`herramientas/banco/empezar.mjs`): cada proyecto entero con sus hechos (enunciado, cifra, estado, `verificada`, fuentes), opciones y nota; mide la voz; compara los gemelos (si la cifra clave no coincide, es un fallo de neutralidad); y con `--verdad` compara con la verdad conocida.
- **Avisos del intermediario (12 § 9).** La clave de caché de `empezar` e `investigar` lleva el modelo, para que «Míralo a fondo» con Sonnet no reciba lo de Haiku. El coste se calcula con el modelo que corre de verdad (Haiku 4.5 o Sonnet 4.6 en Bedrock; AWS ha denegado los 5.5 para esta cuenta y el caso está cerrado): el motor sigue pidiendo por su nombre, pero el precio sale de `modelo_bedrock`. La verificación cabe en las 4 lecturas por operación del servidor (3 si separar ya leyó el enlace): como mucho 2 por cifra, y primero el dato bueno.

### Una corrección a la primera vuelta: confirmar más no es acertar más

En la primera vuelta escribí que Haiku era mejor porque confirmaba el 69 % de sus hechos y Sonnet el 29 %. Ese razonamiento está mal. «Confirmado» solo quería decir «dos medios distintos, o uno oficial, lo citan»; no que la cifra fuera la buena. El caso del euríbor lo enseña: Haiku dio por confirmado el 3,347 % (lo daba un comparador, provisional) y Sonnet el 3,314 % (el del Banco de España). Haiku confirmaba más y acertaba menos. Desde esta vuelta, «confirmado» exige además haber visto la cifra en su fuente, y el banco mide el acierto contra la verdad conocida, no el porcentaje de confirmados.

### Lo medido con la IA real (8 llamadas, Haiku 4.5)

8 casos, uno a uno (`--paralelo 1`): msg-euribor, cita-politica-a y -b, partido, cita-einstein, navidad-ninos, selectividad-quimica y el nuevo pregunta-pensiones. 8 llamadas, 6 lecturas de enlaces, 0,23 USD (0,029 por caso), 18,5 s de media, ningún error ni 503. Detalle en `docs/banco/empezar-2v-haiku.md`; lo mismo recalculado con el motor de ahora (sin IA: `--rehaz`), en `empezar-2v-haiku-rehecho.md`.

| | Primera vuelta | Segunda vuelta |
|---|---|---|
| Euríbor de noviembre | 3,347 %, «confirmado» (lo daba un comparador) | **3,314 %, confirmado y verificado en la nota del Banco de España** |
| Gemelos del paro juvenil | 33 % y 40,13 %, los dos «confirmados» como dato bueno | 24,54 % (1.er trimestre) y 23,3 % (3.er trimestre), **los dos «por comprobar»**: no están en la página del INE que se leyó |
| Partido Real Madrid–Atlético | hechos de otros partidos y «Dónde pasa: San Mamés y Riazor» (Sonnet) | sin opción de San Mamés; pero Haiku trae el Athletic–Real Madrid del 6 de diciembre (confunde Atlético con Athletic), con una sola fuente y sin verificar |
| Opciones de la lista negra | «De X a Y, en el tiempo», «N de mes: X», «Tu sala: X»… | **ninguna** en los 8 casos |
| Frente a la verdad (`--verdad`) | — | euríbor 3,314 %: acierta; pensiones 3,5 %: acierta (sin leer: la web de la Seguridad Social no se deja) |

Lo que dice esto:
- **El euríbor sale bien y verificado.** Era el fallo más visible.
- **Los gemelos siguen sin salir iguales, pero ya no mienten.** Cada uno trae un trimestre distinto; ninguno se ve en el INE, así que la nota dice «está por comprobar» en vez de «confirmado». Es un fallo de neutralidad que el banco ya detecta solo. Arreglarlo de verdad pide que la página del INE dé el dato de los menores de 25 (la que se lee da el paro total) o leer la tabla de la EPA; queda para mañana.
- **El partido**: el filtro de fuera del asunto no separa Atlético de Athletic, porque los dos hechos hablan del Real Madrid. Es el próximo arreglo de desgranar.
- Opciones propias del asunto: 13 % (1 de 8). La métrica del banco busca palabras fijas («alineaciones», «clasificación»); las opciones de ahora son verbos de editor («Monta tu once del Real Madrid», «Repártelo en días») y no las nombran. Habrá que revisar la métrica antes de compararla con la primera vuelta.

Tres opciones tal como salen ahora: «Monta tu once del Real Madrid», «Haz tus apuntes de Química», «Cierre de la exposición, el 4 de enero». Después de la pasada se arreglaron, sin volver a llamar a la IA, cuatro cosas que salieron raras: «Haz tus apuntes de Tengo selectividad de Química en junio», «Desde cuándo sube la subida de las pensiones», «Monta tu once del Real Madrid vs Athletic Club» y pendientes sin día («Cierre de la exposición»).

### Para mañana: la medida con la verdad conocida

- `--verdad` compara cada cifra de una serie con la verdad conocida: euríbor de noviembre 3,314 % (Banco de España), IPC adelantado de noviembre 4,1 % (INE), pensiones de 2027 3,5 % (Seguridad Social). Mide el acierto, no los confirmados.
- La pasada completa: `BUCLE_CODIGO=… node herramientas/banco/empezar.mjs --modelo haiku --paralelo 1 --verdad --tope 40 --nombre empezar-verdad-haiku` (35 casos) y la misma con `--modelo sonnet` en los casos con verdad conocida y los gemelos. Lecturas: unas 4 por caso, como mucho; el cupo de `/lee` es de 80 al día por código.
- **Haiku sigue por defecto**, pero ya no por confirmar más (eso no era acertar más). Si con `--verdad` Sonnet acierta más cifras clave o sus gemelos salen iguales, Sonnet pasa a separar las cifras oficiales.
- El coste se cuenta con el modelo que corre de verdad: Haiku 4.5 (1 y 5 USD por millón de fichas) y Sonnet 4.6 (3 y 15 USD). Los precios de la primera vuelta ya eran esos, así que sus cifras de coste valen.

### Lo que queda

- Los gemelos: leer el dato de los menores de 25 en el INE (la tabla de la EPA) para que los dos salgan con el mismo trimestre y verificados.
- Fuera del asunto: distinguir equipos que comparten palabra (Atlético y Athletic) por la pieza del rival, no solo por el sujeto.
- Pensiones y SMI no se pueden verificar: la Seguridad Social y el BOE no devuelven texto con `/lee`. Habrá que buscar una página oficial que sí.
- Revisar la métrica de «opciones propias» del banco.

## Tercera vuelta (05-12-2026, encargo 11c)

### Qué ha cambiado

- **Series fijas** (`motor/fijas.js`, nuevo). Si un hecho cae en una serie de `motor/series.js` (euríbor, IPC, paro de la EPA, SMI, pensiones, tipos del BCE…), la cifra ya no la elige la IA de la separación: sale de una **consulta fija**, igual para todas las entradas: la misma búsqueda, solo en los dominios del organismo, a temperatura 0, pidiendo el último periodo publicado. Se guarda en la caché del día con clave `serie:<id>:<día>`, así que dos entradas gemelas (escritas de distinta manera) reciben la misma cifra. La respuesta se valida: valor numérico, periodo no futuro y no más viejo de lo que el calendario de publicación permite, enlace del organismo y, si se ha leído la página, la cifra tiene que estar en ella. Si no pasa, se queda lo que había y no se guarda en caché.
- **Calendario de publicación** en cada serie (`retraso`), con `esperado(serie, hoy)`: a 05-12-2026, euríbor de noviembre, IPC de octubre (adelantado de noviembre), EPA del tercer trimestre.
- **Cuál es cuál.** Si la frase cita otro periodo («el paro juvenil del primer trimestre»), se consulta ese y además el último, y la nota los distingue: «El de/del <periodo>, X (organismo)…» y «El último publicado, Y…».
- **Entidades** (`motor/entidades.js`, nuevo): tabla corta de pares que se confunden (Athletic y Atlético, Real Madrid y Real Sociedad, Supremo y Constitucional, Comunidad y Ayuntamiento de Madrid, Córdoba de España y de Argentina por coordenadas…). Un hecho de otra entidad o de su par se descarta («confunde X con Y»). En deportes, un partido programado tiene que coincidir en los dos equipos y en la competición. Las instrucciones a la IA piden el nombre completo.
- **Provisional.** Un dato deportivo que cambia (fichajes, alineaciones, lesiones) con una sola fuente sin verificar no puede ser el dato bueno: la nota dice «está por comprobar: cambia a menudo y no hay dos fuentes».
- La nota del corrector ya no pone mayúscula a media frase («… y dos opiniones»): al juntar las partes, de la segunda en adelante van en minúscula, y las siglas y los nombres propios se respetan (prueba en `empezar.test.mjs`).
- El banco (`herramientas/banco/empezar.mjs`) cuenta ahora las entidades y en `--seco` añade los gemelos con consulta fija y el partido del Athletic.

### Cómo se prueba

```
for t in herramientas/motor/*.test.mjs; do node $t | tail -1; done
node herramientas/pruebas/worker_motor.mjs
node herramientas/banco/empezar.mjs --seco
```

Las nuevas son `fijas.test.mjs` (los gemelos: sin caché, con IA simulada que da periodos distintos, difieren; con caché, la misma cifra clave) y `entidades.test.mjs` (el partido del banco: el hecho del Atlético fuera, el fichaje provisional).

### Lo que necesita el intermediario

- Conectar `o.cache` a KV para las claves `serie:` **tal cual**: sin el prefijo `sep:`/`ivg:` ni el modelo, para que las compartan empezar, investigar, Haiku y Sonnet. Vida de unas 36 h si salió bien.
- Que un acierto de `serie:` no marque la operación como «de caché» (`ctx.deCache`): el resto sí ha costado.
- Hasta 3 llamadas más por operación (caben en las 8) y una lectura de la página oficial por serie: con dos series y un periodo citado, el tope de 4 lecturas puede quedarse corto.
- La app (`app/index.html`) no carga aún `motor/fijas.js` ni `motor/entidades.js`; sin ellos el motor funciona como antes.

### Lo que queda para la IA real

- Que Haiku encuentre el paro de los menores de 25 en ine.es (la página de últimos datos solo da el total).
- Pasar el banco con `--verdad` y ver los gemelos y el partido con IA de verdad.
- Medir lo que cuesta cada consulta fija y cuántas acierta a la primera.

## Fase 4 (05-12-2026): los arreglos de la revisión de marca

Lo que `docs/equipo/REVISION-FASE3.md` pide al motor (apartado D): los arreglos 3, 4 y 10 y la plantilla de la nota del apartado C. Todo sin IA real.

### Arreglo 4: la revisión de Tu noticia deja desmentir

- `componer.comprueba` acepta una cifra de lo que te llegó si se cumplen dos cosas:
  - **un hecho citado la corrige:** es la cifra original de una afirmación «no es así» de la que sale ese hecho. En el titular y la entradilla vale cualquier hecho elegido; en un párrafo, uno que el párrafo cite.
  - **la frase la niega:** «no», «ni», «nunca», «lejos de», «en vez de», «frente al»… en el mismo inciso, o «es falso» o «es un bulo» justo detrás.
- Así pasan «El euríbor no se ha disparado al 4 %», «cerró en el 3,314 %, no en el 4 %» y «La cuota no sube 300 euros».
- Una cifra inventada sigue bloqueada aunque se niegue. Es el caso del «5 %» del ejemplo.
- Lo que llegó, si no se niega, también sigue bloqueado: «El euríbor está en el 4 %».
- **Los textos del problema llevan la cifra con su unidad:**
  - «El 4 % no sale de ningún hecho que hayas elegido»;
  - «Los 300 € no salen de ningún hecho que cite este párrafo»;
  - en estudio, «El año 1810».
- **El sitio se dice como lo diría una persona:** «en el titular» o «Qué ha pasado», primer párrafo.
- **El aviso de lo que falta:** «Quedan preguntas abiertas: ponlas en «Lo que no se sabe»».
- Los ids (H5) y las fechas ISO de los otros avisos siguen igual: el segundo intento de `redacta` los necesita para que la IA sepa qué arreglar, y la app ya los traduce.

### Arreglo 3: el estado cuadra con el recuento, y «con nombre» es con nombre

- **El estado «una fuente» pasa a llamarse «sin confirmar»** (en `separar.estadoFuentes` y `estadoHecho`, donde nace).
  - «Fuentes menores» queda solo si hay más de una, de medios distintos, y ninguna es oficial ni de referencia. Con una sola web menor, el estado es «sin confirmar».
  - Una cifra confirmada por sus fuentes pero que no se vio en ellas (`verificada: false`) también queda «sin confirmar».
  - Lo guardado con «una fuente» se lee igual (`separar.estadoNorm`). `empezar.aNucleo2` lo pone al día con `alDia`.
- **El recuento va aparte**, con `separar.recuento(fuentes)`: «1 fuente», «2 fuentes», «2 fuentes (mismo origen)» o «3 fuentes de 2 medios».
  - La línea entera sale de `separar.lineaEstado(h)`, por ejemplo «sin confirmar · 2 fuentes (mismo origen)».
  - Así el estado y el recuento ya no usan la misma palabra.
- **Voces:** `separar.quienDe` deja `quien: ''` cuando no hay nombre.
  - Cuenta como sin nombre lo anónimo («Autor anónimo del mensaje de WhatsApp») y lo genérico sin nombre propio («el autor del mensaje», «Autor de la columna de opinión»).
  - Se aplica al separar y al incorporar, y `alDia` arregla lo guardado.
  - `empezar.cuentaVoces(p)` las cuenta bien. En el ejemplo da «2 voces con nombre y 3 opiniones sin firma», y en el mensaje de WhatsApp, «2 opiniones sin firma».
- En los 103 hechos del banco, ningún estado contradice ya su recuento (`fase4.test.mjs`).

### La nota del corrector (apartado C)

La de `empezar.nota` con el ejemplo del euríbor:

> Dos cifras no son así y el resto es opinión. El euríbor cerró noviembre de 2026 en el 3,314 %, su máximo anual (Banco de España, confirmado), no en el 4 %. Para una hipoteca de 150.000 € a 25 años con diferencial del 1 %, la subida estimada en la revisión ronda los 89-103 €/mes, no los 300 €; eso solo lo respalda una fuente de referencia.

- **El resumen va sin «que»:**
  - «Dos cifras no son así», «una es así a medias», «tres no tienen fuente»;
  - lo dicho y las peticiones de reenvío se juntan al final en «el resto es opinión» (o «… o pide reenviarlo»).
- **Cada corrección es una frase:** el hecho, sin su «según…», y entre paréntesis quién lo da y su estado.
  - Quién lo da es el organismo de su serie, la fuente oficial o hasta dos medios de referencia.
  - El estado es «confirmado» solo con `verificada: true`; si no, «por comprobar».
- **Detrás va lo que llegó, con su preposición:** «no en el 4 %», «no 300 €».
  - Solo con «no es así»: lo que es «a medias» no se niega.
- **Lo que falta va tras un punto y coma.** Sale del estado y del recuento, así que nunca dice «una sola fuente» de un hecho que tiene dos:
  - «eso lo da una sola fuente»;
  - «eso lo da un solo medio»;
  - «eso solo lo respalda una fuente de referencia»;
  - «eso solo lo dan fuentes menores»;
  - «está por comprobar: no aparece en sus fuentes».
- **Fuera de la nota:** «El dato bueno», «está confirmado» y los ids.
- La propuesta de marca decía «eso lo da una sola fuente» para la cuota, pero ese hecho tiene tres fuentes (una de referencia). La nota dice lo que cuadra con el recuento.
- **Las series con consulta fija:**
  - «El último publicado es el 23,3 % (tercer trimestre de 2026, INE, confirmado)»;
  - «El de 2020 fue el 40,13 % (INE, confirmado)».

### Arreglo 10: la pregunta del hecho

El contrato admite campos nuevos en el hecho (como `verificada`), así que el hecho lleva ahora `pregunta` (05 § 2.2). Sirve para el repaso y para «Ponte a prueba».

- **La IA la escribe** en la misma llamada que el hecho (separar, desgranar e investigar), sin coste aparte: una línea más en las instrucciones.
- **El código la valida** (`separar.preguntaOK`):
  - tiene sus signos y de 3 a 24 palabras;
  - no lleva la respuesta;
  - es del mismo asunto que el enunciado;
  - no lleva etiquetas ni ids.
- **Si la de la IA no vale o no llega, se saca con reglas** (`separar.preguntaDe`). Ejemplos:
  - «¿En cuánto cerró el euríbor en noviembre de 2026?»;
  - «¿Cuánto sube la cuota para una hipoteca de 150.000 € a 25 años?»;
  - «¿Cuántos diputados tuvieron las Cortes?»;
  - «¿Cuándo se promulgó la Constitución?»;
  - «¿Hasta cuándo funciona Cortylandia…?».
- **Si las reglas no la sacan bien, queda vacía:** mejor ninguna que la plantilla «¿Qué cifra va con…?».
- Las consultas fijas la escriben siempre igual: «¿Cuánto fue el paro juvenil en el tercer trimestre de 2026?».
- La memoria la guarda, y `aNucleo2` la rellena en lo que ya existía. En el ejemplo, 5 de 11 hechos.

### Cómo se prueba

```
for t in herramientas/motor/*.test.mjs; do node $t | tail -1; done
node herramientas/pruebas/worker_motor.mjs
node herramientas/banco/empezar.mjs --seco
```

- **Todo da «Todo bien».**
- **La prueba nueva es `fase4.test.mjs`**, con 34 comprobaciones de los cuatro encargos.
- **Las de antes se han puesto al día con los nombres y la nota nuevos:**
  - `empezar`, `fijas`, `opciones`, `separar` y `verifica`;
  - lo que comprueban no cambia: que la nota nunca diga «confirmado» de una cifra sin ver, que los gemelos den lo mismo y que el estado salga de las fuentes.

### Lo que necesita la app (no se ha tocado `app/`)

- **El orden de los estados:** añadir `'sin confirmar': 1` a `FIRME` (en `app.js` y en `cliente.js`) y a `PESO` (en `vistas/vistas.js`). Sin eso, «sin confirmar» se ordena como confirmado, aunque nada se rompe.
- **Lo que ya da el motor:**
  - `separar.lineaEstado(h)` para la línea de estado;
  - `empezar.cuentaVoces(p).texto` en la entradilla del proyecto, en lugar de «N voces con nombre»;
  - `h.pregunta` en el repaso, o `separar.preguntaDe(h)` para los hechos viejos.
- **Lo que sobra:**
  - los arreglos de `dice()` y `donde()` para «La cifra 4», «párrafo N de…» y «Hay preguntas abiertas…»: el motor ya da esos textos;
  - el `'una fuente'` por defecto de `cliente.js` (línea 336);
  - la mayúscula a media frase de la nota que arreglaba `cliente.nota`: ya no hace falta, aunque no estorba.
- **El ejemplo (`app/datos/ejemplo-euribor.json`)** sigue con «una fuente» y con los autores anónimos como nombre. O se pasa por `empezar.aNucleo2` al cargarlo, o se regenera.

### Lo que queda

- Medir con IA real cuántas preguntas trae la IA y cuántas se quedan.
- Comprobar que la línea más de las instrucciones no sube el coste de forma apreciable. Se espera menos de 30 fichas por hecho.

