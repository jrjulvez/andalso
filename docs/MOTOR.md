# El motor de and also (borrador para decidir, 02-12-2026)

> **Separar el grano de la paja. Con el grano, construir tu noticia: relacionar los hechos e investigarlos. Y entonces, representarlo.** (el fundador)

Sin código ni pantallas nuevas hasta cerrar esto.

## De dónde venimos
- **ERA** (la primera and also, sigue en `/?app=1`, motor en `motor.js`) separaba el grano de la paja y lo hacía bien:
  - Te llegaba algo (un mensaje de un grupo, un titular, un enlace, una captura) o preguntabas por un tema.
  - Lo partía en **afirmaciones copiadas palabra por palabra**.
  - A cada una le ponía **uno de cinco veredictos**: «es así», «a medias», «no es así», «sin fuente», «dicho». Con su porqué y su fuente.
  - Daba el **estado** de lo principal: asentado, confirmado, anunciado, en revisión, en discusión, desmentido, opinión.
  - Sacaba el **«also»**: lo que también es verdad y no se cuenta.
  - Abría **cinco hilos** para seguir investigando.
  - Tenía **reglas que no se rompen**:
    - las valoraciones son «dicho», con nombre;
    - coincidir no es causar;
    - lo abierto no se da por cerrado;
    - nunca personas privadas.
- **Lo que le faltaba a ERA:** cada lectura moría sola. No había memoria ni nada con qué construir, y era lenta (6 búsquedas y respuestas largas).
- **La mesa** añadió construir:
  - temas, piezas y relaciones (explica, contradice, consecuencia, amplía, ejemplo);
  - Tiempo, Conexiones y Causa;
  - Tu noticia.

  Pero lo montó sobre trozos de texto sueltos, no sobre hechos comprobados.
- **Los escenarios** añadieron dibujos sin motor debajo. Por eso no aguantaban.

**Conclusión:** el motor es la separación de ERA, convertida en algo que se guarda, se cruza y se puede construir.

## Las piezas (lo que el motor guarda)
| Pieza | Qué es |
|---|---|
| **Lo que llega** | Un mensaje, un titular, un enlace, una captura, un texto pegado, un recorte del bolsillo o tu pregunta. Se guarda tal cual, con de dónde viene. |
| **Afirmación** | Un trozo literal de lo que llegó, con su veredicto ERA, su porqué y su fuente. **El grano** es lo que se sostiene; **la paja**, lo «dicho» sin respaldo, las valoraciones, el relleno y lo que no es así. La paja no se tira: se ve y se sabe por qué es paja. |
| **Hecho** | Lo comprobado, en limpio y una sola vez aunque lo digan diez medios. Ejemplo: *euríbor, media de noviembre, 3,314 %*. Lleva su estado ERA y todas sus fuentes. Afirmaciones de cosas distintas que te llegan apuntan al mismo hecho. |
| **Relación** | Entre dos hechos: explica, contradice, consecuencia, amplía o ejemplo. Con su porqué y quién la sostiene: una fuente, o tú. La regla de ERA manda: las de and also solo existen si una fuente las establece. |
| **Hilo** | Una investigación que sale de un hecho (contexto, causas, comparación, a quién afecta, qué dicen otros, qué falta por saber) y vuelve con hechos nuevos enganchados al de partida. |
| **Tu noticia** | Los hechos que eliges, en tu orden, con tus relaciones y tu opinión aparte, marcada como tuya. and also redacta solo con esos hechos, y la revisión de ERA impide que el texto diga más que los veredictos. |
| **Tema** | Donde se acumula todo. Cada día vuelve a mirar si algún hecho ha cambiado. |

## Lo que el motor hace (tus verbos)
1. **Separar.** Lo que llega → afirmaciones con veredicto → hechos, fusionados con los que ya existen, y la paja a la vista.
2. **Investigar.** Un hecho → sus hilos → hechos nuevos y sus relaciones. Primero mira lo que ya sabe; solo busca lo que falta.
3. **Relacionar.** Propone relaciones con fuente y guarda las tuyas.
4. **Construir tu noticia.** Componer con hechos → texto con cada frase citada → revisión → publicar en `/n`, que ya funciona.
5. **Representar** (al final). Las vistas son maneras de mirar hechos y relaciones. Se dibujan, no se le piden a la IA:
   - lo que llegó, marcado como en ERA;
   - Tiempo;
   - Conexiones;
   - Causa y efecto;
   - el mapa cuando haya lugares.

## Reglas
- **Las nueve de ERA, sin tocar:**
  1. solo cinco veredictos;
  2. nada inventado;
  3. las valoraciones son «dicho»;
  4. coincidir no es causar;
  5. los motivos se citan con nombre;
  6. nunca personas privadas;
  7. neutralidad;
  8. lo abierto sigue abierto;
  9. no opinamos.
- **Lo aprendido estos días:**
  - comprobar es contar fuentes por hecho, no reescribir textos;
  - para darle la vuelta a algo hacen falta dos fuentes fiables;
  - «en enero» es el enero que viene.

## Cómo sabremos que funciona (antes de dibujar nada)
| Verbo | Prueba (con cosas reales marcadas a mano) |
|---|---|
| Separar | 20 cosas que de verdad llegan: mensajes de grupos, titulares, artículos. ¿Saca las afirmaciones que importan? ¿Acierta el veredicto? ¿Junta lo mismo dicho por varios medios? |
| Investigar | ¿Llega a la fuente original (BOE, INE, el tribunal, el comunicado)? ¿Trae hechos nuevos y no repetidos? |
| Relacionar | ¿Las relaciones que propone se sostienen con su fuente? |
| Construir | ¿Tu noticia dice solo lo que dicen tus hechos, con cada frase citada? |

Además: el tiempo de cada paso y el coste. Hay que arreglar que cada llamada gaste una pregunta del cupo, y que las búsquedas tienen un tope de 1.000 al mes; la memoria y la caché de «Desmonta esto» ayudan.

## Orden de trabajo
| Paso | Qué | Cómo se ve |
|---|---|---|
| M1 | **Separar con memoria** (ERA que guarda): lo que llega → afirmaciones → hechos | Una página de prueba austera: lo que llegó, marcado, y la lista de hechos con su estado |
| M2 | Banco de 20 entradas reales y medición | Un informe corto |
| M3 | Investigar (hilos) y relacionar | Los hechos nuevos colgando del de partida |
| M4 | Construir tu noticia sobre hechos | La pieza con cada frase citada |
| M5 | Representar: Tiempo, Conexiones y Causa sobre los hechos | Las vistas que ya te gustaron, ahora con motor debajo |

**Lo que ya existe** se queda congelado y no se borra:
- los escenarios;
- la página de la fase 1 (`/mesa/claro/`, «¿y esto a mí qué me hace?»), que pasará a ser uno de los hilos;
- la mesa.

## Lo que tienes que decidir tú
1. **¿Es esta la idea?** La frase de arriba, con tus palabras.
2. **¿Empezamos a separar con lo que te llega?** Mensajes, titulares, enlaces. Es donde hay paja de verdad y donde ERA era fuerte. Las preguntas vendrían después, como hilos.
3. **Pásame 10 o 20 cosas reales que te hayan llegado**, tal cual: mensajes de grupos, titulares, enlaces, capturas. Con ellas se monta el banco de pruebas, y el motor se medirá con tu mundo, no con ejemplos míos.

## Estado del paso M1: separar con memoria (02-12-2026)
**Hecho:**
- **`motor/separar.js`.** Lo que llega (texto, enlace o captura) se separa en grano, lo dicho y paja.
  - Usa las nueve reglas de ERA más una sobre fuentes, y los cinco veredictos.
  - El código comprueba tres cosas: que cada trozo esté de verdad en el original, que no haya veredicto comprobado sin enlace y que las valoraciones vayan como «dicho».
- **`motor/memoria.js`.** Guarda los hechos y junta lo mismo dicho en sitios distintos.
  - Si se parecen pero alguna cifra difiere, decide la IA rápida: el mismo, una actualización (el viejo queda superado) o una contradicción (los dos en disputa).
  - Solo compara con lo que llegó antes.
- **`/lee` en el intermediario.** Lee un enlace entero. Funciona cuando se fusione.
- **Página de prueba:** `mesa/separa/`.
- **Banco:** `herramientas/banco/separar.json` y `separar.mjs`, con informes en `docs/banco/`.

**Primera medida** (Sonnet 4.6, hasta 3 búsquedas; 10 entradas de la semilla; antes de los últimos arreglos):

| Medida | Resultado |
|---|---|
| Afirmaciones marcadas que encuentra | 21 de 21 |
| Veredictos aceptables | 20 de 21 (el fallo, leve: puso «a medias» a «la Constitución se aprobó en referéndum el 6-12-1978») |
| Errores graves | 0 |
| Trozos literales · veredictos con fuente | 100 % · 100 % |
| Grano con 2 o más medios | 65 % |
| Tiempo por entrada | 22 s de mediana |
| Coste | 0,72 USD las 10 |

**Vistos en las pruebas y arreglados:**
- el árbitro juntaba hechos distintos que compartían una cifra;
- había hechos que hablaban «del mensaje» en vez del mundo;
- la memoria comparaba hechos de la misma entrada;
- la IA a veces olvida los enlaces (una pasada perdió dos veredictos por eso): ahora son obligatorios en las instrucciones.

**Pendiente:**
- repetir el banco con los arreglos y dos pasadas por entrada, para medir la estabilidad;
- comparar con Haiku (más rápido y barato);
- probar enlaces cuando se fusione `/lee`;
- **las cosas reales del fundador**, que sustituyen a la semilla.

**Límites:**
- Cada separación cuesta 1 llamada, más como mucho 1 de arbitraje.
- La invitación de evaluación tiene 60 llamadas al día; hoy se agotó.
- Hechos de 2026 que el motor da por confirmados con sus fuentes no los puedo comprobar yo por mi cuenta (por ejemplo, una reforma constitucional de 2026). Eso solo lo arregla mirar las fuentes o tu criterio.

### Medición del 03-12-2026 (IA real; informes en `docs/banco/`)
| Medida | Semilla, Sonnet, 2 pasadas (13 entradas, con 2 enlaces y 1 captura) | Tras los arreglos (las 5 que fallaban, 2 pasadas) | Haiku (6 entradas, 1 pasada) |
|---|---|---|---|
| Afirmaciones encontradas | 26 de 27 | 8 de 9 (la que falta es un fallo de la medida, ya corregido) | 13 de 13 |
| Veredicto aceptable | 24 de 26 | 8 de 8 | 13 de 13 |
| Errores graves | 0 en la 1.ª pasada, **2 en la 2.ª** | 0 en las dos | 0 |
| Mismo veredicto en las 2 pasadas | 21 de 26 | 7 de 8 | — |
| Trozos literales | 88 % | 100 % | 100 % |
| Hechos confirmados de verdad (oficial o 2 de referencia) | **10 de 39**; 17 solo con webs menores | 11 de 19 | 6 de 18; 8 solo con webs menores |
| Tiempo por entrada (mediana) | 25 s | 27 s | 18 s |
| Coste por entrada | ~0,075 USD | ~0,09 USD | ~0,02 USD |

**Lo que se ha visto y arreglado:**
- **Los 2 errores graves.** «Confirmado: las pensiones suben un 3,5 %…» salió como «no es así» porque el dato es provisional. Regla 11: provisional no es falso. Lo correcto es «es así», o «a medias» si lo dan por cerrado. «No es así», solo si las fuentes dicen lo contrario. Y nada de ser puntilloso.
- **Enlaces.** La IA sacaba afirmaciones de su búsqueda, no del artículo. Ahora salen de lo que dice el enlace y se localizan en su texto real: «lo que te llegó» es el titular y los párrafos marcados. Se avisa cuando solo se pudo leer el titular (muro de pago).
- **Las fuentes, el punto débil.** El buscador trae muchas webs menores, y pedírselo en las instrucciones no basta. El motor pide ahora buscar solo en fuentes fiables; si no hay nada, el intermediario busca en abierto y avisa. **Se activa al fusionar** (cambio en el intermediario) y entonces hay que volver a medir.
- **Captura.** La cadena de WhatsApp se lee y se separa bien: todo es paja o «dicho», nada de grano.

**Lo que no ha funcionado:** construir el banco con desmentidos reales buscándolos con la IA. Trajo pocos (9 y 2), casi todos recopilaciones o declaraciones de campaña de un solo partido, y solo 3 pasaron la comprobación. Haría falta leer los listados de los verificadores directamente (otro cambio en el intermediario) o, mejor, **las cosas reales que te llegan a ti**.

**Pendiente:**
1. Fusionar.
2. Volver a medir con la búsqueda en fuentes fiables.
3. Decidir Haiku o Sonnet para separar.
4. Banco con las cosas reales del fundador.

## Los cimientos: el tema por alturas (24-12-2026)
El fundador: «No construyes con cimientos». A lo que ya había (hechos con memoria) le faltaba lo de arriba. `motor/tema.js` lo añade.

| Altura | Qué guarda | Quién lo decide |
|---|---|---|
| Hecho | Uno solo, con sus fuentes, su **origen real** y su historia | Lo propone la IA; el código impide duplicados |
| Pregunta | Lo que el tema intenta resolver; los hechos cuelgan a favor, en contra o matizando | IA y persona |
| Respuesta | Lo que se sostiene hoy, en qué hechos se apoya, qué la tumbaría y qué se pensaba antes | La escribe la IA o la persona; **no puede citar un hecho que no existe o ya no vale** |
| Síntesis | Lo que se sabe del tema entero, apoyada en respuestas | Igual |

- **Traer es digerir:** cada cosa entra como una lista de operaciones (`hecho`, `repite`, `actualiza`, `caduca`, `pregunta`, `cuelga`, `choca`, `aclara`, `depende`, `paja`). O entra entera o no entra.
- **Nada se queda viejo:** si un hecho se mueve, la respuesta que se apoyaba en él, la pregunta de arriba y la síntesis quedan «por revisar».
- **La seguridad se calcula:** cuenta orígenes independientes, no artículos. Tres medios con la misma encuesta valen por uno, y tres opiniones no hacen una certeza.

**Prueba (`herramientas/tema/`, resultado en `docs/banco/tema-ia2030.md`):** 40 cosas reales. Pruebas del motor: `node herramientas/tema/tema.test.cjs`.

**Lo que esta prueba NO demuestra:**
1. La digestión la hizo Claude en la sesión, no la IA de la app. Es el riesgo principal.
2. Con 40 cosas ya hay 11 preguntas arriba. Falta que se agrupen solas; sin eso, con 500 la página no cabe.
3. No entra todavía lo que piensa la persona: ni su postura ni sus preguntas.
4. Varias fuentes se leyeron por resumen, no enteras (`leida`).
5. El peso de cada hecho es una regla sencilla y discutible.
6. El 55 % de empresas arrepentidas sale igual en Orgvue (mayo de 2025) y en Forrester (octubre de 2025). No se pudo abrir la fuente para saber si es la misma encuesta; se cuenta como una por prudencia.
