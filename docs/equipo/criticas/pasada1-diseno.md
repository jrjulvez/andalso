# Pasada 1 · crítica de diseño (06-12-2026)

Revisor: disenador-web. Vara: `docs/equipo/CONCEPTO.md`. Look: `docs/LOOK.md` («Noche»). Lenguaje: maqueta A «Constelación» (`mesa/escenario/ideas/articula-a.html`).
Sin cambios de código: solo crítica.

## Cómo lo he mirado

- App en `http://localhost:8772/mesa/escenario/`, API bloqueada (404), escritorio 1440x900 y móvil 390x844 con hasTouch.
- Recorrido: primera visita, ficha de una idea, las cinco vistas de «Tu esquema, visto como», «Ponte a prueba», los otros cinco ejemplos y tirar de dos hilos.
- Prueba de estrés: los temas con IA real de `docs/bucle/escenario/` (hecho de 18 ideas, Taiwán, sentencia, euríbor) y una mezcla de 27 ideas (hecho + Taiwán) pintada en todas las vistas.
- Cada captura se midió con un script: rótulos fuera de pantalla, tapados o solapados, puntos sin rótulo, textos con «…», líneas visibles que cruzan rótulos, distancia de cada nombre de anillo a su idea más cercana.
- Capturas (scratchpad, no van al repo): `/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/cap/` (`01-primera-*`, `02-ficha-*`, `03-vista-*`, `04-prueba-*`, `05-ej-*`, `06-crece-*`, `e-hecho-*`, `e-mezcla-*`, `e-sentencia-*`, `e-noticia-*`, `e-geopolitica-*`, `ref-a-*`).
- Con IA real también he revisado `docs/bucle/escenario/*-ver.png` y `docs/presentacion/capturas/escenario/20–23*.png`.

## Lo que pedías confirmar: confirmado, con medidas

| Problema | ¿Se confirma? | Dato |
|---|---|---|
| Rótulos de anillo lejos de sus ideas o pisando «Sigue por aquí» | Sí | Están a 49–195 px de su idea más cercana (deberían estar a 24 px como mucho). «Lo que no se sabe» queda en y=737–749 y la franja empieza en 741: pasa en Constantinopla, Alejandría, Roma, IA y euríbor. «Quién lo cuenta» y «De qué depende» se meten en la caja de la cabecera (y=51–60) en los seis ejemplos. En «Ponte a prueba», «Quién lo cuenta» sale en y=−5. |
| Líneas que cruzan rótulos | Sí | Por vista, entre 2 y 12 relaciones se esconden porque cruzan un rótulo. Las que no se esconden (los flujos de causa) cruzan de 1 a 4 rótulos: el centro «Granada pasó del emir…» lo cruzan 3 flujos. El bocadillo del porqué pisa «en.wikipedia.org» del bloque central. |
| Ideas sin rótulo | Sí | Sentencia, mapa de ideas: «Anulación de condenas…» (el punto suelto arriba a la derecha). Mapa de Constantinopla: «Barcos por encima de Pera». Constelación del hecho real: 7 de 18. Mezcla: 14 de 27. Causa en móvil: 4 de 15. |
| Textos cortados con «…» | Sí | Las metas de las ideas («1460-1461 · Morea y Trebis…», «48 a. C. · Puerto de Aleja…», «26 abr 1937 · Gernika (Bizkaia)»). La frase del centro, cortada a 190 caracteres a mitad de cláusula («Lo que no se sabe: cuántos…»). El título y el subtítulo de la cabecera («El Tribunal Constitucional anula el confinamient…»). El porqué de las relaciones, el antetítulo de la franja y el enlace de la ficha, que se sale por la derecha. |
| El zoom tapa una idea | Sí | El zoom (1235–1424 × 715–749) se mete 8 px en la franja y tapa «Nueva Granada cristiana…» en el hecho real. La columna «Tu esquema, visto como» (24–163 × 588–751) choca con «Cómo murió Constantino XI», «Sin fecha» (Tiempo), «Caen los últimos bizantinos» (Mapa) y «Capilla Real» (hecho real). El visor acaba en 751 y la franja empieza en 741: se solapan 10 px. |
| «Causa y efecto» con columnas sin rótulo | Sí | Los rótulos existen, pero caen en y=12–57, debajo de la cabecera: «De dónde viene» encima de «Entrar», «Lo que vino después» junto a «Tú». Pasa en Constantinopla, sentencia, euríbor y hecho real. En móvil, «De dónde viene» queda en y=−67. |
| Con títulos largos y más de 16 ideas se sale de pantalla | Sí | Hecho real (18 ideas): 4 rótulos fuera (x=−19, x=1459), «Por qué la estructura cambió» encima del título y «Qué contaron los cronistas» en y=−45. Mezcla de 27: 24 de 27 rótulos fuera y solo se ven rayos al centro (`e-mezcla-ideas-escritorio.png`). |

## Veredicto sobre la vara

**1. ¿Se entiende en 5 segundos que aquí se trae algo y crece? Sí en escritorio; en móvil, no.**
- En escritorio funciona: el titular «Trae algo que te interese y míralo crecer.», el ejemplo naciendo solo y el campo con halo verde se leen en ese orden.
- Dos cosas restan. El nombre del anillo «Quién lo cuenta» aparece pegado al subtítulo, como si fuera parte de la cabecera. Y el campo de traer es lo último de la pantalla (y=830).
- En móvil, el titular y el subtítulo ocupan 410 de 844 px. El esquema se reduce a una lista de dos o tres ideas cortada por la tarjeta del hilo. Se entiende que «se trae», pero no se ve que «crece». Cuenta como no hasta arreglar el punto 10.

**2. ¿Pegas algo y nace algo que se mira, se toca y da ganas de tirar del hilo? Sí.**
- Con los ejemplos grabados (12–15 ideas) el nacimiento es bueno: el centro grande con su sello «Es así», anillos que aparecen, ficha de cristal al tocar y hilos con el porqué personal en la franja («España · también pasó aquí», «Tu examen · 2.º de Bachillerato»).
- Los defectos de colocación no impiden el gesto, pero lo ensucian: los rótulos pisan la franja justo donde está la invitación a tirar del hilo.

**4. ¿Al final queda un esquema tuyo que relaciona ideas y se ve de forma espectacular? No.**
- Cuando crece, que es justo «al final», se rompe: a 18 ideas se sale por los lados y por arriba, a 27 solo quedan rayos (ver la tabla).
- Las relaciones entre ideas, que son lo que lo hace esquema y no índice, casi no se ven. En el mapa de ideas se esconden las que cruzan un rótulo (de 2 a 6 por vista), y lo que queda es una estrella de radios al centro, no una red.
- Los radios terminan en el aire, en el borde de una caja invisible de 458 px, a 60–170 px del texto (muy visible en Taiwán).
- En causa, las columnas pierden el nombre. En móvil, todo es una lista.
- «Tuyo»: lo verde (tus ideas) no sale en la primera visita, así que la promesa no se ve.

**5. ¿Se ve distinto a todo, sin parecer hecho con IA? Sí, por poco.**
- El mapa de ideas es lo más propio de la app: nodos tipográficos sin caja, un punto por papel, Newsreader solo en la ficha. Tiene la contención de Jot Down y no huele a SaaS.
- Hay tres riesgos que lo acercan a «grafo generado»:
  - unas 13 piezas en mayúsculas mono espaciadas en la primera pantalla (cinco anillos, «UN HECHO», «ES ASÍ», «TU ESQUEMA, VISTO COMO», «SIGUE POR AQUÍ», tres antetítulos de franja y «OTROS EJEMPLOS»), que dan aire de terminal;
  - el halo de brillo en cada punto, más los rayos al centro, que recuerda al grafo de Obsidian;
  - en constelación, unos fragmentos de órbita punteados que parecen suciedad.

## Diez arreglos, por prioridad

Medidas en píxeles de pantalla a 1440x900 salvo que se diga otra cosa. «M» es el margen del visor (`margenes()` en `esquema.js` más `margen()` en `app.js`).

### 1. Una fila de mando al pie y un visor que no se mete en la franja
**Archivos:** `mesa/escenario/index.html` (CSS de `#visorE`, `.esq-formas` y `.esq-zoom` dentro de `@media (min-width:761px)`) y `mesa/escenario/app.js` (`margen()`, línea 465).
- **Visor.** `#visorE{bottom:calc(var(--pie) + 16px + 8px)}`: hoy suma 6 px y no cuenta los 16 px de aire bajo `.abajo`, así que el visor baja 10 px dentro de la franja.
- **Fila de mando.** Vistas, «Ponte a prueba» y zoom pasan a una sola fila de 40 px pegada al pie del visor, como en articula-a.
  - `body.visor-on #visorE .esq-formas{flex-direction:row;align-items:center;left:24px;bottom:0;height:40px;gap:0 18px}`.
  - El texto «Tu esquema, visto como», en línea a la izquierda.
  - `#visorE .esq-zoom{right:24px;bottom:4px;border:0;background:none}`.
  - `min-height:40px` en los botones (44 px en móvil).
- **Margen.** `margen()` devuelve `b:56` y `t:cab.bottom+28` siempre, no solo con más de 16 ideas.
- Con esto desaparecen los cinco choques medidos con la columna de vistas y con el zoom.

### 2. El encuadre cuenta también los nombres de anillo y las cabeceras
**Archivo:** `mesa/escenario/esquema/esquema.js`, `encuadre()` (l. 356) y `despeja()` (l. 831–842).
- **Encuadre.** En `caja(k)`, sumar cada rótulo de `S.L.fondo.rot` con clase `anillo`, `cabeza` o `balda`: ancho de 8,9 px por carácter (12 px mono con .14em) más 4, alto de 14 px, y su `dy`. Hoy solo se encuadran las ideas, y los nombres caen bajo la cabecera o sobre la franja.
- **`despeja()`.** Hoy aparta el nombre hacia fuera hasta 14 pasos de 14 px (196 px); por eso acaba a 129 px y debajo de la cabecera. Nueva regla:
  - el nombre no sale nunca de la banda `[M.t, H − M.b − 14]`;
  - si al apartarlo hacia fuera se sale de esa banda, se aparta hacia dentro;
  - si aun así choca, se mueve en horizontal hasta el borde exterior de su grupo.

### 3. Cada nombre de anillo, a 24 px de su grupo, con el color y el nombre del anillo
**Archivo:** `esquema.js`, `ideasCon()` (l. 461–468, el `rot.push` del anillo).
- **Lado derecho.** El nombre va alineado a la izquierda, donde empieza el texto de la primera idea (punto + r + 7), y 20 px por encima de su rótulo.
- **Lado izquierdo.** Alineado a la derecha, donde acaba ese texto, a la misma altura.
- **Grupos arriba o abajo.** El nombre va encima del rótulo más alto y centrado sobre esa idea, no sobre la media del grupo.
- **Largo.** Máximo 26 caracteres. Si el nombre del papel es más largo, se usa el fijo del anillo: «De dónde viene», «Quién lo cuenta», «Lo que provocó», «Lo que vino después» o «Lo que no se sabe». En Taiwán, «El "escudo de silicio": semiconductores como factor de seguridad» mide 569 px y se sale por la izquierda.
- **Color.** En el mapa de ideas, un color por anillo, igual para el nombre y los puntos: ámbar `#F2B544`, celeste `#6FC3E8`, coral `#F07A5A`, arena `#E8D3A0` y lila `#B79CF2` (paleta de `LOOK.md`). El papel sigue en la ficha y en las otras vistas. Hoy un nombre ámbar cae sobre puntos morados y coral (Taiwán, euríbor).

### 4. Causa y efecto: cabeceras de columna siempre a la vista
**Archivo:** `esquema.js`, `L.causa` (l. 577) y `pinta()` (l. 398).
- **Escritorio.** Las cabezas se pintan en `top = max(yPantalla, M.t − 4)`, así que se quedan pegadas arriba del área útil aunque la cámara se mueva. Debajo de la fila va una línea de 1 px `rgba(255,255,255,.08)`. Se suman al encuadre (+34 px).
- **Móvil.** El encuadre alinea el primer rótulo con `M.t + 8`, en vez de centrar en el hecho. Así «De dónde viene» deja de quedar en y=−67.

### 5. Más de 12 ideas: polos vacíos y el anillo en dos arcos laterales
**Archivo:** `esquema.js`, `SECTOR` (l. 422), `ideasCon()` y `L.ideas()` (l. 423–432).
- **Polos vacíos.** Las ideas solo van en los arcos laterales (|cos a| ≥ 0,55, es decir, a menos de 56° de la horizontal). Arriba está la cabecera y abajo la franja: esos dos polos se quedan vacíos.
- **Sectores.** `SECTOR = { r3: 215, r1: 180, r4: 145, r2: −20, r5: 25 }`. Si un lado tiene más de 1,4 veces las ideas del otro, «Lo que no se sabe» (r4) pasa al lado con menos.
- **Colocar por altura, no por ángulo.** Por lado, las ideas se apilan con paso vertical = alto de su rótulo + 20 px de pantalla. La x va sobre la elipse: `x = ±Rx·√(1−(y/Ry)²)`, nunca a menos de media anchura del bloque + 120 px.
- **Capacidad por lado.** Es `floor((alto útil − 40) / (alto medio + 20))`: con 600 px útiles salen de 10 a 12 por lado, unas 20 a 24 ideas. Si no caben, segunda columna 240 px más afuera, en zigzag.
- **Modo breve.** Desde 12 ideas (hoy 16): solo el título, 15 px, hasta 2 líneas en 180 px.
- **Zoom mínimo.** `kmin` baja a .62 (hoy .72/.8). Si aun así no cabe, «Encuadrar» avisa: «+N fuera de la vista: arrastra».

### 6. Ninguna línea por encima de un texto
**Archivos:** `esquema.css` y `esquema.js` (`L.causa`, `camino()`, `relLazos`).
- **Placa bajo el texto.** Una placa ajustada a las letras bajo cada rótulo (vale para todas las vistas): `.esq-idea .et b{display:inline;background:rgba(11,13,18,.82);padding:0 4px;margin:0 -4px;-webkit-box-decoration-break:clone;box-decoration-break:clone}`. Es tipográfica, no una tarjeta: va línea a línea.
- **Causa.** Los rótulos van a la derecha del punto (`lado:'der'`). El flujo sale del final del rótulo (punto + r + 7 + ancho + 8) y entra por el punto de destino. La columna mide `CW = max(236, ancho máximo + 110)`.
- **Mapa de ideas.** Las relaciones entre ideas del mismo lado se dibujan por fuera del anillo, con el control a 1,22 veces el radio y opacidad .32. Hoy son cuerdas por dentro (Barcos→¿Cuántos eran? atraviesa medio mapa) o se esconden.

### 7. Radios que no acaban en el aire
**Archivo:** `esquema.js`, `recorta()` en `pinta()` (l. 396); CSS `.esq-lazos path.radio`.
- **Hoy.** Se recortan contra la caja del bloque (458×186) más 10 px, pero el titular ocupa unos 290 px: los rayos terminan a 60–170 px del texto.
- **En reposo.** Un tallo de 84 px desde la idea hacia el centro, con degradado de opacidad de .55 a 0 (`linearGradient` por color, `gradientUnits="userSpaceOnUse"`), como en articula-a.
- **En foco o al pasar el ratón.** La línea entera, recortada contra la caja real del texto (`Range.getBoundingClientRect()` del `h2` y del `p`, más 14 px).
- **Consecuencia.** Los radios ya no tienen que esconderse por cruce.

### 8. Ningún punto sin nombre
**Archivo:** `esquema.js`, `despeja()` (l. 822–829) y `separa()` (l. 237).
- **Hoy.** Con `fijos` solo se prueba un lado y, si choca, el punto se queda sin nombre (clase `.sin`).
- **Orden nuevo:**
  1. probar los lados `[lado, opuesto, arr, aba]`;
  2. mover el punto 16 px hacia fuera, hasta tres veces (`ox` y `oy`);
  3. modo breve solo para esa idea (título en una línea, sin meta);
  4. solo si el zoom es menor de .6, dejarlo sin nombre.
- **Constelación.** `separa()` debe separar rectángulos de punto + rótulo con 12 px de holgura, no solo los puntos. Hoy deja sin nombre 7 de 18 y 14 de 27.

### 9. Fuera los «…»
**Archivos:** `esquema.js` (`pintaNodo`, l. 315 y 326; porqué, l. 863), `esquema.css` e `index.html`.
- **Meta de las ideas.** En el mapa de ideas, solo la fecha; el lugar va a la ficha y al Mapa. En las otras vistas, `.et small{white-space:normal}`, hasta 2 líneas.
- **Frase del centro.** Se corta por frase completa de hasta 220 caracteres. Si la primera frase es más larga, se corta en el último «;» o «,» antes de 200 y se cierra con punto. Nunca «…» a mitad de cláusula.
- **Títulos de las ideas.** `.esq-idea .et b{text-wrap:balance}` y `--ancho` de 196 a 212 px: se acaban las viudas («Constantino / XI», «partidos en / dos», «tras 1500»).
- **Cabecera** (`body.visor-on .cab h1` y `p`):
  - fuera `nowrap` y `text-overflow`;
  - título hasta 2 líneas, con `text-wrap:balance`, `max-width:min(620px,calc(100vw − 760px))` y `font-size:clamp(20px,1.8vw,26px)`;
  - subtítulo hasta 2 líneas y 70ch.
- **Porqué de las relaciones.** Pasa de 96 a 150 caracteres, `max-width:280px` y corte por palabra. Además, desplazado 14 px para que no pise la fuente del bloque.
- **Ficha.** `.esq-ficha .estado span a`: cambiar `white-space:nowrap` por `overflow-wrap:anywhere`. Hoy «Fall of Constantinople» se sale de la tarjeta.
- **Antetítulo de la franja.** Hasta 2 líneas sin corte, o como mucho 40 caracteres desde el prompt.

### 10. «Ponte a prueba» y móvil: que se vea el esquema
**Archivos:** `esquema.css` (`.esq-aviso`, `.esq-banco`, hueco en ideas), `index.html` (móvil, `body.primera`) y `app.js` (al entrar en prueba).
- **Escritorio, prueba.** El banco ocupa el sitio de la franja: se ocultan `#puertas` y `.invita` mientras dura la prueba, y el banco se apoya en el borde superior de `.abajo`. El aviso se pinta dentro del área útil (`top:M.t`) y se va a los 2,4 s. Hoy tapa «Leyenda: el emperador dormido» y «Un diario», y el banco pisa «¿Cuántos eran?» y la franja.
- **Huecos en el mapa de ideas.** Quitar `content:''` de `.esq[data-forma=ideas] .esq-idea.hueco .et b::after` y mostrar el nombre del anillo (12 px mono). Hoy el hueco es una raya con una fecha y no se sabe qué va ahí.
- **Móvil, primera visita.**
  - Título de 27 a 22 px y subtítulo corto en 2 líneas como mucho («Un ejemplo. Toca una idea o tira de un hilo.»).
  - Al tocar el esquema, la cabecera se pliega a la fila del logotipo.
  - Un degradado de 24 px sobre la fila de hilos, para que la lista no se corte en seco.
  - Ficha: `max-height` del 58 % al 70 %.
- **Móvil, prueba.** Se ocultan el título, el subtítulo y la fila de hilos: el esquema pasa de unos 190 px visibles a 420 o más.

## Propuesto, fuera de los diez

- **Mapa.** Ofrecerlo solo con 3 lugares distintos o más. En Constantinopla salen 4 puntos y 9 «Sin lugar» sobre siluetas que, a escala de 50 km, parecen manchas.
- **Mayúsculas mono.** Reservarlas para los nombres de anillo y los antetítulos de la franja. «UN HECHO», «ES ASÍ», «TU ESQUEMA, VISTO COMO» y «OTROS EJEMPLOS» pasan a Instrument Sans de 12–13 px en caja baja. Quita el aire de terminal.
- **Constelación.** Quitar las órbitas de fondo (`.esq-fondo .orbita`): con `dasharray 1 5` y recortadas por el encuadre se ven como polvo.
- **Móvil.** Valorar una constelación vertical (el centro arriba y los anillos como dos raíles de color a izquierda y derecha) en vez de la lista, para que la pregunta 4 tenga respuesta también en el teléfono.
