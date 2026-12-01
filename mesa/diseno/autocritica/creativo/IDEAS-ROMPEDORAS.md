# Tres ideas rompedoras para la primera visita

Director creativo, 1 de diciembre de 2026. Encargo urgente del fundador: nada de portadas con temas de ejemplo (eso es contenido), sino una **funcionalidad** que la persona use desde el primer segundo y que multiplique la solución.

**Aviso sobre mi propio trabajo.** Mi primera versión de hoy era una portada en la que un tema de ejemplo se montaba solo delante del usuario. Era justo lo que el fundador ha rechazado: contenido para mirar. La he descartado (queda en `descartada-demo.html`, con capturas `capturas/descartada-*`). Las tres ideas de abajo empiezan con un gesto del usuario, no con algo que miramos nosotros.

**Supuestos de coste** (los tiene que revisar finanzas): Sonnet 4.6 en Bedrock a 3 USD por millón de tokens de entrada y 15 USD por millón de salida; Haiku 4.5 a 1 y 5. Tavily gratuito, con unos 1.000 créditos al mes; el modo avanzado gasta 2 créditos por búsqueda y el básico 1. Bolsa total: 100 USD de AWS. **El cuello de botella real no es AWS, es Tavily**: con 1.000 créditos al mes salen unos 250 desmontajes en modo avanzado.

Las ordeno de más a menos rompedora.

---

## 1. «Desmonta esto»: pega lo que estás leyendo · la que elijo

**En una frase.** La portada es un solo campo con el titular «Pega aquí lo que estás leyendo». Pegas un enlace, un post, un párrafo o una captura, y en segundos ves cómo se desmonta en un tema tuyo: lo que dice, lo que no dice, quién lo ve distinto y lo que falta saber. Lo siguiente que pegues sobre ese asunto cae solo en su sitio.

**Los primeros 10 segundos.**
1. **Segundo 0.** Ves un titular de revista en gris, «Pega aquí lo que estás leyendo.», con el cursor verde parpadeando dentro: el titular es el campo. Debajo hay un molde vacío con cuatro apartados («Lo que dice», «Lo que no dice», «Quién lo ve distinto», «Lo que falta saber»). No hay párrafo explicativo ni botón de «Crear cuenta».
2. **Segundo 2.** En el móvil pulsas «Pegar lo que has copiado» (casi todo el mundo llega con algo en el portapapeles o con una pestaña abierta). En escritorio, Ctrl+V.
3. **Segundo 3.** El enlace se encoge a una línea monoespaciada y aparece el titular real de la noticia en Gloock, con medio, hora y número de palabras. «Desmontando · 4 afirmaciones».
4. **Segundos 4 a 8.** La entradilla se subraya frase a frase, y cada frase lleva su nota al margen: «dato · coincide con 2 fuentes», «opinión de una parte», «dato · la fuente oficial da otra cifra ≠». Cada frase subrayada **vuela a su apartado** y se convierte en pieza (la raya verde se traza: ya es tuya).
5. **Segundo 9.** Una línea une dos piezas: «contradice ≠». Aparece «no dice de dónde sale "casi la mitad"».
6. **Segundo 10.** Abajo, el *and also*: «Lisboa vivió una subida parecida entre 2015 y 2019. ¿Se parecen los dos casos?». Y la franja final: «Esto ya es un tema, y es tuyo. Lo próximo que leas de esto, pégalo aquí: caerá en su sitio».

**Por qué engancha.** La persona no tiene que saber qué preguntar, que es el bloqueo de cualquier herramienta de IA. Solo tiene que traer lo que ya está leyendo. La recompensa es inmediata y le afecta a ella: «ah, no era exactamente así». Y lo que se lleva no es una respuesta, sino una cosa suya que ha visto montarse.

**Por qué hace volver.** El gesto se repite sin esfuerzo: cada vez que lees algo, ya tienes un sitio donde llevarlo. Y cada vez que lo haces, el tema crece. La segunda pegada sobre el mismo asunto **no empieza de cero**: «Esto va con tu tema *El alquiler*. Es la voz que te faltaba». Al día siguiente: «Lo que pegaste ayer ha cambiado». El mismo gesto entra por «Compartir» en el móvil, por la extensión y por el bookmarklet, que ya existen: la portada se convierte en la bandeja de entrada de todo lo que lees.

**Por qué multiplica.** Cada enlace de internet pasa a ser una puerta de entrada. Además, un desmontaje se puede compartir: «Esta noticia, desmontada» es el formato natural para los grupos de WhatsApp cuando circula una noticia que da que hablar. Cada desmontaje compartido trae a otra persona con un enlace en la mano.

**Qué la hace única.**
- **ChatGPT o Perplexity** resumen un enlace si se lo pides, en un chat que se pierde. No te dicen por defecto lo que la noticia no dice ni quién lo ve distinto, y no lo acumulan en algo tuyo. Además tienden a darte la razón.
- **Google News** te da más noticias, no la anatomía de la que estás leyendo.
- **and also** te devuelve una estructura fija (dice, no dice, otras voces, falta) que es nuestra neutralidad hecha forma, y que **se suma** con cada cosa que pegas.

**Coste en IA por usuario nuevo.**
- El Worker baja el texto de la página o, si no puede, los metadatos og: coste 0.
- Una llamada a Sonnet con unos 7.000 tokens de entrada (el texto recortado más los resultados de 2 búsquedas) y unos 1.500 de salida: **unos 0,045 USD**. Con Haiku para extraer y Sonnet solo para contrastar, unos 0,02 USD.
- 2 búsquedas: 4 créditos de Tavily en avanzado o 2 en básico.
- Un usuario nuevo que desmonta 2 cosas cuesta unos **0,09 USD**. Con los 100 USD salen unos 1.100 usuarios nuevos solo con Sonnet, o 2.500 con Haiku+Sonnet.
- **Propuesta para finanzas:** un desmontaje sin cuenta por persona y un tope global de 10 desmontajes anónimos al día durante una prueba de 2 semanas (unos 7 USD y unos 560 créditos de Tavily en modo básico). Con cuenta, cada desmontaje gasta 1 de las 5 preguntas del día.

**Riesgo principal.**
- **Legal y de tono:** decir «lo que no dice» de un medio con nombre puede leerse como acusación, y los derechos de los editores de prensa limitan cuánto texto podemos reproducir. Mitigación: citar como mucho una frase por afirmación, enlazar siempre al original, nunca escribir «falso» ni «miente», solo «no dice» o «otra fuente da», y pasarlo antes por marca y por un asesor.
- **Técnico:** los muros de pago y X bloquean la descarga del texto. Mitigación: usar los metadatos og o pedir «pega el párrafo».

---

## 2. «¿Qué crees tú?»: tu idea, contrastada

**En una frase.** El campo no pide una pregunta, sino lo que tú crees («Creo que el alquiler sube por los pisos turísticos»), y and also monta un tema alrededor de tu idea: lo que la apoya, lo que la matiza, lo que la contradice y lo que nadie sabe todavía.

**Los primeros 10 segundos.**
1. Titular: «Escribe algo que creas.» Al lado, ejemplos que cambian solos con el formato «Creo que…».
2. Escribes una frase y la frase se queda arriba, en Gloock, entre comillas, firmada «tú».
3. Debajo se abren tres columnas que se van llenando a la vez («La apoya», «La matiza», «La contradice»), con fuentes en monoespaciada.
4. Un fiel tipográfico (no un medidor de verdad) se inclina pieza a pieza: «Por ahora: más matices que apoyos».
5. Al final: «Tu idea, con 7 fuentes. ¿La reescribes?». Puedes editar tu frase y verla cambiar.

**Por qué engancha.** Hablamos de ti, no de la actualidad. Que te lleven la contraria con educación y con fuentes pica mucho más que una respuesta: es identidad y curiosidad a la vez. Hace volver porque «tus ideas» se revisan cuando sale algo nuevo: «Lo que creías el lunes tiene un dato nuevo en contra».

**Qué la hace única.** Los chats de IA tienden a darte la razón. Esta función está diseñada para traerte la otra pieza. Es la neutralidad de and also convertida en funcionalidad, y no la tiene nadie.

**Coste.** 3 búsquedas (a favor, en contra y datos): 6 créditos de Tavily en avanzado. Sonnet con unos 10.000 tokens de entrada y 2.000 de salida: **unos 0,06 USD por idea**. Por usuario nuevo (1 o 2 ideas), entre 0,06 y 0,12 USD.

**Riesgo principal.** La neutralidad política. La gente escribirá sus ideas políticas más calientes y cualquier inclinación del fiel parecerá un veredicto. Exige reglas editoriales duras: nada de opiniones morales, solo afirmaciones comprobables, y «esto es una opinión, no se puede contrastar» cuando toque. Es la más rompedora en impacto, pero también la más peligrosa para la marca. La pruebo después de la 1, y solo con temas no partidistas.

---

## 3. «Tira del hilo»: la respuesta que se despliega con el dedo

**En una frase.** Preguntas o pegas algo y la respuesta no es un texto cerrado: cada concepto clave lleva un hilo que puedes tocar o arrastrar, y al tirar se despliega ahí mismo una pieza nueva colgada de la anterior. El tema crece como una rama, a gestos, sin escribir más.

**Los primeros 10 segundos.**
1. Escribes «aranceles» y sale una pieza corta en la que cinco palabras llevan un hilo verde que asoma por el margen.
2. Tocas «quién los paga» y la pieza se abre por debajo con una animación de pliegue de papel. Llega al instante porque ya venía generada.
3. Arrastras «China» hacia el apartado «Quién dice qué» y se coloca allí.
4. En 10 segundos has tirado de 3 hilos y tienes 4 piezas sin escribir una pregunta.
5. Un hilo que se cruza con otro de tus temas lleva la marca *and also*.

**Por qué engancha.** Respuesta inmediata a cada gesto, y curiosidad que se alimenta a sí misma: siempre hay otro hilo. Es componer con las manos. Hace volver porque los hilos sin tirar se quedan esperando, y son tuyos.

**Qué la hace única.** Con un chat hay que saber escribir la siguiente pregunta. Aquí basta con un gesto, y el resultado es una estructura, no una conversación que se pierde.

**Coste.** La primera llamada genera la pieza y 6 hilos con su mini respuesta (Sonnet, unos 4.000 tokens de entrada y 3.000 de salida, más 1 búsqueda): **unos 0,06 USD**. Cada nivel siguiente, en lote con Haiku: unos 0,01 USD. Por usuario nuevo, entre 0,08 y 0,12 USD. Es la más cara si engancha de verdad.

**Riesgo principal.** Que se convierta en un pozo tipo Wikipedia: consumir en vez de componer, y piezas superficiales porque vienen pregeneradas. También choca con el cupo de 5 preguntas: hay que decidir si tirar de un hilo cuenta como pregunta.

---

## Cuál elijo y por qué

**La 1, «Desmonta esto».** No es la más llamativa (lo es la 2), pero es la que multiplica:
- Usa algo que la persona ya tiene en la mano, un enlace, en vez de pedirle que piense una pregunta.
- Es el mismo gesto que la captura que ya hemos construido (extensión, «Compartir», bookmarklet), así que la portada y el bolsillo pasan a ser una sola cosa.
- Cada desmontaje se puede compartir, y eso trae a otra persona con un enlace en la mano.
- Lleva dentro la 2 (la voz que falta) y la 3 (el *and also* como hilo).

Está prototipada en `index.html` de esta carpeta. Las capturas son `capturas/desmonta-*`.
