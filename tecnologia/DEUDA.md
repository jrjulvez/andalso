# Deuda técnica

Revisión del 1-12-2026. Prioridad: 🔴 alta (riesgo para usuarios o dinero), 🟠 media (frena el trabajo), 🟡 baja.

## 1. Lista priorizada

| # | Prio | Deuda | Dónde | Qué hacer |
|---|---|---|---|---|
| D1 | 🔴 | **Los prompts viven en el navegador** y el Worker acepta cualquier cuerpo de mensajes (maestro e invitados sin restricción; cuentas con `<json>` y 16.000 caracteres). | `pideIA` y llamadas en `mesa/index.html`; `atender` en `proxy/worker.js` | M1 (ver PROPUESTAS P3). |
| D2 | 🔴 | **Enlaces sin comprobar el esquema**: las URL que devuelve la IA se pintan con `href="${esc(url)}"`; `esc` no impide `javascript:`. Una página manipulada que la IA cite podría ejecutar código en andalso.news y leer `aa_codigo`. Igual en la página pública `/n/:id` del Worker. | `mesa/index.html` l. ~2586, 4290, 4320, 5164; `paginaNoticia` en el Worker | Función única `urlSegura(u)` (solo `http:`/`https:`) en todos los `href` y `src` que vienen de fuera. Ver SEGURIDAD S2. |
| D3 | 🔴 | **Escrituras en KV**: `/temas`, `/bolsillo`, `/cuenta/alta`, `/n`, `/p`, `/c` (GET también escribe para contar `veces`) y `/r` escriben en KV; el plan gratuito permite 1.000 escrituras/día. Un usuario activo que edita un tema sube cada 2,5 s de inactividad. | `proxy/worker.js` | Contar escrituras (P5), agrupar subidas (subir como mucho cada 30 s y al salir), quitar la escritura de `GET /c`, mover cuentas y temas a D1 cuando toque. |
| D4 | 🟠 | **`mesa/index.html` monolítico**: 5.274 líneas, 3 bloques `<style>` y 3 `<script>`; varias personas (agentes) lo tocan a la vez; los conflictos de fusión son seguros. | `mesa/index.html` | Plan de modularización (sección 2). |
| D5 | 🟠 | **Código muerto de la «mesa de corcho»**: ~870 líneas (piezas de ejemplo, lentes, `empiezaIA`, `huecoIA`, `portadaV`, atajos 1–5) siguen cargándose y reaccionando (U5 de la auditoría). | `mesa/index.html` l. ~3534–4405 | Quitarlo con el rediseño, tras comprobar con las pruebas que nada lo usa (`aa_mesa` solo se lee para migrar). |
| D6 | 🟠 | **JSON por etiquetas + reparador** (`jsonTolerante`): piezas perdidas cuando se corta. | `pideIA` | M9 (P6). |
| D7 | 🟠 | **El Worker no tiene pruebas** y se publica solo al hacer push a `main`. Un error de sintaxis tumba la IA, las cuentas y el bolsillo a la vez. | `proxy/worker.js`, `.github/workflows/worker.yml` | Paso previo en el workflow: `node --check` y pruebas con `wrangler dev`/Miniflare de las rutas críticas (alta, entrar, `/`, `/temas`, `/bolsillo`). |
| D8 | 🟠 | **Las pruebas solo corren a mano** y guardan capturas en `/tmp`; dos (`vej.js`, `vdrag.js`) dependían de `#verej` (según CLAUDE.md; `vdrag.js` pasa hoy). | `herramientas/pruebas/` | Workflow de GitHub Actions con Playwright y la API simulada; carpeta de capturas configurable (`CAPTURAS=…`). |
| D9 | 🟠 | **Una sola instancia del Durable Object** (`idFromName('global')`) para todos los contadores. Serializa cada pregunta, alta y evento. | `proxy/worker.js` | Bien para hoy (cientos/día). Al crecer: un DO por cuenta para cupos y uno global solo para gasto. |
| D10 | 🟠 | **Prompts y esquemas duplicados**: `SISTEMA_APP` del Worker es copia de `SISTEMA` del navegador; el banco de evaluación también los copia. | Worker, app, `tecnologia/EVALS` | Se resuelve con M1 (una sola fuente: `proxy/prompts.js`). |
| D11 | 🟡 | `sw.js` precachea la app antigua (`app.js`, `motor.js`, `fonts/archivo.woff2`), no la de `mesa/`; la mesa solo se guarda al visitarla. | `sw.js` | Añadir `mesa/index.html` y sus fuentes a `BASE`; subir `V`. Coordinar con el rediseño. |
| D12 | 🟡 | Rutas heredadas de la app antigua (`/p`, `/i`, `/v`, `/r`, `/c`, `/ejemplo`) siguen abiertas. | Worker | Medir uso en `/stats`; retirar las que no use nadie (menos superficie de ataque). |
| D13 | 🟡 | `diagBedrock` no prueba Sonnet 5 (abierto a todos en Bedrock) y hace llamadas de pago a GPT en `bedrock-mantle`. | Worker | P2. |
| D14 | 🟡 | Precios y equivalencias de modelos en constantes dispersas (`PRECIOS`, `PRECIOS_BEDROCK`, `BEDROCK_EQUIV`, `MODELOS`). | Worker | Una tabla `MODELOS_CFG` con id lógico → proveedor, id real, precios. |
| D15 | 🟡 | `CLAUDE.md` desfasado: dice que los temas no se sincronizan (ya sí), que no hay borrado (ya sí, con marcas) y que el maestro no tiene tope (ahora 0 USD en Anthropic también para él). | `CLAUDE.md` | Lo actualiza quien coordine (no lo toco). |

## 2. Plan para partir `mesa/index.html` sin romper nada

**Objetivo**: archivos pequeños por responsabilidad, misma URL, mismo comportamiento, sin paso de compilación obligatorio (GitHub Pages sirve archivos tal cual). Se hace **después** de que el rediseño cierre su fase, o en coordinación con su agente, porque ambos tocan el mismo archivo.

### Estructura propuesta
```
mesa/
  index.html            solo el esqueleto HTML + <link> y <script type="module" src="js/app.js">
  css/
    base.css            tokens (:root), tipografías, reinicio
    casa.css            portada
    tema.css            composición, chat, fuentes
    paneles.css         lo que hoy es <style id="dash-css">
  js/
    app.js              arranque (lo que hoy es «arranque», l. ~5226)
    util.js             $, esc, urlSegura, toast, nid, leeJ
    api.js              API, codigo(), pideIA, jsonTolerante, limpiaTxt   ← punto único de red
    cuenta.js           activaIA (alta, entrar, borrar, salir), captcha
    temas.js            temas, guardaTemas, subeTemas, sincronizaTemas, borraTema
    bolsillo.js         cargaBolsillo, recortes, encaja, llevaRecorte
    ia-tema.js          preguntaTema, anadeBloque, analizaTema, aNoticia
    casa.js             casa(), lienzoCasa, islas
    tema.js             pintaTema, vistas
    fotos.js            Wikimedia Commons
    ejemplo.js          temaEjemplo, vrEjemplo
    paneles/dash.js     hoy <script id="dash-js"> (ya es una unidad: window.andalsoDash)
    paneles/voces.js    hoy el 2.º <script> (window.andalsoVR)
```

### Orden (cada paso, un commit con las pruebas en verde)
0. **Red de seguridad**: congelar comportamiento antes de mover nada. Ejecutar `int2`, `int3`, `int4`, `vdrag`, `vvr`, `vej`, `vpinch`, `vc` y guardar capturas de referencia (escritorio 1440×900 y móvil 390×844). Añadir una prueba de humo nueva que abra portada, tema de ejemplo, cada vista, cuenta y bolsillo y falle con cualquier `pageerror`.
1. **CSS fuera** (sin riesgo de lógica): mover los tres `<style>` a `css/*.css` en el mismo orden, enlazados con `<link>`. Comprobar capturas píxel a píxel (umbral pequeño).
2. **Paneles fuera**: `<script id="dash-js">` → `js/paneles/dash.js` y el de Voces y Repaso → `js/paneles/voces.js` como scripts clásicos (no módulos) en el mismo orden. Son unidades que ya se comunican solo por `window.andalsoDash`, `window.andalsoVR` y `window.dash`.
3. **Script principal fuera, tal cual**: el IIFE entero a `js/app.js` (clásico). Nada cambia salvo la ubicación.
4. **Trocear el IIFE de dentro hacia fuera**, empezando por lo que no depende de nada: `util.js` → `api.js` → `fotos.js` → `temas.js` → `bolsillo.js` → `cuenta.js` → `ia-tema.js` → `tema.js` → `casa.js`. Hoy comparten variables del cierre (`temas`, `temaAct`, `tablero`, `panel`…): en cada paso, convertir esas variables en un objeto de estado `E` exportado (`E.temas`, `E.temaAct`) y sustituir referencias con búsqueda exacta. Un módulo por commit.
5. **Pasar a `type="module"`** cuando todo esté troceado (el orden de carga lo resuelven los `import`). Las funciones que el HTML o las pruebas llaman por nombre global (`dash`, `abreEjemplo`…) se exponen a propósito en `window` desde `app.js`.
6. **Quitar el código muerto** (D5) con las pruebas en verde.
7. **`sw.js`**: añadir los nuevos archivos a `BASE` y subir `V`; probar en el móvil que la versión nueva entra.
8. Opcional, si la carga en móvil empeora por número de archivos: esbuild en GitHub Actions para generar `mesa/app.min.js` (un archivo), sin cambiar el código fuente.

### Reglas
- Ningún cambio de comportamiento mezclado con un movimiento de código.
- Tras cada paso: las 8 pruebas, más revisión de capturas en escritorio y móvil.
- Rama propia; fusionar con `main` solo con el visto bueno del fundador (los cambios en `mesa/` se publican al momento).

## 3. Estado de las pruebas automáticas (1-12-2026)

Servidor `python3 -m http.server 8767` desde la raíz; capturas redirigidas al directorio temporal de la sesión; API y Commons simuladas con `page.route`.

| Prueba | Qué cubre | Resultado | Tiempo |
|---|---|---|---|
| `int2.js` | Paneles en escritorio: relacionar dibujando, zoom, marcas, zonas, deshacer/rehacer, notas, chat, recorte al mapa, PNG, Tiempo, Causa | **21/21 OK** | 32 s |
| `int3.js` | Paneles en móvil: pantalla completa, pellizco, arrastres, chat, Tiempo | **9/9 OK** | 14 s |
| `int4.js` | Temas antiguos y nuevos, propuesta de la IA, huecos | **5/5 OK** | 16 s |
| `vdrag.js` | Arrastre de piezas en escritorio y móvil | **2/2 OK** | 11 s |
| `vvr.js` | Voces y Repaso en escritorio y móvil (22 comprobaciones) | **22/22 OK** | 61 s |
| `tecnologia/EVALS/prueba-simulada.mjs` | Banco de evaluación con intermediario simulado | **21/21 OK** | <1 s |

Avisos: `int2`, `int3` e `int4` registran `net::ERR_TUNNEL_CONNECTION_FAILED` en consola: son recursos externos que esta sesión no alcanza (red restringida), no errores de la app. No afectan al resultado.

No hay pruebas para: el Worker (ninguna), cuentas (alta/entrar/borrar), sincronización de temas entre dos navegadores, extensión de Chrome, `mesa/guardar/`, service worker.
