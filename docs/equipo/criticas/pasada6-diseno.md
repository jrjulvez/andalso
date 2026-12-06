# Pasada 6 · crítica de diseño (06-12-2026)

Revisor: disenador-web, sobre `0bff3e3` (pasada 7). He confirmado las dos regresiones con el cambio sin commit de `esquema.js` de las 08:00. La vara es `docs/equipo/CONCEPTO.md`. No he tocado código ni he hecho commits.

**Cómo lo he medido.** `mesa/escenario/` en el puerto 8792, sin IA (la API responde 404). He mirado los nueve ejemplos en sus 37 vistas, en escritorio (1440x900) y en el móvil (390x844, táctil), y «Ponte a prueba» en las 74. También la semilla sin cuenta con Westfalia (sin perfil y con Madrid) y con 1808 y Madrid, con Wikipedia real, en 429 y con 0 hilos simulados. Capturas en `…/scratchpad/critica6/` y scripts en `…/scratchpad/c6js/`. No hay errores de consola ni scroll horizontal.

## Los bloqueos de la pasada 5
- **N1 · la semilla tapada en el móvil: arreglado.** Los 5 huecos se ven enteros sobre la pila con 0, 2 y 3 hilos, y con Wikipedia bien o en 429. En 1808 con Madrid, los huecos van de y=388 a y=574 y la pila empieza en y=602. «Para que crezca, entra» cabe en una línea.
- **N2 · la Causa de 1978 como lista: arreglado.** Ahora tiene tres columnas («El origen», «Causa de la causa» y «Causa directa»), con 5, 5 y 3 ideas, separadas de 49 a 68 px. Se lee como un esquema.
- **También arreglados:**
  - el defecto 3 (Mendizábal: «Lo que provocó 1836–1837» va justo después del centro);
  - la ficha que tapaba la pregunta del 98;
  - la pestaña «Constelación» del 98;
  - la fila de vistas en escritorio, que ya no salta (652 → 652);
  - la semilla de escritorio, ya sin pautado.

## Las siete preguntas
1. **¿Se entiende en 5 segundos? Sí.**
2. **¿Nace algo que se mira y se toca? Sí**, también al traer algo sin cuenta en el móvil.
3. **¿Las opciones son personales? Sí con perfil.** Con 1808 y Madrid sale «¿Qué pasó en Madrid el 2 de mayo de 1808?». Sin perfil, Westfalia trae 2 hilos del tema, no personales pero tampoco al azar.
4. **¿Queda un esquema espectacular, mejor que un chat? Sí.** La excepción sigue siendo la Constelación (defecto 4).
5. **¿Es distinto, sin parecer hecho con IA? Sí**, con la misma excepción.
6. **¿Funciona con cualquier cosa? Sí:** con los nueve ejemplos, con Westfalia («Un tema») y con 1808 («Un hecho histórico»).
7. **¿Apetece dejarla abierta y volver? Sí.**

## Defectos que quedan, por gravedad
1. **Regresión de la pasada 7 · el 98, Causa en escritorio, que es su entrada.** La línea de «Hasta la última peseta» a «Perder antes que caer» atraviesa ese rótulo (x=61–217, y≈463): parece tachado. También roza «El peso de la prensa amarilla». En la pasada 5 no pasaba. Capturas: `e-desastre-causa.png` y `zoom-98-causa-explicaciones.png`.
2. **Regresión de `--piefijo` · Constantinopla → Mapa → «Ponte a prueba» en escritorio.** Al esconder los hilos, el visor no crece y el mapa se reencuadra hacia arriba:
   - el centro (y≈60–110) pisa «Estudio en la universidad · Por curiosidad · Vivo en»;
   - «Un sultán de 21 años» pisa «Estudio Bachillerato»;
   - el hueco «Lo que vino después» (x=337, y=526) queda bajo el banco (x=340–1100). Es la única de las 37 vistas con un hueco tapado (145 de 146 se ven). Captura: `e-constantinopla-prueba-mapa-2.png`.
3. **Móvil, «Ponte a prueba»: 114 de 116 huecos a la vista al entrar.** En Guernica, en el mapa de ideas, «Lo que no se sabe» queda en y=816, con el banco desde y=643; el centro queda fuera y «De dónde viene» sale cortado bajo la fila de vistas. En el 98, en la Constelación, «De qué depende» queda en y=862.
4. **Constelación, igual que antes.** En escritorio hay líneas sobre su propio rótulo: 8 en el 98, 6 en 1978 y 5 en Mendizábal; en el móvil, de 1 a 7 por ejemplo. La línea a medias del 98 (de la desigualdad a Cavite) sigue a 154 px de su punto.
5. **Mapa de ideas en escritorio.** Hay líneas que cruzan rótulos ajenos: 4 en Mendizábal, 2 en el 98 y 1 en Alejandría. En 1978, el anillo de dos columnas deja 12 líneas sobre sus propios rótulos.
6. **Ficha en escritorio, igual que antes.** Mide 370x500 y se desplaza por dentro: tiene 801 px de contenido en el Maine y 860 en «El consenso», frente a 498 visibles. Las fuentes quedan cortadas.
7. **Detalles.** En la semilla del móvil, «Entrar» mide 32 px de alto y «Ahora no» 30 px (el mínimo táctil es 44). En escritorio, durante la prueba queda una banda vacía de unos 130 px bajo la fila de vistas.

## Veredicto
**Nada bloquea publicar en `mesa/v2/`.** N1 y N2 están resueltos, y los 74 estados de vistas quedan sin solapes en las dos pantallas. Los defectos 1 y 2 son regresiones pequeñas de esta pasada. Lo mejor es arreglarlas en la misma subida, sobre todo la 1, que se ve nada más abrir el 98 en escritorio. Si no da tiempo, se publica igual y entran en la siguiente.
