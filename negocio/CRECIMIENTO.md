# Crecimiento

Última revisión: 30-11-2026. Presupuesto de adquisición: **0 €** (decisión del fundador). Todo canal propuesto aquí es orgánico o por alianzas; si alguno necesita gastar, se dice.

## 1. Bucles (lo que hace que crezca solo)
1. **«Tu noticia» compartida → quien la recibe compone la suya.** Ya existe la infraestructura: piezas compartidas, preguntas del receptor (`RECEPTOR_POR_PIEZA` = 5/día por pieza) y eventos `compartida`, `enlace_abierto`, `receptor_pregunta`, `receptor_crea` en `/stats`. Es el bucle principal: cada tema compartido es un anuncio que además demuestra el producto. Requisito: que la página pública sea bonita y útil sin cuenta (trabajo de marca) y que invite a «componer la tuya» sin muro.
2. **Bolsillo y extensión → hábito diario → tema → compartir.** La extensión de Chrome y el `share_target` de Android ponen and also en el momento en que la persona lee. «Esto conecta con tu tema» (auditoría, enganche 1) convierte el hábito en vuelta.
3. **Aula → alumnos → familias y amigos.** Un docente que usa and also en clase trae 25–30 cuentas de golpe y cada alumno comparte su «Tu noticia» (ALIANZAS.md).
4. **Temas públicos de actualidad** (cuando haya marco legal claro con la prensa): páginas de temas compuestos que posicionan en buscadores por asuntos de actualidad. Ojo al derecho de los editores de prensa (art. 129 bis LPI): enlazar sí, reproducir fragmentos largos no.

## 2. Canales, por orden de prioridad (todos a 0 €)
| Canal | Por qué | Primer paso |
|---|---|---|
| «Tu noticia» compartida en WhatsApp y X | Bucle principal; ya construido a medias | Medir `enlace_abierto → receptor_crea` durante 4 semanas |
| Comunidades culturales (lectores de Jot Down, clubes de lectura, librerías independientes de Madrid) | Encaja con la marca y con el lector intenso | Presentación en 1 librería con un tema compuesto en vivo (sin gasto) |
| Docentes y universidades | Segmento estudio; canal colectivo | Piloto con 1 profesor de periodismo, ciencias políticas o filosofía (ALIANZAS.md) |
| Academias de oposiciones | Pagan ya por preparar; necesitan actualidad | Entrevista con 2 academias |
| Chrome Web Store | Descubrimiento de la extensión | Requiere la cuenta de desarrollador del fundador (5 USD una vez: gasto a decidir) |
| Newsletters y prensa sobre tecnología/medios en España | Historia: «una herramienta española, independiente, sin publicidad, para informarte con IA y con fuentes» | Nota breve cuando haya pagos (el fundador envía) |
| Huérfanos de Pocket | Usuarios de «leer después» sin casa desde 2025 | Página «Del bolsillo a entenderlo» con importación de enlaces (a valorar con el equipo técnico) |

No: anuncios pagados (0 € y, además, el coste por usuario gratis aún no lo justifica), compra de listas, influencers pagados, concursos.

## 3. Métricas y umbrales
| Métrica | Definición | Umbral sano (estimación de partida, ajustar con datos) |
|---|---|---|
| Activación | Alta → en 7 días, 1 tema con ≥3 piezas y ≥1 pregunta | ≥ 40 % |
| Retención D7 / D30 | Vuelve y hace algo (pieza, pregunta o relación) | ≥ 30 % / ≥ 15 % |
| Viralidad | `receptor_crea` / `compartida` | ≥ 0,1 (1 de cada 10 enlaces trae una cuenta) |
| Conversión a pago | Pagan a los 90 días / altas activadas | ≥ 3 % (equilibrio base: 2,3 %) |
| Bajas mensuales | Plus mensual | ≤ 8 % |
| CAC | Coste por cliente de pago | 0 € directo; contar horas del fundador |
| Valor de vida (LTV) | Margen mensual × meses de vida | Plus: 3,75 € × ~12 meses ≈ 45 € (estimación con 8 % de bajas) |

## 4. Lo que ya se puede medir hoy
`/stats` (solo maestro) cuenta `alta`, `abre`, `pieza`, `pregunta`, `compartida`, `enlace_abierto`, `receptor_crea`, `vuelta7`. Falta: eventos por usuario (para cohortes), activación (tema con 3 piezas) y el momento de pago. Se proponen en HOJA-DE-RUTA.md sin tocar ahora `proxy/`.
