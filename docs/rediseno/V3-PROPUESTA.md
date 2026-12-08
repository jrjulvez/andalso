# and also 3.0 · propuesta (08-12-2026, tarde)

Escrita después de que el fundador probara en su iPhone el rediseño de la carcasa (sw v69). Sus palabras, tal cual:

- «No resuelve bien el ir construyendo y relacionando. Parece que ver el gráfico es el paso final. No sientes que te llene de instrumentos para seguir investigando y relacionando.»
- «No está lo de crear un tema cuando ya has llegado a un punto y quieres verlo.»
- «Tampoco veo imágenes y el rediseño no lo he notado.»
- «Esperaba una versión 3.0 adaptada a los 509 $ que me he gastado estos días.»
- «El desplazamiento por los gráficos falla. No te apetece seguir usándolo: tiene que ser algo tan potente y que resuelva tan bien que te apetezca seguir siempre usándolo.»
- «En el móvil no funciona bien moverte por el gráfico. Se mueve para todos lados y se hace grande y pequeño.»

## Diagnóstico honesto

Lo que se hizo el 08-12 por la tarde (cabecera, barra, ficha como hoja) arregla el marco, pero **no cambia la experiencia**: el tema sigue siendo un gráfico que se mira. La app tiene las piezas para construir (unir dos ideas dibujando, «Pon lo tuyo», «Ampliar: hazla tema», hilos, huecos de «Ponte a prueba», el motor de componer con sus cuatro guardas, la ruta `/redacta` del Worker), pero están escondidas o a medio cablear. Nadie las descubre, y por eso el gráfico parece el final.

## Lo que ya se ha arreglado hoy (sw v70)

- **Moverse por el gráfico en el móvil**: el dedo recorre en un solo sentido (vertical, salvo que el esquema sea más ancho que la pantalla), no se escapa del esquema, sigue con inercia al soltar, y dos dedos ya no cambian el tamaño. El primer gesto ya no hace saltar la cámara (se replegaba la explicación y el lienzo cambiaba de tamaño).
- **El móvil ya no abre en constelación**: entra en el mapa de ideas, que sí agrupa. La constelación sin ejes no se ofrece en el móvil; «Posturas» con ejes se puede elegir.
- **La parte de abajo en el móvil**, más compacta.

## La 3.0: el tema es una mesa de trabajo, no un póster

Principio: **cada cosa que ves te ofrece el siguiente paso**. El gráfico no es la meta: es la mesa donde se trabaja.

1. **Instrumentos en cada idea.** Al tocar una idea, una barra corta encima de ella, no una ficha que lo tapa todo: «Pregunta sobre esto», «Relaciónala con…», «Lo contrario», «Pon lo tuyo» y «Hazla tema». La ficha larga queda para leer.
2. **Relacionar como gesto principal.** «Relaciónala con…» pide tocar otra idea y la IA explica qué tienen que ver. Lo que explica nace como una idea nueva sobre la línea que las une, con su fuente. En el móvil, sin arrastrar: tocar y tocar.
3. **Los huecos, a la vista.** Lo que falta se dibuja en el propio gráfico como círculos punteados: «No se sabe todavía…», «Falta la otra postura», «¿Y qué pasó después?». Tocar uno lo investiga. Es la invitación permanente a seguir.
4. **«Hazlo tema» cuando llegas a un punto.** Un botón siempre a mano: «Ya lo tengo: compónmelo». Toma lo que has construido (lo tuyo, lo que relacionaste y lo que preguntaste), lo ordena con el motor de componer (`motor/componer.js`, ruta `/redacta`) y te devuelve tu pieza: un tema nuevo con título, resumen y fuentes, que se queda en «Tu mundo» y se puede compartir.
5. **Imágenes de verdad.** Foto de Commons (lugares y objetos, nunca personas, con crédito) en la ficha y en miniatura en las ideas que la tienen, en todas las vistas, no solo en el Esquema. Y «Ilustrar esta idea» a la vista cuando no hay foto.
6. **Lo nuevo brilla y se recuerda.** Cada paso deja rastro: lo que nació hace un momento brilla, y «Tu recorrido» enseña qué preguntaste y qué cambió.
7. **Gráficos que se recorren solos.** En el escritorio, el trackpad desplaza y la rueda acerca, como hoy. En el móvil, scroll vertical natural y «Ver todo» con un botón.

## Orden propuesto (cada paso se publica solo y se prueba en el iPhone)

| Paso | Qué | Por qué primero |
|---|---|---|
| A | Instrumentos en cada idea (1) y relacionar tocando (2) | Es lo que convierte el gráfico en una mesa |
| B | Huecos a la vista (3) | Da siempre un siguiente paso |
| C | «Hazlo tema» (4) | Cierra el ciclo: de explorar a tener algo tuyo |
| D | Imágenes (5) y lo nuevo que brilla (6) | Lo hace apetecible |

Cada paso, con el visto bueno del fundador en su iPhone antes del siguiente. La vara es la de `docs/equipo/CONCEPTO.md`: que apetezca seguir usándolo.

## Cinco propuestas gráficas (08-12-2026, 21:00)

El fundador pidió verlas en imágenes antes de construir: cinco propuestas con cinco pantallas cada una, en formato web (1440 × 900). Están en `docs/rediseno/v3-propuestas/`: páginas `p1.html`…`p5.html` (abrir con `?s=1`…`?s=5`) y capturas en `capturas/`. Fotos reales de Commons en blanco y negro, con autor y licencia (`FOTOS.md`). Todas usan su tema de la IA y el trabajo y el mismo recorrido: 1 el tema, 2 tocar una idea (instrumentos), 3 relacionar dos, 4 investigar un hueco, 5 «Hazlo tema».

1. **La mesa** (noche): el mapa de ideas de hoy con barra de instrumentos sobre la idea, huecos punteados y la pieza compuesta en una hoja de papel a la derecha.
2. **El cuaderno** (papel, revista): el tema se lee como un artículo; mapa pequeño, huecos y relaciones en el margen; «Hazlo tema» sale como doble página.
3. **El tablero** (sala oscura): tarjetas con foto en columnas (se sabe, se discute, ya pasó, viene, lo tuyo); relacionar arrastrando una carta sobre otra; bandeja «Tu montaje».
4. **Hilo y mapa** (dividido): preguntas a la izquierda, el mapa crece a la derecha; cada respuesta deja trozos que entran en el mapa.
5. **La lupa** (cálida): una idea en grande con sus relaciones alrededor; navegas de idea en idea y tu recorrido se convierte en el guion del tema.

## Lo que añadió el fundador a las 20:55 (pendiente de incorporar)

- **Fotos y vídeos**: sigue sin verlos en la app. Vídeos aparcados (Nova Reel, ≈0,48 USD por vídeo y quizá retirado). Fotos: en la 3.0, Commons en todas las vistas.
- **Al pasar el ratón se superponen cosas** sobre los gráficos y no dejan leer (bocadillos, rótulos y la ficha encima).
- **Es difícil escalar desde los gráficos** (acercar, alejar, ver el conjunto) y **la vista menos representativa es la que sale por defecto**.
- **La ciudad de «dónde vives» no se queda fijada** (error a revisar en el perfil, `pintaTu` en `mesa/v2/app.js`).
- **Separar mejor «educación» y «curiosidad»** en and also: dos maneras de usarla con entrada propia.
- **«Tus temas» como gestor de contenidos**: un repositorio claro (buscar, ordenar, carpetas o colecciones, estado de cada tema).

## Elección del fundador (08-12-2026, 21:00): mezcla de las tres primeras → propuesta 6

«Mezcla las 3 primeras. La primera a nivel gráfico, la segunda a nivel de contraste y la tercera a nivel esquemático.» Maqueta en `docs/rediseno/v3-propuestas/p6.html` (capturas `p6-1…5`):
- **De la 1 (gráfico)**: fondo Noche con resplandor, punto luminoso de la pregunta, Gloock grande, relaciones como líneas verdes finas entre piezas, huecos punteados en verde.
- **De la 2 (contraste)**: todo lo que se lee va en **papel con tinta** (tarjetas papel #F4F1EA sobre noche, fotos en B/N), y «Hazlo tema» es una hoja de revista a dos columnas.
- **De la 3 (esquema)**: cinco columnas (se sabe, se discute, ya ha pasado, viene, lo tuyo), instrumentos **dentro** de la pieza tocada (sin bocadillos encima: responde a «se superponen cosas»), arrastrar una pieza sobre otra para relacionar (nace la idea que las une), bandeja «Tu montaje» y guion ordenable al hacer tema.
Siguiente paso: que el fundador dé el visto bueno y construirla en `mesa/v2/` como vista por defecto («Mesa»), dejando Mapa y Tiempo como vistas secundarias.

## Cinco propuestas rompedoras (08-12-2026, 21:20)

El fundador: «esperaba propuestas de cambio más radicales; son todas más de lo mismo. Dame 5 nuevas y diferentes, rompedoras». Las seis anteriores eran la misma idea (lienzo con tarjetas y relaciones). Estas cambian **la manera de trabajar el tema**, no el acabado. En `docs/rediseno/v3-rompedoras/` (`n1…n5.html?s=1..3`, capturas en `capturas/`), tres pantallas cada una: abrir, construir y resultado.

1. **El metro**: cada hilo es una línea (se sabe, ya pasó, viene, lo tuyo); las relaciones son transbordos; lo que falta, tramos «en obras». Relacionar = elegir dos estaciones lejanas y la IA traza un transbordo nuevo. El tema es **tu recorrido** convertido en guion.
2. **La balanza**: el tema es una hipótesis que pones a prueba. Cada pieza pesa a favor o en contra según la solidez de su fuente y mueve una aguja; las pistas sin seguir dicen cuánto podrían moverla. El resultado es **tu veredicto** con confianza y «qué me haría cambiar de opinión».
3. **La baraja**: las ideas llegan como cartas (descarta, me la quedo, tira del hilo). Juntar dos cartas **forja** una nueva que solo existe en tu mano. El tema es tu tirada colocada en filas; lo vacío es lo que falta.
4. **La mesa redonda**: el tema se sienta a hablar con voces que son posturas, no personas (los datos, la historia, quien teme, quien confía, la empresa) y una silla para ti. Enfrentas dos voces y salen acuerdos y choques. El tema es **el acta**.
5. **El reportaje en dos ejes**: escenas a pantalla completa con foto; hacia abajo sigue el relato, hacia la derecha se abren ramas para profundizar. El guion es una rejilla relato × ramas; metes tu escena y la IA te propone contexto. El tema es **tu reportaje publicado**.

## Dirección elegida: el reportaje (08-12-2026, 22:20)

El fundador: «ninguna me llena el ojo», pero señaló la escena del reportaje (n5-1: foto a sangre en B/N, titular Gloock enorme, ramas a la derecha) como «la más potente a nivel visual». Se toma ese lenguaje como base y se desarrolla en `docs/rediseno/v3-rompedoras/r.html` (`?s=1..5`, capturas `r-1…5`):
1. **Portada del tema**: foto a sangre, título enorme, «seguir donde lo dejé», y abajo la **tira «Tu relato»** (escenas numeradas con foto; huecos punteados; lo tuyo en verde; «+»). La tira es la estructura del tema y sustituye a las vistas como punto de partida.
2. **Profundizar**: la escena se queda a la izquierda y a la derecha se abren tres ramas (lo mismo en otra época, más atrás, lo contrario) con una caja de pregunta sobre esa escena.
3. **Relacionar**: dos escenas a pantalla partida unidas por una costura de luz; nace una escena nueva que se mete en el relato (3b) o se guarda como rama.
4. **Investigar un hueco**: pantalla negra con la pregunta en letra hueca, registro de lo que lee la IA en vivo y el dato que llega con su fuente; la escena de la tira se va llenando.
5. **Publicar**: el reportaje terminado con firma, fuentes y fotos, y su versión móvil en escenas verticales (tipo historias).
Pendiente: su visto bueno a esta dirección antes de construir.

## Ejemplo completo con el reportaje: el mundo cuántico (08-12-2026, 22:40)

Pedido del fundador: una investigación desde cero sobre el mundo cuántico de alguien que ha leído mucho, no es novato y quiere relacionar y construir. `docs/rediseno/v3-rompedoras/cuantica.html` (`?s=1..7`, capturas `cuantica-1…7`). Fondos = simulaciones calculadas en el navegador (llegada de electrones en la doble rendija, matriz de densidad, curva de Bell, ramificación de muchos mundos), no fotos.
1. **Empezar**: «¿Qué quieres entender?» con su pregunta, **tres modos (Curiosear, Estudiar, Ampliar)** —responde a separar curiosidad y educación— y «Lo que ya dominas» (✓, ½, ?) para no explicarle lo sabido.
2. **Portada**: «Por qué nadie ha visto un gato a medias»; lo básico queda plegado (escena 0).
3. **Escena con fórmula** (decoherencia, ρ con términos fuera de la diagonal que se apagan) y ramas para expertos: el experimento (Haroche 1996), más lejos (darwinismo cuántico), lo contrario.
4. **Lo tuyo**: pega sus notas de un libro (Becker); la IA dice dónde encaja, trae la fuente original (Bohm 1952) y a quien critica la tesis.
5. **Relacionar**: Bell sin lagunas (Delft 2015) + muchos mundos → «Si no hay colapso, Bell no obliga a una acción a distancia», con las dos posturas.
6. **Investigar un hueco**: «¿Se pueden distinguir las interpretaciones?» → Gran Sasso 2020 (Nature Physics) descarta la versión más sencilla de Diósi-Penrose; las interpretaciones sin colapso predicen lo mismo.
7. **Publicado** con firma y móvil, y **nace un tema hijo**: corregir errores cuánticos.
- **22:30 · Visto bueno parcial:** «Parece que funcionan», pero le desencajan las **letras huecas** (contorno) de la pantalla de investigar. Cambiado a Gloock maciza con antetítulo verde «Lo que falta · la IA lo está investigando» y fondo como el resto de escenas. **Norma: nada de texto en contorno.**
- **22:31 · «Faltan animaciones o algo por detrás… falta el touch».** Prototipo vivo en `docs/rediseno/v3-rompedoras/vivo.html` (también publicado como artefacto privado «and also · el reportaje vivo», y vídeo de 45 s). El movimiento tiene sentido físico y narrativo: los electrones llegan uno a uno y forman el patrón mientras lees; la matriz pierde coherencia en directo (contador de %); la curva de Bell se dibuja y el árbol de mundos crece; los titulares entran palabra a palabra; la costura de luz baja y la escena nueva entra en la tira; el registro de la IA se escribe línea a línea y la escena de la tira se llena; el fondo sigue al ratón con un paralaje suave; demo automática con pausa y flechas; respeta «reducir movimiento».

## Dos escalas: escena y conjunto (08-12-2026, 22:50)

El fundador probó a pedir historia (caída de Roma), política (Muro de Berlín) y deporte (Eurocopa 2024) y señaló el fallo de fondo: «funciona bien a nivel visual pero pierde coherencia al no poder verlo todo junto». Respuesta: **dos escalas del mismo tema con zoom continuo**. `docs/rediseno/v3-rompedoras/conjunto.html` (artefacto privado «and also · escena y conjunto», vídeo de 1 min, capturas `roma|muro|euro-escena|conjunto.png`).
- **Escena**: lo inmersivo (titular grande, gráfico vivo a la derecha, tira «Tu relato»).
- **Todo junto**: arriba la tesis del reportaje en una frase; franja superior, ramas para profundizar (si dos caen en la misma escena, la segunda se pone en la columna libre y se une con línea); franja central, el relato en orden con miniaturas; franja inferior, arcos con lo que une unas escenas con otras (las etiquetas en su propio hueco, sin pisar nada).
- **El paso entre una y otra**: la escena se encoge hasta su miniatura en el conjunto, y al tocar una miniatura crece hasta ocupar la pantalla. Botón «Ver todo junto», rueda del ratón hacia abajo o Esc.
- Gráficos por tipo de tema: número enorme, serie (plata del denario, salidas de la RDA), barras (goles), línea de tiempo, rayas (emperadores), flujo de partículas (Hungría abre la frontera; juego vertical), nube de puntos (Leipzig), campo de fútbol con minutos de gol y red de pases.
- Datos comprobables (476, 378, 395, 410, 455, 1453; 1961, 140 víctimas según el estudio de Potsdam, 9-N, 3-10-1990; final 2-1 con goles de Nico Williams 47', Palmer 73', Oyarzabal 86'; 7 de 7 y 15 goles; cuarta Eurocopa). Las series de plata y salidas están marcadas como aproximadas; las notas «lo tuyo» son de ejemplo.
- **22:55 · «Sigo creyendo que faltan fotos… como la del cajero».** Con su permiso («Publicarlo ya en andalso.news»), el prototipo de dos escalas lleva fotos reales de Commons (solo lugares y objetos, en blanco y negro, con un zoom lento): Foro (templo de Saturno), murallas teodosianas, teatro de Mérida, franja del Muro (1977), memorial de Bernauer Straße, Olímpico de Berlín. Se publica oculto en `andalso.news/prototipos/reportaje/` (fuera de buscadores, en `robots.txt` y `noindex`), porque el artefacto no deja cargar imágenes de fuera y desde la nube no se llega a Commons. Las fotos se cargan desde Commons al abrir la página y cada una enlaza a su ficha con autor y licencia. **No se pudieron revisar una a una antes de publicar**: si alguna saca personas, cambiarla. Fuente: `prototipos/reportaje/index.html` (derivado de `docs/rediseno/v3-rompedoras/conjunto.html`).
- **22:57 · Visto bueno del fundador: «Creo que está funcionando».** Dirección elegida para la 3.0: reportaje en dos escalas (escena a pantalla completa con foto real o gráfico vivo ↔ «Todo junto» con ramas, relato y relaciones), con zoom entre ambas, modos Curiosear/Estudiar/Ampliar y fotos de Commons en blanco y negro. Siguiente: construirlo en `mesa/v2/`.
- **23:10 · Prueba de escala con seis temas** (en `andalso.news/prototipos/reportaje/`): Roma (historia), Muro (política), Eurocopa (deporte), **Artemis II** y **precio de la vivienda** (actualidad, datos comprobados: NASA; INE, IPV 3T 2026 +11,9 %, 50 trimestres al alza) y **pan de masa madre** (práctico). Fotos nuevas: Earthset y vistas de la Tierra de Artemis II (NASA, dominio público), dos edificios de viviendas de Madrid, panes de masa madre. Lo que se vio: la estructura escena ↔ conjunto aguanta los seis tipos sin tocarla; el gráfico cambia por tema (barras, serie, rayas, número, flujo, puntos). Límites detectados: con 8 escenas el conjunto llena el ancho (más de ~9 escenas pedirá desplazamiento horizontal o dos filas); varias relaciones que salen de la misma escena se amontonan; cabían seis pestañas de tema, más no.

## Tres niveles en vez de «todo junto» (08-12-2026, 23:20)

El fundador: «va todo con calzador para ver el conjunto; las escenas tienen sentido por sí solas pero no escalan en absoluto». Diagnóstico: una fila de escenas con arcos solo aguanta unas ocho; un tema real tiene 30-50 piezas y las flechas crecen como n². Además la prueba anterior hacía trampa (ningún tema pasaba de ocho escenas).
Propuesta: **zoom semántico en tres niveles**, como un libro que se mira como un mapa: **tema** (tesis + mosaico de 4-7 capítulos con foto, cuántas escenas, qué falta y con qué capítulos conecta, y una cinta de tiempo con dónde cae cada capítulo) → **capítulo** (sus escenas en rejilla, preguntas que abre, capítulo anterior y siguiente) → **escena** (pantalla completa, con «Conecta con…» que salta a escenas de otros capítulos alejándose y volviendo a acercarse). En cada nivel hay pocas cosas; el tema puede crecer a cientos. Las relaciones se muestran donde importan (dentro de la escena y como «conecta con» en las portadas), nunca todas a la vez. Al crecer, la IA mete cada pieza nueva en su capítulo y parte un capítulo en dos cuando pasa de unas ocho escenas.
Prueba con un tema grande: la caída de Roma con **31 escenas en 5 capítulos**, 10 ramas y 9 relaciones: `andalso.news/prototipos/reportaje/niveles.html` (fuente `prototipos/reportaje/niveles.html`). Pendiente visto: las escenas que son solo una fecha quedan iguales entre sí; en la app cada escena necesitaría su foto o su gráfico.
- **23:13 · El fundador: «puede ser una buena opción para representar algunas cosas, pero no el core de and also».** Conclusión: el reportaje (escenas a pantalla completa) y los tres niveles quedan como **formas de mostrar** un tema (al publicar, «Hazlo tema», temas grandes de historia), no como el corazón. Todo lo probado esta noche eran formatos de salida; el núcleo de and also (CLAUDE.md) es el bucle vivo: capturar → investigar → relacionar → componer, y volver. Siguiente paso: fijar con él cuál es el momento central antes de diseñar más.

## El núcleo: tirar del hilo (08-12-2026, 23:25)

Al preguntarle cuál es el momento central, el fundador respondió «Sigue». Criterio aplicado: **el centro es tirar del hilo**; guardar es la entrada, componer sale solo mientras investigas y volver cada día es el gancho. Prototipo animado `andalso.news/prototipos/reportaje/nucleo.html` (fuente `prototipos/reportaje/nucleo.html`), con el precio de la vivienda y datos comprobados:
- **Izquierda, el hilo**: guardas (nota del INE), and also dice qué aporta y termina siempre con **tiradores** (tirar del hilo, hueco, contraste, conexión). Al tirar, investiga a la vista («buscando…»), separa coincidencia de causa, detecta **choques** (tu nota del barrio frente al −15,4 % de compraventas) y avisa de **cifras que no miden lo mismo** (INE: compraventas ante notario; Idealista 11,8 % y Fotocasa 13,8 %: precios de anuncio). Al final, «Mañana, al abrir»: qué sigue abierto y qué llegará.
- **Derecha, tu pieza en papel**: se escribe sola con cada paso, por apartados (lo que se sabe, por qué frena, lo que no encaja, ojo con las cifras, lo que falta), cada frase con su fuente o «tu nota», con un titular que se reescribe y contadores (piezas, hilos abiertos, contradicciones, fuentes). De ahí salen «Publicar como reportaje» (el formato de escenas) y «Ponte a prueba».
El reportaje y los tres niveles quedan como salidas de esta pieza, no como el núcleo.

## Más allá de lo básico (08-12-2026, 23:35)

El fundador sobre el hilo + pieza: «Eso es lo básico… no podemos quedarnos ahí». Propuesta de seis capacidades que solo tendría and also, con su interfaz: `andalso.news/prototipos/reportaje/mas-alla.html`.
1. **Tus temas se cruzan**: lee todos tus temas y propone hipótesis que los unen (vivienda + IA y trabajo → «los que empiezan»), de las que nace un tema nuevo.
2. **Tu dieta de fuentes**: de dónde sale tu tema y qué voces faltan (inquilinos, promotores); ofrece traer una fuente seria de cada postura. Neutralidad como herramienta.
3. **Apuestas con marcador**: antes de un dato (IPV 4T), apuestas; al salir, marcador y patrón («sueles quedarte corto»). Gancho para volver.
4. **La pieza envejece y se arregla**: cada frase sabe de qué dato sale; con un dato nuevo marca lo caducado y propone el cambio; historial de lo que sabías.
5. **Abogado del diablo**: la objeción más fuerte a tu conclusión, tu respuesta y veredicto.
6. **Una pieza, muchas formas**: reportaje, para 12 años, hilo, audio de un minuto, «Ponte a prueba».

## «Última oportunidad»: una herramienta real, no una maqueta (08-12-2026, 23:55)

Tras «me da pereza… no eres capaz» y «última oportunidad», se construyó algo **que funciona de verdad**: `andalso.news/prototipos/hilo/` (fuente `prototipos/hilo/index.html`). Usa la cuenta del fundador (`aa_codigo` del mismo dominio), la IA real por `api.andalso.news` (Haiku 5.5, búsqueda web, máx. 3 búsquedas por paso, gasta una pregunta del cupo por paso) y fotos de Commons buscadas en vivo (solo licencias abiertas, filtro de personas, en B/N).
Qué hace: escribes una pregunta o pegas algo → and also investiga a la vista (buscando…, leyendo…), devuelve lo que aporta con 2-4 datos enlazados a su fuente, avisa si algo no encaja y propone tres tiradores (hilo, hueco, contraste) + «Abogado del diablo». A la derecha se escribe tu pieza por apartados con notas al pie, titular que se reescribe, contadores, **dieta de fuentes** (qué voces faltan, con botón para traer la que falta) y «Copiar la pieza». Se guarda en el navegador (`aa_hilo_actual`, `aa_hilos`). Móvil: pestañas El hilo / Tu pieza.
Probado con la API simulada en escritorio y móvil; **no probado con la IA real** (no tenemos el código en la nube). Si falla, lo más probable es el formato JSON de la respuesta.
