# Identidad de and also

Base aprobada: el sistema **Edición v2**, con el logotipo «Dos voces» (camino C) desde el 1-12-2026 (`mesa/diseno/rediseno/EDICION2.md`, `edicion2/sistema.html`, `edicion2/estilo.css`). Este documento lo convierte en una idea con reglas. Libro navegable: `marca/libro.html`. Piezas listas para usar: `marca/aplicaciones/`.

## 1. La idea: la raya del lector

> Entre lo que te cuentan y lo que acabas entendiendo estás tú.

Quien lee con lápiz hace una raya en el margen cuando algo le importa. Esa raya es el signo de and also:

- **En el logotipo** va entre «and» (Gloock, lo que te llega) y «*also*» (cursiva, lo que añades tú), en el punto exacto donde empieza *lo demás*.
- **En la app** marca todo lo que es tuyo: lo que guardaste, tus cifras, la pieza que acabas de colocar o el tema que dejaste a medias.
- **En el movimiento** se traza (de arriba abajo, 180 ms) en el momento en que algo pasa a ser tuyo: cuando aceptas una pieza, guardas un recorte o publicas tu noticia. Es la única animación de marca.
- **La IA nunca lleva raya.** Lo que propone va en tinta. Cuando lo aceptas, se vuelve tuyo y gana la raya. Esto pone en la gráfica el principio de producto «la IA propone y tú decides».

Por eso no es «un logo cualquiera»: el signo es a la vez el logotipo, la forma de marcar lo tuyo y el momento en que algo pasa a serlo.

## 2. Logotipo: «Dos voces» (camino C, elegido por el fundador el 1-12-2026)

**and** en Gloock, la raya verde y ***also*** en Newsreader cursiva. Dos voces: lo que te llega, con voz de titular, y lo que añades tú, con tu letra. Entre las dos, la raya del lector. Es el mismo reparto que usa todo el sistema: Gloock para lo que se publica y Newsreader para lo que se lee y se escribe.

### Construcción
- **«and»**: Gloock 400, en minúscula, con un interletraje de −0,01 em.
- **«also»**: Newsreader cursiva a **peso 560** y **tamaño óptico fijo de 24** (`font-variation-settings:'opsz' 24`), al mismo cuerpo que «and» y con un interletraje de −0,015 em. Las dos familias tienen la misma altura de x (0,53 em), así que no hace falta corregir la escala. Con peso 560, el asta de la cursiva iguala el color de Gloock.
- **Por qué no suena a revista de moda**: las cabeceras de moda usan cursivas de display muy finas, con contraste extremo y mucho aire. Aquí la cursiva es de texto (tamaño óptico 24, no 72), con peso medio y apretada. Se lee como la letra de quien anota, no como una portada de moda. Además, fuera del logotipo nada cambia: la cursiva no pasa a los titulares, que siguen en Gloock redonda. El resto del sistema es Edición v2.
- **La raya cruza la línea**: va de la línea de los descendentes a la de los ascendentes. Mide 1,02 em de alto, baja 0,22 em por debajo de la línea base y tiene 0,06 em de grosor (nunca menos de 2 px). Así no se lee como una «l» ni como una barra de teclado.
- **Aire**: 0,15 em a la izquierda de la raya y 0,13 em a la derecha, porque la cursiva ya se inclina hacia la raya.
- **Color**: la raya, verde botella #1F4D3A sobre papel. Sobre tinta, sala oscura o foto, verde claro #7FB89A. Las letras, siempre en tinta, o en papel en la versión inversa.
- **Zona de respeto**: alrededor del logotipo, como mínimo la altura de una «a» (0,53 em).

CSS de referencia:
```css
.logo{display:inline-flex;align-items:baseline;font:400 27px/1 'Gloock';letter-spacing:-.01em}
.logo i{display:inline-block;width:.06em;min-width:2px;height:1.02em;background:#1F4D3A;margin:0 .13em 0 .15em;transform:translateY(.22em)}
.logo em{font:italic 560 1em/1 'Newsreader';font-variation-settings:'opsz' 24;letter-spacing:-.015em}
/* <span class="logo">and<i></i><em>also</em></span> */
```

| Uso | Tamaño | Notas |
|---|---|---|
| Barra de la app | 24–27 px | La raya se queda en 2 px. |
| Mínimo del logotipo completo | 18 px de cuerpo | Por debajo, la cursiva se empasta: se usa el reducido. |
| Bienvenida, libro, redes | 48–160 px | La raya crece en proporción. |

### Versiones
1. **Principal**: tinta sobre papel, raya verde botella.
2. **Inversa**: papel #EEE9DF sobre la sala oscura #161512, raya verde claro #7FB89A.
3. **Reducido «a|*a*»**: «a» de Gloock, la raya y «a» cursiva. Para el icono de la app, el avatar y la extensión, **de 48 px en adelante**. Conserva las dos voces.
4. **Mínimo «a|»**: «a» de Gloock con la raya, para el favicon de 16 y 32 px y la extensión de 16 y 32 px. Probado a tamaño real: a 16 px, «a|*a*» se empasta y la cursiva no se distingue. Como el favicon de 32 se ve en la pestaña a 16 px CSS en pantallas retina, los dos tamaños llevan el mínimo.

### Usos prohibidos
- Las dos palabras en la misma familia (todo Gloock o todo cursiva), o «and» en cursiva y «also» en redonda.
- La cursiva fina o de display: peso por debajo de 500 o tamaño óptico 72. Es justo lo que suena a moda.
- Mayúsculas («And Also»), Gloock sintética en cursiva o cualquier otra tipografía.
- La raya en otro color, como carácter «|» de teclado o como un hilo de 1 px a gran tamaño.
- Subrayar o resaltar «also» con rotulador (el logo anterior, retirado).
- Sombras, contornos, degradados, neón, grano o el logotipo girado.
- Encerrarlo en una píldora o una tarjeta, o ponerle un icono al lado.
- La cursiva fuera del logotipo para «hacer marca»: en titulares, botones o rótulos. En la interfaz, la cursiva solo se usa donde ya estaba (preguntas de apartado, el campo «¿Qué quieres entender?» y títulos de obras).

## 3. Tipografía
Cuatro familias libres (OFL) alojadas en `fonts/`, cada una con su papel:

| Familia | Papel | Nunca |
|---|---|---|
| **Gloock** | Titulares, números de apartado y «and» en el logotipo. | En texto de más de dos líneas ni por debajo de 21 px. |
| **Newsreader** | Lo que se lee: piezas, respuestas, Tu noticia y entradillas. En cursiva, el campo «¿Qué quieres entender?» y «*also*» en el logotipo (peso 560, tamaño óptico 24). | En botones ni en la navegación. |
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

## 10. Caminos para el logotipo: decidido
El 1-12-2026 el fundador eligió el **camino C, «Dos voces»** (ver `DECISIONES.md`). Los otros dos quedan aquí como registro:

| | A · La raya que cruza la línea | B · El subrayado | **C · Dos voces (vigente)** |
|---|---|---|---|
| **Qué es** | «and|also» en Gloock con la raya de descendente a ascendente. | Una raya verde horizontal bajo «also». | «and» en Gloock, la raya y «also» en Newsreader cursiva. |
| **Qué se hizo con sus contras** | — | — | Los tamaños pequeños se resuelven con el reducido «a|*a*» desde 48 px y el mínimo «a|» por debajo. El aire de revista de moda se evita con una cursiva de texto (peso 560, tamaño óptico 24) y sin llevar la cursiva al resto del sistema. |

Las dos piezas del camino A se quedan en C: la raya que cruza la línea y la regla de que la raya solo marca lo de la persona.

## 11. Aplicaciones
Todas están en `libro.html § Aplicaciones` y los archivos listos en `marca/aplicaciones/`:

| Aplicación | Regla |
|---|---|
| **App** | Barra de papel de 56 px con el logotipo a 27 px, «Tu edición · Temas», «Bolsillo 5» con la cifra en verde y el cupo en mono. |
| **Icono de la app** (`icono-512.png`, `icono-512-maskable.png`, `icono-192.png`, `apple-touch-icon.png`) | «a|*a*» (Gloock, raya, cursiva) en tinta sobre papel con la raya verde. La versión adaptable deja un 20 % de margen de seguridad. |
| **Favicon** (`favicon-32.png`, `favicon-16.png`) | El mínimo «a|» en Gloock, probado a tamaño real. |
| **Extensión de Chrome** (`extension-16/32/48/128.png`) | «a|*a*» a 48 y 128 px; «a|» a 16 y 32 px. El aviso «En tu bolsillo» es una hoja de papel con raya verde, sin corcho, sin chincheta y sin el check verde de sistema. |
| **«Tu noticia» pública** | Papel, logotipo, «Compuesta con and also · fecha» en mono, titular en Gloock, entradilla en Newsreader, cuerpo a 64 caracteres, citas [1] en verde, «Lo que no se sabe» con raya y fuentes en mono. Una sola acción: «Compón el tuyo →». |
| **Imagen para redes** (`redes-vertical.png` 1080×1350, `redes-cuadrada.png` 1080×1080, `redes-enlace.png` 1200×630) | Papel, titular en Gloock grande, entradilla, «N fuentes» en mono, la raya al margen y el logotipo abajo. Sin foto de personas y sin capturas de la app. |
| **Correo** | Una columna de 600 px en papel con el logotipo arriba y el asunto con dato («Tu semana: el apagón tiene 2 novedades»). Cada novedad con su fuente y una sola acción. Firma: «and also · andalso.news». |
| **Presentaciones** | Papel, Gloock enorme, una idea por página, datos en mono y la raya para lo propio. |
| **`theme-color` y manifiesto** | `#F0ECE3`. Descripción: «Otra manera de informarte. Tu manera de informarte.» |
