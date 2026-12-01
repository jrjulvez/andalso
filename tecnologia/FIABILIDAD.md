# Fiabilidad

Cómo saber que and also funciona, enterarse antes que las personas cuando no, y qué hacer. Estado a 1-12-2026.

## 1. Qué se mide hoy
- **Eventos por día** en el Durable Object (`/stats`, solo maestro, 14 días): `llamada`, `bedrock`, `bedrock_fallo`, `tope`, `error_red`, `error_formato`, `error_ia`, `error_otro`, `alta`, `pregunta`…
- **Gasto**: `gastoaws:total` (estimado a partir de `usage`, ajustable con `ajuste_aws` para cuadrarlo con la consola), `gasto:<mes>` (Anthropic), `tavily:<mes>` (créditos).
- **Último error de Bedrock**: `bedrock:ultimo_error` en KV (3 días), visible en `/diag`.
- **Comprobación manual**: workflow «Comprobar web» (web, api, `/diag`, MX).

Lo que **no** se mide: latencia de las respuestas, tasa de error por ruta, escrituras de KV consumidas, errores del navegador (solo los que la app reporta con `/e`), disponibilidad continua.

## 2. Qué vigilar y umbrales

| Señal | Cómo obtenerla | Umbral de alerta |
|---|---|---|
| Fallos de Bedrock | `bedrock_fallo / (bedrock + bedrock_fallo)` en `/stats` | > 10 % en un día |
| Errores vistos por la persona | `error_*` / `pregunta` | > 5 % |
| Gasto de AWS | `gastado_aws` en `/cfg` frente a 100 USD | 50 %, 75 %, 90 %; y > 5 USD en un día |
| Créditos de Tavily | `tavily_mes` en `/cfg` | 700 (pasa a básica), 900 |
| Escrituras de KV | Panel de Cloudflare (Workers KV → métricas) o contador propio en el DO (P5) | 700/día |
| Peticiones del DO | Panel de Cloudflare | 70.000/día |
| Latencia de una pregunta | Registrar `ms` en el evento `fin` (P4) | p90 > 45 s |
| Altas | `alta` en `/stats` | > 30/día sin campaña (posible abuso) |
| Web y API arriba | Comprobación periódica (Cron, P4) de `https://andalso.news/` y `https://api.andalso.news/` | 2 fallos seguidos |

## 3. Alertas (propuesta, coste 0)
Un **Cron Trigger** diario (y otro cada hora para lo urgente) en el mismo Worker:
1. Lee los contadores del DO y `/cfg`.
2. Si algo pasa de umbral, envía un correo a una **dirección verificada** del fundador con `send_email` de Email Routing (gratis para direcciones verificadas de la cuenta; ver RADAR) y deja la alerta en KV `alerta:<día>` para enseñarla en `/stats`.
3. Una vez al día, el resumen: preguntas, errores, gasto del día y acumulado, créditos de Tavily, altas.

Requisito: añadir `[triggers] crons = [...]` y el binding `send_email` al `wrangler.toml` que genera `worker.yml`. Lo hace el fundador (o el agente que lleve `proxy/`) tras su visto bueno.

## 4. Puntos únicos de fallo y degradación

| Si cae… | Qué pasa hoy | Qué debería pasar |
|---|---|---|
| Bedrock (o se agota el crédito) | 429/5xx/403 → pasa a Anthropic, pero el presupuesto de Anthropic es 0 → «La IA está muy ocupada» (503). Al agotar los 100 USD: «and also ha gastado el presupuesto de pruebas». | Igual, más: mensaje claro en la app con lo que sí se puede hacer (componer, relacionar, bolsillo) y alerta al fundador. |
| Tavily (o sin créditos) | Devuelve texto «la búsqueda no está disponible» y el modelo responde sin fuentes («sin fuente»). | Alternar a un segundo buscador gratuito (Exa con su crédito mensual) si el banco lo valida; marcar en la respuesta que no hubo búsqueda. |
| KV sin escrituras (límite diario) | Fallan altas, sincronización y bolsillo hasta las 00:00 UTC; la app guarda en local y reintenta cada 15 s (temas). | Contador propio y alerta al 70 %; subir menos a menudo; D1 para cuentas y temas. |
| Durable Object | Si `env.CONTADOR` falla, la excepción devuelve 502 en todas las rutas con cupo. | Capturar el fallo y, solo para lecturas, seguir sin cupo; para la IA, negar con mensaje claro. |
| Worker roto por un despliegue | Todo cae (IA, cuentas, bolsillo, páginas públicas). | Prueba previa en el workflow (D7) y vuelta atrás: `wrangler rollback` (manual, documentado abajo). |
| GitHub Pages | La web no carga; el service worker sirve la última versión guardada a quien ya la visitó. | Suficiente para la fase actual. |
| Llamada colgada | Navegador corta a los 120 s; Worker a los 60 s por vuelta de Bedrock (hasta 4–8 vueltas: puede pasar de 4 min con NDJSON). | Tope total de 90 s por pregunta en el Worker; si se pasa, responder con lo que haya o con error claro (M11). |

## 5. Plan ante incidentes
1. **Detectar**: alerta (cuando exista) o aviso de una persona.
2. **Diagnosticar** (5 min): `GET /diag` con el código maestro; `/stats`; panel de Cloudflare (Workers → andalso → Logs en tiempo real); Health de AWS Bedrock en eu-west-1; estado de Tavily.
3. **Contener**:
   - Gasto disparado o abuso: `POST /cfg {"cuentas": false}` o bajar `cupo_cuentas_dia`; borrar la invitación implicada (`/inv/borrar`).
   - Despliegue malo: `npx wrangler@4 rollback` desde un equipo con el token, o revertir el commit en `main` (vuelve a publicar).
   - Proveedor caído: nada que hacer en el Worker; mensaje en la app (si dura > 1 h, aviso en la portada).
4. **Comunicar**: si afecta a personas más de 1 h, una línea en la portada y en redes (coordinar con marca/comunidad).
5. **Aprender**: nota breve en `tecnologia/DECISIONES/` (qué pasó, impacto, causa, qué cambia) en las 48 h siguientes.

## 6. Objetivos de servicio (orientativos, fase de pruebas)
- Disponibilidad de la API: 99 % mensual.
- Preguntas con respuesta válida: ≥ 95 %.
- Latencia de una pregunta con búsqueda: p50 ≤ 20 s, p90 ≤ 40 s (medirlo con el banco de evaluación, `tecnologia/EVALS`).
