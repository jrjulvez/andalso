# Encargo 12: el motor en el intermediario (fase 3)

- **Agente:** `tecnologia` (`.claude/agents/tecnologia.md`).
- **Entregas:**
  - `proxy/worker.js`;
  - las pruebas locales, en `herramientas/pruebas/`;
  - el informe `docs/presentacion/12-INTERMEDIARIO.md`.
- **Cuándo:** el encargo 11 ya tiene `motor/empezar.js` con sus pruebas pasando. Lo lanza la cuenta principal, en paralelo con la segunda vuelta del motor (`11b-motor-calidad.md`): el motor puede cambiar mientras trabajas. Prueba tus rutas con respuestas simuladas en la forma del contrato, y vuelve a pasar todas las pruebas al final.

## Encargo

Hoy el motor solo funciona con el código maestro o con la invitación de evaluación. Con una cuenta normal, el intermediario solo acepta un mensaje de texto y le cambia el sistema por uno fijo; de ahí el error 400 de ERA y de Separa (`docs/presentacion/02-DONDE-ESTAMOS.md`). La solución del contrato (`05-CONTRATO.md`, § 3) es que **las operaciones con IA se ejecuten en el servidor**: el navegador manda solo la entrada, y las instrucciones y los dominios fiables se montan en el Worker. Trabajas en la raíz del repositorio, en castellano de España.

**Lee enteros:**
- `docs/equipo/BRIEF.md`;
- `docs/presentacion/05-CONTRATO.md`;
- `docs/presentacion/05-PRODUCTO.md`, §§ 3 y 7;
- `docs/presentacion/02-DONDE-ESTAMOS.md`: la auditoría del intermediario y sus arreglos;
- `docs/presentacion/11-MOTOR.md`: lo que ha construido el encargo 11;
- `proxy/worker.js` entero;
- `herramientas/pruebas/worker_local.mjs`;
- `.github/workflows/worker.yml`.

**Lo más urgente: la capacidad.** En el banco del 05-12, 15 de los 34 casos fallaron porque Bedrock contestó 503 con solo dos peticiones a la vez. No hay respaldo, porque el gasto de pago está a 0. Hoy `llamarIA` no reintenta. Hay que hacer dos cosas:
- **Reintentos ante un 503 o un 429 de Bedrock:** hasta tres intentos, con una espera creciente y con algo de azar (del orden de 1, 3 y 7 s), sin pasarte del límite de subpeticiones de Workers. Y una sola operación pesada a la vez por cuenta: la segunda espera en cola o recibe un mensaje claro.
- **La cuota de la cuenta:** mira con `/diag` (o en lo que diga la documentación de AWS) qué cuotas de Bedrock tiene la cuenta para Haiku 4.5 y Sonnet 4.6 en el perfil europeo. Deja escrito en tu informe qué tiene que pedir el fundador en Service Quotas, con qué valores y paso a paso. Eso no se arregla con código, y lo tiene que hacer él.

**Construye:**
1. **Las rutas del motor**, para cualquier cuenta con sesión, la invitación de evaluación y el maestro:
   - `POST /empezar`;
   - `POST /investigar`;
   - `POST /relaciones` (`relacionar.propone`);
   - `POST /redacta` (`componer.redacta`).

   El Worker importa los módulos de `motor/` (`wrangler deploy` empaqueta) y les pasa un `o.llama` interno, que reutiliza lo que ya hay: Bedrock primero (con los reintentos), la búsqueda en Tavily con los dominios fiables y el contador de gasto. Pasa también un `o.lee` interno, con la misma función que `/lee`, para que el motor verifique las cifras en sus fuentes (05-CONTRATO § 2.2, `verificada`). **Nada de cuerpos libres para las cuentas:** se valida el tamaño y la forma de la entrada, y las instrucciones son siempre las del servidor.
2. **La caché por huella:**
   - `sep:<huella>` en KV, con una caducidad razonable que tú justificas;
   - la misma entrada separada una vez vale para todos.

   Lo que cambia (plantillas, horarios, precios) caduca antes.
3. **Los cupos por operación, no por llamada:**
   - una separación, un desgranado o una investigación es una operación, aunque por dentro haga dos llamadas;
   - responder desde la caché no gasta cupo;
   - lo que hoy son «5 preguntas al día» pasa a ser 5 operaciones al día para una cuenta gratuita.

   El cupo se ve en `/yo`.
4. **El parte de salud:** un resumen diario en KV, con:
   - las operaciones por tipo;
   - los errores;
   - el gasto de Bedrock;
   - los créditos de Tavily;
   - los aciertos de caché.

   Y `GET /salud`, solo para el maestro. Si el gasto del día pasa de un umbral, el parte lo marca.
5. **Proyectos en KV o en D1.** KV gratuito admite 1.000 escrituras al día. Mide cuántas hace hoy `/temas` por persona y día, con la sincronización de 2,5 s. Deja escrito a partir de cuántas personas hay que pasar a D1, y cómo. Pásalo a D1 solo si es sencillo y no pone en riesgo el despliegue; si no, agrupa las escrituras.

**No toques:**
- las rutas de la Mesa, los escenarios, `/bolsillo`, `/temas`, `/n`, `/lee` y `/hilo`. Siguen igual;
- la noticia del día (la pausa el fundador con `/cfg`);
- `Enable Access`;
- los secretos.

**Cómo se prueba, sin red:**
- `node --check proxy/worker.js` y `node herramientas/pruebas/worker_local.mjs` tienen que seguir pasando.
- Una prueba nueva, `herramientas/pruebas/worker_motor.mjs`, con KV, Bedrock y Tavily simulados como en `worker_local.mjs`. Comprueba:
  - que `/empezar` con una cuenta devuelve un proyecto;
  - que la segunda vez sale de la caché, sin llamar y sin gastar cupo;
  - que al pasar el cupo devuelve 429 con un mensaje claro;
  - que un 503 de Bedrock se reintenta, y que a la tercera da un mensaje claro;
  - que un cuerpo libre de una cuenta sigue rechazándose;
  - que el parte de salud cuenta bien.
- Si `npx wrangler@4 deploy --dry-run` funciona sin cuenta, úsalo para comprobar que empaqueta los módulos del motor.

**Publicación.** El Worker solo se publica con un push a `main`, y eso queda para el PR final que aprueba el fundador. **No hagas push a `main` ni lances el flujo de publicación.**

**Informe** (`docs/presentacion/12-INTERMEDIARIO.md`, corto y sin jerga):
- qué cambia para una cuenta normal;
- qué se ha probado;
- qué hay que vigilar el día que se publique;
- y la decisión entre KV y D1, con números.

## Reglas
- **Archivos:** no toques `app/`, `motor/` (si algo del motor no encaja, dilo en el informe), `mesa/` ni las entregas `docs/presentacion/0[1-9]*` ni `1[01]-*`.
- **IA real:** no te hace falta.
- **Guardado:** escribe por partes, con la línea de estado arriba del informe.
- **Git:** no hagas commit ni push; hay guardado automático.

Al terminar, devuelve en menos de 200 palabras:
- qué pasa;
- qué no;
- qué hay que vigilar al publicar.
