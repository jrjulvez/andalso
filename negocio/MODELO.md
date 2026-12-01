# Modelo de ingresos

Última revisión: 30-11-2026. Los nombres de los planes son provisionales: los decide el agente de marca (`marca/VOZ.md`, arquitectura de nombres). Los precios llevan IVA incluido (21 %), como se muestran al público en España.

## 1. Principios (no negociables)
- **Sin publicidad y sin vender datos.** Lo que alguien investiga es sensible; la pestaña donde piensas no te vende nada (auditoría, sección 2; CLAUDE.md).
- **Neutralidad.** Ningún plan cambia qué fuentes o qué versión de un hecho ve alguien. Pagar compra capacidad y herramientas, nunca otra verdad.
- **Gratis lo que no cuesta; medido lo que cuesta.** Bolsillo, temas, composición, vistas y compartir no tienen coste marginal relevante: no se capan (nada de «3 temas»: sería un muro artificial que va contra el objetivo de producto, que la gente siga componiendo). Lo que cuesta dinero es la IA: eso se mide en **preguntas**.
- **Sin trampas.** Precio claro, baja en un clic, aviso 7 días antes de renovar una anual, sin cobros sorpresa ni prórrogas silenciosas. Es la respuesta de marca a la fatiga de suscripciones (MERCADO.md, §5).

## 2. Propuesta de valor por segmento
| Segmento | Lo que paga | Frase (borrador, la voz es de marca) |
|---|---|---|
| Lector intenso | Investigar a fondo sin quedarse sin preguntas; novedades de sus temas; el mejor modelo | «Tus temas, al día y enteros.» |
| Estudiante / opositor | Repaso, esquemas y simulacros sobre lo que ha compuesto; precio por curso | «Montarlo ya es estudiarlo.» |
| Profesional / equipo | Temas compartidos, fuentes comunes, exportar dossieres | «El dossier que sigue vivo.» |
| Centro educativo | Aula con temas compartidos y pensamiento crítico con fuentes | «Aprender a informarse, informándose.» |

## 3. Tres modelos posibles

### Modelo A · Freemium con suscripción (la base de la auditoría, ajustada)
| Plan | Incluye | Precio |
|---|---|---|
| Gratis | Bolsillo, temas y composición ilimitados; vistas; compartir «Tu noticia»; **30 preguntas al mes** con modelo eficiente (Haiku) y búsqueda | 0 € |
| Plus | Todo + **200 preguntas al mes** (las de «investigar a fondo» con Sonnet cuentan doble), novedades diarias de tus temas, «esto conecta con tu tema» en la extensión, exportar | **6,99 €/mes** o **60 €/año** |
| Estudio | Plus con 150 preguntas + modo estudio (repaso espaciado, esquemas, simulacro) | **3,99 €/mes** o **29 € por curso** (sept.–jun.) con correo de universidad |
| Equipos / Aula | Temas compartidos, comentarios, fuentes comunes, panel del docente | 5 €/persona/mes (aula) – 12 €/persona/mes (empresa) |

- A favor: es el modelo que el mercado entiende; cobro recurrente; encaja con el producto (el valor crece con el uso).
- En contra: fatiga de suscripciones; el 72 % de las anuales se cancela el primer año (RevenueCat 2026); conversión típica del freemium baja.

### Modelo B · Membresía «sostén lo independiente» (a lo elDiario.es)
Todo el producto es igual para todos; los socios pagan una cuota (mínimo 4 €/mes o 48 €/año, cuota libre por encima) y a cambio tienen más preguntas, acceso anticipado a lo nuevo y voz en la hoja de ruta (sin listas públicas de nombres).
- A favor: muy coherente con «proyecto independiente» y la neutralidad; precedente español con escala (elDiario.es, 80 €/año estándar, cuota media 72,84 €).
- En contra: funciona con una comunidad grande y una causa (periodismo); and also es una herramienta, y la gente paga herramientas por utilidad. Conversión impredecible.

### Modelo C · Pago por uso (bonos de preguntas, sin cuota)
Gratis como en A, y bonos: **100 preguntas por 5 €**, válidas 12 meses.
- A favor: cero fatiga; ajusta ingreso a coste; ideal para quien usa a rachas (un tema por noticia gorda).
- En contra: ingreso irregular; cada compra es una decisión (fricción); la comisión fija de Stripe (0,25 €) pesa en importes pequeños.

## 4. Recomendación: A como columna, C como válvula, aula como piloto
1. **Gratis + Plus (6,99 €/mes o 60 €/año) + Estudio (3,99 €/mes o 29 €/curso)**, contados en preguntas.
2. **Bono de 100 preguntas por 5 €** para quien no quiere cuotas (y para quien agota su Plus un mes concreto).
3. **Aula/Equipos** solo como piloto gratuito con 1–2 centros antes de ponerle precio (ALIANZAS.md).
4. De B tomo el tono, no el modelo: la página de planes explica en claro que and also es independiente, sin publicidad, y que el pago lo sostiene. Un «socio fundador» (anual a precio de lanzamiento) en la preventa.

**Por qué estos precios.**
- 6,99 € queda por debajo de los planes de entrada de IA generalista (7,99 €, MERCADO.md §1) y del techo declarado de 9,4 € (IAB Spain), en la banda de Instapaper/Matter y por debajo de un periódico (~10–12 €). Es un precio que la cabeza compara con «un café y medio a la semana», no con «otro periódico».
- 60 €/año = 5 €/mes (~28 % de descuento). Suficiente para que compense, sin regalar margen a quien se irá igualmente.
- Estudio a 3,99 € compite con «gratis de Google» solo por método; por eso el canal es el centro, no el precio. 29 € por curso evita cobrar en verano.
- Las cuentas cuadran solo si el coste medio por pregunta baja a ~0,03 USD (ECONOMIA.md). Con el coste de hoy en Bedrock (~0,11 USD) **no hay plan de pago rentable**.

**Riesgos.** Que el gratis de 30 preguntas no enganche lo suficiente para ver el valor (mitigar: el tema de ejemplo ya compuesto y preguntas sugeridas cacheadas no gastan cupo); que la gente no entienda «preguntas a fondo cuentan doble» (probar redacción con 5 personas); que los precios de IA generalista bajen más.

## 5. Momentos de pago (sin agobio)
| Momento | Qué ve la persona | Por qué ahí |
|---|---|---|
| Se le acaban las preguntas del mes | «Has hecho tus 30 preguntas de noviembre. Puedes seguir componiendo sin límite. Si quieres seguir investigando: Plus o un bono de 100.» | Es cuando el valor es evidente y la necesidad, real |
| Pide «investigar a fondo» en gratis | Explica la diferencia y ofrece probarla una vez | Muestra el mejor modelo en acción |
| Tercer tema activo con novedades | «Tus temas pueden ponerse al día solos cada mañana (Plus).» | Ritual de vuelta (auditoría, enganche 2) |
| Compartir «Tu noticia» | Nada de pago. Compartir es siempre gratis: es el canal de crecimiento | No poner peaje al crecimiento |
| Modo estudio, primer repaso | Ofrece Estudio con el precio por curso | Momento de verdad del estudiante |

Nunca: ventanas emergentes al entrar, cuentas atrás falsas, «oferta que acaba hoy» sin que sea verdad, ocultar la opción gratis.

## 6. Prueba gratuita
Sin prueba con tarjeta. El gratis ya es la prueba. Se ofrece **una semana de Plus sin tarjeta** a quien ha compuesto su primer tema (activación), una sola vez. Las pruebas cortas y sin tarjeta evitan la cancelación del primer día y los cobros sorpresa (RevenueCat 2026; reclamaciones OCU).

## 7. Cómo se mide
- **Activación**: % de altas que en 7 días crean un tema con al menos 3 piezas y hacen 1 pregunta.
- **Retención** a 7 y 30 días (evento `vuelta7` ya existe en `/stats`).
- **Conversión a pago** a 30 y 90 días desde el alta; por momento de pago (qué pantalla la provocó).
- **Uso por plan**: preguntas/mes de media y percentil 90 (para ajustar cupos y coste).
- **Bajas**: % mensual; motivo en una pregunta al darse de baja (opcional, una línea).
- **Coste IA por usuario activo**, separado por plan (ECONOMIA.md).
- Umbrales para decidir: ver HOJA-DE-RUTA.md.
