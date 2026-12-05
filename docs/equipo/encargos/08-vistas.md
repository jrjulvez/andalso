# Encargo 08 · Las vistas interactivas del núcleo (adelanto de la fase 3, cuenta secundaria, 05-12-2026)

Tipo de agente: `paneles` (`.claude/agents/paneles.md`). Lee entero `docs/equipo/BRIEF.md` (expediente y los 17 criterios del fundador) y `docs/TRASPASO.md` antes de empezar. Si la propuesta final (`docs/presentacion/05-PRODUCTO.md` y `05-CONTRATO.md`) aparece mientras trabajas y cambia algo, manda ella.

## Qué hay que hacer
Construir `app/vistas/`: las cuatro vistas del tema, interactivas, que pinta la app con UNA interfaz:
```
andalsoVistas.pinta(contenedor, tipo, datos, { alTocar(idHecho), alRelacionar(de, a, tipo), alPedir(accion) })
// tipo: 'tiempo' | 'red' | 'causa' | 'mapa'
// datos: lo que devuelve motor/vistas.js (tiempo(tema), red(tema), causa(tema), mapa(tema)) más el tema, para los textos
```
- Los datos salen SIEMPRE del tema mediante `motor/vistas.js` (ya hecho y probado: `node herramientas/motor/vistas.test.mjs`). Nada de pedir datos a la IA desde una vista: ese fue el error de los escenarios.
- Relacionar tú: en Conexiones, arrastrar de un hecho a otro y elegir el tipo llama a `alRelacionar`. La app guarda con `motor/relacionar.js` (`tuya`, ya hecho).
- Cada hueco o pregunta que se vea (huecos de Tiempo, eslabones de Causa, sueltos de Conexiones, «sin lugar» del Mapa) es una opción que llama a `alPedir({ tipo, ... })`. La app la convierte en investigar.
- Aspecto: `docs/presentacion/04-ASPECTO.md` (apartados 5, 6.6, 7, 8 y 9) y `app/maqueta/aspecto.html` § 5 («la sala, integrada»: pliego oscuro dentro de la página, cifras a tamaño de cartel, veredictos por forma y nunca por color, lo tuyo en verde). Corrige lo que señala `docs/equipo/REVISION-FASE1.md`:
  - lo que dice cada vista sale del estado real del hecho, sin incongruencias;
  - espacio duro entre cifra y unidad;
  - las vistas se mueven y se construyen (no capturas estáticas);
  - el mapa no es una retícula con tres puntos: tiene que dar ganas de quedarse mirando, sin teselas de terceros ni dependencias de red (contorno propio en SVG o coordenadas proyectadas con su contexto).
- Lo bueno de los paneles anteriores (`mesa/diseno/dash.html`, `mesa/diseno/DASH.md`, `mesa/diseno/PANELES2.md`) se aprovecha: zoom con rueda, trackpad y pellizco (gesturestart en Safari), foco con ficha, deshacer, pantalla completa.
- Rendimiento: fluido con 200 hechos. Accesible: teclado, foco visible, `prefers-reduced-motion`.
- Sin dependencias externas ni CDN. Archivos: `app/vistas/vistas.js` (UMD, `window.andalsoVistas`), `app/vistas/vistas.css` y una página de prueba `app/vistas/index.html` que carga `app/datos/ejemplo-euribor.json` y deja cambiar de vista.

## Cómo se prueba
- Playwright en escritorio (1440x900) y móvil (390x844, hasTouch), con pellizco y arrastre por CDP (ejemplos: `herramientas/pruebas/vpinch.js` y `vdrag.js`). Servidor: `python3 -m http.server 8767` desde la raíz.
- Script en `herramientas/pruebas/vistas.js` que compruebe: las cuatro vistas pintan con el ejemplo y con un tema vacío; tocar un hecho llama a `alTocar`; arrastrar de un hecho a otro llama a `alRelacionar`; cada hueco llama a `alPedir`; 0 errores de consola.
- Capturas en `docs/presentacion/capturas/vistas/`. Míralas con ojo crítico frente a los 17 criterios, sobre todo el 1, el 3 y el 5, y el 12 («que no parezca made with Claude»). Corrige al menos dos veces.
- Informe breve en `docs/presentacion/08-VISTAS.md`: qué hace cada vista, qué se probó y cómo, y qué queda.

## Normas
- Escribe solo en `app/vistas/`, `herramientas/pruebas/vistas.js`, `docs/presentacion/08-VISTAS.md` y `docs/presentacion/capturas/vistas/`.
- Escribe por partes, con la línea `Estado:` arriba del informe. No hagas commit ni push: lo hace la sesión que coordina.
- Sin IA real: no hace falta.
- Castellano de España, neutralidad, sin fotos de personas, nada de patrones oscuros.
