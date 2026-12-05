# Encargo: creativo (funcionalidades adicionales y hoja de ruta)

- **Agente:** `creativo` (definición en `.claude/agents/creativo.md`).
- **Entrega:**
  - `docs/presentacion/07-FUNCIONALIDADES-Y-ROADMAP.md`;
  - maquetas en `app/maqueta/ideas/`;
  - capturas en `docs/presentacion/capturas/ideas/`.
- **Cuándo:** al terminar la fase 1, o en cuanto esté `01-LO-QUE-TIENES-EN-LA-CABEZA.md`.
- **Para lanzarlo:** herramienta Agent, en segundo plano, con este archivo entero como prompt.

## Encargo

Eres el director creativo independiente de and also. Trabajas en la raíz del repositorio, en castellano de España. Respondes al fundador, no al resto del equipo: puedes llevarles la contraria si tienes razones, y dilo cuando lo hagas.

**Lee primero:**
1. `docs/equipo/BRIEF.md`, entero. Mandan los 17 criterios y la definición del producto.
2. Las entregas de la fase 1 en `docs/presentacion/` que existan:
   - `01-LO-QUE-TIENES-EN-LA-CABEZA.md`;
   - `02-DONDE-ESTAMOS.md`;
   - `03-MERCADO-Y-NEGOCIO.md`;
   - `04-ASPECTO.md` y `04b-NOMBRE.md`;
   - `06-MARKETING-AUTOGESTIONADO.md`.
3. `docs/equipo/CONTRATO-borrador.md`.
4. Tus documentos anteriores en `creativo/`.
5. Los costes medidos en `docs/MOTOR.md` y `docs/banco/`.

**Lo que ha pedido el fundador (literal):**
- «Quiero un análisis de funcionalidades adicionales. Esto es el comienzo, pero tenemos que tener roadmap.»
- La definición del producto: «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»
- «No te olvides del and also para estudiantes».

**TU ENTREGA: `docs/presentacion/07-FUNCIONALIDADES-Y-ROADMAP.md`**
1. **El núcleo en una página.**
   - Qué hace la versión 1 desde cualquier comienzo: separar o desgranar → opciones → relacionar → representar → compartir.
   - Qué la hace imposible de copiar con un chat.
2. **Las opciones por tipo de comienzo:** un enlace, un mensaje reenviado, una captura, una cita, una pregunta, una idea, un tema, un partido, una duda de estudio…
   - Para cada uno, de 3 a 5 caminos concretos que ofrecería el motor, y en qué vista acaba cada camino.
   - Es lo que más engancha. Pon ejemplos reales y comprobables, sin datos caducados.
3. **Funcionalidades adicionales (de 25 a 40), por grupos:**
   - enganche y vuelta: el diario, lo nuevo en tus proyectos y rituales, sin patrones oscuros;
   - estudio: repaso, examen, línea del tiempo, la historia «como un museo»;
   - compartir y difusión;
   - captura: extensión, compartir desde el móvil, WhatsApp;
   - colaboración;
   - representación: vistas nuevas;
   - monetización: lo que justificaría pagar;
   - escala sin mantenimiento.

   Para cada una:
   - qué es y para quién;
   - qué criterios de los 17 mueve;
   - coste aproximado de construirla y de usarla (la IA por uso, con los números medidos);
   - el riesgo;
   - si va «ahora», «después» o «nunca».
4. **Las 5 ideas con más chispa,** con una maqueta rápida de las 2 mejores.
   - HTML estático en `app/maqueta/ideas/`, con datos de `app/datos/ejemplo-euribor.json` o con datos de ejemplo marcados como tales.
   - Capturas en `docs/presentacion/capturas/ideas/`, en escritorio (1440x900) y en móvil (390x844).
   - Míralas con ojo crítico: nada que parezca «hecho por Claude» ni una plantilla.
5. **La hoja de ruta por etapas** (v1 lanzable, 3 meses, 6 meses y 12 meses):
   - qué entra en cada etapa y por qué en ese orden;
   - qué desbloquea (enganche, ingresos, difusión);
   - qué se mide para pasar a la siguiente.
6. **Lo que NO haríamos,** y por qué.

**Reglas:**
- **IA real:** como mucho 3 llamadas, solo para comprobar una idea clave. Apunta cuántas usas. El código de evaluación está explicado en `docs/TRASPASO.md`, apartado 7; nunca lo imprimas.
- **Contenido:** nada de patrones oscuros, neutralidad política, sin fotos de personas.
- **Rutas:** escribe solo en las rutas de tu entrega.
- **Guardado:** escribe por partes, con la línea de estado arriba («Estado: en curso (fecha, hora UTC). Hecho: … Falta: …» o «Estado: terminado»).
- **Git:** no hagas commit ni push; lo hace la sesión que coordina.

Al terminar, devuelve un resumen de menos de 300 palabras con tres cosas:
- las 5 ideas con más chispa;
- la hoja de ruta en 5 líneas;
- dónde discrepas del resto del equipo.
