# Pasada 1 del escenario: crítica del director creativo

Estado: terminado (06-12-2026). Solo crítica: no se ha tocado código.

Probado en `http://localhost:8771/mesa/escenario/`, con `api.andalso.news` bloqueado (404), en escritorio 1440x900 y en móvil 390x844 táctil:
- primera visita (fotogramas cada medio segundo);
- tocar ideas y tirar de hilos;
- las cinco vistas de «Tu esquema, visto como» y «Ponte a prueba»;
- los seis ejemplos;
- «Traer» sin cuenta;
- un perfil cambiado (Buenos Aires · Derecho).

También he revisado los siete casos con IA real (`docs/bucle/escenario/*-ver.png`) y las capturas 20–23.

## Veredicto en una línea

Por fin hay un objeto y no un texto: el esquema en anillo es elegante, se toca y la ficha de cada pieza es buena. Pero **todo tema se ve igual**, **lo que crece no se ve crecer**, y el primer gesto de quien llega acaba en un formulario. Hoy son 2 «sí» de 7, así que, con la regla del CONCEPTO, **no se enseña todavía**. Los cinco «no» se arreglan con lo que ya está construido.

## Las siete preguntas

**1. ¿Se entiende en 5 segundos que aquí se trae algo y crece? Sí, por poco.**
- Lo que funciona:
  - «Trae algo que te interese y míralo crecer», con un ejemplo vivo y el campo de traer protagonista, se entiende.
- Lo que resta:
  - en el primer segundo se lee «Comprobando…» bajo la frase, un eco del verificador rechazado;
  - hacia el segundo 2 el esquema aparece como un alambre diminuto e ilegible, que parece un fallo;
  - en el segundo 3 el titular salta de héroe a cabecera, como si cambiara de app;
  - en móvil, el lema y el pie se comen la mitad de la pantalla.

**2. Pegas un hecho o una pregunta: ¿nace algo que se mira, se toca y da ganas de tirar del hilo? No.**
- El primer gesto de alguien nuevo, escribir y pulsar «Traer», abre un formulario de correo y contraseña. Es el momento más importante de la app y lo resolvemos con un muro.
- En los ejemplos, tirar de un hilo sí añade piezas, pero:
  - la cámara se aleja hasta que todo es ilegible y luego vuelve;
  - las piezas nuevas no se distinguen de las de antes;
  - la pregunta que has hecho desaparece.

  Crece, pero no se ve crecer.

**3. ¿Las opciones son personales y no genéricas? No.**
- En los ejemplos, los hilos son fijos y llevan rótulos como «Pensado para ti» o «Tu examen · 2.º de Bachillerato y PAU».
- Con el perfil puesto en Buenos Aires · Derecho, salen los mismos tres hilos con «España · también pasó aquí» y «Tu examen · 2.º de Bachillerato». Además, bajo el perfil sigue poniendo «cuéntanos qué estudias». Eso no es personal: es aparentarlo.
- Con IA real mejora, pero a veces fuerza el gancho con España hasta el absurdo: «¿Cómo llegó *Pienso, luego existo* a la Hispania romana?».

**4. ¿Queda un esquema tuyo, espectacular y mejor que un chat? No.**
- Es mejor que un chat: tiene estructura, fuentes, relaciones con su porqué, vistas que se transforman con animación y «Ponte a prueba» con huecos.
- No es espectacular:
  - los seis ejemplos y los siete casos reales son el mismo anillo de puntos y rótulos;
  - la constelación es una nube sin ejes, con rótulos que se pisan;
  - el mapa de Constantinopla, en mi prueba sin teselas, deja el hecho en una esquina y la mitad de las piezas en una lista de «Sin lugar».
- Tampoco es «tuyo»: en la primera visita no hay nada tuyo dentro.

**5. ¿Se ve distinto a todo, sin parecer hecho con IA? Sí.**
- A favor:
  - el look Noche;
  - los nodos tipográficos sin caja;
  - las vistas que se transforman unas en otras.

  No parece una plantilla.
- Riesgo: puntos y líneas sobre negro recuerdan a la vista de grafo de Obsidian. Además, tantos rótulos en mayúsculas monoespaciadas («LO QUE NO SE SABE») le dan aire de panel de control. La diferencia tiene que venir de la forma (el punto 6), no del color.

**6. ¿Funciona con cualquier cosa? No.**
- Lo que hay dentro sí aguanta cualquier cosa: el cielo azul, el euríbor, la sentencia del TC o Descartes.
- La forma no:
  - todo se pinta como «hecho» o «pregunta» en anillo;
  - «¿Por qué el cielo es azul?» sale como «UN HECHO · 1871 · ES ASÍ», y «Pienso, luego existo» también lleva «ES ASÍ».
- Lo más llamativo: cada ejemplo de `docs/contenido/*.json` ya dice en `visualizacion` qué forma le va (Alejandría, línea larga; libre albedrío, constelación con dos ejes; Roma y Bizancio, causa y efecto en dos columnas; Constantinopla, la ciudad con el asedio), y la app lo ignora: todos abren en «Mapa de ideas». El fundador lo pidió literalmente: «la app se adapta al tema».

**7. ¿Apetece dejarla abierta y volver? No.**
- Lo que hiciste en un ejemplo se pierde al recargar.
- Sin cuenta no puedes traer nada.
- «Te espera» (`pintaEspera`) existe, pero solo para quien ya tiene temas, y quien llega nuevo nunca lo verá.
- No hay ninguna razón amable para volver mañana.

## Qué le falta para que el fundador diga «esto es»

Un momento que cuente la idea sin explicarla:
1. Pegas «Constantinopla cayó en 1453» y nace el anillo.
2. A los dos segundos se despliega en su forma: la línea del asedio, día a día.
3. Tocas «¿Qué tiene que ver con 1492?»: la tarjeta sube, se clava en el esquema como una rama con tu pregunta, y nacen tres luces marcadas como nuevas.
4. Abres el libre albedrío y es otro objeto: un cielo con dos ejes donde Libet, Frankfurt y Strawson están cada uno en su sitio.

Que **cada tema parezca un objeto distinto** y que **se vea lo que acabas de hacer crecer**. Las dos cosas se construyen con piezas que ya existen.

## Siete cambios, por orden (todos de esta noche)

**1. Cada tema se abre en su forma, y nace transformándose.**
- Qué hacer:
  - leer `visualizacion` del contenido (y, en los temas con IA, la forma que devuelve articular, `formaLibre.ver`) y abrir el visor en esa vista;
  - durante 1,5 s se ve el anillo de siempre y luego se transforma, con la animación que ya existe entre vistas.
  - Arranque propuesto de cada ejemplo:

    | Ejemplo | Vista con la que abre |
    |---|---|
    | Alejandría | Línea del tiempo |
    | Libre albedrío | Constelación |
    | ¿Puede una IA entender? | Constelación |
    | Roma y Bizancio | Causa y efecto |
    | Guernica | Línea del tiempo |
    | Constantinopla | Línea del tiempo, hasta que el mapa tenga costa de verdad |
  - En el centro, el sello debe seguir al tipo: en filosofía, «Lo dijo Descartes · 1637», no «Es así»; en ciencia, «Cómo funciona», no «Un hecho · 1871».
- Dónde: `deContenido()` en `mesa/escenario/app.js` (hacia la línea 1151, donde se fija `forma`) y el arranque del visor (`esquema/esquema.js`); los rótulos del centro, hacia la línea 519 de `app.js`.
- Por qué: es la petición literal del fundador y la respuesta a las preguntas 4 y 6. Cuesta poco, porque las vistas y la animación ya están hechas.

**2. Que se vea lo que ha crecido.**
- Qué hacer, al tirar de un hilo:
  - la cámara no se aleja (se queda o se desliza hasta la rama);
  - la tarjeta del hilo sube y se convierte en un nodo-pregunta del esquema, del que cuelgan las piezas nuevas;
  - las piezas nuevas llevan un halo de «nuevo» que se queda hasta que las tocas;
  - aparece un rótulo de 3 segundos: «+3 · de tu pregunta "¿Qué tiene que ver con 1492?"».
- Dónde: la coreografía de las opciones grabadas («tocar una opción grabada», justo después de `deContenido` en `app.js`), el encuadre del visor y una clase `.nuevo` en `index.html`.
- Por qué: «crece delante de ti» es la frase del producto. Ahora crece a escondidas, y el alejamiento intermedio parece un fallo. La pregunta convertida en nodo hace además que el esquema sea tuyo: guarda tu recorrido.

**3. Traer sin muro: primero nace la semilla, y luego se pide entrar.**
- Qué hacer:
  - sin cuenta, al pulsar «Traer», tu frase cae en el centro como semilla;
  - alrededor aparecen sus lados vacíos con nombre (De dónde viene, Lo que provocó, Lo que no se sabe…) como huecos punteados;
  - dentro del esquema, no en un modal, aparece «Para que crezca, entra: 5 al día, gratis»;
  - si la frase coincide con un ejemplo (Constantinopla, Alejandría, Guernica…), se abre el ejemplo crecido, sin pedir nada.
  - El `pendiente` que ya se guarda sigue el hilo después de entrar.
- Dónde: `app.js`, línea 936 (`if (!codigo()) { pendiente = q; return abrePanel(...) }`), con la semilla que ya se dibuja en los borradores.
- Por qué: es la pregunta 2. El primer gesto tiene que dar algo, aunque sea el esqueleto. Coste: 0 €.
- Una prueba gratis sin cuenta costaría créditos, así que, si se quiere, pasa antes por finanzas.

**4. Móvil y los tres primeros segundos.**
- En móvil:
  - «Mapa de ideas» es hoy una lista vertical, justo lo que el CONCEPTO prohíbe («cajas apiladas, listas»);
  - debe abrir en la vista del tema o en la línea del tiempo vertical, que en mi captura es lo mejor que tiene el móvil;
  - el lema debe plegarse a una línea en cuanto tocas algo;
  - los hilos deben ocupar una sola fila más baja.
- En el arranque:
  - sin «Comprobando…»;
  - sin miniatura de alambre: la cámara empieza ya en su encuadre y las piezas nacen en su sitio;
  - el titular, en una sola posición desde el principio.
- Dónde: `@media (max-width:760px)` en `mesa/escenario/index.html`, el arranque del visor y `app.js` (líneas 507 y 519).
- Por qué: preguntas 1 y 5. El móvil es donde se «deja abierta» una app, y el fundador va a probarla en su iPhone.

**5. Hilos honestos, y que cambien delante de ti.**
- Qué hacer:
  - en la primera visita, una línea con tres botones: «¿Tú? Estudio Bachillerato · Estudio en la universidad · Solo curiosidad», más «Vivo en España / fuera»;
  - al tocar uno, los hilos se reordenan y cambian de rótulo al instante, con los cuatro que tiene cada ejemplo (hoy solo se ven tres) y las reglas de `motor/hilos.js`, sin IA;
  - si el perfil no es de Bachillerato en España, no se dice «Tu examen · 2.º de Bachillerato», sino «Para quien estudia Historia en Bachillerato»;
  - al guardar el perfil, quitar «cuéntanos qué estudias»;
  - en `revisa` de `hilos.js`, añadir una regla: el gancho con España debe compartir época con el tema (fuera la Hispania romana para Descartes).
- Dónde: `porqueGrabado` y `tipoOpcion` (`app.js`, líneas 1149–1150), `pintaTu` (líneas 803–804) y `motor/hilos.js`.
- Por qué: pregunta 3. Además, «le digo quién soy y los hilos cambian» es un buen golpe en los primeros 10 segundos, y no cuesta nada.

**6. Constelación con ejes para las preguntas de ideas.**
- Qué hacer:
  - dos ejes con polos rotulados; para el libre albedrío, «Todo está determinado ↔ Hay algo libre» y «Libertad y causas casan ↔ No casan»;
  - cada pieza, colocada por un `eje:[x,y]` entre -1 y 1;
  - en los dos ejemplos (libre albedrío, 14 piezas; IA, 11) se ponen a mano;
  - en los temas con IA, una línea más en el prompt de articular pide esas dos cifras para cada postura.
- Dónde: el trazado de la constelación en `mesa/escenario/esquema/esquema.js`, `docs/contenido/libre-albedrio.json` y `ia-entender.json`, y `motor/articular.js`.
- Por qué: hoy la constelación es una nube que no dice nada. Con ejes, de un vistazo se ve quién está dónde, que es lo que se aprende de un debate. Es la pieza más «espectacular para estudiar» que podemos tener esta noche.

**7. Una razón amable para volver.**
- Qué hacer:
  - guardar lo que haces en un ejemplo: hilos tirados, notas, vista elegida;
  - al volver, abrir donde lo dejaste, con una sola línea arriba: «Te dejaste a medias: "¿Qué tiene que ver con 1492?"»;
  - el mismo «Te espera» (`pintaEspera`), extendido a los ejemplos tocados, no solo a los temas propios.
  - Sin rachas, sin contadores y sin avisos.
- Dónde: la persistencia de los temas `demo` en `aa_escenarios` y `pintaEspera` (hacia la línea 1305 de `app.js`).
- Por qué: pregunta 7. Hoy, al recargar, el ejemplo vuelve a cero y quien llega nuevo no tiene nada que le espere.

## Capturas de esta revisión

En el scratchpad de la sesión, no en el repositorio:
- primera visita: `esc-00-1s`, `esc-02-10s`, `nace-montaje`;
- tirar de un hilo: `crece-montaje`;
- vistas: `esc-vistas` y `morph-montaje`;
- móvil: `mov-montaje`;
- muro de entrada: `esc-40-traer-800`;
- perfil de Buenos Aires: `perfil-ba`.
