# Encargo 11: el motor del núcleo 2, con IA (fase 3)

- **Agente:** `general-purpose`.
- **Entregas:**
  - `motor/*.js`: los módulos nuevos y los cambios en los existentes;
  - `herramientas/motor/*.test.mjs`: pruebas sin IA;
  - `herramientas/banco/empezar.mjs`: el corredor, adaptado;
  - el informe del banco con IA real, en `docs/banco/`;
  - `docs/presentacion/11-MOTOR.md`: el informe corto para el fundador.
- **Lanzado:** desde la cuenta principal, el 05-12-2026.
- **Reparto con la cuenta secundaria** (Registro de `docs/TRASPASO.md`, 13:40):
  - la secundaria hace la app (`09-app.md`);
  - también las láminas, `motor/laminas.js`, `motor/diario.js`, `vistas.huecos` y el paso del ejemplo del euríbor al núcleo 2 (`10-laminas.md`);
  - este encargo es el resto del motor: lo que usa IA y lo que lo une.

## Encargo

Construyes el motor del núcleo 2 de and also, tal como lo fija el contrato. Trabajas en la raíz del repositorio, en castellano de España.

**Lee enteros, en este orden:**
1. `docs/equipo/BRIEF.md`: los 17 criterios del fundador y lo que ha rechazado.
2. `docs/presentacion/05-CONTRATO.md`: **manda sobre todo lo demás.** Si algo del contrato no se puede hacer, dilo en tu informe y haz lo más parecido; no lo cambies por tu cuenta.
3. `docs/presentacion/05-PRODUCTO.md`, sobre todo:
   - § 2: los seis recorridos, que son tus casos de prueba;
   - § 3: las piezas;
   - § 4.2: las opciones;
   - § 7.3: el orden.
4. `docs/MOTOR.md` y `docs/METODOLOGIA.md`:
   - las 11 reglas de ERA;
   - la regla de lo que cambia (plantillas, fichajes, horarios y precios solo valen con búsqueda reciente y fecha).
5. El código que ya existe:
   - `motor/separar.js`, `motor/memoria.js`, `motor/vistas.js`, `motor/componer.js` y `motor/relacionar.js`;
   - `herramientas/motor/*.test.mjs`;
   - `herramientas/banco/` (`separar.mjs`, `empezar.mjs` y `empezar-casos.json`);
   - `app/datos/ejemplo-euribor.json`;
   - en `app/vistas/vistas.js`, los tipos de `alPedir`.

**Construye, en este orden.** Que cada paso tenga sus pruebas sin IA y que pasen antes de seguir.
1. **`separar.js`**:
   - por cada hecho, pide `corto`, `cifra` (`{ valor, hasta?, unidad }`), `fecha`, `lugar`, `cambia` y `vence`;
   - la entrada lleva `huella`;
   - el modelo llega en `o.modelo`.

   No cambies su forma de trabajar. El banco en seco (`node herramientas/banco/separar.mjs --seco`, si existe) tiene que seguir pasando.
2. **`memoria.js`**: copia a los hechos nuevos los campos que traiga el grano. Con `o.completa`, guarda la entrada entera.
3. **`desgranar.js`**: la misma llamada que separar, con otras instrucciones, y la misma forma (`Separacion`). Además:
   - la premisa, si es una pregunta;
   - las piezas;
   - la obra empezada, con sus huecos vacíos: epígrafes sin párrafos; días sin sitios (`fondo.desde`/`hasta`); once puestos sin pieza.

   En `modo: 'estudiar'`, lo dicho es contenido (voces), nunca paja. Nada de inventar: lo que cambia, solo con búsqueda reciente y fecha. Si no hay fuente, pieza sin hechos («sin comprobar»).
4. **`empezar.js`**:
   - `reconoce`: reglas en código, probadas con los 34 casos de `empezar-casos.json` y los seis de 05 § 2;
   - `empezar`;
   - `incorporaEnProyecto`;
   - `nuevoProyecto`;
   - `aNucleo2`: la migración de 05-CONTRATO § 7, que incluye los temas de la Mesa (`aa_temas`) y los escenarios (`aa_escenarios`).

   La caché por huella se inyecta: `o.cache = { get(huella), put(huella, sep) }`, en memoria para las pruebas.
5. **`opciones.js`**: `deForma` y `opciones`, con las seis reglas del contrato (§ 3.4) comprobadas en código. Además:
   - **ninguna opción fuera de su asunto**;
   - **ninguna pregunta genérica de chat**.

   El fundador las ha rechazado con estas palabras: «preguntas metidas con calzador» y «en una de vivienda me sale una pregunta de cómo colapsó la red». Una opción solo sale si nombra ids del proyecto y si su texto comparte palabras con lo que nombra, o es un verbo de construir más el nombre de una pieza. Pruébalo con el ejemplo y con los seis recorridos, con la IA simulada.
6. **`investigar.js`**: con el atajo de no llamar si el proyecto ya lo sabe.
7. **`relacionar.js`**: añade `propone` y `entre`. `tuya` y `quita` no cambian.
8. **`componer.js`**: añade `redacta`, con un segundo intento. Y en `comprueba`:
   - en `modo: 'estudiar'`, los años cuentan como cifras;
   - avisa si un párrafo cita un hecho con `vence` futuro sin decir que está pendiente.
9. **Lo que hace la secundaria, en paralelo:** `motor/laminas.js`, `motor/diario.js`, `vistas.huecos` y el ejemplo del euríbor en el núcleo 2. No los escribas tú. Si los necesitas y aún no están, prueba contra el contrato con un sustituto en la prueba. `diario.entre` usará tu `relacionar.entre`.

Formato: el de `separar.js`, que funciona en el navegador y en Node. En el navegador, cada módulo cuelga de `window.andalsoMotor.<módulo>`, como hoy `separar`: por ejemplo, `andalsoMotor.empezar.empezar(…)` y `andalsoMotor.opciones.opciones(…)`. La app de la secundaria lo busca ahí, a través de `app/cliente.js`. El intermediario se publica con `wrangler deploy`, que empaqueta, así que podrá importar estos módulos. Ese trabajo es de otro encargo: **no toques `proxy/`**.

**IA real, solo cuando todo lo anterior pase sin IA:**
1. Adapta `puntua` de `herramientas/banco/empezar.mjs` a la forma del contrato: `puerta`, `proyecto.hechos`, `opciones[].texto` y `opciones[].accion`.
2. Mide con la invitación de evaluación (`docs/TRASPASO.md`, apartado 7). El código está en un archivo privado; úsalo así, sin imprimirlo nunca ni escribirlo en ningún sitio:

   ```
   BUCLE_CODIGO="$(cat /tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/.bucle)" node herramientas/banco/empezar.mjs --modelo haiku --paralelo 2
   ```
3. **Presupuesto:** como mucho 45 llamadas en total. El cupo es de 60 al día para todo el equipo. Reparto:
   - los 34 casos con Haiku 4.5;
   - y 8 de ellos con Sonnet 4.6 para comparar: veredictos, porcentaje de hechos confirmados, opciones propias, coste y tiempo.

   Si una llamada falla por cupo, para: no reintentes en bucle.
4. **Decide con esos datos** qué modelo va por defecto para separar y para desgranar, y razónalo en tu informe.

**Informe para el fundador** (`docs/presentacion/11-MOTOR.md`, corto):
- qué se ha construido;
- cómo se prueba (comandos y resultados);
- los números medidos;
- la decisión entre Haiku y Sonnet;
- qué queda.

Sin jerga y sin relleno.

## Reglas
- **Archivos:**
  - no toques `proxy/` ni nada de `app/`;
  - no toques `motor/laminas.js`, `motor/diario.js` ni `motor/vistas.js`: son de la secundaria;
  - no toques las entregas `docs/presentacion/0[1-9]*` ni `10-*`;
  - no borres nada.
- **El ejemplo del euríbor** (`app/datos/ejemplo-euribor.json`) puede cambiar mientras trabajas, porque la secundaria lo pasa al núcleo 2. Tus pruebas tienen que funcionar con las dos versiones, o usar `aNucleo2` sobre él.
- **Contenido:**
  - nada de datos inventados ni caducados: es lo que más daño hace;
  - neutralidad política;
  - sin nombres de personas privadas.
- **Guardado:** escribe por partes en las rutas finales, con la línea de estado arriba del informe («Estado: en curso (hora UTC). Hecho: … Falta: …» o «Estado: terminado»).
- **Git:** no hagas commit ni push. Un guardado automático sube el trabajo cada 10 minutos.

Al terminar, devuelve en menos de 250 palabras:
- qué pasa y qué no;
- los números del banco;
- la decisión de modelo;
- lo que te preocupa.
