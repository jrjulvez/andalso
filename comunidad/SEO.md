# SEO de andalso.news: auditoría y plan

Borrador del community manager, 1-12-2026. Revisado ya con `marca/` (PLATAFORMA, VOZ e IDENTIDAD). Lo que aún necesita una pieza de marca va marcado «pendiente de marca».

**Cómo se ha medido.** Copia local del repositorio servida con `python3 -m http.server` y recorrida con Playwright (Chromium) con JavaScript y sin él. Con JavaScript se ve lo mismo que Googlebot, que ejecuta JS. Sin JavaScript se ve lo que leen Bing (en parte), los rastreadores de IA y las vistas previas de WhatsApp, X e Instagram. La página «Tu noticia» se ha revisado en el código de `paginaNoticia` (`proxy/worker.js`), sin llamar al servidor real. Repetir la auditoría tras cada cambio de la portada.

## 1. Lo que hay hoy

| URL | Estado | Título | Descripción | Sin JS | Problemas |
|---|---|---|---|---|---|
| `/` | 200 | «and also» | «Lo que te llega es una parte. Cuenta el resto.» (lema antiguo) | 1 palabra: es solo un script que redirige a `/mesa/` | No tiene contenido. Su título y su descripción no coinciden con lo que se ve después |
| `/mesa/` | 200 | «and also · otra manera de informarte» | La nueva, bien escrita | 35 palabras (con JS, 219) | Sin canonical, sin og:image, sin datos estructurados. Pesa unos 900 KB (563 KB solo el HTML). La dirección cambia a `/` con `replaceState` |
| `/empresa.html` | 200 | «Sobre and also» | Buena | 294 palabras, todo en HTML | Sin canonical, sin hreflang con `about.html`, sin og |
| `/about.html` | 200 | «About and also» | Buena | 307 palabras | Igual que la anterior |
| `/privacidad.html` | 200 | «Privacidad · and also» | **Producto antiguo**: «explica lo que te llega por WhatsApp o redes» | 241 palabras | Descripción desfasada (la toca el agente legal) |
| `/privacy.html` | 200 | «Privacy · and also» | Igual de desfasada | 239 palabras | Ídem |
| `/?app=1` | 200 | «and also» | Lema antiguo | 1 palabra | App antigua indexable y duplicada |
| `/mesa/v3.html`, `/mesa/v4.html`, `/mesa/guardar/` | 200 | maquetas | — | — | Tienen `noindex`: bien |
| `/mesa/diseno/*.html` (11 páginas) | 200 | «andalso · … (prototipo)» | — | — | **Indexables**: prototipos con el tema del apagón que compiten con la portada |
| `/CLAUDE.md`, `/docs/AUDITORIA-2026-11-30.md`, `/README.md`, `/proxy/worker.js` | 200 | — | — | Texto plano | **Indexables.** Documentación interna en el dominio de marca, con número de cuenta de AWS, costes y fallos de seguridad (ver nota) |
| `/robots.txt`, `/sitemap.xml` | **404** | | | | No existían. **Creados en esta rama** |
| `api.andalso.news/n/<id>` («Tu noticia») | 200 | «Titular · and also» | Entradilla (220 caracteres) | HTML completo | Subdominio aparte. Sin canonical ni `Article`. No hay sitemap ni enlaces que lleven a ellas. Identidad antigua (azul y ámbar con sombras). Contenido generado por usuarios sin decidir si se indexa |
| `api.andalso.news/v/<id>` | 200 | redirección | — | — | Bien para vistas previas. Le falta `noindex` |

Nota sobre la documentación interna: el repositorio es público, así que `robots.txt` no la oculta. Solo evita que salga en Google con la marca delante. Si no debe verse, la solución es sacarla de lo que publica GitHub Pages (ver P1-4).

## 2. Los 5 problemas más graves

1. **La portada no tiene contenido propio.** `andalso.news/` es un script que redirige a `/mesa/`, y `/mesa/` vuelve a pintar `/` en la barra con `history.replaceState`. Google ve dos URL con el mismo contenido y ninguna dice cuál es la buena. Sin JS (Bing, la IA, las vistas previas), la portada es una página vacía con el lema antiguo.
   **Arreglo (encargo técnico, `index.html` + `mesa/index.html`):** servir la app en la raíz. `mesa/index.html` ya lleva `<base href="/mesa/">`, así que `index.html` puede ser el mismo archivo, generado en el despliegue o copiado. La app antigua pasaría a `/app/`. Mientras tanto, en `mesa/index.html`: `<link rel="canonical" href="https://andalso.news/">`, y en `index.html` el mismo título y la misma descripción que la mesa, más un párrafo `<noscript>` con qué es and also y enlaces a `empresa.html`.
2. **Sin `robots.txt` ni `sitemap.xml`.** Google no sabía qué rastrear y rastreaba maquetas y documentación.
   **Arreglo: hecho en esta rama** (`/robots.txt`, `/sitemap.xml`). Bloquea maquetas, herramientas y documentación, pero no los JS, CSS ni fuentes que necesita la app. También bloquea las URL con `?c=` para que no se indexen invitaciones. Falta darlo de alta en Search Console y Bing (sección 4).
3. **Sin vista previa al compartir andalso.news.** Ninguna página propia tiene `og:image`, `og:title` ni `twitter:card`. Un enlace a andalso.news en WhatsApp, X o LinkedIn sale sin imagen. Para un producto que crece cuando la gente comparte, cuesta clics en cada mención. La marca ya tiene la plantilla de imagen para enlaces (`marca/aplicaciones/redes-enlace.png`, 1200×630), pero es la de «Tu noticia». **Pendiente de marca:** la versión de portada, con el logotipo, el lema y la raya.
   **Arreglo:** una imagen 1200×630 con la identidad (`og-portada.png` en la raíz) y estas etiquetas en `mesa/index.html`, `index.html`, `empresa.html` y `about.html`: `og:type=website`, `og:site_name=and also`, `og:title`, `og:description`, `og:image`, `og:locale=es_ES`, `twitter:card=summary_large_image`.
4. **Prototipos y documentación interna indexables.** Hay 11 prototipos en `/mesa/diseno/`, la app antigua en `/?app=1` y `CLAUDE.md` y `docs/` en texto plano. Diluyen la marca y pueden salir antes que la portada en búsquedas de «and also apagón».
   **Arreglo:** `robots.txt` (hecho). Además, encargo técnico: `<meta name="robots" content="noindex">` en las páginas de `mesa/diseno/` y en la app antigua. A medio plazo, publicar en Pages solo lo público: un workflow que despliegue `index.html`, `mesa/`, `fonts/`, `icons/`, las páginas y los estáticos, y deje fuera `CLAUDE.md`, `docs/`, `proxy/` y `herramientas/`.
5. **«Tu noticia», las únicas páginas con contenido de verdad, no suman al dominio.** Viven en `api.andalso.news`, sin canonical ni datos estructurados y con la identidad antigua. Tampoco hay una decisión sobre indexar contenido que compone la gente. Ojo con dos riesgos: la política de Google contra el contenido a escala de poco valor y los derechos de los editores de prensa (art. 129 bis LPI).
   **Arreglo (encargo técnico, `paginaNoticia`, y decisión del fundador):**
   - **Por defecto, `noindex`.** Solo se indexa si quien la publica marca «que se pueda encontrar en buscadores» y la noticia tiene un mínimo: al menos 300 palabras, 3 fuentes y un apartado de «lo que no se sabe».
   - **Servirlas en `andalso.news/n/<id>`** con una ruta del Worker en el dominio principal, o en `noticias.andalso.news`, con `<link rel="canonical">`.
   - **JSON-LD `Article`** con `headline`, `datePublished`, `inLanguage: es`, `isPartOf` (WebSite and also) y `citation` (las fuentes). Sin `author` con nombre, porque nunca se nombra a personas privadas.
   - Identidad Edición v2, según `marca/REVISION-2026-11-30.md` R3 y la especificación de `marca/libro.html` (Aplicaciones · Tu noticia pública).
   - Un `sitemap-noticias.xml` generado por el Worker solo con las indexables.

## 3. Plan priorizado

**P0, esta semana (sin código o casi):**
1. Dar de alta Search Console y Bing Webmaster Tools y enviar el sitemap (sección 4). Lo hace el fundador.
2. Unir esta rama a `main` para publicar `robots.txt` y `sitemap.xml`.
3. Pedir al equipo técnico el arreglo 1, en su versión mínima: canonical y `<noscript>`.

**P1, este mes:**
1. Imagen social y etiquetas og y twitter (problema 3). La imagen de portada está **pendiente de marca**; las etiquetas se pueden poner ya.
2. Datos estructurados en la portada:
   ```json
   {"@context":"https://schema.org","@graph":[
     {"@type":"WebSite","@id":"https://andalso.news/#web","url":"https://andalso.news/","name":"and also","inLanguage":"es"},
     {"@type":"Organization","@id":"https://andalso.news/#org","name":"and also","url":"https://andalso.news/","logo":"https://andalso.news/icons/icon-512.png","email":"hola@andalso.news"},
     {"@type":"WebApplication","name":"and also","url":"https://andalso.news/","applicationCategory":"NewsApplication","operatingSystem":"Web","inLanguage":"es","offers":{"@type":"Offer","price":"0","priceCurrency":"EUR"}}]}
   ```
   Cuando haya perfiles en redes, `sameAs` en la `Organization`.
3. `hreflang` en `empresa.html` ↔ `about.html` y `privacidad.html` ↔ `privacy.html`, como `<link rel="alternate" hreflang="…">` en el `<head>`. Ya está en el sitemap. Las páginas legales las toca su agente: es solo un encargo.
4. Descripciones de privacidad al día (las del producto antiguo). Encargo para el agente legal.
5. `noindex` en prototipos y app antigua, y despliegue solo de lo público (problema 4).
6. `404.html` propio con enlace a la portada. Hoy sale el 404 genérico de GitHub.

**P2, siguiente trimestre:**
1. Problema 5 completo («Tu noticia» indexable con criterio).
2. **Guías: las páginas que pueden posicionar de verdad.** La app no posiciona por sí sola (es una herramienta, con poco texto). Lo que sí puede hacerlo son páginas de texto escritas por and also, en HTML estático, con la voz de la marca. Por intención realista:

| Intención (castellano) | Página propuesta | Por qué es realista |
|---|---|---|
| «alternativa a Pocket», «guardar artículos para leer después» | `/guias/despues-de-pocket.html` | Pocket cerró el 8-7-2025 (Mozilla). La demanda sigue y en español la responden sobre todo blogs genéricos ([Wwwhat's new, 16-8-2026](https://wwwhatsnew.com/2026/08/16/mejores-alternativas-pocket-2026-raindrop-readwise-instapaper/); [Xataka](https://www.xataka.com/servicios/pocket-fue-sitio-donde-guardabas-articulos-que-nunca-leias-chute-dopamina-redes-sociales-ha-matado)). El bolsillo de and also es exactamente eso, y más |
| «cómo contrastar una noticia», «cómo saber si una noticia es verdad» | `/guias/como-se-mira-una-noticia.html` | Intención educativa de cola larga. Hay competencia fuerte (verificadores), así que hay que ofrecer un método propio, no un decálogo |
| «cómo hacer esquemas para estudiar», «estudiar con IA sin copiar» | `/guias/estudiar-componiendo.html` | Público de estudio y oposiciones (segmento de `negocio/`, **pendiente**) |
| «apagón 28 de abril qué pasó» (y temas así) | `/temas/apagon-28-abril.html`: el tema de ejemplo como página estática, con fuentes | Muestra el producto con contenido real. Solo con temas de fondo y perennes y sin opinar, por la neutralidad |
| marca: «and also», «andalso» | portada | La marca es una conjunción en inglés: hay que ganar «and also noticias» y «andalso.news». Pide coherencia de nombre en todos los perfiles (ver PERFILES.md) |

Palabras que **no** vamos a perseguir: «noticias de hoy», «última hora», nombres de medios. Son intenciones de consumo inmediato que and also no sirve, y además van contra la neutralidad y los derechos de los editores.

3. **Rendimiento.** La mesa pesa unos 900 KB (563 KB de HTML, CSS y JS en línea). Hay que medir en Search Console (Core Web Vitals) en cuanto haya datos de campo. Mejoras probables: separar el JS de los paneles y cargarlo al abrir un tema, y `preload` de las dos fuentes de la portada.
4. **Accesibilidad básica** (cuenta para el SEO y para la marca): un solo `h1` visible por vista (ya ocurre), textos alternativos en las fotos de Commons con el crédito (ya ocurre en la mesa) y contraste del texto gris (la Edición v2 ya lo cuida).

## 4. Lo que tiene que hacer el fundador, paso a paso

Nada de esto lo puedo hacer yo: necesita tu cuenta de Google o de Microsoft y acceso a Cloudflare. No me pases contraseñas ni códigos.

### Google Search Console (unos 15 minutos)
1. Entra en https://search.google.com/search-console con la cuenta de Google con la que quieras gestionar and also (mejor una del proyecto, no la personal).
2. **Añadir propiedad → Dominio** (no «Prefijo de URL») y escribe `andalso.news`. Así cubre `www`, `api` y `http` y `https` de una vez.
3. Google te da un registro **TXT** (`google-site-verification=…`). Abre Cloudflare → `andalso.news` → **DNS → Records → Add record**: tipo `TXT`, nombre `@`, contenido el texto de Google y TTL automático. Guarda.
4. Vuelve a Search Console y pulsa **Verificar**. Si falla, espera 10 minutos y repite.
5. **Sitemaps** (menú izquierdo) → escribe `sitemap.xml` → **Enviar**. Solo funcionará cuando esta rama esté en `main`. Debe quedar como «Correcto» con 5 URL descubiertas.
6. **Inspección de URLs** → `https://andalso.news/` → **Probar URL publicada** → **Ver página probada → Captura de pantalla**. Comprueba que Google ve la portada y no una página en blanco. Si se ve bien, **Solicitar indexación**. Repite con `empresa.html`.
7. **Configuración → Usuarios y permisos**: si quieres que alguien más lo consulte, dale permiso «Restringido», nunca «Propietario».
8. Cada mes: **Rendimiento → Exportar → CSV** y guárdalo en `comunidad/datos/search-console-AAAA-MM.csv` (ver DATOS.md).

### Bing Webmaster Tools (5 minutos, sirve también para DuckDuckGo, Ecosia y Copilot)
1. Entra en https://www.bing.com/webmasters con una cuenta de Microsoft o de Google.
2. Elige **Importar desde Google Search Console**: trae la propiedad verificada y el sitemap sin repetir el DNS. Si no, **Agregar sitio manualmente** → `https://andalso.news/` → verificación por **registro DNS** (CNAME o TXT en Cloudflare, como antes).
3. **Sitemaps** → comprueba que está `https://andalso.news/sitemap.xml`, o añádelo.
4. Opcional, más adelante: **IndexNow** avisa a Bing al publicar. Se necesita un archivo de clave en la raíz. Me lo pides y lo preparo.

### Cloudflare (2 minutos, recomendado)
- `api.andalso.news` no debe salir en buscadores salvo «Tu noticia» indexable. Encargo técnico en el Worker: cabecera `X-Robots-Tag: noindex` en todo lo que no sea `/n/<id>` indexable, y `/robots.txt` del subdominio (hoy da 404 «Ruta no válida»).
- No actives «Enable Access» en el Worker (norma del proyecto).

## 5. Encargos para el equipo técnico (resumen)

| # | Archivo | Qué | Prioridad |
|---|---|---|---|
| T1 | `mesa/index.html`, `index.html` | canonical a `https://andalso.news/`, mismo título y descripción en la raíz, `<noscript>` con texto y enlaces. Después, servir la app en la raíz | P0 |
| T2 | `mesa/index.html`, `index.html`, `empresa.html`, `about.html` | og, twitter y JSON-LD (P1-1 y P1-2) | P1 (la imagen de portada, pendiente de marca) |
| T3 | `mesa/diseno/*.html`, app antigua | `noindex`. Desplegar solo lo público | P1 |
| T4 | `proxy/worker.js` | `/robots.txt` del subdominio. `X-Robots-Tag: noindex` en `/v/`, `/p/` e `/i/`. `/n/` con canonical, `Article` e indexación opcional. Contador `vista_noticia` (ver DATOS.md) | P1-P2 |
| T5 | páginas legales | descripciones al día y hreflang (agente legal) | P1 |
| T6 | raíz | `404.html` | P1 |
