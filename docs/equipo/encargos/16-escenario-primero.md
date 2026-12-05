# Encargo 16: el escenario primero (después del rechazo del 05-12)

- **Agente:** `general-purpose`, con `disenador-web` y `creativo` como revisores. La sesión que coordina revisa antes de enseñar nada.
- **Cuenta:** la principal, desde el 05-12-2026 por la noche.

## Por qué

El 05-12 se publicó `andalso.news/app/` (la app del núcleo 2). El fundador: «es una auténtica mierda… es lo peor que hemos tenido hasta ahora». Lo que falla es **todo junto**:
- parece un verificador de bulos, como otros que ya existen;
- es todo texto, y no hay nada visual que crezca;
- al pegar algo no pasa nada que impresione.

El equipo pulió el motor (cifras exactas, neutralidad) y por el camino volvió a las «cajas apiladas con texto», que el fundador ya rechazó el 01-12 (`docs/REPLANTEAMIENTO.md`: «plano, silos, más de lo mismo»). Lo mejor que ha tenido hasta ahora son **los escenarios** (`mesa/escenario/`, look «Noche»; capturas en `docs/bucle/escenarios/*-escritorio.png`): el campo del Madrid y el museo de Constantinopla. Ahí estaba «embobado».

Su definición del producto, literal: «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also o ERA escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo, para eso ChatGPT.»

## Qué hay que hacer

La base es `mesa/escenario/`, no `app/`. El motor del núcleo 2 (`motor/`) queda **debajo**, al servicio del escenario: nunca es la primera pantalla.

1. **La primera visita.** Fuera la lista de bulos tachados. La primera pantalla enseña un escenario vivo de ejemplo (sin gastar IA, con los JSON grabados de `docs/bucle/escenarios/`) y el campo para pegar **lo que sea**.
2. **Pegar algo hace nacer un escenario.** Un enlace, un mensaje reenviado, una cita, un partido, una duda o un tema: lo que se pega se convierte en la primera capa de un escenario (mapa, plan, campo, constelación o museo), que se dibuja delante de ti con animación al nacer.
   - Si es una afirmación o un mensaje con cifras, la comprobación del motor (`motor/separar.js`, `verifica.js`, `series.js`, `entidades.js`) sale **dentro** del escenario, como marca en cada elemento: «comprobado», «sin confirmar» o «no es así, es X». No hay tachados ni listas.
3. **Opciones.** De 3 a 5 puertas dentro del escenario (`motor/opciones.js` como fuente de ideas). Cada una añade una capa nueva y no abre un texto.
4. **Relaciona.** «Tu mundo» une los temas por lo que comparten, como ya hace la portada de escenarios.
5. **Comparte.** El cartel de 1200×630 que ya existe.
6. **El aspecto.** El look «Noche» (`docs/LOOK.md`), que es el que funcionó. Nada que huela a hecho con IA (`docs/presentacion/04-ASPECTO.md` § 10, y lo rechazado en `CLAUDE.md`).
7. **El coste.** El escenario gasta hoy Sonnet con búsqueda: 17,48 USD de los 19 gastados en diciembre. Prueba Haiku para las capas y deja Sonnet solo donde Haiku salga peor de forma visible, con la comparación apuntada.

## Cómo se juzga

- La vara es una sola: **¿se parece más al campo del Madrid y al museo de Constantinopla que a `/app/`, y lo supera?** El fundador lo juzgará funcionando en andalso.news, no con informes.
- Al pegar un mensaje de WhatsApp sobre el euríbor tiene que nacer algo que se mire y se toque, y no una lista.
- Prueba con Playwright en escritorio (1440x900) y en móvil (390x844, táctil), con cero errores de consola. Mira cada captura contra los 17 criterios de `docs/equipo/BRIEF.md`, y corrige al menos dos veces antes de dar nada por bueno.

## Reglas

- Trabaja en `mesa/escenario/` y, si hace falta, en `motor/`, sin romper sus pruebas (`herramientas/motor/`, `herramientas/pruebas/worker_motor.mjs`). No toques `proxy/`: el intermediario ya está publicado en `main`.
- **Nada a `main`.** Lo que hay en andalso.news sigue como está hasta que la sesión que coordina lo revise.
- **IA real:** solo con la invitación de evaluación (`scratchpad/.bucle`, sin imprimir nunca el código), después de las 00:00 UTC, y con 25 llamadas como mucho. Hasta entonces, trabaja con lo grabado.
- Escribe por partes, con una línea `Estado:` arriba de `docs/presentacion/16-ESCENARIO.md`. No hagas commit: la sesión que coordina hace commit y push.
