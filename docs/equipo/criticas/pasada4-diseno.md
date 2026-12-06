# Pasada 4 · crítica de diseño (06-12-2026)

Revisor: disenador-web, sobre `4597f9c` (quinta pasada del visor). La vara es `docs/equipo/CONCEPTO.md`. No he tocado código ni he hecho commits.

**Cómo lo he medido.** `mesa/escenario/` en el puerto 8792, con `api.andalso.news` respondiendo 404 (sin IA). He entrado en cada ejemplo con «Otros ejemplos» y he pasado por todas sus vistas en la barra «tu esquema, visto como»: 46 estados en escritorio (1440x900) y 46 en el móvil (390x844 táctil), más la ficha y «Ponte a prueba» en Mendizábal, el 98, 1978 y Constantinopla.
- Capturas en `/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/critica4/`: las mías se llaman `e-<tema>-<vista>.png` y `m-<tema>-<vista>.png`. Datos en `medidas.json`.
- Los scripts están en `…/scratchpad/c4js/`: `mide.js`, `lineas.js`, `ficha.js`, `centro.js` y `c6.js`.

## Lo que la quinta pasada ha arreglado (medido)
- **Escritorio, 46 de 46 estados limpios.** No hay nada fuera del área útil, ningún rótulo pisa a otro ni a la cabecera, a la fila de vistas o al pie, no se repite ninguna cabecera y no hay ningún «…», punto sin nombre, scroll horizontal ni error de consola.
- **Los temas de 21 ideas.** La Causa de Mendizábal cabe entera, de x=40 a x=1404. Las Posturas del 98 ya no suben a la cabecera: la idea más alta queda en y=145 y la cabecera acaba en 92. La línea del tiempo de 1978 se ve entera, con «Sin fecha» como balda.
- **Lo que olía a plantilla.** Las flechas en codo y la ausencia de estrellas quitan el aire de «editor de flujos».
- **Móvil.** No se sale nada por los lados ni se pisa nada. El esquema tiene 477 px visibles al entrar y entre 520 y 538 después (el mínimo es 420).
- **Ficha y «Ponte a prueba».** En el móvil, la ficha ocupa la pantalla entera y su botón de cerrar mide 44x44. El banco de «Ponte a prueba» se ve entero (de y=643 a y=764) y deja todos los huecos a la vista; en escritorio va de y=609 a y=758, también con todos los huecos visibles.

## Las siete preguntas
1. **¿Se entiende en 5 segundos? Sí.** En el móvil, con reservas: en tres ejemplos el centro no se ve al entrar (B1).
2. **¿Nace algo que se mira y se toca, y da ganas de tirar del hilo? Sí.**
3. **¿Las opciones son personales? Sí.** No es cosa de diseño; el fallo de «Valencia / 23-F» lo recoge la crítica del estudiante.
4. **¿Queda un esquema espectacular, mejor que un chat? Sí en escritorio, no todavía en el móvil ni en «Ponte a prueba»** (B1, B2 y B3).
5. **¿Distinto, sin parecer hecho con IA? Sí.** La excepción es la Constelación, que sigue pareciendo una red genérica (defecto 6).
6. **¿Funciona con cualquier cosa? Sí con los nueve ejemplos y todas sus vistas.** Lo que no estaba previsto no se puede medir sin IA.
7. **¿Apetece dejarla abierta y volver? Sí.**

## Bloquean publicar hoy en `mesa/v2/`
**B1 · Móvil: el centro queda fuera de la vista al entrar.** Cómo reproducirlo: móvil, «Otros ejemplos» → «El desastre del 98».
- Lo que hay: el punto del centro cae en y=1516, y la zona visible va de 183 a 641. Queda 875 px por debajo.
- Lo que se ve en su lugar: «Las explicaciones», «Más atrás»… sin nombre del tema, porque la cabecera dice «Trae algo que te interese».
- Igual en Roma (Causa, y=1108) y en 1978 (Tiempo, y=838).
- Arreglo: en el móvil, la cámara de entrada pone el centro arriba, o la Causa empieza por el centro.

**B2 · «Ponte a prueba» se convierte en una lotería.** Cómo reproducirlo: móvil, el 98, «Ponte a prueba».
- Salen 5 huecos iguales, todos «LAS POSTURAS», sin fecha y en la misma columna, y la validación exige la pieza exacta (`esquema.js` l. 1453).
- En escritorio pasa con 2 huecos «Las posturas» y 2 «Lo que la sostiene» (Cavite y Santiago) en la misma columna.
- Arreglo: dar por buena cualquier pieza del mismo papel con los mismos vecinos, o poner como mucho un hueco por grupo que no se pueda distinguir.

**B3 · Rótulos que enseñan mal el orden.** Cómo reproducirlo: 1978 → «Causa y efecto», y tocar «El referéndum de 1976».
- «Lo que provocó» la Constitución de 1978 incluye la Ley para la Reforma Política (1976), el referéndum de 1976, las elecciones de 1977 y la Amnistía. El mismo rótulo sale en la columna, en el antetítulo de la ficha y en la pista del hueco.
- En Mendizábal, «En 1837, también las monjas» aparece en «De dónde viene» de 1836.
- «Antes aún» (los decretos de 1836; Cavite y Santiago en el 98) queda a la derecha de «Más atrás», y no se sabe cuál de las dos es anterior.
- Arreglo en la vista: una pieza con fecha anterior al centro nunca va en «Provocó» ni en «Vino después». Las cabeceras de profundidad pasan a «Causa directa» y «Causa de la causa». El papel de los datos lo corrige quien lleva el contenido.

## Defectos que no bloquean, por gravedad
4. **98, Posturas: una línea que se queda a medias.** La de «Una pelea desigual» a «Cavite» se corta a 154 px de su punto, en x≈275, y≈217. Se ve rota. Para verla: el 98 → «Posturas» y esperar 6 s.
5. **98, la pestaña «Posturas» sin posturas.** No hay ejes ni polos: son 20 puntos y solo 5 son posturas. Sin ejes debería llamarse «Constelación».
6. **Constelación (98, 1978, Mendizábal).**
   - Hay líneas que atraviesan la fecha de su propia idea: Santiago→Pelea pasa por «3 jul 1898», Maine→cifras por «15 feb 1898» y «Hasta la última peseta»→«Perder…» por «1891-1898».
   - En los primeros 2 s se ven 8 líneas `cruza` encima de los rótulos antes de apagarse; en 1978, la de arias a ley-reforma mide 722 px y pasa por «Atocha».
   - Los grupos no tienen nombre: parece una red genérica.
7. **Mapa de ideas con 20 ideas, al 74 %.** Hay líneas que cruzan rótulos: 4 en Mendizábal (la del centro a «monjas» pasa por «Los decretos de 1836»), 3 en 1978 (una cruza el rótulo «De dónde viene») y 2 en el 98. En 1978, además, cinco arcos cruzan toda la página por detrás del bloque central.
8. **Ficha en escritorio.** Mide 370x500 (x 1054–1424, y 120–620) y en la Causa del 98 tapa el centro, que está en x≈1080–1350. Se desplaza por dentro (801 px de contenido frente a 498 visibles) sin ningún aviso, y el texto queda cortado a media línea abajo.
9. **Año repetido en el centro.** «La desamortización de Mendizábal (1836)» lleva debajo «1836» en Tiempo, Causa y Constelación.
10. **Escritorio, «Ponte a prueba».** La fila de vistas salta 130 px, de y=652 a y=782, al entrar.
11. **Móvil.**
    - La columna de años va pegada al borde, en x=1 (Alejandría, «250 a. C.»), sin el margen lateral de 16 px.
    - En el banco, 4 o 5 de las 5 o 6 fichas quedan fuera a la derecha; la única pista es la que asoma cortada.
    - Lo que queda por debajo del esquema se recorta sin indicar que hay más.

## Veredicto
**Se puede publicar en `mesa/v2/` en cuanto estén arreglados B1, B2 y B3; son cambios pequeños.** En escritorio, la quinta pasada deja los temas de temario limpios en todas sus vistas, que era lo que pedía la pasada 3. Lo que queda es de sentido (B3), de juego (B2) y de encuadre en el móvil (B1), no de maquetación.
