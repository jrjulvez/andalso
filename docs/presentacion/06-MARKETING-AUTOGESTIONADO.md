Estado: terminado (05-12, 10:12 UTC). Contiene: resumen en una página, lo que hay hoy (comprobado), las reglas, el coste real de cada canal, los ocho mecanismos, lo que no haríamos, el plan de 90 días con sus números, lo que hay que construir, el coste total, el anexo de pruebas y las fuentes.

# Marketing y publicidad que funcionan solos y gratis

Documento 06 de la presentación. Lo firma el community manager, que depende del director de marca. Fecha: 05-12-2026.
Nada de lo que hay aquí está publicado, programado ni contratado. Los precios de cada red se han comprobado el 05-12-2026 y las fuentes van al final.

---

## En una página

**La idea.** and also no compra atención. Lo que la gente construye con él (una noticia, una línea del tiempo, un mapa, un tema entero, la separación de algo que le ha llegado) sale con su enlace, y quien lo recibe puede seguirlo sin cuenta y sin gastar IA. A eso se suman una noticia del día que se publica sola en canales gratuitos y el uso en clase, que es donde los estudiantes lo aprenden y se lo pasan.

**El hueco.** Un chat responde y se olvida. Aquí, lo que haces tiene fuentes, se puede seguir y se puede enseñar. Cada cosa compartida lo demuestra, así que es a la vez el producto y su anuncio.

**Los tres mecanismos más potentes.**
1. **Lo que construyes sale con su enlace, y se puede seguir (M1).** Cada pieza publicada es una demostración del producto, y «Sigue tú este tema» convierte a quien lee en alguien que construye, sin IA.
2. **«Esto, separado» (M2).** Lo que circula por WhatsApp, separado en lo que es así, lo que es a medias, lo que no es así y lo que no tiene fuente, y devuelto al grupo con un enlace. Los mensajes repetidos salen de la caché, sin IA.
3. **La noticia del día sale sola, o se calla (M3).** Ya se paga cada mañana y no la ve nadie. Con un control en código, sale sola en una página, por RSS, en Telegram y en Bluesky. Si no pasa el control, ese día no sale.

Y para estudiantes, **el tema de clase (M5) con «Ponte a prueba» (M4)**: el profesor reparte un tema, cada estudiante lo monta a mano y lo entrega con un alias, sin cuentas ni IA, y se pone a prueba antes del examen.

**Qué hay que construir.** Siete piezas, por orden: medir; publicar lo que se construye con «Sigue tú»; la difusión de la noticia del día con su control; «Esto, separado» con caché; «Ponte a prueba»; el tema de clase; y buscadores, incrustar y la extensión en las tiendas (sección 6).

**Qué cuesta.** 0 € recurrentes adicionales. La noticia del día ya está aprobada (unos 0,12 USD al día de créditos de AWS). Chrome, 5 USD una vez, y es opcional. X no se automatiza, porque cobra por publicación.

**Qué hace el fundador.** Unas 3 horas, una sola vez: el canal de Telegram y su bot, la cuenta de Bluesky con el dominio, Search Console y Bing, las cuentas de desarrollador de Edge y Firefox, una nota de lanzamiento a unas 15 personas y dos profesores. Después, nada cada día.

**Cómo sabremos que funciona (día 90).**
- 1 de cada 10 piezas compartidas trae a alguien que construye.
- La noticia del día pasa su control 8 de cada 10 días, sin un solo error publicado.
- 300 suscriptores entre Telegram, Bluesky y RSS.
- 2 profesores y 40 estudiantes.
- 0 € gastados.

**Lo primero que se acaba si funciona.** No es el dinero. Son las 20 llamadas a la IA que hoy tienen al día todas las cuentas juntas, y las 1.000 escrituras diarias del plan gratuito de Cloudflare. Por eso nada de lo que se recibe gasta IA.

---

## 0. Lo que hay hoy (comprobado en el repositorio y en el servidor)

| Lo que ya existe | Estado real | Prueba |
|---|---|---|
| **«Tu noticia» publicada** (`/n/<id>`) | Funciona: página en Edición v2, imagen para la vista previa, «Compuesta con and also» y «Compón el tuyo →». Quien la recibe solo puede leerla o empezar de cero: **no puede seguir ese tema**. Vive en `api.andalso.news`, un subdominio con nombre de máquina. | `paginaNoticia` y la ruta `POST /n` en `proxy/worker.js` |
| **«Tira del hilo»**, la noticia del día | **Se fabrica cada mañana y ninguna pantalla la enseña.** Hoy se generó a las 05:17:38 UTC. Ningún archivo de `mesa/` ni de `app/` llama a `/hilo`. | Cron `17 5 * * *` y `47 7 * * *` en `.github/workflows/worker.yml`; consulta pública a `/hilo` del 05-12 (anexo A) |
| **Calidad de esa noticia del día** | Hoy no saldría con nuestra marca: de sus 8 piezas, solo una se apoya en una fuente oficial o de referencia (consilium.europa.eu); dos se apoyan en una publicación de Instagram y otra en un diario regional. | Anexo A, clasificada con las listas `OFICIAL` y `REFERENCIA` de `motor/separar.js` |
| **Botones de compartir** | WhatsApp (`wa.me`), X (enlace de intención) y el menú de compartir del móvil, en la mesa y en los escenarios. | `mesa/index.html`, `mesa/escenario/app.js` |
| **Extensión de Chrome** | Funciona con la invitación, pero **no está en ninguna tienda** (se instala en modo desarrollador). Inyecta un script en todas las webs, así que Chrome enseñará el aviso de «leer y cambiar todos tus datos en todos los sitios web». | `extension/manifest.json` (`"matches": ["<all_urls>"]`) |
| **Medición** | `GET /stats` cuenta eventos por día, pero la app que se usa no manda ninguno y **no se sabe de dónde llega cada alta**. | `comunidad/DATOS.md`; ningún `?de=` en `mesa/` |
| **Buscadores** | `robots.txt` y `sitemap.xml` en el repositorio, con 5 direcciones. Ninguna página pública propia que pueda posicionar. | `comunidad/SEO.md` |
| **El techo de la IA** | Todas las cuentas juntas tienen **20 llamadas a la IA al día** (`CUPO_CUENTAS_DIA = 20`). Los desmontajes sin cuenta acaban el 15-12-2026. | `proxy/worker.js`; `finanzas/APROBACION-2026-12-01.md` |

**Conclusión.** Las piezas para difundir ya existen: lo que la gente compone, la noticia del día y la extensión. Les falta salida (una página que se pueda seguir y canales que publiquen solos) y les falta medida. Y hay un límite que manda sobre todo lo demás: si el marketing funciona, lo primero que se acaba no es el dinero, son las 20 preguntas del día. Por eso todos los mecanismos de este documento están pensados para que **quien llega no gaste IA**.

---

## 1. Las reglas que ordenan todo el plan

1. **Lo que se construye es el anuncio.** El fundador lo define así: se parte de cualquier cosa (un enlace, una idea, un hecho, un partido, una cita, una duda) y and also «da opciones, relaciona, representa, comparte». No compramos atención: cada noticia, cada línea del tiempo, cada mapa y cada tema que alguien publica es una demostración del producto con su enlace.
2. **Ver lo compartido no cuesta IA.** Leer una página publicada, seguir un tema ajeno, hacer una prueba o leer la noticia del día sale de lo ya guardado. La IA la gasta solo quien construye, con su cupo.
3. **Lo automático pasa un control en código o no sale.** Si un día no lo pasa, se calla ese día. Es mejor el silencio que un error con nuestra marca. Y hay un freno en `/cfg` que para todo con un clic.
4. **Nadie trabaja cada día.** Sin publicaciones a mano, sin comentarios que moderar en los canales automáticos (se cierran por la API), sin respuestas que escribir. Lo único que hace el fundador son unas gestiones al principio, una sola vez (unas 3 horas en total, sección 5).
5. **En los buscadores solo entra lo que ha hecho una persona y ha decidido que se encuentre.** Lo que genera la máquina cada día no se indexa.
6. **Cero euros recurrentes.** Lo que cueste algo, aunque sea poco, pasa antes por finanzas y por el «sí» del fundador.

---

## 2. Qué cuesta de verdad cada canal (comprobado el 05-12-2026)

| Canal | Qué cuesta de verdad | Qué exige | Veredicto |
|---|---|---|---|
| **X** | **Ya no hay plan gratuito para cuentas nuevas**: es pago por uso con créditos comprados por adelantado. Publicar cuesta 0,015 USD y **0,20 USD si la publicación lleva enlace**; subir imágenes podría cobrarse aparte (lo dicen desarrolladores en el foro de X, y la página de precios no lo aclara).[^x] Además, los enlaces en X tienen menos alcance (`comunidad/ESTRATEGIA.md`). | Tarjeta y créditos | **No automatizamos.** La alternativa gratis ya existe: los botones de compartir en X de la propia gente (enlace de intención, sin API). Si el fundador quiere, publica a mano, sin obligación. |
| **Instagram** | La API de publicación es gratis, pero **solo para cuentas profesionales** (empresa o creador). Solo admite imágenes JPEG alojadas en una dirección pública, con un máximo de 100 publicaciones cada 24 horas. El token dura 60 días y hay que renovarlo antes de que caduque.[^ig] | App de Meta, cuenta profesional, imágenes en JPEG y renovar el token | **Sí, en una segunda fase**, cuando el resto funcione solo: el cron renueva el token y la API cierra los comentarios. Mientras tanto, la alternativa gratis: cada persona sube su cartel a sus historias desde el menú de compartir del móvil, sin API. Es la red número uno para noticias en España (32 %, y 51 % entre los de 18 a 24 años).[^dnr26] |
| **Threads** | API gratis: 250 publicaciones cada 24 horas y token de 60 días renovable.[^threads] | La misma app de Meta | Opcional, con Instagram |
| **Canales de WhatsApp** | **No hay API oficial para publicar en canales.** Lo que se ofrece son pasarelas no oficiales que se saltan las condiciones de WhatsApp.[^wacanales] | — | **No.** WhatsApp es donde comparte la gente (29 % se informa por WhatsApp[^dnr26]): ahí ganamos con buenas vistas previas y enlaces `wa.me`, no con un canal |
| **Bot de WhatsApp** | Desde el 1-10-2026 Meta cobra cada mensaje de servicio. Quedan 1.000 gratis al mes por número.[^wabot] | Verificación de empresa y un número propio | No por ahora: además, cada consulta anónima gastaría IA |
| **Telegram** | **Gratis.** Los canales no tienen límite de suscriptores y la API de bots no cuesta nada.[^tg] | Crear el canal y un bot (10 minutos) | **Sí, desde el primer día** |
| **Bluesky** | **Gratis.** La API admite unas 11.000 publicaciones al día por cuenta. El propio dominio sirve de nombre (@andalso.news) y se pueden cerrar las respuestas de cada publicación.[^bsky] | Contraseña de aplicación y un registro DNS | **Sí, desde el primer día** |
| **RSS / Atom** | Gratis | Nada | **Sí, desde el primer día.** Además, lectores como Inoreader dicen en cada visita cuántos suscriptores tiene el canal: es una medida gratis.[^feeds] |
| **TikTok** | La API solo publica en privado hasta pasar una auditoría de TikTok.[^tiktok] | Auditoría | No |
| **YouTube** | Desde el 2-11-2026 los vídeos subidos por API sin verificar ya no quedan en privado.[^yt] | Producir vídeo cada día | No: el coste está en hacer el vídeo, no en la API |
| **LinkedIn** | Para publicar como página hace falta la API de gestión de comunidades: solo para organizaciones registradas y con revisión de LinkedIn.[^li] | Empresa registrada y revisión | No por ahora |
| **Correo** | Resend: gratis hasta 3.000 correos al mes (100 al día). Brevo: 300 al día, con su sello en cada correo. Kit: gratis, pero sin envío automático desde RSS. MailerLite: su plan gratis bajó a 250 suscriptores en junio de 2026. Cloudflare Email Sending: en el plan gratuito solo envía a direcciones verificadas.[^correo] | Lista propia, doble confirmación y bajas | Más adelante, semanal y con Resend, solo si hay demanda (sección 3, «Más adelante») |
| **Buscadores** | Google Search Console y Bing Webmaster Tools: gratis | Verificar el dominio con DNS (`comunidad/SEO.md` §4) | **Sí, el día 0** |
| **Tiendas de extensiones** | Chrome: **5 USD una sola vez**. Edge: gratis. Firefox: el proceso de Mozilla no pide pago.[^tiendas] | Cuenta de desarrollador | Edge y Firefox, ya. Chrome, si finanzas dice sí a los 5 USD |
| **La infraestructura** | Workers gratis: 100.000 peticiones al día, 10 ms de CPU por petición y por cron, 5 crons por cuenta (usamos 2). KV: 1.000 escrituras al día. Browser Run (capturas con navegador): 10 minutos al día.[^cf] Ojo: GitHub apaga los crons de los repositorios públicos tras 60 días sin actividad.[^gh] | — | Todo cabe en lo gratuito. **El cron del Worker hace de programador**, no GitHub Actions, que se apagaría solo |

---

## 3. Los mecanismos

Son ocho, ordenados por lo que traen frente a lo que piden después. Los tres primeros hacen casi todo el trabajo y el quinto es la palanca de los estudiantes. Todos salen de la definición del fundador: se empieza por cualquier cosa (un enlace, una idea, un partido, una cita, una duda) y and also «da opciones, relaciona, representa, comparte». Lo que se comparte es eso, algo construido, no un anuncio.

| | Mecanismo | Qué lo mueve | Sobre todo para | Coste | Trabajo diario |
|---|---|---|---|---|---|
| **M1** | Lo que construyes sale con su enlace, y se puede seguir | Quien comparte lo suyo | Todos; estudiantes con su grupo | 0 IA por visita | Ninguno |
| **M2** | «Esto, separado» | Lo que se reenvía por WhatsApp | Quien recibe algo y duda | IA solo la primera vez; los repetidos, 0 | Ninguno |
| **M3** | La noticia del día sale sola, o se calla | El cron de cada mañana | Quien quiere más que el titular | Ya aprobado (unos 0,12 USD al día) | Ninguno |
| **M4** | «Ponte a prueba» | El reto entre amigos y el examen | Estudiantes | 0 | Ninguno |
| **M5** | Tema de clase | El profesor, que trae a 25 o 30 | Estudiantes y profesores | 0 IA | Ninguno; se borra solo |
| **M6** | Páginas que se encuentran solas | Los buscadores | Quien busca cómo hacer algo | 0 | Ninguno |
| **M7** | La extensión, en las tiendas | El uso diario en el navegador | Quien lee y estudia en el ordenador | 0 (Chrome: 5 USD una vez) | Ninguno |
| **M8** | Encendido una vez | El fundador, una sola vez | Prensa y profesores | 0 | Ninguno |

### M1. Lo que construyes sale con su enlace, y quien lo recibe puede seguirlo

**Qué es.** Todo lo que alguien construye se puede publicar con un enlace: «Tu noticia», que ya existe, pero también cada representación (la línea del tiempo, las conexiones, la cadena de causas, el mapa) y, si su autor quiere, el tema entero. La página se lee sin cuenta y sin IA, con cada hecho enlazado a su fuente y con «lo que no se sabe». Y tiene un botón que hoy no existe: **«Sigue tú este tema»**. Quien lo pulsa no empieza de cero. Se lleva a su espacio una copia de los hechos, con sus fuentes y sus relaciones, y sigue desde ahí: añade lo que le llega, relaciona y compone la suya. Hoy la página de «Tu noticia» solo ofrece «Compón el tuyo», que lleva a una mesa vacía.

**Las invitaciones entre amigos son esto.** La mejor invitación no es un código ni un premio: es algo ya hecho que se le pasa a alguien con un «síguelo tú». No proponemos invitaciones con recompensa (sección 4). Y proponemos dejar apagado el modo que deja preguntar a la IA a quien recibe un enlace (`cfg.receptor`, hasta 5 preguntas por pieza y 150 al día): gasta IA en cada visita, y el cupo es para quien construye.

**Por qué funcionaría.**
- Lo que se comparte es el producto funcionando. La línea del tiempo del apagón, la cadena de causas de la subida del alquiler o los datos de un partido se entienden de un vistazo, como una captura, que es como se comparte hoy en Instagram y WhatsApp.
- Quien consume información y quiere más comparte para aportar algo a la conversación, no para enseñar una herramienta. Por eso el cartel enseña el asunto, y la marca va en la firma: «Compuesta con and also».
- «Sigue tú» da a quien recibe un motivo para entrar que no es «regístrate»: lo que acaba de ver ya puede ser suyo. Es la diferencia con un chat que el fundador quiere dejar clara («para eso, ChatGPT»): una respuesta de chat no se puede seguir; un tema, sí.
- Estudiantes: pasar el esquema de un tema al grupo de clase antes del examen es el uso más natural de todos. Quien lo recibe lo sigue, lo completa y se pone a prueba con él (M4).

**Qué hay que construir.**
- *En la app:*
  - publicar cada representación y el tema, siempre con permiso expreso y con una vista previa de lo que será público (hechos, fuentes y relaciones; nunca el chat, el bolsillo ni las notas propias, salvo que se elijan);
  - el cartel en tres tamaños, dibujado en el navegador y subido con `PUT /ni/<id>`, como ya se hace: 1200×630 para la vista previa de los enlaces, 1080×1350 para Instagram y 1080×1920 para historias y estados de WhatsApp;
  - «Sigue tú este tema», que copia los datos publicados a un tema propio, sin cuenta y sin IA (con cuenta, se sincroniza como los demás);
  - `?de=` en cada enlace que genere la app: `wa`, `tg`, `bsky`, `x`, `ig`, `qr`, `copia`, `web`.
- *En el intermediario:*
  - ampliar `POST /n` a todos los tipos (noticia, tiempo, conexiones, causa, mapa y tema), cada uno con su página dibujada a partir de los datos (las vistas en SVG, sin fotos de personas);
  - usar `GET /n/<id>?json=1`, que ya existe, como origen de «Sigue tú»;
  - una versión para incrustar (`?embed=1`) en blogs, aulas virtuales y boletines;
  - `noindex` por defecto (hoy las páginas no lo llevan); solo se indexa lo que su autor pide y pasa el umbral de M6;
  - contar las visitas sin robots, y contar aparte las vistas previas: WhatsApp y Telegram las piden cuando alguien pega el enlace en un chat, así que miden gratis cuántas veces se ha pasado;
  - un enlace «Avisar de esta página», despublicar para el autor y retirar para el maestro.
- *Un dominio legible* para las páginas públicas (por ejemplo `ver.andalso.news`; el nombre depende de la marca y del documento 04b). Hoy salen de `api.andalso.news`, que suena a máquina. Añadir un dominio a un Worker no cuesta nada.
- *Tarea programada:* ninguna.

**Coste.** 0 IA por visita y por «Sigue tú». Una escritura en KV por publicación y una lectura por visita.

**Mantenimiento.** Ninguno diario. Solo atender los avisos sobre una página cuando lleguen al correo: quien aloja lo que publican otros está obligado a tener ese cauce (Reglamento de Servicios Digitales, art. 16).[^dsa] Se resuelven con un clic: retirar o dejar.

**Riesgos y cómo se cierran.**
- *Derechos de los editores de prensa:* la página publica hechos redactados, con enlace a su fuente; nunca el texto de la noticia ni sus fotos. Si se cita, una frase entre comillas, con su fuente y para analizarla (art. 32 de la Ley de Propiedad Intelectual). El derecho de los editores (art. 129 bis) deja fuera los hipervínculos y los fragmentos muy breves.[^lpi]
- *Personas:* nada que nombre a personas privadas. La vista previa antes de publicar lo recuerda, y un aviso lo retira. Sin fotos de personas: el cartel es tipográfico.
- *IA:* la página dice qué redactó la máquina y qué hizo la persona, como ya hace hoy («La IA redactó; la persona eligió, relacionó y corrigió»). Es lo que pide el Reglamento europeo de IA cuando un texto generado informa sobre asuntos de interés público (art. 50).[^ia]
- *Marca:* solo se publica lo que pasa la comprobación en código (cada párrafo cita un hecho y toda cifra está en un hecho citado), y no se publica un tema con menos de 3 hechos con fuente. La página dice «La ha compuesto una persona con and also», nunca «verificado».
- *Neutralidad:* la gente publicará temas políticos, y está bien. Las reglas son las mismas para todos los temas; la página firma con el alias de quien la compone, o sin firma, y and also no opina.
- *Capacidad:* si una pieza corre mucho, el plan gratuito de Cloudflare (100.000 peticiones al día para todo, también para las preguntas de la app) puede agotarse, y entonces se caería la app con la página. La salida cuesta 5 USD al mes (plan de pago de Workers, con 10 millones de peticiones al mes).[^cfpago] Proponemos que finanzas la deje decidida de antemano, para activarla solo si un día se pasan las 60.000 peticiones.

### M2. «Esto, separado»: lo que llega por WhatsApp, separado y devuelto con un enlace

**Qué es.** A alguien le llega un mensaje, un enlace o una captura en el grupo de la familia, de clase o del trabajo. Lo pega en and also y el motor lo separa: lo que es así, lo que es a medias, lo que no es así, lo que no tiene fuente y lo que es una opinión con nombre («dicho»). Esa separación se devuelve al grupo con un enlace y un cartel: «Esto, separado · 4 afirmaciones · 1 es así · 2 a medias · 1 sin fuente». **La página no reproduce nunca el mensaje original**: ni su texto, ni la captura, ni quién lo mandó.

**Por qué funcionaría.**
- WhatsApp es donde se mueve lo que da que hablar: el 29 % de los españoles se informa por WhatsApp, y la preocupación por la desinformación está en el máximo de la serie (74 %).[^dnr26]
- Contestar a un familiar «eso es mentira» rompe la conversación. Contestar con una página que separa lo que es así de lo que no tiene fuente no acusa a nadie: el formato hace el trabajo social difícil.
- El cauce está probado: Maldita.es recibe por WhatsApp lo que la gente duda en creerse y lo contesta con un chatbot.[^maldita] La diferencia es que aquí no contesta una redacción: lo separa la persona y lo devuelve ella.
- Estudiantes: sirve igual para un vídeo de divulgación o un hilo viral sobre un tema de clase.
- Cada separación compartida trae a alguien con un enlace en la mano y una razón para probar con lo siguiente que le llegue.

**Lo que multiplica su efecto: la caché.** Lo que circula se reenvía casi idéntico miles de veces. Ya existe una caché por enlace o por texto exacto (claves `dm:` y evento `desmonta_cache` en el intermediario). Si el texto se normaliza antes (mayúsculas, espacios, la marca de «Reenviado», adornos y teléfonos fuera), la primera separación de un mensaje gasta IA y las siguientes no gastan nada y salen al instante. La página compartida invita a eso: «¿Te ha llegado a ti? Pégalo: ya está separado».

**Qué hay que construir.**
- *En el intermediario:* la normalización del texto antes de calcular la huella de la caché; una ruta pública `/s/<id>` que dibuja la separación guardada sin IA y siempre con `noindex`; un filtro que quita teléfonos y correos de lo que se publica.
- *En el motor y en la página:* una regla en código: «no es así» solo se publica si lo respalda al menos una fuente oficial o de referencia (`tipoFuente` de `motor/separar.js`); si no, sale como «sin fuente».
- *En la app:* el botón «Devolver separado», el cartel dibujado en el navegador y `?de=wa`.

**Coste.** IA solo en la primera separación de cada texto, con el cupo de quien la hace (las separaciones sin cuenta acaban tras el 15-12-2026). Los repetidos y las visitas, 0.

**Mantenimiento.** Ninguno: no hay redacción que conteste ni lista pública que mantener.

**Riesgos y cómo se cierran.**
- *Legal:* sin el mensaje original (puede llevar datos personales y tiene autor), sin capturas, sin nombres de personas privadas, con las fuentes enlazadas y fuera de los buscadores: estas páginas no se buscan, se reciben. Nunca «bulo», «falso» ni «miente», ni en la página ni en el cartel.
- *Marca:* la máquina puede equivocarse. Cada veredicto enseña su fuente, y la página lo dice con sobriedad: «Lo ha separado la máquina de and also con las fuentes que ves. Si una no te convence, no te fíes de ese punto».
- *Neutralidad:* las mismas reglas para todo. Nada de clasificaciones («los bulos de la semana») ni de contadores de quién dice más cosas que no son así; nunca se dice quién lo mandó ni a quién beneficia. Y nada se publica solo: compartir lo decide la persona.

### M3. La noticia del día sale sola, o se calla

**Qué es.** «Tira del hilo» ya se genera cada mañana a las 05:17 UTC con cinco hilos: por qué pasó, qué vino antes, quién lo dice, quién lo discute y lo que no se sabe. Ninguna pantalla la enseña. La propuesta es que, con el cron que ya existe a las 07:47 UTC (las 08:47 en Madrid en invierno), salga sola por cuatro sitios gratuitos, **solo si pasa un control en código**:
1. una página `/hoy`, con el archivo de los últimos 40 días (`/hoy/AAAA-MM-DD`), fuera de los buscadores;
2. un canal RSS (`/hoy.xml`);
3. un canal de Telegram sin grupo de debate, así que no hay comentarios que moderar;
4. una cuenta de Bluesky con el propio dominio como nombre y las respuestas cerradas desde la API.

Cada entrega lleva «Sigue tú este tema»: la noticia del día se convierte en un tema propio sin IA, y ahí se junta con M1.

**Así saldría en Telegram** (es el formato; la de hoy no pasaría el control):

```text
Tira del hilo · 5 de diciembre
La UE desembolsa 1.800 millones a Ucrania para drones y defensa aérea
Por qué pasó · Qué vino antes · Quién lo dice · Quién lo discute · Lo que no se sabe
Léela y síguela tú: <enlace a /hoy>
La ha montado la máquina de and also con las fuentes enlazadas. Nadie la ha revisado a mano.
```

**El control (si no lo pasa, ese día no sale nada):**
1. al menos 3 dominios distintos de fuentes oficiales o de referencia, según las listas `OFICIAL` y `REFERENCIA` de `motor/separar.js`;
2. ninguna pieza apoyada solo en una red social (Instagram, X, TikTok, Facebook, YouTube o Telegram);
3. los cinco hilos presentes, y «quién lo dice» y «quién lo discute» con fuentes distintas;
4. ninguna palabra vetada por `marca/VOZ.md`, sin exclamaciones y sin emojis;
5. nada de sondeos ni de intención de voto: la ley electoral prohíbe publicarlos los cinco días anteriores a una votación (LOREG, art. 69.7),[^loreg] y lo más simple es no tocarlos nunca.

Además, un freno (`/cfg` con `difusion: false` lo para todo; la generación ya tiene el suyo, `cfg.hilo`) y un registro diario (`difusion:<fecha>`: si pasó, por qué no y qué se envió) que lee el cuadro de mando.

**Con la muestra de hoy no saldría** (anexo A): una sola fuente oficial y dos piezas apoyadas en Instagram. Para que salga casi todos los días, `generaHilo` tiene que buscar primero en fuentes fiables. La búsqueda limitada a unos dominios ya existe (`opc.dominios` en `buscarTavily`, `include_domains` de Tavily) y no gasta más créditos.

**La primera semana, en seco.** El control corre cada mañana y publica en un canal privado de prueba. Se abre al público si pasa al menos 4 de 7 días sin nada raro.

**Por qué funcionaría.**
- Es la demostración diaria del método: no qué ha pasado, sino por qué, qué vino antes, quién lo dice, quién lo discute y qué no se sabe. Eso no lo da un titular, y un chat solo lo da si se lo pides.
- Llega donde ya está la gente que quiere más: los lectores de RSS (Inoreader, Feedly), el 8 % que se informa por Telegram[^unav25] y una red abierta en la que el dominio propio como nombre sirve de firma.
- Cuesta cero horas: sale sola o se calla.

**Coste.** La generación ya está aprobada: unos 0,12 USD al día de créditos de AWS, con un corte duro de 0,25 USD al día y como mucho un reintento.[^fin] Difundirla no cuesta nada: Telegram, Bluesky y RSS son gratis, y son unas pocas peticiones al día.

**Mantenimiento.** Ninguno. El token del bot de Telegram y la contraseña de aplicación de Bluesky se guardan una vez, como secretos en Cloudflare. Y el cron de Cloudflare no se apaga por inactividad, al contrario que los de GitHub.[^gh]

**Riesgos y cómo se cierran.**
- *Legal:* el Reglamento europeo de IA obliga desde el 2-8-2026 a avisar cuando un texto generado por IA se publica para informar sobre asuntos de interés público, salvo que una persona lo revise con responsabilidad editorial (art. 50.4).[^ia] Aquí nadie lo revisa, porque esa es la condición para que no exija trabajo, así que cada entrega lo dice. Derechos de prensa: solo frases nuestras y enlaces.
- *Marca:* un error cada mañana con nuestro nombre es el riesgo principal. Por eso el control, el silencio, el freno y el `noindex`: Google trata como spam las páginas generadas en masa para posicionar.[^google]
- *Neutralidad:* elegir «la» noticia del día ya es una decisión editorial. La regla tiene que ser medible y pública: la historia que cuentan más cabeceras distintas esa mañana, con «quién lo dice» y «quién lo discute» siempre presentes. Se explica en la propia página («Cómo se elige»).

### M4. «Ponte a prueba»

**Qué es.** Cualquier tema (el tuyo, uno publicado, la noticia del día, el de clase) se convierte en una prueba de cinco preguntas generadas en código, sin IA: ordenar hechos en el tiempo, qué vino antes, qué explica qué, qué cifra corresponde a qué hecho, de dónde sale cada dato. Las opciones falsas son otros datos reales del mismo tema, nunca cifras inventadas. Al terminar, una línea para compartir que no destripa las respuestas («Ponte a prueba · El apagón del 28 de abril · 4 de 5») y el enlace. Finanzas ya la aprobó a 0 IA.[^fin]

**Por qué funcionaría.**
- Estudiantes: ponerse a prueba es de las técnicas de estudio con más respaldo; la revisión de Dunlosky y otros (2013) le da «utilidad alta».[^dunlosky] Y la prueba sale del material que el propio estudiante ha montado: montar ya es estudiar, y además se repasa con ello. Llega a tiempo de los exámenes de enero y de la temporada de mayo y junio.
- Quien consume información: un reto corto entre amigos sobre la noticia del día.
- Compartir un resultado sin destripar la solución es lo que hizo viajar a Wordle: su cuadrícula enseñaba cómo te había ido sin decir la palabra.[^wordle]

**Qué hay que construir.** En la app: el generador de preguntas a partir de los hechos (fechas y cifras) y de las relaciones (explica y consecuencia); la página de la prueba, dibujada con los datos publicados (con `?prueba=1` en la página pública; la ruta `/p` del intermediario ya está ocupada); y los eventos `prueba_hecha` y `prueba_compartida`.

**Coste.** 0. **Mantenimiento.** Ninguno.

**Riesgos y cómo se cierran.**
- *Marca:* el juego tiende a acabar en rachas y avisos que culpan. Aquí no hay rachas, ni puntos acumulados, ni clasificaciones (`marca/VOZ.md`): una línea sobria y se acabó.
- *Neutralidad:* solo hechos con fuente; nunca opiniones («dicho») ni «quién tiene razón».

### M5. Tema de clase: la palanca de los estudiantes

**Qué es.** Un profesor prepara un tema (o elige uno publicado, o el de ejemplo) y saca un enlace y un código QR para proyectarlo en clase. Cada estudiante lo abre y pulsa «Sigue tú este tema»: se lleva los hechos con sus fuentes, **sin cuenta y sin IA**. El trabajo lo hace él, a mano: ordena la línea del tiempo, dibuja las relaciones con su porqué, escribe su noticia con las comprobaciones en código (cada párrafo cita un hecho; toda cifra está en un hecho citado) y apunta lo que no se sabe. La entrega con el alias que le da el profesor, sin nombre ni correo. El profesor ve las entregas en una página privada: qué hechos eligió cada uno, qué relacionó y qué fuentes citó. Y puede proyectar la prueba (M4) para repasar.

**Por qué funcionaría.**
- Los estudiantes ya usan la IA de forma masiva: el 90 % de los universitarios, según la Fundación CYD (más datos en el documento 03).[^cyd] El profesor necesita tareas en las que la IA no haga el trabajo y en las que el proceso se vea. Aquí el proceso es la entrega.
- Un profesor trae a 25 o 30 estudiantes cada curso, y los profesores se pasan las herramientas entre ellos.
- Encaja con el piloto con profesores universitarios que propone `negocio/` para febrero a mayo de 2027.
- Lo que el estudiante se lleva es suyo: puede seguir el tema, publicarlo (M1) y ponerse a prueba antes del examen (M4).
- La competencia es fuerte y gratis: Google ofrece su IA sin coste a los universitarios de España, y NotebookLM hace tarjetas, pruebas y mapas a partir de tus fuentes.[^google-edu] Lo que no hace es que el estudiante monte el tema y que el profesor vea cómo lo ha montado. Ese es el hueco.

**Qué hay que construir.**
- *En la app:* «Hacer tema de clase» desde cualquier tema, con el enlace y el QR dibujados en el navegador; «Sigue tú» sin cuenta; redactar a mano con las comprobaciones en código (las de `componer`, sin la IA); «Entregar» con alias.
- *En el intermediario:*
  - `POST /clase`: crea la clase (la crea un profesor con cuenta) y devuelve el enlace público y una clave privada para él;
  - `POST /clase/<id>/entrega`: guarda el alias y los datos, con tamaño máximo y hasta 80 entregas por clase;
  - `GET /clase/<id>?clave=…`: la vista del profesor.

  Todo caduca a los 6 meses (KV lo borra solo) y queda fuera de los buscadores.

**Coste.** 0 IA: los estudiantes no la usan en este flujo, y el profesor, si monta el tema con IA, gasta su cupo. Una escritura en KV por entrega.

**Mantenimiento.** Ninguno: las entregas se borran solas a los 6 meses.

**Riesgos y cómo se cierran.**
- *Menores:* en España, por debajo de los 14 años no se puede consentir solo el tratamiento de los propios datos (LOPDGDD, art. 7).[^lopdgdd] Por eso aquí no hay cuentas, ni nombres, ni correos, ni IA para los estudiantes: solo un alias y su trabajo, que se borra solo. Se empieza por la universidad y el bachillerato; la ESO, después y con el visto bueno del centro.
- *Centros:* algunos piden herramientas aprobadas. Sin datos personales es más sencillo, y lo decide el profesor.
- *Neutralidad:* el tema de clase es del profesor. Los temas de ejemplo que ofrecemos no son de partido (el apagón).
- *Marca:* la página del profesor no pone notas; enseña el trabajo.

### M6. Páginas que se encuentran solas

**Qué es.** Dos tipos de página que traen gente desde los buscadores sin que nadie las alimente:
1. **De cuatro a seis guías** escritas una vez por el equipo, cada una con una búsqueda real detrás: «Cómo contrastar un mensaje que te llega por WhatsApp», «Cómo hacer una línea del tiempo con fuentes para un trabajo», «Cómo citar una noticia en un trabajo», «Causas y consecuencias: cómo hacer el esquema de un tema» y «Qué usar después de Pocket» (ya prevista en `comunidad/SEO.md`). Cada guía acaba con un ejemplo que funciona (el tema del apagón) y «Sigue tú este tema».
2. **Los temas públicos hechos por personas** que su autor decide que se encuentren y que pasan el umbral de `comunidad/SEO.md`: al menos 300 palabras, 3 fuentes y «lo que no se sabe».

Todo lo demás (la noticia del día, las separaciones, las clases) queda fuera de los buscadores.

**Por qué funcionaría.** Es el único canal gratuito que sigue trayendo gente sin que nadie publique. Los estudiantes buscan «cómo se hace» cuando tienen un trabajo o un examen, y esas búsquedas largas y concretas son las que un sitio pequeño puede ganar. No damos volúmenes de búsqueda inventados: se miden en Search Console a los 90 días.

**Qué hay que construir.** Las guías, como páginas estáticas en GitHub Pages (`/guias/`); un `sitemap.xml` y un `robots.txt` propios en el subdominio público, generados por el intermediario con los temas que han pedido encontrarse; títulos, descripciones y datos estructurados `Article`. Sin `ClaimReview`: Google dejó de mostrar ese resultado enriquecido en 2025.[^google]

**Coste.** 0. **Mantenimiento.** Ninguno, si las guías tratan de métodos que no caducan.

**Riesgos y cómo se cierran.** Google penaliza las páginas generadas en masa para posicionar: solo se indexa lo que ha hecho una persona y pasa el umbral. Derechos de prensa: hechos redactados y enlaces. Neutralidad: el umbral mide la calidad, no el asunto.

### M7. La extensión, en las tiendas

**Qué es.** La extensión ya existe, pero se instala en modo desarrollador. Se publica ya en Edge y en Firefox, que son gratis, y en Chrome cuando finanzas apruebe los 5 USD de la cuenta de desarrollador. Y se le añade «Separar esto» al menú del botón derecho (sobre un texto o un enlace; lleva a M2), junto a «Guardar en el bolsillo».

**Por qué funcionaría.** Sola trae poca gente: una extensión nueva apenas aparece en las búsquedas de las tiendas. Su valor es que quien la instala tiene and also a un clic de todo lo que lee: es la pestaña siempre abierta. Y quien estudia la usa para mandar fuentes a su tema mientras investiga.

**Qué hay que construir.**
- Permisos estrechos: cambiar el script que hoy entra en todas las webs (`<all_urls>`) por `activeTab` y `scripting` al pulsar. Desaparece el aviso de «leer y cambiar todos tus datos» y la revisión es más fácil.
- La variante de Firefox: su identificador, el fondo como script en vez de *service worker* y la declaración de los datos que transmite (lo que la persona decide guardar), que Mozilla exige a las extensiones nuevas desde el 3-11-2025.[^mozilla]
- Que funcione con una cuenta normal (hoy pide la invitación), y las fichas de cada tienda escritas según `marca/VOZ.md`, con el enlace a `privacidad.html`.

**Coste.** Edge y Firefox, 0. Chrome, 5 USD una vez, si finanzas dice sí.[^tiendas]

**Mantenimiento.** Ninguno, salvo que los navegadores cambien sus reglas; las tiendas solo revisan cuando se sube una versión.

**Riesgos y cómo se cierran.** Privacidad: la extensión solo manda lo que la persona elige guardar, y así se declara en cada tienda. Marca: las fichas, con la voz de la casa.

### M8. Encendido una vez

**Qué es.** Lo que el fundador hace una sola vez, a mano y en su nombre, para encender lo anterior:
1. **Una nota de lanzamiento** de 150 palabras (la escribimos marca y comunidad) a unas 15 personas que escriben sobre medios, tecnología, educación y cultura en España (`comunidad/PUBLICIDAD.md`, acción 5), con un tema de ejemplo publicado (M1) para que lo vean funcionando. Correos personales, no un envío masivo: la ley prohíbe las comunicaciones comerciales por correo que no se han pedido (LSSI, art. 21).[^lssi]
2. **Dos profesores** para el piloto (M5), por contacto personal. Si les sirve, se les propone subir su tema de clase a Procomún, el repositorio de recursos educativos abiertos del INTEF.[^procomun]
3. **Las fichas de las tiendas** (M7) y las altas en Search Console y Bing (sección 5, día 0).

**Coste.** 0. **Mantenimiento.** Ninguno: no se repite. **Riesgos.** Que parezca spam (por eso es personal y poco) y la neutralidad: la misma nota para todos los medios, sea cual sea su línea.

### Más adelante, cuando lo anterior funcione solo

- **Instagram y Threads automáticos.**
  - Qué publicarían: el cartel de la noticia del día en JPEG, hecho con una captura de Browser Run (cabe en los 10 minutos al día gratuitos).
  - Cómo se cierran: comentarios cerrados por la API (`comment_enabled=false`) y el token renovado por el cron antes de los 60 días.
  - Qué exige: una cuenta profesional (pasarse a ella es gratis) y una app de Meta, una sola vez.
  - Cuándo: cuando la noticia del día pase el control 8 de cada 10 días durante un mes.
  - Mientras tanto, la alternativa gratis ya funciona: cada persona comparte su cartel en sus historias desde el menú de compartir del móvil.
- **Un correo semanal** con Resend. Su plan gratuito da 3.000 correos al mes y 100 al día, así que el envío se reparte a lo largo de la semana y llega a unas 650 personas. Con doble confirmación y baja en un clic, y solo si RSS y Telegram demuestran que hay demanda.
- **«Tu año».** Cada diciembre, el resumen de lo que cada persona ha construido, hecho en su dispositivo sin IA y con su cartel. Desde diciembre de 2027, cuando haya un año que contar.
- **Trabajo en grupo** sobre un mismo tema de clase.
- **Un bot de Telegram para separar en grupos.** Gasta IA en cada petición, así que solo con caché y con cupo.

---

## 4. Lo que no haríamos

Nada de esto es gratis de verdad: cuesta dinero, cuesta marca o cuesta la confianza de la gente, que es lo único que and also no puede comprar. Cada pieza pasa por `marca/REVISION.md` antes de salir.

| Lo que no haríamos | Por qué |
|---|---|
| Comprar seguidores, «me gusta» o reseñas; usar bots que siguen, comentan o responden | Línea roja de la marca. Además, ensucia los números con los que decidimos. |
| Publicidad de pago, creadores pagados, acuerdos de afiliación | Hay 0 € aprobados. Las propuestas de pago siguen en `comunidad/PUBLICIDAD.md`, para que decidan el fundador y finanzas. |
| «Comparte y gana»: premios por invitar, preguntas de más por compartir, funciones que se desbloquean compartiendo | Patrón oscuro, y frase vetada en `marca/VOZ.md`. Convierte a la gente en anuncio sin que lo haya decidido. |
| Rachas, avisos que culpan, cuentas atrás, «quedan 3 plazas», urgencias falsas | Patrones oscuros. La escasez real (el cupo del día) se dice tal cual y nunca se usa para vender. |
| Compartir en nombre de la persona, casillas marcadas de antemano, publicar por defecto | Patrón oscuro. Publicar es siempre un gesto expreso, con vista previa. |
| Copiar titulares, entradillas o fotos de los medios; montar un agregador de noticias | Derechos de los editores de prensa (art. 129 bis LPI). Enlazar sí, copiar no. |
| Posicionar por «noticias de hoy» o «última hora», o generar páginas en masa para los buscadores | Política de spam de Google (*scaled content abuse*), y una batalla perdida contra los medios. |
| Publicar algo automático que no pase el control | Un error con nuestro nombre cuesta más que un día de silencio. |
| Clasificaciones de bulos, de medios o de políticos; «quién miente más» | Neutralidad: and also no opina, enseña a mirar. |
| Publicar mensajes reenviados, capturas de chats o nombres de personas privadas | Privacidad, y línea roja de la marca. |
| Píxeles publicitarios, cookies de seguimiento, segmentar por ideología, listas compradas | Lo prohíbe nuestra propia `privacidad.html`, y segmentar por ideología rompe la neutralidad. |
| Pasarelas no oficiales de WhatsApp para canales o envíos masivos | Van contra las condiciones de WhatsApp: cierran el número y la marca queda como spam. |
| Correos en frío masivos, o mensajes automáticos a profesores, periodistas o grupos | LSSI (art. 21) y marca. Cada contacto lo hace el fundador en persona. |
| «Hecho con IA» como gancho; «verificado»; «la verdad» | Voz de la marca. La IA se dice cuando toca (art. 50 del Reglamento de IA), sin presumir de ella. |
| Automatizar X | Cobra por publicación (0,20 USD con enlace) y además castiga los enlaces. Si el fundador quiere, a mano y sin obligación. |
| Contestar polémicas o entrar en debates de actualidad desde las cuentas | Neutralidad y cero mantenimiento: los canales automáticos no tienen comentarios. |
| Usar sucesos con víctimas, o con menores, como gancho | Marca y respeto. |
| Abrir la IA a quien recibe un enlace (`cfg.receptor`) para engancharle | Cada visita gastaría IA, y el cupo es para quien construye. |

---

## 5. El plan de los primeros 90 días

El día 0 es el día en que el fundador hace las gestiones de una sola vez. Si fuera la semana que viene, el día 1 caería hacia el 8-12-2026; las fechas de abajo son orientativas. Los números de cada paso remiten a la lista de construcción de la sección 6.

### Día 0. Lo que hace el fundador, una sola vez (unas 3 horas)

| Qué | Tiempo | Para |
|---|---|---|
| Decidir el nombre (documento 04b) antes de abrir cuentas, o abrirlas como and also: el nombre en Bluesky y en Telegram se puede cambiar después | — | Que las cuentas no nazcan con un nombre que va a cambiar |
| Crear el canal de Telegram (público, sin grupo de debate y sin reacciones) y un bot con `@BotFather`, y hacer administrador al bot | 15 min | M3 |
| Crear la cuenta de Bluesky, poner el dominio como nombre (un registro DNS `_atproto`) y crear una contraseña de aplicación | 15 min | M3 |
| Guardar el token del bot y la contraseña de aplicación como secretos del Worker en Cloudflare; nunca en el chat ni en el repositorio | 10 min | M3 |
| Dar de alta el dominio en Google Search Console y en Bing Webmaster Tools (verificación por DNS) y mandar el sitemap; los pasos están en `comunidad/SEO.md` | 30 min | M6 y medir |
| Abrir las cuentas de desarrollador de Edge y Firefox, que son gratis; la de Chrome, solo si finanzas aprueba los 5 USD | 30 min | M7 |
| Dar el visto bueno al dominio legible de las páginas públicas (lo configura tecnología) | 5 min | M1 |
| Pedir a finanzas que deje decidido el plan B (5 USD al mes, solo si se pasa el umbral) | 5 min | Capacidad |
| Escribir a dos profesores para el piloto | 30 min | M5 |

### Días 1 a 14 (hacia el 8 al 21 de diciembre): medir, y la noticia del día en seco
- Se construyen la medición (1) y la difusión de la noticia del día (3).
- La difusión corre 7 días en seco, en un canal privado de prueba.
- El día 8, si ha pasado el control al menos 4 de 7 días y no hay nada raro, se abre al público: Telegram, Bluesky, RSS y `/hoy`.
- Tras el 15 de diciembre acaban las separaciones sin cuenta, como ya está decidido.

### Días 15 a 30 (22 de diciembre a 6 de enero): lo que se construye sale con su enlace
- Publicar las representaciones y el tema, «Sigue tú», los carteles y el dominio legible (2).
- La extensión, a Edge y Firefox (parte de 7). Las revisiones de las tiendas tardan, así que conviene mandarla pronto.
- Las dos primeras guías (M6).

### Días 31 a 60 (7 de enero a 5 de febrero): WhatsApp, exámenes y clase
- La nota de lanzamiento (M8), la segunda semana de enero, cuando ya hay ejemplos publicados que enseñar.
- «Esto, separado» (4).
- «Ponte a prueba» (5), a tiempo de los exámenes de enero.
- Tema de clase (6), para empezar el piloto con el segundo cuatrimestre, a primeros de febrero.

### Días 61 a 90 (6 de febrero a 7 de marzo): buscadores y revisión
- Las guías 3 a 6, el sitemap de los temas públicos, los datos estructurados e incrustar (7).
- Instagram y Threads, solo si la noticia del día pasa el control 8 de cada 10 días durante un mes.
- Decidir el correo semanal con los números de RSS y Telegram.
- Día 90: informe en `comunidad/INFORME-<fecha>.md`, con los números de abajo y lo que se deja de hacer.

### Qué se mide, sin herramientas de pago y sin seguir a nadie

Todo son contadores sumados por día en el intermediario (`/stats`), que lee el cuadro de mando (`comunidad/cuadro/index.html`). Sin cookies ni píxeles: `?de=` dice el canal, nunca la persona.

| Qué | Cómo | Eventos o fuente |
|---|---|---|
| Lo que se publica y lo que se ve | Contadores del intermediario | `publicada` (por tipo); `vista_publica` (sin robots); `previa_wa` y `previa_tg` (las vistas previas que piden WhatsApp y Telegram cuando alguien pega el enlace en un chat) |
| Lo que trae gente | `?de=` en cada enlace | `enlace_abierto` y `receptor_crea` (ya existen); `sigue`; `alta` con su origen |
| La noticia del día | Registro diario y APIs gratuitas | `difusion_ok` y `difusion_callada` con su motivo; suscriptores de Telegram (`getChatMemberCount`), seguidores de Bluesky (`getProfile`) y suscriptores de RSS (los lectores los dicen en cada visita: «N subscribers»), en una foto diaria |
| Separaciones | Contadores | `desmonta` y `desmonta_cache` (ya existen); `separacion_compartida`; `separacion_vista` |
| Pruebas | Contadores | `prueba_hecha`; `prueba_compartida` |
| Clase | Contadores | `clase_creada`; `entrega` |
| Buscadores | Search Console y Bing | Impresiones, clics y páginas indexadas, exportados una vez al mes |
| Extensión | El panel de cada tienda, gratis | Instalaciones; `abre` con `de=ext` |
| Lo que se gasta y lo que se acaba | Paneles de AWS, Tavily y Cloudflare | Créditos, búsquedas, peticiones y escrituras al día |

### Qué número diría que funciona, el día 90

Son umbrales nuestros, no datos de mercado; el de contagio es el mismo de `negocio/CRECIMIENTO.md`.[^crec]

| Qué | Funciona si… | Si no llega… |
|---|---|---|
| Contagio | 1 de cada 10 piezas compartidas trae a alguien que construye (`receptor_crea` / `compartida` ≥ 0,1) | Mirar dónde se pierde: el cartel, la página o «Sigue tú» |
| Visitas | La mitad de lo publicado tiene al menos 5 visitas de personas | El cartel no invita a abrir: se prueba otro |
| Publicar | 1 de cada 4 personas activas publica algo en su primer mes | El botón está escondido, o el resultado no da ganas de enseñarlo |
| Noticia del día | Pasa el control 6 de cada 10 días el día 30, y 8 de cada 10 el día 90, sin un solo error publicado | Se cambia la búsqueda del generador; el control no se relaja |
| Canales | 300 suscriptores entre Telegram, Bluesky y RSS | Por debajo de 150 no se invierte más (ni Instagram ni correo); los canales siguen, porque no cuestan |
| Clase | 2 profesores, 40 estudiantes, 6 de cada 10 entregan y 1 profesor llega por otro | Se rehace con esos dos profesores antes de mayo |
| Buscadores | 50 páginas indexadas, 1.000 impresiones y 30 clics al mes | Es pronto para juzgar: se revisa a los 6 meses |
| Gasto | 0 € adicionales | — |

Y una condición previa: si la gente llega y no se queda (activación por debajo del 40 %, o vuelta a los 7 días por debajo del 30 %, según `negocio/CRECIMIENTO.md`), el marketing solo acelera la salida. Entonces se deja de empujar y se arregla el producto.

---

## 6. Lo que el equipo de producto tiene que construir

Ordenado por impacto. Nada de esto necesita crons nuevos (se usa el que ya corre a las 07:47), ni servicios de pago, ni otra base de datos (bastan KV y el contador que ya existen). Las guías, la nota de lanzamiento y los textos de las fichas los escribimos marca y comunidad; lo demás es de tecnología, porque comunidad no toca la app ni el intermediario.

| # | Qué | Dónde | Tamaño | Para |
|---|---|---|---|---|
| 1 | **Medir**: que la app mande eventos (hoy no manda ninguno), `?de=` en todo enlace, visitas sin robots, vistas previas en chats y una foto diaria de los canales | App e intermediario | Pequeño | Todo: sin esto no se puede decidir nada |
| 2 | **Publicar lo que se construye**: noticia, vistas y tema; «Sigue tú este tema» sin IA; cartel en tres tamaños; `noindex` por defecto; dominio legible; avisos | App e intermediario | Medio | M1, M5 y M6 |
| 3 | **La noticia del día sale sola**: búsqueda en fuentes fiables en `generaHilo`, control en código, `/hoy`, RSS, Telegram, Bluesky, freno y registro | Intermediario (el cron de las 07:47) | Medio | M3 |
| 4 | **«Esto, separado»**: texto normalizado en la caché, página `/s/<id>` sin IA y con `noindex`, y la regla de «no es así» | Intermediario, motor y app | Pequeño | M2 |
| 5 | **«Ponte a prueba»**, generada en código | App | Pequeño | M4 |
| 6 | **Tema de clase**: enlace y QR, entregas con alias que caducan, vista del profesor | App e intermediario | Medio | M5 |
| 7 | **Buscadores, incrustar y extensión**: sitemap del subdominio, datos estructurados, guías, `?embed=1`; extensión con permisos estrechos, variante de Firefox y «Separar esto» | Intermediario, páginas estáticas y extensión | Pequeño cada uno | M6 y M7 |

---

## 7. Coste total

| Qué | Coste | Estado |
|---|---|---|
| Generar la noticia del día | Unos 0,12 USD al día (3,6 USD al mes) de créditos de AWS, con un corte duro de 0,25 USD al día | Ya aprobado por finanzas |
| Difundirla (Telegram, Bluesky, RSS y `/hoy`) | 0 | — |
| Publicar, «Sigue tú», carteles, pruebas y clase | 0 IA; dentro del plan gratuito de Cloudflare | — |
| Separaciones compartidas | IA solo la primera vez, dentro del cupo de cada cuenta; los repetidos, 0 | — |
| Extensión en Edge y Firefox | 0 | — |
| Extensión en Chrome | 5 USD, una vez | Opcional; pasa por finanzas |
| Search Console y Bing | 0 | — |
| X automatizado | No se hace: 0,20 USD por publicación con enlace | Descartado |
| Plan B, si algo corre demasiado | 5 USD al mes (plan de pago de Workers) | Propuesta a finanzas; solo si se pasan las 60.000 peticiones en un día |

**Total: 0 € recurrentes adicionales.** Más 5 USD una sola vez si se quiere Chrome, y el plan B solo si esto funciona más de lo previsto.

**Lo primero que se acaba si funciona** (aviso para tecnología y finanzas):
1. **La IA.** Todas las cuentas juntas tienen hoy 20 llamadas al día (`CUPO_CUENTAS_DIA`, que se cambia en `/cfg`). Es un freno al crecimiento puesto a propósito, y es la razón de que nada de lo que se recibe gaste IA. Subirlo lo decide finanzas, porque cada pregunta cuesta.
2. **Las escrituras en KV.** El plan gratuito da 1.000 al día, y las comparten la sincronización de los temas, el bolsillo, las publicaciones y las entregas. Con unas decenas de personas trabajando un rato cada día puede ser el primer muro técnico; conviene medirlo ya. El plan B lo resuelve (1 millón al mes).
3. **Las peticiones al intermediario.** Son 100.000 al día para todo, y una pieza que corra mucho las puede agotar (M1, capacidad).

---

## Anexo A. La noticia del día, tal como salió el 05-12-2026 (para poder rehacer la prueba)

Consulta pública, sin IA y sin código: `GET https://api.andalso.news/hilo` el 05-12-2026 a las 09:4x UTC. Suma 1 al contador `hilo_visto` de ese día.

- Generada: `2026-12-05T05:17:38Z`, modelo `eu.anthropic.claude-sonnet-4-6`.
- Titular: «La UE desembolsa 1.800 millones a Ucrania para drones y defensa aérea». Alternativas que descartó: el recurso de la Generalitat ante el Tribunal Constitucional por las obras de Sijena y la interceptación de un avión ruso en el Báltico.
- Calidad que se apunta ella misma: `cabeceras: 5, piezas_con_url: 7, hilos: 5`. Cuenta dominios, no fuentes fiables.

| Pieza | Hilo | Dominio de la fuente | Tipo según `motor/separar.js` |
|---|---|---|---|
| p1 | por qué pasó | menorca.info | otra |
| p2 | qué vino antes | instagram.com (publicación de un canal de televisión) | otra, red social |
| p3 | qué vino antes | consilium.europa.eu | **oficial** |
| p4 | qué vino antes | infodefensa.com | otra |
| p5 | quién lo dice (Comisión Europea) | instagram.com | otra, red social |
| p6 | quién lo discute (Gobierno de Rusia) | swissinfo.ch | otra |
| p7 | lo que no se sabe | sin enlace | — |
| p8 | lo que no se sabe | swissinfo.ch | otra |

**Resultado del control propuesto (sección 3, M3):** 1 fuente oficial o de referencia distinta, cuando el mínimo es 3, y 2 piezas apoyadas en una red social. **Hoy no se publicaría.** Los cinco hilos están, y «quién lo dice» y «quién lo discute» llevan enlace y voces distintas.

Para rehacerlo: descargar `/hilo` (o `/hilo?fecha=AAAA-MM-DD`, que guarda 40 días), sacar el dominio de cada `piezas[].url` y clasificarlo con `OFICIAL` y `REFERENCIA` de `motor/separar.js` (las mismas reglas que `tipoFuente`).

---

## Fuentes

Todas se consultaron el 05-12-2026. Las que empiezan por una ruta (`finanzas/`, `negocio/`, `docs/`) son documentos de este repositorio.

[^x]: X, «X API pay-per-usage pricing and credits», https://docs.x.com/x-api/getting-started/pricing. Respuesta del equipo de X en su foro: «We no longer offer a Free tier», https://devcommunity.x.com/t/no-free-plan/257026. Precio de las publicaciones con enlace: https://devcommunity.x.com/t/concern-about-url-posting-cost/264451. Imágenes cobradas como otra publicación (sin confirmar en la documentación): https://devcommunity.x.com/t/undocumented-postcreate-usage-for-media-uploads-please-clarify-pay-per-use-billing/274646. Consultado el 05-12-2026.
[^ig]: Meta, «Content Publishing» (solo cuentas profesionales, JPEG, 100 publicaciones en 24 horas; otras páginas de Meta aún dicen 50), https://developers.facebook.com/documentation/instagram-platform/content-publishing. Renovación del token (60 días), https://developers.facebook.com/docs/instagram-platform/reference/refresh_access_token/. Cerrar comentarios con `comment_enabled=false`, https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media. Consultado el 05-12-2026.
[^threads]: Meta, Threads API: publicaciones, https://developers.facebook.com/documentation/threads/posts.md; tokens de larga duración, https://developers.facebook.com/documentation/threads/get-started/long-lived-tokens. Consultado el 05-12-2026.
[^wacanales]: No hemos encontrado ninguna documentación de Meta que permita publicar en canales. Lo dicen proveedores de pasarelas no oficiales: https://whapi.cloud/blog/whatsapp-channel-api-automation y https://getkanal.com/blog/whatsapp-channels-feature-guide (fuentes interesadas). Consultado el 05-12-2026.
[^wabot]: Meta, «Pricing on the WhatsApp Business Platform», https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing, y cambios del 1-10-2026, https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages. Consultado el 05-12-2026.
[^tg]: Telegram, «Channels FAQ», https://telegram.org/faq_channels; «Bots FAQ», https://core.telegram.org/bots/faq. Consultado el 05-12-2026.
[^bsky]: Bluesky, límites de la API (crear un registro cuesta 3 puntos, con 35.000 puntos al día), https://docs.bsky.app/docs/advanced-guides/rate-limits; el dominio como nombre, https://bsky.social/about/blog/4-28-2023-domain-handle-tutorial; cerrar respuestas con *thread gates*, https://docs.bsky.app/docs/tutorials/thread-gates. Consultado el 05-12-2026.
[^feeds]: Inoreader, «Feed fetcher» (el agente dice «N subscribers»), https://www.inoreader.com/feed-fetcher; nota sobre los lectores que lo hacen, https://www.stefanjudis.com/today-i-learned/online-rss-readers-send-follower-counts-in-their-user-agent-string/. Consultado el 05-12-2026.
[^tiktok]: TikTok for Developers, «Content Sharing Guidelines», https://developers.tiktok.com/docs/en/content-sharing-guidelines, y «Get Started - Direct Post», https://developers.tiktok.com/docs/en/content-posting-api-get-started. Consultado el 05-12-2026.
[^yt]: YouTube Data API, «Revision History» (2-11-2026), https://developers.google.com/youtube/data/revision_history. Consultado el 05-12-2026.
[^li]: LinkedIn, «Increasing Access», https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access, y «Community Management - Overview», https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-overview. Consultado el 05-12-2026.
[^correo]: Resend (resumen de terceros, mayo de 2026), https://automationatlas.io/answers/resend-free-tier-explained-2026/; Brevo, límites del plan gratuito, https://help.brevo.com/hc/en-us/articles/208580669; Kit y MailerLite (resumen de terceros, 2026), https://www.sequenzy.com/blog/best-email-tools-with-free-tier; Cloudflare Email Service, https://developers.cloudflare.com/email-service/ y https://developers.cloudflare.com/changelog/post/2026-04-16-email-sending-public-beta/. Consultado el 05-12-2026.
[^tiendas]: Chrome Web Store, «Register your developer account» (5 USD), https://developer.chrome.com/docs/webstore/register/; Microsoft Edge, «Register as a Microsoft Edge extension developer» (sin cuota), https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/create-dev-account; Mozilla, «Submitting an add-on», https://extensionworkshop.com/documentation/publish/submitting-an-add-on/. Consultado el 05-12-2026.
[^cf]: Cloudflare Workers, límites, https://developers.cloudflare.com/workers/platform/limits/; KV, límites, https://developers.cloudflare.com/kv/platform/limits/; Browser Run, límites, https://developers.cloudflare.com/browser-rendering/platform/limits/, y precios, https://developers.cloudflare.com/browser-run/pricing/. Consultado el 05-12-2026.
[^gh]: GitHub Docs, «Disabling and enabling a workflow», https://docs.github.com/en/actions/using-workflows/disabling-and-enabling-a-workflow. Consultado el 05-12-2026.
[^dnr26]: Reuters Institute, Digital News Report 2026, «Así se informan los españoles», https://reutersinstitute.politics.ox.ac.uk/es/digital-news-report/2026/asi-se-informan-los-espanoles. Consultado el 05-12-2026.
[^fin]: `finanzas/APROBACION-2026-12-01.md`, en este repositorio: «Tira del hilo», 0,12 USD típico y 0,25 USD al día como corte duro (3,6 USD al mes), una ejecución con como mucho un reintento y 2 búsquedas avanzadas; «Ponte a prueba», 0 llamadas a la IA.
[^crec]: `negocio/CRECIMIENTO.md`, en este repositorio: umbrales de activación (≥ 40 %), vuelta a los 7 y 30 días (≥ 30 % y ≥ 15 %), contagio (`receptor_crea` / `compartida` ≥ 0,1) y conversión (≥ 3 %).
[^dsa]: Reglamento (UE) 2022/2065, de Servicios Digitales, art. 16 (mecanismos de notificación y acción de los servicios de alojamiento), https://eur-lex.europa.eu/eli/reg/2022/2065/oj. Consultado el 05-12-2026.
[^lpi]: Texto refundido de la Ley de Propiedad Intelectual (Real Decreto Legislativo 1/1996), arts. 32 y 129 bis (este, añadido por el Real Decreto-ley 24/2021), texto consolidado del BOE, https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930. Consultado el 05-12-2026.
[^ia]: Reglamento (UE) 2024/1689, de Inteligencia Artificial, art. 50, https://eur-lex.europa.eu/eli/reg/2024/1689/oj. Aplicable desde el 2-8-2026. Según los análisis de Morgan Lewis (08-2026), https://www.morganlewis.com/ru/blogs/sourcingatmorganlewis/2026/08/eu-ai-acts-transparency-rules-what-went-into-effect-on-2-august, y Ropes & Gray (08-2026), https://www.ropesgray.com/en/insights/viewpoints/102nfqm/you-talkin-to-me-operationalising-the-eu-ai-acts-transparency-obligations, el paquete «Ómnibus digital» no retrasó el art. 50.4, aunque algún despacho lo lee de otro modo. La excepción por revisión humana exige una responsabilidad editorial real. Conviene que lo confirme un asesor. Consultado el 05-12-2026.
[^cfpago]: Cloudflare Workers, «Pricing» (plan de pago: desde 5 USD al mes por cuenta, con 10 millones de peticiones al mes; KV: 10 millones de lecturas y 1 millón de escrituras al mes), https://developers.cloudflare.com/workers/platform/pricing/. Consultado el 05-12-2026.
[^maldita]: Maldita.es, artículo del 03-06-2021 sobre su chatbot de WhatsApp y los mensajes «reenviados frecuentemente», https://maldita.es/nosotros/20210603/desinformacion-whatsapp-chatbot-frequently-forwarded-reenviado-frecuentemente/, y su servicio de WhatsApp, https://maldita.es/recibe-los-desmentidos-de-maldito-bulo-en-whatsapp. Consultado el 05-12-2026.
[^loreg]: Ley Orgánica 5/1985, del Régimen Electoral General, art. 69.7, https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672. Consultado el 05-12-2026.
[^unav25]: Digital News Report España 2025 (Universidad de Navarra), https://en.unav.edu/web/digital-news-report/dnr-2025, y Reuters Institute, «España» (2025), https://reutersinstitute.politics.ox.ac.uk/es/digital-news-report/2025/espana. Consultado el 05-12-2026.
[^google]: Google Search Central, «Spam policies» (apartado *scaled content abuse*), https://developers.google.com/search/docs/essentials/spam-policies; «Simplifying the search results page» (06-2025: retira, entre otros, el resultado enriquecido de ClaimReview), https://developers.google.com/search/blog/2025/06/simplifying-search-results. Consultado el 05-12-2026.
[^dunlosky]: Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. y Willingham, D. T. (2013), «Improving Students' Learning With Effective Learning Techniques», *Psychological Science in the Public Interest*, 14(1), 4-58, https://doi.org/10.1177/1529100612453266.
[^wordle]: Wikipedia, «Wordle» (la popularidad llegó en diciembre de 2021, cuando se pudo copiar el resultado como una cuadrícula sin letras), https://en.wikipedia.org/wiki/Wordle; Northeastern University, «What makes Wordle so g-r-e-a-t?» (21-01-2022), https://news.northeastern.edu/2022/01/21/what-makes-wordle-so-g-r-e-a-t/. Consultado el 05-12-2026.
[^cyd]: Fundación CYD, «Uso y percepción de la IA en el entorno universitario II», https://www.fundacioncyd.org/descarga/11112/uso-y-percepcion-de-la-ia-en-el-entorno-universitario-ii/otras-publicaciones/. Fecha, muestra y más datos, en `docs/presentacion/03-MERCADO-Y-NEGOCIO.md`. Consultado el 05-12-2026.
[^google-edu]: Google, «Llevamos la mejor IA a los estudiantes universitarios de España sin coste económico», https://blog.google/intl/es-es/productos/llevamos-la-mejor-ia-a-los-estudiantes-universitarios-de-espana-sin-coste-economico/, y las funciones de NotebookLM para estudiantes, https://blog.google/technology/google-labs/notebooklm-student-features/. Consultado el 05-12-2026.
[^lopdgdd]: Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales, art. 7, https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673. Consultado el 05-12-2026.
[^mozilla]: Mozilla, «Announcing data collection consent changes for new Firefox extensions» (23-10-2025), https://blog.mozilla.org/addons/2025/10/23/data-collection-consent-changes-for-new-firefox-extensions/, y «Firefox built-in consent for data collection and transmission», https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/. Consultado el 05-12-2026.
[^lssi]: Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico, art. 21, https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758. Consultado el 05-12-2026.
[^procomun]: Procomún, la red de recursos educativos en abierto del INTEF, https://procomun.intef.es/, y su ficha en EPALE (Comisión Europea), https://epale.ec.europa.eu/es/resource-centre/content/plataforma-procomun-rea. Consultado el 05-12-2026.
