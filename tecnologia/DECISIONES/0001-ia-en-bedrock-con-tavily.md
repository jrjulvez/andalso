# ADR 0001 · IA en Bedrock con Tavily y 0 € adicionales

- **Estado**: vigente (decisión del fundador, recogida el 1-12-2026 a partir de `CLAUDE.md` y del código).
- **Contexto**: hay 100 USD de créditos de AWS (28-11-2026 → 28-11-2027) en una cuenta del plan gratuito sin tarjeta; la cuenta solo puede invocar Sonnet 4.6 y Haiku 4.5 en Bedrock (Sonnet/Haiku 5.5 dan 403, caso 179590539400421). Bedrock no tiene la búsqueda web de Anthropic.
- **Opciones**: (a) Bedrock + buscador propio con los créditos; (b) API de Anthropic (Sonnet 5.5 + búsqueda), con gasto real; (c) mezcla por tarea.
- **Decisión**: (a). Bedrock eu-west-1 con perfil `eu.` (datos en la UE) y Tavily en su plan gratuito como buscador; Anthropic solo como respaldo con presupuesto 0 para todos, también el maestro.
- **Consecuencias**: calidad limitada a la generación 4.x; ≈700–900 preguntas en total con los créditos y ≈250 al mes por el límite de Tavily; la comparativa con 5.5 queda pendiente (banco listo en `tecnologia/EVALS`). Revisar esta decisión si: AWS habilita los modelos 5.x o Sonnet 5 pasa el banco (P2), se agotan los créditos, o hay ingresos.
