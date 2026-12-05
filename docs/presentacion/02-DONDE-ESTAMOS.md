# 02 · Dónde estamos: auditoría técnica de and also

Estado: terminado (05-12, 10:06 UTC). Apartados 1 a 8, resumen en una página y anexos A (cómo reproducir) y B (números y método). Llamadas reales a la IA usadas: 4.

*Tecnología (CTO) · 5 de diciembre de 2026 · código de `main` en `bf80192` (incluye el PR #18).*

**Cómo está hecha.** He leído el código y la documentación, he recorrido cada página en local con Playwright en escritorio (1440x900) y móvil (390x844, táctil), con el **código real del intermediario** ejecutándose en la propia prueba (así los rechazos y los cupos son los de verdad) y respuestas de IA grabadas. Aparte, **4 llamadas reales a la IA** con la invitación de evaluación (más 3 lecturas de enlaces con `/lee` y 2 consultas a `/yo`, que no usan IA). No he probado andalso.news en vivo ni he tocado el código. Las capturas están en `capturas/auditoria/` (sufijo `-d` escritorio, `-m` móvil). Lo que no he podido medir lo marco como **hipótesis**.

## En una página

**Cinco conclusiones**

1. **Hay seis puertas y ninguna es la buena.** La portada lleva a escenarios. ERA y Separa, justo las que encarnan la idea, **fallan con una cuenta normal** (400, «Petición no válida»): solo funcionan con el código maestro. El modo estudio funciona, pero está escondido en la mesa. Lo que haces en una app no aparece en las otras.
2. **El motor M1 es la mejor pieza y ya trae fuentes fiables** (hoy, todas oficiales o de referencia; ningún error grave en ninguna medición), pero no está listo para el público: **cambia de veredicto entre pasadas** (del 12 al 19 % de las veces), con fuentes fiables deja más cosas «sin fuente», da «confirmado» con dos enlaces del mismo diario y no sabe leer medios con muro.
3. **No sabe empezar por cualquier cosa**: a una pregunta la juzga como si fuera un bulo. Le faltan reconocer qué llega, desgranar preguntas y temas, ofrecer caminos concretos y unirse a lo que la mesa ya hace (relacionar, representar, estudiar, compartir).
4. **Tal como está, no escala con poca inversión**: unos 0,09 USD, 27 segundos y 6 créditos de Tavily por separación, es decir, unos **2,5 USD por persona activa al mes**. Tavily gratis da para **unas 5 separaciones al día para todo el mundo**, y con 100 personas activas los 90 USD de AWS durarían medio mes. Con Haiku, búsqueda básica y caché bajaría a **unos 0,5 USD** (hay que medir la calidad).
5. **Hoy necesita manos y tiene agujeros**: cupos a mano (20 llamadas al día para todo el público), altas sin captcha ni verificación con «Desmonta esto» fuera del tope global (riesgo de gasto), KV gratis con 1.000 escrituras al día, pruebas rotas (0 de 8) y la web publicada sin probar, sin alertas, un cron que gasta cada día en algo que nadie ve, y todo apoyado en Bedrock 4.x con el plan gratuito de AWS hasta ≈ 28-05-2027.

**Cinco acciones, en orden**

1. **Esta semana, 0 €**: pausar el hilo (`/cfg`); contar «Desmonta esto» en el tope global y activar Turnstile; quitar la reescritura de la dirección en la mesa; arreglar «confirmado» y la etiqueta de lectura del motor.
2. **El motor en el servidor** (`POST /separa`, con las instrucciones y los dominios en el Worker) para que funcione con cuentas, con caché por entrada.
3. **Una sola puerta**: portada «pega o escribe lo que sea» (de la casa de la mesa) hacia el motor; retirar escenarios de la portada, ERA, Claro, Vivo y las páginas viejas, guardando sus ideas como caminos.
4. **Medir antes de crecer**: banco ampliado (preguntas, ideas, partidos, citas, dudas; 2 pasadas) y comparativa de modelos y búsqueda (unos 3,4 USD, con el «sí» de finanzas y del fundador).
5. **Construir el motor M2** (reconocer → separar o desgranar → caminos) unido a temas, paneles, modo estudio y compartir, y **dejarlo funcionando solo**: cupos que salen del presupuesto, parte de salud diario, pruebas en cada cambio, datos en D1.

---

## 1. Estado de producción hoy (05-12-2026, 09:50 UTC)

- **`main` = `bf80192`**: el PR #18 está fusionado desde el 05-12 a las 09:30 UTC y el Worker se publicó a las 09:31 UTC con GitHub Actions. Trae la **búsqueda en fuentes fiables**: el motor pide 116 dominios (oficiales y prensa de referencia de todas las líneas), el intermediario se los pasa a Tavily y, si no sale nada fiable, busca en abierto y lo avisa.
- **IA**: Amazon Bedrock en Irlanda con **Sonnet 4.6** (cuando se pide `claude-sonnet-5-5`) y **Haiku 4.5** (cuando se pide `claude-haiku-5-5`). Las 4 llamadas de hoy respondieron con `eu.anthropic.claude-sonnet-4-6`. Los modelos 5.5 siguen sin estar disponibles en Bedrock (caso abierto con AWS Support). Anthropic de pago, a 0.
- **Accesos**: las **invitaciones están en pausa** (`/yo` devuelve `pausa: true`); las **cuentas** con correo y contraseña están abiertas (5 llamadas a la IA al día por cuenta y, **entre todas las cuentas juntas, 20 al día**: un tope global prudente que decidió el fundador el 01-12); sin cuenta solo funciona «Desmonta esto» (hasta el 15-12); el equipo usa una invitación de evaluación con 60 llamadas al día (hoy llevaba 4, las mías).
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
| Publicar y compartir | `/n`, `/n/borrar`, `/ni` («Tu noticia» de la mesa y de escenarios, con enlace público), `/p`, `/i`, `/v`, `/r` (páginas e imágenes compartidas desde ERA), `/c` (respuestas guardadas), `/abierto`, `/e` (eventos de uso), `/ejemplo` | Lo compartido se guarda hasta un año (lo dice la política de privacidad) |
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

Con una cuenta normal (salvo donde digo otra cosa), en escritorio y en móvil. Las dos pantallas se comportan igual; donde no, lo digo en «Lo que falla o confunde».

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

**La causa de los 400** está en el intermediario: a una cuenta solo le acepta un mensaje de texto que contenga `<json>` y le cambia las instrucciones de sistema por unas fijas. ERA y el motor M1 envían el contenido en bloques (texto más imagen o más el artículo leído) y sus propias instrucciones, así que se rechazan antes de llegar a la IA. Es una protección razonable (que nadie use la cuenta como un chat gratis), pero hoy deja fuera justo las dos piezas que encarnan la idea. Y tiene un efecto menos visible: como a las cuentas se les cambian siempre las instrucciones por las de la mesa, **escenarios y Claro no reciben con una cuenta las mismas instrucciones que con el maestro**; lo que se prueba con el maestro o en el banco no es exactamente lo que recibe el público. La solución de fondo es la que ya estaba pendiente (M1 de la auditoría del 30-11): **que las instrucciones vivan en el servidor** y el navegador solo diga qué quiere hacer («separar esto», «desgranar esta pregunta»).

### 3.3 Fallos encontrados, de más a menos grave

1. **ERA y Separa no funcionan para el público** (3.2). Arreglo: una ruta del intermediario para el motor (por ejemplo `POST /separa`) que reciba solo la entrada (texto, enlace o imagen), monte en el servidor las instrucciones y los dominios fiables, y aplique los mismos cupos y límites de tamaño. Así funciona para las cuentas sin abrir un chat gratis.
2. **La recarga de la mesa lleva a escenarios.** La línea 9 de `mesa/index.html` cambia la dirección a `/` y la raíz redirige a escenarios. También rompe las pruebas automáticas (3.5).
3. **Etiqueta de lectura engañosa en el motor**: si `/lee` devuelve un texto vacío, `motor/separar.js` dice «solo el titular y la entradilla» en vez de «no se pudo leer el enlace».
4. **«Confirmado» con dos enlaces del mismo medio**: `as.com` y `en.as.com` cuentan como dos medios distintos (el motor compara el nombre completo del servidor). Hoy pasó con un hecho de fútbol.
5. **Cupos que confunden**: escenarios y Claro gastan 2 por pregunta; con 5 al día, son 2 preguntas y media. Y el tope global de 20 llamadas al día para todas las cuentas se agotaría con 4 personas activas.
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

## 4. El motor

### 4.1 Qué hace hoy

El motor M1 (`motor/separar.js` y `motor/memoria.js`) recibe **lo que te llega** (texto, enlace o captura). Si es un enlace, lo lee con `/lee`. Con una sola llamada a Sonnet 4.6 y hasta 3 búsquedas devuelve: de qué va y en qué estado está el asunto; las **afirmaciones copiadas literalmente** con uno de cinco veredictos (es así, a medias, no es así, sin fuente, dicho) y sus fuentes; el **grano** (hechos con fuentes y un estado: confirmado, una fuente o fuentes menores); lo **dicho** (quién dice qué); la **paja**; y 5 **hilos** (preguntas para seguir). La **memoria** junta el mismo hecho cuando llega por varias entradas (en caso de duda, decide Haiku).

### 4.2 Lo que hace bien, medido

| Medición | Entradas | Encuentra lo marcado | Veredicto aceptable | Errores graves | Copia literal | Hechos confirmados | Mismo veredicto en 2 pasadas | Tiempo (mediana) | Coste por entrada |
|---|---|---|---|---|---|---|---|---|---|
| 02-12 · Sonnet 4.6 | 10 | 21 de 21 | 95 % | 0 | 100 % | 65 % con 2 o más medios (medida anterior) | — | 22,3 s | 0,072 USD |
| 03-12 · Haiku 4.5 | 6 | 13 de 13 | 100 % | 0 | 100 % | 33 % (8 solo con fuentes menores) | — | 18,3 s | 0,020 USD |
| 03-12 · Sonnet 4.6, dos pasadas | 13 | 26 de 27 | 92 % | 0 | 88 % | 26 % (17 solo con fuentes menores) | 81 % | 25,1 s | 0,083 USD |
| 03-12 · Sonnet 4.6, con arreglos | 5 | 8 de 9 | 100 % | 0 | 100 % | 58 % (1 solo con fuentes menores) | 88 % | 26,8 s | 0,094 USD |
| **05-12 · Sonnet 4.6 con fuentes fiables (hoy, IA real)** | 3 (4 separaciones) | 8 de 8 | **75 %** (6 de 8) | 0 | 100 % | 5 de 10 (uno, por el fallo de `as.com`); **ninguno solo con fuentes menores** | 1 de 3 cambió | 26,9 s | 0,088 USD |

Fuente: `docs/banco/*.md` (informes del 02 y 03-12) y mis 4 llamadas de hoy (anexo A). «Error grave» es decir «es así» de algo falso o al revés.

**Lo bueno**: en ninguna medición ha dicho que algo falso es verdad ni al revés; copia los trozos literales; no inventa enlaces; separa bien lo que alguien opina («Los bancos se están forrando» → dicho); lee bien un artículo abierto (RTVE: 2.539 caracteres en 0,8 s) y saca de él 5 afirmaciones con INE, Europa Press, ABC, BBC y AP News; y la memoria junta el mismo hecho de dos mensajes distintos (el euríbor al 3,314 %: «visto en 2», confirmado).

**Con el PR #18 ya publicado**, en las 4 separaciones de hoy **todas las fuentes citadas eran oficiales o de referencia** (INE, Europa Press, El Periódico, Expansión, EFE, ABC, BBC, AP News, AS, Reuters): ninguna web menor, frente a 17 de 39 hechos solo con fuentes menores el 03-12. La muestra es pequeña (4 separaciones); hay que confirmarlo con el banco entero.

### 4.3 Lo que hace mal

1. **Varía de una vez a otra.** La misma cadena de WhatsApp, separada dos veces con un minuto de diferencia: «las cuotas suben 300 euros al mes» salió **«sin fuente»** la primera vez y **«no es así», con Expansión y EFE**, la segunda. En el banco, entre el 12 % y el 19 % de los veredictos cambian entre pasadas. Para un producto que dice «es así» o «no es así», es su mayor riesgo de credibilidad.
2. **Más «sin fuente» desde que busca solo en fuentes fiables** (hipótesis con una muestra pequeña): hoy 2 de 8 afirmaciones quedaron «sin fuente» cuando sí la tenían (la de los 300 euros, que la segunda vez encontró, y «48 euros más al mes para una pensión media», que dice el propio artículo de RTVE). Con 116 dominios fijos se quedan fuera prensa regional, deportiva, especializada e internacional. El intermediario solo busca en abierto cuando Tavily no devuelve nada, no cuando lo que devuelve no sirve.
3. **«Confirmado» con un solo medio**: un hecho salió «confirmado» con `as.com` y `en.as.com`, que son el mismo diario (fallo 4 de 3.3).
4. **No sabe leer medios con muro**: El País hoy no se puede leer, y el motor lo disimula con una etiqueta equivocada (fallo 3 de 3.3).
5. **Una pregunta la trata como un bulo.** Le pasé «Si Nico Paz vuelve al Madrid el año que viene, ¿cómo quedaría la alineación?». Respuesta: la condición, «Nico Paz vuelve al Madrid el año que viene», **«no es así»** (cuando el propio motor explica que el Madrid tiene una opción de recompra para el verano de 2027, es decir, que es posible y está sin decidir); y la pregunta de verdad, la alineación, **«sin fuente»**, a la paja. No contesta lo que se le pregunta. Lo aprovechable: un hecho bien explicado sobre la recompra y 5 preguntas para seguir («¿El Madrid ejercerá la recompra en 2027?», «¿Qué rol tendría en el Madrid actual?»…).
6. **Es lento y caro para lo que es un primer paso**: 26–40 s y unos 0,09 USD por entrada, más 6 créditos de Tavily (3 búsquedas avanzadas).

### 4.4 Qué le falta para la idea del fundador

> «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo.»

| Lo que pide | Lo que hay hoy | Lo que falta |
|---|---|---|
| **Empezar por cualquier cosa** | El motor solo sabe **separar lo que te llega**. Con una pregunta, una idea, un tema o un partido, lo trata como si fuera una afirmación que juzgar (4.3, punto 5) | Un primer paso, barato (Haiku), que **reconozca qué es** lo que llega (afirmación, enlace, pregunta, idea, tema, partido o evento, cita, duda) y elija el camino. Separar solo cuando algo afirma |
| **Escalar, desgranar** | Separa en afirmaciones, grano, dicho y paja | **Desgranar** una pregunta o un tema en sus partes (qué se sabe, qué no, quién decide, desde cuándo, cifras clave), cada parte contestada con fuente. Con el partido: plantilla, posiciones, lesiones, lo que dicen las crónicas |
| **Dar opciones** | 5 «hilos», preguntas sueltas que no dicen qué pasará si las pulsas | **Caminos concretos**, 3–5, cada uno con lo que hará: «ver la plantilla y cómo encajaría», «qué pasa si no se ejerce la recompra», «ponlo en el tiempo», «¿y a mí qué?» (lo de Claro), «estúdialo» (el modo estudio), «guárdalo en un tema» |
| **Investigar** | Cada llamada busca hasta 3 veces y se acaba | Que cada camino siga investigando sobre lo ya separado, sin repetir lo que ya sabe (la memoria ya está hecha) |
| **Relacionar** | La memoria junta hechos repetidos; los paneles de la mesa relacionan piezas (explica, contradice, consecuencia, amplía, ejemplo). Son dos mundos que no se tocan | Que lo separado entre en tus temas y se relacione solo con lo que ya tienes: «esto contradice lo que guardaste el martes» |
| **Representar** | Conexiones, Tiempo y Causa en la mesa; mapa, plan, constelación… en escenarios; cada uno con su propio formato de datos | **Un solo formato de datos** (hechos con fecha, lugar, actores, relaciones y fuentes) del que salgan todas las vistas, y que la vista se elija según lo que llega: un partido, un campo; una noticia, el tiempo; una polémica, quién dice qué |
| **Compartir** | Tres maneras distintas: ERA comparte una página y una imagen para redes (`/p`, `/i`); la mesa y escenarios publican «Tu noticia» con enlace público (`/n`); los paneles exportan PNG. **Separa, el motor, no comparte nada** | Una sola: el resultado del motor se comparte como una página con enlace y su imagen para redes, con las fuentes a la vista y sin datos personales |
| **No ser un chat** | Escenarios, Claro y la mesa ya devuelven estructura, no párrafos | Mantenerlo: la respuesta es siempre piezas, caminos y vistas |

En la práctica, el siguiente motor (M2) sería: **reconocer → separar o desgranar → caminos**, con un único formato de salida para todas las vistas, y un banco de pruebas que incluya preguntas, ideas, partidos, citas y dudas (hoy el banco solo tiene cosas que «te llegan»).

## 5. Costes y límites

### 5.1 Lo que cuesta cada operación

Precios de lista: Sonnet 4.6, 3 USD por millón de tokens de entrada y 15 de salida; Haiku 4.5, 1 y 5 (los mismos en Bedrock; los perfiles `eu.` llevan un recargo, por eso el tope está en 90 USD y no en 100). Tavily: la búsqueda avanzada gasta 2 créditos y la básica 1.

| Operación | Llamadas a la IA | Búsquedas (créditos de Tavily) | Coste de IA | Tiempo | Gasta del cupo diario (5) |
|---|---|---|---|---|---|
| Separar (motor M1, Sonnet 4.6) | 1 (+1 de Haiku si la memoria duda) | 3 avanzadas (6) | **0,074–0,105 USD; media 0,088** (medido hoy, 4 veces) | 26–40 s | 1 (cuando funcione con cuentas) |
| Separar con Haiku 4.5 | 1 | 3 (6) | **0,020 USD** (medido el 03-12, 6 entradas) | 18 s | 1 |
| Una pregunta en escenarios | 2 (Sonnet) | hasta 6 (hasta 12) | ≈ 0,15–0,20 USD (estimado) | — | **2** |
| Una pregunta en Claro | 2 (Haiku) | hasta 4 (hasta 8) | ≈ 0,04 USD (estimado) | — | **2** |
| Una pregunta en la mesa (o un tema de estudio) | 1 (Sonnet) | hasta 2 (hasta 4) | ≈ 0,06–0,08 USD (estimado) | — | 1 |
| Abrir los paneles de un tema (análisis de relaciones) | 1 (Haiku, sin búsqueda) | 0 | ≈ 0,01 USD (estimado) | — | 1 |
| «Desmonta esto» | 1 (Sonnet) | hasta 2 (hasta 4) | ≈ 0,06–0,08 USD (estimado); 0 si ya se desmontó en las últimas 6 h | — | 1 (0 si está guardado) |
| «Tira del hilo» (cron, una vez al día) | 2 (Haiku y Sonnet) | 4 básicas (4) | 0,10–0,20 USD al día (previsión del propio código) | — | — |

Lo estimado sale de los tokens que piden esas apps y de lo medido en el motor; para fijarlo hay que medirlo (anexo B).

### 5.2 Cupos

- **Por cuenta: 5 llamadas al día**, no 5 preguntas: en escenarios y en Claro cada pregunta son 2 llamadas, y en la mesa abrir los paneles gasta 1 más.
- **Entre todas las cuentas: 20 llamadas al día.** Se agota con 4 personas que usen su cupo entero. Después, el resto ve «Hoy hay mucha gente usando and also y hemos llegado al límite del día».
- **«Desmonta esto» con cuenta no cuenta en ese tope global** (solo en el de la cuenta). Ver riesgo 1 de 6.2.
- **Sin cuenta**: solo «Desmonta esto», 1 por IP y 10 al día en total, hasta el 15-12 (fecha escrita en el código).
- Si la IA falla, la llamada se devuelve al cupo (como mucho 3 veces al día por persona).

### 5.3 Tavily: el límite que llega antes

- Plan gratuito: **1.000 créditos al mes**. El intermediario pasa a búsqueda básica desde el crédito 700 o cuando el gasto va por delante del ritmo del mes, reserva 4 créditos al día para el hilo y guarda en caché las búsquedas iguales (no gastan).
- Con la configuración de hoy (3 búsquedas avanzadas), **1.000 créditos dan para unas 166 separaciones al mes para todo el mundo**, unas 5 al día; menos la reserva del hilo (unos 120 al mes), unas 146.
- **Cuando se acaban, nadie se entera**: la IA recibe «La búsqueda web no está disponible hasta el mes que viene» y contesta sin buscar, marcando «sin fuente». El producto empeora sin avisar.
- Este mes ya se han gastado, como poco, los créditos del banco del 02 y 03-12 (94 búsquedas), los del hilo y los de hoy (12 búsquedas). El dato exacto está en `/cfg` (solo con el maestro).

### 5.4 AWS: lo que se sabe del gasto

- Tope: **90 USD** de los 100 de crédito (al llegar, se para la IA).
- Lo que puedo sumar con los tokens medidos, a precio de lista: banco del 02 y 03-12, **3,94 USD**; mis 4 llamadas de hoy, **0,35 USD**; el hilo desde el 01-12, entre 0,40 y 0,80 USD si se ha generado cada día.
- **Lo que no sé**: el uso del fundador y del resto del equipo, ni si el hilo se ha generado de verdad. El contador real está en el Durable Object (`/cfg` y `/stats`, solo con el maestro) y en la consola de AWS (Billing → Credits). Finanzas lo sigue en `finanzas/cuadro/`.
- **El plan gratuito de AWS caduca a los seis meses (≈ 28-05-2027) o al gastar los créditos, lo que antes llegue**; si se gastan todos, la cuenta se cierra (`finanzas/INFORME-2026-11.md`; pendiente de confirmar en AWS).

## 6. Deuda y riesgos

### 6.1 Deuda técnica

| Deuda | Por qué importa |
|---|---|
| **Seis apps, seis almacenes, tres aspectos** (2.1 y 2.5) | Cada arreglo hay que hacerlo seis veces; la persona no sabe dónde está lo suyo; el fundador lo vive como confusión |
| **Archivos enormes**: `mesa/index.html` 401 KB y 3.977 líneas (HTML, CSS y JS juntos); `app.js` 98 KB; `mesa/escenario/app.js` 91 KB; `proxy/worker.js` 103 KB y unas 25 rutas | Cada cambio es arriesgado y caro de revisar; dos agentes no pueden tocar el mismo archivo a la vez |
| **Al menos seis juegos de instrucciones para la IA**: ERA, «Desmonta esto», motor M1, escenarios, Claro, mesa (y el hilo). Casi todos se montan en el navegador | Tres de ellos hacen casi lo mismo (separar lo que te llega) con reglas distintas; y a las cuentas el intermediario les cambia las instrucciones (3.2) |
| **Pruebas**: 0 de 8 pasan tal como están; nada prueba la web antes de publicarla | Cualquier cambio puede romper la mesa sin que nadie lo vea (ya pasó con la recarga) |
| JSON por etiquetas con reparador (M9 de la auditoría del 30-11) y sin texto en directo (M3) | Respuestas que se cortan o tardan en verse; ya conocido |
| **Documentos de rumbo que se contradicen** (2.6) | Cada agente puede tirar hacia un producto distinto |
| **Repositorio de 357 MB** (170 MB de historia git) y todo se publica en GitHub Pages: maquetas, pruebas, capturas, informes | Lento de clonar; lo interno queda a la vista de cualquiera |

### 6.2 Riesgos

| # | Riesgo | Gravedad | Qué puede pasar | Qué haría |
|---|---|---|---|---|
| 1 | **Gasto por abuso**: altas sin captcha (Turnstile sin activar) ni verificación de correo, solo 12 intentos por hora y por IP; y «Desmonta esto» con cuenta fuera del tope global | Alta | Alguien con muchas cuentas desmonta textos distintos (sin caché) con Sonnet y 2 búsquedas: puede llevar el gasto al tope de 90 USD en poco tiempo y, con eso, **apagar la IA para todos** | Ya (código, 0 €): contar «Desmonta esto» en el tope global. Fundador: activar Turnstile. Después: verificación de correo |
| 2 | **Denegación de servicio barata**: el tope global de 20 llamadas al día | Alta mientras sea 20 | 4 cuentas falsas dejan sin servicio a todo el público, todos los días | Cupos que dependan de la antigüedad de la cuenta y del presupuesto restante, no un número fijo a mano |
| 3 | **KV en el plan gratuito: 1.000 escrituras al día para todo** (`finanzas/INVENTARIO.md`) | Media hoy, alta con 100 personas activas | La sincronización de temas (se guarda a los 2,5 s de cada cambio), el bolsillo, las altas, lo compartido y las cachés comparten ese límite; al pasarlo, fallan las escrituras | Workers Paid (5 USD al mes; pasa por finanzas) o llevar los temas a D1 |
| 4 | **Dependencia de un solo proveedor sin respaldo real** | Alta (continuidad) | Si Bedrock falla, el respaldo es Anthropic con presupuesto 0: el producto se para. En Bedrock solo hay modelos 4.x. El plan gratuito de AWS caduca hacia el 28-05-2027. Hay que comprobar si la clave de Bedrock caduca | Decidir antes de marzo de 2027 el proveedor de después (anexo B, escenarios); comprobar la caducidad de la clave en la consola de AWS |
| 5 | **Sin alertas** | Media | Nadie se entera de una caída, de que se acabaron los créditos de Tavily (la IA sigue, pero «sin fuente») o de que el gasto se dispara | Un aviso diario automático (cron del propio Worker o workflow de GitHub) con gasto, créditos y errores |
| 6 | **Datos del fundador en público**: `CLAUDE.md` lleva el número de la cuenta de AWS y el correo con el que se entra en ella; `proxy/worker.js` lleva la huella SHA-256 de un correo (la lista `SIN_CUPO_HUELLAS`), que se puede adivinar probando correos | Media | Facilita suplantaciones y ataques dirigidos a la cuenta de AWS | Quitar el número de cuenta de `CLAUDE.md`; pasar la lista a un secreto del Worker |
| 7 | **Privacidad**: lo que la gente pega (mensajes de grupos con nombres de terceros) viaja a Bedrock y a Tavily; las teselas del mapa se piden a OpenStreetMap y las fotos a Wikimedia desde el navegador, y la política de privacidad (01-12) nombra a AWS, Anthropic, Tavily y Cloudflare, pero no a esos dos | Media | Incumplir el deber de informar del RGPD; datos de terceros en proveedores fuera de la UE (Tavily) | Completar la política; no mandar a Tavily más que la consulta; valorar quitar nombres propios antes de buscar |
| 8 | **OpenStreetMap**: escenarios pide las teselas directamente a `tile.openstreetmap.org` | Baja hoy, alta con uso | Su política de uso no admite tráfico intenso de una app; pueden cortarlo | Si los mapas se quedan, un proveedor con plan gratuito o teselas propias en R2 |
| 9 | **ERA guarda una clave de Anthropic propia en el navegador** (`aa_clave`) | Baja | Cualquier fallo de XSS en el dominio (que publica 15 maquetas, `v3.html`, `v4.html`…) la expone | Retirar ERA como app; si vuelve la opción, que la clave no viva en `localStorage` |
| 10 | **Derechos de los editores de prensa** (art. 129 bis de la Ley de Propiedad Intelectual, desde el RDL 24/2021) y minería de textos (art. 67 LPI) | Media para el «periódico compuesto»; baja hoy | El motor copia fragmentos literales y `/lee` toma hasta 7.000 caracteres de cada artículo para la IA. Mostrar fragmentos breves de lo que la persona trae es defendible; publicar composiciones con trozos de prensa, no está claro | Consulta a un abogado antes de publicar nada compuesto con prensa; mientras, en lo compartido, solo enlaces, titulares y frases muy breves |
| 11 | **Neutralidad**: la lista de 116 dominios fiables decide qué cuenta como «confirmado» | Media | Si se desequilibra, el producto parece de parte | Publicarla, revisarla con marca y equilibrarla por líneas editoriales; medir qué medios salen en el banco |

## 7. Arquitectura para crecer sin mantenimiento

Criterio del fundador: **«Que sea escalable. Que no requiera mantenimiento. Que tenga poca inversión.»**

### 7.1 Lo que hoy necesita manos

| Pieza | Qué exige hoy | Cómo dejarlo funcionando solo |
|---|---|---|
| **Cupos y topes** | 5 por cuenta, 20 en total, anónimos hasta el 15-12 (fecha escrita en el código), 90 USD de AWS, 1.000 créditos de Tavily (constante en el código), altas e invitaciones abiertas o cerradas: todo a mano en `/cfg` o con un cambio de código | **Cupos que salen del presupuesto**: cada día el intermediario calcula lo que puede gastar (lo que queda ÷ los días que quedan) y lo reparte; altas y anónimos se abren o se cierran solos según ese margen |
| **Claves** (Bedrock, Tavily, Anthropic, Cloudflare; Turnstile pendiente) | Si una caduca o se agota, la IA se para o empeora sin que nadie se entere | **Parte de salud diario**: un workflow programado de GitHub (ya existe `comprobar.yml`, hoy manual) que consulte `/diag` y `/stats` y falle si algo va mal; GitHub avisa por correo cuando falla. Sin servicios nuevos |
| **Cachés** (búsquedas, «Desmonta esto», respuestas `/c`) | Caducan solas, bien; pero cada una gasta escrituras de KV, que son el límite más estrecho | Lo que se puede perder, a la caché de Cloudflare (Cache API, que no gasta escrituras de KV) |
| **Cron del hilo** | Gasta cada día en algo que nadie ve | Pausarlo ya con `/cfg {"hilo": false}` (lo hace el fundador, sin tocar código) o enseñarlo en la portada |
| **Datos en KV** (cuentas, temas de hasta 2 MB, bolsillo, compartidos durante un año) | 1.000 escrituras al día en el plan gratuito; sin consultas; sin copias de seguridad; borrar una cuenta recorre sus claves una a una | **D1** (la base de datos SQLite de Cloudflare: plan gratuito de 5 GB y 100.000 filas escritas al día, con copias para volver atrás) para cuentas, temas, bolsillo y compartidos; el Durable Object `Contador` se queda con cupos y gasto |
| **Seis apps** | Seis juegos de instrucciones, seis almacenes, seis cosas que probar y arreglar | **Una sola app y un solo motor** (apartado 8) |
| **Pruebas** | Rotas y manuales; la web se publica sin probar | Pruebas de Playwright con la API simulada en GitHub Actions en cada cambio, y la web publicada desde Actions solo si pasan |
| **Abuso** | Sin captcha ni verificación de correo | Turnstile (gratis; lo activa el fundador), verificación de correo y cupos que crezcan con la antigüedad de la cuenta |
| **Gasto de AWS** | El fundador mira la consola a mano | Alerta de presupuesto en AWS Budgets (gratis; la configura el fundador) además del contador propio |

### 7.2 La arquitectura que propongo

Sin servicios nuevos de pago y con lo que ya hay (GitHub Pages, un Worker, Durable Object, KV, Bedrock y Tavily mientras duren los créditos):

1. **Una web estática con una sola entrada**: la caja «pega o escribe lo que sea» y, detrás, la mesa para componer. Código en módulos pequeños (sin framework), no en un archivo de 401 KB.
2. **Un motor en el servidor**: el navegador dice *qué quiere* (`separar`, `desgranar`, `seguir un camino`) y manda la entrada; las instrucciones, los dominios fiables y los límites viven en el Worker. Esto arregla a la vez los 400 de las cuentas, el cambio de instrucciones y el riesgo de un chat gratis.
3. **Caché por entrada**: el mismo enlace o el mismo texto en 24 h devuelve lo mismo a todo el mundo (y además da **siempre el mismo veredicto**, lo que ataca la variación de 4.3).
4. **El proveedor de IA detrás de una sola función** (ya existe: `llamarIA`), elegido por configuración y con el banco como juez.
5. **Datos en D1**, cupos y gasto en el Durable Object, KV solo para lecturas frecuentes.
6. **Un parte de salud diario** y pruebas automáticas antes de publicar.

### 7.3 Cuánto costaría al mes

Supuestos (hipótesis, a medir con los eventos de uso): una persona activa hace **20 operaciones al mes** (unas 5 a la semana); en los escenarios con caché, el 30 % de las operaciones se sirven de caché. Cálculo y precios, en el anexo B.

| Escenario | 100 personas | 1.000 personas | 10.000 personas | Por persona y mes |
|---|---|---|---|---|
| **A · Hoy**: Sonnet 4.6 en Bedrock + 3 búsquedas avanzadas de Tavily, sin caché | **269 USD** | **2.425 USD** | **26.920 USD** | ≈ 2,4–2,7 USD |
| **B** · Haiku 4.5 en Bedrock + 2 búsquedas básicas + caché | **47 USD** | **501 USD** | **4.760 USD** | ≈ 0,5 USD |
| **C** · Haiku 5.5 en la API de Anthropic + 2 búsquedas de Anthropic + caché | **37 USD** | **326 USD** | **3.232 USD** | ≈ 0,33 USD |
| **D** · Sonnet 5.5 en la API de Anthropic + 3 búsquedas de Anthropic, sin caché (referencia de calidad) | 183 USD | 1.781 USD | 17.778 USD | ≈ 1,8 USD |

Incluye Cloudflare (5 USD al mes con Workers Paid, que hará falta hacia las 100 personas por las escrituras de KV; unos 20 con 10.000) y Tavily por encima de su plan gratuito.

**Lo que dice la tabla:**

- **Tal como está (A), no escala con poca inversión**: 2,4–2,7 USD por persona y mes, y con 100 personas activas **los 90 USD de AWS durarían medio mes**.
- **Con B, el mismo motor cuesta cinco veces menos** (≈ 0,5 USD por persona): con 100 personas, unos 47 USD al mes y los créditos de AWS durarían unos 3 meses. El 03-12, Haiku 4.5 acertó el 100 % de los veredictos en 6 entradas, pero con menos hechos confirmados; hay que medirlo con las fuentes fiables.
- **C es el más barato y quita Tavily**, pero exige pagar a Anthropic (hoy la política es 0) y su calidad no está medida.
- **Antes de elegir, medir B, C y D con el banco** (13 entradas, 2 pasadas): unos 3,4 USD en total, de los que unos 2,9 serían de pago en Anthropic (C y D); pasa por finanzas y por el «sí» del fundador. Es la comparativa que ya estaba pendiente («4.6 + Tavily frente a 5.5 + búsqueda de Anthropic»), ampliada a Haiku.
- **Las búsquedas pesan dos veces**: cuestan créditos de Tavily y engordan la entrada del modelo. La petición del motor son unos 2.000 tokens, pero cada separación acaba leyendo unos 18.800: en cada vuelta de búsqueda se reenvían las instrucciones y todo lo encontrado hasta ese momento. Con Sonnet 4.6 (A) pesa más el modelo (176 frente a 88 USD con 100 personas); con un modelo barato (C), la búsqueda es casi todo (0,020 de 0,023 USD por operación). En los dos casos, lo que más ahorra sin cambiar de proveedor es la caché por entrada y buscar menos (2 en vez de 3, básica en vez de avanzada, menos resultados).
- **Un ahorro gratis**: el intermediario solo marca las instrucciones para la caché de prompts en el camino de Anthropic, no en Bedrock. Activarla también en Bedrock abarataría las vueltas de búsqueda (hipótesis: del orden de un 15–20 % de la entrada; hay que medirlo).

## 8. Qué hacer, en orden

### 8.1 Arreglar ya (esta semana, 0 €, sin cambiar el producto)

| # | Qué | Quién | Por qué |
|---|---|---|---|
| 1 | **Pausar el cron del hilo**: `POST /cfg {"hilo": false}` con el código maestro | Fundador (no hace falta tocar código) | Ahorra 3–6 USD al mes de AWS y unos 120 créditos de Tavily al mes en algo que nadie ve |
| 2 | **Contar «Desmonta esto» de las cuentas en el tope global** (una línea en `proxy/worker.js`) y **activar Turnstile** (el workflow no consigue crear el widget: probablemente al token de Cloudflare le falta el permiso de Turnstile; se puede crear a mano y guardar sus claves como secretos del Worker) | Tecnología (código) y fundador (Cloudflare) | Cierra el agujero de gasto por abuso (riesgo 1) |
| 3 | **Quitar la reescritura de la dirección en la mesa** (línea 9 de `mesa/index.html`) | Quien lleve la mesa (coordinar con diseño) | Recargar deja de mandar a escenarios y vuelven a pasar las pruebas (`int2`, `int3`, `vdrag`) |
| 4 | **Motor**: contar medios por dominio y no por servidor (`as.com` = `en.as.com`) y decir «no se pudo leer el enlace» cuando `/lee` vuelve vacío | Tecnología | Que «confirmado» signifique de verdad dos medios distintos, y no engañar con la lectura |
| 5 | **El motor en el servidor**: una ruta (`POST /separa`) que reciba solo la entrada y monte las instrucciones y los dominios en el Worker, con los mismos cupos | Tecnología | Separa (y lo que venga) funciona para el público sin abrir un chat gratis; además, base del motor único |
| 6 | Quitar el número de la cuenta de AWS de `CLAUDE.md` y pasar `SIN_CUPO_HUELLAS` a un secreto | Tecnología, con el «sí» del fundador | Datos del fundador fuera del repositorio público |
| 7 | **Caché de prompts también en Bedrock** (hoy solo se marca en el camino de Anthropic) | Tecnología, midiendo antes y después | Abarata cada vuelta de búsqueda sin cambiar nada más (7.3) |

### 8.2 Retirar (tras el «sí» del fundador)

- **Escenarios como portada.** Su dibujo de mapa y constelación se guarda como forma de representar.
- **ERA, Claro y Vivo como apps**: sus ideas pasan a ser caminos del motor (ERA: entender lo que te llega; Claro: «¿y a mí qué?»; Vivo: el tema por capítulos). Sus textos y pantallas, a `docs/`.
- **Páginas viejas y maquetas publicadas** (`mesa/v3.html`, `mesa/v4.html`, las 15 de `mesa/diseno/`): a una rama o fuera de lo que publica GitHub Pages.
- **El cron del hilo**, salvo que vaya a la portada.

### 8.3 Conservar

El motor M1 y su memoria; el intermediario (cuentas, cupos, contador de gasto, caché, lectura de enlaces, fuentes fiables); el bolsillo y la captura (extensión, `mesa/guardar/`, compartir desde el móvil); la sincronización de temas; los paneles Conexiones, Tiempo y Causa; el **modo estudio y el repaso**; el banco de pruebas.

### 8.4 Construir (cada paso, medido con el banco antes de publicarlo)

1. **Una sola puerta**: la casa de la mesa («Pega aquí lo que estás leyendo») convertida en «pega o escribe lo que sea» y puesta como portada.
2. **Medir antes de crecer**: banco ampliado con preguntas, ideas, partidos, citas y dudas, en 2 pasadas; y comparativa de los escenarios B, C y D de 7.3 (unos 3,4 USD; pasa por finanzas y por el fundador).
3. **Motor M2**: reconocer lo que llega → separar o desgranar → 3–5 caminos concretos, con un solo formato de salida; caché por entrada y el modelo y la búsqueda que ganen la comparativa.
4. **Unirlo a lo que ya funciona**: lo separado entra en tus temas y se relaciona con lo que tienes (relacionar), se ve en Conexiones, Tiempo y Causa (representar), se estudia (modo estudio) y se comparte como una página con imagen (compartir).
5. **Que funcione solo**: cupos que salen del presupuesto, parte de salud diario, pruebas en cada cambio y datos en D1.

---

## Anexo A. Cómo reproducir cada prueba

Los scripts de esta auditoría se quedaron fuera del repositorio. Aquí está lo esencial para repetirlo todo. Desde la raíz del repo, con Playwright ya instalado (`require('playwright')`) y el servidor local:

```bash
python3 -m http.server 8767   # en otra terminal, desde la raíz del repo
```

### A.1 Las 4 llamadas reales al motor (gastan IA: pasan por el presupuesto del equipo)

Se usa el motor del repositorio tal cual contra el intermediario publicado, con la invitación de evaluación (`Authorization: Bearer`, sin navegador). El código de evaluación no se imprime ni se copia: se lee del archivo que indique el encargo, solo como `BUCLE_CODIGO="$(cat <archivo>)"`.

- Euríbor (cadena de WhatsApp) y pensiones (enlace de RTVE): `BUCLE_CODIGO="$(cat <archivo>)" node separa-real.mjs euribor-whatsapp,pensiones-rtve` (2 llamadas).
- Repetición del euríbor, para ver si cambia el veredicto: `… node separa-real.mjs euribor-whatsapp` (1 llamada).
- Una pregunta en vez de algo que llega: `ENTRADA_TEXTO='Si Nico Paz vuelve al Madrid el año que viene, ¿cómo quedaría la alineación?' ENTRADA_DE='una pregunta' … node separa-real.mjs pregunta-libre` (1 llamada).
- `/yo` y `/lee` no gastan IA: `curl -sS https://api.andalso.news/yo -H "Authorization: Bearer $(cat <archivo>)"` y `curl -sS -X POST https://api.andalso.news/lee -H "Authorization: Bearer $(cat <archivo>)" -H 'content-type: application/json' -d '{"url":"<enlace>"}'`.

<details><summary>Lo esencial de <code>separa-real.mjs</code></summary>

```js
// node separa-real.mjs <ids del banco separados por comas>   (variables: BUCLE_CODIGO, TOPE=4, ENTRADA_TEXTO, ENTRADA_DE)
import { createRequire } from 'module'; import { execFile } from 'child_process'; import fs from 'fs'; import path from 'path';
const require = createRequire(import.meta.url), RAIZ = '<raíz del repo>';
const S = require(path.join(RAIZ, 'motor/separar.js')), M = require(path.join(RAIZ, 'motor/memoria.js'));
const BANCO = JSON.parse(fs.readFileSync(path.join(RAIZ, 'herramientas/banco/separar.json'), 'utf8'));
const COD = process.env.BUCLE_CODIGO; let llamadas = 0; const registro = [];
const curl = (ruta, cuerpo) => new Promise((ok, ko) => { // el cuerpo va en un archivo temporal; la respuesta, con el código HTTP al final
  const f = '/tmp/peticion-' + Date.now() + '.json'; fs.writeFileSync(f, JSON.stringify(cuerpo)); const t0 = Date.now();
  execFile('curl', ['-sS', '--max-time', '200', '-X', 'POST', 'https://api.andalso.news' + ruta, '-H', 'content-type: application/json',
    '-H', 'Authorization: Bearer ' + COD, '--data-binary', '@' + f, '-w', '\n%{http_code}'], { maxBuffer: 30e6 }, (e, out) => {
    fs.rmSync(f, { force: true }); if (e) return ko(new Error('curl falló'));
    const k = out.lastIndexOf('\n'), st = +out.slice(k + 1), j = JSON.parse(out.slice(0, k));
    st >= 400 || j.error ? ko(new Error('HTTP ' + st)) : ok({ j, ms: Date.now() - t0 }); }); });
const llama = async c => { if (++llamadas > +(process.env.TOPE || 4)) throw new Error('tope'); const { j, ms } = await curl('/', c);
  const u = j.usage || {}, p = c.model === 'claude-haiku-5-5' ? [1, 5] : [3, 15];   // USD por millón (Haiku 4.5, Sonnet 4.6)
  registro.push({ modelo: j.model, s: ms / 1000, ent: u.input_tokens, sal: u.output_tokens, usd: (u.input_tokens * p[0] + u.output_tokens * p[1]) / 1e6 }); return j; };
const lee = async url => (await curl('/lee', { url })).j;
for (const id of process.argv[2].split(',')) {
  const e = process.env.ENTRADA_TEXTO ? { id, texto: process.env.ENTRADA_TEXTO, de: process.env.ENTRADA_DE } : BANCO.entradas.find(x => x.id === id);
  const sep = await S.separar({ id: e.id, texto: e.texto || e.url, de: e.de, url: e.url }, { llama, lee, modelo: 'claude-sonnet-5-5', busquedas: 3 });
  // se compara cada afirmación esperada del banco (e.esperadas) con la más parecida (≥ 60 % de palabras) y su veredicto
  console.log(id, JSON.stringify(sep.afirmaciones.map(a => [a.texto, a.veredicto, a.fuentes.map(f => f.medio + ' (' + f.tipo + ')')])));
}
console.log(registro);
```
</details>

Para probar la memoria sin IA: `M.incorpora(M.vacia(), sep, {})` con tres separaciones guardadas y un `entrada.id` distinto en cada una; el euríbor de dos mensajes distintos queda en un solo hecho «visto en 2».

### A.2 El recorrido de las páginas (sin IA real)

Playwright abre cada página en escritorio (1440x900) y en móvil (390x844, `isMobile`, `hasTouch`). Todas las peticiones a `https://api.andalso.news/**` se pasan, dentro de la propia prueba, al **código real** de `proxy/worker.js` (`(await import('proxy/worker.js')).default.fetch(req, env, ctx)`), con un KV en memoria y un `fetch` global simulado: Bedrock devuelve respuestas grabadas (las de A.1, `docs/banco/separar-2026-12-03-sonnet-x2.json` y `docs/bucle/escenarios/cafe-1-*.txt`), Tavily devuelve vacío, RTVE devuelve el texto que leyó `/lee` hoy y El País, nada. Las cuentas se crean con `POST /cuenta/alta` contra ese mismo Worker. Se simulan también las teselas de OpenStreetMap, Commons y Turnstile.

<details><summary>Lo esencial del recorrido</summary>

```js
const { chromium } = require('playwright');
const datos = new Map(); // KV en memoria
const PIEZAS = { async get(k) { return datos.has(k) ? datos.get(k).v : null; }, async getWithMetadata(k) { const v = datos.get(k); return { value: v ? v.v : null, metadata: v ? v.meta : null }; },
  async put(k, v, o = {}) { datos.set(k, { v, meta: o.metadata }); }, async delete(k) { datos.delete(k); },
  async list({ prefix = '' } = {}) { return { keys: [...datos.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; } };
const env = { PIEZAS, CODIGO: 'maestro-de-prueba', BEDROCK_API_KEY: 'x', TAVILY_API_KEY: 'x' };
globalThis.fetch = async (url, op = {}) => { url = String(url);
  if (url.includes('bedrock-runtime')) { /* devuelve {content:[{type:'text',text:'<json>…</json>'}], usage:{…}} según el prompt */ }
  if (url.startsWith('https://api.tavily.com')) return new Response('{"results":[]}');
  return new Response('', { status: 403 }); };
const worker = (await import('<raíz>/proxy/worker.js')).default;
await page.route('https://api.andalso.news/**', async q => {
  const r = q.request(); if (r.method() === 'OPTIONS') return q.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } });
  const h = { ...r.headers(), origin: 'https://andalso.news' };
  const w = await worker.fetch(new Request(r.url(), { method: r.method(), headers: h, body: r.method() !== 'GET' ? r.postDataBuffer() : undefined }), env, { waitUntil: p => p });
  q.fulfill({ status: w.status, headers: { 'content-type': w.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*' }, body: Buffer.from(await w.arrayBuffer()) });
});
// Pasos: portada (/), ERA (/?app=1, rellenar #tin y enviar #fin), mesa (/mesa/ con aa_codigo = token de la cuenta;
// ejemplo con [data-ejemplo]; estudio: abrir «details.dm-otro summary» y elegir «estudiar»; recargar y mirar la dirección),
// escenarios (/mesa/escenario/, pulsar el ejemplo «¿De dónde viene el café?»), Claro, Vivo, Separa (con cuenta y con el
// papel de maestro), Guardar. En cada página: errores de consola, peticiones a la API con su estado y capturas.
```
</details>

### A.3 Las pruebas del repositorio

```bash
mkdir -p /tmp/pruebas && cp herramientas/pruebas/*.js /tmp/pruebas/ && cd /tmp/pruebas
for t in int2 int3 int4 vdrag vvr vej vpinch vc; do timeout 120 node $t.js > log-$t.txt 2>&1; echo "$t $?"; done   # tal como están: fallan
sed -i "s#await p.reload()#await p.goto('http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/')#g" *.js     # el parche de una línea
for t in int2 int3 int4 vdrag vvr vej vpinch; do timeout 120 node $t.js > log-$t.txt 2>&1; echo "$t $?"; done
```

En `vvr.js`, la recarga que abre un tema concreto tiene que ir a `…/mesa/#tema-t1`.

### A.4 Comprobaciones en el código (sin ejecutar nada)

- Rechazo a las cuentas: `proxy/worker.js`, bloque `if (rol === 'cuenta')` de la ruta `/` (mensaje único de texto con `<json>`, `MAX_ENTRADA_CUENTA` y `cuerpo.system = SISTEMA_APP`).
- Tope global: `suma('qc:' + hoy(), …, cfg.cupo_cuentas_dia)` solo en la ruta `/`; en `desmonta()` no aparece.
- Hilo sin páginas que lo pidan: `grep -rn "/hilo" --include=*.js --include=*.html . | grep -v proxy/` no devuelve ninguna página publicada.
- Mismo medio contado dos veces: `medioDe` en `motor/separar.js` compara el servidor completo.
- Etiqueta de lectura: `sep.lectura = leido ? (… >= 400 ? 'completa' : 'solo el titular y la entradilla') : …` en `motor/separar.js` (un `/lee` vacío es un objeto, así que entra por la primera rama).
- Seis almacenes: `grep -o "'aa_[a-z_]*'"` en cada app.

## Anexo B. Números y método de los cálculos

**Llamadas reales de hoy** (Sonnet 4.6 en Bedrock, `eu.anthropic.claude-sonnet-4-6`, 3 búsquedas cada una):

| Entrada | Segundos | Tokens de entrada | Tokens de salida | USD (3 y 15 por millón) |
|---|---|---|---|---|
| Euríbor, cadena de WhatsApp (1.ª) | 26,6 | 16.714 | 1.705 | 0,0757 |
| Pensiones, enlace de RTVE (leído con `/lee`) | 39,5 (40,3 con la lectura) | 18.047 | 3.370 | 0,1047 |
| Euríbor, cadena de WhatsApp (2.ª) | 27,1 | 23.076 | 1.975 | 0,0989 |
| Pregunta sobre un fichaje | 26,2 | 17.240 | 1.451 | 0,0735 |
| **Total / media** | mediana 26,9 | media 18.769 | media 2.125 | **0,353 / 0,088** |

Aciertos de hoy: de las 8 afirmaciones marcadas en el banco, las 8 se encuentran y 6 tienen un veredicto aceptable (75 %); fallan «las cuotas suben 300 euros al mes» (1.ª pasada) y «48 euros más al mes para una pensión media», las dos como «sin fuente». 15 de 15 afirmaciones copiadas literalmente. Hechos «confirmados»: 5 de 10.

**Banco anterior** (de `docs/banco/*.md`): coste por entrada = coste total ÷ (entradas × pasadas): 0,717 ÷ 10 = 0,072 (02-12, Sonnet); 0,120 ÷ 6 = 0,020 (03-12, Haiku); 2,170 ÷ 26 = 0,083 (03-12, Sonnet, dos pasadas); 0,937 ÷ 10 = 0,094 (03-12, con arreglos). Gasto total del banco: 3,94 USD.

**Tavily**: 3 búsquedas avanzadas × 2 créditos = 6 por separación; 1.000 ÷ 6 = 166 separaciones al mes; con la reserva del hilo (4 créditos × 30 días = 120), (1.000 − 120) ÷ 6 = 146.

**Escala (7.3)**, con `operaciones = personas × 20 × (1 − caché)`:

- IA por operación: A = 0,088 USD (medido); B = 0,020 (Haiku 4.5, medido el 03-12); C = (18.769 × 0,10 + 2.125 × 0,50) ÷ 10⁶ + 2 × 0,01 = 0,0229 (Haiku 5.5: 0,10 y 0,50 USD por millón; búsqueda web de Anthropic: 10 USD por 1.000); D = (18.769 × 2 + 2.125 × 10) ÷ 10⁶ + 3 × 0,01 = 0,0888 (Sonnet 5.5: 2 y 10 USD por millón).
- Créditos de Tavily por operación: A = 6, B = 2, C y D = 0. Precio: 1.000 gratis al mes; después, el más barato entre los planes (4.000 por 30 USD, 15.000 por 100, 38.000 por 220, 100.000 por 500, y 0,008 USD por crédito por encima) y el pago por uso a 0,008.
- Cloudflare: 5 USD al mes (Workers Paid) con 100 y 1.000 personas; unos 20 con 10.000 (excesos de escrituras de KV y de peticiones).
- Caché: 30 % en B y C (hipótesis: el mismo enlace o el mismo texto en 24 h).
- Resultado: A = 269 / 2.425 / 26.920 USD al mes; B = 47 / 501 / 4.760; C = 37 / 326 / 3.232; D = 183 / 1.781 / 17.778 (100 / 1.000 / 10.000 personas).
- Duración de los 90 USD de AWS con 100 personas: A, 90 ÷ (100 × 20 × 0,088) = 0,5 meses; B, 90 ÷ (100 × 20 × 0,7 × 0,020) = 3,2 meses.
- Comparativa propuesta (13 entradas × 2 pasadas = 26 por escenario): B 26 × 0,020 = 0,52 USD (créditos de AWS); C 26 × 0,0229 = 0,60 USD y D 26 × 0,0888 = 2,31 USD (de pago en Anthropic); total ≈ 3,4 USD, más 52 créditos de Tavily para B.

**Precios**: Sonnet 4.6, 3 y 15 USD por millón; Haiku 4.5, 1 y 5; Sonnet 5.5, 2 y 10; Haiku 5.5, 0,10 y 0,50 (hasta 100.000 tokens por petición) (tabla de modelos de Anthropic, noviembre de 2026; en Bedrock, Sonnet 4.6 y Haiku 4.5 al mismo precio de lista con recargo en los perfiles `eu.`). Búsqueda web de Anthropic, 10 USD por 1.000 búsquedas. Tavily y Cloudflare, de sus páginas de precios consultadas en esta auditoría y de `finanzas/INVENTARIO.md`. Todos los precios hay que volver a mirarlos antes de decidir.

**Lo que es hipótesis**: 20 operaciones por persona activa y mes; 30 % de caché; que B, C y D den la misma calidad que A (sin medir con fuentes fiables); que El País y otros medios con muro fallen a menudo en `/lee` (visto con un solo enlace).
