# Encargo: síntesis del producto (05-PRODUCTO y 05-CONTRATO)

- **Agente:** `general-purpose`. La sesión que coordina le delega el primer borrador y luego lo revisa con los 17 criterios.
- **Entregas:**
  - `docs/presentacion/05-PRODUCTO.md`;
  - `docs/presentacion/05-CONTRATO.md`.
- **Lanzado:** el 05-12-2026 a las 12:45 UTC, desde la cuenta principal. A las 12:43 no habían llegado las correcciones del fundador a la definición, así que se decide con el criterio del equipo.

## Encargo

Escribes LA PROPUESTA DE PRODUCTO DEFINITIVA de and also: el documento que leerá el fundador y del que saldrá todo lo que se construya. Trabajas en la raíz del repositorio, en castellano de España.

**Lee enteros, en este orden:**
1. `docs/equipo/BRIEF.md`: el encargo, los 17 criterios, la definición del producto y lo rechazado.
2. `docs/equipo/DEFINICION.md`: lo que el equipo ha entendido. El fundador aún no lo ha corregido, así que las preguntas a–e las decides tú, con criterio y razonadas.
3. `docs/presentacion/01-LO-QUE-TIENES-EN-LA-CABEZA.md`: sus palabras. Mandan sobre lo que digan los demás.
4. `docs/presentacion/02-DONDE-ESTAMOS.md`, `03-MERCADO-Y-NEGOCIO.md`, `04-ASPECTO.md`, `04b-NOMBRE.md` y `06-MARKETING-AUTOGESTIONADO.md`.
5. `docs/equipo/REVISION-FASE1.md`: los choques entre entregas que tienes que resolver.
6. `docs/equipo/CONTRATO-borrador.md` y lo que ya está construido sobre él:
   - `motor/separar.js`, `motor/memoria.js`, `motor/vistas.js`, `motor/componer.js` y `motor/relacionar.js`;
   - `app/vistas/` y `docs/presentacion/08-VISTAS.md`;
   - `app/datos/ejemplo-euribor.json`.
7. `docs/presentacion/07-FUNCIONALIDADES-Y-ROADMAP.md`, que el creativo escribe en paralelo, si existe y está terminado. Si no, no lo esperes: deja un apartado «Lo que falta integrar del 07».

Si trabajas en la sesión original, lee también las palabras del fundador en bruto, en la carpeta `rescate/` del scratchpad. Son privadas: solo para leer, y nada personal pasa al repositorio.

### ENTREGA 1: `docs/presentacion/05-PRODUCTO.md`
Una sola propuesta, decidida; no un menú de opciones.
1. **Qué es and also,** en una frase y en un párrafo. Tienen que hacer decir al fundador: «sí, esto».
2. **El recorrido completo, con un ejemplo por cada tipo de comienzo que dio él:**
   - un enlace o un mensaje de WhatsApp;
   - una pregunta;
   - un partido o un fichaje;
   - una película o una cita;
   - un tema de estudio;
   - un plan o un viaje.

   Cuéntalo pantalla a pantalla: qué ve, qué opciones salen, qué construye él, qué se representa, qué comparte y por qué vuelve mañana. Con datos reales y comprobables; nada caducado (recuerda lo de Carvajal).
3. **El núcleo: las piezas y su porqué.**
   - Las piezas: el comienzo único; separar o desgranar; las opciones; investigar; relacionar; construir (tu noticia, tu once, tu mapa); representar; compartir; el diario.
   - En cada pieza, qué hace el motor y qué hace la persona.
   - Qué se puede hacer sin IA, para que cueste poco.
4. **Decisiones.** Son las preguntas a–e de `DEFINICION.md` y los choques de `REVISION-FASE1.md`. Para cada una: la decisión, el porqué con pruebas de las entregas, y qué cambiaría si el fundador dice lo contrario. Tienen que estar:
   - la unidad: ¿tema o proyecto?;
   - qué son exactamente las opciones;
   - el nombre: ¿and also o ERA?;
   - qué estudiante va primero;
   - comprobar frente a construir: que separar no convierta el producto en un verificador;
   - la noticia del día;
   - la publicidad.
5. **Por qué no es un chat.** Compara honradamente qué harían ChatGPT, Perplexity y NotebookLM con el mismo comienzo.
6. **Cómo se cumplen los 17 criterios.** Una tabla: criterio → cómo se cumple → con qué prueba se comprobará. Y dónde vamos flojos.
7. **Qué hay hoy y qué hay que construir:**
   - lo que se conserva;
   - lo que se retira, empezando por las seis apps;
   - lo nuevo, en el orden de construcción de la fase 3.

   Cada pieza, con su coste estimado de IA por uso. Usa los números medidos de `02`, `03` y `docs/MOTOR.md`.
8. **Lo que NO hacemos.**
9. **Lo que tiene que decidir o probar el fundador:** como mucho 5 cosas, cortas.

### ENTREGA 2: `docs/presentacion/05-CONTRATO.md`
El contrato final del núcleo, a partir del borrador.
- **El objeto (tema o proyecto):** sus partes y sus campos.
- **Las operaciones del motor,** con su firma: `empezar`, `separar`, `desgranar`, `opciones`, `investigar`, `relacionar`, `componer` con `comprueba`, y `vistas`. Para cada una:
  - qué devuelve;
  - si usa IA o no.
- **La interfaz entre la app y las vistas** que ya existe: `andalsoVistas.pinta` con `alTocar`, `alRelacionar`, `alPedir` y `alQuitar`.
- **Lo ya construido y probado** (`vistas.js`, `componer.js`, `relacionar.js`) se respeta. Si algo hay que cambiarlo, di qué y por qué.
- **Añade `hecho.corto`:** lo piden marca y las vistas.

### Reglas
- **Decide.** El fundador ha pedido algo definitivo, no opciones. Si una decisión es discutible, dilo en una línea y sigue.
- **Las citas.** Cita sus palabras cuando apoyen una decisión. Marca como «(lectura del equipo)» lo que sea vuestro.
- **La escritura:**
  - castellano claro, sin relleno ni jerga;
  - que no parezca hecho por Claude: sin viñetas vacías ni frases de folleto.
- **Sin IA real:** no te hace falta.
- **Guardado:** escribe por partes, con la línea de estado arriba («Estado: en curso (hora UTC). Hecho: … Falta: …» o «Estado: terminado»).
- **Archivos:** no toques ningún otro. No hagas commit ni push.

Al terminar, devuelve en menos de 300 palabras:
- la definición, en una frase;
- las 5 decisiones más importantes;
- lo que más te preocupa.
