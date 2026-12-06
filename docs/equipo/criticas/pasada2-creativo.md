# Pasada 2 del escenario: crítica del director creativo

Estado: terminado (06-12-2026). Solo crítica: no se ha tocado código.

## Cómo lo he probado

App en marcha en `http://localhost:8772/mesa/escenario/`, con `api.andalso.news` bloqueado (404), en escritorio 1440x900 y en móvil 390x844 táctil. He recorrido:
- la primera visita, en fotogramas;
- tirar de un hilo;
- los tres botones del perfil y «Vivo en»;
- los seis ejemplos;
- traer algo nuevo sin cuenta («La Paz de Westfalia de 1648») y algo que coincide con un ejemplo («el guernica»);
- recargar la página.

También he revisado las capturas `docs/presentacion/capturas/escenario/30–44` y `capturas/esquema/` (actores, mapa de viaje, campo, constelación, causa e hilo unido).

## Veredicto

De **2 de 7 a 5 de 7**. El salto es real:
- nace como esquema y se transforma en su forma;
- el libre albedrío con ejes es la primera pantalla que da ganas de enseñar;
- ya no hay muro;
- el móvil por fin es un esquema y no una lista.

Faltan dos «sí»: el 4 (espectacular de verdad en todas las formas) y el 7 (volver). Y hay tres detalles que restan confianza:
1. Tiras de un hilo y el rótulo nombra otro.
2. «Te dejaste a medias» señala lo que ya hiciste.
3. Dos de los tres botones del perfil no cambian nada.

## Las siete preguntas

**1. ¿Se entiende en 5 segundos? Sí (antes: sí, por poco).**
- Desaparecen el «Comprobando…», la miniatura de alambre y el salto del titular.
- Hay un anillo limpio que a los 2 segundos se convierte en la línea del asedio.
- El perfil en una línea («¿Tú? Bachillerato · Universidad · Curiosidad · Vivo en») explica, sin decirlo, que esto es para ti.

**2. Pegas algo: ¿nace algo que se mira, se toca y da ganas de tirar del hilo? Sí (antes: no).**
- Al tirar de un hilo, la cámara ya no se aleja: aparecen piezas con «nuevo» y un aviso de «+3 de tu pregunta».
- Sin cuenta, nace la semilla con sus lados y la invitación «Para que crezca, entra», sin borrar nada.
- Reservas:
  - la semilla son cinco rótulos grises sin nada que tocar;
  - «el guernica» no abre el ejemplo del Guernica: crea una semilla, y encima tipo «pregunta»;
  - toqué «¿Quién defendía las murallas…?» y la app dice «Ha crecido con "¿Había catalanes y aragoneses…?"». El hilo que tocas y el que crece no coinciden.

**3. ¿Opciones personales y no genéricas? Sí, por los pelos (antes: no).**
- Sin perfil ya no se supone nada: los hilos salen del esquema («Te falta quién estaba dentro…»), que no es genérico.
- «Vivo en España» trae los hilos de España, y «Bachillerato» añade uno.
- Pero «Universidad» y «Curiosidad» dejan los tres hilos idénticos a no decir nada: tocas y no pasa nada.
- «Bachillerato» escribe «Estudias 2.º de Bachillerato», y eso vuelve a suponer.
- «Se cruza con tu tema» no se ve nunca en los ejemplos.

**4. ¿Esquema tuyo, espectacular y mejor que un chat? No (antes: no, pero mucho más cerca).**
- Mejor que un chat sí, de sobra. Y lo espectacular ya existe:
  - las posturas con dos ejes (libre albedrío, IA);
  - los actores de Taiwán;
  - el campo de la final.
- Lo que sigue sin serlo:
  - Las líneas del tiempo de escritorio (Constantinopla, Alejandría, Guernica) ocupan una franja de 200 px y dejan vacíos dos tercios de la pantalla.
  - Al pasar del anillo a la línea se pierde lo que el anillo enseñaba: de dónde viene, quién lo cuenta, lo que no se sabe.
  - La causa y efecto de Roma y Bizancio son tres listas, no la comparación cara a cara que pide su `visualizacion`.
  - En la línea del tiempo, que es la forma en que abre Constantinopla, la pregunta que hiciste no aparece como nodo. El esquema no guarda tu recorrido justo donde más se mira.

**5. ¿Distinto, sin parecer hecho con IA? Sí (igual).**
- Las formas propias (ejes con polos en cursiva, campo, espina en el móvil) lo alejan del «grafo de Obsidian» que temía.
- Los rótulos en minúscula de la barra de vistas le quitan aire de panel de control.

**6. ¿Funciona con cualquier cosa? Sí (antes: no).**
- Cada ejemplo abre en su forma.
- En las capturas del visor salen actores, mapa de viaje, campo, constelación y causa.
- El centro sigue al tipo: ya no pone «Es así» en Descartes ni en el cielo.
- Pegas:
  - en «Ponte a prueba» del móvil sigue saliendo «ES ASÍ» en el centro (captura 35);
  - el mapa de Oporto, sin teselas, es un ovillo de nombres pequeños.

**7. ¿Apetece dejarla abierta y volver? No (antes: no).**
- Ya se guarda lo hecho en un ejemplo: buen trabajo.
- Pero al volver pone «Te dejaste a medias: "¿Había catalanes…?"», que es justo lo que ya terminaste, no lo que te queda. Y no hay nada que no hubiera ayer.
- Para quien estudia, la razón honesta de volver es comprobar que se acuerda. Eso ya está construido («Ponte a prueba») y no se usa al volver.

## Cinco cambios, por orden (los que más acercan al 7 de 7)

**1. Al volver, un repaso de lo que hiciste crecer (pregunta 7).**
- Qué hacer:
  - cambiar la línea por: «La última vez tiraste de "¿Qué tiene que ver con 1492?" y añadiste 3 ideas. ¿Te acuerdas? · Repásalas (3 huecos) · O sigue: "¿La Edad Media acaba en 1453 o en 1492?"»;
  - «Repásalas» abre «Ponte a prueba» solo con las piezas que nacieron en tu última visita, que ya se marcan como nuevas;
  - «O sigue» tira del siguiente hilo que no has abierto.
  - Sin rachas ni contadores.
- Dónde:
  - la línea de `#sub`, en `mesa/escenario/app.js`, hacia la línea 832 (`t.medias`);
  - `pintaEspera`;
  - «Ponte a prueba», con un filtro de ids.
- Por qué:
  - es una razón de estudiante, no de tragaperras, para volver mañana: la recuperación espaciada es lo que de verdad fija lo aprendido;
  - arregla de paso el texto, que hoy dice lo contrario de lo que pasa.

**2. Que se vea tu pregunta en todas las formas, y la que tocaste (preguntas 2 y 4).**
- Qué hacer:
  - el aviso y el subtítulo dicen el hilo que tocaste, no el texto grabado que lo hace crecer; si no coinciden, se cambia el texto del hilo por el grabado, nunca al revés;
  - en la línea del tiempo, la pregunta va como una llave encima de las piezas nuevas;
  - en posturas, un anillo punteado con la pregunta;
  - el halo de «nuevo», más visible: verde, de 6 segundos y con un pulso, no solo la palabrita.
- Dónde:
  - en `app.js`, la coreografía de las opciones grabadas y `t.medias`;
  - en el visor, `enfoca(ids)` y el nodo-pregunta, que hoy solo pinta el anillo.
- Por qué: el anillo ya lo hace precioso (captura `esquema/escritorio-6-hilo-unido.png`), pero Constantinopla abre en la línea, donde no se ve. «Crece delante de ti» tiene que verse en la forma que miras.

**3. Las líneas del tiempo y la causa, a toda la pantalla en escritorio (pregunta 4).**
- El visor ya arregla el móvil; esto es el escritorio.
- En la línea del tiempo:
  - carriles horizontales por papel (De dónde viene, Lo que provocó, Quién lo cuenta, Lo que no se sabe), con los colores que ya tienen, para no perder lo que el anillo enseñaba;
  - un encuadre inicial en el tramo denso (abril–junio de 1453), con los 1037 años como miniatura arriba;
  - las piezas sin fecha, en su carril y no en un cajón aparte.
- En Roma y Bizancio: dos columnas cara a cara, Occidente frente a Oriente, con el mismo factor a la misma altura, como pide su `visualizacion`.
- Dónde: los trazados de tiempo y causa en `mesa/escenario/esquema/esquema.js`.
- Por qué: con las posturas ya se ve que, cuando la forma dice algo, la pantalla impresiona. Tres de los seis ejemplos abren hoy en una línea que usa un tercio del alto.

**4. Una semilla con algo dentro, sin gastar (pregunta 2).**
- Qué hacer, sin cuenta:
  - el centro de la semilla se llena con la primera frase del resumen de Wikipedia en castellano, con su fecha y la fuente; es gratis, sin IA y sin clave (búsqueda con `opensearch` y después `rest_v1/page/summary`, que admiten peticiones desde el navegador);
  - debajo, «Se parece a: Constantinopla, 1453 →» cuando la época o las palabras se acercan a un ejemplo;
  - arreglar que «el guernica» y variantes (sin artículos, en minúsculas, con o sin tildes) abran el ejemplo.
- Dónde: `empieza()` y el camino de la semilla en `app.js`, filtrando con `urlSegura`.
- Antes de hacerlo, consultar con tecnología: se manda lo que escribe la persona a Wikipedia. No hay rastreo, pero es un tercero.
- Por qué: el primer gesto propio tiene que dar algo que se lea. Cinco rótulos grises no enganchan, y una frase verdadera con su fuente sí, y además deja con ganas de «que crezca».

**5. Que los tres botones del perfil cambien algo a la vista (pregunta 3).**
- Qué hacer:
  - «Universidad» abre un campo de una línea, «¿qué estudias?»; con «Derecho» sale «Si no fuéramos libres, ¿tendría sentido castigar?», que ya está entre las opciones del libre albedrío;
  - «Curiosidad» trae el hilo de asombro que ya hace el motor;
  - «Bachillerato» deja de suponer el curso («Si estudias Bachillerato…»);
  - al tocar un botón, los hilos que cambian brillan medio segundo, para que se note el efecto.
- Dónde: `motor/hilos.js` (el perfil y la cuarta opción de cada ejemplo, que hoy no se usa) y la línea del perfil en `app.js`.
- Por qué: «le digo quién soy y cambia» es la prueba de que lo personal es de verdad. Hoy, dos de tres botones no hacen nada.

## Capturas de esta revisión

En el scratchpad de la sesión, carpeta `cap2`, no en el repositorio:
- `m-inicio`: la primera visita;
- `m-hilo`: tirar de un hilo;
- `m-ejemplos`: los ejemplos en su forma;
- `m-movil`: el móvil;
- `m-esquema`: las formas del visor;
- `esc-40-traer-3000`: la semilla sin cuenta.
