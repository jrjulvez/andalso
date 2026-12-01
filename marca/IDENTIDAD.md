# Identidad de and also

Base aprobada: el sistema **Edición v2** (`mesa/diseno/rediseno/EDICION2.md`, `edicion2/sistema.html`, `edicion2/estilo.css`). Este documento lo convierte en una idea con reglas. Libro navegable: `marca/libro.html`. Piezas listas para usar: `marca/aplicaciones/`.

## 1. La idea: la raya del lector

> Entre lo que te cuentan y lo que acabas entendiendo estás tú.

Quien lee con lápiz hace una raya en el margen cuando algo le importa. Esa raya es el signo de and also:

- **En el logotipo** va entre «and» y «also», en el punto exacto donde empieza *lo demás*. Es lo que pones tú entre lo que te llega y lo que añades.
- **En la app** marca todo lo que es tuyo: lo que guardaste, tus cifras, la pieza que acabas de colocar o el tema que dejaste a medias.
- **En el movimiento** se traza (de arriba abajo, 180 ms) en el momento en que algo pasa a ser tuyo: cuando aceptas una pieza, guardas un recorte o publicas tu noticia. Es la única animación de marca.
- **La IA nunca lleva raya.** Lo que propone va en tinta. Cuando lo aceptas, se vuelve tuyo y gana la raya. Esto pone en la gráfica el principio de producto «la IA propone y tú decides».

Por eso no es «un logo cualquiera»: el signo es a la vez el logotipo, la forma de marcar lo tuyo y el momento en que algo pasa a serlo.

## 2. Logotipo

### Construcción (camino A, recomendado; ver §10)
- **Palabras**: «and» y «also» en **Gloock**, en minúscula, con un interletraje de −0,01 em.
- **La raya cruza la línea**: va de la línea de los descendentes a la de los ascendentes. Mide 1,02 em de alto y baja 0,22 em por debajo de la línea base. Así es más alta que cualquier letra y no se lee como una «l» ni como una barra. Es la raya que el lector traza a lo largo del renglón.
- **Grosor**: 0,06 em, menos de la mitad del asta gruesa de Gloock (0,14 em). Nunca menos de 2 px.
- **Aire a cada lado**: 0,15 em, algo menos que un espacio de palabra (0,215 em). La raya ocupa el lugar del espacio.
- **Color**: verde botella #1F4D3A sobre papel. Sobre tinta, sala oscura o foto, verde claro #7FB89A.
- **Zona de respeto**: alrededor del logotipo, como mínimo la altura de una «a» (0,52 em).

| Uso | Tamaño | Notas |
|---|---|---|
| Barra de la app | 24–27 px | La raya se queda en 2 px. |
| Mínimo del logotipo completo | 18 px de cuerpo | Por debajo, el reducido. |
| Portada de bienvenida, libro, redes | 84–160 px | La raya crece en proporción. Nunca se queda en una línea de 1–3 px. |

### Versiones
1. **Principal**: tinta sobre papel, raya verde botella.
2. **Inversa**: papel #EEE9DF sobre la sala oscura #161512, raya verde claro #7FB89A.
3. **Reducido «a|a»**: para el icono de la app, el avatar en redes y la extensión (48 px o más).
4. **Mínimo «a|»**: favicon de 16 y 32 px y el icono de la barra de Chrome. Por debajo de 48 px, la segunda «a» ya no se lee.

### Usos prohibidos
- Mayúsculas («And Also»), otra tipografía o Gloock en cursiva o sintética.
- Raya en otro color (amarillo, negro, degradado) o como carácter «|» de teclado.
- Raya fina de 1 px a gran tamaño (el fallo de la versión actual por encima de 40 px).
- Subrayar o resaltar «also» con rotulador (el logo anterior, retirado).
- Sombras, contornos, degradados, efectos de neón, grano o el logotipo girado.
- Encerrarlo en una píldora o una tarjeta, o ponerle un icono al lado.
- Sobre foto sin velo: solo encima de foto en blanco y negro con contraste AA, y con la raya en verde claro.

## 3. Tipografía
Cuatro familias libres (OFL) alojadas en `fonts/`, cada una con su papel:

| Familia | Papel | Nunca |
|---|---|---|
| **Gloock** | Titulares, números de apartado y el logotipo. | En texto de más de dos líneas ni por debajo de 21 px. |
| **Newsreader** | Lo que se lee: piezas, respuestas, Tu noticia y entradillas. En cursiva, el campo «¿Qué quieres entender?». | En botones ni en la navegación. |
| **Spline Sans Mono** | Datos: fechas, fuentes, cuentas, rótulos y el cupo. | En frases largas. |
| **Instrument Sans** | Interfaz: pestañas, botones y menús. | En titulares. |

**Escala**: 12,5 · 14 · 16 · 18 · 21 · 26 · 34 · 46 · 62 · 84 (y hasta 130 en la bienvenida). Lectura a 19/1,58 con un ancho de 64 caracteres. Si un titular de usuario pasa de tres líneas, baja un escalón.

**Jerarquía**: por tamaño y por familia, no por color ni por cajas. Las versalitas grises de rótulo están prohibidas: los rótulos van en monoespaciada de caja baja.

## 4. Color

| Nombre | Valor | Uso | Proporción |
|---|---|---|---|
| Papel | #F0ECE3 | Fondo | ~80 % |
| Hoja | #F8F5EF | Capas y superficies de lectura | |
| Tinta | #1B1916 | Texto, filetes de sección, relaciones e IA | ~15 % |
| Tinta 2 | #3B3732 | Cuerpo largo | |
| Grafito | #665F57 | Metadatos (5,5:1) | |
| Filete | #D5CEC2 | Separadores finos | |
| **Verde botella** | **#1F4D3A** | **Lo tuyo, la acción principal y lo nuevo.** Nada más. | **1–3 %** |
| Verde claro | #7FB89A | La raya y el foco sobre oscuro | |
| Sala | #161512 / #201E1A | Solo en los paneles | |
| Luces de relación | explica #8AA8D0 · contradice #D0907C · consecuencia #CDB06A · amplía #8DBB9F · ejemplo #AE9CCB | Solo en la sala oscura, sin saturar | |

- **Ningún color de estado.** El error se dice con palabras, el éxito con la raya y el aviso con una frase.
- **Ningún segundo acento.** Ni azul para los enlaces ni amarillo para destacar.
- En código, el token se llama `--verde` (no `--almagre` ni `--fluo`) y la tinta de las relaciones `--tinta` (no `--azul`). Los nombres engañosos acaban en colores equivocados.

## 5. Fotografía
- **Solo lugares y objetos.** Nunca personas, tampoco de espaldas o de lejos, ni multitudes reconocibles.
- **Un solo tratamiento**: blanco y negro, contraste 1,08 y brillo 0,97 (filtro de `estilo.css`).
- **Origen**: Wikimedia Commons con licencia abierta. **El crédito siempre al pie**, en Instrument Sans de 12 px: «Foto: autor · Wikimedia Commons · CC BY-SA 4.0».
- **Solo donde aporta**: una foto por tema en la portada y, como mucho, una por apartado. Si no hay foto buena, no hay foto. Nunca una ilustración de relleno.
- **Formatos**: vertical 4:5 en la columna de la portada, 3:2 al margen del tema y 21:9 en la cabecera de la página pública.

## 6. Signos e iconografía
No hay iconos de librería. Se usan signos tipográficos, en la familia del texto que acompañan:
→ ir / abrir · ↗ fuente externa · + añadir · ≠ contradice · ⇢ consecuencia · · separador · × quitar · ↺ deshacer.
Las relaciones llevan siempre su palabra: «explica →», «contradice ≠». El signo acompaña a la palabra y nunca la sustituye.
Excepción: los paneles oscuros pueden usar iconos de trazo de 1,6 px para las herramientas del lienzo, siempre con su nombre visible al pasar el ratón o al pulsar.

## 7. Retícula y composición
- **Márgenes laterales**: `clamp(16px, 3,6vw, 52px)`. Contenido a todo el ancho y hacia abajo, sin columnas fijas.
- **El tema en tres columnas**: número de apartado grande a la izquierda (≈ 200 px), texto a 64 caracteres y margen de notas a la derecha (relaciones y «de tu bolsillo»). En el móvil todo va en una columna.
- **Portada fija de revista**: lo nuevo en grande (46–84 px) con asimetría, una columna estrecha con «Lo dejaste a medias» y el índice de temas debajo.
- **Filetes**: 1 px de tinta para separar secciones y filete claro entre piezas. Nada de doble filete ni de cajas.
- **Acciones**: una principal por bloque (bloque verde, esquinas de 2 px). Las demás son texto subrayado.

## 8. Movimiento
- **La raya se traza** (de arriba abajo, 180 ms, `cubic-bezier(.2,.7,.2,1)`) cuando algo pasa a ser tuyo. Es el único gesto de marca.
- **Las capas** (bolsillo, investigar) entran de lado en escritorio y desde abajo en el móvil, con velo (280 ms).
- **El progreso de la IA** es texto que avanza («leyendo tu tema · buscando en boe.es…»), no un spinner.
- Con `prefers-reduced-motion`, todo se queda quieto.
- Nunca: rebotes, confeti, parallax ni brillos que aparecen solos.

## 9. Datos y paneles
- **La sala oscura** (Conexiones, Tiempo, Causa y efecto, Voces, Repaso) es «apagar la luz para ver», con la misma tipografía que el resto: Gloock en los títulos de pieza, Spline Mono en las fechas y las fuentes.
- **Las relaciones** llevan cada una su luz desaturada. El foco va en verde claro.
- **Las cifras tuyas** van en verde y monoespaciada («**5** recortes esperando sitio»).
- **El cupo** son cinco rayas cortas: verdes las que te quedan y de filete las gastadas, con el texto «quedan 2 de 5».
- **Paneles tocables y ampliables** siempre (decisión del fundador).

## 10. Caminos para el logotipo (decide el fundador)
El logotipo de Edición v2 tiene la idea correcta, pero le falta construcción: la raya es una línea de 2–3 px con un tope de 3 px, así que a 84 px parece una barra «|» de teclado. Además, mide 0,72 em, casi como la «l», y en el reducido «a|a» se puede leer «ala». Propongo tres caminos:

| | A · La raya que cruza la línea (**recomendado**) | B · El subrayado | C · Dos voces |
|---|---|---|---|
| **Qué es** | «and|also» con la raya de descendente a ascendente y un grosor proporcional. | «and also» con una raya verde horizontal bajo «also». | «and» en Gloock, raya, y «also» en Newsreader cursiva. |
| **Idea** | La raya del lector en el margen y el cursor donde escribes tú. | Lo que tú añades, subrayado. Recupera el gesto del primer logo, el «also» marcado que eligió el fundador, sin el flúor. | Lo que te llega (titular) y lo que añades tú (tu letra). |
| **A favor** | Ya es el sistema aprobado: solo hay que construirlo. Una sola forma sirve de logo, de «lo tuyo» y de animación. Icono distintivo. | Muy legible. El icono «a» subrayada funciona a 16 px. Tiene historia con el fundador. | El más literario y elegante. |
| **En contra** | Hay que rehacer los iconos, aunque eso hay que hacerlo con cualquier camino. | En la interfaz, subrayado significa enlace y acción, así que «lo tuyo» se confundiría con un botón. Recuerda al rotulador retirado. | Dos familias en un logo. Pierde a tamaños pequeños y suena a revista de moda. |

**Recomendación: A.** Respeta lo aprobado, corrige lo que falla y es el único camino en el que el logo y el comportamiento del producto son el mismo signo. B y C quedan documentados en el libro con sus aplicaciones para que el fundador los vea en grande.

## 11. Aplicaciones
Todas están en `libro.html § Aplicaciones` y los archivos listos en `marca/aplicaciones/`:

| Aplicación | Regla |
|---|---|
| **App** | Barra de papel de 56 px con el logotipo a 27 px, «Tu edición · Temas», «Bolsillo 5» con la cifra en verde y el cupo en mono. |
| **Icono de la app** (`icono-512.png`, `icono-512-maskable.png`, `icono-192.png`, `apple-touch-icon.png`) | «a|a» en tinta sobre papel con la raya verde. La versión adaptable deja un 20 % de margen de seguridad. |
| **Favicon** (`favicon-32.png`, `favicon-16.png`) | «a|». |
| **Extensión de Chrome** (`extension-16/32/48/128.png`) | Los mismos iconos. El aviso «En tu bolsillo» es una hoja de papel con raya verde, sin corcho, sin chincheta y sin el check verde de sistema. |
| **«Tu noticia» pública** | Papel, logotipo, «Compuesta con and also · fecha» en mono, titular en Gloock, entradilla en Newsreader, cuerpo a 64 caracteres, citas [1] en verde, «Lo que no se sabe» con raya y fuentes en mono. Una sola acción: «Compón el tuyo →». |
| **Imagen para redes** (`redes-vertical.png` 1080×1350, `redes-cuadrada.png` 1080×1080, `redes-enlace.png` 1200×630) | Papel, titular en Gloock grande, entradilla, «N fuentes» en mono, la raya al margen y el logotipo abajo. Sin foto de personas y sin capturas de la app. |
| **Correo** | Una columna de 600 px en papel con el logotipo arriba y el asunto con dato («Tu semana: el apagón tiene 2 novedades»). Cada novedad con su fuente y una sola acción. Firma: «and also · andalso.news». |
| **Presentaciones** | Papel, Gloock enorme, una idea por página, datos en mono y la raya para lo propio. |
| **`theme-color` y manifiesto** | `#F0ECE3`. Descripción: «Otra manera de informarte. Tu manera de informarte.» |
