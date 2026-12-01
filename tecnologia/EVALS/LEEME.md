# Banco de evaluación de la IA

Para decidir con datos qué modelo, buscador o prompt usar. **Nada se ejecuta contra una API de pago sin el «sí» del fundador y de finanzas**: el script se niega si no se le pasa `--si-gastar` y antes enseña el coste estimado.

## Qué hay
- `preguntas.json`: 13 preguntas reales de and also: 3 de noticia, 3 de contraste (partes enfrentadas), 2 de recorte del bolsillo, 4 de estudio y 1 de análisis de relaciones (sin búsqueda, como `analizaTema`).
- `evalua.mjs`: lo ejecuta y puntúa (Node 20+, sin dependencias). Usa **los mismos prompts que `mesa/index.html`** (`SISTEMA`, `preguntaTema` en su primera pregunta y `analizaTema`); si cambian en la app, hay que copiarlos aquí (cuando los prompts pasen al servidor, M1, se leerán de un solo sitio).
- `prueba-simulada.mjs`: prueba el banco con un intermediario simulado en local. **No llama a nada externo.** Último resultado (1-12-2026): 21 de 21 comprobaciones bien.
- `PLANTILLA.md`: hoja para la revisión humana y la decisión.
- `resultados/`: aquí se guardan las ejecuciones (`AAAA-MM-DD-etiqueta.json` y `.md`).

## Criterios (todos medibles)
| Criterio | Peso | Cómo se mide |
|---|---|---|
| Exactitud | 30 % | Grupos de hechos clave presentes (`hechos`); cualquier afirmación de `prohibidos` la deja en 0; en actualidad, la `fecha` dentro de plazo. |
| Fuentes | 25 % | URL reales en `puntos`, dominios distintos frente a `min_dominios`; resta por URL de relleno (example.com…) y, con la API de Anthropic, por URL que no salieron en la búsqueda (inventadas). |
| Formato | 15 % | 1 si el JSON se lee tal cual, 0,5 si hay que repararlo o faltan campos, 0 si no hay JSON. |
| Neutralidad | 15 % | Marcas de opinión («lamentablemente», «debería»…) restan 0,25; en contraste, menos de 2 fuentes distintas la reduce a la mitad. |
| Caminos | 15 % | 4 preguntas de ≤10 palabras que no sean plantilla. |
| Análisis | — | Para `analisis`: 40 % formato, 40 % relaciones válidas (ids existentes, tipo permitido), 20 % cadena válida. |
| Latencia | aparte | p50 y p90 en segundos, de punta a punta. |
| Coste | aparte | USD por pregunta a partir de `usage` (Bedrock regional +10 %; búsqueda de Anthropic 0,01 USD cada una; Tavily en créditos). |

La puntuación automática no sustituye a leer: en cada ejecución que sirva para decidir, una persona revisa con `PLANTILLA.md` si las fuentes existen y dicen lo que se cita.

## Cómo ejecutarlo

```bash
cd tecnologia/EVALS
node prueba-simulada.mjs                       # comprobar que el banco funciona (gratis)
node evalua.mjs --plan                         # coste estimado contra el intermediario
node evalua.mjs --plan --proveedor anthropic   # coste estimado contra la API de Anthropic

# A) El intermediario tal como lo usa la app hoy (Bedrock: Sonnet 4.6 + Tavily; Haiku 4.5 en el análisis).
#    El fundador escribe el código en su terminal (no se guarda en ningún archivo ni en el historial si empieza por espacio):
 read -s ANDALSO_CODIGO && export ANDALSO_CODIGO
node evalua.mjs --proveedor intermediario --etiqueta bedrock-s46-tavily --si-gastar

# B) API de Anthropic directa: Sonnet 5.5 con web_search_20260209 (y Haiku 5.5 en el análisis)
 read -s ANTHROPIC_API_KEY && export ANTHROPIC_API_KEY
node evalua.mjs --proveedor anthropic --modelo claude-sonnet-5-5 --busqueda web_search_20260209 --etiqueta s55-anthropic --si-gastar

# Comparar
node evalua.mjs --comparar resultados/AAAA-MM-DD-bedrock-s46-tavily.json resultados/AAAA-MM-DD-s55-anthropic.json
```

Opciones: `--solo id1,id2` (subconjunto), `--repeticiones 3` (variabilidad), `--modelo-analisis`, `--url` (otro intermediario, p. ej. `http://localhost:8787/` con `wrangler dev`), `--pausa ms`.

Con el código maestro no hay cupo; con una cuenta normal el cupo diario (5) corta el banco: el script lo registra como error y sigue.

## Comparativa pendiente: «Sonnet 4.6 + Tavily» frente a «Sonnet 5.5 + búsqueda de Anthropic»

1. **Mismas preguntas, mismo día** (las de actualidad cambian): ejecutar A y B seguidos.
2. Las 12 preguntas con búsqueda (el análisis va aparte: compara Haiku 4.5 con Haiku 5.5 y es casi gratis). Para la versión corta de 5 preguntas que se pidió: `--solo n1-apagon-causa,c1-alquiler-tope,r1-recorte-renovables,e1-revolucion-francesa,n3-bce-tipos`.
3. Revisión humana a ciegas de las dos salidas con `PLANTILLA.md` (quien revisa no sabe cuál es cuál).
4. Decisión por **coste por respuesta aprobada** = USD totales / respuestas con nota ≥ 0,8 y revisión humana ≥ 1.

**Coste estimado** (supuestos de la auditoría: ~3.000 tokens de entrada base, ~6.500 más por búsqueda sumando vueltas, ~1.800 de salida; `node evalua.mjs --plan` lo recalcula):

| Ejecución | Coste | Quién paga |
|---|---|---|
| A · intermediario (Sonnet 4.6 + Tavily), 13 preguntas | ≈ 1,0 USD + 46 créditos de Tavily | Créditos de AWS (0 € reales) y plan gratuito de Tavily (≈5 % del mes) |
| B · Anthropic (Sonnet 5.5 + `web_search_20260209`), 13 preguntas | ≈ 0,8 USD | Saldo de la consola de Anthropic (**gasto real**: requiere «sí» de finanzas) |
| Versión corta (5 preguntas), A + B | ≈ 0,41 USD (A) + 0,35 USD (B) ≈ 0,76 USD | |
| Con 3 repeticiones | ×3 (≈ 5,5 USD A + B) | |

Si B no se aprueba, la alternativa a coste 0 es A frente a A con **Sonnet 5 en Bedrock** (abierto a todos los clientes, ver RADAR), cuando el Worker admita elegir modelo para el maestro (P2 en PROPUESTAS).

## Ejecutarlo desde GitHub Actions (propuesta, sin activar)
`evals.yml.propuesta` es un workflow manual que corre el banco con secretos del repositorio. Para usarlo, el fundador tendría que: copiarlo a `.github/workflows/evals.yml` y crear los secretos `ANDALSO_CODIGO` (y `ANTHROPIC_API_KEY` si quiere B; hoy esa clave solo está en Cloudflare). Los resultados quedan como artefacto de la ejecución, no en el repo público.
