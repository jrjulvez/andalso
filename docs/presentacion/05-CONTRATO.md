Estado: terminado (05-12, 13:22 UTC).

# 05 · El contrato del núcleo

*Versión final del borrador del orquestador (`docs/equipo/CONTRATO-borrador.md`) · 05-12-2026*

Para quien construya la fase 3. Dice cómo se llaman las cosas, qué campos tienen y qué devuelve cada operación del motor. La propuesta de producto que lo explica está en `05-PRODUCTO.md`.

Lo que ya está construido y probado se respeta: `motor/vistas.js`, `motor/componer.js`, `motor/relacionar.js` y `app/vistas/vistas.js` (116 de 116 pruebas), además de `motor/separar.js` y `motor/memoria.js`. Donde algo cambia, el § 5 dice qué y por qué. Ningún cambio rompe una prueba que hoy pasa.

---

## 1. Reglas

1. **Un solo objeto.** El motor, la app y las vistas trabajan sobre el mismo **proyecto**. El motor lo llena, la app lo enseña y deja construir, y las vistas lo representan. Ninguna pantalla pide a la IA sus propios datos: ese fue el error de los escenarios.
2. **Se llama proyecto; el parámetro sigue siendo `tema`.** Las funciones que ya existen reciben el proyecto en su parámetro `tema` y no se tocan por eso. Si el fundador prefiere «tema», solo cambian las palabras de la interfaz (`05-PRODUCTO.md`, § 4.1).
3. **No se muta lo que se recibe.** Cada operación devuelve un proyecto nuevo, con `actualizado` y `mod` puestos al día, como ya hace `relacionar.tuya`. La única que hoy muta, `memoria.incorpora`, se llama siempre sobre una copia (§ 3.9).
4. **La IA se inyecta.** Las operaciones que la usan reciben `o.llama(cuerpo)` y, si leen enlaces, `o.lee(url)`. Sin `o.llama`, devuelven `{ error: 'sin IA' }` y lo demás sigue funcionando. Así se prueba todo sin gastar, con el ejemplo del euríbor.
5. **Lo tuyo se distingue siempre.** `origen: 'tuyo'` en hechos y piezas, `sostiene: 'tuya'` en relaciones, `tuyo: true` en lo que pones en una lámina, y las notas. En pantalla, verde. La IA nunca lleva la raya verde.
6. **Nada sin fuente sale como hecho.** Lo que no tiene fuente es una nota tuya, una voz con nombre o paja, nunca un hecho. Las opciones tampoco afirman nada (§ 3.4).
7. **Ids cortos y estables dentro del proyecto:** H (hechos, los pone la memoria), V (voces), P (paja), R (relaciones), L (hilos), Z (piezas), N (notas), O (obras). Las entradas conservan el id que traen.

---

## 2. El objeto: el proyecto

```
Proyecto {
  id, titulo, creado, actualizado,
  mod,                                   // ms; /temas se queda con la versión más nueva
  nucleo: 2,                             // versión del contrato (el ejemplo de hoy lleva 1: § 7)
  modo: 'informarme' | 'estudiar',       // en estudio, lo dicho es contenido y los años cuentan como cifras
  para: 'AAAA-MM-DD' | '',               // fecha de cierre, si la tiene: el examen, el 6 de enero
  cerrado: bool,                         // al pasar `para`, o a mano; va al archivo del diario
  forma: 'noticia' | 'apuntes' | 'sala' | 'campo' | 'dias' | 'mapa' | '',
                                         // lo que se piensa construir, si se sabe; orienta las opciones
  n: número,                             // contador de ids de hechos; lo usa memoria.incorpora
  entradas:   [Entrada],                 // lo que llegó o se escribió, tal cual
  hechos:     [Hecho],                   // el grano: cada hecho, una sola vez
  voces:      [Voz],                     // lo dicho, con nombre
  paja:       [Paja],                    // lo que no se sostiene o no aporta, con su porqué
  relaciones: [Relacion],                // entre hechos del proyecto
  hilos:      [Hilo],                    // preguntas abiertas
  piezas:     [Pieza],                   // de qué o de quién se habla: lugares, obras, equipos, personas públicas…
  notas:      [Nota],                    // lo tuyo
  obras:      [Obra]                     // lo que construyes (antes `noticias`)
}
```

### 2.1 Entrada

```
Entrada {
  id, cuando, de, url, titulo, medio,
  tipo: 'articulo' | 'titular' | 'mensaje' | 'captura' | 'cita' | 'comentario' | 'fichaje'      // se separan
      | 'pregunta' | 'idea' | 'obra' | 'tema' | 'duda' | 'partido' | 'plan',                     // se desgranan
  puerta: 'separar' | 'desgranar',
  original,                              // el texto tal cual; no se toca nunca
  lectura: 'completa' | 'solo el titular y la entradilla' | 'no se pudo leer el enlace' | '',
  de_que_va,
  estado: { etiqueta, explicacion } | null,
  afirmaciones: [Afirmacion],            // al separar
  premisa: Afirmacion | null,            // al desgranar una pregunta: lo que da por supuesto
  huella,                                // firma de la url o del texto normalizado: la caché por entrada
  coste: { segundos, llamadas, busquedas, modelo, usd, cache: bool }
}
Afirmacion { id, texto, pos: [ini, fin] | null, literal, clase,
             veredicto: 'es así' | 'a medias' | 'no es así' | 'sin fuente' | 'dicho',
             porque, quien, fuentes: [Fuente], hecho: idHecho | '', nota }
Fuente     { medio, url, fecha, tipo: 'oficial' | 'referencia' | 'otra' }
```

Los tipos son los trece comienzos del 07 (§ 2), con `titular` y `articulo` tal como ya los usa el ejemplo. La puerta de cada tipo es la que va por defecto; el interruptor de la app la puede cambiar. `Afirmacion` y `Fuente` no cambian. La fuente que se guarda es la original, no la que la copia (regla 10 de ERA): «Banco de España», no «Banco de España vía kelisto.es».

### 2.2 Hecho

```
Hecho {
  id, enunciado,
  corto,                                 // NUEVO: de 2 a 6 palabras, para vistas, botones y carteles («Euríbor de noviembre»)
  pregunta,                              // NUEVO (fase 4): la que contesta su dato, sin decir la respuesta, para el repaso («¿En cuánto cerró el euríbor en noviembre de 2026?»); '' si no sale bien
  cifra: { valor, hasta?, unidad } | null,   // `hasta`, para horquillas (89–103 €/mes); ya lo usan vistas y componer
  fecha: 'AAAA' | 'AAAA-MM' | 'AAAA-MM-DD' | '',
  lugar: { nombre, lat, lon } | null,
  estado: 'confirmado' | 'sin confirmar' | 'fuentes menores' | 'en disputa' | 'superado',
                                         // fase 4: «sin confirmar» sustituye a «una fuente», que se lee como «sin confirmar»;
                                         // «fuentes menores» solo con más de una, de medios distintos (separar.recuento da el recuento aparte)
  vence: 'AAAA-MM-DD' | '',              // NUEVO: el día que hay que volver a mirarlo (el BCE, el IPC definitivo)
  cambia: bool,                          // NUEVO: es de lo que cambia (plantillas, fichajes, horarios, precios, carteleras)
  comprobado: ISO | '',                  // NUEVO: la última vez que se buscó
  verificada: true | false | null,       // NUEVO (05-12, tras el banco): la cifra se ha visto en el texto de su fuente (con o.lee); null = no se pudo leer
  huella,                                // NUEVO: firma del enunciado normalizado y su cifra; reconoce el mismo hecho en otro proyecto
  piezas: [idPieza],                     // NUEVO: de qué piezas habla
  fuentes: [Fuente],
  vistas: [{ entrada | hilo, afirmaciones, corrige }],   // dónde apareció, y si llegó mal
  origen: 'separar' | 'desgranar' | 'investigar' | 'tuyo',
  desmiente: n,                          // cuántas veces llegó diciendo otra cosa
  also: bool, creado, actualizado
}
```

**`corto`** lo piden marca y las vistas. `app/vistas/vistas.js` ya lo usa si existe y, si no, corta el arranque del enunciado. Lo escribe la IA en la misma llamada que el hecho, sin coste aparte.

**El estado sale de las fuentes**, como hoy: confirmado (un organismo oficial o dos medios de referencia distintos, contados por dominio), una fuente o fuentes menores; la memoria añade *en disputa* y *superado*.

**Una cifra solo se da por confirmada si se ha visto en su fuente** (añadido el 05-12, tras el banco). En el banco con IA real, Haiku dio por confirmado un euríbor de noviembre del 3,347 % que no está en ninguna fuente: el dato oficial es el 3,314 % (nota del Banco de España del 01-12-2026). Así funciona la comprobación:
- el motor lee con `o.lee(url)` hasta dos de las fuentes que cita y busca la cifra, normalizada (3,314 = 3.314);
- si no aparece en ninguna, `verificada: false` y el hecho no puede estar *confirmado*: baja a *una fuente* o a *fuentes menores*, según sus fuentes;
- si no se pudo leer ninguna, `verificada: null`;
- el **dato bueno** de una galerada (`corrige`) solo se enseña como confirmado con `verificada: true`; si no, la nota del corrector dice que está por comprobar.

**Los indicadores oficiales tienen su serie fija** (`motor/series.js`): el euríbor a un año (media mensual, del Banco de España), el IPC (del INE, adelantado y definitivo), el paro de la EPA (del INE, total y de menores de 25), la revalorización de las pensiones (de la Seguridad Social), el SMI (del BOE)… Si el texto habla de uno de ellos, el motor usa esa serie, dice su periodo y cita al organismo. Así el mismo dato sale igual, lo diga quien lo diga: es la neutralidad, comprobada con los casos gemelos del banco. **Lo pendiente no es un estado, es una fecha:** un hecho con `vence` en el futuro se enseña como pendiente («Fechas que esperan», nombre del 07) y ese día se vuelve a mirar, solo ese hecho.

### 2.3 Voz, Paja, Relacion, Hilo y Nota

Como en el borrador, con dos añadidos:

```
Voz      { id, quien, dice, sobre: idHecho | '', entrada | hilo, fuente: Fuente | null }   // quien: '' si no tiene nombre (fase 4: separar.quienDe)
Paja     { id, texto, veredicto, por, entrada }
Relacion { id, de: idHecho, a: idHecho,
           tipo: 'explica' | 'consecuencia' | 'contradice' | 'amplia' | 'ejemplo' | 'actualiza',
           porque, sostiene: 'fuente' | 'tuya', fuentes: [Fuente] }
Hilo     { id, pregunta, desde: idHecho | idEntrada | '',
           estado: 'abierto' | 'investigado' | 'descartado',          // NUEVO: 'descartado'
           resultado: { hechos: [ids], relaciones: [ids] } | null }
Nota     { id, texto, sobre: idHecho | idPieza | '', cuando }         // NUEVO: también sobre una pieza
```

En `Relacion`, `de` es la causa y `a` el efecto, como ya leen las vistas. Las relaciones viven dentro de un proyecto. Lo que une dos proyectos no es una relación: es un hecho con la misma `huella` en los dos, y lo calcula `relacionar.entre` (§ 3.6).

### 2.4 Pieza (nueva)

```
Pieza {
  id, nombre, corto,
  tipo: 'persona publica' | 'lugar' | 'obra' | 'evento' | 'concepto' | 'organismo' | 'equipo',
  hechos: [idHecho],                     // lo que se sabe de ella, con fuente
  lugar: { nombre, lat, lon } | null,
  ahora: { en, desde, hecho } | null,    // dónde está hoy (un jugador, su club), con el hecho que lo dice
  horario: { desde, hasta, no: [fechas], horas: [ini, fin] } | null,   // un plan: cuándo se puede
  origen: 'motor' | 'tuyo'
}
```

Una pieza es aquello sobre lo que se construye: un jugador en tu once, Cortylandia en tu plan, *Perfect Days* en tu sala. No tiene datos propios: `ahora` y `horario` salen de hechos con fuente, y cada uno dice cuál. Nunca es una persona privada, y no lleva fotos de personas.

### 2.5 Obra (antes `noticias`)

```
Obra {
  id, tipo: 'relato' | 'lamina',
  forma: 'noticia' | 'apuntes' | 'sala'                 // relato
       | 'campo' | 'dias' | 'mapa' | 'pizarra',         // lámina ('pizarra', a la espera del 07)
  titular, creado, actualizado,

  // el relato: los mismos campos que la Noticia del borrador, para que componer.comprueba no cambie
  entradilla, seleccion: [idHecho],
  apartados: [{ titulo, parrafos: [{ texto, hechos: [ids] }] }],    // en la sala, cada apartado es una pared
  nosabe: [texto], fuentes: [Fuente],

  // la lámina
  fondo: { tipo: 'campo' | 'dias' | 'mapa', equipo?, desde?, hasta?, zona?: { lat, lon, zoom } },
  sitios: [{ id, pieza: idPieza | '', hecho: idHecho | '', texto,
             x?, y?, dia?, hora?, tuyo: bool }],

  comprobacion: { ok, problemas: [{ tipo, donde, texto }], avisos: [...], cuando },
  publicada: { id, url } | null
}
```

Dos formas y una sola guarda por forma: el relato lo comprueba `componer.comprueba`, tal como está; la lámina, `compruebaLamina` (§ 3.7). Un desgranado deja la obra empezada, con sus huecos vacíos: los epígrafes del tema son apartados sin párrafos; los días del plan, una lámina con `fondo.desde` y `fondo.hasta` y ningún sitio; los once puestos, sitios sin pieza.

---

## 3. Las operaciones del motor

Módulos en `motor/`, con el mismo formato que `separar.js`: funcionan en el navegador y en Node. En la fase 3 las que usan IA se ejecutan en el servidor, dentro del intermediario: el navegador manda solo la entrada, y las instrucciones y los dominios fiables se montan en el Worker. Eso arregla el error 400 de las cuentas (02).

| Operación | Firma | Devuelve | ¿IA? | Coste por uso |
|---|---|---|---|---|
| empezar | `empezar(proyecto, comienzo, o)` | `{ proyecto, puerta, duda, entrada, informe, opciones }` | Una llamada (la de separar o desgranar); ninguna si la entrada está en caché | 0,020 USD con Haiku o 0,088 con Sonnet (medido) |
| reconocer | `reconoce(comienzo)` | `{ puerta, tipo, duda }` | No | 0 |
| separar | `separar(entrada, o)` (existe) | `Separacion` | Sí, con búsqueda | 0,020 / 0,088 (medido) |
| desgranar | `desgranar(entrada, o)` | `Separacion`, con premisa, piezas y obra empezada | Sí, con búsqueda | Lo mismo (estimación) |
| opciones | `opciones(proyecto, o)` | `[Opcion]` | No | 0 |
| investigar | `investigar(proyecto, pedido, o)` | `{ proyecto, informe, hechos, relaciones }` | Sí, salvo que el proyecto ya lo sepa | Unos 0,02 con Haiku o 0,07 con Sonnet (estimación) |
| relacionar | `tuya(tema, de, a, tipo, porque)` y `quita(tema, id)` (existen) | `{ tema, relacion }` o `{ error }`; el proyecto | No | 0 |
| | `propone(proyecto, o)` | `{ proyecto, relaciones }` | Sí, sin búsqueda | Unos 0,011 (estimación) |
| | `entre(proyectos)` | `[{ huella, corto, en }]` | No | 0 |
| componer | `redacta(proyecto, pedido, o)` | `{ proyecto, obra, comprobacion }` | Sí, sin búsqueda | Unos 0,03 (estimación) |
| | `comprueba(tema, noticia)` (existe) | `{ ok, problemas, avisos }` | No | 0 |
| láminas | `compruebaLamina(proyecto, obra, o)` | `{ ok, problemas, avisos }` | No | 0 |
| | `lamina(proyecto, idObra)` | lo que se pinta | No | 0 |
| vistas | `tiempo(tema, o)`, `red(tema)`, `causa(tema, o)`, `mapa(tema)` (existen) y `huecos(tema)` | lo que se pinta | No | 0 |
| memoria | `incorpora(mem, sep, o)` (existe) | `{ nuevos, unidos, actualiza, disputa, arbitrajes }` | Solo si duda | Unos 0,003 por arbitraje |
| diario | `diario(proyectos, hoy)` y `vencen(proyectos, hoy)` | lo que ha cambiado, lo que vence | No | 0; comprobar un pendiente es un `investigar`, una vez para todos |
| compartir | `publicar(proyecto, idObra)`, `sigue(publicada)` | `{ id, url }`; un proyecto | No | 0 |

### 3.1 empezar

```
empezar(proyecto | null, comienzo, o) → { proyecto, puerta, duda, entrada, informe, opciones }
  comienzo: { texto?, url?, imagen?, de? }           // de: 'whatsapp', 'instagram', 'escrito'…
  o: { llama, lee, hoy, modelo?, puerta?, cache? }   // puerta: la que elige la persona con el interruptor
```

Pasos: reconoce la puerta (sin IA); calcula la huella de la entrada y, si está en la caché, usa lo ya separado (coste 0); si no, separa o desgrana; lo incorpora al proyecto (§ 3.9) y calcula las opciones.

Con `proyecto` nulo devuelve un proyecto sin guardar: es la galerada antes de decidir. Cuando la persona pulsa «Llévalo a un proyecto», o elige uno de los suyos, la app vuelve a llamar a `empezar` con ese proyecto, y la entrada sale de la caché sin gastar otra vez.

### 3.2 reconoce

Reglas en código, sin IA, y probadas con los seis comienzos de `05-PRODUCTO.md` (§ 2) y los trece del 07 (§ 2). Por ejemplo:
- un enlace, una captura o un texto reenviado se separan;
- una frase entre comillas con una firma («… Jorge Luis Borges») es una cita: se separa;
- un texto que acaba en interrogación es una pregunta: se desgrana, separando antes su premisa;
- un nombre, un título, «Tema 7: …» o un resultado («Real Madrid 1–2 Alavés») se desgranan;
- un rango de fechas con palabras de plan («del 20 al 6», «viaje», «planes») es un plan.

Si dos reglas chocan, devuelve `duda: true` y la app enseña el interruptor «¿Lo compruebo o lo desgrano?».

### 3.3 separar y desgranar

```
Separacion {
  tipo, original, de_que_va, estado,
  afirmaciones: [Afirmacion],            // separar
  premisa: Afirmacion | null,            // desgranar una pregunta
  grano: [{ enunciado, corto, cifra, fecha, lugar, cambia, vence,
            fuentes, de: [idsAfirmacion], corrige, also, piezas: [nombres] }],
  dicho: [Voz], paja: [Paja],
  also: { hecho, fuentes } | null,
  hilos: [pregunta],
  piezas: [Pieza], obra: Obra | null,    // al desgranar
  entrada: Entrada, coste
}
```

**separar** existe y no cambia su forma de trabajar: afirmaciones literales con su sitio en el texto, cinco veredictos, las 11 reglas de ERA y búsqueda solo en dominios fiables. Cambia lo que pide por cada hecho: además del enunciado, `corto`, `cifra`, `fecha`, `lugar`, `cambia` y `vence`. Hay que volver a medirlo con el banco (coste y veredictos) antes de darlo por bueno.

**desgranar** es nuevo: la misma llamada, con las mismas herramientas y otras instrucciones. Devuelve la misma forma, para que la memoria lo incorpore igual, más las piezas y la obra empezada con sus huecos. En `modo: 'estudiar'`, lo dicho va a voces como contenido, nunca a la paja.

**El modelo.** Por defecto, Haiku 4.5 con dos búsquedas básicas; Sonnet 4.6 cuando la persona pide «Míralo a fondo» (`o.modelo`). Lo confirma el banco antes de abrir la beta (`05-PRODUCTO.md`, § 3.2).

### 3.4 opciones

```
opciones(proyecto, o) → [Opcion]                     // de 3 a 5, en orden
  o: { hoy, otros: [{ id, titulo, huellas }] }       // otros: los demás proyectos de la persona
opciones.deForma(tipo, comienzo) → [Opcion]          // el primer tiempo: plantilla por tipo, sin IA

Opcion {
  id, verbo, texto,                      // «Monta tu once del Madrid 2027-2028»
  hace,                                  // una línea: qué pasa al pulsar
  deja: 'vista' | 'obra' | 'fecha' | 'hecho' | 'nota',
  vista: 'tiempo' | 'red' | 'causa' | 'mapa' | '',
  forma: 'noticia' | 'apuntes' | 'sala' | 'campo' | 'dias' | 'mapa' | '',
  gasta: 0 | 'separacion' | 'hilo', usd,
  nombra: [ids],                         // hechos, hilos, piezas o huecos del proyecto (en el primer tiempo, la entrada): nunca vacío
  accion: { op: 'investigar' | 'redactar' | 'lamina' | 'vista' | 'nota' | 'compartir' | 'repasar' | 'unir', ...ids }
}
```

Fuentes, por este orden: lo que vence pronto; los hilos abiertos; los huecos de las vistas (`huecos(tema)`, con los mismos tipos que `alPedir`); los huecos de la obra empezada; construir, si aún no hay obra; repasar y seguir; y lo que comparte con otros proyectos.

Reglas que se comprueban en código:
1. de 3 a 5;
2. al menos una deja una obra, y al menos una no gasta;
3. `nombra` no está vacío y todos sus ids existen;
4. el texto no lleva cifras ni nombres propios que no estén en los hechos o piezas que nombra: las opciones no afirman nada (regla del 07);
5. `vista`, `gasta` y `usd` los pone el código, nunca la IA;
6. dos proyectos distintos no reciben la misma lista (prueba con los seis comienzos).

### 3.5 investigar

```
investigar(proyecto, pedido, o) → { proyecto, informe, hechos: [ids], relaciones: [ids], usd }
  pedido: { hilo } | { hecho } | { hueco: accion } | { pregunta } | { vence: idHecho }
```

Primero mira si el proyecto ya lo responde (hechos parecidos a la pregunta, con `separar.parecido`): si sí, devuelve esos hechos y no llama. Si no, hace una llamada con búsqueda en dominios fiables que trae hechos nuevos (atómicos, con fuente y con los campos de § 2.2), relaciones con el hecho de partida (tipo, porqué y fuente), voces e hilos. Lo incorpora con la memoria y marca el hilo como investigado.

Con `{ vence }` es la comprobación de un pendiente: pone `comprobado` y, si el dato ha cambiado, el nuevo hecho *actualiza* al viejo, que queda superado. Se hace una vez por huella y el resultado vale para todos los proyectos que tienen ese hecho.

### 3.6 relacionar

- **`tuya(tema, de, a, tipo, porque)`** y **`quita(tema, idRelacion)`** existen y no cambian. No mutan el proyecto y no usan IA.
- **`propone(proyecto, o) → { proyecto, relaciones }`** es nuevo: Haiku sin búsqueda recibe los hechos (id, corto, enunciado y fuentes) y propone relaciones con su porqué. El código descarta las que no se apoyan en una fuente de los dos hechos y las que ya están. Quedan con `sostiene: 'fuente'`. Coincidir no es causar (regla 4 de ERA).
- **`entre(proyectos) → [{ huella, corto, en: [{ proyecto, hecho }] }]`** es nuevo y sin IA: los hechos vivos con la misma huella en dos o más proyectos. La opción «Une los dos proyectos» copia al segundo los hechos del primero que explican el compartido, con su huella; las relaciones siguen dentro de cada proyecto.

### 3.7 componer y las láminas

**`componer.redacta(proyecto, { forma, seleccion, orden? }, o) → { proyecto, obra, comprobacion }`** es nuevo. La IA redacta, sin búsqueda, solo con los hechos de `seleccion` y sus voces. El código pasa `comprueba`; si falla, hay un segundo intento con los problemas delante, y si vuelve a fallar la obra se entrega con los problemas a la vista para que los arregle la persona. Con `ok: false` no se publica nunca.

**`componer.comprueba(tema, noticia) → { ok, problemas, avisos }`** existe. Acepta una obra de tipo relato tal cual, porque tiene los mismos campos que la Noticia del borrador. Sus cuatro reglas no cambian: cada párrafo cita hechos elegidos y vivos; toda cifra está en un hecho citado, con el redondeo admitido; lo dicho va atribuido; lo que está en disputa se cuenta como abierto. Lleva dos añadidos (§ 5).

**`laminas.compruebaLamina(proyecto, obra, o) → { ok, problemas, avisos }`** es nuevo (`motor/laminas.js`) y sin IA:
1. cada sitio con `pieza` o `hecho` se apoya en hechos que existen y no están superados; si no, es un problema;
2. si un hecho del sitio `cambia` y su `comprobado` tiene más de 30 días o está vacío, es un aviso, «sin comprobar», y la pieza se pinta en gris;
3. en el campo, si el fondo tiene `equipo` y la pieza tiene `ahora.en` distinto, es un aviso con el hecho que lo dice. Es lo de Carvajal. Es aviso y no problema porque un once soñado puede llevar a quien todavía no está, como Nico Paz;
4. en los días, un sitio fuera de `horario.desde`–`horario.hasta`, o en un día de `horario.no`, es un problema («El 25 no hay pases»); dos sitios que se pisan en hora el mismo día, un aviso;
5. lo que lleva `tuyo: true` no se comprueba.

**`laminas.lamina(proyecto, idObra) → { fondo, sitios }`** devuelve cada sitio con su pieza, sus hechos, su estado y sus avisos, listo para pintar.

### 3.8 vistas

`tiempo(tema, o)`, `red(tema)`, `causa(tema, o)` y `mapa(tema)`, con `leeFecha`, `relacionesValidas` y `CAUSALES`, existen y no cambian. Son funciones puras, sin IA. La flecha causal va de `de` (la causa) a `a` (el efecto).

Se añade al mismo módulo **`huecos(tema) → [accion]`**: lo que falta en el proyecto, con los mismos tipos y campos que `alPedir` (`hueco`, `sin-fecha`, `suelto`, `eslabon`, `antes`, `despues`, `encaja`, `sin-lugar`, `investigar` y `puente`). Lo usa `opciones` para no depender de la pantalla. Las vistas interactivas siguen calculando sus preguntas como hoy, y una prueba comprueba que las dos listas coinciden con el ejemplo del euríbor.

### 3.9 memoria

`memoria.incorpora(mem, sep, o)` existe: junta lo repetido, deja que Haiku arbitre solo cuando duda (lo mismo, una actualización, una contradicción o cosas distintas), marca lo superado y lo que está en disputa, y numera los hechos como H + n.

Se llama con el proyecto como `mem`, porque tiene `hechos`, `entradas` y `n`, y siempre sobre una copia. La envuelve **`incorporaEnProyecto(proyecto, sep, o) → { proyecto, informe }`**, que además:
- guarda la entrada completa, con sus afirmaciones, y no solo el resumen;
- añade voces, paja, hilos, piezas y la obra empezada;
- pasa a `proyecto.relaciones` las relaciones que la memoria deja dentro de cada hecho («actualiza» y «contradice»), con `sostiene: 'fuente'`;
- pone `actualizado` y `mod`.

Los dos cambios que hacen falta dentro de `incorpora` están en el § 5.

### 3.10 el diario

```
diario(proyectos, hoy) → {
  cambios: [{ proyecto, hecho, que: 'superado' | 'en disputa' | 'cumplido' }],   // desde la última visita
  fechas:  [{ proyecto, hecho, vence }],           // «Fechas que esperan»: de hoy a siete días
  aMedias: [{ proyecto, que: 'hueco' | 'suelto' | 'obra', ids }],
  repaso:  [{ proyecto, hechos }],                 // estudio: repetición a 1, 3, 7, 16 y 35 días
  entre:   relacionar.entre(proyectos),
  cerrar:  [idProyecto]                            // los que han pasado su `para`
}
vencen(proyectos, hoy) → [{ huella, hecho, proyectos }]
```

Sin IA. Si no ha cambiado nada, `cambios` va vacío y la portada lo dice; no se rellena con noticias generales. `vencen` alimenta al cron del intermediario, que comprueba cada huella una sola vez con `investigar(…, { vence })` y reparte el resultado entre todos los proyectos que la tienen.

### 3.11 compartir

- **`publicar(proyecto, idObra) → { id, url }`**, sobre `/n`, que ya existe. Publica la obra con sus hechos y sus fuentes; las notas, solo si la persona lo marca.
- **`sigue(publicada) → Proyecto`**: la copia de quien la recibe, sin las notas del autor, sin cuenta y sin IA.
- **Los carteles** (la galerada, el once, el plan) se dibujan en el navegador, sin IA.

---

## 4. La interfaz entre la app y las vistas

### 4.1 Las vistas: ya existe y no cambia

```
andalsoVistas.pinta(contenedor, tipo, datos, { alTocar(idHecho), alRelacionar(de, a, tipo), alPedir(accion), alQuitar(rel) })
  tipo:  'tiempo' | 'red' | 'causa' | 'mapa'      // en pantalla: Tiempo, Conexiones, Causa y efecto, Mapa
  datos: { tema, tiempo | red | causa | mapa }    // tema = el proyecto; si falta la vista y está motor/vistas.js, se calcula
  → { el, tipo, actualiza(datos), foco(id), encaja(), ampliar(si), deshacer(), destruye() }
```

Lo que hace la app con cada llamada:

| Llamada | Cuándo llega | Lo que hace la app | ¿IA? |
|---|---|---|---|
| `alTocar(idHecho)` | La persona toca un hecho | Abre su ficha: enunciado, estado, fuentes, dónde apareció, voces y notas | No |
| `alRelacionar(de, a, tipo)` | Dibuja desde el asa de un hecho hasta otro | Llama a `relacionar.tuya(proyecto, de, a, tipo, porque)`. Si devuelve error, lo enseña; si no, guarda y llama a `actualiza(datos)` | No |
| `alQuitar(rel)` | Deshace una relación suya recién hecha | Busca la suya con ese `{ de, a, tipo }` y llama a `relacionar.quita(proyecto, id)` | No |
| `alPedir(accion)` | Toca un hueco o una pregunta de la vista | Enseña qué va a hacer y cuánto cuesta. Si la persona dice que sí, llama a `investigar(proyecto, { hueco: accion }, o)`. Nunca se lanza sola | Solo si la persona confirma |

Los tipos de `accion` son los que ya da la vista, todos con su `pregunta`: `hueco` {desde, hasta, dias}, `sin-fecha` {id}, `suelto` {id}, `eslabon` {de, a}, `antes` {id}, `despues` {id}, `encaja` {id}, `sin-lugar` {id}, `investigar` {id} y `puente` {de, a}. Los mismos huecos alimentan las opciones a través de `huecos(tema)` (§ 3.8).

Las vistas ya usan `h.corto` si existe y `cifra.hasta` para las horquillas; por eso el contrato añade `corto` a cada hecho.

### 4.2 Las láminas: nuevas, con la misma forma

```
andalsoLaminas.pinta(contenedor, forma, datos, { alTocar(id), alPoner(sitio), alMover(sitio), alQuitar(idSitio), alPedir(accion) })
  forma: 'campo' | 'dias' | 'mapa'
  datos: { proyecto, obra, lamina }                // lamina = laminas.lamina(proyecto, idObra)
  → { el, forma, actualiza(datos), foco(id), deshacer(), destruye() }
```

- `alPoner` y `alMover`: la app cambia `obra.sitios`, llama a `compruebaLamina` y repinta. Sin IA.
- `alQuitar`: quita el sitio, con deshacer.
- `alTocar`: abre la ficha de la pieza o del hecho.
- `alPedir({ tipo: 'comprobar', ids })`: es «Comprueba a los once». Un `investigar` con búsqueda, siempre con el coste a la vista y el sí de la persona.

Mismas normas que las vistas: sin dependencias ni red; lo tuyo en verde; el fondo dibujado a línea, sin plantillas de colores; sin fotos de personas. La Pizarra y Frente a frente que propone el 07 entrarían como formas nuevas con esta misma interfaz, cuando estén definidas.

---

## 5. Lo que cambia en lo ya hecho

| Archivo | Cambio | Por qué | ¿Rompe pruebas? |
|---|---|---|---|
| `motor/separar.js` | El prompt pide por hecho `corto`, `cifra`, `fecha`, `lugar`, `cambia` y `vence`; la entrada lleva `huella`; el modelo por defecto pasa a Haiku si el banco lo confirma | Las vistas y la marca necesitan `corto`; las láminas, `cambia`; el diario, `vence`; la caché, `huella`; el coste, Haiku | No: son campos nuevos. Hay que volver a pasar el banco |
| `motor/memoria.js` | `incorpora` copia a los hechos nuevos los campos que traiga el grano (`corto`, `cifra`, `fecha`, `lugar`, `cambia`, `vence`, `huella`, `piezas`) y, con `o.completa`, guarda la entrada entera | Hoy los pierde: guarda el enunciado, las fuentes y dónde apareció, y de la entrada solo un resumen | No: sin esos campos se comporta igual |
| `motor/componer.js` | `comprueba` lee `tema.modo`: en estudio, los años cuentan como cifras. Y avisa si un párrafo cita un hecho con `vence` futuro sin decir que está pendiente | Hoy se salta los años entre 1900 y 2100 para no dar falsas alarmas en las noticias, pero en historia las fechas son el contenido. Y una previsión no se puede contar como algo que ya ha pasado | No: el ejemplo no tiene `modo` ni `vence`, y lo segundo es un aviso |
| `motor/relacionar.js` | Se añaden `propone` y `entre`; `tuya` y `quita` no cambian | Fase 3 | No |
| `motor/vistas.js` | Se añade `huecos(tema)`; lo demás no cambia | Que las opciones vean los mismos huecos que las vistas, sin depender de la pantalla | No |
| `app/vistas/vistas.js` | Nada | Ya hace lo que pide el contrato | No |
| `app/datos/ejemplo-euribor.json` | Pasa a `nucleo: 2`: `obras` en lugar de `noticias`, `corto` en cada hecho y `modo: 'informarme'`. La fuente del 3,314 % pasa a ser el Banco de España, y la nota del corrector sale del estado del hecho | Que el ejemplo cumpla el contrato y no repita la incongruencia de las capturas | Si alguna prueba de las vistas compara etiquetas del ejemplo, se actualiza la prueba con el ejemplo; la vista no se toca |

Módulos nuevos: `motor/empezar.js` (`reconoce`, `empezar` e `incorporaEnProyecto`), `motor/desgranar.js`, `motor/opciones.js`, `motor/investigar.js`, `motor/laminas.js` (`compruebaLamina` y `lamina`), `motor/diario.js` (`diario` y `vencen`) y `app/laminas/`. En el intermediario, la ruta que ejecuta el motor en el servidor (la `POST /separa` que propone 02, que pasa a llamarse `/empezar`) y los cupos por operación.

---

## 6. Pruebas que tiene que pasar

1. Las 116 pruebas de las vistas siguen pasando.
2. **`reconoce`:** los seis comienzos de `05-PRODUCTO.md` y los trece del 07 dan su puerta; los que chocan dan `duda`.
3. **`opciones`**, con el ejemplo y con los seis comienzos (con la IA simulada): de 3 a 5, al menos una de construir y una gratis, `nombra` válido, ninguna cifra ni nombre que no esté en el proyecto, y ninguna lista repetida entre proyectos.
4. **`compruebaLamina`:** un once con una pieza cuyo `ahora.en` es otro equipo da el aviso (el caso Carvajal); un plan con Cortylandia el 25 de diciembre da el problema; lo tuyo no se comprueba.
5. **`comprueba` en estudio:** «se promulgó en 1810», apoyado en el hecho de la promulgación de 1812, da un problema. En `informarme`, todo sigue igual que hoy.
6. **La galerada:** la nota del corrector nunca contradice el estado del grano. Se prueba sobre cada entrada del banco.
7. **`incorporaEnProyecto`:** el 3,314 % que llega cuatro veces es un solo hecho, con todas sus fuentes y `desmiente: 1`; la entrada queda completa; las relaciones de la memoria pasan a `proyecto.relaciones`.
8. **El modelo:** el banco con Haiku (13 entradas, 2 pasadas) da el coste medio por separación y el porcentaje de hechos confirmados frente a Sonnet. Si Haiku confirma mucho menos, Sonnet se queda para separar y Haiku para todo lo demás.
9. **Sin IA:** sin `o.llama`, todo lo que no la usa funciona con el ejemplo, y lo que la usa devuelve `{ error: 'sin IA' }`.
10. **El banco de comienzos** (`herramientas/banco/empezar-casos.json`, 34 casos, y su corredor `empezar.mjs`): su `puntua` supone hoy `{ camino, hechos, opciones: [{ titulo, accion }] }`. Se adapta a esta forma (`puerta`, `proyecto.hechos`, `opciones[].texto` y `opciones[].accion`) antes de medir `empezar` con la IA real.

---

## 7. Migración

- **Del núcleo 1 al 2.** `obras = tema.obras || (tema.noticias || []).map(n => ({ ...n, tipo: 'relato', forma: 'noticia' }))`; `modo`, por defecto `'informarme'`; `piezas: []`. Los hechos sin `corto` siguen funcionando: las vistas cortan el enunciado.
- **Los temas de la Mesa (`aa_temas`).** Cada tema pasa a ser un proyecto, con su modo (`noticia` → `informarme`, `estudio` → `estudiar`). Sus bloques con fuente pasan como hechos con `origen: 'tuyo'` y el estado que den sus fuentes; los que no tienen fuente, como notas. Sus relaciones entre bloques pasan con `sostiene: 'tuya'`. Todo en verde, porque el motor no lo comprobó.
- **Los escenarios (`aa_escenarios`, los que llevan `esc`).** Cada uno pasa a ser un proyecto. Las preguntas de sus capas, entradas de tipo `pregunta`; sus elementos, piezas sin hechos, que las láminas enseñan como «sin comprobar». El escenario da la forma de la obra: `mapa` → `mapa`, `plan` → `dias`, `campo` → `campo`, `museo` → `sala`; `constelacion` no tiene obra y se ve en Conexiones.
- **La sincronización.** `/temas` sigue igual: una clave por proyecto y gana el `mod` mayor. Mientras convivan las apps viejas, la Mesa y los escenarios tienen que ignorar lo que lleve `nucleo`, igual que la Mesa ya ignora lo que lleva `esc`.
