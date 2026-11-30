# Edición v2: qué cambia respecto a la v1 y por qué

Maqueta: `edicion2/index.html` (rutas: `#bienvenida`, `#portada`, `#tema`, `#conexiones`, `#noticia`, `#publica`, `#bolsillo`, `#investigar`). Hoja de sistema: `edicion2/sistema.html`. Estilos en una sola capa con tokens: `edicion2/estilo.css`. Capturas: `capturas/edicion2-*.png` (las que acaban en `-entera` son la página completa). La v1 sigue intacta en `edicion/`.

## La dirección de marca, traducida
- **El oficio de un gran diario es el suelo**: jerarquía por tamaño y no por adornos, densidad cuando toca, cada dato con su fuente al margen, cero decoración gratuita.
- **El carácter es de revista cultural independiente**, con Jot Down como referencia de tono: confianza en el texto largo, titulares grandes y elegantes, mucho aire, casi blanco y negro, fotos protagonistas en un solo tratamiento (blanco y negro, siempre lugares y objetos) y cultura seria con desenfado.
- **Portada con asimetría y escala**: en la primera visita, el lema a 130 px con la segunda frase sangrada. Con temas, un titular de 80 px sobre lo nuevo y una columna estrecha con «Lo dejaste a medias» y foto vertical. La lectura del tema y «Tu noticia» se quedan sobrias: columna de 64 caracteres, notas al margen y nada más.
- **Microcopias con voz**, en castellano de Madrid y sin pasarse: «5 recortes esperando sitio», «Lo dejaste a medias», «Casualidad, poca», «Solo habla el Gobierno… así cualquiera tiene razón», «Te quedan 2 preguntas hoy. Gástalas bien», «Cotillea uno ya montado», «Esto lo ha montado alguien con criterio… por si no te fías», «Monta el tuyo».
- **Fuera los tópicos de lo indie de plantilla**: ni grano, ni collages, ni stickers, ni máquina de escribir, ni textos girados, ni neón.

## Las críticas, una a una
1. **Portada**: dos portadas. La de primera visita (`#bienvenida`), sin sesión, con el lema grande, el campo, «Tres gestos, nada más» y un tema ya montado. La de quien ya tiene temas (`#portada`) es su edición: el campo en una línea arriba, lo nuevo en grande, «Lo dejaste a medias», el índice de temas y «Entre tus temas». El lema ya no aparece ahí.
2. **Fuera el rotulador amarillo y los recuadros de color**. «Lo tuyo» se marca con una raya vertical en el margen, como la que hace el lector a lápiz. Es el mismo signo que lleva el logotipo, y las cifras tuyas van en el color de acento. Sin cajas.
3. **Sin atrezo de periódico**: sin fecha en cursiva ni doble filete. La fecha va en monoespaciada como un dato más, y los filetes solo separan bloques (1 px de tinta para secciones, filete claro entre piezas).
4. **«Ahora» jerarquizado**: una noticia principal a 80 px con sus dos recortes y una acción, y el resto en una lista con hora, frase y verbo.
5. **Tema**:
   - Retícula de tres columnas dentro del contenido: el apartado con su número grande a la izquierda, el texto a 64 caracteres y un margen a la derecha con las relaciones («explica →», «contradice ≠», «de tu bolsillo»). El ancho se llena con sentido.
   - Solo hay foto donde aporta (1.1, al margen). Los nombres de las fuentes van en monoespaciada.
   - «Ver la fuente ↗» es una acción discreta.
   - La barra de preguntas ya no flota: en escritorio es un campo dentro de la barra de pestañas fija; en el móvil, una barra pegada abajo.
   - Las acciones son texto o un bloque verde sobrio, nunca botones de formulario.
6. **Móvil**: placeholders cortos que caben («¿Qué quieres entender?»). «Informarme / estudiar» pasa a ser una frase con la opción subrayada, sin control segmentado. Todo va en una columna, y el bolsillo e investigar suben como hojas con velo.
7. **Tipografía**:
   - Gloock (titulares): didona de alto contraste con un punto excéntrico, culta y con algo de pose.
   - Newsreader (lectura): serif de texto con tamaño óptico, muy legible.
   - Spline Sans Mono (metadatos, fechas, fuentes y cuentas): da el aire de archivo o fanzine serio y alinea las cifras.
   - Instrument Sans (interfaz): discreta para que mande el texto.
   - Escala 12,5 · 14 · 16 · 18 · 21 · 26 · 34 · 46 · 62 · 80–130 con contraste real. Lectura a 19/1,58 y 64 caracteres.
   - Todas son OFL y están alojadas en `fuentes/`.
   - Antes del encargo de marca probé Alegreya + Libre Franklin. La descarté por demasiado «literaria correcta» para la pose que se pide. Sus archivos siguen en `fuentes/`, pero la maqueta ya no los usa.
8. **Marca**: «and also» en Gloock, en minúsculas, con una raya verde entre las dos palabras. Hay versión reducida «a|a» para el icono y la extensión. La raya es el signo de «lo tuyo» en todo el sistema.
9. **Fuera**: píldoras, controles segmentados, tarjetas redondeadas con sombra, filas de tres tarjetas, versalitas grises por todas partes, iconos de librería (se usan signos tipográficos → ↗ + ≠) y colores de estado.

## Portada fija
La portada es una maqueta fija de revista: ni lienzo, ni islas, ni zoom, ni «Encajar». Los temas van ordenados con jerarquía editorial: lo nuevo, lo que dejaste a medias y un índice de temas con su avance. «Entre temas» es una frase fija y legible («El Barroco y El estoicismo se tocan en una idea: todo pasa») con su pregunta puente. Todo lo espacial (mover piezas, relacionar arrastrando) vive solo en los paneles del tema.

## Color
- **Papel** #F0ECE3: cálido sin llegar a crema.
- **Tinta** #1B1916.
- **Un único acento, verde botella #1F4D3A**: el de los toldos de las librerías de barrio y de las mesas de lectura. Marca lo tuyo, la acción principal y lo nuevo. No es rojo de alerta, ni azul corporativo, ni flúor.
- **Relaciones e IA en tinta**, sin segundo color.
- **La sala oscura de los paneles** se mantiene, ahora en negro cálido. Conexiones conserva el lienzo y las luces por tipo de relación, con la tipografía del sistema y el foco en verde.

## Lo que sigue pendiente
- Tiempo, Causa y efecto, Voces y Repaso siguen en la piel de los paneles actuales. Hay que vestirlos con este sistema en la fase 2.
- Probar Gloock con títulos largos de usuarios reales. Si un título pasa de tres líneas, bajará de escala automáticamente.
