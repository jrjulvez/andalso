# Evaluación para un rediseño completo (08-12-2026)

Pedido del fundador: «Haz una evaluación para hacer un rediseño completo que se adapte y mejore lo que hemos construido».

Base: capturas de `mesa/v2/` en escritorio (1440×900) y móvil (390×844) de los ejemplos de Constantinopla, libre albedrío y la Constitución de 1978 en todas sus vistas. También la ficha, «Ponte a prueba», «Tu mundo» y las páginas de la casa, medidas con Playwright sobre el DOM. Todo sin IA, 0 € gastados.

## Conclusión

**Lo de dentro funciona y es lo que nos distingue.** Lo que hay que rediseñar es el marco: hoy la interfaz le quita espacio y atención al tema.

- **Qué se conserva.** El esquema que crece, las seis formas de verlo, la ficha con fuentes, «Ampliar», «Ponte a prueba» y los hilos personales. Sus pruebas siguen valiendo.
- **Qué se rehace.** La carcasa: cabecera, barra de mando, selector de vistas, ficha, «Tu mundo», las páginas de la casa y el móvil.
- **Sobre qué se monta.** Un sistema de diseño único que hoy no existe.

| Medida (ejemplo de Constantinopla, vista Esquema) | Escritorio | Móvil | Objetivo |
|---|---|---|---|
| Pantalla para el lienzo | 61 % | 57 % | 85 % / 80 % |
| Cabecera | 100 px (11 %) | 183 px con las pestañas (22 %) | 56 px / 52 px |
| Mandos de abajo | 248 px (28 %) | 184 px (22 %) | 72 px / 96 px |
| Controles a la vista fuera del lienzo | 31 | 28 | 8 o menos |
| Palabras fijas de interfaz | 137 | 117 | menos de 25 |

## Lo que funciona y se queda

1. **El look «Noche».** Fondo tinta, ideas que brillan por capas y ningún flúor. Es propio y no parece una plantilla.
2. **Las formas.** Línea del tiempo, causa y efecto en columnas y posturas en dos ejes son de lo mejor de la app. La causa y efecto de 1978 se entiende de un vistazo.
3. **El centro con su estado.** «comprobado» y «se discute» dan confianza sin convertir la app en un verificador.
4. **La ficha.** Primero la afirmación, luego el matiz y después las fuentes.
5. **«Sigue por aquí · Pensado para ti».** Los hilos tienen tipo («Para entenderlo», «La otra postura») y salen del tema.
6. **«Te espera» en «Tu mundo».** Es el gancho para volver.
7. **Las páginas de la casa.** Bien compuestas como texto, aunque con otra marca.

## Lo que falla

### 1. El tema no es la pantalla

- **Arriba.** La cabecera repite siempre el lema, una explicación de dos líneas, el perfil (¿Tú? ESO · Bachillerato · Universidad · Curiosidad) y «Vivo en».
- **Abajo.** Hay cuatro bandas:
  - las vistas, con su explicación y el zoom;
  - tres hilos a todo el ancho;
  - el campo de traer;
  - nueve «otros ejemplos».
- **El resultado.** En el Esquema, la llave de «Quién lo cuenta» queda cortada bajo la fila de vistas. Es justo lo contrario de lo que pide `CONCEPTO.md`: la visualización como recompensa.

### 2. Todo pesa lo mismo

Hay cinco filas de mando con el mismo gris y el mismo tamaño. No se ve qué es lo primero que hay que hacer:

- tocar una idea;
- tirar de un hilo;
- traer algo nuevo;
- cambiar de vista;
- ponerse a prueba.

La prueba de los 5 segundos (pregunta 1 de la vara) se aprueba por el titular, pero el ojo no sabe adónde ir después.

### 3. Los solapes vuelven una y otra vez

Visto hoy:

- **«Ponte a prueba».** El banco de piezas tapa ideas del esquema y la fila de vistas pisa el rótulo «Quién lo cuenta».
- **«Tu mundo».** La fila del perfil se transparenta detrás del titular grande.
- **Mapa.** «Sin lugar» es una columna que flota encima del mar.
- **Móvil.** Las pestañas se cortan («squema», «Caus») y la tarjeta de «Las ideas» queda cortada a la derecha.

Cada arreglo ha sido un parche. Por eso reaparecen.

### 4. Tres marcas en una casa

- **Las páginas de la casa.** Papel cálido, Gloock grande y verde botella (Edición v2).
- **La app.** Noche.
- **«Tu mundo».** Un tercer estilo: portada centrada de titular enorme y píldoras.

Quien entra por «Sobre and also» y pulsa «Probar» salta de una revista clara a una sala oscura.

### 5. Deuda de diseño en el código

En `mesa/v2/index.html` (CSS dentro del HTML) y `esquema.css`:

- 62 colores en hexadecimal y 127 en rgba;
- 58 tamaños de letra distintos;
- 26 niveles de `z-index` (del 1 al 900);
- 89 estilos puestos desde JavaScript.

Sin piezas comunes, cada pantalla resuelve sola la ficha, la píldora o la barra.

### 6. El móvil es la versión estrecha del escritorio

- La cabecera ocupa tres líneas, más las pestañas.
- La ficha tapa toda la pantalla y empieza por un botón verde.
- **Una promesa rota.** Al ampliar una idea sin cuenta, el tema hijo nace vacío: «Para que crezca, entra». Para el estudiante, que es el público principal, el móvil debería ser la pantalla de diseño.

### 7. La ficha mezcla tres voces

Monoespaciada para etiquetas, estado, fuentes y «Lo dice:», serif para leer y sans para títulos. Las fuentes salen como una ristra de enlaces subrayados en mono y la fuente principal se repite.

### 8. Navegar no tiene un modelo claro

Para moverse hay cinco piezas sueltas:

- «Tus temas ▾»;
- el logo, que lleva a «Tu mundo»;
- «← Volver a tu tema»;
- el bolsillo, dentro de «Tu mundo»;
- la cuenta.

Atrás y adelante ya funcionan (08-12), pero falta decir con claridad dónde estoy y qué más tengo.

## La propuesta

### Principios

1. **El tema es la pantalla.** En reposo, la interfaz ocupa como mucho el 15 % y se aparta mientras miras.
2. **Una sola barra de mando**, abajo y al centro. En reposo es «Pregunta algo y mira cómo crece»; al tocarla, enseña los hilos y la opción de traer otro tema.
3. **Explicar una vez.** El lema y el «esto es un ejemplo» salen en la primera visita y se pliegan al primer gesto.
4. **Un solo sistema de diseño** para la app, «Tu mundo», las páginas de la casa y la 404.
5. **El móvil primero.** Se diseña a 390 px y se abre a escritorio.
6. **Nada se pisa por construcción.** Cuatro capas fijas (lienzo, mandos, hojas, avisos) y una prueba automática de solapes en cada vista y en los dos tamaños.

### Pantallas

| Pantalla | Hoy | Propuesta |
|---|---|---|
| **Primera visita** | El ejemplo con la cabecera explicativa y el perfil | El ejemplo crece delante, a pantalla completa. Una frase y el campo de traer en el centro. Al primer gesto, todo se pliega a la barra. |
| **Tema (escritorio)** | Cabecera de 100 px y cuatro bandas abajo | Arriba a la izquierda, título y miga del tema padre. Arriba a la derecha, un selector de vista («Esquema ▾») y «Ponte a prueba». Abajo, la barra única con tres hilos plegados encima. La ficha es una hoja lateral de 400 px que empuja el lienzo, no lo tapa. |
| **Tema (móvil)** | Tres líneas de cabecera, pestañas cortadas y ficha a pantalla completa | Cabecera de una línea (título y vista). La ficha es una hoja inferior con tres alturas (vistazo, leer, entera) y el lienzo sigue a la vista. Los hilos van en una fila deslizable encima de la barra. |
| **Ponte a prueba** | El banco tapa el esquema | Modo propio: la barra se convierte en el banco de piezas y el lienzo se ajusta al espacio libre. |
| **Tu mundo** | Portada centrada de titular gigante y perfil transparentado | Tu biblioteca: «Te espera» arriba, tus temas (lista o mapa), el bolsillo como columna y los ejemplos al final. El titular es pequeño. |
| **Perfil (ESO, vivo en…)** | Siempre en la cabecera | Se pregunta una vez, cuando hace falta (en el primer hilo personal), y se cambia en «Tu cuenta». |
| **Ampliar sin cuenta** | El tema hijo nace vacío | El hijo nace con las ideas que ya tiene el padre sobre esa idea, sin IA. Para que crezca de verdad, se entra. |
| **Páginas de la casa y 404** | Papel (Edición v2) | El mismo sistema. Noche por defecto, con una variante de lectura clara para textos largos y para imprimir un esquema. |

### Sistema de diseño

- **Color.** Se mantienen los tonos de `docs/LOOK.md`, reducidos a fichas (tokens):
  - 3 superficies: noche, cristal y hoja;
  - 3 tintas: hueso, secundario y tenue;
  - 6 colores de capa;
  - el verde para lo tuyo;
  - 1 color de aviso.
- **Letra.**
  - Instrument Sans para manejar y titular.
  - Newsreader para todo lo que se lee: el resumen de cada idea y la ficha.
  - Spline Sans Mono solo para fechas y cifras, no para etiquetas ni fuentes.
  - Gloock solo en el logotipo.
  - Escala de seis tamaños: 12, 14, 16, 20, 28 y 44.
- **Piezas comunes.** Barra, píldora, hoja (lateral o inferior), tarjeta de tema, fila de fuente y aviso. Cada una vive en un archivo de estilos, no dentro del HTML.
- **Movimiento.** Una sola curva y tres duraciones (160, 280 y 600 ms). La cámara vuela y las ideas nacen; nada más se mueve. Todo se apaga con `prefers-reduced-motion`.

### Plan por fases

Cada fase se publica sola y no gasta IA, porque se prueba con los ejemplos grabados. Las pruebas actuales (`esquema.js`, `escenario16`, `escenario17`, hilos, articular) siguen en verde y se añade una de solapes con cajas del DOM.

| Fase | Qué | Esfuerzo | Lo que cambia para el usuario |
|---|---|---|---|
| 0 | Fichas de diseño y CSS fuera del HTML, sin cambio visual; capturas de referencia | 1 día | Nada (cimientos) |
| 1 | Carcasa del tema: cabecera mínima, barra única, selector de vista y ficha como hoja | 2-3 días | El lienzo pasa del 61 % al 85 % |
| 2 | Móvil: hoja inferior, cabecera de una línea e hilos deslizables | 2 días | La app se usa de verdad en el móvil |
| 3 | Primera visita y «Tu mundo» como biblioteca; perfil en contexto | 2 días | Se entiende y se vuelve |
| 4 | Páginas de la casa y 404 en el mismo sistema | 1 día | Una sola marca |
| 5 | Pulido por vista: «Sin lugar» del mapa, banco de «Ponte a prueba» y la ficha con una sola voz | 2 días | Nada se pisa |

### Riesgos

- **Las pruebas usan los selectores actuales.** Se mantienen los `id` y se cambia el aspecto, no la estructura de datos.
- **Que acabe pareciendo hecho con IA.** La vara es la de siempre (`CONCEPTO.md`, siete preguntas), con críticas de diseño y de estudiante al final de las fases 1 y 3.
- **Que el rediseño se coma el producto.** El motor, las formas y el contenido no se tocan.

## Lo que tienes que decidir

1. **¿Las páginas de la casa pasan a Noche?** Recomendado: sí, con la variante clara para leer.
2. **¿El perfil sale de la cabecera** y se pregunta en contexto? Recomendado: sí.
3. **¿Los otros ejemplos salen del tema** y se quedan en la primera visita y en «Tu mundo»? Recomendado: sí.
4. **¿Ampliar sin cuenta crea el hijo con lo que ya hay?** Recomendado: sí.
5. **¿Empezamos por las fases 0 y 1** y lo enseñamos antes de seguir? Recomendado: sí.

## Hecho el 08-12-2026 (tarde): fases 0-2 de la carcasa, sin publicar

El fundador aceptó las cinco recomendaciones («Adelante con todo»). En la rama de trabajo, sin publicar hasta su «sí»:

- **Fase 0 (parcial).** `mesa/v2/marco.css`, fuera del HTML, con fichas de diseño (superficies, tintas, seis tamaños de letra, una curva y tres duraciones). Lo viejo de `index.html` sigue y se irá pasando a las fichas.
- **Fase 1.** Cabecera de una línea (logotipo, miga «← De…» y título con sus temas; a la derecha la vista, «Ponte a prueba», ideas clave y cuenta). Selector de vista arriba (`#bvista`, `pintaVista()` en `app.js`, que pulsa los botones de siempre del visor, escondidos pero en el DOM). Una sola barra abajo: tres hilos plegados encima del campo. La ficha, hoja a la derecha de 400 px.
- **Fase 2.** Móvil: cabecera de una línea (título y vista; «Ponte a prueba» y la cuenta dentro de los menús). La ficha es una hoja inferior que deja el esquema a la vista (asa: toque para subirla). «Ponte a prueba»: la barra se convierte en el banco de piezas.
- **Decisiones aplicadas.** El perfil sale de la cabecera y va junto a los hilos que cambia (2). Los otros ejemplos, solo en la primera visita y hasta el primer gesto (3). La explicación de la primera visita se pliega al primer gesto también en el escritorio.
- **Medido (Constantinopla, tema propio, línea del tiempo):** cabecera 56 px (antes 100) en escritorio y 52 px (antes 183) en móvil; lienzo libre entre cabecera y barra: 74 % y 73 % (antes 61 % y 57 %). Objetivo 85 % / 80 %: falta el perfil en contexto de verdad (fase 3), que hoy ocupa una fila.
- **Pruebas:** `escenario16.js` todo bien (ajustada a la decisión 3); `escenario17-capturas.js` sin fallos en lo que se ha visto.
- **Falta:** fase 3 («Tu mundo» como biblioteca, perfil en el primer hilo personal, ampliar sin cuenta con lo que ya hay), fase 4 (casa y 404 en el mismo sistema) y fase 5 (pulido por vista y la ficha con una sola voz).
