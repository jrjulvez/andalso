# Tres ideas rompedoras para la primera visita

Del agente de paneles (lo visual, lo espacial, explorar relaciones, aprender). 1 de diciembre de 2026.

El punto de partida es que hoy la persona nueva llega a una portada que tiene que **leer**, y lo primero que puede **hacer** es escribir en un campo vacío. Eso es lo que hacen ChatGPT y Perplexity, y ellos lo hacen mejor y gratis. Lo nuestro que nadie más tiene son tres cosas: **relaciones a la vista** (qué explica qué, quién dice qué), **la composición como estudio** y **el bolsillo propio**. La primera visita tiene que meter a la persona dentro de una de ellas antes de que lea nada.

Para los costes tomo precios de Bedrock: Sonnet 4.6 a unos 3 USD por millón de tokens de entrada y 15 de salida, y Haiku 4.5 a 1 y 5. Una llamada con búsqueda (unos 6.000 tokens de entrada con lo que devuelve Tavily y 1.500 de salida) cuesta unos 0,04 USD en Sonnet y 0,01 en Haiku; Tavily avanzado añade 2 créditos de su plan gratuito. Con los 100 USD salen unas 2.500 llamadas de Sonnet con búsqueda o unas 10.000 de Haiku.

---

## 1. «Tira del hilo»: el mapa que crece mientras miras

**Qué hace.** La persona toca una noticia del día (o pega un enlace o una frase) y a su alrededor crece en vivo un mapa de 5 o 6 piezas con foto: por qué pasó, qué vino antes, quién lo dice, quién lo niega y qué no se sabe. Cada flecha dice por qué une lo que une, y basta tocar una rama para que se abra.

**Primeros 10 segundos**
1. Segundo 0: pantalla oscura de sala de proyección con un titular grande del día en el centro («La UE aprueba…»), pulsando con suavidad. Debajo, una sola línea: «Tira del hilo». Alrededor, tres titulares más pequeños que se pueden elegir en su lugar, o un campo para pegar lo tuyo.
2. Segundo 1: la persona lo toca o lo arrastra. El titular se convierte en pieza y salen cinco hilos vacíos con su etiqueta en cursiva: *por qué*, *antes*, *quién lo dice*, *quién lo niega*, *lo que no se sabe*.
3. Segundos 2 a 6: las piezas van llegando de una en una (en streaming, la primera antes de 2 s) y se colocan en su hilo con foto en blanco y negro y fuente.
4. Segundos 6 a 8: una de las flechas se ilumina: «Estas dos se contradicen». Es el momento «ajá»: ve una disputa que en un titular no se ve.
5. Segundos 8 a 10: «Quédate las que te sirvan»: la persona arrastra dos piezas a su bolsillo (o las toca dos veces) y ya ha compuesto su primer tema sin haber oído la palabra «tema». La rama *lo que no se sabe* queda en trama, invitando a tirar de ella.

**Por qué engancha y hace volver.** Recompensa inmediata y espacial: tocas y crece. Cada rama abierta es una curiosidad nueva, el mismo bucle que te lleva de un artículo a otro en Wikipedia pero con la estructura a la vista. Vuelves porque el hilo que dejaste en *lo que no se sabe* se actualiza («ha salido algo nuevo en tu hilo»), y porque la noticia del día cambia.

**Por qué es único.** ChatGPT y Perplexity te devuelven un párrafo; Google News, una lista. Aquí el resultado es un **mapa de relaciones con posturas y huecos** que además es tuyo y sigue creciendo. No es una respuesta, es un tema empezado.

**Coste por persona nueva.** El mapa inicial de las noticias del día se precalcula una vez al día para todos (unas 5 llamadas de Sonnet con búsqueda en total al día, unos 0,20 USD diarios y unos 6 USD al mes), así que el primer «ajá» sale **gratis por persona**. Cada rama que la persona abre es 1 llamada (mejor Haiku con búsqueda, unos 0,01 USD). Calculo unas 2 o 3 en la primera visita, entre 0,02 y 0,12 USD, dentro del cupo de 5 preguntas. Con lo pegado por la persona: 1 llamada de Sonnet con búsqueda (0,04 USD).

**Riesgo.** Que la IA invente una relación o una postura: cada pieza tiene que llevar su fuente y la relación su «porque», validados como ya hace `analizaTema`. Que tarde: hay que pedir las piezas en streaming y pintar los hilos vacíos al instante. Y el riesgo de neutralidad política al elegir las noticias del día, que se cubre con criterios publicados (por ejemplo, las más citadas en varias cabeceras).

---

## 2. «La cadena del día»: un reto de un minuto con la actualidad

**Qué hace.** Cada día, una noticia importante partida en 4 o 5 piezas desordenadas: la persona las pone en orden de causa a efecto y adivina quién dijo cada frase clave. Al terminar ve la cadena correcta, con fuentes, y el hueco que nadie ha aclarado todavía. Es el «Ponte a prueba» de este prototipo llevado a la portada.

**Primeros 10 segundos**
1. Segundo 0: «¿Sabes cómo pasó?». Cuatro tarjetas con foto, desordenadas, de la noticia del día. Nada que leer antes.
2. Segundos 1 a 5: la persona las arrastra (o las toca de dos en dos) para ordenarlas. Las tarjetas tienen peso, sombra y se recolocan con animación.
3. Segundo 6: «Comprobar». Las que están bien se encajan con su flecha y su «porque» y las mal colocadas se mueven solas a su sitio. Es el «ajá»: «no era así».
4. Segundos 7 a 9: una frase entre comillas y cuatro voces: «¿Quién lo dijo?». Al responder aparece si esa voz es parte implicada o independiente.
5. Segundo 10: «Lo que nadie ha aclarado todavía», con un solo botón: «Seguir este tema». Así nace el primer tema con la cadena ya montada.

**Por qué engancha y hace volver.** Es un ritual diario corto y con final, como el crucigrama del periódico, y trae el placer de comprobar si lo sabías. No lleva rachas, puntos ni medallas: lo que se acumula es tu **mapa de lo que sabes**, y la cadena de mañana enlaza con la de hoy cuando la historia sigue. Además se comparte bien como resultado sobrio, por ejemplo «Ordené la cadena del apagón a la primera» con 4 marcas, sin dar las respuestas.

**Por qué es único.** Ningún diario ni asistente te pone a prueba con la estructura de una noticia (causa, voces, huecos). Es aprender jugando sin infantilizar, y convierte informarse en algo que **haces**.

**Coste por persona nueva.** Prácticamente cero: 1 o 2 llamadas de Sonnet con búsqueda al día para todo el público (unos 0,08 USD diarios), revisadas a mano antes de publicarse. Por persona solo cuesta lo que pregunte después, y eso sale de su cupo.

**Riesgo.** Que se lea como un juego de preguntas de bar o como una gamificación barata, cuando el fundador rechaza lo infantil: el tono tiene que ser seco y de revista, sin colores ni celebraciones. Que una cadena tenga un error, con lo que los errores se ven mucho; por eso hace falta revisión humana diaria (unos 5 minutos). Y que nadie dé el paso de jugar a componer: el botón «Seguir este tema» tiene que ser lo más visible al terminar.

---

## 3. «Lo que une lo tuyo»: tres cosas sueltas, una relación que no veías

**Qué hace.** La persona suelta tres cosas que le interesan y no parecen tener que ver (un enlace de fútbol, una frase de Séneca, un tuit sobre vivienda) y el lienzo las coloca y dibuja **lo que las une**, que puede ser una idea, una causa común o una contradicción, con la pregunta que abriría un tema nuevo.

**Primeros 10 segundos**
1. Segundo 0: un lienzo con tres huecos con forma de pieza: «Suelta aquí tres cosas que te interesen. Lo que sea». Debajo, atajos: pegar, compartir desde el móvil o elegir entre 9 sugerencias variopintas (una frase, un deporte, un tema de filosofía, una noticia).
2. Segundos 1 a 4: la persona elige o pega tres. Cada una cae en su hueco como pieza con foto y fuente.
3. Segundos 4 a 7: las tres se atraen y se dibujan hilos entre ellas. Sobre el hilo más sorprendente aparece la relación en Gloock grande: «Las tres hablan de quién paga lo que no se ve».
4. Segundos 7 a 10: «¿Tirar de aquí?»: una pregunta concreta que une dos de las tres. Al tocarla nace el tema con las tres piezas ya relacionadas.

**Por qué engancha y hace volver.** Habla de **ti**: es el «and also» literal, que lo que te interesa está conectado. Es un momento de reconocimiento personal, no un dato. Vuelves porque cada cosa que guardas en el bolsillo puede encender una relación nueva con lo que ya tienes («tu pieza de hoy toca con tu tema de vivienda»), que es exactamente el bucle del producto: llevarse cosas al bolsillo y verlas crecer y relacionarse.

**Por qué es único.** ChatGPT responde a una pregunta y Perplexity a una búsqueda; ninguno trabaja **sobre tu propia colección** ni la pinta como relaciones. Es la idea de Are.na o de Obsidian pero sin tener que montar nada.

**Coste por persona nueva.** 1 llamada de Haiku sin búsqueda para encontrar la relación (unos 0,005 USD) más la lectura de metadatos og de los enlaces, que ya hace `/bolsillo` sin IA. Si la persona tira del hilo, 1 llamada con búsqueda de su cupo. Es la idea más barata.

**Riesgo.** Relaciones forzadas o de horóscopo («todo está conectado»): hay que dejar que la IA diga «no veo una relación real, pero estas dos sí se tocan» y mostrar siempre el porqué. El arranque en frío (la persona no tiene nada a mano), que se cubre con las sugerencias. Y que se quede en un truco simpático si no lleva a componer.

---

## Cuál elegiría

**La 1, «Tira del hilo», como primera visita, alimentada por la 2 como motivo para volver cada día.**

- «Tira del hilo» es la que mejor enseña lo que es and also en 10 segundos: tocas algo y ves su estructura (causas, voces, huecos) crecer en un espacio que puedes tocar y ampliar, y te lo quedas. Ataca de frente la «web plana»: lo primero es un gesto, no un texto. Es además la puerta natural a los paneles, que dejan de ser una pestaña escondida: el mapa del primer segundo **es** Conexiones.
- Precalcular los mapas de las noticias del día lo deja en un coste casi nulo por persona nueva, y el cupo de 5 preguntas solo se toca cuando la persona ya está enganchada tirando de ramas.
- «La cadena del día» sale casi gratis de los mismos datos precalculados (la cadena y las voces de esa noticia) y da el ritual diario. El prototipo «Ponte a prueba» de esta carpeta ya resuelve su interacción (ordenar arrastrando o tocando, quién lo dijo, el hueco como respuesta correcta).
- La 3 la dejaría para la segunda visita, cuando el bolsillo ya tenga cosas: es la que más «and also» tiene, pero necesita material de la persona.

Lo que haría falta: una tarea diaria (con un disparador programado o un `cron` del Worker) que elija de 3 a 5 noticias, llame una vez a Sonnet con búsqueda por noticia y guarde en KV un `mapaDelDia` con la forma de `analisis` de un tema (relaciones, cadena, actores, cuestiones, faltan). La portada lo pinta con el motor de Conexiones ya existente en modo «crecimiento» (aparición escalonada). Estimo de 5 a 7 días de trabajo para un primer prototipo navegable con datos reales.
