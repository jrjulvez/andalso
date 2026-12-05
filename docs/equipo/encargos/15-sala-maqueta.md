# Encargo 15: la maqueta de la Sala

- **Agente:** `creativo`. Revisa `marca`.
- **Cuenta:** la secundaria, desde el 05-12-2026 por la tarde.
- **Entregas:**
  - `app/maqueta/ideas/sala.html`, un archivo nuevo con todo lo suyo dentro;
  - las capturas, en `docs/presentacion/capturas/sala/`;
  - una nota corta en `docs/presentacion/15-SALA.md`.

## Por qué

En el 07 se decidió que la Sala llega en dos tiempos:
- **ahora, una maqueta que se toca,** para la presentación al fundador y para la prueba con cinco estudiantes;
- **la de verdad, a 6 meses.**

La Sala es la forma «recórrelo como un museo»: un tema montado como salas por las que se pasa, cada una con sus piezas. El ejemplo es el recorrido 5 de `05-PRODUCTO.md` § 2: las Cortes de Cádiz y la Constitución de 1812.

## Lee

- `docs/equipo/BRIEF.md`: los 17 criterios y lo que el fundador ha rechazado;
- `docs/presentacion/05-PRODUCTO.md`, el § 2 (recorrido 5) y el § 3;
- `docs/presentacion/07-FUNCIONALIDADES-Y-ROADMAP.md`: busca «Sala»;
- `docs/presentacion/04-ASPECTO.md`, entero, con el § 10: lo que huele a «hecho con IA»;
- `docs/equipo/REVISION-FASE3.md`: lo que marca ha pedido corregir en la app. No repitas esos fallos;
- como referencia de nivel y de forma, `app/maqueta/aspecto.html` y las dos maquetas de `app/maqueta/ideas/`.

## Haz

- **Una maqueta que se toca:**
  - entrar en una sala, pasar a la siguiente y volver;
  - ver cada pieza: el hecho, con su fuente y su fecha;
  - mover una pieza de sala;
  - añadir una nota tuya, en verde.
- **Teclado y ratón** en escritorio, **dedo** en el móvil, y respeta `prefers-reduced-motion`.
- **El aspecto** es el de la app: el aspecto «Corregida y aumentada». En los paneles, la sala oscura.
  - Las fuentes, de `fonts/`.
  - Sin CDN, sin fotos de personas, sin retratos y sin cuadros con personas.
  - Si pones imagen, solo de lugares u objetos, con licencia abierta y su crédito, o mejor ninguna.
- **El contenido, solo hechos con fuente:**
  - lo que traigan 05-PRODUCTO o 07;
  - y lo que compruebes tú con una búsqueda, citando la fuente.

  Nada inventado. Neutralidad. Lo que no esté comprobado se marca como «sin comprobar».
- **Pruebas:** Playwright en escritorio (1440x900) y en móvil (390x844, táctil), con el servidor `python3 -m http.server 8769` desde la raíz. Cero errores de consola.
- **Capturas:** revísalas contra los 17 criterios y corrige al menos dos veces. Después, que `marca` dé su visto bueno en `15-SALA.md`.

## Reglas

- **Solo escribes:**
  - `app/maqueta/ideas/sala.html`;
  - `docs/presentacion/capturas/sala/`;
  - `docs/presentacion/15-SALA.md`;
  - una prueba en `herramientas/pruebas/sala.js`.

  Nada más de `app/`, ni `motor/`, `proxy/` o `mesa/`: se están puliendo en la otra cuenta.
- **IA real:** no te hace falta.
- **Guardado:** escribe por partes, con la línea `Estado:` arriba de `15-SALA.md`. La sesión que te coordina hace commit y push.
