# Economía unitaria

Última revisión: 30-11-2026. **Todo lo de este documento es estimación** salvo lo que cita la auditoría (`docs/AUDITORIA-2026-11-30.md`) o `proxy/worker.js`. El cálculo es reproducible: fórmulas en §6.

## 1. Supuestos comunes
| Supuesto | Valor | De dónde sale |
|---|---|---|
| Cambio | 1 USD = 0,90 € | Supuesto redondo y prudente; revisar al facturar |
| IVA | 21 % incluido en el precio | Tipo general en España para servicios digitales a consumidores; con ventas a otros países de la UE, IVA del país del cliente (ventanilla única OSS) |
| Stripe | 1,5 % + 0,25 € por cobro con tarjeta europea; +0,7 % de Stripe Billing por suscripciones | [Tarifas de Stripe España](https://stripe.com/es/pricing); resumen de [Sellfy](https://sellfy.com/es/herramientas/calculadora-de-comisiones-de-stripe/) [tercero]. Las tarjetas premium o de empresa cuestan más (2,8 %) |
| Coste por pregunta | Bedrock hoy ≈ 0,11 USD; Sonnet 5.5 con caché ≈ 0,04–0,05; Haiku 5.5 con búsqueda ≈ 0,02 | Auditoría, «Coste por pregunta» (16.000 tokens de entrada y 2.000 de salida con 2 búsquedas) |
| Precios de modelo | Sonnet 5.5: 2/10 USD por millón; Haiku 5.5: 0,10/0,50; búsqueda de Anthropic 0,01 USD | `PRECIOS` y `PRECIO_BUSQUEDA` en `proxy/worker.js`; auditoría M6 |
| Tavily | 1.000 créditos gratis al mes; avanzada = 2 créditos; 0,008 USD por crédito de pago | `TAVILY_MES`, `PRECIO_TAVILY` en `proxy/worker.js` |
| Cupos hoy | Cuentas: 5 preguntas/día; todas las cuentas juntas: 300/día; AWS: 100 USD en total; Anthropic: 0 USD | `CUPO_CUENTA`, `CUPO_CUENTAS_DIA`, `PRESUPUESTO_AWS`, `PRESUPUESTO_DEF` |

## 2. Lo que dice la economía de hoy (sin cobrar)
- **Techo real con 0 € de gasto:** el plan gratuito de Tavily (1.000 créditos, 2 por búsqueda avanzada) da para ~500 búsquedas al mes, es decir, **unas 250 preguntas con búsqueda al mes en total** (a 2 búsquedas por pregunta). Ese es el techo de uso de toda la beta mientras la búsqueda vaya por Bedrock+Tavily, más que los créditos de AWS. (Estimación.)
- **Créditos de AWS:** ~700 preguntas en total a 0,11 USD (auditoría). Si las cuentas usaran a tope el cupo global (300/día), los créditos durarían **3 días** (300 × 0,11 = 33 USD/día). El tope de gasto los protege (`presupuesto_aws`), pero la consecuencia es que **hoy no se puede abrir al público**: hay que mantener la beta pequeña.
- **Coste por usuario activo en gratis con el cupo actual (5/día):** máximo 150 preguntas/mes × 0,11 USD = 16,5 USD. Con el cupo propuesto (30/mes, Haiku 5.5): máximo 30 × 0,015 USD ≈ 0,41 €.

## 3. Por plan (coste y margen al mes)
Ingreso neto = precio sin IVA − Stripe − Billing.

| Plan | Precio (IVA incl.) | Ingreso neto/mes | Coste IA uso medio | Margen uso medio | Coste IA a tope de cupo |
|---|---|---|---|---|---|
| Gratis | 0 € | 0 € | 5 preg. × 0,015 USD ≈ **0,07 €** | −0,07 € | 30 preg. ≈ 0,41 € |
| Plus mensual | 6,99 € | **5,37 €** | 60 preg. × 0,03 USD ≈ 1,62 € | **3,75 € (70 %)** | 200 preg. ≈ 5,40 € (empate) |
| Plus anual | 60 €/año | **4,00 €** | 1,62 € | 2,38 € (60 %) | 5,40 € (pérdida de 1,40 €) |
| Estudio mensual | 3,99 € | **2,96 €** | 40 preg. ≈ 1,08 € | 1,88 € (64 %) | 150 preg. ≈ 4,05 € (pérdida) |
| Estudio por curso | 29 €/10 meses | **2,31 €** | 1,08 € | 1,23 € (53 %) | 4,05 € (pérdida) |
| Bono 100 preguntas | 5 € | **3,77 €** (una vez) | 100 × 0,03 USD = 2,70 € | 1,07 € (28 %) | — |

**Lectura.** Con el coste objetivo (~0,03 USD por pregunta, mezcla de Haiku 5.5 y Sonnet 5.5 con caché) los planes dejan un margen sano con uso medio, y quien agota el cupo cuesta lo que paga o algo más: aceptable si es una minoría (vigilar el percentil 90). **Con el coste actual de Bedrock (0,11 USD) un Plus que use 60 preguntas cuesta 5,94 €, más de lo que ingresa: no hay plan rentable.** Bajar el coste por pregunta es requisito previo para cobrar, no una mejora.

## 4. Escenarios a 12 meses de abrir los pagos
| | Prudente | Base | Optimista |
|---|---|---|---|
| Usuarios activos al mes (MAU) | 1.500 | 5.000 | 15.000 |
| Conversión a pago | 2 % | 4 % | 6 % |
| Personas de pago | 30 | 200 | 900 |
| Coste por pregunta (pago / gratis), USD | 0,045 / 0,02 | 0,03 / 0,015 | 0,02 / 0,01 |
| Preguntas al mes (pago / gratis) | 90 / 8 | 60 / 5 | 50 / 4 |
| **Ingreso neto/mes** | 134 € | 896 € | 4.031 € |
| Coste IA de quien paga | 109 € | 324 € | 810 € |
| Coste IA del gratis | 212 € | 324 € | 508 € |
| Fijos (Workers de pago, correo, varios) | 15 € | 15 € | 25 € |
| **Resultado/mes** | **−202 €** | **+233 €** | **+2.688 €** |
| Con cuota de autónomo (80 €/mes, tarifa plana; verificar con asesoría) | −282 € | +153 € | +2.608 € |
| Conversión mínima para no perder | 14,7 % (inalcanzable) | 2,3 % | 1,0 % |
| MAU de equilibrio (con autónomo) | nunca | ~1.900 | ~580 |

Mezcla de planes de pago en todos los escenarios: 50 % Plus mensual, 30 % Plus anual, 20 % Estudio mensual → **ingreso neto medio por persona de pago: 4,48 €/mes**.

**Conclusiones.**
1. **Lo que decide si hay negocio es el coste del gratis, no el precio del Plus.** En el prudente, el gratis cuesta más que lo que ingresan los de pago. Con el gratis medido (30 preguntas/mes, Haiku 5.5) y el coste de pago a 0,03 USD, la conversión de equilibrio baja al 2,3 %, que es alcanzable para un producto de nicho con usuarios muy interesados.
2. **El punto de equilibrio está en torno a 2.000 usuarios activos y 80 personas de pago** (escenario base, con autónomo). Es una meta concreta para 2027.
3. El optimista no es un sueño de startup: 900 personas de pago son el 0,02–0,03 % del núcleo que ya paga por informarse o por IA en España (MERCADO.md §2). Aun así, son ~32.000 € netos al año: **and also es un negocio pequeño y sano, no una empresa de capital riesgo**, salvo que entren educación y equipos.

## 5. Palancas técnicas que bajan el coste (con el equipo técnico)
| Palanca | Ahorro esperado | Referencia |
|---|---|---|
| Gratis y relaciones en **Haiku 5.5 por la API de Anthropic** (10 veces más barato que Haiku 4.5 en Bedrock) | Coste del gratis de ~0,11 a ~0,015 USD por pregunta | Auditoría M6 |
| **Caché de prompt** en instrucciones fijas y en el bucle de búsqueda | 30–60 % de la entrada | Auditoría M8 |
| `web_search_20260209` (filtra antes de pasar al modelo) | Menos tokens de entrada por búsqueda | Auditoría M7 |
| **Prompts en el servidor** (rutas por tarea) | Evita que una cuenta use api.andalso.news como «Claude gratis»: sin esto no hay cupo que valga | Auditoría M1 |
| Respaldo solo con 429/5xx | Evita pagar dos veces la misma pregunta | Auditoría M5 |
| Respuestas compartidas para preguntas sugeridas del tema de ejemplo y temas públicos | Preguntas que no gastan IA | Estimación |
| Menos búsquedas por pregunta (1 en gratis, hasta 3 en «a fondo») | La búsqueda es casi todo el coste de Haiku | Auditoría, tabla de coste |

**Gasto que habrá que decidir (hoy 0 €):** cuando se acaben los créditos de AWS o antes de abrir pagos, saldo en la API de Anthropic (con el gratis medido, unos 0,07 € por usuario gratis activo y mes en el escenario base) y, a partir de unos cientos de preguntas al día, Workers de pago (5 USD/mes) o Tavily de pago. Lo presento al fundador con su cifra cuando toque; no se gasta nada sin su «sí».

## 6. Fórmulas
- Neto de un cobro de precio *p*: `p / 1,21 − (0,015·p + 0,25) − 0,007·p`.
- Coste IA de un usuario: `preguntas/mes × coste por pregunta (USD) × 0,90`.
- Resultado: `pagan × neto medio − pagan × coste IA pago − gratis × coste IA gratis − fijos`.
- Conversión de equilibrio (sin fijos): `coste gratis / (margen por pagador + coste gratis)`.
- MAU de equilibrio: `fijos / (conversión × margen por pagador − (1 − conversión) × coste gratis)`.
