# Pasada 3 del escenario: crítica del director creativo

Estado: terminado (06-12-2026). Solo crítica: no se ha tocado código.

## Cómo lo he probado

App en marcha en `http://localhost:8773/mesa/escenario/`, con `api.andalso.news` bloqueado (404) y Wikipedia simulada, en escritorio 1440x900 y en móvil 390x844 táctil. He recorrido:
- la primera visita;
- tirar de un hilo y recargar;
- «Repásalas», cuatro veces;
- el perfil: Bachillerato, Universidad con «Derecho» y Curiosidad;
- los nueve ejemplos;
- la semilla sin cuenta, con su resumen de Wikipedia.

También he revisado las capturas `30–57` de `docs/presentacion/capturas/escenario/`.

## Veredicto

**7 de 7.** Por primera vez lo enseñaría.

En esta pasada se ha llegado por tres razones:
- la cadena de causa y efecto del 98, las posturas con ejes y la línea de la Constitución se ven espectaculares de verdad;
- tocar «Derecho» cambia hilos con sentido («Si no fuéramos libres, ¿tendría sentido castigar?»; «¿Qué ley tenían los cristianos de Estambul al día siguiente de la caída?»);
- al volver hay algo honesto que hacer: «La última vez tiraste de… ¿Te acuerdas? Repásalas (3 huecos)».

Hay un «sí» que depende de un fallo intermitente (el 7) y otro con un riesgo de plantilla (el 5). Los dos hay que cerrarlos **antes** de que lo vea el fundador.

## Las siete preguntas

**1. ¿Se entiende en 5 segundos? Sí.**
Lema, ejemplo vivo que se transforma, perfil en una línea y campo de traer. Nada sobra en el arranque.

**2. ¿Nace algo que se mira, se toca y da ganas de tirar del hilo? Sí.**
- Lo que tiras crece a la vista: la pregunta es un nodo y las ideas llegan con «nuevo», sin alejar la cámara.
- El aviso nombra el hilo que tocaste.
- Sin cuenta, nace la semilla con la primera frase de Wikipedia y su fuente, y «Se parece a Constantinopla, 1453 →».
- «el guernica» ya abre su ejemplo.

**3. ¿Opciones personales y no genéricas? Sí.**
- Los tres botones cambian algo: Universidad pide qué estudias, Curiosidad trae el asombro y Bachillerato ya no supone el curso.
- Con «Derecho», los hilos de Constantinopla, el libre albedrío y el Guernica están muy bien.

**4. ¿Esquema tuyo, espectacular y mejor que un chat? Sí.**
- La cadena del 98 (explicaciones → lo que pasó → la pregunta), las posturas sobre dos ejes y la línea densa de la Constitución ya no las da ningún chat.
- La pregunta que haces queda en el esquema como nodo, también en la línea del tiempo.

**5. ¿Distinto, sin parecer hecho con IA? Sí, con un riesgo.**
- La forma es propia.
- El riesgo son los hilos de plantilla con rótulos entrecomillados en los ejemplos nuevos. Es justo lo que el fundador detecta como «hecho con IA»; lo detallo abajo.

**6. ¿Funciona con cualquier cosa? Sí.**
- Nueve ejemplos, cada uno en su forma.
- En las capturas del visor, actores, mapa, campo, constelación y causa.
- El centro sigue al tipo.
- Matiz: con la API bloqueada no he podido ver un tema nuevo con IA real abriendo en su forma. Conviene comprobarlo con dos o tres llamadas del carril de evaluación (por ejemplo «¿Por qué importa Taiwán?» y «Un finde en Lisboa»).

**7. ¿Apetece dejarla abierta y volver? Sí, si se arregla un fallo.**
- «La última vez tiraste de… ¿Te acuerdas? Repásalas (3 huecos) · O sigue: …» es la razón de volver que queríamos, sin rachas.
- Pero **es intermitente**. En tres de mis cuatro tandas abrió el repaso bueno («Repasa: 0 de 3», con las tres ideas nuevas). En una abrió la prueba entera con las piezas viejas («0 de 6»: Los cañones de Urbano, Cómo murió Constantino XI…), y lo mismo sale en la captura oficial `45-repasalas-escritorio.png`.
- Una promesa que a veces se incumple delante del fundador vale menos que no hacerla.

## Lo que pulía antes de enseñárselo (por orden)

**1. «Repásalas» tiene que abrir siempre los 3 huecos de lo último.**
- El fallo, reproducido: tirar del primer hilo de Constantinopla, esperar unos 5 s, recargar y pulsar «Repásalas». Una de cada cuatro veces, y en la captura 45, sale «0 de 6» con la prueba general.
- Huele a carrera: o el botón arranca «Ponte a prueba» antes de que se lean los ids nuevos, o el visor se repinta después y se queda con el modo general.
- Dónde: el botón de `#sub` en `mesa/escenario/app.js` y el arranque de la prueba con filtro.
- Rehacer la captura 45 cuando esté.

**2. Fuera los hilos de plantilla en los ejemplos.**
- Ejemplos de lo que sale hoy:
  - en el 98: «¿Qué cuenta la prensa de aquí, también que no cuenten los demás?» (gramática rota) y «¿Podrías defender «La prensa de aquí, también» cinco minutos sin creértelo?»;
  - en la Constitución: «¿Aguanta «La Ley para la Reforma Política» un contrainterrogatorio?»;
  - en el Guernica: «¿Dónde se nota hoy el Guernica en París?»;
  - en Alejandría: «¿Por qué se sigue creyendo «Leyenda: los libros de Amr»?»;
  - en Roma y Bizancio: «¿Qué cuenta «Comprar la paz» que no cuenten los demás?».
- Son justo los ejemplos del temario, los que abrirá quien estudia.
- Para los nueve ejemplos, que son el escaparate:
  - escribir a mano cuatro hilos por ejemplo, más su variante por perfil (Bachillerato, Derecho y similares, Curiosidad, España);
  - o, como mínimo, que `revisa` en `motor/hilos.js` tire todo hilo que meta entre comillas el título de una pieza, o que no lleve verbo, cuando haya alternativa grabada.
- Los que ya están escritos a mano («¿Qué ley tenían los cristianos de Estambul al día siguiente de la caída?») demuestran que la diferencia se nota.

**3. La semilla, con el ancho de un centro.**
- El centro de la semilla sale en una columna de 100–120 px. En el móvil queda una palabra por línea: «La toma / de / Granada / en 1492» (captura 49). Debe tener el mismo ancho que el centro de los ejemplos.
- En escritorio asoma por detrás de la tarjeta «Para que crezca, entra» el texto «Visto como línea del tiempo, porque esto va de fechas…»: hay que ocultarlo mientras esté la tarjeta.

**4. Bordes y cortes.**
- En la línea de la Constitución, los rótulos se cortan por la izquierda («Franco», «De Arias a Suárez»).
- La de Alejandría sigue en una franja fina con medio pantallazo vacío.
- En el móvil, el hilo visible se corta («¿Podrías defender «La prensa c…»).
- «con tu cuenta» se repite en cada hilo: bastaría decirlo una vez en la cabecera de la franja.

**5. Un recorrido de 90 segundos para la presentación.**
El fundador juzgará lo que vea primero. Propongo este orden:

| Paso | Qué se enseña | Qué demuestra |
|---|---|---|
| 1 | Primera visita: Constantinopla nace y se hace línea | Pregunta 1 |
| 2 | Tirar de «¿Quién defendía las murallas…?» | Crece a la vista |
| 3 | «Universidad» y «Derecho»: los hilos cambian | Personal |
| 4 | El libre albedrío en sus dos ejes | Espectacular |
| 5 | El 98 en cadena | Temario |
| 6 | Pegar «La toma de Granada en 1492»: semilla con Wikipedia y «Se parece a Constantinopla» | Traer con un gesto |
| 7 | Recargar: «¿Te acuerdas? Repásalas» | Volver |

Así cada una de las siete preguntas se responde en pantalla, una detrás de otra.

## Capturas de esta revisión

En el scratchpad de la sesión, carpeta `cap3`, no en el repositorio:
- `m-a`: tirar del hilo, volver, el repaso fallido y la semilla;
- `repaso2`: el repaso bueno;
- `m-b`: los ejemplos;
- `m-mov`: el móvil.
