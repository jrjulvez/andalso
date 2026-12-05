Estado: en curso (14:20 UTC). Hecho: todo el motor con sus pruebas sin IA; el banco con Haiku en marcha. Falta: el banco con Sonnet, los números y la decisión de modelo.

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
