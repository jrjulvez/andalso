# Contenido verificado de los ejemplos de la primera visita

Seis temas de historia, cultura, filosofía e IA para enseñar cómo nace y crece un tema en and also. Preparado el 05-12-2026 siguiendo `docs/equipo/CONCEPTO.md` (incluidas «Las tres claves» y «Lo que entra»).

## Los seis temas

| Archivo | Tipo | Entrada | Piezas | Piezas en opciones |
|---|---|---|---|---|
| `constantinopla-1453.json` | hecho | «Constantinopla cayó el 29 de mayo de 1453» | 14 | 13 |
| `guernica-1937.json` | hecho | «El Guernica se expuso por primera vez en la Exposición Internacional de París de 1937» | 13 | 15 |
| `biblioteca-alejandria.json` | pregunta | «¿Por qué se perdió la Biblioteca de Alejandría?» | 12 | 13 |
| `roma-constantinopla.json` | pregunta | «¿Por qué Roma cayó y Constantinopla aguantó mil años más?» | 14 | 12 |
| `libre-albedrio.json` | pregunta (filosófica) | «¿Tenemos libre albedrío?» | 14 | 12 |
| `ia-entender.json` | pregunta (IA y su futuro) | «¿Puede una IA llegar a entender lo que dice?» | 12 | 12 |

Los dos temas libres del encargo inicial (un hecho de ciencia o cultura y una pregunta de estudiante) se cambiaron, por indicación del fundador, por la pregunta filosófica y la de IA.

## Forma de cada archivo

```
{
  "id", "tipo": "hecho" | "pregunta", "entrada",
  "centro": { "texto", "estado", "nota"?, "fuentes": [ { "medio", "url", "fecha" } ] },
  "piezas": [ { "id", "papel", "titulo", "texto", "fecha"?, "lugar"?, "estado", "nota"?, "leyenda"?, "fuentes" } ],   // 8 a 14
  "relaciones": [ { "de", "a", "tipo", "porque" } ],
  "opciones": [ { "texto", "anade": [ 3 o 4 piezas ], "relaciones"? } ],   // 4
  "para_estudiar": { "ideas": [ { "id", "idea", "piezas": [ids] } ], "relaciones": [ { "de", "a", "tipo", "porque" } ] },
  "visualizacion"
}
```

- `papel`: explica, provoco, voces, no-se-sabe, despues (sobre todo en hechos); postura, depende, sostiene, no-se-sabe (sobre todo en preguntas).
- `estado`: confirmado, matizado, no se sabe, en disputa.
- `tipo` de relación: explica, contradice, consecuencia, amplia, ejemplo.
- `fuentes[].fecha` es la **fecha de consulta** (05-12-2026), no la de publicación.
- Campos añadidos a la forma pedida:
  - `leyenda: true` marca las piezas que cuentan una leyenda o una anécdota sin prueba (el emperador dormido, los libros de Amr, «No, ustedes» del Guernica, la frase de Bayezid). En ellas, `estado` se refiere a lo que se sabe de la leyenda (por ejemplo, que es una invención tardía), y el texto lo dice.
  - `nota` en una pieza explica el matiz cuando el estado no es «confirmado» o cuando una cifra es solo una convención.
  - `opciones[].relaciones` une las piezas nuevas con las que ya había: así cada pregunta añade ideas al esquema y las engancha (clave 2 del concepto). Pueden apuntar a piezas principales o de la misma opción.
  - `para_estudiar`: 3 o 4 ideas clave que se llevaría un estudiante, cada una con las piezas que la sostienen, y las relaciones entre ideas que forman su esquema.
- Las opciones están pensadas para un estudiante en España (Castilla y Aragón, 1492, Lepanto y Cervantes, la Guerra Civil en el Norte, Alhakén II y la Escuela de Traductores de Toledo, Teodosio y Coca, la Spania bizantina, Molina y Báñez, Ortega, Descartes, Hume y Kant, el examen de Historia del Arte).
- Sin fotos. Ninguna persona privada. En las preguntas de filosofía e IA, todas las posturas llevan nombre y fuente, y no hay pronósticos (la única predicción que aparece en las fuentes, la de Turing en 1950, no se ha incluido).

Validación: los seis archivos se leen con `JSON.parse` y un script comprueba que cada `de` y `a` (de piezas y de ideas) existe, que papeles, estados y tipos son de la lista, que los títulos tienen de 2 a 6 palabras, que cada pieza lleva al menos una fuente y que hay 4 opciones con 3 o 4 piezas.

## Cómo se ha verificado, y su límite

En esta sesión **WebFetch no podía abrir** Wikipedia, Britannica ni otros sitios (la red del entorno no los resuelve). Todas las fuentes se consultaron con **WebSearch**, que devuelve el enlace y extractos de la página. Las cifras, fechas y citas literales vienen de esos extractos, con su URL. Antes de publicar conviene abrir cada enlace y comprobar, sobre todo, las citas literales y las cifras. Las fuentes son sobre todo Wikipedia (español e inglés), Britannica, la Stanford Encyclopedia of Philosophy, el Museo Reina Sofía, el MoMA, la Real Academia de la Historia, la Biblioteca Virtual Miguel de Cervantes y artículos académicos (PNAS, arXiv, revistas universitarias).

## Lo que ha quedado dudoso

**Constantinopla**
- Inicio del asedio: 2, 5 o 6 de abril según la fuente; duración de 53 o 55 días. Está en la nota del centro.
- Cifras de los ejércitos: los 200.000 de Sfrantzés vienen de World History Encyclopedia, que es una fuente divulgativa; los 160.000 de EBSCO no los repite nadie más.
- La fecha del 22 de abril para los barcos dentro del Cuerno de Oro viene de un extracto poco claro.
- Pere Julià y las diez galeras de Alfonso V salen de un solo artículo académico (revista del Instituto de Estudios Altoaragoneses); no se ha comprobado el nombre exacto de la revista. Se dejó fuera a «Francisco de Toledo», que solo aparece en una lista sin contexto.
- La relación entre la caída y los viajes de 1492 se presenta como interpretación clásica discutida (Lybyer, 1915), no como hecho.

**Guernica**
- Quién tramitó el encargo: el Reina Sofía dice Josep Renau; la Wikipedia en español, Max Aub. Se dan las dos versiones.
- El pago (150.000 francos en una nota de Max Aub) y si fue simbólico.
- La cita «...this bull is a bull and this horse is a horse...» aparece en Wikipedia sin que se haya localizado la entrevista original.
- Que el MoMA argumentara que una monarquía no era la república exigida por Picasso solo consta en Wikipedia.
- La nota del MoMA de 1981 habla del Prado; otras fuentes, del Casón del Buen Retiro.
- Las víctimas del bombardeo: de 126 a 1.654 según la fuente; no hay recuento definitivo.
- La anécdota del oficial alemán está marcada como leyenda.

**Biblioteca de Alejandría**
- Todo lo que toca a su final es, por naturaleza, discutido; las piezas llevan su estado.
- Britannica fecha la invención del relato de Amr en el siglo XII en un sitio y lo sitúa en el XIII en otro; el texto dice «más de cinco siglos después».
- Las cifras de la biblioteca de Córdoba y el catálogo de 44 tomos vienen de fuentes tradicionales; quién ordenó la purga (Almanzor o los malikíes) depende de la Wikipedia que se lea.
- Las 87 obras de Gerardo de Cremona son el dato de Wikipedia.

**Roma y Constantinopla**
- La edad de Rómulo Augústulo en 476 (12, 14 o 16 años) y el lugar de nacimiento de Teodosio I (Coca o Itálica) están en disputa y así se marcan.
- Que las Baleares siguieran bizantinas hasta el siglo VIII lo dice una sola fuente.
- La frase de A. H. M. Jones («common to both halves of the empire») se cita a través de Wikipedia.
- El saqueo de 1204: 12 o 13 de abril según la fuente.

**Libre albedrío**
- El estudio de Soon y otros (2008) se cita a través de Wikipedia y de su continuación de 2013 en PNAS, no del artículo original.
- La fecha de 1748 de la Investigación de Hume no estaba en los extractos consultados (es la fecha habitual de publicación).
- La frase de Sartre se da en castellano («condenado a ser libre»); la fuente consultada está en inglés.

**IA y entender**
- La cita de Andrew Ng procede de un artículo de arXiv de 2025 que la recoge, no de una entrevista original.
- La postura de Yann LeCun se resume con Wikipedia; no se ha visto una entrevista suya.
- Se dejó fuera a Geoffrey Hinton porque solo aparecieron fuentes débiles (blogs y LinkedIn), y la estimación de Chalmers de «<10 %» porque solo está, con interrogación, en unas diapositivas.
- Es un campo que cambia rápido: la encuesta citada es de 2022. Conviene revisar este tema antes que los demás.
