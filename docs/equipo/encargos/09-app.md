# Encargo 09 · La app del núcleo (fase 3, cuenta secundaria, 05-12-2026)

Tipo de agente: `disenador-web`. Antes de empezar, lee entero:
- `docs/equipo/BRIEF.md`: el expediente y los 17 criterios con los que juzga el fundador;
- `docs/presentacion/05-PRODUCTO.md`: el producto, sobre todo § 2 (los seis recorridos y la primera pantalla), § 3 y § 7.3;
- `docs/presentacion/05-CONTRATO.md`: el objeto proyecto, las operaciones y la interfaz con las vistas;
- `docs/presentacion/04-ASPECTO.md` y `app/maqueta/aspecto.html`: el aspecto «Corregida y aumentada», que es la referencia visual obligatoria;
- `docs/equipo/REVISION-FASE1.md`: las correcciones del aspecto.

## Qué hay que construir
`app/index.html`, `app/app.js` y `app/estilo.css`: la app nueva, una sola puerta, sobre el objeto **proyecto** del contrato. Los pasos 2, 4, 5 (la parte de la app), 6 (carteles), 7 y 8 de `05-PRODUCTO.md` § 7.3:
1. **La caja** (la pestaña siempre abierta): pegar, escribir o soltar lo que sea. Debajo, tus proyectos con lo que ha cambiado (`diario`).
2. **Lo que llega:** la galerada si se separa (el original marcado con el corrector: grano, lo dicho y paja) o el desgranado si es una semilla. Después, **las opciones** (3–5, una de construir y una gratis, cada una con su coste a la vista) y a qué proyecto va.
3. **El proyecto como diario:** hechos con estado y fuentes, voces, hilos, notas tuyas (en verde), piezas y obras. También lo que ha cambiado desde la última visita.
4. **Las vistas dentro del proyecto**, con `app/vistas/vistas.js` (ya hecho, no se toca):
   - `alRelacionar` → `relacionar.tuya`;
   - `alQuitar` → `relacionar.quita`;
   - `alTocar` → la ficha del hecho;
   - `alPedir` → enseña qué va a hacer y cuánto cuesta, y solo con el sí lanza investigar.
5. **Construir:** el relato (tu noticia o tus apuntes), con selección de hechos y `componer.comprueba` a la vista; con `ok: false` no se publica. La lámina (campo y días) la construye otro agente en `app/laminas/` con `andalsoLaminas.pinta`: enchúfala cuando exista y deja el hueco preparado.
6. **Compartir:** publicar en `/n` y el cartel de la galerada dibujado en el navegador, sin IA.
7. **Estudiar:** modo estudio, el repaso y «Ponte a prueba» con los hechos del proyecto.

## El motor
Lo construye otra sesión: `motor/empezar.js`, `desgranar`, `opciones`, `investigar`, la memoria por proyecto y la ruta `/empezar` del intermediario.
- La app habla con él a través de una sola capa, `app/cliente.js`. Si `window.andalsoMotor.empezar` existe y hay código de invitación, usa el motor real. Si no, usa **respuestas grabadas**: el ejemplo del euríbor (`app/datos/ejemplo-euribor.json`) y las que haya en `docs/banco/*.json`.
- Así, cuando llegue el motor real se enchufa sin tocar las pantallas.
- Las piezas sin IA ya existen y se usan tal cual: `motor/vistas.js`, `motor/componer.js` y `motor/relacionar.js`.
- Sin `o.llama`, lo que necesita IA enseña que no está disponible (`{ error: 'sin IA' }`) y todo lo demás funciona.

## Normas de producto y de marca
- **No es un chat.** No hay una caja de conversación como pantalla principal.
- Lo tuyo, en verde. Los veredictos se distinguen por forma, nunca por color. Espacio duro entre cifra y unidad.
- Nada de lo que el fundador ha rechazado (BRIEF) ni de lo que huele a «made with Claude» (04-ASPECTO § 10).
- Rápida: nada bloquea la pantalla mientras piensa la IA.
- Accesible: teclado, foco visible, `prefers-reduced-motion`.
- Móvil primero, y que en escritorio luzca.
- Sin dependencias externas ni CDN. Las fuentes, de `fonts/`.
- Castellano de España, neutralidad política, sin fotos de personas, sin patrones oscuros.
- **No toques:** `mesa/`, `proxy/`, `motor/separar.js`, `motor/memoria.js` ni `app/vistas/`. Los escribe otra gente.

## Cómo se prueba
- Playwright en escritorio (1440x900) y en móvil (390x844, hasTouch), con el servidor `python3 -m http.server 8767` desde la raíz.
- Script `herramientas/pruebas/app.js`. Recorre los recorridos de 05-PRODUCTO § 2 con respuestas grabadas: caja → galerada o desgranado → opciones → proyecto → vista → relacionar → construir un relato que pase `comprueba` → cartel. Además:
  - un relato con una cifra inventada no se puede publicar;
  - 0 errores de consola.
- Capturas en `docs/presentacion/capturas/app/`. Revísalas con ojo crítico contra los 17 criterios y la lista de 04-ASPECTO § 10, y corrige al menos dos veces.
- Informe breve en `docs/presentacion/09-APP.md`: qué hace, qué se probó, qué falta.

## Guardado
Escribe por partes en las rutas finales. Pon la línea `Estado:` arriba del informe. No hagas commit ni push.
