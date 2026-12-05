Estado: en curso (05-12, 09:55 UTC). Hecho: lo que hay hoy (comprobado), las reglas, el coste real de cada canal y el anexo de pruebas. Falta: los ocho mecanismos, lo que no haríamos, el plan de 90 días, lo que hay que construir, el coste total y las fuentes completas.

# Marketing y publicidad que funcionan solos y gratis

Documento 06 de la presentación. Lo firma el community manager, que depende del director de marca. Fecha: 05-12-2026.
Nada de lo que hay aquí está publicado, programado ni contratado. Los precios de cada red se han comprobado el 05-12-2026 y las fuentes van al final.

---

## En una página

*(Se cierra al terminar el documento.)*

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
| **Buscadores** | `robots.txt` y `sitemap.xml` en el repositorio, con 5 direcciones. Sin páginas públicas con contenido propio. | `comunidad/SEO.md` |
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
| **Instagram** | La API de publicación es gratis, pero **solo para cuentas profesionales** (empresa o creador). Solo admite imágenes JPEG alojadas en una dirección pública, con un máximo de 100 publicaciones cada 24 horas. El token dura 60 días y hay que renovarlo antes de que caduque.[^ig] | App de Meta, cuenta profesional, imágenes en JPEG y renovar el token | **Sí, en una segunda fase**, cuando el resto funcione solo: el cron renueva el token y la API cierra los comentarios. Es la red número uno para noticias en España (32 %, y 51 % entre menores de 25).[^dnr26] |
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

*(En redacción.)*

---

## 4. Lo que no haríamos

*(En redacción.)*

---

## 5. El plan de los primeros 90 días

*(En redacción.)*

---

## 6. Lo que el equipo de producto tiene que construir

*(En redacción.)*

---

## 7. Coste total

*(En redacción.)*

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

*(Se completan al cerrar el documento; las notas ya citadas están abajo.)*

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
