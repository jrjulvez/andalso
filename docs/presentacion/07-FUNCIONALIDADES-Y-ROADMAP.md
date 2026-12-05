Estado: en curso (05-12, 12:55 UTC). Hecho: §1 (el núcleo en una página). Falta: §2 (opciones por tipo de comienzo, con ejemplos comprobados), §3 (funcionalidades), §4 (las 5 ideas y las 2 maquetas con capturas), §5 (hoja de ruta), §6 (lo que no haríamos), «Dónde discrepo» y anexo de la IA real.

# 07 · Funcionalidades y hoja de ruta

*El director creativo · 05-12-2026 · para el fundador. Respondo a ti, no al resto del equipo: donde llevo la contraria, lo digo y doy la razón.*

Lo que pediste: «Quiero un análisis de funcionalidades adicionales. Esto es el comienzo, pero tenemos que tener roadmap». Y: «No te olvides del and also para estudiantes».

Cómo leerlo:
- Los criterios van con el número del expediente (`docs/equipo/BRIEF.md`): del 1 «web intuitiva y que enganche» al 17 «plan de negocio».
- Los costes de IA son los medidos: separar con Sonnet 4.6, **0,088 USD** y 27 s; con Haiku 4.5, **0,020 USD** y 18 s; cada separación gasta 6 créditos de Tavily, de 1.000 gratis al mes (`02-DONDE-ESTAMOS.md`, `docs/banco/`). Lo que no está medido lo marco como **estimación**.
- El esfuerzo de construir va en tres tallas, contadas en trabajo de un agente con un encargo claro: **S** (uno o dos días), **M** (una semana), **L** (dos a cuatro semanas). El dinero de construir es 0: lo hace el equipo. El dinero está en el uso.
- La definición del producto es la de `docs/equipo/DEFINICION.md`, sin corregir todavía. Donde mi propuesta cambiaría si contestas distinto a las preguntas a–e, lo digo en el apartado «Si contestas distinto».

---

## 1. El núcleo en una página

### Lo que hace la versión 1, empiece por donde empiece

Una caja. Pegas, compartes o escribes lo que sea. Lo demás lo pone and also, y lo construyes tú.

| Paso | Lo que hace and also | Lo que haces tú | Lo que gasta |
|---|---|---|---|
| **1. Comienzo** | Reconoce qué le has dado. O **afirma algo** (un enlace, un mensaje reenviado, una captura, una cita, un comentario) o es **una semilla** (una pregunta, una idea, un tema, un partido, una duda, un plan). | Pegas, compartes desde otra app o escribes. Sin modos ni menús. | Reconocer y proponer caminos: una llamada corta a Haiku, sin búsqueda (medido en el anexo A) |
| **2. Separar o desgranar** | **Separar**, si afirma algo: el texto tal cual, con las marcas del corrector; el grano (hechos con fuente y estado), lo dicho (con nombre) y la paja (con su porqué). Si es una pregunta, **se separa su premisa, no la pregunta**: «tu pregunta da por hecho que el BCE no ha subido tipos, y los ha subido dos veces este año». **Desgranar**, si es una semilla: los hechos de partida, las voces y los **huecos** que la componen (un once tiene once; un viaje, días; un tema de examen, epígrafes). | Lees tu propio texto corregido, o eliges qué hueco llenar primero. | Una llamada con búsqueda: 0,088 USD con Sonnet o 0,020 con Haiku, más 6 créditos de Tavily |
| **3. Opciones** | De 3 a 5 caminos **de ese comienzo**. Cada uno dice qué hace, en qué vista acaba y si gasta. Nunca preguntas de plantilla. | Eliges uno, o ninguno. | Nada más: salen con el paso 1 |
| **4. Relacionar** | Junta lo que ya sabías (la memoria: el mismo hecho que te llega por cuatro sitios es uno) y propone relaciones, solo con fuente. | Dibujas las tuyas. Van en verde. | Proponer: Haiku sin búsqueda, unos 0,011 USD (estimación de finanzas). Las tuyas: 0 |
| **5. Representar** | Tiempo, Conexiones, Causa y efecto y Mapa, ya hechas y probadas (`08-VISTAS.md`, 116 de 116). Más la **pizarra**, que propongo en el §4. | Tocas, acercas, ordenas, llenas huecos. | 0: se dibujan con lo que ya hay, no se le piden a la IA |
| **6. Compartir** | Tu noticia, tu once, tu mapa, «la corrección» para el grupo. Con enlace, y con «Sigue tú este tema» para quien lo recibe (`06-MARKETING-AUTOGESTIONADO.md`, M1). | Decides qué sale, cuándo y con qué nombre. | Redactar tu noticia: unos 0,03 USD (estimación). Verla o seguirla: 0 |

Lo que queda al final no es una respuesta. Es un **proyecto**: hechos con su estado, tus relaciones, tus huecos llenos, lo que no se sabe y una pieza tuya que se puede enseñar.

### Lo que la hace imposible de copiar con un chat

Cualquier pieza suelta la hace un chat. Separar un mensaje, si se lo pides bien; dibujar un esquema, una vez; sugerir preguntas, siempre. Lo que un chat no puede hacer es **guardarlo, cruzarlo y saber cuándo deja de ser verdad**. La prueba es sencilla y la propongo como regla de producto:

> **La prueba del día siguiente.** Cierra la pestaña y vuelve dentro de una semana. En un chat queda una conversación. En and also queda un proyecto: 11 hechos con su estado, 2 que han cambiado mientras no estabas, la pregunta que te dejaste y tu once. Si una función no deja nada al día siguiente, para eso, ChatGPT.

Seis cosas que un chat no tiene, y que hay que cuidar como el oro:

1. **El hecho es la unidad, no el párrafo.** Cada hecho existe una vez, con su fuente, su estado y su fecha. En el ejemplo del euríbor, el mismo 3,314 % te llegó cuatro veces: tachado en el WhatsApp, a medias en el titular, bien en la columna y a medias en El País. Es un solo hecho. Un chat no tiene dónde guardarlo ni cómo saber que es el mismo.
2. **Sabe cuándo caduca.** Un hecho con fecha futura («el BCE decide el 17 de diciembre») es una cita: ese día se vuelve a mirar, solo ese hecho. Lo superado no se borra: se tacha y apunta al nuevo. Es la respuesta de producto a «Carvajal ni está ya en el Madrid».
3. **Dos manos.** El mundo y la IA, en tinta; lo tuyo, en verde. Siempre se sabe qué pusiste tú. En un chat todo es la misma voz.
4. **Construyes tú, y el motor te corrige.** Tú pones los jugadores, los días del viaje o los epígrafes; and also te dice qué sabe de cada pieza, con fuente, y qué no cuadra. Un chat te da la alineación hecha, y se equivoca con la plantilla.
5. **Lo que construyes se sigue, no se reenvía.** Una respuesta de chat se comparte como captura. Un tema se sigue: quien lo recibe se lleva los hechos con sus fuentes y continúa, sin cuenta y sin IA.
6. **Lo caro se paga una vez.** Separar o investigar gasta. Mirar, relacionar, ordenar, repasar, ponerse a prueba y compartir, no. En un chat, cada vuelta cuesta lo que la primera.

La ventaja es de tiempo, no una muralla: cada pieza existe por separado y un gigante puede juntarlas (`03-MERCADO-Y-NEGOCIO.md`, §3). Lo que se defiende solo es lo que se acumula: la memoria de hechos, los proyectos de la gente y una marca de confianza. Todo lo que propongo después va a eso.

---

## 2. Las opciones por tipo de comienzo

(En curso.)

---

## 3. Funcionalidades adicionales

(Pendiente.)

---

## 4. Las 5 ideas con más chispa

(Pendiente.)

---

## 5. La hoja de ruta

(Pendiente.)

---

## 6. Lo que no haríamos

(Pendiente.)

---

## Dónde discrepo

(Pendiente.)

---

## Si contestas distinto a las preguntas a–e

(Pendiente.)

---

## Anexo A. La IA real que he usado

(Pendiente.)
