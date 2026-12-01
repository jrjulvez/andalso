# Propuestas de mejora (lista viva)

Ordenadas por prioridad = impacto / (esfuerzo × riesgo), con el coste como filtro (política: 0 € adicionales; todo gasto pasa por finanzas). Esfuerzo en días de trabajo de un agente con pruebas. Ninguna se aplica sin el visto bueno del fundador; las que tocan `proxy/` o `mesa/index.html` se coordinan con quien lleve esos archivos.

| # | Propuesta | Impacto | Esfuerzo | Coste | Riesgo | Siguiente acción |
|---|---|---|---|---|---|---|
| **P1** | **Blindaje inmediato**: bajar `cupo_cuentas_dia` de 300 a ~40, activar Turnstile en el alta, `urlSegura()` + CSP | Alto (cierra la vía de agotar los 100 USD en 3 días y el robo de token por enlace) | 0,5 d | 0 | Bajo | Fundador: `POST /cfg {"cupo_cuentas_dia":40}` con el código maestro; crear el widget de Turnstile (gratis) y pasar la clave pública. |
| **P2** | **Probar Sonnet 5 en Bedrock** (abierto a todos los clientes, mismo precio de API que Sonnet 5.5) | Alto (posible salto de calidad sin coste) | 0,3 d | ≈1 USD de créditos AWS | Bajo | Añadir `eu.anthropic.claude-sonnet-5` y `anthropic.claude-sonnet-5` (mantle) a `diagBedrock`; si responde, cabecera `x-andalso-modelo` **solo para el maestro** que elija la equivalencia y pasar el banco de evaluación A/B. |
| **P3** | **M1 · Prompts en el servidor** (diseño abajo) | Muy alto (seguridad, coste, una sola fuente de prompts) | 3 d | 0 | Medio | Empezar por la ruta del Worker compatible hacia atrás; luego la app. |
| **P4** | **Medir y avisar**: latencia en el evento `fin`, contador de escrituras KV, Cron diario con resumen y alertas por correo a dirección verificada | Alto (hoy no sabemos si va lento o falla) | 1 d | 0 | Bajo | Añadir `crons` y `send_email` al `wrangler.toml` de `worker.yml`. |
| **P5** | **Escrituras KV bajo control**: subir temas cada ≥30 s y al salir; `GET /c` sin escribir; cupo de escrituras por código en el DO; después, cuentas y temas a D1 | Alto (el límite de 1.000/día es el primer techo al crecer) | 1 d (+3 d D1) | 0 | Medio | Contador primero (P4) para saber cuánto falta para el techo. |
| **P6** | **M9 · Salida estructurada** (diseño abajo) | Alto (fin de piezas perdidas y del reparador) | 1,5 d | 0 | Medio | Tras P3, en las mismas rutas. |
| **P7** | **Tavily más eficiente**: avanzada solo para `tipo:noticias`, básica para «general»/estudio; caché de resultados 24 h por consulta normalizada en el DO (SQLite) | Medio-alto (≈2× preguntas con el mismo plan gratuito) | 0,5 d | 0 | Bajo | Medir antes/después con el banco (calidad de fuentes) y `tavily_mes`. |
| **P8** | **M3 · Streaming real del texto** (diseño abajo) | Alto en percepción (15–40 s sin ver texto) | 2 d | 0 | Medio | Prueba de concepto con `bedrock-mantle` (SSE estándar). |
| **P9** | **Caché de prompt en el bucle de Bedrock**: `cache_control` en el último bloque de cada vuelta | Medio (30–60 % menos de entrada en preguntas con búsqueda; hipótesis) | 0,3 d | 0 | Bajo | Activarlo y medir `cache_read_input_tokens` con el banco. |
| **P10** | **Pruebas en CI**: Playwright con API simulada + `node --check` y pruebas del Worker antes de publicar | Medio-alto (evita tumbar producción) | 1 d | 0 (minutos gratis de Actions) | Bajo | Workflow `pruebas.yml` en PR y antes de `worker.yml`. |
| **P11** | **M14 · Correo: verificar, recuperar contraseña** (diseño abajo) | Medio-alto (cuentas reales, menos abuso, base para el resumen semanal) | 2 d | 0 con plan gratuito de un proveedor de correo | Medio (nuevo proveedor) | Finanzas y fundador eligen proveedor; DNS (SPF/DKIM) en Cloudflare. |
| **P12** | **Partir `mesa/index.html`** (plan en DEUDA §2) | Medio (velocidad del equipo, menos conflictos) | 3–4 d | 0 | Medio | Tras cerrar la fase del rediseño. |
| **P13** | **Comparativa 4.6+Tavily frente a 5.5+búsqueda** (banco listo) | Alto para la decisión post-créditos | 0,2 d | ≈0,8 USD reales en Anthropic (+≈1 USD de créditos AWS) | Bajo | «Sí» de finanzas; el fundador ejecuta con su clave (ver EVALS/LEEME.md). |
| **P14** | Haiku 5.5 por la API de Anthropic para `analizaTema` (M6) | Medio (10× más barato que Haiku 4.5) | 0,3 d | ≈0,002 USD por análisis (gasto real) | Bajo | Solo si finanzas abre un presupuesto mínimo; antes, pasar el banco (`a1-analisis-apagon`). |
| **P15** | Descargar mis datos (RGPD, portabilidad) | Medio | 0,3 d | 0 | Bajo | Botón en «Tu cuenta» que une `/temas` y `/bolsillo` en un JSON. |

---

## Diseños técnicos de los pendientes de la auditoría

### M1 · Prompts en el servidor (P3)

**Hoy**: `pideIA(prompt, …)` manda el prompt entero; el Worker solo filtra.

**Diseño**:
- Nuevo módulo `proxy/prompts.js` (importado por `worker.js`; wrangler empaqueta módulos ES sin configuración extra) con una función por tarea que recibe **datos** y devuelve `{system, user, modelo, max_tokens, busquedas}`:
  - `pregunta(d)`: `d = {titulo, modo, estilo:{formas,nivel}, primera, secciones:[[k,n]], resumen:[{id,sec,titulo}], otros:[titulo], recorte, pregunta, hilo:[q]}`.
  - `analiza(d)`: `d = {titulo, piezas:[{id,fecha,titulo,texto}], hilo:[q]}` → Haiku, sin búsqueda.
  - `noticia(d)`: `d = {titulo, apartados:[{n, piezas:[{titulo,texto,fuentes:[n]}]}], fuentes:[{n,t,u}]}` → sin búsqueda.
- Rutas `POST /ia/pregunta`, `/ia/analiza`, `/ia/noticia`. Cada una valida tipos y longitudes (pregunta ≤ 300 caracteres, ≤ 60 piezas, texto ≤ 400 por pieza, ids `^[a-z0-9_-]{1,40}$`), arma el prompt, **elige el modelo y las búsquedas** (el cliente ya no decide) y reutiliza `llamarIA` y el NDJSON.
- `POST /` queda **solo para el maestro** (pruebas) durante la transición y se retira al final.
- Cliente: `pideTarea(ruta, datos, alAvanzar)` sustituye a `pideIA`; la respuesta mantiene la forma actual (`content[].text`) para que `jsonTolerante` siga valiendo hasta M9.
- Despliegue en 3 pasos sin cortes: (1) Worker con rutas nuevas y `/` intacto; (2) app usando rutas nuevas; (3) `/` cerrado para cuentas e invitados.
- Pruebas: las de Playwright simulan por ruta (`page.route('**/ia/pregunta')`); el banco de evaluación importa `proxy/prompts.js` y deja de copiar prompts.
- Beneficio extra: el sistema fijo del servidor permite caché de prompt estable (P9) y cerrar S3.

### M3 · Streaming real del texto (P8)

**Hoy**: NDJSON con eventos de estado (`busca`, `fuentes`, `redacta`); el texto llega entero al final.

**Diseño**:
- Pasar la llamada a Bedrock de `bedrock-runtime …/invoke` a **`bedrock-mantle` `/anthropic/v1/messages` con `stream: true`**, que habla SSE estándar (la forma de la API de Anthropic). Mismo Bearer (las claves de Bedrock valen en ambos endpoints si la identidad tiene `bedrock-mantle:CallWithBearerToken` y `bedrock-mantle:CreateInference`: **verificar en AWS**). Alternativa sin cambiar de endpoint: `invoke-with-response-stream`, que exige decodificar el formato binario `application/vnd.amazon.eventstream` (más código).
- En cada vuelta del bucle de búsqueda, el Worker lee el SSE y reenvía `content_block_delta` de texto como NDJSON `{e:'texto', t:'…'}`; las vueltas que acaban en `tool_use` siguen igual (busca → fuentes).
- Cliente: acumula `t` y cada 250 ms intenta `jsonTolerante` sobre lo acumulado; pinta `titulo` y `respuesta` según aparecen (ya son los primeros campos del esqueleto) y los `puntos` cuando se cierran. Si el parseo parcial falla, se queda el estado actual.
- Tope total de 90 s por pregunta en el Worker (M11): al pasarlo, cierra con lo que haya y `stop:'tiempo'`.
- Compatible hacia atrás: un cliente antiguo ignora `e:'texto'`.
- Medida de éxito: tiempo hasta el primer texto visible (objetivo < 8 s) en el banco (`lat_p50` del primer `texto`).

### M9 · Salida estructurada (P6)

**Diseño**:
- `proxy/esquemas.js`: esquema JSON por tarea (`pregunta`, `analiza`, `noticia`) con `additionalProperties:false`, `required` y longitudes máximas.
- **Bedrock con Sonnet 4.6 / Haiku 4.5 (invoke)**: herramienta `responder` con `input_schema` = esquema. Durante las vueltas de búsqueda, `tool_choice: auto` y la instrucción «cuando tengas la respuesta, llama a responder»; en la última vuelta (búsquedas agotadas o `end_turn` sin `responder`), una vuelta más con `tool_choice: {type:'tool', name:'responder'}` (permitido en 4.6/4.5). El resultado es `tool_use.input`, ya objeto.
- **Bedrock mantle / API de Anthropic con modelos 5.x**: `output_config: {format: {type:'json_schema', schema}}` (en Sonnet 5.5 y Opus 5.5 el `tool_choice` forzado da 400, así que no se usa la herramienta forzada).
- El Worker valida el objeto con el esquema (validador mínimo propio, sin dependencias), recorta longitudes, filtra URL no `https` (S2) y devuelve `{json:{…}, model, usage}`.
- Cliente: si llega `json`, lo usa; si no, `jsonTolerante` (transición). Se retira el reparador cuando el banco dé formato = 1 en el 100 % durante dos semanas.
- Con streaming (M3): el JSON llega por deltas de `input_json_delta` (herramienta) o de texto (formato); el cliente usa el parseo parcial igual.

### M14 · Correo: verificar la cuenta y recuperar la contraseña (P11)

**Proveedor** (decide finanzas/fundador; coste 0 en todos los casos):
- Cloudflare Email Service: envío a cualquiera **solo con Workers de pago** (beta) → descartado mientras sigamos en el plan gratuito.
- Un proveedor con plan gratuito por API HTTP (p. ej. Resend o Brevo; cupos gratuitos **por verificar**). Secreto `CORREO_API_KEY` en Cloudflare; registros SPF/DKIM/DMARC de `andalso.news` en Cloudflare DNS (los añade el fundador o el workflow `dominio.yml` con un paso nuevo). Remitente `hola@andalso.news` (la recepción ya funciona con Email Routing).

**Flujos** (en el Worker; datos en KV al principio, D1 cuando migren las cuentas):
1. **Alta**: crea la cuenta con `verificada:false`, guarda `ver:<token32>` → `ku` con TTL 24 h y envía el enlace `https://andalso.news/?v=<token>`. Sin verificar: puede componer y guardar, pero **0 preguntas a la IA** (o 1 de prueba). `POST /cuenta/verificar {token}` marca la cuenta y borra el token.
2. **Recuperar**: `POST /cuenta/recuperar {email}` responde siempre `{ok:true}` (no revela si existe); si existe, `rec:<token32>` TTL 1 h y un uso, y correo con `https://andalso.news/?r=<token>`. `POST /cuenta/clave {token, clave}` guarda la nueva sal y hash **y rota el token de sesión** (cierra las demás sesiones).
3. **Cambiar contraseña** con sesión: `POST /cuenta/clave {clave_actual, clave}`.
4. **Límites**: 3 correos por dirección y hora y 20 por IP y día (contadores en el DO); Turnstile también en «recuperar».
5. **Borrar cuenta**: ya existe; añadir el borrado de sus noticias publicadas (`n:` con `duenio` igual).
- Textos de los correos: los redacta marca (castellano, sin tono corporativo).
- Pruebas: Worker con el proveedor simulado; Playwright para los tres flujos con la API simulada.
- Después, sobre la misma base: resumen semanal opcional (Cron + Queues) con «novedades de tus temas».
