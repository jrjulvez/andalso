# Paneles 2: dónde la persona explota su información

Estudio y propuesta para rehacer los paneles del tema (hoy Conexiones, Tiempo y Causa y efecto).
Prototipo navegable: `mesa/diseno/paneles2/` (abre `index.html` con el servidor local, ver «Cómo probarlo»).
Capturas: `mesa/diseno/paneles2/capturas/`.

## En una frase

Hoy los paneles son **tres lienzos para colocar cosas**; la propuesta es que sean **cinco preguntas que la persona le hace a su tema** («¿cómo encaja?», «¿cómo pasó?», «¿por qué?», «¿quién dice qué?», «¿me lo sé?») más una sexta entre temas, todas con la misma ficha, el mismo foco y una bandeja común de **Lo que falta** que convierte cada hueco en una pregunta y cada respuesta en una pieza nueva.

---

## 1. Diagnóstico de los paneles actuales

Revisado en la app (`mesa/index.html`) con el tema del apagón (7 piezas) y con dos temas sintéticos de 30 y 150 piezas metidos en `aa_temas`, en escritorio (1440×900) y móvil (390×844).

![Conexiones con 150 piezas en la app actual](paneles2/capturas/antes-conexiones-150.png)

### Qué preguntas responden y cuáles no

| Panel | Responde bien | No responde |
|---|---|---|
| **Conexiones** | «¿Esto tiene que ver con aquello?» cuando hay pocas piezas y la persona ya las ha colocado. | «¿Qué explica esto?» (hay que seguir flechas a ojo); «¿qué me falta?» (solo un hueco suelto en la barra); «¿qué es lo importante?». La disposición inicial es una cuadrícula por apartados que no dice nada: el significado depende de que la persona lo ordene a mano. |
| **Tiempo** | «¿Cuándo pasó?» con pocas piezas. | «¿Cómo evolucionó la historia?»: los carriles por apartado separan lo que pasó a la vez, y los meses vacíos ocupan tanto como los llenos. Los huecos aparecen pero como etiqueta, no como pregunta clara. |
| **Causa y efecto** | «¿Cuál es la cadena?» si es lineal. | Ramas, causas múltiples y «¿qué llevó a esto y qué provocó?»: con tarjetas tan grandes se ven 1,5 eslabones a la vez en 1440 px, sin vista de conjunto. |
| **Ninguno** | | **Quién dice qué** y con qué sesgo (las fuentes ni se ven), **qué me falta** en conjunto, **repasar para estudiar**, **cómo encajan varios temas entre sí**. |

### Legibilidad con 5, 30 y 150 piezas

| | 5–7 piezas | 30 piezas | 150 piezas |
|---|---|---|---|
| Conexiones | Bien, pero al abrir se encuadra mal (tarjetas cortadas a la derecha) y las etiquetas de relación son de 8 px al 52 %. | Espagueti: unas 40 aristas con su etiqueta, cruzando columnas. Texto ilegible al encajar. | Ilegible: cuadrícula de 4 columnas de 40 alto, cientos de líneas y etiquetas encima de las tarjetas (captura de arriba). No hay nivel intermedio. |
| Tiempo | Tarjetas grandes que ocupan dos pantallas en vertical para 7 piezas; las barras inferiores («Sigue por aquí», «Sin fecha», controles) se montan sobre las tarjetas. | Carriles muy altos; el eje se estira por los meses vacíos. | Un carril con 30 tarjetas apiladas en vertical; dos años en 600 px; ninguna agregación. |
| Causa | 1,5 eslabones visibles. | Igual: una tira horizontal de 12 tarjetas que hay que recorrer a ciegas. | Igual, y el resto en «Aún fuera de la cadena» como una fila de chips infinita. |

![Tiempo con 150 piezas en la app actual](paneles2/capturas/antes-tiempo-150.png)

### Coste de interacción

- **Conexiones tiene 13 capacidades** (lazo, zonas, notas, asas para dibujar relaciones, marcas, filtros, ordenar, minimapa, exportar…) detrás de una barra de 9 iconos sin texto. Es potente pero se parece a una herramienta de diagramas: la persona tiene que **ordenar antes de entender**. Es exactamente lo que el fundador no quería («empezar por la visualización en vez de por componer»).
- Para saber qué explica una pieza hay que: encontrarla, seguir sus flechas, leer etiquetas diminutas. Son 3–5 acciones para una pregunta básica.
- Los siguientes pasos («Sigue por aquí») viven en una barra que tapa contenido y no están unidos al sitio donde falta algo.

### Móvil

![Conexiones, Tiempo y Causa en móvil (app actual)](paneles2/capturas/antes-movil.png)

- Conexiones abre con las tarjetas cortadas y media pantalla vacía; títulos truncados a tres palabras.
- Tiempo: la cabecera de años se corta («20…»), tres barras apiladas abajo tapan el contenido.
- Causa: una tarjeta por pantalla en horizontal, el gesto natural del móvil (desplazar hacia abajo) no sirve.

**Lo que sí funciona y conviene conservar:** el zoom con rueda, trackpad y pellizco; el foco que atenúa el resto; marcar importante y dudosa; preguntar desde un hueco y que la respuesta caiga junto a su origen (`preguntaTema(q, {cerca})`); deshacer; la piel oscura con fotos.

---

## 2. Estudio: qué tareas tiene que resolver un panel aquí

Cada tarea real de la persona, el patrón de visualización que mejor la resuelve y por qué. Referencias: Heptabase y Obsidian Canvas (lienzo con tarjetas), TheBrain (navegar por vecindario), Kumu (mapas de sistemas, foco por grados), Roam (referencias enlazadas), Scrintal, Muse, Are.na, Timeline JS y Aeon Timeline (tiempo), matrices de posturas de los verificadores (p. ej. las tablas de «quién dice qué» del periodismo explicativo), y el repaso espaciado de Anki y RemNote.

| Tarea | Patrón | Por qué este y no otro |
|---|---|---|
| **Ver cómo encaja una pieza con el resto** | **Vecindario con brújula** (TheBrain): la pieza en el centro y sus vecinas ordenadas por tipo de relación: a la izquierda lo que la explica, a la derecha a lo que lleva, arriba lo que la amplía o ilustra, abajo lo que la discute. Tocar una vecina la convierte en centro. | Responde la pregunta en un toque, sin leer flechas. Escala igual con 7 que con 1.000 piezas porque solo muestra las vecinas. Los lados vacíos son huecos con su pregunta («¿Qué lo provocó?»). |
| **Ver el tema entero** | **Mapa por apartados con zoom semántico**: de lejos, los apartados como bloques de color unidos por bandas con el número de relaciones entre ellos; a media distancia, títulos grandes; de cerca, tarjetas con foto. | Con 150 piezas un grafo de fuerzas o una cuadrícula con todas las aristas es ruido. Agregar (apartado a apartado) y desagregar al acercarse es lo que hacen los mapas de verdad. Mantiene la estructura que la persona ya compuso (los apartados). |
| **Ver la evolución de una historia** | **Línea de tiempo con huecos comprimidos** + titulares apilados por importancia + agrupación «+n» + fases. En móvil, **el tiempo corre hacia abajo**. | Los meses sin noticias no deben ocupar espacio, pero sí verse: el hueco comprimido es a la vez un ahorro de espacio y una pregunta («3 meses sin piezas: ¿qué pasó?»). Apilar por importancia (relaciones, marcas) en vez de por apartado deja ver lo que pasó a la vez. Las fases nombran capítulos de la historia. |
| **Entender por qué** | **Red causal por capas** (diagrama de Sugiyama), de causa a efecto, con eslabones que faltan como huecos y preguntas en los extremos («¿Qué lo provocó?», «¿Y después?»). Al tocar una pieza se iluminan todas sus causas y todas sus consecuencias. | Las causas reales son ramificadas, no una cadena. Las capas mantienen el sentido de lectura (izquierda a derecha en escritorio, de arriba abajo en móvil) y el foco responde «¿qué llevó a esto?» de un toque. |
| **Ver quién dice qué y contrastar fuentes** | **Matriz de cuestiones × voces** (filas: las cuestiones en disputa; columnas: actores) con la postura (sostiene, matiza, niega) y la cita corta. Encima, de dónde viene lo que sabes (por tipo de fuente) y avisos de sesgo. | Es la forma más honesta y neutral: no puntúa ideología, enseña quién habla, con qué interés («parte implicada») y **qué casillas están vacías**. Una casilla vacía es la pregunta más útil del tema («¿Qué dice la CNMC?»). |
| **Contrastar el sesgo** | Barra de procedencia (gobierno, operador, empresas, organismos europeos, reguladores, expertos, prensa) + avisos: «4 de 7 piezas vienen de partes implicadas», «sobre X solo hablan partes implicadas». | Neutralidad política: se mide el **interés en el asunto** y la **diversidad**, no una etiqueta izquierda-derecha que sería discutible y contraria al proyecto. |
| **Encontrar el siguiente paso** | **Bandeja común «Lo que falta»**: apartados vacíos, eslabones que faltan, huecos en el tiempo, voces que faltan, falta de contraste, piezas sueltas, piezas sin fecha. Cada cosa con «Preguntar» o «Ir». | Cada panel descubre huecos distintos; juntarlos en una lista priorizada con contador en la cabecera hace que siempre haya un siguiente paso visible, sin tapar el lienzo. |
| **Repasar para estudiar** | **Tarjetas de repaso generadas de lo compuesto**: causas («¿Qué explica X?»), contrastes, posturas, orden temporal. «Lo sabía / Aún no» y, al final, lo que costó con acciones. | Recuperar activamente lo que uno mismo relacionó es lo que fija lo aprendido; y las relaciones ya son preguntas hechas. Lo que cuesta vuelve a la composición (marcar dudosa, pedir otra explicación). |
| **Ver cómo encajan varios temas** | **Constelación de temas** unidos por lo que comparten (actores, lugares, asuntos), con el **puente** al tocar una línea: qué comparten, cuándo coincidieron en el tiempo y la pregunta que los une. Encima, «Se repite en tus temas». | Es donde nace el valor que no da ningún medio: tu apagón y tu precio de la luz se tocan por la CNMC y las baterías. La entidad que se repite en muchos temas es candidata a tema nuevo. |

**Descartado y por qué:** grafo de fuerzas con todas las piezas (bonito con 10, inútil con 150); diagrama de Sankey para causas (exige magnitudes que no tenemos); mapa geográfico (pocos temas lo necesitan; se puede añadir como lente más adelante); nube de palabras (no ayuda a decidir nada); colores libres por pieza (ya rechazado).

---

## 3. Propuesta: un sistema de paneles

### Cuáles y para qué

| Panel | La pregunta | Qué ve | Qué hace la IA (simulado en el prototipo) | Cómo vuelve a componer |
|---|---|---|---|---|
| **Mapa** | ¿Cómo encaja? | Mapa entero por apartados con zoom semántico; al tocar, vecindario con brújula y recorrido (miga de pan). | Propone relaciones (en la columna «La IA propone», con Aceptar / No). | Los lados vacíos son preguntas: la respuesta entra como pieza unida al centro, con la relación ya puesta. Aceptar crea la relación en `rel`. |
| **Relato** | ¿Cómo pasó? | Línea con huecos comprimidos, titulares apilados por importancia, «+n», fases, arcos de relación de la pieza elegida. | Propone fases; convierte huecos en preguntas («¿Qué pasó entre…?»). | La respuesta a un hueco entra con fecha dentro del hueco. Las piezas sin fecha se fechan desde «Sin fecha» y entran en la línea. |
| **Por qué** | ¿Por qué? | Red causal por capas; foco que ilumina causas y consecuencias. | Detecta eslabones que faltan y dónde encaja una pieza suelta («¿Dónde encaja?»). | Responder un eslabón mete la pieza en medio de la cadena; «Unirlas así» crea la relación. |
| **Voces** | ¿Quién dice qué? | Matriz cuestiones × voces, procedencia y avisos de sesgo. En móvil, una tarjeta por cuestión. | Extrae cuestiones, actores y posturas de las piezas. | Una casilla vacía pregunta «¿Qué dice X sobre Y?»; la respuesta rellena la casilla y entra como pieza en «Quién dice qué». |
| **Repaso** | ¿Me lo sé? | Tarjetas de una en una. | Genera las preguntas (ya salen de las relaciones sin IA) y, si cuesta, explica de otra manera según `aa_estilo`. | Lo que cuesta se marca dudoso o se pide otra explicación, que entra como pieza «ejemplo». |
| **Entre temas** | ¿Cómo se tocan mis temas? | Constelación, puentes, lo que se repite. | Extrae entidades por tema y propone la pregunta puente. | La respuesta del puente entra como pieza en los dos temas; una entidad repetida puede abrir un tema nuevo. |

Y dos piezas comunes que dan coherencia:

- **La ficha** (lateral en escritorio, hoja inferior en móvil): la misma en todos los paneles, con «Verla en: Mapa · Relato · Por qué · Voces», relaciones, preguntas desde aquí y marcas.
- **Lo que falta**: botón fijo con contador en la cabecera; reúne los huecos de todos los paneles.

### Cómo se pasa de uno a otro

- **El foco viaja**: la pieza elegida en un panel sigue elegida en los demás (en Relato se resalta con sus arcos, en Por qué con su recorrido causal, en Voces con su casilla). «Verla en» de la ficha es el puente explícito.
- El panel por defecto al entrar en un tema sigue siendo **componer** (Apartados). Los paneles se abren desde las pestañas o desde la ficha, nunca como portada del tema.
- **Entre temas** se abre desde la portada (es la evolución natural del «Lienzo infinito» de islas) y desde la pestaña; tocar «Abrir este tema» entra en su Mapa.

### Qué cambia respecto a lo que hay

- El **lienzo libre deja de ser el modo por defecto**. El Mapa ordena solo (por apartados) y el sentido lo da el foco. Se puede seguir arrastrando una pieza para colocarla (ratón directo; en táctil, toque largo) y la posición se guarda en `pos`.
- **Se aparcan** del panel actual, para no volver a la herramienta de diagramas: lazo, zonas con nombre, notas libres en el lienzo, minimapa, filtros y exportar PNG. Las notas y zonas tienen más sentido en la composición (Apartados) que en un panel. Si el fundador las echa de menos, se reintroducen como «modo ordenar» dentro del Mapa, no como barra de 9 iconos.
- **Se conservan**: zoom con rueda, trackpad, pellizco y gestos de Safari; foco; marcas; preguntar desde un hueco; deshacer (a portar).

### Escala

- Mapa: tres niveles por zoom (lejos: apartados y bandas con número; medio: títulos grandes y aristas tenues; cerca: tarjetas). En el foco, máximo 12 vecinas por lado.
- Relato: con 150 piezas los titulares visibles son los más relacionados o marcados; el resto se agrupa en «+n» y una marca en el eje por pieza deja ver la densidad. En móvil, los días apiñados se agrupan en «12 piezas · 3–9 jun» y se abren al tocar.
- Por qué: solo entran las piezas con relaciones causales; el resto en «Fuera de la cadena (n)». Con cadenas largas el encuadre no baja del 85 % y se centra en la pieza elegida.
- Entre temas: con más de 20 temas las islas se encogen, los nombres aparecen al acercarse o al tocar y solo se dibujan los puentes de dos o más cosas en común.

![Mapa con 150 piezas, de lejos: apartados y relaciones entre apartados](paneles2/capturas/mapa-150-de-lejos.png)

---

## 4. El prototipo

`mesa/diseno/paneles2/index.html`, autocontenido (solo carga las fuentes de `mesa/diseno/fuentes/` y las fotos de `mesa/diseno/dash-fotos/`). Misma piel «Sala de proyección» que los paneles integrados (tokens de `dash.skin.css`).

**Cómo probarlo:** `python3 -m http.server 8767` en la raíz y abrir `http://localhost:8767/mesa/diseno/paneles2/`. Arriba a la derecha, **Datos**: el ejemplo del apagón, o sintéticos de 30 y 150 piezas (con 20 y 60 temas en «Entre temas»). Atajos de URL: `?datos=s150&vista=relato&foco=e3`.

**Qué probar:**
1. Mapa: toca «El informe del Gobierno…». Toca una vecina; vuelve con la miga de pan o `Esc`. Toca «¿Qué lo provocó?» y «Añadir a la composición»: la pieza nueva aparece en la brújula, pulsando.
2. Relato: rueda o pellizco estiran el tiempo; los huecos comprimidos son botones; «Sin fecha» deja fechar. Con 150, toca un «+n».
3. Por qué: toca una pieza; «Fuera de la cadena» → «¿Dónde encaja?».
4. Voces: toca una casilla vacía; toca el nombre de un actor para resaltar su columna.
5. Lo que falta: cualquier «Preguntar» y mira cómo baja el contador.
6. Entre temas: toca la línea entre el apagón y el precio de la luz.

**Simulado (dicho también en pantalla con la etiqueta SIMULADO):** todas las respuestas de la IA son textos fijos o de relleno; las relaciones propuestas, las fases, las cuestiones y posturas de Voces, las entidades de los temas y las preguntas puente están escritas a mano (ejemplo) o generadas al azar (sintéticos). Nada se guarda: al recargar vuelve al estado inicial.

**Probado** con Playwright (`herramientas/pruebas/paneles2.js`; crea antes `/tmp/paneles/`) en 1440×900 y 390×844 táctil: foco, recorrido, respuesta que entra como pieza, rueda, arrastre con ratón, pellizco táctil por CDP, arrastre con un dedo, montones, ficha como hoja, puente. Sin errores de consola.

![Mapa: foco con brújula y ficha](paneles2/capturas/mapa-foco.png)

![Relato con 150 piezas: huecos comprimidos, fases y «+n»](paneles2/capturas/relato-150.png)

![Por qué: red causal con eslabones que faltan](paneles2/capturas/porque.png)

![Voces: quién dice qué, procedencia y casillas vacías](paneles2/capturas/voces.png)

![Lo que falta](paneles2/capturas/lo-que-falta.png)

![Entre temas: el puente entre el apagón y el precio de la luz](paneles2/capturas/entre-temas-puente.png)

![Móvil: Mapa, Relato, Por qué, Voces, Repaso y Entre temas](paneles2/capturas/movil.png)

**Límites conocidos del prototipo:** no hay deshacer; la posición arrastrada en el Mapa no se guarda; al abrir la ficha el Relato no se re-encuadra; en móvil, en la brújula, las vecinas «Lo explica» quedan por encima del centro y hay que desplazar hacia arriba para verlas; Entre temas con 60 temas sigue siendo denso de lejos (se lee al acercarse o al elegir una entidad).

---

## 5. Datos que hacen falta

Todo dentro del objeto tema salvo lo marcado; compatible con lo que ya existe.

- `bloques[i].quien`: id del actor que habla o firma la fuente (lo extrae la IA al añadir la pieza; editable en la ficha).
- `t.actores: [{id, n, tipo: 'gobierno'|'operador'|'empresas'|'europeo'|'regulador'|'expertos'|'prensa'|'consumidores', parte: bool}]`.
- `t.analisis.cuestiones: [{id, q, p: {actorId: [postura, cita, piezaId]}}]` con postura `sostiene | matiza | niega`.
- `t.analisis.fases: [[desde, hasta, nombre]]`.
- `t.analisis.relaciones[i].no = true` para las propuestas rechazadas (sustituye a `rechazadas`).
- `t.entidades: [texto]` (para Entre temas; 3–8 por tema).
- `t.repaso: {piezaId: {proxima, intervalo}}` para el repaso espaciado (fase 2).

La IA: ampliar el prompt de `analizaTema(t)` (Haiku, sin búsqueda, cacheado por firma) para que devuelva además `actores`, `quien` por pieza, `cuestiones`, `fases` y `entidades`. Es la misma llamada, unos 800 tokens más de salida. Las preguntas de los huecos siguen yendo por `preguntaTema(q, ctx)` con búsqueda.

---

## 6. Plan de integración en `mesa/index.html` por pasos

Cada paso se publica por separado (subiendo `V` en `sw.js`), con pruebas en `herramientas/pruebas/` en escritorio y móvil, y sin romper lo anterior.

1. **Cámara común.** Sustituir el manejo de zoom de cada vista por `Camara(vp, opciones)` del prototipo (rueda, trackpad, `gesturestart`, pellizco, doble toque, límites). Mantener los atajos. Prueba: `vpinch.js`, `vdrag.js`.
2. **Ficha común y foco compartido.** Una sola ficha (lateral/hoja) para todos los paneles con «Verla en». El foco vive en el estado del tema (`vistaFoco`) y no en cada panel. Conectar «Pregunta desde aquí» a `preguntaTema(q, {cerca})`.
3. **Mapa nuevo.** En `andalsoDash`, vista `conexiones` pasa a «Mapa»: disposición por apartados (`layGeneral`), niveles de zoom semántico, brújula (`layFoco`) y miga de pan. Las propuestas de `analisis.relaciones` en la columna «La IA propone». Mover lazo, zonas, notas, minimapa, filtros y exportar a un «modo ordenar» oculto tras un botón (o quitarlos si el fundador está de acuerdo). Prueba: `int1.js` adaptado.
4. **Lo que falta.** Función `faltas(t)` y botón con contador en la cabecera del tema (también útil en Apartados). Sustituye a «Sigue por aquí».
5. **Relato.** Sustituye a Tiempo: `cortesTiempo`, `posicionador`, apilado por prioridad con «+n», fases y versión vertical en móvil. Conservar «hitos propios» como marcas amarillas sobre el eje.
6. **Por qué.** Sustituye a Causa y efecto: `causales()` (rel + `causa.cadena`), capas y baricentros, huecos de `analisis.faltan`, extremos, «¿Dónde encaja?». Migrar `causa.ramas` a relaciones `explica`.
7. **IA ampliada.** Nuevo bloque del prompt de `analizaTema` (actores, quién, cuestiones, fases, entidades) y validación como hoy (ids existentes, tipos válidos). Probar con Haiku 4.5 en Bedrock (el modelo disponible) que la salida cabe en 2.500 tokens con 30 piezas; si no, partir en dos llamadas.
8. **Voces.** Nueva pestaña con la matriz y la procedencia. Casillas vacías → `preguntaTema` con `ctx {voz}`; al añadir, actualizar `cuestiones`.
9. **Repaso.** Nueva pestaña (visible sobre todo en modo «estudio»). Fase 2: repaso espaciado con `t.repaso` y aviso en la portada («3 cosas para repasar»).
10. **Entre temas.** En la portada «Lienzo infinito», una capa «Puentes» que dibuja las líneas entre islas por `entidades` compartidas, con la ficha de puente y «Se repite en tus temas». La respuesta puente se añade a los dos temas.

Orden recomendado para el fundador: 1–4 primero (arreglan lo que más se nota y no necesitan IA nueva), después 5–6, y 7–10 cuando la IA ampliada esté probada.

---

## 7. Preguntas para el fundador

1. ¿Aparcamos lazo, zonas y notas en el lienzo, o se quedan como «modo ordenar»?
2. Voces usa «parte implicada» para medir sesgo sin etiquetas ideológicas. ¿Te parece suficiente y neutral?
3. ¿Repaso como pestaña siempre, o solo en temas de «Estudiar»?
4. ¿Entre temas en la portada (capa sobre las islas) o como pestaña dentro del tema? El prototipo lo tiene como pestaña para poder probarlo; la propuesta es la portada.
