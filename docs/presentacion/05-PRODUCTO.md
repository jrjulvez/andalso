Estado: terminado (05-12, 13:28 UTC).

# 05 · El producto

*La propuesta definitiva de and also · 05-12-2026*

Quién la firma: la síntesis del equipo, a partir de las entregas 01 a 08. Para quién: el fundador, y quien construya la fase 3. Su contrato técnico está en `05-CONTRATO.md`.

Cómo leerla:
- Lo que va entre comillas y con fecha es tuyo, tal cual (de `01-LO-QUE-TIENES-EN-LA-CABEZA.md`).
- **(lectura del equipo)** marca lo que hemos deducido nosotros.
- Los costes dicen si están **medidos** (banco de pruebas, auditoría) o son **estimación**.
- Es una sola propuesta. Donde una decisión es discutible, se dice en una línea y se sigue.

---

## 1. Qué es and also

### En una frase

**and also convierte lo que sea en un proyecto tuyo: separa el grano de la paja, te da opciones para seguir y te deja construir encima algo que crece, se ve y se comparte.**

### En un párrafo

Lo pegas, lo compartes desde el móvil o lo escribes tal cual: el enlace que te pasan, el mensaje del grupo, una cita, el fichaje del que se habla, la película de anoche, el tema que te cae en el examen, los planes de Navidad. and also lo lee como un buen corrector. Si trae algo que comprobar, lo marca sobre tu propio texto: lo que es así, lo que es a medias, lo que no es así, lo que no tiene fuente y lo que es opinión de alguien con nombre. Si es una semilla (una pregunta, una idea, un tema, un plan), la desgrana en hechos con fuente, voces y piezas. Después no te suelta una respuesta y se calla: te propone tres o cuatro caminos de ese asunto, no de plantilla. Tú eliges, pones los jugadores, relacionas y ordenas; el motor investiga lo que falta, comprueba que lo que montas se sostiene y lo dibuja con la forma que pide cada cosa: el tiempo, las conexiones, la cadena de causas, el mapa, el campo, los días. Al final hay una obra tuya (tu noticia, tu once, tu plan, tus apuntes) que se comparte con un enlace que otro puede seguir. Y todo se queda en tu diario, la pestaña que no cierras: cada vez que vuelves, te espera lo nuevo de lo tuyo. Sirve para informarte y para estudiar. No es un chat: un chat te contesta; and also te deja algo hecho.

### De dónde sale cada parte

| Lo que dice la definición | Lo dijiste tú |
|---|---|
| Lo que sea | «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea, una cita, una duda... ese es el comienzo» (05-12) |
| Separa el grano de la paja | «Acuérdate de ERA: separar el grano de la paja» (02-12) |
| Te da opciones | «Da opciones, relaciona, representa, comparte» (05-12) |
| Pones los jugadores | «El usuario tiene que poner a los jugadores y tú tienes que darle herramientas que le enganchen» (01-12) |
| Un proyecto tuyo que crece | «Que te haga volver y tenerla siempre abierta para construir tus proyectos» (05-12) |
| Tu diario | «Quiero que esté aquí mi diario y me quede horas repasándolo y construyendo» (01-12) |
| Con la forma de cada cosa | «Cuando hablo de fútbol debería ser otro a cuando hablo de filosofía o de historia o de un suceso» (02-12) |
| No es un chat | «No es lo que haces con un chat solo: para eso, ChatGPT» (05-12) |

Lo que añadimos nosotros (lectura del equipo): que separar sea la mitad de una puerta y no el producto, que las opciones sean pasos con nombre y no preguntas sueltas, y que lo que construyes se compruebe contra los hechos, para que no vuelva a pasar lo de Carvajal (§ 4.5).

---

## 2. El recorrido, con un ejemplo por cada comienzo

Los seis comienzos son los tuyos: lo que te llega por WhatsApp, una pregunta, Nico Paz, la filosofía con la película, un tema de historia y los planes de Navidad con niños. Los datos están comprobados a 5 de diciembre de 2026 y llevan sus fuentes al pie de cada recorrido. Donde las fuentes no coinciden, lo decimos: es justo lo que el producto tiene que enseñar.

### La primera pantalla, la misma para todos

Una caja grande y una línea: «Pega, comparte o escribe lo que sea». Ni modos, ni pestañas, ni «¿qué quieres hacer hoy?». En el móvil se llega también desde el botón Compartir de cualquier app; en el ordenador, desde la extensión. Debajo de la caja, si ya tienes proyectos, está tu diario: lo nuevo de lo tuyo, lo que tiene fecha esta semana y lo que dejaste a medias (§ 3.9).

El motor elige la puerta con reglas en código, sin gastar. Un enlace, un mensaje reenviado, una captura o una frase con firma se **separan**. Una pregunta, un nombre, un título, un tema o un plan se **desgranan**. Si duda, no adivina: enseña un interruptor, «¿Lo compruebo o lo desgrano?», con la opción por defecto ya marcada.

### 2.1 Lo que te llega: un mensaje de WhatsApp

**El comienzo.** A un grupo llega esto, y alguien lo comparte con and also desde el propio WhatsApp:

> «⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros al mes. Los bancos se están forrando a nuestra costa. Pasadlo.»

Es la primera entrada del proyecto de ejemplo que ya está en la app (`app/datos/ejemplo-euribor.json`).

**La galerada.** Ve su mensaje tal cual, con las marcas del corrector encima, como en una prueba de imprenta (el aspecto «Corregida y aumentada» de 04):
- «se ha disparado al 4%» va tachado y, encima, **3,314 %**: la media de noviembre de 2026, la más alta del año. *No es así.* La fuente que se cita es el Banco de España, en su nota del 1 de diciembre, no el comparador que copia el dato (regla 10 de ERA).
- «en enero las cuotas suben 300 euros al mes», tachado: para una hipoteca de 150.000 € a 25 años con un diferencial del 1 %, los cálculos publicados dan entre 89 y 103 € más al mes. *No es así*, y la corrección lleva su propio estado: *una fuente*.
- «Los bancos se están forrando a nuestra costa», subrayado aparte: *dicho*. Es una opinión, y sin firma.
- «Pasadlo», al margen: paja.

Arriba va la nota del corrector, que se escribe a partir del estado de los hechos y no por su cuenta; así no se repite la incongruencia que vimos en las capturas (`REVISION-FASE1.md`): «Dos cifras que no son así, una opinión y una petición de reenvío. El dato bueno, 3,314 %, está confirmado». Debajo, el **also**, lo que también es verdad y el mensaje no cuenta: la inflación de noviembre en España fue del 4,1 % (INE, dato adelantado), y la de la zona euro, la que mira el BCE para subir tipos, fue del 4,0 % en octubre.

Gasta una llamada: 0,020 USD con Haiku 4.5 o 0,088 con Sonnet 4.6, medido (02), y de 18 a 40 segundos.

**Las opciones.** Cuatro, y todas hablan de esto:
1. **Apunta tu revisión.** Dice en qué mes le revisan la hipoteca. Queda como nota suya, en verde, y el diario le espera ese mes con el dato. Sin IA.
2. **Qué decide el BCE el 17 de diciembre.** La reunión está en el calendario del BCE, y el mercado espera una subida de 0,25 puntos, hasta el 2,75 %. Es una previsión y se guarda como tal: un hecho pendiente, con fecha. Ese día se mira solo ese hecho (unos 0,02 USD con Haiku, estimación).
3. **Desde cuándo sube.** Abre Tiempo con los dos puntos que ya tiene (2,217 % en noviembre de 2025 y 3,314 % un año después) y el hueco entre medias. Mirarlo es gratis; llenar el hueco es investigar.
4. **Manda la corrección.** La galerada, lista para devolverla al grupo. Sin IA.

**Lo que construye.** La acción principal de la galerada no es compartir: es «Llévalo a un proyecto». Lo lleva a uno nuevo, «El euríbor y tu hipoteca». Después pega un titular y el enlace de El País del mismo día, y la memoria junta en un solo hecho el 3,314 % que le ha llegado por cuatro sitios, con todas sus fuentes y la cuenta de cuántas veces le llegó mal. Dibuja una relación suya, en verde: la inflación *explica* la subida del BCE. Y escribe su nota: «Mi revisión es en marzo: mirar qué dice el banco».

**Lo que se representa.** Causa y efecto, con la cadena entera: la inflación (4,0 % en la zona euro en octubre, 4,1 % en España en noviembre) → el BCE sube en junio y en septiembre, y deja el tipo de depósito en el 2,50 % → el euríbor, en el 3,314 % → la cuota. La cifra va a tamaño de cartel, y cada flecha dice quién la puso: una fuente o él.

**Lo que comparte.** «La corrección»: el mensaje del grupo con sus tachaduras, el dato bueno encima, la fuente, la fecha y un enlace. Quien lo abre ve el proyecto sin cuenta y puede pulsar «Síguelo tú» (M1 de 06). Corrige el mensaje, no a quien lo mandó.

**Por qué vuelve.** El 17 de diciembre decide el BCE: ese día su diario abre con esa línea, y el hecho pendiente pasa a confirmado o a superado. A primeros de enero llega el euríbor de diciembre. En marzo, su revisión.

*Fuentes:* el euríbor de noviembre, en la [nota del Banco de España del 01-12-2026](https://www.bde.es/wbe/en/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html) (3,314 %, 1,097 puntos más que hace un año), que es la fuente primaria; antes del dato oficial, [Rankia, 27-11-2026](https://www.rankia.com/blog/mejores-hipotecas/7568754-euribor-hoy-27-noviembre-2026) daba la media provisional. Los tipos del BCE, en su [decisión del 29-10-2026](https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261029~9a493adf17.es.html); la reunión del 17 de diciembre y lo que espera el mercado, en [Raisin, 01-12-2026](https://www.raisin.com/es-es/noticias/prevision-tipos-interes-diciembre-2026/) y en [CaixaBank Research](https://www.caixabankresearch.com/es/publicaciones/notas-breves-actualidad-economica-y-financiera/observatorio-bancos-centrales-122). El resto, con sus enlaces, en el ejemplo.

### 2.2 Una pregunta: «¿Las pensiones suben un 4,1 % en enero?»

**El comienzo.** Alguien ha oído en la radio que la inflación de noviembre fue del 4,1 % y escribe: «¿Las pensiones suben un 4,1 % en enero?».

**El desgranado.** Una pregunta no se juzga, pero lo que da por supuesto, sí (la idea es del 07 y la hacemos nuestra). Arriba, una línea: «Tu pregunta da por hecho que la subida es el IPC de noviembre. *A medias*: el 4,1 % es el dato adelantado de noviembre; la ley sube las pensiones con la media de los doce meses, de diciembre de 2025 a noviembre de 2026, y eso da un 3,5 %».

Debajo, los hechos de partida, cada uno con su estado:
- Más de 10,6 millones de pensiones contributivas subirán un 3,5 % en 2027 (Seguridad Social). *Confirmado.*
- Las mínimas y las no contributivas, entre un 8,8 % y un 14,2 % (Seguridad Social). *Confirmado.*
- El IPC adelantado de noviembre: 4,1 % (INE, 27-11-2026). *Confirmado.*
- La pensión máxima pasaría de 3.359,6 a unos 3.481 € al mes. *Una fuente*: es el cálculo de un medio.
- Lo que falta: el INE publica el IPC definitivo de noviembre el 15 de diciembre, y el Gobierno tiene que aprobar la subida antes de enero. Son dos hechos pendientes.

Y un aviso que solo puede dar and also: **«Esto ya lo tienes»**. El IPC de noviembre está también en «El euríbor y tu hipoteca». La memoria lo reconoce por su huella: es el mismo hecho, no una copia.

**Las opciones.**
1. **Tu pensión en 2027.** Pone la cuantía de hoy y el tipo de pensión, y sale la de enero. Es una multiplicación: sin IA. El resultado va en verde, porque el dato es suyo.
2. **Une los dos proyectos.** La misma inflación que sube la hipoteca sube la pensión. Es una relación entre proyectos y se dibuja en Conexiones. Sin IA.
3. **Cuándo es oficial.** Las dos fechas, en el diario. Ese día se comprueba solo ese hecho (unos 0,02 USD, estimación).
4. **Cómo se calcula desde 2021.** Tiempo con las subidas desde la ley de garantía del poder adquisitivo de las pensiones (Ley 21/2021), cada una con su fuente. Gasta al investigar.

**Lo que construye.** Una respuesta corta y suya, que se puede enseñar: «No es el 4,1 %: es el 3,5 %. Las mínimas, entre el 8,8 % y el 14,2 %», con las fuentes debajo. La guarda de componer (`componer.comprueba`) la deja pasar porque cada cifra está en el hecho que cita. Si pusiera «4,1 %» en el párrafo que se apoya en el hecho de las pensiones, la pararía: esa cifra no está ahí.

**Lo que se representa.** Conexiones, con dos proyectos que comparten un hecho: la hipoteca a un lado, la pensión al otro y el IPC en medio. Es la primera vez que aparece «Entre tus proyectos».

**Lo que comparte.** La respuesta corta, con su enlace, a quien le hizo la pregunta.

**Por qué vuelve.** El 15 de diciembre sale el IPC definitivo: si cambia la media, cambia la cifra, y el diario lo dice. Cuando el Gobierno apruebe la subida, el hecho pendiente se cierra. En enero llega la primera pensión con la subida.

*Fuentes:* [Seguridad Social](https://revista.seg-social.es/-/mas-de-10-6-millones-de-pensiones-contributivas%C2%A0subiran-el-3-5-por-ciento-y-las-minimas-y-no-contributivas-lo-haran-entre-el-8-8-y-el-14-2-en-2027), [Artículo 14, 27-11-2026](https://www.articulo14.es/economia/las-pensiones-subiran-un-35-en-2027-tras-el-aumento-del-41-de-los-precios-en-noviembre-20261127.html), [orain.eus](https://orain.eus/es/actualidad/economia/2026/11/27/las-pensiones-contributivas-subiran-un-35-en-2027-las-minimas-un-142/) y [BBVA Mi Jubilación](https://www.bbvamijubilacion.es/blog/las-pensiones-contributivas-subiran-un-35-en-2027/).

### 2.3 Un fichaje: Nico Paz

**El comienzo.** Es tu ejemplo: la cláusula de un cedido del Madrid, Nico Paz de volante y soñar la alineación del año que viene. Alguien escribe lo que ha oído: «Nico Paz vuelve al Madrid el verano que viene».

**La galerada.** «vuelve al Madrid el verano que viene»: *a medias*.
- Lo confirmado: el 29 de junio de 2026, el Madrid anunció que, a petición del jugador, seguiría en el Como la temporada 2026-2027, y que el club conserva una opción unilateral de recompra para la 2027-2028 (comunicado del club). No está cedido: el Madrid lo vendió y se guardó la vuelta. Que vaya a usarla no lo dice nadie con fuente.
- Lo que circula con menos apoyo: lo que pagó el Como, 60 millones por el 50 % que aún tenía el Madrid (Bloomberg Línea); el precio de la recompra, unos 80 millones (varios medios, sin confirmación del club), y una ventana del 1 al 15 de julio de 2027 para activarla (*una fuente*).
- Lo que choca: en verano hubo titulares que daban la cláusula por ejecutada y su vuelta después del Mundial (Ámbito). El motor pone esa versión *en disputa* frente al comunicado, que habla de una opción y no de una compra.

**Las opciones.**
1. **Monta tu once del Madrid 2027-2028.** Un campo vacío.
2. **Sigue la ventana de julio.** Un hecho pendiente con fecha: el 1 de julio de 2027. Sin IA hasta entonces.
3. **Ida y vuelta.** Tiempo con los comunicados del club desde que se fue al Como y lo que se publicó de cada operación, con su estado. Investigar: unos 0,02 USD (estimación).
4. **Quién dice qué.** Las voces con nombre (el club, el Como, los periodistas que dan el precio), apartadas de los hechos.

**Lo que construye: su once.** Él pone los jugadores: los arrastra al campo o los escribe. El motor no le hace la alineación; le dice lo que sabe de cada pieza, con fecha y fuente. Nico Paz, de mediapunta: «Juega en el Como; el Madrid puede recomprarlo para 2027-2028 (comunicado del 29-06-2026)». Si pone a alguien que ya no está en la plantilla, la pieza sale marcada, «Ya no está en el Madrid», con la fuente y el día. Si no hay nada reciente de un jugador, el motor no se lo inventa: la pieza queda en gris, «sin comprobar», y le ofrece «Comprueba a los once» (una llamada con búsqueda: unos 0,02 USD con Haiku, estimación).

Esa es la guarda de la lámina, nueva y sin IA. Aplica la regla que salió de tu queja (`docs/METODOLOGIA.md`): lo que cambia (plantillas, fichajes, horarios, precios) solo vale con búsqueda reciente y fecha. Con ella, lo de «Carvajal ni está ya en el Madrid» (01-12) no puede volver a pasar sin que se vea.

**Lo que se representa.** La lámina del campo. El fondo cambia con el asunto: aquí es un campo dibujado a línea fina, no una plantilla de colores. Y Tiempo: la salida hacia el Como, junio de 2026 y la ventana de julio de 2027.

**Lo que comparte.** Su once, con la fecha de la comprobación al pie («comprobado el 05-12-2026») y un enlace. Quien lo recibe puede hacer el suyo encima, sin cuenta.

**Por qué vuelve.** La ventana de julio. Y, mientras tanto, el diario le avisa cuando una pieza de su once lleva más de 30 días sin comprobar o cuando un hecho de uno de sus jugadores queda superado: «Tu once tiene un jugador que ya no está».

Un partido sigue el mismo camino: su fecha es un hecho pendiente, el resultado llena el hueco cuando llega, y el once que soñó se compara con el que salió.

*Fuentes:* [comunicado del Real Madrid, 29-06-2026](https://www.realmadrid.com/en-US/news/club/announcements/comunicado-oficial-nico-paz-29-06-2026), [Goal](https://www.goal.com/en-us/lists/como-confirm-nico-paz-stay-real-madrid-retain-buy-back-option-argentina/blt4057d1531a96dc57), [El Español, 26-06-2026](https://www.elespanol.com/deportes/futbol/20260626/real-madrid-vende-nico-paz-millones-asegura-clausula-recompra/1003744301438_0.html), [beIN Sports, 20-11-2026](https://www.beinsports.com/en-us/soccer/la-liga/articles/how-much-would-it-cost-real-madrid-to-bring-nico-paz-back-2026-11-20), [Bloomberg Línea](https://www.bloomberglinea.com/linea-deportiva/el-contrato-y-el-salario-con-los-que-nico-paz-regresaria-al-real-madrid/) [esdiario, 29-06-2026](https://www.esdiario.com/deportes/260629/191907/real-madrid-confirma-venta-nico-paz-peticion-propio-jugador.html) y, para la versión que choca, [Ámbito](https://www.ambito.com/deportes/real-madrid-ejecuta-la-clausula-compra-nico-paz-y-volvera-al-club-luego-del-mundial-2026-n6271011).

### 2.4 Una cita y una película: «Instantes» y *Perfect Days*

**El comienzo.** Tu ejemplo de la filosofía con la última película que has visto. Alguien comparte desde Instagram una imagen con un texto y una firma: «Si pudiera vivir nuevamente mi vida, en la próxima trataría de cometer más errores… Jorge Luis Borges». Y escribe debajo: «Me ha recordado a *Perfect Days*».

**La galerada y el desgranado.** Aquí se abren las dos puertas a la vez: la firma se separa y la película se desgrana.
- La firma va tachada: *no es así*. El texto no es de Borges. La primera versión conocida es en inglés, del humorista estadounidense Don Herold: «I'd Pick More Daisies», en la revista *College Humor* de diciembre de 1931; él mismo sacó otra en el *Reader's Digest* de octubre de 1953. Después circuló con otras firmas y, en español, con la de Borges. María Kodama y la Fundación Borges lo desmintieron muchas veces.
- El texto en sí (equivocarse más, vivir más despacio) no se juzga: es *dicho*. En un proyecto así no es paja: es el material.
- *Perfect Days* (Wim Wenders, 2023): Hirayama limpia baños públicos en Tokio y vive cada día igual y atento. Lee a Faulkner (*Las palmeras salvajes*), a Patricia Highsmith (*Once*) y los ensayos de Aya Kōda; los tres libros están en la web oficial de la película.

Y el also, que es el momento de la pantalla: **la traducción al español de *Las palmeras salvajes*, la de 1940, lleva la firma de Borges.** Un texto que no es suyo circula con su nombre, y un libro que sale en la película llegó al español con su nombre. Con un matiz que el motor marca como *dicho*, no como hecho: el propio Borges contó años después que esa traducción la hizo sobre todo otra persona y que él la revisó.

**Las opciones.**
1. **De quién es de verdad.** Tiempo de la atribución, de Herold a Borges, cada paso con su fuente. Investigar: unos 0,02 USD (estimación).
2. **La idea, en la filosofía.** De dónde viene lo de vivir el instante, empezando por el *carpe diem* de Horacio (*Odas*, I, 11), y qué lo amplía o lo contradice. Investigar.
3. **Lo que lee Hirayama.** Cada libro, una pieza: Faulkner con la traducción que firma Borges, Highsmith y Aya Kōda.
4. **Wenders y Ozu.** Wenders dedicó a Ozu el documental *Tokyo-Ga* (1985). El motor propone el puente y él decide si lo pone.

**Lo que construye: su sala.** Tu idea de la historia «como un museo» sirve también aquí: una sala con tres paredes (la cita y su dueño, la idea, la película). Él cuelga las piezas, escribe la cartela de cada una y dibuja su relación, en verde: «Hirayama hace lo que el poema predica, sin pedir una segunda vida». La guarda no le deja apoyar una cartela en la firma tachada: está en la paja, no es un hecho.

**Lo que se representa.** Conexiones: la cita, Borges, la traducción, la película, la idea y Ozu, con lo suyo en verde. En Tiempo, 1953 tiene dos puntos: la versión del *Reader's Digest* y *Cuentos de Tokio*, de Ozu. No tienen nada que ver, y la vista no se inventa un vínculo: coincidir no es causar (regla 4 de ERA).

**Lo que comparte.** La sala, con enlace: quien la abre la recorre pared a pared. Y, para quien le mandó la imagen, una tarjeta corta, «No es de Borges», con la fuente.

**Por qué vuelve.** Aquí no hay noticias que esperar, y el diario no se las inventa. Vuelve porque la sala está a medias: una pared con una sola pieza y la pregunta que la llena, «¿Qué tiene que ver *Tokyo-Ga* con *Perfect Days*?». Es lo que las vistas ya piden con «suelto» y «puente» (08).

*Fuentes:* [Quote Investigator, 09-06-2025](https://quoteinvestigator.com/2025/06/09/pick-daisies/), [Wikipedia, «Moments (poem)»](https://en.wikipedia.org/wiki/Moments_(poem)), [Iván Almeida, Borges Center (Universidad de Pittsburgh)](https://pre.borges.pitt.edu/sites/default/files/1013.pdf), [La Prensa, 09-10-2026](https://www.laprensani.com/2026/10/09/opinion/3797014-poemas-falsos-borges-garcia-marquez), [web oficial de *Perfect Days*](https://www.perfectdays-movie.jp/en/collection); la traducción, en la [Biblioteca Virtual Miguel de Cervantes (Leah Leone)](https://www.cervantesvirtual.com/nd/ark:/59851/bmcj6826) y en [VQR](https://www.vqronline.org/node/6638).

### 2.5 Un tema de estudio: las Cortes de Cádiz y la Constitución de 1812

**El comienzo.** Un estudiante de primero de Historia o de Derecho escribe «Tema 7: las Cortes de Cádiz y la Constitución de 1812» y pega el índice del tema que le dio el profesor. Añade la fecha de su examen, que es suya y no se comprueba.

**El desgranado.** Los epígrafes de su índice son los huecos del proyecto (antecedentes; las Cortes; la Constitución y sus principios; vigencia y legado), y cada uno trae sus hechos de partida con fuente:
- 24 de septiembre de 1810: se abren las Cortes en la Isla de León, hoy San Fernando.
- Febrero de 1811: se trasladan a Cádiz, al oratorio de San Felipe Neri.
- 19 de marzo de 1812: se promulga la Constitución, «la Pepa» por el día de San José.
- 4 de mayo de 1814: Fernando VII la anula con el decreto firmado en Valencia.
- 1 de enero de 1820: se pronuncia Riego, y la Constitución vuelve en el Trienio Liberal (1820-1823).
- 1836: vuelve por tercera vez, hasta la Constitución de 1837.

Lo dicho, que en estudio es contenido y no paja: el *Discurso preliminar* de Argüelles, o el Manifiesto de los Persas, con el que los diputados absolutistas pidieron al rey en 1814 volver atrás. Y la cifra a tamaño de cartel, calculada en código con sus propias fechas: **unos seis años en vigor, en tres veces**.

**Las opciones.**
1. **Llena «antecedentes».** Es el epígrafe vacío: 1808, la guerra y las juntas. Investigar: unos 0,02 USD (estimación).
2. **Ordénalo en el tiempo.** Tiempo con las tres vigencias y su examen como último punto, en verde. Sin IA.
3. **Por qué cae en 1814.** Causa y efecto: la vuelta del rey, el Manifiesto de los Persas, el decreto de Valencia. El motor propone las flechas con fuente; las suyas van en verde.
4. **Ponte a prueba.** Preguntas sacadas de sus propios hechos, sin IA: qué fecha va con qué, qué causó qué, quién dijo qué (M4 de 06).

**Lo que construye: sus apuntes.** Los epígrafes son los apartados y los escribe él, apoyándose en sus hechos. La guarda le avisa si una fecha o una cifra no está en los hechos que cita: si escribe que se promulgó en 1810 y lo apoya en el hecho de la promulgación, salta. En estudio, las fechas cuentan como cifras (hoy la guarda se salta los años entre 1900 y 2100; el cambio está en el contrato).

**Lo que se representa.** Tiempo, con las tres vigencias como tres tramos y los huecos entre ellas a la vista. Mapa, con el fondo que pide el asunto: la bahía de Cádiz (la Isla de León y San Felipe Neri), Valencia y Las Cabezas de San Juan, donde se pronunció Riego. Y Causa y efecto. Lo de «Cafiz» no cambia nada: si era café, el mismo camino acaba en otro mapa (§ 4.8).

**Lo que comparte.** Sus apuntes, con un compañero: el enlace se abre sin cuenta, y el otro puede seguirlos o copiarlos para hacer los suyos. Si lo monta un profesor, es un tema de clase (M5 de 06): sus alumnos lo abren sin cuenta y sin IA.

**Por qué vuelve.** El examen. Cada día el diario le pone lo que toca repasar, con repetición espaciada a 1, 3, 7, 16 y 35 días, como ya hace la Mesa, y sin IA. Y el epígrafe vacío sigue ahí hasta que lo llene.

*Fuentes:* historia asentada, la de cualquier manual. El motor la enlaza con fuentes primarias: el texto de 1812 está digitalizado en la Biblioteca Virtual Miguel de Cervantes y en la web del Congreso.

### 2.6 Un plan: la Navidad con niños en Madrid

**El comienzo.** Tu ejemplo del mapa de planes de Navidad con niños. Alguien escribe: «Navidad en Madrid con niños, del 20 de diciembre al 6 de enero».

**El desgranado.** Los huecos son los días. Las piezas son planes con fecha, hora, lugar y fuente, cada uno con su estado:
- El alumbrado se enciende cada día a las 18:00, hasta el 6 de enero (Ayuntamiento). *Confirmado.*
- Cortylandia, en El Corte Inglés de Preciados, junto a Sol, hasta el 5 de enero. Que no hay pases el 25 de diciembre ni el 1 de enero lo dice *una fuente*.
- El mercado de Navidad de la Plaza Mayor, hasta el 31 de diciembre (esmadrid.com y Time Out). *Confirmado.*
- El autobús de las luces: del 23 de noviembre al 6 de enero, con salidas de 18:00 a 22:15 cada cuarto de hora (*una fuente*). El nombre y el precio no cuadran entre fuentes (Naviluz o City Tour Navidad; 12 o 16 €): *en disputa*, a la vista, hasta que lo confirme la fuente oficial.
- La Cabalgata de Reyes, el 5 de enero por la tarde. El recorrido lo publica el Ayuntamiento: *pendiente*.

Lo que ya pasó no estorba. Las fuentes no se ponen de acuerdo en si el encendido fue el 21 o el 22 de noviembre; para este plan da igual, y el motor no lo saca.

**Las opciones.**
1. **Repártelo en días.** La lámina de los días, con las piezas a un lado.
2. **Por intereses.** Luces, espectáculos, belenes, mercadillos: el mapa enseña solo lo que les gusta. Es lo que pedías: un mapa de eventos por intereses.
3. **Junta lo que está cerca.** Agrupa lo que se puede hacer andando en una tarde. Sin IA: son distancias.
4. **Confirma lo que falta.** El autobús y la Cabalgata. Unos 0,02 USD (estimación).

**Lo que construye: su plan.** Arrastra las piezas a los días. La guarda de la lámina avisa sin IA: «El 25 no hay pases de Cortylandia», «El 1, tampoco», «El 5 por la tarde es la Cabalgata: el autobús, otro día». Añade piezas suyas, en verde (la merienda, la cena del 24), que no se comprueban.

**Lo que se representa.** El mapa del centro, con cada pieza numerada por su día y el recorrido del autobús. Y la lámina de los días, que es la que se mira cada mañana.

**Lo que comparte.** El plan, con quien venga: un enlace sin cuenta. Cuando se publique el recorrido de la Cabalgata, la pieza se llena y lo ven todos los que lo siguen.

**Por qué vuelve.** Cada día del plan abre con «hoy»: qué toca, a qué hora y dónde. El 6 de enero el proyecto se cierra y pasa al archivo del diario. Un proyecto tiene final, y este lo trae escrito.

*Fuentes:* [esmadrid.com, luces](https://www.esmadrid.com/agenda/navidadmadrid/luces-navidad-madrid), [esmadrid.com, Navidad](https://www.esmadrid.com/navidad-madrid), [Time Out, Cortylandia 2026](https://www.timeout.es/madrid/es/noticias/arranca-cortylandia-2026-el-espectaculo-familiar-que-marca-la-navidad-en-el-centro-de-madrid-fechas-y-horarios-del-plan-imprescindible-con-ninos-111826), [Time Out, luces 2026](https://www.timeout.es/madrid/es/noticias/luces-de-navidad-2026-en-madrid-fechas-horarios-mapa-novedades-y-todo-lo-que-debes-saber-111826), [idealista, Navidad en Madrid 2026](https://www.idealista.com/en/news/lifestyle-in-spain/2026/11/25/873675-christmas-in-madrid-2026-top-events-activities-and-festive-plans) y [idealista, luces 2026](https://www.idealista.com/en/news/lifestyle-in-spain/2026/11/05/872651-christmas-lights-in-madrid-2026-switch-on-highlights-and-more); el mercado, en [esmadrid.com](https://www.esmadrid.com/agenda/mercado-de-navidad-de-la-plaza-mayor) y [Time Out](https://www.timeout.es/madrid/es/noticias/vuelven-las-casetas-de-navidad-a-la-plaza-mayor-el-mercadillo-mas-grande-de-madrid-figuras-para-el-belen-arboles-y-luces-decorativas-en-pleno-centro-111926).

### Los seis, de un vistazo

| Comienzo | Puerta | Lo que construye | Lo que se ve | Por qué vuelve |
|---|---|---|---|---|
| Mensaje de WhatsApp | Separar | La corrección y «El euríbor y tu hipoteca» | Causa y efecto, Tiempo | El BCE decide el 17-12 |
| Pregunta | Desgranar, separando lo que da por hecho | Una respuesta corta, suya | Conexiones entre dos proyectos | El IPC definitivo y la aprobación de la subida |
| Fichaje | Separar | Su once | El campo, Tiempo | La ventana de julio de 2027 |
| Cita y película | Separar la firma, desgranar la película | Su sala | Conexiones, Tiempo | Lo que dejó a medias |
| Tema de estudio | Desgranar | Sus apuntes | Tiempo, Mapa, Causa y efecto | El examen y el repaso |
| Plan | Desgranar | Su plan | Los días, Mapa | Cada día del plan, hasta el 6-01 |

Separar aparece en tres de los seis y en ninguno es el final: en todos se acaba construyendo algo (lectura del equipo). Hasta la obra, cada recorrido gasta de una a cinco llamadas, entre 0,02 y 0,10 USD con Haiku (estimación sobre lo medido).

## 3. El núcleo: las piezas y su porqué

Nueve piezas. En cada una, lo que hace el motor, lo que hace la persona, lo que va sin IA y por qué está. Los costes son por uso; el detalle, en el § 7.

| Pieza | El motor | La persona | ¿IA? |
|---|---|---|---|
| 1. El comienzo | Elige la puerta | Pega, comparte o escribe | No |
| 2. Separar o desgranar | Corrige el texto o lo abre en piezas | Lee y elige | Sí: una llamada con búsqueda |
| 3. Las opciones | Propone de 3 a 5 caminos de ese asunto | Elige uno, o ninguno | No |
| 4. Investigar | Trae hechos nuevos, con fuente | Decide qué y se queda con lo que quiere | Sí: una llamada con búsqueda |
| 5. Relacionar | Propone relaciones con fuente | Dibuja las suyas | Proponer, sí; las suyas, no |
| 6. Construir | Redacta si se lo piden y comprueba siempre | Elige, ordena, escribe, pone los jugadores | Redactar, sí; comprobar, no |
| 7. Representar | Dibuja lo que ya hay | Toca, ordena, llena huecos | No |
| 8. Compartir | Publica y deja seguir | Decide qué sale | No |
| 9. El diario | Le dice qué ha cambiado y qué toca | Vuelve | Solo el día de un pendiente |

### 3.1 El comienzo único

**El motor** recibe lo que sea por una sola puerta (la caja, el Compartir de Android o un Atajo en el iPhone, la extensión o el marcador) y elige separar o desgranar con reglas en código. Guarda la entrada tal cual: el original no se toca nunca. **La persona** pega, comparte o escribe, y puede cambiar de puerta con el interruptor. **Sin IA:** todo. El 07 propone una llamada corta a Haiku para reconocer; no hace falta, porque si las reglas se equivocan la propia llamada de separar o desgranar lo nota y el interruptor está a mano.

**Por qué.** «Partimos de una cosa que puede ser: un link, una idea, un hecho, un partido, un tema, un comentario, una pregunta... lo que sea» (05-12). Una sola puerta es lo que hace intuitiva la web (criterio 1). Seis apps con seis puertas es lo que no ha funcionado (02).

### 3.2 Separar o desgranar

**Separar** ya existe (`motor/separar.js`): copia las afirmaciones literalmente, con su sitio en el texto; les pone uno de los cinco veredictos (*es así, a medias, no es así, sin fuente, dicho*) con las 11 reglas de ERA, y saca el grano (hechos con fuente y estado), lo dicho (con nombre), la paja (con su porqué), el also y cinco hilos. Busca solo en dominios fiables. **Desgranar** es nuevo: la misma llamada con otras instrucciones. Saca los hechos de partida, las voces, las piezas y los huecos que componen la semilla: un once tiene once, un plan tiene días y un tema de examen, epígrafes. Si la semilla es una pregunta, antes separa lo que da por supuesto.

**La persona** lee su propio texto corregido, o elige qué hueco llenar primero.

**Con IA**, y es la operación cara. Para que cueste poco: Haiku 4.5 por defecto, con dos búsquedas básicas; Sonnet 4.6 solo cuando la persona pide «Míralo a fondo»; y caché por entrada, de modo que la cadena que llega a mil personas se separa una vez. Separar cuesta 0,020 USD con Haiku y 0,088 con Sonnet (medido); desgranar, lo mismo (estimación). Es discutible: Haiku acertó todos los veredictos en la prueba del 03-12, pero dejó más hechos con fuentes menores (02). Se decide con el banco antes de abrir.

**Por qué.** «Acuérdate de ERA: separar el grano de la paja» (02-12). Y un partido no se separa: se desgrana (BRIEF).

### 3.3 Las opciones

**El motor** calcula de 3 a 5 caminos a partir de lo que hay en el proyecto. Salen de cinco sitios:
1. los hilos abiertos que dejó la IA al separar, desgranar o investigar;
2. los huecos que ven las vistas (lo que hoy piden con `alPedir`: un hueco en el tiempo, un hecho sin fecha o sin lugar, uno suelto, un eslabón que falta, un puente entre dos grupos);
3. lo que se puede construir con ese tipo de asunto (un once, un plan, unos apuntes, una noticia, una sala);
4. lo que toca seguir o repasar (un pendiente que vence, un hecho que lleva semanas sin mirar);
5. lo que comparte con otros proyectos.

Cada opción lleva un verbo, lo que hace, lo que deja y lo que gasta. **La persona** elige una o ninguna; no elegir no cuesta nada. **Sin IA:** todo, salvo el texto de los hilos, que ya llegó con separar o desgranar.

**Por qué.** «Da opciones» (05-12), con tus ejemplos: «un partido → alineaciones, estadísticas, lo que dicen…; una cita → quién la dijo de verdad, el contexto, ideas cercanas…». Las preguntas sugeridas de un chat no dejan nada; estas dejan una vista, una pieza o una fecha (§ 4.2).

### 3.4 Investigar

**El motor** parte de un hilo, un hueco, un hecho o una pregunta de la persona. Primero mira lo que el proyecto ya sabe; si está, no gasta. Si no, hace una llamada con búsqueda que trae hechos nuevos, atómicos y con fuente, enganchados al de partida con relaciones (tipo, porqué y fuente), además de voces e hilos nuevos. La memoria (`motor/memoria.js`, ya hecha) los incorpora: lo repetido se junta, el dato nuevo supera al viejo y lo que choca queda en disputa. **La persona** elige qué investigar y se queda con lo que quiere; lo descartado no se borra, se aparta.

**Con IA:** unos 0,02 USD con Haiku o 0,07 con Sonnet (estimación), más unos 0,003 si la memoria duda y hay que arbitrar.

**Por qué.** «De construir tu noticia, de relacionar un hecho, de investigarlo» (02-12).

### 3.5 Relacionar

**El motor** propone relaciones entre hechos que ya están en el proyecto (`relacionar.propone`, nuevo: Haiku, sin búsqueda), siempre con fuente, porque coincidir no es causar (regla 4 de ERA). Son seis tipos: explica, consecuencia, contradice, amplía, ejemplo y actualiza. Entre proyectos, el motor reconoce el mismo hecho por su huella. **La persona** dibuja las suyas desde el asa, en las vistas, y las quita con deshacer (`relacionar.tuya` y `relacionar.quita`, ya hechas). Las suyas van en verde.

**Sin IA:** las de la persona, todas. Proponer cuesta unos 0,011 USD (estimación).

**Por qué.** «Que te permita relacionar, crecer y comprender a tu modo» (criterio 3).

### 3.6 Construir

La obra tiene dos formas:
- **El relato**: tu noticia, tus apuntes o tu sala. Son apartados con párrafos, y cada párrafo cita sus hechos. La IA puede redactar un borrador solo con los hechos que la persona elige (unos 0,03 USD, estimación), o escribe ella. Antes de enseñarse o publicarse pasa la guarda que ya está hecha (`componer.comprueba`): cada párrafo cita hechos elegidos y vivos, toda cifra está en un hecho citado, lo dicho va atribuido y lo que está en disputa se cuenta como abierto. Y avisa si quedan preguntas sin respuesta que habría que mencionar.
- **La lámina**: tu once (el campo), tu plan o tu viaje (los días) y tu mapa. Son piezas que pone la persona sobre un fondo que depende del asunto. La IA no la hace nunca. Tiene su propia guarda (`compruebaLamina`, nueva y sin IA): cada pieza que habla del mundo se apoya en un hecho vivo; lo que cambia (plantillas, horarios, precios) necesita un hecho de menos de 30 días; y avisa de los choques (dos cosas a la misma hora, un día sin pases).

**La persona** elige, ordena, escribe y pone los jugadores. **Sin IA:** las dos guardas y la lámina entera; solo el borrador del relato gasta, y solo si se pide.

**Por qué.** «El usuario tiene que poner a los jugadores y tú tienes que darle herramientas que le enganchen» (01-12). La comprobación pasa de ser el producto a ser la garantía de lo que construyes (§ 4.5).

### 3.7 Representar

**El motor** calcula las vistas con funciones puras (`motor/vistas.js`: Tiempo, Conexiones, Causa y efecto y Mapa) y las láminas. `app/vistas/vistas.js` las pinta y deja tocarlas: enfocar un hecho, relacionar dibujando, pedir lo que falta y deshacer. El fondo cambia con el asunto (el campo, la bahía de Cádiz, los días de un plan, las paredes de una sala) y está para trabajar encima, no de adorno. **La persona** toca, acerca, ordena y llena huecos.

**Sin IA:** todo. Cuesta 0.

**Por qué.** «Entonces ahí puedes empezar a representarlo» (02-12): se representa lo que ya está construido. Pedirle a la IA cada gráfico fue el error de los escenarios (02), y los gráficos preestablecidos que no dicen nada están en lo que rechazaste.

### 3.8 Compartir

**El motor** publica cualquier obra con un enlace que se abre sin cuenta (`/n`, que ya existe), hace los carteles en código y ofrece «Síguelo tú»: quien lo recibe se lleva una copia del proyecto, con sus hechos y sus fuentes, y sigue desde ahí. Las notas de la persona no salen si ella no quiere. **La persona** decide qué sale, cuándo y con qué nombre.

**Sin IA:** todo.

**Por qué.** «Da opciones, relaciona, representa, comparte» (05-12). Y cada obra compartida es la publicidad que no pagamos (06).

### 3.9 El diario

**Tu diario** es la portada personal, la pestaña que no cierras. Enseña, por este orden: lo que ha cambiado en lo tuyo (un hecho superado, una disputa nueva, un pendiente que se ha cumplido); lo que tiene fecha esta semana; lo que dejaste a medias; lo que toca repasar; y «Entre tus proyectos», los hechos que comparten dos de ellos. Dentro de cada proyecto, la vista Diario ordena lo suyo por días.

**El motor** lo hace todo en código, salvo una cosa: el día de un hecho pendiente lo comprueba, con una llamada de unos 0,02 USD por hecho que vale para todos los que lo tienen, gracias a la caché. No trae noticias generales: solo lo tuyo, y si no ha pasado nada, lo dice. **La persona** lo abre, repasa y sigue.

**Por qué.** «Quiero que esté aquí mi diario y me quede horas repasándolo y construyendo» (01-12).

### Lo que gasta y lo que no

Gastan seis cosas: separar, desgranar, investigar, proponer relaciones, redactar un borrador y comprobar un pendiente el día de su fecha. Todo lo demás va en código: elegir la puerta, las opciones, las relaciones de la persona, las vistas, las láminas y sus guardas, compartir, seguir, el diario, el repaso y «Ponte a prueba».

## 4. Decisiones

Son las cinco preguntas que te hicimos en `DEFINICION.md` (a–e) y los choques entre entregas de `REVISION-FASE1.md`. Como no han llegado tus correcciones, decidimos nosotros. Cada una lleva su porqué y lo que cambiaría si dices lo contrario.

### 4.1 La unidad: el proyecto

**Decisión.** Lo que construyes se llama **proyecto**. Tus proyectos viven en tu diario.

**Por qué.**
- Es tu palabra del 05-12, en tus criterios: «Que te haga volver y tenerla siempre abierta para construir tus proyectos».
- En tu definición, «tema» es uno de los comienzos («un link, una idea, un hecho, un partido, un tema…»). Si la unidad se llamara igual, tendríamos temas dentro de temas.
- La mayoría de tus casos tienen un final: el viaje, la Navidad, el examen, la alineación del año que viene, tu museo de historia (01). Un proyecto puede llevar fecha, y la fecha da un motivo honrado para volver que no depende de notificaciones.
- Empuja a construir y aleja del verificador (§ 4.5).

**Lo que queda de «tema».** Dentro del estudio, «tema 7» es la palabra natural y se usa. Y de marca (04b) se queda lo que más importa: el verbo «construir».

**Es discutible.** Marca prefiere «tema» y tiene razón en una cosa: «mi proyecto del euríbor» suena raro. Por eso los proyectos se titulan por lo que buscas («El euríbor y tu hipoteca»), y la palabra «proyecto» sale poco en la interfaz: «Llévalo a un proyecto», «Tus proyectos», «Entre tus proyectos». La prueba que propone 04b se hace igual: decir «Abre el proyecto» y «Abre el tema» a las cinco primeras personas de la beta.

**Si dices «tema».** Cambian las palabras de la interfaz y nada más. En el contrato el objeto se llama `Proyecto`, y las funciones que ya existen lo siguen recibiendo en su parámetro `tema`, sin tocarlas.

### 4.2 Qué son exactamente las opciones

**Decisión.** Una opción es un paso con nombre que el motor propone a partir de lo que ya hay en el proyecto. Lleva un verbo, lo que hace, lo que deja y lo que gasta. Se ven de 3 a 5. Salen de una función en código, `opciones(proyecto)`, que mira cinco sitios: los hilos abiertos, los huecos de las vistas, lo que se puede construir con ese asunto, lo que toca seguir o repasar y lo que comparte con otros proyectos (§ 3.3).

Salen en dos tiempos, como propone el 07. Al instante, dos o tres opciones de forma («Pon tu once», «Monta los días»), de una plantilla por tipo de comienzo que se rellena en código con sus propias palabras. Al terminar de separar o desgranar, las de nombre propio, que salen del grano («9 o 80 millones, frente a frente»).

Cinco reglas; las tres últimas son del 07, que las probó con la IA real:
- **Nunca de plantilla.** Cada opción nombra algo de su proyecto (un hecho, un hueco, una fecha). Una prueba automática comprueba que dos proyectos distintos no reciben nunca la misma lista.
- **Toda opción deja algo:** una vista, una pieza, una fecha en el diario, una obra. Si no deja nada, es una pregunta de chat y no entra.
- **Una, al menos, es construir, y una, al menos, no gasta.**
- **No afirman nada: proponen qué mirar.** Ningún dato sale en un botón si no está separado y con fuente. Es el seguro contra lo de Carvajal.
- **La vista y el gasto los pone el código, no la IA.** En la prueba del 07, Haiku llamó «mapa» a cualquier esquema, dio por gratis caminos que necesitaban buscar, y 15 de sus 48 opciones fueron de plantilla aunque lo tenía prohibido.

**Por qué.** «Da opciones», con tus ejemplos: «un partido → alineaciones, estadísticas, lo que dicen…; una cita → quién la dijo de verdad, el contexto, ideas cercanas…» (05-12). Son caminos para elegir, como planteaba la pregunta b), y algo más: cada uno acaba en algo que se queda. Y salen gratis: la IA solo pone el texto de los hilos, que ya llegó con separar o desgranar.

**Si dices que las opciones son otra cosa** (por ejemplo, preguntas libres que la IA escribe cada vez), se añade esa fuente a la misma función y cada vez que se vean costarán una llamada. El contrato no cambia.

### 4.3 El nombre: and also, con ERA como motor

**Decisión.** El producto se sigue llamando **and also**. ERA es el nombre del motor y del método, y se ve: «Separado con ERA», al pie de cada galerada.

**Por qué.**
- Marca (04b) y negocio (03) llegan a lo mismo por caminos distintos.
- «ERA» comparte nombre con al menos tres empresas de IA, con Ediciones Era y con el Espacio Europeo de Investigación; en un buscador no se encuentra (04b). «ERA project» compite además con cientos de programas europeos.
- Con ERA se pierde el *also*, que es una función del producto: lo que también es verdad y no te cuentan, la línea que va debajo de cada galerada. Se pierden también el dominio andalso.news y el logotipo de Dos voces.
- ERA tiene algo que no tiene ningún otro nombre: es tuya, y es la idea de origen («Acuérdate de ERA: separar el grano de la paja», 02-12). Por eso firma el método.

**Si dices ERA.** Que sea «ERA» sola, sin «project». Y antes de abrir la beta: después cuesta enlaces y personas. Habría que buscar dominio y revisar las marcas registradas (04b).

### 4.4 Qué estudiante va primero: el universitario

**Decisión.** Primero, el universitario de letras y de ciencias sociales: Historia, Derecho, Periodismo, Políticas, Filosofía. Después, bachillerato y PAU, entrando por el profesor. Los opositores, el segundo año.

**Por qué.**
- Es mayor de edad: paga él, sin pasar por la familia ni por el centro. En bachillerato hay menores, y negocio pone como norma no venderles nada directamente (03).
- Trabaja con fuentes, que es lo que el motor hace mejor: separar sus apuntes y sus lecturas, comprobar cómo están citados y montar el tema con hechos comprobados (03, tabla de estudiantes).
- Tiene un calendario de pago: los exámenes de enero y febrero y los de mayo y junio, con el pase de exámenes a 9,99 €. Con Haiku el pase deja margen (+2,72 € por estudiante y temporada); con Sonnet para todo lo perdería (03).
- Encaja con el piloto con profesores universitarios de febrero a mayo de 2027 y con el tema de clase (M5 de 06).
- Los opositores son quienes más pagan, pero su materia es la ley vigente: un error ahí es más grave, el temario es largo y se llega por las academias. Va mejor cuando el motor tenga un año de rodaje.

**Es discutible.** El bachillerato es más grande y encaja mejor con la historia «como un museo». Y en la universidad está el rival más fuerte, NotebookLM, con un año de Google AI Plus regalado a los universitarios (03). Entramos por lo que NotebookLM no hace: no da por buenas tus fuentes.

**Si dices bachillerato.** Lo primero sería el profesor y el tema de clase, no la cuenta del alumno; el ejemplo de Cádiz vale tal cual para Historia de España de 2.º; y el pase de exámenes lo pagaría la familia, así que el precio se revisa.

### 4.5 Comprobar frente a construir

**Decisión.** Separar es una de las dos puertas, no el producto. Tres reglas lo aseguran:
1. La primera pantalla dice «lo que sea», no «comprueba».
2. La acción principal de la galerada es «Llévalo a un proyecto». Compartir la corrección es una opción más.
3. La comprobación pasa a ser la guarda de lo que construyes: de tu noticia (`componer.comprueba`), de tu once y de tu plan (`compruebaLamina`). No es el final del recorrido; es lo que hace fiable lo que montas.

Y en estudio, lo *dicho* no es paja: es contenido.

**Por qué.** Solo 2 de tus 10 deseos empiezan en una noticia; los demás son construir, relacionar y soñar (01). Negocio pone la puerta de uso en lo que llega por WhatsApp (03), y eso se respeta: es la puerta más concurrida, y por eso la galerada tiene que llevar a construir.

**Cómo lo sabremos.** Midiendo qué parte de las separaciones acaba dentro de un proyecto. Si en la beta se queda por debajo de un tercio, el producto se está convirtiendo en un verificador y hay que cambiar la galerada (el umbral es lectura del equipo).

**Si dices que comprobar es el centro.** Cambian la portada y el orden de construcción (la galerada y compartirla irían primero). El contrato no cambia.

### 4.6 La noticia del día

**Decisión.** Se pausa ya, y los créditos que gasta van a las personas. Vuelve en la etapa de difusión, como M3 de 06: con su control (al menos tres dominios fiables), siete días en seco antes de publicar nada y «Síguelo tú». No será la portada; como mucho, una línea pequeña para quien llega sin nada que pegar.

**Por qué.** Hoy gasta entre 0,10 y 0,20 USD al día y unos 120 créditos de Tavily al mes, el 12 % del plan gratuito, y ninguna página publicada la pide (02). Tal como está, no pasaría el control de M3 (06). Así se juntan la auditoría, que proponía pausarla, y marketing, que quiere usarla para publicar sola.

**Cómo.** Lo haces tú: `POST /cfg {"hilo": false}` con el código maestro, que no pasa por nosotros.

**Después.** El mismo cron puede servir para otra cosa: comprobar los hechos pendientes el día de su fecha, una sola vez para todos los que los tienen (§ 3.9).

**Si dices que siga.** No tiene sentido que siga sin verse. Habría que ponerla en esa línea pequeña de la portada y aceptar el gasto.

### 4.7 La publicidad: no

**Decisión.** Sin publicidad.

**Por qué, con números (03).** Con 1.000 personas activas al mes, unas 10 páginas por persona y entre 3 y 9 € por cada mil impresiones, la publicidad da entre 30 y 90 € al mes. Eso mismo lo dejan entre 20 y 50 personas de pago, a 1,75 € de margen al mes cada una. Y cuesta mucho más de lo que da:
- **la neutralidad:** un banco anunciándose junto a un proyecto sobre el euríbor;
- **la privacidad:** cookies de terceros y aviso de consentimiento (art. 22.2 de la LSSI);
- **la marca:** una revista como la que queremos ser no lleva banners;
- **la velocidad:** los anuncios hacen lenta la página, y en el móvil se nota.

Tu «estoy abierto a todo para que por lo menos se mantenga sola» se cumple mejor con lo que propone negocio: Plus a 4,99 € al mes o 39 € al año, el pase de exámenes a 9,99 € y el socio fundador a 29 €. El equilibrio llega hacia el mes 12, con 3.000 personas activas y 200 de pago (03).

**Si insistes.** Solo un patrocinio de una fundación cultural o educativa, marcado como tal, sin cookies y sin voz en los contenidos, y no antes de 3.000 personas activas.

### 4.8 «Cafiz»

**Decisión.** No hace falta saber si era café o Cádiz: los dos acaban en un mapa. El café, en el de dónde se cultiva y por dónde viaja; Cádiz, en el de la bahía en 1812. El ejemplo de estudio usa Cádiz (§ 2.5). Si era café, el recorrido es el mismo con otro fondo.

## 5. Por qué no es un chat

«No es lo que haces con un chat solo: para eso, ChatGPT» (05-12). La comparación tiene que ser honrada, porque los tres que siguen lo hacen bien. Les damos el mismo comienzo, el mensaje del euríbor del § 2.1.

**ChatGPT**, con búsqueda, lo más probable es que acierte: te dirá que el euríbor está por el 3,3 % y no en el 4 %, que 300 € al mes es exagerado y que lo de los bancos es una opinión. Lo explica mejor que nadie y puedes seguir preguntando. Lo que queda es un párrafo en una conversación. Tiene proyectos, memoria y un resumen por la mañana de lo que has hablado con él (Pulse, desde septiembre de 2025), pero ninguna de esas cosas guarda el 3,314 % como un hecho con fuente y estado, ni sabe que el 17 de diciembre deja de valer la previsión del BCE. Y si le pides tu once, te lo hace él, con lo que recuerda: es el mismo error que cometió nuestro prototipo con Carvajal.

**Perplexity** responde rápido y con las fuentes numeradas. Es el mejor de los tres para una pregunta suelta. Pero cita su respuesta, no comprueba la frase concreta que te llegó, y mezcla hecho y opinión en el resumen (03). Lo que queda es un hilo con enlaces; lo puedes guardar en un espacio, pero no crece solo ni te avisa de nada.

**NotebookLM** es el rival de verdad en el estudio: con tus apuntes hace resúmenes, mapas mentales, tarjetas, test y resúmenes en audio, y es gratis, con un año de Google AI Plus para los universitarios (03). Pero da por buenas tus fuentes: si el mensaje del grupo dice 4 %, estudia el 4 % contigo. No separa hecho de opinión, y lo que genera no se entera cuando el mundo cambia.

| Con el mismo comienzo | ChatGPT | Perplexity | NotebookLM | and also |
|---|---|---|---|---|
| Qué hace con el mensaje | Lo comenta, bien | Responde con fuentes | Lo toma como fuente | Corrige tu texto frase a frase |
| Qué queda al día siguiente | Una conversación | Un hilo con enlaces | Un cuaderno | Un proyecto: hechos con estado, tus relaciones, tu obra |
| Sabe cuándo deja de ser verdad | No | No | No | Sí: pendientes con fecha y hechos superados |
| Se distingue lo tuyo de lo suyo | No | No | En parte (fuentes y notas) | Sí: lo tuyo va en verde |
| Construir | Te lo da hecho | Te da una respuesta | Genera material de estudio | Pones tú los jugadores y el motor comprueba |
| Compartir | Un enlace a la charla | Un enlace a la respuesta | El cuaderno | Una obra que el otro puede seguir |
| Lo que cuesta volver | Cada vuelta, lo mismo | Cada vuelta, lo mismo | Cada vuelta, lo mismo | Lo caro se paga una vez; volver es gratis |

**Dónde nos ganan.** ChatGPT conversa mejor y sirve para casi todo. Perplexity es más rápido para una duda. NotebookLM es mejor con documentos largos tuyos y tiene detrás a Google. No competimos en eso.

**La prueba del día siguiente** (del 07, y la adoptamos como regla de producto): cierra la pestaña y vuelve dentro de una semana. En un chat queda una conversación. En and also queda un proyecto, con lo que ha cambiado mientras no estabas. Si una función no deja nada al día siguiente, no es nuestra.

**El riesgo.** La ventaja es de tiempo, no una muralla: cada pieza existe por separado y un grande las puede juntar (03). Lo que se defiende solo es lo que se acumula: los proyectos de cada persona, la memoria de hechos y una marca en la que se confía.

## 6. Cómo se cumplen los 17 criterios

Los criterios son los tuyos del 05-12 (BRIEF). La tercera columna es la prueba con la que se comprobará cada uno; ninguna está hecha todavía.

| # | Criterio | Cómo se cumple | Con qué prueba |
|---|---|---|---|
| 1 | Web intuitiva y que enganche | Una sola caja; lo siguiente lo propone and also; la galerada se entiende sin instrucciones | Cinco minutos con cinco personas que no la conocen, en el móvil y sin ayuda: ¿llegan a la galerada, eligen una opción y lo llevan a un proyecto? |
| 2 | Que te haga volver y tenerla siempre abierta | El diario con lo que cambia en lo tuyo; pendientes con fecha; proyectos con final | En la beta, cuántas personas vuelven al día siguiente sin aviso y cuántos proyectos tienen algún pendiente |
| 3 | Relacionar, crecer y comprender a tu modo | Relaciones propias, en verde, entre hechos y entre proyectos; la memoria junta lo repetido; se investiga desde cualquier hueco | Relaciones de la persona por proyecto, y proyectos con más de una entrada al cabo de una semana |
| 4 | Flexible | Cualquier comienzo, dos puertas, obras de dos formas (relato y lámina), un fondo para cada asunto | Los seis comienzos del § 2 por el banco de pruebas: cada uno tiene que acabar en opciones propias y en una obra posible |
| 5 | Disruptiva a modo gráfico | La galerada con las marcas del corrector, la cifra como cartel, la sala oscura, las láminas que cambian con el asunto, las dos manos | Un prototipo que se toca en el móvil, no capturas, valorado por ti; y en la prueba del 1, si alguien dice «esto no lo había visto» |
| 6 | Que no haya nada parecido | Nadie junta separar con método, hechos que caducan, construir con guarda y compartir para seguir (§ 5 y 03) | Repetir el § 5 con cinco comienzos reales en ChatGPT, Perplexity y NotebookLM, y guardar las respuestas |
| 7 | Original | El corrector sobre tu texto, el also, las dos manos, la lámina con guarda | Que dos personas de fuera lo describan sin compararlo con un chat |
| 8 | Escalable | Lo caro se paga una vez (caché por entrada, pendientes compartidos); lo demás va en código; el motor, en el servidor | Coste por persona activa, medido con el banco: hoy, 1,15 USD al mes con Haiku 4.5 y el perfil de 03 (§ 7.3); el objetivo, bajar de 0,50 USD con caché y dos búsquedas básicas (escenario B de 02) |
| 9 | Monetizable | Plus, pase de exámenes y socio fundador; sin publicidad (§ 4.7) | 20 socios fundadores en la preventa y el primer pase vendido en la temporada de mayo de 2027 |
| 10 | Que no requiera mantenimiento | Una app en vez de seis; vistas y guardas sin IA; cupos por operación; parte de salud diario; nada se publica solo sin control | Un mes de beta sin tocar el código por una avería; el parte de salud avisa antes que una persona |
| 11 | Poca inversión | 0 € fuera de los 100 USD de AWS; Haiku por defecto; Tavily gratis; Cloudflare gratis hasta unas 100 personas (02) | Gasto real cada semana, en la consola de AWS y en el contador; la beta se dimensiona con eso (§ 7) |
| 12 | Que no parezca «made with Claude» | Sin tarjetas con iconos, sin degradados, sin textos de folleto; tipografía y oficio de revista (04) | La lista de rasgos de 04 contra cada pantalla, y una prueba ciega: ¿alguien de fuera dice «esto está hecho con IA»? |
| 13 | Imagen de marca real | Un nombre con función (el also), el logotipo de Dos voces, el aspecto «Corregida y aumentada», voz propia (04 y 04b) | Un cartel compartido sin logotipo: ¿se sabe de dónde sale? |
| 14 | Que parezca muy profesional | Ninguna incongruencia entre los datos de una pantalla (la nota sale del estado de los hechos), fuente primaria, espacio duro entre cifra y unidad, fecha en todo lo que cambia | Pruebas automáticas sobre cada galerada del banco: cero contradicciones entre la nota y el grano |
| 15 | Que pueda luchar por un hueco desde el principio | Una puerta muy concurrida (lo que llega por WhatsApp), un público que paga con calendario (universitarios) y el hueco que dejan los verificadores: lo que llega hoy y nadie ha mirado (03) | Las hipótesis de 03 (H1 a H7), con sus umbrales, durante la beta |
| 16 | Que autogestione su marketing gratis | Cada obra compartida lleva «Síguelo tú»; la galerada, el once y el plan son carteles; tema de clase; guías (M1 a M8 de 06) | Qué parte de las altas llega por un enlace compartido |
| 17 | Que tenga un plan de negocio | 03: precios, costes medidos, equilibrio hacia el mes 12 con 3.000 personas activas y 200 de pago | Revisión al cierre de cada temporada de exámenes, lo real frente a lo previsto |

### Dónde vamos flojos

- **El 5, lo gráfico.** Hoy hay capturas fijas. El «se va montando», el campo y los días no existen, y el mapa es una retícula con tres puntos (`REVISION-FASE1.md`). Es lo que más falta y no se arregla escribiendo: hace falta el prototipo que se toca.
- **El 11 y el 8, el dinero.** Con la política de gasto de hoy, el plan gratuito de Tavily da para unas 500 separaciones al mes con dos búsquedas básicas: una beta de 10 a 15 personas habituales (estimación sobre el perfil de 03). Pasar de ahí obliga a pagar la búsqueda (§ 9).
- **El 6 y el 15, la ventaja.** Es de tiempo. Si en un año alguien grande junta las piezas, nos queda lo acumulado y la marca.
- **El 10, el mantenimiento.** Hoy hay seis apps, un cron, cupos escritos en el código y ninguna alerta (02). Hasta el paso 9 del § 7, alguien tiene que mirar cada día.
- **El 9, el cobro.** 200 personas de pago en el mes 12 es una hipótesis. En España paga por noticias en internet en torno al 9 % (03).
- **El 1, desgranar.** No está construido ni probado: media puerta es todavía papel.

## 7. Qué hay hoy y qué hay que construir

### 7.1 Lo que se conserva

- **El motor M1:** `motor/separar.js` y `motor/memoria.js`, con su banco de pruebas (`herramientas/banco/`) y sus informes (`docs/banco/`). Son la base de separar y de la memoria de cada proyecto.
- **Lo construido para el núcleo:** `motor/vistas.js`, `motor/componer.js` y `motor/relacionar.js`; las vistas interactivas de `app/vistas/vistas.js`, que pasan 116 de 116 pruebas; y el proyecto de ejemplo, `app/datos/ejemplo-euribor.json`.
- **El intermediario** (`proxy/worker.js`): Bedrock con Sonnet 4.6 y Haiku 4.5, la búsqueda en Tavily, las cuentas, los cupos, el contador de gasto, `/lee`, `/n` para publicar, `/temas` con su sincronización por `mod` y `/bolsillo`.
- **La captura:** la extensión, el marcador, el Compartir de Android y `mesa/guardar/`.
- **El aspecto:** Edición v2 (`andalso.css`) como suelo, «Corregida y aumentada» (04) y el logotipo de Dos voces.
- **Tres ideas de las apps que se van:** el modo estudio y el repaso con repetición espaciada de la Mesa; la pregunta «¿y esto a mí qué me hace?» de Claro, que pasa a ser una opción; y los fondos de los escenarios (campo, mapa, plan, museo), que pasan a ser láminas.

### 7.2 Lo que se retira

| Qué | Dónde | Por qué se va | Lo que gasta por uso |
|---|---|---|---|
| Escenarios (hoy, la portada) | `mesa/escenario/` | Cada pantalla pide sus propios datos a la IA: caro, y el resultado es plano | 0,15–0,20 USD por pregunta (dos llamadas a Sonnet con tres búsquedas cada una) |
| ERA | `/?app=1` (`app.js` y `motor.js`) | Con cuenta da error 400; su idea vive en el motor | No funciona con cuenta |
| Mesa | `mesa/index.html` | 401 KB y 3.977 líneas en un archivo; no se puede mantener | 0,06–0,08 USD por pregunta |
| Separa | `mesa/separa/` | Con cuenta da error 400; el motor pasa al servidor y a la app nueva | 0,088 USD por separación (Sonnet) |
| Claro | `mesa/claro/` | Una sola pregunta no es una app; pasa a ser una opción | Unos 0,04 USD por pregunta |
| Vivo | `mesa/vivo/` | Prototipo fijo, y con datos caducados (Carvajal) | Una llamada a Sonnet con búsqueda por pregunta (sin medir) |

Además salen de la web publicada `mesa/v3.html`, `mesa/v4.html` y las 15 maquetas de `mesa/diseno/` (pueden quedarse en `docs/` o en una rama), y se pausa el cron de la noticia del día (§ 4.6).

Nada se borra hasta que la app nueva haga lo mismo. Los temas que ya tiene la gente, de la Mesa y de los escenarios, se convierten en proyectos. Lo que cada persona montó entra como suyo, en verde: como hecho suyo si tiene fuente y como nota si no, porque el motor no lo comprobó (`05-CONTRATO.md`, § 7).

### 7.3 Lo nuevo, en el orden de la fase 3

| Paso | Qué | Lo que ya existe y se usa | Coste de IA por uso |
|---|---|---|---|
| 1 | **El motor en el servidor.** `empezar` (elige la puerta), separar y desgranar, `opciones` y la memoria por proyecto, con `corto`, cifra, fecha, lugar y huella en cada hecho; caché por entrada. Los proyectos y la memoria, en D1, la base de datos gratuita de Cloudflare: KV, en su plan gratuito, solo admite 1.000 escrituras al día y cada guardado es una (07, n.º 40). Arregla el error 400 de las cuentas | `separar.js`, `memoria.js`, el intermediario | Separar: 0,020 USD con Haiku o 0,088 con Sonnet (medido). Desgranar: lo mismo (estimación). Puerta y opciones: 0. Arbitraje de la memoria: unos 0,003. Una entrada ya separada: 0 |
| 2 | **La app con una sola puerta:** la caja, la galerada o el desgranado, las opciones, el proyecto y tu diario | Edición v2 y «Corregida y aumentada» | 0 |
| 3 | **Investigar** y `relacionar.propone` | La memoria | Investigar: unos 0,02 USD con Haiku o 0,07 con Sonnet. Proponer relaciones: unos 0,011 (estimación) |
| 4 | **Las vistas dentro del proyecto:** `alPedir` lleva a investigar, `alRelacionar` a `relacionar.tuya` y `alQuitar` a `relacionar.quita` | Las dos `vistas.js` | 0 |
| 5 | **Construir:** el relato (tu noticia, tus apuntes, tu sala), con borrador y `comprueba`; la lámina (campo y días), con `compruebaLamina` | `componer.comprueba` | Borrador: unos 0,03 USD (estimación). Guardas: 0. «Comprueba a los once»: unos 0,02 |
| 6 | **Compartir:** cualquier obra en `/n`, «Síguelo tú» y los carteles | `/n` | 0 |
| 7 | **Estudiar:** modo estudio, repaso y «Ponte a prueba» | El repaso de la Mesa | 0 |
| 8 | **Volver:** los pendientes que vencen, lo nuevo de lo tuyo y «Entre tus proyectos» | La huella de la memoria | Unos 0,02 USD por pendiente y día, una vez para todos los que lo tienen |
| 9 | **Que funcione solo:** cupos por operación, parte de salud diario y pruebas | El contador | 0 |

Con los pasos 1 y 2 ya puedes probar la puerta con tus propios comienzos. Con el 5 hay obra, que es lo que más echabas en falta. El 7 tiene que estar antes de los exámenes de mayo de 2027. Y el parte de salud del paso 9 se adelanta si la beta abre antes.

**Lo que cuesta una persona.** Con el perfil habitual de 03 (30 separaciones, 15 investigaciones y 4 noticias al mes): 1,15 USD al mes con Haiku 4.5, que es lo que hay hoy; entre 0,84 y 1,41 USD con la pila que propone negocio (Haiku 5.5 en la API de Anthropic, búsqueda de pago y caché), que necesita gasto. Los 90 USD útiles de AWS dan, con Haiku 4.5, para unos 78 meses-persona: por ejemplo, 15 personas durante 5 meses. Antes se acaba Tavily. Hoy, con tres búsquedas por separación, casi todas avanzadas, y unos 120 créditos al mes para el hilo, sus 1.000 créditos gratis dan para unas 190 separaciones (03). Con dos búsquedas básicas (paso 1) y el hilo en pausa (§ 4.6) son unas 500, y la beta sin gasto se queda en 10–15 personas habituales.

## 8. Lo que no hacemos

- **Un chat como pantalla principal.** La caja no es un chat: lo que escribes se convierte en un proyecto, no en una conversación.
- **Un verificador.** Separar es una puerta. Para desmentidos de bulos ya están Maldita y Newtral, a quienes enlazamos cuando tienen uno (03).
- **Noticias generales en la portada.** Tu diario es solo lo tuyo; si no ha pasado nada, lo dice.
- **Gráficos que dibuja la IA.** Las vistas salen de lo construido, en código.
- **Datos que cambian sin fecha ni búsqueda reciente:** plantillas, horarios, precios, carteleras (`docs/METODOLOGIA.md`).
- **Ni fotos de personas ni nombres de personas privadas.**
- **Tomar partido.** Lo dicho lleva nombre; and also no opina de política.
- **Publicidad, venta de datos y cookies de terceros** (§ 4.7).
- **Comentarios públicos en los hechos.** Moderar es mantenimiento puro y atrae el ruido (07, n.º 28).
- **Un bot de WhatsApp.** Meta no admite bots de IA de uso general en la API de WhatsApp Business desde el 15-01-2026 (07, n.º 24). Se comparte de WhatsApp a and also, no al revés.
- **Engaños para que vuelvas:** ni rachas que castigan, ni avisos de «te lo estás perdiendo». Se vuelve porque algo tuyo tiene fecha o está a medias.
- **Ni cuentas de menores ni venta directa en bachillerato.** Ahí se entra por el profesor (03).
- **Una app nativa, por ahora.** Para la beta bastan la web, el Compartir de Android y, en el iPhone, un Atajo de Apple, porque Safari no deja que una web aparezca en su menú de compartir (07, n.º 20).
- **Imágenes o vídeos hechos con IA.**
- **El periódico compuesto con lo que hace la gente**, hasta revisar los derechos de los editores de prensa en España.
- **Gastar fuera de los créditos de AWS sin tu «sí».**

## 9. Lo que tienes que decidir o probar tú

1. **Las palabras: «proyecto» y «and also», con ERA como motor** (§ 4.1 y § 4.3). Si cambias alguna, mejor antes de abrir la beta.
2. **El primer público de pago: el universitario** (§ 4.4). Si prefieres el bachillerato, se entra por los profesores y cambia el precio.
3. **Pausar la noticia del día.** Es un comando con tu código maestro: `POST /cfg {"hilo": false}` (§ 4.6).
4. **El primer gasto.** Con 0 € la beta se queda en 10–15 personas, por la búsqueda. Para pasar de ahí hay que pagar la búsqueda, y conviene la pila de negocio: 50 USD de primera recarga en Anthropic (03). Dinos a partir de cuántas personas das el «sí».
5. **Probar la puerta en tu móvil.** Cuando estén los pasos 1 y 2, prueba tres comienzos tuyos: algo que te llegue, una pregunta y un partido. Si la galerada y las opciones no te enganchan, se cambian antes de seguir.

## Lo que falta integrar del 07

A las 13:28 UTC, el 07 (`07-FUNCIONALIDADES-Y-ROADMAP.md`) tiene hechos su § 1 (el núcleo), su § 2 (las opciones para 13 tipos de comienzo, con una prueba con la IA real) y su § 3 (40 funcionalidades, cada una con su plazo: 14 ahora, 11 a tres meses, 7 a seis, 4 a doce o más y 4 nunca). Le faltan el § 4 (las cinco ideas y dos maquetas), el § 5 (la hoja de ruta), el § 6, «Dónde discrepo», «Si contestas distinto» y el anexo A.

**Ya está integrado aquí:**
- separar la premisa de una pregunta, no la pregunta (§ 2.2);
- la prueba del día siguiente (§ 5);
- las opciones en dos tiempos y sus reglas: una al menos de construir, una al menos gratis, sin afirmar nada y con la vista y el gasto puestos por el código (§ 4.2);
- los hechos con fecha futura como citas, con el nombre que les pone el 07, «Fechas que esperan», y lo superado tachado y apuntando a lo nuevo (§ 3.9 y el contrato);
- lo de su § 3 que ya coincidía: el diario con lo que dejaste a medias, «Ponte a prueba», la corrección, «Síguelo tú», tu vista como imagen, la memoria común (aquí, la caché por entrada), los cupos con el parte de salud y el socio fundador;
- sus cuatro «nunca» (rachas, bot de WhatsApp, comentarios públicos y publicidad), en el § 8;
- dos datos que aquí faltaban: KV gratis solo admite 1.000 escrituras al día, así que los proyectos van a D1 desde el paso 1 (§ 7.3); y el iPhone no deja que una web salga en su menú de compartir, así que hace falta un Atajo (§ 3.1 y § 8), que tiene que publicar alguien con cuenta de Apple: el 07 propone que seas tú;
- y una cifra que parecía no cuadrar: las 190 separaciones al mes que da Tavily gratis, según 03 y el 07, son las de hoy; las 500 de aquí cuentan con el motor nuevo (§ 7.3).

**Lo que hay que cerrar cuando el 07 termine:**
1. **Reconocer el comienzo.** Su § 1 propone una llamada corta a Haiku; aquí se hace en código (§ 3.1). Su propio § 2 admite rellenar la plantilla sin IA, así que no parece un choque.
2. **El orden de las vistas nuevas.** Su § 3 pone ahora una pizarra mínima, Campo a tres meses, y Días y la Sala a seis. Aquí Campo, Días y la Sala van en el paso 5, porque sin ellos tres de tus seis comienzos (el fichaje, la película y el plan) se quedan en una lista. Su pizarra mínima es casi la vista de Conexiones, que ya deja relacionar dibujando (paso 4); comprobar una flecha sería `relacionar.propone` sobre esos dos hechos, unos 0,011 USD, y el resto llega con su § 4. Frente a frente y Ordena tú (sus n.º 9 y 10) van con el estudio, en el paso 7, sin tocar el contrato: la primera es una vista más con la misma interfaz, y la segunda, la línea del tiempo como ejercicio. Es discutible: retrasar Campo, Días y la Sala acorta la versión 1.
3. **Un dato que no cuadra.** Su ejemplo de Navidad dice que a 5 de diciembre no encontró las fechas de Cortylandia; nosotros las encontramos en [esmadrid.com](https://www.esmadrid.com/navidad-madrid) (hasta el 5 de enero) y en [Time Out](https://www.timeout.es/madrid/es/noticias/arranca-cortylandia-2026-el-espectaculo-familiar-que-marca-la-navidad-en-el-centro-de-madrid-fechas-y-horarios-del-plan-imprescindible-con-ninos-111826) (sin pases el 25 de diciembre ni el 1 de enero). Hay que unificarlo antes de enseñar los dos documentos juntos. Y su ejemplo trae una pieza buena que aquí falta: el [mercado de Navidad de la Plaza Mayor](https://www.esmadrid.com/agenda/mercado-de-navidad-de-la-plaza-mayor), hasta el 31 de diciembre.
4. **«Esto separado» y «La separación del día»** (sus n.º 16 y 17). Una página pública por cada bulo y una separación diaria de lo que más llega harían de and also un verificador, que es justo lo que evita el § 4.5; y elegir cada día qué se separa es una decisión editorial que pone a prueba la neutralidad. Aquí se publica la obra de alguien, con su «Síguelo tú» (paso 6), y la noticia del día vuelve como dice el § 4.6. En lo principal coincidimos: pausarla ya y no publicar nada con menos de tres fuentes fiables. Es discutible: su página por bulo es el camino más corto para que te encuentren en Google.
5. **El correo del domingo** (su n.º 5). No choca con el § 8: solo llega si algo tuyo ha cambiado o tiene fecha esa semana, y lo activas tú. Entra en el paso 8 cuando finanzas dé por bueno un proveedor de correo con plan gratuito.
6. **La hoja de ruta.** Su § 5 tiene que casar con el orden del § 7.3. Si ordena distinto, el criterio aquí es: primero la puerta, después construir y después compartir.
7. **Sus discrepancias** («Dónde discrepo» y «Si contestas distinto»): cuando lleguen, entran en el § 4 como líneas de «es discutible», y en el § 9 si alguna te toca decidirla a ti.
