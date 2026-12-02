# Replanteamiento de and also (01-12-2026)

Todo lo anterior queda como aprendizaje. Esto es lo que se construye a partir de ahora. Manda sobre el diseño y la estructura anteriores; la metodología del bucle (`METODOLOGIA.md`) sigue siendo cómo se mide.

## Lo que hemos aprendido

1. **El tema no es un artículo: es un escenario.**
   - Cajas apiladas con texto = «plano», «silos», «más de lo mismo».
   - Un mapa, un campo o un museo que crece delante de ti = «embobado».
   - El texto pasa a segundo plano: aparece al tocar algo.
2. **Cada tema tiene su escenario:**
   - el café o la Navidad, un mapa;
   - el Madrid, un campo;
   - la historia, un museo en el tiempo;
   - Kundera y una película, una constelación de ideas;
   - un viaje, un mapa con un plan por días.
   Nada de gráficos fijos iguales para todos.
3. **Preguntar = añadir una capa al escenario, no un capítulo de texto.** Cada respuesta enciende puntos, dibuja rutas, añade jugadores o salas, y lo hace con animación solo al nacer.
4. **Lo construye la persona.** Pone sus puntos, mueve a sus jugadores, conecta ideas y decide. and also da la base, las herramientas y su opinión.
5. **Verdad o nada:**
   - Lo que cambia (plantillas, carteleras, fechas, precios) solo vale con búsqueda reciente y fecha.
   - Antes de pintar, una pasada de verificación.
   - Citas solo literales.
   - Calendario real.
   - Las hipótesis, marcadas.
6. **Todo se conecta.** Lo que comparten tus temas (lugares, personas, épocas, ideas) los une. Tu diario es tu mundo: todos tus escenarios conectados.
7. **Se juzga funcionando,** en andalso.news y por el fundador, no con capturas ni informes largos.

## Qué es la app a partir de ahora

- **Tu mundo (portada).** Tus temas como escenarios vivos, unidos por lo que comparten, con el campo para abrir uno nuevo.
- **Un tema = un escenario a pantalla completa:**
  - el dibujo protagonista;
  - tu hilo de preguntas como capas que puedes encender y apagar;
  - una línea del tiempo cuando el tema la tiene;
  - una ficha al tocar cualquier elemento, con su historia, su fuente y de qué tirar;
  - tus herramientas para poner, mover y conectar;
  - y una pregunta siempre a mano.
- **Escenarios (motor común, dibujo propio):**
  1. **Mapa:** lugares, rutas, épocas. Café, viajes, eventos, geopolítica, historia de lugares.
  2. **Campo:** jugadores, posiciones, conexiones. Fútbol y deportes de equipo.
  3. **Museo:** salas en el tiempo con hechos, personajes y escenas. Historia y biografías.
  4. **Constelación:** ideas, obras y autores unidos por relaciones. Filosofía, cine, literatura, ciencia.
  5. **Plan:** calendario más mapa. Planes, viajes, estudio por días.
- **Tu noticia** sigue: el escenario se puede convertir en pieza para compartir.

## Cómo responde la IA

La IA ya no escribe capítulos, sino **capas**. Con cada pregunta, devuelve el escenario elegido en la primera pregunta y una capa con:
- elementos tipados (lugar, persona, hecho, obra, idea o jugador, con coordenadas, fecha, posición o tipo de relación);
- enlaces entre elementos y con lo que ya hay;
- la ficha corta de cada elemento;
- puertas para seguir.

Después, la pasada de verificación (ya hecha en la vuelta 2) comprueba cada dato.

## Fases (cada una se prueba en vivo antes de pasar a la siguiente)

| Fase | Qué se construye | Prueba del fundador |
|---|---|---|
| 1 | Motor de escenarios + **Mapa** con IA real, capas, ficha, línea del tiempo y tus puntos | Café, Navidad con niños y un viaje |
| 2 | **Campo** y **Constelación** | El Madrid; Kundera y una película |
| 3 | **Museo** y **Plan** | Constantinopla; un fin de semana |
| 4 | **Tu mundo:** temas conectados por lo que comparten | Dos temas que se tocan |
| 5 | Sustituye a la app actual (cuenta, bolsillo, sincronización, Tu noticia) | Publicación |

## Qué se retira
- El artículo por capítulos de «vivo». Lo que funcionó (verificación, calendario, pizarra editable) pasa al motor de escenarios.
- Los apartados fijos.
- Los paneles genéricos como punto de llegada. Conexiones, Tiempo y Causa se reinterpretan como escenarios.

## Estado (02-12-2026)
- Fases 1 a 4 montadas en `mesa/escenario/`:
  - `motor.js` (prompt, lectura y verificación);
  - `app.js` (lo común y las cinco vistas);
  - `index.html` (estructura y look «Noche»).
- En la primera pregunta, la IA elige el escenario (mapa, plan, campo, constelación o museo).
- Herramientas de cada escenario para poner lo tuyo:
  - el campo: jugadores que se arrastran, banquillo, formaciones, relacionar y «¿qué te parece mi once?»;
  - la constelación: mover ideas, añadir y relacionar con tipo;
  - el museo: tu nota en una sala;
  - el plan: agenda por días, reordenar y cambiar de día.
- Tu mundo es la portada: los temas se unen por lo que comparten.
- Fase 5:
  - andalso.news entra ya en los escenarios;
  - cuenta, sincronización (temas con `esc:1` en `/temas`), bolsillo y cupo;
  - la mesa anterior sigue en `/mesa/` e ignora estos temas.
  - **Tu noticia** sale del propio escenario, sin gastar IA:
    - cada capa es un apartado, cada elemento un párrafo con su fuente;
    - hipótesis y leyendas van a «Lo que no se sabe»;
    - lo tuyo tiene apartado propio;
    - un cartel de 1200×630 dibujado con el escenario sirve de imagen para redes y encabeza la página pública (`/n/<id>`).
- Pruebas con IA real: `docs/bucle/escenarios/` (café, Navidad, Lisboa, Madrid, Kundera y Perfect Days, Constantinopla, Oporto).
