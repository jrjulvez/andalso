# Auditoría de and also (30-11-2026)

Tres partes: **1. motor y conexión con la IA**, **2. monetización y enganche**, **3. usabilidad y estructura**. Cada hallazgo lleva su gravedad (🔴 alta, 🟠 media, 🟡 baja) y qué hacer. Marco con ✅ lo que ya está arreglado en esta sesión.

Qué es and also (para medir todo contra esto): la pestaña que siempre tiene abierta quien navega y consume información y quiere más. Ve algo que le interesa en cualquier sitio, se lo lleva al bolsillo con un gesto y desde ahí construye su propia información sobre un hecho, una noticia, una frase de un libro, un tema filosófico, un deporte… La relaciona con otras cosas hasta conocer el espectro completo.

---

## 1. Motor y conexión con la IA

### Cómo está montado hoy
```
Navegador (mesa/index.html)
  └─ arma el prompt completo (instrucciones + JSON esperado) y lo manda a
     POST api.andalso.news/   cabecera x-andalso-codigo (invitación, cuenta o maestro)
        Cloudflare Worker (proxy/worker.js)
          ├─ comprueba origen y código, cupo diario, tope de gasto
          ├─ 1.º Amazon Bedrock (créditos AWS): Sonnet 4.6 / Haiku 4.5
          │     búsqueda: herramienta propia «buscar_web» → Tavily (bucle de hasta 7 llamadas)
          └─ 2.º si Bedrock falla: API de Anthropic (Sonnet 5.5 / Haiku 5.5 + web_search)
        KV «PIEZAS»: cupos, contadores, gasto, bolsillo, temas, cuentas
  └─ lee el texto, extrae el JSON entre <json>…</json> con un analizador tolerante
```

### Hallazgos

| # | Gravedad | Hallazgo | Qué hacer |
|---|---|---|---|
| M1 | 🔴 | **Los prompts viven en el navegador.** El Worker reenvía cualquier cuerpo de mensajes, así que quien tenga cuenta usa api.andalso.news como un Claude gratis para lo que quiera. Con altas abiertas, cualquiera puede crearse cuentas en serie: el límite es de 12 altas por hora y por IP. | Mover los prompts al Worker con rutas por tarea (`/ia/pregunta`, `/ia/relaciones`…) que solo acepten los datos (tema, pregunta, recorte). Añadir **Cloudflare Turnstile** al alta y verificación de correo. |
| M2 | 🔴 | **Límite de escrituras en KV.** Cada pregunta a la IA hace unas 5 escrituras (cupo, cupo global, contador de llamadas, contador de Bedrock y gasto), y cada sincronización de temas hace más. El plan gratuito de Workers KV permite 1.000 escrituras al día. Con unas 200 preguntas diarias se agota y las escrituras empiezan a fallar. | Comprobar el plan en Cloudflare. Pasar cupos y gasto a **Durable Objects** o **D1**, que además son atómicos (ver M4), y agrupar los contadores de eventos. |
| M3 | 🔴 | **Sin streaming.** La respuesta tarda 15–40 s (hasta 7 llamadas seguidas a Bedrock más Tavily) y la persona no ve nada mientras tanto. Es la principal sensación de app lenta. | Respuesta en streaming (SSE) desde el Worker: mostrar «buscando en…», las fuentes según llegan y el texto según se escribe. |
| M4 | 🟠 | **Contadores no atómicos.** Leer, sumar y escribir en KV pierde cuentas cuando hay concurrencia, y KV tarda hasta 60 s en propagarse. El tope de gasto y los cupos son aproximados. | Igual que M2: Durable Object por cuenta o D1. |
| M5 | 🟠 | **El respaldo duplica gasto.** Cualquier error de Bedrock, sea throttling o un 400 de validación, repite la petición entera en Anthropic, también cuando el fallo llega a mitad del bucle de búsquedas. El maestro no tiene tope en Anthropic. | Pasar al respaldo solo con 429/5xx o con la cuenta caída, no con errores de petición. Poner un tope mensual también para el maestro. |
| M6 | 🟠 | **Modelo y precio.** Bedrock (créditos) solo da Sonnet 4.6 (3/15 USD por millón de tokens) y Haiku 4.5 (1/5). La API directa de Anthropic es **más barata y mejor**: Sonnet 5.5 a 2/10 y Haiku 5.5 a 0,10/0,50, **diez veces más barato que Haiku 4.5**. | Usar los créditos de AWS mientras duren. Mandar ya a Anthropic el análisis de relaciones (Haiku), que es lo que más se repite: allí cuesta una décima parte. Cuando se acaben los créditos, todo a Anthropic. |
| M7 | 🟠 | **Herramienta de búsqueda antigua.** La app pide `web_search_20250305`. Sonnet 5.5 admite `web_search_20260209`, que filtra los resultados antes de pasarlos al modelo: menos tokens y mejores fuentes. | Cambiar la versión en `pideIA` para Sonnet 5.5; Haiku sigue con la básica. |
| M8 | 🟠 | **Sin caché de prompt.** Las instrucciones fijas se reenvían y se pagan en cada llamada, y en el bucle de Bedrock se reenvía todo el historial en cada vuelta. | Usar `cache_control` en el sistema y las instrucciones fijas; Bedrock también lo admite. Ahorra entre un 30 % y un 60 % de la entrada en el bucle. |
| M9 | 🟠 | **JSON frágil.** La respuesta se extrae de texto libre entre `<json>` y `</json>` con un reparador. Si se corta, se pierden piezas. | En Anthropic, salidas estructuradas (`output_config.format`) con el esquema. En Bedrock, una herramienta «responder» con su esquema. |
| M10 | 🟠 | **Inyección desde la web.** El texto de las páginas que devuelve Tavily entra tal cual en el contexto del modelo, así que una página puede darle instrucciones. | Envolver los resultados como datos (`<resultado>…</resultado>`) y decir en el sistema que nunca son instrucciones. |
| M11 | 🟡 | **Sin límite de tiempo.** Ni el navegador ni el Worker cortan una llamada colgada, así que la app puede quedarse «pensando» para siempre. | `AbortController` de 60 s en el navegador y 45 s por llamada en el Worker, con un mensaje claro. |
| M12 | 🟡 | **`/diag` es público.** Hace llamadas de pago (una por minuto) y, sin clave, enseña los nombres de las variables de entorno. | Solo con el código maestro. |
| M13 | 🟡 | **La memoria de respuestas (`/c/…`) es compartida.** Cualquier cuenta puede escribir la respuesta guardada para un texto que luego leen los demás. | Limitarla al maestro, o separarla por cuenta, o quitarla si ya no la usa la app nueva. |
| M14 | 🟡 | **Cuentas sin recuperación.** No hay restablecer contraseña ni borrar cuenta desde la app (hoy se pide por correo). | Envío de correo (Cloudflare Email o Resend) para verificar, recuperar y el resumen semanal (ver 2). Botón «Borrar mi cuenta». |
| ✅ | — | Gasto de Bedrock sin contar ni limitar; precio de Haiku 5.5 diez veces mal; Tavily en básico. | Arreglado hoy: gasto de AWS con tope de 80 USD al mes, precio corregido y Tavily avanzado. |

### Coste por pregunta (estimación)
Una pregunta con 2 búsquedas: unos 16.000 tokens de entrada (sumando las vueltas del bucle) y unos 2.000 de salida.

| Camino | Modelo | Coste aprox. |
|---|---|---|
| Bedrock (hoy) | Sonnet 4.6 + Tavily avanzado (4 créditos) | **≈ 0,11 USD** |
| Anthropic | Sonnet 5.5 + web_search | ≈ 0,07–0,09 USD |
| Anthropic | Sonnet 5.5 con caché + web_search_20260209 | ≈ 0,04–0,05 USD |
| Anthropic | Haiku 5.5 + búsqueda | ≈ 0,02 USD (casi todo es la búsqueda) |

Con los 100 USD de créditos y el tope de 80 USD al mes salen unas **700 preguntas**. Hay que cuidarlas.

---

## 2. Monetización y enganche

### Estado actual
- **No hay modelo de ingresos.** Hoy todo lo paga el fundador: créditos de AWS (100 USD, sin tarjeta) y saldo de la consola de Anthropic. «Sobre and also» hablaba de un «plan Pro para creadores» que ya no encaja con el producto.
- Cuentas gratis con 20 preguntas al día. A unos 0,11 USD por pregunta, una persona que lo use a tope cuesta **hasta 66 USD al mes**. Ese cupo no es sostenible en abierto: con 10 personas activas se van los créditos en una semana.

### Qué se puede cobrar (y qué no)
- **No a la publicidad.** Choca con la neutralidad, con la confianza y con el producto: la pestaña donde piensas no puede venderte nada.
- **No a vender datos.** Lo que alguien investiga es muy sensible.
- **Sí a la suscripción (freemium)**, porque el valor crece con el uso: cuantos más temas y relaciones, más difícil irse.

| Plan | Para quién | Qué incluye | Precio orientativo |
|---|---|---|---|
| **Gratis** | Probar y enganchar | Bolsillo ilimitado, 3 temas, **5 preguntas al día** con un modelo eficiente, vistas básicas | 0 € |
| **Plus** | El que se informa a fondo | Temas ilimitados, 300 preguntas al mes con el mejor modelo, novedades automáticas de sus temas, vistas avanzadas, exportar | 6,99 €/mes (59 €/año) |
| **Estudio** | Estudiantes y oposiciones | Plus + modo estudio (preguntas de repaso, esquemas, simulacros de examen) | 4,99 €/mes con correo .edu o en pack por curso |
| **Equipos** | Redacciones, consultoras, despachos, centros de estudios | Temas compartidos, comentarios, fuentes comunes | 12–15 € por persona y mes |

Para que salgan las cuentas, el coste medio por pregunta tiene que bajar de unos **0,03 USD** (ver M6–M8). Con eso, un Plus que agote sus 300 preguntas cuesta unos 9 USD, y el uso medio real (un tercio) unos 3 USD: margen sano.

**Antes de cobrar:**
1. Bajar el cupo gratis (`cupo_cuenta` en `/cfg`) a 5 al día ya mismo.
2. Medir: altas, temas creados, preguntas por persona, retención a 7 y 30 días (los eventos ya existen en `/stats`).
3. Pagos con Stripe Checkout + Customer Portal, con un webhook al Worker que marque el plan de la cuenta.

**Sobre el «periódico compuesto»:** antes de publicar nada compuesto con contenidos de prensa hay que mirar el derecho de los editores de prensa (art. 129 bis de la LPI, que transpone el art. 15 de la Directiva 2019/790). Enlazar está bien; reproducir fragmentos largos, no sin licencia.

### Enganche: crear la necesidad de volver
Ordenado de más a menos impacto:

1. **«Esto conecta con tu tema»** (la palanca más fuerte). Mientras navegas, la extensión detecta que la página que lees encaja con uno de tus temas y te lo dice con un aviso discreto («Esto conecta con *La vivienda en Madrid*: llévatelo»). Es la pestaña que siempre está abierta.
2. **Novedades de tus temas.** Una vez al día, el servidor busca novedades de cada tema activo y las deja en la cinta «Ahora». Hoy esa cinta es **falsa** (noticias fijas escritas a mano): hay que hacerla real o quitarla.
3. **Huecos que piden ser llenados.** Cada tema muestra lo que le falta («te falta qué dice la otra parte») y el siguiente paso. Ya existe a medias: hay que ponerlo en primer plano al abrir.
4. **Conexiones entre temas.** «Tu tema del apagón y el de la transición energética comparten 3 piezas: ¿los relacionas?» Es lo que hace sentir que tu información crece.
5. **Resumen semanal por correo** (necesita el envío de correo de M14): qué ha cambiado en tus temas y qué te quedó pendiente.
6. **Repaso** (modo estudio): preguntas espaciadas sobre lo que has compuesto, con una racha suave, sin infantilizar.
7. **Compartir un tema** con un enlace público de solo lectura, con la invitación a componer el tuyo. Así crece el producto.
8. **Notificaciones push** (la app ya es PWA), solo para lo importante: novedades de un tema o un recorte que encaja.

---

## 3. Usabilidad y estructura

### Lo que se ha arreglado hoy ✅
- «+ Abrir un tema» repintaba la portada y reiniciaba la cinta: ya no.
- Las islas no se podían mover por separado (al arrastrar se movía todo): ahora sí, y se quedan donde las dejas.
- Fogonazo al abrir un tema (zoom ×2,6 y corte seco): ahora es un acercamiento corto con fundido.
- Etiqueta «recortes encajan» encima de islas vecinas en el móvil; avisos encima de la tarjeta inferior.
- Los temas no se podían borrar: ahora hay papelera en la barra, con deshacer.
- La dirección mostraba `/mesa/`: ahora se queda en `andalso.news/`.
- Se pedía una invitación para empezar: ahora hay cuentas.

### Solapes de cajones (medidos)
Recorrido automático por portada, portada con bolsillo, portada con cuenta, tema y tema en Conexiones, en escritorio y móvil. **Ya no hay elementos flotantes que se tapen mal**: el cajón queda por encima de los controles del lienzo. Quedan dos defectos:

- 🟠 **Cajón sin velo.** En escritorio, el cajón tapa media portada sin oscurecerla, y el lienzo de detrás sigue respondiendo a toques y gestos. Parece un error, no un cajón. Hay que añadir un velo que cierre el cajón al tocarlo.
- 🟠 **Cinta «Ahora» en el móvil.** Ocupa 80 px fijos en todas las vistas, también encima del cajón en hoja.

### Por qué «cuesta seguir»
| # | Gravedad | Problema | Propuesta |
|---|---|---|---|
| U1 | 🔴 | **Demasiadas puertas para lo mismo.** Para abrir un tema hay cinco caminos que compiten: el campo grande, «+ Abrir un tema» en la barra, las islas de propuesta, la tarjeta «Mira un tema ya compuesto» y la cinta. Nadie sabe cuál es «el» camino. | Una acción principal: el campo de la portada. La barra pasa a ser navegación (decisión validada). |
| U2 | 🔴 | **El bolsillo está en tres sitios:** el botón de arriba, los recortes dibujados en el lienzo y el cajón. Además, cada uno ofrece acciones distintas. | Un solo bolsillo, siempre en el mismo sitio, con las mismas acciones (llevar a un tema, tema nuevo, quitar). En el lienzo, como mucho, un contador. |
| U3 | 🔴 | **Noticias inventadas en la cinta «Ahora».** Son fijas y dicen «en 6 medios». Rompen la confianza, que es la base del producto. | Hacerla real (novedades de tus temas, ver enganche 2) o quitarla. |
| U4 | 🟠 | **Dos niveles de pestañas dentro del tema en el móvil:** «Tu composición / Chat / Fuentes» y, debajo, «Apartados / Conexiones / Tiempo / Causa». | Un solo nivel. Componer es la vista. El chat, un panel que sube desde abajo. Fuentes y vistas, dentro de componer. |
| U5 | 🟠 | **Restos de la «mesa» antigua.** Funciones y atajos de teclado (1–5) de la mesa de corcho siguen vivos y llevan a pantallas que ya no forman parte del producto. | Quitarlos con la limpieza del rediseño. |
| U6 | 🟠 | **Esperar a la IA sin ver nada** durante 15–40 s (ver M3). | Streaming, o como mínimo estados que cuenten qué está pasando («buscando en 4 fuentes…»). |
| U7 | 🟠 | **El lienzo de la portada pide aprender gestos** (zoom, «Encajar») antes de dar valor. Con un tema, sobra lienzo; con veinte, falta orden. | Rejilla ordenada por defecto (los temas de la semana arriba, por actividad) y lienzo como vista opcional, o al revés según el rediseño. |
| U8 | 🟡 | **«Informarme / Estudiar»** cambia la ayuda, pero no se ve qué cambia después en el tema. | Mostrar qué cambia: apartados distintos y repaso en el modo estudio. |
| U9 | 🟡 | **Cuenta:** no se puede recuperar la contraseña (ver M14). Al salir se borran los temas del dispositivo, y está bien, pero conviene decirlo antes de pulsar (ya se dice). | — |

El **rediseño total** está en marcha con un agente: tres direcciones visuales para elegir y, después, aplicación a toda la app con la estructura validada (barra = navegación, una sola acción principal, CSS limpio). U1, U2, U4, U5 y U7 deben quedar resueltos ahí.

---

## Orden recomendado
1. **Esta semana:** bajar el cupo gratis a 5 al día; Turnstile en el alta (M1); comprobar el plan de KV (M2); mandar Haiku a Anthropic (M6); `web_search_20260209` (M7); quitar o hacer real la cinta (U3).
2. **Con el rediseño:** estructura (U1, U2, U4, U5, U7), velo del cajón, streaming (M3/U6).
3. **Después:** prompts en el servidor (M1), contadores en Durable Objects (M2/M4), envío de correo (M14) y resumen semanal, «esto conecta con tu tema» en la extensión, y Stripe con los planes.
