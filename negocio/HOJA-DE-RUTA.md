# Hoja de ruta para cobrar

Última revisión: 30-11-2026. Regla: **validar antes de construir** y **0 € de gasto adicional** hasta que el fundador decida. Cada fase tiene una puerta: no se pasa a la siguiente sin cumplirla.

## Fase 0 · Validar (diciembre 2026 – enero 2027, 0 €)

### Experimentos, por orden
| # | Experimento | Cómo (0 €) | Qué mide | Éxito si… | Quién |
|---|---|---|---|---|---|
| 1 | **Puerta honesta en el cupo agotado** | Cuando una cuenta agota sus preguntas, el aviso añade: «Estamos preparando un plan para quien quiere investigar más (6,99 €/mes). Aún no se puede pagar. ¿Te avisamos?» con un botón «Avísame» que guarda el correo de la cuenta (ya lo tenemos) en una lista. Nada se cobra, nada se finge. Necesita un evento nuevo en el Worker (`quiere_plus`) y un cambio de texto en la app: lo hacen los agentes de `proxy/` y de la app cuando el fundador lo apruebe | % de cuentas que agotan cupo y pulsan «Avísame» | ≥ 15 % de quienes agotan el cupo | Equipo técnico + marca (texto) |
| 2 | **Encuesta de precio y 5 entrevistas** | Encuesta de 6 preguntas a cuentas e invitados actuales (4 de Van Westendorp: ¿a qué precio es demasiado barato / barato / caro / demasiado caro?, + «¿qué pagas hoy por informarte o por IA?», + «¿qué echarías de menos si and also desapareciera?»). Herramienta: un formulario gratuito que cree el fundador (yo no creo cuentas). Además, 5 entrevistas de 20 minutos con usuarios activos, sin hablar de precio hasta el final | Banda de precio aceptable; qué valoran de verdad | El rango «barato–caro» incluye 6,99 €; ≥ 3 de 5 nombran algo de pago (novedades, más preguntas, repaso) como lo que echarían de menos | Fundador envía; yo preparo preguntas y análisis |
| 3 | **Piloto de aula pequeño** | 1 docente universitario, 10 alumnos, 4 semanas, 5 preguntas/semana por alumno (≈ 22 USD de créditos de AWS) | Activación, temas compuestos, si el docente lo repetiría y si el centro pagaría | El docente quiere repetirlo con toda la clase y ≥ 6 de 10 alumnos completan un tema | Fundador contacta; yo preparo el guion |
| 4 | Medir el bucle de «Tu noticia» | Con los eventos que ya existen (`compartida`, `enlace_abierto`, `receptor_crea`) durante 4 semanas | Viralidad | `receptor_crea / compartida` ≥ 0,1 | Yo, con `/stats` (necesito que el fundador me pase las cifras: no uso el código maestro) |
| 5 | Página de planes «en preparación» | Sección en «Sobre and also» con los planes y precios propuestos y «aún no se puede pagar» (enlazada desde el experimento 1). La redacción la aprueba la marca | Clics y comentarios espontáneos | Ninguna reacción de rechazo fuerte a «sin publicidad y de pago» | Marca + web |
| 6 | Preventa «socio fundador» | Solo si 1–3 salen bien: anual a 48 € (precio de lanzamiento) con Stripe Payment Links. Crear la cuenta de Stripe es gratis, pero la crea el fundador, y para cobrar hace falta estar dado de alta (autónomo o sociedad) | Personas que pagan de verdad | ≥ 25 personas en 4 semanas | Fundador |

**Puerta para pasar a la Fase 1:** experimento 1 ≥ 15 % y experimento 2 coherente con 6,99 € (o se ajusta el precio). Si no, se revisa el modelo antes de construir.

## Fase 1 · Bases sin las que no se puede cobrar (antes de Stripe)
Ordenadas por impacto/esfuerzo; casi todo viene de la auditoría y lo hace el equipo técnico.
| Prioridad | Qué | Por qué es requisito para cobrar | Esfuerzo |
|---|---|---|---|
| 1 | **Bajar el coste por pregunta a ~0,03 USD**: gratis y relaciones con Haiku 5.5 en Anthropic, caché de prompt, `web_search_20260209` (M6–M8) | Con 0,11 USD ningún plan es rentable (ECONOMIA.md §3). Implica gasto en la API de Anthropic: **decisión del fundador** | Medio |
| 2 | **Prompts en el servidor** (M1) | Sin esto, el cupo de un plan se puede usar para cualquier cosa: se cobra por algo que no se controla | Alto |
| 3 | Cupo mensual en vez de diario y **contador de preguntas visible** | La unidad de los planes es «preguntas al mes» | Bajo |
| 4 | Correo: verificar, recuperar contraseña, avisos de renovación (M14) | No se puede cobrar a alguien que no puede recuperar su cuenta; el aviso antes de renovar es una promesa de marca | Medio |
| 5 | Eventos por cuenta para cohortes (activación, D7/D30, momento de pago) | Sin cohortes no se sabe si el plan funciona | Bajo |
| ✅ | Turnstile en el alta, borrar cuenta, contadores atómicos en Durable Object, sincronización de temas | Ya están en `proxy/worker.js` | — |

## Fase 2 · Cobrar (mínimo viable)
| Qué | Detalle | Esfuerzo |
|---|---|---|
| Alta legal y fiscal | Autónomo o sociedad; IVA (OSS si se vende en la UE); términos de uso, política de reembolsos y derecho de desistimiento de 14 días en contenidos digitales; factura | Fundador + asesoría |
| Stripe Checkout + Customer Portal | Pago, cambio de plan, baja en un clic y facturas, sin pantallas propias de tarjeta | Bajo |
| Webhook de Stripe → Worker | Marca `plan` y `renueva` en la cuenta (`tok:<token>` en KV); el cupo sale del plan | Medio |
| Cupos por plan en el Worker | Gratis 30/mes, Plus 200/mes («a fondo» cuenta doble), Estudio 150/mes, bono suma 100 | Medio |
| Pantalla «Tu plan» | Qué tienes, cuántas preguntas te quedan, cuándo renueva, botón de baja | Bajo |
| Momentos de pago | Los de MODELO.md §5, con textos de marca | Bajo |
| Métricas de negocio | MRR, altas de pago, bajas, coste IA por plan en `/stats` | Bajo |

**Puerta para pasar a la Fase 3:** 50 personas de pago y bajas mensuales ≤ 10 %.

## Fase 3 · Que el pago valga más (lo que hace que se queden)
Por impacto en retención: novedades diarias de tus temas (cinta «Ahora» real), «esto conecta con tu tema» en la extensión, modo estudio con repaso espaciado, exportar (PDF/Markdown), temas compartidos (base de Equipos y Aula), resumen semanal por correo.

## Fase 4 · Educación y equipos
Plan Aula y Equipos con precio, tras uno o dos pilotos con resultados. Panel del docente. Facturación a centros (transferencia y factura, no solo tarjeta).

## Calendario orientativo (estimación)
| Cuándo | Qué |
|---|---|
| Dic. 2026 – ene. 2027 | Fase 0 (experimentos 1–5) |
| Feb. 2027 | Decisión de precio; inicio de Fase 1; piloto de aula en el 2.º cuatrimestre |
| Mar. – abr. 2027 | Fase 2; preventa de socios fundadores |
| May. – jul. 2027 | Fase 3; objetivo: 80 personas de pago (equilibrio del escenario base) |
| Sept. 2027 | Plan Estudio por curso y Aula para el curso 2027-28 |
