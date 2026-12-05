Estado: fase 4 hecha (05-12, agente de paneles), sin commit; ver § 8. Antes: terminado (05-12, cuenta principal). Motor (láminas, diario, huecos) con sus pruebas, los tres ejemplos del núcleo 2, `app/laminas/` con su página de prueba, la prueba de Playwright (72 de 72, escritorio y móvil táctil, 0 errores de consola) y las capturas revisadas tres veces. Las 116 pruebas de las vistas siguen pasando. Lo que falta está en el § 7.

# 10 · Las láminas, el diario y el ejemplo del núcleo 2

Encargo: `docs/equipo/encargos/10-laminas.md`. Contrato: `05-CONTRATO.md` § 2.4, § 2.5, § 3.7, § 3.8, § 3.10 y § 4.2. Recorridos: `05-PRODUCTO.md` § 2.3 (el fichaje) y § 2.6 (la Navidad con niños). Todo funciona sin IA. En las pruebas no se ha llamado a ninguna IA real.

## 1. Qué hay

| Pieza | Archivo | Prueba |
|---|---|---|
| La guarda de las láminas (§ 3.7) | `motor/laminas.js` | `herramientas/motor/laminas.test.mjs` |
| El diario y lo que vence (§ 3.10) | `motor/diario.js` | `herramientas/motor/diario.test.mjs` |
| Los huecos (§ 3.8) | `motor/vistas.js` (solo se añade `huecos`) | `herramientas/motor/vistas.test.mjs`, también contra las vistas en el navegador |
| Las láminas que se tocan (§ 4.2) | `app/laminas/laminas.js`, `laminas.css`, `index.html` | `herramientas/pruebas/laminas.js` |
| El euríbor en el núcleo 2 (§ 5) | `app/datos/ejemplo-euribor.json` (lo genera `herramientas/laminas/euribor-nucleo2.mjs`) | `vistas.test.mjs` y las 116 de `herramientas/pruebas/vistas.js` |
| El fichaje y la Navidad | `app/datos/ejemplo-campo.json`, `ejemplo-dias.json` (los genera `herramientas/laminas/ejemplos.mjs`) | `laminas.test.mjs`, `diario.test.mjs` |

Para mirarlo: `python3 -m http.server 8767` en la raíz y abrir `http://localhost:8767/app/laminas/`. Admite `?forma=campo|dias|mapa`, `&datos=ejemplo|grande|vacio` (el grande añade unas 50 cosas sintéticas para probar la densidad) y `&hoy=AAAA-MM-DD`. En la app ya entra sola: «Nico Paz vuelve al Madrid…» o «Navidad en Madrid con niños…» en la portada, «Llévalo a un proyecto» y la lámina.

## 2. El motor

### 2.1 `motor/laminas.js`
`compruebaLamina(proyecto, obra, o)`, `lamina(proyecto, idObra, o)` y `aplica(obra, op)`, como dice el § 3.7. La cabecera del archivo explica las cinco reglas. Además del contrato:
- **Avisos de más, que no rompen nada.** Un hecho en disputa en un sitio; un día fuera del plan (`fondo.desde`–`hasta`); una hora fuera de `horario.horas` («Cortylandia es desde las 18:00: por la mañana no hay»).
- **Campos que añade** (documentados en la cabecera): `sitio.puesto` (MP, LD…), `horario.dice` (cómo se dice el día cerrado: «El 25 no hay pases de Cortylandia») y `horario.hecho`.
- **Coordenadas del campo:** de 0 a 100. La x va de la banda izquierda a la derecha; la y, de la portería rival (arriba) a la propia.
- **El aviso de Carvajal** dice el hecho que lo respalda: «Nico Paz juega hoy en el Como, no en el Real Madrid. Lo dice «Opción de recompra» (confirmado, 29 jun 2026)». Si ningún hecho lo dice: «compruébalo».
- **Nico Paz es un traspaso, no una cesión**, como en 05-PRODUCTO. Por eso sale como aviso y no como problema: un once soñado puede llevar a quien todavía no está.

### 2.2 `motor/diario.js`
`diario(proyectos, hoy)` devuelve `{ cambios, fechas, aMedias, repaso, entre, cerrar }`, y además `hoy`. `vencen(proyectos, hoy)` devuelve `[{ huella, hecho, proyectos }]`, una vez por huella.
- La huella es la de `separar.huellaHecho` si está cargado, para casar con `relacionar.entre`.
- Cada cambio lleva `obras`, las láminas que se apoyan en ese hecho: «Tu once tiene un jugador que ya no está».
- Una lámina está a medias si está vacía, si algo no cuadra o si tiene piezas sin comprobar.
- `hoy` (campo extra) son los sitios del plan para hoy, por hora: el 5 de enero, la Cabalgata y el autobús de las 19:00.

### 2.3 `motor/vistas.js`
`huecos(tema)` añade estos tipos:
- **tiempo:** hueco y sin fecha;
- **red:** puente y suelto;
- **causa:** antes, después, eslabón y encaja;
- **mapa:** sin lugar;
- **ficha:** investigar lo que está en disputa.

Cada uno lleva su `vista`. Los campos y las preguntas son los de `alPedir` de `app/vistas/vistas.js`. La prueba abre las vistas en el navegador y comprueba que las 19 preguntas del ejemplo coinciden. No se ha cambiado nada de lo que ya había.

## 3. Los datos

- **Euríbor (núcleo 2):**
  - `modo: 'informarme'`, `corto` en cada hecho y `obras` (las dos noticias);
  - `vence` el 17-12 en la reunión del BCE y en la probabilidad de subida;
  - `cambia` en lo que se mueve;
  - el 3,314 % con el **Banco de España** como primera fuente, que es la oficial;
  - la nota del corrector sale del estado de cada hecho.
- **El campo** (§ 2.3):
  - 6 hechos con sus fuentes de 05-PRODUCTO; el de la cláusula «según Ámbito», en disputa;
  - Nico Paz (ahora en el Como), el Real Madrid y el Como como piezas;
  - un 4-2-3-1 con Nico Paz de mediapunta, Carvajal escrito a mano (sin comprobar) y «Un nueve que fichar», tuyo;
  - el resto de puestos, vacíos.
- **Los días** (§ 2.6):
  - 7 hechos con fuente;
  - 5 piezas con horario (Cortylandia no tiene pases el 25 ni el 1);
  - un plan del 20-12 al 6-01 con lo que no cuadra a propósito: Cortylandia el 25 tachado y el 5 por la tarde pisado entre la Cabalgata y el autobús;
  - dos cosas tuyas y «Patinar sobre hielo», sin comprobar.
- **Nada inventado.** Lo que no trae fuente en 05-PRODUCTO o en 07 va como pieza sin comprobar o como nota. La Cabalgata se queda con una sola fuente (idealista) porque la otra no la nombra.

## 4. La lámina que se toca: interfaz (§ 4.2)

Necesita `motor/laminas.js` (antes) y `app/laminas/laminas.css`. La app ya lo carga así en `app/index.html`.

```
andalsoLaminas.pinta(contenedor, forma, datos, { alTocar, alPoner, alMover, alQuitar, alPedir })
  forma: 'campo' | 'dias' | 'mapa'
  datos: { proyecto, obra, lamina }   (si falta `lamina`, la calcula con motor/laminas.js)
  → { el, forma, actualiza(datos), foco(id), deshacer(), destruye() }
```

**Las llamadas:**
- **`alPoner(sitio)`:** un sitio nuevo (con `id: ''`, la app le da uno con `aplica`) o un puesto vacío que se llena (mismo id).
- **`alMover(sitio)`:** solo el id y los campos que cambian.
  - En el campo, «Saca del puesto» es un `alMover` que vacía el puesto: el puesto no se quita.
  - Arrastrar un jugador sobre otro puesto los cambia: dos `alMover`.
- **`alQuitar(id)`:** quita el sitio.
- **`alTocar(id)`:** el id de la pieza del sitio tocado o el de un hecho de la ficha. La app abre su ficha si es un hecho.
- **`alPedir({ tipo: 'comprobar', ids, sitios, pregunta })`:** «Comprueba a los once / el plan / los sitios». Lleva solo lo del mundo, nunca lo tuyo. La app enseña el coste y pide el sí.
- **Deshacer:** con el botón, la pista o Ctrl+Z. Repite las llamadas inversas exactas (alQuitar, alPoner o alMover), así que la app no necesita saber deshacer.

**Mientras la app no llama a `actualiza`**, la lámina pinta lo que calcula en local. La app de prueba (`index.html`) hace de app: `aplica`, `compruebaLamina`, `actualiza`. Deja el registro de llamadas en `window.__registro`.

**Cómo se toca:**
- **Ratón, trackpad y dedo**, con Pointer Events:
  - arrastrar una pieza de la bandeja a un puesto o a un día y una franja;
  - arrastrar lo puesto para moverlo, o soltarlo en la bandeja para quitarlo.
- **Tocar y tocar:** tocar una pieza la coge «en la mano» y tocar un puesto o un día la pone.
- **Sin arrastrar:** en la ficha se cambia el día y la hora con selectores (teclado y lector de pantalla). Con el foco en un jugador del campo, las flechas lo mueven y Supr lo quita.

**Cómo se ve:**
- **Los estados**, con las marcas del corrector (04-ASPECTO):
  - tachado, lo que no cuadra;
  - subrayado, el aviso;
  - punteado gris, lo sin comprobar;
  - verde, lo tuyo.
- **El campo**, a línea: sin escudos, sin colores de club y sin fotos.
- **Los días**, en una semana de lunes a domingo, con franjas de mañana, tarde y noche alineadas en toda la semana. En el móvil pasan a ser una agenda, con «Lo que no cuadra» arriba.
- **La ficha**, fija a la ventana: a la derecha en escritorio, empezando bajo la barra fija de la app (se detecta sola, o con `--al-ficha-arriba`), y como hoja inferior en el móvil.
- **Las clases** llevan el prefijo `al-` donde chocaban con la app (`.aviso`, `.tuyo`, `.m`).

## 5. Pruebas

| Prueba | Resultado |
|---|---|
| `node herramientas/pruebas/laminas.js` (servidor en 8767) | **72 bien, 0 fallos**, escritorio 1440x900 con ratón y móvil 390x844 con dedo (CDP) |
| `herramientas/motor/*.test.mjs` (los 12) | Todo bien |
| `SIN_CAPTURAS=1 node herramientas/pruebas/vistas.js` | **116 bien, 0 fallos** |

`laminas.js` comprueba en las dos pantallas:
- **Pintar:** los 11 puestos, los 18 días y el mapa con dos sitios.
- **Los estados:** Nico Paz con su aviso, Carvajal en gris, lo tuyo en verde y Cortylandia del 25 tachada.
- **Poner:**
  - escribir un nombre y tocar un puesto;
  - en los días, arrastrar una pieza en escritorio, o tocar la pieza y luego el día en el móvil.
- **Mover:**
  - arrastrar a Nico Paz a ED;
  - arrastrar Cortylandia al 26, y la guarda deja de quejarse;
  - cambiar el día en la ficha.
- **Quitar:** sacar del puesto y quitar desde la ficha.
- **Deshacer:** con el botón, con la pista y con Ctrl+Z.
- **Las llamadas:** `alTocar` con la pieza y con el hecho, y `alPedir` sin lo tuyo.
- **Más:**
  - sin scroll horizontal, también con más de 50 cosas;
  - las etiquetas del mapa no se salen;
  - las láminas vacías;
  - 0 errores de consola.

## 6. Capturas y revisión

En `docs/presentacion/capturas/laminas/`, para escritorio y para móvil:
- `campo`, `campo-movido` y `campo-ficha`;
- `dias`, `dias-movido`, `dias-ficha` y `dias-lleno`;
- `mapa`.

La mejor: `escritorio-dias.png`.

### Primera vuelta
- Las cosas de los días invadían la franja siguiente.
- Los días fuera del plan llevaban un rayado que parecía textura.
- En el móvil, la bandeja quedaba al final y la pista, fuera de la pantalla.
- Las etiquetas del mapa se cortaban.

### Segunda vuelta
- **Ficha y pista:**
  - La ficha se abría fuera de la vista en láminas altas: ahora va fija a la ventana.
  - La pista quedaba debajo de la hoja del móvil.
  - «Deshecho: nico Paz» salía en minúscula.
- **Mapa:** los grados del mapa salían ilegibles en el móvil.
- **Días:**
  - Las franjas no se alineaban entre días.
  - En el móvil, «Lo que no cuadra» quedaba tras 18 días de agenda.
  - Con el plan lleno, las 28 cosas sin comprobar tapaban lo que no cuadra: ahora van juntas en una línea.
- **Gestos:**
  - Un clic justo después de arrastrar se perdía.
  - Ctrl+Z no funcionaba tras tocar con el ratón: ahora el foco queda en la lámina.

### Tercera vuelta, dentro de la app
- Las marcas salían como cajas blancas: la clase `.aviso` de la app chocaba con la mía.
- La barra de la app tapaba la cabecera de la ficha.

### Los criterios
- **5, gráfica:** se toca y cambia con el asunto.
- **7, original:** la guarda sin IA.
- **12, no parecer «hecho con IA»:** sin tarjetas con iconos ni degradados; tipografía de revista y sala oscura.
- **14, muy profesional:** cada aviso dice el hecho y la fecha que lo sostienen, y el espacio entre cifra y unidad es duro.
- **16, se comparte:** el once y el plan son carteles.

## 7. Lo que no está y lo que hay que avisar

- **El mapa no tiene fondo.** El contorno de `app/vistas/` es del mundo (escala 110m) y a escala de ciudad no dibuja nada. El mapa es una retícula con meridianos, paralelos y escala, con los sitios numerados por su día: honesto, pero pobre. Para que sea un mapa de verdad hace falta una capa de calles abierta (por ejemplo, teselas vectoriales de OpenStreetMap), que es red y decisión de tecnología.
- **No se ha probado en un iPhone real.** El dedo se ha simulado con eventos táctiles de CDP. Queda probar en un iPhone el arrastre con desplazamiento de la página y la hoja de la ficha.
- **Las capturas de las vistas** (`docs/presentacion/capturas/vistas/`) no se han regenerado: muestran los `corto` antiguos del euríbor. Las pruebas pasan con `SIN_CAPTURAS=1`.
- **Para el agente del motor (11b):**
  - `empezar.nota` pone mayúscula a media frase («… y Dos opiniones»). En el ejemplo del euríbor está corregido a mano por el script.
  - `opciones.test` falló una vez con el fichaje cuando había huecos (la deduplicación quitaba «construir»). Tras sus cambios pasa, pero conviene vigilarlo.
- **Para la app:** `vistaLamina` funciona tal cual. Si la barra de la app cambia de altura, la ficha la sigue sola. Falta que llame a `est.lam.destruye()` al salir de la lámina, como ya hace con `est.handle` de las vistas: si no, se quedan escuchadores en la ventana (no dan errores, pero se acumulan).

## 8. Fase 4: el pulido tras la revisión de marca

Encargo: `docs/equipo/REVISION-FASE3.md`, apartado D (paneles): arreglo 9, fechas y coordenadas del 3, el 5, el 11 en lo que toca a láminas y vistas, B3–B5 y los textos del apartado C. Sin IA real.

### Lo que ha cambiado
- **Carvajal fuera del ejemplo (arreglo 5).** El lateral derecho queda vacío: de ningún otro jugador hay un hecho con fuente en 05-PRODUCTO. Lo cambia `herramientas/laminas/ejemplos.mjs`, que regenera `app/datos/ejemplo-campo.json` (el de los días sale igual). El aviso de Nico Paz usa las palabras del hecho con un campo nuevo, `ahora.dice`: «Nico Paz juega hoy en el Como; el Madrid conserva una opción de recompra (confirmado, 29 jun 2026).» Sin `dice`, el motor dice el equipo de la lámina, como antes.
- **El campo (9).** Los puestos vacíos llevan su dorsal (1 a 11), tenue, con el puesto debajo; el círculo punteado ya no está. Fuera el pie «el campo es un dibujo…».
- **Los días (9).** La rejilla empieza el primer día del plan: las columnas van con sus nombres desde ese día (el plan empieza en domingo, la semana también). No se pinta ningún día de fuera. En el móvil, una agenda que solo pinta lo que hay («20 dom · Las luces 18:00»); un día sin nada es una línea fina que sigue sirviendo para soltar. La agenda del plan de ejemplo ha bajado de 7.370 px a menos de 1.900.
- **El mapa, como itinerario (9).** Sin capa de calles no se pinta mapa: una lista numerada por día, con el sitio de cada cosa (el de sus hechos), la franja y la distancia en línea recta entre dos sitios seguidos («410 m en línea recta»). Ni retícula ni coordenadas. Lo que no tiene lugar sale en su día, «sin sitio todavía». La dirección sale de `lugar.direccion` si el hecho la trae; si no, el nombre del lugar.
- **Fechas y estados (3).** La ficha dice «jun 2026» o «jul 2027», nunca «2026-06». El estado «una fuente», y «fuentes menores» con una sola, se enseñan como «sin confirmar», con el recuento aparte («sin confirmar · 2 fuentes»); también en las vistas. En el mapa de las vistas, los grados van con coma decimal.
- **Avisos (11).** La pista de la lámina se cierra sola a los 4 s, ya no se queda fija al repintar, va encima de la zona segura del móvil y, mientras se ve, la lámina deja 96 px abajo para no tapar el último bloque. No lleva banda.
- **B3:** «Acercar» y «Alejar», con palabras, en lugar de los cuadrados − y +. **B4:** las piezas, en una lista con filetes, el nombre y a la derecha «1 hecho · en el plan» o «2 veces en el plan». **B5:** la casilla dice lo que significa: «Es cosa mía (no se comprueba)», marcada en los días y el itinerario; en el campo, «Es cosa mía, no un jugador (no se comprueba)», sin marcar. El selector de día va a línea, sin el control nativo.
- **Textos (C).** Cabecera con datos («2 de 11 puestos · 2 avisos · comprobado el 5 dic 2026») y la línea de uso una sola vez, en Newsreader, hasta el primer gesto («Arrastra un nombre a su puesto.»). Fuera «Sin IA: la guarda mira tus hechos», la leyenda «lo tuyo, en verde» y «se te pregunta antes» (ahora «gasta 1 pregunta · antes se confirma»). «Lo que no cuadra · 1 choque · 3 avisos». En el motor: «De «Patinar sobre hielo» no tienes ningún hecho: compruébalo.», «Lo de «…» está en disputa: las fuentes no coinciden.», y ningún identificador interno (H1, Z9) en los avisos. La ficha de lo que no tiene hechos lo dice una vez: «Sin comprobar: no tienes ningún hecho de esto.» y «Nada con fuente todavía. Compruébalo y lo que salga quedará aquí.»
- **Las vistas (C y 2).** Conexiones: «11 hechos · 10 relaciones de ejemplo» (con las tuyas, «5 hechos · 1 relación tuya») y, la primera vez, «Arrastra de un hecho a otro para relacionarlos.». Tiempo, Causa y Mapa, solo datos. La nota de abajo, solo la clave de las relaciones. Las preguntas de «Lo que falta» ya no repiten la misma línea debajo de cada una. La línea de gasto de la ficha, en Newsreader.

- **Conexiones en el móvil** se abría con un acercamiento que cortaba piezas por la derecha. Ahora, al abrir, se ve todo con margen a 390x844 (el lienzo toma la altura de lo que hay a la escala que cabe); solo con muchos hechos (escala por debajo de 0,25) se empieza cerca del más relacionado, como en escritorio.
- **«sin confirmar» del motor.** El motor ya llama así al estado (11-MOTOR, fase 4). Láminas y vistas lo aceptan con el mismo trato y peso que «una fuente», que queda como sinónimo para los ejemplos antiguos.
- **Segunda pasada de la revisión (05-12-2026).** Las vistas ya no leen el estado en crudo (Causa, la ficha, el aviso y la etiqueta para lectores usan `estadoVer`); los tres ejemplos de `app/datos/` llevan los estados de ahora y «89–103 € al mes» con raya corta y espacio duro, y en el del euríbor el 3,314 % es un solo hecho (H4, «la media más alta del año», se junta en H1 con sus fuentes: 10 hechos y 9 relaciones). No se pasa por `aNucleo2` porque `separar.tipoFuente` da por oficial la página de Morningstar de H30 y la de euribor.com.es: está avisado en `herramientas/laminas/euribor-nucleo2.mjs`.
- **Conexiones en el móvil**, en dos columnas a escala 1: cada capa se parte en filas de dos, el nombre entero en dos o tres líneas a 14 px, la cifra a 26 px (21 px si es larga; la unidad pequeña baja de línea si aún no cabe) y las flechas que saltan filas van por el margen; se abre arriba y «Ver todo» lo encaja entero.

### Pruebas
| Prueba | Resultado |
|---|---|
| `node herramientas/pruebas/laminas.js` | **88 bien, 0 fallos** (eran 72; se añaden la cabecera, los dorsales, el aviso de Nico Paz, la retícula desde el primer día, la agenda sin franjas vacías, la ficha sin hechos, la pista a los 4 s y el itinerario) |
| `node herramientas/pruebas/vistas.js` | **116 bien, 0 fallos** |
| `herramientas/motor/*.test.mjs` (14) | Todo bien; `laminas.test.mjs` cambia el caso de Carvajal del ejemplo por un nombre de prueba y comprueba `ahora.dice` |

### Revisión de las capturas
Rehechas las de `capturas/laminas/` y `capturas/vistas/`, en escritorio y en móvil.
- **Primera vuelta:** la captura del itinerario salía con la pista de deshacer encima (la prueba añadía y deshacía antes de capturar); «Casa de los abuelos», tuya, salía con el círculo gris en vez de verde; en el móvil, «lun · dic» y «1 vie · ene» se partían en dos líneas; el «1» del portero en Gloock parecía una cerradura y el punto de penalti asomaba a través.
- **Segunda vuelta:** los dorsales pasan a Newsreader fina con fondo de sala; día y mes del itinerario en dos líneas; en Tiempo, «9 meses, 2 meses sin hechos» pasa a «2 tramos sin hechos»; «sin lugar: no está en el mapa» repetido cinco veces, fuera.

### Lo que no está
- **El mapa de calles** sigue pendiente de tecnología (§ 7). Hasta entonces, itinerario.
- **«Proponer relaciones · gasta 1»** y los textos de la barra, el diario y Tu noticia están en `app/app.js`, que lleva otro agente.
- **«(mismo origen)»** junto al recuento de fuentes: el dato no existe todavía; es del motor (11b).
- La línea de uso se guarda por navegador (`aa_laminas_uso`, `aa_paneles_uso_<panel>`); si no hay almacenamiento, sale siempre, sin errores.
