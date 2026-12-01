# Datos: qué medimos, cómo y para qué

Borrador del community manager, 1-12-2026. La regla de privacidad es la de `privacidad.html`: **sin cookies de seguimiento ni píxeles publicitarios**. Solo hay recuentos agregados por día, sin datos de nadie, en el Worker (`api.andalso.news`).

## 1. De dónde salen los números hoy

`GET /stats` (solo con el código maestro) devuelve los **últimos 14 días** (en hora UTC). Cada día trae un recuento de estos eventos (`EVENTOS` en `proxy/worker.js`):

| Evento | Qué cuenta | Quién lo suma hoy |
|---|---|---|
| `alta` | cuentas nuevas | servidor (`/cuenta/alta`) |
| `llamada` | llamadas a la IA, de cualquiera | servidor |
| `bedrock` / `bedrock_fallo` | respondidas con créditos de AWS / fallos que pasan al respaldo de Anthropic | servidor |
| `tope` | llamadas paradas por el tope de gasto | servidor |
| `compartida` | «Tu noticia» publicada (`POST /n`) y, en la app antigua, compartir | servidor + app antigua |
| `receptor_pregunta` | quien recibe un enlace pregunta sobre la pieza | servidor |
| `abre` | dispositivos que abren la app ese día | **solo app antigua** |
| `pregunta`, `pieza`, `memoria` | preguntas, piezas nuevas, respuestas desde memoria | **solo app antigua** |
| `enlace_abierto`, `receptor_crea` | enlace compartido abierto; quien lo recibió compone | **solo app antigua** |
| `vuelta7` | el dispositivo vuelve 7 días después de su primera visita | **solo app antigua** |
| `error_red`, `error_formato`, `error_ia`, `error_otro` | errores que ve la persona | **solo app antigua** |

**Hallazgo principal:** la mesa (`mesa/index.html`, la app que se usa) **no manda ningún evento** a `POST /e`. Ni aperturas, ni preguntas, ni piezas, ni errores: no hay ni una llamada. Hoy lo único fiable de uso es lo que cuenta el servidor (altas, llamadas a la IA, noticias publicadas). El cuadro de mando lo avisa y pinta esos pasos como «sin medir en la mesa».

`GET /cfg` (código maestro) devuelve la configuración y el gasto:
`invitados`, `receptor`, `cuentas` (interruptores), `presupuesto` (tope mensual en Anthropic, en dólares), `presupuesto_aws` (100), `cupo_cuenta`, `cupo_cuentas_dia`, `gastado_mes` (Anthropic este mes), `gastado_aws` (acumulado de créditos) y `tavily_mes` (créditos de Tavily este mes; el plan gratuito es de 1.000, constante `TAVILY_MES`).

## 2. El cuadro de mando

`comunidad/cuadro/index.html`, publicado en **https://andalso.news/comunidad/cuadro/** al unir la rama a `main`. Lleva `noindex` y está bloqueado en `robots.txt`.

**Cómo se usa:**
1. Abre la dirección **en andalso.news**. El Worker solo acepta consultas desde `andalso.news`, `www.andalso.news` y `jrjulvez.github.io`: desde `localhost` o un archivo local dirá que no puede hablar con el servidor.
2. Escribe el código maestro y pulsa «Ver los datos». Marca «Recordarlo en este navegador» si es tu ordenador. Si no lo marcas, se olvida al cerrar la pestaña. El código solo viaja en la cabecera `x-andalso-codigo` hacia api.andalso.news. Nunca se escribe en el repositorio.
3. Arriba eliges 7 o 14 días (30, 90 y «todo» aparecen cuando haya historial). Cada vez que abres el cuadro, guarda en tu navegador los días que ve. Así el histórico crece más allá de los 14 que da `/stats`.
4. Secciones:
   - **En cifras**: aperturas, o llamadas a la IA mientras la mesa no mida aperturas; «Tu noticia» publicada, altas y preguntas desde enlaces, comparadas con el periodo anterior.
   - **El embudo**: abre, pregunta, pieza, tu noticia, la abren y crean, con el porcentaje de cada paso sobre el anterior.
   - **Día a día** y **La IA por dentro**: barras por día; el día en curso va en un tono más claro. Al pasar el ratón o el dedo se ve el valor; con el teclado, Tab y las flechas.
   - **Gasto y topes**: créditos de AWS, con el ritmo diario y los días que quedan; API de Anthropic; Tavily; interruptores y cupos.
   - **Lo que aún no se mide**.
   - **Todos los números**: tabla completa y **Descargar CSV**.
5. «Olvidar el código» lo borra del navegador.

Capturas (datos simulados): `comunidad/cuadro/capturas/escritorio-hoy.png` (cómo se verá hoy, sin eventos de la mesa), `escritorio-simulado.png` (con todos los eventos), `movil.png` y `puerta.png`.

**Probado** con Playwright, simulando `/stats` y `/cfg` con `page.route`, en escritorio (1440×900) y móvil (390×844 táctil). Sin errores de consola y sin desplazamiento horizontal. Con un código erróneo dice «Ese código no es el maestro.»

## 3. Encargos de medición para el equipo técnico

Por orden. Todo son recuentos por día, sin identificadores, como los de ahora.

1. **Eventos en la mesa (P1).** Una función `evento(ev)` en `mesa/index.html` que haga `fetch('https://api.andalso.news/e', {method:'POST', body: JSON.stringify({ev})})` sin código, como `motor.js`, en estos momentos:
   - `abre`: una vez por dispositivo y día (`localStorage.aa_dia`, como la app antigua).
   - `pregunta`: en `preguntaTema`.
   - `pieza`: en `anadeBloque`.
   - `tema` **(nuevo)**: en `nuevoTema`.
   - `bolsillo` **(nuevo)**: al guardar un recorte, desde la mesa, la extensión o `guardar/`.
   - `noticia` **(nuevo)**: al componer «Tu noticia», aunque no se publique.
   - `vuelta7`: igual que la app antigua.
   - `error_*`: en `pideIA`.

   Hay que añadir `tema`, `bolsillo`, `noticia` y `vista_noticia` a `EVENTOS` en el Worker. El cuadro ya sabe pintar los nuevos cuando aparezcan en `/stats` (están en la tabla; para el embudo hay que añadirlos a `EMBUDO`).
2. **Vistas de «Tu noticia» (P1).** En `GET /n/<id>`, sumar `vista_noticia` (sin contar los robots: ignorar `user-agent` con `bot|crawler|spider|preview`). Es la métrica de difusión más honesta que tenemos.
3. **Origen de las altas (P2).** Los enlaces que pongamos en Instagram, X, las bios y las noticias llevarán `?de=ig`, `?de=x`, `?de=n` o `?de=bio`. La mesa lo guarda en `sessionStorage` y, si hay alta, manda `alta_ig`, `alta_x`… (un evento por canal, en una lista cerrada). Sin cookies y sin UTM de terceros.
4. **Retención de cuentas (P2).** En el Worker, al usar la IA con rol `cuenta`, sumar `activa_d7` o `activa_d30` la primera vez que una cuenta vuelve a los 7 o 30 días de su alta. La fecha de alta ya está en `tok:`.
5. **`/stats?dias=90` (P2).** Hoy está fijo en 14. Los contadores duran 120 días (`sumar`, `DIA * 120`), así que se puede devolver hasta 90 sin coste extra de almacenamiento.

## 4. Fuentes externas (las exporta el fundador)

| Fuente | Qué | Cada cuánto | Dónde se deja |
|---|---|---|---|
| Google Search Console | Rendimiento → Exportar CSV (consultas, páginas, clics, impresiones, posición) | mensual | `comunidad/datos/search-console-AAAA-MM.csv` |
| Bing Webmaster Tools | Search Performance → Export | mensual | `comunidad/datos/bing-AAAA-MM.csv` |
| Instagram | Panel profesional → Estadísticas: alcance, guardados, **envíos**, visitas al perfil, toques en el enlace | mensual | `comunidad/datos/instagram-AAAA-MM.csv` |
| X | analytics.x.com → Exportar datos | mensual | `comunidad/datos/x-AAAA-MM.csv` |

No subas capturas con datos de personas (comentarios con nombres, mensajes). Solo cifras agregadas.

## 5. Las métricas que importan (y la meta de cada una)

Pendiente de `negocio/` para fijar las metas. Propuesta:

| Pregunta | Métrica | Fuente |
|---|---|---|
| ¿Nos encuentran? | impresiones y clics de marca y de las guías | Search Console |
| ¿Prueban? | altas por día y por canal | `/stats` (con el encargo 3) |
| ¿Componen? | % de altas que crean un tema y hacen 3 preguntas en su primera semana | `/stats` (encargo 1) |
| ¿Llega fuera? | «Tu noticia» publicadas, vistas por noticia, crean desde un enlace | `/stats` (encargos 1 y 2) |
| ¿Vuelven? | cuentas activas a los 7 y 30 días | `/stats` (encargo 4) |
| ¿Cuánto cuesta? | dólares por llamada; días de créditos que quedan | `/cfg` |
| ¿Funcionan las redes? | envíos por alcance y guardados por alcance en Instagram; visitas al perfil, toques en el enlace y altas con `?de=ig` | Instagram y `/stats` |

Los informes (`comunidad/INFORME-<fecha>.md`) saldrán de aquí, con lo que ha funcionado, lo que no y qué cambiar.
