# El motor de and also (borrador para pensarlo juntos, 02-12-2026)

Sin código ni pantallas nuevas hasta cerrar esto.

## Por qué nos paramos
- Cada dibujo (mapa, campo, constelación, museo) le pedía a la IA que se inventara sus propios datos desde cero. No había nada debajo.
- De ahí salen los fallos que hemos visto:
  - **Incoherencia:** una cifra sale como +98 € y a los pocos segundos pasa a +90 €.
  - **Nada se acumula:** cada pregunta vuelve a buscar todo.
  - **Las conexiones eran de mentira:** Tu mundo unía temas por palabras sueltas.
  - **La verificación reescribía el texto entero:** una vez le dio la vuelta a la respuesta con una sola web extranjera.
- **Las cuentas no salen:**
  - Cada explicación gasta dos de las 5 preguntas diarias (responder y comprobar), así que en la práctica son 2 explicaciones al día por persona.
  - Las búsquedas tienen un tope de 1.000 créditos al mes (Tavily gratis). Como está ahora, dan para unas 150–250 preguntas al mes en total.
- **Ya hay piezas de motor sueltas que funcionan:**
  - búsqueda con caché;
  - lectura de artículos enteros (`leePagina`);
  - «Desmonta esto»;
  - la noticia del día, que se genera sola cada mañana;
  - la verificación;
  - una base SQLite dentro del intermediario, la del contador de gasto.

  Ninguna pantalla las usa como una sola pieza.

## La idea que el motor tiene que sostener (confírmala o corrígela)
> **Sigues los temas que te importan; and also sabe lo que se sabe de cada uno, con fuentes, lo mantiene al día y te dice qué te hace a ti.**

Sale de lo que has ido diciendo:
- el diario de temas que crecen;
- la verdad por encima de todo;
- «cómo me afecta»;
- conectar unos temas con otros;
- la pestaña que siempre tienes abierta.

## La pieza central: el hecho
and also no guarda textos: guarda **hechos**. Cada hecho lleva:
- **qué se afirma**, con su cifra y su unidad si la tiene;
- **cuándo**: la fecha del hecho y la de la publicación;
- **dónde**, si tiene lugar;
- **quién lo dice**;
- **de dónde sale**: el enlace y la frase literal que lo respalda;
- **su estado**: confirmado (dos o más fuentes), una sola fuente, en disputa, desmentido o superado por otro más nuevo.

> Ejemplo: *Euríbor · media de noviembre de 2026 · 3,314 % · publicado el 30-11 · El País, EFE, Expansión · confirmado.*

Con eso, lo que fallaba se resuelve solo:
- **Coherencia:** el texto, el dato grande y cualquier gráfico salen de los mismos hechos.
- **Verificación:** comprobar es contar fuentes por hecho, no reescribir párrafos. Para cambiar algo hacen falta fuentes, y queda a la vista.
- **«Esto ha cambiado»:** un hecho nuevo que sustituye a otro es justo el aviso para quien sigue el tema.
- **Conexiones:** dos temas se tocan cuando comparten algo concreto (el BCE, Mbappé, el Retiro), no una palabra.
- **Ahorro:** lo que ya se sabe no se vuelve a buscar.

## El motor en cinco piezas
1. **Fuentes.** Busca y lee artículos enteros de prensa de referencia y organismos oficiales, no fragmentos. También lo que guardas en el bolsillo o pegas. Cada fuente se guarda con su medio y su fecha.
2. **Hechos.** Saca los hechos de cada fuente, cada uno con la frase literal que lo respalda: si no hay frase, no hay hecho. Después cruza las fuentes entre sí.
3. **Tema (memoria).** Cada tema guarda sus hechos, sus protagonistas y su historia. Ante una pregunta, primero mira lo que ya sabe y solo busca lo que falta. Cada mañana repasa los temas que sigues y detecta lo que ha cambiado.
4. **Tu caso.** Tus datos (hipoteca variable de 180.000 €, Madrid, dos hijos) se guardan aparte y en privado. Las cuentas (cuota, pensión, factura) las hace una calculadora, no la IA.
5. **Respuesta.** La IA redacta solo con hechos confirmados y citando cada uno. Lo que no está en los hechos no se dice.

**Los gráficos, después,** son maneras de mirar los mismos hechos; se dibujan, no se le piden a la IA:
- el mapa: los hechos con lugar;
- la línea del tiempo: los hechos con fecha;
- el campo: los jugadores con su posición;
- las relaciones: las causas y contradicciones entre hechos.

## Cómo sabremos que el motor es bueno (antes de dibujar nada)
- **Banco de pruebas:** 30 preguntas reales con la respuesta buena comprobada a mano. Mezcla economía doméstica, servicios y huelgas, sucesos y tribunales, deporte, cultura y planes.
- **Cinco números en cada cambio:**
  1. datos correctos (%);
  2. datos con dos o más fuentes (%);
  3. detecta lo que ha cambiado de un día a otro;
  4. tiempo hasta la respuesta (objetivo: menos de 15 s);
  5. coste en búsquedas y en dinero por pregunta.
- **Un informe corto a la semana** con esos números, nada más.

## Orden de trabajo
| Paso | Qué | Cómo se ve |
|---|---|---|
| M1 | Fuentes enteras → hechos con frase literal → cruce de fuentes | Una página austera de depuración: la lista de hechos con su estado |
| M2 | Banco de 30 preguntas y medición | El informe semanal |
| M3 | Temas con memoria y repaso diario de lo que cambia | «Lo que ha cambiado» en la lista |
| M4 | Tu caso con 2 o 3 calculadoras (hipoteca, pensión, luz) | La cifra personal |
| M5 | Respuesta compuesta desde los hechos | La página de la fase 1, alimentada por el motor |

Solo después vienen los gráficos.

**Dónde vive:** en el intermediario de Cloudflare, con la base SQLite como la del contador de gasto que ya funciona. Hay que confirmar con finanzas que cabe en los límites gratuitos. Lo que ya existe (escenarios y la fase 1) se queda como está, congelado: no se borra nada.

## Lo que tienes que decidir tú
1. **¿Es esa la idea?** La frase de arriba define el motor entero. Si no es, corrígela.
2. **¿Por dónde empieza el banco de pruebas?** Propuesta: la actualidad que te toca el bolsillo y la vida (economía doméstica, servicios, huelgas, sucesos, tribunales) más el deporte. Cultura y planes, después.
3. **¿Aceptas unas semanas sin nada nuevo que ver,** solo el motor y sus cinco números?
