# Aprobación de gasto · 01-12-2026

**Qué se valora**: las cuatro cosas que el fundador ha aprobado montar, según el agente que coordina (falta copiar su «sí» literal en `APROBACIONES.md`):

1. «Desmonta esto» **sin cuenta** (prueba de 2 semanas, propuesta del creativo).
2. «Tira del hilo»: una noticia del día precalculada por un cron.
3. La cuenta del fundador **sin límite de preguntas**.
4. «Ponte a prueba», sin gasto de IA.

**Decisión del CFO: APROBADO CON TOPES.** Sin los topes de abajo, no: el fundador sin techo y Tavily en avanzado se comen el plan gratuito de Tavily en la segunda semana del mes.

Política que se mantiene: 0 € adicionales; 100 USD de créditos de AWS con **corte en 90**; Anthropic de pago a 0 (también el maestro); Tavily solo en su plan gratuito (1.000 créditos al mes; avanzado = 2, básico = 1).

---

## 1. Costes unitarios que uso (prudentes)

| Concepto | Cifra del CFO | Cifra de la propuesta | Por qué difiere |
|---|---|---|---|
| Un desmontaje (Sonnet 4.6 + 2 búsquedas) | **0,08 USD** | 0,045 USD | El bucle de Bedrock reenvía todo el historial en cada vuelta y cada búsqueda de Tavily avanzada mete ≈ 3.500 tokens: con 2 búsquedas seguidas son 3 llamadas y ≈ 18.000 tokens de entrada (`UNITARIA.md`). La cifra de 0,045 supone 7.000 tokens en una sola llamada |
| Tavily por desmontaje | 2 créditos (básica) / 4 (avanzada) | «560 créditos en básico» para la prueba | 140 desmontajes × 2 búsquedas = 280 créditos en básica, 560 en avanzada. La propuesta mezcla los dos modos |
| Llamada media del fundador (mezcla de preguntas, análisis y redacción) | 0,05 USD y 2,4 créditos de Tavily en avanzada | — | `UNITARIA.md` |
| Noticia del día del cron (pieza + 6 hilos, 2 búsquedas, ≈ 3.000 de salida) | **0,12 USD** típico, 0,25 USD como tope | 0,06 USD | Misma corrección del bucle y la salida larga |
| «Ponte a prueba» | **0 USD** | 0 | Reutiliza los datos del cron; no llama a la IA |

Todo son **estimaciones** a partir del código y de los precios de Bedrock (Sonnet 4.6: 3 / 15 USD por millón; Haiku 4.5: 1 / 5). Se sustituyen por el coste real en cuanto haya dos semanas de lecturas de `/cfg`. Gasto de AWS a hoy: **sin lectura** (se supone ≈ 0; confirmar en el cuadro y en AWS Billing → Credits).

## 2. Gasto mensual previsto

| Partida | Supuesto prudente | Diciembre (con la prueba anónima) | Mes tipo después |
|---|---|---|---|
| Desmontajes anónimos | 10 al día × 14 días = 140 × 0,08 | 11,2 USD | 0 (se acaba la prueba) |
| Cron «Tira del hilo» | 30 × 0,12 | 3,6 USD | 3,6 USD |
| Fundador sin cupo | 15 llamadas al día × 0,05 × 30 | 22,5 USD | 22,5 USD |
| Resto de cuentas e invitados (lo de hoy) | 5 llamadas al día × 0,05 × 30 | 7,5 USD | 7,5 USD |
| «Ponte a prueba» | — | 0 | 0 |
| **Total prudente** | | **≈ 45 USD** | **≈ 34 USD** |
| Total probable (fundador a 8 al día, anónimos al 60 %, cuentas a 3 al día) | | ≈ 27 USD | ≈ 20 USD |

**Lo que manda es la cuenta del fundador**: la mitad del gasto. La prueba anónima es barata y acotada.

## 3. Pista de los créditos (corte en 90 USD)

| Escenario | Diciembre | Después | Se agotan hacia | Meses de pista |
|---|---|---|---|---|
| **Prudente** | 45 | 34 al mes | **mediados de febrero de 2027** | **≈ 2,3** |
| Probable | 27 | 20 al mes | principios de abril de 2027 | ≈ 4 |
| Antes, en el peor caso de los topes (todo al máximo) | — | ≈ 100 al mes | en menos de un mes | < 1 |

Antes de ayer la pista era de unos 6 meses (`CAJA.md`, ritmo de pruebas). **Con esto pasa a 2–4 meses.** Sigue siendo compatible con la política (0 € más), pero el muro llega antes que la caducidad del plan gratuito de AWS (≈ 28-05-2027). Recordatorio: en el plan gratuito, gastar los 100 USD hace caducar la cuenta de AWS; por eso el corte es 90.

## 4. ¿Aguanta Tavily gratis?

**No, sin topes.** Con 1.000 créditos al mes:

| Uso | Créditos al mes |
|---|---|
| Cron: 2 búsquedas avanzadas al día | 120 |
| Prueba anónima en básica (140 × 2) | 280 |
| Fundador a 15 llamadas al día en avanzada (60 % con 2 búsquedas) | ≈ 1.080 |
| **Total** | **≈ 1.480: se acaba hacia el día 20** |

**Con los topes de abajo, sí**: reserva de 150 para el cron, 280 como máximo para los anónimos (solo en diciembre) y unos 570 para el fundador y las cuentas (≈ 19 al día: unas 9 preguntas con búsqueda básica o 4–5 con avanzada). El Worker ya pasa a básica en 700 y para en 1.000; hay que añadir la reserva del cron. Si el fundador busca más, la búsqueda se degrada a básica y luego para: es el precio de no gastar.

## 5. Topes que fijo

| # | Qué | Tope |
|---|---|---|
| 1 | **Desmontajes anónimos** | **10 al día entre todos**; **1 por persona y día** (huella de IP, sin guardarla en claro); **14 días** desde que se activa y luego se apaga solo; **2 búsquedas como máximo, en Tavily básica**; `max_tokens` 2.000; **tope acumulado de la prueba: 12 USD y 300 créditos de Tavily** (al llegar, se cierra la prueba aunque no hayan pasado los 14 días) |
| 2 | **Cron «Tira del hilo»** | **1 noticia al día**, **1 ejecución** (como mucho 1 reintento); **2 búsquedas avanzadas** (4 créditos); `max_tokens` 4.000; **0,25 USD al día** como corte duro; si no hay créditos de AWS o de Tavily, no se ejecuta y la portada muestra la de ayer |
| 3 | **Fundador** | Sin cupo de preguntas en uso normal. **Techo de seguridad: 40 llamadas al día y 2 USD al día**; **3 búsquedas como máximo por llamada** (hoy acepta 6). Protege de un bucle o de una fuga del código maestro, no de su uso real |
| 4 | **«Ponte a prueba»** | **0 llamadas a la IA**: solo datos ya precalculados por el cron. Si algún día necesita IA, vuelve a pasar por aquí |
| 5 | **Tavily, reserva del cron** | Todo lo que no sea el cron para en **850 créditos al mes**; los últimos 150 son del cron |
| 6 | **Cuentas, tope global** | Bajar `cupo_cuentas_dia` de 300 a **30 al día** mientras dure esta fase (300 al día gastaría ≈ 15 USD diarios) |
| 7 | **AWS** | `presupuesto_aws` = **90** (corte para todos, también el maestro) |

Todos estos topes tienen que vivir **en el Worker** (contadores en el Durable Object), no solo en la interfaz. Lo implementa el agente de tecnología en una rama; yo no toco código. Las Cron Triggers de Cloudflare entran en el plan gratuito de Workers (verificar el límite de la cuenta antes de activarlas).

## 6. Avisos que vigilo

- **Amarillo** al llegar a 45 USD de AWS (50 %), **naranja** a 72 (80 % de 90), **rojo** a 85.
- Tavily: amarillo en 500, naranja en 800 (antes de la reserva del cron).
- Si en la primera semana el fundador gasta más de 1 USD al día de media, lo aviso: a ese ritmo la pista baja a unos 2 meses.
- Al terminar los 14 días de la prueba anónima: informe con coste real por desmontaje, cuántos acaban creando cuenta y si merece repetirse.
- Propongo una revisión semanal programada que lea `/cfg` y me avise; no la creo sin el «sí» del fundador.

## 7. Cómo alargar la pista sin gastar (para tecnología)

- Caché de prompt y las 2 búsquedas en una sola vuelta: el desmontaje baja de 0,08 a ≈ 0,05 USD (ahorro ≈ 35 %).
- Haiku 4.5 para extraer las afirmaciones y Sonnet solo para contrastar: ≈ 0,02–0,03 USD por desmontaje.
- Que el fundador use Haiku en análisis y redacción: unos 5–8 USD al mes menos.
- Pedir AWS Activate (hasta 1.000 USD de créditos, gratis): lo preparo, lo envía el fundador.
