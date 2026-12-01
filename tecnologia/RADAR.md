# Radar de tecnología

Consultado el **1-12-2026** con búsqueda web. `docs.aws.amazon.com` y `aws.amazon.com` no se pudieron abrir desde esta sesión (red restringida): lo de AWS sale de resúmenes de búsqueda y de la documentación de Anthropic sobre Bedrock, y se marca **(verificar)** donde haga falta. Política vigente: 0 € adicionales; cualquier cosa con coste pasa antes por finanzas.

Anillos: **ADOPTAR** (hacerlo ya), **PROBAR** (prueba acotada con el banco de evaluación), **VIGILAR**, **EVITAR**.

## 1. Modelos

### Lo que hay hoy en cada sitio

| Modelo | API Anthropic (USD/M entrada/salida) | Amazon Bedrock | Notas |
|---|---|---|---|
| Sonnet 5.5 (`claude-sonnet-5-5`) | 2 / 10 (caché leída 0,10) | Sí, desde el 28-09-2026: `global.` y `eu.anthropic.claude-sonnet-5-5`; la ficha de AWS lista eu-west-1 | Acceso en Bedrock **«según criterios del modelo»** (no abierto a todos). Nuestra cuenta: 403. |
| Haiku 5.5 (`claude-haiku-5-5`) | 0,10 / 0,50 (≤100K tokens; 0,50/2,50 por encima) | Sí, desde el 7-10-2026: perfiles US, EU, AU, JP y global | Igual: acceso con criterios. Nuestra cuenta: 403. Terceros listan ≈0,11/0,55 en Bedrock US (verificar). |
| **Sonnet 5** (`claude-sonnet-5`) | 2 / 10 | **Abierto a todos los clientes de Bedrock** | **No lo hemos probado**: `/diag` no lo incluye. Es la pieza clave de este radar. |
| Sonnet 4.6 | 3 / 15 | Sí (lo que usamos) | |
| Haiku 4.5 | 1 / 5 | Abierto a todos (lo que usamos) | Diez veces más caro que Haiku 5.5. |
| Opus 5.5 | 4 / 20 | Con criterios | Fuera de presupuesto para el uso diario. |
| Opus 4.8 / 4.7, Fable 5 / 5.1 | 5/25 · 10/50 | Abiertos a todos | Caros para nosotros. |

Fuentes: documentación de Anthropic «Claude in Amazon Bedrock» (tabla de acceso: «Claude Fable 5.1, Claude Fable 5, Claude Opus 4.8, Claude Sonnet 5, Claude Opus 4.7 y Claude Haiku 4.5 están abiertos a todos los clientes de Amazon Bedrock»; Sonnet 5.5 y Haiku 5.5 «See Access») — https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock (consultado 1-12-2026). Ficha de AWS de Sonnet 5.5 — https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-sonnet-5-5.html. Lanzamientos: https://aws.amazon.com/blogs/machine-learning/introducing-claude-sonnet-5-5-on-aws/ y https://aws.amazon.com/blogs/machine-learning/introducing-claude-haiku-5-5-on-aws/ ; https://dev.classmethod.jp/en/articles/bedrock-claude-haiku-5-5/ (7-10-2026). Precios de la API de Anthropic: tabla de modelos del SDK (cacheada el 3-11-2026).

### Por qué nos da 403 «not available for this account»
- Hay hilos abiertos en AWS re:Post con el mismo error para Sonnet 5, Opus 5 y Opus 4.8 aunque la consulta de disponibilidad diga «AUTHORIZED / AVAILABLE»; sin solución publicada; AWS deriva a soporte — https://www.repost.aws/questions/QU73Bi640YS5yHWmeEB1N3wA/ y https://www.repost.aws/questions/QUyEDUsD7kSH6nwwvuUJW6Ew/.
- Los requisitos que cita AWS para modelos de Anthropic: formulario de primer uso, permisos de AWS Marketplace y **un medio de pago válido** — https://repost.aws/knowledge-center/bedrock-invokemodel-api-error. Hay casos de cuentas del plan gratuito que no pueden invocar modelos aunque tengan créditos — https://repost.aws/questions/QUVWlefPDYTwWener8kkHmcw/.
- **Hipótesis (no comprobada)**: los modelos con «criterios de acceso» (5.5) exigen una cuenta de pago o con medio de pago; la nuestra es del plan gratuito y no puede cobrar a tarjeta. Pasar a plan de pago podría habilitarlos pero rompe la política de 0 € si se agotan los créditos: decisión de finanzas y del fundador.
- **Lo que sí podemos probar gratis**: Sonnet 5 (`eu.anthropic.claude-sonnet-5` en bedrock-runtime, o `anthropic.claude-sonnet-5` en bedrock-mantle) figura como abierto a todos. Añadirlo a `/diag` (propuesta P2) y, si responde, medirlo con el banco frente a Sonnet 4.6. Mismo precio en la API de Anthropic que Sonnet 5.5 (2/10) y un tercio menos que Sonnet 4.6; el precio en Bedrock está **por verificar**.

### Endpoints de Bedrock (importa para coste y funciones)
- Usamos `bedrock-runtime` (InvokeModel) con el perfil `eu.`. Existe `bedrock-mantle` (`https://bedrock-mantle.{región}.api.aws/anthropic/v1/messages`), con la **misma forma que la API de Anthropic**, que admite caché de prompt, **salidas estructuradas**, pensamiento y herramientas, pero **no** herramientas de servidor (búsqueda web, ejecución de código) ni lotes — misma página de Anthropic.
- Precio: el endpoint **global** no tiene recargo; los **regionales** llevan un **10 % de recargo** (misma página). Usar `global.` abarata un 10 %, pero los datos pueden procesarse fuera de la UE: valorar con RGPD (hoy `eu.` es la opción prudente; el recargo cuesta ≈1 céntimo por pregunta).
- Claude Platform on AWS (operado por Anthropic, con búsqueda web y todo lo de la API) factura por **AWS Marketplace** en CCU — https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws. Es improbable que los créditos promocionales cubran Marketplace (verificar con AWS); no sirve mientras la cuenta no pueda pagar.

### Radar de modelos
| Anillo | Qué | Por qué |
|---|---|---|
| ADOPTAR | Seguir con Sonnet 4.6 + Haiku 4.5 en Bedrock mientras duren los créditos | Es lo único invocable y gratis para nosotros. |
| PROBAR | **Sonnet 5 en Bedrock** (abierto a todos) | Posible salto de calidad sin coste extra y quizá más barato por token. Primero `/diag`, después banco de evaluación. |
| PROBAR | Haiku 5.5 / Sonnet 5.5 en la API de Anthropic con el banco (≈1,5 USD, ver EVALS) | Para la comparativa pendiente y para decidir el plan post-créditos. Requiere «sí» de finanzas. |
| VIGILAR | Respuesta al caso de AWS 179590539400421 | Si habilitan 5.5 en la cuenta, cambiar `BEDROCK_EQUIV` tras pasar el banco. |
| VIGILAR | Modelos de OpenAI en `bedrock-mantle` (ya en `/diag`) | Pagan con los mismos créditos; solo si el banco los justifica. Coherencia de marca y neutralidad: evaluar. |
| EVITAR | Opus / Fable para el uso diario | 2–5 veces el coste sin necesidad demostrada. |

## 2. Búsqueda

| Opción | Precio | Gratis | Calidad para nosotros | Anillo |
|---|---|---|---|---|
| **Tavily** (hoy) | 0,008 USD/crédito; básica 1, avanzada 2 | 1.000 créditos/mes sin tarjeta | Buena, con modo noticias y plazo; textos por fuente | ADOPTAR (ya está) |
| **Búsqueda web de Anthropic** `web_search_20260209` / `_20260318` | 10 USD / 1.000 búsquedas + tokens | No | Filtrado dinámico (menos tokens), citas exactas; **no existe en Bedrock** | PROBAR en la comparativa |
| **Brave Search API** | ≈5 USD / 1.000 | 5 USD de crédito al mes (≈1.000 búsquedas), con tarjeta | Índice propio, sin texto largo por resultado (habría que pedir extractos) | VIGILAR (plan B si Tavily se agota; exige tarjeta) |
| **Exa** | 7 USD / 1.000 (con contenidos, 10 resultados); Deep 12–15 USD | 20 USD al alta + 10 USD/mes (según su documentación; terceros discrepan) | Búsqueda semántica, buena para «estudio» y contexto | PROBAR como segundo buscador en el banco (gratis dentro de su crédito) |

Fuentes: Tavily — https://docs.tavily.com/guides/api-credits y https://help.tavily.com/articles/8816424538-pricing ; Anthropic — https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool (10 USD/1.000, versiones 20250305, 20260209, 20260318; no en Bedrock); Brave — https://api-dashboard.search.brave.com/documentation/pricing ; Exa — https://exa.ai/docs/reference/pricing y https://exa.ai/docs/changelog/pricing-update.md. Todo consultado el 1-12-2026.

Cuenta rápida: con Tavily avanzada a 2 créditos y unas 2 búsquedas por pregunta, el plan gratuito da para **≈250 preguntas al mes**: se acaba antes que los créditos de AWS (≈700–900 preguntas). Medida: usar avanzada solo en preguntas de actualidad y básica en «estudio» (P7 en PROPUESTAS).

## 3. Infraestructura Cloudflare

| Servicio | Gratis | Para qué nos sirve | Anillo |
|---|---|---|---|
| Workers KV | 100.000 lecturas y **1.000 escrituras/día** (a claves distintas); 1 escritura/s a la misma clave | Piezas públicas, bolsillo | ADOPTAR, pero **sacar de KV lo que escribe mucho** |
| Durable Objects (SQLite) | 100.000 peticiones/día, 13.000 GB-s/día, 50 M filas leídas y 100.000 escritas/día, 5 GB | Ya lo usamos para cupos y gasto | ADOPTAR (ya está) |
| D1 | 10 bases, 500 MB por base, 5 GB por cuenta; desde el 1-9-2026 las consultas fallan al pasar el límite diario de filas | Cuentas, sesiones, verificaciones, temas consultables | PROBAR (migración de cuentas y temas) |
| Queues | Disponible en el plan gratuito desde el 4-2-2026 | «Novedades de tus temas», reintentos de correo | VIGILAR (cuando haya novedades reales) |
| Cron Triggers | 5 por cuenta en el gratuito (verificar), 15 min por ejecución | Resumen diario de gasto, comprobación de Bedrock/Tavily, limpieza | ADOPTAR |
| AI Gateway | 100.000 registros en total en el gratuito (cuentas antiguas); proveedor sin recargo; prevención de fuga de datos gratis | Registro, caché y límites de llamadas a la IA | PROBAR solo con la API de Anthropic; con Bedrock y clave Bearer **sin comprobar** |
| Email Service (envío) | Envío a cualquier destinatario **requiere Workers de pago** (beta); envío a direcciones verificadas, gratis | M14 (verificar correo, recuperar contraseña) | VIGILAR; alternativa gratuita: Resend (3.000/mes) o Brevo (300/día) **(verificar)** |
| Turnstile | Gratis | Altas de cuentas (M1) | ADOPTAR ya (está preparado en el código) |
| R2 | 10 GB gratis (de memoria; verificar) | Imágenes de noticias publicadas | VIGILAR |

Fuentes: KV — https://developers.cloudflare.com/kv/platform/limits ; D1 — https://developers.cloudflare.com/d1/platform/limits y https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/ ; Durable Objects y Workers — https://developers.cloudflare.com/workers/platform/pricing/ ; Queues — https://developers.cloudflare.com/changelog/post/2026-02-04-queues-free-plan/ ; Cron — https://developers.cloudflare.com/workers/platform/limits ; AI Gateway — https://developers.cloudflare.com/ai-gateway/reference/pricing ; Email Service — https://developers.cloudflare.com/email-service/platform/pricing/ (consultados el 1-12-2026).

## 4. Desarrollo y pruebas

| Anillo | Qué | Por qué |
|---|---|---|
| ADOPTAR | Playwright con la API simulada (ya existe) en un workflow de GitHub Actions | Hoy las pruebas solo corren a mano; 49 comprobaciones pasan en 2 minutos. |
| ADOPTAR | Salidas estructuradas (Anthropic `output_config.format`; en Bedrock, herramienta «responder» con esquema o `bedrock-mantle`) | Elimina `jsonTolerante` y las piezas perdidas (M9). |
| PROBAR | `wrangler dev` + Miniflare con pruebas del Worker (KV y DO simulados) | El Worker no tiene ninguna prueba automática. |
| PROBAR | esbuild para unir módulos de `mesa/` en un archivo | Permite partir `index.html` sin cambiar el despliegue. |
| EVITAR | Frameworks (React, Next…) | Reescritura sin beneficio para el usuario; el problema es el orden, no la herramienta. |
