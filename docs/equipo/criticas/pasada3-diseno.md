# Pasada 3 · crítica de diseño (06-12-2026)

Revisor: disenador-web. La vara es `docs/equipo/CONCEPTO.md`. No he tocado código ni he hecho commits: esto es solo crítica.

## Antes que nada: el esquema sale vacío en HEAD

- **Desde cuándo.** Pasa en el commit `d4aa6c4` (02:37) y sigue en `f99e81c` y en la copia de trabajo de las 02:40.
- **Qué hace.** `esquema.js` añade la clase `barra` a la hoja del visor (l. 324: `cont.classList.toggle('barra', …)`). Esa clase choca con la `.barra` de `andalso.css` (l. 70), que le pone `height:var(--barra)`, `display:flex` y fondo.
- **Qué se ve.** La hoja mide 56 px y se queda arriba, debajo de la cabecera. Al cargar no se ve ninguna idea; la fila de mando y la línea del tiempo asoman a y=15, encima del titular. Un clic en «Mapa de ideas» acaba abriendo «Entra en and also».
- **Arreglo.** Renombrar la clase a `con-barra` en `esquema.js` (l. 324 y l. 1556) y en `esquema.css` (l. 442, `.esq.barra` → `.esq.con-barra`). Lo he probado en una copia y lo devuelve todo a su sitio.
- **Para que no vuelva.** Añadir a `herramientas/pruebas/escenario17-capturas.js` una comprobación de que `#visorE > .hoja` mide más de 400 px de alto.
- **Qué he medido.** Todas las medidas de abajo son de `f99e81c` con ese arreglo aplicado en una copia (scratchpad). Así no me afectaban los cambios que otra sesión hacía mientras medía.

## Cómo lo he medido

- Los nueve ejemplos, en su forma de entrada y en todas sus vistas, con la ficha y «Ponte a prueba» en dos de ellos (Constantinopla y el 98).
- Escritorio 1440x900 y móvil 390x844 táctil, API bloqueada: 90 estados en total.
- El mismo script que en la pasada 1: rótulos fuera, tapados o solapados, puntos sin rótulo, «…», líneas que cruzan texto.
- Capturas en `/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/p3/` y datos en `log-p3.txt`, en el mismo scratchpad. También he mirado `docs/presentacion/capturas/escenario/30–57` y `capturas/esquema/`.
- Los cuatro fallos que ya conocéis («Dos griegos», semilla estrecha en el móvil, el aviso de la prueba, la desamortización como «Un hecho») no los repito.

## Lo que ha mejorado (y mucho)

- **Mapa de ideas.**
  - Los nombres de anillo están pegados a su grupo, con dos columnas por lado cuando hay 21 ideas (Constitución) y polos libres.
  - Con hasta 15 ideas sale **0 de todo**: ningún punto sin nombre, ningún «…», ningún solape.
- **Constantinopla en Tiempo y en Causa: limpias.** La causa como cadena con cabeceras de columna («Antes · De dónde viene · El hecho · Lo que provocó · Lo que vino después») es la mejor vista de la app.
- **Posturas con ejes y polos en cursiva** (albedrío): editorial, con criterio, claramente mejor que un chat.
- **Fila de mando al pie.** Junto con «Visto como línea del tiempo, porque esto va de fechas», ordena la pantalla. Los antetítulos de la franja en Instrument Sans y en caja baja quitan el aire de terminal.
- **Contadores del recorrido.** «…» cortados: 0 en las 90 capturas. Puntos sin nombre: 4 en total, todos en Mapa (en la pasada 1 eran 14 de 27 en constelación).

## Lo que queda: medido

| Dónde | Qué pasa |
|---|---|
| Posturas o constelación con 15–21 ideas | El 98 (posturas): 3 ideas por encima de y=0 y 10 tapadas por la cabecera (dos de ellas con el titular). Los ejes no tienen nombre en los polos. Albedrío: el polo «Libertad y causas casan» en y=10, encima del titular, y «La postura compatibilista» sobre «Estudio Bachillerato». Constantinopla (afinidad): «La luna…» sobre el subtítulo y 3 ideas sobre la fila de mando. |
| Tiempo con muchas ideas sin fecha | Alejandría (su forma de entrada): el centro cortado por la izquierda (x=−105, «or qué se perdió la / eca de Alejandría?») y la columna «Sin fecha» cortada por la derecha. Desamortización (su forma de entrada): 11 de 21 ideas en «Sin fecha», que ocupa el 40 % del ancho; la línea se sale por la izquierda («aditano», «tos»). Lo mismo en Roma (7 fuera), el 98 (4) y Constitución (3). En la captura 54, mitad de la transformación, los rótulos están montados unos sobre otros. |
| Causa con 21 ideas | Desamortización: la primera columna pegada a x=0 y la última cortada («La deuda siguió ah», «Más tierra cultivad»). Cabeceras repetidas: «De dónde viene» dos veces, con «Antes» en medio; en el 98, «Lo que pasó» dos veces. «La definición de Tomás y Valiente / 1971» y «¿Quién compró de verdad?» pisan el rótulo «Al margen · Quién lo cuenta · Lo que no se sabe». En el 98, un flujo ámbar entra desde fuera de pantalla y cruza todas las columnas. De 2 a 6 flujos cruzan rótulos. |
| Mapa con uno o dos lugares | Constitución: 2 lugares y 18 ideas en una lista «Sin lugar» que baja hasta la fila de mando («Siete ponentes» encima de «Ponte a prueba»), con zoom al 30 % y escala de 5 km. «La matanza de Atocha», sin nombre. |
| Ficha en escritorio | Empieza en y=24 con `z-index:650` y tapa la cabecera: el título «Los cañones de Urbano» cae encima de «Estudio en la universidad · Por curiosidad». En Tiempo, dos bocadillos de porqué en mono se pisan entre sí y tapan el eje y los puntos. |
| Móvil | Antes del esquema hay 249 px: logotipo, titular de 2 líneas, subtítulo de 3, fila del perfil y pestañas. Quedan 392 px de esquema hasta los hilos (no 568). En Tiempo, «siglo XV» de «Leyenda» choca con el halo del centro. En Causa, en el 98, tres flujos bajan como arcos largos por el margen izquierdo y salen de pantalla. En las constelaciones hay de 1 a 2 pares de rótulos solapados por ejemplo. |

## Veredicto

**1. ¿Se entiende en 5 segundos? Sí, con la regresión arreglada.** Hoy, en HEAD, no: el esquema está vacío.
- **Escritorio.** El titular, el subtítulo («Pega un hecho, una pregunta o lo que estés estudiando, y lo convertimos en un esquema de ideas relacionadas, cada una con su fuente. Esto de aquí es un ejemplo») y la línea del tiempo naciendo se leen en ese orden.
- **Móvil.** Sí, por poco: el esquema empieza a 249 px.

**2. ¿Nace algo que se mira, se toca y da ganas de tirar del hilo? Sí.**
- La semilla con anillos esperando (48), el «+3 · de tu pregunta» y las marcas de «nuevo» en la línea del tiempo (32) cuentan el crecimiento sin palabras.
- La franja dice por qué cada hilo es para ti.

**4. ¿Queda un esquema tuyo que relaciona ideas y se ve de forma espectacular? Todavía no.**
- Con los seis ejemplos de 12–15 ideas, sí: Constantinopla en Tiempo y Causa y albedrío en Posturas son lo mejor que ha tenido la app.
- Pero los tres temas de temario (21 ideas) son justo el caso del estudiante, y `ejemplosEnOrden()` los pone **primero** si el perfil es Bachillerato o universidad. Es ahí donde se rompe:
  - la desamortización entra en un Tiempo que se sale y con media lista sin fecha;
  - su Causa se corta por los dos lados;
  - el 98 en Posturas se mete en la cabecera;
  - la Constitución ofrece un Mapa con dos lugares.
- El estudiante ve primero lo peor.

**5. ¿Distinto a todo, sin parecer hecho con IA? Sí.** Las tres cosas que siguen oliendo a plantilla van en el arreglo 8.

## ¿Qué parece «hecho con IA» o plantilla?

1. **La Causa con 21 ideas parece un editor de flujos** (n8n, Zapier, Node-RED). Lo dan las curvas de Bézier que convergen en un punto, las llaves «}» que agrupan y las flechas: desamortización y el 98. Con 15 ideas (Constantinopla) no pasa.
2. **Estrellas de fondo y órbitas punteadas en constelación.** Es el tópico de «cielo de datos», y los fragmentos de órbita, recortados, parecen polvo. Sigue igual que en la pasada 1.
3. **Bocadillos de porqué en mono sobre placa oscura**, flotando sobre el eje: parecen herramientas de depuración, no una revista.
4. **Tres antetítulos con la misma fórmula** en la franja: «Te falta quién estaba dentro», «Te falta lo que vino después», «Te falta por qué…». Es contenido, pero se lee como plantilla generada.
5. **Los «· …» de la semilla** («QUIÉN LO CUENTA · …») se leen como texto cortado, aunque respiren.

Lo que **no** parece IA:
- el mapa de ideas tipográfico;
- los polos en Newsreader cursiva;
- la fila de mando en texto;
- la ficha con el tono de cada papel.

## Ocho arreglos, por prioridad

### 1. La regresión de `barra` (arriba)
**Archivos:** `esquema.js` l. 324 y 1556; `esquema.css` l. 442; prueba en `escenario17-capturas.js`.
- Renombrar la clase a `con-barra`.
- Comprobar en la prueba que la hoja mide más de 400 px de alto.

### 2. Posturas y constelación, dentro del área útil
**Archivo:** `esquema.js` (`celeste()` y la forma con ejes).
- **Encuadre.** Debe contar los rótulos de polo (`rot` de clase `polo`, a 8,9 px por carácter y 20 px de alto) y los rótulos de todas las ideas. `kmin` baja a .55 antes de dejar que algo se salga.
- **Límites.** Ningún rótulo por encima de `M.t` ni por debajo de `H − M.b`.
- **Ejes sin polos** (el 98). O se piden los polos o no se dibujan las flechas: un eje sin nombre parece un gráfico genérico.
- **Rótulos.** En constelación, `separa()` con rectángulos de punto + rótulo y 12 px de holgura. Hoy quedan 1–3 pares solapados por tema.

### 3. Tiempo: lo que no tiene fecha no le roba la línea
**Archivo:** `esquema.js` (`formaDe()` y `L.tiempo`). Es la misma raíz que «Dos griegos».
- **Forma de entrada.** Si más de un tercio de las ideas no tiene fecha, el tema entra en Mapa de ideas, no en Tiempo: desamortización (11/21) y Alejandría (5/13).
- **«Sin fecha».** Pasa a una balda horizontal bajo el eje, como «Al margen» en Causa, en filas de hasta 5 y a `ancho máximo + 40 px` por idea. Deja de ser una columna a la derecha.
- **Encuadre.** Cuenta las cajas de rótulo de los dos extremos y la del centro: el centro de Alejandría queda hoy en x=−105.
- **Transformación.** Durante el cambio de forma, `.et{opacity:0}`; los rótulos aparecen en 250 ms cuando han llegado y ha pasado `despeja()`. La captura 54 los enseña montados y está en `docs/presentacion`: hay que cambiarla.

### 4. Causa con 21 ideas: dentro, con nombres únicos y sin «Al margen» pisado
**Archivo:** `esquema.js` (`L.causa`).
- **Cabeceras por nivel, siempre únicas.** −2 «Antes aún», −1 «De dónde viene», 0 «El hecho» o «La pregunta», +1 «Lo que provocó», +2 «Lo que vino después». La regla de hoy solo corrige repeticiones contiguas, y por eso «De dónde viene» sale dos veces.
- **Encuadre.** Columnas a `CW = max(200, ancho máximo + 72)`, modo breve desde 16 ideas y `kmin` .62. Nada por fuera de `M.l` ni de `W − M.r`.
- **«Al margen».** Su `y0` = fondo real de la cadena (el rótulo más bajo, no el punto) + 56 px. Hoy cae a fondoY + 110 en coordenadas del mundo y se lo comen las ideas de la cadena.
- **Saltos largos.** Un flujo que salta más de una columna va por un carril superior, 24 px por encima de las cabeceras, con opacidad .35, y solo se enciende al tocar su idea. Es el ámbar del 98 que entra desde fuera.

### 5. Mapa solo con lugares de verdad
**Archivo:** `esquema.js` (`formasDe()`).
- **Cuándo se ofrece.** Con 3 lugares distintos o más, y con al menos el 30 % de las ideas con lugar. Constitución (2) y Constantinopla (todo en el mismo punto) no lo tendrían.
- **«Sin lugar».** En columnas de 6 como mucho, a la derecha del mapa, y nunca por debajo de `H − M.b`.

### 6. Lo que se pone encima del esquema
**Archivos:** `esquema.css` (`.esq-ficha`, `.esq-porque`) e `index.html` (`#visorE:has(.esq-ficha.on){z-index:650}`).
- **Ficha en escritorio.** `top` = fondo real de la cabecera (`--cab`, 92 px) + 12, y quitar `z-index:650` en escritorio. Hoy tapa el perfil.
- **Bocadillos de porqué.** Con la ficha abierta, ninguno: el porqué ya está en «Se une con». Al pasar el ratón, solo el de la relación señalada, en Instrument Sans 13 px y no en mono, desplazado para no tocar ningún punto.

### 7. Móvil: más esquema y nada que choque
**Archivos:** `index.html` (móvil, `body.primera`) y `esquema.js` (Tiempo y Causa en móvil).
- **Cabecera.** La fila del perfil («¿Tú? Bachillerato…») pasa a la cabecera plegada y el subtítulo se queda en 2 líneas: se ganan unos 80 px, de 392 a unos 470 de esquema al entrar.
- **Tiempo.** Separación mínima entre un rótulo y el halo del centro = 26 + 6 px (hoy «siglo XV» lo toca).
- **Causa en móvil.** Solo se dibujan los vínculos entre ideas consecutivas de la espina; los demás, `solo-foco`. Se acaban los arcos que salen de pantalla.

### 8. Quitar lo que huele a plantilla
**Archivos:** `esquema.css`, `esquema.js` (`camino()` y semilla) y el prompt de hilos.
- **Flujos de Causa.** De Bézier a codo: tramos rectos con giros de 90° y radio de 8 px, 1,2 px de grosor y sin llaves. Las cadenas parecerán un esquema de cuaderno o un plano de metro, no un editor de automatizaciones.
- **Fondo de constelación.** Quitar `.esq-fondo .orbita` y bajar las estrellas a la mitad de densidad y opacidad .35.
- **Semilla.** Cambiar «· …» por «por llegar» en Instrument Sans 12 px y gris.
- **Franja.** Que no se repita la misma fórmula en dos antetítulos (por ejemplo, «Te falta…» como mucho una vez).
