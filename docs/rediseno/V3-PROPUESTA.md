# and also 3.0 · propuesta (08-12-2026, tarde)

Escrita después de que el fundador probara en su iPhone el rediseño de la carcasa (sw v69). Sus palabras, tal cual:

- «No resuelve bien el ir construyendo y relacionando. Parece que ver el gráfico es el paso final. No sientes que te llene de instrumentos para seguir investigando y relacionando.»
- «No está lo de crear un tema cuando ya has llegado a un punto y quieres verlo.»
- «Tampoco veo imágenes y el rediseño no lo he notado.»
- «Esperaba una versión 3.0 adaptada a los 509 $ que me he gastado estos días.»
- «El desplazamiento por los gráficos falla. No te apetece seguir usándolo: tiene que ser algo tan potente y que resuelva tan bien que te apetezca seguir siempre usándolo.»
- «En el móvil no funciona bien moverte por el gráfico. Se mueve para todos lados y se hace grande y pequeño.»

## Diagnóstico honesto

Lo que se hizo el 08-12 por la tarde (cabecera, barra, ficha como hoja) arregla el marco, pero **no cambia la experiencia**: el tema sigue siendo un gráfico que se mira. La app tiene las piezas para construir (unir dos ideas dibujando, «Pon lo tuyo», «Ampliar: hazla tema», hilos, huecos de «Ponte a prueba», el motor de componer con sus cuatro guardas, la ruta `/redacta` del Worker), pero están escondidas o a medio cablear. Nadie las descubre, y por eso el gráfico parece el final.

## Lo que ya se ha arreglado hoy (sw v70)

- **Moverse por el gráfico en el móvil**: el dedo recorre en un solo sentido (vertical, salvo que el esquema sea más ancho que la pantalla), no se escapa del esquema, sigue con inercia al soltar, y dos dedos ya no cambian el tamaño. El primer gesto ya no hace saltar la cámara (se replegaba la explicación y el lienzo cambiaba de tamaño).
- **El móvil ya no abre en constelación**: entra en el mapa de ideas, que sí agrupa. La constelación sin ejes no se ofrece en el móvil; «Posturas» con ejes se puede elegir.
- **La parte de abajo en el móvil**, más compacta.

## La 3.0: el tema es una mesa de trabajo, no un póster

Principio: **cada cosa que ves te ofrece el siguiente paso**. El gráfico no es la meta: es la mesa donde se trabaja.

1. **Instrumentos en cada idea.** Al tocar una idea, una barra corta encima de ella, no una ficha que lo tapa todo: «Pregunta sobre esto», «Relaciónala con…», «Lo contrario», «Pon lo tuyo» y «Hazla tema». La ficha larga queda para leer.
2. **Relacionar como gesto principal.** «Relaciónala con…» pide tocar otra idea y la IA explica qué tienen que ver. Lo que explica nace como una idea nueva sobre la línea que las une, con su fuente. En el móvil, sin arrastrar: tocar y tocar.
3. **Los huecos, a la vista.** Lo que falta se dibuja en el propio gráfico como círculos punteados: «No se sabe todavía…», «Falta la otra postura», «¿Y qué pasó después?». Tocar uno lo investiga. Es la invitación permanente a seguir.
4. **«Hazlo tema» cuando llegas a un punto.** Un botón siempre a mano: «Ya lo tengo: compónmelo». Toma lo que has construido (lo tuyo, lo que relacionaste y lo que preguntaste), lo ordena con el motor de componer (`motor/componer.js`, ruta `/redacta`) y te devuelve tu pieza: un tema nuevo con título, resumen y fuentes, que se queda en «Tu mundo» y se puede compartir.
5. **Imágenes de verdad.** Foto de Commons (lugares y objetos, nunca personas, con crédito) en la ficha y en miniatura en las ideas que la tienen, en todas las vistas, no solo en el Esquema. Y «Ilustrar esta idea» a la vista cuando no hay foto.
6. **Lo nuevo brilla y se recuerda.** Cada paso deja rastro: lo que nació hace un momento brilla, y «Tu recorrido» enseña qué preguntaste y qué cambió.
7. **Gráficos que se recorren solos.** En el escritorio, el trackpad desplaza y la rueda acerca, como hoy. En el móvil, scroll vertical natural y «Ver todo» con un botón.

## Orden propuesto (cada paso se publica solo y se prueba en el iPhone)

| Paso | Qué | Por qué primero |
|---|---|---|
| A | Instrumentos en cada idea (1) y relacionar tocando (2) | Es lo que convierte el gráfico en una mesa |
| B | Huecos a la vista (3) | Da siempre un siguiente paso |
| C | «Hazlo tema» (4) | Cierra el ciclo: de explorar a tener algo tuyo |
| D | Imágenes (5) y lo nuevo que brilla (6) | Lo hace apetecible |

Cada paso, con el visto bueno del fundador en su iPhone antes del siguiente. La vara es la de `docs/equipo/CONCEPTO.md`: que apetezca seguir usándolo.
