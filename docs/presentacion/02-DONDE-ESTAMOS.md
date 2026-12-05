# 02 · Dónde estamos: auditoría técnica de and also

Estado: en curso (05-12, 09:57 UTC). Hecho: método, estado de producción, inventario y pruebas de verdad (apartados 1 a 3). Falta: motor, costes y límites, deuda y riesgos, arquitectura para crecer sin mantenimiento, lista de acciones y anexos.

*Tecnología (CTO) · 5 de diciembre de 2026 · código de `main` en `bf80192` (incluye el PR #18).*

**Cómo está hecha.** He leído el código y la documentación, he recorrido cada página en local con Playwright en escritorio (1440x900) y móvil (390x844, táctil), con el **código real del intermediario** ejecutándose en la propia prueba (así los rechazos y los cupos son los de verdad) y respuestas de IA grabadas. Aparte, **4 llamadas reales a la IA** con la invitación de evaluación (más 3 lecturas de enlaces con `/lee` y 2 consultas a `/yo`, que no usan IA). No he probado andalso.news en vivo ni he tocado el código. Las capturas están en `capturas/auditoria/` (sufijo `-d` escritorio, `-m` móvil). Lo que no he podido medir lo marco como **hipótesis**.

---

## 1. Estado de producción hoy (05-12-2026, 09:50 UTC)

- **`main` = `bf80192`**: el PR #18 está fusionado desde el 05-12 a las 09:30 UTC y el Worker se publicó a las 09:31 UTC con GitHub Actions. Trae la **búsqueda en fuentes fiables**: el motor pide 116 dominios (oficiales y prensa de referencia de todas las líneas), el intermediario se los pasa a Tavily y, si no sale nada fiable, busca en abierto y lo avisa.
- **IA**: Amazon Bedrock en Irlanda con **Sonnet 4.6** (cuando se pide `claude-sonnet-5-5`) y **Haiku 4.5** (cuando se pide `claude-haiku-5-5`). Las 4 llamadas de hoy respondieron con `eu.anthropic.claude-sonnet-4-6`. Los modelos 5.5 siguen sin estar disponibles en Bedrock (caso abierto con AWS Support). Anthropic de pago, a 0.
- **Accesos**: las **invitaciones están en pausa** (`/yo` devuelve `pausa: true`); las **cuentas** con correo y contraseña están abiertas (5 preguntas al día por cuenta y, **entre todas las cuentas juntas, 20 preguntas al día**: es un tope global prudente que decidió el fundador el 01-12); sin cuenta solo funciona «Desmonta esto» (hasta el 15-12); el equipo usa una invitación de evaluación con 60 llamadas al día (hoy llevaba 4, las mías).
- **Turnstile sigue sin activar**: el paso del workflow avisa «No he podido crear el widget de Turnstile» en las publicaciones del 02-12 y del 05-12.
- **Qué ve quien entra en andalso.news**: la raíz redirige a `mesa/escenario/` (la app de escenarios). Captura: [portada en escritorio](capturas/auditoria/01-portada-d.jpg) · [en móvil](capturas/auditoria/01-portada-m.jpg).

## 2. Inventario: qué hay, para qué sirve y qué haría con cada cosa

Estados: **publicado** (en `main` y en andalso.news), **publicado pero roto** (está, pero no funciona para una cuenta normal), **prototipo** (publicado pero sin enlace desde la portada). No queda nada «fusionado sin publicar» ni «en un PR sin fusionar»: el PR #18 ya está en `main` y publicado.

«¿Funciona con una cuenta?» es lo que he comprobado con el código real del intermediario: una **cuenta** es lo único que puede tener hoy alguien de fuera (las invitaciones están en pausa).

### 2.1 Aplicaciones (seis puertas distintas)

| Pieza | Dónde | Para qué | Estado | ¿Funciona con una cuenta? | Qué haría |
|---|---|---|---|---|---|
| **Escenarios** (la portada) | `mesa/escenario/` (`app.js` 91 KB + `motor.js` 11 KB) | El tema como un escenario que crece: mapa, plan, campo, constelación, museo | Publicado; es la portada | Sí. Cada pregunta gasta **2 de las 5** del día (2 llamadas a Sonnet con 3 búsquedas cada una) | **Retirar de la portada.** Conservar el dibujo del mapa y de la constelación como formas de *representar* dentro del producto único |
| **ERA** | `/?app=1` (`app.js` 98 KB + `motor.js` 27 KB) | La idea original: entender lo que te llega y «tirar del hilo» | **Publicado pero roto** | **No**: sus dos llamadas dan **400 «Petición no válida»** ([captura](capturas/auditoria/02-era-con-cuenta-d.jpg)). Solo funciona con el código maestro o con una clave propia de Anthropic guardada en el navegador | Conservar la idea, los textos y las pantallas; **rehacerla encima del motor único**; retirar la app |
| **Mesa** | `mesa/index.html` (**401 KB, 3.977 líneas** en un solo archivo) | Temas, bolsillo, chat de investigación, paneles Conexiones, Tiempo y Causa, modo estudio y repaso, «Desmonta esto» | Publicado (se llega con `?c=` o desde la extensión) | Sí. Una pregunta gasta 1; abrir los paneles lanza 1 llamada más (análisis de relaciones con Haiku); «Desmonta esto» gasta 1, o 0 si otro ya desmontó ese mismo enlace en las últimas 6 h | **Conservar** paneles, bolsillo, sincronización y modo estudio. **Arreglar ya** la recarga (ver 3.3). Partir el archivo en módulos |
| **Separa** (motor M1) | `mesa/separa/` + `motor/separar.js` + `motor/memoria.js` | Separar el grano de la paja de lo que te llega, con memoria de hechos | **Publicado pero roto** | **No**: **400 «Petición no válida»** ([captura](capturas/auditoria/07-separa-con-cuenta-d.jpg)). Solo con el maestro o la invitación de evaluación | **Conservar y convertir en el motor único.** Arreglar ya la compatibilidad con las cuentas |
| **Claro** | `mesa/claro/` («¿y esto a mí qué me hace?», fase 1 de `docs/FASES.md`) | De una noticia o una duda, cómo te afecta | Prototipo publicado | Sí. Cada pregunta gasta **2** (2 llamadas a Haiku con 2 búsquedas cada una) | Conservar la pregunta «¿y a mí qué?» como **un camino** del motor único; retirar la página |
| **Vivo** | `mesa/vivo/` («prototipo») | Un tema por capítulos; sin cuenta, una demostración fija | Prototipo publicado | Por el código, sí (1 llamada a Sonnet con búsqueda por pregunta); sin cuenta no llama a nada | Retirar; guardar como referencia de diseño |

Además, dos páginas viejas siguen publicadas sin enlace: `mesa/v3.html` y `mesa/v4.html`, y 15 maquetas en `mesa/diseno/`. Retirar del sitio público (pueden vivir en una rama o en `docs/`).

### 2.2 El modo estudio («and also para estudiantes»)

Sigue vivo **solo en la mesa** y **funciona**, pero está escondido:

- **Dónde**: el interruptor «informarme / estudiar» está dentro del desplegable «¿Prefieres empezar por una pregunta? Abre un tema» de la casa de la mesa. Si no lo abres, no lo ves.
- **Qué hace**: el tema de estudio arranca con la pregunta «Quiero estudiar: X. Dame el mapa general: qué es y qué partes tiene», con apartados propios de estudio (en el código: Conceptos clave, Autores y corrientes, Cronología, Ejemplos y casos, Cómo se relacionan las ideas, Dudas; la IA los adapta al tema) y con las preferencias de la persona (`aa_estilo`, p. ej. «prefiere esquemas y puntos; nivel medio»).
- **Repaso**: tarjetas sacadas del análisis del tema (Haiku) con repetición espaciada a 1, 3, 7, 16 y 35 días.
- **Probado** con una cuenta en escritorio y móvil: 1 llamada a Sonnet con 2 búsquedas; crea el tema con sus apartados. Capturas: [estudio](capturas/auditoria/03-mesa-estudio-d.jpg) · [móvil](capturas/auditoria/03-mesa-estudio-m.jpg) · [repaso](capturas/auditoria/03-mesa-repaso-d.jpg).
- **No existe** en escenarios, en ERA ni en el motor M1. Si el producto se rehace alrededor del motor único, hay que llevarlo como un camino más («estúdialo»), no perderlo.

### 2.3 Captura (meter cosas en el bolsillo)

| Pieza | Estado | Qué haría |
|---|---|---|
| `mesa/guardar/` (página para guardar un enlace) | Publicado y funciona: `POST /bolsillo` responde bien ([captura](capturas/auditoria/08-guardar-d.jpg)) | Conservar |
| Extensión de Chrome (`extension/`, Manifest V3, versión 2.0; el zip descargable es idéntico al código) | Funciona por código (no la he probado en un Chrome real). Guarda en el bolsillo y abre `andalso.news/mesa/`. No está en la Chrome Web Store | Conservar. Al rehacer la portada, cambiar a dónde abre |
| Bookmarklet y `share_target` de Android (`manifest.webmanifest`) | Publicados; llevan a `mesa/guardar/` | Conservar |

### 2.4 Intermediario (`proxy/worker.js`, 103 KB, 1.196 líneas)

Un único Worker de Cloudflare con unas 25 rutas. Publicado y sano. Lo agrupo:

| Grupo | Rutas | Comentario |
|---|---|---|
| IA | `/` (Bedrock + Tavily; respaldo Anthropic a 0), `/desmonta` (con su propio prompt y caché de 6 h compartida), `/lee` (lee un enlace sin IA: hasta 7.000 caracteres de párrafos), `/diag` (solo maestro) | `/` acepta cosas distintas según quién llama: el maestro y la evaluación, cualquier cuerpo; **una cuenta, solo un mensaje de texto con `<json>`** (y le cambia el sistema por uno fijo). De ahí los 400 de ERA y Separa |
| Cuentas y accesos | `/cuenta/alta`, `/cuenta/entrar`, `/cuenta/borrar`, `/yo`, `/captcha` (Turnstile, sin activar), `/inv`, `/inv/borrar`, `/cfg`, `/stats` (administración, maestro) | Altas sin verificación de correo, sin recuperación de contraseña y sin captcha; el único freno es 12 intentos por hora y por IP |
| Datos de la persona | `/bolsillo`, `/bolsillo/borrar`, `/temas` | Una clave de KV por tema; gana el cambio más reciente |
| Publicar y compartir | `/n`, `/n/borrar`, `/p` (Tu noticia publicada), `/abierto`, `/e` (eventos de uso), `/ejemplo` | |
| «Tira del hilo» | `/hilo`, `/hilo/generar` y un **cron diario** (05:17 y 07:47 UTC) | Genera cada día la noticia del día con su mapa (2 búsquedas básicas, Haiku y Sonnet con 2 búsquedas más; coste previsto en el código: 0,10–0,20 USD al día). **Ninguna página publicada la pide** (he buscado `/hilo` en todo el front: 0 usos). Gasta créditos de AWS y de Tavily cada día para nada visible |

### 2.5 Datos: dónde vive cada cosa

- **En el navegador (localStorage), seis almacenes que no se hablan**: `aa_temas` (mesa), `aa_escenarios` (escenarios), `aa_piezas` (ERA), `aa_memoria` (separa), `aa_claro` (claro), `aa_vivo` (vivo). Solo comparten `aa_codigo`, `aa_email` y el bolsillo (`aa_bolsillo`, mesa y guardar). Lo que haces en una app no aparece en las otras.
- **En el servidor (KV `PIEZAS`)**: cuentas, invitaciones, bolsillo, temas (mesa y escenarios; `separa`, `claro`, `vivo` y ERA no sincronizan), noticias publicadas, cachés (`/desmonta`, respuestas) y el hilo del día.
- **En el Durable Object `Contador`**: cupos por persona y día, gasto acumulado de AWS (tope 90 USD de los 100), créditos de Tavily del mes y eventos.

### 2.6 Equipo y documentos

- **Agentes** (`.claude/agents/`): finanzas, marca, comunidad, negocio, tecnología, creativo, diseñador web y paneles. Útiles; el riesgo es que cada uno abra su propia app o su propio documento de rumbo.
- **Documentos de rumbo que se contradicen**: `docs/FASES.md` (la fase 1 es Claro), `docs/REPLANTEAMIENTO.md` (el producto son los escenarios), `docs/MOTOR.md` (el motor M1, separar, sobre ERA), `CLAUDE.md` (la mesa con Edición v2) y `docs/LOOK.md` («Noche» para escenarios). En `tecnologia/` hay 9 documentos y 2 decisiones (Bedrock con Tavily; hilo precalculado). Haría falta **un único documento de producto vigente** y archivar el resto con fecha.

| Pieza | Qué haría |
|---|---|
| Motor M1 (`motor/`), intermediario, bolsillo, sincronización de temas, paneles, modo estudio, captura | **Conservar** |
| Mesa (el archivo de 401 KB), ERA (la idea) | **Rehacer** por partes encima del motor único |
| Escenarios como portada, Claro, Vivo, `mesa/v3.html`, `mesa/v4.html`, maquetas públicas, cron del hilo | **Retirar** (guardando lo aprovechable) |

## 3. Pruebas de verdad

### 3.1 Recorrido página por página

Con una cuenta normal (salvo donde digo otra cosa), en escritorio y en móvil. Las dos pantallas se comportan igual; las diferencias van en la última columna.

| Página | Resultado | Errores en consola | Lo que falla o confunde | Capturas |
|---|---|---|---|---|
| Portada (`andalso.news` → `mesa/escenario/`) | Carga bien | 0 | Es la app de escenarios, no la mesa ni ERA. En móvil el texto de ejemplo del campo se corta («¿De dónde viene el choco») | [d](capturas/auditoria/01-portada-d.jpg) · [m](capturas/auditoria/01-portada-m.jpg) |
| Escenarios, una pregunta | Funciona: dibuja el mapa y la capa | 0 | Gasta **2 preguntas de 5**: tras la primera, la pantalla dice «3 preguntas hoy». Con el tope global de 20 al día, entre todo el público caben 10 preguntas de escenarios | [d](capturas/auditoria/04-escenario-respuesta-d.jpg) · [m](capturas/auditoria/04-escenario-respuesta-m.jpg) |
| ERA (`/?app=1`) | **Falla**: «No he podido terminar. Petición no válida. Ha fallado a los 0 s» | 3 (dos 400 y un 404) | El mensaje no dice qué hacer. Tiene un tercer aspecto visual (blanco con «also» en amarillo flúor, un color que el fundador ha rechazado) | [entrada](capturas/auditoria/02-era-entrada-d.jpg) · [error d](capturas/auditoria/02-era-con-cuenta-d.jpg) · [error m](capturas/auditoria/02-era-con-cuenta-m.jpg) |
| Mesa: casa, ejemplo y repaso | Funciona | 0 | La casa de la mesa («Pega aquí lo que estás leyendo» + Desmontar) es lo más parecido a la idea de «empezar por cualquier cosa», y no es la portada. La pregunta y el modo estudio quedan escondidos en «¿Prefieres empezar por una pregunta?» | [casa](capturas/auditoria/03-mesa-casa-d.jpg) · [ejemplo](capturas/auditoria/03-mesa-ejemplo-d.jpg) · [repaso](capturas/auditoria/03-mesa-repaso-d.jpg) |
| Mesa: «Desmonta esto» | Funciona con cuenta y sin cuenta | 0 | Sin cuenta, solo hasta el 15-12 | [desmontado](capturas/auditoria/03-mesa-desmontado-d.jpg) · [sin cuenta](capturas/auditoria/03-mesa-anonimo-d.jpg) |
| Mesa: modo estudio | Funciona | 0 | Escondido (ver 2.2) | [d](capturas/auditoria/03-mesa-estudio-d.jpg) · [m](capturas/auditoria/03-mesa-estudio-m.jpg) |
| Mesa: recargar la página | **Falla** | 0 | La mesa cambia la dirección a `andalso.news/` y, al recargar, **te lleva a escenarios**: pierdes dónde estabas | — |
| Claro | Funciona | 0 | Gasta **2 preguntas de 5** por pregunta | [inicio](capturas/auditoria/06-claro-inicio-d.jpg) · [respuesta](capturas/auditoria/06-claro-respuesta-d.jpg) |
| Vivo | Sin cuenta, demostración fija | 0 | Prototipo sin enlace desde ningún sitio | [d](capturas/auditoria/05-vivo-d.jpg) · [m](capturas/auditoria/05-vivo-m.jpg) |
| Separa, con cuenta | **Falla**: «No ha salido: Petición no válida» | 1 (400) | Pide crear cuenta para usarla y, con la cuenta, no funciona | [inicio](capturas/auditoria/07-separa-inicio-d.jpg) · [con cuenta](capturas/auditoria/07-separa-con-cuenta-d.jpg) |
| Separa, con el papel de maestro (en local, con un código de prueba) y con la invitación de evaluación (IA real, sin navegador) | Funciona: texto, enlace de RTVE y enlace de El País; la memoria junta 10 hechos de 3 cosas separadas | 0 | Con El País pone «solo el titular y la entradilla» cuando en realidad **no ha podido leer nada** (ver 3.4) | [resultado](capturas/auditoria/07-separa-resultado-d.jpg) · [RTVE](capturas/auditoria/07-separa-enlace-rtve-d.jpg) · [El País](capturas/auditoria/07-separa-enlace-elpais-d.jpg) |
| Guardar en el bolsillo | Funciona | 0 | — | [d](capturas/auditoria/08-guardar-d.jpg) · [m](capturas/auditoria/08-guardar-m.jpg) |

Hay **tres aspectos visuales a la vez**: ERA (blanco y amarillo), la mesa (papel, Edición v2) y escenarios, Claro y Separa («Noche», oscuro).

### 3.2 Qué funciona según quién entra

Comprobado con el código real del intermediario.

| | Maestro | Evaluación (equipo) | **Cuenta** (lo que tiene el público) | Invitación | Sin cuenta |
|---|---|---|---|---|---|
| Escenarios | Sí | No (solo `/`, `/yo`, `/lee` y sin navegador) | **Sí** (2 de 5 por pregunta) | En pausa | No |
| Mesa: preguntar, estudiar | Sí | No | **Sí** | En pausa | No |
| Mesa: «Desmonta esto» | Sí | No | **Sí** | En pausa | Sí, hasta el 15-12 (1 por IP y 10 al día en total) |
| Claro | Sí | No | **Sí** (2 de 5) | En pausa | No |
| ERA | Sí | No | **No (400)** | En pausa | No |
| Separa (motor M1) | Sí | Sí (sin navegador) | **No (400)** | En pausa | No |
| Bolsillo y temas sincronizados | Sí | No | **Sí** | En pausa | No (solo en ese navegador) |

**La causa de los 400** está en el intermediario: a una cuenta solo le acepta un mensaje de texto que contenga `<json>` y le cambia las instrucciones de sistema por unas fijas. ERA y el motor M1 envían el contenido en bloques (texto más imagen o más el artículo leído) y sus propias instrucciones, así que se rechazan antes de llegar a la IA. Es una protección razonable (que nadie use la cuenta como un chat gratis), pero hoy deja fuera justo las dos piezas que encarnan la idea.

### 3.3 Fallos encontrados, de más a menos grave

1. **ERA y Separa no funcionan para el público** (3.2). Arreglo: que el intermediario acepte para las cuentas la forma exacta del motor (sus instrucciones, que viajen desde el servidor y no desde el navegador; bloques de texto e imagen; dominios fiables), con los mismos límites de tamaño.
2. **La recarga de la mesa lleva a escenarios.** La línea 9 de `mesa/index.html` cambia la dirección a `/` y la raíz redirige a escenarios. También rompe las pruebas automáticas (3.5).
3. **Etiqueta de lectura engañosa en el motor**: si `/lee` devuelve un texto vacío, `motor/separar.js` dice «solo el titular y la entradilla» en vez de «no se pudo leer el enlace».
4. **«Confirmado» con dos enlaces del mismo medio**: `as.com` y `en.as.com` cuentan como dos medios distintos (el motor compara el nombre completo del servidor). Hoy pasó con un hecho de fútbol.
5. **Cupos que confunden**: escenarios y Claro gastan 2 por pregunta; con 5 al día, son 2 preguntas y media. Y el tope global de 20 preguntas al día para todas las cuentas se agotaría con 4 personas activas.
6. **Mensajes de error que no ayudan** («Petición no válida. Ha fallado a los 0 s»).
7. Detalles: texto de ejemplo cortado en la portada móvil; ERA pide `/c/…` y recibe un 404 (ruido en consola); `mesa/v3.html` y `mesa/v4.html` siguen publicados.

### 3.4 Leer enlaces (`/lee`, sin IA)

| Enlace | Resultado | Tiempo |
|---|---|---|
| RTVE (pensiones 2027) | Título y 2.539 caracteres de texto | 0,8 s |
| El País (euríbor, 30-11) | **Vacío**: ni título ni texto | — |

El 03-12 el banco sí leyó ese artículo de El País; hoy no. **Hipótesis**: los medios con muro o con bloqueo a robots (El País, El Mundo, Expansión, El Confidencial…) fallarán a menudo. Hay que medirlo con 10–20 enlaces de medios distintos y, cuando no se pueda leer, decirlo claro y separar solo el titular que pegó la persona.

### 3.5 Pruebas automáticas

- **Tal como están, 7 de las 8 pruebas de `herramientas/pruebas/` fallan** (esperan 30 s a un botón que nunca aparece) y la octava (`vc.js`) termina sin comprobar nada visible. La causa común: entran en `/mesa/`, recargan y la recarga las lleva a escenarios (fallo 2 de 3.3).
- **Con un parche de una línea** (ir a `/mesa/` en vez de recargar): `int2` 23 de 23, `int3` 9 de 9, `vdrag` 2 de 2; `vvr` pasa 9 comprobaciones y se cae en el repaso; `int4`, `vej` y `vpinch` buscan botones que ya no existen.
- **No hay ninguna prueba** de escenarios, Separa, Claro, Vivo ni ERA.
- **La integración continua solo prueba el intermediario** (sintaxis y una prueba simulada) antes de publicarlo. **La web se publica sin ninguna prueba.**
