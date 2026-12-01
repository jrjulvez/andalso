# Decisiones de negocio

Registro de lo que decide el fundador (y, aparte, lo que está pendiente de su decisión). Formato: fecha · decisión · por qué · fuente.

## Decididas por el fundador
| Fecha | Decisión | Por qué | Fuente |
|---|---|---|---|
| Antes de 30-11-2026 | **Sin publicidad y sin vender datos** de los usuarios | Choca con la neutralidad y la confianza; lo que alguien investiga es sensible | `docs/AUDITORIA-2026-11-30.md` §2; `.claude/agents/negocio.md` (líneas rojas) |
| Antes de 30-11-2026 | **Neutralidad política estricta**; nunca nombrar a personas privadas; sin fotos de personas | Principios del proyecto | `CLAUDE.md`, «Qué es» |
| Antes de 30-11-2026 | **Proyecto independiente**, autofinanciado | Identidad del proyecto | `CLAUDE.md`; `empresa.html` |
| 30-11-2026 | **0 € de gasto adicional** hasta nueva decisión: IA con los 100 USD de créditos de AWS (en total, no por mes) y 0 USD en la API de Anthropic, también para el maestro; Tavily en su plan gratuito | Validar sin riesgo económico | `proxy/worker.js` (`PRESUPUESTO_DEF = 0`, `PRESUPUESTO_AWS = 100`, `TAVILY_MES`); `.claude/agents/negocio.md` §1 |
| 30-11-2026 | Los créditos de AWS se usan **para pruebas** | Son limitados (~700 preguntas) | `.claude/agents/negocio.md` §1; auditoría §1 |
| 30-11-2026 | **Cuentas abiertas** (correo y contraseña) en vez de solo invitación, con **5 preguntas al día** por cuenta y 300 al día entre todas | Quitar la barrera de entrada sin dejar el gasto abierto | Auditoría §3 («Se pedía una invitación… ahora hay cuentas») y §2 («bajar el cupo gratis a 5»); `CUPO_CUENTA = 5`, `CUPO_CUENTAS_DIA = 300` en `proxy/worker.js` |
| Antes de 30-11-2026 | Antes de publicar nada compuesto con contenidos de prensa («periódico compuesto»), **revisar el derecho de los editores de prensa** (art. 129 bis LPI, Directiva 2019/790) | Riesgo legal | `CLAUDE.md`, «Pendiente»; auditoría §2 |
| Antes de 30-11-2026 | Pedir el «sí» del fundador antes de enviar mensajes o formularios en su nombre; no introducir sus contraseñas ni códigos | Normas de trabajo | `CLAUDE.md`, «Normas de trabajo» |
| Antes de 30-11-2026 | Publicar en Chrome Web Store requiere la cuenta de desarrollador del fundador (más adelante) | Cuenta personal | `CLAUDE.md`, «Pendiente» |
| 30-11-2026 | Marca: oficio de NYT / El Confidencial con carácter de revista cultural independiente de Madrid; referencia Jot Down; **nada corporativo ni «startup»** | Dirección de marca | `CLAUDE.md`, «Diseño». Implicación de negocio: la página de planes y los avisos de pago hablan con la voz de la marca, sin trucos de conversión |
| 30-11-2026 | Objetivo de producto: que la gente siga relacionando, investigando y componiendo; las vistas son herramientas, no el punto de partida | Producto | `CLAUDE.md`. Implicación: no se capan temas ni composición en el plan gratuito |

| 01-12-2026 | Equipo de agentes: **finanzas** (CFO) es la puerta de todo gasto; negocio propone modelo y precios, finanzas valida costes y caja | Separar quién propone de quién controla el gasto | `CLAUDE.md`, «Equipo de agentes». Implicación: P5 y cualquier gasto de esta carpeta pasan por finanzas antes de llegar al fundador |

## Constatado (no es decisión, pero condiciona)
| Fecha | Hecho | Fuente |
|---|---|---|
| 30-11-2026 | No hay ingresos; el «plan Pro para creadores» de «Sobre and also» ya no encaja con el producto | Auditoría §2 |
| 30-11-2026 | Coste por pregunta ≈ 0,11 USD en Bedrock; 0,02–0,05 USD en Anthropic bien optimizado | Auditoría §1 |
| 30-11-2026 | La cuenta de AWS no puede cobrar a tarjeta; créditos del 28-11-2026 al 28-11-2027 | `CLAUDE.md` |

## Pendientes de decisión del fundador (con mi recomendación)
| # | Decisión | Opciones | Recomiendo | Dónde está el porqué |
|---|---|---|---|---|
| P1 | Modelo de ingresos | A suscripción · B membresía · C bonos | **A + bono de C + piloto de aula** | MODELO.md §4 |
| P2 | Precios | Plus 6,99 €/mes o 60 €/año; Estudio 3,99 €/mes o 29 €/curso; bono 100 preguntas 5 € | Esos, a validar con los experimentos 1 y 2 | MODELO.md, ECONOMIA.md |
| P3 | Gratis: cupo diario (5/día) o mensual (30/mes, Haiku 5.5) | — | **30 al mes** con modelo eficiente | ECONOMIA.md §2–4 |
| P4 | Lanzar la Fase 0 (puerta honesta, encuesta, entrevistas, piloto pequeño) | Sí / no | **Sí**, a 0 € | HOJA-DE-RUTA.md |
| P5 | Primer gasto: saldo en la API de Anthropic para Haiku 5.5 (gratis y relaciones) | Cuánto y cuándo | Cuando la Fase 0 pase su puerta; tope inicial a proponer con datos de uso | ECONOMIA.md §5 |
| P6 | Forma jurídica para cobrar (autónomo o sociedad) | — | Consultar con asesoría antes de la preventa | HOJA-DE-RUTA.md, Fase 2 |
