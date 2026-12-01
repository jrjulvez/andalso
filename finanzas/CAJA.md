# Caja y pista

Revisado el 01-12-2026. **Escenarios, no previsiones**: el gasto real lo dirá el cuadro de mando.

## Punto de partida

| Concepto | Valor | Fuente |
|---|---|---|
| Créditos de AWS | 100 USD | `CLAUDE.md`; confirmar en AWS Billing → Credits |
| Gastado hasta hoy | **sin lectura** (se supone ≈ 0; Bedrock se activó el 28–30-11) | Leer `gastado_aws` en el cuadro |
| Límite útil con margen | 90 USD | `PRESUPUESTO.md` |
| Caducidad del plan gratuito de AWS | **≈ 28-05-2027** (seis meses desde el alta) ⚠ | Condiciones del plan gratuito de AWS |
| Caducidad de los créditos | 28-11-2027 | `CLAUDE.md` |
| Tavily | 1.000 créditos al mes, se renuevan cada mes | Plan gratuito |
| Dinero en caja de la empresa | 0 € (no hay ingresos) | — |
| Coste por llamada a la IA | 0,05 USD de media | `UNITARIA.md` |

## Cuánto duran los 100 USD

Desde el 01-12-2026, con 0,05 USD por llamada.

| Ritmo | Quién | Llamadas al día | Gasto al día | Con 100 USD | Con 90 USD (margen) | Qué se acaba antes |
|---|---|---|---|---|---|---|
| **Pruebas** | Fundador y unas pocas personas | 10 | 0,49 USD | 204 días → 22-06-2027 | 183 días → **02-06-2027** | **El plan gratuito de AWS (28-05-2027)**, no los créditos |
| **Beta cerrada** | ~20 cuentas activas, 3 llamadas de media | 60 | 2,95 USD | 34 días → 03-01-2027 | 30 días → **31-12-2026** | Los créditos, en un mes |
| **Abierto con el tope** | El tope global de 300 al día | 300 | 14,7 USD | 7 días → 07-12-2026 | 6 días → **07-12-2026** | Los créditos, en una semana |
| Abuso (peor caso) | Cuentas en serie con 6 búsquedas | 300 | ≈ 126 USD | < 1 día | < 1 día | Los créditos, en horas (los corta el tope) |

Al acabarse los créditos, la IA se para para todos (el respaldo de Anthropic está a 0). Y en el plan gratuito, **gastar todos los créditos hace caducar la cuenta de AWS**: por eso el tope del Worker no debe dejar llegar a 100.

## Cuándo se acaba Tavily cada mes

El Worker usa la búsqueda avanzada (2 créditos) hasta 700 créditos, la básica (1) hasta 1.000 y luego para. Con 1,2 búsquedas por llamada de media:

| Ritmo | Búsquedas al día | Se acaba la avanzada | Se acaba la búsqueda | Días del mes sin búsqueda |
|---|---|---|---|---|
| Pruebas (10 llamadas) | 12 | día 29 | **no se acaba** (≈ 360 búsquedas al mes) | 0 |
| Beta cerrada (60) | 72 | día 5 | **día 9** | ~21 |
| Abierto con el tope (300) | 360 | día 1 | **día 2** | ~28 |

Sin búsqueda, la IA responde con lo que sabe y marca «sin fuente». Para un producto que vive de las fuentes es **peor que no responder**. Con el plan gratuito de Tavily, la beta cerrada solo aguanta **unas 18 llamadas al día** (unas 4 cuentas usando su cupo entero) sin quedarse sin búsqueda a mitad de mes.

## Resumen para decidir

- **Hoy (pruebas)**: los créditos de AWS dan para seis meses; lo que manda es la **caducidad del plan gratuito, hacia el 28-05-2027**.
- **Si se abre una beta de verdad**: el primer muro es **Tavily (en 9 días)**, el segundo **los créditos (en un mes)**.
- **Si se abre al público con el cupo de 300**: una semana.
- Con el modelo actual no hay pista para abrir al público. Antes hace falta bajar el coste por pregunta (caché, Haiku 5.5 o Anthropic directo) **y** resolver la búsqueda (Tavily de pago o la búsqueda de Anthropic), y eso pide dinero o créditos nuevos: es la decisión 3 del informe.

## Créditos gratuitos que se pueden pedir (sin coste, con el «sí» del fundador)

| Programa | Qué da | Requisito | Comentario |
|---|---|---|---|
| AWS Activate (Founders) | Hasta 1.000 USD de créditos | Empresa con web y sin financiación institucional | El que más encaja; sirve para Bedrock |
| Anthropic para startups | Créditos de API | Normalmente con aceleradora o inversor asociado | Valorar cuando haya forma jurídica |
| Cloudflare for Startups | Créditos de Workers | Ídem | Hoy no hace falta |
| Google for Startups / Microsoft for Startups | Créditos de nube | Ídem | Solo si se cambia de proveedor |

Pedir créditos es gratis pero exige rellenar formularios en nombre del fundador: lo preparo, no lo envío.
