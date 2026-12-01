# Presupuesto y umbrales de aviso

Revisado el 01-12-2026. Lo lleva el director financiero.

## Política de gasto vigente (decisión del fundador)

**0 € adicionales.** Nadie gasta un euro más sin el «sí» expreso del fundador.

1. La IA va con los **100 USD de créditos de AWS** (Bedrock), para pruebas. Cuando se acaben, decide el fundador.
2. La API de pago de Anthropic está a **0 USD para todos**, también para el maestro (`presupuesto` = 0 en `/cfg`).
3. **Tavily**, solo dentro del plan gratuito (1.000 créditos al mes). Nunca activar el pago por uso.
4. **Cupos**: 5 llamadas a la IA al día por cuenta (`cupo_cuenta`) y 300 al día entre todas (`cupo_cuentas_dia`). Ojo: el cupo cuenta **llamadas**, no preguntas: analizar relaciones o redactar la noticia también gastan una.
5. **Cloudflare, GitHub y Wikimedia**, solo en planes gratuitos.
6. Todo gasto nuevo pasa por `finanzas/APROBACIONES.md`.

## Presupuesto mensual y anual por partida

| Partida | Mensual | Anual | Pagado con | Notas |
|---|---|---|---|---|
| IA en Bedrock | hasta lo que quede de los 100 USD | 100 USD en total | Créditos de AWS | No es por mes: es un saco. Recomiendo bajar el tope a 90 (ver decisión 2 del informe) |
| IA en Anthropic (respaldo) | 0 USD | 0 USD | — | `presupuesto` = 0 |
| Tavily | 0 USD (1.000 créditos) | 0 USD | Plan gratuito | |
| Cloudflare (Workers, KV, Durable Objects, DNS, correo) | 0 USD | 0 USD | Plan gratuito | |
| GitHub Pages y Actions | 0 USD | 0 USD | Gratis | |
| Dominio `andalso.news` | — | ≈ 25 USD **(est.)** | Tarjeta del fundador | Confirmar el registrador y la fecha de renovación |
| Agentes de Claude | **falta el dato** | **falta el dato** | Organización de Claude | El único coste en dinero que puede crecer hoy |
| **Total en dinero** | **0 USD + agentes** | **≈ 25 USD + agentes** | | |

## Umbrales de aviso

Para cada límite: **verde** por debajo del 50 %, **amarillo** desde el 50 %, **naranja** desde el 80 %, **rojo** desde el 95 %.

| Límite | Valor | Amarillo (50 %) | Naranja (80 %) | Rojo (95 %) | Dónde se lee | Qué hacer al llegar |
|---|---|---|---|---|---|---|
| Créditos de AWS (total) | 100 USD | 50 USD | 80 USD | 95 USD | `/cfg` `gastado_aws`; AWS Billing → Credits | Amarillo: avisar y revisar el ritmo. Naranja: bajar `cupo_cuentas_dia` y pedir decisión. Rojo: cerrar altas (`cuentas: false`) salvo decisión contraria |
| Pista de los créditos | días que quedan | < 60 días | < 30 días | < 7 días | Cuadro de mando | Pedir decisión sobre qué pasa después de los créditos |
| Plan gratuito de AWS (6 meses) | ~28-05-2027 ⚠ | 1 de marzo | 1 de mayo | 21 de mayo | AWS Billing → Free tier | Decidir antes si se pasa a pago con alertas o se migra |
| Tavily (mes) | 1.000 créditos | 500 | 800 | 950 | `/cfg` `tavily_mes`; panel de Tavily | El Worker ya pasa a básica en 700 y para en 1.000 |
| API de Anthropic (mes) | 0 USD | — | — | cualquier gasto > 0 | `/cfg` `gastado_mes` | Si sale algo distinto de 0, revisar el Worker al momento |
| Llamadas del día, todas las cuentas | 300 | 150 | 240 | 285 | `/stats` `llamada` del día | Ver de quién es el tráfico; valorar abuso |
| Llamadas de una cuenta | 5 | — | — | — | El Worker lo corta solo | — |
| Escrituras de KV al día | 1.000 | 500 | 800 | 950 | Cloudflare → KV → Metrics | Agrupar escrituras de temas o pasar a Durable Objects |
| Peticiones al Durable Object al día | 100.000 | 50.000 | 80.000 | 95.000 | Cloudflare → Durable Objects | Agrupar contadores en una sola petición |
| Peticiones al Worker al día | 100.000 | 50.000 | 80.000 | 95.000 | Cloudflare → Workers → Metrics | Valorar Workers Paid (5 USD/mes), con aprobación |
| Organización de Claude (mes) | límite que fije el fundador | 50 % | 80 % | 95 % | claude.ai → Settings → Usage | Naranja: menos agentes en paralelo y modelos más baratos para tareas mecánicas |

## Reglas de prudencia

- **Margen**: el contador de AWS del Worker es una estimación y puede quedarse corto (recargo regional de hasta un 10 %, llamadas de `/diag`). Hasta cuadrarlo con la factura, trato 90 USD como el límite real.
- **Cuadrar**: cada semana, comparar `gastado_aws` con AWS Billing → Credits y corregir la diferencia con `ajuste_aws` en `POST /cfg` (lo hace el fundador con el código maestro).
- **Nada de tarjetas nuevas** en ningún servicio sin pasar por `APROBACIONES.md`.
