# Pasada 5 · crítica de diseño (06-12-2026)

Revisor: disenador-web, sobre `888d8f0` (pasada 6), con el cambio de papeles de `docs/contenido/constitucion-1978.json` que estaba sin commit en el árbol. La vara es `docs/equipo/CONCEPTO.md`. No he tocado código ni he hecho commits.

**Cómo lo he medido.** `mesa/escenario/` en el puerto 8792, con `api.andalso.news` respondiendo 404 (sin IA). Hay 46 estados en escritorio (1440x900) y 46 en el móvil (390x844 táctil), más «Ponte a prueba» en las 37 vistas de cada uno, las fichas y la semilla de «la Paz de Westfalia», con Wikipedia real y con 429, con perfil y sin él. Las capturas están en `…/scratchpad/critica5/` y los scripts en `…/scratchpad/c5js/` (`movil.js`, `prueba.js`, `inter.js`, `col.js`, `semilla2.js`). No hay errores de consola.

## Los tres bloqueos de la pasada 4
- **B1, el centro a la vista en el móvil: arreglado.** Al entrar, el centro se ve en los 9 ejemplos y en todas las vistas: el 98 en y=563, Roma en y=475 y 1978 en y=415, dentro de la zona visible, que va de 183 a 639. No hay ningún rótulo montado ni pegado al borde.
- **B2, «Ponte a prueba»: arreglado.** En escritorio no se repite ningún hueco y todos quedan a la vista, también el centro (37 de 37 vistas). En el móvil se repite un rótulo como mucho dos veces (Constantinopla, Guernica y 1978), y los dos huecos son intercambiables: lo he comprobado en los tres.
- **B3, los rótulos del orden: arreglado en lo que se señaló.** La Amnistía, la reforma, el referéndum y las elecciones de 1977 van en «De dónde viene». Las monjas y lo de Madoz van en «Lo que vino después». «Antes aún» y «Más atrás» ya no salen, y Cavite y Santiago van debajo del Maine. Queda un resto (defecto 3).

## Las siete preguntas
1. **¿Se entiende en 5 segundos? Sí.**
2. **¿Nace algo que se mira y se toca? Sí con los ejemplos; no con lo que traes sin cuenta en el móvil** (N1).
3. **¿Las opciones son personales? Sí en los ejemplos.** La semilla de Westfalia sin perfil no trae ningún hilo. Con «Vivo en Madrid» trae uno, sobre «Las Meninas», que no tiene que ver con Westfalia. Con Wikipedia en 429 no trae ninguno. Es cosa de hilos y de la app, no de diseño.
4. **¿Queda un esquema espectacular, mejor que un chat? Sí, salvo la Causa de 1978 en escritorio** (N2).
5. **¿Distinto, sin parecer hecho con IA? Sí.** La excepción sigue siendo la Constelación (defecto 6).
6. **¿Funciona con cualquier cosa? Sí con los nueve ejemplos y con la cabecera de Westfalia:** «Un tema · La Paz de Westfalia», con mayúscula, y sin «se parece a» falso.
7. **¿Apetece dejarla abierta y volver? Sí.**

## Bloquean publicar en `mesa/v2/`
**N1 · Móvil: al traer algo sin cuenta, la semilla queda tapada.** Cómo reproducirlo: móvil → traer «la Paz de Westfalia».
- La pila de abajo ocupa de y=564 a y=844 (el 33 % de la pantalla) y tiene tres capas: «Para que crezca, entra», el hilo y la barra de traer.
- Tapa tres de los cinco huecos con nombre. «¿Quién lo cuenta…?» (y=552) queda cortado por la tarjeta. «¿Qué cambió…?» (y=647) asoma partido entre la tarjeta y el hilo. «¿Y después?» y «Lo que no se sabe» se transparentan bajo la barra y bajo «Otros ejemplos».
- Arreglo: en el móvil, los huecos de la semilla van en una columna que termina encima de la pila, o la pila deja el sitio que necesitan.

**N2 · Escritorio: la Causa de 1978 es una lista.** Cómo reproducirlo: 1978 → «Causa y efecto».
- «De dónde viene» junta 11 ideas en una sola columna (x=77, de y=206 a y=478), separadas de 23 a 42 px. En Mendizábal la separación es de 43 a 62 px y en el 98, de 49 a 111.
- A la derecha hay tres columnas con 1 o 2 ideas y unos 600 px de ancho vacío.
- En el móvil, la misma cadena sí sale partida en «Causa de la causa» y «Causa directa · El consenso».
- Arreglo: no juntar columnas cuando sobra ancho; mantener las profundidades, como en el móvil.

## Defectos que no bloquean, por gravedad
3. **Un resto de B3: «Lo que provocó · 1835».** Mendizábal, «Línea del tiempo» → «Ponte a prueba».
   - Ese hueco cae a la izquierda del centro (1836), en x≈295. Es «Miles de frailes en la calle», de 1835 a 1837: la idea solapa con el centro, pero el sufijo enseña el año de inicio.
   - La columna «Lo que provocó» de la Causa dice «1835–1837».
   - Arreglo: el sufijo da el año más cercano al centro o el tramo entero.
4. **Móvil, «Ponte a prueba» en el mapa de ideas: el año del hueco pisa su punto.** En el 98, «¿Cuál va aquí? · 1891» ocupa una caja de x=14 a x=224, pero el punto está en x=171–183: «· 1891» queda bajo el punto y sobre la espina. En el lado derecho, la caja llega a x=436 y el texto termina en x≈386, de 390 (pasa igual en 1978).
5. **La línea a medias del 98 en «Posturas» sigue igual**, a 154 px de Cavite. **La pestaña sigue llamándose «Posturas»** sin ejes.
6. **Constelación (98, 1978 y Mendizábal), igual que en la pasada 4:** hay líneas que cruzan fechas («3 jul 1898», «15 feb 1898», «1891-1898») y grupos sin nombre.
7. **Mapa de ideas en escritorio:** hay líneas que cruzan rótulos, 4 en Mendizábal, 3 en 1978, 2 en el 98 y 1 en Alejandría.
8. **Ficha en escritorio, igual:** mide 370x500 y tapa la pregunta del 98 en la Causa. Se desplaza por dentro (801 px de contenido frente a 498 visibles) y las fuentes quedan cortadas a media línea.
9. **«Ponte a prueba» en escritorio:** la fila de vistas sigue saltando 130 px, de y=652 a y=782. En el banco del móvil, las fichas siguen cortadas a la derecha.
10. **El 98 en la Causa.** «Causa directa» (1898) no toca la pregunta: entre las dos va «Lo que pasó» (1891–1898), que empieza antes. Además, en 1978 «Siete ponentes» (1977-1978) va encima de Atocha (enero de 1977) en escritorio y debajo de las elecciones en el móvil.
11. **Semilla en escritorio.** La línea de margen (x=70) atraviesa «DE DÓNDE VIENE» cuando el rótulo empieza en x=45. El papel rayado cruza el resumen y no casa con el cielo del visor.

## Veredicto
**Todavía no se publica en `mesa/v2/`.** B1, B2 y B3 están resueltos, y en escritorio y en el móvil los 92 estados de los ejemplos quedan limpios. Faltan dos arreglos pequeños: **N1**, la semilla del móvil tapada, que es lo primero que ve quien trae algo, y **N2**, la Causa de 1978 como lista, que es el ejemplo de temario que el fundador abrirá. Con los dos hechos, se publica. El defecto 3 conviene arreglarlo en la misma pasada.
