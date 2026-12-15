# Accesos, servicios, modelos de IA y costes

Aquí no hay ninguna clave ni contraseña: solo qué existe, para qué sirve, dónde está guardado y quién puede verlo. Todas las cuentas son del fundador. El que siga el proyecto tendrá que pedirle acceso o que él configure las claves.

## Cuentas y servicios

| Servicio | Para qué | Identificador | Quién accede | Notas |
|---|---|---|---|---|
| **GitHub** | Código, historial, publicación de la web y del intermediario | Usuario `jrjulvez`, repositorio público `jrjulvez/andalso` | El fundador | Settings → Pages → Source = «GitHub Actions» (desde el 08-12-2026). Secreto del repositorio: `CLOUDFLARE_API_TOKEN` (para publicar el Worker, el dominio y el correo). |
| **Cloudflare** | Dominio `andalso.news` (comprado allí el 28-11-2026), DNS, Worker `api.andalso.news`, KV `PIEZAS`, Durable Object `Contador`, Turnstile (captcha del alta), Email Routing (`hola@andalso.news` reenviado a Gmail) | Cuenta del fundador | El fundador | Secretos del Worker: ver tabla de abajo. **No activar «Enable Access» en el Worker.** |
| **AWS** | IA por Amazon Bedrock con créditos; ilustraciones; bucket de vídeos | Cuenta 259487359697, correo hola@andalso.news, región principal eu-west-1 | El fundador | Plan gratuito con 100 USD de crédito (28-11-2026 a 28-11-2027). No puede cobrar a tarjeta. Gastado ~24,80 USD a 08-12. |
| **Anthropic (consola)** | Respaldo de la IA si Bedrock falla | Cuenta del fundador | El fundador | Gasto de pago autorizado: 0. |
| **Tavily** | Búsqueda web para la IA en Bedrock | Cuenta del fundador, plan gratuito | El fundador | El 08-12 avisó de que se había gastado el 80 % del cupo de diciembre; desde entonces todo en modo básico (`TAVILY_SOLO_BASICO` en `proxy/worker.js`). |
| **Gmail del fundador** | Recibe `hola@andalso.news` y los avisos de AWS, Tavily y Cloudflare | Del fundador | El fundador | |
| **Wikimedia Commons** | Fotos con licencia abierta (solo lugares y objetos) | Sin cuenta | Público | Se cargan desde el navegador. |
| **Claude (dos cuentas)** | El trabajo de desarrollo hasta el 08-12 | Cuentas del fundador | El fundador | Se turnaban y se coordinaban con `docs/TRASPASO.md`. |

## Secretos y variables del Worker (Cloudflare → Workers → el Worker → Settings → Variables)

| Nombre | Tipo | Qué es |
|---|---|---|
| `ANTHROPIC_API_KEY` | secreto | Clave de la API de Anthropic (respaldo) |
| `BEDROCK_API_KEY` | secreto | Clave de Amazon Bedrock |
| `TAVILY_API_KEY` | secreto | Clave de Tavily |
| `CODIGO` | secreto | Código maestro: administra invitaciones y estadísticas. Nunca se pega en el chat ni en el repo |
| `TURNSTILE_SECRET` / `TURNSTILE_SITEKEY` | secreto / variable | Captcha del alta de cuentas |
| `SIN_CUPO` | secreto | Cuentas sin límite de preguntas (la del fundador, por huella del correo) |
| `CUPO_DIARIO` | variable | Preguntas al día por cuenta |
| `ORIGENES` | variable | Webs que pueden usar el intermediario (además de andalso.news) |
| `APP_URL`, `REINTENTO_ESCALA` | variables | Dirección de la app y ajuste de reintentos |
| `PIEZAS` | enlace KV | Almacén: cuentas, temas (`/temas`), bolsillo, piezas, cupos |

## Modelos de IA y dónde se usan

- **La app pide** `claude-haiku-5-5` (casi todo) y `claude-sonnet-5-5` («a fondo»). Ver `mesa/v2/motor.js` y `motor/articular.js`.
- **En Bedrock, la cuenta solo tiene** Claude Sonnet 4.6 y Haiku 4.5. El Worker los cambia solo (`BEDROCK_EQUIV` en `proxy/worker.js`): Sonnet 5.5 → `eu.anthropic.claude-sonnet-4-6`, Haiku 5.5 → `eu.anthropic.claude-haiku-4-5-20251001-v1:0`. AWS Support denegó el acceso a los 5.5 (caso 179590539400421, 03-12-2026).
- **Capacidad:** 10 peticiones por minuto en eu-west-1. AWS denegó subirla el 08-12 (casos 179674421500821 y 179674432400798). Por eso `ops_a_la_vez` no se sube.
- **Ilustraciones:** Stability Control Sketch por Bedrock (`IL_MODELOS`, perfil `us.`, 0,08 USD por imagen), ruta `/ilustra`, tope total 5 USD y 8 al día por cuenta.
- **Vídeo:** Nova Reel, sin activar. Bucket S3 `andalso-videos-259487359697` (us-east-1, privado, se borra todo a los 30 días). Falta conectarlo y el sí del fundador.
- **Búsqueda:** Tavily (modo básico desde el 08-12) cuando la IA va por Bedrock; la herramienta `web_search` de Anthropic cuando va por la API de Anthropic.
- **Fotos:** Wikimedia Commons, filtro de licencias abiertas y sin personas.

## Costes y política de gasto

- **Política vigente:** 0 € además de los 100 USD de créditos de AWS; Anthropic de pago a 0; Tavily gratis. Nada automático que gaste sin orden del fundador.
- **Gastado en AWS:** 0,14 USD en noviembre y unos 24,80 USD a 08-12 (casi todo Sonnet). Quedaban unos 75,20 USD.
- **El fundador calcula unos 500-509 USD** gastados en total en el proyecto (sobre todo en el uso de Claude para desarrollarlo).
- Detalle: `finanzas/` (`CAJA.md`, `INVENTARIO.md`, `PRESUPUESTO.md`, `UNITARIA.md`, `INFORME-2026-11.md`).

## Al lanzar (orden del fundador, 08-12-2026)

- Volver a una búsqueda de calidad (Tavily avanzado o de pago) y quitar `TAVILY_SOLO_BASICO`.
- Cambiar de plan de AWS o hablar con un gestor de cuenta para tener más capacidad y los modelos 5.5.
- Registros y alertas del servidor accesibles sin el código maestro.
- Revisar los topes de gasto con ingresos reales.
