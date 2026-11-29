# Dashboards del tema: qué tiene que poder hacer una persona para ordenarse

Prototipo: `dash.html` (abre el tema de ejemplo del apagón). Fotos de prueba en `dash-fotos/`.

## El criterio

Un dashboard de andalso no es un gráfico que se mira: es **una mesa donde se piensa**. Cada capacidad se ha juzgado con tres preguntas:

1. ¿Ayuda a **decidir** algo sobre el tema (qué importa, qué es dudoso, qué va con qué, qué falta)?
2. ¿Se hace **con el dedo** en un iPhone, sin menús escondidos?
3. ¿Deja **un siguiente paso** (una pregunta a la IA, un hueco por rellenar)?

Lo que solo da "sensación de herramienta" (colores libres, capas, estilos de línea a elegir) queda fuera.

## Conexiones: el lienzo para ordenarse (prioridad de mayor a menor)

| # | Capacidad | Por qué | Cómo se hace |
|---|---|---|---|
| 1 | **Zoom y desplazamiento de verdad**, con **zoom semántico** | Es la queja n.º 1. De lejos ves la estructura (títulos grandes, zonas); de cerca lees texto y fotos. | Rueda, trackpad (pellizco y desplazamiento), pellizco con dos dedos, botones y `F` para encajar. |
| 2 | **Foco**: al tocar una pieza, el resto se atenúa, se ven sus vecinas y la cámara vuela hacia ella | Es la forma más rápida de entender "qué tiene que ver esto con lo demás". | Toque. Se abre la ficha con sus relaciones y sus preguntas. |
| 3 | **Relacionar dibujando** desde el asa de una pieza hasta otra, y **editar relaciones** (tipo, sentido, por qué, quitar, meter algo en medio) | Relacionar es el acto central de andalso. Soltar encima sirve para empezar, pero dibujar la línea es más claro y más preciso. | Arrastra el asa (punto en el borde). Si sueltas en vacío, nace una nota unida. Toca la etiqueta de una relación para editarla. |
| 4 | **Zonas con nombre** («Causas técnicas», «Responsables») que se mueven con su contenido, se redimensionan y **se pliegan** | Es lo que más ordena: agrupar es clasificar con tus palabras. Plegar permite ver el tema a dos niveles. | Selecciona y pulsa «Agrupar» (`G`), o «Zona» en la barra. Arrastra la cabecera; esquina para redimensionar. |
| 5 | **Selección múltiple** (lazo, mayúsculas, toque largo) y mover varias a la vez | Sin ella, ordenar 20 piezas es un castigo. | Mayús + arrastrar en vacío o herramienta Lazo; en el móvil, toque largo en vacío dibuja el lazo y toque largo en una pieza la selecciona. |
| 6 | **Marcar** importante, dudosa o descartada | Ordenarse es también jerarquizar y descartar sin borrar. Importante se marca con el rotulador amarillo: si es amarillo, lo has decidido tú. | Ficha, barra de selección o teclas `1` `2` `3`. |
| 7 | **Notas tuyas**, que se unen a piezas y se **convierten en pieza o en pregunta a la IA** | Las ideas sueltas son el material de ordenarse; tienen que poder subir de categoría. | Doble toque en vacío o `N`. |
| 8 | **Huecos y propuestas visibles**: apartados vacíos como tarjetas que invitan, relaciones propuestas por la IA en discontinuo, y la barra «Sigue por aquí» | Siempre hay un siguiente paso; el lienzo nunca se queda en "ya está". | Tocar un hueco o una sugerencia lanza la pregunta al chat; la respuesta se puede añadir y cae en el mapa donde preguntaste. |
| 9 | **Ordenar automáticamente** por apartado, por fecha o por causa y efecto, con animación | Un punto de partida limpio cuando el mapa se ha desordenado. La animación deja ver qué se ha movido. | Menú «Ordenar». Tras ordenar por apartado, un toque convierte las columnas en zonas. |
| 10 | **Filtros** por apartado y por marca | Para estudiar una parte sin perder el contexto: atenúa, no oculta. | Menú «Filtrar». |
| 11 | **Deshacer y rehacer** | Sin red de seguridad nadie se atreve a reordenar. | Botones y `Ctrl/Cmd+Z`, `Mayús+Ctrl/Cmd+Z`. |
| 12 | **Traer recortes del bolsillo** arrastrándolos al mapa | Es el gesto que une la captura con la composición. | Panel «Bolsillo»: arrastra un recorte al lienzo, o pulsa «Al mapa». |
| 13 | Buscar dentro del mapa, minimapa, exportar como imagen, atajos de teclado | Herramientas de apoyo: baratas y útiles en temas grandes y para estudiar. | `/`, minimapa en escritorio, «Exportar», `?` para la ayuda. |

**Descartado o aplazado:** colores libres por pieza (las zonas y las marcas ya dicen lo que importa; colores libres generan ruido y peleas con la identidad), lazo de formas complejas en grupos anidados (zonas dentro de zonas: complejidad sin uso claro todavía), conectores con codos (curvas suaves bastan y se leen mejor).

## Tiempo

1. **Zoom solo en el eje del tiempo**: las tarjetas mantienen su tamaño y lo que se estira es el tiempo. Así **abrir un hueco** es literalmente acercarse a él, y los días apiñados se separan.
2. **Años y meses tocables**: preguntar qué pasó entonces o acercarse a ese mes.
3. **Huecos** marcados («4 meses sin piezas») que se pueden investigar o abrir.
4. **Carriles por apartado** (o una sola línea): ver a la vez qué pasó y quién habló cuándo.
5. **Hitos propios** en amarillo (tuyos), arrastrables.
6. **Poner fecha arrastrando**: las piezas sin fecha esperan abajo; suéltalas en la línea y quedan fechadas.
7. Línea de «Hoy» para situar el tema.

Aplazado: **comparar dos temas** en la misma línea (necesita un selector de temas y un segundo tema real; es la siguiente prioridad de esta vista).

## Causa y efecto

1. **Reordenar la cadena arrastrando** (en el móvil, toque largo y arrastrar).
2. **Insertar un eslabón** entre dos (escrito por ti o preguntado a la IA); los eslabones que la IA cree que faltan aparecen como huecos.
3. **Ramificar causas**: cada eslabón puede tener otras causas encima.
4. **Meter o sacar** piezas de la cadena desde «Aún fuera de la cadena».
5. Antes del primero y después del último, las preguntas «¿Qué lo provocó?» y «¿Y después?».

## Modelo de datos (todo dentro del objeto tema)

- `pos: {id: [x, y]}` posiciones de piezas y huecos (`hueco:<apartado>`).
- `notas: [{id, x, y, txt, entre: [ids], tipo: 'nota' | 'recorte' | 'eslabon', fuente?}]` (`entre` son las piezas a las que está unida).
- `grupos: [{id, nombre, x, y, w, h, color, plegado, miembros?}]`.
- `bloques[i].marca: 'imp' | 'duda' | 'desc'`.
- `rechazadas: ['a>b']` propuestas de la IA que has dicho que no.
- `hitos: [{id, fecha, txt}]` hitos propios en Tiempo.
- `causa: {cadena: [ids], ramas: {id: [ids]}}` tu cadena (si no existe, se usa `analisis.cadena`).
