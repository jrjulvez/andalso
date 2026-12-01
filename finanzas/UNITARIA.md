# Economía unitaria

Revisado el 01-12-2026. Todas las cifras son **estimaciones** hechas a partir del código (`proxy/worker.js`, `mesa/index.html`) y de los precios del inventario. Cuando el cuadro de mando tenga una o dos semanas de lecturas, se sustituyen por el coste medio real (`gastado_aws` ÷ llamadas a Bedrock).

## Supuestos

| Supuesto | Valor | De dónde sale |
|---|---|---|
| Precio de Sonnet 4.6 en Bedrock | 3 USD entrada / 15 USD salida por millón | Inventario |
| Precio de Haiku 4.5 en Bedrock | 1 / 5 | Inventario |
| Entrada de una pregunta (sistema + instrucciones + resumen del tema + definición de la herramienta) | ≈ 2.500 tokens | La plantilla de `preguntaTema` ocupa ~3.500 caracteres; más el resumen del tema y el sistema |
| Resultado de una búsqueda de Tavily avanzada | ≈ 3.500 tokens | 8 resultados × hasta 1.400 caracteres de extracto + título y URL (`buscarTavily`) |
| Búsquedas por pregunta | 2 | `pideIA(…, 2, 3500)` en `preguntaTema` |
| Respuesta final | ≈ 1.200 tokens (máx. 3.500) | El JSON pedido: respuesta, 2–4 puntos, caminos |
| Llamadas de herramienta | ≈ 80 tokens de salida cada una | |

## Coste por pregunta en Bedrock, con el bucle de búsqueda actual

El bucle de `viaBedrock` reenvía **todo el historial en cada vuelta**, sin caché. Por eso la segunda búsqueda cuesta más que la primera.

| Caso | Llamadas al modelo | Tokens de entrada (suma) | Tokens de salida | Coste en tokens | Créditos de Tavily |
|---|---|---|---|---|---|
| Las dos búsquedas a la vez | 2 | ≈ 12.200 | ≈ 1.360 | **≈ 0,057 USD** | 4 |
| Una búsqueda detrás de otra (lo normal) | 3 | ≈ 18.200 | ≈ 1.360 | **≈ 0,075 USD** | 4 |
| Lo mismo con el recargo regional del 10 % | 3 | | | ≈ 0,083 USD | 4 |
| **Peor caso de una cuenta** (entrada de 16.000 caracteres, 6 búsquedas seguidas, 5.000 de salida) | 8 | ≈ 111.600 | ≈ 5.500 | **≈ 0,42 USD** | 12 |

Cifra de trabajo: **0,07 USD por pregunta con búsqueda** (rango 0,06–0,08), más 4 créditos de Tavily, que hoy no cuestan dinero pero son escasos. Valorados a precio de pago por uso (0,008 USD el crédito) serían 0,032 USD más: **0,10–0,11 USD**, lo que cuadra con la auditoría (≈ 0,11 USD). **Valido la cifra de la auditoría.**

### Las otras llamadas

| Llamada | Modelo | Entrada | Salida | Coste |
|---|---|---|---|---|
| Analizar relaciones (`analizaTema`) | Haiku 4.5, sin búsqueda | ≈ 3.000 | ≈ 1.500 | ≈ 0,011 USD |
| Redactar la noticia | Sonnet 4.6, sin búsqueda | ≈ 2.500 | ≈ 1.500 | ≈ 0,030 USD |

### Coste medio por llamada

Mezcla supuesta: 60 % preguntas con búsqueda, 25 % análisis, 15 % redacción.
**0,6 × 0,07 + 0,25 × 0,011 + 0,15 × 0,03 ≈ 0,049 USD → 0,05 USD por llamada**, y 1,2 búsquedas (2,4 créditos de Tavily) de media.

## Por tema

Un tema típico: primera pregunta + 3 preguntas más + 1 análisis + 1 redacción = 6 llamadas (dos días de cupo).
**≈ 0,32 USD y 16 créditos de Tavily por tema.**

## Por cuenta y día (cupo de 5)

| Uso | Coste al día | Tavily al día | Al mes (30 días) |
|---|---|---|---|
| Mezcla normal (5 llamadas) | **0,25 USD** | 12 créditos | 7,4 USD · 360 créditos |
| Solo preguntas con búsqueda | 0,35–0,38 USD | 20 créditos | 11 USD · 600 créditos |
| Peor caso (abuso con 6 búsquedas) | 2,10 USD | 60 créditos | — (Tavily se acaba en 2 semanas) |

**Una sola persona que use su cupo entero cada día se come el 36–60 % de Tavily del mes.** Con el plan gratuito de Tavily solo caben 2–3 personas así.

## Al día con el tope global (300 llamadas)

| Uso | Coste al día | Tavily |
|---|---|---|
| Mezcla normal | **≈ 15 USD** | 720 créditos al día: el mes se acaba en **menos de 2 días** |
| Solo preguntas con búsqueda | ≈ 21–23 USD | 1.200 créditos al día |
| Peor caso (abuso) | ≈ 126 USD (lo corta el tope de 100) | — |

Con el tope de 300, los 100 USD duran **unos 7 días**. El tope de 300 protege del desastre, pero no está pensado para el presupuesto que tenemos.

## Capacidad real que dan los límites gratuitos

| Límite | Capacidad | Qué manda |
|---|---|---|
| Tavily: 650 búsquedas al mes (350 avanzadas + 300 básicas) | ≈ 325 preguntas con búsqueda al mes ≈ **11 al día** | **Este es el cuello de botella** |
| 100 USD de AWS (90 con margen) | ≈ 1.800–2.000 llamadas en total; ≈ 1.300 preguntas con búsqueda | |
| Durable Objects (100.000 peticiones al día, ~11 por llamada) | ≈ 9.000 llamadas al día | Sobra |
| KV (1.000 escrituras al día) | Depende de la sincronización de temas, no de la IA | Vigilar cuando haya usuarios |

## Cómo bajar el coste por pregunta (para el agente de tecnología; no lo toco)

| Medida | Ahorro estimado | Coste |
|---|---|---|
| Caché de prompt en el bucle de Bedrock (`cache_control` en sistema e historial) | 30–50 % de la entrada en la 2.ª y 3.ª vuelta → de 0,075 a ≈ 0,05 USD | Cero |
| Recortar el extracto de Tavily de 1.400 a 800 caracteres | ≈ 25 % de la entrada | Algo menos de contexto |
| Pedir las 2 búsquedas a la vez (una sola vuelta de búsqueda) | De 0,075 a 0,057 USD | Cero |
| Tavily básica en vez de avanzada | La mitad de créditos: el doble de preguntas con búsqueda al mes | Peor material para Sonnet 4.6 |
| Limitar `max_uses` de las cuentas a 2 en el Worker (hoy aceptan hasta 6) | Quita el peor caso de 0,42 USD | Cero |
| Contar el análisis y la redacción aparte del cupo de 5 | — | Mejora la experiencia sin cambiar el coste |

## Margen por plan

**Hoy no hay ingresos ni precios**, así que no hay margen que calcular. La auditoría propone Plus a 6,99 €/mes con 300 preguntas. Con el coste actual en Bedrock (0,07–0,11 USD por pregunta), un Plus que agote sus 300 preguntas costaría **21–33 USD**: **margen negativo**. Para que salga a cuenta hace falta bajar a ≈ 0,03 USD por pregunta (Anthropic directo con Sonnet 5.5 y caché, o Haiku 5.5) y contar con que el usuario medio usa un tercio. La carpeta `negocio/` aún no existe: cuando el agente de negocio publique `negocio/ECONOMIA.md`, la valido contra esta hoja.

**Punto de equilibrio**: con 0 € de costes fijos en dinero (salvo agentes y dominio), cualquier ingreso por encima del coste variable cubre el resto. Los agentes de Claude son el coste fijo que de verdad hay que cubrir; falta el dato.
