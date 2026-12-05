# 08 · Las vistas interactivas del núcleo (los paneles)

Estado: terminado (05-12; revisado tras el aviso de la sesión que coordina sobre el contorno del mapa). 116 de 116 comprobaciones pasan en escritorio y en móvil (`herramientas/pruebas/vistas.js`), sin errores de consola. Se ha corregido sobre capturas en cuatro rondas.

Quién lo firma: el agente de paneles. Para quién: quien monte `app/` y el fundador.

- **Código**: `app/vistas/vistas.js` (UMD, `window.andalsoVistas`, 128 KB con el contorno del mundo dentro), `app/vistas/vistas.css` y `app/vistas/index.html` (página de prueba).
- **Contorno del mundo**: `app/vistas/hacer-tierra.py` lo genera a partir de `vendor/d3/countries-110m.json` (Natural Earth, de dominio público, y world-atlas, con licencia ISC).
- **Pruebas**: `herramientas/pruebas/vistas.js`.
- **Capturas**: `docs/presentacion/capturas/vistas/` (31).
- **Para verlo**: `python3 -m http.server 8767` desde la raíz y abre `http://localhost:8767/app/vistas/`. Con `?vista=tiempo|red|causa|mapa&datos=ejemplo|grande|vacio` se va directo a una vista y a unos datos.

---

## 1. La interfaz

```js
const panel = andalsoVistas.pinta(contenedor, 'tiempo' | 'red' | 'causa' | 'mapa', datos, {
  alTocar(idHecho), alRelacionar(de, a, tipo), alPedir(accion), alQuitar(rel) /* opcional: deshacer */
});
panel.actualiza(datosNuevos); panel.foco(id); panel.encaja(); panel.ampliar(); panel.deshacer(); panel.destruye();
```

- **`datos`** es `{ tema, tiempo, red, causa, mapa }`, lo que devuelve `motor/vistas.js`. Si falta la vista y el motor está cargado, se calcula ahí. Una vista nunca pide nada a la IA.
- **`alPedir(accion)`** recibe `{ tipo, pregunta, …ids }`, con estos tipos:
  - `hueco` (`desde`, `hasta`, `dias`);
  - `sin-fecha`, `suelto`, `sin-lugar`, `encaja`, `investigar` (`id`);
  - `eslabon` y `puente` (`de`, `a`);
  - `antes` y `despues` (`id`).

  La app convierte cada uno en investigar. La pregunta va ya escrita con los nombres cortos de los hechos.
- **`alRelacionar`**: la página de prueba guarda con `motor/relacionar.tuya` y llama a `actualiza`. La relación se dibuja en verde y con «tuya». Hasta que la app la devuelve guardada, la vista la pinta como provisional.
- **Nombres cortos**: la vista usa `hecho.corto` si lo trae (04-ASPECTO § 12). Si no, toma el arranque del enunciado. La página de prueba pone los nombres cortos de la maqueta, escritos a mano, hasta que los dé el motor.

## 2. Qué hace cada vista

Lo común a las cuatro:
- **La sala**: pliego oscuro dentro de la página, con los tokens de 04-ASPECTO.
- **La cabecera**: el título en Gloock a 62 px y una línea en mono que se calcula del tema. Por ejemplo: «10 de 11 hechos tienen fecha · 3 aún no han pasado y van en hueco · la línea se corta donde no hay nada (9 meses, 2 meses sin hechos)».
- **Herramientas**: − / +, Ver todo, Deshacer (solo cuando hay algo que deshacer) y Ampliar (pantalla completa, con un plan B si el navegador no la deja).
- **La ficha del hecho**: lateral en escritorio y hoja que sube en el móvil. Lleva la cifra a cartel, el nombre, el enunciado, el estado con sus palotes y el recuento por tipo, las fuentes (primero las oficiales) y las relaciones (cada una lleva a su hecho), más «Investigar desde aquí» y «Relacionar con otro».
- **«Lo que falta aquí»**: cada hueco es una pregunta con su acción. Se dice una sola vez qué gasta y qué no.
- **La leyenda de relaciones**: signo y nombre siempre, nunca solo color. Avisa de que las del ejemplo son de ejemplo.

**Coherencia**: el estado, la cifra y la fecha que se ven salen siempre del mismo hecho y de la misma función. No puede pasar lo de la galerada (que una nota diga «fuentes menores» y otra «confirmado» del mismo hecho). Entre la cifra y la unidad siempre va un espacio que no parte: fino en la cifra grande, duro en el texto. También se arregla en los enunciados del motor que traen «3,314%».

| Vista | Qué responde | Cómo se mueve y se construye |
|---|---|---|
| **Tiempo** | ¿Cuándo, y qué falta? | El eje se corta en cada hueco del motor; cada corte es un botón «9 meses sin hechos · Investigar qué pasó». Lo que no ha pasado va con la cifra en hueco, y la línea de hoy, discontinua y por detrás. El zoom estira el tiempo, no las tarjetas: se pasa de años a trimestres, meses y semanas, y acercarse a un hueco es abrirlo. Los meses y años se marcan como periodo sobre el eje. Si no caben, quedan tres carriles por lado según la importancia (cifra, estado, relaciones) y el resto va en «+n», que acerca al pulsarlo. En el móvil, vertical, con el mes de cabecera. |
| **Conexiones** | ¿Qué explica qué? | Capas por la relación más larga (de la causa a lo que te toca) y orden por baricentro. Las relaciones que saltan capas se arquean para no pasar por detrás de los hechos. Tocar un hecho lo pone en foco: lo demás se atenúa y la cámara vuela a él. **Arrastrar de un hecho a otro** (en el móvil, mantener pulsado y arrastrar; con teclado, R e Intro) abre «qué relación hay» con los cinco tipos. Al guardarla, los hechos viajan a su nuevo sitio, para que se vea qué se ha movido. Los sueltos van aparte, cada uno con su pregunta, y si hay dos grupos sin nada que los una, la pregunta puente. Con zoom semántico: de lejos, cifras grandes; de cerca, el texto. |
| **Causa y efecto** | ¿Por qué? | La cadena más larga baja en escalera como una frase: «al principio», «explica», «por eso». Las otras causas del mismo hecho entran como «y también lo explica», y lo que la discute, como «salvo que». Arriba, «¿Qué provocó…?», y abajo, «¿Y después…?». Cada conector es un botón: «¿falta un paso?» pide el eslabón. Tocar un hecho ilumina todo lo que lo explica y todo lo que provoca. Lo que no encaja va en «Fuera de la cadena», con «¿Dónde encaja?». Al abrirla, se monta paso a paso. |
| **Mapa** | ¿Dónde? | **Contorno propio en SVG, sin teselas ni red**: costas, fronteras punteadas, meridianos y paralelos con su paso según el zoom, coordenadas en el borde, nombres de países en castellano y nombres de mares (atlas, en cursiva apagada). Cada lugar lleva sus instituciones y sus cifras; los que se pisan en pantalla se juntan, y las etiquetas buscan sitio sin taparse. Las relaciones entre lugares van como arcos, con su signo. Se arrastra, se pellizca y se amplía hasta donde el contorno de 110m aguanta (120 px por grado). Al tocar un lugar, su ficha con sus hechos y «Acercar aquí». Lo «sin lugar» pide «¿Dónde pasó…?». |

**Lo aprovechado de los paneles anteriores (`dash.html`, `PANELES2.md`):**
- zoom con rueda, trackpad (Ctrl + rueda), pellizco táctil y `gesturestart` de Safari;
- foco con ficha;
- deshacer;
- pantalla completa;
- relacionar dibujando;
- el hueco como pregunta;
- el tiempo comprimido;
- en el móvil, el tiempo hacia abajo.

**Una decisión de uso:** la rueda solo amplía cuando has pulsado dentro del panel, o con Ctrl. Si no, mueve la página. Así un pliego dentro de la página no secuestra el desplazamiento; el pellizco del trackpad funciona siempre.

## 3. Qué se probó y cómo

`node herramientas/pruebas/vistas.js`, con Playwright en escritorio (1440x900, ratón) y en móvil (390x844, táctil por CDP). Resultado: **116 bien, 0 fallos**.

- **Pintan las cuatro vistas** con el ejemplo, con 200 hechos sintéticos (unas 220 relaciones, ciclos, sueltos y fechas con huecos) y con un tema vacío. En ninguno hay scroll horizontal.
- **El contorno del mapa es correcto**, con el ejemplo y con el tema grande, en escritorio y en móvil:
  - 17 puntos de tierra conocidos caen dentro de la tierra dibujada (París, Lyon, Burdeos, Madrid, Zaragoza, interior de Portugal, Roma, Florencia, Londres, Birmingham, Fráncfort, Varsovia, Moscú, Pekín, Chicago, Denver y Nairobi);
  - 11 de mar caen fuera (golfo de Vizcaya en 46, -5, Atlántico frente a Galicia, golfo de León, Tirreno, mar del Norte, canal de la Mancha, Adriático, Atlántico central, Pacífico norte y sur, e Índico);
  - se mide con `isPointInFill` sobre el mismo trazado y con la misma proyección.

  Comprobado que la prueba detecta el fallo anterior: con él, Burdeos y Madrid salían como mar. Capturas de cerca: `*-ejemplo-mapa-cerca.png`.
- **Tocar un hecho** llama a `alTocar` y abre la ficha, en las cuatro vistas. Escape la cierra.
- **Relacionar arrastrando**:
  - en escritorio, con el ratón; en el móvil, mantener pulsado y arrastrar por CDP;
  - aparece «qué relación hay» → `alRelacionar(H5, H6, 'explica')`;
  - en el tema queda como `sostiene: 'tuya'`, dibujada en verde;
  - «Deshacer» la quita (`alQuitar`).
- **Cada hueco o pregunta llama a `alPedir`**: el 100 % de las que se ven en las cuatro vistas. En Conexiones, con el tema grande, porque el ejemplo no tiene sueltos. Tipos vistos: hueco, sin-fecha, puente, suelto, antes, eslabón, después, encaja, sin-lugar.
- **Gestos**:
  - Ctrl + rueda acerca;
  - la rueda aleja tras pulsar dentro y, sin pulsar, mueve la página;
  - arrastrar en vacío desplaza;
  - pellizcar con dos dedos acerca (×2,7 en Conexiones y ×3 en el Mapa, hasta su tope);
  - un dedo desplaza;
  - en Tiempo, acercarse a hoy llega a las semanas.
- **Teclado**:
  - Intro sobre un hecho toca;
  - R sobre un hecho e Intro sobre otro relaciona;
  - el foco se ve;
  - + / − / 0 y las flechas mueven la cámara.
- **Rendimiento con 200 hechos** (un paso de zoom con su repintado, de media / p90 / máximo):

  | Vista | Media | p90 | Máximo |
  |---|---|---|---|
  | Conexiones | 0,6 ms | 0,3 ms | 13,5 ms |
  | Tiempo | 5,0 ms | 7,8 ms | 21,4 ms |
  | Mapa | 5,0 ms | 6,0 ms | 7,7 ms |

  El máximo es el único paso en que cambia el zoom semántico.
- **`prefers-reduced-motion`**: no queda ninguna animación en marcha.
- **0 errores de consola.**

Capturas clave (en `capturas/vistas/`):
- escritorio, del ejemplo: `escritorio-ejemplo-{tiempo,red,causa,mapa}.png`, `…-red-ficha`, `…-red-elegir`, `…-red-tuya`, `…-tiempo-acercado` y `…-mapa-ficha`;
- móvil: `movil-ejemplo-*` (también `…-pellizco`);
- escala: `*-grande-*`;
- el mapa vacío: `*-vacio-mapa`.

## 4. Revisión con los criterios (sobre todo 1, 3, 5 y 12)

- **1 · Intuitiva.** Cada vista dice en su cabecera qué hay y cómo se toca, con datos reales. Lo que falta está siempre a la vista como pregunta.
  - Riesgo: relacionar arrastrando no se descubre solo en el móvil (hay que mantener pulsado). Lo explican la cabecera y el botón «Relacionar con otro» de la ficha.
- **3 · Relacionar y comprender a tu modo.** Se relaciona desde el panel y queda en verde. Cada hueco se convierte en investigar.
  - Se ha descartado mover los hechos a mano en Conexiones: el orden lo da el sentido causa → efecto. Si el fundador lo echa de menos, se puede añadir guardando posiciones en el tema.
- **5 · Disruptiva.**
  - El mapa ya no es una retícula con tres puntos: es un atlas propio, oscuro, con cifras a cartel sobre los lugares.
  - El tiempo se estira de verdad, y los huecos son preguntas.
  - La causa se lee como una frase.
  - Todo se monta al abrir (el eje que se traza, las capas que nacen, la escalera que baja, los arcos que se dibujan), una vez y con motivo.
- **12 · Que no parezca hecho con Claude.**
  - No hay tarjetas redondeadas, ni sombras, ni píldoras, ni degradados, ni iconos de librería: los signos están dibujados en SVG.
  - El color nunca va solo, y hay un único verde para lo tuyo.
  - Lo único con borde es el selector de tipo de relación (1 px, sin radio).

**Corregido en las rondas:**
1. La tipografía de los botones se perdía por la especificidad: el restablecimiento se pasó a `:where()`.
2. Los signos SVG salían fuera de su sitio.
3. Las rayas gruesas de la retícula del mapa.
4. Las franjas del antimeridiano (Rusia y Fiyi). **El primer arreglo rompió Europa occidental**: el anillo de Afroeurasia cruza los 180° por Chukotka, y se sumaron 360° a todas sus longitudes negativas. La Península, Francia y Gran Bretaña se fueron al otro lado del mundo y quedó una cuña sobre Francia (lo vio la sesión que coordina en `escritorio-ejemplo-mapa.png`). Ahora solo se mueve lo que está más allá de 150° O, y la prueba automática de tierra y mar lo vigila.
5. Las etiquetas del mapa que se pisaban con 200 hechos.
6. Las tarjetas de Tiempo que se solapaban, y la línea de hoy sin altura.
7. Las relaciones largas que pasaban por detrás de los hechos.
8. El salto brusco al añadir una relación: ahora los hechos viajan a su sitio.
9. En el móvil, el primer encuadre de Conexiones era ilegible: ahora arranca legible, y «Ver todo» enseña la estructura entera.
10. El toque en «qué relación hay» justo después de arrastrar a veces no generaba clic: ahora se elige al levantar el dedo.

## 5. Qué queda

- **Probar en un iPhone real**: pellizco, mantener pulsado y arrastrar, y la hoja de la ficha. Aquí solo se ha emulado por CDP en Chromium.
- **`hecho.corto` desde el motor.** Sin él, el nombre corto es el arranque del enunciado, que es correcto pero largo.
- **El orden de Conexiones con temas reales grandes.** La heurística de capas y arcos funciona con el ejemplo y con 200 sintéticos, pero en algún caso un arco puede rozar un hecho. Si molesta, el siguiente paso son nodos ficticios (Sugiyama completo).
- **Etiquetas del mapa en el móvil con muchos lugares**: un grupo grande lista sus números («1, 2, 3, 4, 5, 8…») y se corta con puntos suspensivos. La lista de debajo lo dice entero, pero la etiqueta se puede abreviar («1 y 11 más»).
- **Mapa con más detalle al acercarse.** Hoy el contorno es de 110m. Uno de 50m pesaría unos 150 KB más; se haría solo bajo demanda y como archivo local, nunca con teselas.
- **Neutralidad del mapa.** Las fronteras son las «de facto» de Natural Earth. No se nombran los territorios en disputa (no se rotulan Kosovo, Sáhara Occidental, Somalilandia, Chipre del Norte, Palestina, Israel, Taiwán ni las Malvinas), pero sus líneas sí se dibujan. Pendiente de que lo valide marca o el fundador.
- **Integración en `app/`**: la sala-cabecera con las pestañas (como en la página de prueba), guardar con `relacionar.tuya` y convertir cada `alPedir` en `investigar`.
