# Lo fiscal antes de cobrar

> **Orientación, no asesoría.** Esto es un mapa para que el fundador sepa qué preguntar. Antes de cobrar el primer euro, hay que validarlo con un gestor o asesor fiscal en España. Las normas y los umbrales cambian; las cifras son las conocidas a diciembre de 2026 y hay que confirmarlas.

## 1. Hoy no hay obligación de facturar

and also no cobra nada. Mientras no haya ingresos, no hay facturas ni IVA que declarar. Gastar créditos gratuitos no genera obligaciones fiscales. Lo que sí conviene **guardar ya** son las facturas de lo que se paga (dominio, organización de Claude) por si luego se deducen.

## 2. Forma jurídica: qué decidir antes de cobrar

| Opción | Cuándo encaja | Lo bueno | Lo que pesa |
|---|---|---|---|
| **Autónomo** (persona física, alta en Hacienda y en la Seguridad Social) | Para empezar a cobrar poco y probar | Alta rápida y barata; cuota reducida el primer año (tarifa plana, a confirmar) | Respondes con tu patrimonio; IRPF progresivo; cuota mensual aunque no factures |
| **Sociedad limitada** (SL) | Cuando haya ingresos estables, socios o inversión | Responsabilidad limitada; impuesto de sociedades; imagen ante inversores y para pedir créditos de startups | Constitución y gestoría (cientos de euros al año); contabilidad formal |
| **Empresa emergente** (Ley 28/2022 de startups) | Si se quiere acceder a sus ventajas | Tipo reducido en sociedades los primeros años, ventajas en stock options y visados (a confirmar) | Requiere certificación de ENISA y ser SL |

Recomendación del director financiero: **no constituir nada hasta tener una señal real de que alguien pagará** (lista de espera, preventa o piloto con una redacción o una academia). Entonces, valorar con el gestor autónomo frente a SL según el volumen esperado. Varios programas de créditos (AWS Activate, Anthropic, Cloudflare) piden empresa constituida: esa puede ser la razón para adelantar la SL.

## 3. IVA de un servicio digital por suscripción

- Una suscripción a and also es un **servicio prestado por vía electrónica**.
- **A particulares de la UE**: se aplica el IVA **del país del cliente** (España 21 %, Francia 20 %, Alemania 19 %…). Hay un umbral conjunto de **10.000 € al año** en ventas a particulares de otros países de la UE por debajo del cual se puede aplicar el IVA español (a confirmar con el gestor).
- **Ventanilla única (OSS, modelo 369)**: permite declarar y pagar en España, cada trimestre, el IVA de los demás países de la UE, sin darse de alta en cada uno. Es lo normal para este tipo de servicio.
- **A empresas de la UE con NIF-IVA** (plan Equipos): inversión del sujeto pasivo, se factura sin IVA y lo declara el cliente. Hay que comprobar el NIF en VIES y estar dado de alta en el **ROI** (Registro de Operadores Intracomunitarios).
- **Fuera de la UE**: depende del país (Reino Unido, Suiza, Noruega, EE. UU. por estados…). Al principio, se puede limitar la venta a la UE.
- **Canarias, Ceuta y Melilla**: no aplican IVA, sino IGIC o IPSI.

## 4. Cobrar con Stripe

- **Stripe Checkout + Customer Portal** (lo que propone la auditoría): cobro, renovaciones, bajas y facturas sin programar casi nada.
- **Comisión** (a confirmar en stripe.com/es/pricing): del orden de 1,5 % + 0,25 € por tarjeta europea estándar, más en tarjetas de fuera del EEE. En una suscripción de 6,99 € se van unos 0,35 € (≈ 5 %).
- **Stripe Tax**: calcula el IVA según el país del cliente y prepara los informes para la OSS. Cuesta un porcentaje por transacción (≈ 0,5 %, a confirmar). Para pocas ventas compensa frente a hacerlo a mano.
- **Alternativa «comerciante de registro»** (Paddle, Lemon Squeezy): ellos venden en su nombre y se encargan de todo el IVA del mundo, a cambio de una comisión mayor (≈ 5 % + 0,50 USD). Simplifica mucho al principio; valorarlo con el gestor.
- **Facturas**: en España hay que emitir factura (o factura simplificada a particulares) con numeración correlativa. Desde 2026 entran por fases **VeriFactu** (sistemas de facturación que remiten los registros a Hacienda) y la factura electrónica obligatoria entre empresas: preguntar al gestor si el sistema de Stripe o del comerciante de registro cumple.

## 5. Obligaciones al empezar a facturar (orientativo)

| Obligación | Modelo | Cuándo |
|---|---|---|
| Alta censal (autónomo o sociedad), con epígrafe y alta en OSS y ROI si procede | 036 | Antes de la primera factura |
| IVA trimestral (España) | 303 (y 390 anual) | Trimestral |
| IVA de la OSS (otros países de la UE) | 369 | Trimestral |
| Pago fraccionado del IRPF (autónomo en estimación directa) | 130 | Trimestral |
| Impuesto de sociedades (SL) | 200 y pagos 202 | Anual |
| Operaciones intracomunitarias (ventas a empresas de la UE) | 349 | Según volumen |
| Libros registro de ingresos y gastos | — | Siempre |

## 6. Otros puntos que cuestan dinero si se olvidan

- **Protección de datos (RGPD)**: con cuentas y pagos, hace falta una política de privacidad al día, contratos de encargado del tratamiento con los proveedores (Cloudflare, AWS, Anthropic, Stripe) y saber dónde se procesan los datos (Bedrock en `eu-west-1`, bien).
- **Condiciones de uso y derecho de desistimiento**: en servicios digitales, el consumidor tiene 14 días salvo que acepte expresamente empezar ya y renuncie a ese derecho. Hay que pedirlo en el pago.
- **Derechos de los editores de prensa** (art. 129 bis de la Ley de Propiedad Intelectual): antes del «periódico compuesto», revisarlo con un abogado. Enlazar sí; reproducir fragmentos largos, no.
- **Créditos de startups**: son ingresos en especie con condiciones; el gestor dirá cómo se contabilizan.

## 7. Preguntas para llevar al gestor

1. ¿Autónomo o SL para empezar con una suscripción digital de pocos euros y clientes en toda la UE?
2. ¿Aplicamos el IVA español por debajo de 10.000 € a la UE o nos damos de alta en la OSS desde el primer día?
3. ¿Stripe con Stripe Tax o un comerciante de registro (Paddle, Lemon Squeezy)?
4. ¿Cómo cumplimos VeriFactu con facturas emitidas por Stripe?
5. ¿Nos conviene la certificación de empresa emergente de ENISA?
6. ¿Qué gastos actuales (dominio, Claude) se pueden deducir y desde cuándo?
