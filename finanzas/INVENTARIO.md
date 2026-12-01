# Inventario de servicios y costes

Lo lleva el director financiero. Revisado el **30-11-2026**. Cada cifra lleva su fuente; lo que es estimación va marcado como **(est.)**.

> Nota de método: desde esta sesión no se pueden abrir directamente aws.amazon.com, docs.tavily.com ni developers.cloudflare.com (la red de la sesión lo bloquea). Los precios se han comprobado con búsqueda web el 30-11-2026 sobre esas mismas páginas oficiales. Donde la única fuente es un tercero, se dice. Conviene volver a mirar las dos cifras marcadas «⚠ confirmar» en la consola correspondiente.

## Resumen

| # | Servicio | Para qué | Plan | Coste fijo | Coste variable | Límite gratuito | Quién paga | Riesgo si se pasa |
|---|---|---|---|---|---|---|---|---|
| 1 | **Amazon Bedrock** (AWS) | La IA: Claude Sonnet 4.6 y Haiku 4.5 | Plan gratuito de AWS (Free plan) con 100 USD de créditos | 0 | Por token (ver tabla 1) | 100 USD de créditos | Créditos de AWS | Al gastar los créditos **el plan gratuito caduca** y la cuenta se cierra (90 días para pasar a pago) |
| 2 | **API de Anthropic** | Respaldo de la IA (Sonnet 5.5 / Haiku 5.5 + búsqueda) | Prepago en la consola | 0 | Por token y por búsqueda | — (tope en el Worker: 0 USD) | Saldo prepagado del fundador | Hoy imposible: el Worker no llama con presupuesto 0 |
| 3 | **Tavily** | Búsqueda web para Bedrock | Gratuito («Researcher») | 0 | 1 crédito la búsqueda básica, 2 la avanzada | 1.000 créditos al mes | Nadie | Sin búsqueda hasta el mes siguiente (el Worker para en 1.000) |
| 4 | **Cloudflare Workers** | El intermediario `api.andalso.news` | Free (se supone; ⚠ confirmar) | 0 | — | 100.000 peticiones al día | Nadie | Error 1027: la app deja de responder hasta las 00:00 UTC |
| 5 | **Cloudflare KV** (`PIEZAS`) | Piezas, bolsillo, temas, cuentas, configuración | Free | 0 | — | 100.000 lecturas, **1.000 escrituras**, 1.000 borrados y 1.000 listados al día; 1 GB | Nadie | Fallan las escrituras: no se guardan temas ni bolsillo |
| 6 | **Cloudflare Durable Objects** (`CONTADOR`) | Cupos, gasto y eventos (atómicos) | Free (SQLite) | 0 | — | 100.000 peticiones, 13.000 GB·s, 5 M filas leídas, 100.000 filas escritas al día; 5 GB | Nadie | Fallan los contadores: cupos y tope de gasto dejan de funcionar |
| 7 | **Cloudflare DNS y Email Routing** | Dominio y `hola@andalso.news` | Free | 0 | — | Sin límite práctico | Nadie | — |
| 8 | **GitHub Pages** | La web `andalso.news` | Gratis (repositorio público) | 0 | — | 100 GB de tráfico al mes (blando), sitio ≤ 1 GB | Nadie | GitHub puede dejar de servirla o pedir un CDN |
| 9 | **GitHub Actions** | Publicar el Worker, comprobaciones | Gratis (repositorio público) | 0 | — | Ilimitado en repos públicos | Nadie | — |
| 10 | **Dominio `andalso.news`** | Identidad | Registro anual | **≈ 25 USD/año (est.)** | — | — | El fundador (tarjeta) | Perder el dominio |
| 11 | **Wikimedia Commons** | Fotos | Gratis | 0 | — | — | Nadie | — |
| 12 | **Agentes de Claude** (Claude Code) | Construir and also | Plan o gasto de la organización | ⚠ dato que falta | Por uso | Límite mensual de la organización | El fundador | Se paran todos los agentes a la vez (ya pasó una vez) |
| 13 | **Chrome Web Store** (futuro) | Publicar la extensión | — | 5 USD una vez | — | — | El fundador | Solo cuando se decida |

**Gasto en dinero hoy: 0 € al mes**, salvo el dominio (anual) y lo que cueste la organización de Claude (falta el dato).

---

## 1. Amazon Bedrock (los créditos de AWS)

- **Cuenta**: la de `hola@andalso.news` (número en `CLAUDE.md`). Región `eu-west-1`, perfiles de inferencia `eu.` (geográficos).
- **Modelos habilitados**: Claude Sonnet 4.6 (`eu.anthropic.claude-sonnet-4-6`) y Claude Haiku 4.5. Sonnet 5.5 y Haiku 5.5 dan 403 (caso de soporte abierto).
- **Precio publicado** (bajo demanda, por millón de tokens):

| Modelo | Entrada | Salida | Lectura de caché | Escritura de caché | Fuente |
|---|---|---|---|---|---|
| Sonnet 4.6 | 3,00 USD | 15,00 USD | 0,30 USD | 3,75 USD | [AWS Marketplace, ficha de Sonnet 4.6](https://aws.amazon.com/marketplace/pp/prodview-o6w4hyizv7g64) (30-11-2026) |
| Haiku 4.5 | 1,00 USD | 5,00 USD | 0,10 USD | 1,25 USD | [Precios de Bedrock](https://aws.amazon.com/bedrock/pricing/) vía búsqueda (30-11-2026) |

- ⚠ **Recargo regional**: varias fuentes de terceros ([clauder-navi](https://www.clauder-navi.com/en/bedrock-claude-cost/)) dicen que los puntos regionales y geográficos cuestan **un 10 % más** que el global en Sonnet 4.5, Haiku 4.5 y posteriores (Haiku 4.5 regional: 1,10 / 5,50). Usamos `eu.`. El contador del Worker (`PRECIOS_BEDROCK`) cuenta 3/15 y 1/5, así que **puede quedarse corto hasta un 10 %**. Confirmar en la factura de diciembre.
- **Créditos**: 100 USD. `CLAUDE.md` dice que son del 28-11-2026 al 28-11-2027.
- ⚠ **El plan gratuito caduca antes que los créditos.** Según las [condiciones del plan gratuito de AWS](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html) y sus [términos](https://aws.amazon.com/free/terms), una cuenta del plan gratuito caduca **a los seis meses de abrirse o cuando se acaban los créditos, lo que ocurra antes**. Después hay 90 días para pasar a un plan de pago; si no, AWS borra la cuenta. Si la cuenta se abrió el 28-11-2026, la fecha límite es en torno al **28-05-2027**. Pasar a pago conserva los créditos que queden, pero exige tarjeta.
- ⚠ **¿Cubren los créditos a Claude?** Los modelos de Anthropic en Bedrock se venden a través de AWS Marketplace. En [re:Post de AWS](https://repost.aws/questions/QUrl2nATrQRWi1g2CV5ra5eA/claude-opus-4-5-is-being-billed-under-aws-marketplace) se dice que los créditos promocionales no cubren los cargos de Marketplace y hay casos de modelos que se facturaron así. Sonnet 4.5 y Haiku 4.5 sí aparecían cubiertos. **Hay que ver en Billing que el gasto de Sonnet 4.6 se descuenta de los créditos.**
- **Dónde se mira**: consola de AWS → Billing and Cost Management → **Credits** (saldo y caducidad) y → **Bills** (detalle por servicio). En la app: `GET /cfg` → `gastado_aws` (estimación propia del Worker) y el cuadro de mando `finanzas/cuadro/`.
- **Tope en el Worker**: `presupuesto_aws` = 100 USD en total (no por mes). Al llegar, Bedrock se corta para todos, también para el maestro.

## 2. API de Anthropic (respaldo)

| Modelo | Entrada | Salida | Lectura de caché | Fuente |
|---|---|---|---|---|
| Sonnet 5.5 | 2,00 USD | 10,00 USD | 0,10 USD | Tabla de precios de Anthropic (documentación de la API, a 03-11-2026) |
| Haiku 5.5 | 0,10 USD | 0,50 USD | — | Ídem (hasta 100.000 tokens de entrada; 0,50 / 2,50 por encima) |
| Sonnet 4.6 / Haiku 4.5 | 3 / 15 · 1 / 5 | | | Ídem |
| Búsqueda web | 10 USD por 1.000 búsquedas | | | Ídem (el Worker usa 0,01 por búsqueda) |

- **Uso hoy**: ninguno. `presupuesto` (tope mensual de la API de pago) = **0**, también para el maestro. Con 0, el Worker ni siquiera llama.
- **Dónde se mira**: console.anthropic.com → Settings → **Billing** (saldo) y → **Usage** / **Cost**. En la app: `/cfg` → `gastado_mes`.
- Riesgo: el saldo prepagado de la consola suele caducar al año de comprarse (⚠ confirmar la fecha en Billing). Si caduca sin usarse, se pierde.

## 3. Tavily (búsqueda web)

- **Plan**: gratuito, **1.000 créditos al mes**, sin tarjeta. Búsqueda básica = 1 crédito, avanzada = 2. Pago por uso: 0,008 USD por crédito. Fuente: [Tavily, créditos de la API](https://docs.tavily.com/documentation/api-credits) (30-11-2026).
- **Cómo lo usa el Worker**: avanzada (8 resultados, 3 fragmentos por fuente) mientras el contador del mes esté por debajo de 700 créditos, básica de 700 a 1.000, y nada al llegar a 1.000. Eso da **650 búsquedas al mes** (350 avanzadas y 300 básicas).
- ⚠ El contador del Worker (`tavily:AAAA-MM`) se reinicia el día 1 de cada mes en UTC; Tavily puede reiniciar en la fecha de alta de la cuenta. Si no coinciden, Tavily puede negarse antes de lo previsto (la app lo trata como «la búsqueda ha fallado»). Comprobar la fecha de reinicio en el panel de Tavily.
- ⚠ No activar el pago por uso: con él, pasar de 1.000 créditos cobra a tarjeta.
- **Dónde se mira**: app.tavily.com → panel (uso del mes). En la app: `/cfg` → `tavily_mes`.

## 4–7. Cloudflare

Fuentes (30-11-2026): [límites de Workers](https://developers.cloudflare.com/workers/platform/limits), [límites de KV](https://developers.cloudflare.com/kv/platform/limits), [precios de KV](https://developers.cloudflare.com/kv/platform/pricing), [precios de Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing), [plan gratuito de Durable Objects](https://developers.cloudflare.com/changelog/2025-04-07-durable-objects-free-tier).

- **Workers Free**: 100.000 peticiones al día (se reinicia a las 00:00 UTC). Al pasarse, error 1027.
- **KV Free**: 100.000 lecturas al día; **1.000 escrituras al día** (a claves distintas; a una misma clave, 1 por segundo); 1.000 borrados y 1.000 listados al día; 1 GB. Al pasarse, fallan esas operaciones. Desde que los contadores van en el Durable Object, en KV quedan las escrituras de temas sincronizados (`/temas`, una por tema cambiado), bolsillo, piezas, cuentas y configuración.
- **Durable Objects Free** (solo SQLite): 100.000 peticiones, 13.000 GB·s, 5 M filas leídas y 100.000 filas escritas al día; 5 GB. Cada pregunta a la IA hace unas **10–12 peticiones** al contador (cupo, cupo global, evento, gasto de AWS, Tavily…). Da para unas 8.000 preguntas al día: muy por encima del tope de 300.
- **Plan de pago** (Workers Paid): 5 USD al mes. No hace falta hoy.
- **Dónde se mira**: dash.cloudflare.com → Workers & Pages → `andalso` → **Metrics**; → Storage & Databases → **KV** → `andalso-piezas` → Metrics; → **Durable Objects** → `Contador`. Y Manage account → **Billing** para confirmar que el plan es Free.

## 8–9. GitHub

- **Pages**: tráfico blando de 100 GB al mes, sitio publicado ≤ 1 GB, 10 compilaciones por hora. Fuente: [límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) (30-11-2026). `mesa/index.html` y las fuentes pesan poco: con ~1 MB por visita, 100 GB son unas 100.000 visitas al mes.
- **Actions**: gratis e ilimitado en repositorios públicos.

## 10. Dominio

- `andalso.news`, con la zona en Cloudflare. Cloudflare Registrar cobra a precio de coste ([Cloudflare Registrar](https://www.cloudflare.com/products/registrar/)); un comparador lo pone en **25,20 USD al año** ([domainoffer.net](https://domainoffer.net/tld/news/cloudflare), tercero, no verificado). Otros registradores: 18–41 USD.
- ⚠ Falta saber en qué registrador está, la **fecha de renovación** y si está en renovación automática. Mirar en dash.cloudflare.com → Domain Registration (o en el registrador donde se compró).

## 12. Los agentes de Claude que construyen and also

- Es **el coste real más probable hoy** y el único que ya ha tocado techo: la organización llegó una vez a su límite de gasto mensual y se pararon los agentes.
- Referencia de precio: Claude Opus 5.5 cuesta 4 USD por millón de tokens de entrada y 20 de salida en la API (tabla de Anthropic a 03-11-2026). Una sesión larga de un agente (leer el repositorio, probar con capturas, escribir) mueve fácilmente varios millones de tokens. **(est.)** Entre 5 y 40 USD por sesión larga si se factura por uso.
- Hoy trabajan en paralelo al menos seis agentes (rediseño, paneles, marca, negocio, comunidad, finanzas).
- **Dónde se mira**: claude.ai → Settings → **Usage** (o **Organization → Billing / Usage** si es una organización), o console.anthropic.com → Usage si Claude Code va con clave de API.
- **Lo que necesito del fundador**: qué plan tiene la organización (cuota fija o por uso), cuál es el límite mensual y cuánto se ha gastado en noviembre. Con eso lo meto en el presupuesto.

## Riesgos que no son una factura pero cuestan dinero

| Riesgo | Por qué | Qué lo frena hoy |
|---|---|---|
| Abuso de cuentas | Altas abiertas, 12 por hora y por IP (auditoría M1); cada cuenta puede gastar hasta ~0,42 USD por pregunta con 6 búsquedas | Cupo de 5 al día por cuenta y 300 al día en total; tope de 100 USD |
| Contador de AWS optimista | No cuenta el recargo regional ni las llamadas de `/diag` | Revisar la factura real y ajustar con `ajuste_aws` en `/cfg` |
| Caducidad del plan gratuito de AWS | Seis meses o fin de créditos | Nada: es la decisión 1 del informe |
| Un solo proveedor de IA de verdad | Si Bedrock falla y el respaldo está a 0, no hay IA | Aceptado mientras dure la fase de pruebas |
