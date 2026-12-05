Estado: en curso (05-12, 13:40 UTC). Hecho: todas las secciones (§1 a §6, «Dónde discrepo», «Si contestas distinto» y anexo A). Falta: la última lectura.

# 07 · Funcionalidades y hoja de ruta

*El director creativo · 05-12-2026 · para el fundador. Respondo a ti, no al resto del equipo: donde llevo la contraria, lo digo y doy la razón.*

Lo que pediste: «Quiero un análisis de funcionalidades adicionales. Esto es el comienzo, pero tenemos que tener roadmap». Y: «No te olvides del and also para estudiantes».

Cómo leerlo:
- Los criterios van con el número del expediente (`docs/equipo/BRIEF.md`): del 1 «web intuitiva y que enganche» al 17 «plan de negocio».
- Los costes de IA son los medidos: separar con Sonnet 4.6, **0,088 USD** y 27 s; con Haiku 4.5, **0,020 USD** y 18 s; cada separación gasta 6 créditos de Tavily, de 1.000 gratis al mes (`02-DONDE-ESTAMOS.md`, `docs/banco/`). Lo que no está medido lo marco como **estimación**.
- El esfuerzo de construir va en tres tallas, contadas en trabajo de un agente con un encargo claro: **S** (uno o dos días), **M** (una semana), **L** (dos a cuatro semanas). El dinero de construir es 0: lo hace el equipo. El dinero está en el uso.
- La definición del producto es la de `docs/equipo/DEFINICION.md`, sin corregir todavía. Donde mi propuesta cambiaría si contestas distinto a las preguntas a–e, lo digo en el apartado «Si contestas distinto».

---

## 1. El núcleo en una página

### Lo que hace la versión 1, empiece por donde empiece

Una caja. Pegas, compartes o escribes lo que sea. Lo demás lo pone and also, y lo construyes tú.

| Paso | Lo que hace and also | Lo que haces tú | Lo que gasta |
|---|---|---|---|
| **1. Comienzo** | Reconoce qué le has dado. O **afirma algo** (un enlace, un mensaje reenviado, una captura, una cita, un comentario) o es **una semilla** (una pregunta, una idea, un tema, un partido, una duda, un plan). | Pegas, compartes desde otra app o escribes. Sin modos ni menús. | 0: lo reconoce el código, y la plantilla de su tipo da los primeros caminos. Si el código no sabe qué es, una llamada corta a Haiku, sin búsqueda: **0,003 USD y 4 s**, medido (anexo A) |
| **2. Separar o desgranar** | **Separar**, si afirma algo: el texto tal cual, con las marcas del corrector; el grano (hechos con fuente y estado), lo dicho (con nombre) y la paja (con su porqué). Si es una pregunta, **se separa su premisa, no la pregunta**: «tu pregunta da por hecho que el BCE no sube tipos, y los ha subido dos veces este año, en junio y en septiembre» (hecho H31 del ejemplo, con Expansión del 11-11-2026 como fuente). **Desgranar**, si es una semilla: los hechos de partida, las voces y los **huecos** que la componen (un once tiene once; un viaje, días; un tema de examen, epígrafes). | Lees tu propio texto corregido, o eliges qué hueco llenar primero. | Una llamada con búsqueda: 0,088 USD con Sonnet o 0,020 con Haiku, más 6 créditos de Tavily |
| **3. Opciones** | De 3 a 5 caminos **de ese comienzo**. Cada uno dice qué hace, en qué vista acaba y si gasta. Nunca preguntas de plantilla. Salen en dos tiempos: las de forma, al instante; las que llevan nombres y fechas, cuando termina el paso 2, sacadas de lo separado (§2). | Eliges uno, o ninguno. | Nada más: las primeras salen con el paso 1 y las otras, del paso 2 |
| **4. Relacionar** | Junta lo que ya sabías (la memoria: el mismo hecho que te llega por cuatro sitios es uno) y propone relaciones, solo con fuente. | Dibujas las tuyas. Van en verde. | Proponer: Haiku sin búsqueda, unos 0,011 USD (estimación de finanzas). Las tuyas: 0 |
| **5. Representar** | Tiempo, Conexiones, Causa y efecto y Mapa, ya hechas y probadas (`08-VISTAS.md`, 116 de 116). Más la **pizarra**, que propongo en el §4. | Tocas, acercas, ordenas, llenas huecos. | 0: se dibujan con lo que ya hay, no se le piden a la IA |
| **6. Compartir** | Tu noticia, tu once, tu mapa, «la corrección» para el grupo. Con enlace, y con «Sigue tú» para quien lo recibe (`06-MARKETING-AUTOGESTIONADO.md`, M1). | Decides qué sale, cuándo y con qué nombre. | Redactar tu noticia: unos 0,03 USD (estimación). Verla o seguirla: 0 |

Lo que queda al final no es una respuesta. Es un **proyecto**: hechos con su estado, tus relaciones, tus huecos llenos, lo que no se sabe y una pieza tuya que se puede enseñar.

### Lo que la hace imposible de copiar con un chat

Cualquier pieza suelta la hace un chat. Separar un mensaje, si se lo pides bien; dibujar un esquema, una vez; sugerir preguntas, siempre. Lo que un chat no puede hacer es **guardarlo, cruzarlo y saber cuándo deja de ser verdad**. La prueba es sencilla y la propongo como regla de producto:

> **La prueba del día siguiente.** Cierra la pestaña y vuelve dentro de una semana. En un chat queda una conversación. En and also queda un proyecto: 11 hechos con su estado, 2 que han cambiado mientras no estabas, la pregunta que te dejaste y tu once. Si una función no deja nada al día siguiente, para eso, ChatGPT.

Seis cosas que un chat no tiene, y que hay que cuidar como el oro:

1. **El hecho es la unidad, no el párrafo.** Cada hecho existe una vez, con su fuente, su estado y su fecha. En el ejemplo del euríbor, el mismo 3,314 % te llegó cuatro veces: tachado en el WhatsApp, a medias en el titular, bien en la columna y a medias en El País. Es un solo hecho. Un chat no tiene dónde guardarlo ni cómo saber que es el mismo.
2. **Sabe cuándo caduca.** Un hecho con fecha futura («el BCE decide el 17 de diciembre») es una cita: ese día se vuelve a mirar, solo ese hecho. Lo superado no se borra: se tacha y apunta al nuevo. Es la respuesta de producto a «Carvajal ni está ya en el Madrid».
3. **Dos manos.** El mundo y la IA, en tinta; lo tuyo, en verde. Siempre se sabe qué pusiste tú. En un chat todo es la misma voz.
4. **Construyes tú, y el motor te corrige.** Tú pones los jugadores, los días del viaje o los epígrafes; and also te dice qué sabe de cada pieza, con fuente, y qué no cuadra. Un chat te da la alineación hecha, y se equivoca con la plantilla.
5. **Lo que construyes se sigue, no se reenvía.** Una respuesta de chat se comparte como captura. Un proyecto se sigue: quien lo recibe se lleva los hechos con sus fuentes y continúa, sin cuenta y sin IA.
6. **Lo caro se paga una vez.** Separar o investigar gasta. Mirar, relacionar, ordenar, repasar, ponerse a prueba y compartir, no. En un chat, cada vuelta cuesta lo que la primera.

La ventaja es de tiempo, no una muralla: cada pieza existe por separado y un gigante puede juntarlas (`03-MERCADO-Y-NEGOCIO.md`, §3). Lo que se defiende solo es lo que se acumula: la memoria de hechos, los proyectos de la gente y una marca de confianza. Todo lo que propongo después va a eso.

---

## 2. Las opciones por tipo de comienzo

Es lo que más engancha y lo más fácil de hacer mal. Un chat también ofrece «¿quieres que profundice?». La diferencia se tiene que ver en el primer botón.

### Qué es una opción

Un paso con nombre: un verbo, algo de **este** comienzo, la vista donde acaba y lo que gasta. Por ejemplo: **«9 o 80 millones, frente a frente»**, que acaba en Conexiones y no gasta.

Siete reglas, para el motor y para quien lo construya:

1. **De 3 a 5.** Más es un menú.
2. **De este comienzo.** El botón lleva un nombre, una cifra o una fecha que ya está en lo que has dado o en lo que se ha separado. Si valdría igual para otro comienzo, no sale.
3. **Una, al menos, es construir:** pones tú las piezas (tu once, tus días, tu tabla, tu cuota).
4. **Una, al menos, no gasta.**
5. **Las opciones no afirman nada: proponen qué mirar.** Un dato que no esté separado y con fuente no puede salir en un botón. Es el seguro contra lo de Carvajal: la IA sabe cosas caducadas, y un botón es donde menos se notaría.
6. **Si el comienzo afirma algo, primero se separa.** Las opciones buenas salen después, del grano. En la prueba con la IA real, ante la captura de «Ladran, Sancho», propuso «buscar el capítulo y la escena exacta donde Quijote dice esto a Sancho». Ese capítulo no existe.
7. **La vista y el gasto los pone el código, no la IA.** En la misma prueba, la IA llamó «mapa» a cualquier esquema y dio por gratis caminos que necesitaban buscar fuera (anexo A).

### Cómo salen: en dos tiempos

| Cuándo | Qué sale | De dónde | Gasta |
|---|---|---|---|
| **Al instante** (paso 1) | Dos o tres opciones de forma: «Pon tu once», «Calcula tu cuota», «Monta los cinco días» | Una plantilla por tipo de comienzo, rellena con las palabras del propio comienzo | 0,003 USD con Haiku y 4 s (medido), o 0 si se rellena sin IA |
| **Al terminar de separar o desgranar** (paso 2) | Dos o tres opciones con nombre propio: «9 o 80 millones», «15 de diciembre: el dato que lo cierra», «La idea de debajo: el eterno retorno» | El grano, las voces y los huecos, que ya llevan fuente | Nada más: va en el precio del paso 2 |
| **Al volver**, días después | Lo que ha cambiado y las fechas que han llegado | La memoria de hechos | 0, o un hilo por hecho el día que le toca |

Las mejores son las del segundo tiempo, y no pueden salir antes. Sin buscar, la IA no puede nombrar a Nietzsche al hablar de *Atrapado en el tiempo* sin saltarse la regla 5. Cuando el paso 2 lo encuentra con su fuente, sí.

### Cómo leer las tablas

- **Acaba en**: una de las cuatro vistas ya hechas (Tiempo, Conexiones, Causa y efecto y Mapa; `08-VISTAS.md`), una de las que propongo (Pizarra, Frente a frente, Campo, Días y Sala; §3 y §4), las **Fechas que esperan** (§4) o una obra para enseñar (Tu noticia, Tu once, La corrección, Repaso).
- **Gasta**: **0** (no llama a la IA), **1 hilo** (una investigación con búsqueda: unos 0,07 USD con Sonnet y 4 créditos de Tavily, según finanzas; unos 0,02 USD con Haiku, estimación mía a su precio) o **1 separación** (0,020–0,088 USD, medido). Son las unidades del plan de negocio: el plan gratis lleva 10 separaciones y 5 hilos al mes (`03-MERCADO-Y-NEGOCIO.md`).
- Los ejemplos son reales y están mirados el 05-12-2026, con su fuente. Lo que tiene fecha futura va como lo que es: algo que aún no ha pasado.

### 2.1 Un enlace

**El ejemplo.** «Las pensiones contributivas subirán un 3,5 % en 2027» ([BBVA Mi Jubilación](https://www.bbvamijubilacion.es/blog/las-pensiones-contributivas-subiran-un-35-en-2027/) y [revista de la Seguridad Social](https://revista.seg-social.es/-/mas-de-10-6-millones-de-pensiones-contributivas%C2%A0subiran-el-3-5-por-ciento-y-las-minimas-y-no-contributivas-lo-haran-entre-el-8-8-y-el-14-2-en-2027), 27-11-2026).

**Lo que separa.** El 3,5 % es la media del IPC de diciembre de 2025 a noviembre de 2026: un 3,52 %, redondeado ([Orain](https://orain.eus/es/actualidad/economia/2026/11/27/las-pensiones-contributivas-subiran-un-35-en-2027-las-minimas-un-142/), 27-11-2026). Las mínimas y las no contributivas suben entre el 8,8 % y el 14,2 %, según la modalidad. Y lo que lo cierra aún no ha pasado: el INE publica el IPC definitivo de noviembre el 15 de diciembre. El 3,5 % queda «confirmado, a falta del día 15».

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Cuánto sube la tuya** | Pones la cuantía (no sale de tu navegador) y te da la cifra de enero con el porcentaje que le toca | Pizarra: tu cuenta | 0 |
| **15 de diciembre: el dato que lo cierra** | Guarda la fecha; ese día mira solo ese hecho y te dice si ha cambiado algo | Fechas que esperan | 0 hoy; 1 hilo ese día |
| **Por qué unas suben 3,5 y otras 14,2** | La regla de cada tipo de pensión, con su norma | Causa y efecto | 1 hilo |
| **Las subidas de otros años, en fila** | La serie oficial frente al IPC de cada año | Tiempo | 1 hilo |

### 2.2 Un mensaje reenviado

**El ejemplo.** La cadena del euríbor del ejemplo del repositorio (el texto es de ejemplo; los datos, reales): «el euríbor se ha disparado al 4 % y en enero las cuotas suben 300 euros al mes».

**Lo que separa.** El euríbor cerró noviembre en el 3,314 % (Banco de España, 01-12-2026), no en el 4 %. Para una hipoteca de 150.000 € a 25 años, la subida ronda los 89–103 € al mes, no 300 (una fuente). «Los bancos se están forrando» es una opinión sin nombre: va a la paja. Y falta algo que el mensaje no dice: el BCE decide el 17 de diciembre.

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Devuélvelo corregido al grupo** | Tu mensaje con las marcas del corrector y la cifra buena encima, en una imagen 4:5 | La corrección | 0 |
| **Tu cuota, con tu hipoteca** | Pones capital, plazo, diferencial y mes de revisión. Tu revisión queda como fecha tuya, en verde | Pizarra y Fechas que esperan | 0 |
| **17 de diciembre: lo que decida el BCE** | Ese día, solo ese hecho | Fechas que esperan | 0 hoy; 1 hilo ese día |
| **De la inflación a tu cuota, paso a paso** | La cadena con lo ya separado: inflación, BCE, euríbor, tu revisión | Causa y efecto | 0 |
| **¿Como en 2008?** | Las tres cimas del euríbor, en una línea | Tiempo | 1 hilo |

### 2.3 Una captura

**El ejemplo.** La imagen que circula con «Ladran, Sancho, señal que cabalgamos» y la firma de Cervantes.

**Lo que separa** (lee el texto de la imagen). La frase no está en el *Quijote* ([Chequeado](https://chequeado.com/el-explicador/en-don-quijote-de-la-mancha-no-se-dice-ladran-sancho-senal-que-cabalgamos/); [El Espectador](https://www.elespectador.com/opinion/columnistas/manuel-drezner/don-quijote-no-hablo-de-perros-ladrando/)). La idea más parecida está en un poema de Goethe de 1808, «Kläffer», aunque tampoco con esas palabras. La firma es falsa; el origen, en disputa.

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Devuélvela con la firma buena** | La misma imagen, con la firma tachada y la nota del corrector | La corrección | 0 |
| **De Goethe a tu grupo** | Cómo ha viajado la frase: lo que se puede documentar y lo que no | Tiempo | 1 hilo |
| **Tu colección de frases mal firmadas** | Un proyecto que crece cada vez que te llega otra | Pizarra | 0 |

Leer la imagen añade unos 1.600 tokens de entrada (regla de Anthropic: ancho × alto / 750, con la imagen reducida a 1,15 megapíxeles): unos 0,002 USD con Haiku. **Estimación.**

### 2.4 Una cita

**El ejemplo.** «Lo que no te mata te hace más fuerte», de Nietzsche.

**Lo que separa.** El autor, sí. La frase, a medias: Nietzsche escribe «me», no «te» («Was mich nicht umbringt, macht mich stärker»), bajo el título «De la escuela de guerra de la vida», en *Crepúsculo de los ídolos* (escrito en 1888; «Sentencias y flechas», 8). Lo que circula es un consejo para otros; lo que escribió es una frase sobre sí mismo.

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Léela entera, en su sitio** | El aforismo con lo de antes y lo de después, en una edición de referencia | La ficha de la fuente | 1 hilo |
| **Del «me» al «te»** | Cuándo empieza a circular cambiada, hasta donde se puede documentar | Tiempo | 1 hilo |
| **Otras de Nietzsche que circulan** | Tu colección: firma buena, firma mala y frase cambiada | Pizarra | 0 |
| **Llévala a «Atrapado en el tiempo»** | Solo si tienes ese proyecto: el puente es el autor | El also (§4) | 0 |

### 2.5 Un comentario

**El ejemplo.** Alguien dice en la comida: «Esto del euríbor es como en 2008».

**Lo que separa.** A medias: sube, pero está lejos. La media de julio de 2008 fue del 5,393 %, su máximo histórico; la de octubre de 2023, del 4,160 %; la de noviembre de 2026, del 3,314 % (serie del Banco de España). Y algo que el comentario no ve: según el INE, citado por medios menores, el 62,5 % de las hipotecas nuevas de septiembre de 2026 se firmaron a tipo fijo (en el ejemplo, «fuentes menores» hasta leerlo en el INE).

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **2008, 2023 y hoy, en una línea** | Las tres cimas y el camino entre ellas | Tiempo | 0 si ya está en tu memoria; si no, 1 hilo |
| **Lo que ha cambiado desde 2008** | Fijo y variable, plazos, condiciones al firmar | Frente a frente | 1 hilo |
| **Contéstale con la línea** | La línea del tiempo, en una imagen para el grupo | La corrección | 0 |
| **Súmalo a «Mi hipoteca»** | Si ya tienes ese proyecto, entra como un hecho más, sin repetir lo que ya sabías | Tu proyecto | 0 |

### 2.6 Una pregunta

**El ejemplo.** «¿Por qué el BCE no sube los tipos si la inflación está al 4 %?»

**Lo que separa: la premisa, no la pregunta.** Da por hecho que el BCE no sube, y los subió en junio y en septiembre (Expansión, 11-11-2026). El 17 de diciembre vuelve a decidir, con una subida que el mercado da por hecha al 93 % (Morningstar y Raisin, 01-12-2026; fuentes menores). Y el 4 % es el de España (4,1 % adelantado de noviembre, INE). El BCE mira la inflación de la zona del euro, que fue del 4,0 % en octubre (Eurostat, citado por medios menores).

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Las subidas de 2026, en fila** | Junio, septiembre y lo que se espera el 17, con la inflación al lado | Tiempo | 0 |
| **Cómo decide el BCE** | Del dato de inflación a la decisión, con lo que dice el propio banco | Causa y efecto | 1 hilo |
| **17 de diciembre: guárdalo** | Ese día, solo ese hecho | Fechas que esperan | 0 hoy; 1 hilo ese día |
| **Qué te toca a ti** | Si entre tus proyectos hay hipoteca, ahorro o pensiones, dónde entra cada cosa | Conexiones | 0 |

### 2.7 Una idea

**El ejemplo.** «Creo que los veranos son cada vez más largos».

**Lo que desgrana**: qué tendría que ser verdad y qué dice quien lo mide. AEMET calcula que el verano dura unas cinco semanas más que a comienzos de los ochenta ([blog de AEMET](https://aemetblog.es/2024/07/06/el-avance-implacable-del-verano-en-espana-analisis-sobre-su-progresivo-alargamiento-2/), actualización de junio de 2024). No es una línea recta: un verano puede ser más corto que el anterior, y no se alarga igual en todas partes. El de 2026 lo resumió así el ministerio: «Un verano de cuatro meses bate récords de calor en, al menos, siglo y medio» ([MITECO](https://www.miteco.gob.es/es/prensa/ultimas-noticias/2026/septiembre/un-verano-de-cuatro-meses-bate-records-de-calor-en--al-menos--si.html), septiembre de 2026). El hueco: qué cuenta como verano (AEMET mide el verano térmico, no el del calendario).

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Qué cuenta como verano** | El verano térmico frente al del calendario | Frente a frente | 0 |
| **Los veranos desde los setenta, en fila** | Cuándo empieza y acaba cada uno | Tiempo | 1 hilo |
| **Dónde se ha alargado más** | Por zonas, con lo que publica AEMET | Mapa | 1 hilo |
| **Tu argumento, con sus pruebas** | Lo escribes tú; and also comprueba que cada frase se sostiene | Tu noticia | unos 0,03 USD (estimación) |

### 2.8 Una película, un libro o una serie

**El ejemplo.** «Anoche vi *Atrapado en el tiempo* y no me la quito de la cabeza».

**Lo que desgrana.** Es de 1993 y la dirigió Harold Ramis. Un hombre revive una y otra vez el mismo 2 de febrero, el Día de la Marmota, en Punxsutawney (Pensilvania), aunque se rodó en Woodstock (Illinois). Y la idea de debajo: el eterno retorno, que Nietzsche plantea en *La gaya ciencia* (1882, § 341) y con el que Kundera abre *La insoportable levedad del ser* (1984).

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **La idea de debajo: el eterno retorno** | De Nietzsche a Kundera, a la película y a *Muñeca rusa* (2019), con lo que dice cada uno en sus palabras | Conexiones | 1 hilo |
| **Otras historias atrapadas en un día** | Las que se pueden documentar, en orden | Tiempo | 1 hilo |
| **Dónde pasa y dónde se rodó** | Dos lugares para la misma historia | Mapa | 0 |
| **Tu ciclo: qué leer o ver después** | Lo eliges tú; and also te dice qué tiene que ver cada pieza con las otras | Pizarra | 0 |

### 2.9 Un tema o un hecho

**El ejemplo.** «La caída de Constantinopla».

**Lo que desgrana.** Cayó el 29 de mayo de 1453, tras un asedio que empezó el 6 de abril: Mehmed II frente a Constantino XI. El 22 de abril, los otomanos pasaron barcos por tierra hasta el Cuerno de Oro. Las voces: cronistas que lo vivieron, como el veneciano Nicolò Barbaro. Y un hueco que da juego: que marque «el fin de la Edad Media» es una convención, y hay quien pone el corte en 1492.

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Recórrelo como un museo** | Sala por sala: la ciudad, el asedio, los barcos, la caída y lo que vino después | Sala (§3) | 0 con lo desgranado |
| **El asedio, día a día** | Del 6 de abril al 29 de mayo | Tiempo | 1 hilo |
| **¿Fin de la Edad Media? Las otras fechas** | Quién pone el corte dónde, y por qué | Conexiones | 1 hilo |
| **Ponte a prueba** | Preguntas sacadas de tus hechos, sin IA | Repaso | 0 |

### 2.10 Una duda de estudio

**El ejemplo.** «Tema 5 de la oposición: no distingo bien una ley orgánica de un real decreto-ley».

**Lo que desgrana**, en los epígrafes del tema y con la Constitución del BOE como fuente: quién la dicta (las Cortes o el Gobierno); cuándo (las materias del artículo 81.1, o la «extraordinaria y urgente necesidad» del 86.1); cómo se aprueba (mayoría absoluta del Congreso en una votación final sobre el conjunto del proyecto, 81.2; o convalidación del Congreso en treinta días, 86.2), y qué no puede tocar un decreto-ley (86.1).

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Frente a frente: la tabla** | Cinco filas: quién, cuándo, cómo, límites y control | Frente a frente | 0 |
| **Los dos artículos, en su texto** | El 81 y el 86, literales, con tus subrayados | Tus apuntes | 0 |
| **Un decreto-ley que no se convalidó** | Un caso real, con sus fechas | Tiempo | 1 hilo |
| **Ponte a prueba** | Diez preguntas sacadas de la tabla; las que falles vuelven en el repaso | Repaso | 0 |
| **Pega tus apuntes** | Te los marca como el corrector: bien, a medias o mal, con el artículo al lado | Tus apuntes, corregidos (§4) | 1 separación |

### 2.11 Un partido

**El ejemplo.** «Real Madrid 1–2 Alavés» (28-11-2026, jornada 14).

**Lo que desgrana.** Abrió el marcador Toni Martínez, en el minuto 22. El Madrid se quedó tercero, con 33 puntos, a uno del Atlético y a tres del Barcelona, y cortó una racha de diez victorias seguidas ([Emisoras Unidas](https://emisorasunidas.com/deportes/2026/11/28/resultado-real-madrid-vs-alaves-jornada-14-lalia/), 28-11-2026). Un titular habla de una expulsión; con una sola fuente, se queda en «una fuente» hasta que haya otra.

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Pon tu once para el próximo** | Lo montas tú, y and also mira cada nombre: si está lesionado, sancionado o ya no está en el equipo (lo de Carvajal) | Campo | 0 montar; 1 hilo comprobar |
| **La racha, de principio a fin** | Las diez victorias y la derrota, en orden | Tiempo | 1 hilo |
| **Lo que dijeron los dos entrenadores** | Sus palabras, con nombre y fecha | Lo dicho | 1 hilo |
| **Mándalo al grupo** | La clasificación y tu once, en una imagen | Tu once | 0 |

### 2.12 Un fichaje o un rumor

**El ejemplo.** «El Madrid recompra a Nico Paz por 9 millones», que sigue circulando.

**Lo que separa.** Está superado. La cláusula de 9 millones era la del acuerdo anterior y se extinguió en junio de 2026, cuando el Como pagó unos 60 millones por el 50 % que conservaba el Madrid ([El Español](https://www.elespanol.com/deportes/futbol/20260626/real-madrid-vende-nico-paz-millones-asegura-clausula-recompra/1003744301438_0.html), 26-06-2026; [Trivela](https://trivela.com.br/espanha/detalhes-negociacao-bizarra-paz-como-real-madrid/), que cita a The Athletic). Lo vigente es una opción de recompra de unos 80 millones, con una ventana del 1 al 15 de julio de 2027 ([Bloomberg Línea](https://www.bloomberglinea.com/linea-deportiva/el-contrato-y-el-salario-con-los-que-nico-paz-regresaria-al-real-madrid/)). Nadie ha confirmado que vaya a ejercerse.

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **9 o 80 millones, frente a frente** | El dato viejo, tachado y apuntando al nuevo, con la fecha en que cambió | Conexiones (relación «actualiza») | 0 |
| **Del 1 al 15 de julio de 2027** | La ventana, guardada. Ese día, solo ese hecho | Fechas que esperan | 0 hoy; 1 hilo ese día |
| **Ponlo en tu once** | Con él y sin él. Si en julio no vuelve, tu once te lo dice | Campo | 0 |
| **Su camino, club a club** | Dónde ha jugado y cuándo | Mapa y Tiempo | 1 hilo |

### 2.13 Un plan o un viaje

**El ejemplo.** «Navidad en Madrid con dos niños de 6 y 9 años, del 26 al 30 de diciembre».

**Lo que desgrana.** Cinco días con mañana y tarde: diez huecos. Lo que ya tiene fecha: el mercado de Navidad de la Plaza Mayor, hasta el 31 de diciembre de 2026 ([esmadrid.com](https://www.esmadrid.com/agenda/mercado-de-navidad-de-la-plaza-mayor)). También Cortylandia, hasta el 5 de enero ([esmadrid.com](https://www.esmadrid.com/agenda/cortylandia-el-corte-ingles-preciados-callao)); sus ocho pases al día, y que no haya ninguno el 25 ni el 1, los da una sola fuente, y así se marca ([Time Out](https://www.timeout.es/madrid/es/noticias/arranca-cortylandia-2026-el-espectaculo-familiar-que-marca-la-navidad-en-el-centro-de-madrid-fechas-y-horarios-del-plan-imprescindible-con-ninos-111826)). Lo que aún no se sabe es el tiempo: AEMET da la predicción por municipios a siete días, y avisa de que es «la tendencia más probable» ([AEMET](https://www.aemet.es/es/eltiempo/prediccion/municipios/ayuda)). La del 26 no existe hasta el 20. La Cabalgata, que suele ser el 5 de enero, cae fuera de vuestras fechas.

| Opción | Qué hace | Acaba en | Gasta |
|---|---|---|---|
| **Monta los cinco días** | Llevas cada plan a su hueco, y and also avisa si algo cierra ese día o pilla lejos del anterior | Días | 0 montar; 1 hilo comprobar |
| **Lo que aún no se sabe** | El tiempo de esos días: se mira el 20, cuando AEMET lo da, y el 25, la víspera; no cada día | Fechas que esperan | 1 hilo cada vez, 2 en total (0 con las fuentes fijas, n.º 39) |
| **Si llueve** | Un plan bajo techo para cada día | Días | 1 hilo |
| **Pásaselo a la familia** | Con «Sigue tú»: lo ven, lo cambian y se quedan su copia | Compartir | 0 |

### Lo que dicen las trece tablas juntas

| Acaba en | Comienzos que llevan ahí | ¿Existe? |
|---|---|---|
| **Tiempo** | 12 de 13 (todos menos el plan) | Sí |
| **Pizarra** (construir a mano) | 5 | No: §4 |
| **Fechas que esperan** | 5 (todos los que traen una fecha futura) | No: §4 |
| **Conexiones** | 4 | Sí |
| **Causa y efecto**, **Mapa**, **Frente a frente** | 3 cada una | Las dos primeras, sí |
| **Campo**, **Repaso** | 2 cada una | Campo, no; el repaso existe en la mesa |
| **Días**, **Sala** | 1 cada una | No |
| **Algo que se enseña** (La corrección, Tu once, Tu noticia, «Sigue tú») | 6 | En parte: `componer.js` |

Tres conclusiones para la hoja de ruta:

1. **Las cuatro vistas hechas sirven para mirar; construir pide superficies nuevas.** La pizarra, Frente a frente, Campo y Días son el «tú pones los jugadores» del fundador. Sin ellas, cinco de los trece comienzos se quedan cojos.
2. **Las fechas futuras están en todo lo que importa**: las pensiones, el BCE, el fichaje, la revisión de tu hipoteca, el plan. Es la razón honrada para volver (§4, idea 1).
3. **Construir es barato: 31 de las 53 opciones no gastan nada al elegirlas.** Lo caro es separar e investigar, y eso ya tiene unidad y precio.

### Lo que enseñó la prueba con la IA real

Tres llamadas a Haiku 4.5, sin búsqueda: 0,033 USD en total (anexo A). Le di los trece comienzos con las siete reglas.

- **Es barato y rápido**: 0,003 USD y 4,3 s con un comienzo; 0,024 USD y 20 s con doce a la vez (0,002 por comienzo).
- **Casi cumple la regla 5**: no inventó ni una cifra ni un club. Ante Nico Paz propuso «buscar qué rol tiene ahora mismo», sin darlo por sabido. Solo coló un año que el comienzo no traía («Comparar con situación de 2008», en la cadena del euríbor).
- **Pero se traga la premisa del comienzo.** Con la captura del *Quijote*, dos de sus cuatro caminos daban por buena la firma («Analizar la ironía de Cervantes»). Por eso, la regla 6.
- **Pone mal la vista y el gasto.** Usó «mapa» para cualquier esquema y «campo» para cosas que no son fútbol, y dio por gratis «quién ocupa esa posición hoy» o un itinerario «en esas fechas», que necesitan buscar. Por eso, la regla 7.
- **15 de las 48 opciones del lote eran de plantilla o se salían del tono** («Explorar reacciones», «Conectar con tu vida», «Listar lo que te ha hecho más fuerte»), pese a tenerlo prohibido. Hace falta una lista de palabras vetadas y la plantilla por tipo.
- **Sin datos no llega a lo mejor.** No propuso «pon tu once», ni el museo, ni el eterno retorno: los dos primeros los pone la plantilla por tipo; el tercero, el paso 2.

---

## 3. Funcionalidades adicionales

Cuarenta, en ocho grupos. Cada una lleva qué es y para quién, los criterios que mueve, lo que cuesta construirla y usarla, su riesgo y cuándo: **ahora** (la versión 1), **3, 6 o 12 meses**, o **nunca**. Las cuatro «nunca» están para que se vea por qué no.

Recuento: 16 ahora, 10 a 3 meses, 6 a 6 meses, 4 a 12 meses o más y 4 nunca. Lo de ahora es sobre todo de talla S y M: lo caro de la versión 1 es el núcleo (`05-PRODUCTO.md`), no esto. Al cerrar la hoja de ruta (§ 5) cambié tres plazos para casar con `05`: Campo y los proyectos en D1 pasan a ahora, y Días, a 3 meses.

### 3.1 Enganche y vuelta

Se vuelve porque algo tuyo ha cambiado, no porque te lo recuerden.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 1 | **Fechas que esperan** | Cada hecho con fecha futura es una cita: el 15-12, el IPC definitivo; el 17-12, el BCE; en marzo, tu revisión. Ese día se mira solo ese hecho. Se exporta a tu calendario (.ics) en vez de mandar avisos. Para todos | 2, 1, 7, 10 | M · 0 hasta la fecha; 1 hilo cuando llega | Que acabe siendo un avisador más: and also no manda avisos, las fechas van a tu calendario, y nunca «hace días que no entras» | **Ahora** (§4) |
| 2 | **El diario: lo que ha cambiado** | La portada te recibe con lo tuyo que ha cambiado desde tu última visita: lo superado, tachado y con la flecha al dato nuevo. Si no ha cambiado nada, lo dice y ya | 2, 1, 3 | S · 0: sale de la memoria y de las fechas | Que salga vacía al principio: con un solo proyecto, enseña sus próximas fechas | **Ahora** |
| 3 | **La pregunta que te dejaste** | Al cerrar, el último hueco abierto queda escrito como tu siguiente pregunta, y es lo primero que ves al volver. Lo que queda a medias tira, y aquí es tuyo, no un truco | 2, 3 | S · 0 | Ninguno serio | **Ahora** |
| 4 | **El also** | Cuando dos proyectos tuyos comparten un hecho, una fecha o un autor, una línea lo dice. Es la marca hecha función. Para quien lleva varios proyectos | 3, 6, 7, 2 | S · 0 si sale de la memoria; con Haiku, 0,006 USD por cada 5 proyectos (medido) | Puentes forzados o exagerados: en la prueba, la IA escribió que el IPC «impacta tu revisión de marzo», y no es directo. La línea sale de una plantilla por tipo de puente | **Ahora** lo que sale de la memoria; los puentes de idea, a 6 meses (§4) |
| 5 | **El domingo, por correo** | Un correo a la semana, solo si algo tuyo ha cambiado o tiene fecha esa semana. Si no, no llega. Lo activas tú y se quita con un clic | 2, 16 | M · 0 de IA; un proveedor de correo con plan gratuito (pasa por finanzas) | El correo es el canal más fácil de quemar: nunca más de uno a la semana | **3 meses** |
| 6 | **Rachas, puntos e insignias** | Lo que hace Duolingo para que no rompas la racha | — | — | Línea roja: castiga volver tarde y premia entrar por entrar | **Nunca** |

### 3.2 Estudio

Montar el material ya es estudiar. and also no te hace el trabajo: te lo corrige y te pregunta.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 7 | **Ponte a prueba** | Preguntas sacadas de tus propios hechos: la fecha, la cifra, el artículo, quién lo dijo y qué explica qué. Las que fallas vuelven antes; las que aciertas, más tarde. Sin récords ni rachas. Para estudiantes y opositores | 3, 2, 9 | S (el repaso ya existe en la mesa) · 0 con plantilla; 0,003 USD si Haiku las redacta (estimación) | Preguntas triviales si solo tira de cifras: se mezclan con las relaciones | **Ahora** |
| 8 | **Tus apuntes, corregidos** | Pegas o fotografías tus apuntes y salen como la galerada: bien, a medias o mal, con el artículo o la fuente al lado. Lo tuyo en verde; la corrección, en tinta. Para opositores y universitarios | 3, 6, 7, 9 | M · 1 separación por página (0,020–0,088 USD y 6 créditos de Tavily); menos con fuentes fijas (n.º 39) | Que corrija mal: en una oposición, la fuente es la ley, no la web | **3 meses** (§4) |
| 9 | **Frente a frente** | Una vista de dos columnas: ley orgánica y decreto-ley; 2008 y hoy; verano térmico y de calendario. Cada casilla es un hecho con fuente, y lo que difiere se marca | 3, 5, 4 | M · 0 con lo desgranado | Que parezca una hoja de cálculo: necesita el oficio de `04-ASPECTO.md` | **3 meses** |
| 10 | **Ordena tú** | La línea del tiempo como ejercicio: los hechos, sueltos, y tú los llevas a su sitio. Con periodos (reinados, legislaturas, cursos) | 3, 1 | S, sobre la vista Tiempo · 0 | Ninguno serio | **3 meses** |
| 11 | **La sala** | Un tema de historia o de arte como un museo: salas en orden, una pieza grande por sala (una fecha, una cifra, un lugar o un objeto de Commons, nunca personas), su cartela y «lo que no se sabe». Se comparte como una visita | 5, 7, 6, 15 | L · 0 con lo desgranado | Esfuerzo, licencias de imagen y que parezca una presentación | **6 meses** (§4) |
| 12 | **El temario como semilla** | Un tema oficial (de oposición o de la PAU) se convierte en un proyecto con sus epígrafes como huecos, enlazado al documento oficial con su fecha | 9, 15, 3 | M por temario · 0 hasta desgranar | Los temarios cambian: solo se enlaza el documento oficial fechado, no se copia | **6 meses** |

### 3.3 Compartir y difusión

Lo que sale de and also lleva dentro la manera de seguirlo.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 13 | **La corrección** | El mensaje que te llegó, con las marcas del corrector y la cifra buena encima, en una imagen 4:5 para devolverla al grupo. Pie discreto: andalso.news | 16, 15, 1, 13 | S · 0: ya está separado | Que se lea como un «zasca»: nunca nombra a quien lo mandó, y el tono es de corrector, no de tribunal | **Ahora** |
| 14 | **Sigue tú** | El enlace de un proyecto se abre entero, sin cuenta: hechos, fuentes y tu pieza. Con un botón te lo llevas y sigues tú (`06-MARKETING-AUTOGESTIONADO.md`, M1) | 16, 15, 2 | M · 0 al verlo; la IA, solo si quien lo recibe separa o investiga | Que se use para difundir algo falso: cada hecho viaja con su estado, y no se puede quitar | **Ahora** |
| 15 | **Tu vista como imagen** | Tu once, tu línea, tu mapa o tu sala, en 4:5 y 16:9, con el estado de cada hecho | 16, 5, 13 | S · 0 | Ninguno serio | **Ahora** |
| 16 | **Esto separado** | Una página pública e indexable por cada bulo separado que circula mucho, con la fecha en que se miró y «vigente a…». Para quien lo busca en Google | 16, 15, 8 | M · 0: ya se pagó al separar | Derechos de los editores de prensa: se cita solo la afirmación y se enlaza. Neutralidad: criterios públicos de qué se publica | **3 meses** |
| 17 | **La separación del día** | En lugar de la noticia del día, que hoy gasta unos 0,12 USD diarios y no ve nadie (`02-DONDE-ESTAMOS.md`): una separación al día de lo que más llega, solo si tiene al menos tres fuentes fiables | 16, 15, 2 | S · 0,02–0,09 USD al día (0,6–2,7 al mes) | Neutralidad en la elección: criterios publicados | **6 meses**; la noticia del día, en pausa ya |
| 18 | **Un proyecto dentro de otra web** | Un proyecto o una vista, insertado en un blog, una newsletter o el aula virtual | 16, 8 | M · 0 | Que se vea mal fuera de casa | **12 meses** |

### 3.4 Captura

Dos toques desde donde ya estás.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 19 | **Compartir desde Android** | and also aparece en el menú de compartir: ya está en `manifest.webmanifest` | 1, 2 | S, repasarlo · 0 | Ninguno | **Ahora** |
| 20 | **El atajo del iPhone** | Safari no deja que una web aparezca en el menú de compartir del iPhone ([caniuse](https://caniuse.com/wf-app-share-targets), hasta iOS 26.5; [WebKit 194593](https://bugs.webkit.org/show_bug.cgi?id=194593)). Un Atajo de Apple hace lo mismo: compartir y «Mandar a and also» | 1, 2 | S · 0; publicarlo necesita una cuenta de Apple, la del fundador | Que Apple cambie los atajos; es poco probable | **Ahora** |
| 21 | **La extensión, en las tiendas** | La extensión de Chrome que ya existe, en Chrome Web Store y en Firefox | 1, 16 | S · Chrome cobra una cuota de alta única de 5 USD: pasa por finanzas | La revisión de las tiendas; la cuenta es del fundador | **3 meses** |
| 22 | **Una foto** | La página de un libro, el periódico en papel, tus apuntes o la pizarra de clase: se lee el texto y se separa | 4, 3 | M · unos 0,002 USD más por imagen con Haiku (estimación), más lo que cueste separar | Fotos con personas: se lee el texto y la imagen no se guarda | **3 meses** |
| 23 | **Reenviar por correo** | Una dirección para reenviar newsletters y correos a tu bolsillo | 4, 2 | M · 0 con el enrutado de correo de Cloudflare | Datos personales en los correos: se guarda lo reenviado y nada más | **6 meses** |
| 24 | **Un bot de WhatsApp** | Reenviar al número de and also | — | — | Meta veta los chatbots de IA de uso general en la API de WhatsApp Business desde el 15-01-2026, y los mensajes son de pago (`03-MERCADO-Y-NEGOCIO.md`) | **Nunca** |

### 3.5 Colaboración

Con quien ya conoces, no con desconocidos.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 25 | **Un proyecto a dos o tres manos** | Varias personas en el mismo proyecto: la familia del viaje, la pareja de la hipoteca, el grupo de estudio. Cada aportación lleva la inicial de quien la puso | 3, 2, 16 | L · 0 de IA; lo caro es sincronizar entre personas | Conflictos y permisos: es el trabajo más grande de la lista | **12 meses** |
| 26 | **Tema de clase** | Un profesor monta un proyecto y lo reparte; cada alumno sigue con su copia y entrega la suya | 15, 16, 9 | M · 0 hasta que el alumno separa | Menores: `05` (§ 8) no abre cuentas de menores. En bachillerato, la cuenta es del profesor y cada alumno sigue con su copia, sin cuenta; por debajo de 14 años, ni eso (LOPDGDD, art. 7) | **6 meses** |
| 27 | **El proyecto del mes** | Uno público que todo el mundo puede seguir y continuar: el eterno retorno en enero, Constantinopla en febrero. Lo elige comunidad | 16, 2, 13 | S · un desgranado al mes (0,02–0,09 USD) | Neutralidad: nunca un tema de partido | **6 meses** |
| 28 | **Comentarios públicos en los hechos** | Que cualquiera escriba debajo de un hecho | — | — | Moderar es mantenimiento puro (criterio 10) y un imán para el ruido. Las correcciones entran como fuentes, no como comentarios | **Nunca** |

### 3.6 Representación: vistas nuevas

«Cuando hablo de fútbol debería ser otro a cuando hablo de filosofía o de historia o de un suceso» (el fundador, 02-12). Frente a frente y la sala están en Estudio.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 29 | **La pizarra** | Construir a mano: pones las piezas donde quieres, dibujas flechas y escribes. El motor comprueba cada flecha con fuentes y te dice cuáles se sostienen. Se apoya en Conexiones, que ya deja relacionar dibujando | 3, 5, 4, 1 | M para la primera versión · 0 al montar; comprobar una flecha, unos 0,011 USD (como relacionar) | Que acabe en el corcho que rechazaste: ni chinchetas ni notas amarillas; la sala oscura de `04-ASPECTO.md` | **Ahora**, mínima (§4) |
| 30 | **Campo** | Tu once en el campo. Cada jugador es un hecho con estado: lesionado, sancionado o ya no está en el equipo. Sin fotos ni escudos: nombres y dorsales | 3, 5, 7 | M · 0 al montar; 1 hilo para comprobar la plantilla | Marcas de clubes y personas: ni escudos ni caras | **Ahora**: un partido es uno de los tres comienzos con que vas a probar la puerta (`05`, § 9) |
| 31 | **Días** | Un plan en días y franjas. Cada plan es una pieza con horario y estado («abre ese día», «sin confirmar»). Sirve para un viaje y para la semana de exámenes | 3, 4, 2 | M · 0 al montar; 1 hilo para comprobar | Querer competir con Google Maps: no lo hace; ordena y comprueba | **3 meses**, antes de Semana Santa (del 21 al 28 de marzo de 2027) |
| 32 | **El mapa de cerca** | El mapa de ciudad que piden el plan de Navidad o el asedio de Constantinopla: el contorno del mundo que ya existe no da para calles | 5, 4 | L · 0 de IA; las calles de OpenStreetMap piden atribución y alojamiento (pasa por finanzas) | Mantenimiento y licencias: por eso va al final | **12 meses** |

### 3.7 Monetización

Se paga por la IA, nunca por mirar lo tuyo. Precios de `03-MERCADO-Y-NEGOCIO.md`.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 33 | **Socio fundador** | 29 € el primer año: quien cree en el proyecto paga su IA y la de los que empiezan, y tiene más cupo | 9, 17, 16 | S · la comisión de la pasarela de pago; la cuenta, del fundador | Poca gente al principio: es una señal, no un negocio | **Ahora**, la lista; el cobro, cuando el fundador pueda facturar (marzo–abril, según `03`) |
| 34 | **Plus y Pase de exámenes** | Plus, 4,99 €/mes o 39 €/año. Pase de exámenes, 9,99 € por tres meses, sin renovación: Ponte a prueba, Tus apuntes corregidos y Frente a frente, con más cupo | 9, 17 | M · margen de 1,85–2,32 € por Plus al mes, según negocio | Que el pase llegue tarde a la temporada: tiene que estar antes de mayo | **3 meses** |
| 35 | **Licencias para academias** | Una academia de oposiciones paga por sus alumnos | 9, 17 | M · como un Plus por alumno | Vender una a una es mantenimiento comercial | **Más de 12 meses** |
| 36 | **Publicidad, afiliación y venta de datos** | Anuncios; la comisión del banco cuando calculas tu cuota; vender lo que lee la gente | — | — | Unos 30–90 € al mes con 1.000 personas activas (`03`), a cambio de la confianza y la privacidad. La afiliación es lo peor: un corrector que cobra del banco deja de ser corrector | **Nunca** |

### 3.8 Escala sin mantenimiento

Lo caro se hace una vez y sirve para todos.

| N.º | Funcionalidad | Qué es y para quién | Criterios | Construir · uso | Riesgo | Cuándo |
|---|---|---|---|---|---|---|
| 37 | **La memoria común de hechos públicos** | Un hecho público separado una vez (el euríbor de noviembre) sirve a todos los que lo reciben, con su fecha de caducidad. La cadena que llega a mil personas se separa una vez | 8, 11, 10 | M · abarata: negocio cuenta con un 30 % de aciertos | Privacidad: solo lo público; nunca tus notas ni lo que pegas de tu vida | **Ahora** |
| 38 | **Cupos del presupuesto y parte de salud** | El cupo del día sale de lo que queda de crédito, y un parte diario avisa solo si algo falla | 10, 8, 11 | S · 0 | Ninguno: lo pide la auditoría (`02`) | **Ahora** |
| 39 | **Fuentes fijas por materia** | La ley, del BOE; el IPC, del INE; el clima, de AEMET; el euríbor, del Banco de España. Se leen directamente, sin gastar búsqueda | 8, 11, 10 | M · ahorra créditos de Tavily, el cuello de botella: dan para unas 190 separaciones al mes, para todos | Que esas webs cambien de formato: un parte de salud por fuente | **3 meses** |
| 40 | **Los proyectos, en D1** | La base de datos gratuita de Cloudflare en lugar de KV, que en el plan gratuito solo admite 1.000 escrituras al día (y cada guardado es una) | 8, 10 | M · 0 hasta 100.000 escrituras al día | Si se hace desde el principio, no hay mudanza: `05` la pone en su paso 1 | **Ahora** |

---

## 4. Las 5 ideas con más chispa

Chispa es que digas «esto no lo había visto» y que, además, te haga volver o enseñarlo. Las puntúo como en `creativo/IDEAS.md`: impacto (I), confianza (C) y esfuerzo (E), del 1 al 5; la nota es I × C ÷ E. Las dos primeras tienen maqueta.

| | Idea | En una frase | I | C | E | Nota |
|---|---|---|---|---|---|---|
| 1 | **Fechas que esperan** | and also no te avisa cada día: te dice qué día volver | 5 | 4 | 3 | **6,7** |
| 2 | **El also** | Cuando dos proyectos tuyos se tocan, una línea que empieza por el logotipo te lo dice | 4 | 3 | 2 | **6,0** |
| 3 | **Tus apuntes, corregidos** | La galerada del corrector, sobre tus propios apuntes | 4 | 4 | 3 | **5,3** |
| 4 | **La pizarra** | Tú pones los jugadores; and also te dice qué flechas se sostienen | 5 | 3 | 3 | **5,0** |
| 5 | **La sala** | Un tema de historia que se recorre como un museo | 4 | 3 | 4 | **3,0** |

### 4.1 Fechas que esperan · maqueta

**Qué es.** Cada hecho con fecha futura es una cita. El 15 de diciembre, el IPC definitivo; el 17, el BCE; el 20, la previsión del tiempo para vuestro viaje de Navidad, que AEMET da a siete días; en enero, el euríbor de diciembre; en marzo, tu revisión; del 1 al 15 de julio, la ventana de Nico Paz. Ese día, and also mira solo ese hecho y te lo cuenta en tu diario: si ha cambiado, el dato viejo tachado y el nuevo encima. Si quieres un recordatorio, te llevas las fechas a tu calendario. and also no manda avisos.

**A quién engancha y cuándo.** A cualquiera con un proyecto vivo, y sobre todo la semana en que algo suyo cambia. Es la respuesta de producto a lo de Carvajal: lo que caduca no se esconde, se cita.

**Por qué funciona.** Volver tiene un motivo real y fechado. Decidir de antemano cuándo vas a hacer algo multiplica la probabilidad de hacerlo (Gollwitzer, 1999, sobre las «intenciones de implementación»); aquí la fecha la pone el mundo y el motivo es tuyo. Y es lo contrario de una racha: no castiga no venir. La frase de la maqueta lo dice: «Vigilar es cosa nuestra; tú vuelve a construir».

**Cómo se ve.** `app/maqueta/ideas/fechas-que-esperan.html`. Una tira con el tiempo cortado donde no pasa nada (como la vista Tiempo), y las fechas una a una: el día en grande, qué cambia, qué hará and also ese día y «lo que hay hoy» con su estado y sus palotes. Lo tuyo, en verde: tu revisión de marzo y vuestro viaje. Lo superado se ve tachado: los 9 millones de Nico Paz.

![Fechas que esperan, escritorio](capturas/ideas/escritorio-fechas-que-esperan.png)

Capturas: `capturas/ideas/escritorio-fechas-que-esperan.png` y `-entera.png`; `capturas/ideas/movil-fechas-que-esperan.png` y `-entera.png`. Sin desplazamiento lateral en 1440 ni en 390, sin errores de consola.

**Cómo medirla**, con los contadores del Worker (sin rastreo de terceros):
- qué parte de los proyectos tiene al menos una fecha (se espera más de la mitad: 5 de los 13 comienzos del §2 la traen);
- **la vuelta en fecha**: de quienes tenían una fecha, cuántos abren and also en las 48 horas siguientes. Se da por buena si supera en 15 puntos la vuelta de quienes no tenían ninguna;
- descargas del calendario.

**Cuesta** M de construir. Y escala bien: la fecha del BCE se mira **una vez para todos** los que la esperan, gracias a la memoria común (n.º 37). Un hilo por fecha, no por persona.

**Lo que la maqueta no enseña** y habrá que diseñar: el día después. El 16 de diciembre, la tarjeta del IPC pasa a «cambió» o «se confirma», con las marcas del corrector. Es el momento que se recuerda.

### 4.2 El also · maqueta

**Qué es.** Cuando dos proyectos tuyos comparten un hecho, una fecha o un autor, una línea te lo dice, y empieza por el logotipo: «*and also:* la inflación decide dos cosas tuyas la misma semana». Es la marca hecha función: el nombre se explica sin explicarlo.

**A quién engancha y cuándo.** A quien ya tiene dos proyectos o más, el día que abre el segundo. Es el «ajá» que un chat no puede dar, porque un chat no sabe qué más llevas entre manos.

**Por qué funciona.** Ver una relación que no habías visto da un placer propio, y aquí es sobre lo tuyo, no sobre lo de todos. Y enseña que and also es honrado: la maqueta tiene una sección entera para lo que no se toca («Que dos cosas pasen en diciembre no las une»).

**Cómo se ve.** `app/maqueta/ideas/el-also.html`. Tres columnas: tu proyecto, lo que comparten y el otro proyecto, con la unión dibujada. Dos clases de puente:
- **fuerte**, que sale de la memoria (el mismo dato en los dos proyectos), con raya continua;
- **de idea**, por confirmar (que *Atrapado en el tiempo* hable del eterno retorno es una lectura, no un hecho), con raya discontinua y un botón para buscar quién la firma.

Debajo, «Lo que no dice»: que el IPC suba tu cuota. Eso lo escribió la IA en la prueba, y por eso la línea sale de una plantilla.

![El also, escritorio](capturas/ideas/escritorio-el-also.png)

Capturas: `capturas/ideas/escritorio-el-also.png` y `-entera.png`; `capturas/ideas/movil-el-also.png` y `-entera.png`. Sin desplazamiento lateral, sin errores de consola.

**Lo medido con la IA real** (anexo A, llamada 3). Cinco proyectos y sus diez pares: 0,006 USD y 4,9 s. Encontró el puente de la inflación y no forzó ninguno de los ocho que no existen. Exageró la línea («el IPC… impacta tu revisión de marzo») y no vio el de Nietzsche, que no estaba en sus datos. Conclusión: el puente fuerte sale de la memoria, gratis; la IA solo propone los de idea, y van marcados.

**Cómo medirla.**
- De quienes tienen dos proyectos o más, cuántos tocan un also.
- Cuántos usan «Llevar el hecho a los dos proyectos».
- Cuántos pulsan «No me sirve». Si pasa del 30 %, el umbral está mal puesto.

**Cuesta** S con la memoria; los puentes de idea, M, a 6 meses.

### 4.3 Tus apuntes, corregidos

**Qué es.** Pegas o fotografías tus apuntes y te los devuelve como la galerada de `04-ASPECTO.md`: lo que está bien, a medias o mal, con el artículo o la fuente al margen. Tus apuntes siguen siendo tuyos (en verde); la corrección va en tinta. Lo que tenías mal se convierte en preguntas de Ponte a prueba.

**A quién engancha y cuándo.** Al opositor y al universitario, la noche que ve su propio error marcado con el artículo 86.2 al lado. Es el «and also para estudiantes» que pediste el 05-12.

**Por qué funciona.** Corregirse y luego ponerse a prueba es de lo que mejor funciona para recordar (Roediger y Karpicke, 2006, sobre el efecto de la evaluación). Y no te hace los apuntes: te los corrige. Montar el material sigue siendo estudiar.

**Cómo se vería.** La galerada, con una página de apuntes en lugar de un mensaje de WhatsApp: tu texto con las cinco marcas del corrector y, al margen, la fuente citada. Abajo, «Ponte a prueba con lo que tenías mal».

**Cómo medirla.** Páginas corregidas por estudiante y semana; cuántas pasan a Ponte a prueba; y la conversión al Pase de exámenes.

**Cuesta** M. Por página, una separación: 0,020–0,088 USD y 6 créditos de Tavily. Con fuentes fijas (el BOE para la ley; n.º 39), baja a lo que cueste el modelo y no gasta búsqueda.

**Riesgo.** Una corrección mal hecha antes de un examen hunde la confianza. Solo marca «mal» con fuente oficial; si no la tiene, «sin fuente».

### 4.4 La pizarra

**Qué es.** El sitio para construir a mano: llevas los hechos donde quieres, escribes tus piezas (en verde) y dibujas flechas. Cada flecha se comprueba: «se sostiene, con 2 fuentes», «contradice lo que dice el INE» o «no encuentro fuente: queda como tuya». El campo (tu once) y los días (tu plan) son pizarras con tablero.

**Por qué ella.** «El usuario tiene que poner a los jugadores y tú tienes que darle herramientas que le enganchen» (01-12). Lo que construyes tú lo valoras más (Norton, Mochon y Ariely, 2012, el «efecto IKEA»), y lo recuerdas mejor que lo que lees hecho.

**Cómo se vería.** La sala oscura de `04-ASPECTO.md` con Conexiones en modo libre. Nunca vacía: empieza con los hechos ya colocados, y tú los mueves. Ni corcho ni notas amarillas, que ya rechazaste.

**Cómo medirla.** Proyectos con al menos una relación tuya; relaciones tuyas por persona y semana; y si los que construyen vuelven más que los que solo leen (se espera que sí; si no, la pizarra es un adorno).

**Cuesta** M, porque relacionar dibujando ya existe en `app/vistas/`. Comprobar una flecha, unos 0,011 USD.

### 4.5 La sala

**Qué es.** Un tema de historia o de arte que se recorre como un museo, sala a sala: la ciudad, el asedio, los barcos por tierra, la caída y lo que vino después. Cada sala tiene una pieza grande (una fecha, una cifra, un lugar o un objeto de Commons, nunca una persona), su cartela con fuente y «lo que no se sabe». La última sala es la tuya: lo que añadirías.

**Por qué ella.** «Quiero estudiar un tema de historia y acabar con mi página como un museo, con hechos, historias trepidantes, animaciones» (01-12). Es lo más disruptivo a la vista (criterio 5), y se comparte como una visita, no como una captura. El recorrido en orden ayuda a recordar: es el viejo método de los lugares.

**Cómo medirla.** Visitas que llegan a la última sala; visitas compartidas por visita hecha; y si los alumnos de un tema de clase la terminan.

**Cuesta** L. Es la más cara de las cinco, y por eso va a 6 meses y no antes. **Riesgo:** que parezca una presentación. Si no se puede hacer con el oficio de una revista, mejor no hacerla.

---

## 5. La hoja de ruta

Sigue el orden de `05-PRODUCTO.md` (§ 7.3): primero la puerta, después construir y después compartir. Encaja con las etapas de negocio (E0 a E5 de `03`) con tres cambios, que defiendo en «Dónde discrepo»: volver va antes que compartir; lo que abarata (la memoria común y las fuentes fijas) va antes de crecer, no después; y cada vista de construir llega en su momento del año.

Una condición lo pesa todo: con 0 € la beta se queda en 10–15 personas, porque antes que el dinero se acaba la búsqueda gratuita (`05`, § 7.3). Por eso la versión 1 se juzga por la vuelta y no por la difusión.

| Etapa | Cuándo | Lo principal | Desbloquea | Puerta para pasar |
|---|---|---|---|---|
| **Versión 1** | Diciembre de 2026 y enero de 2027 | El núcleo y lo que hace volver | Enganche | Vuelve a los 7 días el 40 % o más |
| **3 meses** | De febrero a abril de 2027 | Cobrar, y estudiar para mayo | Ingresos | 25 socios fundadores o más en 4 semanas |
| **6 meses** | De mayo a julio de 2027 | La sala, el curso de septiembre y la pila nueva antes del 28 de mayo | Difusión | 1.000 personas activas al mes y 70 de pago |
| **12 meses** | De agosto a diciembre de 2027 | Proyectos a varias manos y el mapa de cerca | Difusión entre conocidos | 3.000 personas activas al mes y 200 de pago |

### 5.1 Versión 1: hasta el 31 de enero de 2027

**Para quién.** Para ti y para la beta cerrada, mitad adultos y mitad estudiantes (`03`): de 10 a 15 personas mientras no haya gasto.

**Qué entra.** El núcleo entero, que son los nueve pasos de `05` (§ 7.3), con un cambio de orden: volver (su paso 8) va justo después de construir (su paso 5) y antes de compartir. Del paso 5 entra Campo; Días y la Sala llegan después. Y las dieciséis piezas del § 3 marcadas «ahora»:
- **para volver:** Fechas que esperan (n.º 1), el diario (2), la pregunta que te dejaste (3) y el also que sale de la memoria (4);
- **para construir:** la pizarra mínima (29), que es Conexiones en modo libre, y Campo (30);
- **para estudiar:** Ponte a prueba (7) y la corrección (13);
- **para compartir:** Sigue tú (14) y tu vista como imagen (15);
- **para capturar:** Compartir desde Android (19) y el atajo del iPhone (20);
- **para que funcione solo:** la memoria común (37), los cupos y el parte de salud (38) y los proyectos en D1 (40). Y la lista de socios fundadores (33), sin cobro.

**Por qué esto y no más.** Casi todo es de talla S o M, y casi nada gasta al usarse: lo caro de la versión 1 es el núcleo. Y está elegido para la puerta de E0, que mide la vuelta. Con diez personas, compartir no puede traer a nadie a quien podamos atender; una fecha sí puede traerte a ti de vuelta.

**Qué desbloquea.**
- *Enganche:* un motivo fechado para volver, y obra desde el primer día: el once, la pizarra y tu noticia.
- *Ingresos:* todavía ninguno. La lista de socios mide las ganas de pagar sin cobrar a nadie.
- *Difusión:* poca, y a propósito. Sigue tú y la imagen sirven para que la beta enseñe lo que hace, no para crecer.

**Se pasa a la etapa siguiente si** se cumple la puerta de E0 de `03`: vuelve a los 7 días el 40 % o más; dos separaciones o más por persona y semana; ningún error grave sin corregir; el 60 % de los hechos, confirmados; y el 15 % pide el pase o «avísame». Además miro cuatro cosas mías:
- más de la mitad de los proyectos tiene alguna fecha;
- quien tiene una fecha vuelve en las 48 horas siguientes 15 puntos más que quien no tiene ninguna;
- un tercio de las separaciones, o más, acaba dentro de un proyecto (el umbral de `05`, § 4.5);
- el 30 % de los proyectos tiene al menos una relación tuya.

Con 10–15 personas, estas cifras son señales y no pruebas. Se leen persona a persona, con las entrevistas de cinco personas de `creativo/EXPERIMENTOS.md`.

**Si no das el «sí» a ningún gasto**, la hoja de ruta se para aquí, en 10–15 personas. En ese caso adelantaría a la versión 1 las fuentes fijas (n.º 39), que junto con la memoria común son lo único que estira la búsqueda gratuita.

### 5.2 A 3 meses: de febrero a abril de 2027

**Qué entra.**
- **Cobrar**, en cuanto puedas facturar (el alta de autónomo de `03`): el cobro del socio fundador (n.º 33), Plus y el Pase de exámenes (34).
- **Lo que hace que el Pase valga la pena, antes de mayo:** tus apuntes, corregidos (8), Frente a frente (9) y Ordena tú (10).
- **Construir:** Días (31), antes de Semana Santa, del 21 al 28 de marzo.
- **Capturar:** la extensión en las tiendas (21; Chrome cobra 5 USD de alta, que pasan por finanzas) y una foto (22).
- **Volver:** el domingo, por correo (5).
- **Difundir:** Esto separado (16), después de la revisión legal.
- **Abaratar:** las fuentes fijas (39): el BOE, el INE, AEMET y el Banco de España, leídos sin búsqueda.

**Por qué.** Mayo y junio son el primer gran momento de pago (`03`), y el Pase tiene que llevar algo que un chat no da: tus propios apuntes, corregidos y con el artículo al margen. Las fuentes fijas van antes de crecer porque la búsqueda es el 75–85 % del coste (`03`) y lo primero que se acaba.

**Qué desbloquea.**
- *Ingresos:* el primer cobro.
- *Enganche:* el de la semana de exámenes y el de los viajes de Semana Santa.
- *Difusión:* Esto separado trae gente desde los buscadores sin gastar IA, porque la separación ya se pagó.

**Se pasa si** hay 25 socios fundadores o más en 4 semanas (la puerta de E2) y vuelve a los 30 días el 20 % o más (la de E1). Y una mía: la mitad de los estudiantes que corrigen una página corrige otra antes de una semana.

### 5.3 A 6 meses: de mayo a julio de 2027

**Qué entra.**
- **La sala** (n.º 11), con una prueba antes: una maqueta estática de la caída de Constantinopla, sala a sala, enseñada a cinco estudiantes de Historia. Si no llegan al final, no se construye.
- **El curso de septiembre:** Tema de clase (26), para que los profesores lo tengan al empezar, y el temario como semilla (12).
- **Volver:** los puentes de idea del also (4) y la separación del día (17), voluntaria y sin avisos.
- **Difundir:** el proyecto del mes (27) y reenviar por correo (23).
- **Un hito que no es una función:** pasar a la pila prevista antes del 28 de mayo de 2027, cuando acaba el plan gratuito de AWS (`03`). Sin eso se para todo lo que usa IA, y necesita tu «sí» a un gasto, a través de finanzas.

**Por qué.** La sala es la más cara de las cinco ideas (L), y su momento es el curso, no la beta: el verano es para hacerla bien. En la temporada de exámenes vende el Pase; la sala no ayuda a aprobar en junio.

**Qué desbloquea.**
- *Difusión:* la sala se comparte como una visita, no como una captura; el proyecto del mes es un escaparate con criterio, no una clasificación.
- *Ingresos:* el Pase, en su temporada; Tema de clase prepara la venta a centros de septiembre.
- *Enganche:* el also deja de depender de que dos proyectos compartan un dato.

**Se pasa si** en el mes 6 hay 1.000 personas activas al mes y 70 de pago (la puerta de E3) y las bajas mensuales no pasan del 8 % (la de E4). Y una mía: la mitad de las visitas a una sala llega a la última. Este umbral se ajusta con la prueba de las cinco personas.

### 5.4 A 12 meses: de agosto a diciembre de 2027

**Qué entra.** Un proyecto a dos o tres manos (n.º 25); el mapa de cerca (32), con datos abiertos servidos por nosotros; y un proyecto dentro de otra web (18). Las licencias para academias (35), después del año.

**Por qué.** Quien llega invitado a un proyecto ya conoce a quien le invita: es la difusión más barata y la que mejor retiene. Pero colaborar multiplica los casos raros (quién borra qué, quién ve qué), y eso solo se sostiene sin mantenimiento cuando lo demás ya es estable.

**Qué desbloquea.** *Difusión* entre conocidos: cada invitado llega con un proyecto empezado. *Ingresos:* centros y academias, con el curso empezado.

**Se pasa si** en el mes 12 hay 3.000 personas activas al mes y 200 de pago (la puerta de E5).

### 5.5 Lo que se cuenta en todas las etapas

Nada de rastreo de terceros: los contadores del Worker, agregados por día y sin datos de nadie. A los eventos de `03` (`separa`, `util`, `marca_error`, `quiere_pase`…) les sumo cinco: `vuelve_en_fecha` (abre and also en las 48 horas siguientes a una fecha suya; lo calcula el navegador y solo manda el contador), `ics` (se lleva las fechas al calendario), `also_toca`, `also_no_sirve` y `relacion_tuya`.

---

## 6. Lo que no haríamos

`05` (§ 8) ya recoge buena parte de esta lista. Aquí cada «no» lleva al lado lo que hacemos en su lugar, que es lo que decide si la gente vuelve.

| No haríamos | Por qué | Lo que hacemos en su lugar |
|---|---|---|
| **Rachas, puntos, insignias y clasificaciones** (n.º 6) | Castigan volver tarde y premian entrar por entrar. En estudio, una clasificación convierte repasar en competir con el de al lado | Se vuelve porque algo tuyo tiene fecha (n.º 1) o se quedó a medias (n.º 3) |
| **Avisos diarios y «te echamos de menos»** | Son las notificaciones compulsivas de las líneas rojas, y gastan la confianza que necesita el único correo que sí mandamos | Las fechas, a tu calendario; y el domingo, un correo solo si algo tuyo ha cambiado (n.º 5) |
| **Un muro de noticias o un scroll sin fin** | La portada es fija, de revista (decisión del 30-11), y un muro no se acaba nunca | Tu diario, que es solo lo tuyo y se acaba; si no ha pasado nada, lo dice (`05`, § 3.9) |
| **Contestar y ya: un chat como puerta o «resúmeme esta noticia»** | No pasan la prueba del día siguiente: para eso ya está ChatGPT | Todo lo que sale deja hechos en un proyecto |
| **Hacer la obra por ti** («hazme la alineación», «hazme los apuntes») | Lo que construyes lo valoras y lo recuerdas más (el efecto IKEA del § 4.4), y en estudio sería una máquina de copiar | Opciones de construir con tus piezas. El borrador de `05` sale de lo que has puesto tú, y lo cierras tú |
| **Poner nota a medios, periodistas o políticos** | Nos haría parte. La neutralidad es decir de dónde viene cada cosa, no juzgar a quien la dice | Los palotes por tipo de fuente, y lo dicho con nombre y fecha |
| **Fotos de personas, caras y escudos** | Línea roja, y derechos de imagen y de marca | Nombres y dorsales; lugares y objetos de Commons, con licencia abierta |
| **Mapas con teselas de otros** (Google Maps, los servidores de OpenStreetMap) | Google cobra por carga de mapa a partir de un cupo ([precios](https://mapsplatform.google.com/pricing/)) y se entera de quién mira cada mapa. Los servidores de OpenStreetMap son de voluntarios: piden a las apps con mucho uso que monten los suyos, y bloquean sin aviso a quien degrada el servicio ([política de uso](https://operations.osmfoundation.org/policies/tiles/)) | El contorno propio de `app/vistas/`; para el mapa de cerca (n.º 32), datos abiertos servidos por nosotros |
| **Una app nativa el primer año** | Apple cobra 99 USD al año ([Apple Developer Program](https://developer.apple.com/programs/)), revisa cada versión y son dos programas que mantener | La web, Compartir desde Android y el atajo del iPhone (n.º 19 y 20) |
| **Una API pública o planes de empresa** | Contratos, soporte y abusos: mantenimiento que no tenemos | Un proyecto dentro de otra web (n.º 18), sin cuentas ni claves |
| **Un bot de WhatsApp, comentarios públicos, publicidad o afiliación** (n.º 24, 28 y 36) | Lo explican el § 3 y `05` (§ 8) | Compartir de WhatsApp a and also; las correcciones entran como fuentes; los ingresos, de quien lo usa |
| **Volver a las seis apps** | `05` (§ 7.2) las retira: dispersaban la entrada | Una sola puerta |

---

## Dónde discrepo

Con `05-PRODUCTO.md` coincido en casi todo, y donde no, es en el orden, no en el qué. Con negocio (`03`), en cuatro plazos. Para que `05` los recoja como «es discutible», cada punto lleva lo que dicen, lo que propongo, por qué y qué pasa si gana lo otro.

**1. Volver va antes que compartir.**
- *Lo que dicen:* `05` pone volver en su paso 8, después de compartir y de estudiar; `03` deja los avisos para E4, de junio a septiembre.
- *Lo que propongo:* Fechas que esperan y el diario, en la versión 1, justo después de construir.
- *Por qué:* la puerta de E0 es la vuelta a los 7 días, no la difusión. Con 0 € la beta es de 10–15 personas, y el propio `03` pide no empujar la difusión antes del cobro y la pila prevista. Y cuesta poco: el contrato ya tiene `vence` y `vencen`, y cada fecha se mira una vez para todos.
- *Si gana lo otro:* la beta mide la vuelta sin su motivo principal, y saldrá baja por una razón que no es del producto.

**2. La memoria común, desde el principio.**
- *Lo que dicen:* `03` deja la memoria colectiva para E5, de octubre a diciembre de 2027. `05` ya la tiene, como caché por entrada.
- *Lo que propongo:* lo de `05`.
- *Por qué:* no es una función social; es lo que abarata. La cadena del euríbor que llega a mil personas se separa una vez, y Fechas que esperan mira el BCE una vez para todos.
- *Si gana lo otro:* cada persona paga su separación del mismo bulo, y la beta sin gasto se queda corta antes.

**3. Las vistas de construir, cada una en su momento.**
- *Lo que dicen:* `05` pone Campo, Días y la Sala en su paso 5, dentro de la versión 1, para que ningún comienzo acabe en una lista. Ya lo marca como discutible.
- *Lo que propongo:* Campo, en la versión 1, porque es tu prueba del partido (`05`, § 9). Días, a 3 meses, antes de Semana Santa: cuando la versión 1 esté lista, la Navidad habrá pasado. La Sala, a 6 meses, para septiembre, y antes una prueba con una maqueta y cinco estudiantes.
- *Por qué:* la Sala es la más cara de las cinco ideas (L), y tres láminas a la vez alargan la versión 1 y retrasan lo del punto 1.
- *Si gana lo otro:* la versión 1 llega más tarde y con más que probar; a cambio, los seis comienzos acaban en obra desde el primer día.

**4. Las fuentes fijas y el correo del domingo, antes del verano.**
- *Lo que dicen:* `03` los pone en E4, de junio a septiembre («fuentes oficiales gratuitas» y «resumen semanal»).
- *Lo que propongo:* a 3 meses; y en la versión 1, las fuentes fijas, si no hay gasto (§ 5.1).
- *Por qué:* las fuentes fijas son lo que deja crecer sin gastar, y el Pase de mayo las necesita para corregir con el BOE. El correo del domingo es lo que `03` llama avisos, pero sin avisos.
- *Si gana lo otro:* el Pase corrige con búsqueda general, que es más cara y menos fiable.

**5. Las academias, con Tema de clase y no con licencias.**
- *Lo que dicen:* `03` prueba dos academias en E4 y pone de puerta que una pague.
- *Lo que propongo:* Tema de clase (n.º 26) a 6 meses, gratis para el profesor; la licencia, con contrato y soporte, después del año.
- *Por qué:* contratos y soporte son mantenimiento, y con Tema de clase ya se ve si un aula lo usa.
- *Si gana lo otro:* el producto no cambia; cambia quién atiende a las academias, que serías tú.

**Donde estoy de acuerdo, para que no quede duda.**
- Reconocer el comienzo en código (`05`, § 3.1). Haiku, solo cuando el código no sepa qué es: 0,003 USD y 4 s (anexo A).
- La pizarra mínima es casi Conexiones («Lo que falta integrar del 07», en `05`), y comprobar una flecha es `relacionar.propone` sobre dos hechos.
- Pausar ya la noticia del día (`05`, § 4.6), y que vuelva a 6 meses como la separación del día (n.º 17): voluntaria, sin avisos y con tres fuentes fiables o más.
- Sin publicidad (`05`, § 4.7), y tampoco afiliación.
- Separar es una puerta y no el producto (`05`, § 4.5). Mis tablas lo apoyan: 6 de los 13 comienzos no tienen nada que separar, se desgranan; y los 13 tienen al menos una opción de construir.
- «Proyecto», y and also con ERA como motor. El also es la marca hecha función.

Y dos cosas que he cambiado yo después de leer `05`: el ejemplo de Navidad ya da las fechas de Cortylandia que encontró su autor (hasta el 5 de enero), y en mi § 3 Campo y los proyectos en D1 pasan a «ahora» y Días, a 3 meses.

---

## Si contestas distinto a las preguntas a–e

Las preguntas son las de `docs/equipo/DEFINICION.md`. Aquí digo qué cambia en lo mío; lo que cambia en el núcleo lo dice `05` (§ 4).

**a) Si la unidad es el tema y no el proyecto.** Cambian las palabras, no las funciones: Fechas que esperan y el also funcionan igual entre temas. Lo que se pierde es el final: un proyecto se cierra (el viaje acaba el 30), y un tema no. Para que un tema no se quede en una lista de lecturas, las opciones de construir tendrían que pesar más.

**b) Si las opciones son otra cosa.**
- Si son preguntas libres que propone la IA, como las sugeridas de la Mesa, gastan cada vez, y vuelve el riesgo de Carvajal: la IA propone desde lo que recuerda. Las reglas 5 y 7 seguirían valiendo.
- Si son herramientas («pon tu once», «monta los días»), mejor todavía: manda la plantilla por tipo, el segundo tiempo pesa menos y casi no gastan.

**c) Si ERA es el nombre del producto.** El also pierde la gracia, porque la línea empieza por el logotipo; con otro nombre sería una línea más. La función se queda y se llama «Lo que se toca», que es el titular de su maqueta. Si ERA es solo el nombre de la primera versión, no cambia nada.

**d) Si va primero otro estudiante.**
- *Bachillerato y selectividad:* se entra por el profesor (`03`). Tema de clase y el temario como semilla pasan de 6 a 3 meses, Ponte a prueba se ajusta a la PAU y el Pase tiene que estar antes de junio.
- *Oposiciones:* tus apuntes corregidos con el BOE (n.º 8 y 39) pasan a la versión 1, y el temario oficial como semilla (n.º 12), a 3 meses. Fechas que esperan les va como a nadie: la convocatoria, el plazo de instancias, el examen. Y como una oposición dura años, encaja mejor Plus anual que un pase de tres meses.

**e) Si «Cafiz» era café o Cádiz.** A lo mío le da igual. Si era Cádiz, las Cortes de 1812 son una sala perfecta (`05`, § 2.5). Si era café, el mapa de cerca (n.º 32) gana interés, pero no lo adelantaría: no vamos a competir con Google Maps.

---

## Anexo A. La IA real que he usado

Tres llamadas, todas por el intermediario (`api.andalso.news`) con el código de evaluación que me pasó el coordinador. El código se leyó del archivo en cada llamada; no se imprimió ni se copió. Ninguna llamada usó búsqueda.

El cuerpo pedía `claude-haiku-5-5`. La cuenta de Bedrock no lo tiene, así que el intermediario lo sirvió con Haiku 4.5, perfil europeo (`eu.anthropic.claude-haiku-4-5-20251001-v1:0`). Los costes están calculados a 1 USD por millón de tokens de entrada y 5 por millón de salida, como en `finanzas/UNITARIA.md` y en el contador del Worker.

| Llamada | Qué le pedí | Tokens (entrada / salida) | Tiempo | Coste |
|---|---|---|---|---|
| 1 | Un comienzo, el del fichaje: «Si Nico Paz vuelve al Madrid el año que viene, ¿cómo quedaría la alineación?». Reconocer qué es y proponer caminos con las siete reglas del § 2 | 657 / 427 | 4,3 s | 0,0028 USD |
| 2 | Los otros doce tipos de comienzo del § 2 a la vez, como si fueran de doce personas distintas, con las mismas reglas | 1.172 / 4.590 | 20 s | 0,0241 USD |
| 3 | El also: los cinco proyectos de una persona (su hipoteca, las pensiones de 2027, *Atrapado en el tiempo*, la frase de Nietzsche y la Navidad con niños) y sus diez pares | 1.019 / 1.020 | 4,9 s | 0,0061 USD |
| **Total** | | **2.848 / 6.037** | | **0,033 USD** |

**Lo que salió.**
- *Llamada 1.* Cuatro caminos, tres de construir. Acertó en no dar nada por sabido («Buscar qué rol tiene Paz ahora mismo», con gasto). Falló en el gasto y en una vista: dio por gratis «quién ocupa esa posición hoy», que necesita buscar, y llevó a «días» unos escenarios de titular o suplente.
- *Llamada 2.* 48 caminos. Ni una cifra ni un club inventados; un año que el comienzo no traía. Dio por buena la firma de Cervantes en la captura del *Quijote*. Puso mal vistas y gastos, y 15 de los 48 eran de plantilla o se salían del tono. De aquí salen las reglas 6 y 7 (§ 2).
- *Llamada 3.* Vio el puente de la inflación entre la hipoteca y las pensiones, y no forzó ninguno de los ocho pares que no se tocan. Exageró la línea («el IPC… impacta tu revisión de marzo») y no vio el de Nietzsche, que no estaba en sus datos. De aquí sale cómo se hace el also (§ 4.2).

**Una nota para finanzas.** El perfil europeo de Bedrock puede costar un 10 % más que el global. Según los resultados de búsqueda, un artículo del blog de AWS en Japón da 1,10 y 5,50 USD por millón para el perfil japonés frente a 1 y 5 del global, y dice que los de EE. UU., la UE y Australia siguen el mismo patrón ([AWS](https://aws.amazon.com/jp/blogs/news/amazon-bedrock-now-supports-japan-cross-region-inference)); la página no se pudo abrir desde este entorno. Si es así, estas tres llamadas costaron 0,036 USD, y el contador del Worker, que cuenta a 1 y 5, se queda un 10 % corto. Hay que confirmarlo en la factura de AWS. El perfil global sería más barato, pero puede procesar fuera de la UE: eso lo deciden tecnología y privacidad, no yo.
