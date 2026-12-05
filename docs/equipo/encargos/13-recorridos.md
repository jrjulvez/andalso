# Encargo 13: los seis recorridos con IA real (fase 3)

- **Agente:** `general-purpose`.
- **Entregas:**
  - `app/datos/recorridos/*.json`: un proyecto del núcleo 2 por recorrido;
  - `app/datos/recorridos/LEEME.md`: de qué día es cada uno y cómo se rehace;
  - `herramientas/banco/recorridos.mjs`: el guion que los rehace;
  - el informe `docs/presentacion/13-RECORRIDOS.md`.
- **Cuándo:** cuando el encargo 11 (el motor) esté terminado. Lo lanza la cuenta principal.

## Encargo

El fundador va a juzgar la propuesta tocando la app. Para eso hacen falta los seis recorridos de `docs/presentacion/05-PRODUCTO.md` § 2, hechos con el motor de verdad y no escritos a mano:
1. el mensaje de WhatsApp del euríbor;
2. «¿Las pensiones suben un 4,1 % en enero?»;
3. Nico Paz;
4. «Instantes» y *Perfect Days*;
5. las Cortes de Cádiz y la Constitución de 1812;
6. la Navidad con niños en Madrid.

Cada uno queda como un proyecto guardado que la app enseña con sus respuestas grabadas. Trabajas en la raíz del repositorio, en castellano de España.

**Lee enteros:**
- `docs/equipo/BRIEF.md`;
- `05-PRODUCTO.md`, § 2 y § 4.2;
- `05-CONTRATO.md`;
- `docs/presentacion/11-MOTOR.md`;
- `docs/METODOLOGIA.md`: las reglas de ERA y la regla de lo que cambia;
- `app/cliente.js`, si ya existe: cómo carga la app las respuestas grabadas. Si no existe, guarda proyectos del núcleo 2 tal cual.

**Haz, por cada recorrido:**
1. **`empezar`** con su comienzo tal como está en § 2, y `hoy` con la fecha real del día.
2. **Lo que el recorrido hace después:**
   - una o dos investigaciones, por ejemplo «Qué decide el BCE el 17 de diciembre» o «Llena antecedentes»;
   - las relaciones de la persona, en verde, las mismas de § 2;
   - y la obra empezada:
     - la corrección y su proyecto;
     - la respuesta corta;
     - el once;
     - la sala;
     - los apuntes;
     - el plan por días.
3. **Comprueba los datos.** Cada hecho tiene que llevar fuente y fecha. Lo que cambia (plantillas, fichajes, horarios, precios) solo vale si se buscó en los últimos 30 días.
   - Contrasta al menos tres hechos de cada recorrido con una búsqueda web tuya.
   - Si el motor se equivoca, **no lo arregles a mano en el JSON.** Apunta el fallo en el informe, que es una prueba del motor, y deja el recorrido como salió, marcando el hecho.
   - Si sale mal de verdad, repítelo una vez como mucho.
4. **Compara con lo que promete § 2:**
   - ¿salen esas opciones u otras mejores?
   - ¿alguna opción está metida con calzador?
   - ¿la galerada es coherente con el estado de sus hechos?

**Presupuesto de IA real:** como mucho 25 llamadas en total. El cupo es de 60 al día para todo el equipo; mira en `docs/TRASPASO.md` cuántas quedan hoy. Usa la invitación de evaluación como dice el apartado 7 de `docs/TRASPASO.md`. En la sesión original, el código está en el archivo privado que indica `docs/equipo/encargos/11-motor.md`. Nunca lo imprimas ni lo escribas en ningún sitio.

**Informe** (`docs/presentacion/13-RECORRIDOS.md`). Por recorrido:
- qué salió;
- qué opciones;
- cuánto costó y cuánto tardó;
- qué datos se comprobaron y cómo;
- en qué se quedó corto frente a § 2.

Y al final, lo que hay que arreglar en el motor, por orden de gravedad.

## Reglas
- **Archivos:** no toques `motor/`, `proxy/`, las pantallas de `app/` ni las entregas `docs/presentacion/0[1-9]*` y `1[0-2]-*`.
- **Contenido:**
  - nada inventado;
  - neutralidad política;
  - sin fotos ni nombres de personas privadas.
- **Guardado:** escribe por partes, con la línea de estado arriba del informe.
- **Git:** no hagas commit ni push; hay guardado automático.

Al terminar, devuelve en menos de 250 palabras:
- cómo quedó cada recorrido;
- el coste total;
- los tres fallos más graves del motor.
