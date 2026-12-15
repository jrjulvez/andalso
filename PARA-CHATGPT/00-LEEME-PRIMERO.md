# and also · traspaso completo para seguir el proyecto con ChatGPT

Preparado el 15-12-2026 por Claude, a petición del fundador, Jorge Rodríguez Júlvez. El objetivo es que otro asistente (ChatGPT, Codex u otro) pueda seguir el proyecto sin perder nada: qué es, cómo está montado, dónde está cada cosa, qué accesos hay, qué se probó, qué dijo el fundador en cada momento y en qué punto se paró.

## Cómo usar este paquete

1. **El repositorio es la fuente de verdad.** Está en GitHub: `https://github.com/jrjulvez/andalso` (público). Rama principal `main` (lo que está publicado) y rama de trabajo `claude/fervent-noether-6hsn5l` (tiene todo, incluido lo último). Con ChatGPT, lo mejor es conectar GitHub y darle acceso a este repositorio; también puedes subirle el zip.
2. **Lee en este orden:**
   - `00-LEEME-PRIMERO.md`: este archivo, el mapa.
   - `01-ACCESOS-Y-SERVICIOS.md`: cuentas, servicios, modelos de IA, secretos (dónde están, no cuáles son) y costes.
   - `02-CRONOLOGIA.md`: la historia completa, del proyecto ERA de noviembre a la parada del 8 de diciembre, con lo que dijo el fundador en cada momento.
   - `03-COMMITS.md`: los 529 commits, uno a uno, por día y hora.
   - `04-IMAGENES.md` y `04-galeria.html`: las 1.166 imágenes y vídeos del repositorio, ordenados por fecha de entrada. Abre la galería en el navegador desde esta carpeta.
   - `05-VOZ-DEL-FUNDADOR.md`: 225 frases y decisiones del fundador sacadas de los documentos, en orden.
   - `06-CONVERSACIONES.md`: las conversaciones con Claude donde nació y se trabajó el proyecto, y cómo exportarlas enteras.
3. `07-ARCHIVOS.md`: los 1.766 archivos del repositorio por carpeta.
4. `historial-git-completo.txt` (en el zip): cada commit con los archivos que tocó.
5. Ramas: además de `main` y `claude/fervent-noether-6hsn5l` (ya fusionada en `main` el 15-12), queda `claude/compassionate-mendel-8gg8b3` con un commit sin fusionar del 01-12 («Tu cuenta: traer temas de otra cuenta o invitación») y `claude/trusting-ramanujan-hpmf6t`, ya contenida en `main`.
6. Después, los documentos del propio proyecto, empezando por `CLAUDE.md` (raíz), `docs/TRASPASO.md` y `docs/rediseno/V3-PROPUESTA.md`.

## Qué es and also

- **Lema:** «Otra manera de informarte. Tu manera de informarte.»
- **Idea:** el diario vivo de temas de una persona. Guardas cosas de cualquier fuente (X, Instagram, El País, El Confidencial, libros, apuntes, IAs) en un bolsillo con dos clics. Cada tema es una composición abierta que crece: investigas con una IA (preguntas sugeridas, barra de lenguaje natural), añades piezas, las relacionas y amplías. Sirve para informarse y para estudiar: montar el material ya es estudiar.
- **Objetivo de producto:** que la gente siga relacionando, investigando y componiendo. Las vistas (mapa de ideas, tiempo, causa y efecto, esquema) son herramientas para ordenarse, no el punto de partida.
- **Condiciones que no se negocian:** proyecto independiente, neutralidad política, nunca nombrar a personas privadas, sin fotos de personas, mercado español primero, código abierto, nada de claves en el repositorio (es público).
- **Web:** https://andalso.news (la app está en `/mesa/v2/`). Intermediario de IA: https://api.andalso.news.

## Cómo está montado (resumen; el detalle técnico está en `CLAUDE.md` y `tecnologia/ARQUITECTURA.md`)

- **Web estática** en GitHub Pages, publicada por GitHub Actions (`.github/workflows/pages.yml`) con una lista cerrada de lo que es público (`herramientas/publicar/sitio.py`). Cada push a `main` publica.
- **App actual (v2):** `mesa/v2/` (`index.html`, `app.js`, `motor.js`, `marco.css`, visor en `mesa/v2/esquema/`). Motor en `motor/` (`articular.js`, `hilos.js`, `separar.js`, `memoria.js`). Contenidos de ejemplo en `docs/contenido/`.
- **Intermediario de IA:** Cloudflare Worker `proxy/worker.js` en `api.andalso.news`, publicado por `.github/workflows/worker.yml` al tocar `proxy/**`. Primero intenta **Amazon Bedrock** (créditos de AWS) y, si falla, la **API de Anthropic**. Búsqueda web con **Tavily**. Guarda cuentas, temas, bolsillo y cupos en KV (`PIEZAS`) y el gasto en un Durable Object (`Contador`).
- **Cuentas de usuario:** correo y contraseña; 5 preguntas al día (la del fundador sin límite).
- **Captura:** extensión de Chrome (`extension/`), bookmarklet, `share_target` de Android y `mesa/guardar/`.
- **Service worker:** `sw.js`, versión `andalso-v70`. Hay que subirla en cada cambio de la app.
- **Pruebas:** Playwright en `herramientas/pruebas/` (simulan la API). Servidor local: `python3 -m http.server 8767` desde la raíz.

## En qué punto se paró (8-12-2026, 23:48)

- La app v2 está en producción y funciona. Lo último publicado en la app es el PR #35 (arreglos del móvil, sw v70).
- Esa noche se exploraron unas 40 maquetas en 8 direcciones de rediseño (la «3.0»). El fundador no dio por buena ninguna como núcleo del producto y ordenó parar.
- Lo que sí le gustó: la foto real en blanco y negro a toda pantalla (la escena del cajero), el movimiento con sentido (simulaciones que se mueven), y la idea de que la pieza se escriba sola mientras investigas, aunque dijo que eso «es lo básico».
- Lo que rechazó esa noche: las propuestas de lienzo con tarjetas («más de lo mismo»), las letras huecas, «verlo todo junto» en una fila («con calzador, no escala») y los tres niveles como núcleo («para representar algunas cosas, no el core»).
- Quedó publicado de forma oculta (sin enlazar y fuera de buscadores): `andalso.news/prototipos/reportaje/` (seis temas), `niveles.html`, `nucleo.html`, `mas-alla.html` y `andalso.news/prototipos/hilo/` (herramienta real con IA, **sin probar con la IA real**).
- Pendientes que el fundador había señalado y siguen sin hacer: la ciudad de «dónde vives» no se queda guardada; cosas que se superponen al pasar el ratón por los gráficos; separar mejor educación y curiosidad; «Tus temas» como gestor de contenidos; fotos en todas las vistas.
- La lección que dejó Claude en el registro: **no hacer más rondas de maquetas**. Construir una sola cosa dentro de la app real y probarla con personas reales.

## Lo que el fundador ha pedido siempre (y conviene no olvidar)

- Que no parezca «hecho con IA»: nada de plantillas, colores chillones, flúor, corcho y chinchetas, diseño plano o achatado.
- Referencia de marca: Jot Down (texto largo, titulares grandes y elegantes, casi blanco y negro, fotografía protagonista), con un punto «underground» madrileño. Tipografías: Gloock (titulares), Newsreader (lectura), Instrument Sans (interfaz), Spline Sans Mono (datos).
- Que sea adictivo, que den ganas de volver, y que el móvil funcione tan bien como el escritorio.
- Componer y relacionar por encima de visualizar. Las vistas no deben ser el paso final.
- Hablarle en castellano, claro y sin rodeos.

## Lo que no está en este paquete y por qué

- **Claves, contraseñas, tokens y el código maestro.** No se copian nunca: el repositorio es público. `01-ACCESOS-Y-SERVICIOS.md` dice dónde está cada uno y quién puede verlo (siempre el fundador).
- **La extensión «ERA · la criba» y «ERA · tu noticia»** de noviembre, instalada en el Claude de escritorio del Mac del fundador. No está en el repositorio, y el Mac no respondía al preparar esto. Si quieres conservarla, búscala en tu Mac (extensiones de Claude Desktop) y súbela aparte.
- **Las conversaciones completas con Claude.** Están en tu cuenta de claude.ai. `06-CONVERSACIONES.md` explica cómo exportarlas y lista las que se han localizado.
