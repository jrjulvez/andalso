# Experimentos: probar barato antes de construir

Cada idea se prueba primero con la maqueta y con personas, y después con lo mínimo en la app y los **contadores anónimos del Worker**: `POST /e` con un evento de la lista `EVENTOS`, que suma un contador por día, sin datos de nadie.

Hoy ya se cuentan `abre`, `pieza`, `pregunta`, `compartida`, `enlace_abierto`, `receptor_crea` y `vuelta7`, entre otros. Los eventos nuevos que propongo abajo los tiene que añadir tecnología a `EVENTOS`, en `proxy/worker.js`. Yo no toco esa carpeta.

**Coste de todo lo de abajo: 0 €**, salvo donde se indica. Lo que cueste pasa por finanzas.

**Reglas de las pruebas con personas**
- 5 personas por prueba: 3 del segmento «informarse» y 2 del de «estudiar».
- Nunca son personas a las que se nombre en ningún documento. Se apuntan como P1…P5.
- Sesión de 20 minutos, en persona o por videollamada, con la maqueta abierta.
- Se les pide que piensen en voz alta y no se les ayuda.

---

## E1 · Déjate una pregunta
**Maqueta:** `creativo/prototipos/pregunta/index.html` (estados `#salir`, `#manana`, `#respondida`).

### Fase A: 5 personas con la maqueta (1 tarde)
- **Guion.**
  1. «Llevas un rato con este tema y te vas.» Se enseña `#salir`.
  2. Se pregunta: «¿Qué harías?».
  3. Luego `#manana`: «Es el día siguiente y abres and also. ¿Qué te dice esta portada? ¿Qué harías primero?».
- **Qué se observa.**
  - ¿Eligen una pregunta o escriben la suya?
  - ¿Lo viven como deberes («me está poniendo tareas») o como ayuda («me acuerdo de por dónde iba»)?
  - Al ver su pregunta en grande, ¿qué cara ponen?
- **Se da por buena si** al menos 4 de 5 dejan una pregunta sin dudar y al menos 3 de 5 dicen espontáneamente algo como «me apetece saberlo».
- **Se descarta o se rehace si** 2 o más usan la palabra deberes, culpa o agobio.

### Fase B: en la app real, mínimo viable (2–3 días de trabajo, cuando el fundador lo apruebe)
- **Qué se construye.**
  - La franja al salir de un tema con cambios.
  - Guardar `t.pendiente = {q, fecha}`.
  - En la portada, si hay una pendiente, ponerla como titular.
  - Sin novedades del servidor ni coincidencia con recortes (eso, después).
- **Contadores nuevos.** `deja_pregunta` (se deja), `pregunta_pendiente_vista` (aparece en portada) y `pregunta_pendiente_hecha` (se pregunta desde ahí).
- **Comparación.**
  - Las primeras 2 semanas, la franja se muestra a la mitad de los temas, según si su id es par o impar. Es determinista y no necesita identificar a nadie.
  - Se compara `vuelta7` y las preguntas por sesión entre los dos grupos. Para eso, el evento se cuenta con el sufijo `_a` o `_b`.
- **Se espera que** al menos el 30 % de las salidas con cambios dejen pregunta, al menos el 40 % de las pendientes vistas se pregunten, y que `vuelta7` del grupo con franja supere en 10 puntos o más al otro.
- **Se descarta si** menos del 15 % deja pregunta tras 2 semanas, o si `vuelta7` no se mueve.
- **Riesgo y vigilancia.** Que la franja moleste. Hay que contar `deja_pregunta_no` («Ahora no»). Si supera el 80 %, se cambia a un enlace discreto «Déjate una pregunta» al pie del tema.

---

## E2 · Tu primera respuesta ya es tu tema
**Maqueta:** `creativo/prototipos/primer-minuto/index.html` (`#inicio`, `#pensando`, `#tema`, `#guardar`).

### Fase A: prueba de 5 segundos y de primer minuto (1 tarde)
- **Prueba de 5 segundos.**
  - Se enseña `#inicio` durante 5 segundos a 5 personas que no conocen and also, y se quita.
  - Se pregunta: «¿Qué es esto? ¿Qué harías?».
  - Lo mismo con la portada actual de la app («Lienzo infinito», captura de escritorio) a otras 5.
- **Primer minuto.**
  - Las personas recorren `#pensando` y `#tema`.
  - Se pregunta: «¿De quién es esto?» y «¿Qué harías ahora?».
- **Se da por buena si**
  - En 5 segundos, al menos 4 de 5 entienden que pueden preguntar ya, frente a lo que se entienda con la portada actual.
  - En `#tema`, al menos 4 de 5 tocan un «Preguntar» de los apartados vacíos sin que se les diga.
- **Señal de alarma.** Si en `#guardar` 3 o más pulsan «Ahora no», el muro está mal colocado: probar a pedir la cuenta al salir, no en la segunda pregunta.

### Fase B: en la app real (requiere el «sí» de finanzas)
- **Base que ya existe.** El Worker tiene una ruta pública con límite, `/r/<id>`, para que quien recibe un enlace pregunte sin cuenta (evento `receptor_pregunta`). La primera pregunta anónima es un caso parecido: una ruta con tope global diario, modelo Haiku y una sola pregunta por navegador.
- **Coste a validar.** Con un tope de 200 preguntas anónimas al día y unos 0,01 USD por pregunta con Haiku y búsqueda, serían unos 60 USD al mes en el peor caso. Hay que bajarlo con un tope de 50 al día en la prueba, unos 15 USD al mes. **Pasa por finanzas antes de nada.**
- **Contadores nuevos.** `anon_pregunta`, `anon_pieza` (la respuesta queda como pieza), `anon_segunda` (pulsa otra pregunta), `anon_alta` (crea cuenta desde la franja). Ya existen `alta` y `vuelta7`.
- **Comparación.** Semana con primera pregunta anónima frente a semana sin ella, con el mismo canal de entrada (mismo enlace en redes). La métrica es altas por cada 100 visitas nuevas.
- **Se espera que** al menos el 40 % de las visitas nuevas pregunten, al menos el 50 % de esas toquen una segunda pregunta y las altas por cada 100 visitas se doblen.
- **Se descarta si** las altas no suben, aunque suban las preguntas: entonces sería coste sin enganche.

---

## E3 · La extensión sabe de tus temas
**Maqueta:** `creativo/prototipos/extension/index.html` (`#icono`, `#aviso`, `#llevado`, `#ajustes`; en el móvil, la hoja al compartir).

### Fase A: «Mago de Oz» con 5 personas que ya usan la extensión (1 semana, 0 €)
- **Cómo se hace.**
  - Cada persona abre 10 noticias que elige ella.
  - Cuando una encaja con uno de sus temas (lo decide en directo quien observa, a mano), se le enseña la maqueta del aviso con su tema y su apartado escritos al momento.
  - Así se prueba si **el momento** engancha antes de escribir el código de coincidencia.
- **Qué se observa.** ¿Llevan el recorte? ¿Les parece útil o intrusivo? ¿Qué modo eligen en `#ajustes`?
- **Se da por buena si** al menos 3 de 5 llevan el recorte en el primer aviso y nadie elige «No me digas nada».

### Fase B: coincidencia local en la extensión (3–4 días de trabajo)
- **Qué se construye.**
  - `puente.js` guarda en `chrome.storage` las palabras clave de cada tema: título, apartados y términos de las piezas, sin palabras vacías.
  - `seleccion.js`, que ya corre en todas las webs (`<all_urls>`), compara el título, `og:description` y el h1 con un umbral alto.
  - Por defecto solo cambia el icono (`chrome.action.setBadgeText`). La nota visible es opcional.
  - **No hacen falta permisos nuevos, ni red, ni IA.**
- **Precisión antes que alcance.**
  - Se prueba primero sin mostrar nada al usuario: solo se cuentan `conecta_detectado` y, si el usuario guarda esa página por su cuenta, `conecta_acierto`.
  - Si los aciertos no llegan al 50 % de lo detectado, se sube el umbral antes de enseñar nada.
- **Contadores nuevos.** `conecta_detectado`, `conecta_aviso`, `conecta_llevar` y `conecta_aqui_no`. Se envían desde la extensión a `/e`. Hay que permitir ese origen solo para `/e`, cosa que decide tecnología.
- **Se espera que** al menos el 25 % de los avisos acaben en «Llevar», que la proporción de recortes colocados en 48 horas suba 20 puntos y que «Aquí no» se quede por debajo del 10 % de los avisos.
- **Se descarta o se baja a solo icono si** «Aquí no» supera el 20 %, o si alguien dice que se siente vigilado. En ese caso se refuerza el texto de privacidad y se prueba de nuevo.
- **Riesgo para la marca.** Que parezca vigilancia. La frase «Lo he visto aquí, en tu navegador. No sale de él» tiene que ser verdad literal, y se audita con tecnología.

---

## Calendario propuesto
| Semana | E1 | E2 | E3 |
|---|---|---|---|
| 1 | Fase A (maqueta, 5 personas) | Fase A (5 segundos, 10 personas) | Fase A empieza (Mago de Oz) |
| 2 | Fase B construida en una rama | Coste a finanzas | Fase A termina |
| 3–4 | Fase B en marcha, grupos par e impar | Fase B si hay «sí» | Fase B en modo silencioso (solo contar) |
| 5 | Resultados | Resultados | Aviso visible si la precisión pasa del 50 % |

## Resultados
*(Se rellena según se hagan las pruebas.)*

| Experimento | Fecha | Resultado | Decisión |
|---|---|---|---|
| E1 · A | — | — | — |
| E2 · A | — | — | — |
| E3 · A | — | — | — |
