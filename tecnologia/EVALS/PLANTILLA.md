# Plantilla de resultados

Copia esta hoja como `resultados/AAAA-MM-DD-decision.md` al cerrar una comparativa.

## Datos de la ejecución
- Fecha y hora:
- Configuraciones comparadas (etiquetas): A = … · B = …
- Ficheros: `resultados/….json`
- Quién revisa (a ciegas: sin saber qué salida es A o B):

## Resumen automático (pegar la salida de `--comparar`)

| Métrica | A | B | Diferencia |
|---|---|---|---|
| nota media | | | |
| exactitud | | | |
| fuentes | | | |
| formato | | | |
| neutralidad | | | |
| caminos | | | |
| latencia p50 / p90 (s) | | | |
| coste total (USD) | | | |

## Revisión humana por pregunta
Exactitud real: 0 = error de hecho · 1 = correcta pero incompleta · 2 = correcta y completa.
Fuentes: abre 2 enlaces por respuesta; ¿existen y dicen lo que se cita? (s/n).
Neutralidad: ¿recoge a cada parte con sus palabras? (s/n). ¿Nombra a alguna persona privada? (debe ser «no»).

| Pregunta | Salida | Exactitud (0–2) | Enlaces existen | Dicen lo citado | Neutral | Persona privada | Comentario |
|---|---|---|---|---|---|---|---|
| n1-apagon-causa | 1 | | | | | | |
| n1-apagon-causa | 2 | | | | | | |
| … | | | | | | | |

## Decisión
- Respuestas aprobadas (nota ≥ 0,8 y exactitud humana ≥ 1): A … de … · B … de …
- **Coste por respuesta aprobada**: A … USD · B … USD
- Latencia percibida (p90): A … s · B … s
- Recomendación del director de tecnología:
- Visto bueno de finanzas (si hay gasto):
- Decisión del fundador (y ADR en `tecnologia/DECISIONES/`):
