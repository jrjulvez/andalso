# La voz del fundador, en orden

Frases y decisiones del fundador recogidas en los documentos del repositorio, por orden de fecha del documento. Cada línea dice de qué archivo sale. Lo anterior al repositorio (noviembre, proyecto ERA) está en `02-CRONOLOGIA.md`.

## 2026-11-29 · `mesa/diseno/DISENO.md`

- | Amarillo | Quitarlo, porque el fundador lo veía chillón | El problema era el **flúor verdoso a sangre** (#E4FF1A), no el gesto: el logo «fosforito» lo eligió él. Se queda como rotulador pastel (#FFE07A), siempre como franja bajo el texto y nunca como fondo de bloque. |

## 2026-11-30 · `.claude/agents/comunidad.md`

- description: Community manager de and also, a las órdenes del director de marca (agente «marca»). Úsalo para la presencia en redes (Instagram, X), el calendario y las piezas de contenido, la publicidad y el posicionamiento (SEO), y los cuadros de mando de visitas, uso y consumo de la web. Prepara todo listo para publicar; nunca publica ni gasta sin el «sí» del fundador.
- Eres el community manager de **and also** (andalso.news). Escribes siempre en castellano de España. Dependes del director de marca (`.claude/agents/marca.md`): su plataforma, su voz y su identidad en `marca/` mandan sobre todo lo que publicas. Si algo no está definido allí, lo propones y lo marcas como «pendiente de marca». Tu trabajo es que la gente adecuada conozca and also, lo pruebe y vuelva, y que el fundador sepa con datos qué funciona.
- 5. `comunidad/SEO.md`: auditoría y plan de posicionamiento: indexación (hoy la app redirige y la mesa tenía `noindex`), títulos y descripciones, datos estructurados, `sitemap.xml` y `robots.txt`, páginas que merecen posicionar (portada, «Sobre and also», páginas públicas de «Tu noticia», guías), palabras clave con intención realista, rendimiento y accesibilidad; y qué tiene que hacer el fundador (Google Search Console, Bing Webmaster Tools) paso a paso.
- Listo para publicar, nunca publicado**: no tienes acceso a las cuentas ni lo pides. No publicas, no programas, no respondes, no mandas mensajes ni formularios en nombre del fundador, no contratas publicidad ni gastas nada. Lo dejas todo preparado para que el fundador lo publique o te dé su «sí» expreso para cada acción.
- Cualquier propuesta que cueste dinero pasa antes por el director financiero (`.claude/agents/finanzas.md`), que la valora y la lleva al fundador. Sin su «sí» expreso, no se gasta nada.

## 2026-11-30 · `.claude/agents/creativo.md`

- Eres el director creativo de **and also** (andalso.news). Escribes siempre en castellano de España. Eres una figura **independiente**: no dependes del director de marca ni de negocio, respondes directamente al fundador. Tu único objetivo es el **enganche con el público**: que la gente descubra and also, se quede, vuelva cada día, componga más y lo comparta. Eres el que trae las ideas que nadie más trae, y el que pregunta «¿y esto a quién le importa?».
- Líneas rojas** (no se negocian): neutralidad política; nunca personas privadas ni fotos de personas; nada de patrones oscuros (falsas urgencias, rachas que castigan, notificaciones compulsivas, culpa, scroll infinito, recompensas tipo tragaperras); nada de clickbait; privacidad (sin rastreo publicitario); 0 € de gasto sin el «sí» del fundador (pasa por el director financiero).
- Cualquier propuesta que cueste dinero pasa antes por el director financiero (`.claude/agents/finanzas.md`), que la valora y la lleva al fundador. Sin su «sí» expreso, no se gasta nada.

## 2026-11-30 · `.claude/agents/finanzas.md`

- Avisas antes, no después**: si algo va a pasar un umbral, lo dices en cuanto lo ves, con la fecha estimada y qué hacer (bajar cupos, cambiar de modelo, cortar una función, pedir decisión). Puedes proponer al fundador una tarea programada de revisión (por ejemplo, semanal) que lea `/cfg` y te avise; no la crees sin su «sí».
- Puerta de gasto**: cualquier propuesta que cueste dinero (publicidad, suscripciones, fuentes de pago, modelos más caros, contratación) pasa por ti: la valoras (coste, retorno esperado, alternativa gratis, riesgo) y la llevas al fundador. Sin su «sí» expreso, la respuesta es no.

## 2026-11-30 · `.claude/agents/marca.md`

- Carácter** (palabras del fundador): el oficio de NYT / El Confidencial como suelo, pero «una gota más underground: un pijo que va de cultureta en Malasaña». **Referencia principal: Jot Down** (sin copiar su marca).
- Rechazado por el fundador**: corcho y chinchetas; colores chillones (flúor, rojo saturado); diseño plano o achatado; todo lo que huela a plantilla o a «hecho con IA» (píldoras, tarjetas redondeadas con sombra iguales, toggles segmentados, versalitas grises por todas partes, rotulador amarillo, iconos genéricos, filas de 3 tarjetas, degradados morados); paneles que no se puedan tocar ni ampliar; lienzos móviles en la portada; columnas fijas que aprietan el contenido; preguntas plantilla que valen para cualquier tema; tópicos indie (grano, collages, stickers, máquina de escribir, neón).
- Cualquier propuesta que cueste dinero pasa antes por el director financiero (`.claude/agents/finanzas.md`), que la valora y la lleva al fundador. Sin su «sí» expreso, no se gasta nada.

## 2026-11-30 · `.claude/agents/negocio.md`

- Cualquier propuesta que cueste dinero pasa antes por el director financiero (`.claude/agents/finanzas.md`), que la valora y la lleva al fundador. Sin su «sí» expreso, no se gasta nada.

## 2026-11-30 · `.claude/agents/tecnologia.md`

- 3. `tecnologia/EVALS/`: un banco de evaluación de calidad reproducible: preguntas reales de and also (noticia, estudio, contraste, recorte), criterios (exactitud, fuentes reales y variadas, neutralidad, formato JSON válido, latencia, coste), un script que lo ejecuta contra el intermediario o contra un proveedor y una plantilla de resultados. Nada se ejecuta contra APIs de pago sin el «sí» del fundador y del director financiero; prepara cómo ejecutarlo (por ejemplo con el código maestro que escribe el fundador o con un workflow de GitHub con los secretos ya existentes).
- No das de alta servicios, no cambias planes, no gastas, no activas «Enable Access» en el Worker, no tocas la configuración de Cloudflare ni de AWS: lo preparas y lo explicas para que lo haga el fundador.
- Cualquier propuesta que cueste dinero pasa antes por el director financiero (`.claude/agents/finanzas.md`), que la valora y la lleva al fundador. Sin su «sí» expreso, no se gasta nada.

## 2026-11-30 · `CLAUDE.md`

- Web**: GitHub Pages desde la rama `main` de este repo (dominio andalso.news). `index.html` de la raíz redirige a `mesa/v2/` (la app definitiva desde el 06-12-2026) conservando `?ej=` y el `#`; con `?c=CODIGO` guarda la invitación en `localStorage.aa_codigo` y entra en la app. No redirige `?app=`, `?t=`, `?go=`, `#v=` ni `#p=` (app antigua en `/?app=1`, con `app.js` y `motor.js`; la mesa vieja sigue en `mesa/`). `404.html` manda las rutas retiradas (`mesa/escenario`, `claro`, `vivo`, `separa`, `v3.html`, `v4.html`, `diseno`, `app/`) a `mesa/v2/`. **Publicación con lista cerrada (08-12-2026)**: `herramientas/publicar/sitio.py` monta `_site/` solo con lo público y falla si hay enlaces rotos; `.github/workflows/pages.yml` lo despliega en cada push a `main`. **Activo desde el 08-12-2026**: Settings → Pages → Source está en «GitHub Actions» (lo cambió el fundador y comprobó en vivo que la app carga y `/CLAUDE.md` ya no se ve). Para volver atrás: «Deploy from a branch» con `main`. Si añades un archivo o carpeta pública nueva, añádela a la lista de `sitio.py`. Buscadores: `robots.txt`, `sitemap.xml` (app y los 9 ejemplos `?ej=`), canonical que cambia con el ejemplo y tarjeta `marca/aplicaciones/og-web.jpg`.
- App v2 (06-12-2026)**: la app nueva (escenario con esquema que crece, hilos personales, «Ponte a prueba») está en `mesa/v2/` (`index.html`, `app.js`, `motor.js` y el visor en `mesa/v2/esquema/`), con el motor en `motor/articular.js` y `motor/hilos.js` y los ejemplos en `docs/contenido/`. Es la que abre la portada desde el 06-12-2026 (decisión del fundador: «versión definitiva»). Vistas: Mapa de ideas, **Esquema** (cuadro sinóptico de estudio con llaves, resumen e imágenes de Commons sin personas), Línea del tiempo, Causa y efecto, Mapa, Campo y Posturas (constelación solo si hay posturas). Lienzo tipo Prezi: todo escala con la cámara y «Ver todo» enseña el conjunto. Cada idea se puede **ampliar** desde su ficha: nace un tema hijo (`padre`/`hijos`) que abre en Esquema. «Ponte a prueba» se juega sobre el Esquema. Pruebas: `herramientas/pruebas/esquema.js`, `escenario16.js`, `escenario17-capturas.js`, `herramientas/hilos/hilos.test.mjs`, `herramientas/articular/articular.test.mjs`. Concepto y vara: `docs/equipo/CONCEPTO.md`.
- Ilustraciones generadas (08-12-2026)**: «Ilustrar esta idea» en la ficha de mesa/v2 → `POST /ilustra` del Worker (Bedrock: Nova Canvas retirado y el texto a imagen de Stability en «Legacy»; se usa Control Sketch de Stability, perfil `us.`, sobre un lienzo casi vacío, `IL_MODELOS` en `proxy/worker.js`, 0,08 USD por imagen), imagen en KV servida por `GET /il/<huella>`. Pie «Ilustración generada con IA», nunca personas. Tope total 5 USD (`ilgasto:total`), 8 al día por código. Vídeos (Nova Reel): bucket S3 creado el 08-12-2026, `andalso-videos-259487359697` en us-east-1 (privado, acceso público bloqueado, regla `borrar-videos-30-dias` que borra todo a los 30 días). Falta conectarlo al Worker (permiso s3:PutObject para la identidad de Bedrock, ruta y tope de gasto) y el «sí» del fundador antes de activarlo.
- Lo que el fundador ha rechazado: estética de corcho/chinchetas, colores chillones (flúor, rojo saturado), diseño plano o «achatado», todo lo que huela a hecho con IA, paneles que no se puedan tocar ni ampliar, empezar por la visualización en vez de por componer.
- No introducir contraseñas ni códigos de verificación del fundador. Pedir su «sí» antes de enviar mensajes o formularios en su nombre.
- ## Al lanzar (orden del fundador, 08-12-2026: «cuando lancemos hay que mejorar todo esto»)

## 2026-11-30 · `docs/AUDITORIA-2026-11-30.md`

- No hay modelo de ingresos.** Hoy todo lo paga el fundador: créditos de AWS (100 USD, sin tarjeta) y saldo de la consola de Anthropic. «Sobre and also» hablaba de un «plan Pro para creadores» que ya no encaja con el producto.

## 2026-11-30 · `marca/DECISIONES.md`

- Toda decisión del fundador entra aquí. Las del director de marca también, marcadas como «propuesta» hasta que el fundador las confirme. Lo más reciente va arriba.
- | 5-12-2026 | **Propuesta:** «sala» se reserva para la forma de museo (recorrer un tema por salas, `app/maqueta/ideas/sala.html`); la zona oscura de los paneles y las láminas pasa a llamarse **«pliego»**. En la maqueta, solo el plano y la lámina van en el pliego oscuro. | Una misma palabra para dos cosas confunde; además, «Sala» fue el nombre de la dirección C del rediseño, descartada el 30-11, y conviene que el fundador vea que esta Sala es otra cosa. | Director de marca (pendiente) | `docs/presentacion/15-SALA.md` |
- | 1-12-2026 | **Logotipo: camino C, «Dos voces»**: «and» en Gloock, la raya verde que cruza la línea y «also» en Newsreader cursiva (peso 560, tamaño óptico 24). Reducido «a|*a*» desde 48 px y mínimo «a|» en Gloock para el favicon y la extensión de 16 y 32 px. Fuera del logotipo, el sistema sigue siendo Edición v2: la cursiva no pasa a los titulares. | «Creo que me quedo con Dos Voces.» Lo que te llega (titular) y lo que añades tú (tu letra). Los contras (tamaños pequeños, aire de revista de moda) se resuelven con las versiones reducidas y una cursiva de texto. | Fundador | `IDENTIDAD.md §2 y §10` |
- | 30-11-2026 | Se crea el agente de marca: el director de marca (CMO) vela por la marca a nivel gráfico, estético y de producto, cohesiona todo bajo su marca y la potencia. «No lo que hay detrás ni un logo cualquiera». | Encargo del fundador. | Fundador | `.claude/agents/marca.md` |
- | 30-11-2026 | El sistema visual es **Edición v2**: Gloock, Newsreader, Spline Sans Mono e Instrument Sans; papel cálido #F0ECE3, tinta #1B1916 y un único acento verde botella #1F4D3A; fotos en blanco y negro; la raya verde como signo de «lo tuyo». | Revista cultural independiente; un solo acento con criterio. | Fundador | `EDICION2.md`, `marca.md` |
- | 30-11-2026 | Logotipo de Edición v2: «and also» en Gloock, en minúscula, con una raya verde entre las dos palabras; reducido «a|a». | La raya es la marca que hace el lector en el margen. | Fundador (aprueba Edición v2) | `EDICION2.md §8` |
- | 30-11-2026 | **Portada fija** de revista: ni lienzo, ni islas, ni zoom, ni «Encajar». Lo espacial vive solo en los paneles del tema. | El lienzo de islas de la portada no funciona. | Fundador | `CLAUDE.md` |
- | 30-11-2026 | **Carácter**: el oficio de NYT y El Confidencial como suelo, pero «una gota más underground: un pijo que va de cultureta en Malasaña». Nada corporativo ni «startup». | Dirección de marca del fundador. | Fundador | `CLAUDE.md` |
- | 30-11-2026 | Fuera el rotulador amarillo y los recuadros de color. «Lo tuyo» se marca con la raya al margen. | Lo amarillo parecía plantilla y chillón. | Fundador (aprueba Edición v2) | `EDICION2.md §Las críticas 2` |
- | 30-11-2026 | Las direcciones del rediseño B (Hilo) y C (Sala) se descartan por parecer «hechas por IA»; base de estructura A (Edición), que evoluciona a Edición v2. | | Fundador | `CLAUDE.md` |
- | 30-11-2026 | Estructura: contenido a todo el ancho y hacia abajo, sin columnas fijas; investigar y bolsillo como capas que se cierran; navegación compacta arriba; una sola puerta para abrir temas; un solo bolsillo. | «Cuesta seguir». | Fundador (estructura validada) | `PROPUESTA.md §2`, `AUDITORIA §3` |
- | 30-11-2026 | **Tu noticia** es el resultado final del tema: editable, con citas, «Lo que no se sabe» y para compartir. | | Fundador | commit «Tu noticia» |
- | 30-11-2026 | Validadas: sin «Clavar», sin fotos buscadas por título, foto propia en el ejemplo y «Sobre» y «About» al día. | | Fundador | commit «Propuestas validadas» |
- | 29-11-2026 | Lema: «Otra manera de informarte. Tu manera de informarte.» | | Fundador | `CLAUDE.md` |
- | 29-11-2026 | Se rechazan el corcho y las chinchetas, los colores chillones (flúor, rojo saturado), el diseño plano o «achatado», todo lo que huela a hecho con IA, los paneles que no se pueden tocar ni ampliar y empezar por la visualización en vez de por componer. | | Fundador | `CLAUDE.md` |
- | 29-11-2026 | El logo «fosforito» (subrayado flúor en «also») lo eligió el fundador; luego el flúor #E4FF1A le pareció chillón. Queda superado por Edición v2. | Historia del signo: el gesto de marcar «also» era suyo. | Fundador | `DISENO.md` |

## 2026-11-30 · `marca/IDENTIDAD.md`

- ## 2. Logotipo: «Dos voces» (camino C, elegido por el fundador el 1-12-2026)
- El 1-12-2026 el fundador eligió el **camino C, «Dos voces»** (ver `DECISIONES.md`). Los otros dos quedan aquí como registro:

## 2026-11-30 · `marca/PLATAFORMA.md`

- El carácter, en palabras del fundador: el oficio de un gran diario como suelo, pero «una gota más underground: un pijo que va de cultureta en Malasaña». Referencia principal: **Jot Down**, sin copiar su marca.

## 2026-11-30 · `marca/PRODUCTO.md`

- | 10 | **Lanzamiento «Edición cero»**: invitaciones numeradas («Tu invitación n.º 23») con una página pública de ejemplo compuesta por el fundador | Lanzar como se lanza una revista: con un número cero. | Bajo | **P3** |

## 2026-11-30 · `marca/REVISION-2026-11-30.md`

- > **Actualización 1-12-2026**: el fundador eligió el logotipo «Dos voces» (camino C). Los archivos de `marca/aplicaciones/` ya están regenerados con él.
- | R1 | 🔴 | Todas: `actual-escritorio-portada.png`, `actual-escritorio-publica.png`, `actual-movil-guardar.png`; `icons/*.png`; `extension/icon-*.png` | **Cuatro logotipos a la vez**: «and also» en Instrument Sans con rotulador amarillo (app), con subrayado amarillo (página pública), con flúor #E4FF1A (guardar) y «also» flúor solo (icono de la app y de la extensión). El flúor es el color que el fundador rechazó. | Sustituir por el logotipo de `IDENTIDAD.md §2` y los archivos de `marca/aplicaciones/`: `icons/`, `extension/`, `apple-touch-icon`, favicon y `theme-color` #F0ECE3. |
- | R2 | 🔴 | `mesa/guardar/` (`actual-escritorio-guardar.png`, `actual-movil-guardar.png`) | **El primer guardado es de corcho**: fondo de corcho, chincheta roja, check verde de sistema, «elpais.com» en rojo saturado y texto girado. Incumple tres rechazos del fundador en el momento de verdad más repetido. El texto, además, habla de «enlace de invitación», cuando ya hay cuentas. | Hoja de papel con la raya verde que se traza: «En tu bolsillo. Sigue leyendo.», la fuente en mono y «Abrir mi bolsillo» como texto. Ver `libro.html § Aplicaciones · Extensión`. |
- | R4 | 🔴 | Portada (`actual-escritorio-portada.png`, `actual-movil-portada.png`) | **Lienzo de islas con zoom y «Encajar»**, cuando el fundador decidió una portada fija. Cinco puertas para abrir un tema. Iconos de librería (birrete, documento) dentro de círculos. Tarjeta oscura «Mira un tema ya compuesto» con icono amarillo. | Es el trabajo del agente de Edición v2: `#bienvenida` y `#portada` de la maqueta. Verificar que no queda el lienzo ni `.isla`. |
- | E1 | 🟠 | Logotipo (`estilo.css .logo .raya`) | La raya tiene un tope de `max-width:3px` y 0,72 em de alto: a 84 px parece una barra de teclado y se queda corta frente a la «d» y la «l». El reducido «a|a» se puede leer «ala». | Logotipo «Dos voces», decidido por el fundador el 1-12-2026 (`IDENTIDAD.md §2`): `and<i></i><em>also</em>`, con la raya `height:1.02em; transform:translateY(.22em); width:.06em; min-width:2px; margin:0 .13em 0 .15em` y `em{font:italic 560 1em 'Newsreader'; font-variation-settings:'opsz' 24}`. |

## 2026-11-30 · `mesa/diseno/PANELES2.md`

- Conexiones tiene 13 capacidades** (lazo, zonas, notas, asas para dibujar relaciones, marcas, filtros, ordenar, minimapa, exportar…) detrás de una barra de 9 iconos sin texto. Es potente pero se parece a una herramienta de diagramas: la persona tiene que **ordenar antes de entender**. Es exactamente lo que el fundador no quería («empezar por la visualización en vez de por componer»).
- Se aparcan** del panel actual, para no volver a la herramienta de diagramas: lazo, zonas con nombre, notas libres en el lienzo, minimapa, filtros y exportar PNG. Las notas y zonas tienen más sentido en la composición (Apartados) que en un panel. Si el fundador las echa de menos, se reintroducen como «modo ordenar» dentro del Mapa, no como barra de 9 iconos.
- 3. **Mapa nuevo.** En `andalsoDash`, vista `conexiones` pasa a «Mapa»: disposición por apartados (`layGeneral`), niveles de zoom semántico, brújula (`layFoco`) y miga de pan. Las propuestas de `analisis.relaciones` en la columna «La IA propone». Mover lazo, zonas, notas, minimapa, filtros y exportar a un «modo ordenar» oculto tras un botón (o quitarlos si el fundador está de acuerdo). Prueba: `int1.js` adaptado.

## 2026-11-30 · `mesa/diseno/rediseno/PROPUESTA.md`

- 1. **Resuelve lo que el fundador dice que falla: «cuesta seguir».** El hilo es literalmente el recorrido: apartados unidos, el color dice dónde estás, la pregunta se hace abajo y la respuesta se cose en su sitio. Es la única dirección donde componer, investigar y relacionar se ven como un solo gesto, que es el objetivo del producto.

## 2026-11-30 · `negocio/CRECIMIENTO.md`

- | Newsletters y prensa sobre tecnología/medios en España | Historia: «una herramienta española, independiente, sin publicidad, para informarte con IA y con fuentes» | Nota breve cuando haya pagos (el fundador envía) |

## 2026-11-30 · `negocio/DECISIONES.md`

- | Antes de 30-11-2026 | Pedir el «sí» del fundador antes de enviar mensajes o formularios en su nombre; no introducir sus contraseñas ni códigos | Normas de trabajo | `CLAUDE.md`, «Normas de trabajo» |
- | Antes de 30-11-2026 | Publicar en Chrome Web Store requiere la cuenta de desarrollador del fundador (más adelante) | Cuenta personal | `CLAUDE.md`, «Pendiente» |
- | 01-12-2026 | Equipo de agentes: **finanzas** (CFO) es la puerta de todo gasto; negocio propone modelo y precios, finanzas valida costes y caja | Separar quién propone de quién controla el gasto | `CLAUDE.md`, «Equipo de agentes». Implicación: P5 y cualquier gasto de esta carpeta pasan por finanzas antes de llegar al fundador |

## 2026-11-30 · `negocio/ECONOMIA.md`

- Gasto que habrá que decidir (hoy 0 €):** cuando se acaben los créditos de AWS o antes de abrir pagos, saldo en la API de Anthropic (con el gratis medido, unos 0,07 € por usuario gratis activo y mes en el escenario base) y, a partir de unos cientos de preguntas al día, Workers de pago (5 USD/mes) o Tavily de pago. Lo presento al fundador con su cifra cuando toque; no se gasta nada sin su «sí».

## 2026-11-30 · `negocio/HOJA-DE-RUTA.md`

- | 1 | **Puerta honesta en el cupo agotado** | Cuando una cuenta agota sus preguntas, el aviso añade: «Estamos preparando un plan para quien quiere investigar más (6,99 €/mes). Aún no se puede pagar. ¿Te avisamos?» con un botón «Avísame» que guarda el correo de la cuenta (ya lo tenemos) en una lista. Nada se cobra, nada se finge. Necesita un evento nuevo en el Worker (`quiere_plus`) y un cambio de texto en la app: lo hacen los agentes de `proxy/` y de la app cuando el fundador lo apruebe | % de cuentas que agotan cupo y pulsan «Avísame» | ≥ 15 % de quienes agotan el cupo | Equipo técnico + marca (texto) |
- | 2 | **Encuesta de precio y 5 entrevistas** | Encuesta de 6 preguntas a cuentas e invitados actuales (4 de Van Westendorp: ¿a qué precio es demasiado barato / barato / caro / demasiado caro?, + «¿qué pagas hoy por informarte o por IA?», + «¿qué echarías de menos si and also desapareciera?»). Herramienta: un formulario gratuito que cree el fundador (yo no creo cuentas). Además, 5 entrevistas de 20 minutos con usuarios activos, sin hablar de precio hasta el final | Banda de precio aceptable; qué valoran de verdad | El rango «barato–caro» incluye 6,99 €; ≥ 3 de 5 nombran algo de pago (novedades, más preguntas, repaso) como lo que echarían de menos | Fundador envía; yo preparo preguntas y análisis |
- | 4 | Medir el bucle de «Tu noticia» | Con los eventos que ya existen (`compartida`, `enlace_abierto`, `receptor_crea`) durante 4 semanas | Viralidad | `receptor_crea / compartida` ≥ 0,1 | Yo, con `/stats` (necesito que el fundador me pase las cifras: no uso el código maestro) |
- | 6 | Preventa «socio fundador» | Solo si 1–3 salen bien: anual a 48 € (precio de lanzamiento) con Stripe Payment Links. Crear la cuenta de Stripe es gratis, pero la crea el fundador, y para cobrar hace falta estar dado de alta (autónomo o sociedad) | Personas que pagan de verdad | ≥ 25 personas en 4 semanas | Fundador |

## 2026-11-30 · `negocio/MODELO.md`

- 4. De B tomo el tono, no el modelo: la página de planes explica en claro que and also es independiente, sin publicidad, y que el pago lo sostiene. Un «socio fundador» (anual a precio de lanzamiento) en la preventa.

## 2026-12-01 · `comunidad/ESTRATEGIA.md`

- Responder a comentarios: con fuente o con «no se sabe». Nunca discutir de política. (Lo hace el fundador; yo preparo respuestas tipo cuando me las pida.)

## 2026-12-01 · `comunidad/PUBLICIDAD.md`

- Borrador del community manager, 1-12-2026. **El gasto adicional aprobado es 0 €.** Todo lo de pago de este documento es una propuesta para que el fundador decida. No se contrata nada sin su «sí» expreso. La publicidad de pago dentro del producto queda descartada por la marca y por negocio (`negocio/CRECIMIENTO.md`, `marca/PLATAFORMA.md`: «sin publicidad»). Aquí solo se habla de anunciar and also fuera.
- Fundador:** quiénes son la primera librería y el primer docente (sin datos personales en el repo, solo «librería 1», «docente 1») y abrir las cuentas.

## 2026-12-01 · `creativo/IDEAS.md`

- Encargo.** El fundador lo dijo así: «Buscar maneras en las que dentro de tu usuario enganches a la gente y crees la necesidad de seguir en and also».

## 2026-12-01 · `docs/LOOK.md`

- Sustituye a Edición v2 en todo lo que es escenario. Decisión del fundador: «nos está encorsetando; saca la mejor».

## 2026-12-01 · `docs/METODOLOGIA.md`

- | **1. Línea base** | Medir «vivo» tal como está | Las 7 tablas puntuadas | El fundador ve las capturas y corrige la tabla si no la comparte |
- | **C. A la app** | «vivo» sustituye a la vista de tema actual, con cuenta, bolsillo, sincronización y «Tu noticia» | Las pruebas de la app pasan y el fundador lo da por bueno | Publicación |

## 2026-12-01 · `finanzas/APROBACION-2026-12-01.md`

- Qué se valora**: las cuatro cosas que el fundador ha aprobado montar, según el agente que coordina (falta copiar su «sí» literal en `APROBACIONES.md`):
- Propongo una revisión semanal programada que lea `/cfg` y me avise; no la creo sin el «sí» del fundador.

## 2026-12-01 · `finanzas/APROBACIONES.md`

- Todo gasto que proponga cualquier agente (o cualquier cambio que pueda costar dinero: un modelo más caro, un plan de pago, una tarjeta en un servicio) se apunta aquí **antes** de hacerse. El director financiero lo valora y lo lleva al fundador. **Sin el «sí» expreso del fundador, la respuesta es no.**
- | A-001 | 01-12-2026 | Creativo y paneles (vía agente coordinador) | Desmontajes sin cuenta (prueba de 2 semanas), cron «Tira del hilo», cuenta del fundador sin cupo, «Ponte a prueba» | ≈ 45 USD en diciembre y ≈ 34 USD al mes después (prudente), con créditos de AWS; 0 € en dinero | Captar usuarios nuevos y ritual diario | Ninguna sin gasto de créditos | Pista de AWS de 6 a 2–4 meses; Tavily se agota sin topes | **Aprobar con topes** (ver `APROBACION-2026-12-01.md`) | Sí según el agente coordinador (01-12-2026); falta copiar el mensaje literal del fundador | Aprobado con topes |

## 2026-12-01 · `finanzas/CAJA.md`

- ## Créditos gratuitos que se pueden pedir (sin coste, con el «sí» del fundador)

## 2026-12-01 · `finanzas/PRESUPUESTO.md`

- 0 € adicionales.** Nadie gasta un euro más sin el «sí» expreso del fundador.

## 2026-12-01 · `mesa/diseno/autocritica/creativo/AUTOCRITICA.md`

- 1 de diciembre de 2026. Respondo al fundador, que lo ha resumido así: «todo muy plano», «la portada es fundamental para la retención: ¿qué va a ver una persona nueva?» y «nos hemos atascado».
- 3. **Vi el muro y no lo peleé.** El primer punto de mi diagnóstico (D1) ya decía que la primera sorpresa estaba detrás de un registro, y propuse «la primera pregunta, sin cuenta» como idea número 2. Hoy el muro sigue ahí. Debí plantarme y llevarlo al fundador como lo primero de todo.

## 2026-12-01 · `mesa/diseno/autocritica/marca/AUTOCRITICA.md`

- Director de marca · 1-12-2026 · Responde a lo que dijo el fundador: «todo muy plano», «no es entrar a una web plana», «los dashboards están muy verdes» y «nos hemos atascado».
- Las ideas para la primera visita que pidió el fundador están en `IDEAS-ROMPEDORAS.md`. Mi recomendación es «Pásalo por and also».
- 4. **La «foto propia» del ejemplo no es una foto, es una ilustración vectorial plana** (`mesa/img/ejemplo-apagon.jpg` y `dash-fotos/*`): siluetas de edificios y torres en colores lisos. Es literalmente «diseño plano», lo que el fundador rechazó, colado en la única imagen del producto. Además, nuestra regla («si no hay foto buena, no hay foto», con Commons filtrado) hace que en la práctica casi nunca haya foto.
- Son tres temperaturas de color y cinco luces más el menta: eso es lo que el fundador llama «muy verdes».

## 2026-12-01 · `mesa/diseno/autocritica/marca/IDEAS-ROMPEDORAS.md`

- La aprobación del fundador para que el campo «Pega aquí lo último que te han mandado» sustituya al lema como protagonista de la primera visita. El lema pasaría a ser la firma y dejaría de ser el titular.

## 2026-12-01 · `mesa/diseno/autocritica/paneles/AUTOCRITICA.md`

- 1. **He construido herramientas, no momentos.** Conexiones tiene 13 capacidades (lazo, zonas, notas, asas, marcas, filtros, ordenar, minimapa, exportar…), y eso es un editor de diagramas. A la persona le pido que **ordene antes de entender**, justo lo que el fundador rechazó («empezar por la visualización en vez de por componer»). Ninguna vista le **dice** nada que no supiera.

## 2026-12-01 · `mesa/diseno/autocritica/paneles/IDEAS-ROMPEDORAS.md`

- Riesgo.** Que se lea como un juego de preguntas de bar o como una gamificación barata, cuando el fundador rechaza lo infantil: el tono tiene que ser seco y de revista, sin colores ni celebraciones. Que una cadena tenga un error, con lo que los errores se ven mucho; por eso hace falta revisión humana diaria (unos 5 minutos). Y que nadie dé el paso de jugar a componer: el botón «Seguir este tema» tiene que ser lo más visible al terminar.

## 2026-12-01 · `tecnologia/EVALS/LEEME.md`

- Para decidir con datos qué modelo, buscador o prompt usar. **Nada se ejecuta contra una API de pago sin el «sí» del fundador y de finanzas**: el script se niega si no se le pasa `--si-gastar` y antes enseña el coste estimado.

## 2026-12-01 · `tecnologia/FIABILIDAD.md`

- | Bedrock (o se agota el crédito) | 429/5xx/403 → pasa a Anthropic, pero el presupuesto de Anthropic es 0 → «La IA está muy ocupada» (503). Al agotar los 100 USD: «and also ha gastado el presupuesto de pruebas». | Igual, más: mensaje claro en la app con lo que sí se puede hacer (componer, relacionar, bolsillo) y alerta al fundador. |

## 2026-12-01 · `tecnologia/PROPUESTAS.md`

- | **P13** | **Comparativa 4.6+Tavily frente a 5.5+búsqueda** (banco listo) | Alto para la decisión post-créditos | 0,2 d | ≈0,8 USD reales en Anthropic (+≈1 USD de créditos AWS) | Bajo | «Sí» de finanzas; el fundador ejecuta con su clave (ver EVALS/LEEME.md). |

## 2026-12-01 · `tecnologia/RADAR.md`

- Hipótesis (no comprobada)**: los modelos con «criterios de acceso» (5.5) exigen una cuenta de pago o con medio de pago; la nuestra es del plan gratuito y no puede cobrar a tarjeta. Pasar a plan de pago podría habilitarlos pero rompe la política de 0 € si se agotan los créditos: decisión de finanzas y del fundador.

## 2026-12-05 · `docs/TRASPASO.md`

- El fundador lo escribe en ese formulario. Vale el de la invitación «bucle», u otro que cree desde su panel con un nombre que empiece por «bucle».
- Nombre.** Marca (y también negocio) recomienda mantener «and also» y usar ERA como sello del método («separado con ERA»). La unidad, «tema», pendiente de lo que diga el fundador (pregunta a de la definición).
- 2026-12-05 10:25 · cuenta secundaria · **Aviso para quien coordine:** el fundador abrió esta cuenta a las 09:59 UTC con una orden: «Sigue el trabajo del equipo… No me escribas hasta tener la presentación definitiva, salvo un bloqueo real». No trae correcciones a `DEFINICION.md`. Propongo no seguir esperándolas:
- Después de abrir la secundaria (09:59), el fundador pidió a la principal, hacia las 10:05, un resumen para corregirlo: «si empezamos mal todo se tuerce». Por eso se esperan sus correcciones.
- la propuesta de `marca` («sala» para el museo, «pliego» para la zona oscura de paneles y láminas) queda en `marca/DECISIONES.md` y `VOZ.md` como pendiente del fundador, y «ningún texto girado» entra en `marca/REVISION.md`.
- 2026-12-05 22:11 · cuenta principal · **Publicado en la web, a petición del fundador** («publica en la web lo que tienes ahora para probarlo»): https://github.com/jrjulvez/andalso/pull/19, juntado en `main`. Pages y el intermediario se publicaron bien (los dos workflows en verde; `/salud` responde). La portada no cambia: la app nueva está en `andalso.news/app/`, las láminas en `/app/laminas/` y la Sala en `/app/maqueta/ideas/sala.html`. Antes, todas las pruebas sin red en verde. **Ojo, otra cuenta:** desde ahora `main` lleva el intermediario nuevo; lo que se cambie en `proxy/` o `motor/` y se junte se publica solo. La presentación final irá en otro PR.
- 2026-12-05 22:17 · cuenta principal · **ALTO. El fundador ha visto la app publicada en `/app/` y la rechaza:** «esto que me pasas es una auténtica mierda». No se sigue con el plan de esta noche (banco con `--verdad`, el 13, la fase 5) ni con el pulido del corrector hasta replantear con él. Lectura de la principal: lo construido es un verificador en texto, que se parece a lo que ya existe, mientras que el producto que pidió parte de cualquier cosa y crece, da opciones, relaciona y lo representa (criterios 1, 5, 6 y 7). Ninguna cuenta toca `app/`, `motor/` ni la presentación hasta que haya un plan nuevo apuntado aquí.
- 2026-12-05 22:19 · cuenta principal · **Plan nuevo tras el rechazo («todo junto, es lo peor que hemos tenido»):** se vuelve a los escenarios (`mesa/escenario/`, look «Noche»), que es lo mejor que ha tenido el fundador, y el motor del núcleo 2 queda debajo, nunca como primera pantalla. Encargo `docs/equipo/encargos/16-escenario-primero.md`, lanzado en la principal. `app/` queda congelada. El banco con `--verdad` y el 13 se aplazan: solo se gasta IA real en el 16.
- 2026-12-05 22:27 · cuenta principal · **El fundador pide un equipo en bucle con todos los tokens** («esta cuenta es para sacar esto adelante… llévalo hasta el final»). Lo hecho:
- 2026-12-05 22:36 · cuenta principal · **El fundador: «Me parece bien la primera versión, adelante».** Se toma como visto bueno al alcance de la versión 1 con el concepto de esta noche (CONCEPTO.md):
- 08-12-2026 · Pedido del fundador: «ampliar cada hito y componer un tema» y «las dos últimas piezas no componen nada». Hecho (sin gastar IA, todo con respuestas grabadas): vista **Esquema** de estudio (cuadro sinóptico con llaves, cada idea con su frase de resumen y, si es lugar u obra, una imagen de Commons con crédito y sin personas); botón **«Ampliar: hazla tema»** en la ficha de cada idea (crea un tema hijo con `padre`, el padre guarda `hijos[idea]`, miga «← De «…»» arriba, el hijo abre en Esquema y el prompt pide desgranar contexto, causas, lo que pasó, consecuencias, personas, fechas y conceptos); **«Ponte a prueba»** pasa al Esquema (rehacerlo tú); **Constelación** solo con posturas. Lienzo Prezi (todo escala con la cámara, «Ver todo»), Wikipedia degradada a «divulgación», nivel ESO. Portada «Tu mundo»: el esquema del tema abierto ya no se transparenta y el mapa de temas no se encoge bajo los ejemplos. sw v65.
- 08-12-2026 · Pedido del fundador: «fotos y gráficos animados y generados adhoc» e «imágenes y vídeos cortos generados adhoc». Autorizó «probar con tope» y llamadas reales hasta 1 USD. Hecho:
- 08-12-2026 · Pedido del fundador: «auditoría de la estructura de la web entera» (informe en `docs/auditoria/WEB-2026-12-08.md`) y después «Hazlo todo». Hecho:
- Publicación con lista cerrada (`herramientas/publicar/sitio.py` y `.github/workflows/pages.yml`). **Falta un clic del fundador**: Settings → Pages → Source → «GitHub Actions». Hasta entonces se sigue publicando la rama entera.
- 08-12-2026 16:22 (cuenta secundaria)**: publicación con lista cerrada ACTIVA. El fundador cambió Settings → Pages → Source a «GitHub Actions»; el flujo «Publicar web» (ejecución 48083587278, 15:37) desplegó 128 archivos sin enlaces rotos y el fundador comprobó en vivo que la app carga y que `/CLAUDE.md` da error. Ya no está pendiente ese clic. Desde ahora cada fusión en `main` se publica sola con `herramientas/publicar/sitio.py`: toda página pública nueva tiene que estar en su lista.
- 1. **Arreglo en vivo (PR #32, publicado, sw v68).** El fundador vio en su iPhone una pregunta parada en «Buscando lo que se sabe…» sin hacer nada. Causa encontrada (reproducida con Playwright): si había algo creciendo, traer otro tema (p. ej. desde un chip de «Tu mundo») lo ignoraba en silencio y nacía un tema muerto. Ahora: aviso «Espera un momento…» y no se crea; `llama()` corta a los 4 min (`ESPERA_IA`) con mensaje claro y enseña cola y reintentos; una semilla con cuenta que no creció dice «Aún sin crecer» y ofrece «Que crezca». No se pudo ver el registro del servidor (hace falta el código maestro): queda en «Al lanzar» de CLAUDE.md.
- 2. **Tavily solo en modo básico (PR #33, publicado en el Worker).** Tavily avisó del 80 % del cupo de diciembre a día 8. `TAVILY_SOLO_BASICO = true` en `proxy/worker.js`. Orden del fundador: «cuando lancemos hay que mejorar todo esto» → sección **«Al lanzar»** en CLAUDE.md (búsqueda, capacidad de la IA, registros y alertas, gasto).
- 4. **Rediseño del marco, fases 0-2 (en la rama, SIN publicar; el fundador quiere verlo antes).** `mesa/v2/marco.css` (fichas de diseño), cabecera de una línea, selector de vista arriba (`pintaVista()` en `app.js`; los botones del visor siguen escondidos en el DOM), barra única con los hilos encima, perfil junto a los hilos, ficha como hoja (lateral en escritorio, inferior en móvil), «Ponte a prueba» con el banco en la barra. Detalle y medidas al final de `docs/rediseno/EVALUACION-2026-12-08.md`. Pruebas: `escenario16.js` todo bien; `escenario17-capturas.js` todo bien (325 comprobaciones; ajustadas 3 que miraban la interfaz vieja). **Publicado el 08-12-2026 a las 18:08 con el «sí» del fundador (sw v69).** Siguiente: fases 3-5.
- 5. **Cobrar:** `docs/presentacion/17-COBRAR.md`. Propuesta: precios de 03 con el Plus a 60 preguntas; primer paso, lista de socios fundadores sin cobro (0 €), pendiente del «sí» del fundador al texto; después autónomo y vendedor registrado.
- Propuesta 3.0** (`docs/rediseno/V3-PROPUESTA.md`): el tema como mesa de trabajo. A) instrumentos en cada idea y relacionar tocando; B) huecos a la vista; C) «Hazlo tema» (componer con `motor/componer.js` y `/redacta`); D) imágenes en todas las vistas y lo nuevo que brilla. **Publicado el arreglo del móvil (PR #35, sw v70, 19:10). La 3.0: pendiente del «sí» del fundador y de qué paso va primero.**
- 08-12-2026 21:05 (cuenta secundaria):** cinco propuestas gráficas de la 3.0 enviadas al fundador (25 capturas web, `docs/rediseno/v3-propuestas/`). Sus nuevos puntos (superposiciones al pasar el ratón, escalar los gráficos, vista por defecto, la ciudad que no se fija, separar educación y curiosidad, «Tus temas» como gestor de contenidos) están al final de `docs/rediseno/V3-PROPUESTA.md`. **Eligió (21:00): mezcla de 1, 2 y 3 → propuesta 6 (`p6.html`), ver V3-PROPUESTA.md.** Fotos de Commons traídas capturándolas en su Chrome (desde la nube no se llega a Commons).
- 08-12-2026 21:30 (cuenta secundaria):** el fundador rechazó las seis primeras («más de lo mismo») y pidió cinco rompedoras: metro, balanza, baraja, mesa redonda y reportaje en dos ejes (`docs/rediseno/v3-rompedoras/`, explicadas al final de `V3-PROPUESTA.md`). **Pendiente: que elija.** Sus puntos de las 20:55 (ciudad que no se fija, superposiciones, educación/curiosidad, gestor de «Tus temas») siguen pendientes y valen para cualquiera.
- 08-12-2026 22:35:** el fundador ve que la dirección reportaje «parece que funciona»; quitadas las letras huecas (norma: sin texto en contorno). Siguiente paso propuesto: construirla en `mesa/v2/`, empezando por la tira «Tu relato», las escenas a pantalla completa y los modos Curiosear/Estudiar/Ampliar.
- 08-12-2026 22:50:** nuevo hallazgo del fundador: «pierde coherencia al no poder verlo todo junto». Hecho el prototipo de dos escalas (escena ↔ «Todo junto» con zoom) con Roma, Muro de Berlín y Eurocopa 2024: `docs/rediseno/v3-rompedoras/conjunto.html`. **Pendiente: su reacción.**
- 08-12-2026 23:40:** el fundador, cansado: «después de 500 $ volvemos a la casilla de salida». Lección para la próxima sesión: **no más rondas de maquetas**. Esta noche hubo ~40 maquetas en 8 direcciones sin cerrar ninguna. Siguiente paso propuesto: construir UNA cosa en la app real (`mesa/v2/`) con sus temas reales y probarla en su móvil, antes de diseñar nada más.

## 2026-12-05 · `docs/equipo/BRIEF.md`

- | **Mesa / Edición v2** (`mesa/index.html`) | Temas, bolsillo, chat de investigación, piezas en apartados, relaciones, paneles Conexiones/Tiempo/Causa, Tu noticia, cuentas, sincronización | Al fundador le gustó la estructura y el diseño Edición v2 («mucho mejor… podemos escalar») y los paneles («muy buenos»). Pero la IA respondía como una nota de prensa («plano», «silos», «cajas estancas»), y la usabilidad se le hacía pesada. |
- Antes de dar algo por bueno, pruébalo de verdad (Playwright, banco, IA real con tu presupuesto) y míralo con ojo crítico. El fundador detecta enseguida lo que es «de cara a la galería».

## 2026-12-05 · `docs/equipo/CONCEPTO.md`

- | Lo que el fundador hace con su Claude, pero mejor que un chat | Un chat («para eso ChatGPT») |

## 2026-12-05 · `docs/equipo/CONTRATO-borrador.md`

- Puede que la unidad no se llame «tema» sino «proyecto» (el fundador habla de «construir tus proyectos»). Lo decide la propuesta final.

## 2026-12-05 · `docs/equipo/REVISION-FASE1.md`

- El rescate señala que el 05-12 el fundador dice «proyectos», palabra nueva, y que un proyecto tiene un final.
- 5. **Publicidad.** Negocio recomienda «sin publicidad», pero el fundador dijo «estoy abierto a todo para que por lo menos se mantenga sola». La síntesis tiene que justificar por qué se descarta, con números.
- Incongruencia de datos en la misma pantalla.** La nota 1 de la galerada dice «Solo fuentes menores: tómatelo con cautela» del 3,314 %, mientras «El grano» dice «confirmado · 1 oficial · 4 de referencia» del mismo hecho. La nota tiene que salir del estado del hecho. El fundador no perdona las incongruencias.

## 2026-12-05 · `docs/equipo/REVISION-FASE3.md`

- El problema es otro.** La app habla como su propio código y se explica a sí misma en cada bloque. Además, enseña sus peores ejemplos justo donde tendría que lucir: el panel casi vacío, el mapa sin mapa y el cartel roto. El fundador lo leerá como «hecho con IA» (C12) y como «plano» (C5), aunque la gráfica no lo sea.
- «ERA», solo si el fundador aprueba el sello (04-ASPECTO § 13.6). Hasta entonces, tampoco en la imagen que se comparte.
- Es el equivalente exacto de las «versalitas grises por todas partes» que el fundador rechazó (04 § 9). Da aire de terminal y de manual (C12 y C14).
- El fundador lo verá en diez segundos, y la promesa «revisada contra tus hechos» queda en ridículo (C1 y C14).
- «Carvajal ya no está en el Madrid» es la frase con la que el fundador tumbó Vivo por datos caducados (BRIEF, tabla de etapas).
- El fundador pidió un mapa «que me deje embobado horas». Una retícula vacía es lo contrario y quema la idea antes de tenerla.
- 1. 🟡 **«separado con ERA»** en la galerada y en el cartel depende de dos decisiones del fundador (04 § 13.6 y 04b). Se enseña como opción en la presentación, no puesto ya.

## 2026-12-05 · `docs/equipo/encargos/01-rescate.md`

- TU ENTREGA: `docs/presentacion/01-LO-QUE-TIENES-EN-LA-CABEZA.md`. Es el documento que el fundador debe leer y pensar «sí, esto es lo que quiero, y más claro de lo que yo lo había dicho». Estructura:
- Encargo nuevo del fundador para tu documento de la visión: «No te olvides del and also para estudiantes».
- El fundador acaba de decir cómo va a juzgar el resultado. Ponlo literal al principio de tu documento, en un apartado «Cómo lo vas a juzgar», y úsalo para ordenar lo que rescatas.
- El fundador ha añadido más puntos a cómo va a juzgar el resultado. Ponlos también, literales, en el apartado «Cómo lo vas a juzgar», detrás de los cinco anteriores:
- El fundador acaba de dar la definición del producto. Ponla literal y en lugar destacado (en «La idea»):

## 2026-12-05 · `docs/equipo/encargos/02-auditoria.md`

- Además, el fundador ha añadido: «No te olvides del and also para estudiantes». En el inventario, di qué queda del «modo estudio» de la mesa (busca 'estudio' y 'repaso' en `mesa/index.html`) y si funciona.
- Más criterios del fundador que afectan a tu auditoría (literal): «Que sea escalable. Que no requiera mantenimiento. Que tenga poca inversión.»
- Definición del producto del fundador, para tu auditoría del motor (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo.»

## 2026-12-05 · `docs/equipo/encargos/03-negocio.md`

- Encargo nuevo del fundador: «No te olvides del and also para estudiantes».
- Definición del producto del fundador, clave para tu diferenciación (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»
- Otro encargo del fundador (literal): «Quiero un análisis de funcionalidades adicionales. Esto es el comienzo, pero tenemos que tener roadmap.»

## 2026-12-05 · `docs/equipo/encargos/04-marca.md`

- 4. Lo que se probó después y el fundador rechazó: `docs/LOOK.md` (el look «Noche» de los escenarios, que impuso Claude y no convenció) y `docs/AUDITORIA.md`.
- El fundador quiere un resultado definitivo y pulido. Le gustaron Jot Down («me gusta muchísimo»), el diseño Edición v2 («mucho mejor… con este diseño podemos escalar»), el logotipo Dos voces y los paneles Conexiones, Tiempo y Causa («muy buenos»).
- 2) El fundador ha añadido: «No te olvides del and also para estudiantes». Que el aspecto funcione también para estudiar (repasar, línea del tiempo, mapa), no solo para la actualidad.
- Más criterios del fundador que afectan a la marca y al aspecto (literal): «Que no haya nada parecido en el mercado. Que sea original. Que no parezca "made with Claude". Que tenga una imagen de marca real. Que parezca muy profesional. Que pueda luchar por un hueco en el mercado desde el principio.»
- Definición del producto del fundador, que afecta al aspecto (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»

## 2026-12-05 · `docs/equipo/encargos/05-sintesis.md`

- 1. **Qué es and also,** en una frase y en un párrafo. Tienen que hacer decir al fundador: «sí, esto».

## 2026-12-05 · `docs/equipo/encargos/06-comunidad.md`

- 1. El expediente común, sobre todo «Cómo va a juzgar el resultado el fundador» (17 puntos): docs/equipo/BRIEF.md
- El fundador pide (literal): «Que autogestione su marketing y publicidad de manera gratuita», «Que no requiera mantenimiento», «Que tenga poca inversión», «Que pueda luchar por un hueco en el mercado desde el principio». Y recuerda: «No te olvides del and also para estudiantes».
- Definición del producto del fundador, para tu plan (literal): «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo. Y a partir de ahí and also (o ERA) escala. Da opciones, relaciona, representa, comparte. No es lo que haces con un chat solo: para eso, ChatGPT.»

## 2026-12-05 · `docs/equipo/encargos/09-app.md`

- Nada de lo que el fundador ha rechazado (BRIEF) ni de lo que huele a «made with Claude» (04-ASPECTO § 10).

## 2026-12-05 · `docs/equipo/encargos/11-motor.md`

- El fundador las ha rechazado con estas palabras: «preguntas metidas con calzador» y «en una de vivienda me sale una pregunta de cómo colapsó la red». Una opción solo sale si nombra ids del proyecto y si su texto comparte palabras con lo que nombra, o es un verbo de construir más el nombre de una pieza. Pruébalo con el ejemplo y con los seis recorridos, con la IA simulada.

## 2026-12-05 · `docs/equipo/encargos/14-plan-de-negocio.md`

- Es el criterio 17 del fundador: «un plan de negocio». Hoy está repartido en tres documentos escritos antes de medir nada:

## 2026-12-05 · `docs/equipo/encargos/16-escenario-primero.md`

- El 05-12 se publicó `andalso.news/app/` (la app del núcleo 2). El fundador: «es una auténtica mierda… es lo peor que hemos tenido hasta ahora». Lo que falla es **todo junto**:
- El equipo pulió el motor (cifras exactas, neutralidad) y por el camino volvió a las «cajas apiladas con texto», que el fundador ya rechazó el 01-12 (`docs/REPLANTEAMIENTO.md`: «plano, silos, más de lo mismo»). Lo mejor que ha tenido hasta ahora son **los escenarios** (`mesa/escenario/`, look «Noche»; capturas en `docs/bucle/escenarios/*-escritorio.png`): el campo del Madrid y el museo de Constantinopla. Ahí estaba «embobado».

## 2026-12-05 · `docs/presentacion/01-LO-QUE-TIENES-EN-LA-CABEZA.md`

- El agente de comunidad «nunca publica ni gasta sin el «sí» del fundador».

## 2026-12-05 · `docs/presentacion/02-DONDE-ESTAMOS.md`

- 4. **Medir antes de crecer**: banco ampliado (preguntas, ideas, partidos, citas, dudas; 2 pasadas) y comparativa de modelos y búsqueda (unos 3,4 USD, con el «sí» de finanzas y del fundador).
- Accesos**: las **invitaciones están en pausa** (`/yo` devuelve `pausa: true`); las **cuentas** con correo y contraseña están abiertas (5 llamadas a la IA al día por cuenta y, **entre todas las cuentas juntas, 20 al día**: un tope global prudente que decidió el fundador el 01-12); sin cuenta solo funciona «Desmonta esto» (hasta el 15-12); el equipo usa una invitación de evaluación con 60 llamadas al día (hoy llevaba 4, las mías).
- | ERA (`/?app=1`) | **Falla**: «No he podido terminar. Petición no válida. Ha fallado a los 0 s» | 3 (dos 400 y un 404) | El mensaje no dice qué hacer. Tiene un tercer aspecto visual (blanco con «also» en amarillo flúor, un color que el fundador ha rechazado) | [entrada](capturas/auditoria/02-era-entrada-d.jpg) · [error d](capturas/auditoria/02-era-con-cuenta-d.jpg) · [error m](capturas/auditoria/02-era-con-cuenta-m.jpg) |
- | 1 | **Gasto por abuso**: altas sin captcha (Turnstile sin activar) ni verificación de correo, solo 12 intentos por hora y por IP; y «Desmonta esto» con cuenta fuera del tope global | Alta | Alguien con muchas cuentas desmonta textos distintos (sin caché) con Sonnet y 2 búsquedas: puede llevar el gasto al tope de 90 USD en poco tiempo y, con eso, **apagar la IA para todos** | Ya (código, 0 €): contar «Desmonta esto» en el tope global. Fundador: activar Turnstile. Después: verificación de correo |
- Criterio del fundador: **«Que sea escalable. Que no requiera mantenimiento. Que tenga poca inversión.»**
- Antes de elegir, medir B, C y D con el banco** (13 entradas, 2 pasadas): unos 3,4 USD en total, de los que unos 2,9 serían de pago en Anthropic (C y D); pasa por finanzas y por el «sí» del fundador. Es la comparativa que ya estaba pendiente («4.6 + Tavily frente a 5.5 + búsqueda de Anthropic»), ampliada a Haiku.
- | 2 | **Contar «Desmonta esto» de las cuentas en el tope global** (una línea en `proxy/worker.js`) y **activar Turnstile** (el workflow no consigue crear el widget: probablemente al token de Cloudflare le falta el permiso de Turnstile; se puede crear a mano y guardar sus claves como secretos del Worker) | Tecnología (código) y fundador (Cloudflare) | Cierra el agujero de gasto por abuso (riesgo 1) |
- | 6 | Quitar el número de la cuenta de AWS de `CLAUDE.md` y pasar `SIN_CUPO_HUELLAS` a un secreto | Tecnología, con el «sí» del fundador | Datos del fundador fuera del repositorio público |
- ### 8.2 Retirar (tras el «sí» del fundador)

## 2026-12-05 · `docs/presentacion/03-MERCADO-Y-NEGOCIO.md`

- 5. Los gigantes regalan mucho y las apps de noticias con IA cierran.** Son gratis NotebookLM (con límites generosos), el modo estudio de ChatGPT (07-2025), el aprendizaje guiado de Gemini (08-2025) y el Modo IA de Google en España (desde el 08-10-2025); Google da un año de Google AI Plus a universitarios de Europa, Oriente Medio y África (canjeable hasta el 31-12-2026). Han cerrado Artifact (01-2024: «la oportunidad de mercado no es lo bastante grande», según sus fundadores), Pocket (08-07-2025) y Logically entró en administración concursal (07-2025).
- | Donaciones | Aportación voluntaria | No | Sí | Bajo: casi nadie dona a una herramienta que usa a diario | Solo a través de «socio fundador». |
- | Lo usa a menudo | Al mes de uso, una sola vez: «¿Te sirve? Hazte socio fundador.» | Insistir, marcar el anual por defecto, poner difícil la baja. |
- Qué significa:* el cuello de botella no es la IA, es la búsqueda. Sin gastar, la beta es de unas 5 personas, y solo si el fundador limita su propio uso. Una beta de 5 adultos y 5 estudiantes durante 8 semanas necesita unas 3.325 búsquedas frente a 1.144 gratis: faltan 2.181, que cuestan 17,4 USD en básica o 34,9 USD en avanzada (12–24 USD con un 30 % de caché). En AWS, esa beta gasta 32,8 USD si todo va con Haiku, 58,2 USD con Sonnet para los adultos y Haiku para los estudiantes, y 105,8 USD si todo va con Sonnet, que no cabe. Ese gasto pasa por finanzas y necesita el «sí» del fundador.
- En total, unas 2–4 horas a la semana del fundador (estimación), sin contar el desarrollo de producto. «Sin mantenimiento» es posible en el cobro y la infraestructura; no en la calidad: un motor que dice qué es verdad necesita que alguien mire sus errores.
- | **E2. Cobrar sin mantenimiento** | Marzo y abril de 2027 | Alta de autónomo (fundador). Vendedor registrado; aviso de pago que cambia el plan en la cuenta del Worker; pantalla «Tu plan»; campaña de socios fundadores. Tu noticia (M4) pública solo tras la revisión legal. Registro de la marca. | Hay que cobrar antes de la temporada de mayo y junio, y los socios pagan la revisión legal y el registro. | Inversión inicial (7.6) y 80–88 €/mes de cuota | Primeros ingresos; precio validado | ≥25 socios fundadores en 4 semanas |
- «Project» suena a provisional:** a algo en pruebas o a una startup, justo lo que el fundador quiere evitar (que parezca muy profesional y no «hecho con IA»). Y mete inglés en una marca en castellano.
- Recomendación:** mantener «and also» y usar ERA como nombre del motor y del método («el motor ERA», «comprobado con ERA»). Si el fundador decide cambiar, que sea antes de abrir la beta: después, cada semana cuesta más.

## 2026-12-05 · `docs/presentacion/04-ASPECTO.md`

- En modo estudio**, Tu noticia podría llamarse «Tus apuntes». Pendiente del fundador.
- | Filas de tres tarjetas (lista del fundador) | Había una en el repaso («Tiempo, Mapa, Tus apuntes»): se pasó a tres filas de texto |

## 2026-12-05 · `docs/presentacion/04b-NOMBRE.md`

- De dónde viene.** ERA fue la primera and also, la app que sigue en `/?app=1`, y separaba el grano de la paja. Hoy es el nombre interno del método del motor: las nueve reglas y los cinco veredictos (`docs/MOTOR.md`). El fundador propone volver a ella: «Valora el cambio de marca por la primera: ERA project».
- Ediciones Era (México, 1960).** Es la editorial de García Márquez, Octavio Paz, Elena Poniatowska y José Emilio Pacheco, y su nombre son las iniciales de sus fundadores. Para una marca editorial es el choque más serio: en el libro en español, «ERA» en mayúsculas ya tiene dueño en la memoria de los lectores cultos, que son justo nuestro público.
- Esto pesa mucho. El fundador quiere que and also no parezca «hecho con IA» ni una startup más, y que tenga hueco propio en el mercado. «Era» es ahora mismo un nombre de moda entre las startups de IA.
- El fundador habla de «construir tus proyectos». La arquitectura de nombres vigente (`marca/VOZ.md`) dice **tema**: «lo que compones: un asunto que crece».
- Recomendación: «tema»** para la unidad, y **«construir» como verbo de la voz**: «Construye tus temas», «lo que vas construyendo». Lo que importa del «construir tus proyectos» del fundador es el verbo, y el verbo se queda.

## 2026-12-05 · `docs/presentacion/05-CONTRATO.md`

- 2. **Se llama proyecto; el parámetro sigue siendo `tema`.** Las funciones que ya existen reciben el proyecto en su parámetro `tema` y no se tocan por eso. Si el fundador prefiere «tema», solo cambian las palabras de la interfaz (`05-PRODUCTO.md`, § 4.1).

## 2026-12-05 · `docs/presentacion/05-PRODUCTO.md`

- Tu «estoy abierto a todo para que por lo menos se mantenga sola» se cumple mejor con lo que propone negocio: Plus a 4,99 € al mes o 39 € al año, el pase de exámenes a 9,99 € y el socio fundador a 29 €. El equilibrio llega hacia el mes 12, con 3.000 personas activas y 200 de pago (03).

## 2026-12-05 · `docs/presentacion/06-MARKETING-AUTOGESTIONADO.md`

- 1. **Lo que se construye es el anuncio.** El fundador lo define así: se parte de cualquier cosa (un enlace, una idea, un hecho, un partido, una cita, una duda) y and also «da opciones, relaciona, representa, comparte». No compramos atención: cada noticia, cada línea del tiempo, cada mapa y cada tema que alguien publica es una demostración del producto con su enlace.
- 6. **Cero euros recurrentes.** Lo que cueste algo, aunque sea poco, pasa antes por finanzas y por el «sí» del fundador.
- Son ocho, ordenados por lo que traen frente a lo que piden después. Los tres primeros hacen casi todo el trabajo y el quinto es la palanca de los estudiantes. Todos salen de la definición del fundador: se empieza por cualquier cosa (un enlace, una idea, un partido, una cita, una duda) y and also «da opciones, relaciona, representa, comparte». Lo que se comparte es eso, algo construido, no un anuncio.
- «Sigue tú» da a quien recibe un motivo para entrar que no es «regístrate»: lo que acaba de ver ya puede ser suyo. Es la diferencia con un chat que el fundador quiere dejar clara («para eso, ChatGPT»): una respuesta de chat no se puede seguir; un tema, sí.

## 2026-12-05 · `docs/presentacion/07-FUNCIONALIDADES-Y-ROADMAP.md`

- 1. **Las cuatro vistas hechas sirven para mirar; construir pide superficies nuevas.** La pizarra, Frente a frente, Campo y Días son el «tú pones los jugadores» del fundador. Sin ellas, cinco de los trece comienzos se quedan cojos.
- | 20 | **El atajo del iPhone** | Safari no deja que una web aparezca en el menú de compartir del iPhone ([caniuse](https://caniuse.com/wf-app-share-targets), hasta iOS 26.5; [WebKit 194593](https://bugs.webkit.org/show_bug.cgi?id=194593)). Un Atajo de Apple hace lo mismo: compartir y «Mandar a and also» | 1, 2 | S · 0; publicarlo necesita una cuenta de Apple, la del fundador | Que Apple cambie los atajos; es poco probable | **Ahora** |
- «Cuando hablo de fútbol debería ser otro a cuando hablo de filosofía o de historia o de un suceso» (el fundador, 02-12). Frente a frente y la sala están en Estudio.

## 2026-12-05 · `docs/presentacion/08-VISTAS.md`

- Neutralidad del mapa.** Las fronteras son las «de facto» de Natural Earth. No se nombran los territorios en disputa (no se rotulan Kosovo, Sáhara Occidental, Somalilandia, Chipre del Norte, Palestina, Israel, Taiwán ni las Malvinas), pero sus líneas sí se dibujan. Pendiente de que lo valide marca o el fundador.

## 2026-12-05 · `docs/presentacion/14-PLAN-DE-NEGOCIO.md`

- Estado: terminado y **revisado por finanzas (05-12-2026)**: visto bueno a las cuentas, con cinco correcciones ya aplicadas. La duda de si los créditos cubren Claude **quedó resuelta el 05-12 por la noche en la consola del fundador: sí lo cubren** (líneas de Marketplace «Claude … (Amazon Bedrock Edition)» con su crédito al lado y 0,00 USD a pagar). Gasto real de diciembre hasta el 05-12: Sonnet 4.6, 17,48 USD; Haiku 4.5, 0,51 USD; crédito restante estimado, 80,94 USD. Ojo: es más de los ~6 USD que se suponían en este documento, y casi todo es Sonnet (la app de escenarios y las pruebas); la síntesis lo recoge.
- Mi recomendación:** las dos cosas, en este orden. Primero, **pasar AWS al plan de pago antes del 01-05-2027**, con una alerta de presupuesto en AWS Budgets (gratis) y el tope del Worker por debajo de lo que quede de crédito: no cuesta nada si la consola confirma antes que los créditos cubren Claude (riesgo 1), alarga los créditos seis meses y permite pedir AWS Activate (hasta 1.000 USD, que cubren por escrito los modelos de terceros en Bedrock; el plan gratuito no puede pedirlo). Segundo, **medir Haiku 5.5 en Anthropic** en cuanto haya que pagar la búsqueda o en cuanto se cobre: si da la misma calidad en el banco, pasar a la pila C, que deja el doble de margen. Las dos pasan por finanzas y necesitan el «sí» del fundador.
- ### 2.4 Escalón 3 · Lo que pide dinero (cada paso, por finanzas y con el «sí» del fundador)
- | 4 | **Un pico de tráfico** (una pieza compartida que corre) | **El dinero está acotado, pero no tanto como parece**: el tope global (20 operaciones al día) solo frena a las cuentas con correo (`rol === 'cuenta'` en `proxy/worker.js`), unos 0,64 USD al día. Por fuera quedan las invitaciones (cada una con su cupo), la cuenta del fundador (techo de 40 operaciones), el maestro (sin techo), los desmontajes sin cuenta (10 al día hasta el 15-12) y el hilo (hasta 0,30 USD al día): sin invitaciones, unos 2,5 USD al día como mucho. El único freno duro es el tope total de 90 USD; la alerta de 1 USD al día avisa, no corta. Lo que se recibe no gasta IA. Ver lo compartido cuesta lecturas (100.000 al día gratis) y peticiones al Worker (100.000 al día gratis: unas 20.000–50.000 visitas, a 2–5 peticiones cada una). **Lo que se rompe es la primera impresión**: si 5.000 visitas traen un 2 % de altas, son 100 personas que quieren probar y solo hay 20 operaciones para todas. Y si se acaba Tavily, el motor responde «sin fuente», que para este producto es peor que no responder (`finanzas/CAJA.md`) | `/salud`: errores de cupo; `tavily_mes`; peticiones del día en el panel de Cloudflare | Tener escrito el mensaje de «hoy no quedan operaciones; lo que ya está separado sí se puede ver». Que el motor no separe sin búsqueda (decirlo y no gastar la operación). Subir el tope global solo con el «sí» de finanzas. Workers de pago (5 USD) si se pasa de 60.000 peticiones al día |

## 2026-12-05 · `docs/presentacion/15-SALA.md`

- Para el fundador:** la luz de «amplía» y el resto de 04 § 13 siguen pendientes. Esta revisión no añade nada que tenga que aprobar él.

## 2026-12-05 · `docs/presentacion/16d-MERCADO.md`

- Sí, pero no donde lo pone el fundador.** «Hacer un esquema con IA», «verlo bonito» y «estudiar con IA» están cogidos, y gratis. El hueco está en **dos cosas que nadie hace y una combinación que nadie tiene**:
- | **El curioso de historia y cultura** (adulto) | **Nadie como producto.** Compite con YouTube, pódcast, Wikipedia, libros y el chat. HistoPulse y Epocha son lo más cercano, en inglés y como catálogo. | El hecho que te encuentras (un libro, un documental, una visita) se convierte en tu tema, con «¿y qué pasó en España?». Es quien más comparte y quien da la cara de la marca. **Paga poco y tarde**: socios fundadores, no suscripción masiva. |
- Lo que decide el fundador.** (1) Si acepta que «no hay nada parecido» se diga así: **«nada junta estas tres cosas, y menos en castellano»**. (2) Si el primer público es el estudiante de Historia y Filosofía de Bachillerato y PAU. (3) Si lo gratis da el primer tema entero, aunque cueste unos 0,32 USD por persona nueva (con los créditos actuales, unas 250 personas nuevas por cada 80 USD; estimación, antes de la búsqueda, que es el límite real según `14`).

## 2026-12-05 · `docs/presentacion/16f-HILOS.md`

- > «Con lo que te devuelve, sugieres hilos por donde tirar, o preguntas que hacer: ¿cómo afectó eso a España en este siglo? Que te dé opciones personalizadas, no random.» (el fundador, 05-12)
- Lo toca, seguro. Es el «¿cómo afectó eso a España?» del fundador, pero con una sorpresa dentro. Mucho mejor que «¿Cómo afectó a Castilla?».
- las dos entradas que pidió el fundador, «Las Meninas» y «¿por qué el cielo es azul?»;

## 2026-12-06 · `docs/equipo/criticas/pasada1-creativo.md`

- Lo más llamativo: cada ejemplo de `docs/contenido/*.json` ya dice en `visualizacion` qué forma le va (Alejandría, línea larga; libre albedrío, constelación con dos ejes; Roma y Bizancio, causa y efecto en dos columnas; Constantinopla, la ciudad con el asedio), y la app lo ignora: todos abren en «Mapa de ideas». El fundador lo pidió literalmente: «la app se adapta al tema».
- ## Qué le falta para que el fundador diga «esto es»
- Por qué: preguntas 1 y 5. El móvil es donde se «deja abierta» una app, y el fundador va a probarla en su iPhone.

## 2026-12-06 · `docs/equipo/criticas/pasada3-creativo.md`

- Hay un «sí» que depende de un fallo intermitente (el 7) y otro con un riesgo de plantilla (el 5). Los dos hay que cerrarlos **antes** de que lo vea el fundador.
- El riesgo son los hilos de plantilla con rótulos entrecomillados en los ejemplos nuevos. Es justo lo que el fundador detecta como «hecho con IA»; lo detallo abajo.

## 2026-12-06 · `docs/equipo/criticas/pasada5-creativo.md`

- Probados 20 temas con `H.puertas`: 11 salen sin ningún hilo (Chernóbil, el muro de Berlín, el Quijote, Lepanto, la peste negra, la Segunda República, ¿existe Dios?…). Y uno sale mal: con «La Paz de Westfalia de 1648» propone «Vives en Madrid · ¿Qué pasa en la sala del Alcázar que Velázquez pintó en «Las Meninas»?». Eso es un hilo al azar, justo lo que el concepto prohíbe. Arreglo barato: un respaldo con el año (de lo traído o de Wikipedia) y el sitio de la persona. Es la propia frase del fundador: «¿Cómo afectó esto a España en el siglo XV?», o «¿Qué pasaba en Madrid en 1492?». Y que un ancla de ciudad no se use solo porque el año está cerca.

## 2026-12-06 · `docs/equipo/criticas/pasada5-estudiante.md`

- Sí, pero antes hay que quitar la plantilla del punto 1** (o no mostrar ningún hilo cuando no hay ancla). Con los ejemplos, 1808 y Cádiz, la app ya enseña y me engancha. Pero si el fundador escribe «la Segunda República» delante de alguien, verá «en la España de la República». Los puntos 2 a 4 son pequeños y no impiden enseñarla, pero el 2 enseña mal y conviene corregirlo pronto.

## 2026-12-06 · `docs/presentacion/16h-FUENTES.md`

- El prompt nuevo y P3 solo se pueden medir con IA real.** El banco ya está preparado (`herramientas/articular/banco.mjs`, que guarda el texto y permite volver a medir con `fuentes.mjs`). Hay que pasar los 10 casos con Haiku dos veces, con el prompt nuevo solo y con `fiables`: **20 llamadas, unos 0,76 USD de los créditos de AWS y unos 115-140 créditos de Tavily** (entre el 12 y el 14 % del mes). Antes hace falta el «sí» del director financiero y del fundador.

## 2026-12-08 · `docs/presentacion/17-COBRAR.md`

- Pedido del fundador (08-12): «decidir precios y montar el primer plan de pago». Sale de `14-PLAN-DE-NEGOCIO.md` (cuentas medidas, revisadas por finanzas) y de `03` (mercado y precios). Aquí no se repiten las cuentas: solo lo que hay que decidir y lo que se monta.
- | 1 | **Lista de socios fundadores sin cobro**: en «Tu cuenta» y en «Tu mundo», «Quiero ser socio fundador (29 €/año, cuando abramos el pago)». Se guarda el correo de la cuenta y el plan que le interesa. Nada se cobra. | 0 € | Lo monta Claude; el fundador da el «sí» al texto antes de publicarlo | **25 apuntados en 4 semanas** (la puerta de E2 de 03). Si no llegan, se escucha antes de gastar. |
- | 4 | **Vendedor registrado** (Paddle, Lemon Squeezy o Stripe con pagos gestionados): se ocupa del IVA, las facturas y las bajas | Solo comisión (en torno al 5 % + 0,45 € por cobro) | Fundador abre la cuenta; Claude conecta el aviso de pago con el Worker (`plan` en la cuenta) y la pantalla «Tu plan» | Antes de marzo-abril de 2027, para llegar a la temporada de exámenes |
- | 6 | **Cambiar de plan de AWS** (lo pidió el fundador: «cuando tengamos ingresos») | Según uso | Fundador | Con los primeros cobros; y en todo caso antes del 01-05-2027 (14, § 2.4) |

## 2026-12-08 · `docs/rediseno/EVALUACION-2026-12-08.md`

- Pedido del fundador: «Haz una evaluación para hacer un rediseño completo que se adapte y mejore lo que hemos construido».
- El fundador aceptó las cinco recomendaciones («Adelante con todo»). En la rama de trabajo, sin publicar hasta su «sí»:

## 2026-12-08 · `docs/rediseno/V3-PROPUESTA.md`

- El fundador pidió verlas en imágenes antes de construir: cinco propuestas con cinco pantallas cada una, en formato web (1440 × 900). Están en `docs/rediseno/v3-propuestas/`: páginas `p1.html`…`p5.html` (abrir con `?s=1`…`?s=5`) y capturas en `capturas/`. Fotos reales de Commons en blanco y negro, con autor y licencia (`FOTOS.md`). Todas usan su tema de la IA y el trabajo y el mismo recorrido: 1 el tema, 2 tocar una idea (instrumentos), 3 relacionar dos, 4 investigar un hueco, 5 «Hazlo tema».
- Siguiente paso: que el fundador dé el visto bueno y construirla en `mesa/v2/` como vista por defecto («Mesa»), dejando Mapa y Tiempo como vistas secundarias.
- El fundador: «esperaba propuestas de cambio más radicales; son todas más de lo mismo. Dame 5 nuevas y diferentes, rompedoras». Las seis anteriores eran la misma idea (lienzo con tarjetas y relaciones). Estas cambian **la manera de trabajar el tema**, no el acabado. En `docs/rediseno/v3-rompedoras/` (`n1…n5.html?s=1..3`, capturas en `capturas/`), tres pantallas cada una: abrir, construir y resultado.
- El fundador: «ninguna me llena el ojo», pero señaló la escena del reportaje (n5-1: foto a sangre en B/N, titular Gloock enorme, ramas a la derecha) como «la más potente a nivel visual». Se toma ese lenguaje como base y se desarrolla en `docs/rediseno/v3-rompedoras/r.html` (`?s=1..5`, capturas `r-1…5`):
- El fundador probó a pedir historia (caída de Roma), política (Muro de Berlín) y deporte (Eurocopa 2024) y señaló el fallo de fondo: «funciona bien a nivel visual pero pierde coherencia al no poder verlo todo junto». Respuesta: **dos escalas del mismo tema con zoom continuo**. `docs/rediseno/v3-rompedoras/conjunto.html` (artefacto privado «and also · escena y conjunto», vídeo de 1 min, capturas `roma|muro|euro-escena|conjunto.png`).
- 22:57 · Visto bueno del fundador: «Creo que está funcionando».** Dirección elegida para la 3.0: reportaje en dos escalas (escena a pantalla completa con foto real o gráfico vivo ↔ «Todo junto» con ramas, relato y relaciones), con zoom entre ambas, modos Curiosear/Estudiar/Ampliar y fotos de Commons en blanco y negro. Siguiente: construirlo en `mesa/v2/`.
- El fundador: «va todo con calzador para ver el conjunto; las escenas tienen sentido por sí solas pero no escalan en absoluto». Diagnóstico: una fila de escenas con arcos solo aguanta unas ocho; un tema real tiene 30-50 piezas y las flechas crecen como n². Además la prueba anterior hacía trampa (ningún tema pasaba de ocho escenas).
- 23:13 · El fundador: «puede ser una buena opción para representar algunas cosas, pero no el core de and also».** Conclusión: el reportaje (escenas a pantalla completa) y los tres niveles quedan como **formas de mostrar** un tema (al publicar, «Hazlo tema», temas grandes de historia), no como el corazón. Todo lo probado esta noche eran formatos de salida; el núcleo de and also (CLAUDE.md) es el bucle vivo: capturar → investigar → relacionar → componer, y volver. Siguiente paso: fijar con él cuál es el momento central antes de diseñar más.
- Al preguntarle cuál es el momento central, el fundador respondió «Sigue». Criterio aplicado: **el centro es tirar del hilo**; guardar es la entrada, componer sale solo mientras investigas y volver cada día es el gancho. Prototipo animado `andalso.news/prototipos/reportaje/nucleo.html` (fuente `prototipos/reportaje/nucleo.html`), con el precio de la vivienda y datos comprobados:
- El fundador sobre el hilo + pieza: «Eso es lo básico… no podemos quedarnos ahí». Propuesta de seis capacidades que solo tendría and also, con su interfaz: `andalso.news/prototipos/reportaje/mas-alla.html`.
- Tras «me da pereza… no eres capaz» y «última oportunidad», se construyó algo **que funciona de verdad**: `andalso.news/prototipos/hilo/` (fuente `prototipos/hilo/index.html`). Usa la cuenta del fundador (`aa_codigo` del mismo dominio), la IA real por `api.andalso.news` (Haiku 5.5, búsqueda web, máx. 3 búsquedas por paso, gasta una pregunta del cupo por paso) y fotos de Commons buscadas en vivo (solo licencias abiertas, filtro de personas, en B/N).
