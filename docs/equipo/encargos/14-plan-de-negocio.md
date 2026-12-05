# Encargo 14: el plan de negocio, con los costes medidos

- **Agente:** `negocio`. Revisa `finanzas`.
- **Cuenta:** la secundaria, desde el 05-12-2026 por la tarde.
- **Entrega:** `docs/presentacion/14-PLAN-DE-NEGOCIO.md`, un archivo nuevo.

## Por qué

Es el criterio 17 del fundador: «un plan de negocio». Hoy está repartido en tres documentos escritos antes de medir nada:
- `03-MERCADO-Y-NEGOCIO.md`;
- `06-MARKETING-AUTOGESTIONADO.md`;
- `07-FUNCIONALIDADES-Y-ROADMAP.md`.

Desde entonces se ha medido el coste real del motor, la capacidad de AWS y el límite del almacenamiento. El plan tiene que salir de esos números y no de supuestos.

## Lee

- `docs/equipo/BRIEF.md`, con los 17 criterios;
- los documentos 03, 06 y 07 de `docs/presentacion/`;
- `docs/presentacion/11-MOTOR.md` entero, con las tres vueltas y el coste por operación;
- `docs/presentacion/12-INTERMEDIARIO.md`, sobre todo:
  - el § 3: las cuotas de Bedrock, 10 peticiones por minuto, y lo que hay que pedir;
  - el § 7: KV frente a D1 y las personas al día que caben;
  - el § 8;
- `docs/banco/empezar-*.md`, con el coste medido.

## Datos de partida (comprobados el 05-12)

- **Modelos.** AWS no da Sonnet 5.5 ni Haiku 5.5 a esta cuenta (caso cerrado el 03-12). El motor va con **Haiku 4.5** y Sonnet 4.6, con los 100 USD de créditos que vencen el 28-11-2027. Anthropic de pago está a 0.
- **Coste medido.** Una operación con Haiku cuesta unos 0,024 USD (unos 17.000 tokens). La segunda vuelta hizo 8 llamadas con 0,23 USD. Comprueba las cifras en 11-MOTOR.
- **Capacidad.**
  - Bedrock da 10 peticiones por minuto. Subirlas exige un caso de soporte que tiene que abrir el fundador. Con eso caben 2 operaciones a la vez.
  - KV gratuito admite de 10 a 15 personas activas al día. Con D1, que también es gratis, unas 1.000.
  - Workers de pago cuesta 5 USD al mes, y solo si hiciera falta.
- **Cupo.** Una cuenta gratuita tiene 5 operaciones al día. Lo que sale de la caché no gasta.

## Haz

1. **Las cuentas con lo medido.**
   - El coste por persona activa y mes en tres perfiles: ligero, normal e intenso.
   - Cuántas personas caben con los 100 USD hasta noviembre de 2027.
   - El punto de equilibrio con los precios de 03, a 4,99 €.
   - Qué pasa al acabarse los créditos: Bedrock de pago o Anthropic de pago, cada uno con su precio. Busca los precios oficiales y cita la fuente.
2. **La hoja de ruta ordenada por coste y por impacto,** partiendo de la del 07:
   - qué entra en la versión 1 sin gastar;
   - qué exige la cuota de AWS;
   - qué exige D1;
   - qué exige dinero.

   Cada paso, con su disparador medible: «al pasar de 10 personas al día, D1».
3. **Riesgos con números:**
   - el fin de los créditos;
   - la cuota que AWS no sube;
   - KV;
   - un pico de tráfico;
   - los derechos de los editores de prensa (ver CLAUDE.md, «Más adelante»).
4. **Una página de resumen arriba,** para el fundador: cuánto cuesta, cuánto aguanta, cuándo cobra y qué decide él.
5. **Revisión de `finanzas`:** que revise las cuentas y deje su visto bueno o sus cambios al final del documento.

## Reglas

- **Solo escribes `docs/presentacion/14-PLAN-DE-NEGOCIO.md`.** No toques:
  - `app/`, `motor/`, `proxy/` ni `mesa/`, que se están puliendo en la otra cuenta;
  - las demás entregas de `docs/presentacion/`. Si algo de 03, 06 o 07 queda desfasado, dilo en tu documento.
- **IA real:** no te hace falta. Las búsquedas web para los precios oficiales están permitidas.
- **Gasto:** cero. No se contrata nada ni se manda nada en nombre del fundador.
- **Guardado:** escribe por partes, con la línea `Estado:` arriba. La sesión que te coordina hace commit y push.
