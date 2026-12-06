# Pasada 5 del escenario (tras la pasada 6): crítica del director creativo

06-12-2026. Solo crítica, sin tocar código. App en `localhost:8791/mesa/escenario/`, sin cuenta, `api.andalso.news` con 401, Wikipedia simulada (bien y con 429). Escritorio 1440x900 y móvil 390x844 táctil. Capturas en el scratchpad, `critica5/` (las `R*` son el recorrido final en el móvil).

## Veredicto: 7 de 7 con los ejemplos. Sin cuenta, solo si se trae algo que el motor conoce

1. **¿Se entiende en 5 segundos? Sí.** Lema y ejemplo vivo. En el móvil, a los 3 s, la línea pasa a «Visto como línea del tiempo…».
2. **¿Nace algo que se toca y tira? Sí.** La ficha de «Los cañones» trae fuentes, «Lo explica» y «Contradice». El hilo añade +3 «nuevo» en su año, con «+1 más abajo».
3. **¿Opciones personales? Sí.** «Estudias Derecho · ¿Qué ley tenían los cristianos de Estambul…?». Con Madrid: «Vives en Madrid · ¿Qué pasó en Madrid el 2 de mayo de 1808?».
4. **¿Esquema tuyo, espectacular? Sí.** El 98 ya va con las fechas: Cavite y Santiago caen debajo del Maine, en «Causa directa». Constelación con cinco huecos distintos.
5. **¿Distinto, sin parecer IA? Sí.**
6. **¿Funciona con cualquier cosa? Sí con cuenta, a medias sin ella.** Lo que bloquea está abajo.
7. **¿Apetece volver? Sí.** Al recargar se abre lo último que tocaste: «La última vez leíste «Muere Franco»», o «¿Te acuerdas? Repásalas (3 huecos)». El 98 guarda su «¿Te acuerdas?». En el móvil, colocar una pieza da «1 de 3».

**Mis cuatro retoques.** El 2 y el 3 están hechos. El 1 no: Constantinopla sigue ofreciendo «Mapa», porque 5 de 14 ideas con sitio supera el tercio por una, y sale «Sin lugar» con 9 ideas sobre el mar. Pido «más de un tercio» o un mínimo de 6. El 4 sigue pendiente: no hay prueba con IA real desde la pasada 5.

## Lo que bloquearía

**B1. Traer algo sin cuenta sigue sin dar hilos fuera del catálogo** (el punto 1 del encargo 18 solo se cumple en parte). Pasos en el móvil, sin cuenta: pulsar «¿dónde?» y elegir Madrid, escribir «La toma de Granada en 1492» y pulsar Traer. Sale la semilla con Wikipedia y cinco huecos, pero ningún hilo. Tampoco sale «Se parece a», que antes salía: la regla de 25 años lo quita con razón.

Probados 20 temas con `H.puertas`: 11 salen sin ningún hilo (Chernóbil, el muro de Berlín, el Quijote, Lepanto, la peste negra, la Segunda República, ¿existe Dios?…). Y uno sale mal: con «La Paz de Westfalia de 1648» propone «Vives en Madrid · ¿Qué pasa en la sala del Alcázar que Velázquez pintó en «Las Meninas»?». Eso es un hilo al azar, justo lo que el concepto prohíbe. Arreglo barato: un respaldo con el año (de lo traído o de Wikipedia) y el sitio de la persona. Es la propia frase del fundador: «¿Cómo afectó esto a España en el siglo XV?», o «¿Qué pasaba en Madrid en 1492?». Y que un ancla de ciudad no se use solo porque el año está cerca.

**B2 (menor, pero cae en el recorrido). El aviso se arrastra a otro tema.** Pasos en el móvil: tocar el primer hilo de Constantinopla y, antes de 7 s, pulsar «El desastre del 98» en «Otros ejemplos». El aviso «+3 · de tu pregunta «¿Quién defendía las murallas…?» +1 más abajo» tapa el centro del 98 y el Tratado de París (en escritorio también se arrastra, pero abajo). Arreglo: borrar el aviso al abrir otro tema (`aviso()` en `app.js` no se limpia al cambiar).

Detalles: en el 98, la reconcentración de Weyler (1896) queda a la derecha del Maine (1898). Lo permite la regla, porque los tramos se solapan, pero se lee hacia atrás. En el móvil, el aviso no sale abajo: flota a media pantalla, encima del esquema.

## Recorrido de 90 segundos para el fundador (móvil, sin cuenta)

1. **0–10 s.** Abre andalso.news: Constantinopla se pone sola en línea del tiempo, bajo el lema (P1).
2. **10–20 s.** Toca «Los cañones de Urbano»: ficha con fuentes, «Lo explica» y «Contradice». Ciérrala con × (P2).
3. **20–35 s.** Toca el hilo «¿Quién defendía las murallas…?»: tres ideas «nuevo» en su año. Espera a que se vaya el aviso (P2, P4).
4. **35–50 s.** Abajo, en «Otros ejemplos», toca «El desastre del 98»: causa y efecto, con el Maine, Cavite y Santiago en orden (P4, P5).
5. **50–70 s.** Recarga: vuelve a Constantinopla con «¿Te acuerdas? Repásalas (3 huecos)». Coloca una pieza y sale «1 de 3» (P7).
6. **70–90 s.** Toca el título si está plegado, luego «¿dónde?» y elige Madrid. Trae «la Guerra de Independencia de 1808»: «Vives en Madrid · ¿Qué pasó en Madrid el 2 de mayo de 1808?» (P3, P6).

Hasta que esté B1, que no pegue otro tema sin cuenta: con Granada o Chernóbil la semilla se queda sin nada que tocar.
