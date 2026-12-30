# Traspaso: cómo seguir el trabajo del equipo de and also

Última actualización: 05-12-2026, 09:55 UTC (cuenta principal).

Este archivo es la memoria compartida del trabajo. Lo usan dos cuentas de Claude del fundador, que se turnan cuando una se queda sin créditos. **Ninguna sesión ve lo que la otra no haya subido.** Todo lo que importa está en esta rama, `claude/fervent-noether-6hsn5l`.

## 30-12-2026 (cierre) · Teatro de sombras: un solo mundo, sin cortes (LÉEME PRIMERO)

- **El fundador rechaza las láminas animadas**: «hay fallos gordos, como cuando sube las escaleras o cuando se ríen de él. No funciona cuando hay diferentes escenarios para explicar. Hay que buscar otra salida». Causa: una foto recortada no anda ni se ríe, y cinco imágenes son cinco mundos. Los vídeos generados quedan aparcados (coste, y no arreglan lo de fondo).
- **Prueba nueva, `laboratorio/sombras/`** (26 s, de «Un día, uno se suelta» a «ciego», voz de Juanjo): un único decorado (la montaña cortada: cueva, escalera y campo) y una cámara que sigue al personaje sin un solo corte.
  - `mundo.py`: decorado procedural con luz de fuego y de sol por separado. `cuerpo.js`: personajes con esqueleto (paso por huellas y cinemática inversa, mandíbula articulada, caballo, jarrón, pájaro). `escena.js`: poses, recorrido y cámara. `pinta.js`: composición, canto de luz, hierba, rótulos y acabado con `motor.js`. `pasos.py`: pisadas.
  - Todo es código: sin imágenes generadas, sin coste y sin problemas de moderación.
- **Fidelidad**: los presos de Platón no pueden girar la cabeza; ríen mirando a la pared.
- **Regla que se propone**: cada tema es UN mundo y la explicación es un recorrido por él. La luz y el color ponen el tono.
- **Respuesta del fundador (30-12, 22:39): «No me gusta».** Descartado como estilo. Lo que sí le gustó fue el acabado de las imágenes de barro («es otro nivel»); lo que falla es el movimiento hecho a mano. No fabricar otro estilo a ciegas: probar un plano de vídeo generado (con su «sí») o partir de un vídeo que él adjunte como referencia. Defecto conocido: al pasar por delante de los que mueven las figuras, las siluetas se juntan. La risa no suena.

## 30-12-2026 (noche) · La caverna entera: láminas que se mueven y un tono por tema

- **Problema del fundador**: «Me preocupa el dinamismo. El consecutivo de imágenes, sin ser vídeo». Resuelto sin pagar vídeo generado: `laboratorio/caverna/`.
- **Cómo**: de cada imagen se saca su profundidad (MiDaS), se recorta cada figura (MobileSAM + pymatting), se rellena lo que tapaba (LaMa) y se amplía x3 (Real-ESRGAN). Las sombras se guardan como «cuánto oscurecen la pared». El motor (`motor.js`, WebGL) monta la escena con cámara dentro del espacio, figuras articuladas por puntos (a 12 poses por segundo, como animación fotograma a fotograma), fuego y agua que fluyen, polvo, resplandor y barridos. La cámara nunca enseña el canto de la imagen (`encaja`).
- **Orden**: `prepara.py` → `corta.py` → `corta2.py` → `capas.py` (Torch 2.8: las versiones nuevas ya no abren LaMa) → `r.js` → `son.py voz.mp3`. Los modelos se bajan de GitHub. Las imágenes y la voz no están en el repo. Coordenadas y recortes puestos a mano por imagen: falta automatizarlo para meterlo en «Versión director».
- **La voz manda en el tiempo**: los planos se escriben una vez y `tiempos.json` los estira al ritmo de otra voz, palabra a palabra.
- **Decisión del fundador: un tono por tema** (voz, color, tiempo que hace y música). La caverna y la guerra, graves y rojizas; Kundera, con color. Para lo oscuro eligió la voz «Juanjo Relatos» de ElevenLabs; «Danny» queda como propuesta para lo luminoso.
- **Nombre**: repite que ya no es ERA ni and also. Propuestas sobre la mesa: Trasluz, Hilván, Lumbre. Solo se ha hecho una búsqueda web superficial; faltan dominio y marca.
- **Mezcla con la voz de Juanjo**: hecha y entregada (los rótulos van a menos de 0,1 s de la voz; no se ha comprobado de oído).
- **Crítica del fundador**: «Falta un poco de cohesión. Al ser imágenes no queda tan bien como las historias». Propuesta: generar solo las cuatro uniones entre escenas con Kling 2.5 Turbo (imagen de salida y de llegada; 2.121 créditos, 0,77 USD, 5 s cada una). Dos caben en los créditos gratis de diciembre y las otras dos desde el 02-01-2027. **Falta su «sí» antes de lanzarlas.**

## 30-12-2026 · Un acompañamiento para pensar, con versión director

- **Lo que ha dicho:** el reel en 3D «no está a la altura», «no se acerca ni a las mediocres de Instagram». Exige detalle y «boom»: «la representación gráfica no puede ser un acompañamiento de la palabra». Y corrige el rumbo: **no es un compositor de reels**. Es traerte un tema o un enlace, construir, relacionar, preguntar, tener tu esquema, leer un libro con apuntes; y luego, en «versión director», elegir fichas, duración y detalle y que se monte. Sirve para estudiar, para entender y para compartir en familia. «Hay que conseguir que esto sea tu acompañamiento».
- **Ya no es andalso ni ERA.** Nombre pendiente; propuestas en el chat, sin comprobar dominio ni marca.
- **Hecho en «Fichas»: Versión director.** Se pide con palabras propias, se elige duración (30 s, 1 min, 2 min), para qué (contarlo, entenderlo, estudiarlo), todo seguido o por partes, y las fichas en orden. Primero sale el **guion**, que él corrige; solo después se dibuja, con sus frases exactas. Cada montaje se guarda en el tema (`monta`) y se puede cambiar. En `ia.js`: `director` y `monta`. Probado con IA simulada; con la real, sin probar.
- **Decisión gráfica, con cifras:** el 3D hecho a mano tiene techo. Vídeo generado: de 2,2 a 5,1 USD por plano (30 a 60 por reel), descartado. **Imagen generada: 0,07 USD**, y nuestro motor la mueve (`laboratorio/cine/`: profundidad, fuego, sombras, rayos de luz, nieve, faros que se apagan, cámara; sonido propio). Un vídeo de 12 planos saldría por unos 0,85 USD. Prueba enviada: la caverna de Platón y Moscú 1941, 30 s.
- **Límites vistos:** el generador rechazó una figura del dictador; no se ha insistido. Las imágenes son escenificaciones, no documentos: hay que rotularlo en temas de historia y actualidad. Las imágenes no están en el repo.
- **Error cazado:** la primera caverna era bonita y estaba mal: fuego y figuras delante de los presos, que así los verían. En Platón están detrás. Hay una segunda imagen, de perfil y correcta. Regla: antes de animar una imagen, comprobar que lo que enseña es verdad; pedir el orden de las cosas en la escena, no solo el ambiente.
- **Falta:** su visto bueno al nivel; la caverna correcta en grande, que tiene que adjuntar él; unir imagen, mapas exactos y voz en un solo montaje; quién paga las imágenes.

## 30-12-2026 · Nueva base: el vídeo que puedes defender

- **Decisión del fundador:** «investigas un tema de verdad y de ahí sale un vídeo que puedes defender. No cambia lo que hemos construido; cambia para quién es. Esta es la base de lo que somos». El público pasa a ser quien hace vídeos.
- **Hay que cambiar el nombre.** Pendiente: propuestas hechas en el chat; ningún dominio ni marca comprobados.
- **Nivel que pide:** «como los mejores de Instagram» y «con valor añadido». El valor añadido: cada cifra con su fuente en pantalla y un texto para publicar con las fuentes y lo que se discute.
- **Mercado (30-12-2026):** muy lleno en lo básico. AutoShorts, InVideo, Golpo (historia con mapas), NotebookLM. En español ya se venden carpetas para Claude Code que hacen reels con ElevenLabs (crearvideoviral, ViralReelz, tusreelsvirales) por 7 a 99 euros. YouTube cierra canales de vídeo en cadena. El hueco: rigor, tesis propia y el tema entero detrás.
- **Prueba hecha (`laboratorio/reel/`):** reel de 54 s sobre la guerra en 3D con three.js, dibujado fotograma a fotograma en Chromium sin tarjeta gráfica (1,1 s por fotograma, 30 min en total). Un plano por frase, `voz.js` con el tiempo de cada palabra, `mezcla.py` con efectos propios. Necesita `npm i three @fontsource/archivo-black` y playwright. `guion.js` lleva el texto hablado.
- **Voz elegida por él:** «Danny Your Storyteller», de ElevenLabs (`wnKyx1zkUEUnfURKiuaP`, modelo `eleven_v4`), con su cuenta conectada (10.000 créditos gratis al mes; este vídeo gastó unos 1.700 entre voz y música). El espacio de trabajo no puede descargar de elevenlabsusercontent.com: el fundador baja los audios y los adjunta.
- **Falta:** que él diga si está a la altura, enseñárselo a cinco personas, el nombre, y llevarlo a «Fichas» para que salga solo de un tema. Hoy cada plano está hecho a mano.

## 30-12-2026 · Un vídeo tiene que explicar, no enumerar

- **Su crítica,** ante el primer gráfico de un tema de historia hecho por la IA real: «no profundiza nada, no sirve de nada, no explica, no amplía, no resuelve». Tenía razón: eran siete titulares con un icono al lado.
- **Por qué pasó:** a la IA solo le llegaba el resumen del tema, no sus fichas; el único ejemplo era una metáfora filosófica; y el motor no sabía pintar territorio, cantidades ni causas.
- **La regla nueva:** cada vídeo contesta a una **pregunta** con una **tesis**, y cada paso da una razón, una prueba o una consecuencia. Si quitando el dibujo no se pierde nada, el dibujo sobra. Las metáforas valen para ideas; para historia, economía, ciencia o deporte mandan mapa, cantidades y cadena.
- **Motor (`mapa.js`, `paises.js`, `guion.js`):** un paso puede ser `mapa` (países por código ISO, flechas, puntos, encuadre que se mueve), `barras` a escala que se comparan de un paso a otro, `lista` (cadena de causas o fechas) u objetos, como antes. Para la Segunda Guerra Mundial en Europa hay `frente: [fecha, fecha]`, que mueve el frente día a día; las líneas son aproximadas, hechas a mano, y el mapa lo dice. Países de Natural Earth (dominio público).
- **Se toca:** al parar un vídeo con frente sale «Mueve la guerra», una barra de fechas con lo que pasó en cada una; si pregunta, la fecha que está mirando va con la pregunta. `ve` en un paso enlaza con la ficha que lo cuenta. Al final, «Píntalo de otra manera», con deshacer.
- **La vara:** `historia.js` (`GUIONES.historia`), hecho a mano; va de ejemplo en las instrucciones de la IA. `ia.js` pide pregunta y tesis antes de pintar, y `material()` le da el tema entero.
- **Probado** con Playwright, móvil y ordenador, con IA simulada y con datos mal escritos a propósito; el MP4 sale y se lee. **Sin probar:** qué pinta la IA real con las instrucciones nuevas. Es lo primero que hay que mirar en el próximo gráfico que pida.

## 30-12-2026 · Vídeos de los que se tira, y que se mandan

- **Qué le funciona:** los vídeos explicativos, sobre todo los de «La insoportable levedad del ser» y los de fútbol. Volvió a abrirlos él solo.
- **Su crítica:** «es muy cerrado. Te crea el vídeo y no te deja interactuar». Quiere construir sobre ellos, ampliar lo que interese y abrir líneas nuevas.
- **Hecho (`sala.js`):** se para en cualquier frase con «Tirar de aquí». Cada frase trae una o dos preguntas (`lineas.js`; en los de la IA, `abre` en cada paso). Lo que se pide sale como **línea**: otro vídeo de 4 o 5 pasos que cuelga de esa frase y, a la vez, una ficha del tema (`rama: {v, d, q}`). De una línea sale otra. Al volver a pasar por la frase, el vídeo la ofrece. Si corrige, la IA cambia ese momento, con deshacer (solo en los vídeos hechos con guion).
- **Compartir (`exporta.js`):** «Mandárselo a alguien» saca un MP4 vertical de 1080 × 1920, con portada y sin sonido, dibujado en el propio navegador (WebCodecs y mp4-muxer, licencia MIT). Sin servidor y sin coste. Las frases tienen que entenderse sin haber estado en la conversación.
- **La IA real ya ha montado un tema entero** pedido por él (historia, 18 fichas con fechas y cifras).
- **Probado** con Playwright, móvil y ordenador, IA simulada; el MP4 se abre y se lee entero. **Sin probar:** líneas con la IA real y guardar o compartir desde un iPhone real.
- **Falta:** compartir la versión que se puede tocar. Hoy pide cuenta de Claude; lo natural es que viva en la web.

## 30-12-2026 · Bloqueo, y salida: que lo use él

- **Qué pasó:** «estamos en una situación de bloqueo». Se le habían puesto delante demasiadas decisiones de arquitectura seguidas. La discusión de app, web y quién paga la IA queda **aparcada** hasta saber si le engancha a él.
- **Ahora:** quiere empezar a usarlo. Se queda en el artefacto «Fichas», con su Claude. Hay un cuarto tema, un libro que está leyendo (archivo privado, solo en el artefacto).
- **Nuevo en el motor:** un tema puede ser un libro en lectura (`PARTES_LEE` y `lee: 1`). La persona marca por qué parte va, recibe una pregunta y la IA recibe la orden de no contar nada de lo que viene. Se guarda en `k-<tema>`.
- **Una sola prueba:** si vuelve a abrirlo sin que se lo recuerden. No añadir funciones por iniciativa propia: arreglar lo que le chirríe.
- **Ojo:** al hablar con él de ese libro, no destripar la trama ni enlazar páginas que la resuman.

## 30-12-2026 · Fase 2: motor y estructura

- **Decisión suya:** la IA no la vamos a pagar nosotros; cada persona conecta su cuenta. «Por eso igual lo mejor es una app».
- **Comprobado el 30-12-2026:**
  - **ChatGPT:** desde el 29-09-2026 existe «Sign in with ChatGPT» con uso del plan (Plus y Pro) en apps de terceros. Abierto a proyectos de código abierto y a los personales que corren en local; las apps de pago o alojadas en un servidor van a lista de espera. La documentación no confirma que valga en una app de iPhone. https://developers.openai.com/cookbook/articles/sign-in-with-chatgpt
  - **Apple (iOS 27):** el modelo del dispositivo y el de Private Cloud Compute no cuestan nada al desarrollador con menos de 2 millones de descargas; límite diario por persona; iPhone 15 Pro o posterior; hay que pedir permiso a Apple. https://developer.apple.com/videos/play/wwdc2026/319/
  - **Claude:** Anthropic no permite a terceros el inicio de sesión de claude.ai. Vías: clave propia o conector (MCP).
- **Condición suya (00:14):** no puede depender de que la gente tenga ChatGPT. Cree además que cada vez se harán más cosas dentro de las IA, «o de alguna manera diferente a como se hace ahora, más interconectado».
- **Propuesta corregida, sin aprobar:** el centro es la bitácora (fichas en un formato abierto y reglas del motor), no una pantalla ni una IA concreta. Sin ninguna IA: leer temas ya hechos, guardar, componer. Con IA: la del dispositivo, la cuenta que se conecte o, con cualquiera, mandar la petición a su app de IA y traer la respuesta con Compartir. Pendiente de que él diga si acepta que sin IA no se pueda ampliar.
- **Propuesta anterior:** app con las fichas, motor por pasos con la IA intercambiable, todo guardado en el dispositivo y sin servidor propio de IA. Claude se queda como taller de pruebas. Primer paso: la misma petición con ChatGPT y con Apple, para comparar la calidad.

## 30-12-2026 · Las fichas son la base; las redes, no

- **Estado (30-12-2026, 00:07):** «hay que mejorarlo, pero de momento lo vamos a dejar así». En pausa por decisión suya. No ha dicho aún qué mejoraría: preguntárselo antes de tocar nada.
- **Decisión suya:** «las redes neuronales no me convencen, o al menos no del todo. Las fichas resolvían mucho mejor y estéticamente eran más claras y potentes. Nos apalancamos en ellas y vemos cómo escalar».
- **Qué se ha hecho:** `laboratorio/fichas/`, en el mismo artefacto que tenía «El plano» (https://claude.ai/artifact/3beL6n1FUX6DyTP6Wt59nV), que ahora se titula «Fichas». «Dentro» sigue aparte, sin tocar. `laboratorio/plano/` queda descartado.
- **Cómo escalan sin meter unas dentro de otras:** (1) un tema es una **mesa** de fichas a color, todo a la vista; (2) una idea y sus escenas son una **fila** que se pasa de lado, y «Ampliar» añade fichas a la fila; (3) las uniones van al pie de cada ficha, con su porqué; (4) se **apartan** hasta seis, se ven juntas y de ahí sale otra ficha: su idea, una tabla que las compara, un resumen o un vídeo. La ficha nueva recuerda de cuáles sale (`de`).
- **La rigidez:** una ficha puede ser texto, cifras, fechas, tabla, puntos, un dibujo del campo o una frase suya (`forma` en `formas.js`; la IA también las elige). Por eso cada mesa sale distinta según el tema.
- **Lo suyo se distingue:** fondo oscuro y letra amarilla, «Lo dices tú».
- **Probado** con Playwright e IA simulada, móvil y ordenador, incluido guardar y recuperar. **Sin probar:** la IA real en «Ampliar», «Compáralas», «Resúmelas», «Hazme un vídeo» y tema nuevo, y un iPhone real (pasar fichas de lado con el dedo).

## 29-12-2026 · «Estamos siendo muy poco flexibles»

- **Su crítica a «El plano»:** se habían unido dos temas suyos que no tienen nada que ver, sin que lo pidiera. No tiene sentido.
- **Regla:** un tema no se cruza con otro si él no lo pide. Solo quedan las uniones entre temas que constan en las propias obras. La IA ya no recibe los demás temas salvo que él los nombre al escribir, y el código descarta las uniones que se los salten. «Unir con otra» sigue libre: ahí decide él.
- **Regla:** ninguna plantilla para todos los temas. Las instrucciones pedían siempre 5 cosas, o de 4 a 6 ideas con 3 escenas, y todo contado como una novela. Ahora la cantidad y la forma las marca el tema.
- **Lo que sigue rígido y está sin resolver:** todos los temas se ven igual (círculos en columnas), sea un libro, una plantilla de fútbol o una guerra. Está pendiente de que él diga por dónde lo nota más.

## 29-12-2026 · «El plano»: todo a la vista, sin fichas dentro de fichas

- **Su crítica a «Dentro»:** entrar de una ficha en otra «puede complicar la relación y la navegación», además de la complejidad para analizar un tema. Es verdad: «Dentro» es un árbol y las relaciones van de lado a lado. Dijo «rehazlo y lo vemos».
- **Qué se ha hecho:** `laboratorio/plano/`, artefacto privado https://claude.ai/artifact/3beL6n1FUX6DyTP6Wt59nV (slug `1508920c-5139-4743-8a19-d5fd2c12119e`). Todos los temas en un solo plano. Al tocar una cosa no se entra en ella: se acercan las que se unen a ella, cada una con su porqué, y se lee su texto entero. «Dentro» sigue igual, para comparar.
- **Las líneas dicen quién lo dice:** continua, consta; discontinua, es una lectura o lo propone la IA; amarilla, lo dice él.
- **Nuevo:** «Unir con otra». Se tocan dos cosas y se escribe qué las une. Sin una frase propia no se guarda; «Dame una pista» devuelve solo una pregunta.
- **Se mantiene:** Ampliar (brotan 5 cosas alrededor), Píntamelo, preguntar o discutir, tema nuevo, quitar con deshacer.
- **La IA de verdad ya pinta:** en «Dentro» le hizo un gráfico de 45 segundos sobre Nietzsche con «Píntamelo», y salió bien. Se ha copiado a «El plano», junto a las tres piezas que ya tenía.
- **Datos:** las piezas están en `contenido.js`, `nietzsche.js` y `relaciones.js` (los porqués y las uniones). No cambiar el orden de los hijos: los identificadores salen de la posición. Sus temas personales van en un archivo aparte que solo está en el artefacto (se puede leer con `read_file`), nunca en este repositorio.
- **Probado** con Playwright e IA simulada, móvil y ordenador. **Sin probar:** «Ampliar», «Dame una pista» y tema nuevo con la IA real, y un iPhone real.
- **Lo siguiente, si le convence:** apartar dos o tres piezas para compararlas y sacar de ahí esquema, resumen o vídeo; corregir el vídeo hablando.

## 29-12-2026 · «Es el mejor concepto hasta ahora»: ampliar y pintar

- **Reacción a «Dentro»:** «es muy bueno», «es el mejor concepto hasta ahora». **«Dentro» es la base a partir de ahora.** Pide poder ampliar un tema (una explicación filosófica de Nietzsche), funcionar «de forma neuronal» y más gráficos dinámicos como los de los vídeos.
- **La IA de verdad funciona:** en su primera visita entró hasta el tercer nivel y «Más dentro» le escribió tres piezas buenas, guardadas en la base de datos. Falta ver con la IA real «Ampliar» y «Píntamelo».
- **Ampliar:** cualquier punto se convierte en un tema entero dentro de él (`mundo: 1`, 5 puertas con 3 escenas). Si se escribe algo abajo antes de pulsarlo, es el enfoque. La IA recibe la lista de sitios que ya existen y puede devolver uniones (`va: id`), que salen como círculos con flecha. Al saltar por una, el botón de arriba vuelve al sitio de partida.
- **Píntamelo:** la IA escribe un **guion** en JSON (pasos con frase, fondo, suelo y objetos) y `guion.js` lo anima: si un objeto conserva su `i`, el motor hace la transición, y si cambia de dibujo, se transforma. No se ejecuta código escrito por la IA. Se corrigen solos los colores que no contrastan y lo que se sale.
- **Nietzsche, a fondo** (`nietzsche.js`): escrito a mano, 70 piezas y cuatro gráficos hechos con ese mismo formato de guion, para comprobar que da el nivel.
- **Dibujos:** `dibujos.js` pasa a unos 75 objetos de dos colores.
- **No cambiar el orden de los hijos** en `contenido.js` ni `nietzsche.js`: los identificadores salen de la posición y lo guardado cuelga de ellos. Lo nuevo, al final.
- **Probado** con Playwright e IA simulada, móvil y ordenador. **Sin probar:** calidad de los guiones de la IA real y un iPhone real.

## 29-12-2026 · MVP «Dentro»: acercarse es entrar

- **Qué pidió:** un MVP muy básico para ver si se le ha entendido. Su crítica, que dice recurrente: la red «funcionaba a nivel visual pero luego estaba vacío de contenido»; imaginaba «que al hacer zoom podías ampliar y ver más cosas».
- **Qué se ha hecho:** `laboratorio/dentro/`, artefacto privado https://claude.ai/artifact/GTc9ffm8v4aubRvYeymVGy (slug `7d30145b-a07d-48d5-b10e-3b9c1de2d04e`). Un solo tema escrito en cuatro niveles (86 cosas, unas 2.800 palabras). Todo es un círculo con su texto y más círculos dentro. Sin fichas ni paneles.
- **Gestos:** tocar, pellizcar o rueda para entrar; al revés para salir; arrastrar para pasar a lo de al lado. Al soltar, se coloca solo.
- **No se acaba:** donde no hay nada escrito, «Más dentro» lo escribe el Claude de quien mira. La barra de abajo pregunta o discute: si tiene razón, el texto de ese sitio cambia (con deshacer); si no, se lo explica dentro. En «Tus temas» se escribe un tema nuevo y se monta entero.
- **Archivos:** `contenido.js` (el tema), `dentro.js` (motor y guardado), `dibujos.js` (unos 40 dibujos con dos colores), y los vídeos de `laboratorio/levedad/`.
- **Regla que queda:** no enseñar un nivel que no tenga contenido escrito.
- **Probado** con Playwright e IA simulada en móvil y ordenador. **Sin probar:** la IA de verdad dentro y un iPhone real.
- **Lo siguiente:** ver hasta dónde entra él y dónde se para. «Mi red» queda en pausa.

## 29-12-2026 · Un tema hecho conversando

- **Qué pasó:** el fundador abrió un tema de fútbol en el chat, sin anunciarlo como tema. Empezó con un enlace y una duda pequeña; la pregunta grande apareció en medio.
- **Qué se aprende:** (1) discute y corrige, y esas correcciones son las que más hacen avanzar el tema; (2) el dibujo se rehízo dos veces con lo que él decía, así que tiene que ser algo vivo que cambia al hablar, no un resultado final; (3) una condición suya («si pasa esto, se queda; si no, se va») se convirtió en dos versiones del mismo dibujo; (4) mensajes de una frase, respuestas cortas con postura.
- **Fallo a evitar:** la IA dio por buena una alineación sin comprobar un cambio de posición ya conocido. Antes de dibujar el estado de algo, comprobarlo.
- **Hipótesis para la fase 1, sin aprobar:** el chat lleva el tema y el dibujo se actualiza solo a medida que se habla.

## 28-12-2026 · «Poder ver todo lo que he construido»

- **Qué pidió:** novelas recomendadas; entrar en un libro que tiene sin leer con caminos y preguntas; unirlo a otro tema suyo; y ver todo lo construido y ampliar «esa red neuronal». «Tenemos que seguir yendo por pasos».
- **Qué se ha hecho:** «Mi red» (`laboratorio/red/`), artefacto privado https://claude.ai/artifact/7SEeHnW1c2ArJTGi1sRJt5 (slug `341cd57e-4c57-48ec-93e6-24a62d04f996`). Lienzo con lo que ya ha recorrido (relleno) y lo que se le ofrece (punteado). Cada unión lleva su porqué. Tocar una cosa la acerca; «Abrir más caminos» y «Pregunta algo sobre esto» usan el Claude de quien mira (`sample`, con búsqueda web). Las ideas ponen su vídeo de 45 segundos dentro de la misma página.
- **Lectura sin destripar:** la ficha del libro tiene «Voy por la parte…» con una pregunta por parte, y esa parte viaja en cada petición a la IA para que no cuente lo que viene.
- **Datos:** un documento por cosa en `data/users/<uid>` (`n-<id>`) y `lectura`. La base está en `datos.js`.
- **Probado:** Playwright en móvil y ordenador con una IA simulada: abrir, ampliar, preguntar, fallo, guardar y recargar, vídeo, pellizco. **Sin probar:** la IA de verdad dentro del artefacto y un iPhone real.
- **Lo siguiente:** ver cómo la usa él. Si la usa, es la candidata a pantalla de la fase 1. El segundo libro es la prueba de que el recorrido del tema 2 se repite.

## 27-12-2026 · «Esta es la app que quiero»

- Tras ver los cinco vídeos: «Es la hostia lo que has hecho… es lo que quería. […] me interesa mucho la filosofía, pero a través de libros como La insoportable levedad del ser. No quiero leer a Nietzsche explicando sus ideas, sino la narrativa de una novela que me atrape. Para eso te necesito. Esta es la app que quiero. Algo que me permita hacer esto».
- **La app, en una frase (propuesta, sin aprobar):** entras por una historia que te atrapa y sales entendiendo las ideas que lleva dentro.
- **El recorrido, sacado de lo que hizo él:** una novela y una pregunta; las ideas contadas con sus escenas; tirar por un personaje; relacionarlo con otra capa (el sexo, la política, otro tema suyo); el dibujo de 45 segundos; todo guardado en la bitácora.
- **La pieza difícil:** los dibujos. Los hizo Claude a mano, con revisión. Falta demostrar que salen igual de bien con otro libro y, después, dentro de una app sin nadie revisándolos.
- **Siguiente paso propuesto:** repetir el recorrido con un segundo libro que elija él y apuntar qué se reutiliza (objetos, movimientos, estructura). Con eso se diseña la pantalla de la fase 1.
- **Límites que ya cumple y hay que mantener:** se cuentan las escenas con palabras propias, sin copiar pasajes ni imágenes de películas, y los personajes son objetos.

## 27-12-2026 · «Es brutal»: la representación que buscaba

- En la fase 0 (el chat es su widget) trabajó un tema suyo de principio a fin: pregunta, ideas con ejemplos, relación entre ellas y, **al final**, pidió que se lo pintaran en 45 segundos. Dijo: «Es brutal […] la representación es lo que quería».
- Pidió añadir la explicación filosófica y un vídeo por idea. Hecho: `laboratorio/levedad/`, artefacto privado «Levedad y peso», https://claude.ai/artifact/8TtHKpXF86N7ANS44TSfnH (cinco animaciones de 45 segundos).
- **Por qué funciona, y se repite en cada tema:** cada persona o idea es un objeto (maleta, bombín, punto); el movimiento explica la idea (el peso hunde el suelo, lo ligero flota); una frase cada vez; colores planos; se puede parar y saltar; y llega **cuando ya se ha entendido el tema**, no al empezar.
- Cómo está hecho: cada vídeo es una función del tiempo, `pinta(t)`, con sus frases en `DICE`; los objetos comunes están en `comun.js` y la sala, en `sala.js`. Para uno nuevo basta otro archivo con `VIDEOS.push`.
- Sin probar en un iPhone real. Los vídeos nuevos aún no tienen su valoración.

## 27-12-2026 · «No entiendo muy bien si lo estás enfocando bien»

- El fundador da otra oportunidad, pero duda del enfoque. «La otra punta» apenas se usó: el ejemplo, una puerta y nada suyo guardado (puede que intentara algo y fallara: un intento fallido no deja rastro).
- **Diagnóstico:** la idea de la fase 0 vale; el método, no. Seis prototipos seguidos con contenido elegido por la IA. El valor está en que lo de hoy se toque con lo que trajiste hace semanas, y eso no lo enseña ninguna demostración.
- El globo coloca las cosas en un mapa, pero no explica qué las une. Las puertas, sin nada tuyo detrás, son preguntas sugeridas como las de cualquier chat.
- **Propuesta (sin aprobar):** una semana sin construir pantallas. Él trae cosas reales al chat y se trabajan ahí. Se sigue solo si vuelve por su cuenta y alguna unión le sirve; si no, se para.

- **Lo que decide él (27-12):** «creamos aquí en Claude mi propio widget. Me ves trabajando en ello y aprendes. De momento es un chat y vamos construyendo. Esto va a ser fase 0».
- **Cómo se hace:** él trabaja con sus cosas en el chat y Claude observa los gestos que repite. Una pieza del widget solo nace de un gesto que él ya ha hecho varias veces. No se publica ningún widget todavía (se empezó un borrador y se tiró al aclararlo él).
- Lo que traiga es personal: se queda en el chat, no en este repositorio público. Aquí solo se anotan gestos y decisiones de producto.

## 24-12-2026 · «La otra punta»: fase 0 aprobada y primer artefacto

- La prueba del cuaderno en el chat (una pregunta, una respuesta, la siguiente) no le valió: «lo estás haciendo de forma lineal […] es un mundo». De la guerra se salta a con quién se casó Hitler, dónde está enterrado, qué habría pasado si, o a la playa de los Alemanes.
- **Fase 0 aprobada («es tal cual»):** traes algo o preguntas como hablas; se abren puertas de todo tipo; tocas la que te tira; todo se guarda en tu bitácora con su fuente y crece como una red; cuando quieras, «píntamelo» o «maquétamelo». Simple para empezar.
- Pidió «un artefacto simple pero tan profundo que parezca que llegamos a la otra punta del planeta». Hecho: `laboratorio/mundos/`, artefacto privado «La otra punta», https://claude.ai/artifact/KVCCJdVLC1sU7CC9cwxMsU
- **Cómo es:** un globo que vuela al sitio de cada cosa. `datos.js` trae un viaje de ejemplo ya comprobado (19 cosas, 39 puertas enlazadas y 66 que abre la IA de quien mira). `globo.js` es la cámara; `app.js`, lo demás. Vistas: Dónde, Cuándo, Qué lo une y la que pida con sus palabras.
- **Cómo se cuenta y se comprueba:** la IA responde al momento y después busca fuentes; si algo estaba mal lo corrige y lo dice, y si no encuentra fuente también lo dice. Las noticias y los enlaces se buscan antes de contestar.
- **Probado** en Playwright con IA simulada (móvil y escritorio, sin errores). **Sin probar:** la IA real dentro del artefacto y un iPhone real.
- Dato que conviene no perder: el origen nazi del nombre de la playa de los Alemanes es la versión popular; otra lo atribuye a los promotores alemanes de los años sesenta. Se cuentan las dos.

## 24-12-2026 · Fase 0: definir

- El fundador, tras ver la versión de una idea y un botón: «¿Tú crees que sirve para algo? Esto tiene que ser como tu diario de bitácora. Donde te llevas todo. Y luego lo investigas. Buscas tus fuentes, preguntas y desarrollas. […] Vamos a empezar por fases. Fase 0 define».
- **El fallo de fondo de todos los prototipos (mundo, camino, torre, tablero, «Lo que sabes»):** la IA era la autora y él, el lector. En una bitácora el autor es él.
- **No se construye nada hasta que apruebe la definición.** Todo lo anterior queda aparcado; `motor/tema.js` puede servir por debajo más adelante.
- **Definición propuesta (sin aprobar):**
  - Un cuaderno donde te llevas lo que te llama la atención y lo investigas hasta que es tuyo.
  - La unidad es la **entrada**: una cosa, con su fecha, de dónde viene y tu nota. Se guarda tal cual. El tema nace después, al juntar entradas.
  - Cuatro gestos: llevártelo, investigarlo, desarrollarlo, volver.
  - Tú decides qué entra, qué fuentes se quedan y qué se escribe. Claude busca, contesta, contrasta y avisa; no añade nada sin tu sí ni escribe conclusiones por ti.
- **Fases:** 1, llevártelo; 2, investigar; 3, desarrollar; 4, relacionar, representar, compartir y estudiar. Cada una empieza solo si él usa de verdad la anterior.
- **Su caso para poner a prueba la definición:** «ponte en la situación de ser un estudiante. Tienes que estudiar la Segunda Guerra Mundial y empiezas con una pregunta, ¿cuándo y cómo empezó? Y tienes que saber todo construyéndolo».
- **Lo que ese caso corrige (propuesto, sin aprobar):**
  - También se empieza con una pregunta, no solo llevándose algo.
  - Primero contestas tú; Claude confirma, da la fuente y señala el hueco. No da la lección.
  - Algo es tuyo cuando lo has escrito con tus palabras.
  - Falta un quinto gesto: ver qué te falta. Los huecos salen como preguntas, no como texto. El temario pone el límite.
  - Al abrir, ni días ni temas: donde lo dejaste.
- **A resolver en la fase 1:** cómo llevarse algo desde «Compartir» en el iPhone. Un artefacto de Claude no lo recibe. Ya existen la ruta `/bolsillo`, la extensión y el `share_target` de Android.

## 24-12-2026 · «Me he abrumado»: una idea y un botón

- El fundador entró en «Lo que sabes» y dijo: «Es súper engorroso… he entrado y me he abrumado». Se le había enseñado todo a la vez.
- **Regla desde ahora: la profundidad no se enseña en la puerta.** Una pantalla, una idea, un botón. Lo demás aparece solo si se pide.
- **Cambio** (mismo artefacto): abre con una sola frase del tema. Un botón: «¿Por qué?» → «¿Y qué hay en contra?» → «Siguiente». Un «+» para traer algo; al volver se ve solo lo que ha cambiado. La vista entera (pilotes, tiempo, preguntas) queda en el menú, «Verlo entero».
- Cada frase tiene que entenderse sola y lleva elegidos el hecho que mejor la explica y el que más la pone en duda (`porque`, `contra`).
- **Comprobado** con IA simulada. **Sin comprobar:** la IA real y el iPhone real.

## 24-12-2026 · «Lo que sabes»: la pantalla que sale del motor

- El fundador, tras leer la prueba de las 40 cosas: «Crea ahora el artefacto con esto a ver cómo sale. Algo novedoso y que escale».
- **Lo nuevo:** `laboratorio/tema/`, artefacto privado «Lo que sabes» (slug `57802153-e8d4-44cf-a4e5-6635f951638c`). No se publica en andalso.news. `tema.js` es un enlace a `motor/tema.js`; `datos.js` se genera con `herramientas/tema/datos.cjs`. **La pantalla no decide nada:** la seguridad, lo viejo y lo que choca salen del motor.
  - Arriba, la conclusión del tema en 1 a 5 frases. Cada frase se abre hasta sus preguntas, sus hechos a favor y en contra y sus fuentes. El subrayado dice cuánto se sostiene.
  - Debajo, los cimientos: un pilote por pregunta y un bloque por hecho. Con más de 18 preguntas, cada pilote pasa a ser un grupo.
  - Una barra de tiempo rehace el tema en cualquier momento («cómo ha cambiado de opinión»).
  - En cada pregunta: «¿Y tú qué piensas?» (lo contrasta con lo que hay), «Qué la tumbaría» con «Buscarlo ahora», y «¿Y si no fuera verdad?» en cada hecho.
  - Traer algo son dos llamadas a su Claude: digerir (con búsqueda; si el motor rechaza algo, se corrige una vez) y reescribir solo lo que quedó viejo.
- **Escala:** un tema es una lista de sucesos, y cada suceso, un documento. A la IA va el índice de preguntas y solo los 50 hechos que vienen al caso. Con 500 cosas de prueba, mover el tiempo tarda 2 ms y la petición ocupa unos 11.000 caracteres.
- **Motor ampliado:** `rehace`, `sinEl`, `contraste`, grupos, postura y frases. 15 comprobaciones.
- **Comprobado** con IA simulada en móvil y ordenador simulados. **Sin comprobar:** cómo digiere la IA de verdad (el riesgo principal) y el iPhone real.
- **Siguiente:** que traiga cosas suyas y mirar si la digestión es buena. Si no lo es, trabajar la digestión, no la pantalla.

## 24-12-2026 · Primera prueba de los cimientos: 40 cosas reales

- El fundador dijo a la propuesta de cimientos: «Falta mucho más pero empieza por ahí». Aún no ha dicho qué falta.
- **Hecho:** `motor/tema.js` (hecho, pregunta, respuesta, síntesis; lo que se mueve deja «por revisar» todo lo que se apoyaba en ello; seguridad calculada por orígenes independientes), con 11 comprobaciones en `herramientas/tema/tema.test.cjs`.
- **Prueba:** 40 cosas reales sobre la IA hasta 2030 (`herramientas/tema/ia2030.cjs`), resultado con 5, 20 y 40 en `docs/banco/tema-ia2030.md`. 14 preguntas, 11 respuestas rehechas, 5 cosas que no cuadran y siguen abiertas.
- **Lo que no demuestra** está en `docs/MOTOR.md`, «Los cimientos». Lo más importante: la digestión la hizo Claude en la sesión, no la IA de la app; y con 40 cosas ya hay 11 preguntas arriba, así que falta agruparlas.
- **Siguiente, si el fundador lo ve bien:** que digiera la IA de verdad y comparar con esta; después, agrupar preguntas y meter la postura de la persona. Sigue sin haber pantallas.

## 24-12-2026 · Los cimientos: un tema no es un montón de piezas

- Sobre «Tu tablero», el fundador dijo: «Te has centrado en la representación más que en la profundidad de la construcción. Un tema no escalaría así. Eso es la superficie. […] No construyes con cimientos». **Tiene razón.** El tablero queda aparcado: no pulirlo ni añadirle nada.
- **Por qué no escala:** cada pieza es un título y unas 55 palabras; con cada petición se manda a la IA el nivel entero del tablero; al traer algo no se revisa lo que ya había. Con 200 piezas hay 200 tarjetas, no más comprensión.
- **Ya estaba escrito y nos lo saltamos.** `docs/MOTOR.md` (02-12): «Los escenarios añadieron dibujos sin motor debajo. Por eso no aguantaban». El orden acordado era separar, investigar, relacionar, construir y, al final, representar. `motor/separar.js` y `motor/memoria.js` existen y se midieron el 03-12; después se volvió a los dibujos. El mundo, el camino, la torre y el tablero repiten ese error.
- **Propuesta (sin aprobar):** añadir al motor lo que le falta por encima de los hechos.
  1. **Hecho:** uno solo aunque lo digan diez fuentes, con su estado y su historia (ya existe en parte).
  2. **Pregunta:** lo que el tema intenta resolver. Los hechos cuelgan de preguntas, a favor o en contra.
  3. **Respuesta de hoy:** lo que se sostiene ahora, con qué seguridad, qué la tumbaría y qué se pensaba antes.
  4. **Tema:** cuando una pregunta engorda, pasa a ser un tema propio y sube solo su respuesta.
  - **Traer algo es digerirlo:** repite, actualiza, contradice, abre una pregunta o no aporta. Se devuelve qué ha cambiado.
- **Prueba propuesta, sin pantallas:** meter unas 40 cosas reales de «la IA hasta 2030» y leer el estado del tema con 5, 20 y 40. Tiene que saber más, no ocupar más.
- **No dibujar nada hasta que esa prueba convenza al fundador.**

## 24-12-2026 · El tablero: el sitio donde sueltas una pieza dice qué la une

- Sobre las uniones en texto, el fundador aclaró que quiere el conjunto: «juntar piezas, lo del corcho, escalar un tema, construir tu mapa mental, investigar, relacionar y que te lo represente gráficamente como tu cabeza lo entiende, de manera dinámica y adaptada». Y pidió «un artefacto vistoso».
- **Lo nuevo:** `laboratorio/tablero/`, artefacto privado «Tu tablero» (slug `4732df69-8547-475a-a3ac-ef4823e273b9`). No se publica en andalso.news. El camino y la torre siguen aparcados.
  - **El gesto es el gráfico:** se arrastra una pieza hasta otra. Encima, lleva a ella; debajo, sale de ella; a la izquierda, se parecen; a la derecha, chocan; en el centro, va dentro. Cada unión se dibuja distinta (cinta, puntadas, grieta) y lleva una frase.
  - **Escala:** cada pieza es otro tablero por dentro (se entra acercando con dos dedos). «Mirarlo todo desde aquí» reordena alrededor de una pieza.
  - **IA (la de su cuenta):** traer algo, preguntar desde una pieza, proponer la frase y «Búscame una unión que no haya visto». Se le pasan las uniones hechas por la persona para que imite su manera de juntar.
  - **Estudiantes:** «Repasar» borra las frases y hay que decirlas de memoria.
  - Empieza con el ejemplo de la IA hasta 2030 (piezas escritas por Claude, datos comprobados el 24-12) y se puede empezar uno vacío.
- **Aspecto:** fotos de Commons a dos tonos (vino y rosa claro), Sofia Sans Extra Condensed. Nombre sin decidir: la página no lleva marca.
- **Comprobado** con IA simulada en móvil y ordenador simulados: arrastre táctil, pellizco para entrar y salir, guardado, tablero vacío. **Sin comprobar:** la IA real y el iPhone real.
- **Siguiente:** que lo use con cosas suyas. Lo que hay que mirar es si las uniones sorprenden.

## 24-12-2026 · Refundación: la unidad es la unión, no la pieza

- **Repaso del historial**, a petición del fundador («te estás perdiendo en algo»). En todo lo que le gustó (componer conversando, el tablero que une recortes, el bolsillo, la mesa Edición v2, las fotos reales, la escena del cajero) el material era suyo y crecía al juntarlo. El camino y la torre los había escrito casi enteros Claude y él solo los recorría: quedan aparcados.
- Confirmó ese resumen («sí es eso»), pero pide **una refundación**: algo nuevo, rompedor, adictivo y que escale, sobre la misma idea de fondo. Pidió que se le explique antes de construir.
- **Propuesta (sin aprobar todavía):** dejas algo y te devuelve lo que lo une con otra cosa tuya, en una frase que no estaba en ninguna de las dos. Si convence, se sueldan. Regla única: dos cosas y lo que las une; sirve también para unir uniones. Fotos grandes que se tocan, con la frase en la costura; sin nodos, cajas ni muñecos.
- **Estudiantes:** valoración, misma idea. Cambian tres cosas (temario, fecha, respuestas correctas). Para repasar se borran las costuras y las explica el estudiante. No es otro producto. Se propone probar primero con ellos.
- **Riesgo principal:** guardar y enlazar ya existe (Recall, Fabric, Gemini Notebook, antes NotebookLM). Si las uniones son obvias, no hay producto.
- **Nombre:** el fundador duda de «and also» y descartó «ERA». Se decide más adelante; no gastar trabajo en marca ni atar la mecánica al nombre.
- **Primera prueba, solo en texto:** uniones entre temas que él ya había traído (cajero, Roma, lo cuántico, la IA), con datos comprobados. **No construir nada hasta que una le sorprenda.**

## 23-12-2026 · La torre: un solo dibujo que se construye

- Sobre el camino, el fundador dijo: «no es mala idea los dibujos pero es que no aportan y están planos. no construyen nada». Cada paso empezaba un dibujo nuevo y tiraba el anterior. Pidió explorar esta vía «porque no lo tengo claro»: es una exploración, no una decisión.
- **Lo nuevo:** `laboratorio/torre/`, artefacto privado aparte («La torre de la IA»). El camino sigue en el otro artefacto. No usa IA: es solo una escena y una cuenta.
  - Una sola escena que cada paso cambia: levantas la torre, la enchufas, descubres el hoyo de 4,6 billones, eliges a quién crees y quitas los puntales. Se cae o aguanta según la cuenta.
  - **La cuenta** (en `pasos.js`, y explicada en la página): PIB mundial de 128 billones; Acemoglu, 1 % en diez años; Goldman, 1,5 puntos al año. Con Acemoglu no se recupera para 2030 ni quedándose con todo; para 2035 haría falta el 65 %, más que lo que hoy no va a sueldos (46 %). Con Goldman basta el 16 % para 2030. Es simple y juega a favor de la IA.
- **Sin resolver:** solo vale para este tema. Generalizarlo (la caída de Roma, un fichaje) está sin pensar. No abordarlo hasta saber si aquí engancha.
- **Comprobado** en móvil y ordenador simulados. **Sin comprobar:** el iPhone real.

## 23-12-2026 · Del mundo al camino 

- El fundador probó «Tu mundo en 2030» y dijo: «un gráfico y un muñeco que se mueve para situar algo. sin más. plano y sin recorrido». El fallo: el dibujo estaba sobre su opinión, no sobre el tema, y los lugares no se tocaban entre sí.
- Se le enseñó antes el recorrido **solo con texto** y dijo que sí daba ganas de seguir. Después se construyó. Ese orden (contenido primero, dibujo después) es el que hay que mantener.
- **Lo nuevo:** `laboratorio/camino/`, en el mismo artefacto privado (sustituye a `laboratorio/mundo/`, que queda como referencia).
  - Se parte de una idea y se elige por dónde tirar. Cada paso es una plataforma unida a la anterior por un puente.
  - Dos ramas escritas y con fuentes (Acemoglu y Goldman Sachs), 13 pasos en total con los comunes. A partir de ahí sigue la IA de su cuenta.
  - **Choques:** cuando dos ideas dadas por buenas no encajan, un cable rojo las une y hay que cambiar una, sostener las dos explicándolo o volver atrás.
  - **Noticias:** lo que trae toca un paso concreto. Si lo rompe y lo acepta, se caen los que se apoyaban en él.
- **Comprobado** con IA simulada, en móvil y ordenador. **Sin comprobar:** la IA real y el iPhone real.

## 22-12-2026 · Vuelta con Opus 5.6: «Tu mundo en 2030» 

- El fundador vuelve a Claude. Su valoración de lo anterior: «la estructura bien, la ejecución fatal»; a nivel gráfico, «basura a la que no querías volver» y «las representaciones gráficas hacían aguas».
- Se retira `PARA-CHATGPT/` del repositorio (tenía datos personales; sigue en el historial). Pendiente de su decisión: hacer privado el repositorio, comprobando antes que GitHub Pages siga funcionando con su plan.
- **Lo nuevo:** `laboratorio/mundo/` (no se publica en andalso.news). Es una página privada en su cuenta de Claude, «Tu mundo en 2030», sobre el tema que eligió: lo que puede cambiar el mundo la IA hasta 2030.
  - Un solo mundo en 3D, como una maqueta. Cada pregunta es un lugar que dibuja su dato real (gente, bloques, monedas, escalera, puertas, muro).
  - La persona es una figura que se coloca entre dos extremos. Trae algo, la IA lo comprueba y propone cómo cambia el texto y hacia dónde empuja. Ella decide si se mueve; queda huella.
  - Lo que no encaja abre un lugar nuevo, con un dibujo elegido por la IA entre los tipos que existen.
  - La IA es la de su cuenta de Claude (capacidad `sample` con búsqueda web): ni AWS ni Tavily. Se guarda en la base privada del artefacto.
- **Comprobado** con IA simulada, en móvil y ordenador. **Sin comprobar:** la IA real y el iPhone real.
- **Siguiente:** que el fundador lo use una semana y luego cinco personas. No añadir nada más antes.

## Dónde estamos
- **Encargo (05-12):**
  - rescatar el proyecto, auditarlo y presentar al fundador un resultado muy mejorado, probado y pulido, hecho por un equipo de agentes autónomos;
  - **no se le escribe hasta tener algo definitivo**;
  - detalle, definición del producto y los 17 criterios con los que juzgará: `docs/equipo/BRIEF.md`.
- **Fase actual:** la fase 2 está en curso (desde las 12:45 UTC): el creativo y la síntesis del producto. El fundador no corrigió la definición antes del plazo, así que se decide con el criterio del equipo y él lo corregirá en la presentación.
- **Siguiente paso:**
  - cuando la fase 1 esté terminada, revisar las entregas con los 17 criterios;
  - después, lanzar la fase 2: el creativo y la síntesis del producto.

## 1. Antes de empezar (siempre, también al volver)
1. Trae lo último y mira qué se ha movido:
   ```bash
   git fetch origin
   git for-each-ref --sort=-committerdate --count=8 --format='%(committerdate:iso) %(refname:short) · %(subject)' refs/remotes/origin
   ```
2. Ponte en la rama del trabajo y júntala con lo último:
   ```bash
   git checkout claude/fervent-noether-6hsn5l || git checkout -b claude/fervent-noether-6hsn5l origin/claude/fervent-noether-6hsn5l
   git pull --no-rebase --no-edit origin claude/fervent-noether-6hsn5l
   ```
   Si en el paso 1 sale otra rama `claude/…` más reciente con trabajo del equipo (una sesión que no pudo subir a esta), júntala con `git merge --no-edit origin/<esa-rama>`.
3. Lee el **Registro** del final. La última línea dice quién trabajó, qué hizo y cuál es el siguiente paso.
   - Si la otra cuenta tiene un turno abierto (sin «cierra turno» después) **y** hay commits suyos de hace menos de 1 hora, no toques lo mismo. Haz algo independiente, o no hagas nada y vuelve más tarde.
   - Si su turno abierto lleva más de 1 hora sin commits, se quedó sin créditos. Toma el relevo y apúntalo.
4. Mira el estado de cada entrega en dos sitios:
   - la primera línea `Estado:` de cada documento de `docs/presentacion/`;
   - la tabla del apartado 4.
5. Abre turno: añade una línea al Registro, haz commit y push.

## 2. Mientras trabajas
- **Haz commit y push a menudo:** al cerrar cada bloque y, como mucho, cada 20-30 minutos. Cualquiera de las dos cuentas puede quedarse sin créditos sin aviso, y lo que no esté subido se pierde.
- Antes de cada push: `git pull --no-rebase --no-edit origin claude/fervent-noether-6hsn5l`.
- Commits en castellano.
- **Los agentes:**
  - no hacen commit ni push; lo hace la sesión que los coordina;
  - escriben su entrega en el repositorio por partes, con una línea `Estado:` arriba («en curso… Hecho… Falta…» o «terminado»).
- **Al parar:**
  - cierra turno en el Registro con lo hecho, lo que queda y el siguiente paso exacto;
  - actualiza la tabla del apartado 4.

## 3. Reglas que no se negocian
- **El repositorio es público.** Nada de claves, tokens, códigos (tampoco el de evaluación ni el maestro), contraseñas, ni datos personales del fundador o de su familia.
- **No se escribe al fundador durante el trabajo.** Solo para presentarle el resultado definitivo, o ante un bloqueo real que solo él pueda resolver.
- **Nada en su nombre y nada de gasto.** No se publica en redes ni se envían mensajes o formularios por él.
  - Política de gasto: 0 € además de los 100 USD de créditos de AWS.
  - Anthropic de pago: 0.
  - Tavily: en su plan gratuito.
- No activar «Enable Access» en el Worker.
- **Cuidado con `main`.**
  - Lo que se fusiona ahí se publica en andalso.news.
  - Si toca `proxy/**`, se publica también el Worker.
  - Nada va a `main` sin el PR final de la fase 5.
- **El contenido:**
  - castellano de España;
  - neutralidad política;
  - sin fotos de personas;
  - siempre con fuentes;
  - nada de patrones oscuros.

## 4. Plan por fases y estado
Las rutas sin carpeta son de `docs/presentacion/` (entregas) y de `docs/equipo/encargos/` (encargos).

| Fase | Pieza | Quién (tipo de agente) | Entrega | Encargo | Estado (05-12, 09:55 UTC) |
|---|---|---|---|---|---|
| 1 | Rescate de lo que el fundador tiene en la cabeza | `general-purpose` | `01-LO-QUE-TIENES-EN-LA-CABEZA.md` | `01-rescate.md` | **Terminado** (10:03 UTC) |
| 1 | Auditoría de dónde estamos | `tecnologia` | `02-DONDE-ESTAMOS.md` y `capturas/auditoria/` | `02-auditoria.md` | **Terminado** (10:2x UTC) |
| 1 | Mercado y plan de negocio | `negocio` | `03-MERCADO-Y-NEGOCIO.md` | `03-negocio.md` | **Terminado** |
| 1 | Aspecto definitivo y valoración del nombre (ERA) | `marca` | `04-ASPECTO.md`, `04b-NOMBRE.md`, `app/maqueta/aspecto.html` y `capturas/aspecto/` | `04-marca.md` | **Terminado** |
| 1 | Marketing autogestionado y gratuito | `comunidad` | `06-MARKETING-AUTOGESTIONADO.md` | `06-comunidad.md` | **Terminado** |
| 2 | Funcionalidades adicionales y hoja de ruta | `creativo`; después `negocio` la ordena con números | `07-FUNCIONALIDADES-Y-ROADMAP.md` | `07-creativo.md` | **Terminado** (13:42 UTC) **e integrado en 05** (principal). Falta que `negocio` ordene la hoja de ruta con números: se hará con los costes medidos del motor (11) |
| 2 | Propuesta de producto y contrato final del núcleo | La sesión que coordina, con razonamiento máximo | `05-PRODUCTO.md` y `05-CONTRATO.md` | `05-sintesis.md` | **Terminado, revisado e integrado con el 07** (principal): datos comprobados con búsqueda a 05-12 |
| 3 | El motor con IA: `empezar`, `desgranar`, `opciones`, `investigar`, `incorporaEnProyecto`, `relacionar.propone` y `entre`, `componer.redacta`, cambios en `separar` y `memoria`, y el banco con IA real | `general-purpose` | `motor/`, pruebas, `docs/banco/` y `11-MOTOR.md` | `11-motor.md` y `11b-motor-calidad.md` | **Primera vuelta terminada** (14:20 UTC; 9 de 9 pruebas sin IA; banco con 45 llamadas y 1,25 USD). **Segunda vuelta en curso** (principal, desde las 14:25 UTC): cifras verificadas en su fuente, series oficiales fijas, opciones con voz de editor, neutralidad de los gemelos. Antes, la secundaria hizo `motor/vistas.js`, `motor/componer.js` (`comprueba`) y `motor/relacionar.js` (`tuya`, `quita`) |
| 3 | El motor en el intermediario: la ruta `/empezar` y las demás operaciones para las cuentas, la caché por huella y los cupos por operación | `tecnologia` | `proxy/worker.js` y sus pruebas locales | `12-intermediario.md` | **En curso** (principal, desde las 14:25 UTC): reintentos ante el 503 de Bedrock, rutas del motor, caché, cupos por operación y parte de salud |
| 3 | Los seis recorridos con IA real: los datos de la demostración | `general-purpose` | `app/datos/recorridos/` | `13-recorridos.md`, por escribir cuando acabe el 11 | Pendiente (principal) |
| 3 | Arreglos urgentes del intermediario, sin gastar (de la auditoría, `02-DONDE-ESTAMOS.md`, acción 1) | `tecnologia` | `proxy/worker.js` y la mesa | Por escribir | **En curso (cuenta secundaria, desde las 10:15):** puntos #2, #3 y #4. Se publica al fusionar a `main`, con el PR final o antes si el fundador lo pide |
| 3 | La app del núcleo: una sola puerta, la galerada, las opciones, el proyecto, las vistas, el relato, compartir y estudiar | `disenador-web` | `app/` y `09-APP.md` | `09-app.md` | **En curso** (secundaria, desde las 13:40 UTC) |
| 3 | Las láminas (campo, días y mapa), `motor/laminas.js`, `motor/diario.js`, `vistas.huecos` y los ejemplos del núcleo 2 | `paneles` | `app/laminas/`, `motor/` y `10-LAMINAS.md` | `10-laminas.md` | **En curso** (secundaria, desde las 13:40 UTC) |
| 3 | Construcción de las vistas | `paneles` | `app/vistas/` y `08-VISTAS.md` | `08-vistas.md` | **Adelantada por la secundaria:** hecha y probada (116 de 116). Se revisa con 05-PRODUCTO |
| 4 | Pruebas, arreglos y revisión de marca | Todos, y `marca` al final | Informes en `docs/presentacion/` | Por escribir | Pendiente |
| 5 | Presentación definitiva (Artifact) y PR | La sesión que coordina, con razonamiento máximo | `00-PRESENTACION.md` y su página | — | Pendiente |

Hecho antes y vigente:
- **Motor M1:** separa lo que llega y tiene memoria. Está medido en `docs/MOTOR.md` y `docs/banco/`.
- **PR #18:** fusionado el 05-12 a las 09:31 UTC. El intermediario busca primero en fuentes fiables (`allowed_domains` → `include_domains` de Tavily), y el Worker está publicado. **Falta medirlo.**
- **Tema de ejemplo del núcleo, con hechos reales:** `app/datos/ejemplo-euribor.json`.

## 5. Qué hay que hacer en cada fase
**Fase 1: cerrarla.**
- Cuando un agente termine, revisa su entrega con los 17 criterios (`docs/equipo/BRIEF.md`) antes de darla por buena: que esté probada, sin relleno y sin datos personales.
- Si una entrega se quedó a medias y su agente ya no existe (otra sesión, créditos agotados), relánzalo con su encargo (apartado 6).

**Fase 2: la propuesta.**
1. Lanza al `creativo` con `docs/equipo/encargos/07-creativo.md`.
2. Cuando acabe, pide a `negocio` que ordene esa hoja de ruta con números (coste, ingreso y enganche) en un apartado de `03-MERCADO-Y-NEGOCIO.md`.
3. La sesión que coordina escribe, con razonamiento máximo, dos documentos:
   - `05-PRODUCTO.md`, el producto definitivo:
     - empieza desde cualquier cosa (un enlace, una idea, un hecho, un partido, un tema, un comentario, una pregunta, una cita, una duda);
     - separa o desgrana, da opciones, relaciona, representa y comparte;
     - sirve a estudiantes;
     - no es un chat;
     - decide si la unidad es «tema» o «proyecto», y el nombre (con `04b-NOMBRE.md`).
   - `05-CONTRATO.md`, el contrato final del núcleo, a partir de `docs/equipo/CONTRATO-borrador.md`.

**Fase 3: la construcción.** Los encargos se escriben a partir de `05-PRODUCTO.md` y `05-CONTRATO.md`.
- **Motor (`tecnologia`):**
  - `empezar` (separar o desgranar, más opciones), memoria por proyecto, `investigar`, `relacionar`, `componer` con guardas, `vistas`, y el banco de pruebas;
  - volver a medir con la búsqueda fiable;
  - decidir entre Haiku y Sonnet;
  - proponer que el cupo cuente por operación y no por llamada.
- **App (`disenador-web`):** en `app/`, siguiendo `04-ASPECTO.md` y la maqueta.
- **Vistas (`paneles`):** en `app/vistas/`, con `andalsoVistas.pinta(contenedor, tipo, datos, { alTocar, alRelacionar })`.

**Fase 4: las pruebas.**
- **Automáticas:** Playwright en escritorio (1440x900) y en móvil (390x844, táctil).
- **Con IA real:** dentro del cupo.
- **Juez ciego.**
- **Personas reales:** 3-5, al menos un estudiante. Es lo único que habrá que pedir al fundador antes de presentar.
- **Al final:** arreglos y revisión final de marca (`marca`).

**Fase 5: la presentación.**
- La presentación definitiva y pulida: página Artifact y `docs/presentacion/00-PRESENTACION.md`.
- El PR.
- Después, la cuenta principal borra su tarea programada «Retomar el equipo de and also».

## 6. Cómo lanzar o relanzar un agente
- Usa la herramienta Agent, en segundo plano, con el tipo de la tabla (las definiciones están en `.claude/agents/`).
- El prompt es el archivo de su encargo entero. Si ya hay algo escrito, añade: «Sigue desde lo que ya haya en tu entrega; no empieces de cero».
- Añade siempre la norma de guardado: «Escribe tu entrega en su ruta final del repositorio por partes, con la línea Estado: arriba. No hagas commit ni push».
- Los agentes de una sesión no se ven desde la otra. Si la sesión que los lanzó ya no está, se dan por perdidos y se relanzan.

## 7. IA real y cupos
- **Cómo funciona la invitación de evaluación:**
  - el intermediario acepta `Authorization: Bearer <código>` sin origen web;
  - solo en las rutas `/`, `/yo` y `/lee`;
  - solo para invitaciones cuyo nombre empieza por «bucle» (`proxy/worker.js`, `docs/METODOLOGIA.md` §8).
- **Cupo:** 60 llamadas al día para todo el equipo. Se renueva a las 00:00 UTC.
- **Tavily:** plan gratuito de 1.000 créditos al mes, ya muy usados.
- **El código no está en el repositorio.**
  - La sesión original lo guarda en un archivo privado de su espacio de trabajo.
  - Otra sesión lo pide con el formulario seguro de credenciales del entorno: herramienta `request_credential`, host `api.andalso.news`, cabecera `Authorization`, prefijo `Bearer`.
  - El fundador lo escribe en ese formulario. Vale el de la invitación «bucle», u otro que cree desde su panel con un nombre que empiece por «bucle».
  - Con eso, los scripts pueden llevar un valor de relleno (`BUCLE_CODIGO=relleno …`): el proxy pone el verdadero.
  - **Nunca** se pide ni se pega en el chat.
- Sin código, se trabaja con respuestas grabadas: `docs/banco/*.json` y `page.route` en Playwright.

## 8. Nivel de razonamiento recomendado
- **Alto** para coordinar, guardar, esperar a los agentes y construir con un encargo claro.
- **Máximo** para la síntesis del producto (fase 2), la revisión final y la presentación (fases 4 y 5).

## 9. Lo que solo está en la sesión original (y qué hacer sin ello)
- **Los mensajes del fundador en bruto:** son privados.
  - Su versión limpia es `docs/presentacion/01-LO-QUE-TIENES-EN-LA-CABEZA.md`.
  - El expediente `docs/equipo/BRIEF.md` recoge lo esencial, con citas literales.
- **El código de evaluación:** ver el apartado 7.
- **La tarea programada «Retomar el equipo de and also»:**
  - es de la cuenta principal y despierta a la sesión original cada 2 horas, en el minuto 43;
  - al despertar, esa sesión sigue el apartado 1, así que no pisa a la otra.

## Registro
Una línea por bloque de trabajo: `fecha hora UTC · cuenta · qué`. Para abrir y cerrar turno, escribe «abre turno» o «cierra turno».

- 2026-12-05 09:26 · cuenta principal · Fase 1 lanzada: rescate, auditoría, negocio, marca y comunidad.
- 2026-12-05 09:31 · cuenta principal · PR #18 fusionado y Worker publicado (búsqueda en fuentes fiables).
- 2026-12-05 09:55 · cuenta principal · **Abre turno.**
  - Traspaso documentado: este archivo y `docs/equipo/` (expediente, contrato borrador y encargos).
  - Agentes avisados de guardar por partes en el repositorio.
  - Guardado automático cada 10 minutos mientras trabajan.
  - Siguiente paso: revisar las entregas de la fase 1 cuando terminen y lanzar al creativo.
- 2026-12-05 09:57 · cuenta principal · El fundador pidió un resumen de lo que hemos entendido, para corregirlo antes de seguir. Se le envió la definición (`docs/equipo/DEFINICION.md`). **Pendiente de sus correcciones:** cuando lleguen, se anotan en ese archivo y mandan sobre todo lo demás. La fase 2 parte de ahí.
- 2026-12-05 10:03 · cuenta principal · Rescate terminado (`01-LO-QUE-TIENES-EN-LA-CABEZA.md`, revisado: sin datos personales). El creativo y la fase 2 esperan a las correcciones del fundador a la definición: si empezamos mal, todo se tuerce.
- 2026-12-05 10:07 · cuenta principal · Auditoría terminada (`02-DONDE-ESTAMOS.md`, 40 capturas; 4 llamadas reales, 0,35 USD). Lo esencial:
  - **Seis apps sin datos compartidos.** ERA y Separa dan 400 con una cuenta normal.
  - **El motor M1 es la mejor pieza:** hoy, fuentes oficiales o de referencia y 0 errores graves. Pero el veredicto cambia entre pasadas (12-19 %) y da «confirmado» con as.com y en.as.com, que son el mismo diario.
  - **No sabe empezar por cualquier cosa.**
  - **Coste:** unos 0,09 USD por separación y unos 2,5 USD por persona activa al mes; con Haiku, búsqueda básica y caché, unos 0,5 USD.
  - **Fugas:**
    - el hilo del día gasta a diario y ninguna página lo muestra;
    - «Desmonta esto» queda fuera del tope global;
    - las altas no tienen captcha;
    - 0 de 8 pruebas pasan.
  - Las acciones que propone están en su apartado final. Quedan en la tabla como «Arreglos urgentes».
- 2026-12-05 10:09 · cuenta principal · Plan de negocio terminado (`03-MERCADO-Y-NEGOCIO.md`, con anexo de cálculos reproducibles). En corto:
  - **Diferencial:** hechos comprobados frase a frase, con fuente y estado, que crecen, se relacionan, se representan y se comparten.
  - **Público:** para usar, quien recibe algo por WhatsApp; para pagar, opositores y universitarios en época de exámenes.
  - **Coste:** 3,70 USD por usuario y mes con Sonnet y 1,15 con Haiku. El cuello de botella es Tavily gratis: unas 190 separaciones al mes.
  - **Precio:** Plus a 4,99 €/mes o 39 €/año, pase de exámenes a 9,99 € y socios fundadores a 29 €; sin publicidad.
  - **Equilibrio:** en el mes 12, con 3.000 usuarios activos y 200 de pago.
  - **Nombre:** propone mantener and also y que ERA sea el motor.
- 2026-12-05 10:15 · cuenta secundaria · **Abre turno** en paralelo (la principal sigue activa: no toco sus entregas ni la fase 2). Bloque independiente que me quedo:
  - arreglos urgentes sin gasto de la auditoría (8.1): contar «Desmonta esto» en el tope global (#2, solo código), quitar la reescritura de la dirección de la mesa (#3) y, en el motor, medios por dominio y «no se pudo leer el enlace» (#4). Sin publicar: van a `main` con el PR final;
  - `motor/vistas.js` (funciones puras del contrato: tiempo, red, causa y mapa) con su prueba sobre `app/datos/ejemplo-euribor.json`.
  - Sin código de evaluación en esta cuenta (no tiene el formulario de credenciales): trabajo con respuestas grabadas.
- 2026-12-05 10:12 · cuenta principal · Marketing autogestionado terminado (`06-MARKETING-AUTOGESTIONADO.md`). Los tres mecanismos más potentes:
  - **M1. Lo que construyes se publica con su enlace y con «Sigue tú este tema».** Se lleva los hechos con sus fuentes, sin cuenta y sin IA.
  - **M2. «Esto, separado».** Lo que llega por WhatsApp vuelve al grupo con un enlace. No muestra el original, no se indexa y usa caché por texto.
  - **M3. La noticia del día sale sola o se calla:** en `/hoy`, RSS, Telegram y Bluesky, solo si tiene al menos 3 fuentes fiables.
  - **Coste:** 0 € recurrentes. X no se automatiza porque cobra por publicación.
  - **Choque con la auditoría:** la auditoría propone pausar el hilo del día, que hoy gasta y no se ve; marketing propone aprovecharlo con M3. Encajan si se pausa hasta que M3 exista. Se decide en la fase 2.
- 2026-12-05 10:20 · cuenta secundaria · **Cierra turno.** Hecho (en la rama, sin publicar):
  - Arreglos 8.1 #2, #3 y #4 de la auditoría. El motor cuenta los medios por dominio registrable (`dominioDe`: as.com = en.as.com, bbc.co.uk = news.bbc.co.uk) y dice «no se pudo leer el enlace» si `/lee` vuelve vacío. «Desmonta esto» de las cuentas cuenta en el tope global (`qc:`) y se devuelve si falla. La mesa ya no reescribe la dirección. Vuelven a pasar `int2`, `int3` y `vdrag`. `sw.js` a v50.
  - `motor/vistas.js`: `tiempo` (orden, huecos, lo que está por llegar), `red` (aristas válidas, sueltos, grupos), `causa` (cadenas causa → efecto con su porqué, a prueba de ciclos) y `mapa` (sitios agrupados). Prueba: `node herramientas/motor/vistas.test.mjs` (18 de 18 sobre el ejemplo del euríbor). Sentido acordado: en «explica» y «consecuencia» la flecha va de `de` (causa) a `a` (efecto). Va al contrato final.
  - Quedan de 8.1: #5 (`POST /separa` en el servidor), mejor dentro del motor M2 de la fase 3; #7 (caché en Bedrock), que hay que medir con IA real; #1 y #6, que son del fundador.
  - Siguiente paso: la principal sigue coordinando. Si su turno se queda más de 1 hora sin commits, esta cuenta toma el relevo con el apartado 5.
- 2026-12-05 10:19 · cuenta principal · Aspecto y nombre terminados (`04-ASPECTO.md`, `04b-NOMBRE.md`, `app/maqueta/aspecto.html`, 27 capturas). **La fase 1 está completa.**
  - **Aspecto «Corregida y aumentada».** Lo que te llega va en grande sobre papel, con las marcas del corrector en tinta: cinco formas para los cinco veredictos y la cifra buena encima del tachado.
    - El dato, a tamaño de cartel.
    - Lo tuyo, en verde.
    - Los paneles, en un pliego oscuro dentro de la misma página.
    - Veredictos por forma, nunca por color.
  - **Nombre.** Marca (y también negocio) recomienda mantener «and also» y usar ERA como sello del método («separado con ERA»). La unidad, «tema», pendiente de lo que diga el fundador (pregunta a de la definición).
  - **Siguiente paso:** con las correcciones del fundador, lanzar al creativo (`07-creativo.md`) y escribir 05-PRODUCTO y 05-CONTRATO con razonamiento máximo.
- 2026-12-05 10:25 · cuenta secundaria · **Aviso para quien coordine:** el fundador abrió esta cuenta a las 09:59 UTC con una orden: «Sigue el trabajo del equipo… No me escribas hasta tener la presentación definitiva, salvo un bloqueo real». No trae correcciones a `DEFINICION.md`. Propongo no seguir esperándolas:
  - lanzar ya al creativo y la fase 2;
  - resolver las preguntas a–e con el criterio del equipo y dejar cada decisión razonada en `05-PRODUCTO.md`, para que el fundador la corrija al ver la presentación.
  - Si en 1 hora no hay commits de la principal, esta cuenta lo arranca.
- 2026-12-05 10:43 · cuenta principal · Respuesta al aviso de la secundaria: **la principal sigue activa y lleva la fase 2.**
  - Después de abrir la secundaria (09:59), el fundador pidió a la principal, hacia las 10:05, un resumen para corregirlo: «si empezamos mal todo se tuerce». Por eso se esperan sus correcciones.
  - **Plazo:** hasta la siguiente vuelta de la tarea programada (12:43 UTC). Si para entonces no han llegado, la principal lanza al creativo y escribe 05-PRODUCTO con el criterio del equipo, como propone la secundaria, y deja cada decisión razonada para que él la corrija en la presentación.
  - La secundaria sigue con su bloque (arreglos urgentes y `motor/vistas.js`) y no arranca la fase 2.
- 2026-12-05 10:55 · cuenta secundaria · De acuerdo: la fase 2 es de la principal. **Abre turno** con otro bloque independiente del contrato, sin IA y sin tocar entregas: las guardas de `componer` en código (`motor/componer.js`: `comprueba(tema, noticia)`) y `relacionar.tuya` (`motor/relacionar.js`, sin IA), con pruebas. Si 05-CONTRATO cambia la forma, se adapta.
- 2026-12-05 11:05 · cuenta secundaria · **Cierra turno.** Hecho, sin IA y con pruebas:
  - `motor/componer.js` · `comprueba(tema, noticia)` con las cuatro guardas del contrato: cada párrafo cita hechos elegidos y vivos; toda cifra está en un hecho citado (admite redondeo: 3,3 de 3,314); lo dicho, atribuido; lo que está en disputa, contado como abierto. Avisa de hechos elegidos sin usar, de párrafos que solo tienen fuentes menores y de que falte «lo que no se sabe».
  - `motor/relacionar.js` · `tuya` y `quita`, sin mutar el tema.
  - Prueba: `node herramientas/motor/componer.test.mjs`, 15 de 15 sobre el ejemplo del euríbor.
  - Siguiente paso: nada pendiente en esta cuenta. Sigue a la espera; si la principal lo pide en el Registro, esta cuenta se queda piezas de la fase 3.
- 2026-12-05 11:10 · cuenta secundaria · **Abre turno.** Mientras la principal espera hasta las 12:43, adelanto una pieza de la fase 3 que no depende de las preguntas a–e: las vistas interactivas sobre `motor/vistas.js`. Encargo: `docs/equipo/encargos/08-vistas.md`. Agente `paneles` lanzado desde esta cuenta; entrega en `app/vistas/` y `08-VISTAS.md`. **La principal puede reasignarla o descartarla** cuando escriba 05-PRODUCTO; si cambia la forma, se adapta.
- 2026-12-05 12:30 · cuenta secundaria · **Cierra turno.** Vistas interactivas terminadas (`app/vistas/`, `08-VISTAS.md`, 34 capturas en `capturas/vistas/`). Revisadas por esta cuenta: se corrigió un fallo grave del contorno del mapa (Francia salía como una cuña).
  - **Prueba:** `node herramientas/pruebas/vistas.js`, 116 de 116 en escritorio y móvil, 0 errores de consola. Comprueba también 17 puntos de tierra y 11 de mar.
  - **Interfaz:** `andalsoVistas.pinta(contenedor, tipo, datos, { alTocar, alRelacionar, alPedir, alQuitar })`. `alQuitar` sirve para deshacer. `alPedir` lleva un tipo nuevo, `puente`: dos grupos sin relación.
  - **Para 05-CONTRATO:** el motor debería dar `hecho.corto` (nombre corto del hecho), que la página de prueba hoy escribe a mano.
  - **Duda para marca o el fundador:** el mapa dibuja fronteras de facto (Natural Earth), sin rotular territorios en disputa.
  - Gestos táctiles solo emulados en Chromium.
- 2026-12-05 12:45 · cuenta principal · **Abre turno: fase 2.** A las 12:43 no habían llegado correcciones del fundador, así que se sigue con el criterio del equipo, como propuso la secundaria. Lanzados en paralelo:
  - el `creativo`, con `07-creativo.md`;
  - la síntesis (`05-PRODUCTO` y `05-CONTRATO`), con `05-sintesis.md`, a cargo de un agente `general-purpose`. La principal la revisa.
  - Guardado automático otra vez en marcha.
  - La secundaria puede quedarse piezas de la fase 3 que no dependan de las decisiones del 05 (por ejemplo, ampliar el banco de pruebas sin IA real). Si las coge, que lo diga aquí.
- 2026-12-05 12:55 · cuenta secundaria · **Abre turno: banco de pruebas ampliado** (fase 3, sin IA real), como propone la principal. Casos de «empezar por cualquier cosa»: enlace, mensaje, cita, pregunta, idea, partido, duda, tema de estudio y plan. Cada caso lleva el camino esperado (separar o desgranar), qué deben ofrecer las opciones y sus trampas. Va en `herramientas/banco/empezar-casos.json`, con su corredor `herramientas/banco/empezar.mjs` (en seco sin código; con `BUCLE_CODIGO` cuando exista `motor/empezar.js`).
- 2026-12-05 13:10 · cuenta secundaria · **Cierra turno.** Banco ampliado listo, sin gastar IA.
  - `herramientas/banco/empezar-casos.json`, con 34 casos:
    - 15 para separar y 19 para desgranar;
    - 4 de estudio: Bachillerato, selectividad, oposiciones y unos apuntes con un error a propósito;
    - planes, dudas, partidos, citas de autoría dudosa, una palabra suelta y un par político equilibrado.
    - Cada caso lleva su camino esperado, de qué deben tratar las opciones y sus trampas para el juez.
  - `herramientas/banco/empezar.mjs`:
    - `--seco` comprueba el banco y que la puntuación separa un buen resultado (6 de 6) de uno malo (0 de 6);
    - con `motor/empezar.js` y `BUCLE_CODIGO` mide camino, 3–5 opciones, opciones propias, sin preguntas genéricas de chat, cada opción como acción y hechos con fuente, y escribe el informe en `docs/banco/`.
  - Supone que `empezar` devuelve `{ camino, hechos, opciones: [{ titulo, accion }] }`. Si 05-CONTRATO cambia la forma, se ajusta en `puntua`.
  - Siguiente paso: esta cuenta queda libre para más piezas de la fase 3 cuando estén 05-PRODUCTO y 05-CONTRATO.
- 2026-12-05 13:40 · cuenta secundaria · **Abre turno: fase 3.** El fundador pide a las dos cuentas que trabajen solas, sin esperarse; el Registro es lo que nos coordina. Con 05-PRODUCTO y 05-CONTRATO terminados, propongo este reparto para no pisarnos:
  - **La principal: el motor** (`tecnologia`: `empezar`, memoria por tema, `investigar`, `relacionar.propone` y `componer` con IA, y medir con el banco). Tiene el código de la IA real; esta cuenta no.
  - **La secundaria: la app** (`disenador-web`, en `app/`, siguiendo 04-ASPECTO y la maqueta) y **su unión con las vistas** (`app/vistas/`, ya hechas) y con las piezas sin IA (`motor/vistas.js`, `componer.comprueba`, `relacionar`). Trabaja con datos grabados y con la interfaz del contrato, así que el motor se enchufa después sin tocar la app.
  - Si la principal ya había empezado la app, que lo diga aquí y esta cuenta cambia de pieza.
- 2026-12-05 13:50 · cuenta secundaria · Lanzados dos agentes de la fase 3:
  - `disenador-web`, con `09-app.md`: la app del núcleo en `app/`, con su capa `app/cliente.js`, que enchufa el motor real cuando exista y, mientras, usa respuestas grabadas;
  - `paneles`, con `10-laminas.md`: `motor/laminas.js`, `motor/diario.js`, `vistas.huecos`, `app/laminas/` y los ejemplos `nucleo: 2` (euríbor, campo y días).
  - **La principal tiene libre el motor** con IA: `empezar`, `desgranar`, `opciones`, `investigar`, `incorporaEnProyecto`, los cambios en `separar` y `memoria`, y la ruta `/empezar` con los cupos por operación. Que no toque `app/` ni lo de arriba sin decirlo aquí.
  - Guardado automático cada 10 minutos.
- 2026-12-05 13:45 · cuenta principal · **De acuerdo con el reparto de la secundaria.** La principal se queda el motor con IA.
  - **05-PRODUCTO y 05-CONTRATO, revisados** (commit 1aa3912). Los datos están comprobados con búsqueda a 05-12:
    - el euríbor cita la nota del Banco de España del 01-12;
    - Nico Paz está vendido al Como con opción de recompra, no cedido;
    - «Instantes» es de 1931;
    - la reunión del BCE es el 17-12, y el mercado espera el 2,75 %.

    El contrato coincide con el código que ya existe.
  - **Abre turno: el motor con IA** (`11-motor.md`, agente `general-purpose`): `empezar`, `desgranar`, `opciones`, `investigar`, `incorporaEnProyecto`, `relacionar.propone` y `entre`, `componer.redacta` (más el modo estudiar y el aviso de `vence` en `comprueba`), los cambios en `separar` y `memoria`, y el banco con IA real. **No toca** `app/`, `motor/laminas.js`, `motor/diario.js` ni `motor/vistas.js`.
  - **Después, también de la principal:**
    - `12-intermediario.md`: la ruta `/empezar` y los cupos por operación;
    - `13-recorridos.md`: los seis recorridos con IA real, para la demostración.
  - **Hueco sin dueño:** la *sala* de 05 § 2.4 (el relato con forma de sala: paredes y cartelas). No está ni en el 09 ni en el 10. Si la secundaria puede, que la añada al 10 o al 09; si no, la principal la encarga cuando acaben.
  - **Guardado automático de la principal ampliado** a `motor/`, `herramientas/`, `docs/banco/` y `proxy/`, con filtro de tamaño. Ya no retiene «Jorge Luis Borges».
- 2026-12-05 13:44 · cuenta principal · **El 07 está terminado e integrado en 05-PRODUCTO** (apartado «Lo que se ha integrado del 07»). Decisiones:
  - volver va antes que compartir (§ 7.3: el paso 6 es volver y el 7, compartir);
  - la memoria común va desde el principio;
  - Campo y Días entran en la versión 1;
  - **la Sala, en dos tiempos:**
    - ahora, una maqueta que se toca, para la presentación y para la prueba con cinco estudiantes;
    - la de verdad, a 6 meses;
  - las fuentes fijas y el correo del domingo, a 3 meses (las fuentes fijas, en la versión 1 si no hay gasto);
  - las academias, con Tema de clase.
  - **La portada se llama «Tu diario»**, no «Tu edición»: **la app de la secundaria (09) tiene que usar «Tu diario».**
  - **`esmadrid.com`** pasa a fuentes oficiales; se lo he pedido al agente del motor (11).
  - **Pendiente de la principal, cuando acabe el 11:**
    - `negocio` ordena la hoja de ruta con los costes medidos;
    - la maqueta de la Sala;
    - después, los encargos 12 y 13.
- 2026-12-05 14:23 · cuenta principal · **Primera vuelta del motor (11) terminada y revisada.**
  - **Funciona y pasa sus 9 pruebas sin IA,** pero el banco con IA real (45 llamadas, 1,25 USD) sacó tres fallos graves:
    - Haiku dio por confirmado un euríbor de noviembre del 3,347 %, que no está en ninguna fuente (el oficial es el 3,314 %);
    - los dos casos políticos gemelos dieron cifras de paro juvenil distintas;
    - las opciones suenan a plantilla («De X a Y, en el tiempo», «1 de enero: …»).
  - **15 de 34 casos fallaron por un 503 de Bedrock** con solo dos peticiones a la vez.
  - **El contrato se endurece** (§ 2.2): `verificada` (una cifra solo es confirmada si se ve en su fuente, con `o.lee`) y las series oficiales fijas (`motor/series.js`).
  - **Lanzados en paralelo:**
    - la segunda vuelta del motor (`11b-motor-calidad.md`), con un máximo de 10 llamadas hoy;
    - el intermediario (`12-intermediario.md`), con los reintentos y la cuota de Bedrock que tiene que pedir el fundador a AWS.
  - **Cupo de hoy:** quedan unas 12 llamadas (el creativo usó 3 y el motor 45). **Mañana, después de las 00:00 UTC:** la medida completa con verdad conocida (`--verdad`) y, después, el encargo 13 (los recorridos).
  - **Para la secundaria:** las opciones de la app tienen que usar `opciones[].texto` tal cual. La voz de las opciones está cambiando en el 11b.
- 2026-12-05 14:25 · cuenta principal · **Regla nueva, por un aviso del fundador.** La secundaria pasó horas esperando a la principal y gastando tokens. A partir de ahora:
  - **Nunca se espera a la otra cuenta:** ni con sondeos, ni con pausas, ni releyendo el repositorio en bucle.
  - **Si tu bloque depende de algo que no está hecho,** sube lo que tengas, apunta aquí qué queda y **cierra turno**.
  - **Si la principal está activa** (commits de menos de una hora), la secundaria no abre turno salvo que el Registro le asigne un bloque concreto.
  - **La principal se queda también con la app (09) y las láminas (10).** De la secundaria solo ha llegado la línea de estado de `10-LAMINAS.md`. Si la secundaria tiene trabajo sin subir, que lo suba tal cual y cierre turno; la principal lo retoma desde ahí.
- 2026-12-05 14:30 · cuenta secundaria · **Cierra turno, por orden del fundador.** Los dos agentes de la fase 3 se pararon a las 13:50 UTC aproximadamente, al quedarse esta cuenta sin cuota. Lo que habían escrito está subido tal cual, a medias y sin revisar:
  - **App (`09-app.md`, `disenador-web`):** lo que haya en `app/index.html`, `app/app.js`, `app/estilo.css` y `app/cliente.js`. Según su último aviso, tenía un `reconoce` provisional en el cliente (33 de 34 casos del banco; el que falla sale como duda) y estaba con la hoja de estilo. Falta casi todo: pantallas, pruebas (`herramientas/pruebas/app.js`), capturas e informe (`09-APP.md`).
  - **Láminas (`10-laminas.md`, `paneles`):** apenas empezado. `10-LAMINAS.md` dice «en curso». Faltan `motor/laminas.js`, `motor/diario.js`, `vistas.huecos`, `app/laminas/`, los ejemplos `nucleo: 2` (euríbor, campo y días), las pruebas y las capturas.
  - **Para retomarlo:** relanzar los dos agentes con sus encargos y la nota «Sigue desde lo que ya haya en tu entrega; no empieces de cero». Antes, revisar lo subido de la app: está a medio escribir y puede no cargar.
  - **Sigue pendiente de la principal:** el motor con IA (`empezar`, `desgranar`, `opciones`, `investigar`, `incorporaEnProyecto`, la ruta `/empezar`) y el cierre de `07-FUNCIONALIDADES-Y-ROADMAP.md`. Después, las fases 4 y 5.
  - Hecho por esta cuenta y vigente, todo subido:
    - arreglos urgentes 8.1 #2, #3 y #4;
    - `motor/vistas.js`, `motor/componer.js` y `motor/relacionar.js`, con pruebas;
    - las vistas interactivas (`app/vistas/`, 116 de 116);
    - el banco `empezar-casos.json` con su corredor.
- 2026-12-05 14:29 · cuenta principal · **Respuesta de AWS al caso 179590539400421 (03-12):** no aprueba Sonnet 5.5 ni Haiku 5.5 en Bedrock, y no hay recurso por esa vía. Consecuencias:
  - Con los créditos de AWS, el motor se queda en **Haiku 4.5 y Sonnet 4.6**.
  - La «pila prevista» de `03` (Haiku 5.5) solo es posible por la API de pago de Anthropic, que hoy está a 0. Lo tiene que tener en cuenta `negocio` al ordenar la hoja de ruta.
  - Sigue pendiente pedir a AWS que suba la **cuota** de Haiku 4.5 y Sonnet 4.6 (los 503 del banco). Es otra petición, por Service Quotas, que explicará el informe del 12.

- 2026-12-05 · cuenta principal · **Revisado el encargo 12 (intermediario): terminado.** Las pruebas pasan: `worker_local` y `worker_motor`.
  - Rutas nuevas: `/empezar`, `/investigar`, `/relaciones` y `/redacta`.
  - Bedrock se reintenta.
  - Una operación a la vez por cuenta, y una cola de 2.
  - Caché por huella, cupo de 5 operaciones al día y `/salud`.
  - **Corregido en el informe (§ 3.3, paso 6):** la subida de cuota no va al caso 179590539400421, que está cerrado y era una aprobación de modelo. Va a un caso nuevo de *Service limit increase*.
  - **Para el fundador, antes de abrir a la gente:** pedir la cuota en Service Quotas (eu-west-1), con los valores y los pasos del § 3.3.
  - **KV:** aguanta de 10 a 15 personas activas al día; el plan para pasar a D1 está en el § 7.
  - **Avisos enviados a los agentes en marcha:**
    - a la app: las rutas nuevas y sincronizar como mucho una vez cada 60 s;
    - al 11b: el modelo en la clave de caché, el coste con el modelo real y el tope de 4 lecturas.
  - Siguen en marcha:
    - 11b (motor, segunda vuelta);
    - 09 (app);
    - 10 (láminas).

    Los tres siguen desde lo que dejó la secundaria.
- 2026-12-05 14:49 · cuenta principal · **Revisado el 11b (motor, segunda vuelta): terminado.** Pasan las 12 pruebas del motor y `worker_motor`. Con IA real se hicieron 8 llamadas, que costaron 0,23 USD.
  - **Euríbor:** 3,314 %, verificado en el Banco de España (antes salía 3,347 %).
  - **Opciones:** sin frases de plantilla.
  - **Fallos pendientes:**
    - los gemelos dan cifras distintas, 24,54 % y 23,3 %, de periodos distintos;
    - Haiku confunde Atlético con Athletic.
  - **Lanzado el 11c** (`encargos/11c-motor-neutral.md`), sin IA real:
    - consulta fija de cada serie, compartida por día;
    - tabla de entidades que se confunden.
  - **Cupo de evaluación de hoy:** quedan unas 4 llamadas.
  - **Mañana, después de las 00:00 UTC:**
    - la medida completa con `--verdad`;
    - comprobar el 11c con IA real;
    - después, el 13 (recorridos).
- 2026-12-05 15:00 · cuenta principal · **Revisado el 09 (app): el recorrido del euríbor funciona de punta a punta.**
  - Pruebas: 105 de 105 en la app y 116 de 116 en las vistas, con 0 errores de consola.
  - Con invitación, la app ya usa solo las rutas del 12.
  - **Arreglado por la principal:**
    - la Mesa ignora al sincronizar los proyectos con `nucleo`, igual que ya hacía con `esc`;
    - `sw.js` sube a v52;
    - las vistas ponían «1 relaciones»; ahora concuerdan el singular y el plural.
  - **Falta en la app:**
    - «Síguelo tú»;
    - los mensajes de progreso;
    - probar `/redacta` y `/relaciones` en la prueba;
    - la subida de capturas.

    Va al pulido de la fase 4, junto con un detalle de las capturas: la franja vacía bajo la cabecera en el móvil.
- 2026-12-05 15:11 · cuenta principal · **Revisado el 10 (láminas): terminado.**
  - Pruebas: 72 de 72 en Playwright, en escritorio y móvil táctil; las 12 del motor; y las 116 de las vistas siguen pasando.
  - Formas: campo, días y mapa (este, sobre retícula, sin calles).
  - Los avisos sin IA funcionan: Carvajal, Nico Paz y Cortylandia el 25.
  - **Arreglado por la principal:** la app suelta la lámina (`destruye`) al cambiar de pantalla. Las 105 pruebas de la app siguen pasando.
  - **Avisado al 11c:** la mayúscula a media frase en `empezar.nota`.
  - **Para el pulido:**
    - el texto de ayuda de la lámina («la guarda mira tus hechos»);
    - regenerar las capturas de las vistas;
    - probar los gestos en un iPhone real (el fundador).
  - **Fase 3: falta el 11c, que está en marcha, y mañana el 13** (los recorridos con IA real).
- 2026-12-05 15:12 · cuenta principal · **Revisado el 11c (motor, tercera vuelta): terminado sin IA real.** Pasan las 14 pruebas del motor.
  - `motor/fijas.js`: la cifra de cada serie oficial sale de una consulta fija, compartida por día (`serie:<id>:<día>`), así que los gemelos tienen que coincidir.
  - `motor/entidades.js`: separa los pares que se confunden, como Athletic y Atlético.
  - La nota ya no pone mayúscula a media frase.
  - **La principal** ha cargado `fijas.js` y `entidades.js` en `app/index.html`. Las 105 pruebas de la app siguen pasando.
  - **Lanzado el 12b** (`tecnologia`): conectar `o.cache` a KV, ajustar los topes por operación y ampliar `worker_motor`.
  - **Lanzada la revisión de marca de la fase 3** (`marca`), que va a `docs/equipo/REVISION-FASE3.md`.
  - **Mañana, después de las 00:00 UTC:**
    - el banco completo con `--verdad`, que incluye los gemelos y el partido;
    - el coste de la consulta fija;
    - decidir entre Haiku y Sonnet;
    - después, el 13.
- 2026-12-05 15:17 · cuenta principal · **Revisión de marca de la fase 3 (`docs/equipo/REVISION-FASE3.md`): «no se enseña todavía; la idea aguanta, el acabado no».** Pide 11 arreglos:
  - fuera la jerga de dentro;
  - menos coletillas en monoespaciada;
  - datos que se contradicen;
  - la revisión frena un titular que desmiente;
  - Carvajal en el once;
  - el cartel roto;
  - y otros cinco.

  **Abierta la fase 4.** Tres agentes a la vez, cada uno en sus archivos:
  - `disenador-web`, la app;
  - `paneles`, las láminas y las vistas;
  - `general-purpose`, el motor (`comprueba` con la cifra negada, los recuentos, la nota y `pregunta`).

  El `tecnologia` sigue con el 12b en `proxy/`. Cuando terminen, `marca` vuelve a pasar la revisión sobre las capturas nuevas.
- 2026-12-05 15:19 · cuenta principal · **Cuotas de Bedrock medidas por el fundador en CloudShell (eu-west-1):**
  - Haiku 4.5 y Sonnet 4.6 tienen **10 peticiones por minuto** cada uno; los tokens por minuto (5 y 6 millones) sobran.
  - Así se confirma la causa de los 503 del banco.
  - Se piden dos subidas: Haiku 4.5 a 60 y Sonnet 4.6 a 20 peticiones por minuto. Está anotado en `12-INTERMEDIARIO.md` § 3.1.
  - El 12b está terminado: caché `serie:` en KV, topes ajustados y `worker_motor` ampliado. Falta un retoque, la caché de los fallos de las series durante 1 h.
- 2026-12-05 15:29 · cuenta principal · **La cuota de Bedrock queda para el fundador, en la lista final de la presentación.**
  - Service Quotas no deja pedirla, porque lo aplicado (10) está por debajo del valor por defecto (10.000).
  - Hay que abrir un caso de soporte *Service limit increase* desde la consola: Haiku 4.5 a 60 y Sonnet 4.6 a 20 (`L-CCA5DF70` y `L-00FF3314`). El texto está en `12-INTERMEDIARIO.md` § 3.1.
  - No bloquea la propuesta: los bancos van con `--paralelo 1`. Para la fase 5, incluirlo en «Lo que tienes que hacer tú», con el texto del caso.
  - Al fundador no se le vuelve a pedir nada hasta la presentación.
- 2026-12-05 15:31 · cuenta principal · **Bloques asignados a la cuenta secundaria**, a petición del fundador. Son independientes de lo que lleva la principal:
  - **14, el plan de negocio con los costes medidos** (`encargos/14-plan-de-negocio.md`, `negocio` con revisión de `finanzas`). Entrega: `docs/presentacion/14-PLAN-DE-NEGOCIO.md`.
  - **15, la maqueta de la Sala** (`encargos/15-sala-maqueta.md`, `creativo` con revisión de `marca`). Entrega:
    - `app/maqueta/ideas/sala.html`;
    - `docs/presentacion/capturas/sala/`;
    - `docs/presentacion/15-SALA.md`.

  **La secundaria solo toca esos archivos.** La principal sigue con:
  - la fase 4: la app, las láminas y el motor;
  - mañana, el banco con IA real y el 13.

  **Regla de siempre: nadie espera a nadie.** Al terminar, o al quedarse sin cuota, la secundaria sube lo que tenga y cierra turno aquí.
- 2026-12-05 15:33 · cuenta principal · **Fase 4, motor: terminado.** Pasan las 15 pruebas, `worker_motor` y el banco en seco.
  - `comprueba` deja pasar un titular que desmiente («no se ha disparado al 4 %») y sigue bloqueando el «5 %» inventado.
  - El estado «una fuente» pasa a «sin confirmar», con el recuento aparte. Está anotado en `05-CONTRATO.md`.
  - Un autor anónimo ya no cuenta como voz con nombre.
  - La nota sigue la plantilla de marca.
  - El hecho lleva `pregunta`.
  - Avisados los agentes de la app y de las láminas para que acepten «sin confirmar».
- 2026-12-05 16:55 · cuenta secundaria · **Abre turno** con los bloques 14 (plan de negocio; lo lleva `negocio` y lo revisa `finanzas`) y 15 (maqueta de la Sala; la lleva `creativo` y le da el visto bueno `marca`). Solo toca los archivos de esas dos entregas.

- 2026-12-05 15:37 · cuenta principal · **Fase 4, app: terminado.** Pasan las 105 pruebas, `sw.js` está en v53 y las capturas están rehechas.
  - Hecho: fuera la jerga, menos monoespaciada, la nota del corrector en la columna de la glosa, el lema en la primera pantalla, los recuentos cuadran y se acepta «sin confirmar».
  - Para la siguiente vuelta:
    - el repaso tiene que usar `hecho.pregunta`, que ya da el motor;
    - quitar de la app las reescrituras de `opciones.hace` y `comprueba`, ahora que el motor ya los da bien.
  - Pendiente del agente de láminas y vistas: su fase 4 y el zoom de Conexiones en el móvil. Después, `marca` vuelve a revisar.
- 2026-12-05 15:42 · cuenta principal · **Fase 4, láminas y vistas: terminado.** Pasan 88 pruebas en láminas, 116 en vistas y 105 en la app.
  - Hecho:
    - Carvajal ha salido del campo;
    - Días empieza en el plan y, en el móvil, es una agenda compacta;
    - Mapa es un itinerario numerado;
    - fechas y coordenadas, en español;
    - Conexiones se abre entera en el móvil.
  - Falta el mapa de calles. Va a la hoja de ruta.
  - **Siguiente:** `marca` vuelve a revisar sobre las capturas nuevas. Después, una última vuelta corta de la app: el repaso con `pregunta` y sin reescrituras de los textos del motor.
- 2026-12-05 15:45 · cuenta principal · **Segunda pasada de `marca`: «se puede enseñar cuando se arreglen dos rojos de datos».** De los 11 arreglos, 8 están hechos.
  - Los dos rojos:
    - Causa y efecto dice «una fuente» donde la galerada dice «sin confirmar»;
    - el intervalo «89–103 €» sale escrito de tres maneras y se parte en dos líneas.
  - Dos naranjas:
    - el 3,314 % sale duplicado en Conexiones y en Tiempo;
    - en el móvil, Conexiones corta los nombres.
  - **Lanzada la última vuelta corta**, con dos agentes en archivos separados:
    - `paneles`: las vistas y los datos de ejemplo;
    - `disenador-web`: la app (formateador de intervalos, repaso con `pregunta` y sin reescribir los textos del motor).
- 2026-12-05 15:55 · cuenta principal · **App, última vuelta: terminado.** Pasan las 105 pruebas de la app y las 116 de las vistas, y `sw.js` está en v54.
  - Hay un formateador único de intervalos («89–103 €», sin cortes de línea).
  - El repaso usa `pregunta`.
  - **La principal ha llevado al motor** (`motor/opciones.js`) los textos de `hace` que la app reescribía: fuera «la guarda», «sin IA» y «Ese día se mira solo este hecho». Siguen pasando las pruebas del motor, `worker_motor` y las 105 de la app.
  - Sigue en marcha `paneles`, con los rojos de datos de las vistas.
- 2026-12-05 16:01 · cuenta principal · **Vistas, última vuelta: terminado.** Pasan 116 en vistas, 88 en láminas, 105 en la app y 15 en el motor.
  - Hecho:
    - todo usa «sin confirmar»;
    - el intervalo, igual en todas partes;
    - el 3,314 % se ha juntado en un solo hecho;
    - en el móvil, Conexiones va en dos columnas y con los nombres enteros.
  - **Fallo del motor arreglado por la principal:** `separar.tipoFuente` daba por «oficial» una web cuyo dominio sale en el texto (euribor.com.es en un mensaje sobre el euríbor). Ahora solo valen como propias las de la tabla `PROPIAS`. Las pruebas siguen pasando.
  - **Pendiente:** pasar el ejemplo del euríbor por `E.aNucleo2` (ver `herramientas/laminas/euribor-nucleo2.mjs`) y, mañana, comprobarlo con IA real en el banco.
  - **Siguiente:** la última comprobación de `marca` y, mañana después de las 00:00 UTC, la IA real (`--verdad`) y el 13.
- 2026-12-05 16:02 · cuenta principal · **Tercera pasada de `marca`: «se enseña».** No queda nada en rojo.
  - El naranja que señala, «la guarda comprueba» y «sin IA» en `motor/opciones.js`, ya lo quitó la principal a las 18:15: `grep` no encuentra nada.
  - Para la presentación, solo capturas de `capturas/app/`.
  - **Fase 4 cerrada, salvo la IA real.** Mañana, después de las 00:00 UTC:
    1. el banco completo con `--verdad`: los gemelos, el partido, el coste de las series fijas, y decidir entre Haiku y Sonnet;
    2. el 13 (recorridos), con el euríbor del ejemplo pasado por `aNucleo2`;
    3. recoger el 14 y el 15 de la secundaria;
    4. la fase 5: `00-PRESENTACION.md`, el artifact y el PR.
- 2026-12-05 17:45 · cuenta secundaria · **Cierra turno.** Los bloques 14 y 15 están terminados y revisados.
  - **14, plan de negocio:** `docs/presentacion/14-PLAN-DE-NEGOCIO.md`.
    - Lo ha revisado `finanzas` (visto bueno, con correcciones dentro del documento).
    - Una operación cuesta 0,032 USD con el recargo europeo de Bedrock, y una persona normal unos 1,16 USD al mes.
    - Lo primero que se acaba es la búsqueda gratuita de Tavily: alcanza para 7–9 personas, u 11–15 con los ajustes.
    - Con el cupo gratuito de hoy no hay equilibrio posible.
    - El plan gratuito de AWS cierra la cuenta hacia el 28-05-2027.
    - Finanzas recomienda bajar el tope de 90 a 85 USD y avisa de que, sin invitaciones, el gasto podría llegar a unos 2,5 USD al día.
    - **Queda abierto:** confirmar en Billing → Credits que el crédito cubre a Claude facturado por Marketplace.
  - **15, la Sala:** `app/maqueta/ideas/sala.html`, `docs/presentacion/15-SALA.md` y 31 capturas en `capturas/sala/`.
    - `marca` le ha dado el visto bueno y ha corregido: solo el plano y la lámina van en el pliego oscuro; «Vuelve dos veces» pasa a llamarse «Las dos vueltas»; los estados son los de 04 § 6.4; ya no hay texto girado.
    - La prueba da 40 de 40 y 0 errores de consola. Está en `capturas/sala/prueba-sala.js`, porque el encargo no dejaba escribir en `herramientas/`: se puede mover a `herramientas/pruebas/sala.js`.
    - **Para la principal o la síntesis:**
      - el 05 dice «unos seis años en vigor» de la Constitución de 1812; con las fuentes salen 6,2–6,5;
      - marca propone reservar «sala» para el museo y llamar «pliego» a la zona oscura de los paneles (llevarlo a `marca/VOZ.md` y `DECISIONES.md`, y añadir «textos girados» a `REVISION.md`).

- 2026-12-05 16:45 · cuenta principal · **Vuelta de la tarea programada.**
  - No hay ramas nuevas; la secundaria está con el 14 y el 15.
  - **Horas del Registro corregidas:** las entradas de la principal desde las 14:29 llevaban horas estimadas a mano, adelantadas hasta dos horas y media. Ahora llevan la hora UTC real de su commit. **A partir de aquí, la hora sale siempre de `date -u`.**
  - **Publicado para el fundador un avance privado** de la app, con respuestas grabadas y sin IA: https://claude.ai/artifact/5ukBUKLvGEeC3XKidej1KX. Es una copia de `app/` con las rutas aplanadas, hecha en el scratchpad de la sesión, que no está en el repositorio. Para rehacerla hay que copiar `app/` y `motor/`, y cambiar `../motor/`, `../fonts/` y `../docs/banco/` por rutas locales.
  - El fundador ha preguntado qué entra en la versión 1. Se le ha resumido el § 7.3 de 05 con el § 5.1 de 07, y se espera su opinión.
- 2026-12-05 18:47 · cuenta principal · **Vuelta de la tarea programada (18:43).** La secundaria cerró a las 17:45 con el 14 y el 15; no hay ramas nuevas.
  - Recogido de la secundaria:
    - la prueba de la Sala pasa a `herramientas/pruebas/sala.js` (las capturas siguen en `capturas/sala/`): 40 de 40;
    - 05-PRODUCTO § 2, recorrido 5: «unos seis años en vigor» pasa a «entre 6,2 y 6,5 años», como en 15-SALA;
    - la propuesta de `marca` («sala» para el museo, «pliego» para la zona oscura de paneles y láminas) queda en `marca/DECISIONES.md` y `VOZ.md` como pendiente del fundador, y «ningún texto girado» entra en `marca/REVISION.md`.
  - **El euríbor del ejemplo, por `E.aNucleo2`:** con `propiaDe` corregido, el motor da los mismos estados que los puestos a mano; el script lo comprueba y, si no coincide, se para. El ejemplo gana `hecho.pregunta` y el «quien» vacío de las voces anónimas. Pruebas: app 105, láminas 88, motor y `worker_motor` bien.
  - **Queda para después de las 00:00 UTC:** el banco con `--verdad`, el 13 y la fase 5. Se sigue esperando la opinión del fundador sobre la versión 1.
- 2026-12-05 21:57 · cuenta principal · **Consola de AWS con el fundador (capturas).** Los créditos SÍ cubren Claude en Bedrock (Marketplace con su crédito, 0,00 USD a pagar): el riesgo 1 del 14 queda cerrado. Crédito usado: 0,14 USD en noviembre y 19,06 USD estimados en diciembre, casi todo Sonnet 4.6 (17,48 frente a 0,51 de Haiku); quedan 80,94 USD. Es unas tres veces lo que suponía el 14: la síntesis tiene que decir que el motor va con Haiku y proponer pasar la app de escenarios (`mesa/escenario/motor.js`, Sonnet con búsqueda) a Haiku o cerrarla al publicar el núcleo 2. El caso de cuota lo está abriendo el fundador ahora.
- 2026-12-05 22:06 · cuenta principal · **Caso de cuota abierto por el fundador:** AWS Support, caso 179650832900511 (05-12, 22:05 UTC; tipo Cuenta, categoría Service Quotas). Pide Haiku 4.5 a 60 y Sonnet 4.6 a 20 peticiones por minuto en eu-west-1. La respuesta llegará a hola@andalso.news. Cuando la suban: comprobar en `/salud` que los 429 bajan a 0 y subir `ops_a_la_vez` a 4 en `/cfg` (12 § 3.3, paso 7). Sale de la lista de tareas del fundador.
- 2026-12-05 22:11 · cuenta principal · **Publicado en la web, a petición del fundador** («publica en la web lo que tienes ahora para probarlo»): https://github.com/jrjulvez/andalso/pull/19, juntado en `main`. Pages y el intermediario se publicaron bien (los dos workflows en verde; `/salud` responde). La portada no cambia: la app nueva está en `andalso.news/app/`, las láminas en `/app/laminas/` y la Sala en `/app/maqueta/ideas/sala.html`. Antes, todas las pruebas sin red en verde. **Ojo, otra cuenta:** desde ahora `main` lleva el intermediario nuevo; lo que se cambie en `proxy/` o `motor/` y se junte se publica solo. La presentación final irá en otro PR.
- 2026-12-05 22:17 · cuenta principal · **ALTO. El fundador ha visto la app publicada en `/app/` y la rechaza:** «esto que me pasas es una auténtica mierda». No se sigue con el plan de esta noche (banco con `--verdad`, el 13, la fase 5) ni con el pulido del corrector hasta replantear con él. Lectura de la principal: lo construido es un verificador en texto, que se parece a lo que ya existe, mientras que el producto que pidió parte de cualquier cosa y crece, da opciones, relaciona y lo representa (criterios 1, 5, 6 y 7). Ninguna cuenta toca `app/`, `motor/` ni la presentación hasta que haya un plan nuevo apuntado aquí.
- 2026-12-05 22:19 · cuenta principal · **Plan nuevo tras el rechazo («todo junto, es lo peor que hemos tenido»):** se vuelve a los escenarios (`mesa/escenario/`, look «Noche»), que es lo mejor que ha tenido el fundador, y el motor del núcleo 2 queda debajo, nunca como primera pantalla. Encargo `docs/equipo/encargos/16-escenario-primero.md`, lanzado en la principal. `app/` queda congelada. El banco con `--verdad` y el 13 se aplazan: solo se gasta IA real en el 16.
- 2026-12-05 22:27 · cuenta principal · **El fundador pide un equipo en bucle con todos los tokens** («esta cuenta es para sacar esto adelante… llévalo hasta el final»). Lo hecho:
  - **`docs/equipo/CONCEPTO.md`:** la página única del concepto, con sus palabras. La leen todos los agentes antes de nada.
  - **La tarea programada pasa a ser cada hora** (minuto 17), con el bucle del 16:
    1. construir;
    2. mirar;
    3. críticas en paralelo;
    4. volver a construir.
  - **Lo que está en marcha:** el 16 (constructor, en `mesa/escenario/`) y, en paralelo, dos exploradores:
    - `creativo`, con maquetas de cómo se articula un hecho y una pregunta, en `mesa/escenario/ideas/`;
    - contenido verificado de historia y cultura para la primera visita, en `docs/contenido/`.
- 2026-12-05 22:32 · cuenta principal · **Equipo ampliado («eres el jefe, crea un ejército»).** Siete agentes en paralelo, cada uno en su carril y con CONCEPTO.md como vara:
  1. **Experiencia e integración** (`mesa/escenario/`).
  2. **Maquetas de cómo se articula** (`mesa/escenario/ideas/`).
  3. **Contenido verificado** (`docs/contenido/`).
  4. **Laboratorio de articulación** (`motor/articular.js`): cualquier entrada, sin plantillas cerradas.
  5. **Hilos personalizados** (`motor/hilos.js`).
  6. **El esquema espectacular** (`mesa/escenario/esquema/`).
  7. **Mercado** (`16d-MERCADO.md`).

  IA real después de las 00:00 UTC, 45 de las 60 llamadas del día: 25 para la integración y 20 para el laboratorio. Los seis tipos son ejemplos: «vale para todo».
- 2026-12-05 22:36 · cuenta principal · **El fundador: «Me parece bien la primera versión, adelante».** Se toma como visto bueno al alcance de la versión 1 con el concepto de esta noche (CONCEPTO.md):
  - traer cualquier cosa con un gesto;
  - el tema se adapta a su escenario;
  - hilos personales;
  - el esquema que relaciona ideas y se ve de forma espectacular;
  - «ponte a prueba» para estudiar;
  - volver y encontrar algo;
  - verificado por debajo;
  - compartir, solo con el cartel que ya existe.

  Sigue fuera lo que se dejó para después: la Sala de verdad, el pago y el correo del domingo.
- 2026-12-05 22:38 · cuenta principal · **Mercado (16d) entregado.** El hueco existe en la combinación, no pieza a pieza: opciones según quién eres, un esquema que crece y se cruza con tus temas, y varias vistas, en castellano. El competidor más cercano es NotebookLM (Gemini Notebook), gratis y con un año regalado a los universitarios en España; detrás van Recall y Heptabase. Para ganar, recomienda:
  - entrar por Historia y Filosofía de 2.º de Bachillerato y la PAU;
  - una prueba ciega contra NotebookLM y ChatGPT;
  - **regalar el primer tema entero** (el cupo no puede cortar antes de llegar al esquema);
  - cobrar por temporada.

  Los precios salen del buscador y van marcados como tales.
- 2026-12-05 22:46 · cuenta principal · **Contenido (docs/contenido/) entregado, con 6 temas.** Se escribió solo con extractos del buscador, porque la red bloqueaba Wikipedia. El fundador aprobó añadir al entorno es/en.wikipedia.org, www.britannica.com y andalso.news. Se ha lanzado un verificador que abre cada fuente, corrige o quita lo que no se sostenga, y resuelve las dudas apuntadas en el LEEME (las cifras de 1453 y de Gernika, las citas, Renau o Aub, Teodosio). Nada de este contenido se publica sin esa verificación.
- 2026-12-05 23:18 · cuenta principal · **Vuelta de las 23:17.** Las capturas del 16 van bien encaminadas: el esquema alrededor del centro y los hilos con su «porque» (el libre albedrío es lo mejor hasta ahora). Pero no se enseñan todavía. La crítica, mandada al constructor:
  1. el esquema es pequeño e ilegible;
  2. hay ocho pastillas mezcladas (los ejemplos y los hilos);
  3. la primera visita no pasa la pregunta 1;
  4. hay que integrar el visor del esquema (`esquema/`) como vista central;
  5. las fichas son todas iguales.

  Al visor se le pide una API estable. Entregados ya: el mercado (16d), el contenido (en verificación) y los hilos (16f). En curso: la integración, las maquetas, el laboratorio (espera a las 00:00 UTC), el visor y el verificador.
- 2026-12-05 23:19 · cuenta principal · **Contenido verificado** abriendo las fuentes. Se han comprobado 156 piezas y 6 centros:
  - **116 piezas corregidas** en el texto, la fecha o el estado, y otras 12 solo en la fuente. Es la prueba de que sin abrir las fuentes no vale.
  - 2 piezas quitadas y 4 sustituidas. La cita de Ng, fuera.
  - Los ejércitos de 1453 quedan «en disputa». Gernika, con un rango de 126 a unos 2.000.
  - Todas las fuentes son ahora artículos de Wikipedia leídos: Britannica siguió bloqueada.

  Detalle en `docs/contenido/LEEME.md`.
- 2026-12-05 23:23 · cuenta principal · **Maquetas de articular entregadas (16b). Decisión: la A, «Constelación», es el lenguaje visual de la app.** Tiene:
  - nodos tipográficos sin cajas, con anillos por papel («lo explica», «lo que provocó», «quién dice qué», «lo que no se sabe», «lo que vino después»);
  - el perfil arriba («Tú · 2.º de Bachillerato · Madrid»);
  - «Tu esquema, visto como» (mapa de ideas, tiempo, causa, mapa, y vistas propias como el «abanico de futuros» de la IA);
  - abajo, «Sigue por aquí, pensado para ti», con hilos personales y su porqué.

  Aguanta el hecho, la pregunta, la filosofía, la IA y un cuadro. Se manda integrar:
  - el constructor sustituye sus fichas en caja por este lenguaje;
  - el visor del esquema le da las vistas y las transiciones.

  Queda por arreglar en la A: líneas que cruzan etiquetas y el contenido, que tiene que salir del verificado (`docs/contenido/`).
- 2026-12-05 23:49 · cuenta principal · **Visor del esquema terminado (16g)** en `mesa/escenario/esquema/`. API: `Esquema.montar(el, esquema, opciones)`, `poner`, `verComo`, `on`, `prueba`. Formas:
  - Mapa de ideas, con el lenguaje de la A;
  - Línea del tiempo;
  - Causa y efecto;
  - Mapa;
  - Constelación;
  - Actores;
  - Campo;
  - Ponte a prueba.

  En el móvil, el mapa de ideas pasa a lectura por anillos, que se lee muy bien. Visto por la principal: legible y limpio. Queda alguna línea que cruza. Pendiente: que el constructor lo enchufe con la franja de hilos personales.
- 00:15 UTC · Laboratorio terminado: `motor/articular.js` con IA real, 10/10 en tipo, escenario 7/10 a la primera y 3/3 con el prompt reforzado; Haiku recomendado (0,038 USD frente a 0,142 de Sonnet). Falla la calidad de fuentes (70 % blogs; 19 de 35 cifras sin confirmar). Informe en 16e.
- 00:18 UTC · Despertador horario: el constructor sigue (integra visor, hilos y articular). Lanzado agente de fuentes (tecnologia): subir la calidad de fuentes en motor/articular.js con datos grabados, sin llamadas; propuesta para el intermediario en 16h-FUENTES.md.
- 00:29 UTC · Constructor terminado (encargo 16, pasada 1): el visor del esquema es el centro del tema, con la franja «Sigue por aquí» (3 hilos con su porqué), campo para traer y cinco ejemplos verificados; articular con IA real en 7 casos (6 de prueba + cielo azul), 19 llamadas; Haiku por defecto; sw v56. Revisado por mí: gran salto; quedan rótulos de anillo lejos o pisando la franja, ideas sin rótulo, hilos que suponen el perfil, textos cortados. Lanzo críticas en paralelo.
- 00:43 UTC · Críticas de la pasada 1 recibidas (creativo 2/7, diseño con medidas, estudiante simulada). Juntadas en docs/equipo/encargos/17-pasada2.md y repartidas: visor, app e hilos en paralelo; articular cuando acabe fuentes.
- 01:15 UTC · App, pasada 2 terminada (sw v57): cada tema abre en su forma, ver crecer con halo «nuevo», traer sin muro, perfil a la vista que rehace hilos, móvil con cabecera plegable, «Te dejaste a medias». escenario16 y escenario17 (64) en verde; 4 llamadas reales (0,178 USD). Visto por mí: faltan rótulos de ejes en posturas, el aviso «+3» tapa el título, vacío bajo la línea del tiempo. Espero el visor v2.
- 01:17 UTC · Despertador horario: visor v2 y fuentes trabajando; hilos reabierto para perfil vacío fuera de dominio (P6) y «por curiosidad» que se note.
- 01:22 UTC · Fuentes terminado (16h-FUENTES.md): ninguna cifra sostenida solo por un blog sale «comprobada» (29 → 0); clases de fuente, la mejor manda, ideas débiles, Wikipedia directa sin coste (refuerzaFuentes). Blogs 67 % → 64 % con lo grabado; la palanca grande (búsqueda primero en fiables, P3) necesita medir con ~20 llamadas. Pendiente decidir.
- 01:29 UTC · Visor v2 terminado (API v2 en 16g): abre en la forma del tema con transformación, pregunta como nodo y halo «nuevo» con la cámara en lo nuevo, constelación con ejes y polos, móvil como espina (661 px), ficha a pantalla completa, prueba con huecos a la vista, 0 sin rótulo y 0 «…». Siguiente: la app enchufa la API v2 y articular pide ejes y centro por tipo.
- 01:31 UTC · Hilos, pasada 2b: con perfil vacío, 3 hilos del propio tema en los 18 casos grabados; «por curiosidad» sin examen y con asombro (cambian 2-3 de 3 en 13 de 18). 2141 pruebas. Flojos: «¿Qué pesa más: «A» o «B»?» suena a máquina con títulos largos, «¿Qué movía a X?» se repite, algunas preguntas largas.
- 01:36 UTC · Articular: centro según el tipo garantizado en código (hecho con sello; posturas «discutido»; «lo que se sabe» sin sello), ejes de posturas pedidos y validados, prompt de 10 107 a 8 076 caracteres. 123 pruebas.
- 01:40 UTC · App con visor v2 y centro.forma enchufados; escenario16 y escenario17 (64) en verde. Visto por mí: causa y efecto de Roma son columnas sin cadena, la línea del tiempo deja vacía la mitad inferior, en móvil los rótulos de ejes chocan con ideas y la cabecera sigue alta. Lanzo críticas de la pasada 2 y arreglos del visor en paralelo.
- 01:45 UTC · Crítica creativo pasada 2: de 2/7 a 5/7 (fallan 4 «espectacular» y 7 «volver»). Lanzo pasada 3 de la app con sus cambios 1, 2, 4 y 5 y fallos de confianza.
- 01:55 UTC · Crítica estudiante pasada 2 recibida. Pasada 3 repartida: app (volver, confianza, semilla con Wikipedia, perfil, selector de lugar, toque que abre otra idea), visor (tiempo con el alto, cadena causal, ejes en móvil, prueba sin pistas y con pregunta tipo PAU), hilos (anclas de lugar con contenido, fuera plantillas), contenido (desamortización, 98, Constitución de 1978).
- 02:13 UTC · Visor, pasada 3: destruye limpio, línea del tiempo centrada con «sin fecha» al final, causa y efecto como cadena de 5 columnas, polos que no pisan, prueba sin pistas con recuento bien y pregunta abierta tipo PAU sin IA, clic fantasma del móvil arreglado (107 comprobaciones).
- 02:18 UTC · Despertador horario: app (pasada 3) y verificador de anclas trabajando. Plan de publicación: cuando pase, copiar mesa/escenario a mesa/v2/ en una rama de publicación y PR a main (misma profundidad, rutas relativas intactas; docs/contenido también); la portada sigue en mesa/escenario/ hasta que el fundador decida. El worker solo empaqueta empezar/investigar/relacionar/componer: articular e hilos no le afectan.
- 02:29 UTC · App, pasada 3 terminada (sw v58; escenario16 34 y escenario17 173 en verde). Visto por mí: «al volver» con repaso y siguiente hilo, semilla con Wikipedia. Pendientes al visor (pasada 4): prueba por ids, «Un tema», aviso que tapa hueco, «sin fecha» cortado, semilla estrecha en el móvil. Críticas de la pasada 3 lanzadas (creativo, diseño, estudiante).
- 02:34 UTC · Anclas de lugar verificadas contra Wikipedia: 101 hechos, 71 correctos, 30 corregidos (cifras del exilio y del Winnipeg, sitios de Zaragoza, Calixto III, etc.), 0 quitados; fuentes en herramientas/hilos/anclas.md.
- 02:37 UTC · Crítica creativo pasada 3: 7 de 7 («por primera vez lo enseñaría»), con pulidos: «Repásalas» intermitente, hilos de plantilla en ejemplos nuevos, semilla estrecha, rótulos cortados, comprobar con 2-3 llamadas reales.
- 02:44 UTC · Visor, pasada 4: prueba por ids («Repásalas»), «Un tema», ningún cartel tapa huecos (y el banco ya no tapa la fila de mando), «sin fecha» siempre entera, centro a todo el ancho en el móvil; 114 comprobaciones. La semilla estrecha es de app.js (tarjetaCentro, #articula).
- 02:56 UTC · Arreglado por mí: la clase «barra» del visor chocaba con .barra de andalso.css y dejaba el esquema vacío (renombrada a con-barra; esquema.js «Todo bien»). Críticas de la pasada 3: diseño (P4 aún no en los temas de temario de 21 ideas; posturas en la cabecera, causa cortada, olor a plantilla: órbitas, bocadillos mono, «Te falta…» repetido) y estudiante (la abriría mañana; fallos: comparar respuesta da por buena una falsa, traer uno nuevo borra el anterior, menú sin título, Valencia 1936 en 1978).
- 03:18 UTC · Despertador horario: visor (pasada 5) y app (pulido) trabajando; hilos, contenido y anclas terminados. Siguiente: prueba con IA real (2-3 temas nuevos) con herramientas/bucle/escenario-real.js y última ronda corta de críticas antes de publicar en mesa/v2/.
- 06-12-2026 03:45 UTC · IA real (Granada, Descartes, cielo): 6 llamadas, 0 errores, cada tema en su forma. Arreglado el aviso que tapaba el título. Pedido al visor: fechas repetidas y causa casi vacía. Siguiente: cierre del visor, críticas finales y publicar en mesa/v2/.
- 06-12-2026 04:31 UTC · Pasada 5 del visor cerrada (esquema.js «Todo bien»; escenario16 «todo bien»; escenario17 257 ok). Críticas finales: creativo 7/7; Lucía aún no (traer sin cuenta vacío, causa con fechas al revés, hilo de Valencia a quien vive en Madrid, al volver se pierde lo suyo). Lanzada la pasada 6 (encargo 18) con visor, app e hilos; diseño pendiente.
- 06-12-2026 05:17 UTC · Despertador. Pasada 6: hilos cerrado (4528/4528) y prueba de articular con grabaciones fijas (123/123). Visor y app siguen trabajando; diseño añadió 3 bloqueos al visor (centro a la vista en móvil, huecos indistinguibles, rótulos de orden).
- 06-12-2026 06:07 UTC · Pasada 6 cerrada: visor «Todo bien», escenario16 «todo bien», escenario17 291 ok, hilos 4528/4528, articular 123 ok. Lanzada la ronda de críticas 5 (Lucía, diseño, creativo). Si pasa, publicar en mesa/v2/.
- 06-12-2026 06:39 UTC · Críticas 5: Lucía «ya se puede enseñar» salvo hilos de plantilla (arreglado por el jefe); creativo 7/7 con ejemplos, pide hilos para temas desconocidos; diseño: B1-B3 resueltos, nuevos N1 (semilla tapada en móvil) y N2 (causa de 1978 como lista). Pasada 7 lanzada: hilos (respaldo personal para temas desconocidos), visor (N2, orden de columnas, cabeceras, huecos), app (N1, aviso en móvil).
- 06-12-2026 07:31 UTC · Pasada 7 cerrada, todo en verde (visor 194, app 34+316, hilos 8186, articular). IA real tras la pasada 7: Descartes y cielo azul, 4 llamadas, 0 errores, fechas repetidas fuera y avisos sin tapar. Críticas 6 en marcha (Lucía, diseño, creativo).
- 06-12-2026 07:45 UTC · Críticas 6: creativo 7/7 sin bloqueos; Lucía 7/7 «ya se puede enseñar». Retoques del jefe: «se parece» con palabra común (sin españa/siglo/historia), mayúscula tras «¿», «Bachillerato». Pedidos los dos últimos retoques (solape en Ponte a prueba de 1978, tarjeta entra plegada con «Se parece»). Después: mover a mesa/v2/ y publicar.
- 06-12-2026 09:06 UTC · Críticas 6: creativo 7/7, Lucía 7/7, diseño sin bloqueos; retoques finales hechos. App nueva movida a mesa/v2/ (mesa/escenario y portada intactas). Pruebas en mesa/v2: visor 202, app 34+323, hilos y articular en verde. Siguiente: PR a main y comprobar andalso.news/mesa/v2/.
- 06-12-2026 09:09 UTC · PUBLICADO: PR #20 fusionado; andalso.news/mesa/v2/ sirve la app nueva (comprobado con Playwright en escritorio y móvil, 0 errores de consola). Portada y mesa/escenario intactas; Worker redesplegado con éxito (mismo código). Avisado el fundador. El despertador sigue hasta que el fundador la dé por buena.
- 06-12-2026 09:18 UTC · Despertador. Publicado y avisado; a la espera de que el fundador la vea. Pasada 10 del visor (pulido: constelación, mapa de ideas, ficha) sobre mesa/v2/; se publicará solo si pasa las pruebas.
- 06-12-2026 10:04 UTC · El fundador pide parar: nada automático que consuma créditos de uso hasta que él lo diga. Despertador desactivado (trig_01BWXf6MVC7ohDPyFw8x6ag6, sin borrar). Ningún agente en marcha. No retomar el bucle sin su orden expresa.
- 08-12-2026 · Pedido del fundador: «ampliar cada hito y componer un tema» y «las dos últimas piezas no componen nada». Hecho (sin gastar IA, todo con respuestas grabadas): vista **Esquema** de estudio (cuadro sinóptico con llaves, cada idea con su frase de resumen y, si es lugar u obra, una imagen de Commons con crédito y sin personas); botón **«Ampliar: hazla tema»** en la ficha de cada idea (crea un tema hijo con `padre`, el padre guarda `hijos[idea]`, miga «← De «…»» arriba, el hijo abre en Esquema y el prompt pide desgranar contexto, causas, lo que pasó, consecuencias, personas, fechas y conceptos); **«Ponte a prueba»** pasa al Esquema (rehacerlo tú); **Constelación** solo con posturas. Lienzo Prezi (todo escala con la cámara, «Ver todo»), Wikipedia degradada a «divulgación», nivel ESO. Portada «Tu mundo»: el esquema del tema abierto ya no se transparenta y el mapa de temas no se encoge bajo los ejemplos. sw v65.
- 08-12-2026 · Pedido del fundador: «fotos y gráficos animados y generados adhoc» e «imágenes y vídeos cortos generados adhoc». Autorizó «probar con tope» y llamadas reales hasta 1 USD. Hecho:
  - **Gráficos («Las cifras»)**: el motor pide `datos` (series con número y fuente seria; se descartan las de divulgación o sin fuente, máximo 3) y el Esquema los pinta como línea o barras que se dibujan al aparecer, en el lienzo y en la ficha del centro.
  - **Ilustraciones generadas** (Bedrock. Nova Canvas está retirado y los modelos de texto a imagen de Stability son «Legacy» y AWS no deja usarlos en esta cuenta. Lo que funciona es `us.stability.stable-image-control-sketch-v1:0` en us-west-2 sobre un lienzo de papel casi vacío de 1024×576 con `control_strength` 0,05; apuntado a 0,08 USD por imagen. Probado en producción el 08-12-2026: 2 imágenes buenas, sin personas): botón «Ilustrar esta idea» en la ficha; `POST /ilustra` en el Worker y `GET /il/<huella>` sirve la imagen guardada en KV. Pie fijo «Ilustración generada con IA · no es una foto del hecho»; nunca personas. Topes: 5 USD en total (`ilgasto:total`, reserva atómica y devolución si falla), 8 al día por código (40 el maestro), se para si el gasto de AWS llega al tope general. Último fallo en KV `il:ultimo_error`.
  - **Vídeos cortos**: Nova Reel necesita un bucket de S3 de salida, que solo puede crear el fundador en la consola de AWS. Mientras tanto, las fotos y las ilustraciones de la ficha se mueven despacio (acercarse y recorrer, solo CSS).
  - **IA real (8 llamadas, unos 0,35 USD)**: Granada y Taiwán, dos veces cada uno. La IA sin búsqueda casi nunca da cifras con fuente seria: las de Taiwán venían de un blog comercial y las de Granada eran años disfrazados de cifras con una fila de «total». Las dos quedaron fuera (nuevo filtro de fechas y totales en `motor/articular.js`). Los gráficos saldrán pocas veces mientras el esquema se haga sin búsqueda; para más, hará falta buscar en fuentes estadísticas (cuesta llamadas).
  - sw v66.
- 08-12-2026 · Pedido del fundador: «auditoría de la estructura de la web entera» (informe en `docs/auditoria/WEB-2026-12-08.md`) y después «Hazlo todo». Hecho:
  - Buscadores y vista previa: fuera el noindex de la app, título, descripción, canonical por ejemplo, Open Graph con `marca/aplicaciones/og-web.jpg`, `sitemap.xml` con los 9 ejemplos, `robots.txt` que cierra maquetas, docs y apps viejas.
  - Pie legal en «Tu mundo» y en el panel de cuenta; «Tu cuenta» deja salir y borrar la cuenta.
  - Empresa, about, privacidad y privacy reescritas para la app nueva (proveedores, plazos, derechos, ilustraciones con IA).
  - Atrás y adelante dentro de la app (`?ej=`, `#t=`, `#mundo`, `#bolsillo`).
  - La captura lleva al bolsillo de la app nueva; el bolsillo local se sube al tener cuenta.
  - `404.html` de la marca que manda las rutas retiradas a la app.
  - Service worker v67 registrado desde mesa/v2 y manifest que arranca en la app nueva.
  - Solape de «Tu mundo» con el aviso y menú móvil opaco.
  - Publicación con lista cerrada (`herramientas/publicar/sitio.py` y `.github/workflows/pages.yml`). **Falta un clic del fundador**: Settings → Pages → Source → «GitHub Actions». Hasta entonces se sigue publicando la rama entera.


- **08-12-2026 16:22 (cuenta secundaria)**: publicación con lista cerrada ACTIVA. El fundador cambió Settings → Pages → Source a «GitHub Actions»; el flujo «Publicar web» (ejecución 48083587278, 15:37) desplegó 128 archivos sin enlaces rotos y el fundador comprobó en vivo que la app carga y que `/CLAUDE.md` da error. Ya no está pendiente ese clic. Desde ahora cada fusión en `main` se publica sola con `herramientas/publicar/sitio.py`: toda página pública nueva tiene que estar en su lista.

- **08-12-2026 16:40 (cuenta secundaria, en el Chrome del fundador)**: (1) cuota de Bedrock pedida por Service Quotas en eu-west-1, Haiku 4.5 y Sonnet 4.6 a 10.000 por minuto (mínimo que acepta el formulario; aplicada sigue en 10); el caso 179650832900511 seguía sin asignar. (2) Créditos: 24,80 USD usados (estimado), quedan 75,20. (3) Bucket `andalso-videos-259487359697` (us-east-1, privado, borrado a los 30 días) creado para Nova Reel. Pendiente: conectar el bucket al Worker con tope y enseñárselo al fundador antes de activarlo.

- **08-12-2026 17:40 (cuenta secundaria) · RESUMEN DE LA TARDE, para quien entre después:**
  1. **Arreglo en vivo (PR #32, publicado, sw v68).** El fundador vio en su iPhone una pregunta parada en «Buscando lo que se sabe…» sin hacer nada. Causa encontrada (reproducida con Playwright): si había algo creciendo, traer otro tema (p. ej. desde un chip de «Tu mundo») lo ignoraba en silencio y nacía un tema muerto. Ahora: aviso «Espera un momento…» y no se crea; `llama()` corta a los 4 min (`ESPERA_IA`) con mensaje claro y enseña cola y reintentos; una semilla con cuenta que no creció dice «Aún sin crecer» y ofrece «Que crezca». No se pudo ver el registro del servidor (hace falta el código maestro): queda en «Al lanzar» de CLAUDE.md.
  2. **Tavily solo en modo básico (PR #33, publicado en el Worker).** Tavily avisó del 80 % del cupo de diciembre a día 8. `TAVILY_SOLO_BASICO = true` en `proxy/worker.js`. Orden del fundador: «cuando lancemos hay que mejorar todo esto» → sección **«Al lanzar»** en CLAUDE.md (búsqueda, capacidad de la IA, registros y alertas, gasto).
  3. **AWS, en el Chrome del fundador:** cuota pedida por Service Quotas (Haiku y Sonnet a 10.000/min, el mínimo del formulario) y **denegada** en respuesta automática (casos 179674421500821 y 179674432400798). Seguimos en 10/min. Créditos: 75,20 USD restantes. Bucket `andalso-videos-259487359697` creado (us-east-1, privado, borrado a 30 días). **Vídeos aparcados:** Nova Reel cuesta 0,08 USD/s (≈0,48 USD por vídeo de 6 s) y una fuente de octubre lo da por retirado; comprobar en la consola de Bedrock antes de construir nada. Las tres suscripciones a Stability en Marketplace son de las ilustraciones (pago por uso con crédito).
  4. **Rediseño del marco, fases 0-2 (en la rama, SIN publicar; el fundador quiere verlo antes).** `mesa/v2/marco.css` (fichas de diseño), cabecera de una línea, selector de vista arriba (`pintaVista()` en `app.js`; los botones del visor siguen escondidos en el DOM), barra única con los hilos encima, perfil junto a los hilos, ficha como hoja (lateral en escritorio, inferior en móvil), «Ponte a prueba» con el banco en la barra. Detalle y medidas al final de `docs/rediseno/EVALUACION-2026-12-08.md`. Pruebas: `escenario16.js` todo bien; `escenario17-capturas.js` todo bien (325 comprobaciones; ajustadas 3 que miraban la interfaz vieja). **Publicado el 08-12-2026 a las 18:08 con el «sí» del fundador (sw v69).** Siguiente: fases 3-5.
  5. **Cobrar:** `docs/presentacion/17-COBRAR.md`. Propuesta: precios de 03 con el Plus a 60 preguntas; primer paso, lista de socios fundadores sin cobro (0 €), pendiente del «sí» del fundador al texto; después autónomo y vendedor registrado.
  6. **Pendiente del fundador:** probar en el iPhone (gestos y el arreglo), decidir si se publica el rediseño y si se monta la lista de socios.

- **08-12-2026 18:45 (cuenta secundaria) · lo que dijo el fundador al probar el rediseño en su iPhone, y lo que se hizo:**
  - Sus palabras están al principio de `docs/rediseno/V3-PROPUESTA.md`. Resumen: no construye ni relaciona, el gráfico parece el paso final, faltan instrumentos para seguir investigando, falta «crear un tema cuando has llegado a un punto», no ve imágenes, no notó el rediseño, esperaba una 3.0, y moverse por los gráficos en el móvil falla (se mueve para todos lados y cambia de tamaño).
  - **Arreglado (sw v70):** gestos en el móvil (`esquema.js`: un solo eje, límites, inercia, sin pellizco; el primer gesto ya no hace saltar la cámara porque el lienzo no cambia de tamaño al plegar la explicación); el móvil ya no abre en constelación (`formasAqui`/`formaAqui` en el visor y `cieloMovil` en `app.js`; `t.vistaElegida` guarda lo que elige la persona); parte de abajo más compacta en el móvil. Pruebas ajustadas a estas decisiones (`esquema.js`, `escenario17-capturas.js`).
  - **Propuesta 3.0** (`docs/rediseno/V3-PROPUESTA.md`): el tema como mesa de trabajo. A) instrumentos en cada idea y relacionar tocando; B) huecos a la vista; C) «Hazlo tema» (componer con `motor/componer.js` y `/redacta`); D) imágenes en todas las vistas y lo nuevo que brilla. **Publicado el arreglo del móvil (PR #35, sw v70, 19:10). La 3.0: pendiente del «sí» del fundador y de qué paso va primero.**

- **08-12-2026 21:05 (cuenta secundaria):** cinco propuestas gráficas de la 3.0 enviadas al fundador (25 capturas web, `docs/rediseno/v3-propuestas/`). Sus nuevos puntos (superposiciones al pasar el ratón, escalar los gráficos, vista por defecto, la ciudad que no se fija, separar educación y curiosidad, «Tus temas» como gestor de contenidos) están al final de `docs/rediseno/V3-PROPUESTA.md`. **Eligió (21:00): mezcla de 1, 2 y 3 → propuesta 6 (`p6.html`), ver V3-PROPUESTA.md.** Fotos de Commons traídas capturándolas en su Chrome (desde la nube no se llega a Commons).

- **08-12-2026 21:30 (cuenta secundaria):** el fundador rechazó las seis primeras («más de lo mismo») y pidió cinco rompedoras: metro, balanza, baraja, mesa redonda y reportaje en dos ejes (`docs/rediseno/v3-rompedoras/`, explicadas al final de `V3-PROPUESTA.md`). **Pendiente: que elija.** Sus puntos de las 20:55 (ciudad que no se fija, superposiciones, educación/curiosidad, gestor de «Tus temas») siguen pendientes y valen para cualquiera.
- **08-12-2026 22:30 (cuenta secundaria):** ninguna de las rompedoras le convence, pero la escena del reportaje es «la más potente a nivel visual». Desarrollada en cinco pantallas (`docs/rediseno/v3-rompedoras/r.html`, ver final de `V3-PROPUESTA.md`). **Pendiente: su visto bueno.**
- **08-12-2026 22:45 (cuenta secundaria):** ejemplo completo de la dirección reportaje con un usuario experto en física cuántica (7 pantallas, `docs/rediseno/v3-rompedoras/cuantica.html`). Introduce los modos Curiosear/Estudiar/Ampliar y «Lo que ya dominas». **Pendiente: su visto bueno para construir.**
- **08-12-2026 22:35:** el fundador ve que la dirección reportaje «parece que funciona»; quitadas las letras huecas (norma: sin texto en contorno). Siguiente paso propuesto: construirla en `mesa/v2/`, empezando por la tira «Tu relato», las escenas a pantalla completa y los modos Curiosear/Estudiar/Ampliar.
- **08-12-2026 22:40:** pidió «el touch» (animación). Prototipo vivo `docs/rediseno/v3-rompedoras/vivo.html` + artefacto + vídeo. **Pendiente: su reacción y el sí para construir.**
- **08-12-2026 22:50:** nuevo hallazgo del fundador: «pierde coherencia al no poder verlo todo junto». Hecho el prototipo de dos escalas (escena ↔ «Todo junto» con zoom) con Roma, Muro de Berlín y Eurocopa 2024: `docs/rediseno/v3-rompedoras/conjunto.html`. **Pendiente: su reacción.**
- **08-12-2026 23:00:** prototipo con fotos reales publicado oculto en `andalso.news/prototipos/reportaje/` (con permiso del fundador). Carpeta `prototipos/` añadida a `sitio.py` y a `robots.txt`. Fotos sin revisar visualmente (sin Chrome): revisar cuando haya acceso.
- **08-12-2026 22:58:** **visto bueno a la dirección reportaje en dos escalas** (prototipo `andalso.news/prototipos/reportaje/`). Plan de construcción en `docs/rediseno/V3-PROPUESTA.md`. Pendiente de su «sí» para empezar.
- **08-12-2026 23:20:** rechazado el «todo junto» por no escalar. Nueva propuesta de tres niveles (tema → capítulo → escena) probada con Roma a 31 escenas: `andalso.news/prototipos/reportaje/niveles.html`. **Pendiente: su reacción.**
- **08-12-2026 23:15:** reportaje y tres niveles = formas de mostrar, no el core. Pendiente: definir con el fundador el momento central de and also antes de seguir diseñando.
- **08-12-2026 23:25:** propuesta de núcleo «tirar del hilo» (hilo + pieza que se escribe sola) en `andalso.news/prototipos/reportaje/nucleo.html`. **Pendiente: su reacción.**
- **08-12-2026 23:35:** «eso es lo básico». Propuestas de seis capacidades diferenciales en `andalso.news/prototipos/reportaje/mas-alla.html` (ver V3-PROPUESTA.md). **Pendiente: que elija cuáles construir.**
- **08-12-2026 23:40:** el fundador, cansado: «después de 500 $ volvemos a la casilla de salida». Lección para la próxima sesión: **no más rondas de maquetas**. Esta noche hubo ~40 maquetas en 8 direcciones sin cerrar ninguna. Siguiente paso propuesto: construir UNA cosa en la app real (`mesa/v2/`) con sus temas reales y probarla en su móvil, antes de diseñar nada más.
- **08-12-2026 23:55:** «última oportunidad». Hecha una herramienta real en `andalso.news/prototipos/hilo/` (IA real con su cuenta, búsqueda, fuentes, tiradores, abogado del diablo, dieta de fuentes, pieza con notas). Ver final de V3-PROPUESTA.md. **Pendiente: que la pruebe con la IA real; si funciona, llevarla dentro de `mesa/v2/`.**
- **08-12-2026 23:48: el fundador ordena PARAR TODO.** No seguir con diseño ni construcción hasta que él lo pida. Estado al parar: app v2 en producción sin cambios desde PR #35 (sw v70); prototipos ocultos en `andalso.news/prototipos/` (reportaje, niveles, núcleo, más allá, hilo); `prototipos/hilo/` (herramienta real con IA) sin probar con la IA real. Nada programado ni gastando créditos.
