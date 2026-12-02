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
