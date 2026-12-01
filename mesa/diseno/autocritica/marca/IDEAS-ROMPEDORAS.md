# Tres ideas rompedoras para la primera visita

Director de marca · 1-12-2026 · Encargo urgente del fundador: nada de catálogo ni de temas de ejemplo. Queremos una **función** que la persona **haga** en el primer segundo, que la enganche y que luego cuente a otros.

**Punto de partida.** Hoy la primera visita es un lema enorme y un campo que pregunta «¿Qué quieres entender?». A una persona recién llegada eso le pide justo lo que no tiene: una pregunta. Lo que sí trae siempre es **algo que acaba de leer**. La marca ya lo dice: «ve algo que le interesa y se lo lleva». La primera visita tiene que empezar por ahí.

**Cuentas de coste** (estimación con los precios públicos de Bedrock: Sonnet 4.6 a unos 3/15 USD por millón de tokens de entrada/salida, Haiku 4.5 a unos 1/5):
- Una respuesta de Sonnet con búsqueda Tavily (unos 8.000 tokens de entrada y 1.500 de salida) cuesta **≈ 0,05 USD** y gasta 2 créditos de Tavily en modo avanzado.
- Una de Haiku sin búsqueda cuesta **≈ 0,005–0,01 USD**.
- Con 100 USD caben unas 2.000 respuestas de Sonnet con búsqueda. Si cada persona nueva cuesta 0,05 USD, el saco da para unas 2.000 personas. Por eso, en las tres ideas, lo que pueda servir a varias personas **se calcula una vez y se guarda en caché** (KV `PIEZAS`, con clave por URL o por noticia del día).
- **Tavily en plan gratuito** (unos 1.000 créditos al mes) es el cuello de botella real, por delante de AWS. Hay que decirlo a finanzas y tecnología.
- El gesto de la primera visita no debería gastar una de las 5 preguntas del día: es la puerta de entrada.

---

## 1. «Pásalo por and also»: lo que te ha llegado, con todo lo demás

**Qué hace, en una frase.** Pegas lo que te acaba de llegar (un enlace, un titular, un pantallazo o un texto reenviado por WhatsApp) y and also te devuelve **lo demás**: qué dice, qué no dice, quién lo cuenta de otra manera y qué no se sabe todavía, cada cosa con su fuente.

**Los primeros 10 segundos**
1. **0 s.** La portada no muestra el lema en grande. Muestra un solo campo enorme, en Newsreader cursiva: «Pega aquí lo último que te han mandado». Debajo, en mono: «un enlace, un titular, un mensaje reenviado».
2. **2 s.** Pega un enlace de El País, o el texto de un mensaje del grupo de la familia.
3. **3 s.** El titular aparece arriba en Gloock, sacado de los metadatos og (sin IA, coste cero), con su fuente en mono. Debajo se traza la raya verde y empieza el progreso en texto: «leyendo lo que dice · buscando quién más lo cuenta · boe.es, ree.es…».
4. **6–12 s.** El texto cae en cuatro bloques que reconocemos al instante: **Lo que dice**, **Lo que no dice**, **Quién lo cuenta distinto** (con ≠ y la fuente) y **Lo que no se sabe**. Si el contenido viene de un bulo conocido, aparece «Esto ya lo han desmentido» con su fuente.
5. **12 s.** Una sola acción: «Quédatelo →». Lo pegado se convierte en el **primer tema**, con sus apartados ya llenos. A partir de ahí, la persona ya está dentro del producto.

**Por qué engancha y hace volver**
- Parte de algo que la persona ya tiene en la mano, así que no hay página en blanco.
- Da la satisfacción inmediata de «ya sé más que quien me lo mandó», y eso se comparte: la persona reenvía «Tu noticia» al grupo.
- El tema queda vivo. Cuando hay novedades se avisa en «Tu edición» («Lo que pegaste el martes tiene 2 novedades»), y eso es motivo para volver.
- **El nombre se vuelve verbo**: «pásalo por and also». Esa es la frase que se cuenta.

**Qué la hace única**
- **ChatGPT y Perplexity** responden a lo que les preguntas. Aquí no hay que saber preguntar: la herramienta te enseña lo que no sabías que faltaba. Además, la respuesta no se queda en el chat: se convierte en un tema tuyo que sigue creciendo.
- **Google News** te da más titulares sobre lo mismo. Aquí recibes el desmontaje con el espectro de fuentes y «lo que no se sabe».
- **Es la marca hecha gesto.** And also significa literalmente «y además», y la función es exactamente eso.

**Coste por persona nueva.** Los metadatos og cuestan 0. Después, una llamada a Sonnet con búsqueda (≈ 0,05 USD y 2 créditos de Tavily). Con caché por URL normalizada, lo viral (lo que más se pega) se calcula una sola vez: si 30 personas pegan el mismo enlace, se paga una vez. Coste medio estimado: **0,02–0,05 USD por persona**, es decir, entre 2.000 y 5.000 personas nuevas con los 100 USD. Si se agotan los créditos, se sirve solo lo que hay en caché.

**Riesgos**
- **Latencia.** Si tarda más de 15 s, se pierde la magia. Para mitigarlo, los bloques aparecen a medida que llegan, el titular se ve al instante y el progreso es texto real.
- **Errores o alucinaciones** sobre noticias de última hora. Para mitigarlo: nada sin fuente, y «Lo que no se sabe» siempre visible.
- **Neutralidad** con contenido político caliente. Para mitigarlo: «Quién lo cuenta distinto» debe traer al menos dos posiciones, con la misma regla para todos los temas.
- **Derechos.** Del enlace solo usamos los metadatos y los fragmentos de búsqueda. Nunca guardamos el artículo entero.
- **Abuso**, con pegados masivos. Para mitigarlo: un pegado gratis sin cuenta por dispositivo y el captcha automático que ya existe.

---

## 2. «Tu primera raya»: leer con un lápiz que contesta

**Qué hace, en una frase.** Abres la noticia del día ya montada y, mientras la lees, haces una raya en el margen junto a la frase que no te crees o no entiendes. and also te contesta ahí mismo, al margen, con su fuente.

**Los primeros 10 segundos**
1. **0 s.** A pantalla completa aparece **una sola** noticia del día (no un catálogo): titular en Gloock y foto en blanco y negro. Debajo, la indicación: «Raya lo que no te creas».
2. **3 s.** La persona arrastra el dedo por el margen (o pulsa una frase) y la raya verde se traza en 180 ms. Es el gesto de marca y está en la mano del usuario desde el primer segundo.
3. **4–8 s.** Al margen aparece la nota: «Esto lo dice el Gobierno; ENTSO-E da otra cifra ≠», con su fuente.
4. **10 s.** Después de tres rayas aparece: «Tus tres rayas ya son un tema. Quédatelo →».

**Por qué engancha y hace volver.** Es táctil y es inmediato: se lee como en papel, pero el margen contesta. La noticia cambia cada día, así que hay un motivo diario para volver («la raya del día»). Además, a cada persona le enseña cómo es su forma de dudar.

**Qué la hace única.** Ningún chat te deja *subrayar para preguntar* sobre un texto editorial bien maquetado. Es el gesto del lector con lápiz, que es el signo de nuestra marca, y no un cuadro de texto.

**Coste.** La noticia del día se precalcula una vez para todo el mundo, con unas 10 preguntas probables ya contestadas (≈ 0,5 USD al día). Las rayas sobre frases ya previstas salen de la caché a coste cero; una raya nueva pasa por Haiku sin búsqueda (≈ 0,01 USD). Coste estimado: **menos de 0,02 USD por persona**. Es la idea más barata.

**Riesgos.** Elegir la noticia del día es una **decisión editorial** que pone a prueba la neutralidad cada día, y alguien tiene que hacerlo (o una regla). Además, la persona no trae nada suyo, así que el «esto es mío» llega más tarde. Si la noticia del día no le interesa, se va.

---

## 3. «Lo que une tu semana»: tres cosas que leíste y el hilo que no veías

**Qué hace, en una frase.** Pegas tres cosas que hayas leído o visto esta semana, de cualquier tema, y and also te dice qué tienen en común que tú no habías visto, con fuentes, y te propone un tema para tirar de ese hilo.

**Los primeros 10 segundos**
1. **0 s.** Se ven tres huecos en blanco: «Tres cosas que leíste esta semana». Valen enlaces, titulares o «un libro sobre los Austrias».
2. **5 s.** Al rellenarlas, cada una cae como recorte con su titular en Gloock (metadatos og, coste cero).
3. **6–10 s.** Se trazan tres rayas que convergen y aparece la frase puente, también en Gloock: «La subida del alquiler, el último disco de Rosalía y el libro de los Austrias se tocan en una idea: quién puede quedarse en el centro». Debajo, la pregunta puente y «Tíralo del hilo →».

**Por qué engancha y hace volver.** Es personal desde el primer segundo y sorprende. Además, es **muy compartible** («and also dice que mi semana va de esto»), con la imagen para redes ya diseñada. Puede repetirse cada semana como ritual («Tu semana», el domingo), y es la portada de «Entre tus temas» puesta al principio del recorrido.

**Qué la hace única.** Nadie más trabaja sobre *tu* mezcla de fuentes dispares. Google News va por temas, y ChatGPT necesita que tú sepas que hay algo que conectar.

**Coste.** Metadatos og a coste cero, más una llamada a Sonnet sin búsqueda para la frase puente (≈ 0,02 USD), más una búsqueda opcional para respaldar el puente con fuentes (≈ 0,05 USD). No se puede cachear, porque cada mezcla es única. Coste estimado: **0,03–0,07 USD por persona**, la más cara de las tres.

**Riesgos.** El «efecto horóscopo»: conexiones forzadas que suenan profundas y no lo son, lo que va contra el «siempre con fuentes». Pedir tres cosas son tres pasos, y mucha gente nueva no tiene tres a mano: es más rozamiento que en la idea 1. También hay riesgo de privacidad, porque lo que alguien lee dice mucho de esa persona. No se guarda nada sin cuenta.

---

## Cuál elegiría: la 1, «Pásalo por and also», con el gesto de la 2 dentro

- **Es la única de las tres que *es* la marca.** «And also» significa «y además», y la función le da al usuario exactamente eso. El nombre se vuelve verbo y la frase se cuenta sola.
- **Es el bucle real del producto** en 10 segundos (capturar, convertir en tema, ver el espectro, compartir «Tu noticia»), no una demostración aparte. Quien la usa ya está dentro.
- **Tiene el mejor coste a escala gracias a la caché por URL**: lo viral se paga una sola vez.
- **Le añadiría el gesto de la 2**: en el resultado, la persona traza su raya junto a los bloques que quiere quedarse, y eso es «Quédatelo». La raya de marca está en su mano desde el primer minuto.
- **La 3 la dejaría como ritual semanal** para quien ya tiene cuenta («Tu semana»), no como puerta de entrada.

**Qué hay que validar antes de construir**
- Una prueba de latencia real con 10 enlaces de hoy (objetivo: el primer bloque antes de 6 s).
- La valoración de finanzas sobre el tope por persona nueva y los créditos de Tavily.
- La aprobación del fundador para que el campo «Pega aquí lo último que te han mandado» sustituya al lema como protagonista de la primera visita. El lema pasaría a ser la firma y dejaría de ser el titular.
