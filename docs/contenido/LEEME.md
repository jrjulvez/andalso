# Contenido verificado de los ejemplos de la primera visita

Nueve temas de historia, cultura, filosofía e IA para enseñar cómo nace y crece un tema en and also. Los seis primeros se prepararon el 05-12-2026 siguiendo `docs/equipo/CONCEPTO.md` (incluidas «Las tres claves» y «Lo que entra»). Los tres últimos, de Historia de España de los siglos XIX y XX, se añadieron el 06-12-2026 porque la estudiante simulada (`docs/equipo/criticas/pasada2-estudiante.md`) echaba en falta su temario.

## Los nueve temas

| Archivo | Tipo | Entrada | Piezas | Piezas en opciones |
|---|---|---|---|---|
| `constantinopla-1453.json` | hecho | «Constantinopla cayó el 29 de mayo de 1453» | 14 | 13 |
| `guernica-1937.json` | hecho | «El Guernica se expuso por primera vez en la Exposición Internacional de París de 1937» | 13 | 15 |
| `biblioteca-alejandria.json` | pregunta | «¿Por qué se perdió la Biblioteca de Alejandría?» | 12 | 13 |
| `roma-constantinopla.json` | pregunta | «¿Por qué Roma cayó y Constantinopla aguantó mil años más?» | 14 | 12 |
| `libre-albedrio.json` | pregunta (filosófica) | «¿Tenemos libre albedrío?» | 14 | 12 |
| `ia-entender.json` | pregunta (IA y su futuro) | «¿Puede una IA llegar a entender lo que dice?» | 12 | 12 |
| `desamortizacion-mendizabal.json` | hecho (`clase`: tema de estudio) | «La desamortización de Mendizábal (1836)» | 20 | 13 |
| `desastre-98.json` | pregunta | «El desastre del 98: ¿por qué perdió España Cuba y Filipinas?» | 20 | 13 |
| `constitucion-1978.json` | hecho | «La Constitución de 1978 y la Transición» | 20 | 15 |

Los dos temas libres del encargo inicial (un hecho de ciencia o cultura y una pregunta de estudiante) se cambiaron, por indicación del fundador, por la pregunta filosófica y la de IA.

## Forma de cada archivo

```
{
  "id", "tipo": "hecho" | "pregunta", "entrada",
  "centro": { "texto", "estado", "nota"?, "fuentes": [ { "medio", "url", "fecha" } ] },
  "piezas": [ { "id", "papel", "titulo", "texto", "fecha"?, "lugar"?, "estado", "nota"?, "leyenda"?, "fuentes" } ],   // 8 a 14 (14 a 20 en los tres de Historia de España)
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
  - `clase` (opcional, solo en `desamortizacion-mendizabal.json`): «tema de estudio». Es un tema del temario, no una frase que se confirme; lleva `tipo: "hecho"` porque la app trata como hecho todo lo que no es pregunta, y sus papeles (causas, cómo, consecuencias) son los de un hecho.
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

## Verificación (05-12-2026)

Una segunda pasada abrió cada fuente y comprobó, pieza a pieza y en cada centro, fechas, cifras, nombres y citas. Se revisaron las 156 piezas y los 6 centros.

**Método y límites**
- Solo se pudieron abrir es.wikipedia.org y en.wikipedia.org, en texto completo a través de su API. Britannica responde con un bloqueo de Cloudflare, y el resto de sitios (Stanford Encyclopedia, PNAS, arXiv, ACM, Reina Sofía, MoMA, RAH, World History, EBSCO, Gutenberg, Cervantes Virtual, IEA, UCV, PhilPapers, IEP, OUP, Santa Fe, consc.net, Taylor & Francis y un blog de Harvard) los rechaza el proxy. Ninguna de esas fuentes se ha podido abrir.
- Por eso todas las fuentes de los JSON son ahora artículos de Wikipedia que sí se han leído. Cuando un dato solo estaba en una fuente cerrada, se corrigió con lo que dice Wikipedia o se quitó.
- La forma de los JSON no cambia (mismos campos). Los seis pasan JSON.parse, todas las relaciones apuntan a piezas que existen, todas las ideas citan piezas que existen, cada opción tiene 3 o 4 piezas y cada título tiene entre 2 y 6 palabras.

**Resumen**
- 116 piezas corregidas en el texto, el título, la fecha, el estado o la nota; 12 con cambio solo de fuente; 22 sin cambios. Los 6 centros se tocaron (casi siempre solo las fuentes o la nota).
- Se quitaron 2 piezas sin apoyo, con sus relaciones: `frase-bayezid` (Constantinopla) y `othello-dudas` (IA).
- 4 piezas se sustituyeron por otras con apoyo, con id nuevo: `lybyer` pasa a `antes` (Portugal ya navegaba antes de 1453), `castigo-o-no` pasa a `eagleman`, `ng` pasa a `sutskever` y `anclaje-texto` pasa a `representaciones` (Goldstein y Levinstein).

**Las seis dudas**
1. Ejército de 1453: está en disputa. Los testigos occidentales dan 160.000 (Barbaro), 200.000 (Sfrantzés, Tedaldi) y 300.000 (Isidoro, Leonardo de Quíos); los estudios recientes y los archivos otomanos, 50.000-80.000. Los defensores no llegaban a 8.000 (4.773 griegos y 200 extranjeros según Sfrantzés, más unos 3.000 genoveses, venecianos y voluntarios).
2. Víctimas de Gernika: se da el rango, de 126 a unos 2.000. El Gobierno vasco da 1.654 (con 889 heridos); Gernikazarra, 153 en 2012; Corum y Beevor, unos 300; Solé i Sabaté y Villarroya, 250-300; Thomas, quizá un millar; Irujo, unos 2.000. La Wikipedia en inglés dice que los historiadores la sitúan hoy entre 170 y 300.
3. «...this bull is a bull and this horse is a horse...»: aparece literal en la Wikipedia en inglés y se mantiene, con nota de que no se ha visto la entrevista original.
4. Renau o Max Aub: los dos formaban parte de la delegación que visitó a Picasso en enero de 1937. La Wikipedia en español atribuye el encargo a Aub y lo llama director general de Bellas Artes, pero en otro pasaje da ese cargo a Renau. La pieza lo cuenta así.
5. Teodosio: la Wikipedia en español da «Cauca (actual Coca) o Itálica o sus alrededores» y la inglesa solo «Hispania». Sigue en disputa. La RAH y Britannica no se pudieron abrir.
6. Las citas: la de Jones («common to both halves of the empire») está literal en la Wikipedia en inglés y se mantiene. La de Andrew Ng no aparece en ninguna fuente abierta (venía de arXiv), así que se quitó. Para mantener el equilibrio entre posturas, en su lugar entra Ilya Sutskever (predecir la palabra siguiente puede exigir razonar), que sí consta.

**Cambios principales por tema**
- Constantinopla:
  - El asedio empieza entre el 2 y el 7 de abril según qué se cuente.
  - Las murallas sí habían caído una vez, en 1204, por el Cuerno de Oro.
  - Los cañones: «unos 70» en una fuente y de 12 a 62 en otra.
  - Los barcos entran el 22 de abril.
  - Se quita que la «luna de sangre» fuera un adorno.
  - Giustiniani: Barbaro dice que fingió la herida; otros cronistas, que estaba herido.
  - Kerkoporta: el relato es de Ducas, y las excavaciones no han encontrado la puerta.
  - Barbaro no aparece como «noble».
  - Critóbulo: se quita que no estuviera en el asedio.
  - El saqueo lo frenó Mehmed el primer día, según fuentes posteriores.
  - Mistrá cae el 29, el 30 o el 31 de mayo de 1460.
  - Los catalanes y Pere Julià salen ahora de la Wikipedia en inglés; las «diez galeras» pasan a la petición de ayuda a Alfonso V, que prometía Lemnos.
  - Pío II pidió la cruzada en Mantua en 1459, no en 1464.
  - 1492 deja de ser «la frontera española».
  - Cervantes recibió tres heridas, sin la palabra «arcabuzazos».
- Guernica:
  - Fechas del taller: 1 de mayo, 11 de mayo y 4 de junio.
  - Dora Maar hizo siete fotos, que dan seis fases; no 28.
  - Se quita la lectura «cine» del museo y se usa la de John Richardson.
  - El Guernica estaba en el pórtico, con la fuente de Calder en el centro.
  - El pago: 50.000 y 150.000 francos, con la nota de Aub del 28-05-1937.
  - La gira llega a Nueva York en mayo de 1939, a la Valentine Gallery.
  - La condición de Picasso queda por escrito con Dumas el 14-11-1970; se quita lo de 1958.
  - Llegó a Madrid el 10-09-1981 (antes decía el 9).
  - El Prado y el Casón quedan resueltos: el Casón lo gestionaba el Prado.
  - Se quita la «sala 205.10».
  - Cinturón de Hierro: se quitan las cifras de 30.000 y 70.000 y entran Goicoechea y el asalto del 12 de junio.
  - La lectura del quinqué cambia de «contradice» a «amplia».
- Biblioteca:
  - Los rollos: de 40.000 a 700.000. Tzetzes da 490.000 más 40.000; se quitan Amiano y Epifanio.
  - En vez de «la mayoría de los estudiosos», se cita a MacLeod.
  - Serapeo: solo Orosio menciona libros.
  - Amr: lo recoge al-Qifti antes de 1248; Lewis lo sitúa con Saladino.
  - Córdoba: 400.000 o 600.000 volúmenes, no «más de un millón». La purga la ordenó Almanzor en las dos Wikipedias.
  - Raimundo: entre 1126 y 1151.
  - Eratóstenes: el error va del −2,4 % al +0,8 % o es del 10-15 % según el estadio; se quita que los errores se compensaran.
- Roma y Constantinopla:
  - Centro y piezas reescritos con Jones (geografía), McNeill (población) y la Historiografía (Heather, Persia).
  - El 1204 cae el 12 de abril.
  - Reparto del 1 de octubre: se quita «una cuarta parte».
  - Mehmed reclamó el título de Qayser-i Rûm.
  - «Seguían siendo romanos» pasa a Nepote, el Senado y los ostrogodos, sin atribuirlo a Heather.
- Libre albedrío:
  - La encuesta de 2020 (59,2 / 18,8 / 11,2) pierde el dato de 1.758 respuestas y la advertencia sobre 2009.
  - Van Inwagen: 1975, no 1980.
  - Frankfurt: se quita el «neurocirujano» y entra Black.
  - Strawson: 9 de mayo de 1962.
  - Libet: medio segundo, no 350 ms.
  - Soon: se dan el 60 % de acierto y el equipo de Haynes.
  - Sartre: 29 de octubre de 1945, no el 28. Se quitan «hiperbólica» y «se arrepintió».
  - Hume, Kant, la Concordia, De auxiliis y Ortega quedan con lo que dice Wikipedia.
  - Se quita a Caruso, que no consta.
- IA:
  - Se quitan el «480 investigadores» y el 67 % de la encuesta, Mitchell y Krakauer, Li y su equipo, Tetzlaff y Rey, Benj Edwards y el anclaje del texto según Chalmers: ninguno consta en las fuentes abiertas.
  - Descartes se apoya en la cita del Discurso que recoge Wikipedia.
  - Siguen presentes los dos bandos: Searle, Bender, LeCun y Harnad frente a la réplica del sistema, Sutskever, Othello y Goldstein y Levinstein.

**Sin comprobar**
- Las obras primarias (Barbaro, Ducas, el Discurso de Descartes, Turing 1950, la Investigación de Hume, Searle 1980, los artículos de PNAS y arXiv) solo se han visto a través de Wikipedia.
- Algunas cifras dependen de una sola Wikipedia y se citan así: el diario de Barbaro como fuente «más útil», según Runciman, y las 68 + 17 sesiones de De auxiliis.
- Que el MoMA alegara que la monarquía no era la república exigida por Picasso sigue constando solo en la Wikipedia en inglés.
- Dos fuentes de Wikipedia se contradicen en algún dato, y la pieza lo indica: el 24 o el 25 de mayo para la apertura de la Exposición; 87 o «cerca de setenta» obras de Gerardo; 7 o 10 segundos en el estudio de 2008.
- Britannica, la Stanford Encyclopedia y las webs de los museos no se pudieron abrir. Si se quieren como fuente, hay que volver a comprobarlas desde otra red.

## Historia de España: tres temas nuevos (06-12-2026)

Encargo: tres ejemplos del temario de 2.º de Bachillerato (siglos XIX y XX), con el mismo formato y rigor que los seis anteriores.

| Tema | Tipo | Visualización | Piezas | En opciones | Relaciones |
|---|---|---|---|---|---|
| Desamortización de Mendizábal | hecho, `clase: "tema de estudio"` | Línea del tiempo de 1798 a 1855 | 20 | 13 | 28 |
| Desastre del 98 | pregunta | Causa y efecto en tres columnas (Cuba y Filipinas, Estados Unidos, España) | 20 | 13 | 29 |
| Constitución de 1978 y Transición | hecho | Línea del tiempo de 1975 a 1982 | 20 | 15 | 31 |

**Método**
- Cada pieza se escribió después de leer el artículo entero de Wikipedia (español o inglés) por su API, y cada una lleva el artículo del que sale. Se han usado 36 artículos (10 para la desamortización, 16 para el 98 y 10 para la Transición; se leyeron algunos más que no aportaron datos).
- Las citas son literales de esos artículos, y los historiadores llevan nombre: Tomás y Valiente, Richard Herr y Caro Baroja (desamortización); Pérez Vejo, Ramón Villares, Carlos Dardé, Louis Pérez y Robert Osgood (98); Molinero e Ysàs, Fishman y Sánchez-Cuenca, Sophie Baby, Núñez Seixas, Santos Juliá, David Ruiz y Juan Francisco Fuentes (Transición).
- Cuando dos artículos dan cifras distintas se dan las dos y se explica la diferencia, si la hay.
- Los tres archivos pasan el mismo validador que los seis anteriores, con el límite de 14 a 20 piezas. Los papeles de cada pieza son los que la app espera para su tipo (`CONT_LADO` en `mesa/escenario/app.js`).
- Las opciones son para una estudiante de Valencia: Blasco Ibáñez en las Cortes y el 23-F en Valencia, además de otras de examen (Madoz, Concordato de 1851, regeneracionismo y Generación del 98, los artículos 1 y 2).

**Corregido al contrastar fuentes**
- Venta de las islas a Alemania (1899): «Desastre del 98» dice 25 millones de dólares. El texto del tratado, citado en «Tratado germano-español (1899)», dice 25 millones de pesetas (unos 16,6 millones de marcos). Se dan pesetas, con nota.
- Votos de las Cortes franquistas a la Ley para la Reforma Política: 425 según su artículo y 435 según «Transición española». Se usa 435, porque es la cifra que, con 59 en contra, 13 abstenciones y 24 ausentes, suma 531.
- Referéndum de 1976: un artículo da un 94,2 % de síes y el otro un 97,36 %. El primero cuenta todos los votos y el segundo deja fuera los blancos. Se da el primero, con nota.
- Muertos del Maine: 266, 256 o 261 según el artículo. Muertos españoles en Santiago: 332 o 343. Una pieza («Las cifras no cuadran») recoge todas las versiones en vez de elegir una.
- Matanza de Atocha: un mismo artículo habla de «cinco abogados» en un sitio y, en otro, nombra a tres abogados, un estudiante y un administrativo. La pieza dice «cinco personas».
- Soldados enviados a Cuba: unos 220.000 según la Wikipedia en español y 230.000 según la inglesa. Va en nota.
- Se quitó lo que solo tenía la marca «cita requerida» o dependía de una sola frase sin apoyo:
  - el Merrimac como «único barco estadounidense hundido», que en realidad hundieron los propios estadounidenses;
  - la «demolición controlada» de las colonias;
  - la comparación del comercio de La Habana con el de Barcelona;
  - la fecha del fusilamiento de Rizal, que el artículo no da.

**Dudas**
1. El artículo 2 de la Constitución se cita como lo trae la Wikipedia; no se ha podido abrir el BOE (el proxy lo bloquea, igual que Wikisource), así que no se ha cotejado su redacción literal.
2. Los papeles del rey en el 23-F y en la Transición son terreno sensible.
   - Se dan los hechos: el mensaje de la 1:14 y las condenas.
   - Se recogen las teorías tal como las clasifica Juan Francisco Fuentes.
   - La desclasificación de documentos de febrero de 2026 va marcada como «sin confirmar» en el texto y en la nota de la pieza `teorias`: solo se apoya en la Wikipedia y los documentos no se han leído.
   - No entran ni las polémicas posteriores sobre el rey emérito ni nada de política actual. La reforma constitucional de 2026 queda fuera a propósito.
3. Lo que Suárez dijo a Victoria Prego sobre las encuestas de monarquía o república solo consta como declaración en una entrevista. Va marcado como matizado y dentro de una opción, junto a las dos posturas contrarias: la «gran renuncia» y la de Molinero e Ysàs, que dicen que no había mayoría republicana.
4. Que la Ley de Relaciones Comerciales con las Antillas (1882) y el Arancel Cánovas (1891) estimularan la revuelta cubana tiene referencias, pero lo rodean frases con «cita requerida». Va como matizado.
5. Los efectos agrarios (más superficie cultivada y más deforestación) la Wikipedia los da para el conjunto de las desamortizaciones, no solo para la de Mendizábal. Va con nota.

**Pendiente fuera de esta carpeta**
- La app aún no conoce estos tres ids: `VER_EJ`, `CONTENIDO` y `EJEMPLOS`, en `mesa/escenario/app.js`, solo listan los seis primeros. Quien lleve la app tiene que añadir `desamortizacion-mendizabal`, `desastre-98` y `constitucion-1978` para que aparezcan.
- La «clase» de tema de estudio la app no la lee todavía. Hoy se verá como un hecho más.

**Retoque (06-12-2026)**: 19 piezas de los seis primeros temas tenían tres o más frases. Se acortaron uniendo frases, sin quitar cifras, nombres ni fuentes: `rollos` (biblioteca); `cifras`, `giustiniani`, `emperador`, `barbaro`, `cronistas`, `capital` y `pere-julia` (Constantinopla); `encargo`, `victimas` y `pago` (Guernica); `sin-prueba`, `descartes-critica` y `confabulacion` (IA); `depende-libre`, `frankfurt` y `dudas-experimentos` (libre albedrío); `riqueza` y `transformacion` (Roma). Los nueve temas pasan ya el validador.

## Hilos grabados (06-12-2026)
`hilos.json` trae, para los nueve temas, los cuatro hilos de cada uno escritos a mano: la pregunta, su porqué y las variantes por perfil. El contenido que añade cada hilo es el de `opciones[i].anade` del tema, ya comprobado, así que crece sin IA y no gasta.

**Forma**: la misma que `EJEMPLOS` en `motor/hilos.js`, sin campos nuevos: `{ id: { titulo, anio, obvia, ops: [{ tipo, lado, rama, cuelga, ancla, anio, v: [[si, pregunta, porque, tipo?]] }] } }`. La operación `i` es `opciones[i]` del JSON del tema (el motor la marca `grabada: i`). En `si`, la primera variante que casa con el perfil gana. Se usan `bach|eso`, `derecho`, `historia`, `arte`, `economia`, `politicas`, `ciencias|ingenieria` y `filosofia`, y lugar (`espana`, `madrid`, `aragon`, `america`) solo cuando hay un hecho real detrás. `''` es la de quien llega por curiosidad.

**Para que se vea**: el motor aún lleva en el código los `EJEMPLOS` de los seis primeros temas. Hay que cargar `hilos.json` en `EJEMPLOS` o pegarlo ahí. Esta carpeta no toca el motor.

**Qué ha cambiado**
- Los tres temas de Historia de España tienen hilos nuevos.
- En los seis primeros se reescribieron las preguntas que sonaban a plantilla o daban algo por hecho:
  - Constantinopla: los hilos 0, 1 y 3.
  - Guernica: el hilo 0. El porqué de Derecho se apoya en el recibo de 150.000 francos; el de Madrid, en el Casón y en el traslado al Reina Sofía en 1992.
  - Alejandría: el hilo 0. Se quitó la variante de España sobre Amenábar.
  - Libre albedrío: los hilos 0 y 2. Bachillerato ya no da por hecho un temario, y se quitó la variante de España.
- El `texto` de cada opción en los nueve JSON es ahora la pregunta por defecto de su hilo. La excepción es Alejandría 3, «¿Qué ciencia salió de allí? La medida de la Tierra, por ejemplo», que se escribió así para que la variante de bachillerato del motor actual siga anclada.

**Comprobación**:
- `revisa` del motor pasa en las 87 variantes, sin fallos.
- Con los perfiles Valencia y bachillerato, Buenos Aires y Derecho, curiosidad, y Madrid y Derecho, salen al menos tres grabados entre los cinco primeros.
- `herramientas/hilos/hilos.test.mjs` da 2730 de 2730.
- Los nueve temas pasan el validador.

**Fuera de esta carpeta**: las preguntas de plantilla que señala el creativo («¿Dónde se nota hoy…?», «¿Aguanta «…» un contrainterrogatorio?», «¿Qué cuenta la prensa de aquí…?») no salen de estos archivos. Las generan las reglas de `motor/hilos.js` para los hilos que no están grabados. Hay que cambiarlas allí.

## Fechas (06-12-2026)
Se ha dado fecha, comprobada en su fuente, a 38 piezas que la tenían y no la llevaban: 8 en la desamortización, 3 en el 98, 10 en la Constitución, 2 en Alejandría, 2 en Constantinopla, 2 en el Guernica, 5 en Roma y 6 en IA. Libre albedrío no tiene ninguna nueva, porque sus fuentes no dan el año de las obras.

- **Dónde la fecha es una deducción o es la de una obra**, la pieza lo explica en su `nota`:
  - los derribos de Olózaga (por los años en que fue gobernador civil con Mendizábal);
  - las posturas de Molinero e Ysàs (2018), Fishman y Sánchez-Cuenca (2025), LeCun (2022) y el «loro estocástico» (2021);
  - las sentencias del 23-F (1982-1983).
- **Formatos**: «después de 1453» y «hasta 450» siguen el modelo de «después de 976». La línea del tiempo de la app los lee por el año.
- **Siguen sin fecha** las definiciones, las explicaciones generales y las posturas cuya obra no consta en la fuente. Por ejemplo:
  - «manos muertas», la deuda y Herr, en la desamortización;
  - la prensa española, Dardé y las dos lecturas de la intervención de Estados Unidos, en el 98;
  - «la gran renuncia», en la Constitución.
