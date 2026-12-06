Estado: medido y cambiado en el motor (06-12-2026), sin aplicar todavía en la app de escenarios. Sin llamadas a la IA ni gasto: todo sale de lo ya grabado y de Wikipedia, que es gratis. La búsqueda del intermediario queda como **propuesta** (§ 5), que no se ha aplicado.

# 16h · Las fuentes de articular

## 1. El problema
«Todo es verdad» (`docs/equipo/CONCEPTO.md`) no se sostiene si dos de cada tres ideas se apoyan en un blog. El laboratorio de `motor/articular.js` (16e) lo vio con IA real: muchas fuentes eran blogs y 19 de las 35 cifras comprobadas no estaban en su fuente.

## 2. La línea base (lo grabado, sin tocar)
Datos: las 15 articulaciones con IA real del 06-12 (`docs/banco/articular-2026-12-06-{haiku,haiku-v2,sonnet}.json`) y, para comparar, los 7 temas del bucle de la app de escenarios (`docs/bucle/escenario/*.json`). La medición se repite con `node herramientas/articular/fuentes.mjs`. Cada fuente se clasifica con `A.claseFuente`, que usa la misma lista curada que el motor (§ 3).

| Conjunto | Piezas con fuente | Enciclopedia o académica | Institucional u oficial | Prensa de referencia | **Blog u otras** | URL únicas (% otras) |
|---|---|---|---|---|---|---|
| Articular (15 casos) | 166 | 12 % | 7 % | 14 % | **67 %** | 113 (70 %) |
| App de escenarios (7 temas, al empezar) | 70 | 27 % | 10 % | 20 % | **43 %** | 48 (50 %) |

- Por caso, blogs u otras webs: Lisboa, 100 % (las dos veces); el cielo azul, 100 %; Las Meninas, 70 %; la caída de Constantinopla, 67-69 %; Taiwán, 56-71 %; el Barça, 64-73 %; la IA, 50 %; el libre albedrío, 55 %; el euríbor, 44 %. **La sentencia, 0 %**: allí la búsqueda da con el BOE, el Constitucional e Iustel.
- **Cifras**: 46 piezas dan una cifra con fuente y **31 de ellas solo tienen un blog**. De las 35 que se pudieron leer, **16 cifras aparecen en su fuente (46 %)** y 19 no; además, 9 fuentes no se pudieron leer.
- Los blogs no se repiten: hay 66 dominios distintos en 111 piezas débiles (cometeelmundo.net, lisbon-trip.com, donporque.com, megafutbol.net…). Con una lista negra no se arregla: hay que ir a buscar a las buenas.

## 3. Lo que cambia en `motor/articular.js` (solo la parte de las fuentes; la API sigue igual)
1. **Clases de fuente** (`A.claseFuente(url)`): hay cuatro, `enciclopedia` (enciclopedias, universidades, revistas académicas y centros de estudio), `oficial` (boletines, tribunales, organismos, museos, turismo oficial y webs propias de lo que se habla), `prensa` (prensa de referencia de todas las líneas, agencias y verificadores) y `otros`. La lista `A.FUENTES` está curada y **se puede ampliar en caliente** (`A.FUENTES.prensa.push('midiario.es')`). Cuenta los subdominios y reconoce por patrón `.edu`, `.ac.xx`, `uni-…`, `.gob.xx`, `.gov`, `.int`, `europa.eu` y `.museum`. Lo que entra lo hace por ser de fiar, no por salir en los datos: academia.edu, ResearchGate, Scribd o la sección SEO de un diario se quedan en `otros`.
2. **La mejor fuente manda.** Cada pieza junta `fuente`, `fuentes` y la de su cita (solo si la cita es válida), y las ordena según lo que se ha traído (`A.PREFIERE`): en una sentencia, primero lo oficial; en una noticia, lo oficial y luego la prensa; en el resto, primero la enciclopedia o lo académico. A igual clase, se respeta el orden de la IA. La mejor queda en `fuente` y todas en `fuentes`; además se añade `clase_fuente`.
3. **Débil.** Una pieza que solo se apoya en blogs u otras webs lleva `debil: true`. Si además da una cifra y la IA la había dado por «comprobada», pasa a **«sin confirmar»** (con `rebaja: 'blog'`): un blog no comprueba una cifra. La verificación trae el recuento (`verificacion.clases`) y avisa cuando más de la mitad de las piezas son débiles.
4. **El prompt pide mejores fuentes**, sin gastar más llamadas: enciclopedias y universidades, organismos, tribunales y museos, y prensa de referencia, en este orden (en una sentencia, primero el boletín o el tribunal; el orden por tipo lo vuelve a aplicar el motor con `A.PREFIERE`). También pide añadir «Wikipedia», el organismo o el tribunal a la consulta, y dar hasta 3 `fuentes` con la mejor primero. Si solo hay un blog, la idea va como «sin confirmar». El prompt crece unos 450 caracteres (de 9 666 a 10 107; la app de escenarios solo añade los hilos si todo cabe en 15 500 caracteres). **Sin probar con IA real**: es una hipótesis hasta que se pase el banco (§ 6).
5. **`compruebaFuentes`** recorre todas las fuentes de la pieza, de la mejor a la peor, hasta dar con la cifra, y apunta en `fuente_cifra` dónde la encontró. El tope de lecturas sigue en 12.
6. **`refuerzaFuentes(esquema, { referencia })`**: nuevo, opcional y sin IA. Para cada pieza débil, sin fuente o con una cifra que no está en su fuente, busca en una obra de referencia (primero el tema y luego la idea; como mucho 8 consultas, con caché). El artículo tiene que ser el del tema o nombrar algo de la idea; las palabras del tema y las muy corrientes no cuentan como prueba. Con eso:
   - **si la pieza da una cifra**, el artículo trae todas sus cifras (con límites de número y con su %, así que «90 %» no casa con «90 nm») y, a menos de 400 caracteres, otras dos cosas de la idea. Entonces **pasa a ser su fuente**, la cifra queda hallada y, si el motor la había rebajado, vuelve a «comprobado»;
   - **si no da cifras**, sus nombres, años y palabras están juntos en un párrafo. Entonces el artículo queda como **`lectura`** («para seguir leyendo»), **no como prueba**: a mano, solo 5 de 9 de esos parecidos sostenían de verdad la idea. Con `o.anclas = 'fuente'` también cuentan como fuente (es el techo de § 4).
7. **`A.wikipedia({ fetch, idioma, cabeceras })`** es la referencia lista para usar: busca en la API de MediaWiki y trae el texto completo del artículo. Es gratis, no pide clave y admite CORS (`origin=*`), así que funciona **desde el navegador** de cada persona.
8. **`cuerpo(…, { fiables: true })`** es opcional y viene apagado. Limita la búsqueda a 150 dominios de las tres clases buenas, por turnos y en el orden del tipo. El intermediario ya lo acepta (`allowed_domains` → `include_domains` de Tavily, y si no sale nada busca en abierto avisando). Es la palanca grande, pero cuesta créditos (§ 5) y no se ha probado.
9. `aCapa` pasa `clase_fuente`, `fuentes`, `debil` y `lectura` a la capa, para que la app de escenarios pueda decir «también en Wikipedia» o pintar más tenue lo débil sin enseñar la verificación como cara.

Pruebas: `node herramientas/articular/articular.test.mjs` da **101 OK** (las 80 de antes y 21 nuevas, sin red). Siguen pasando las 15 de `herramientas/motor/`, `banco.mjs --seco` y `herramientas/pruebas/esquema.js` (la app con la salida del motor).

## 4. Antes y después, con los mismos datos grabados
Mismos 15 casos, sin llamar a la IA. «Después» es el texto que devolvió la IA, leído con el motor de hoy. «+ Wikipedia» añade `refuerzaFuentes` con `A.wikipedia` (95 consultas gratuitas a es.wikipedia.org).

| | Antes | Después (motor) | + Wikipedia | Techo (+ Wikipedia con `anclas:'fuente'`) |
|---|---|---|---|---|
| Piezas cuya fuente principal es un blog u otra web | **67 %** (111 de 166) | 67 % | **64 %** (107) | 59 % (98) |
| Enciclopedia o académica | 12 % | 12 % | 14 % | 20 % |
| **Cifras dadas por «comprobadas» con solo un blog** | **29** | **0** | 0 | 0 |
| Cifras «comprobadas» con fuente buena | 9 | 9 | 10 | 10 |
| Piezas «comprobadas» | 134 de 176 | 105 | 106 | 106 |
| Piezas marcadas como débiles | (no se marcaban) | 111 | 107 | 98 |
| Lecturas de referencia añadidas («para seguir leyendo») | 0 | 0 | 9 | — |

- **Lo que sí cambia ya: la verdad del estado.** Antes, 29 cifras se daban por «comprobadas» con un blog como única fuente. Ahora ninguna: todas pasan a «sin confirmar», y la que encuentra Wikipedia (la de TSMC y el 90 % de los chips avanzados) vuelve a «comprobado» con su artículo como fuente.
- **Wikipedia confirma 4 piezas con número** (TSMC y el 90 %; Picasso y sus 58 cuadros de 1957; el Dream Team de Cruyff; el triplete de 2008-09), revisadas a mano: las 4 están bien. Deja además 9 lecturas, y de esas solo 5 sostienen de verdad la idea; por eso no cuentan como prueba.
- **Las cifras de actualidad no están en Wikipedia.** Solo 2 de las 46 cifras con fuente aparecen en su artículo, porque son el euríbor, el empleo y la IA, los precios de Lisboa o el apagón. Esas cifras hay que buscarlas en el organismo o en la prensa (P3).
- **Con lo grabado, no se puede subir mucho más.** Cada idea trae una sola fuente: la IA eligió el blog entre lo que le devolvió Tavily, y no se guardaron los demás resultados. El cambio grande está en la búsqueda (el prompt nuevo, ya hecho, y P3), y eso solo se puede medir con IA real (§ 6).
- Cifras halladas en su fuente: siguen en **16 de 35 (46 %)**, porque leer las fuentes no cambia con datos grabados. Con el prompt nuevo, `compruebaFuentes` las busca en todas las fuentes de cada idea, y es ahí donde debería subir.
- La app de escenarios, que tiene su propio prompt, ya iba mejor: 39-43 % de blogs según el momento (sus archivos cambiaron mientras se medía). Si adopta `refuerzaFuentes`, gana lo mismo.

Para repetirlo: `node herramientas/articular/fuentes.mjs` (sin red) y `NODE_USE_ENV_PROXY=1 node herramientas/articular/fuentes.mjs --wikipedia [--anclas] --guarda docs/banco/fuentes-2026-12-06.json`. El detalle de cada pieza reforzada o con lectura, y de su página, está en ese JSON.

## 5. Propuesta para el intermediario (no aplicada: `proxy/` no es de este carril)
Tavily, plan gratuito: 1000 créditos al mes (`TAVILY_MES`); la búsqueda avanzada cuesta 2 y la básica 1. `include_domains` admite hasta 300 dominios y `exclude_domains` hasta 150 ([documentación de la API de Tavily](https://docs.tavily.com/documentation/api-reference/endpoint/search), consultada el 06-12-2026 a través de un buscador, porque esta máquina no llega a docs.tavily.com). Hoy una articulación hace de media **2,9 búsquedas: unos 5,7 créditos**. Restada la reserva del hilo del día, caben unas 150 articulaciones al mes.

| # | Cambio | Dónde | Créditos de Tavily | Riesgo | Recomendación |
|---|---|---|---|---|---|
| P1 | **Wikipedia directa para fechas y cifras**: `refuerzaFuentes` + `A.wikipedia` después de articular | Navegador (app de escenarios) | **0** (sin IA, sin clave) | Bajo. Wikimedia limita por IP: desde esta máquina, con la salida compartida, hubo muchos 429 y hubo que reintentar. Desde el navegador de cada persona no pasa, y con caché bastan 8 consultas por tema. El texto de Wikipedia se edita: es «enciclopedia», no «oficial». | **Sí, ya.** Es gratis y deja 4 cifras con su fuente y 9 lecturas, aunque la proporción de blogs solo baja de 67 % a 64 %. Lo monta el agente de la app, sin tocar el intermediario. |
| P2 | **Consultas que piden la referencia**: en la descripción de `buscar_web`, «para historia, ciencia, arte o ideas, tipo general y añade Wikipedia, el organismo o el tribunal» (ya va en el prompt de articular) | `viaBedrockCon`, descripción de la herramienta | 0 | Muy bajo | Sí, con el banco de § 6 |
| P3 | **Primero en fuentes fiables y, si no, en abierto**: el motor manda `allowed_domains` (`cuerpo(…, {fiables:true})`). Hay que **subir el tope de 150 a 300** (el de Tavily) y **repetir en abierto también con menos de 3 resultados**, no solo con 0 | `atender` (saneado de `tools`) y `buscarTavily` | +2 por búsqueda que caiga a abierto. Con un 25 % estimado de caídas, de unos 5,7 a unos 7,1 por articulación (+25 %); en el peor caso, el doble (11,4) | Medio: pierde fuentes buenas que no están en la lista (un museo pequeño, una revista especializada) y hay que mantener la lista. | Probarlo en el banco: si los blogs bajan de 67 % a menos del 30 % con menos de +40 % de créditos, se enciende por defecto |
| P4 | **`exclude_domains`** con las granjas de contenido vistas (lista viva, como mucho 150) | `buscarTavily` | 0 | Bajo, pero el efecto es pequeño: hay 66 dominios débiles distintos en 111 piezas | Como complemento de P3, no en su lugar |
| P5 | **Preferir es.wikipedia.org** cuando la entrada es de historia, arte, ciencia o ideas: si Tavily no devuelve Wikipedia, añadir el resumen del artículo como resultado `[W]` (API de MediaWiki, con caché KV de 7 días) | `buscarTavily` o una ruta `/referencia` | 0 | Medio: la salida de Cloudflare es compartida (429 de Wikimedia); habría que poner un User-Agent con contacto (que decide el fundador) y una caché. La latencia sube entre 0,3 y 0,8 s. | Solo si P1 no basta: P1 hace lo mismo sin tocar el servidor |
| P6 | `country` de Tavily | — | 0 | Sube resultados del país, no su calidad: más blogs españoles | **No** |

## 6. Lo que falta medir y lo que cuesta
- **El prompt nuevo y P3 solo se pueden medir con IA real.** El banco ya está preparado (`herramientas/articular/banco.mjs`, que guarda el texto y permite volver a medir con `fuentes.mjs`). Hay que pasar los 10 casos con Haiku dos veces, con el prompt nuevo solo y con `fiables`: **20 llamadas, unos 0,76 USD de los créditos de AWS y unos 115-140 créditos de Tavily** (entre el 12 y el 14 % del mes). Antes hace falta el «sí» del director financiero y del fundador.
- Criterio para adoptar P3: que los blogs bajen de 67 % a menos del 30 %, que las cifras halladas en su fuente pasen del 46 % a más del 70 % y que los créditos no suban más de un 40 %.

## Archivos
- `motor/articular.js`: clases, orden, piezas débiles, `refuerzaFuentes`, `wikipedia` y `fiables`.
- `herramientas/articular/articular.test.mjs`: 101 pruebas sin red.
- `herramientas/articular/fuentes.mjs`: la medición (`--wikipedia` para reforzar; detrás de un proxy, con `NODE_USE_ENV_PROXY=1`).
- `docs/banco/fuentes-2026-12-06.json`: el detalle por caso y qué piezas se reforzaron, con qué página.
