# Autocrítica de los paneles del tema

Del agente de paneles. 1 de diciembre de 2026.

Recorrido hecho con Playwright sobre la app real (`mesa/index.html`, tema de ejemplo del apagón, API simulada), en escritorio a 1440×900 y en móvil a 390×844 con pantalla táctil. Las capturas «antes» están en `capturas/antes-*.png` (con un montaje del móvil en `capturas/antes-movil-todas.png`) y las del prototipo en `capturas/proto-*.png`.

Ver también `IDEAS-ROMPEDORAS.md` (la primera visita).

---

## 1. Autocrítica, sin paños calientes

### Lo más duro

1. **He construido herramientas, no momentos.** Conexiones tiene 13 capacidades (lazo, zonas, notas, asas, marcas, filtros, ordenar, minimapa, exportar…), y eso es un editor de diagramas. A la persona le pido que **ordene antes de entender**, justo lo que el fundador rechazó («empezar por la visualización en vez de por componer»). Ninguna vista le **dice** nada que no supiera.
2. **Cuatro de las cinco vistas no aportan nada que no dé una lista.**
   - *Conexiones* (`antes-d-conexiones.png`) es una cuadrícula por apartados con 4 flechas. Con 7 piezas, la lista de Apartados con sus «lo explica ←» transmite lo mismo y se lee mejor. Las relaciones propuestas («¿amplía?», «¿contradice?») son chips de 9 px amontonados en el centro.
   - *Tiempo* (`antes-d-tiempo.png`) es la misma lista por apartados con fechas. Lo único que añade, «2 meses sin piezas», es un aviso, no una pregunta. La barra «Sigue por aquí» tapa la última tarjeta y la de «Qué cambia» queda cortada abajo a la derecha.
   - *Causa y efecto* (`antes-d-causa.png`) es una tira horizontal en la que se ven dos eslabones y medio de cuatro. Es la vista con más potencial (una historia tiene causa) y la que peor se recorre.
   - *Voces* es la única que da algo nuevo (quién dice qué y que en la responsabilidad solo hablan las partes), pero es una **tabla** dentro de un lienzo oscuro con zoom que no sirve para nada.
3. **«Muy verdes» es justo.** Se ven las costuras de un prototipo: una barra de herramientas de 9 iconos sin texto; los mandos «deshacer, ?, contraste, pantalla completa» repetidos en vistas donde no hay nada que deshacer (Voces, Repaso); tres barras flotantes apiladas abajo (sigue por aquí, sin fecha, controles) que tapan contenido; etiquetas en monoespaciada de 9 px; chips en verde claro y en ámbar a rayas; y fotos de relleno con aspecto de ilustración vectorial, no de fotografía. Parece un panel de control, no una revista.
4. **«Todo muy plano».** La sala oscura es un fondo gris uniforme con tarjetas del mismo valor tonal, sin primer plano ni fondo y sin jerarquía entre lo importante y lo accesorio. Nada se mueve cuando la persona actúa salvo el zoom. Al pasar a los paneles se pierde la tipografía de Edición v2 (Gloock a lo grande, mucho aire), que es lo que tiene carácter.
5. **El modo de aprender no se ve, por tres motivos verificados.**
   - **Está escondido.** «Repaso» es la sexta de siete pestañas. En el móvil ni siquiera aparece al entrar: la fila de pestañas se corta en «Causa y efect…» (`antes-m-tema.png`) y hay que desplazarla de lado para descubrirlo.
   - **El modo «estudio» no cambia nada visible.** Solo cambia los apartados (`SEC_EST`), la primera pregunta al chat y una palabra en la cabecera de Repaso («· tema de estudio»). Ni la portada, ni la cabecera del tema ni las vistas tratan de otra manera a quien estudia.
   - **Cuando lo encuentras es un Anki genérico** (`antes-d-repaso.png`): una tarjeta, «Ver la respuesta» y «Lo sé / Repasar», con cinco cajas de «0» como marcador. No usa nada de lo que la persona ha compuesto (la cadena, las relaciones, las voces), no tiene que ver con los otros paneles y no devuelve nada al tema. Repaso y Voces viven además en un `<div>` aparte (`andalsoVR`) dentro del lienzo, sin ninguna conexión con él.
6. **Ningún panel cierra el círculo.** Lo que se descubre en un panel no vuelve a componer, salvo preguntar desde un hueco. No hay un «lo que esta vista ha cambiado en tu tema».
7. **En el móvil va a remolque.** En Conexiones, títulos de tres palabras y media pantalla vacía. En Tiempo, el año cortado y tres barras abajo. En Causa, el lienzo horizontal en vertical. Funciona, pero no apetece.

### Lo que sí vale y conservo

- Los gestos (rueda, trackpad, pellizco y arrastre) y el foco con ficha.
- Preguntar desde un hueco y que la respuesta caiga junto a su origen (`preguntaTema(q, {cerca})`).
- Los **datos** que ya genera `analizaTema` en una sola llamada: relaciones, cadena, faltan, actores, cuestiones y tarjetas. Son muy buenos y los estamos **mal aprovechando**: la cadena solo sirve para pintar una tira, y las posturas para una tabla.

---

## 2. Propuesta priorizada: tres cambios, no treinta

El criterio: cada panel tiene que dar a la persona un **momento «ajá» que no da una lista**, es decir, descubrir una relación, ver un hueco o ponerse a prueba, y devolverlo al tema.

### Cambio 1 (el de mayor impacto, ya prototipado): «Ponte a prueba» sustituye a Repaso y se sube a la cabecera del tema

Aprender deja de ser una pestaña de tarjetas y pasa a ser **recomponer tu propio tema**. Las preguntas salen de lo que ya está compuesto, sin gastar IA:

| Ronda | De dónde sale | Qué ejercita |
|---|---|---|
| Recompón la cadena (arrastrar o tocar dos) | `t.causa.cadena` / `analisis.cadena` + `porque` | entender cómo pasó |
| ¿Quién lo dijo? | `analisis.cuestiones[].posturas[].cita` + actores | voces y su interés (parte implicada o independiente) |
| ¿Qué une estas dos piezas? | `rel` y `analisis.relaciones` | relacionar |
| Recuerda (respuesta libre y autoevaluación) | `analisis.tarjetas` | dato y memoria |
| ¿Dónde solo hablan las partes? | cuestiones + `actor.parte` | detectar sesgo |
| **¿Tu tema lo dice?** («no lo dice» es la respuesta buena) | `analisis.faltan` | **ver el hueco**: el «ajá» que lleva a investigar |

Al terminar no hay puntuación de juego: sale **«El mapa de lo que sabes»**, tu cadena pieza a pieza con su dominio (tres marcas en tinta) y el hueco en su sitio como pieza punteada. Debajo, «Lo que vuelve» (repaso espaciado presentado como calendario, «sin rachas ni medallas: vuelve cuando toca») y **«De vuelta a componer»**: el hueco va a «Lo que falta», la voz que falta pasa a ser una pregunta y las piezas flojas se marcan como dudosas en Conexiones.

Por qué es el de más impacto: responde a la queja literal («el de aprender no lo veo»), convierte el tema de ejemplo en algo que se **hace** en 4 minutos, es la única vista que hace volver por sí misma (lo que vuelve el miércoles) y alimenta la composición, que es el objetivo del producto. Además reutiliza los datos ya pagados del análisis.

Visibilidad: un botón fijo **«Ponte a prueba · 8 preguntas»** en la cabecera del tema, al lado del título y no entre las pestañas. En los temas de modo «estudio», la cabecera muestra el mapa de dominio en pequeño (la tira de 7 piezas de la portada del prototipo). En «Tu edición», un renglón: «El miércoles te tocan 2 preguntas del apagón».

### Cambio 2: Conexiones abre con un hallazgo, no con una cuadrícula

Al entrar, en lugar de colocar las piezas por apartados, el lienzo **encuadra una sola relación sorprendente** (la contradicción entre Red Eléctrica y las eléctricas), con el resto atenuado y una frase en Gloock: «Estas dos se culpan entre sí. ¿Quién decide?». Las flechas se deslizan a «siguiente hallazgo» (3 o 4, que salen de `relaciones` y `explorar`). Las herramientas de edición (lazo, zonas, notas) quedan detrás de un «Editar el mapa» y dejan de estar a la vista por defecto. Tiempo y Causa se funden en **«Cómo pasó»**: una sola cadena vertical, con tiempo real, que se lee hacia abajo como un reportaje y con los huecos en trama. Así quedan **tres vistas en lugar de cinco**: Cómo pasó, Quién dice qué y Conexiones, más Ponte a prueba arriba.

### Cambio 3: quitar las costuras

- Una sola barra flotante como máximo. Fuera los mandos que no hacen nada en esa vista.
- Etiquetas de 11 px como mínimo.
- Chips en tinta en lugar de verde claro y ámbar; el verde, solo para «lo tuyo».
- Fotos reales de Commons en blanco y negro en lugar de las de relleno.
- Profundidad de verdad: piezas con sombra en dos capas, la seleccionada levantada y el resto en segundo plano, y animación cuando algo cambia de sitio. El prototipo muestra este lenguaje sobre papel.

---

## 3. El prototipo

`mesa/diseno/autocritica/paneles/index.html` (con el servidor en marcha: `http://localhost:8767/mesa/diseno/autocritica/paneles/`). Usa `andalso.css` (tokens y fuentes de Edición v2) y las fotos de `mesa/diseno/dash-fotos/`.

- `?r=0` a `?r=7` abre una ronda directamente y `?r=fin` el resultado con respuestas simuladas.
- Se puede usar con ratón (arrastrar con inclinación y sombra, animación FLIP al soltar), con trackpad, con táctil (tocar dos piezas para cambiarlas) y con teclado (flechas en la cadena).
- El dominio de cada pieza se guarda en `localStorage` (`aa_prueba_proto`) y se ve en la portada del modo al volver.
- Probado con Playwright en escritorio y en móvil con pantalla táctil: la cadena se ordena arrastrando (escritorio) y tocando (móvil), se recorren las 8 rondas y se llega al resultado sin errores en la consola.

Capturas (escritorio `proto-d-*`, móvil `proto-m-*`):

- `0-portada`: «¿Lo has entendido o solo lo has guardado?», con el mapa de dominio y los cuatro tipos de pregunta.
- `1-cadena`, `1b-arrastrando` y `1c-cadena-hecha`: ordenar y ver las flechas con su «porque».
- `2-quien`, `3-relacion`, `4-libre`, `6-sesgo` y `8-hueco` (la respuesta buena es «Tu tema no lo dice»).
- `9-resultado`: el mapa de lo que sabes, lo que vuelve y lo que deja en tu tema.

Lo que aún le falta al prototipo: está en papel, no en la sala oscura de los paneles (me parece mejor así, porque estudiar es leer, pero hay que decidirlo con marca); las preguntas del ejemplo están escritas a mano a partir de los datos del tema, no generadas; y el «Volver a mi tema» es simulado.

---

## 4. Qué haría falta para integrarlo en `mesa/index.html`

1. **Generador de rondas** (JS puro, unas 150 líneas): a partir de `t.causa`/`analisis.cadena` (si hay 3 eslabones o más), `relaciones` y `rel` (de 1 a 2 pares con su tipo), `cuestiones` (citas con 3 actores distractores del mismo tema), `tarjetas` (de 2 a 3 de respuesta libre, priorizando las que tocan según `t.repaso`), `actor.parte` (la ronda de sesgo, solo si alguna cuestión tiene únicamente partes) y `faltan` (la ronda del hueco). Los distractores de esa ronda son lo único que no está en el análisis actual (ver coste).
2. **Sustituir `repaso()` de `andalsoVR`** por el modo «Ponte a prueba» como capa a pantalla completa (igual que `abreInv` y `cierraInv`), no como pestaña. Hay que mantener `t.repaso` pero por **pieza** (`{id:{ok,mal,prox}}`) en lugar de por tarjeta, porque el mapa de dominio es por pieza.
3. **Llevar al tema**: «Investigar» llama a `preguntaTema(q, {hueco})` o lo añade a «Lo que falta», y «Marcar dudosas» pone `b.marca = 'dudosa'`.
4. **Entrada visible**: un botón en `.tema-cab`, la tira de dominio en los temas de modo «estudio» y un renglón en `casa()` cuando toca repasar.
5. **Pruebas**: añadir una ronda a `int*.js` con arrastre (`vdrag.js`) y toque.

Estimo de 2 a 3 días para la integración y 1 día para pruebas en el móvil real.

## 5. Coste en preguntas a la IA

- **Jugar no cuesta nada**: todas las rondas salen de `t.analisis`, que ya se calcula una vez por tema con Haiku (sin búsqueda) en `analizaTema`.
- **Distractores del hueco y de «quién lo dijo»**: se añaden al mismo prompt de `analizaTema` (2 campos más, unos 200 tokens de salida y +0,001 USD por tema con Haiku). No hacen falta llamadas nuevas.
- **Opcional, la IA corrige la respuesta libre**: 1 llamada de Haiku sin búsqueda por respuesta (unos 0,001 USD). Yo no lo haría al principio, porque la autoevaluación con contraste lado a lado funciona y no gasta el cupo de 5 preguntas.
- **«Investigar» un hueco** es una pregunta normal del chat y sale del cupo diario de la persona: es justo el gasto que queremos provocar, porque es componer.
