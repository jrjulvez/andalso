Estado: fase 4 hecha en la app (05-12). Los arreglos 1, 2, 6, 7, 8 y 11 de la revisión, los textos del apartado C que caen en la app y los puntos B2, B6, B7, B8, B10 y B11. La prueba da 105 bien y 0 mal; capturas rehechas en escritorio y móvil. Lo que queda para el motor, las vistas y las láminas está en el § 6.

# 09 · La app

La app nueva está en `app/index.html`. Se abre en `http://localhost:8767/app/`, con el servidor en la raíz del repo.

Son cinco piezas:
- `app/app.js`: las pantallas;
- `app/cliente.js`: la única capa entre las pantallas y el motor;
- `app/estilo.css`: el aspecto «Corregida y aumentada»;
- `app/vistas/`: los paneles, del encargo 08;
- `app/laminas/`: las láminas, del encargo 10.

No usa dependencias ni CDN. Las fuentes salen de `fonts/`.

## 1. Lo que hace

| Paso | Qué ves | Con qué |
|---|---|---|
| La caja + **Tu diario** | Arriba hay una caja para pegar lo que sea, que reconoce si se separa o se desgrana. Debajo está Tu diario: lo nuevo, las fechas que esperan, lo que dejaste a medias, el repaso y lo que se cruza entre proyectos. Al final, siete comienzos grabados para probar sin gastar. | `reconoce`, `diario.diario`, `proximas` |
| La **galerada** | El mensaje lleva las cinco marcas del corrector. Encima del tachado va el dato bueno, que sale de `hecho.cifra` y nunca de la IA. Al lado va la glosa numerada con sus fuentes. Arriba, la nota del corrector, escrita por el motor a partir del estado de los hechos. Debajo, el grano, lo dicho y la paja. | `empezar.empezar`, `empezar.nota` |
| El **desgranado** | La semilla, la premisa si la hay y lo que ya se sabe en hechos con fuente. | lo mismo |
| Las **opciones** | Salen de 3 a 5, pintadas con `opciones[].texto` tal cual (la prueba lo comprueba). Cada una dice si gasta. | `opciones.opciones` |
| El **destino** | «Llévalo a un proyecto», con nombre nuevo o a uno que ya tienes. Ahí la memoria lo junta con lo que había: el 3,314 % del titular se une al del WhatsApp y te ha llegado 2 veces, pero es un solo hecho. | `empezar(proyecto, …)` |
| El **proyecto como diario** | La cabecera, el hecho que manda (en cifra-cartel), «por dónde seguir», el diario por días, lo que sabes, lo dicho, la paja, los hilos, la sala de paneles y lo que construyes. | núcleo 2 |
| Los **paneles** | Tiempo, Conexiones, Causa y efecto, y Mapa, con las cuatro llamadas: `alRelacionar` va a `relacionar.tuya` (en verde, con deshacer), `alQuitar` a `relacionar.quita`, `alTocar` a la ficha del hecho, y `alPedir` dice antes el coste y solo investiga tras un sí. | `andalsoVistas.pinta` |
| **Construir** | Un relato con los hechos que eliges. La guarda (`componer.comprueba`) se ejecuta mientras escribes: con `ok:false` no se publica, y lo dice. Hay un borrador con IA (`/redacta`) que pasa la misma revisión. Están las láminas campo y días (`andalsoLaminas.pinta`, enchufada). | `componer.comprueba` |
| **Compartir** | Con invitación, se publica en `/n`. El cartel de la corrección (galerada 1080×1350) se dibuja en el navegador, sin IA, y se baja en PNG. | `publicar` |
| **Estudiar** | El modo estudiar, el repaso espaciado (1, 3, 7, 16 y 35 días) y «Ponte a prueba» con preguntas sacadas de tus hechos, cada respuesta con su fuente. | en código |

## 2. Cómo habla con el servidor (12-INTERMEDIARIO § 2)

Con invitación, `cliente.js` solo llama a estas rutas:
- `POST /empezar`, con `{ comienzo, proyecto?, puerta?, modo?, a_fondo?, otros? }`;
- `POST /investigar`, con `{ proyecto, pedido }`;
- `POST /relaciones`, con `{ proyecto }`;
- `POST /redacta`, con `{ proyecto, pedido: { forma, seleccion, obra } }`.

Todas llevan la cabecera `x-andalso-codigo` y esperan hasta 2 minutos y medio. **No manda cuerpos de mensajes de la IA**; la prueba comprueba que no sale ningún `messages`, `system` ni `model`.

Los errores no bloquean:

| Respuesta | Qué ve la persona |
|---|---|
| 429 `cupo` | El mensaje del servidor. La barra pasa a «IA: hoy no quedan». Se puede guardar lo pegado como nota, sin IA. |
| 409 `ocupado` | «Ya tienes otra operación en marcha…», con el botón «Prueba otra vez». |
| 503 `cola` / `ocupada` | El mensaje, con «Prueba otra vez». Si hay una respuesta grabada para lo pegado, se enseña igualmente y se avisa. |
| 502, 400, 422, sin red o tiempo agotado | Un mensaje claro por tipo. Lo pegado no se pierde. |

Investigar mira antes, en local, lo que el proyecto ya sabe; si ya lo sabe, no gasta. La barra enseña lo que queda hoy: lo lee de `GET /yo` (campo `operaciones`) y de `servidor.cupo` en cada respuesta.

Sin invitación se usan las respuestas grabadas, a través del motor real (su caché). Con eso funcionan:
- el ejemplo del euríbor;
- los dos ejemplos de láminas;
- las separaciones del banco de pruebas.

Si no hay grabación, la pantalla lo dice y no ha gastado nada.

**Sincronización (§ 7).** Con invitación, cada proyecto se sube a `/temas` como mucho una vez cada 60 s. Al salir de la página (`pagehide` o `visibilitychange`) sale siempre lo pendiente, con `fetch` y `keepalive`. Al arrancar, y al volver a la pestaña, se trae lo del servidor, y gana el `mod` mayor. El borrado se sube como `borrado:true`. Solo se leen los proyectos con `nucleo: 2`.

## 3. Pruebas

`node herramientas/pruebas/app.js` (con `PUERTO` y `SIN_CAPTURAS=1` opcionales) da **105 bien y 0 mal**. No usa red ni IA: todo lo de fuera se simula con `page.route`.

Cubre lo siguiente:
- En escritorio (1440×900) y en móvil (390×844, táctil), el recorrido entero del euríbor:
  - la caja y la galerada (marcas, dato bueno, nota y 5 opciones con su texto tal cual);
  - el cartel y «Llévalo»;
  - el titular, que se junta con lo que había;
  - Conexiones: R sobre un hecho e Intro sobre otro guardan una relación tuya, y deshacer la quita;
  - un relato con una cifra inventada («5 %»): la guarda lo para, «Publicar» queda desactivado y no sale nada hacia `/n`;
  - arreglado, pasa la guarda y se publica en `/n`;
  - el diario, el modo estudiar, el repaso y la prueba;
  - el plan de Navidad, que se desgrana y se monta en la lámina de días.
- En las dos medidas: 0 errores de consola y ningún desborde horizontal.
- Con invitación (escritorio):
  - `/yo` en la barra;
  - lo de la Mesa que trae `/temas` no entra;
  - `/empezar` con 503 enseña lo grabado y lo avisa;
  - `/empezar` con 429 da el mensaje y deja guardarlo como nota;
  - `/investigar` con 409 deja probar otra vez, y después trae un hecho nuevo;
  - 6 cambios en 4 s producen 0 subidas extra;
  - al ocultar la página, sale la subida con el proyecto en núcleo 2;
  - nunca se llama a la ruta libre `/`.

**Capturas** (`docs/presentacion/capturas/app/`), de escritorio y de móvil:
- `-1-caja`, `-2-galerada` (y `-entera`), `-3-cartel`, `-4-proyecto`, `-5-conexiones`;
- `-6-no-se-publica`, `-7-relato`, `-8-diario`, `-9-repaso`, `-11-lamina`;
- `escritorio-10-sin-cupo`.

Las revisé contra 04-ASPECTO § 10 en tres pasadas. Lo que corregí:
- el editor perdía lo escrito al saltar rápido de un campo a otro;
- la cifra con su unidad se montaba sobre el nombre en la lista de hechos del móvil;
- el cartel cortaba la línea de fuentes por la derecha;
- el dato bueno se salía del margen en el móvil cuando el tachado empezaba línea;
- la barra del proyecto, fija en el móvil, tapaba un cuarto de la pantalla;
- los títulos de sección quedaban bajo la barra al saltar a ellos;
- los botones del aviso no llegaban a 44 px en el móvil;
- concordancias: «1 confirmados», «1 cifra, todas»;
- el título de la lámina salía dos veces;
- el hueco raro en «se **separa** ;».

También quité una contradicción: la nota decía «por comprobar» y el grano «confirmado». Ahora la grabación lleva `verificada` y cada hecho confirmado con cifra dice «cifra vista en su fuente» o «cifra por comprobar», igual que la nota.

## 4. Para otros encargos

- **Mesa y escenarios.** Hasta que filtren `nucleo` (05-CONTRATO § 7), un proyecto de esta app que suba a `/temas` aparecerá en la Mesa como un tema roto. La Mesa ignora `esc`, pero no `nucleo`. Es una línea en `mesa/index.html` (`if (!rt || !rt.id || rt.esc || rt.nucleo) return;`). No la he tocado porque `mesa/` no es mía. **Hay que hacerlo antes de publicar la app.**
- **Motor (11b):** `empezar.nota` pone en mayúscula los números en mitad de la frase («y Dos opiniones»). El cliente lo corrige con una expresión regular, pero debería arreglarse en el motor.
- **Vistas (08):** el encabezado de Conexiones dice «1 relaciones».
- **Consola:** los 409, 429 y 503 simulados salen en la consola del navegador como «Failed to load resource». No son errores de la app, y la prueba con invitación los descuenta.

## 5. Lo que falta

- **Más pruebas con invitación:**
  - `/redacta` y `/relaciones` están conectados (el botón «Redactar un borrador» y «Que la IA proponga relaciones» en la sala), pero la prueba no los recorre;
  - `/empezar` con éxito solo está probado con grabación, no con una respuesta del servidor simulada entera.
- **Mensajes de progreso:** no se usa `x-andalso-progreso` (los pasos «buscando…»). Hoy se ve un único «trabajando».
- **Captura:** subir una captura está en la caja, pero no se ha probado de punta a punta.
- **Compartir y seguir:** «Síguelo tú» (seguir una noticia publicada) y compartir un proyecto no están.
- **Pruebas de lámina:** el campo, el mapa y los gestos de la lámina dentro de la app solo se han visto en capturas a mano, sin prueba automática.
- **D1:** la sincronización va por KV, como decide 12 § 7.
- **`sw.js`:** pasa a `andalso-v51`.

## 6. Fase 4 (05-12)

Encargo: `docs/equipo/REVISION-FASE3.md`, apartado D. Solo `app/` (app.js, cliente.js, estilo.css, index.html), la prueba y `sw.js` (pasa a `andalso-v53`).

**Hecho en la app**
- **Sin jerga de dentro.** Fuera «caché», «USD», «Haiku», «servidor», ids de hecho (H3) y fechas ISO en lo que ve la persona. Las capas dicen «¿Investigar esto?», «¿Proponer relaciones?», «¿Un borrador con tus hechos?» y cuánto gastan («gasta 1»). La barra: «Preguntas de hoy: N de T».
- **Cada cosa se dice una vez.** Fuera las coletillas bajo cada título; la llegada ya no repite «de qué va» encima de la galerada; la paja no repite lo corregido ni lo dicho; «Desde la última vez» solo sale si hay cambios.
- **Menos monoespaciada.** Las explicaciones van en Newsreader gris (`.linea`); la mono queda para datos.
- **La primera pantalla enseña la marca.** Sin proyectos sale el lema, y el primer ejemplo se ve en miniatura de galerada con su tachado y su cifra.
- **Llegada.** Galerada y leyenda en una columna; la nota del corrector y la glosa al margen. «also» marca lo que el mensaje no contaba.
- **Cartel.** Esquinas de cita por afirmación aunque cruce líneas, aire entre dichos, lema «Corrige el mensaje, no a quien lo mandó.», sin botón Cerrar repetido.
- **Avisos.** Se cierran solos (4 s, 8 s si tienen deshacer), no tapan el pie y no pasan de una pantalla a otra.
- **Sin invitación o sin cupo.** Pantallas reescritas con salida que no gasta (guardar como nota, abrir uno ya separado).
- **Editor y repaso.** Los problemas del revisor se reescriben en castellano llano; el repaso tapa la cifra con un hueco en vez de enseñarla.
- **Recuentos (arreglo 3).** La entradilla y el pie de la sala cuentan lo mismo que el resto; un autor con `quien` vacío no cuenta como voz con nombre. «sin confirmar» entra en `FIRME` con el peso de «una fuente», que queda como sinónimo.
- **Móvil.** Los hover solo con ratón; la barra de secciones del proyecto se desvanece al borde para que se vea que sigue.

**Prueba.** Cambian las comparaciones de textos («Preguntas de hoy: 3 de 5», «preguntado lo tuyo», «otra pregunta en marcha», «1 relación tuya») y el titular de prueba deja de llevar el 4 (ver abajo). La captura de Conexiones se hace al final, desde el ejemplo.

**Para otros**
- **Motor:** los textos de `opciones.hace` y los avisos de `componer.comprueba` (ids H, fechas ISO, «La cifra 4» sin unidad) se arreglan hoy en la app con expresiones regulares; deberían salir bien del motor. La cifra negada (arreglo 4) es del motor. Falta el campo `pregunta` de cada hecho para el repaso (la app ya lo usa si llega).
- **Láminas:** la página sintética (B9) vive en `app/laminas/index.html`; no sale en las capturas de la app, pero no la he tocado.
- **Vistas:** en móvil, Conexiones abre con un zoom que corta piezas.
- **Repaso:** la ficha y la pregunta enseñan el mismo enunciado tapado; se puede quitar uno.

**Última vuelta corta (05-12, tras la segunda pasada de `REVISION-FASE3.md`; `sw.js` a `andalso-v54`)**
- **Rojo B, las cifras.** Un solo formateador al pintar (`duro` y `rangoTxt` en `app.js`): el intervalo va «89–103 €», con raya corta sin espacios y espacio duro antes de la unidad, y entero en un `.nw` (no se parte ni «89-» ni «103 €/mes»). Pasa por él todo lo que se pinta: la nota del corrector, la glosa, las fichas, el grano, los avisos y el lienzo del cartel. Fuera los espacios finos de la corrección sobre el tachado. Una fecha ISO no se toma por intervalo.
- **La raya a tamaño cartel** (🟠 3): en `.cifra` y en el lienzo se dibuja como filete a media altura de las cifras; en Gloock grande ya no se lee «89 103 €».
- **Repaso y «Ponte a prueba»** usan la pregunta del hecho (`cliente.pregunta`: `h.pregunta` o, en lo guardado antes, `separar.preguntaDe`); sin pregunta, el enunciado con la cifra tapada, como antes. «¿Cuándo…?» se contesta con la fecha.
- **Distractores de la misma unidad** (🟠 4): primero la cifra que te llegó y no era (el 4 %), luego las del proyecto más cercanas; sin dos, no hay pregunta (en el proyecto corto de la prueba quedan 2). La mala, solo tachada (el fondo al 58 % caía en la línea base y parecía subrayado).
- **Fuera de la app lo que ya da el motor:** «La cifra N», «párrafo N de…», «Hay preguntas abiertas…» y la regla de «la guarda avisa». Se quedan, porque el motor aún los escribe: los ids H y las fechas ISO de `comprueba` (a propósito, para `redacta`) y los textos de `opciones.hace` («la guarda comprueba», «El borrador con IA», «Ese día se mira solo este hecho», «sin IA»). **Pendiente en `motor/opciones.js`.**
- **Pulido:** «Para informarte · Pasar a estudiar» con su aire; «6 preguntas con tus hechos…» en Newsreader gris; el pie dice «lo dicho, con quien lo dice»; el aviso lleva sombra para leerse como capa encima.
- **Sin tocar** (otro encargo): Causa y efecto con «una fuente», el 3,314 % repetido en los paneles y Conexiones en el móvil.
- Pruebas: `app.js` 105 bien, `vistas.js` 116 bien. Capturas de `capturas/app/` rehechas.
