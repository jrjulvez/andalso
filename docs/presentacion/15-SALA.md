Estado: terminado, con la revisión de marca pendiente (05-12-2026, director creativo). La maqueta y las capturas están hechas y probadas: 37 comprobaciones bien y 0 mal, sin errores de consola. En esta sesión no había forma de lanzar al agente `marca`, así que la revisión de marca que va abajo la he hecho yo con su lista de control. Hay que pasársela a él antes de enseñarla (ver § 6).

# 15 · La sala, una maqueta que se toca

Quién la firma: el director creativo. Para quién: el fundador y la prueba con cinco estudiantes.
- **Maqueta**: `app/maqueta/ideas/sala.html`, un solo archivo. No llama a la IA y no usa CDN. Para verla: `python3 -m http.server 8769` desde la raíz y abrir `http://localhost:8769/app/maqueta/ideas/sala.html`.
- **Capturas**: `docs/presentacion/capturas/sala/`, 16 de escritorio (1440x900) y 15 de móvil (390x844, táctil).
- **Prueba**: `docs/presentacion/capturas/sala/prueba-sala.js`. Hace las comprobaciones y saca las capturas. La he dejado junto a las capturas porque no podía escribir en `herramientas/pruebas/`; si se quiere allí, se mueve tal cual.

## 1. Qué es

Es el tema 7 de un estudiante, «Las Cortes de Cádiz y la Constitución de 1812» (recorrido 5 de `05-PRODUCTO.md`), montado para recorrerlo como un museo. Tiene cinco salas en orden y una sexta que es la tuya:

| Sala | Época | La pieza grande |
|---|---|---|
| 1 · Antecedentes | 1808-1810 | una fecha: **1808** (empieza a medias, como el epígrafe vacío del recorrido 5) |
| 2 · Las Cortes | 1810-1813 | un lugar: **Isla de León** |
| 3 · La Constitución | 1812 | una fecha: **1812** |
| 4 · La caída | 1813-1814 | un documento: «nulos y de ningún valor ni efecto, ahora ni en tiempo alguno» |
| 5 · Vuelve dos veces | 1820-1837 | una cifra calculada: **6,5 años** en vigor, en tres veces, con su línea de tiempo |
| 6 · Tu sala | lo que añadirías | tus notas y lo que traigas de otras salas |

Cada sala tiene cinco partes:
- la pieza grande y su cartela;
- las piezas de la sala, ordenadas por fecha;
- lo dicho, con nombre;
- lo que no se sabe;
- tus notas.

Todo va en el pliego oscuro de `04-ASPECTO.md`, bajo una cabecera en papel. No hay ninguna imagen: la pieza grande es tipografía, así que no hay licencias que revisar ni riesgo de que salgan personas.

## 2. Qué se puede hacer

| Encargo | Cómo se hace en la maqueta | Comprobado |
|---|---|---|
| Entrar en una sala | Con «Entrar en la primera sala», con un clic en el plano o con las teclas 1 a 6 | Sí |
| Pasar a la siguiente y volver | Con los enlaces de abajo («sala siguiente» y «sala anterior»), las flechas del teclado, deslizando el dedo a los lados o con el botón Atrás del navegador (cada sala tiene su dirección, `#sala-3`) | Sí, en escritorio y en móvil |
| Ver cada pieza: el hecho, con su fuente y su fecha | Cada pieza lleva su fecha en mono, el hecho, su estado y los palotes. Al tocar «2 fuentes» se abren las fuentes, con enlace | Sí |
| Mover una pieza de sala | De tres formas. «Llevar a otra sala» abre la lista de salas (con teclado, ratón o dedo). En escritorio, la pieza se arrastra hasta una sala del plano. Y si una pieza no es de la época de su sala, se propone: «Es de 1808, de antes de esta sala. Llevar a «Antecedentes»». Todas se pueden deshacer | Sí, las tres, más deshacer |
| Añadir una nota tuya, en verde | En cada sala, «Algo tuyo en esta sala» y «Guardar nota». La nota lleva la raya en verde claro. Tu sala reúne además las notas de las otras salas, con su enlace | Sí |
| Teclado, ratón y dedo | Flechas, del 1 al 6 y Escape para cerrar el menú (el foco vuelve a su botón). Arrastrar con el ratón. Deslizar con el dedo. Zonas de toque de 44 px en el móvil | Sí |
| `prefers-reduced-motion` | Sin ella, el paso de sala se anima en 240 ms y la raya de una nota nueva crece en 180 ms. Con ella no se anima nada (se ha medido que no queda ninguna animación) | Sí |

Lo que pasa con lo que mueves y escribes se guarda en el navegador. Al pie hay un enlace para volver a la maqueta del principio.

**El plano es lo que hace que no parezca una presentación.** Es el riesgo que señalaba el 07. El plano está siempre a la vista, arriba. Las salas son habitaciones con puertas y una entrada, y cada habitación crece con lo que tiene dentro: al llevar dos piezas a «Antecedentes», la sala se ensancha y deja de decir «a medias». El recorrido se ve, se toca y cambia con lo que haces.

## 3. El contenido: solo hechos con fuente

Las 27 piezas se miraron el 05-12-2026 en las fuentes del colofón:
- el Congreso de los Diputados: «Hace 200 años», las crónicas de septiembre de 1810 y de febrero de 1811, y la del Trienio;
- la Biblioteca Virtual Miguel de Cervantes: las cronologías de 1812 y del Trienio;
- el texto de 1812, en la transcripción de la Universidad de Barcelona;
- dos materiales de la Universidad Carlos III;
- Vozpópuli;
- Wikiwand.

El estado de cada pieza lo calcula el código a partir de sus fuentes; no se escribe a mano:
- **confirmado**: una fuente oficial (o el propio texto de 1812), o dos fuentes de las que al menos una es de referencia;
- **sin confirmar**: una sola fuente;
- **sin comprobar**: ninguna fuente;
- **en disputa**: cuando las fuentes chocan.

Resultado: 16 piezas confirmadas, 10 con una sola fuente o ninguna, y 1 en disputa. La cabecera lo cuenta tal cual.

Lo que las fuentes no dicen igual se enseña:
- **La jura de 1820**: el 9 de marzo, en palacio, según la Biblioteca Cervantes; el 9 de julio, ante las Cortes, según el Congreso. Va *en disputa*. Por eso la cifra de la sala 5 dice 6,5 años y la cartela añade que, contando desde julio, salen 6,2. Los dos números se calculan con las fechas de las piezas.
- **Riego**: Las Cabezas de San Juan, en la provincia de Sevilla según el Congreso y en la de Cádiz según la otra fuente.
- **El final del Trienio**: el 1 de octubre de 1823 (el decreto) o el 29 de septiembre (lo que acuerdan las Cortes).
- **Los 102 diputados de la primera sesión**: la propia web del Congreso avisa de que esas cifras son discutibles. Va en «Lo que no se sabe».
- **El texto de 1812**: se cierra con fecha del 18 de marzo y se promulgó el 19.
- **Sin comprobar**: que la Constitución sirviera de modelo fuera de España, y el origen del grito «¡Viva la Pepa!». Se dice así.

**Una diferencia con el 05.** El recorrido 5 dice «unos seis años en vigor». Con las fechas de las fuentes salen entre 6,2 y 6,5. Conviene corregir el 05.

**Neutralidad.** Los dos lados de 1814 salen con sus palabras: el decreto de Valencia y el Manifiesto de los Persas frente a la Constitución, que se cita en el artículo 3 (la soberanía) y en el 12 (la religión). Ningún texto de la interfaz los juzga. Las únicas personas que se nombran son figuras históricas públicas (Fernando VII, Riego, Argüelles, el duque de Angulema), y solo en los hechos y en lo dicho.

## 4. Las tres revisiones de las capturas, contra los 17 criterios

**Primera vuelta** (capturas iniciales):
- El plano fijo ocupaba 265 px de alto en escritorio y dejaba una franja vacía. En el móvil, con la ayuda dentro, se comía 240 de los 844 px de la pantalla. → La ayuda sale del plano, que se queda en 104 px en escritorio y en 60 en el móvil (C1, C14).
- «Antecedent…» y «a…» salían cortados en el plano. → Cada sala tiene un ancho mínimo (C14).
- Dos titulares gigantes compitiendo: el nombre de la sala y la pieza grande. → El nombre de la sala baja a 44-68 px y la protagonista es la pieza (C5).
- «Ver las fuentes» se repetía debajo de cada pieza, la línea repetida que prohíbe el 04 § 9. → Se quita: las fuentes se abren tocando el recuento («2 fuentes») (C12).
- En la línea de las tres vigencias, los años se montaban sobre «12,9 años sin ella». → Las etiquetas van en tres filas, el tramo dudoso de 1820 va en discontinuo con su leyenda, y en el móvil se quitan los años sueltos (C14).
- «5 piezas más la grande» era una coletilla. → «5 piezas».

**Segunda vuelta:**
- Las piezas salían en el orden de los datos y no en el de la historia (1810 antes que 1808, el artículo 384 antes que el 3). → Van por fecha, y los artículos, por número (C3: ordenar es entender).
- Tu sala estaba casi vacía y llevaba dos filetes seguidos. → Ahora reúne «Lo tuyo en las otras salas», con enlace a cada una, y se quitó el filete repetido (C2).
- «Llevar a otra sala» en blanco, en todas las filas, gritaba. → Pasa a gris y se enciende al pasar el ratón o al abrirlo (C12).

**Tercera vuelta** (con la lista de control de marca, § 6):
- Las zonas de toque del móvil medían 33 px. → Ahora miden 44, y el subrayado se queda pegado al texto.
- El texto de ejemplo del campo de notas tenía poco contraste. → Se aclara.
- «Entendido» pasa a «Cerrar».

**Lo que deja la maqueta, criterio por criterio:**

| Criterio | Qué aporta |
|---|---|
| 1 · Intuitiva | Un plano y dos enlaces. No hace falta leer la ayuda, que se dice una vez y se cierra |
| 2 · Volver | La sala a medias y Tu sala con preguntas abiertas («¿Por qué en Cádiz y no en Madrid?») |
| 3 · Relacionar | Ordenar las piezas por salas ya es relacionar. La pieza fuera de su época enseña que el orden importa |
| 5 · Disruptiva | No se parece a una lista ni a una presentación: un plano de museo que cambia con lo que haces |
| 6 y 7 · Original | No conozco ninguna herramienta de estudio que monte tus fuentes como un recorrido por salas (por comprobar con la competencia de 03) |
| 11 · Poca inversión | 0 €. Usa lo que ya está desgranado, sin IA |
| 12 · Que no parezca hecha con Claude | Sin tarjetas, sin píldoras, sin iconos de librería ni degradados; flechas en SVG; las cuatro familias del repositorio, con todos sus glifos comprobados |
| 14 · Profesional | Sin solapes, sin scroll horizontal (1440 de 1440 y 390 de 390) y 0 errores de consola |

Todo esto se mide en `prueba-sala.js`.

## 5. Lo que propongo para la prueba con cinco estudiantes

- **La tarea**: «Repasa el tema 7 para el examen». Sin explicarles nada.
- **Qué se mira**:
  - si llegan a la sala 6 sin ayuda (el umbral del 07: la mitad de las visitas llega a la última);
  - si mueven al menos una pieza por su cuenta (la propuesta de «Antecedentes» está para eso);
  - si escriben una nota;
  - si entienden «sin confirmar» y «en disputa» sin leyenda.
- **Se da por buena** si cuatro de cinco llegan al final y tres de cinco mueven o escriben algo.
- **Se descarta**, como dice el 07, si no llegan al final. Antes de descartarla, probaría quitando la sala 5 (la más densa).

## 6. Revisión de marca

**Lo que pedía el encargo**: lanzar al agente `marca` para que diera su visto bueno. En esta sesión no tenía la herramienta para lanzar otro agente, así que no lo he podido hacer. **Su visto bueno queda pendiente.** Para que no quede sin revisar, he pasado yo su lista de control (`marca/REVISION.md`) y `marca/VOZ.md`, y he aplicado lo que encontré (tercera vuelta del § 4).

| Bloque de `REVISION.md` | Resultado |
|---|---|
| 1 · Principios | Cumple: sin fotos; sin personas privadas; neutralidad; ningún dato sin fuente (lo que no la tiene dice «sin comprobar»); nada inventado como real (las dos notas de ejemplo van como tuyas) |
| 2 · Identidad | Cumple: un solo acento (el verde claro, solo para lo tuyo y para guardar la nota); cada familia en su papel; sin plantilla; contraste AA en la sala; 44 px en el móvil; el movimiento del 04 § 8 y `prefers-reduced-motion` |
| 3 · Voz | Cumple: comillas latinas, sin emojis, botones con verbo, nada de «motor», «IA», «USD» ni identificadores en la interfaz (la IA solo sale en la nota de maqueta). Duda: «Vuelve dos veces» como nombre de sala, que es una licencia de titular |
| 4 · Producto | La IA no coloca nada sin un gesto: la propuesta de mover es un botón. Lo que no existe no se anuncia: no hay «Compartir la visita». «Llenar «Antecedentes»» dice lo que gastaría y, en la maqueta, que no pregunta |

**Lo que le pediría mirar a marca**: el nombre «Vuelve dos veces»; si la sala va en el pliego oscuro entera o solo la pieza grande; y la línea de la cabecera «Con una sola fuente o ninguna».

## 7. Dudas que quedan

- **La lista de piezas es, en el fondo, una lista.** La pieza grande, el plano y la sala que crece le dan carácter, pero las piezas de cada sala siguen siendo filas. En la versión de verdad (a 6 meses) las colgaría como en una pared: piezas que se colocan en el espacio de la sala y no en una lista. Aquí no lo he hecho para no caer en el lienzo que se mueve.
- **Diez piezas con una sola fuente** son muchas para historia asentada. En la app, «Confirma con otra fuente» las subiría, a una pregunta cada una.
- **El arrastre con el dedo** no está: en el móvil se mueve con «Llevar a otra sala». Si los estudiantes lo buscan, se añade con una pulsación larga.
- **Contradicción con el 07**: proponía una maqueta de la caída de Constantinopla. El encargo pide Cádiz, y la he hecho con Cádiz.
