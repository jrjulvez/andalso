# Acabado profesional: informe del agente de diseño (30-11-2026)

Encargo: que la web y la app dejen de parecer caseras sin cambiar lo que hace el producto. Definición del agente en `.claude/agents/disenador-web.md`. Sus tres commits ya están publicados en `main` (PR #1).

Comparativas de antes y después en `mesa/diseno/acabado/`:
`escritorio-bolsillo.jpg`, `escritorio-tema.jpg`, `escritorio-privacidad.jpg`, `movil-portada.jpg`, `movil-tema.jpg`.

## Qué delataba «hecho en casa»
1. El cajón lateral (bolsillo, invitación, traer) con la piel antigua: bordes negros de 2 px, títulos estrechos en negrita, «Cerrar» subrayado, la casilla de cada recorte tapando el título.
2. Islas sin foto con degradados morado y turquesa, y propuestas en círculos rosas discontinuos.
3. Textos de prototipo: «la mesa (maqueta)» en la pestaña, «Maqueta… sin IA detrás» al pie, «Descargar la extensión (prueba)».
4. En el móvil: hueco a la derecha de la cabecera, 48 px de margen en el tema, pestañas de vistas cortadas, «Encajar» que no cabía.
5. Páginas legales con otra tipografía (Archivo), el flúor verdoso y bordes de 2 px.
6. Botones del chat en serif, desplegables nativos y objetivos táctiles diminutos (16 px y 5 px).

## Qué se cambió
- **Tokens** en `:root`: escala tipográfica, radios, sombras, foco y tamaño táctil mínimo de 44 px. Estados de botón (pasar por encima, pulsado, desactivado) y foco visible.
- **Cajón lateral**: línea fina con una sola sombra, cabecera más limpia, recortes en tarjeta con casilla que no pisa el título y, en el móvil, hoja con esquinas redondeadas.
- **Campos** con una sola clase (`.campo`): foco en tinta con halo ámbar y etiqueta accesible; desplegables con flecha propia.
- **Islas sin foto**: el color del tema muy suave con la inicial en ese color, sin degradados. Las propuestas, en gris neutro.
- **Chat**: interfaz en Instrument Sans y Newsreader solo para lo que se lee.
- **Móvil**: cabecera sin hueco, tema a todo el ancho, pestañas que caben y «Encajar» como icono de 44 px.
- **Páginas legales** con la piel de la app. El texto no se ha tocado.
- **Contraste**: sin fallos de nivel AA en la piel de la app.

## Propuestas pendientes (decide el fundador)
- [ ] **Reescribir «Sobre and also» y «About»**: aún describen el producto antiguo («explica lo que te llega por WhatsApp»). Hay que contarlo con el lema y el producto actual.
- [ ] **«+ Clavar» en la cinta y «Clavar en esta mesa» en el bolsillo**: hablan de corcho y llevan a la mesa antigua. Propuesta: renombrarlos a «Abrir como tema» o «Llevar a un tema» y que abran el tema.
- [ ] **Limpiar el CSS acumulado**: hay cuatro capas (corcho, c2, r3 y acabado). Conviene borrar las reglas muertas del corcho (`.pin`, `.recorte`, `.balance`, `.pv-*`, `.in-bloque`…). Es más ligero y evita sorpresas.
- [ ] **Paneles en el móvil**: «Causa y efecto» parte en dos líneas en la cabecera oscura.
- [ ] **Isla del ejemplo cuando falla Wikimedia Commons**: queda un disco liso; usar una foto local de respaldo.

## Solapes que vio (para la auditoría de usabilidad)
- **Móvil**: la tarjeta fija «Mira un tema ya compuesto» tapa el principio de «Tu bolsillo» en el lienzo. Los avisos también caen encima de ella.
- **Etiqueta «2 recortes encajan»**: puede salirse por la derecha cuando la isla está pegada al borde.
- **Cajón abierto en escritorio**: tapa islas y recortes sin un velo que separe.
- **Cinta «Ahora» en el móvil**: ocupa 80 px fijos sobre cualquier vista, incluido el cajón.
