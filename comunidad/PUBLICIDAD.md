# Difusión y publicidad (borrador)

Borrador del community manager, 1-12-2026. **El gasto adicional aprobado es 0 €.** Todo lo de pago de este documento es una propuesta para que el fundador decida. No se contrata nada sin su «sí» expreso. La publicidad de pago dentro del producto queda descartada por la marca y por negocio (`negocio/CRECIMIENTO.md`, `marca/PLATAFORMA.md`: «sin publicidad»). Aquí solo se habla de anunciar and also fuera.

## 1. Orgánico primero (0 €)
Ordenado por lo que creo que rendirá más, alineado con `negocio/CRECIMIENTO.md` y `negocio/ALIANZAS.md`:

| # | Acción | Para quién | Qué se prepara (lo hago yo) | Qué hace el fundador | Métrica |
|---|---|---|---|---|---|
| 1 | **«Tu noticia» compartida** como bucle | Todos | Que la página pública y la imagen enseñen la marca (encargo técnico, `marca/REVISION-2026-11-30.md` R3) | — | `compartida` → `vista_noticia` → `receptor_crea` |
| 2 | **Redes propias** (Instagram, X, Bluesky) | Ver `ESTRATEGIA.md` | Piezas y calendario (cuando la marca dé la plantilla) | Publicar | Altas `?de=` |
| 3 | **Librerías y centros culturales de Madrid**: una charla de 30 minutos, «Cómo se mira una noticia», montando un tema en directo | El curioso de sobremesa, la que va a la fuente | El guion, el tema de ejemplo y un cartel en papel con QR `?de=libreria` | Proponerlo y darla | Altas `?de=libreria` |
| 4 | **Docentes y universidades** (periodismo, ciencias políticas, filosofía) | El que estudia montando | Una página para docentes y una ficha de actividad de clase («monta este tema con 5 fuentes») | Contactar con un profesor | Cuentas desde el curso |
| 5 | **Newsletters y prensa** sobre tecnología, medios y cultura en España | Profesionales, la que va a la fuente | Una nota breve de 150 palabras con la historia (herramienta española, independiente, sin publicidad, con fuentes), 3 imágenes y un tema de ejemplo publicado | Enviarla | Menciones, altas `?de=prensa` |
| 6 | **Huérfanos de Pocket**: la guía «Después de Pocket» (ver `SEO.md` P2) y respuestas útiles en foros donde se pregunte | Gente que guardaba para leer después | La guía | — | Búsquedas y altas |
| 7 | **Comunidades de estudio y oposiciones** (foros, servidores, delegaciones) | El que estudia montando | Una explicación sin tono comercial y un tema de estudio de ejemplo | Publicarlo donde sea miembro, sin spam | Altas `?de=estudio` |
| 8 | **Chrome Web Store** (extensión) | Quien guarda mientras lee | Ficha, capturas y textos | Darse de alta como desarrollador (5 USD una sola vez: es gasto, lo decide él) | Instalaciones |

Normas: sin envíos masivos ni mensajes en frío automatizados, sin pagar a creadores y sin regalar a cambio de reseñas. Cada contacto lo hace el fundador en persona.

## 2. Publicidad de pago: propuesta, **no aprobada**
**Mi recomendación hoy: no gastar.** Motivos:
1. **Sin medición, el gasto es a ciegas.** La app actual no manda eventos ni guarda el origen de las altas (`DATOS.md`, encargos 1 y 3). Hasta que existan, no sabríamos qué trae cada euro.
2. **Cada cuenta gratis cuesta IA.** Según la auditoría, unos 0,11 USD por pregunta, con 100 USD de créditos en total. Traer gente con anuncios gasta los créditos dos veces.
3. **Privacidad.** Medir campañas como se hace normalmente (píxel de Meta, etiqueta de Google Ads) va contra `privacidad.html`. Solo se puede medir con `?de=` y los recuentos propios del Worker.

**Cuándo tendría sentido:** con los encargos de medición hechos, activación por encima del 40 % (`negocio/CRECIMIENTO.md`) y un plan de pago en marcha. Entonces, una prueba pequeña:

| | Prueba A · Instagram (Meta) | Prueba B · Google Search |
|---|---|---|
| Objetivo | Altas de quien va a la fuente y de quien estudia | Captar la intención «alternativa a Pocket» y «organizar apuntes con fuentes» |
| Presupuesto | 150 € en 3 semanas (≈7 €/día) | 100 € en 3 semanas |
| Segmentación | España, 22-50 años, intereses en prensa de calidad, libros, cultura, universidad. Sin segmentar por ideología ni por datos sensibles | Palabras de intención (no de marca de terceros), concordancia de frase, solo España |
| Pieza | El carrusel con más envíos orgánicos, tal cual (lo que ya ha funcionado) | Anuncio de texto con la promesa: «Ves el asunto entero, y lo has montado tú» |
| Medición | `?de=meta-a1` y altas en el cuadro; sin píxel | `?de=gads-b1`; sin etiqueta de conversión |
| Umbral para seguir | Coste por alta activada ≤ 3 € | Coste por alta activada ≤ 3 € |
| Riesgo de marca | Los anuncios sobre «temas sociales» pueden pedir verificación de anunciante político en Meta. Hay que evitar temas de actualidad política en las piezas | Bajo |

El umbral de 3 € es provisional: debe salir de `negocio/ECONOMIA.md` (valor de vida de un Plus ≈ 45 € con un 3 % de conversión a pago, es decir, ≈ 1,35 € por alta). Con esas cuentas, **el umbral real estaría más cerca de 1,35 €**, lo que hace difícil que el pago salga a cuenta hoy. Esto refuerza la recomendación de no gastar todavía. Decisión del fundador, con el agente de finanzas.

## 3. Lo que necesito para avanzar
- **Fundador:** quiénes son la primera librería y el primer docente (sin datos personales en el repo, solo «librería 1», «docente 1») y abrir las cuentas.
- **Marca:** la plantilla de carrusel y la portada de la imagen para enlaces (`ESTRATEGIA.md` §8, `SEO.md` problema 3).
- **Técnica:** los encargos 1, 2 y 3 de `DATOS.md`.
