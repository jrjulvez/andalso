# Autocrítica de marca: Edición v2 se ha quedado plana

Director de marca · 1-12-2026 · Responde a lo que dijo el fundador: «todo muy plano», «no es entrar a una web plana», «los dashboards están muy verdes» y «nos hemos atascado».

Para esta autocrítica he recorrido la app real (`mesa/`, con la API simulada): la primera visita, el tema de ejemplo y sus vistas, en escritorio (1440x900) y en móvil (390x844, táctil). Las capturas están en `capturas/antes-*.png`. Las maquetas del después están en `despues.html`, con las rutas `#bienvenida`, `#pasalo`, `#tema` y `#sala`, y sus capturas en `capturas/despues-*.png`. Las comparativas lado a lado están en `capturas/comparativa-*.png`.

Las ideas para la primera visita que pidió el fundador están en `IDEAS-ROMPEDORAS.md`. Mi recomendación es «Pásalo por and also».

---

## 1. Lo más duro primero

**El fundador tiene razón, y la culpa es en buena parte mía.** Escribí un sistema que dice muy bien lo que **no** hay que hacer y casi nada de lo que **sí** hay que hacer. Cada regla de Edición v2 quita algo: fuera las cajas, fuera el color, fuera los iconos, fuera las fotos que no aporten, fuera la animación salvo un gesto, fuera las sombras. Si se aplican todas a la vez sin una regla que obligue a dar un golpe, el resultado es exactamente lo que vemos: papel beis, tinta y filetes de 1 px de arriba abajo. Es una web correcta, pero no es una revista.

Lo que vemos en las capturas:

1. **No hay ni un solo plano de profundidad en las pantallas de papel.** La primera visita y el tema son un único plano #F0ECE3 sin foto, sin masa oscura, sin cambio de luz y sin nada encima de nada. Jot Down, la referencia, vive de lo contrario: la foto a sangre, el negro y el blanco enfrentados y el titular que se apoya en la imagen. Nos quedamos con el «mucho aire» de Jot Down y olvidamos su otra mitad (`antes-escritorio-bienvenida.png`, `antes-escritorio-tema.png`).
2. **La primera frase del lema está en gris** (grafito). En el titular más importante de la marca, el 60 % de la tinta está apagada. Es contención convertida en timidez.
3. **El tema se lee como un documento de texto con buenas tipografías.** Todos los apartados tienen el mismo ritmo: número, título y párrafo, seguidos de lo mismo otra vez. No hay pieza principal, ni dato protagonista, ni foto, ni momento de tensión. Y eso que el ejemplo tiene una contradicción jugosa (las eléctricas ≠ Red Eléctrica), que hoy pasa como una línea gris al margen.
4. **La «foto propia» del ejemplo no es una foto, es una ilustración vectorial plana** (`mesa/img/ejemplo-apagon.jpg` y `dash-fotos/*`): siluetas de edificios y torres en colores lisos. Es literalmente «diseño plano», lo que el fundador rechazó, colado en la única imagen del producto. Además, nuestra regla («si no hay foto buena, no hay foto», con Commons filtrado) hace que en la práctica casi nunca haya foto.
5. **La sala oscura parece otro producto, y su verde es el flúor de antes disfrazado.**
   - En el código, el acento de los paneles se llama `--fluo:#8FC4A6` y `--pri:#8FC4A6` (`mesa/index.html`, línea 879 y siguientes). Es un menta que rellena botones, el «Hueco», el botón del chat en el móvil, los números de la cadena causal y el subrayado de la pestaña.
   - Las fichas son de azul marino (`#151821`, `#1A2233`) sobre un negro cálido.
   - Tiene rejilla de puntos de pizarra digital, chips redondeados en Instrument Sans e iconos de librería en la barra lateral.
   - Son tres temperaturas de color y cinco luces más el menta: eso es lo que el fundador llama «muy verdes».
   - Escribí en `IDENTIDAD.md §4` que el token no se llamara `--fluo` y no lo hice cumplir (`antes-escritorio-conexiones.png`, `antes-escritorio-causa.png`, `antes-movil-conexiones.png`).
6. **El paso del papel a la sala es un corte seco.** Pulsas «Conexiones» y la mitad de abajo se va a negro de golpe, mientras la cabecera sigue en papel. No se siente como «apagar la luz para ver», sino como un iframe incrustado.
7. **Sin movimiento, la web es un PDF.** Dejé la raya como el «único gesto de marca». Nada entra, nada se revela y no hay cambio de luz. Lo prohibido (rebotes, confeti, parallax) sigue prohibido, pero me pasé de frenada.
8. **Fallos de acabado que restan oficio** (bloqueantes según `REVISION.md`):
   - «Entrar» queda pisado por «Crear cuenta» en la barra de escritorio.
   - En el móvil, el lema dice «Tu manera**de** informarte», sin espacio.
   - En el móvil, la pestaña «Causa y efect» aparece cortada y con el «8» encima.
   - En el escritorio, la columna de la muestra deja 380 px vacíos a la derecha.

## 2. Reglas que nos frenan, y qué hago con cada una

| Regla actual | Dónde | Problema | Propuesta |
|---|---|---|---|
| «La sala oscura, solo en los paneles» | `EDICION2.md §Color`, `IDENTIDAD.md §4 y §9` | Deja el papel sin contraste ni masa. | **Tres planos de luz**: papel, hoja y noche. La noche (#161512) se puede usar en la cabecera del tema, en el cartel de la portada y en las franjas de tensión, como mucho una masa por pantalla. Sigue sin ser un color, es tinta. |
| «Foto solo donde aporta, como mucho una por apartado; si no hay buena, no hay foto» | `IDENTIDAD.md §5` | En la práctica no hay ninguna foto. | **Cada tema tiene imagen de cabecera**, a sangre y en B/N. Si no hay foto buena, la imagen es tipográfica: la cifra o la fecha clave a 200 px sobre noche. El vacío no es una opción. |
| «La lectura del tema se queda sobria: 64 caracteres, notas al margen y nada más» | `EDICION2.md §Dirección` | Todos los apartados pesan igual. | **Ritmo obligatorio**: la primera pieza va como entrada a mayor escala, un dato protagonista al margen (Gloock a 90–120 px) y una franja de «choque» en noche cuando hay ≠. |
| «La raya es la única animación de marca» | `IDENTIDAD.md §1 y §8` | La web parece estática y plana. | **Tres gestos permitidos**: el titular que se revela por líneas (0,9 s), la imagen que se asienta (de escala 1,06 a 1, en 1,6 s) y el fundido de luz al pasar a la sala (400 ms). La raya se queda como gesto de lo tuyo. Siguen prohibidos el rebote, el confeti y el parallax. |
| «Verde claro #7FB89A para la raya y el foco sobre oscuro» | `IDENTIDAD.md §4` | Se extendió a menta de relleno en todo lo que hay en la sala. | **En la sala, la acción principal es papel sobre negro** (invertida). El verde claro solo para la raya y el foco, nunca de relleno. Se quitan `--fluo` y `--pri` en menta. Las fichas pasan a negro cálido #201E1A, sin marino. |
| «Jerarquía por tamaño, no por color ni por cajas» | `IDENTIDAD.md §3` | Bien dicha, pero aplicada con miedo: casi todo está a 18–34 px. | Se mantiene, con un mínimo: **cada pantalla tiene un golpe de escala** (un elemento al menos tres veces mayor que el cuerpo) y **un golpe de luz** (el paso de papel a noche, o una foto). Entra en `REVISION.md` como «a corregir». |
| El lema como titular de la primera visita | `EDICION2.md §1`, `DECISIONES.md` | Pide una pregunta a quien aún no la tiene. | Pasa a firma. El protagonista es el gesto (ver `IDEAS-ROMPEDORAS.md`). Pendiente del fundador. |

**Lo que no cambio**: las cuatro familias, el papel, la tinta, un único acento verde botella en papel, las fotos en B/N solo de lugares y objetos, nada de cajas con sombra ni de píldoras, y todos los principios innegociables.

## 3. Cinco cambios, por orden de prioridad

### 1. Tres planos de luz: la noche entra en el papel
- **Antes**: todo es papel. La noche solo aparece al abrir un panel, y lo hace de golpe.
- **Después**:
  - En la primera visita, la mitad derecha es un cartel en noche con la imagen a sangre (`despues-escritorio-bienvenida.png`).
  - En el tema, la cabecera va en noche con la imagen, y las pestañas viven dentro de esa noche (`despues-escritorio-tema.png`). Así, al pasar a Conexiones la luz *ya* estaba apagada arriba y la sala continúa sin corte (`despues-escritorio-sala.png`).
- **Por qué es marca**: es la «sala» de la marca como gesto de lectura (apagar la luz para ver), no un decorado. Lo tomamos de Jot Down y de FT Weekend: bloques negros enteros, nunca degradados de colores.

### 2. Imagen protagonista, de verdad
- **Antes**: una ilustración vectorial plana, y casi nunca una foto.
- **Después**: una imagen B/N a sangre en la cabecera del tema y en el cartel, con el crédito al pie. Si no hay foto buena, una composición tipográfica en noche, nunca el hueco.
- Las de la maqueta son **provisionales** (las ilustraciones de siempre pasadas a gris y suavizadas) porque desde aquí no hay acceso a Commons. **Hay que sustituirlas por fotos reales** de Commons (por ejemplo, una ciudad de noche o una torre de alta tensión) y retirar la ilustración de `mesa/img/ejemplo-apagon.jpg`.
- Lo que tomamos de Monocle y de Apartamento es que la foto manda y el texto se apoya en ella.

### 3. Ritmo y escala dentro del tema
- **Antes**: número, título y párrafo, repetidos siete veces con el mismo peso.
- **Después** (`despues-escritorio-tema-entera.png`):
  - La pieza 1.1 va como entrada (54 px y 22 px de cuerpo).
  - Al margen, el dato protagonista «15 GW» a 92 px con su fuente.
  - Cifras del tema en la cabecera: 7 piezas, 5 fuentes, 4/5 apartados, 8 cosas por saber.
  - Y sobre todo **la franja «Aquí no se ponen de acuerdo»**: noche, las dos versiones enfrentadas con un ≠ grande en la luz de «contradice» y la pregunta para seguir.
- **Por qué**: la tensión entre fuentes es la promesa de la marca («ver el espectro completo»), y hasta ahora no se veía. Lo tomamos de The Economist y de Semafor: separar lo que se sabe de lo que se discute.

### 4. Una sala oscura sin verde, cálida y editorial
- **Antes**: relleno menta, fichas azul marino, rejilla de puntos, chips redondeados e iconos de librería.
- **Después** (`comparativa-escritorio-sala.png`):
  - Fichas en negro cálido con un filete superior de 2 px en la luz de su apartado.
  - Relaciones con su palabra en mono, sin chip.
  - Las propuestas de la IA en discontinuo y en tinta clara, con interrogación.
  - El foco con la raya verde claro, como único verde.
  - La ficha del foco al margen, como una nota.
  - Acción principal en papel sobre negro, herramientas como texto y sin rejilla.
- **Para quien haga los paneles**: es una dirección, no un rediseño de la lógica. Los paneles siguen siendo tocables y ampliables. La tarea concreta es cambiar tokens (`--fluo` y `--pri` pasan a papel, `--sobre` y `#151821` a `#201E1A`) y quitar la rejilla.

### 5. Movimiento con intención: tres gestos, nada más
- El titular se revela por líneas.
- La imagen se asienta.
- La raya se traza en el lema y en lo tuyo.
- El cambio de luz se funde al entrar en la sala.

Todo se queda quieto con `prefers-reduced-motion`. La maqueta ya los lleva, como animaciones CSS.

**Arreglos inmediatos**, que no necesitan decisión: el solape de «Entrar» y «Crear cuenta», el espacio de «Tu manera de», las pestañas cortadas en el móvil y la columna vacía de la muestra. El lema entero va en tinta (sin gris) y la raya marca la segunda frase, «Tu manera», porque es la tuya.

## 4. Las dos pantallas, antes y después

| Pantalla | Antes (app real) | Después (maqueta) | Lado a lado |
|---|---|---|---|
| Primera visita, escritorio (con el sistema corregido) | `capturas/antes-escritorio-bienvenida.png` | `capturas/despues-escritorio-bienvenida.png` | `capturas/comparativa-escritorio-bienvenida.png` |
| Primera visita, escritorio (con la idea «Pásalo por and also») | igual | `capturas/despues-escritorio-pasalo.png` | `capturas/comparativa-escritorio-primera-visita-pasalo.png` |
| Primera visita, móvil | `capturas/antes-movil-bienvenida.png` | `capturas/despues-movil-pasalo.png` y `despues-movil-bienvenida.png` | `capturas/comparativa-movil-primera-visita.png` |
| Tema, escritorio | `capturas/antes-escritorio-tema.png` | `capturas/despues-escritorio-tema.png` (`-entera` para la página completa) | `capturas/comparativa-escritorio-tema.png` |
| Tema, móvil | `capturas/antes-movil-tema.png` | `capturas/despues-movil-tema.png` | `capturas/comparativa-movil-tema.png` |
| Sala (Conexiones) | `capturas/antes-escritorio-conexiones.png`, `-tiempo`, `-causa` | `capturas/despues-escritorio-sala.png` | `capturas/comparativa-escritorio-sala.png` |

**Nota sobre la maqueta.** El ejemplo del bulo en `#pasalo` es ilustrativo y no está verificado. Las imágenes son provisionales. No he tocado `mesa/index.html` ni `andalso.css`.

## 5. Qué necesito del fundador
1. **Que diga sí o no a los tres planos de luz.** Es decir, que la noche pueda salir de los paneles: en el cartel de la portada, en la cabecera del tema y en la franja de tensión.
2. **Que diga sí o no a «cada tema tiene imagen»**, con la regla de la composición tipográfica si no hay foto, y a retirar la ilustración vectorial del ejemplo.
3. **Que diga sí o no a quitar el menta de la sala**, con la acción principal en papel invertido.
4. **Que diga sí o no a ampliar el movimiento a tres gestos.**
5. **Que elija entre las ideas de `IDEAS-ROMPEDORAS.md`.** Recomiendo la 1, «Pásalo por and also», y que el lema pase a firma.

Cuando decida, lo registro en `marca/DECISIONES.md` y actualizo `IDENTIDAD.md`, `EDICION2.md` y `REVISION.md`. Hasta entonces, esto son propuestas.
