Estado: terminado lo prioritario (05-12, 15:00 UTC). El recorrido del euríbor funciona de punta a punta en escritorio y en móvil, con buen aspecto. También funcionan el plan en días (con la lámina), el modo estudio y las rutas del motor en el servidor, simuladas. La prueba da 105 bien y 0 mal. Falta lo que dice el § 5.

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
