# Informe financiero · noviembre de 2026

Del director financiero al fundador. Primer informe, cerrado el 01-12-2026. Detalle en `INVENTARIO.md`, `PRESUPUESTO.md`, `UNITARIA.md` y `CAJA.md`.

## En una frase

and also no gasta dinero (0 € al mes salvo el dominio y los agentes de Claude), pero **los límites gratuitos son estrechos**: Tavily da para unas 11 preguntas con búsqueda al día, los 100 USD de AWS para una semana si se llena el tope de 300 llamadas, y el **plan gratuito de AWS caduca hacia el 28-05-2027**, seis meses antes que los créditos.

## Semáforo

| Partida | Estado | Por qué |
|---|---|---|
| Créditos de AWS (consumo) | 🟢 Verde (provisional) | Bedrock empezó a usarse el 28–30-11. **Aún no tengo lectura de `gastado_aws`**: se ve en el cuadro de mando con tu código |
| Plan gratuito de AWS (continuidad) | 🟠 Naranja | Caduca a los seis meses (≈ 28-05-2027) o al gastar todos los créditos; si se gastan los 100 USD, se cierra la cuenta. Falta confirmar que los créditos cubren Sonnet 4.6 (se vende por Marketplace) |
| Tavily | 🟡 Amarillo | 650 búsquedas al mes ≈ 325 preguntas. Una sola persona que use su cupo entero se come el 36–60 % del mes |
| Cupos y abuso | 🟡 Amarillo | El tope de 300 llamadas al día cuesta ≈ 15 USD al día: 7 días de pista. Altas abiertas sin Turnstile (auditoría M1); una cuenta puede pedir 6 búsquedas por pregunta (peor caso 0,42 USD) |
| API de pago de Anthropic | 🟢 Verde | Tope 0, también para el maestro. Gasto 0 |
| Cloudflare (Workers, KV, Durable Objects) | 🟢 Verde | Los contadores ya van en el Durable Object; muy lejos de los límites. Vigilar las 1.000 escrituras diarias de KV cuando se sincronicen temas de muchos usuarios |
| GitHub Pages | 🟢 Verde | Lejos de los 100 GB al mes |
| Dominio | 🟡 Amarillo | ≈ 25 USD al año (est.). No sé en qué registrador está ni cuándo renueva |
| Agentes de Claude | 🔴 Rojo | Es el **único gasto en dinero que crece**, ya tocó el límite mensual una vez, hay seis o más agentes en paralelo y **no tengo el dato** |
| Ingresos | ⚪ Sin ingresos | Ni planes ni precios todavía. El Plus a 6,99 € de la auditoría da margen negativo con el coste actual por pregunta |

## Qué se ha gastado en noviembre

| Partida | Gasto | Fuente |
|---|---|---|
| AWS Bedrock | sin lectura (se espera < 5 USD) | Leer `/cfg` y AWS Billing → Credits |
| API de Anthropic | 0 USD | Tope a 0 en el Worker |
| Tavily | sin lectura (gratis) | `/cfg` → `tavily_mes` |
| Cloudflare, GitHub | 0 USD | Planes gratuitos |
| Agentes de Claude | **desconocido** | claude.ai → Settings → Usage |
| **Total en dinero** | **0 € + agentes** | |

## Números clave

- **Coste por pregunta con búsqueda**: ≈ 0,07 USD en tokens (0,06–0,08) + 4 créditos de Tavily. Con Tavily valorado, 0,10–0,11 USD: **coincide con la auditoría**.
- **Coste medio por llamada** (mezcla con análisis y redacción): ≈ 0,05 USD.
- **Por cuenta y día** (cupo de 5): ≈ 0,25 USD y 12 créditos de Tavily.
- **Con el tope global de 300**: ≈ 15 USD al día; Tavily se acaba en menos de 2 días.
- **Pista de los créditos**: pruebas (10 llamadas al día) → manda la caducidad del plan, ≈ 28-05-2027 · beta cerrada (60 al día) → ≈ 31-12-2026 · tope (300 al día) → ≈ 07-12-2026.

## Desviaciones y hallazgos

1. **El plan gratuito de AWS caduca antes que los créditos.** `CLAUDE.md` da los créditos hasta el 28-11-2027, pero las condiciones del plan gratuito dicen seis meses o fin de créditos, lo que antes llegue. Hay que confirmarlo en la consola.
2. **Gastar los 100 USD cierra la cuenta.** El tope del Worker está en 100; como el contador puede quedarse corto (recargo regional de hasta un 10 % en los perfiles `eu.`, llamadas de `/diag` sin contar), recomiendo 90.
3. **Tavily, no AWS, es el cuello de botella** de cualquier beta: se acaba el día 9 del mes con 60 llamadas al día.
4. **El cupo de 5 cuenta llamadas, no preguntas.** Analizar relaciones y redactar la noticia también gastan cupo. Es un tema de producto, no de dinero, pero lo señalo.
5. **La economía de la auditoría está desfasada en dos puntos**: el tope de AWS ya no es de 80 USD al mes, sino 100 USD en total, y el cupo por cuenta ya es de 5, no de 20.
6. La carpeta `negocio/` aún no existe: no hay economía de negocio que validar.

## Tres mayores riesgos de coste

1. **Agentes de Claude sin tope ni medición**: puede costar más que todo lo demás junto, y si topa se para el trabajo de todos.
2. **Cierre de la cuenta de AWS** por caducidad del plan gratuito o por gastar el 100 % de los créditos; y, mientras no se compruebe, que Sonnet 4.6 se facture por Marketplace fuera de los créditos.
3. **Abuso de cuentas abiertas**: con el tope de 300 y peticiones de 6 búsquedas, se pueden quemar los créditos en un día y Tavily en horas.

## Tres decisiones para el fundador, ya

1. **Bajar los topes en `/cfg` (con tu código maestro)**: `presupuesto_aws` de 100 a **90** y `cupo_cuentas_dia` de 300 a **20**. Aun lleno cada día, los créditos durarían unos 90 días (hasta marzo) y Tavily llegaría casi a fin de mes (≈ 24 búsquedas al día, se acaba hacia el día 27). Con 40, los créditos durarían 45 días pero Tavily se acabaría hacia el día 14. Coste: 0. Si alguien más usa la app, verá antes «hemos llegado al límite del día». *Recomiendo sí.*
2. **Poner un límite mensual a la organización de Claude y pasarme el gasto de noviembre** (claude.ai → Settings → Usage). Con eso lo meto en el presupuesto y aviso al 50/80/95 %. Mientras, que no trabajen más de tres agentes a la vez. *Recomiendo sí.*
3. **AWS: comprobar hoy en Billing → Credits que Sonnet 4.6 descuenta de los créditos y la fecha de caducidad del plan gratuito, y autorizarme a preparar (sin enviar) la solicitud de AWS Activate Founders** (créditos gratis para seguir sin pagar). La alternativa de pasar a plan de pago exige tarjeta y rompe el «0 € garantizado»: no la recomiendo sin alertas de presupuesto y sin tu «sí». *Recomiendo sí a comprobar y a preparar la solicitud.*

## Revisión periódica (propuesta, no creada)

Propongo una **tarea programada semanal, los lunes por la mañana**, que me despierte para: leer el cuadro de mando (o las cifras que me pases de `/cfg`), comparar `gastado_aws` con AWS Billing, revisar el uso de Tavily y de los agentes de Claude, y avisarte si algo cruza un umbral. El código maestro no puede ir en la tarea: o me pegas las cifras del cuadro, o se añade al Worker un resumen de solo cifras con un código de lectura aparte (cambio pequeño en `proxy/`, en rama aparte, que lleva tecnología). **No la creo sin tu «sí».**

## Para el cuadro de mando

`finanzas/cuadro/` se abre en `andalso.news/finanzas/cuadro/` cuando esté en `main`. Escribes el código maestro, pulsa «Leer» y lee `/cfg` y `/stats`. El código solo se guarda en tu navegador si marcas «Recordar». Le faltan dos datos que hoy el Worker no da: **cuentas activas por día** y **coste real por día** (solo da el acumulado). Pedírselos a tecnología cuando toque `proxy/`.
