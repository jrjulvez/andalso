# andalso: identidad visual y piel de la app

Maquetas: `portada.html` (inicio, con el conmutador «Con temas / Recién llegado» abajo a la derecha; `?nuevo` abre el segundo estado) y `tema.html` (`?investigar` abre el chat en móvil). Fuentes en `fuentes/` (OFL).

## La idea en una frase

**Tinta sobre papel y un solo rotulador.** andalso es donde subrayas lo que lees y lo vas componiendo. La interfaz es tinta azul-negra sobre papel neutro, sin adornos; el único color es el amarillo del rotulador, y solo aparece donde tú has subrayado algo: el logo, el lema, tus recortes del bolsillo y la etiqueta «encajan» de tus temas. Si lo ves amarillo, viene de ti.

## Plan y revisión contra el brief

| Decisión | Primera idea | Revisión |
|---|---|---|
| Color | Papel crema + serif + acento cálido | Es el tic n.º 1. Papel **neutro** (#F6F6F3, sin tirar a amarillo) y tinta **azul-negra** de pluma, no negro puro. |
| Acento | Azul de enlace para foco, enlaces y relaciones | Un azul más es kit SaaS. Se quita: foco, enlaces y relaciones van en tinta. Queda un único acento con significado: el subrayado. |
| Amarillo | Quitarlo, porque el fundador lo veía chillón | El problema era el **flúor verdoso a sangre** (#E4FF1A), no el gesto: el logo «fosforito» lo eligió él. Se queda como rotulador pastel (#FFE07A), siempre como franja bajo el texto y nunca como fondo de bloque. |
| Tipografía | Literata + Schibsted Grotesk | Ya se usaron en la etapa ERA y el fundador las descartó. Ahora **Instrument Sans** (interfaz y voz de andalso) + **Newsreader** (lo que lees). |
| Temas | Rejilla de tarjetas iguales con foto arriba | Es el kit de tarjetas. Ahora va **uno grande** (el último que tocaste, con dónde lo dejaste) y el resto en fila compacta. |
| Etiquetas | Antetítulo encima de cada bloque | Fuera. Los metadatos van en frase normal: «Informarme, hace 3 días». |
| Movimiento | Entradas escalonadas de cada bloque | Un único momento: el rotulador se dibuja bajo «Tu manera de informarte.» al cargar. Nada más se mueve solo. |

**Dónde va la audacia:** en el lema subrayado a rotulador. Todo lo demás es sobrio.

## Paleta

| Nombre | Hex | Variable | Uso |
|---|---|---|---|
| Papel | `#F6F6F3` | `--paper` | Fondo de la app. Neutro, ni crema ni gris frío. |
| Hoja | `#FFFFFF` | `--white` | Superficies: temas, bolsillo, piezas, panel de investigar. |
| Tinta | `#1A2233` | `--ink` | Texto, botón principal, relaciones, foco. 15,9:1 sobre blanco. |
| Grafito | `#5B6272` | `--grey` | Texto secundario e iconos. 5,6:1 sobre Papel (AA). |
| Línea | `#E2E3DF` | `--line` | Bordes de 1 px y separadores. |
| Subrayado | `#FFE07A` | `--fluo` | **Solo** para lo subrayado: logo, lema, `<mark>` en recortes, «N recortes encajan», contador de «Tus fuentes». Nunca como fondo de un bloque ni de un botón. Tinta sobre él: 12,3:1. |

Apoyos (no son marca): `--ink-2 #3A4255` para cuerpo largo, `--wash #EDEEEA` para hover y controles, `--error #A8352B` solo para errores, verde `#3D8B5A` solo para «IA conectada» y «Añadido».

## Tipografía

- **Instrument Sans** (variable, peso 400–700 y anchura 75–100 %): interfaz y voz de andalso, incluidos el lema, los títulos y los botones. En titulares va un poco estrechada (`font-stretch:88–90%`) y con interletraje negativo; es lo que le da carácter sin parecer de plantilla.
- **Newsreader** (variable, con tamaño óptico): **todo lo que viene de fuera**, como recortes, textos de piezas, respuestas de la IA y «Lo dejaste preguntando…». Así la distinción es semántica: sans es andalso hablando, serif es lo que estás leyendo.

| Rol | Fuente | Tamaño / interlínea | Peso |
|---|---|---|---|
| Lema | Instrument Sans 88 % | clamp(40px, 4.9vw, 68px) / 1,02; móvil 31px | 600 |
| Título de tema | Instrument Sans 90 % | clamp(32px, 3.2vw, 44px) / 1,06 | 600 |
| Título destacado | Instrument Sans | 27px / 1,15 | 600 |
| Sección | Instrument Sans | 19–20px / 1,2 | 600 |
| Título de pieza | Instrument Sans | 16,5px / 1,3 | 600 |
| Interfaz | Instrument Sans | 15px / 1,5 | 400–550 |
| Metadatos | Instrument Sans | 13–13,5px | 400 |
| Lectura | Newsreader | 16–16,5px / 1,55 | 400 |
| Entradilla | Instrument Sans | 18px / 1,5 | 400 |

Nada de mayúsculas espaciadas ni de monoespaciada. Las cifras van con `tabular-nums` cuando se alinean.

## Espaciado, radios y sombras

- **Espaciado** en base 4: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72. Entre secciones de la portada hay 56–64 px y el hero tiene 88 px arriba: el aire es la jerarquía.
- **Radios por jerarquía**: 6 px en miniaturas y chips, 10 px en botones, campos y fotos, 16 px en temas, campo principal, piezas y bolsillo. Las píldoras (999 px) solo para chips de filtro.
- **Sombras**: una sola (`--flota`), y solo para lo que flota (el campo al enfocarlo, el botón «Al bolsillo», la barra del móvil). Las superficies se separan con blanco sobre papel y una línea de 1 px. Fuera todas las sombras duras negras.

## Fotos

- Solo Wikimedia Commons con licencia abierta, de lugares y objetos (se filtran personas por título y descripción). El crédito va siempre debajo, en 11 px Grafito: «Foto: Autor, Licencia».
- Mismo tratamiento en todas: `saturate(.82) contrast(1.03)`, radio 10–16 px y un filete interior de 1 px para que las claras no se deshagan en el papel. No se usan duotonos, ni blanco y negro forzado, ni tramas de periódico.
- Proporciones fijas: cabecera de tema 21:8 (16:9 en móvil), tema destacado con la foto a toda la altura, miniaturas cuadradas.

## Iconos

Trazo de 1,6 px, puntas y uniones redondeadas, sobre 20 px y en `currentColor` (Grafito por defecto). Son SVG propios: bolsillo, web, post, libro, foto, lupa (profundiza), eslabón (relaciona), balanza (contrasta), flechas cruzadas (contradice). En los botones no se usa la flecha «→»: «Llevar a» usa el icono de bandeja.

## Tono

Tú, frases cortas, verbos claros y sin vender. La acción se llama igual en todo el recorrido: «Abrir tema» abre un tema, «Llevar a «El apagón»» lleva el recorte, «Añadir a «Qué cambia»» añade la respuesta y luego se lee «Añadido a…». Los vacíos dicen qué hacer («Aquí aparecerá lo que guardes mientras lees»). Los errores no piden perdón y dicen cómo arreglarlo.

## Principios

1. **El amarillo eres tú.** Solo marca lo que has subrayado o capturado. Si algo de la interfaz quiere color, va en tinta.
2. **Serif es lo que lees y sans es andalso.** Así se distingue de un vistazo tu material de las herramientas.
3. **Continuar antes que empezar.** El tema destacado dice dónde lo dejaste; el bolsillo propone a qué tema llevar cada recorte.
4. **Las vistas son discretas.** Apartados, Conexiones, Tiempo y Causa y efecto son pestañas de texto pequeñas. Lo que empuja es «Sigue por aquí» y la barra de preguntas.
5. **Un solo momento animado** (el rotulador del lema). Lo demás solo se mueve si lo tocas. Con `prefers-reduced-motion` no se mueve nada.
6. **Accesible por defecto**: AA en todo el texto, foco visible de 2 px en tinta y objetivos táctiles de 44 px (36 px en acciones secundarias dentro de filas).

## Maquetación

```
ESCRITORIO 1440                                   MÓVIL 390
┌────────┬──────────────────────────────────┐     ┌──────────────────────┐
│and also│                                  │     │and also       ⌂6  ≡  │
│        │ Otra manera de informarte.  (gris)│     │Otra manera de inf.   │
│⌂ Inicio│ Tu manera de informarte. ▬▬▬▬▬▬  │     │Tu manera de inf. ▬▬▬ │
│▽ Bolsi.│ entradilla                        │     │[ Escribe lo que…    ]│
│        │ ┌ Escribe lo que te interesa ───┐ │     │[Inf|Est]   [Abrir]   │
│Tus tem.│ │[Informarme|Estudiar] ayuda [Ab]│ │     │Tus temas             │
│ ▪ Apag.│ └───────────────────────────────┘ │     │┌ foto ─────────────┐ │
│ ▪ Viv. │ Tus temas                Ver los 3│     ││ Apagón · lo dejaste│ │
│ ▪ Arte │ ┌foto │ Apagón        ┐┌▪ Viv.  ┐│     │└────────────────────┘ │
│        │ │     │ lo dejaste…   │└────────┘│     │[▪ Vivienda        ]  │
│        │ │     │ ▬▬▬▬░░  3 recortes        │     │[▪ Barroco         ]  │
│        │ └─────┴───────────────┘┌▪ Arte  ┐│     │Tu bolsillo (3)       │
│● IA    │ Tu bolsillo        │ Guarda en  │     │Guarda en dos clics   │
│Ajustes │ [fila][fila][fila] │ dos clics  │     └──────────────────────┘
└────────┴──────────────────────────────────┘
TEMA: rail │ cabecera con foto, título, progreso y vistas, apartados con piezas │ panel blanco de 420 px: hilo, «Sigue por aquí», barra de preguntas
MÓVIL TEMA: barra con volver │ foto, título, progreso, vistas │ piezas │ barra fija «Pregunta sobre este tema», que abre Investigar a pantalla completa
```

Todo va alineado a la izquierda; nada centrado salvo los iconos.

## CSS listo para pegar

Copia `fuentes/*.woff2` a `andalso/fonts/` (las rutas de abajo son relativas a `mesa/index.html`). Este bloque **sustituye** la `@font-face` de Archivo y el `:root` actuales, y define las reglas base. Los nombres de variables y clases se mantienen (`--ink`, `--paper`, `--white`, `--grey`, `--line`, `--fluo`, `--hilo`, `--clip`, `.logo`, `.hl`, `.b`, `.b.dark`, `.ph`, `.cred`, `.chip`, `.chip.on`).

```css
/* ===== andalso · piel 2026 ===== */
@font-face{font-family:'Instrument Sans';src:url(../fonts/instrument-sans.woff2) format('woff2');font-weight:400 700;font-stretch:75% 100%;font-display:swap}
@font-face{font-family:'Newsreader';src:url(../fonts/newsreader.woff2) format('woff2');font-weight:200 800;font-display:swap}
@font-face{font-family:'Newsreader';src:url(../fonts/newsreader-italic.woff2) format('woff2');font-weight:200 800;font-style:italic;font-display:swap}
:root{
  /* color: tinta sobre papel, y un solo rotulador */
  --paper:#F6F6F3;   /* Papel: fondo de la app */
  --white:#FFFFFF;   /* Hoja: superficies (temas, bolsillo, piezas, chat) */
  --ink:#1A2233;     /* Tinta: texto, botones principales, relaciones */
  --grey:#5B6272;    /* Grafito: texto secundario, iconos (5,8:1 sobre Papel) */
  --line:#E2E3DF;    /* Línea: bordes y separadores */
  --fluo:#FFE07A;    /* Subrayado: SOLO lo que has capturado o subrayado, y el logo */
  --hilo:var(--ink); /* las relaciones ya no son rojas: son tinta */
  --clip:var(--white);
  --ink-2:#3A4255;   /* tinta suave para cuerpo largo */
  --wash:#EDEEEA;    /* hover / fondo de controles */
  --error:#A8352B;   /* solo estados de error */
  /* tipografía */
  --sans:'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif;
  --serif:'Newsreader',Georgia,'Times New Roman',serif;
  /* espaciado (base 4) */
  --s1:4px;--s2:8px;--s3:12px;--s4:16px;--s5:24px;--s6:32px;--s7:48px;--s8:72px;
  /* radios: según jerarquía, no uno para todo */
  --r-s:6px;  /* miniaturas, chips */
  --r-m:10px; /* botones, campos, fotos */
  --r-l:16px; /* temas, campo principal, paneles */
  /* una sola sombra, solo para lo que flota */
  --flota:0 1px 2px rgba(26,34,51,.06),0 12px 32px -12px rgba(26,34,51,.22);
  --ease:cubic-bezier(.2,.7,.2,1);
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
button,input,textarea,select{font:inherit;color:inherit}
a{color:inherit;text-underline-offset:3px;text-decoration-thickness:1px}
img{display:block;max-width:100%}
:focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:4px}
::selection{background:var(--fluo);color:var(--ink)}
[hidden]{display:none!important}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* logo: «and also», con «also» subrayado a rotulador */
.logo{font-family:var(--sans);font-weight:650;font-size:21px;letter-spacing:-.02em;white-space:nowrap;text-decoration:none;color:var(--ink)}
.hl{position:relative;display:inline-block}
.hl i{position:absolute;left:-.06em;right:-.08em;bottom:.06em;height:.46em;background:var(--fluo);border-radius:.12em .2em .14em .24em;transform:rotate(-1deg)}
.hl b{position:relative;font-weight:inherit}

/* botones */
.b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border:1px solid var(--line);border-radius:var(--r-m);background:var(--white);font-weight:600;font-size:15px;cursor:pointer;white-space:nowrap;text-decoration:none;transition:background .15s,border-color .15s}
.b:hover{border-color:#C9CBC6;background:#FBFBFA}
.b.dark{background:var(--ink);border-color:var(--ink);color:#fff}
.b.dark:hover{background:#273049}
.b.quiet{border-color:transparent;background:transparent;padding:0 10px}
.b.quiet:hover{background:var(--wash)}
.b.peq{min-height:36px;padding:0 12px;font-size:14px;border-radius:8px}
.b svg{width:18px;height:18px;flex:none}
.b .n{font-size:13px;font-weight:600;color:var(--grey);font-variant-numeric:tabular-nums}

/* iconos: trazo 1,6 px, puntas redondas, 20 px */
.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}

/* fotos de Commons: mismo tratamiento en toda la app */
.ph{position:relative;overflow:hidden;border-radius:var(--r-m);background:#D9DBD6}
.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.82) contrast(1.03);opacity:0;transition:opacity .5s var(--ease)}
.ph.ok img{opacity:1}
.ph::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(26,34,51,.08);pointer-events:none}
.cred{font-size:11px;line-height:1.3;color:var(--grey);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cred a{text-decoration:none}.cred a:hover{text-decoration:underline}

/* lo que has capturado: siempre en serif, con tu subrayado */
.cita{font-family:var(--serif);font-size:16.5px;line-height:1.5;color:var(--ink-2);font-optical-sizing:auto}
mark,.cita mark{background:linear-gradient(transparent 52%,var(--fluo) 52%,var(--fluo) 94%,transparent 94%);color:inherit;padding:0 .08em}

/* chips (vista, modo, estilo) */
.chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:999px;background:var(--white);font-size:14px;font-weight:550;padding:6px 12px;cursor:pointer}
.chip:hover{border-color:#C9CBC6}
.chip.on,.chip[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:#fff}

/* control segmentado (Informarme / Estudiar, Componer / Investigar) */
.seg{display:inline-flex;padding:3px;background:var(--wash);border-radius:12px;gap:2px}
.seg label,.seg button{position:relative;border:0;background:none;cursor:pointer;border-radius:9px;padding:7px 14px;font-size:14px;font-weight:600;color:var(--grey)}
.seg input{position:absolute;opacity:0;pointer-events:none}
.seg label:has(input:checked),.seg button[aria-pressed="true"]{background:var(--white);color:var(--ink);box-shadow:0 1px 2px rgba(26,34,51,.12)}
.seg label:has(input:focus-visible){outline:2px solid var(--ink);outline-offset:1px}

/* progreso discreto por apartados */
.prog{display:flex;gap:3px;align-items:center}
.prog i{flex:1;height:4px;border-radius:2px;background:var(--line)}
.prog i.on{background:var(--ink)}

@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
```

### Reglas que sustituyen a las actuales (mismos nombres de clase)

```css
/* rail */
.rail{border-right:1px solid var(--line);background:var(--paper);gap:26px}
.hist button{border-radius:8px;margin:0;width:100%}
.hist button:hover{background:var(--wash)}
.hist button[aria-current="true"]{background:var(--white);color:var(--ink);box-shadow:0 0 0 1px var(--line)}
.hist button[aria-current="true"] .m{color:var(--grey)}
.punto{background:var(--ink)}
/* barra superior y botones heredados */
.barra{border-bottom:1px solid var(--line)}
.caja{border:1px solid var(--line);border-radius:var(--r-m);background:var(--white)}
.caja:focus-within{border-color:#9EA3AD;box-shadow:var(--flota)}
.b.hilo,.b.fluo{background:var(--ink);border-color:var(--ink);color:#fff}
.b .n{background:none;color:var(--grey)}
/* portada (casa) */
.inicio{padding:0 64px 96px;background:var(--paper)}
.casa{max-width:1064px;grid-template-columns:minmax(0,1.62fr) minmax(0,1fr);grid-template-areas:"nt nt" "tl tl" "bol est";gap:0 56px}
.chin,.celo{display:none}
.arranque,.in-bloque{transform:none!important;box-shadow:none;animation:none}
.arranque.nt{background:none;padding:88px 0 64px;max-width:800px}
.arranque h1{font-weight:600;font-stretch:88%;font-size:clamp(40px,4.9vw,68px);line-height:1.02;letter-spacing:-.028em}
.ar-et{display:none}
.ar-caja{border:1px solid var(--line);border-radius:var(--r-l);background:var(--white)}
.ar-caja:focus-within{border-color:#B9BCC4;box-shadow:var(--flota)}
.ar-caja textarea{font-size:21px;padding:22px 24px 8px}
.modo{display:inline-flex;padding:3px;background:var(--wash);border-radius:12px;gap:2px}
.modo span{border:0;border-radius:9px;padding:7px 14px;font-weight:600;color:var(--grey)}
.modo input:checked+span{background:var(--white);color:var(--ink);box-shadow:0 1px 2px rgba(26,34,51,.12)}
.temas-l h2,.in-bloque h2{color:var(--ink);text-shadow:none;font-size:20px;font-weight:600;font-stretch:100%;line-height:1.2}
.tl{grid-template-columns:minmax(0,1.62fr) minmax(0,1fr);gap:16px}
.tc{border:1px solid var(--line);border-top:1px solid var(--line);border-radius:var(--r-l);box-shadow:none;transform:none!important}
.tc:first-child{grid-row:span 2}                      /* el último tema, en grande */
.tc b{font-size:18px;font-weight:600;font-stretch:100%;line-height:1.15}
.tc:first-child b{font-size:27px}
.tc-m{color:var(--grey);font-weight:400}
.tc-p i{height:4px;border-radius:2px;background:var(--line)}.tc-p i.on{background:var(--ink)}
.tc-n{background:linear-gradient(transparent 50%,var(--fluo) 50% 92%,transparent 92%);font-weight:600;padding:0 .1em}
.tc .ph{border-radius:var(--r-m);margin:0}
.tl-v{color:var(--grey);text-shadow:none}
.in-bloque.bolsillo{background:none;padding:0}
.cb-l{gap:0;background:var(--white);border:1px solid var(--line);border-radius:var(--r-l)}
.cb{border:0;border-top:1px solid var(--line);padding:18px 20px;gap:6px}.cb:first-child{border-top:0}
.cb-de{color:var(--grey);font-weight:400}
.cb b{font-family:var(--serif);font-weight:400;font-size:16.5px;line-height:1.5;color:var(--ink-2)}
.cb img{border-radius:var(--r-m)}
.chip{border:1px solid var(--line);border-radius:999px;font-weight:550}
.chip.on{background:var(--ink);border-color:var(--ink);color:#fff}
/* tema */
.tema-v,.tv-comp{background:var(--paper)}
.tv{grid-template-columns:minmax(0,1fr) 420px}
.tv-comp{padding:28px 48px 80px}
.tv-cab{border-bottom:0}
.tv-cab.cf{display:flex;flex-direction:column}.tv-cab .ph{height:auto;aspect-ratio:21/8;border-radius:var(--r-l)}
.tv-m{color:var(--grey);font-weight:400}
.tv-tit{font-weight:600;font-stretch:90%;font-size:clamp(32px,3.2vw,44px);line-height:1.06;letter-spacing:-.025em}
.tv-tit:focus{background:none;outline:2px solid var(--ink);outline-offset:4px}
.tv-prog a{height:4px;border-radius:2px;background:var(--line)}.tv-prog a.on{background:var(--ink)}
.tv-vistas{border:0;gap:2px}
.tv-vistas button{border:0;background:none;color:var(--grey);font-weight:550;border-radius:6px;padding:6px 8px}
.tv-vistas button[aria-selected="true"]{background:none;color:var(--ink);box-shadow:inset 0 -2px 0 var(--ink)}
.tv-sec h2{font-size:19px;font-weight:600;font-stretch:100%}
.tv-b{border:1px solid var(--line);border-radius:var(--r-l);box-shadow:none;padding:16px 18px}
.tv-b.cf{grid-template-columns:112px minmax(0,1fr)}.tv-b.cf .ph{aspect-ratio:1/1;height:auto;border-radius:var(--r-m)}
.tv-b-cab b{font-size:16.5px;font-weight:600;font-stretch:100%;line-height:1.3}
.tv-b p{font-family:var(--serif);font-size:16px;line-height:1.55;color:var(--ink-2)}
.tv-rel{background:none;border-left:0;padding:0;color:var(--ink-2)}.tv-rel i{color:var(--ink);font-weight:600}
.tv-relp{border:1px dashed #C4C7C2;border-radius:var(--r-m)}
.tv-hueco,.tv-falta button{border:1px dashed #C4C7C2;border-radius:var(--r-l)}
.tv-hueco i{color:var(--grey);font-weight:600}
.tv-inv{background:var(--white);border-left:1px solid var(--line)}
.tv-tabs{border-bottom:1px solid var(--line);padding:14px 16px}
.tv-tabs button{border:0;border-radius:9px;font-weight:600;color:var(--grey);padding:7px 14px}
.tv-tabs button[aria-pressed="true"]{background:var(--white);color:var(--ink);box-shadow:0 1px 2px rgba(26,34,51,.12)}
.tv-tabs i{background:var(--fluo);border-radius:999px}
.tv-q{background:var(--ink);color:#fff;border-radius:16px 16px 4px 16px;font-weight:400}.tv-q span{color:#B9BED0}
.tv-r{border:0;padding:0;background:none;font-family:var(--serif);font-size:16.5px;line-height:1.55;color:var(--ink-2)}
.tv-r b{font-family:var(--sans);font-size:17px;font-weight:600;font-stretch:100%}
.tv-r.cargando{border:0;font-family:var(--sans)}
.tv-caminos{border-top:0}
.camino{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;border:1px solid var(--line);border-radius:12px;font-weight:400;font-size:14.5px;padding:10px 12px}
.camino i{display:none}                               /* el tipo pasa a icono: lupa, eslabón, balanza */
.camino.t-relaciona,.camino.t-contrasta{border:1px solid var(--line)}
.camino:hover{background:#FBFBFA;border-color:#B9BCC4}
.tv-barra input{border:1px solid #CFD1CC;border-radius:14px;min-height:50px}
.tv-barra input:focus{box-shadow:var(--flota);border-color:#9EA3AD}
/* vistas: misma tinta, sin rojo */
.cx{border:1px solid var(--line);border-radius:var(--r-l)}
.cx-n{border:1px solid var(--line);border-top:3px solid var(--c);border-radius:10px;box-shadow:none}
.cx-n.sel{background:var(--white);outline:2px solid var(--ink)}
.cx-e{background:var(--ink);border-radius:4px}
.tx::before,.cz-flecha::before{background:var(--line)}.tx-p::before{background:var(--ink)}
.tx-c,.cz-p{border:1px solid var(--line);border-bottom-width:1px;border-radius:var(--r-m)}
.cz-falta button{background:none;border:1px dashed #C4C7C2;border-radius:var(--r-m)}
.toast,.ia-estado{border-radius:12px;box-shadow:var(--flota)}
```

## Cambios concretos en `mesa/index.html`

1. **Fuentes**: quita la `@font-face` de Archivo (línea 10) y pega las tres de arriba. Copia `diseno/fuentes/*.woff2` a `andalso/fonts/`. Busca y cambia `font-stretch:60%…80%` en titulares por `font-stretch:88–100%` y los pesos 800–860 por 600 (ya lo hace el bloque de reglas en las clases que se ven en portada y tema).
2. **`:root`**: sustitúyelo entero por el del bloque. Cambian de valor `--paper` (#F4F4F1 a #F6F6F3), `--ink` (#141414 a #1A2233), `--grey` (#66655F a #5B6272), `--line` (#CFCDC6 a #E2E3DF), `--fluo` (#E4FF1A a #FFE07A, ahora solo para subrayar) y `--hilo` (#C8102E a `var(--ink)`). `--clip` pasa a blanco. Son nuevos `--ink-2`, `--wash`, `--error`, `--sans`, `--serif`, `--r-s/m/l` y `--flota`.
3. **Bordes de 2 px a 1 px** en `.rail`, `.barra`, `.caja`, `.b`, `.lentes button`, `.panel`, `.tv-*`, `.cb`, `.chip` y `.camino`. Las reglas de arriba lo hacen para portada y tema; el resto de 2 px en negro es de la mesa de corcho.
4. **Logo**: el HTML no cambia (`and <span class="hl"><i></i><b>also</b></span>`); cambia `.hl i` (franja baja, sin sesgo).
5. **`casa()`**: el titular `¿Qué te interesa?` pasa a ser el lema con dos `span` (`.lema-1` en Grafito y `.lema-2` con su `<i>` de rotulador) más la entradilla. Quita `.ar-et` («Abre un tema») y los `.chin`. Las etiquetas del modo pasan a «Informarme» / «Estudiar», con una línea de ayuda que cambia según el modo. En cada `.tc`, añade «Lo dejaste preguntando *…*» (última pregunta de `t.hilo`, en serif) en el primero y «N recortes de tu bolsillo encajan». El bloque `estilo` («Cómo entiendes tú las cosas») sale de la portada y va a Ajustes, porque satura. El ejemplo (`casa-ej`) solo aparece cuando no hay temas, como tema destacado con la etiqueta «Tema de ejemplo».
6. **Bolsillo** (`.cb`): el texto capturado va en serif con `<mark>` sobre el fragmento subrayado, y la fuente en Grafito («El País, hace 25 minutos») en vez de rojo con punto medio. Los botones «Llevar a» pasan de `.b.dark` a `.b.peq` blanco con icono de bandeja.
7. **Corcho**: fuera de portada y tema `.mesa-wrap` (textura, `box-shadow` interior), `.pin::before` (chinchetas), `.celo`, las rotaciones `--r` y la animación `cae`. Si la mesa sigue existiendo como vista, su fondo pasa a `var(--paper)`, con piezas en blanco, radio de 10 px y `--flota`.
8. **`pintaTema()`**: añade la foto como cabecera (21:8) en lugar de la miniatura de 150 px junto al título. En `.camino`, cambia el `<i>` de texto (Profundiza/Relaciona/Contrasta) por un SVG de lupa, eslabón o balanza. Mueve `.tv-caminos` dentro de `.tv-hilo`, al final, para que sugerencias y respuesta se lean juntas. En móvil, `.tv-mtabs` se sustituye por la barra fija «Pregunta sobre este tema», que abre Investigar, más el botón de volver.
9. **`dibujaConexiones()`**: los trazos `#C8102E` pasan a `#1A2233` (continuo para relaciones confirmadas y discontinuo para propuestas), y la paleta de `--c` se apaga: `['#1A2233','#5B6272','#8C7A55','#4E6A8C','#6F8A6A','#9A6B6B','#7A7090']`.
10. **Copy**: fuera las cadenas con «·» (`Tema · 6 piezas · responde…` pasa a elementos separados) y las flechas en botones.
