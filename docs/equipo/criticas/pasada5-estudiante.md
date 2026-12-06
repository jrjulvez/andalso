# Pasada 5 · Lucía, 2.º de Bachillerato, Madrid (PAU de Historia de España)

> 06-12-2026, sobre `888d8f0` (después de la pasada 6). `mesa/escenario/` en local (puerto 8793), `api.andalso.news` en 401 (sin IA, sin cuenta). Móvil 390x844 táctil y escritorio 1440x900, deviceScaleFactor 1. Una pasada con es.wikipedia.org simulado contestando y otra con 429. Capturas: `/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/critica5/` (`m-`/`e-`, `ok`/`429`, `v-` = la vuelta, `otra-` = otros temas).

## Las siete preguntas

1. **¿Lo entiendo en 5 segundos? Sí.** Bachillerato y Madrid son dos toques, y los hilos cambian delante de mí.
2. **¿Pego algo y nace algo que se toca? Sí.** «la Guerra de Independencia de 1808» trae el resumen de Wikipedia, cinco huecos con nombre y tres hilos míos: «Vives en Madrid · ¿Qué pasó en Madrid el 2 de mayo de 1808?», Bayona y los afrancesados. Con el 429 me dice «Wikipedia no contesta ahora. Lo intento otra vez en unos segundos» y lo vuelve a intentar a los 20 s. Para tirar de un hilo hay que entrar (5 preguntas gratis). Ahora sí me haría la cuenta.
3. **¿Las opciones son mías? Sí, en lo que está preparado.** En 1978: «Vives en Madrid · ¿Qué pasó fuera del Congreso la noche del 23-F?». En Cádiz: «¿Por qué la Plaza Mayor de Madrid se llamó plaza de la Constitución?». Fuera de eso, no (lo explico abajo).
4. **¿Me queda un esquema mío que se ve de forma espectacular? Sí, también en el móvil.** Medí las tres vistas del 98, Mendizábal y 1978: ninguna idea pisa a otra. La nota verde no la he vuelto a probar.
5. **¿Es distinta y no parece hecha con IA? Sí**, menos los hilos de plantilla del punto 1 de abajo.
6. **¿Funciona con cualquier cosa? No.** 1808 y 1812 funcionan. El Sexenio y la fotosíntesis no dan ni un hilo. La Segunda República, Primo de Rivera y la Gloriosa dan uno solo, y sin sentido.
7. **¿La dejaría abierta y volvería? Sí.** Tiro de un hilo en el 98, abro 1978, leo «La matanza de Atocha» y recargo. Se abre 1978 con «La última vez leíste «La matanza de Atocha»», y el 98 conserva «¿Te acuerdas? Repásalas (3 huecos)» con sus tres piezas.

## Lo que ya está bien

Cádiz 1812 ya no «se parece» a 1978. En el 98, Cavite y Santiago van con el Maine. Después de tirar del hilo de Madoz, los comunales van a «Lo que vino después» y «Casi el doble de dinero» va al margen. La Amnistía de 1977 va a «De dónde viene». El subtítulo cambia con la vista. En el móvil, «Ponte a prueba» desde la constelación deja el centro arriba y el banco abajo, y los huecos tienen rótulos distintos.

## Lo que sigue fallando (pasos exactos)

1. **Hilos de plantilla fuera de lo preparado (bloqueo).** Elige Bachillerato y Madrid, escribe «la Segunda República» y pulsa Traer. Sale un solo hilo: «Vives en España · ¿Qué significaba la Segunda República en la España de la República?». Con «el golpe de Primo de Rivera en 1923» sale «…en la España de Primo de Rivera?». Con «la Revolución Gloriosa de 1868» y Wikipedia en 429 sale «¿Cómo llegó la noticia de la Revolución Gloriosa de 1868 a la España isabelina?», y la Gloriosa pasó aquí. Además dice «Vives en España» aunque he puesto Madrid. Sale de la plantilla `acercar/pais` de `motor/hilos.js:939`. Son temas del examen, y esto parece hecho con IA.
2. **1978, «Lo que provocó»: Las Cortes la aprueban (31 oct 1978) y el referéndum del 6 de diciembre.** La Constitución no provoca su propia aprobación. En «Ponte a prueba» (escritorio, constelación) me obliga a poner «Las Cortes la aprueban» en el hueco «Lo que provocó». En los datos (`docs/contenido/constitucion-1978.json`) el papel es `provoco`.
3. **El 98, en causa y efecto: «Lo que pasó 1891–1898»** (Weyler, 1896, y «Hasta la última peseta», 1891) va pegado a la pregunta, después de «Causa directa 1898» (el Maine, Cavite y Santiago). Si leo la cadena, las fechas van hacia atrás.
4. **1978 en el móvil, causa y efecto:** las cabeceras van «El origen 1975–1976» → «Lo más lejano 1976–1977» → «Antes de eso» → «Causa de la causa». «Lo más lejano» no es lo más lejano (`esquema.js`, `antesN` con cinco columnas).
5. Detalle: en «Ponte a prueba» de 1978 en el móvil, dos huecos «De dónde viene · 1976» se pisan, y el segundo se corta en el borde.

## ¿Se puede enseñar al fundador?

**Sí, pero antes hay que quitar la plantilla del punto 1** (o no mostrar ningún hilo cuando no hay ancla). Con los ejemplos, 1808 y Cádiz, la app ya enseña y me engancha. Pero si el fundador escribe «la Segunda República» delante de alguien, verá «en la España de la República». Los puntos 2 a 4 son pequeños y no impiden enseñarla, pero el 2 enseña mal y conviene corregirlo pronto.
