# Encargo 10 · Las láminas, el diario y el ejemplo del núcleo 2 (fase 3, cuenta secundaria, 05-12-2026)

Tipo de agente: `paneles`. Antes de empezar, lee entero:
- `docs/equipo/BRIEF.md`;
- `docs/presentacion/05-PRODUCTO.md`: § 2.3 (el fichaje), § 2.6 (la Navidad con niños), § 3.6 y § 3.9;
- `docs/presentacion/05-CONTRATO.md`: § 2.4 Pieza, § 2.5 Obra, § 3.7, § 3.8, § 3.10, § 4.2, § 5 y § 6;
- `docs/presentacion/04-ASPECTO.md` y `docs/presentacion/08-VISTAS.md` (tu trabajo anterior: el mismo nivel y las mismas normas).

## Qué hay que construir (todo sin IA)
1. **`motor/laminas.js`:** `compruebaLamina(proyecto, obra, o)` y `lamina(proyecto, idObra)`, exactamente como dice el contrato § 3.7.
2. **`motor/vistas.js`:** añade `huecos(tema) → [accion]` (§ 3.8), con los mismos tipos y campos que `alPedir` de `app/vistas/vistas.js`. La prueba comprueba que coinciden con las preguntas de las vistas en el ejemplo del euríbor. No cambies nada de lo que ya existe en el módulo.
3. **`motor/diario.js`:** `diario(proyectos, hoy)` y `vencen(proyectos, hoy)` (§ 3.10). `entre` usa `relacionar.entre` si existe; si no, va vacío.
4. **`app/laminas/`:** `laminas.js` (UMD, `window.andalsoLaminas`), `laminas.css` y una página de prueba `index.html`, con la interfaz del § 4.2.
   - Formas `campo` (tu once) y `dias` (un plan por días).
   - La forma `mapa` reutiliza el contorno de `app/vistas/` si se puede.
   - **Se construye:** poner, mover y quitar con deshacer.
   - Lo tuyo, en verde. Lo «sin comprobar», en gris con su aviso.
   - Fondo a línea, sin plantillas de colores, sin fotos de personas y sin escudos ni marcas de clubes.
5. **Datos:**
   - `app/datos/ejemplo-euribor.json` pasa a `nucleo: 2`, con todo lo del § 5:
     - `obras`, `corto` en cada hecho y `modo: 'informarme'`;
     - la fuente del 3,314 %, el Banco de España;
     - la nota del corrector, según el estado del hecho.
   - Dos ejemplos nuevos para las láminas, con los recorridos § 2.3 y § 2.6 de 05-PRODUCTO:
     - `app/datos/ejemplo-campo.json`;
     - `app/datos/ejemplo-dias.json`.
   - Solo hechos que traiga ya 05-PRODUCTO o 07 con su fuente. Lo que no tenga fuente, como pieza «sin comprobar» o nota. Nada inventado: si un dato no está comprobado, se dice.

## Cómo se prueba
- `herramientas/motor/laminas.test.mjs` y `herramientas/motor/diario.test.mjs`, con los casos del contrato § 6.4: el aviso de Carvajal, Cortylandia el 25 y que lo tuyo no se comprueba.
- La prueba de `huecos` va en `herramientas/motor/vistas.test.mjs`.
- `herramientas/pruebas/laminas.js` (Playwright, escritorio y móvil táctil): pinta, pone, mueve, quita y deshace; 0 errores de consola.
- Tras cambiar el ejemplo, las 116 pruebas de `herramientas/pruebas/vistas.js` tienen que seguir pasando. Si alguna comparaba una etiqueta que cambia con el ejemplo, actualiza la prueba, no la vista.
- Capturas en `docs/presentacion/capturas/laminas/`. Revísalas contra los 17 criterios y corrige al menos dos veces.
- Informe en `docs/presentacion/10-LAMINAS.md`.

## Normas
- No toques `app/index.html`, `app/app.js`, `app/estilo.css` ni `app/cliente.js` (los hace el agente de la app), ni `mesa/`, `proxy/`, `motor/separar.js` o `motor/memoria.js`.
- Escribe por partes, con la línea `Estado:` arriba del informe. No hagas commit ni push.
