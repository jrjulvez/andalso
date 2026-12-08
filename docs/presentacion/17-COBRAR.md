# 17 · Empezar a cobrar: qué se decide y en qué orden (08-12-2026)

Pedido del fundador (08-12): «decidir precios y montar el primer plan de pago». Sale de `14-PLAN-DE-NEGOCIO.md` (cuentas medidas, revisadas por finanzas) y de `03` (mercado y precios). Aquí no se repiten las cuentas: solo lo que hay que decidir y lo que se monta.

## En una frase

Los precios ya están; lo que falta para cobrar es **el permiso para facturar** (alta de autónomo y un vendedor registrado), y antes de pagar eso conviene **medir si la gente pagaría** con una lista de socios fundadores sin cobro, que se puede montar ya y no cuesta nada.

## 1. Los precios (propuesta: los de 03, con el cupo corregido)

| Plan | Precio | Qué incluye | Por qué |
|---|---|---|---|
| **Gratis** | 0 € | Todo lo que no usa IA (ejemplos, tus temas, vistas, «Ponte a prueba», bolsillo), lo que ya está en caché y **unas 3 preguntas nuevas al mes** | Con el cupo de hoy (5 al día) no hay equilibrio con ningún proveedor ni conversión (14, § 1.5, punto 3). Hoy, en beta, se queda como está. |
| **Plus** | 4,99 €/mes o 39 €/año | **60 preguntas al mes**, más todo lo de la caché | El Plus de 03 (unas 104 operaciones) pierde dinero con quien lo usa entero; a 60 el margen aguanta (14, § 1.5, punto 4). |
| **Pase de exámenes** | 9,99 € por tres meses | Como el Plus durante la temporada de exámenes | Pago único: mayo y junio. |
| **Socio fundador** | 29 € el primer año | Plus todo el año, nombre en la página de socios si quiere, y voz en lo que se construye | Financia el arranque (revisión legal y marca) sin inversores. |

Con un 5 % de conversión, el equilibrio de infraestructura llega con unas **221 personas activas al mes** (Bedrock y Tavily de pago) o **79** (Haiku 5.5 en Anthropic). Con la cuota de autónomo, **2.743** o **980** (14, resumen).

## 2. El orden

| Paso | Qué | Coste | Quién | Puerta para el siguiente |
|---|---|---|---|---|
| 1 | **Lista de socios fundadores sin cobro**: en «Tu cuenta» y en «Tu mundo», «Quiero ser socio fundador (29 €/año, cuando abramos el pago)». Se guarda el correo de la cuenta y el plan que le interesa. Nada se cobra. | 0 € | Lo monta Claude; el fundador da el «sí» al texto antes de publicarlo | **25 apuntados en 4 semanas** (la puerta de E2 de 03). Si no llegan, se escucha antes de gastar. |
| 2 | **Revisar privacidad** para la lista (finalidad: avisar cuando abra el pago; se borra al pedirlo) | 0 € | Claude redacta, el fundador aprueba | Antes de publicar el paso 1 |
| 3 | **Alta de autónomo** (tarifa plana unos 80–88 €/mes) | 80–88 €/mes | Fundador | Con la puerta del paso 1 cumplida |
| 4 | **Vendedor registrado** (Paddle, Lemon Squeezy o Stripe con pagos gestionados): se ocupa del IVA, las facturas y las bajas | Solo comisión (en torno al 5 % + 0,45 € por cobro) | Fundador abre la cuenta; Claude conecta el aviso de pago con el Worker (`plan` en la cuenta) y la pantalla «Tu plan» | Antes de marzo-abril de 2027, para llegar a la temporada de exámenes |
| 5 | **Cupos nuevos** (gratis 3 al mes, Plus 60) | 0 € | Claude, en `/cfg` y en el Worker | El día que se abra el pago, no antes |
| 6 | **Cambiar de plan de AWS** (lo pidió el fundador: «cuando tengamos ingresos») | Según uso | Fundador | Con los primeros cobros; y en todo caso antes del 01-05-2027 (14, § 2.4) |

## 3. Lo que tienes que decidir

1. **¿Monto ya la lista de socios fundadores (paso 1)?** Recomendado: sí. No cobra, no gasta y mide lo único que no sabemos: si alguien pagaría. Te enseño el texto antes de publicarlo.
2. **¿Los precios de la tabla?** Recomendado: sí, los de 03 con el Plus a 60 preguntas. Se pueden afinar con lo que diga la lista.
3. **¿Qué vendedor registrado?** Recomendado: decidirlo cuando la lista llegue a 25; los tres valen. Lemon Squeezy y Paddle son los más sencillos para una persona sola en España.

## 4. Lo que no se hace

- Nada de cobrar antes del alta de autónomo.
- Nada de publicidad ni de vender datos (03).
- Nada de periódico compuesto ni de publicar trozos de noticias en abierto sin la revisión legal (14, riesgo 5).
