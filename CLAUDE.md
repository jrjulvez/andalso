# and also (andalso.news): contexto para seguir trabajando

Este archivo resume el estado del proyecto para que cualquier sesión de Claude pueda retomarlo sin perder contexto. Respuestas e interfaz siempre en castellano.

> **Trabajo en curso (desde el 05-12-2026):** un equipo de agentes prepara la propuesta definitiva para el fundador. Antes de hacer nada, lee `docs/TRASPASO.md` (rama `claude/fervent-noether-6hsn5l`) y sigue su protocolo: puede haber otra sesión de Claude trabajando en lo mismo.

## Qué es
- Lema: «Otra manera de informarte. Tu manera de informarte.»
- Es el diario vivo de **temas** de una persona. Captura cosas de cualquier fuente (X, Instagram, El País, El Confidencial, libros, apuntes, IAs) en un **bolsillo** con dos clics. Cada tema es una composición abierta que crece: investiga con un chat con IA (preguntas sugeridas, barra de lenguaje natural), añade piezas a apartados, las relaciona y amplía.
- Sirve para informarse y para estudiar: montar el material ya es estudiar.
- Objetivo de producto: que la gente siga relacionando, investigando y componiendo. Las vistas (Conexiones, Tiempo, Causa y efecto) son herramientas para ordenarse, no el punto de partida.
- Proyecto independiente. Neutralidad política. Nunca nombrar a personas privadas. Sin fotos de personas.

## Cómo está montado
- **Web**: GitHub Pages desde la rama `main` de este repo (dominio andalso.news). `index.html` de la raíz redirige a `mesa/v2/` (la app definitiva desde el 06-12-2026) conservando `?ej=` y el `#`; con `?c=CODIGO` guarda la invitación en `localStorage.aa_codigo` y entra en la app. No redirige `?app=`, `?t=`, `?go=`, `#v=` ni `#p=` (app antigua en `/?app=1`, con `app.js` y `motor.js`; la mesa vieja sigue en `mesa/`). `404.html` manda las rutas retiradas (`mesa/escenario`, `claro`, `vivo`, `separa`, `v3.html`, `v4.html`, `diseno`, `app/`) a `mesa/v2/`. **Publicación con lista cerrada (08-12-2026)**: `herramientas/publicar/sitio.py` monta `_site/` solo con lo público y falla si hay enlaces rotos; `.github/workflows/pages.yml` lo despliega en cada push a `main`. **Activo desde el 08-12-2026**: Settings → Pages → Source está en «GitHub Actions» (lo cambió el fundador y comprobó en vivo que la app carga y `/CLAUDE.md` ya no se ve). Para volver atrás: «Deploy from a branch» con `main`. Si añades un archivo o carpeta pública nueva, añádela a la lista de `sitio.py`. Buscadores: `robots.txt`, `sitemap.xml` (app y los 9 ejemplos `?ej=`), canonical que cambia con el ejemplo y tarjeta `marca/aplicaciones/og-web.jpg`.
- **App v2 (06-12-2026)**: la app nueva (escenario con esquema que crece, hilos personales, «Ponte a prueba») está en `mesa/v2/` (`index.html`, `app.js`, `motor.js` y el visor en `mesa/v2/esquema/`), con el motor en `motor/articular.js` y `motor/hilos.js` y los ejemplos en `docs/contenido/`. Es la que abre la portada desde el 06-12-2026 (decisión del fundador: «versión definitiva»). Vistas: Mapa de ideas, **Esquema** (cuadro sinóptico de estudio con llaves, resumen e imágenes de Commons sin personas), Línea del tiempo, Causa y efecto, Mapa, Campo y Posturas (constelación solo si hay posturas). Lienzo tipo Prezi: todo escala con la cámara y «Ver todo» enseña el conjunto. Cada idea se puede **ampliar** desde su ficha: nace un tema hijo (`padre`/`hijos`) que abre en Esquema. «Ponte a prueba» se juega sobre el Esquema. Pruebas: `herramientas/pruebas/esquema.js`, `escenario16.js`, `escenario17-capturas.js`, `herramientas/hilos/hilos.test.mjs`, `herramientas/articular/articular.test.mjs`. Concepto y vara: `docs/equipo/CONCEPTO.md`.
- **Motor (en construcción, `docs/MOTOR.md`)**: separar el grano de la paja de lo que te llega (paso M1), sobre ERA. `motor/separar.js` y `motor/memoria.js` (hechos que se juntan y se guardan); página de prueba `mesa/separa/`; banco de pruebas en `herramientas/banco/` (`BUCLE_CODIGO=… node herramientas/banco/separar.mjs`, informes en `docs/banco/`). Después vendrán investigar, relacionar y construir tu noticia; los gráficos, al final.
- **Service worker**: `sw.js`, constante `V = 'andalso-vNN'` (v69 el 08-12-2026). Súbela en uno en cada cambio de la app para que los móviles cojan la versión nueva. Lo registra también `mesa/v2/` (`../../sw.js`), que precachea la app nueva y la sirve sin conexión. `manifest.webmanifest` arranca en `mesa/v2/` (fondo `#0B0D12`).
- **Intermediario de IA**: Cloudflare Worker en `proxy/worker.js` (api.andalso.news). Se publica solo con un workflow de GitHub Actions al hacer push a `proxy/**`. KV: binding `PIEZAS`.
  - El navegador hace POST a `https://api.andalso.news/` con la cabecera `x-andalso-codigo` y un cuerpo de mensajes de Anthropic (con la herramienta `web_search` si busca).
  - Primero intenta **Amazon Bedrock** (créditos de AWS) y, si falla, la **API de Anthropic** (saldo de la consola).
  - En Bedrock la cuenta solo tiene **Claude Sonnet 4.6** y **Haiku 4.5**. Sonnet 5.5 y Haiku 5.5 dan 403 «not available for this account»; AWS Support (caso 179590539400421) contestó el 03-12-2026 que **no lo aprueba**, y que insistir en el caso o abrir otro no cambiará la respuesta; el acceso puede cambiar solo con el tiempo o hablando con ventas de AWS. La equivalencia está en `BEDROCK_EQUIV`; la búsqueda en Bedrock va por Tavily (`buscarTavily`), con la fecha del día en el sistema.
  - `GET /diag` devuelve el estado de Bedrock (modelos y pruebas por región); limitado a una llamada cada pocos minutos.
  - Gasto: tope total de 100 USD de créditos de AWS (contador en el Durable Object `Contador`) y 0 en Anthropic de pago, también para el maestro. Cuentas con correo y contraseña (5 preguntas al día). Ver `finanzas/` y `tecnologia/`.
  - Rutas `/bolsillo` (GET lista, POST añadir con metadatos og, POST `/bolsillo/borrar`), clave KV derivada del código.
  - Ruta `/temas` (GET todos, POST lote de hasta 50): una clave KV por tema (`t:<huella>:<id>`) con metadato `mod`; el servidor rechaza una versión más antigua que la guardada (`motivo:'antiguo'`).
  - Tavily (`buscarTavily`): modo avanzado, 8 resultados, 3 fragmentos por fuente; la herramienta `buscar_web` deja elegir `tipo` (noticias/general) y `periodo` (dia/semana/mes/año). Si falla, reintenta en básico. El avanzado gasta 2 créditos de Tavily por búsqueda.
- **Créditos AWS**: plan gratuito, 100 USD de crédito del 28-11-2026 al 28-11-2027; la cuenta no puede cobrar a tarjeta. Cuenta AWS 259487359697, correo hola@andalso.news.
- **Captura**: extensión de Chrome (`extension/`, zip descargable), bookmarklet, `share_target` de Android (`manifest.webmanifest`) y `mesa/guardar/`.
- **Fotos**: Wikimedia Commons desde el navegador, solo licencias abiertas y con crédito, solo lugares y objetos (filtro de personas).
- **Ilustraciones generadas (08-12-2026)**: «Ilustrar esta idea» en la ficha de mesa/v2 → `POST /ilustra` del Worker (Bedrock: Nova Canvas retirado y el texto a imagen de Stability en «Legacy»; se usa Control Sketch de Stability, perfil `us.`, sobre un lienzo casi vacío, `IL_MODELOS` en `proxy/worker.js`, 0,08 USD por imagen), imagen en KV servida por `GET /il/<huella>`. Pie «Ilustración generada con IA», nunca personas. Tope total 5 USD (`ilgasto:total`), 8 al día por código. Vídeos (Nova Reel): bucket S3 creado el 08-12-2026, `andalso-videos-259487359697` en us-east-1 (privado, acceso público bloqueado, regla `borrar-videos-30-dias` que borra todo a los 30 días). Falta conectarlo al Worker (permiso s3:PutObject para la identidad de Bedrock, ruta y tope de gasto) y el «sí» del fundador antes de activarlo.
- **Gráficos (08-12-2026)**: el motor devuelve `datos` (series con fuente seria) y el Esquema los dibuja animados en «Las cifras».

## Modelo de datos (localStorage del navegador)
- `aa_temas`: lista de temas `{id, titulo, modo:'noticia'|'estudio', creado, actualizado, secciones:[[clave,nombre,pregunta]], bloques:[{id, sec, titulo, texto, puntos, fuentes, fecha, foto, rel:[{con,tipo,porque}], marca}], hilo:[turnos del chat], caminos:[{tipo,q}], fuentes:[ids de recortes], analisis:{relaciones,cadena,faltan,explorar,tiempo,firma}, pos:{id:[x,y]}, notas:[{id,x,y,txt,entre,tipo}], grupos:[], hitos:[], causa:{cadena,ramas,porque}}`.
- Tipos de relación: explica, contradice, consecuencia, amplia, ejemplo.
- `aa_codigo`: invitación. Con código, temas y bolsillo se guardan en el servidor.
- Sincronización de temas: cada tema lleva `mod` (ms). `guardaTemas` compara una firma por tema, sube a `mod` los cambiados y los sube a `/temas` a los 2,5 s. `sincronizaTemas` (al arrancar, al volver a la pestaña, al activar la invitación) trae los del servidor y gana el `mod` mayor. El borrado deja una marca (`borrado:true`) que se sincroniza; se borra desde la barra con deshacer.
- `aa_estilo`: preferencias de cómo entiende las cosas el usuario.
- `aa_escenarios` (app de escenarios): `{temas:[{id, esc:1, escenario:'mapa'|'plan'|'campo'|'constelacion'|'museo', titulo, sub, capas:[{id, q, escenario, titulo, tiempo, elementos, rutas, puertas, verificacion}], mios, pos, lazos, ajustes, off, mod}], actual}`. Se sincronizan en `/temas` junto a los de la mesa, que ignora los que llevan `esc`.
- Direcciones de mesa/v2 (08-12-2026): `?ej=<contenido>` abre un ejemplo, `#t=<id>` un tema propio, `#mundo` «Tu mundo» y `#bolsillo` el bolsillo. `marca()` en `mesa/v2/app.js` pone la dirección (pushState) y el título; atrás y adelante funcionan con `popstate`. La captura (`mesa/guardar/`) lleva a `mesa/v2/#bolsillo`; el bolsillo local se sube al servidor al tener cuenta. «Tu cuenta» (`#pcuenta`) deja salir y borrar la cuenta (`/cuenta/borrar` con correo y clave). Pie legal en «Tu mundo».
- Tema de ejemplo ya compuesto: `temaEjemplo()` (id `ej-apagon`, el apagón del 28-04-2025), se abre con `abreEjemplo()`.

## Funciones clave en mesa/index.html
- `casa()`: portada fija Edición v2 (primera visita: lema, campo y tema de ejemplo; con temas: «Tu edición» con lo nuevo real, lo dejado a medias, índice de temas y «Entre tus temas»). Estilos comunes en `andalso.css` (raíz); la barra superior lleva Tu edición, Temas ▾ (buscar, borrar con deshacer), Bolsillo, cupo y cuenta. En el tema, investigar y fuentes son una capa (`abreInv` y `cierraInv`); `urlSegura` filtra todo enlace o imagen de fuera.
- `nuevoTema`, `abreTema`, `pintaTema` (composición por apartados + chat de investigación + selector de vistas).
- `preguntaTema(q, ctx)`: pregunta al chat con IA. Con `ctx` (`{cerca:id}`, `{hueco:k}`, `{recorte}`) la pieza nueva cae en el mapa junto a su origen al añadirla (`anadeBloque`).
- `pideIA(prompt, busquedas, maxTok, modelo)`: llamada al intermediario; `jsonTolerante` repara JSON cortado; `limpiaTxt` quita etiquetas.
- `analizaTema(t)`: relaciones propuestas por la IA (modelo Haiku, sin búsqueda), cacheado en `t.analisis` por firma.
- Paneles (Conexiones, Tiempo, Causa) integrados desde el prototipo `mesa/diseno/dash.html`: lienzo oscuro, zoom (rueda, trackpad, pellizco táctil con `gesturestart`), foco con ficha, relacionar dibujando desde el asa, lazo, zonas con nombre, marcas, notas, huecos, ordenar con animación, filtros, búsqueda, deshacer, minimapa, exportar PNG, pantalla completa. Fuentes de trabajo de los paneles en `herramientas/paneles/` (`build.py` los reinsertaba en index.html; ajusta las rutas absolutas si lo usas).

## Diseño
- **Replanteamiento (01-12-2026)**: manda `docs/REPLANTEAMIENTO.md` (el tema es un escenario que crece; fase 1 en `mesa/escenario/`, motor en `mesa/escenario/motor.js`). Look vigente para escenarios: **«Noche»** (`docs/LOOK.md`); Edición v2 queda para lo que aún no se ha migrado. Pruebas con IA real: `herramientas/bucle/escenario.mjs` y `captura-escenario.mjs`.
- Diseño vigente: **Edición v2** (`mesa/diseno/rediseno/EDICION2.md`, sistema en `andalso.css`): Gloock en titulares, Newsreader para leer, Spline Sans Mono en datos, Instrument Sans en interfaz; papel cálido, tinta y verde botella; portada fija de revista; paneles en sala oscura integrada. Lo anterior (lienzo de islas, piel de vidrio y ámbar) queda retirado.
- Tipografías: Instrument Sans (interfaz) y Newsreader (lo que se lee). Fuentes en `fonts/` y `mesa/diseno/fuentes/`.
- Maquetas y documentación: `mesa/diseno/` (DISENO.md, DASH.md, alternativas.html, dash.html, portada.html, tema.html).
- **Marca (30-11-2026)**: el oficio de NYT / El Confidencial como suelo (jerarquía, densidad, rigor), pero con carácter «una gota más underground: un pijo que va de cultureta en Malasaña». Revista cultural independiente de Madrid, culta sin ser académica, humor seco, seguro de su gusto. **Referencia principal: Jot Down** (confianza en el texto largo, titulares grandes y elegantes, mucho aire, casi blanco y negro, fotografía protagonista con criterio), sin copiar su marca. Nada corporativo ni «startup». Sin tópicos indie de plantilla (grano, collages, stickers, máquina de escribir, neón).
- **Portada fija (30-11-2026)**: el lienzo de islas móviles de la portada no funciona; la portada será una maquetación fija de revista. Lo espacial (mover y componer piezas en un lienzo) vive solo en los paneles del tema, que lleva el agente de paneles (`.claude/agents/paneles.md`).
- **Logotipo (01-12-2026)**: camino C «Dos voces»: «and» en Gloock, la raya verde y «also» en Newsreader cursiva (ver `marca/`).
- Rediseño en curso: base de estructura **A · Edición** (`mesa/diseno/rediseno/edicion/`); B (Hilo) y C (Sala) descartadas por parecer «hechas por IA». Normas: contenido a todo el ancho y hacia abajo, sin columnas fijas; chat y bolsillo como capas que se cierran; paneles Conexiones, Tiempo y Causa se mantienen.
- Lo que el fundador ha rechazado: estética de corcho/chinchetas, colores chillones (flúor, rojo saturado), diseño plano o «achatado», todo lo que huela a hecho con IA, paneles que no se puedan tocar ni ampliar, empezar por la visualización en vez de por componer.

## Cómo probar
- Servidor local: `python3 -m http.server 8767` desde la raíz del repo y abrir `http://localhost:8767/mesa/`.
- Pruebas con Playwright en `herramientas/pruebas/` (simulan la API con `page.route` sobre `https://api.andalso.news/` y Commons). Útiles: `vej.js` (tema de ejemplo y vistas), `vdrag.js` (arrastres), `vpinch.js` (pellizco táctil por CDP), `int*.js` (integración de paneles), `vc.js` (enlace de invitación). Ajusta las rutas de capturas si hace falta.
- Probar siempre escritorio (1440x900) y móvil (390x844 con hasTouch) y revisar las capturas.

## Equipo de agentes (`.claude/agents/`)
- **finanzas** (CFO): ingresos, costes, consumo, márgenes y caja; puerta de todo gasto. Solo el fundador está por encima.
- **marca** (CMO): plataforma, voz, identidad y marca en el producto; revisa el trabajo de los demás. De él depende **comunidad** (redes, publicidad, SEO, cuadros de mando de uso).
- **negocio**: mercado, modelo de ingresos, precios, alianzas y hoja de ruta para cobrar.
- **tecnologia** (CTO/CIO): infraestructura, modelos, búsqueda, calidad de resultados, rendimiento, seguridad y entorno; evalúa y propone mejoras.
- **creativo** (independiente, responde al fundador): ideas y pruebas para mejorar el enganche con el público; puede llevar la contraria al resto.
- **disenador-web** y **paneles**: acabado visual y paneles del tema.
- Política de gasto vigente: 0 € adicionales a los 100 USD de créditos de AWS; Anthropic de pago a 0 para todos; Tavily en su plan gratuito.

## Normas de trabajo
- Nunca pegar claves, tokens ni el código maestro en el chat ni en el repo (el repo es público). Los secretos están en Cloudflare (ANTHROPIC_API_KEY, BEDROCK_API_KEY, TAVILY_API_KEY).
- No introducir contraseñas ni códigos de verificación del fundador. Pedir su «sí» antes de enviar mensajes o formularios en su nombre.
- No activar «Enable Access» en el Worker.
- Commits en castellano.

## Al lanzar (orden del fundador, 08-12-2026: «cuando lancemos hay que mejorar todo esto»)
- **Búsqueda**: volver a una búsqueda de calidad (Tavily avanzado o un plan de pago) y quitar `TAVILY_SOLO_BASICO`; medir créditos reales en el panel de Tavily, no solo con nuestro contador.
- **Capacidad de la IA**: Bedrock sigue en 10 peticiones por minuto (AWS denegó subirla) y sin los modelos 5.5. Al lanzar, cambiar de plan de AWS o hablar con un gestor de cuenta, y subir `ops_a_la_vez`.
- **Que nada se quede colgado**: registros y alertas del servidor accesibles sin el código maestro en el chat (hoy no se puede ver por qué falla una pregunta), y avisos claros cuando la IA va lenta.
- **Gasto**: revisar el tope de 100 USD y el de ilustraciones y vídeos con ingresos reales.

## Pendiente
- Que el fundador pruebe en iPhone real los gestos (pellizco, toque largo, arrastre) y la portada nueva.
- Fotos de temas buscadas por título en Commons: valorar si se quitan y se deja la inicial.
- Comparativa objetiva 4.6 + Tavily frente a 5.5 + búsqueda de Anthropic con 5 preguntas reales.
- Comprobado el 05-12-2026 en la consola: los créditos SÍ cubren Claude en Bedrock (se factura por Marketplace y cada línea lleva su crédito; total a pagar 0,00 USD). Crédito usado: 0,14 USD en noviembre y unos 19 USD estimados en diciembre (Sonnet 4.6, 17,48; Haiku 4.5, 0,51; nada más con cargo); quedan unos 80,94 USD. Revisado el 08-12-2026: 24,80 USD usados (estimado), quedan 75,20 USD. Sonnet es casi todo el gasto: vigilarlo cada semana en Billing → Credits.
- Cuota de Bedrock en eu-west-1: aplicada 10 peticiones por minuto. El caso de soporte 179650832900511 (05-12) seguía «Sin asignar» el 08-12, así que ese día se pidió también por Service Quotas (L-CCA5DF70 Haiku 4.5 y L-00FF3314 Sonnet 4.6), con 10.000 por minuto porque el formulario no acepta menos que el valor por defecto de AWS. AWS lo **denegó** el mismo 08-12 en respuesta automática (casos 179674421500821 Sonnet y 179674432400798 Haiku: «unable to approve at this time», puede cambiar solo con el tiempo o con un Account Manager). Seguimos en 10 por minuto: no subir `ops_a_la_vez`.
- Probar la sincronización de temas con dos dispositivos reales (móvil y ordenador con el mismo código).
- Tavily: el 08-12-2026 avisó de que ya se ha gastado el 80 % del cupo gratuito de diciembre (el modo avanzado gasta 2 créditos por búsqueda). Ese día, por orden del fundador, todo pasa a modo básico (`TAVILY_SOLO_BASICO` en `proxy/worker.js`, 1 crédito por búsqueda).
- Las pruebas usan `PUERTO` (por defecto 8767) y entran al ejemplo por `[data-ejemplo]`; `vej.js` aún busca `#verej`.
- Más adelante: periódico compuesto a partir de lo que compone la gente (revisar antes los derechos de los editores de prensa en España), Chrome Web Store (requiere la cuenta de desarrollador del fundador).
