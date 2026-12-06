# Encargo 18: pasada 6, lo que impide enseñarla (06-12-2026)

Vara: `docs/equipo/CONCEPTO.md`. Críticas de la pasada 4 en `docs/equipo/criticas/pasada4-{creativo,diseno,estudiante}.md`: léelas enteras. El creativo da 7 de 7; Lucía (estudiante) dice que aún no se enseña. Lo que sigue es lo que bloquea, por orden, y el reparto.

## Lo que bloquea

1. **Traer algo sin cuenta no da nada** (Lucía, P2 y P6). «la Guerra de Independencia de 1808» se queda en una semilla vacía: sin resumen (Wikipedia dio 429), sin «se parece a» y sin ningún hilo. Lo correcto:
   - la semilla siempre trae hilos del motor sin IA (`H.puertas` con el perfil y las anclas: para quien vive en Madrid, el Dos de Mayo);
   - si Wikipedia falla, se reintenta otra vez más tarde (al volver a la pestaña o a los 20 s), y mientras tanto la semilla muestra sus huecos con nombre (no queda vacía);
   - «se parece a» no puede emparejar solo por una palabra: Cádiz 1812 no se parece a la Constitución de 1978. Si las dos cosas tienen año y se separan más de 25 años, no hay parecido.
2. **Causa y efecto enseña al revés** (Lucía). Regla de fechas en la cadena:
   - una idea con fecha posterior al centro no puede estar en el lado de «de dónde viene»; con fecha anterior, no puede estar en «lo que provocó»: pasa al otro lado (o al margen si no tiene relación);
   - dentro de un mismo lado, una columna más alejada del centro no puede tener ideas con fecha más cercana al centro que la siguiente: si la profundidad causal y las fechas chocan, mandan las fechas (en el 98, Cavite y Santiago, mayo y julio de 1898, no pueden ir más atrás que el Maine, febrero de 1898);
   - casos que deben quedar bien: el 98; Mendizábal después del hilo de Madoz («Ahora, también los comunales (1855)» y «Casi el doble de dinero (1855-1895)» van después, no como causa de 1836); 1978 (la Ley de Amnistía de 1977 no es «lo que provocó» la Constitución).
3. **Hilo de lugar equivocado.** En 1978, a quien vive en Madrid le sale «Vives en España · ¿Qué pasó en Valencia la noche del 23-F?». Si hay un hilo o un ancla de la ciudad de la persona, va ese con su etiqueta («Vives en Madrid · ¿Qué pasó fuera del Congreso la noche del 23-F?»); uno de otra ciudad solo si no hay nada de la suya, y entonces la etiqueta no dice «Vives en…».
4. **Al volver no siempre encuentra lo suyo.** Tira de un hilo en el 98, abre 1978, lee una ficha y recarga: sale Constantinopla y se pierde el «¿Te acuerdas?» del 98. Al recargar se abre el último tema donde hizo algo (hilo, nota, prueba o ficha leída); leer una ficha cuenta como tocarlo (`app.js`, arranque).
5. **El subtítulo no sigue a la vista.** En escritorio, dentro de «Causa y efecto» el subtítulo sigue diciendo «Visto como línea del tiempo».
6. **Móvil** (Lucía y creativo):
   - en Mendizábal, «Cuadros, libros y ruinas» se monta encima de «Primero, cerrar conventos», y la nota verde tapa dos piezas;
   - «Ponte a prueba» desde la constelación: cinco huecos con el mismo rótulo, «Quién lo cuenta», y el centro debajo del banco de piezas.
7. Lo que añada la crítica de diseño (`pasada4-diseno.md`) marcado como bloqueo.

Ya arreglado por el jefe (no lo toques): el mapa solo se ofrece si al menos un tercio de las ideas tiene sitio (Constantinopla ya no lo ofrece) y los avisos salen abajo por defecto.

## Reparto (cada uno solo toca sus archivos)

- **Visor** (`mesa/escenario/esquema/`, `herramientas/pruebas/esquema.js`, `docs/presentacion/16g-ESQUEMA.md`): puntos 2 y 6 y lo de diseño que sea del visor. Añade a la prueba las comprobaciones de fechas en causa (los tres casos del punto 2).
- **App** (`mesa/escenario/index.html`, `app.js`, `sw.js`, `herramientas/pruebas/escenario16.js`, `escenario17-capturas.js`): puntos 1 (semilla con hilos, reintento, parecido con años), 4 y 5 y lo de diseño que sea de la app. Sube `sw.js` a la siguiente versión.
- **Hilos** (`motor/hilos.js`, `docs/contenido/hilos.json`, `herramientas/hilos/`): punto 3 y que `H.puertas` dé hilos útiles a una semilla sin IA (el punto 1, en el motor). Mantén `hilos.test.mjs` en verde.

## Reglas

- Nada a main. No tocar `proxy/`. Sin llamadas de IA.
- No hagáis commits: los hago yo.
- Capturas en escritorio 1440x900 y móvil 390x844 de lo que arregléis, con deviceScaleFactor 1.
- Servidor propio en un puerto distinto (visor 8781, app 8782, hilos 8783).
