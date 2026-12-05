Estado: terminado, con la segunda vuelta (12b) incluida (05-12, tecnología). Las pruebas pasan sin red: `worker_local`, `worker_motor` (también sobre el paquete de wrangler) y las catorce del motor, con `fijas` y `entidades`. Falta lo que no es código: que el fundador pida la cuota a AWS (§ 3.3) y publicar con el PR final.

# 12 · El motor en el intermediario

*Encargo 12 · tecnología · 05-12-2026. Entregas: `proxy/worker.js`, `herramientas/pruebas/worker_motor.mjs` (nueva) y `.github/workflows/worker.yml` (dos líneas).*

## 1. En una frase

El motor ya corre en el servidor: cualquier cuenta puede empezar, investigar, relacionar y redactar mandando solo lo que pega y su proyecto. Las instrucciones son siempre las del servidor. Cuando Bedrock se satura, el intermediario reintenta y, si no puede, lo dice claro y no cobra. Lo que ya se separó una vez sale gratis para todos. **Falta una cosa que no se arregla con código: que el fundador pida a AWS más cuota (§ 3.3).**

## 2. Qué cambia para una cuenta normal

| Antes | Ahora |
|---|---|
| El motor solo funcionaba con el código maestro o la invitación de evaluación. Una cuenta recibía un error 400, porque el navegador mandaba las instrucciones y el servidor las cambiaba. | Cuatro rutas nuevas: `POST /empezar`, `/investigar`, `/relaciones` y `/redacta`. El navegador manda la entrada y el proyecto; el servidor monta las instrucciones, los dominios fiables y los topes. |
| 5 «preguntas» al día; cada llamada a la IA contaba una. | **5 operaciones al día.** Separar, desgranar, investigar, proponer relaciones o redactar cuenta **una**, aunque por dentro haga dos o tres llamadas. «Míralo a fondo» (Sonnet) cuenta dos. |
| Lo mismo pegado dos veces costaba dos veces. | Lo que sale de la caché **no gasta cupo**, ni aunque ya no te quede. La misma entrada vale para todas las cuentas. |
| Si Bedrock contestaba 503, la pantalla decía «muy ocupada» al primer intento. | Hasta **3 intentos** con espera creciente (≈1 s y ≈3 s). Si los tres fallan: «La IA está saturada ahora mismo: lo hemos intentado tres veces. No te ha contado; prueba otra vez en un minuto.» |
| Podías lanzar varias cosas a la vez. | **Una operación a la vez por cuenta.** La segunda recibe al momento «Ya tienes otra operación en marcha. Cuando termine, sigue con esta: esta no te ha contado.» (409). |
| — | **Una cola para todos:** como mucho 2 operaciones con IA a la vez en todo and also (se cambia en `/cfg` con `ops_a_la_vez`). La que no tiene sitio espera hasta 20 s y, si no lo encuentra: «Hay mucha gente usando and also ahora mismo. No te ha contado: prueba otra vez en un minuto.» (503). |
| `/yo` decía cuántas preguntas llevabas. | `/yo` añade `operaciones: { usadas, cupo, quedan, texto }` («Te quedan 3 de 5 operaciones hoy. Lo que sale de la caché no cuenta.»). |

No cambian las rutas de la Mesa, los escenarios, `/bolsillo`, `/temas`, `/n`, `/lee` ni `/hilo`. En `/temas` solo se añade un contador para el parte de salud. La ruta de la IA (`/`) también reintenta ante un 503 o un 429; lo demás sigue igual. Las operaciones y las preguntas de la Mesa comparten el mismo contador diario.

### Cómo se llaman las rutas (para quien haga la app)

Todas llevan la cabecera `x-andalso-codigo` (cuenta, invitación o maestro). La invitación de evaluación usa `Authorization: Bearer`, sin origen.

| Ruta | Cuerpo | Devuelve |
|---|---|---|
| `POST /empezar` | `{ comienzo: { texto?, url?, imagen?: { tipo, datos }, de? }, proyecto?, puerta?, modo?, a_fondo?, otros? }` | Lo que devuelve `empezar` (contrato § 3.1): `{ proyecto, puerta, duda, entrada, informe, opciones, coste }` |
| `POST /investigar` | `{ proyecto, pedido: { hilo } \| { hecho } \| { hueco } \| { pregunta } \| { vence }, a_fondo? }` | `{ proyecto, informe, hechos, relaciones, usd }` |
| `POST /relaciones` | `{ proyecto }` | `{ proyecto, relaciones, descartadas, usd }` |
| `POST /redacta` | `{ proyecto, pedido: { forma, seleccion?, orden?, obra? } }` | `{ proyecto, obra, comprobacion, usd, intentos }` |

Todas añaden `servidor: { op, cache, llamadas, usd, segundos, cupo: { usadas, cupo, quedan } }`.

Con la cabecera `x-andalso-progreso: 1`, la respuesta llega por líneas, como en la ruta de la IA:
- primero, lo que va haciendo: `{ e: 'empieza' }`, `{ e: 'busca', q }`, `{ e: 'espera', intento }`, `{ e: 'cola' }`…;
- al final, `{ fin, status }`.

Los errores llevan `{ error: { type, message } }`. El `type` dice qué ha pasado:

| `type` | Código | Qué pasa |
|---|---|---|
| `cupo` | 429 | No quedan operaciones hoy |
| `ocupado` | 409 | Ya hay otra operación de esa cuenta en marcha |
| `cola` | 503 | No hay sitio en la cola |
| `ocupada` | 503 | Bedrock sigue saturado tras tres intentos |
| `formato` | 502 | La IA ha respondido algo que no se puede leer |
| `peticion` | 400 | La entrada no es válida |
| `motor` | 422 | El motor no ha podido con lo que le llega |

Si la app espera la respuesta entera, que su tiempo de espera sea de 2 minutos o más.

**Nada de cuerpos libres.** Lo que no está en la tabla (`system`, `messages`, `tools`, `model`…) se ignora. Se valida el tamaño y la forma:
- texto de 12.000 caracteres como mucho;
- solo enlaces públicos, nada de redes privadas;
- capturas png, jpg, webp o gif de menos de 700 KB;
- cuerpo de 1 MB como mucho;
- proyectos con topes por lista (600 hechos, 300 entradas…).

Un tema viejo (de la Mesa, un escenario o el núcleo 1) se convierte con `aNucleo2`. La ruta de la IA sigue rechazando un cuerpo libre de una cuenta (400).

## 3. La capacidad: lo que se ha hecho y lo que tiene que pedir el fundador a AWS

### 3.1 Qué pasó en el banco del 05-12

15 de los 34 casos dieron «HTTP 503: La IA está muy ocupada ahora mismo». **Ese mensaje no venía de Bedrock: lo ponía el intermediario**, y tapaba el código real, que podía ser un 429 de cuota o un 503 de capacidad. Con una petición cada vez, salieron todos.

Una separación con Haiku hace de 1 a 3 llamadas en unos 17 s; con dos a la vez son unas 10 a 14 llamadas por minuto. Eso cuadra con una cuenta nueva con una cuota muy baja de peticiones por minuto:
- AWS dice que las cuotas de Haiku 4.5 y Sonnet 4.5 «empiezan en niveles conservadores» en las cuentas nuevas y suben con el uso ([AWS](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-cross-region-inference-for-claude-sonnet-4-5-and-haiku-4-5-in-japan-and-australia/));
- hay cuentas con un límite de **2 peticiones por minuto** para Haiku 4.5 ([Classmethod](https://dev.classmethod.jp/en/articles/claude-haiku-4-5-bedrock/));
- las cifras por defecto que se publican (10.000 peticiones y 6 millones de tokens por minuto) no valen para una cuenta recién abierta ([AWS Fundamentals](https://awsfundamentals.com/limits/bedrock)).

**No he podido ver la cuota real de la cuenta:**
- `/diag` necesita el código maestro, que no uso, y tampoco enseña cuotas: solo qué modelos responden;
- desde esta sesión no se llega a la documentación de AWS ni a la de Cloudflare, porque la red de la sesión no lo permite. Lo de arriba sale de búsquedas, con sus enlaces.

A partir de ahora, el parte de salud (`/salud`) enseña los fallos de Bedrock por código: si salen 429, es la cuota; si salen 503, es la capacidad de AWS.

**Medido el 05-12 a las 16:19 (hora de Madrid), en la consola del fundador, en CloudShell, en eu-west-1.** La cuenta tiene:

| Cuota de inferencia entre regiones | Haiku 4.5 | Sonnet 4.6 |
|---|---|---|
| Peticiones por minuto | **10** | **10** |
| Tokens por minuto | 5.000.000 | 6.000.000 |

El cuello de botella son **las peticiones por minuto**, no los tokens. Con 10 al minuto y de 1 a 3 llamadas en unos 17 s por operación, dos operaciones a la vez ya se acercan al tope, y con los reintentos lo pasan. Eso explica los 15 fallos del banco.

Se piden solo dos subidas: Haiku 4.5 a 60 y Sonnet 4.6 a 20 peticiones por minuto. Los tokens no hace falta subirlos. Mientras AWS no conteste, la cola de 2 operaciones a la vez es la que cabe.

**Intento del 05-12 a las 16:28 (Madrid):** la subida por Service Quotas no se puede pedir.
- AWS contesta «You must provide a quota value greater than the default quota value of 10000.0».
- El valor por defecto es 10.000 peticiones por minuto, pero a la cuenta, por ser nueva, le han aplicado 10.
- Por esa vía solo se puede pedir más de 10.000, que no tiene sentido.
- El camino es un **caso de soporte** del tipo *Service limit increase*, que el plan Basic gratuito admite, para que suban lo aplicado hacia el valor por defecto: Haiku 4.5 a 60 y Sonnet 4.6 a 20. Códigos de cuota: Haiku 4.5, `L-CCA5DF70`; Sonnet 4.6, `L-00FF3314`.
- La API de Support exige un plan de pago, así que el caso se abre desde la consola.

### 3.2 Lo que hace ahora el intermediario

- **Reintentos.**
  - Ante un 429, un 503 o el 500 «Too many connections», cada llamada a Bedrock se intenta hasta 3 veces en total.
  - Espera ≈1 s y luego ≈3 s, con un azar de ±30 % para que dos peticiones no vuelvan a chocar a la vez. Si Bedrock manda `Retry-After`, se respeta hasta 7 s.
  - Vale para el motor, la ruta de la IA, la reparación del JSON y «Tira del hilo».
- **Subpeticiones.** El plan gratuito de Workers admite 50 peticiones externas por petición, y 1.000 a servicios de Cloudflare ([Cloudflare](https://developers.cloudflare.com/changelog/2026-02-11-subrequests-limit/)). Cada operación lleva la cuenta de las suyas (Bedrock, Tavily, páginas). Al llegar a 45, deja de reintentar y de buscar, y termina con lo que tiene o con un mensaje claro.
- **Una operación a la vez por cuenta, y una cola de 2 para todos.** Con la cuota de hoy, más de dos operaciones a la vez saturan Bedrock. Cuando AWS suba la cuota, se sube `ops_a_la_vez` en `/cfg` sin publicar nada. Si una operación muere sin soltar su sitio, se libera solo a los 4 minutos.
- **Lo que falla no cobra.** El cupo se devuelve, con el límite de 3 devoluciones al día que ya había contra el abuso. Lo gastado en AWS sí cuenta en el contador de los 100 USD.

### 3.3 Lo que tiene que pedir el fundador (paso a paso)

No cuesta dinero: subir una cuota es gratis, y el gasto sigue parado en 90 USD por el contador del intermediario. Se hace una vez y tarda de minutos a unos días.

1. Entra en la consola de AWS con la cuenta de and also. Elige arriba a la derecha la región **Europa (Irlanda), eu-west-1**. El intermediario llama desde ahí a los perfiles europeos (`eu.anthropic…`), y la cuota se cuenta en esa región.
2. Busca **Service Quotas** → *AWS services* → **Amazon Bedrock**.
3. En el buscador de cuotas, escribe **Haiku 4.5**. Apunta la columna *Applied account-level quota value* (la cuota que tiene la cuenta) de estas dos:
   - *Cross-region model inference requests per minute for Anthropic Claude Haiku 4.5*;
   - *Cross-region model inference tokens per minute for Anthropic Claude Haiku 4.5*.
4. Repite con **Sonnet 4.6**: las mismas dos cuotas, *requests per minute* y *tokens per minute*.
5. Pulsa cada una → **Request increase at account-level** y pide estos valores:

| Cuota (inferencia entre regiones, eu-west-1) | Valor que pedir | Por qué |
|---|---|---|
| Haiku 4.5 · peticiones por minuto | **60** | Una operación hace de 1 a 4 llamadas en unos 17 s. Con 4 operaciones a la vez son unas 15 a 30 peticiones por minuto; 60 deja margen para los reintentos y la memoria. |
| Haiku 4.5 · tokens por minuto | **500.000** | Medido en el banco: unos 17.000 tokens por operación (0,024 USD). 4 a la vez durante un minuto son unos 250.000; se pide el doble, de margen. |
| Sonnet 4.6 · peticiones por minuto | **20** | Solo para «Míralo a fondo» y la noticia del día. |
| Sonnet 4.6 · tokens por minuto | **200.000** | Unos 30.000 tokens por operación, con 3 o 4 a la vez como mucho. |

   Si la consola pide un motivo: *«Small web app in beta (Spain). Retries and a queue are in place; current quota causes throttling with 2 concurrent requests. Spend is capped by our own budget control.»*
6. Si una cuota no se puede ajustar o la petición se queda parada, abre un caso **nuevo** en AWS Support del tipo *Service limit increase* (Bedrock, eu-west-1) con la misma tabla. No uses el caso 179590539400421: era el de Sonnet 5.5 y Haiku 5.5, AWS lo contestó el 03-12 con un no que no se recurre, y aquello era una aprobación de modelo, no una cuota. Esto es otra cosa: más capacidad para los modelos que la cuenta ya tiene.
7. Cuando AWS conteste, mira `GET /salud` con el código maestro: los fallos `429` tienen que bajar a 0. Entonces sube la cola a 4 con `POST /cfg {"ops_a_la_vez": 4}`.

Lo mismo se puede hacer desde CloudShell, la consola de comandos dentro de AWS (gratis):

```
aws service-quotas list-service-quotas --service-code bedrock --region eu-west-1 \
  --query "Quotas[?contains(QuotaName,'Haiku 4.5') || contains(QuotaName,'Sonnet 4.6')].[QuotaName,QuotaCode,Value]" --output table
aws service-quotas request-service-quota-increase --service-code bedrock --region eu-west-1 --quota-code <código de la tabla> --desired-value 60
```

Si `/salud` enseña sobre todo **503** y no 429, la cuota no es el problema: es capacidad de AWS en ese momento. Ahí solo valen los reintentos y la cola, que ya están. Si siguiera pasando, se puede probar el perfil global de inferencia (`global.anthropic…`), que reparte entre más regiones. Esa prueba pasaría antes por finanzas, porque saca los datos de Europa.

## 4. La caché por huella

La huella la calcula el motor (`huellaEntrada`): el mismo texto, el mismo enlace o la misma captura dan la misma huella, se pegue desde donde se pegue. El servidor guarda en KV:
- lo separado o desgranado, con la clave `sep:<huella>`;
- lo investigado, con `ivg:<huella>`.

La clave lleva también la puerta, el modo y el modelo, para que «Míralo a fondo» no devuelva lo que hizo Haiku. Cuánto vale cada cosa:

| Qué | Caduca | Por qué |
|---|---|---|
| Separar un texto o un enlace | 3 días | Compara un texto fijo con las fuentes de hoy; en tres días casi nunca cambia el veredicto. Es lo mismo que la memoria de respuestas que ya había. |
| Desgranar un tema o investigar una pregunta | 1 día | Dependen de lo último: el euríbor o un partido cambian de un día a otro. |
| Si algún hecho es de lo que cambia (plantillas, horarios, precios) | 6 horas | Un fichaje o una cartelera pueden cambiar en la misma tarde. |
| Si algún hecho vence (el BCE decide el 17) | Hasta ese día (como poco, 1 hora) | Ese día hay que volver a mirarlo. |
| Si no salió nada útil | 1 hora | Que un enlace que no se pudo leer no se quede pegado. |

En la prueba, el mensaje de WhatsApp del euríbor queda 6 horas en la caché, porque trae la subida de la cuota, que es de lo que cambia. Si la entrada sale de la caché, la operación no gasta cupo. Como mucho hace dos arbitrajes baratos de la memoria (0,003 USD cada uno), que tampoco cuentan.

## 5. El parte de salud

Cada operación suma en el Durable Object `Contador`, que ya existía, sin gastar escrituras de KV. Se cuenta:
- las operaciones por tipo, con IA y desde la caché;
- los errores por motivo (cupo, ocupado, cola, saturada, formato, entrada…);
- las llamadas a Bedrock buenas y las fallidas, por código (429, 503…), los reintentos y los tokens;
- el gasto del día en Bedrock;
- los créditos de Tavily del día;
- las escrituras en KV de `/temas` por persona, y las de las cachés.

`GET /salud?dias=7`, solo con el código maestro, da un parte por día. Marca una alerta si:
- el gasto del día pasa del umbral: 1 USD por defecto, que se cambia en `/cfg` con `alerta_usd_dia`. El ritmo que aguantan los créditos es de unos 0,25 USD al día (90 USD entre 360 días);
- fallan más del 20 % de las llamadas a Bedrock;
- hay operaciones que no encontraron sitio en la cola;
- el día pasa de 600 escrituras en KV.

El cron de las 05:17 UTC guarda el parte de ayer en KV (`salud:<fecha>`, durante 400 días): una escritura al día.

## 6. Qué se ha probado

Todo sin red y sin gastar nada:
- `node --check proxy/worker.js`: bien.
- `node herramientas/pruebas/worker_local.mjs`: todo bien. Es la prueba de siempre: bucle de herramientas, reparación de JSON, reembolsos, caché de Tavily y «Tira del hilo».
- `node herramientas/pruebas/worker_motor.mjs`, nueva: **todo bien**. Simula KV, Bedrock, Tavily y las páginas, y la IA responde con la forma del contrato (los recorridos del motor). Comprueba:
  - `/empezar` con una cuenta devuelve un proyecto con sus hechos y sus opciones, y cuenta una operación;
  - la búsqueda pasa por Tavily y vuelve a la IA como material de consulta;
  - la segunda vez sale de la caché, sin llamar a la IA y sin gastar cupo; otra cuenta con la misma entrada, tampoco;
  - `/investigar`, `/relaciones` y `/redacta` (esta, con la invitación de evaluación y sin origen);
  - al pasar el cupo, 429 «Has hecho tus 3 operaciones de hoy…», sin llamar a la IA. Lo que está en la caché sigue saliendo, y `/yo` lo enseña;
  - dos 503 seguidos: responde al tercer intento. Un 429 también se reintenta. Con tres 503, se para con el mensaje claro y la operación no cuenta. La ruta de la IA (`/`) hace lo mismo;
  - dos operaciones a la vez de la misma cuenta: la segunda recibe un 409, y al acabar la primera el candado se suelta. Sin sitio en la cola: 503 con mensaje;
  - los cuerpos libres se rechazan: en `/`, 400; en `/empezar`, 400. Lo que no es la entrada (`system`, `tools`, `model`) se ignora: manda el servidor. Rechaza también un texto de más de 12.000 caracteres, un cuerpo de más de 1 MB, un enlace a una red privada, un proyecto con forma rara y una petición sin sesión;
  - `o.lee`: el motor lee el enlace en el servidor («lectura: completa»);
  - el progreso por líneas;
  - el parte de salud cuenta bien:
    - las operaciones y los aciertos de caché;
    - los errores por motivo;
    - los fallos de Bedrock por código y los reintentos;
    - el gasto, los tokens y los créditos de Tavily;
    - las escrituras de `/temas` por persona.

    Marca la alerta de gasto y la de fallos, y el cron guarda el parte de ayer.
- **Las nueve pruebas del motor** (`herramientas/motor/*.test.mjs`) siguen pasando con el motor de hoy, que el 11b está cambiando a la vez.
- **Empaquetado.** `npx wrangler@4 deploy --dry-run` funciona sin cuenta y empaqueta el motor: 309 KiB, 90 KiB comprimido; el límite gratuito es de 3 MB. La prueba nueva pasa también **contra ese paquete** (`WORKER_JS=<paquete> node herramientas/pruebas/worker_motor.mjs`).
- **Tiempo de proceso.** Una separación nueva, con la IA simulada e incorporada a un proyecto, gasta unos 5-6 ms de CPU en Node; desde la caché, unos 3-8 ms. El plan gratuito de Workers da 10 ms de CPU por petición, y las esperas de red no cuentan. Hoy cabe, pero con proyectos grandes se puede pasar (ver § 8).
- **Publicación.** El flujo de publicación se lanza ahora también cuando cambia `motor/`, porque el Worker lo empaqueta. Además, pasa `worker_motor.mjs` antes de publicar.

## 7. Proyectos: KV o D1, con números

### Lo medido

Medido con Playwright en la Mesa, con la API simulada:

| Qué se hace | Escrituras en KV |
|---|---|
| Abrir el tema de ejemplo | 1 |
| 5 cambios con 3,5 s entre uno y otro | 5 |
| 5 cambios seguidos, a 0,8 s | 1 |

La regla sale tal cual del código: **una escritura por cada pausa de más de 2,5 s, por cada tema cambiado**. Cada pieza añadida, cada título, cada pieza movida en un panel, cada relación y cada nota es una escritura, si entre una y otra se para a leer o a pensar, que es lo normal. Una pregunta a la IA son 2 o 3 escrituras: la respuesta, la pieza añadida y el análisis.

### Por persona y día

| Uso | Escrituras de `/temas` | Otras (caché del motor, caché de Tavily, bolsillo) | Total |
|---|---|---|---|
| Ligero: 5 operaciones, poco componer | unas 20 | unas 10 | **unas 30** |
| Normal: 5 operaciones y 20 minutos componiendo | unas 70 | unas 15 | **unas 85** |
| Intenso: una hora componiendo | unas 200 | unas 15 | **unas 215** |

Además hay unas 5 fijas al día (la noticia del día, el parte). Con las **1.000 escrituras diarias** del plan gratuito de KV caben unas 30 personas ligeras, **unas 11 normales** o 4 intensas al día. Con una mezcla realista, **entre 10 y 15 personas activas al día**. Las lecturas no son problema: 100.000 al día. La caché compartida ayuda: cuanta más gente pega lo mismo, menos escrituras por persona.

### La decisión: KV hoy, D1 al llegar a unas 10 personas activas al día

Hoy no paso los proyectos a D1:
- hay que crear una base de datos desde el flujo de publicación, con un enlace nuevo, una tabla y la migración de los temas que ya hay;
- meterlo en la misma publicación que estrena el motor en el servidor junta dos riesgos;
- el encargo pide que `/temas` siga igual.

La señal para cambiar la da el parte de salud. Desde hoy cuenta las escrituras de `/temas` y cuántas personas las hacen, y avisa al pasar de 600 al día (el 60 % del tope).

**D1, en el plan gratuito, admite 100.000 filas escritas al día y 5 millones leídas, con 5 GB:** 100 veces más escrituras que KV, para unas 1.000 personas normales al día, sin coste. Cómo se pasa (un día de trabajo):
1. **El flujo de publicación** crea la base `andalso-proyectos` por la API, como ya hace con KV. Añade `[[d1_databases]] binding = "PROYECTOS"` y crea la tabla con `wrangler d1 execute --remote`.
2. **La tabla:** `temas (dueno TEXT, id TEXT, mod INTEGER, datos TEXT, PRIMARY KEY (dueno, id))`. Se guarda con `INSERT … ON CONFLICT DO UPDATE … WHERE excluded.mod >= temas.mod`, que es la regla de «gana el más nuevo» en una sola orden.
3. **`/temas` no cambia por fuera:**
   - `POST` escribe en D1;
   - `GET` lee de D1 y, mientras dure el paso, también de KV, y gana el `mod` mayor;
   - un cron copia lo que queda en KV, por tandas.
4. **Una fila de D1 admite como mucho 2 MB,** y hoy `/temas` acepta 2.000.000 de caracteres. Hay que bajar el tope un poco o comprimir.
5. **Las pruebas:** `worker_local.mjs` con D1 simulado.

Lo he comparado con guardar los proyectos en Durable Objects, que ya se usan:
- un único objeto para todos sería un cuello de botella;
- uno por persona no deja consultar entre proyectos, y eso hará falta para compartir y para `entre`.

D1 encaja mejor.

**Agrupar las escrituras mientras tanto.** En el servidor no hay nada que agrupar: ya escribe una sola vez por tema cambiado. La palanca está en el cliente, en `app/`, que no es mío. Propuesta para quien haga la sincronización de la app nueva: no subir con cada pausa de 2,5 s, sino **como mucho una vez por proyecto cada 60 s, y siempre al salir de la página** (`fetch` con `keepalive`). Así, 20 minutos componiendo son como mucho 20 escrituras en lugar de unas 70: caben de 2 a 3 veces más personas antes de pasar a D1.

## 8. Qué hay que vigilar el día que se publique

1. **Se publica con el PR final a `main`**, que aprueba el fundador. Desde ahora, cualquier cambio en `motor/` que llegue a `main` vuelve a publicar el Worker, y antes pasan `worker_local.mjs` y `worker_motor.mjs`.
2. **Antes de abrir a la gente, la cuota (§ 3.3).** Sin ella, los reintentos y la cola evitan lo peor, pero con más de dos personas a la vez saldrán mensajes de «cola» o «saturada».
3. **El primer día, `GET /salud` con el código maestro cada pocas horas.** Hay que mirar:
   - `bedrock.fallos`: si salen 429, es la cuota; si salen 503, es la capacidad de AWS;
   - `bedrock.reintentos` y `errores.cola`;
   - el gasto del día (`bedrock.usd`);
   - `kv.escrituras_temas`.
4. **La CPU.** En el panel de Cloudflare (Workers → andalso → Metrics), vigilar los errores por pasar del límite de CPU (código 1102). Si salen con proyectos grandes, hay dos salidas:
   - mandar al servidor solo la parte del proyecto que necesita cada operación;
   - el plan de pago de Workers, 5 USD al mes, que pasa antes por finanzas.
5. **Durable Object.** No hace falta migración: es la misma clase, con un `min` añadido que no rompe nada.
6. **Nada de lo que hay publicado usa todavía las rutas nuevas.** La app nueva las tiene que llamar como dice el § 2. Si algo falla, se vuelve atrás revirtiendo el PR: las rutas y el campo `operaciones` de `/yo` son añadidos, y lo de antes no depende de ellos.

## 9. Lo que no encaja del todo con el motor (para el 11b)

Nada bloquea; son avisos.
- **La caché del motor no distingue el modelo.** La clave de `empezar` y de `investigar` no lleva el modelo; el servidor se lo añade para que «Míralo a fondo» no reciba lo de Haiku. Mejor si lo pone el propio motor.
- **Con un acierto de caché, la memoria puede arbitrar.** Son como mucho 2 llamadas baratas. El servidor las deja pasar sin cupo y con un tope.
- **«Ya lo sabía» cuenta como acierto.** Cuando `investigar` contesta con lo que ya tiene el proyecto, no llama a la IA, y el parte lo cuenta como acierto de caché.
- **Las búsquedas.** El motor pide la herramienta `web_search_20260209` con 2 búsquedas. El servidor la pasa a Tavily en dominios fiables, con un máximo de 3 búsquedas para las cuentas.
- **`o.lee`, como mucho 7 lecturas por operación** (eran 4; se subió en el 12b, § 10), y cada una son 2 peticiones externas.
- **Los nombres del modelo.** El motor recibe en `model` su propio nombre (`claude-haiku-5-5`), para calcular el coste. El modelo real de Bedrock va en `modelo_bedrock`.

## 10. Segunda vuelta (12b): las series fijas del motor en KV

*Encargo 12b · 05-12-2026. Conecta lo nuevo del motor (11c): `motor/fijas.js` y `motor/entidades.js`.*

### 10.1 La caché de las series: `serie:<id>:<día>`

- **Las claves se guardan tal cual.** Sin el prefijo `sep:`/`ivg:` y sin el modelo. Así las comparten empezar, investigar, Haiku y Sonnet, que es lo que garantiza la regla de los gemelos: dos entradas que dicen lo contrario sobre el paro juvenil reciben la misma cifra del INE ese día. El servidor solo acepta claves con la forma `serie:<id>:<día>` o `serie:<id>:<periodo>:<día>`; cualquier otra va por la caché normal.
- **Vida de 36 h si salió bien.**
- **Un fallo se guarda 1 h aparte.** Si la consulta no sale bien (`ok` distinto de `true`: sin dato, otro periodo o un error de Bedrock), se guarda en `serie-fallo:<id>:<día>`, nunca en `serie:`. Mientras dure, no se vuelve a consultar y el motor sigue sin esa cifra, que queda «por comprobar». Pasada la hora, la siguiente operación lo intenta de nuevo. Así una serie que falla no cuesta hasta 3 llamadas de Haiku en cada operación.
- **Un acierto ahí no hace «de caché» la operación.** El resto (separar, arbitrar) sí ha costado, así que gasta cupo y cuenta como operación con IA.
- **En `/salud`, aparte.** Un bloque nuevo, `series: { aciertos, fallos, guardadas, fallidas: { guardadas, consultas_evitadas }, porcentaje }`. Aquí `fallos` son las veces que no había nada guardado y hubo que consultar. Las escrituras también suman en `kv.escrituras_cache`. Como mucho son una por serie y periodo al día: 11 series, unas decenas como mucho; el plan gratuito admite 1.000.

### 10.2 Los topes por operación, con la cuenta

**Lo que cuesta cada cosa, en peticiones externas:**

| Cosa | Peticiones |
|---|---|
| Llamada a Bedrock | 1 por intento, hasta 3 intentos si está saturado |
| Búsqueda de Tavily | 1, o 2 si el modo avanzado falla y se repite en básico |
| Lectura `o.lee` | 2: metadatos y página |
| Reparación de JSON | 1 |

**Cambios:**
- `MAX_LECTURAS_OP` pasa de 4 a 7: el enlace, la página oficial de 2 series y 4 comprobaciones.
- El servidor le pasa al motor `maxLecturas`: 6 si la entrada es un enlace (la del enlace va aparte) y 7 si no.
- `MAX_LLAMADAS_OP` sigue en 8: separar o investigar 1, consultas fijas 3 y arbitrajes 2, que son 6, con 2 de margen.

**Cuenta nominal** de una `/empezar` con enlace, 2 series y un periodo citado. Cada llamada con búsqueda agota sus búsquedas; sin reintentos:

| Paso | Peticiones |
|---|---|
| Leer el enlace | 2 |
| Separar (Haiku, 3 búsquedas: 3 Tavily y 4 Bedrock) | 7 |
| Consultas fijas (3, cada una con 2 Tavily y 3 Bedrock) | 15 |
| Página oficial de las 2 series | 4 |
| Comprobación (4 lecturas) | 8 |
| Arbitrajes de la memoria | 2 |
| **Total** | **38 de 45** (el plan gratuito corta en 50) |

`/investigar` sale parecido: 36. Lo medido en la prueba es mucho menos: el primer gemelo, 7 peticiones; el segundo, 1.

**Cómo se garantiza el techo aunque haya reintentos y reparaciones:**
- Las búsquedas y las lecturas se paran antes y dejan 3 peticiones de reserva (`RESERVA_RESPUESTA`) para la llamada que cierra la respuesta. Así la IA contesta con lo que tiene en vez de fallar.
- Bedrock tampoco pasa de 45. Antes de cada intento, también del primero, se comprueba el presupuesto. Si no queda, la llamada da el mensaje claro `SIN_PRESUPUESTO` y la operación no cuenta. Una consulta fija que falla así se queda sin dato y la operación sigue.
- `/salud` cuenta cada recorte en `presupuesto: { sin_busqueda, sin_lectura, sin_ia }`. Si alguna vez falta presupuesto para llamar a la IA (`sin_ia`), sale una alerta.
- **El peor caso, probado.** La IA busca siempre hasta agotar, Tavily falla siempre y Bedrock da un 503 antes de cada respuesta. Resultado: 45 peticiones (29 a Bedrock, 12 a Tavily y 4 a páginas) y la operación termina bien, con el último dato de la serie verificado. Se pierde solo la consulta del periodo citado.

### 10.3 El paquete

`wrangler deploy --dry-run` empaqueta `fijas.js`, `entidades.js` y `series.js`: el texto de sus instrucciones y sus constantes están dentro. El paquete pasa de 309 a 359 KiB (103 KiB comprimido; el límite gratuito es 3 MB). `worker_motor` pasa también contra el paquete.

### 10.4 Qué prueba `worker_motor` (sección 13)

- **Dos gemelos el mismo día**, con una IA de consulta fija que no es determinista y cambiaría de trimestre a la segunda.
  - El primero hace 2 consultas: el último trimestre y la de 2020.
  - El segundo no hace ninguna, porque sale de `serie:`.
  - Los dos proyectos acaban con la misma cifra clave: 23,3 %, tercer trimestre, INE.
- **Las claves** quedan tal cual, con 36 h de vida.
- **El segundo gemelo cuenta como operación con IA** y gasta cupo.
- **`/salud` cuenta aparte** 2 fallos, 2 guardadas y 2 aciertos.
- **Una serie que falla.** Dos operaciones seguidas: la primera consulta (2 claves) y guarda el fallo 1 h en `serie-fallo:`; la segunda no consulta y se queda sin la cifra. `/salud` cuenta 2 fallidas guardadas y 2 consultas evitadas.
- **Topes:** ninguna operación pasa de 45 peticiones externas (contadas por el servidor y por el `fetch` simulado), ni de 7 lecturas, ni de 8 llamadas. Lo mismo en el peor caso.

### 10.5 Qué vigilar

- **Una serie que falla siempre.** Con el fallo guardado 1 h, cuesta como mucho una consulta por clave y hora. Si `series.fallidas.guardadas` crece día tras día para la misma serie, hay que revisar su búsqueda fija en `motor/series.js`. Ojo: un error pasajero de Bedrock también deja la serie «por comprobar» durante esa hora.
- **La consulta forzada** (cuando un hecho trae un periodo más nuevo que lo guardado) reescribe la clave del día. Es lo que se quiere, pero suma una escritura.
- **El coste.** Las consultas fijas son Haiku con 2 búsquedas: unos 0,003-0,005 USD cada una. Con la caché del día, se pagan una vez por serie y día para todos.

