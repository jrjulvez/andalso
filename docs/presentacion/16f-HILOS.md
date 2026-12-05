Estado: hecho (05-12-2026, noche). `motor/hilos.js` funciona sin IA y trae el prompt para que la IA afine. Pruebas sin red: `node herramientas/hilos/hilos.test.mjs` → 1058 de 1058. Cuatro vueltas de corrección, más una de enganches. Sin conectar todavía a `mesa/escenario/` ni a `motor/opciones.js`: eso lo decide quien coordina.

# 16f · Los hilos para seguir

> «Con lo que te devuelve, sugieres hilos por donde tirar, o preguntas que hacer: ¿cómo afectó eso a España en este siglo? Que te dé opciones personalizadas, no random.» (el fundador, 05-12)

Un hilo es una pregunta que hace crecer el esquema, y siempre dice **por qué es para ti**. Sale de tres cosas: lo que acaba de devolver la respuesta, quién eres (dónde vives, qué estudias, qué temas tienes) y lo que ya has preguntado.

## Qué devuelve

`hilos(tema, perfil, historial)` → de 3 a 5 hilos. Cada uno lleva:

| Campo | Qué es | Ejemplo |
|---|---|---|
| `pregunta` | Lo que se toca. Entre ¿ y ?, de 4 a 17 palabras. | «¿Qué hacían unos catalanes defendiendo las murallas en 1453?» |
| `porque` | Por qué es para ti. Empieza siempre por «Porque estudias», «Porque vives en», «Se cruza con tu tema», «Te falta» o «Porque preguntaste». | «Porque vives en España: el cónsul de los catalanes en la ciudad, Pere Julià, luchó en la defensa y lo pagó caro.» |
| `tipo` | Acercar a tu mundo · Cruzar con otro tema · Lo que se te escapa · La otra postura · Qué pasó después · Ponte a prueba. | `acercar` |
| `anade` | La rama que añade al esquema, en qué lado y de qué idea cuelga. | «Una rama en «Quién dice qué»: «Catalanes en las murallas», colgada de «Fin del Imperio bizantino».» |
| `para` | De dónde sale: `estudia`, `pais`, `tema:<id>`, `historial` o `esquema`. | `pais` |
| `gasta` | Investigar gasta una pregunta; ponerse a prueba, no. | `'hilo'` o `0` |

Acepta los tres formatos de tema que hay hoy: el escenario (`aa_escenarios`, con `capas`, `elementos`, `rutas` y `tira`), el proyecto del núcleo 2 (`hechos`, `relaciones`) y una forma corta (`centro`, `ideas`, `relaciones`).

## Cómo decide, sin IA

1. **Lo escrito a mano para lo que más sale.** Nueve asuntos con sus hilos: Bizancio, el libre albedrío, Taiwán, las hipotecas y los suelos, la IA, el apagón, Las Meninas, el color del cielo y Alejandría. Para cada uno: uno para quien vive en España, uno por carrera (Bachillerato, Derecho, Historia, Filosofía, Ciencias, Arte, Economía, Ingeniería), la otra postura, lo que vino después, lo que se escapa, y **puentes** con temas que la gente ya tiene (la Reconquista, Kant, Derecho romano, la Constitución, el TJUE, la Ruta de la Seda, Chernóbil, los templarios, la Segunda República, el Siglo de Oro…).
2. **La estructura del tema, para todo lo demás.** Vale para cualquier cosa que entre: un cuadro, una canción, un concepto de física.
   - El hueco sin nada colgado («¿Por qué conecta tanto fuera de Cataluña?»).
   - La idea suelta, sin flechas, dicha como contrafactual («¿Qué habría pasado sin la flota por tierra?»).
   - La postura con menos flechas, con la cuenta delante (««La entropía como desorden» tiene dos flechas en tu esquema y «La entropía como información», ninguna»).
   - El tramo vacío entre la fecha del centro y lo primero que vino después («¿Qué pasó en los 76 años que van de 1453 a 1529?»).
   - La España de ese año: «Porque vives en España, y en 1971 España era otro país: una dictadura, la de Franco.»
3. **Tus temas.** Primero el puente escrito a mano. Si no lo hay, palabras enteras compartidas o años que se solapan. Nunca por una raíz que coincide de casualidad, y nunca por años con una institución que sigue viva.
4. **Tu historial.** Si preguntas tres veces «por qué» y ninguna «qué vino después», el hilo te lo dice así.
5. **Ponte a prueba, según lo que estudias.**
   - Bachillerato: «diez líneas sin decir «cañones»».
   - Derecho: «¿Aguanta X un contrainterrogatorio?» con lo que no tiene fuente o está sin confirmar, o «defiende la postura que no elegiste».
   - Sin estudios: «¿Ordenarías las 5 fechas sin mirar?».
6. **La elección.** Primero uno de cada fuente personal (lo que estudias, tus temas, tu historial, tu país). Quien estudia, siempre con su prueba. Luego tipos que falten. Sin dos del mismo tipo mientras haya dónde elegir, y nunca dos hilos sobre la misma idea.

**Las reglas que tira (`revisa`):**
- la lista negra: «Saber más», «Contexto histórico», «Profundiza», «Curiosidades», «¿Qué opinas?», «Impacto de…», «Por qué es importante…» y las palabras prohibidas de `marca/VOZ.md`;
- la pregunta sin ancla en el tema, en su asunto o en tus temas, es decir, la que valdría para cualquiera;
- el «porque» sin una de las cinco aperturas;
- «porque estudias» a quien no estudia;
- el cruce con un tema que no es tuyo;
- el tono político (reutiliza `politico` de `opciones.js`);
- repetir lo ya preguntado;
- no decir qué añade al esquema.

## La IA afina

`prompt(tema, perfil, historial, { respuesta })` le da a la IA el esquema (con las ideas sueltas marcadas), **lo que acaba de devolver la respuesta**, el perfil, el historial y el borrador de las reglas. Le pide JSON con 3 a 5 hilos, las cinco aperturas, neutralidad, nada inventado en el «porque» y la rama que añade.

`deIA(texto, …)` lee la respuesta y la pasa por las mismas reglas. En la prueba, de cinco hilos simulados se quedan los dos buenos: se tiran «¿Quieres saber más…?», el político («¿Qué hará el Gobierno turco…?») y el que no abre con su apertura.

`afina(base, ia, …)` los junta: manda la IA si pasa las reglas, y lo personal de las reglas se queda si la IA no trae nada de lo mismo. Coste: una llamada corta de Haiku sin búsqueda, unos 900 tokens de salida como máximo. No la he probado con IA real.

## Diez ejemplos, juzgados con dureza

La pregunta que me hago con cada uno: ¿lo tocaría un estudiante de 2.º de Bachillerato con el móvil en la mano y sin ganas?

**1. Constantinopla · curioso con un tema de la Ruta de la Seda · Cruzar con otro tema**
> **¿Es verdad que la caída cerró la Ruta de la Seda y empujó a Colón?**
> Se cruza con tu tema de la Ruta de la Seda: lo cuentan muchos manuales y los historiadores llevan décadas matizándolo.
> + Un lazo con tu tema «La Ruta de la Seda»: «El mito de la ruta cerrada», atado a «La caída de Constantinopla».

Lo toca. Promete desmontar algo que crees saber y une dos temas suyos. Es el mejor tipo de hilo: el de «te lo contaron mal».

**2. Constantinopla · curioso que solo pregunta «por qué» · Qué pasó después**
> **¿Qué pasó en los 76 años que van de 1453 a 1529?**
> Porque preguntaste tres veces por qué y ninguna qué vino después.
> + Una rama en «Lo que vino después»: «De 1453 a 1529», colgada de «La caída de Constantinopla».

A medias. El «porque» es bueno: te ve y te lo dice con humor seco. La pregunta es correcta pero fría: un tramo de años no apetece. Aquí la IA tiene que poner nombre al tramo («¿Cómo llegaron los otomanos hasta Viena?»). Es el ejemplo de por qué hace falta la segunda parte.

**3. Constantinopla · estudiante de Bachillerato · Acercar a tu mundo**
> **¿Qué hacían unos catalanes defendiendo las murallas en 1453?**
> Porque vives en España: el cónsul de los catalanes en la ciudad, Pere Julià, luchó en la defensa y lo pagó caro.
> + Una rama en «Quién dice qué»: «Catalanes en las murallas», colgada de «Fin del Imperio bizantino».

Lo toca, seguro. Es el «¿cómo afectó eso a España?» del fundador, pero con una sorpresa dentro. Mucho mejor que «¿Cómo afectó a Castilla?».

**4. ¿Tenemos libre albedrío? · universitaria de Derecho · Acercar a tu mundo**
> **¿Qué queda de la culpabilidad si nadie pudo obrar de otro modo?**
> Porque estudias 3.º de Derecho, y todo el Penal descansa en ese «pudo obrar de otro modo».
> + Una rama en «De qué depende»: «Culpa sin libertad», colgada de «El libertarismo».

Lo toca. Convierte una pregunta de bar en su examen de Penal. Es el hilo que justifica preguntar qué estudias.

**5. ¿Por qué importa Taiwán? · curioso · Acercar a tu mundo**
> **¿Qué hacían los españoles en el norte de Taiwán en 1626?**
> Porque vives en España, y durante dieciséis años hubo allí un fuerte español, el de San Salvador.
> + Una rama en «Lo que la sostiene»: «La Formosa española», colgada de «Por qué importa Taiwán».

Lo toca. Nadie lo sabe, y el «porque» se lo cuenta sin destriparlo. Es geopolítica sin tomar partido.

**6. Las cláusulas suelo · universitaria de Derecho · Ponte a prueba (no gasta)**
> **¿Aguanta «Devoluciones a cientos de miles de familias» un contrainterrogatorio?**
> Porque estudias 3.º de Derecho, y esto está sin confirmar: la otra parte empezaría por ahí.
> + Una tarjeta de repaso, «La prueba más débil», con «Devoluciones a cientos de miles de familias» detrás.

Probablemente lo toca: le habla en su idioma y señala lo más flojo de su esquema. Lo que no me gusta: la frase entre comillas es larga y depende de cómo la IA escribió la pieza. Sale de la estructura, sin nada escrito a mano, y funciona con cualquier tema que tenga una afirmación sin confirmar.

**7. ¿La IA va a quitar trabajos? · estudiante de Bachillerato · Acercar a tu mundo**
> **¿Qué diría Descartes de una máquina que conversa?**
> Porque estudias 2.º de Bachillerato, Descartes suele caer en Filosofía y escribió que una máquina jamás respondería con sentido a lo que se le dice.
> + Una rama en «Las posturas»: «Descartes y las máquinas», colgada de «La IA va a quitar trabajos».

Lo toca. Le da algo que usar en el examen y una ironía de regalo: el que dijo que no se podía. El «porque» roza el límite de largo.

**8. Las Meninas · universitaria de Derecho · Acercar a tu mundo**
> **¿Por qué le costó tanto a Velázquez la cruz que lleva pintada?**
> Porque estudias 3.º de Derecho: para entrar en la Orden de Santiago había que probar que no vivías de un oficio, y pintar lo era.
> + Una rama en «Quién dice qué»: «La cruz de Santiago», colgada de «El pintor se pinta a sí mismo».

Lo toca. Es mi favorito: un cuadro que ha visto mil veces se convierte en un expediente. Es una entrada fuera de los seis tipos.

**9. ¿Por qué el cielo es azul? · universitaria de Derecho · Acercar a tu mundo**
> **¿De quién es el cielo que tienes encima de casa?**
> Porque estudias 3.º de Derecho: el Código Civil te da el suelo y lo de debajo, y la Ley de Navegación Aérea se queda con el aire.
> + Una rama en «De qué depende»: «El cielo tiene dueño», colgada de «Por qué el cielo es azul».

Lo toca, pero con una pega honesta: se sale del color, que era la pregunta. Es el hilo gracioso del lote, y funciona porque es uno entre cuatro (los otros tres son de física). Si fuera el único, sería «random».

**10. «Mediterráneo», de Serrat · estudiante de Bachillerato · Acercar a tu mundo (sin nada escrito a mano)**
> **¿Qué pinta «Mediterráneo» de Serrat en tu temario sobre el franquismo?**
> Porque estudias 2.º de Bachillerato, y en un comentario de Historia de España un ejemplo así vale más que un párrafo de manual.
> + Una rama en «De dónde viene»: «Para tu temario», colgada de «“Mediterráneo”, de Serrat».

Probablemente lo toca: le resuelve un problema real (con qué ejemplo subo nota). Sale solo de la fecha (1971) y de la España de ese año, así que vale para cualquier obra o hecho entre 1808 y 1982. Es menos brillante que los escritos a mano, pero no es genérico.

**Balance.** Siete de diez los tocaría sin pensarlo, dos probablemente y uno a medias (el 2). Los mejores son los que **sorprenden con algo tuyo**: España donde no lo esperas, tu carrera en un cuadro, tu tema en otro tema. Los más flojos salen de la pura estructura: correctos, pero sin chispa. Ahí es donde la IA tiene que afinar.

## Las vueltas de corrección

**Primera vuelta.** Salía basura que ninguna prueba cazaba:
- «¿Sabrías contar Tenemos libre albedrío…?»: el título era una pregunta y se pegaba tal cual;
- «sin decir «imperio»» y «sin decir «fabrica»»: la palabra obvia estaba mal elegida;
- «¿Qué pasaba en El Tribunal de Justicia de la UE en 2025?»: un cruce por años con una institución viva;
- «¿Dónde se tocan… y Derecho romano?»: cruzaba por la raíz «propi», de «propios» y «propiedad»;
- «Las Meninas» con Chernóbil por «centro» y «central»;
- etiquetas cortadas («…se quedó sin»);
- el hilo de Derecho sobre la culpabilidad, tirado por falta de ancla.

Arreglado con:
- un **asunto** que convierte el título en frase («si tenemos libre albedrío», «por qué el cielo es azul», «la entropía»);
- la **palabra obvia** por asunto («cañones», «Libet», «chips», «espejo», «Rayleigh»);
- cruces por palabra entera y sin palabras huecas;
- las instituciones vivas fuera de los cruces por años;
- cortes que no terminan en preposición;
- el ancla que incluye lo escrito a mano del asunto.

**Segunda vuelta.** Quedaban cinco fallos:
- «¿Qué norma española se aplicaría hoy a la caída de Constantinopla?», que era absurdo;
- dos hilos sobre «refleja el mar» en el mismo lote;
- «Las Meninas» sin su palabra obvia (se había ido a la lista de temas conocidos);
- «¿Podrías defender «Taipéi tiene gobierno y ejército propios»?», que es un dato y no una postura;
- comillas dentro de comillas.

Arreglado: la norma de hoy solo para temas de 1978 en adelante; nunca dos hilos sobre la misma idea; defender solo doctrinas con nombre («El libertarismo»); comillas españolas dentro de las latinas.

**Tercera vuelta.**
- «sin decir «mejores»», porque cogía un adjetivo. Ahora, sin palabra obvia, se usa la fecha («diez líneas, con su fecha y sin apuntes»).
- El contrainterrogatorio aplicado a una ley física y a un cuadro. Ahora solo va con afirmaciones de hechos, y primero las que cuantifican («la mayoría», «cientos de miles»).
- Derecho ante una obra recibe su pregunta del oficio: «¿De quién son hoy los derechos de…, y hasta cuándo?».

**Cuarta vuelta.**
- «¿Podrías explicar Compuesto en un hotel de Calella…?»: ya no se usa una idea que no sea un sintagma nominal.
- «explicar si tenemos libre albedrío» pasa a «contestar si…».
- «Ponte a prueba» le quitaba el sitio al hilo de lo que estudias. Ahora gana el de la carrera y la prueba entra después.
- Derecho en Constantinopla: el puente con su tema de Derecho romano le quitaba el hilo de su carrera. Ahora tiene uno distinto: «¿Qué ley tenían los cristianos de Estambul al día siguiente de la caída?».

**Quinta (enganches).** El lazo con la Ruta de la Seda quedaba atado a «La flota por tierra» por una sola palabra de la descripción. Ahora, con una sola palabra, solo vale si está en el nombre de la idea.

## Lo que no está bien todavía (dicho claro)

- **Fuera de los nueve asuntos, las reglas pierden chispa.** Con «Mediterráneo» y con un concepto de física («¿Qué es la entropía?»), los hilos son limpios y anclados, pero salen de la estructura: el hueco, la postura floja, la prueba.
  - Sin fecha y sin nada escrito a mano, no hay «acercar a España»: prefiero no proponerlo a proponerlo vacío.
  - Al curioso sin estudios ni temas cercanos le llegan casi los mismos hilos que a los demás. Las pruebas lo admiten solo para la canción y lo dicen.
  - **Esto lo resuelve la IA, no más reglas:** por eso el prompt lleva lo que acaba de devolver y el borrador.
- **Los datos de los «porque» escritos a mano hay que verificarlos antes de enseñarlos.** Los he escrito con cuidado, pero no los he contrastado con fuentes en esta sesión. Lista para tecnología:
  - Pere Julià y los catalanes en 1453;
  - el fuerte de San Salvador (1626-1642);
  - la AESIA como primera agencia de la UE;
  - el artículo 20 del Código Penal;
  - el juzgado de Granada y la cuestión prejudicial;
  - los juzgados de cláusulas suelo de 2017;
  - las 58 Meninas de Picasso en 1957;
  - la calima de marzo de 2022;
  - Tyndall (1859) y Rayleigh (1871);
  - el expediente de Santiago de Velázquez;
  - la relectura de Libet de 2012;
  - el artículo 350 del Código Civil y la Ley de Navegación Aérea.
- **«Suele caer en la EBAU»** depende de la comunidad autónoma. Está dicho con cautela («suele», «si das Historia del Arte»), pero si el perfil trae comunidad se podría afinar.
- **No está conectado.** `mesa/escenario/` y `motor/opciones.js` no lo usan todavía. Propuesta para quien lo construya:
  - los hilos sustituyen a las `puertas` de cada capa y a las opciones «Investiga» de `opciones.js`, que hoy son preguntas de la IA sin «porque»;
  - el perfil se pide en un gesto en la primera visita («¿Estudias algo?») y los temas salen de `aa_escenarios`;
  - tocar un hilo llama a investigar con `anade` como destino de la pieza nueva.

## Archivos

- `motor/hilos.js`: el módulo (UMD; en el navegador, `window.andalsoMotor.hilos`).
- `herramientas/hilos/datos.mjs`: los temas y los tres perfiles de prueba:
  - los seis tipos de CONCEPTO;
  - las dos entradas que pidió el fundador, «Las Meninas» y «¿por qué el cielo es azul?»;
  - una canción sin nada escrito a mano.
- `herramientas/hilos/hilos.test.mjs`: 1058 comprobaciones sin red. Entre otras:
  - que cambian con el perfil;
  - que ninguna pregunta sale en dos temas;
  - que, llevados a otro tema, al menos el 85 % pierde el ancla (hoy, el 86 %: el resto se ancla en palabras comunes como «China» o «España», y es el siguiente sitio donde apretar);
  - la lista negra, el historial y los tres formatos de tema;
  - otro país y la entropía;
  - el prompt y la lectura de la IA.
