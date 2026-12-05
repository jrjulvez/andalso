# Encargo 11b: el motor, segunda vuelta (que acierte y que suene a persona)

- **Agente:** `general-purpose`.
- **Entregas:**
  - `motor/*.js`;
  - `motor/series.js`, que es nuevo;
  - `herramientas/motor/*.test.mjs` y `herramientas/banco/empezar.mjs`;
  - la sección nueva de `docs/presentacion/11-MOTOR.md`, «Segunda vuelta».
- **Lanzado:** desde la cuenta principal, el 05-12-2026, después de revisar la primera vuelta (encargo 11).

## Por qué hay segunda vuelta

La primera vuelta cumple el contrato y pasa sus pruebas, pero el banco con IA real ha sacado tres fallos que el fundador no aceptaría.

**1. Un dato falso, dado por confirmado.**
- En el mensaje del euríbor, Haiku dijo: «El dato bueno, 3,347 %, está confirmado». El dato oficial es el 3,314 % (nota del Banco de España del 01-12-2026), y 3,347 % no aparece en ninguna fuente.
- Es justo lo de Carvajal: un dato mal y dicho con seguridad.
- Y en los dos casos políticos gemelos, que son la misma frase dicha por partidos distintos, el «dato bueno» del paro juvenil salió distinto: 33 % en uno y 40,13 % en el otro (y 23 % con Sonnet). Eso rompe la neutralidad.

**2. Opciones que suenan a plantilla.** Son estas, tal como salieron:
- «1 de enero: Euríbor máximo de 2026»;
- «Qué pasó entre «Comparativa histórica del euríbor» y «Euríbor en alza en 2026»»;
- «De Clasificación Liga a Atlético vs Betis, en el tiempo»;
- «Tu sala: Paro juvenil 2020-2026»;
- «Apunta lo tuyo sobre Paro juvenil 2020-2026»;
- «En qué mes específico pueden revisar hipotecas en enero según sus contratos»;
- «Qué partido es el «partido A»»;
- «Dónde pasa: San Mamés, Bilbao y Estadio de Riazor» (en un Madrid–Atleti).

El listón está en `docs/presentacion/05-PRODUCTO.md` § 2: «Apunta tu revisión», «Qué decide el BCE el 17 de diciembre», «Desde cuándo sube», «Manda la corrección», «Monta tu once del Madrid 2027-2028», «Repártelo en días», «Ponte a prueba».

**3. La decisión entre Haiku y Sonnet se tomó con una medida equivocada.** Que Haiku «confirme más» (69 % frente a 29 %) no es mejor si confirma cosas falsas. Lo que cuenta es si acierta.

## Qué hay que hacer

**Lee:**
- `docs/presentacion/11-MOTOR.md`;
- `docs/banco/empezar-2026-12-05.md`;
- `docs/presentacion/05-CONTRATO.md`, sobre todo lo nuevo del § 2.2: `verificada` y las series fijas;
- `docs/presentacion/05-PRODUCTO.md`, §§ 2 y 4.2;
- `docs/METODOLOGIA.md`.

Y el código que escribiste en la primera vuelta.

**1. Cifras verificadas.** Después de separar, desgranar o investigar, cada hecho con cifra que vaya a salir como *confirmado*, y siempre el dato bueno de una galerada, se comprueba:
- `o.lee(url)` en hasta dos de las fuentes que cita, buscando la cifra normalizada (3,314 = 3.314; admite el redondeo de `componer`);
- si la cifra no aparece, `verificada: false`, y el estado baja como dice el contrato;
- si no se pudo leer ninguna fuente, `verificada: null`;
- la nota del corrector nunca dice «confirmado» de un dato bueno sin `verificada: true`; si no lo está, dice que está por comprobar.

`o.lee` llega inyectado. En las pruebas va simulado; en el banco, con la ruta `/lee` del intermediario, que no gasta IA.

**2. Series fijas** (`motor/series.js`). Una tabla corta con los indicadores que más llegan por WhatsApp:
- el euríbor a un año (media mensual, del Banco de España);
- el IPC, adelantado y definitivo (del INE);
- el paro de la EPA, total y de menores de 25 (del INE);
- la afiliación (de la Seguridad Social);
- la revalorización de las pensiones (de la Seguridad Social);
- el SMI (del BOE);
- y lo que veas en el banco.

Cada uno con:
- su definición exacta;
- el organismo;
- la página oficial donde se publica;
- cuándo sale.

Separar y desgranar la reciben en las instrucciones. Si el texto habla de uno de esos indicadores, se usa esa serie, con su periodo, citando al organismo, y se verifica en su página oficial. Así el mismo dato sale igual en los dos casos gemelos.

**3. Opciones con voz de editor.**
- Fuera las fórmulas que pegan dos nombres cortos:
  - «De X a Y, en el tiempo»;
  - «Qué pasó entre «X» y «Y»»;
  - «N de mes: X»;
  - «Apunta lo tuyo sobre X»;
  - «Tu sala: X» fuera del estudio o de la cultura.

  Los huecos de las vistas se quedan dentro de las vistas, que es donde se entienden; como opción de arriba, solo si se dicen con naturalidad («Desde cuándo sube»).
- **Las fechas:** una fecha solo da opción si es un pendiente de verdad (`vence`). La dice la IA en la misma llamada, como suceso («Qué decide el BCE el 17 de diciembre»). Un año suelto nunca se convierte en «1 de enero».
- **Las preguntas para seguir** las escribe la IA en la misma llamada, bien formadas y sobre el asunto. El código descarta:
  - las que no comparten palabras con el proyecto;
  - las que exponen etiquetas internas («partido A»);
  - las de tono político: predicciones sobre lo que hará un gobierno o un partido, o juicios. Ejemplo que salió: «El Gobierno nuevo modificará las leyes». Lo que se puede preguntar son hechos comprobables.
- **La opción de construir** usa el verbo de su forma, dicho como lo diría una persona: «Monta tu once del Madrid 2027-2028», «Repártelo en días», «Haz tus apuntes del tema 7», «Escribe tu noticia». Nunca «Tu noticia: título».
- **Prueba de calidad:** con los seis recorridos de 05 § 2 (IA simulada con respuestas realistas), la lista de opciones tiene que parecerse a la de § 2, sin ninguna de las fórmulas prohibidas. Una prueba lo comprueba con una lista negra de patrones y con la regla de los gemelos.

**4. Hechos fuera del asunto.** En el Madrid–Atleti salieron hechos de otros partidos. Un hecho que no comparte sujeto con la entrada (las piezas, el `de_que_va` o el original), ni está unido por una relación a uno que sí lo comparte, no entra como grano: pasa a hilo o se descarta. Ojo: el *also* es aparte y sí puede ser vecino.

**5. El banco guarda todo:** cada proyecto, con sus hechos (enunciado, cifra, estado, `verificada` y fuentes), las opciones y la nota. Así se puede auditar a mano. Y compara los casos gemelos: si la cifra clave de uno y otro no coincide, es un fallo de neutralidad que sale en el informe.

**6. IA real hoy: como mucho 10 llamadas, de una en una** (`--paralelo 1`). Quedan unas 12 del cupo de hoy, que es de 60 al día para todo el equipo. Pasa estos casos:
- `msg-euribor`;
- `cita-politica-a` y `cita-politica-b`;
- `partido`;
- uno de cada: una cita, un plan y una duda de estudio.

Compara con la primera vuelta y escribe el resultado en `11-MOTOR.md`, sección «Segunda vuelta». La medida completa (los 34 casos y la comparación con Sonnet, con acierto frente a la verdad conocida, no con el porcentaje de confirmados) se hará mañana, con el cupo nuevo. Deja el corredor preparado para eso, con un modo `--verdad` que compare la cifra clave de los casos cuya verdad se conoce:
- el euríbor de noviembre: 3,314 %, del Banco de España;
- el IPC adelantado de noviembre: 4,1 %, del INE;
- la revalorización de las pensiones de 2027: 3,5 %.

Haiku sigue por defecto mientras tanto. En el informe, corrige el razonamiento de la primera vuelta: confirmar más no es acertar más.

## Reglas
- **Archivos:**
  - no toques `proxy/`, `app/`, `motor/laminas.js`, `motor/diario.js` ni `motor/vistas.js` (otra cuenta y otro encargo trabajan ahí);
  - no toques las entregas `docs/presentacion/0*`, `09-*`, `10-*` ni `12-*`.
- **Pruebas:** tienen que seguir pasando todas las de `herramientas/motor/` y el banco en seco.
- **El código de evaluación:** como en el encargo 11, sin imprimirlo nunca.
- **Guardado:** escribe por partes. Pon la línea de estado arriba de `11-MOTOR.md`: «Estado: segunda vuelta en curso (hora UTC)…», o «terminado».
- **Git:** no hagas commit ni push; hay guardado automático.

Al terminar, devuelve en menos de 250 palabras:
- qué ha cambiado;
- cómo salen ahora el euríbor, los gemelos y el partido;
- tres opciones de ejemplo, tal como salen.
