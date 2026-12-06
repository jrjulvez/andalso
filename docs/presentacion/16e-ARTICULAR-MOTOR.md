Estado: hecho (06-12, 00:15 UTC). `motor/articular.js` listo para adoptar; 80 pruebas sin red pasan; banco con IA real pasado (10 entradas con Haiku, 2 con Sonnet, 3 repetidas tras arreglar el prompt: 16 llamadas a la IA, 0,81 USD). Pendiente: la calidad de las fuentes (mucho blog) y llevarlo a `mesa/escenario/` (otro agente).

# 16e · El laboratorio de articulación (`motor/articular.js`)

## Qué hace
Lo que traes, sea lo que sea, se convierte en un **esquema que relaciona ideas**, verificado, con la forma y el escenario que le van.
Manda `docs/equipo/CONCEPTO.md`: «vale para todo» y «la app se adapta al tema». **No son seis plantillas.** Los seis tipos de prueba van en el prompt como *ejemplos guía*, y la IA decide la forma, es decir, los papeles de las ideas (con los suyos propios si hace falta), y el escenario en que se pinta.

Lo que devuelve, en una sola llamada:
- **tipo**: `noticia | hecho | filosofica | geopolitica | sentencia | ia | otro`. Si es `otro`, `tipo_libre` dice qué es: «un cuadro», «un fenómeno físico», «un viaje planificado»…
- **centro**: lo que se sabe, lo que no, su estado, quién lo dice, la fuente y la fecha.
- **papeles**: la forma elegida para esta entrada. Con la filosófica salen posturas, argumentos y contraargumentos; con Las Meninas, «lo que se ve», «lo que significa», «cómo se hizo» y «lo que provoca».
- **ideas**: cada una con su papel, su `quien`, su `fecha`, su `fuente` y su `estado`. Según el escenario llevan además `lugar{lat,lon}`, `dia`/`orden`, `sala`, `campo{x,y}` y `cita{texto,autor,fuente}`.
- **relaciones**: `explica | consecuencia | contradice | sostiene | responde | amplia | ejemplo | depende | precede | ruta`, cada una con su porqué.
- **reflexiona**: qué se te escapa, qué se contradice (entre qué ideas) y qué no se sabe.
- **escenario**: uno de `mapa | tiempo | museo | constelacion | campo | actores | causa | ideas`, con su porqué, sus alternativas y qué función de `motor/vistas.js` lo pinta mientras no tenga la suya.
- **sigue**: 4 opciones personales: dónde vives, cruce con tus temas, lo que no se sabe y decide tú. Las genéricas se quitan.

## API
```js
const A = require('./motor/articular.js');            // navegador: window.andalsoMotor.articular
A.reconoce('¿Tenemos libre albedrío?')                 // → {tipo:'filosofica', pista:'libre albedrio'}  (pista local; decide la IA)
A.cuerpo(entrada, {perfil, previo, modelo})            // cuerpo de mensajes para POST a api.andalso.news (Haiku, 3 búsquedas, 7000 fichas)
A.lee(textoIA, {previo})                               // esquema leído, reparado y verificado (puro)
await A.articula(entrada, {llama, perfil, previo})     // todo de una vez; llama(cuerpo) → respuesta de la API; añade .coste
await A.compruebaFuentes(esquema, {lee, max})          // opcional: busca cada cifra en su fuente (ruta /lee, sin IA)
A.aCapa(esquema, q)                                    // el esquema como capa {elementos, rutas, puertas, lados, reflexiona} para mesa/escenario/
```
- `entrada` puede ser un texto o `{texto, url, leido}`.
- `perfil` es `{donde, estudia, otros:[temas], antes:[preguntas]}`.
- `previo` es el esquema que ya tiene el tema: el prompt lista sus ideas y pide otras nuevas unidas a ellas (el tema **crece**).

## La verificación (en código, después de la IA)
| Regla | Qué pasa |
|---|---|
| Una cifra sin fuente (decimales, miles, %, cantidades con unidad; un año suelto no cuenta) | La idea se quita. |
| Una cita sin autor o sin fuente | Se quita la cita; la idea se queda si se sostiene sin ella. |
| Una frase larga entre comillas, sin fuente | La idea se quita. |
| Una voz, postura, actor o escenario posible sin `quien` | La idea se quita. |
| Algo del futuro sin autor ni fecha confirmada | Se quita. Con autor, queda «especulativo». En el tipo `ia` el motivo es «pronóstico sin autor». |
| `comprobado` sin fuente | Pasa a «sin confirmar». |
| Una relación con una idea que no existe, de tipo desconocido o sin porqué | Fuera. |
| Neutralidad | Aviso por las palabras que juzgan sin atribuir y por una sola voz donde hay partes. |
| El escenario pedido no se puede pintar (sin coordenadas, menos de 3 fechas, sin posiciones…) | Pasa a la primera alternativa que se pueda pintar; si ninguna, a «ideas». Nunca se pinta un mapa vacío. |
| `compruebaFuentes` (opcional) | Lee la fuente y busca la cifra («3,314» vale como «3.314» o «3 314»). Si no está, queda «sin confirmar». |

Lo que Haiku hace de verdad y el lector ya aguanta:
- mete las ideas dentro de los papeles;
- pone las posiciones del campo en una lista aparte, con `field`, `posicion` o `pos`;
- escribe «tiempo: de Cruyff al City» como alternativa;
- deja el JSON cortado o con comillas sin escapar.

## Pruebas sin red
Se ejecutan con `node herramientas/articular/articular.test.mjs`: **80 OK**. Usan respuestas simuladas y realistas (`simuladas.mjs`) de los 6 tipos y de 4 entradas que no son de ninguno: Las Meninas, por qué el cielo es azul, 4 días en Lisboa y el Barça de Guardiola. Cada una trae trampas a propósito, y todas se paran. Las 15 pruebas de `herramientas/motor/` siguen pasando.

## Con IA real (06-12, desde las 00:00 UTC)
- Se ha usado el banco `herramientas/articular/banco.mjs`, con resultados en `docs/banco/articular-2026-12-06-*.json`, y el perfil «vive en España, Bachillerato de Humanidades; temas: Reconquista, Guerra Fría, Siglo de Oro».
- La invitación de prueba está en pausa para el uso web (`x-andalso-codigo` + `Origin`): las 12 primeras peticiones se rechazaron antes de llegar a la IA, sin fichas ni coste. Se usó el carril de evaluación previsto para los bucles (`Authorization: Bearer`, sin Origin), el mismo que `herramientas/bucle/escenario.mjs`.
- Total: **16 llamadas a la IA** (1 de prueba, 10 con Haiku, 2 con Sonnet y 3 repetidas) y 34 lecturas de `/lee`, que no gastan IA.

### Haiku (claude-haiku-5-5 → Haiku 4.5 en Bedrock)
| Entrada | Tipo leído | Escenario | Ideas / rel. | Fuera | Fichas (ent.+sal.) | USD | s |
|---|---|---|---|---|---|---|---|
| El euríbor… 3,3 % | noticia | causa | 8 / 8 | 0 | 33 665 + 3 773 | 0,053 | 42 |
| Constantinopla, 1453 | hecho | tiempo | 11 / 10 | 0 | 14 516 + 4 186 | 0,035 | 30 |
| ¿Tenemos libre albedrío? | filosofica | constelación | 11 / 10 | 0 | 15 388 + 4 056 | 0,036 | 29 |
| ¿Por qué importa Taiwán? (1.ª) | geopolitica | ~~actores~~ → tiempo* | 9 / 8 | 1 | 14 318 + 3 840 | 0,034 | 30 |
| La amnistía y el Constitucional | sentencia | causa | 9 / 9 | 0 | 21 577 + 4 175 | 0,042 | 34 |
| ¿La IA nos quitará el trabajo? | ia | constelación | 12 / 10 | 0 | 15 751 + 5 325 | 0,042 | 45 |
| Las Meninas | otro («Cuadro») | constelación | 9 / 8 | 0 | 12 445 + 3 752 | 0,031 | 24 |
| ¿Por qué el cielo es azul? | otro («Fenómeno físico») | causa | 9 / 9 | 0 | 12 890 + 3 297 | 0,029 | 28 |
| 4 días en Lisboa (1.ª) | otro («Viaje») | ~~mapa~~ → ideas | 11 / 6 | 0 | 15 677 + 4 014 | 0,036 | 34 |
| El Barça de Guardiola (1.ª) | otro («Innovación táctica») | constelación | 10 / 11 | 0 | 13 977 + 4 868 | 0,038 | 33 |
| Taiwán (2.ª, prompt reforzado) | geopolitica | **actores** | 9 / 8 | 0 | 14 653 + 3 957 | 0,034 | 31 |
| Lisboa (2.ª) | otro («viaje planificado») | **mapa** (12 lugares con día y orden) | 16 / 12 | 0 | 16 075 + 5 339 | 0,043 | 36 |
| Barça (2.ª) | otro («Transformación táctica») | **campo** (4 posiciones) | 14 / 12 | 0 | 15 495 + 5 302 | 0,042 | 34 |

\* Con el lector de ahora, la 1.ª de Taiwán también sale en «actores»: los actores son los `quien`.

- **Tipo**: 10 de 10 bien. Las cuatro entradas imprevistas salen como «otro» con una forma propia que tiene sentido.
- **Escenario**: 7 de 10 a la primera. Después de reforzar el prompt («la forma sigue al tema» y «si eliges un escenario, sus datos son obligatorios», con cada sitio como idea propia y al menos 4 posiciones en el campo), los tres que fallaban salen bien: **10 de 10**.
- **Coste medio con Haiku: 0,038 USD por articulación**, con unas 17 000 fichas de entrada (casi todo, resultados de búsqueda) y 4 100 de salida, y 33 s de media. Además, 2-3 búsquedas en Tavily, que no entran en esos USD.

### Sonnet (claude-sonnet-5-5 → Sonnet 4.6) frente a Haiku, en 2 casos
| | Haiku: hecho | Sonnet: hecho | Haiku: Taiwán (1.ª) | Sonnet: Taiwán |
|---|---|---|---|---|
| Escenario | tiempo | tiempo | tiempo (falló) | **actores**, con 5 sedes en el mapa |
| Ideas / relaciones | 11 / 10 | 12 / **14** | 9 / 8 | 11 / **13** |
| Sigue la forma guía | papeles propios (asedio, muertes) | sí (comprobación, contexto, explica, provocó, voces, después) | papeles propios (economía, seguridad) | sí (actor, interés, historia, voces, escenario) |
| Fichas | 14 516 + 4 186 | 23 653 + 4 224 | 14 318 + 3 840 | 26 846 + 4 595 |
| **USD** | **0,035** | **0,134** | **0,034** | **0,149** |
| Segundos | 30 | 44 | 30 | 49 |

- **Sí se nota**: Sonnet sigue mejor las formas guía, une más las ideas y acierta el escenario sin ayuda.
- **Pero cuesta unas 4 veces más** (0,142 frente a 0,038 USD) y también se apoya en fuentes flojas. Además da por «comprobado» un mito discutido: que la caída de Constantinopla impulsó los descubrimientos. Haiku, en cambio, recogió la voz que lo discute (Jeremy Brotton).
- Con el prompt reforzado, Haiku llega al mismo escenario. **Recomendación: Haiku** para articular, y Sonnet solo si un banco más largo demuestra que la diferencia en relaciones compensa ×4.

## Lo que falla y lo siguiente
1. **Fuentes flojas (lo más importante)**. Cerca del 70 % de las fuentes son blogs o páginas SEO que devuelve Tavily, en vez de referencias u organismos. El caso peor es Lisboa: 17 de 17. `compruebaFuentes` no encontró en su fuente 19 de las 35 cifras que pudo comprobar. El motor las deja en «sin confirmar», pero la raíz está en la búsqueda.
   - Propuesta para el intermediario (no es mi carril): dominios preferentes por tipo (Wikipedia, Britannica, museos, BOE, organismos, revistas académicas) o una segunda búsqueda limitada a ellos.
2. **Opciones personales a medias**: de 1 a 2 de las 4 mencionan España o tus temas. La de «donde» a veces sale genérica.
3. **Neutralidad**: la de la amnistía solo recoge la voz de Vox. El motor lo avisa («una sola voz»), pero no lo arregla. Una segunda pasada de verificación (como `verificaPrompt` de los escenarios) podría pedir la otra parte.
4. **Relaciones a papeles** en vez de a ideas: Haiku lo hace a veces; se quitan y quedan en avisos.
5. `--rehaz` vuelve a leer lo guardado con el motor de hoy, pero no repite la lectura de fuentes: los recuentos de `fuentes` son los de la pasada.

## Archivos
- `motor/articular.js`: el módulo (UMD).
- `herramientas/articular/articular.test.mjs` y `simuladas.mjs`: las pruebas sin red.
- `herramientas/articular/banco.mjs`: el banco con IA real (`--seco`, `--modelo haiku|sonnet`, `--solo`, `--tope`, `--lee`, `--rehaz`, `--web`). El código va por la variable `BUCLE_CODIGO` y nunca se escribe.
- `docs/banco/articular-2026-12-06-haiku.json` (10 casos), `-haiku-v2.json` (3 repetidos), `-sonnet.json` (2) y `-haiku-1.json` (la primera prueba, la de las ideas dentro de los papeles).
