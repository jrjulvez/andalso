Estado: terminado y **revisado por finanzas (05-12-2026)**: visto bueno a las cuentas, con cinco correcciones ya aplicadas. La duda de si los créditos cubren Claude **quedó resuelta el 05-12 por la noche en la consola del fundador: sí lo cubren** (líneas de Marketplace «Claude … (Amazon Bedrock Edition)» con su crédito al lado y 0,00 USD a pagar). Gasto real de diciembre hasta el 05-12: Sonnet 4.6, 17,48 USD; Haiku 4.5, 0,51 USD; crédito restante estimado, 80,94 USD. Ojo: es más de los ~6 USD que se suponían en este documento, y casi todo es Sonnet (la app de escenarios y las pruebas); la síntesis lo recoge.

# 14 · Plan de negocio, con los costes medidos

*Encargo 14 · director de producto y negocio · 05-12-2026 · para el fundador. Revisa finanzas (al final).*

Este documento junta en uno el plan de negocio que estaba repartido entre `03-MERCADO-Y-NEGOCIO.md`, `06-MARKETING-AUTOGESTIONADO.md` y `07-FUNCIONALIDADES-Y-ROADMAP.md`, y lo rehace con lo que se ha medido después: el coste real del motor (`11-MOTOR.md`, `docs/banco/empezar-*.md`), la cuota de Bedrock y el límite del almacenamiento (`12-INTERMEDIARIO.md`). El mercado, los competidores, los segmentos y los precios siguen siendo los de `03`; aquí no se repiten. Donde este documento choca con 03, 06 o 07 en cifras de coste o de capacidad, manda este (lista en el § 4).

## Cómo leerlo

- **medido**: sale del banco de pruebas con la IA real (tokens reales a precio de lista) o de la consola de AWS.
- **oficial**: precio publicado por el proveedor, con enlace y fecha de consulta (05-12-2026).
- **estimación**: cuenta mía, con el supuesto a la vista. Las fórmulas y el programa que da todas las cifras están en el anexo A; no gasta nada.
- Cambio: 1 USD = 0,90 € (prudente, el mismo que en 03).
- Para escribirlo no se ha usado la IA real ni se ha gastado nada. Solo búsquedas web para los precios oficiales.

---

## Resumen en una página

| | |
|---|---|
| **Cuánto cuesta** | Una operación (separar, desgranar o investigar) con Haiku 4.5 cuesta **0,029 USD medidos** a precio de lista, **0,032 USD** con el recargo del 10 % de los perfiles europeos de Bedrock, que el contador del Worker no suma. Una persona activa cuesta al mes **0,31 USD (ligera, 10 operaciones), 1,16 USD (normal, 40) y 3,20 USD (intensa, 110)**. Hoy eso sale de los créditos de AWS; la búsqueda (Tavily) va en su plan gratuito. Cuando haya que pagarlo todo, una persona normal cuesta **1,7–2,2 USD** con Bedrock y Tavily de pago, o **0,8 USD** con Haiku 5.5 en la API de Anthropic, cuya calidad no está medida. |
| **Cuánto aguanta sin gastar** | Lo primero que se acaba no es el dinero, es la **búsqueda gratuita**: unas **290 operaciones al mes para todos** (9–10 al día), es decir, **7–9 personas normales**. Después, los créditos de AWS: con unos 80 USD reales disponibles, **12 personas normales hasta el 28-05-2027**. Después, KV: **10–15 personas activas al día**. Y en los picos, Bedrock: **2 operaciones a la vez**. |
| **Una corrección importante** | Los 100 USD **no llegan solos a noviembre de 2027**. En el plan gratuito de AWS los créditos caducan a los seis meses del alta (≈ 28-05-2027) y la cuenta se cierra ([AWS, FAQ del plan gratuito](https://aws.amazon.com/free/faqs/)). Solo si la cuenta pasa al plan de pago los créditos que queden valen hasta los 12 meses (≈ 28-11-2027). Pasar al plan de pago no cuesta nada **si los créditos cubren Claude en Bedrock** (probable, pero sin confirmar: riesgo 1) y el tope del Worker no deja pasar de los créditos; pide tarjeta y una alerta de gasto, y a cambio abre la puerta a AWS Activate, cuyos créditos sí cubren Claude por escrito. Lo decide el fundador, por finanzas, antes del 01-05-2027. |
| **Cuándo cobra** | El cobro llega con el alta de autónomo y un vendedor registrado (E2 de `03`: marzo y abril de 2027). Antes, la lista de socios fundadores sin cobro mide las ganas de pagar. **Equilibrio a 4,99 €** (con la mezcla de planes de 03, un 5 % de conversión, un 30 % de aciertos de caché y 2 operaciones nuevas al mes por usuario gratuito): con Bedrock y Tavily de pago, **221 personas activas al mes (11 de pago) cubren la infraestructura** y **2.743 (137 de pago) cubren además la tarifa plana de autónomo**; con Haiku 5.5 en Anthropic, **79 (4) y 980 (49)**. Con un 3 % de conversión y Bedrock no se llega. El mes 12 base de 03 (3.000 activas, 201 de pago) da **−18 €/mes con Bedrock y +180 €/mes con Haiku 5.5**. |
| **Lo que obliga a cambiar el modelo** | Con el cupo gratuito de hoy (5 operaciones al día) **no hay punto de equilibrio con ningún proveedor**. Cuando se cobre, lo gratis tiene que ser todo lo que no usa IA, todo lo que sale de la caché y unas **3 operaciones nuevas al mes**. Y el Plus de 03 (60 separaciones, 40 hilos y 4 noticias: unas 104 operaciones) pierde dinero al tope con Bedrock: hay que dejarlo en **60 operaciones al mes**. |
| **Qué decide el fundador** | 1) **Abrir el caso de cuota en AWS** (0 €, § 3.3 de `12`), antes de abrir la beta a más de 5 personas. 2) **Comprobar en la consola de AWS** que los créditos cubren Claude en Bedrock, que se factura a través de AWS Marketplace: en Billing → Credits, que lo usado ronde los 6 USD de los bancos; en Bills, diciembre, que las líneas de Claude lleven su crédito al lado (§ 3, riesgo 1). 2 bis) **Ganar los créditos de las actividades del plan gratuito**: hasta 100 USD más, 20 por actividad, sin gastar nada (revisión de finanzas, al final). 3) **Antes del 01-05-2027, plan de pago en AWS o paso a Anthropic** (§ 1.6). 4) **El primer gasto**: la búsqueda, con un disparador medible (§ 2). 5) **Los cupos nuevos** para cuando se cobre (§ 1.5). 6) El alta de autónomo y la revisión legal, con las puertas de 03. |

---

## 1. Las cuentas con lo medido

### 1.1 Lo que se ha medido

| Qué | Cifra | De dónde |
|---|---|---|
| Operación con Haiku 4.5 (separar o desgranar, con búsqueda), primera vuelta | **0,024 USD** por caso, 16,8 s; unos 17.000 tokens; 19 casos que respondieron | medido · `docs/banco/empezar-2026-12-05.md` |
| La misma, segunda vuelta (con la verificación de cifras en su fuente) | **0,029 USD** por caso (mediana 0,032; de 0,018 a 0,036), 18,5 s; 8 casos, 8 llamadas, 0,233 USD en total | medido · `docs/banco/empezar-2v-haiku.md` |
| Operación con Sonnet 4.6 («Míralo a fondo») | **0,098 USD** por caso (de 0,078 a 0,121), 27,5 s; 8 casos | medido · `docs/banco/empezar-sonnet-8.md` |
| Búsquedas por operación | **2** en todas las filas del banco | medido · campo `busquedas` de los JSON del banco |
| Créditos de Tavily por búsqueda | 2 en avanzada, 1 en básica | oficial · [docs.tavily.com](https://docs.tavily.com/documentation/api-credits.md) |
| Cuota de Bedrock de la cuenta (eu-west-1, inferencia entre regiones) | **10 peticiones por minuto** para Haiku 4.5 y para Sonnet 4.6; 5 y 6 millones de tokens por minuto | medido en la consola el 05-12 · `12-INTERMEDIARIO.md` § 3.1 |
| Lo que cabe con esa cuota | **2 operaciones a la vez** en todo and also (cola del Worker) | `12` § 3.2 |
| Escrituras en KV por persona y día | unas 30 (ligera), 85 (normal), 215 (intensa) | medido con Playwright · `12` § 7 |
| Personas activas al día que caben en KV gratis | **10–15** con una mezcla realista | `12` § 7 |
| Personas activas al día que caben en D1 gratis | **unas 1.000** normales | `12` § 7 |
| Errores del banco por saturación | 15 de 34 casos con dos peticiones a la vez; 0 de 8 con una cada vez | medido · `11-MOTOR.md` |

**Lo que no está medido y uso como estimación:**
- *Investigar*: lo cuento como una operación con búsqueda, igual que separar (0,029 USD). Tiene la misma forma: Haiku, hasta 3.000 tokens de salida y 2 búsquedas.
- *Proponer relaciones* (Haiku, sin búsqueda, hasta 1.500 tokens de salida): 0,010 USD.
- *Redactar* (Haiku, hasta dos intentos): 0,020 USD.
- *Las consultas fijas de las series* de la tercera vuelta (`motor/fijas.js`): hasta 3 llamadas más por operación, con 2 búsquedas cada una, pero se guardan 36 horas y valen para todos. Las trato como un gasto fijo: de 1 a 3 USD al mes de AWS (de 1 a 3 series al día, a unos 0,032 USD cada una) y **entre 120 y 360 créditos de Tavily al mes** (de 1 a 3 series consultadas al día). Es lo más urgente de medir, porque se come la búsqueda gratuita (§ 1.4).
- El 0,029 está a precio de lista, sin el recargo del 10 % de los perfiles regionales (`eu.anthropic…`), que el Worker no suma (`PRECIOS_BEDROCK` = 1 y 5 USD). Por eso aquí cuento **0,032 USD por operación** en Bedrock, y por eso el tope del Worker está en 90 y no en 100. Ojo: esos 90 son a precio de lista, así que equivalen a unos **99 USD reales**; el margen hasta los 100, que en el plan gratuito cierran la cuenta, es de 1 USD (ver la revisión de finanzas).

### 1.2 Los precios oficiales

| Proveedor y producto | Precio | Fuente (consultada el 05-12-2026) |
|---|---|---|
| API de Anthropic · Haiku 4.5 | 1 USD por millón de tokens de entrada; 5 de salida | oficial · [platform.claude.com, precios](https://platform.claude.com/en/docs/about-claude/pricing) |
| API de Anthropic · Sonnet 4.6 | 3 y 15 USD | ídem |
| API de Anthropic · Haiku 5.5 (instrucciones de hasta 100.000 tokens) | **0,10 y 0,50 USD**. Su tokenizador produce «aproximadamente un 30 % más de tokens para el mismo texto» | ídem |
| API de Anthropic · Sonnet 5.5 | 2 y 10 USD | ídem |
| API de Anthropic · búsqueda web | **10 USD por 1.000 búsquedas**, más los tokens de lo encontrado; la que falla no se cobra | ídem |
| API de Anthropic · lotes | 50 % de descuento (no sirve para responder en el momento) | ídem |
| Bedrock · Claude en perfiles regionales | **un 10 % más que el global**: «Regional and multi-region endpoints include a 10 percent premium over global endpoints» | oficial · misma página de Anthropic, apartado de plataformas en la nube. La tabla de AWS ([aws.amazon.com/bedrock/pricing](https://aws.amazon.com/bedrock/pricing/)) no se pudo leer desde esta sesión |
| Bedrock · cómo se factura Claude | «a través de AWS Marketplace»: aparece en la factura con el proveedor del modelo, no como Amazon Bedrock. En Cost Explorer, cada modelo de Claude sale con su propio nombre de servicio («Claude … (Amazon Bedrock Edition)») | oficial · [ficha de Haiku 4.5 en AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-haiku-4-5.html); el nombre en Cost Explorer, [Classmethod, 10-10-2026](https://dev.classmethod.jp/en/articles/bedrock-product-attributes-cost-explorer/) |
| Créditos promocionales de AWS | No se aplican a AWS Marketplace «salvo que lo autoricemos»; sin excepción escrita para Claude en Bedrock (Activate sí la tiene) | oficial · [condiciones de los créditos promocionales](https://aws.amazon.com/awscredits/) |
| Plan gratuito de AWS | Termina a los seis meses o al gastar los créditos, lo que antes llegue; la cuenta se cierra y los datos se guardan 90 días, en los que se puede reabrir pasando al plan de pago. Con el plan de pago, los créditos que queden valen hasta 12 meses desde el alta (la FAQ se contradice: en un apartado dice 6 meses y en otro 12; la guía y el anuncio de AWS dicen 12) | oficial · [FAQ del plan gratuito](https://aws.amazon.com/free/faqs/), [guía de facturación](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html) y [anuncio de AWS](https://aws.amazon.com/blogs/aws/aws-free-tier-update-new-customers-can-get-started-and-explore-aws-with-up-to-200-in-credits) |
| Plan gratuito · créditos por actividades | 20 USD por actividad, hasta 100 USD más: lanzar una instancia de EC2, una petición en el *playground* de Bedrock, un presupuesto en AWS Budgets, una aplicación con Lambda, una base de datos en RDS, una tabla en DynamoDB | oficial · [guía de facturación, créditos por actividades](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans-activities.html) |
| Tavily | 1.000 créditos gratis al mes; pago por uso **0,008 USD por crédito**; plan Project, 30 USD por 4.000 créditos (0,0075) | oficial · [docs.tavily.com](https://docs.tavily.com/documentation/api-credits.md) |
| Cloudflare Workers de pago | **5 USD al mes** como mínimo; incluye 10 millones de peticiones y 30 millones de ms de CPU. El gratuito: 100.000 peticiones al día y 10 ms de CPU por petición | oficial · [precios de Workers](https://developers.cloudflare.com/workers/platform/pricing/) |
| Cloudflare KV | Gratis: 1.000 escrituras y 100.000 lecturas al día. De pago: 1 millón de escrituras al mes incluido | oficial · [precios de KV](https://developers.cloudflare.com/kv/platform/pricing) |
| Cloudflare D1 | Gratis: 100.000 filas escritas y 5 millones leídas al día, 5 GB. De pago: 50 millones de filas escritas al mes incluidas | oficial · [precios de D1](https://developers.cloudflare.com/d1/platform/pricing/) |

### 1.3 Lo que cuesta una persona activa al mes

**Los tres perfiles** (estimación de uso, en operaciones al mes; lo que sale de la caché no cuenta):

| Perfil | Quién es | Operaciones con búsqueda (empezar e investigar) | Relaciones | Redactar | Total |
|---|---|---|---|---|---|
| **Ligero** | Le llega algo dos o tres veces por semana y lo mira | 9 | 0 | 1 | **10** |
| **Normal** | La pestaña abierta: unos 10 días al mes, con 4 operaciones | 33 | 4 | 3 | **40** |
| **Intenso** | Estudia o sigue varios proyectos: casi el cupo entero (5 al día) los días laborables | 90 | 10 | 10 | **110** |

El tope que permite el cupo de hoy es 150 operaciones al mes (5 al día durante 30 días).

**Coste por persona y mes, en USD**, según quién pague la IA y la búsqueda. Primera cifra, sin caché; entre paréntesis, con un 30 % de aciertos de caché (estimación, la misma que en 03):

| Pila | Por operación con búsqueda | Ligero | Normal | Intenso |
|---|---|---|---|---|
| **Hoy:** Bedrock con créditos (Haiku 4.5, perfil europeo) y Tavily gratis | 0,032 | 0,31 (0,22) | **1,16 (0,81)** | 3,20 (2,24) |
| **A.** Bedrock de pago y Tavily avanzada de pago | 0,064 | 0,60 (0,42) | 2,22 (1,55) | 6,08 (4,26) |
| **A2.** Bedrock de pago y Tavily básica de pago | 0,048 | 0,45 (0,32) | **1,69 (1,18)** | 4,64 (3,25) |
| **B.** API de Anthropic con Haiku 4.5 y su búsqueda | 0,049 | 0,46 (0,32) | 1,72 (1,20) | 4,71 (3,30) |
| **C.** API de Anthropic con Haiku 5.5 y su búsqueda | 0,024 | 0,22 (0,15) | **0,80 (0,56)** | 2,18 (1,52) |
| **C2.** API de Anthropic con Haiku 5.5 y Tavily básica de pago | 0,020 | 0,18 (0,13) | 0,67 (0,47) | 1,82 (1,27) |

Cómo se lee:
- **Hoy, una persona normal gasta 1,16 USD al mes de créditos de AWS** y unos 132 créditos de Tavily (33 operaciones × 2 búsquedas × 2 créditos).
- **En cuanto se paga la búsqueda, pesa tanto como la IA.** Con Haiku 4.5, la búsqueda es la mitad del coste de una operación (0,032 de IA y 0,016–0,032 de búsqueda). Con Haiku 5.5, es más del 80 %. La palanca es buscar menos y mejor (fuentes fijas, caché), no solo el modelo. Esto ya lo decía 03.
- **«Míralo a fondo» con Sonnet** cuesta unas 3,4 veces más por operación (0,108 USD con el recargo europeo) y gasta dos operaciones del cupo. No entra en los perfiles: es a petición.
- **La pila C es la más barata, pero tiene dos incógnitas.** La calidad de Haiku 5.5 en el motor no está medida, porque AWS no lo da a esta cuenta (caso cerrado el 03-12). Y la búsqueda de Anthropic devuelve sus propios resultados, que pueden meter más tokens que los de Tavily. Hay que medirla con el banco antes de decidir (unos 2–3 USD, que pasarían por finanzas porque es Anthropic de pago).

### 1.4 Cuántas personas caben con lo gratis

Hay cinco límites. Este es el orden en que se llega a cada uno con personas normales:

| Límite | Qué permite | Personas normales | Cuándo se nota | Fuente |
|---|---|---|---|---|
| **1. Tavily gratis** (1.000 créditos al mes; 120 reservados para el hilo diario) | Con la regla del Worker (avanzada hasta 700 créditos y básica después): **unas 290 operaciones al mes**, 9–10 al día. Entre 220 (todo en avanzada) y 440 (todo en básica). Si las consultas fijas gastan 120–360 créditos, bajan a **170–250** | **7–9 al mes** (5–7 si las consultas fijas gastan mucho) | Ya: el uso del propio fundador y de las pruebas compite por los mismos créditos | estimación con los créditos oficiales y las 2 búsquedas medidas |
| **2. Créditos de AWS** (unos 80 USD reales disponibles: 100 de crédito menos lo gastado, al menos 5,4 USD a lista en los bancos, unos 6 con el recargo, menos el uso que no se ve desde aquí y un margen de seguridad) | **Unas 2.500 operaciones** en total | **12 a la vez hasta el 28-05-2027** (plan gratuito); **6 hasta el 28-11-2027** (con plan de pago). Ligeras: 45 y 22. Intensas: 4 y 2 | Al ritmo de la búsqueda gratuita (290 operaciones al mes, 9,3 USD), los 80 USD durarían unos 8,6 meses: **antes caduca el plan gratuito de AWS** | estimación; lo gastado de verdad está en `/cfg` (`gastado_aws`) y en AWS Billing, que mira finanzas |
| **3. KV gratis** (1.000 escrituras al día) | Las escrituras de los proyectos | **10–15 activas al día**, que con 10 días de uso al mes son unas **30–45 al mes** | Al pasar de unas 10 personas en el mismo día | medido · `12` § 7 |
| **4. Cuota de Bedrock** (10 peticiones por minuto) | **2 operaciones a la vez**; unas 3–6 operaciones por minuto como mucho | No limita el volumen del día; limita los picos: con más de 2 personas pulsando en el mismo medio minuto, la tercera espera hasta 20 s y puede recibir «Hay mucha gente usando and also» | Con 3 personas a la vez. A partir de unas 300–500 activas al día, en las horas punta | `12` § 3 |
| **5. El tope global de las cuentas** (`CUPO_CUENTAS_DIA` = 20 operaciones al día para todas juntas) | 600 operaciones al mes | Es un freno puesto a propósito; se cambia en `/cfg` | Con 4 personas que gasten su cupo entero el mismo día | `proxy/worker.js` |

**La respuesta corta: sin gastar, caben unas 7–9 personas normales, o unas 30 ligeras.** Lo que manda es la búsqueda gratuita, no los créditos de AWS. Coincide con lo que decían `05` y `07` («una beta de 10–15 personas»), un poco por debajo porque las consultas fijas de las series también buscan.

**¿Cuántas personas caben con los 100 USD hasta noviembre de 2027?** Con los unos 80 USD que quedan y la cuenta en el plan de pago, **6 personas normales durante todo el periodo** (o 22 ligeras, o 2 intensas); dicho de otra forma, unas 2.500 operaciones. Pero sin pagar la búsqueda no se llegan a gastar: al ritmo que permite Tavily gratis, se gastan unos 9 USD al mes y sobrarían créditos en noviembre. Y sin pasar al plan de pago, todo lo que usa IA se para el 28-05-2027 aunque queden créditos.

Tres cosas que estiran lo gratis sin gastar (por orden de efecto):
1. **Las fuentes fijas** (n.º 39 de `07`): el BOE, el INE, el Banco de España o AEMET, leídos directamente con `/lee`, que no gasta Tavily. Cada búsqueda que se ahorra es una operación más.
2. **Pausar el hilo diario** (la noticia del día, ya propuesta en `05` § 4.6): libera unos 120 créditos al mes, es decir, 30–60 operaciones.
3. **Búsqueda básica para todo**: pasa de unas 290 a unas 440 operaciones al mes (500 sin el hilo). Hay que medir antes con el banco si las fuentes empeoran.

Con las tres, la beta sin gasto podría llegar a unas **11–15 personas normales** (de 380 a 500 operaciones al mes, según lo que gasten las consultas fijas).

### 1.5 El punto de equilibrio, con los precios de 03

**Los precios de 03** (no cambian): Plus a 4,99 €/mes o 39 €/año; Pase de exámenes a 9,99 € por tres meses; Socio fundador a 29 € el primer año. **Neto por persona y mes** con un vendedor registrado (precio sin IVA, menos un 5 % y 0,45 € por cobro): Plus mensual **3,42 €**; Plus anual 2,49 €; Pase 2,44 €; mezcla de 03 (40 % mensual, 30 % anual, 30 % pase) **2,85 €**.

**Supuestos** (estimación):
- Quien paga tiene el perfil normal (40 operaciones al mes).
- Un usuario gratuito hace de media **2 operaciones nuevas al mes**. Lo que sale de la caché y todo lo que no usa IA no cuesta.
- Gastos fijos: 7 € al mes sin autónomo (dominio y Workers de pago), 87 € con la tarifa plana de autónomo y 207 € con la cuota normal (los de 03).
- Caché: un 30 % de aciertos (estimación de 03; la memoria común lo hará posible, pero no está medido).

**Personas activas al mes que hacen falta para cubrir gastos** (entre paréntesis, cuántas pagan), con la mezcla de planes de 03:

| Pila | Margen por persona de pago | Conversión | Solo infraestructura (7 €) | Con tarifa plana (87 €) | Con cuota normal (207 €) |
|---|---|---|---|---|---|
| **A2.** Bedrock y Tavily básica de pago | 1,78 € | 3 % | nunca (por muy poco) | nunca | nunca |
| | | **5 %** | **221 (11)** | **2.743 (137)** | **6.526 (326)** |
| | | 8 % | 80 (6) | 1.000 (80) | 2.380 (190) |
| **C.** Anthropic con Haiku 5.5 | 2,34 € | 3 % | 170 (5) | 2.108 (63) | 5.016 (150) |
| | | **5 %** | **79 (4)** | **980 (49)** | **2.333 (117)** |
| | | 8 % | 44 (4) | 544 (44) | 1.294 (104) |

Si solo existiera el Plus mensual a 4,99 € (neto 3,42 €), con la pila A2 y un 5 %: 115 (6), 1.435 (72) y 3.414 (171); con la C, 59 (3), 739 (37) y 1.759 (88).

**Lo que dice la tabla:**
1. **Pagar la infraestructura pide muy poca gente: entre 4 y 11 personas de pago.** Eso se puede conseguir solo con los socios fundadores.
2. **Pagar además la cuota de autónomo pide entre 50 y 140 personas de pago** con un 5 % de conversión. Es lo que decía 03 (109), pero ahora depende mucho del proveedor: con Bedrock y Tavily de pago hacen falta casi tres veces más que con Haiku 5.5.
3. **El uso gratuito decide el equilibrio, más que el precio.** Con un 5 % de conversión, cada usuario gratuito se puede permitir como mucho **unas 3 operaciones nuevas al mes con Bedrock y unas 8 con Haiku 5.5** (con un 30 % de caché; sin caché, 1,6 y 5). **Con el cupo gratuito de hoy, 5 operaciones al día, no hay equilibrio con ningún proveedor ni con ninguna conversión.** Sin caché y con 4 operaciones gratuitas al mes, tampoco con Bedrock.
4. **El cupo del Plus tiene que tener techo.** Con Bedrock y Tavily básica, el neto del Plus mensual (3,42 €) se acaba a las 79 operaciones y el del anual (2,49 €) a las 58. El Plus de 03 (60 separaciones, 40 hilos y 4 noticias, unas 104 operaciones) pierde dinero con quien lo usa entero. **Propuesta: Plus con 60 operaciones al mes**, más todo lo que sale de la caché.

**Los escenarios de 03, rehechos** (resultado al mes, con un 30 % de caché y 2 operaciones gratuitas al mes por persona):

| Escenario de 03 | Activas al mes | De pago | Ingreso neto | IA y búsqueda, A2 | Resultado, A2 | IA y búsqueda, C | Resultado, C |
|---|---|---|---|---|---|---|---|
| Mes 6, base (tarifa plana, 87 €) | 1.000 | 70 | 199 € | 131 € | **−18 €** | 63 € | **+49 €** |
| Mes 12, prudente (cuota normal, 207 €) | 800 | 32 | 91 € | 80 € | −196 € | 39 € | −155 € |
| Mes 12, base (cuota normal) | 3.000 | 201 | 572 € | 383 € | **−18 €** | 185 € | **+180 €** |
| Mes 12, optimista (cuota normal) | 8.000 | 640 | 1.822 € | 1.126 € | +489 € | 542 € | +1.073 € |

**Cuándo cobra, entonces.** No antes de E2 de 03 (marzo y abril de 2027), porque hace falta poder facturar. El primer dinero son los socios fundadores (50 socios, unos 1.100 € netos, según 03), que pagan la inversión inicial. Que se sostenga sola **con la cuota de autónomo** pide, con un 5 % de conversión, unas 1.000 personas activas al mes con Haiku 5.5 o unas 2.700 con Bedrock. El escenario base de 03 llega en el mes 12 con la pila C; con Bedrock se queda justo por debajo.

### 1.6 Qué pasa al acabarse los créditos

Primero, la fecha. **Lo que se acaba antes no son los créditos, es el plan gratuito de AWS: hacia el 28-05-2027.** Ese día la cuenta se cierra aunque queden créditos ([AWS](https://aws.amazon.com/free/faqs/)), y con ella todo lo que usa IA: el respaldo de Anthropic está a 0. Hay 90 días para reabrirla pasando al plan de pago sin perder nada, pero mientras tanto la IA está parada. Los créditos solo se acaban antes si se usa mucho: con el tope global de las cuentas entero cada día (20 operaciones, unos 0,64 USD) los 80 USD llegan hasta el 9-04-2027, más o menos. Ese tope solo frena a las cuentas con correo: las invitaciones, la cuenta del fundador y el hilo gastan aparte (riesgo 4).

Hay dos caminos, y conviene decidirlos en marzo de 2027 para tenerlos listos el 01-05:

| | **Bedrock de pago** (pasar la cuenta de AWS al plan de pago) | **Anthropic de pago** (la API directa) |
|---|---|---|
| Qué cambia en el código | Nada | Poco: el Worker ya usa la API de Anthropic como respaldo |
| Modelos | Haiku 4.5 y Sonnet 4.6. Los 5.5, no: AWS los denegó a esta cuenta (caso cerrado el 03-12) | Todos, también Haiku 5.5 y Sonnet 5.5 |
| Precio de la IA | Haiku 4.5: 1,10 y 5,50 USD por millón con el perfil europeo (1 y 5 en el global, que saca los datos de Europa) | Haiku 4.5: 1 y 5. **Haiku 5.5: 0,10 y 0,50** (con un 30 % más de tokens) |
| Búsqueda | Tavily: gratis hasta 1.000 créditos al mes; después, 0,008 USD por crédito o 30 USD al mes por 4.000 | La suya, 10 USD por 1.000 búsquedas; o seguir con Tavily |
| Persona normal al mes (sin caché) | 1,16 USD mientras haya créditos y la búsqueda quepa en lo gratis; **1,69–2,22 USD** pagándolo todo | **0,80 USD** con Haiku 5.5 y su búsqueda; 0,67 con Tavily básica |
| Lo bueno | Aprovecha los créditos que queden hasta el 28-11-2027; sin migrar nada | La mitad de coste por persona; los modelos nuevos |
| Lo malo | Hay que poner una tarjeta en AWS, y a partir del tope del Worker cada operación se paga. Si los créditos no cubrieran Claude (riesgo 1), se pagaría desde la primera operación. Y AWS dice que los créditos no cubren impuestos: hay que ver en la primera factura si sale IVA | Hay que recargar saldo (03 proponía 50 USD de primera recarga); la calidad de Haiku 5.5 no está medida |
| Qué hay que medir antes | Nada | El banco con Haiku 5.5 y la búsqueda de Anthropic (unos 2–3 USD; pasa por finanzas) |

**Mi recomendación:** las dos cosas, en este orden. Primero, **pasar AWS al plan de pago antes del 01-05-2027**, con una alerta de presupuesto en AWS Budgets (gratis) y el tope del Worker por debajo de lo que quede de crédito: no cuesta nada si la consola confirma antes que los créditos cubren Claude (riesgo 1), alarga los créditos seis meses y permite pedir AWS Activate (hasta 1.000 USD, que cubren por escrito los modelos de terceros en Bedrock; el plan gratuito no puede pedirlo). Segundo, **medir Haiku 5.5 en Anthropic** en cuanto haya que pagar la búsqueda o en cuanto se cobre: si da la misma calidad en el banco, pasar a la pila C, que deja el doble de margen. Las dos pasan por finanzas y necesitan el «sí» del fundador.

---

## 2. La hoja de ruta, ordenada por coste y por impacto

Parte de la de `07` (§ 5) y de las etapas E0 a E5 de `03`, y la reordena por lo que cuesta cada paso: primero lo que no gasta ni pide nada; después lo que pide un trámite gratuito (la cuota de AWS); después lo que pide un día de trabajo (D1); y al final lo que pide dinero. **Cada paso lleva su disparador medible**: no se hace antes de que salte, salvo que se diga por qué. Casi todos los disparadores se leen en `GET /salud` y `/cfg`, que ya existen (`12` § 5).

### 2.1 Escalón 0 · Versión 1 sin gastar (diciembre de 2026 y enero de 2027)

Entra lo que `07` marca «ahora» (§ 5.1), con tres cambios por coste, que van en negrita:

| Qué | Por qué ahora | Coste | Impacto (criterios del fundador) |
|---|---|---|---|
| El núcleo: empezar (separar o desgranar), opciones, investigar, relacionar, redactar, en el servidor | Ya está en `12`; es el producto | Lo medido: 0,032 USD por operación, de los créditos | 2, 3, 6, 8 |
| Volver: Fechas que esperan, el diario, la pregunta que te dejaste, el also de la memoria (n.º 1–4 de `07`) | La puerta de E0 es la vuelta a los 7 días | Casi 0: cada fecha se mira una vez para todos | 2, 1 |
| Construir: la pizarra mínima y Campo (n.º 29 y 30) | Que ningún comienzo acabe en una lista | 0 (no usan IA) | 3, 4, 5 |
| Estudiar: Ponte a prueba y la corrección (n.º 7 y 13) | El estudiante es el cliente de 03 | 0 en Ponte a prueba; la corrección, como una operación | 2, 9 |
| Compartir y capturar: Sigue tú, tu vista como imagen, compartir desde Android, el atajo del iPhone (n.º 14, 15, 19, 20) | Que la beta enseñe lo que hace | 0: lo que se recibe no gasta IA | 16, 1 |
| La memoria común y la caché por huella (n.º 37) | Lo que se separó una vez sale gratis para todos | 0: ya está en el Worker | 8, 11 |
| Cupos, parte de salud y eventos de medida (n.º 38 y los eventos de `03` § 12.3 y `07` § 5.5) | Sin medir no hay disparadores | 0 | 10, 17 |
| La lista de socios fundadores, sin cobro (n.º 33) | Mide las ganas de pagar sin facturar | 0 | 9, 17 |
| **Las fuentes fijas (n.º 39), adelantadas de «3 meses» a la versión 1** | Es lo único que estira la búsqueda gratuita, que es el primer muro (§ 1.4). `07` ya proponía adelantarlas si no hay gasto | 0; un parte de salud por fuente | 8, 11, 10 |
| **Agrupar las escrituras en el cliente: como mucho una por proyecto cada 60 s y al salir** (propuesta de `12` § 7) | Multiplica por 2–3 las personas que caben en KV antes de mudarse a D1 | 0 | 8 |
| **Pausar el hilo diario** (la noticia del día; `05` § 4.6) y **medir la búsqueda básica** con el banco | Libera 120 créditos de Tavily al mes; la básica pasa de unas 290 a 440–500 operaciones al mes | 0 en dinero; el banco, con el presupuesto de IA del equipo | 8, 11 |

**Con esto, cuántos caben:** unas 7–9 personas normales sin las palancas; 11–15 con ellas (§ 1.4).
**Puerta para pasar** (la de E0 de `03`): vuelve a los 7 días el 40 % o más; dos operaciones o más por persona y semana; ningún error grave sin corregir; el 60 % de los hechos confirmados; el 15 % pide el pase o «avísame».

### 2.2 Escalón 1 · Lo que pide la cuota de AWS (0 €, un trámite del fundador)

| Qué | Disparador medible | Qué desbloquea |
|---|---|---|
| **El caso de soporte para subir la cuota**: Haiku 4.5 a 60 peticiones por minuto y Sonnet 4.6 a 20 (paso a paso en `12` § 3.3) | Hay que abrirlo **antes de dejar entrar a más de 5 personas en la beta**, porque tarda de minutos a días. Si no se ha abierto, salta en cuanto `/salud` enseñe un solo día con `errores.cola` > 0 o con fallos 429 de Bedrock | Subir la cola de 2 a 4 operaciones a la vez (`POST /cfg {"ops_a_la_vez": 4}`), sin publicar nada |
| Subir la cola a 4 | AWS contesta y en `/salud` los 429 bajan a 0 | Unas 12–20 operaciones por minuto en los picos: aguanta las horas punta de unas 1.000–2.000 personas activas al día |
| «Míralo a fondo» con Sonnet abierto a todos | Cuota de Sonnet a 20 y gasto del día por debajo de la alerta (1 USD) una semana seguida | La segunda opinión, a petición |

### 2.3 Escalón 2 · Lo que pide D1 (0 €, un día de trabajo)

| Qué | Disparador medible | Qué desbloquea |
|---|---|---|
| **Pasar los proyectos de KV a D1** (los cinco pasos de `12` § 7) | **Dos días seguidos con más de 600 escrituras en KV** (la alerta que ya da `/salud`), o 8 personas activas en un mismo día, lo que llegue antes | De 10–15 a unas 1.000 personas activas al día, gratis |
| Excepción: hacerlo antes | Si la beta va a empezar con más de 8 personas a la vez. `07` lo quería «ahora» para no tener que mudarse con datos de gente dentro; es razonable si el trabajo del escalón 0 deja un día libre | Lo mismo, sin mudanza |

Mientras tanto, KV tiene un efecto que hay que saber: al pasar de 1.000 escrituras en un día, la sincronización falla hasta las 00:00 UTC. Lo hecho no se pierde (queda en el navegador), pero no pasa al otro dispositivo.

### 2.4 Escalón 3 · Lo que pide dinero (cada paso, por finanzas y con el «sí» del fundador)

Ordenado por cuándo es probable que salte el disparador:

| Orden | Qué | Disparador medible | Cuánto cuesta | Qué desbloquea |
|---|---|---|---|---|
| 1 | **Pasar la cuenta de AWS al plan de pago**, con alerta en AWS Budgets y el tope del Worker en 90 USD | **Fecha: antes del 01-05-2027**, para no llegar al 28-05 con prisa; antes, la consola tiene que confirmar que los créditos cubren Claude (riesgo 1) | 0 € si los créditos cubren Claude y el tope aguanta (vigilar el IVA en la primera factura); pide tarjeta | Los créditos que queden valen hasta el 28-11-2027; sin esto, todo lo que usa IA se para el 28-05-2027 |
| 2 | **Pagar la búsqueda** (Tavily por uso con un tope mensual, o su plan Project) | La búsqueda pasa a básica por ritmo antes del día 15 **dos meses seguidos**, o `tavily_mes` llega a 900 antes del día 25; y la puerta de E0 se ha cumplido. Si la puerta no se cumple, no se paga: el problema no es la búsqueda | 0,008 USD por crédito (0,53–1,06 USD por persona normal al mes) o **30 USD al mes por 4.000 créditos**: unas 1.000–2.000 operaciones al mes, 30–60 personas normales (el plan Project, como parece, sustituye a los 1.000 gratis; el pago por uso, en cambio, se suma a ellos: confirmarlo con Tavily antes) | Pasar de unas 10 a unas 30–60 personas normales. De ahí, el siguiente muro es AWS: 40 personas normales gastan unos 46 USD al mes de créditos, que con los ~80 que quedan duran menos de dos meses (pasa a ser el paso 3) |
| 3 | **Decidir el proveedor de después**: medir Haiku 5.5 y la búsqueda de Anthropic con el banco | Antes de pagar la búsqueda, o al gastar 72 USD de los 90 (el 80 %, aviso naranja de `finanzas/PRESUPUESTO.md`), lo que llegue antes | Unos 2–3 USD de Anthropic para el banco; después, la primera recarga de 50 USD que proponía 03 | Si la calidad aguanta, la persona normal pasa de 1,69 a 0,80 USD al mes (§ 1.3) |
| 4 | **Cobrar**: alta de autónomo y vendedor registrado (Paddle, Lemon Squeezy o los pagos gestionados de Stripe) | **25 socios fundadores apuntados en la lista en 4 semanas** (la puerta de E2 de 03), y la puerta de E1 (vuelve a los 30 días el 20 %) | 80–88 €/mes de tarifa plana de autónomo; el vendedor registrado, solo comisión (en torno al 5 % + 0,45 €, de 03) | Los primeros ingresos; el Pase para mayo y junio |
| 5 | **La revisión legal** (derechos de prensa, condiciones, privacidad) | Antes de publicar en abierto nada hecho con trozos de noticias: Tu noticia pública, «Esto separado», páginas de hechos (§ 3, riesgo 5) | 300–800 € (estimación de 03) | Que lo compartido pueda indexarse y traer gente sola (criterio 16) |
| 6 | **Workers de pago** | Un día con errores de CPU (código 1102) en más del 1 % de las peticiones, o más de 60.000 peticiones en un día (el aviso de `06`; el tope gratuito es 100.000), o pasar los límites diarios de D1 | **5 USD al mes** | 10 millones de peticiones y 30 millones de ms de CPU al mes, sin el límite de 10 ms por petición ni los topes diarios de D1 |
| 7 | El resto de 03 y 07, cuando toque: registro de la marca (unos 150 €), cuenta de Chrome Web Store (5 USD), el Pase de exámenes y las funciones de 3, 6 y 12 meses de `07` | Las puertas de cada etapa (E2 a E5 de 03; § 5.2–5.4 de 07) | Lo que dice cada documento | — |

**Lo que no cambia de 07 y 03:** lo que no se hace en 12 meses (app nativa, bot de WhatsApp, API pública, planes de empresa, publicidad, afiliación, venta de datos) sigue igual. Y la Sala sigue a 6 meses, con su prueba previa con cinco estudiantes.

---

## 3. Riesgos, con números

| # | Riesgo | Con números | Qué lo dispara o lo avisa | Qué se hace |
|---|---|---|---|---|
| 1 | **El fin de los créditos y del plan gratuito de AWS** | El plan gratuito termina hacia el **28-05-2027** o al gastar los créditos, y la cuenta se cierra. Con el tope global entero cada día (20 operaciones), los 80 USD duran hasta el **9-04-2027**; al ritmo de Tavily gratis, más allá de mayo. Si llegaran a 100, la cuenta se cerraría: por eso el tope del Worker está en 90, que a precio de lista son unos 99 reales con el recargo europeo (margen de 1 USD: finanzas recomienda bajarlo a 85). **Por confirmar:** que los créditos del plan gratuito cubren Claude en Bedrock, que se factura a través de AWS Marketplace. A favor: en la consola, el 30-11, el crédito listaba «Amazon Bedrock» y «AmazonBedrockFoundationModels» entre sus servicios; el plan gratuito promete no cobrar nunca y bloquea las ofertas de Marketplace que pueden cobrar, y aun así Claude funciona en esta cuenta. En contra: las condiciones de los créditos promocionales excluyen AWS Marketplace «salvo que lo autoricemos», sin excepción escrita para el plan gratuito (Activate sí la tiene), y Claude sale en Cost Explorer con su propio nombre de servicio, no como «Amazon Bedrock». La factura de noviembre en 0,00 USD prueba poco: Bedrock se activó el 28–30-11 y gastó céntimos, y lo de Marketplace puede ir en una factura aparte. Si no lo cubrieran, el gasto iría a una tarjeta que la cuenta no tiene. | `gastado_aws` en `/cfg` frente a AWS Billing → Credits y → Bills, cada semana (`finanzas/PRESUPUESTO.md`). La prueba buena: desde el 02-12 los bancos han gastado unos 6 USD reales; en Credits, lo usado tiene que rondar esa cifra, y en Bills, diciembre, las líneas «Claude … (Amazon Bedrock Edition)» tienen que llevar al lado su crédito | Mirarlo ya, antes de abrir la beta (pendiente en `CLAUDE.md`). Si no lo cubren: parar la IA salvo el banco mínimo y decidir proveedor (§ 1.6). Plan de pago antes del 01-05-2027 y proveedor de después decidido en marzo |
| 2 | **Que AWS no suba la cuota** | 10 peticiones por minuto: **2 operaciones a la vez**, unas 3–6 por minuto. No limita el volumen del día (con el tope de 20 operaciones, sobra); limita los picos. Con unas 300–500 personas activas al día, la hora punta ya pasaría de 5 operaciones por minuto. En el banco, 15 de 34 casos fallaron con solo 2 peticiones a la vez, antes de los reintentos y la cola. Y la cuenta está en el plan gratuito, al que AWS ya negó los modelos 5.5: es posible que tampoco suba la cuota hasta pasar al plan de pago (sin confirmar) | `/salud`: `errores.cola`, fallos 429 y `bedrock.reintentos` | Los reintentos y la cola ya están (`12` § 3.2). Si AWS no la sube: el perfil global (`global.anthropic…`), que reparte entre más regiones y no lleva el recargo del 10 %, pero saca los datos de Europa (pasa por finanzas y por la revisión legal); o adelantar el paso a la API de Anthropic |
| 3 | **KV** | **1.000 escrituras al día**: 10–15 personas activas. La persona número 15 o 16 del día puede hacer que falle la sincronización de todos hasta las 00:00 UTC. Lo hecho no se pierde, pero no pasa a otro dispositivo; si alguien borra su navegador ese día, pierde lo de ese día | La alerta de 600 escrituras al día de `/salud` | Agrupar escrituras en el cliente (×2–3); D1 al saltar el disparador (§ 2.3) |
| 4 | **Un pico de tráfico** (una pieza compartida que corre) | **El dinero está acotado, pero no tanto como parece**: el tope global (20 operaciones al día) solo frena a las cuentas con correo (`rol === 'cuenta'` en `proxy/worker.js`), unos 0,64 USD al día. Por fuera quedan las invitaciones (cada una con su cupo), la cuenta del fundador (techo de 40 operaciones), el maestro (sin techo), los desmontajes sin cuenta (10 al día hasta el 15-12) y el hilo (hasta 0,30 USD al día): sin invitaciones, unos 2,5 USD al día como mucho. El único freno duro es el tope total de 90 USD; la alerta de 1 USD al día avisa, no corta. Lo que se recibe no gasta IA. Ver lo compartido cuesta lecturas (100.000 al día gratis) y peticiones al Worker (100.000 al día gratis: unas 20.000–50.000 visitas, a 2–5 peticiones cada una). **Lo que se rompe es la primera impresión**: si 5.000 visitas traen un 2 % de altas, son 100 personas que quieren probar y solo hay 20 operaciones para todas. Y si se acaba Tavily, el motor responde «sin fuente», que para este producto es peor que no responder (`finanzas/CAJA.md`) | `/salud`: errores de cupo; `tavily_mes`; peticiones del día en el panel de Cloudflare | Tener escrito el mensaje de «hoy no quedan operaciones; lo que ya está separado sí se puede ver». Que el motor no separe sin búsqueda (decirlo y no gastar la operación). Subir el tope global solo con el «sí» de finanzas. Workers de pago (5 USD) si se pasa de 60.000 peticiones al día |
| 5 | **Los derechos de los editores de prensa** (art. 129 bis de la Ley de Propiedad Intelectual, que trae el Real Decreto-ley 24/2021 desde la Directiva 2019/790) | Da a los editores, durante **dos años**, el derecho a autorizar o prohibir la reproducción y la puesta a disposición en línea de sus publicaciones por los prestadores de servicios de la sociedad de la información. **No cubre** los hiperenlaces, el uso privado o no comercial de particulares ni las palabras sueltas o extractos muy breves ([Cuatrecasas](https://www.cuatrecasas.com/es/spain/propiedad-intelectual/art/transposicion-directiva-derechos-de-autor-ii); texto consolidado en el BOE, `boe.es/eli/es/rdlg/1996/04/12/1/con`). and also, cuando cobre, será un servicio comercial. Lo privado (tu proyecto, para ti) tiene poco riesgo; **lo publicado** (Tu noticia pública, «Esto separado», páginas de hechos, la noticia del día en canales, el periódico compuesto) es lo que lo toca. Coste de prevenirlo: 300–800 € de revisión legal (estimación de 03). No hay cifra de sanciones que pueda dar sin esa revisión | Cualquier función que publique trozos de noticias en abierto | Lo publicado, con enlaces y palabras propias, y citas literales muy breves. Nada de periódico compuesto en 12 meses (ya lo decían 03 y `CLAUDE.md`). La revisión legal antes de abrir lo publicado a los buscadores (§ 2.4, paso 5). El BOE y las fuentes oficiales no tienen este problema (art. 13 LPI, según 03) |
| 6 | **Que Haiku 5.5 no dé la talla** (afecta solo a la pila C) | La pila C es la única con la que el escenario base de 03 sale positivo en el mes 12 (+180 €/mes frente a −18 €). Si Haiku 5.5 no aguanta la calidad, queda la A2: hacen falta unas 2.700 personas activas al mes en lugar de unas 1.000 para cubrir la tarifa plana | El banco con `--verdad` y los gemelos | Medirlo antes de depender de él (§ 2.4, paso 3). Plan B: Haiku 4.5 en Anthropic (pila B, parecida a la A2) y subir el precio o bajar el cupo gratuito |
| 7 | **Que Tavily cambie su plan gratuito** | La compró Nebius el 10-02-2026 (03). Si quitara los 1.000 créditos gratis, la beta sin gasto se quedaría en las operaciones que salgan de la caché y de las fuentes fijas | El correo de Tavily; `tavily_mes` | Las fuentes fijas (escalón 0) y la búsqueda de Anthropic como alternativa (10 USD por 1.000) |

---

## 4. Lo que queda desfasado en 03, 06 y 07

No toco esos documentos; dejo aquí lo que ya no vale, para que quien los lea sepa qué cifra manda.

| Documento | Lo que dice | Lo que vale ahora | Por qué |
|---|---|---|---|
| `03` § 7.1 y A.1 | Separar con Haiku 4.5: 0,020 USD, con 3 búsquedas | **0,029 USD a lista y 0,032 con el recargo europeo**, con 2 búsquedas | Medido en la segunda vuelta del motor (verificación incluida); 03 no sumaba el 10 % de los perfiles `eu.` |
| `03` § 7.3 | 90 USD de AWS dan para 4.500 separaciones con Haiku | Unas **2.800** con 90 USD y unas 2.500 con los ~80 que quedan | Mismo motivo |
| `03` § 7.3, `07` (cabecera) | Tavily gratis da para unas 190 separaciones al mes; cada separación gasta 6 créditos | Unas **290 operaciones al mes** (220–440), 4 créditos por operación en avanzada; menos si las consultas fijas gastan mucho | Se miden 2 búsquedas por operación, no 3 |
| `03` § 7.4 | El cupo es de 5 llamadas a la IA al día | **5 operaciones al día**: una operación cuenta una aunque haga varias llamadas; lo de la caché no cuenta | `12` § 2 |
| `03` § 6.1 | Plus: 60 separaciones, 40 hilos y 4 noticias al mes | **60 operaciones al mes** en total | Con Bedrock, el Plus de 03 pierde dinero al tope (§ 1.5) |
| `03` § 6.1 | Gratis: 10 separaciones y 5 hilos al mes; un usuario gratuito cuesta 0,05 € | Gratis, cuando se cobre: **todo lo que no usa IA, la caché y unas 3 operaciones nuevas al mes**. Cuesta 0,05–0,09 € según el proveedor, con un 30 % de caché (0,06–0,13 € sin caché) | 0,05 € suponía Haiku 5.5, que AWS no da a esta cuenta |
| `03` § 7.5 | Equilibrio con tarifa plana: 2.185 activas (109 de pago) al 5 % | **980 (49) con Haiku 5.5 y 2.743 (137) con Bedrock** | El margen de quien paga y el coste del gratuito dependen ahora del proveedor (§ 1.5) |
| `03` § 7.3, `07` § 5.3, `finanzas/CAJA.md` | El plan gratuito de AWS caduca hacia el 28-05-2027 | **Sigue siendo cierto**, y el encargo de este documento lo daba por resuelto («vencen el 28-11-2027»): eso solo pasa con el plan de pago | [FAQ de AWS](https://aws.amazon.com/free/faqs/) |
| `03` § 12.4 | Modelo: decidir Haiku o Sonnet con la prueba H4 | **Haiku por defecto** ya está decidido y puesto en el motor (`11`); Sonnet, a petición | `11-MOTOR.md` |
| `06` § 7 | Lo primero que se acaba si funciona: las 20 llamadas al día y KV | Antes que eso se acaba **Tavily**, y en los picos, la cuota de Bedrock | § 1.4 |
| `06` § 7 | La noticia del día: unos 0,12 USD al día de AWS | Sigue valiendo, pero además gasta unos 120 créditos de Tavily al mes que hoy son lo más escaso. Propongo pausarla (como `05` § 4.6) hasta que se pague la búsqueda | § 1.4 |
| `07` § 5.1 | Beta de 10–15 personas sin gasto | **7–9 personas normales** sin palancas; 11–15 con las fuentes fijas, el hilo en pausa y la búsqueda básica | § 1.4 |

---

## 5. Qué decide el fundador

| Decisión | Opciones | Recomendación | Cuándo |
|---|---|---|---|
| Cuota de AWS | Abrir el caso ya; esperar | **Abrirlo ya**: es gratis y tarda días (`12` § 3.3) | Antes de abrir la beta a más de 5 personas |
| Consola de AWS | Mirarla; esperar | **Mirar Billing → Credits y la factura en curso de diciembre**: confirma si los créditos cubren Claude en Bedrock (la de noviembre, en 0,00 USD, prueba poco) | Esta semana, antes de abrir la beta |
| Créditos por actividades del plan gratuito | Hacerlas; no | **Hacerlas**: hasta 100 USD más de crédito, 20 por actividad, sin gastar dinero. Empezar por el presupuesto de AWS Budgets, que hace falta igual, y la petición en el *playground* de Bedrock. Subir el tope del Worker con lo ganado lo decide el fundador | Esta semana; antes del 28-05-2027 como muy tarde |
| Tope del Worker | 90 USD a lista (≈ 99 reales); 85 (≈ 94) | **85**, hasta cuadrar `gastado_aws` con la consola | Ya (`POST /cfg`, con el código maestro) |
| Después del 28-05-2027 | Plan de pago en AWS; Anthropic de pago; las dos | **Las dos, en orden**: plan de pago en AWS antes del 01-05 (0 € si los créditos cubren Claude; abre AWS Activate); medir Haiku 5.5 antes de pagar la búsqueda (§ 1.6) | Decidir en marzo de 2027 |
| La beta sin gasto | Tal cual (7–9 personas); con las tres palancas (11–15) | **Con las palancas**: fuentes fijas, hilo en pausa y medir la búsqueda básica | Versión 1 |
| El primer gasto | La búsqueda; la IA; nada | **La búsqueda**, solo cuando salte su disparador y se haya cumplido la puerta de E0 (§ 2.4) | Previsiblemente, febrero o marzo de 2027 |
| Los cupos cuando se cobre | Los de hoy (5 al día gratis); los de 03; los de aquí | **Gratis: todo lo que no usa IA, la caché y 3 operaciones nuevas al mes. Plus: 60 al mes.** Durante la beta, los de hoy valen: está cerrada y el tope global la protege | Al construir el cobro (E2) |
| Precios | Los de 03 | **Los de 03**, sin cambios (4,99 €, 39 €, 9,99 € y 29 €); lo que cambia es el cupo | Con la encuesta de precio (H8 de 03) |
| Autónomo y revisión legal | Las puertas de 03 | **Las de 03**: autónomo con 25 socios en la lista; revisión legal antes de publicar trozos de noticias en abierto | E2 |

---

## Revisión de las cuentas (finanzas)

**Lo que se pidió:** que el agente `finanzas` revisara las cuentas y dejara aquí su visto bueno o sus cambios.

**Lo que ha pasado:** en la sesión en la que se escribió este documento no estaba disponible la herramienta para lanzar subagentes, así que **el agente finanzas no ha podido revisarlo todavía**. No lo doy por revisado. Lo que sí he hecho es comprobar las cuentas con sus reglas (§ 3 de `.claude/agents/finanzas.md`: cada cifra con su fuente, las estimaciones marcadas y cómo salen, nada inventado) y por un segundo camino: rehaciendo a mano las cifras clave sin usar las funciones del programa del anexo. Queda para la sesión que coordina: lanzar a finanzas sobre este archivo y añadir aquí su visto bueno o sus cambios. *(Hecho: ver «Revisión de finanzas (05-12-2026)», al final del documento.)*

**Comprobaciones hechas (05-12-2026):**

| Cifra | En el texto | Rehecha a mano | Resultado |
|---|---|---|---|
| Neto del Plus mensual a 4,99 € | 3,42 € | 4,99 / 1,21 − 0,25 − 0,45 = 3,424 | Bien |
| Operación en Bedrock con recargo | 0,032 USD | 0,029 × 1,10 = 0,0319 | Bien |
| Persona normal hoy | 1,16 USD | 33 × 0,0319 + 4 × 0,011 + 3 × 0,022 = 1,163 | Bien |
| Operaciones al mes en Tavily gratis | unas 290 | (700 − 84) / 4 + (300 − 36) / 2 = 286 | Bien |
| Personas normales con 80 USD | 12 hasta mayo; 6 hasta noviembre | 11,97 y 5,86 | Bien (redondeo) |
| Fecha de fin de créditos con el tope global entero | hacia el 9-04-2027 | 80 / (20 × 0,0319) = 125 días desde el 05-12 | Bien |
| Equilibrio con tarifa plana, A2, 5 % | 2.743 (137) | 2.743 (137) | Bien |
| Equilibrio con tarifa plana, C, 5 % | 980 (49) | 980 | Bien |
| El Plus de 03 al tope con A2 | pierde dinero | 104 operaciones = 4,48 € de coste frente a 3,42 € de neto; con 60, 2,59 € | Bien |

**Correcciones que salieron de la comprobación y ya están aplicadas:**
1. La primera versión de la tabla de equilibrio (§ 1.5) usaba costes redondeados y daba, con la pila A2 y un 3 % de conversión, 290 personas activas para cubrir la infraestructura. Con los costes exactos el divisor sale negativo por muy poco: **con Bedrock y un 3 % no se llega**. Corregido en la tabla y en el resumen; las demás cifras cambiaron solo en el redondeo (2.741 → 2.743; 982 → 980).
2. «Míralo a fondo» con Sonnet: 0,098 / 0,029 = 3,4 veces el coste de Haiku. Comprobado.

**Lo que finanzas debería mirar en especial** (dudas que no puedo cerrar yo):
- **Lo gastado de verdad.** Uso unos 80 USD disponibles: el tope de 90 menos al menos 5,4 USD medidos en los bancos y un margen para el uso del fundador y del hilo, que no veo. La cifra buena está en `/cfg` (`gastado_aws`) y en AWS Billing.
- **Si los créditos cubren Claude en Bedrock** (riesgo 1). Es lo que más puede mover el plan: si no lo cubren, la pista de AWS no existe.
- **El cambio de 0,90 €.** Es prudente: con el cambio de hoy (en torno a 0,86 €, de memoria) los costes en euros saldrían algo menores.
- **Lo que no entra en estas cuentas:** el consumo de los agentes de Claude con los que se construye and also, que finanzas ya ha señalado como coste real; y el tiempo del fundador.
- **El tope de gasto en Tavily de pago.** No he comprobado si Tavily deja poner un límite mensual al pago por uso. Si no lo deja, conviene el plan Project (30 USD al mes, cerrado) antes que el pago por uso.

---

## Fuentes

**Del repositorio**
- `docs/banco/empezar-2026-12-05.md`, `empezar-2v-haiku.md`, `empezar-2v-haiku-rehecho.md`, `empezar-sonnet-8.md`, `empezar-haiku-resto.md`, `empezar-haiku-prueba.md`, `empezar-haiku-repite.md` y sus JSON (coste, tiempo y búsquedas por caso).
- `docs/presentacion/11-MOTOR.md` (las tres vueltas), `12-INTERMEDIARIO.md` (§ 2, 3, 5, 7, 8 y 10), `03-MERCADO-Y-NEGOCIO.md`, `05-PRODUCTO.md` (§ 4.6 y 7.3), `06-MARKETING-AUTOGESTIONADO.md` (§ 7), `07-FUNCIONALIDADES-Y-ROADMAP.md` (§ 3.7, 3.8 y 5).
- `proxy/worker.js`: `PRECIOS_BEDROCK` (1 y 5 USD para Haiku, 3 y 15 para Sonnet, sin recargo), `CUPO_CUENTA = 5`, `CUPO_CUENTAS_DIA = 20`, `PRESUPUESTO_AWS = 90`, `TAVILY_MES = 1000`, `TAVILY_BASICO_DESDE = 700`, `MAX_LLAMADAS_OP = 8`, `OPS_A_LA_VEZ = 2`.
- `motor/relacionar.js`, `motor/componer.js`, `motor/investigar.js`, `motor/fijas.js`: modelo (Haiku por defecto) y topes de tokens y de búsquedas de cada operación.
- `finanzas/CAJA.md`, `finanzas/PRESUPUESTO.md`, `finanzas/UNITARIA.md`.

**Precios y condiciones oficiales** (consultados el 05-12-2026)
- Anthropic, precios de la API (modelos, búsqueda web, lotes, recargo de los perfiles regionales en Bedrock y Google Cloud): [platform.claude.com/en/docs/about-claude/pricing](https://platform.claude.com/en/docs/about-claude/pricing).
- AWS, ficha de Claude Haiku 4.5 en Bedrock (perfiles `eu.` y `global.`, facturación a través de AWS Marketplace): [docs.aws.amazon.com](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-haiku-4-5.html).
- AWS, precios de Bedrock: [aws.amazon.com/bedrock/pricing](https://aws.amazon.com/bedrock/pricing/) (la tabla de Anthropic no se pudo leer desde esta sesión; se usa la de Anthropic con su recargo del 10 %).
- AWS, plan gratuito: [FAQ](https://aws.amazon.com/free/faqs/) y [guía de facturación, planes del plan gratuito](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html).
- Sobre si los créditos cubren Claude en Bedrock (no concluyente): [AWS re:Post, «AWS credits for Bedrock»](https://www.repost.aws/de/questions/QULMmXNMRwRvGSYm6OGt6e3Q/aws-credits-for-bedrock) (respuestas sin fecha, de hace unos dos años, que dicen que no); [AWS Startups, créditos de Activate para modelos de terceros](https://aws.amazon.com/aws-startups/learn/aws-activate-credits-now-accepted-for-third-party-models-on-amazon-bedrock/) (02-04-2024; solo Activate).
- Tavily, créditos y precios: [docs.tavily.com/documentation/api-credits](https://docs.tavily.com/documentation/api-credits.md).
- Cloudflare: [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [KV](https://developers.cloudflare.com/kv/platform/pricing), [D1](https://developers.cloudflare.com/d1/platform/pricing/).

**Normas** (no es asesoramiento jurídico)
- Art. 129 bis de la Ley de Propiedad Intelectual (Real Decreto-ley 24/2021): resumen de [Cuatrecasas](https://www.cuatrecasas.com/es/spain/propiedad-intelectual/art/transposicion-directiva-derechos-de-autor-ii); texto consolidado en `boe.es/eli/es/rdlg/1996/04/12/1/con`. Directiva (UE) 2019/790, art. 15.

---

## Anexo A. Supuestos y programa para rehacer las cuentas

Python 3, sin librerías ni red. Da todas las cifras del § 1.

### A.1 Supuestos

| Supuesto | Valor | Origen |
|---|---|---|
| Cambio | 1 USD = 0,90 € | 03 |
| Operación con búsqueda, Haiku 4.5, a lista | 0,029 USD | medido (segunda vuelta) |
| Recargo de los perfiles `eu.` de Bedrock | × 1,10 | oficial (Anthropic) |
| Relaciones; redactar | 0,010 y 0,020 USD | estimación |
| Búsquedas por operación | 2 | medido |
| Tavily | 1.000 créditos al mes; 120 para el hilo; avanzada (2) hasta 700, básica (1) después; 0,008 USD por crédito de pago | `proxy/worker.js`; oficial |
| Búsqueda de Anthropic | 0,01 USD | oficial |
| Haiku 5.5 frente a Haiku 4.5 | una décima parte del precio, × 1,3 tokens | oficial |
| Perfiles al mes (con búsqueda, relaciones, redactar) | ligero 9, 0, 1; normal 33, 4, 3; intenso 90, 10, 10 | estimación |
| Créditos de AWS disponibles | unos 80 USD (tope 90 menos lo gastado; al menos 5,4 USD medidos en los bancos) | estimación; lo confirma finanzas con `/cfg` |
| Meses que quedan | 5,75 hasta el 28-05-2027; 11,75 hasta el 28-11-2027 | desde el 05-12-2026 |
| Neto con vendedor registrado | `p / 1,21 − 0,05 × p − 0,45` | 03 |
| Mezcla de quien paga | 40 % mensual, 30 % anual, 30 % pase | 03 |
| Quien paga | perfil normal | estimación |
| Usuario gratuito | 2 operaciones nuevas al mes | estimación |
| Caché | 0 % o 30 % de aciertos | estimación (03) |
| Gastos fijos | 7, 87 y 207 € al mes | 03 |

### A.2 Fórmulas

- Coste de un perfil = (operaciones con búsqueda × 0,029 + relaciones × 0,010 + redactar × 0,020) × factor del modelo + búsquedas × precio de la búsqueda. Factor: 1,10 en Bedrock `eu.`; 1 en Anthropic con Haiku 4.5; 0,13 con Haiku 5.5.
- Operaciones en Tavily gratis = (700 − 0,7 × 120) ÷ 4 + (300 − 0,3 × 120) ÷ 2 = 154 + 132 = 286 al mes.
- Equilibrio: `MAU = F / (c × m − (1 − c) × cf)`, con m = neto − coste de quien paga y cf = coste de un usuario gratuito. Si el divisor es ≤ 0, no hay equilibrio.
- Operaciones gratuitas sostenibles por persona = `c × m / (1 − c)` ÷ coste de una operación.

### A.3 El programa

```python
EUR, REG, OP, BQ = 0.90, 1.10, 0.029, 2
perf = {'ligero': (9, 0, 1), 'normal': (33, 4, 3), 'intenso': (90, 10, 10)}
def tok(p, f): b, r, d = perf[p]; return (b*OP + r*0.010 + d*0.020)*f
def bus(p): return perf[p][0]*BQ
pilas = {'hoy': lambda p: tok(p, REG),
         'A':  lambda p: tok(p, REG) + bus(p)*2*0.008,
         'A2': lambda p: tok(p, REG) + bus(p)*0.008,
         'B':  lambda p: tok(p, 1.0) + bus(p)*0.010,
         'C':  lambda p: tok(p, 0.13) + bus(p)*0.010,
         'C2': lambda p: tok(p, 0.13) + bus(p)*0.008}
for k, f in pilas.items():
    print(k, ' '.join(f'{p} {f(p):.2f} ({f(p)*0.7:.2f})' for p in perf))
op = {'A': OP*REG + 0.032, 'A2': OP*REG + 0.016, 'B': OP + 0.02, 'C': OP*0.13 + 0.02}
# capacidad
for meses in (5.75, 11.75):
    print(meses, {p: round(80/meses/pilas['hoy'](p)) for p in perf})
print('Tavily, operaciones al mes:', (700 - 0.7*120)/4 + (300 - 0.3*120)/2)
# equilibrio
neto = lambda p: p/1.21 - 0.05*p - 0.45
mezcla = 0.4*neto(4.99) + 0.3*neto(39)/12 + 0.3*neto(9.99)/3
for k in ('A2', 'C'):
    for cache in (0, 0.3):
        m = mezcla - pilas[k]('normal')*EUR*(1 - cache); cf = 2*op[k]*EUR*(1 - cache)
        for c in (0.03, 0.05, 0.08):
            d = c*m - (1 - c)*cf
            print(k, cache, c, 'nunca' if d <= 0 else [f'{F/d:,.0f} ({F/d*c:,.0f})' for F in (7, 87, 207)])
```

---

## Revisión de finanzas (05-12-2026)

*Director financiero · sin IA real y sin gasto · solo se ha tocado este archivo.*

**Veredicto: visto bueno a las cuentas.** Las cifras del § 1 salen de donde dicen y el programa del anexo las reproduce todas. Las correcciones son de matiz, salvo dos que cambian lo que el fundador puede dar por seguro: el tope global **no** acota el gasto como decía el riesgo 4, y pasar AWS al plan de pago **no** es 0 € garantizado mientras no se confirme que los créditos cubren Claude.

### Lo comprobado

| Qué | Cómo | Resultado |
|---|---|---|
| 0,029 USD por operación con Haiku | `empezar-2v-haiku.json`: 0,233 USD ÷ 8 casos = 0,0291; mediana 0,032; de 0,018 a 0,036 | Bien |
| 0,024 (primera vuelta) y 0,098 (Sonnet) | Resúmenes de `empezar-haiku-*.json` y `empezar-sonnet-8.json` | Bien |
| 2 búsquedas por operación | Campo `busquedas` de todas las filas con respuesta de los JSON de `empezar-*` | Bien |
| Gastado en los bancos, «al menos 5,4 USD» | Separar: 0,120 + 0,717 + 2,170 + 0,937 = 3,944. Empezar: 1,246 + 0,233 = 1,479. Total: **5,42 USD a lista, unos 5,96 reales** con el recargo | Bien |
| Precios de Anthropic (Haiku 4.5, Sonnet 4.6, Haiku 5.5 hasta 100.000 tokens, Sonnet 5.5, búsqueda, lotes, recargo del 10 % en los perfiles regionales, que alcanza a Haiku 4.5) | [Página de precios](https://platform.claude.com/en/docs/about-claude/pricing), leída hoy | Bien |
| Tavily: 1.000 gratis, 0,008 por crédito, Project a 30 USD por 4.000, avanzada 2 y básica 1 | [docs.tavily.com](https://docs.tavily.com/documentation/api-credits.md), leída hoy | Bien. La página no dice si el pago por uso admite un tope mensual: sigue abierto |
| Constantes del Worker | `proxy/worker.js`: `CUPO_CUENTAS_DIA = 20`, `PRESUPUESTO_AWS = 90`, `PRECIOS_BEDROCK` sin recargo, perfiles `eu.` en `BEDROCK_EQUIV`, reserva del hilo de 4 créditos al día, paso a básica en 700 o al ir por delante del ritmo del mes | Bien |
| 286 operaciones al mes con Tavily gratis | Con la regla del ritmo y consumo parejo, la avanzada dura hasta 700 créditos; (700 − 84) ÷ 4 + (300 − 36) ÷ 2 = 286. Con consultas fijas de 120 y 360 créditos: 247 y 169 | Bien. Es prudente: no cuenta la caché de búsquedas de 3 y 24 horas del Worker |
| Perfiles, pilas, capacidad y equilibrio | Programa del anexo A ejecutado tal cual: reproduce todas las cifras de las tablas del § 1.3, § 1.4 y § 1.5 | Bien |
| Escenarios de 03 rehechos | A mano, uno por uno (p. ej., mes 12 base con A2: 572 − 214 − 169 − 207 = −18 €) | Bien |
| Netos y mezcla de planes | 3,424; 2,486; 2,436; mezcla 2,846 €. Socios fundadores: 50 × 22,07 = 1.103 € | Bien |
| Coherencia con 12 | 10 peticiones por minuto, 2 operaciones a la vez, 1.000 escrituras al día en KV, de 10 a 15 personas, D1 para unas 1.000 | Bien |
| Coherencia con 05 | 05 § 4.6 ya **decide** pausar el hilo; aquí se «propone». 05 § 7 cuenta 500 separaciones al mes porque supone búsqueda básica; aquí, 290 con la regla real del Worker | Sin contradicción de fondo |

### Lo corregido en el texto

1. **Riesgo 4, el gasto máximo al día.** Decía que el tope global deja el gasto en 0,64 USD al día. El tope solo cuenta las cuentas con correo; las invitaciones, el fundador (40), el maestro, los desmontajes sin cuenta y el hilo van aparte. Sin invitaciones, unos 2,5 USD al día como mucho, y el único freno duro es el tope total. Corregido allí y en el § 1.6.
2. **Pasar AWS al plan de pago «no cuesta nada».** Solo si los créditos cubren Claude, y con el IVA por ver en la primera factura (AWS dice que los créditos no cubren impuestos). Corregido en el resumen, el § 1.6, el § 2.4 (paso 1) y el § 5.
3. **El tope de 90 USD.** Está a precio de lista; con el recargo de los perfiles `eu.` son unos 99 USD reales: 1 USD de margen hasta los 100, que en el plan gratuito cierran la cuenta. Añadido en el § 1.1, el riesgo 1 y una fila en el § 5 (bajarlo a 85 hasta cuadrar con la consola). Los «80 USD disponibles» quedan explicados como USD reales, que es como se usan con los 0,032 por operación.
4. **Tavily Project.** Se presentaba como si se sumara a los 1.000 gratis («de unas 10 a unas 40–60 personas»). Lo normal es que lo sustituya: de unas 10 a unas 30–60. Corregido en el § 2.4, con la duda a la vista.
5. **Cifras menores.** Consultas fijas: de 1 a 3 USD al mes de AWS, no «unos 1,5». Coste de un usuario gratuito con 3 operaciones: 0,05–0,09 € con caché (0,06–0,13 sin caché), no 0,03–0,09. Fecha del cierre: hay 90 días para reabrir la cuenta pasando a pago.

### Los dos puntos que el autor dejó abiertos

**1. ¿Cubren los créditos del plan gratuito Claude facturado por AWS Marketplace?** **Probable, pero no confirmado.** Las señales a favor pesan más:
- el crédito listaba «Amazon Bedrock» y «AmazonBedrockFoundationModels» en la consola el 30-11 (no he encontrado documentación oficial que diga qué factura exactamente ese segundo código);
- el plan gratuito promete no cobrar nunca y bloquea las ofertas de Marketplace que pueden cobrar, y aun así Claude funciona en esta cuenta.

En contra:
- las [condiciones de los créditos promocionales](https://aws.amazon.com/awscredits/) excluyen AWS Marketplace «salvo que lo autoricemos», y solo Activate tiene la excepción escrita ([AWS, 02-04-2024](https://aws.amazon.com/aws-startups/learn/aws-activate-credits-now-accepted-for-third-party-models-on-amazon-bedrock/));
- Claude sale en Cost Explorer con su propio nombre de servicio ([Classmethod, 10-10-2026](https://dev.classmethod.jp/en/articles/bedrock-product-attributes-cost-explorer/));
- una guía de terceros ([Agent Builders HQ, 15-09-2026](https://agentbuildershq.com/blog/aws-free-credits-claude-bedrock)) se inclina por el no.

La factura de noviembre en 0,00 USD prueba poco: hubo céntimos de uso, y lo de Marketplace puede facturarse aparte. **La prueba que lo cierra, hoy:** en Billing → Credits, lo usado tiene que rondar los 6 USD reales de los bancos de diciembre; y en Bills, el mes en curso, las líneas «Claude Haiku 4.5 / Sonnet 4.6 (Amazon Bedrock Edition)» tienen que llevar su crédito al lado. Si lo usado sigue en 0 y aparecen cargos de Claude, los créditos no lo cubren. En ese caso hay que parar la IA y decidir el proveedor ya: el plan entero de «0 € hasta mayo» dejaría de valer.

**2. La caducidad de los créditos.** El texto acierta: en el plan gratuito lo que manda es el cierre de la cuenta a los seis meses (≈ 28-05-2027) o al gastar los créditos. La fecha del 28-11-2027 que muestra la consola solo vale con el plan de pago. Añado dos matices. La FAQ de AWS se contradice: en un apartado dice 6 meses y en otro 12; la guía de facturación y el anuncio de AWS dicen 12 con el plan de pago. Y tras el cierre hay 90 días para reabrir la cuenta sin perder datos ni créditos.

### Lo que el plan no tenía y conviene añadir (ahorro, 0 €)

- **Hasta 100 USD más de créditos de AWS por actividades** ([guía de AWS](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans-activities.html)), 20 USD cada una: un presupuesto en AWS Budgets (hace falta igual), una petición en el *playground* de Bedrock, una instancia de EC2, una aplicación con Lambda, una base de datos en RDS, una tabla en DynamoDB. Se pueden ganar en el plan gratuito; lo creado se borra al terminar. Con las cinco, la pista de AWS se dobla. Hay que mirar en Billing → Credits si alguna ya está hecha. Las hace el fundador, porque hay que entrar en la consola con su cuenta. Está en el § 5.
- **AWS Activate** (hasta 1.000 USD, que cubren por escrito los modelos de terceros en Bedrock) no se puede pedir desde el plan gratuito ([FAQ](https://aws.amazon.com/free/faqs/)). Es una razón más para pasar al plan de pago antes de mayo, si la primera duda se resuelve bien.

### Lo que queda dudoso

| Duda | Por qué importa | Quién la cierra |
|---|---|---|
| Si los créditos cubren Claude (arriba) | Si no, no hay pista de AWS | El fundador, en la consola, esta semana |
| IVA sobre el uso en el plan de pago | Si AWS lo calcula antes de aplicar los créditos, saldría un 21 % de lo gastado cada mes (≈ 2 USD con 9 USD de uso) | La primera factura tras pasar a pago; o el soporte de facturación de AWS, que es gratis |
| Si AWS sube la cuota a una cuenta del plan gratuito | Ya negó los modelos 5.5 a esta cuenta | El caso de soporte (§ 2.2) |
| Si el pago por uso de Tavily admite un tope, y si Project sustituye a los 1.000 gratis | Decide entre pago por uso y plan cerrado | Tavily, antes del paso 2 del § 2.4 |
| Lo gastado de verdad | Los 80 USD son una estimación | `/cfg` (`gastado_aws`) frente a Billing → Credits; lo cuadra el fundador con `ajuste_aws` |
| Los costes no medidos | Investigar, relaciones, redactar, las consultas fijas y los arbitrajes de la memoria (hasta 2 llamadas más por operación) son estimaciones | El banco, cuando haya presupuesto de IA para medirlo |
| El cambio de 0,90 € por dólar | Es prudente; con un cambio más bajo, los costes en euros bajan algo | Sin efecto en las decisiones |

**Lo que no entra en estas cuentas:**
- **El consumo de los agentes de Claude** con los que se construye and also. Es el único coste en dinero que crece hoy, y sigue sin dato (`finanzas/PRESUPUESTO.md`).
- **El dominio** (unos 25 USD al año, estimación).

**Desfase en `finanzas/` que corregiré aparte:** `PRESUPUESTO.md`, `CAJA.md` y `UNITARIA.md` (del 01-12) aún hablan de 300 llamadas al día para todas las cuentas y de 0,05–0,07 USD por llamada, de antes del motor. En coste y capacidad, manda este documento.
