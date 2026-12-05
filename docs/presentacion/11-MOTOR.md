Estado: segunda vuelta en curso (14:29 UTC). Hecho: series oficiales (`motor/series.js`). Falta: verificar cifras, opciones con voz de editor, hechos fuera del asunto, banco y medida con IA real.

# 11 · El motor del núcleo 2

## Qué se ha construido

El motor es la parte que no se ve: recibe lo que alguien pega, lo convierte en un proyecto y propone qué hacer después. Todo sigue el contrato (`05-CONTRATO.md`) y funciona igual en el navegador (`window.andalsoMotor.<módulo>`) que en el servidor.

| Pieza | Qué hace |
|---|---|
| `motor/empezar.js` | Mira qué es lo que llega (un bulo, una cita, una pregunta, un plan, un tema de examen…) y decide si toca **separar** (comprobar lo que dice) o **desgranar** (montar un tema desde cero). Sin IA, con reglas: acierta los 34 casos del banco, los seis recorridos y los trece comienzos del 07. Luego mete el resultado en el proyecto y escribe la nota del corrector, que sale siempre del estado real de cada hecho. También convierte los temas viejos (Mesa y escenarios) al formato nuevo. |
| `motor/separar.js` | Lo de siempre, y ahora cada hecho trae su nombre corto, su cifra, su fecha, su lugar, si es de lo que cambia y cuándo vence si está pendiente. Cada entrada lleva una huella para no pagar dos veces por lo mismo. Las fuentes primarias (BOE, INE, Banco de España, BCE, Seguridad Social, Congreso, Cervantes Virtual, esmadrid.com) cuentan como oficiales; la web de un club o de una película, solo para lo que dice de sí misma. |
| `motor/desgranar.js` | Monta un tema desde una palabra o una pregunta: la premisa comprobada, los hechos con fuente, las piezas y la obra ya empezada con sus huecos (los epígrafes del examen, los días del plan, los once puestos). En estudio, lo que dice un autor es una voz, nunca paja. Lo que cambia (plantillas, horarios, precios) solo entra con fuente reciente. |
| `motor/memoria.js` | Guarda la entrada entera y los campos nuevos de cada hecho. El mismo dato que llega cuatro veces es un solo hecho con todas sus fuentes. |
| `motor/opciones.js` | Las 3 a 5 cosas que se pueden hacer después. Cada una nombra algo del proyecto y habla de ello; si no, no sale. Así no vuelven las «preguntas metidas con calzador»: en un proyecto de vivienda no sale nada sobre la red eléctrica. Siempre hay una para construir y una gratis. |
| `motor/investigar.js` | Trae hechos nuevos para un hilo, un hueco o una pregunta. Si el proyecto ya lo sabe, no llama a la IA y no cuesta nada. Comprueba también los pendientes que vencen: una vez por dato y día, y vale para todos los proyectos que lo tienen. |
| `motor/relacionar.js` | Lo de antes (relaciones tuyas) y dos cosas nuevas: la IA propone relaciones, pero solo quedan las que dice una fuente de los dos hechos; y `entre` encuentra el mismo dato en dos proyectos tuyos, con `une` para juntarlos. |
| `motor/componer.js` | La guarda de siempre, con dos añadidos: en estudio los años cuentan como cifras («se promulgó en 1810» con un hecho de 1812 es un error) y avisa si se cuenta como pasado algo que aún está pendiente. Y `redacta`: la IA escribe solo con los hechos elegidos; si la guarda encuentra fallos, hay un segundo intento con los fallos delante; si sigue mal, se entrega con los problemas a la vista y no se puede publicar. |

## Cómo se prueba

Sin IA (gratis, en segundos), desde la raíz del repo:

```
for t in separar desgranar empezar opciones investigar relacionar componer redacta vistas; do node herramientas/motor/$t.test.mjs | tail -1; done
node herramientas/banco/empezar.mjs --seco
```

Las nueve dan «Todo bien». Las de las vistas (las que ya había) siguen pasando.

Con IA real: `node herramientas/banco/empezar.mjs --modelo haiku --paralelo 2` con la invitación de evaluación en `BUCLE_CODIGO`. Se para solo si se acaba el cupo y nunca pasa de `--tope` llamadas (45 por defecto).

## Lo que se ha medido con la IA real (05-12-2026)

45 llamadas, ni una más: los 34 casos del banco con Haiku 4.5 (37 llamadas, contando tres repeticiones) y 8 de ellos con Sonnet 4.6. Gasto: 1,25 USD de créditos de AWS. Detalle en `docs/banco/empezar-2026-12-05.md`.

| | Haiku · 34 casos | Haiku · los 8 | Sonnet · los 8 |
|---|---|---|---|
| Casos que respondieron | 19 de 34 | 8 de 8 | 8 de 8 |
| Puerta acertada (separar o desgranar) | 100 % | 100 % | 100 % |
| De 3 a 5 opciones, todas acciones del motor, ninguna genérica | 100 % | 100 % | 100 % |
| Todos los hechos con fuente | 100 % | 100 % | 100 % |
| Opciones que tocan lo que el banco espera | 26 % | 38 % | 63 % |
| Hechos por caso | 4,4 | 4,4 | 5,3 |
| Hechos confirmados | 56 % | 69 % | 29 % |
| Afirmaciones que se quedan «sin fuente» | 7 | 4 | 1 |
| Coste por caso | 0,024 USD | 0,025 USD | 0,098 USD |
| Tiempo por caso | 17 s | 18 s | 28 s |

**15 de los 34 casos con Haiku no respondieron**: Amazon Bedrock dijo «muy ocupada» (503) con dos peticiones a la vez, y como el respaldo de pago está a 0, no hay plan B. No era el cupo. Con una petición cada vez, las 11 siguientes salieron todas.

## Haiku o Sonnet

**Haiku por defecto, para separar y para desgranar** (ya está puesto en `separar.js` y `empezar.js`; Sonnet sigue disponible con `o.modelo`).

- El contrato decía: si Haiku confirma mucho menos, Sonnet se queda para separar. No es así: en los mismos 8 casos Haiku confirma el 69 % de sus hechos y Sonnet el 29 %. Sonnet trae más hechos y más matices («a medias», «dicho»), pero de fuentes que no llegan a confirmar.
- Cuesta cuatro veces menos (0,025 frente a 0,098 USD) y tarda un tercio menos. Con 100 USD de créditos son unas 4.000 separaciones con Haiku y unas 1.000 con Sonnet.
- Lo que Sonnet hace mejor: deja menos afirmaciones sin fuente (1 frente a 4) y sus preguntas para seguir encajan más con el asunto (63 % frente a 38 %). Por eso queda como segunda opinión a petición, no por defecto.

Ocho casos son pocos: la decisión es buena para empezar y hay que volver a medirla con más casos.

## Lo que preocupa

1. **La capacidad.** La mitad de los casos falló con solo dos peticiones a la vez. Con usuarios reales eso es una pantalla de error. Lo tiene que mirar tecnología (cola o reintento con espera en el intermediario, que yo no puedo tocar).
2. **Cifras distintas para lo mismo.** El euríbor de noviembre: Haiku da por confirmado el 3,347 % y Sonnet el 3,314 %. Y en los dos casos políticos gemelos (la misma frase, dicha por un partido y por otro) Haiku da como «dato bueno» del paro juvenil un 33 % y un 40,13 %. Los dos traen fuente, pero no pueden ser los dos el dato bueno. Para la neutralidad es lo más delicado: el mismo hecho tiene que salir igual se diga quien lo diga. Propuesta: que la comprobación de una cifra oficial vaya siempre a la fuente del organismo (INE, Banco de España) y fije la serie exacta.
3. **Hechos fuera del asunto.** En el partido Real Madrid–Atlético, Sonnet trajo hechos de otros partidos y una opción «Dónde pasa: San Mamés y Riazor». La regla de las opciones la deja pasar porque nombra hechos del proyecto; el fallo está en los hechos.
4. Una pregunta para seguir con tono político («El Gobierno nuevo modificará las leyes»), que salió de la IA. Las opciones solo comprueban que hablen del asunto, no el tono.

Después del banco se han arreglado dos cosas de las opciones que salían raras (no se ha vuelto a medir): «¿Cuándo fue…?» ya no sale para un desmentido ni cuando el proyecto no tiene línea del tiempo («Cuándo fue "Limón sin eficacia demostrada"»), y nunca salen dos de «escribe».

## Lo que queda

- Volver a pasar los 15 casos que no respondieron, de uno en uno (unas 15 llamadas).
- `vistas.huecos`, `laminas.js` y `diario.js` son de la otra cuenta. Mientras no exista `vistas.huecos`, las opciones calculan los huecos con las mismas reglas.
- Desviaciones del contrato, todas pequeñas: la huella de un hecho con cifra es «cifra, unidad y mes» (puede juntar dos datos distintos del mismo mes con la misma cifra); la memoria aún no junta hechos por huella, solo por parecido; `une` (juntar dos proyectos) es un añadido que el contrato pedía como opción; investigar deja un hilo también cuando comprueba un pendiente.
- Que el intermediario ejecute el motor (`/empezar`) es de otro encargo.
