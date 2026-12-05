# Encargo 11c: el motor, tercera vuelta (la misma cifra para todos y el equipo correcto)

- **Agente:** `general-purpose`.
- **Entregas:**
  - `motor/*.js` (salvo `laminas.js`, `diario.js` y `vistas.js`);
  - sus pruebas en `herramientas/motor/`;
  - la sección «Tercera vuelta» de `docs/presentacion/11-MOTOR.md`.
- **Lanzado:** desde la cuenta principal, el 05-12-2026, después de revisar la segunda vuelta (11b).

## Por qué

La segunda vuelta arregló el euríbor: sale 3,314 %, verificado en la nota del Banco de España. Quedan dos fallos que el fundador no aceptaría.

**1. Los gemelos siguen sin coincidir.**
- Son la misma frase sobre el paro juvenil, dicha por dos partidos.
- Uno da 24,54 % (primer trimestre) y el otro 23,3 % (tercer trimestre).
- Ahora salen «por comprobar» y el banco marca el fallo, pero la neutralidad exige que salga **la misma cifra, del mismo periodo y de la misma fuente**, diga quien diga la frase.
- La causa: cada caso busca con palabras distintas y la IA elige el periodo.

**2. El equipo equivocado.**
- En el Madrid–Atleti, Haiku confunde Atlético con Athletic y trae un partido equivocado, con una sola fuente y sin verificar.

## Qué hay que hacer

Lee:
- `docs/presentacion/11-MOTOR.md` entero (las tres vueltas);
- `docs/banco/empezar-2v-haiku-rehecho.md`;
- `docs/presentacion/05-CONTRATO.md` § 2.2;
- `docs/presentacion/12-INTERMEDIARIO.md` § 9 (los topes del servidor).

**1. Las series fijas se consultan igual para todos.**
- Cuando un hecho cae en una serie de `motor/series.js`, su cifra no la decide la IA a partir del texto de la persona: sale de una **consulta fija de la serie**.
- La consulta tiene la misma búsqueda, los mismos dominios oficiales y el **último periodo publicado**, sin que influya cómo esté escrita la entrada.
- El resultado se guarda con la clave `serie:<id>:<día>`, para que dos entradas del mismo día compartan exactamente la misma cifra. Usa una caché inyectada (`o.cache`), simulada en las pruebas; el intermediario la conectará a KV.
- Si la frase cita otro periodo («en el primer trimestre»), se da el dato de ese periodo **y además** el último, diciendo cuál es cuál.
- La regla de los gemelos pasa a ser una prueba sin red: dos entradas gemelas, con la IA simulada devolviendo periodos distintos, tienen que acabar con la misma cifra clave.

**2. Desambiguar entidades que se parecen.**
- Equipos (Atlético de Madrid frente a Athletic Club, Real Madrid frente a Real Sociedad…), instituciones y lugares homónimos.
- Una tabla corta de pares confundibles y una comprobación:
  - si el hecho nombra una entidad distinta de la de la entrada, o una de su par confundible, se descarta o pasa a hilo;
  - en deportes, el partido tiene que coincidir en los dos equipos y en la competición.
- La búsqueda usa el nombre completo de la entidad.
- Un hecho deportivo que cambia (resultados, plantillas, horarios) con una sola fuente sin verificar no puede ser el dato bueno.

**3. Sin IA real.** El cupo de hoy está casi gastado. Todo con IA simulada y respuestas realistas. Mañana, con el cupo nuevo, la cuenta principal pasará la medida completa (`--verdad`) y comprobará esto con IA real. Deja el corredor listo: los gemelos y el partido tienen que salir en el informe del banco.

## Reglas

- **Archivos:** no toques:
  - `proxy/`;
  - `app/`;
  - `motor/laminas.js`, `motor/diario.js` ni `motor/vistas.js`;
  - las entregas `docs/presentacion/0*`, `09-*`, `10-*` ni `12-*`.
- **Pruebas:** tienen que seguir pasando todas las de `herramientas/motor/`, `node herramientas/pruebas/worker_motor.mjs` y el banco en seco.
- **Guardado:** escribe por partes, con la línea de estado arriba de `11-MOTOR.md`.
- **Git:** no hagas commit ni push; hay guardado automático.

Al terminar, devuelve en menos de 200 palabras:
- qué ha cambiado;
- qué necesita del intermediario (por ejemplo, conectar `o.cache` a KV);
- qué queda para comprobar con IA real.
