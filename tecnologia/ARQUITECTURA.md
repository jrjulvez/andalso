# Arquitectura de and also

Mapa leído del código el 1-12-2026 (`proxy/worker.js` 759 líneas, `mesa/index.html` 5.274 líneas, `.github/workflows/`, `sw.js`, `extension/`, `mesa/guardar/`). Lo que no se ha podido comprobar en vivo se marca como **(sin comprobar)**.

## 1. Mapa de hoy

```
                          ┌───────────────────────────── NAVEGADOR ──────────────────────────────┐
  Captura                 │  andalso.news  (GitHub Pages, rama main)                              │
  ───────                 │   index.html ──redirige──▶ mesa/index.html  (un solo archivo:          │
  Extensión Chrome ─┐     │                            ~1.200 l. CSS + 3 <script>, ~4.000 l. JS)   │
  (fondo.js,        │     │   ├─ arma los PROMPTS completos (SISTEMA + instrucciones + <json>)     │
   seleccion.js,    │     │   ├─ pideIA() ── POST / (NDJSON de progreso) ─┐                        │
   puente.js lee    │     │   ├─ jsonTolerante() repara JSON cortado      │                        │
   aa_codigo)       │     │   ├─ localStorage: aa_temas, aa_codigo, aa_email, aa_estilo,         │
  Bookmarklet ──────┤     │   │   aa_bolsillo, aa_borrados, aa_mesa (antigua), aa_dash_*           │
  share_target ─────┤     │   ├─ sincronizaTemas()/subeTemas() ◀──▶ /temas                        │
  (Android) ─▶ mesa/guardar/                                                                     │
                    │     │   └─ fotos: commons.wikimedia.org (API pública, desde el navegador)   │
                    │     │  sw.js (andalso-v35): red primero, caché de respaldo; no cachea API   │
                    │     └───────────────────────────────────┬──────────────────────────────────┘
                    │                                         │ x-andalso-codigo (maestro | invitación | token de cuenta)
                    ▼                                         ▼
        ┌──────────────────────── api.andalso.news · Cloudflare Worker «andalso» (proxy/worker.js) ─────────────────────┐
        │ CORS por lista de orígenes · roles: maestro / invitado / cuenta · cupos y gasto                               │
        │ Rutas públicas: GET /p/:id /i/:id /v/:id /n/:id /ni/:id /ejemplo /abierto /   POST /e (eventos)  POST /r/:id   │
        │ Cuentas: POST /cuenta/alta|entrar|borrar (PBKDF2-SHA256 100k; Turnstile preparado, SIN activar)              │
        │ Con código: GET /yo · /temas · /bolsillo(/borrar) · /n · PUT /ni/:id · /c/:hash · POST /p · PUT /i/:id        │
        │ Maestro: /inv /stats /cfg /ejemplo /diag                                                                    │
        │ POST /  → llamarIA():                                                                                       │
        │   1) Bedrock eu-west-1 (bedrock-runtime InvokeModel, clave Bearer)                                          │
        │        claude-sonnet-5-5 ⇒ eu.anthropic.claude-sonnet-4-6 · claude-haiku-5-5 ⇒ eu.…claude-haiku-4-5        │
        │        búsqueda = herramienta propia «buscar_web» → Tavily (bucle hasta max_uses+2 vueltas, 60 s c/u)       │
        │   2) Respaldo Anthropic API (Sonnet/Haiku 5.5 + web_search) solo con 429/5xx/403/tiempo y presupuesto>0     │
        │      (hoy presupuesto = 0 ⇒ no se llama)                                                                    │
        └──────┬──────────────────────┬───────────────────────────┬──────────────────────────┬──────────────────────┘
               │                      │                           │                          │
     KV «PIEZAS» (andalso-piezas)   Durable Object «Contador»   Amazon Bedrock            Tavily /search
     p: img: n: ni: (piezas y        (SQLite, una instancia     (créditos AWS 100 USD,    (plan gratuito 1.000
     noticias, 365 d) · u: tok:      «global»): cupos q:,       tope 100 USD total)       créditos/mes; avanzada=2)
     (cuentas) · t:<h>:<id> temas ·  qc:, ipc:, gasto:,                                  
     b:<h> bolsillo · inv: · c:      gastoaws:, tavily:, e:                              Anthropic API (respaldo, 0 USD)
     (memoria 3 d) · cfg:saldo ·     (eventos)                                            
     diag:, bedrock:ultimo_error

  GitHub Actions: worker.yml (push a main en proxy/** → wrangler@4 deploy, genera wrangler.toml con KV + DO)
                  comprobar.yml, correo.yml, dominio.yml (manuales)
  Cloudflare Email Routing: hola@andalso.news → Gmail del fundador (solo recepción)
```

### Componentes y dónde vive cada dato

| Dato | Dónde | Persistencia | Observaciones |
|---|---|---|---|
| Temas | `localStorage.aa_temas` + KV `t:<sha256(código)[:32]>:<id>` | KV sin caducidad | Sincronización ya implementada (gana `mod` mayor; marcas de borrado). Hasta 2 MB por tema. |
| Bolsillo | KV `b:<huella>` (lista de hasta 300) + `aa_bolsillo` | sin caducidad | Cada alta reescribe la lista entera (1 escritura KV). |
| Cuentas | KV `u:<sha256(correo)>` (sal, hash) y `tok:<token>` | sin caducidad | El token no caduca ni se puede rotar. |
| Invitaciones | KV `inv:<código>` | sin caducidad | |
| Cupos, gasto, eventos | Durable Object `Contador` (SQLite) con respaldo KV | TTL por clave | Una sola instancia global: atómico, serializa todo. |
| Piezas/noticias publicadas | KV `p:`, `n:`, `img:`, `ni:` | 365 días | Públicas por id aleatorio (9–10 caracteres). |
| Memoria de respuestas | KV `c:<sha256>` | 3 días | Heredada de la app antigua. |
| Fotos | Wikimedia Commons (no se guardan) | — | Solo licencias abiertas; filtro de personas en el cliente. |

### Flujo de una pregunta (`preguntaTema` → respuesta)
1. El navegador compone un prompt de ~2–4 KB con el resumen del tema y un esqueleto `<json>…</json>`, y lo envía con `x-andalso-progreso: 1`.
2. El Worker identifica el rol, aplica cupo (DO), fija `max_tokens` (≤5.000 para cuentas), filtra herramientas y abre un flujo NDJSON (`empieza`, `piensa`, `busca`, `fuentes`, `redacta`, `fin`).
3. `viaBedrock` hace el bucle: Sonnet 4.6 pide `buscar_web` → Tavily (avanzada, 8 resultados) → resultados envueltos en `<resultados_web>` → nueva vuelta. Con `max_uses: 2` son hasta 4 llamadas a Bedrock.
4. Al final devuelve un único bloque de texto; el navegador extrae el JSON con `jsonTolerante` y limpia etiquetas.
5. Se suma el gasto estimado de AWS (`PRECIOS_BEDROCK`) y los créditos de Tavily.

### Dependencias externas y límites de cada plan

| Servicio | Plan | Límite relevante | Riesgo |
|---|---|---|---|
| GitHub Pages | gratis | 100 GB/mes de tráfico, 1 GB de sitio, compilaciones 10/h | Bajo |
| Cloudflare Workers | gratis (sin comprobar el plan real) | 100.000 peticiones/día, 10 ms de CPU por petición | El bucle de IA es casi todo espera de red (no cuenta como CPU); PBKDF2 de 100k vueltas sí consume CPU: vigilar. |
| Workers KV | gratis (sin comprobar) | 1.000 escrituras/día, 100.000 lecturas/día | **El cuello real**: temas, bolsillo, altas, `/c` y `/r` escriben en KV. Ver FIABILIDAD. |
| Durable Objects (SQLite) | incluido en el gratuito | ~100.000 peticiones/día (sin comprobar) | Una instancia global: cuello de botella teórico a partir de cientos de peticiones/s. |
| Amazon Bedrock | plan gratuito AWS, 100 USD de crédito (28-11-2026 → 28-11-2027), sin tarjeta | Solo Sonnet 4.6 y Haiku 4.5 invocables | Modelos 5.x con 403; probablemente por ser cuenta del plan gratuito sin medio de pago (ver RADAR). |
| Tavily | gratis | 1.000 créditos/mes (≈500 búsquedas avanzadas) | Se agota antes que los créditos de AWS. |
| Anthropic API | saldo de consola, presupuesto 0 | — | Solo respaldo; hoy apagado por política de gasto. |
| Wikimedia Commons | público | uso razonable, sin clave | Bajo |

## 2. Arquitectura objetivo a 3 meses (hasta marzo de 2027)

Principio: **misma infraestructura (GitHub Pages + un Worker + Cloudflare gratis + Bedrock)**, pero el servidor pasa a mandar sobre la IA.

```
 Navegador (mesa/ en módulos ES: app.js, ia.js, temas.js, paneles/*.js, estilos/*.css)
   └─ POST /ia/pregunta {tema_resumen, pregunta, ctx}   ← solo DATOS, nunca prompts
   └─ POST /ia/analiza  {piezas}                        ← SSE: estado, fuentes, texto, json
 Worker
   ├─ prompts/*.js versionados (M1) + esquemas JSON (M9)
   ├─ proveedor: Bedrock (Sonnet 4.6 o Sonnet 5 si se habilita) │ herramienta «responder» con esquema
   ├─ búsqueda: buscador() con Tavily (y Brave/Exa como plan B tras evaluación)
   ├─ D1 «andalso»: cuentas, verificaciones, sesiones (tokens rotables), contadores diarios agregados
   ├─ KV solo para lecturas públicas (p:, n:, img:) y bolsillo
   ├─ Cron Trigger diario: resumen de gasto, limpieza, comprobación de Bedrock/Tavily (alerta por correo)
   └─ Correo saliente (verificar, recuperar contraseña) — M14
 tecnologia/EVALS ejecutado en cada cambio de prompt o modelo (workflow manual con secretos)
```

Entregables: M1 (prompts en el servidor), M3 (streaming real), M9 (salida estructurada), M14 (correo), Turnstile activo, `index.html` partido en módulos, pruebas en CI (Playwright en GitHub Actions con la API simulada).

## 3. Arquitectura objetivo a 12 meses (diciembre de 2027)

Cuando se acaben los créditos de AWS (28-11-2027 o antes) y haya ingresos:

- **Modelo**: lo que diga el banco de evaluación con el coste por pregunta respondida. Hipótesis de partida: Haiku 5.5 para análisis y extracción (0,10/0,50 USD por millón) y Sonnet 5.5 con `web_search_20260209` para investigar, por la API de Anthropic o por Claude Platform on AWS si se quiere factura de AWS.
- **Datos**: temas en D1 (una fila por tema y por pieza) para poder buscar, compartir temas y detectar «esto conecta con tu tema» en el servidor; R2 para imágenes de noticias publicadas.
- **Trabajo en segundo plano**: Queues + Cron para «novedades de tus temas» (una búsqueda al día por tema activo, con tope) y el resumen semanal por correo.
- **Observabilidad**: AI Gateway delante de los proveedores (registro, caché, límites) o, si no admite Bedrock con nuestra autenticación, registro propio en D1 + Workers Analytics Engine.
- **Cliente**: módulos con un empaquetado mínimo (esbuild en GitHub Actions) y pruebas de humo en cada push.
- **Pagos**: Stripe Checkout + webhook al Worker que marca el plan en D1 (coordinado con negocio y finanzas).
