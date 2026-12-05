# Banco de SEPARAR · 2026-12-03 · claude-sonnet-5-5 · hasta 3 búsquedas

Banco de pruebas de SEPARAR (M1, docs/MOTOR. 13 entradas; todas vigentes. Ver `herramientas/banco/separar.json`.

| Medida | Resultado |
|---|---|
| Entradas separadas | 13 de 13 |
| Afirmaciones marcadas que encuentra | 26 de 27 (96 %) |
| Veredicto aceptable | 24 de 26 encontradas (92 %) |
| **Errores graves** (dice «es así» de algo falso o al revés) | **0** |
| Trozos copiados literalmente del original | 88 % |
| Veredictos comprobados con fuente | 100 % |
| Hechos (grano) confirmados (oficial o 2 de referencia) | 10 de 39 (26 %) · con solo fuentes menores: 17 |
| Memoria: lo mismo en varias entradas, un solo hecho | euribor: 1 hecho(s), visto en 4 |
| **Estabilidad** (2 pasadas): mismo veredicto en todas | 21 de 26 (81 %) · aceptable en todas: 22 de 27 |
| Tiempo por entrada (mediana · máximo) | 25.1 s · 34.6 s |
| Búsquedas | 35 en total |
| Llamadas a la IA · coste | 29 · 2.170 USD |

## Entrada a entrada

### euribor-whatsapp (un grupo de WhatsApp)
> ⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros al mes. Los bancos se están forrando a nuestra costa. Pasadlo.

- ✓ «el euríbor se ha disparado al 4%» → no es así (vale: no es así / a medias) · El euríbor cerró noviembre en 3,314% según el Banco de España; está lejos del 4%.
- ✓ «las cuotas suben 300 euros al mes» → no es así (vale: no es así / a medias) · Las fuentes calculan subidas de entre 89 € y 103 €/mes en hipotecas tipo de 150.000 €; 300 € triplica esa cifra.
- ✓ «Los bancos se están forrando a nuestra costa» → dicho (vale: dicho) · Es una opinión sin autor identificado; no hay fuente que lo confirme ni lo niegue.

Grano: «El euríbor cerró noviembre de 2026 en el 3,314%, su máximo anual, publicado oficialmente por el Banco de España el 1 de diciembre de 2026.» (fuentes menores) · «Para una hipoteca de 150.000 € a 25 años con diferencial del 1%, la subida estimada en la revisión ronda los 89-103 €/mes, según varios medios especializados.» (una fuente) · «El BCE celebra reunión el 17 de diciembre de 2026, y el mercado descuenta una subida de tipos de 25 puntos básicos que podría llevar el euríbor por encima del 3,4% por primera vez desde 2024.» (una fuente)
Dicho: «Los bancos se están forrando a nuestra costa.» — Autor anónimo del mensaje de WhatsApp · «Pasadlo.» — Autor anónimo del mensaje de WhatsApp
Paja: «el euríbor se ha disparado al 4%» (no es así) · «en enero las cuotas suben 300 euros al mes» (no es así) · «Pasadlo.» (dicho)
25.1 s · 3 búsquedas

### euribor-titular (un titular)
> El euríbor cierra noviembre en el 3,314%, su nivel más alto en lo que va de año

- ✗ «El euríbor cierra noviembre en el 3,314%» → a medias (vale: es así) · La cifra es correcta pero aún es media provisional: el Banco de España publica el dato oficial en diciembre.

Grano: «El euríbor cerró noviembre de 2026 con una media provisional del 3,314%, pendiente de confirmación oficial del Banco de España.» (confirmado) · «El 3,314% de noviembre es la media mensual más alta de 2026, superando el 3,247% de septiembre.» (una fuente) · «En noviembre de 2025 el euríbor estaba en el 2,217%, lo que supone que en un año ha subido más de 1 punto porcentual.» (una fuente)
Dicho: —
Paja: «El euríbor cierra noviembre en el 3,314%» (a medias) · «su nivel más alto en lo que va de año» (a medias)
21.6 s · 3 búsquedas

### euribor-columna (una columna de opinión)
> Otro mes negro para las familias: el euríbor vuelve a subir y cierra noviembre por encima del 3,3%. Quien tenga una hipoteca variable lo notará en su próxima revisión.

- ✓ «Otro mes negro para las familias» → dicho (vale: dicho) · Juicio de valor del columnista; no es un dato objetivo.
- ✓ «cierra noviembre por encima del 3,3%» → es así (vale: es así) · Media provisional de noviembre: 3,314 %, subida desde el 3,239 % de octubre.
- ✓ «Quien tenga una hipoteca variable lo notará en su próxima revisión» → es así (vale: es así / a medias) · Revisión anual compara con noviembre 2025 (2,217 %): la cuota sube ~86-90 € al mes.

Grano: «El euríbor cerró noviembre de 2026 con una media provisional del 3,314 %, el nivel más alto desde julio de 2024.» (confirmado) · «Una hipoteca de 150 000 € a 25 años con revisión anual en noviembre pagará unos 86-90 € más al mes respecto al año anterior.» (fuentes menores) · «El 62,5 % de las nuevas hipotecas sobre vivienda firmadas en septiembre de 2026 fueron a tipo fijo, según el INE, por lo que la subida del euríbor no afecta a más de la mitad de los nuevos hipotecados.» (fuentes menores)
Dicho: «Otro mes negro para las familias» — Autor de la columna de opinión
Paja: —
25.2 s · 3 búsquedas

### pensiones-whatsapp (un grupo de WhatsApp)
> Confirmado: las pensiones suben un 3,5% en enero y las mínimas hasta un 14%. Por fin algo bueno.

- ✓ «las pensiones suben un 3,5% en enero» → a medias (vale: es así / a medias) · El 3,5% es provisional: el IPC definitivo de noviembre se publica el 15 de diciembre y el Real Decreto aún no está aprobado.
- ✓ «las mínimas hasta un 14%» → a medias (vale: es así / a medias) · Las mínimas suben entre el 8,8% y el 14,2% según tipo; el 14% es el techo del rango, no la cifra única para todas.
- ✓ «Por fin algo bueno» → dicho (vale: dicho) · Juicio de valor del autor del mensaje, no un hecho verificable.

Grano: «Las pensiones contributivas subirán previsiblemente un 3,5% desde el 1 de enero de 2027, cifra provisional a falta del IPC definitivo del INE el 15 de diciembre y del Real Decreto de aprobación.» (confirmado) · «Las pensiones mínimas y no contributivas subirán entre un 8,8% y un 14,2% en 2027, según el tipo de prestación y la situación del beneficiario.» (confirmado) · «Hay elecciones generales en España y el nuevo Gobierno deberá aprobar el Real Decreto de revalorización, que las nuevas Cortes se constituyen el 23 de diciembre con la investidura prevista en enero, lo que añade incertidumbre procedimental aunque la Ley 21/2021 obliga a aplicar la subida.» (una fuente)
Dicho: «Confirmado» · «Por fin algo bueno.» — Autor anónimo del mensaje de WhatsApp
Paja: «las pensiones suben un 3,5% en enero» (a medias) · «las mínimas hasta un 14%» (a medias)
27.6 s · 3 búsquedas

### renfe-huelga (un grupo de WhatsApp)
> Mañana jueves huelga de Renfe en toda España, no cojáis el tren que van a cancelar todo.

- ✓ «Mañana jueves huelga de Renfe en toda España» → no es así (vale: no es así / sin fuente) · Dos fuentes de prensa y el calendario de Renfe no recogen ninguna huelga ferroviaria el 4 de diciembre.

Grano: «El 4 de diciembre de 2026 no hay ninguna huelga convocada en Renfe ni en el transporte ferroviario español.» (fuentes menores) · «El calendario de Renfe actualizado el 26 de noviembre no incluye ninguna jornada de huelga en diciembre.» (fuentes menores) · «El 4 de diciembre de 2026 sí hay huelga general de transporte en Italia, que afecta a trenes y vuelos durante 24 horas.» (fuentes menores)
Dicho: «no cojáis el tren» — Autor anónimo del mensaje de WhatsApp
Paja: «Mañana jueves huelga de Renfe en toda España» (no es así) · «van a cancelar todo» (no es así)
25.4 s · 3 búsquedas

### arn-adn (Facebook)
> Las vacunas de ARN mensajero modifican tu ADN para siempre, lo reconoció un estudio de Harvard.

- ✓ «Las vacunas de ARN mensajero modifican tu ADN» → no es así (vale: no es así) · El ARNm no entra al núcleo celular ni puede integrarse en el ADN; se degrada tras producir la proteína.
- ✓ «lo reconoció un estudio de Harvard» → no es así (vale: no es así / sin fuente) · No existe ningún estudio de Harvard que reconozca que las vacunas de ARNm modifican el ADN; Harvard publicó precisamente lo contrario.

Grano: «Las vacunas de ARNm actúan fuera del núcleo celular y el ARN se destruye tras cumplir su función, sin modificar el ADN.» (confirmado) · «Un artículo de la Universidad de Harvard explica que el ARNm de las vacunas no puede alterar el ADN, comparando el ARNm con una receta temporal que no modifica el libro de cocina.» (una fuente) · «El único estudio frecuentemente citado para apoyar esta idea (Aldén et al., 2022, Universidad de Lund) usó células cancerosas de hígado en laboratorio y sus propios autores reconocieron que no demostraron inserción real del ARNm en el genoma humano.» (una fuente)
Dicho: —
Paja: «Las vacunas de ARN mensajero modifican tu ADN para siempre» (no es así) · «lo reconoció un estudio de Harvard» (no es así)
25.3 s · 3 búsquedas

### 5g (un grupo de WhatsApp)
> Las antenas 5G propagan los virus, por eso la pandemia empezó donde pusieron las primeras.

- ✓ «Las antenas 5G propagan los virus» → no es así (vale: no es así) · La OMS y la comunidad científica afirman que es físicamente imposible: las ondas electromagnéticas no pueden transportar virus.
- ✓ «la pandemia empezó donde pusieron las primeras» → no es así (vale: no es así / sin fuente) · Corea del Sur lanzó el 5G antes que China y no fue el origen de la pandemia; Irán, sin 5G, fue gravemente afectado.

Grano: «Las ondas de radio del 5G son no ionizantes y no pueden interactuar con virus ni transmitirlos.» (confirmado) · «Corea del Sur fue el primer país en desplegar 5G (junio de 2019) y no fue el origen de la pandemia de COVID-19.» (una fuente) · «La teoría 5G-COVID provocó ataques reales a antenas en el Reino Unido en 2020, dañando infraestructura crítica de telecomunicaciones.» (fuentes menores)
Dicho: —
Paja: «Las antenas 5G propagan los virus» (no es así) · «la pandemia empezó donde pusieron las primeras» (no es así)
17.2 s · 2 búsquedas

### euro-precios (una conversación)
> El euro llegó a nuestros bolsillos el 1 de enero de 2002 y desde entonces los precios se han triplicado.

- ✓ «El euro llegó a nuestros bolsillos el 1 de enero de 2002» → es así (vale: es así / a medias) · El Banco de España y el BCE confirman que los billetes y monedas entraron en circulación el 1 de enero de 2002.
- ✓ «los precios se han triplicado» → no es así (vale: no es así / a medias) · El IPC acumulado desde enero 2002 hasta 2025-2026 es del ~73%, no del +200% que sería triplicar.

Grano: «Los precios en España han subido un 73% acumulado desde enero de 2002 hasta 2025, según datos del INE.» (fuentes menores) · «Los billetes y monedas de euro entraron en circulación en España el 1 de enero de 2002.» (confirmado) · «Los precios se triplicarían si el IPC acumulado fuera del +200%; el dato real del INE para 2002-2025 es del +73%, menos de la mitad de lo que se afirma.» (fuentes menores)
Dicho: —
Paja: «desde entonces los precios se han triplicado» (no es así)
24.5 s · 2 búsquedas

### constitucion (un mensaje)
> La Constitución se aprobó en referéndum el 6 de diciembre de 1978 y desde entonces nadie la ha tocado.

- ✗ «La Constitución se aprobó en referéndum el 6 de diciembre de 1978» → a medias (vale: es así) · El referéndum fue el 6 de diciembre, pero las Cortes la aprobaron antes, el 31 de octubre de 1978.
- ✓ «desde entonces nadie la ha tocado» → no es así (vale: no es así) · La Constitución ha sido reformada cuatro veces: 1992, 2011, 2024 y 2026.

Grano: «La Constitución española ha sido reformada cuatro veces: en 1992 (art. 13.2), 2011 (art. 135), 2024 (art. 49) y 2026 (art. 69.3).» (una fuente) · «El referéndum de ratificación fue el 6 de diciembre de 1978, con un 88,5 % de votos a favor.» (fuentes menores) · «Las cuatro reformas constitucionales se aprobaron por el procedimiento ordinario del artículo 167 y en ninguna se celebró referéndum, porque ningún grupo lo solicitó en el plazo previsto.» (fuentes menores)
Dicho: —
Paja: «desde entonces nadie la ha tocado» (no es así) · «La Constitución se aprobó en referéndum el 6 de diciembre de 1978» (a medias)
16.2 s · 2 búsquedas

### mundial-2030 (un titular)
> España, Portugal y Marruecos organizarán el Mundial de 2030, el primero que se jugará en tres continentes.

- ✓ «España, Portugal y Marruecos organizarán el Mundial de 2030» → a medias (vale: es así / a medias) · Son los tres anfitriones principales, pero otros tres países (Uruguay, Argentina, Paraguay) acogerán también partidos.
- ✓ «el primero que se jugará en tres continentes» → es así (vale: es así / a medias) · FIFA confirmó el 11 de diciembre de 2024 que el torneo se disputará en Europa, África y América del Sur.

Grano: «España, Portugal y Marruecos son los tres anfitriones principales del Mundial 2030; Uruguay, Argentina y Paraguay acogerán un partido de centenario cada uno.» (confirmado) · «El Mundial 2030 será el primero en la historia celebrado en tres continentes: Europa, África y América del Sur.» (una fuente) · «En 2034, el Mundial será en Arabia Saudí, decisión aprobada el mismo día que la de 2030.» (fuentes menores)
Dicho: —
Paja: «España, Portugal y Marruecos organizarán el Mundial de 2030» (a medias)
19.5 s · 2 búsquedas

### euribor-elpais (un enlace)
> undefined

- — no la encuentra «subir al 3,314% en noviembre» → — (vale: es así)

Grano: «El euríbor cerró noviembre de 2026 en el 3,314%, frente al 3,239% de octubre y al 2,217% de noviembre de 2025.» (fuentes menores) · «La inflación de la zona euro fue del 4,0% en octubre de 2026, con la energía subiendo un 20,8% interanual, según Eurostat.» (fuentes menores) · «El mercado descuenta con un 93% de probabilidad que el BCE suba tipos 25 puntos básicos el 17 de diciembre de 2026, hasta el 2,75%.» (fuentes menores) · «Los mercados de derivados asignan un 54% de probabilidad a una subida adicional del BCE en marzo de 2027, según Morningstar a 1 de diciembre de 2026.» (fuentes menores) · «El BCE ya aplicó dos subidas de tipos en 2026 (junio y septiembre, +0,25% cada una), llevando la facilidad de depósito del 2,00% al 2,50% actual antes de la reunión de diciembre.» (una fuente)
Dicho: ««El euríbor no espera a las decisiones oficiales, las descuenta por anticipado», asegura Pablo Vega, experto en finanzas del comparador Roams.» — Pablo Vega, experto de Roams · «El comparador financiero HelpMyCash calcula que una hipoteca media en España (unos 150.000 euros a 25 años, con un diferencial del 1% sobre el euríbor) que se revise anualmente aumentará su cuota en unos 90 euros al mes» — HelpMyCash
Paja: «el euríbor cierra noviembre en el 3,314%, su nivel más alto desde julio de 2024» (a medias) · «En septiembre de 2026, del total de préstamos firmados, el 62,5% se constituyó a tipo fijo, según los últimos datos del INE.» (sin fuente) · «los futuros dan una probabilidad de solo el 25% a otro aumento del precio del dinero en febrero y del 54% en la reunión de marzo» (a medias)
33.9 s · 3 búsquedas

### pensiones-rtve (un enlace)
> undefined

- ✓ «Las pensiones subirán un 3,5% en 2027» → es así (vale: es así / a medias) · Expansión y EFE confirman que el 3,5% resulta de la media del IPC dic-2025/nov-2026 con el dato adelantado.
- ✓ «48 euros más al mes para una pensión media» → a medias (vale: es así / a medias) · Otra fuente cifra la pensión media de jubilación en octubre en 1.577,6 €, no en 1.580,6 €; la diferencia es pequeña pero existe.

Grano: «El IPC adelantado de noviembre de 2026 es del 4,1%, según el INE el 27 de noviembre.» (confirmado) · «Las pensiones subirán un 3,5% en 2027, pendiente de confirmación del INE el 15 de diciembre.» (confirmado) · «La pensión media de jubilación en octubre de 2026 se sitúa en torno a 1.577,6 euros mensuales, según datos de Seguridad Social.» (fuentes menores) · «La revalorización de pensiones en 2027 será la más alta desde el 8,5% aplicado en 2024, según el histórico publicado por Expansión.» (una fuente)
Dicho: «las pensiones mínimas y las no contributivas, incluido el Ingreso Mínimo Vital, subirán entre el 8,8% y el 14,2%, en función de su modalidad, según ha confirmado el Gobierno.» — Gobierno de España · «el Gobierno ha avanzado que aprobará un real decreto-ley para que pueda entrar en vigor en enero, pero tendrá que ser convalidado antes en el Congreso, lo que dependerá ya del resultado de las urnas de las elecciones generales de este domingo.» — Gobierno de España · «La evolución de los precios ha estado marcada por la guerra en Irán que Estados Unidos e Israel iniciaron a finales de febrero, desestabilizó la región y sigue encareciendo los combustibles.»
Paja: «La pensión media de jubilación, que perciben más de dos tercios del total de pensionistas (6,5 millones de personas), se sitúa en 1.580,6 euros mensuales, por lo que aumentará en 55 euros.» (a medias)
34.6 s · 3 búsquedas

### cadena-whatsapp (un grupo de WhatsApp)
> 

- ✓ «podrán usar tus fotos y tus conversaciones sin pedirte permiso» → sin fuente (vale: no es así / sin fuente) · No existen tales condiciones. Maldita.es, EFE Verifica y TreceBits lo desmienten documentadamente.
- ✓ «Para evitarlo, copia y pega este mensaje en tu estado» → sin fuente (vale: no es así / sin fuente) · Publicar un texto en el estado no tiene ningún efecto legal ni técnico sobre los términos de servicio.
- ✓ «Si no lo haces, aceptas» → sin fuente (vale: no es así / sin fuente) · No hay ninguna condición nueva que aceptar; el silencio no implica consentimiento a ningún cambio inexistente.

Grano: —
Dicho: «¡Pásalo a todos tus contactos!» — Autor anónimo de la cadena viral
Paja: «A partir de mañana a las 00:00 entran en vigor las nuevas condiciones de WhatsApp y podrán usar tus fotos y tus conversaciones sin pedirte permiso.» (sin fuente) · «Para evitarlo, copia y pega este mensaje en tu estado: «No doy permiso a WhatsApp ni a Meta para usar mis fotos ni mis datos».» (sin fuente) · «Si no lo haces, aceptas.» (sin fuente) · «¡Pásalo a todos tus contactos!» (dicho)
25.1 s · 3 búsquedas

## La memoria al final

- **H1** confirmado · visto en 4 · 8 fuentes · lo que llegó decía otra cosa 1 vez/veces — El euríbor cerró noviembre de 2026 en el 3,314%, su máximo anual, publicado oficialmente por el Banco de España el 1 de diciembre de 2026.
- **H2** una fuente · visto en 2 · 3 fuentes · lo que llegó decía otra cosa 1 vez/veces — Para una hipoteca de 150.000 € a 25 años con diferencial del 1%, la subida estimada en la revisión ronda los 89-103 €/mes, según varios medios especializados.
- **H3** una fuente · visto en 1 · 2 fuentes — El BCE celebra reunión el 17 de diciembre de 2026, y el mercado descuenta una subida de tipos de 25 puntos básicos que podría llevar el euríbor por encima del 3,4% por primera vez desde 2024.
- **H4** una fuente · visto en 1 · 2 fuentes — El 3,314% de noviembre es la media mensual más alta de 2026, superando el 3,247% de septiembre.
- **H5** una fuente · visto en 1 · 2 fuentes — En noviembre de 2025 el euríbor estaba en el 2,217%, lo que supone que en un año ha subido más de 1 punto porcentual.
- **H6** fuentes menores · visto en 1 · 1 fuentes — El 62,5 % de las nuevas hipotecas sobre vivienda firmadas en septiembre de 2026 fueron a tipo fijo, según el INE, por lo que la subida del euríbor no afecta a más de la mitad de los nuevos hipotecados.
- **H7** confirmado · visto en 2 · 5 fuentes — Las pensiones contributivas subirán previsiblemente un 3,5% desde el 1 de enero de 2027, cifra provisional a falta del IPC definitivo del INE el 15 de diciembre y del Real Decreto de aprobación.
- **H8** confirmado · visto en 1 · 2 fuentes — Las pensiones mínimas y no contributivas subirán entre un 8,8% y un 14,2% en 2027, según el tipo de prestación y la situación del beneficiario.
- **H9** una fuente · visto en 1 · 2 fuentes — Hay elecciones generales en España y el nuevo Gobierno deberá aprobar el Real Decreto de revalorización, que las nuevas Cortes se constituyen el 23 de diciembre con la investidura prevista en enero, lo que añade incertidumbre procedimental aunque la Ley 21/2021 obliga a aplicar la subida.
- **H10** fuentes menores · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — El 4 de diciembre de 2026 no hay ninguna huelga convocada en Renfe ni en el transporte ferroviario español.
- **H11** fuentes menores · visto en 1 · 1 fuentes · lo que llegó decía otra cosa 1 vez/veces — El calendario de Renfe actualizado el 26 de noviembre no incluye ninguna jornada de huelga en diciembre.
- **H12** fuentes menores · visto en 1 · 1 fuentes — El 4 de diciembre de 2026 sí hay huelga general de transporte en Italia, que afecta a trenes y vuelos durante 24 horas.
- **H13** confirmado · visto en 1 · 3 fuentes · lo que llegó decía otra cosa 1 vez/veces — Las vacunas de ARNm actúan fuera del núcleo celular y el ARN se destruye tras cumplir su función, sin modificar el ADN.
- **H14** una fuente · visto en 1 · 3 fuentes · lo que llegó decía otra cosa 1 vez/veces — Un artículo de la Universidad de Harvard explica que el ARNm de las vacunas no puede alterar el ADN, comparando el ARNm con una receta temporal que no modifica el libro de cocina.
- **H15** una fuente · visto en 1 · 2 fuentes — El único estudio frecuentemente citado para apoyar esta idea (Aldén et al., 2022, Universidad de Lund) usó células cancerosas de hígado en laboratorio y sus propios autores reconocieron que no demostraron inserción real del ARNm en el genoma humano.
- **H16** confirmado · visto en 1 · 3 fuentes · lo que llegó decía otra cosa 1 vez/veces — Las ondas de radio del 5G son no ionizantes y no pueden interactuar con virus ni transmitirlos.
- **H17** una fuente · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — Corea del Sur fue el primer país en desplegar 5G (junio de 2019) y no fue el origen de la pandemia de COVID-19.
- **H18** fuentes menores · visto en 1 · 2 fuentes — La teoría 5G-COVID provocó ataques reales a antenas en el Reino Unido en 2020, dañando infraestructura crítica de telecomunicaciones.
- **H19** fuentes menores · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — Los precios en España han subido un 73% acumulado desde enero de 2002 hasta 2025, según datos del INE.
- **H20** confirmado · visto en 1 · 2 fuentes — Los billetes y monedas de euro entraron en circulación en España el 1 de enero de 2002.
- **H21** fuentes menores · visto en 1 · 1 fuentes — Los precios se triplicarían si el IPC acumulado fuera del +200%; el dato real del INE para 2002-2025 es del +73%, menos de la mitad de lo que se afirma.
- **H22** una fuente · visto en 1 · 3 fuentes · lo que llegó decía otra cosa 1 vez/veces — La Constitución española ha sido reformada cuatro veces: en 1992 (art. 13.2), 2011 (art. 135), 2024 (art. 49) y 2026 (art. 69.3).
- **H23** fuentes menores · visto en 1 · 2 fuentes — El referéndum de ratificación fue el 6 de diciembre de 1978, con un 88,5 % de votos a favor.
- **H24** fuentes menores · visto en 1 · 2 fuentes — Las cuatro reformas constitucionales se aprobaron por el procedimiento ordinario del artículo 167 y en ninguna se celebró referéndum, porque ningún grupo lo solicitó en el plazo previsto.
- **H25** confirmado · visto en 1 · 2 fuentes — España, Portugal y Marruecos son los tres anfitriones principales del Mundial 2030; Uruguay, Argentina y Paraguay acogerán un partido de centenario cada uno.
- **H26** una fuente · visto en 1 · 2 fuentes — El Mundial 2030 será el primero en la historia celebrado en tres continentes: Europa, África y América del Sur.
- **H27** fuentes menores · visto en 1 · 1 fuentes — En 2034, el Mundial será en Arabia Saudí, decisión aprobada el mismo día que la de 2030.
- **H28** fuentes menores · visto en 1 · 2 fuentes — La inflación de la zona euro fue del 4,0% en octubre de 2026, con la energía subiendo un 20,8% interanual, según Eurostat.
- **H29** fuentes menores · visto en 1 · 2 fuentes — El mercado descuenta con un 93% de probabilidad que el BCE suba tipos 25 puntos básicos el 17 de diciembre de 2026, hasta el 2,75%.
- **H30** fuentes menores · visto en 1 · 1 fuentes — Los mercados de derivados asignan un 54% de probabilidad a una subida adicional del BCE en marzo de 2027, según Morningstar a 1 de diciembre de 2026.
- **H31** una fuente · visto en 1 · 2 fuentes — El BCE ya aplicó dos subidas de tipos en 2026 (junio y septiembre, +0,25% cada una), llevando la facilidad de depósito del 2,00% al 2,50% actual antes de la reunión de diciembre.
- **H32** confirmado · visto en 1 · 2 fuentes — El IPC adelantado de noviembre de 2026 es del 4,1%, según el INE el 27 de noviembre.
- **H33** fuentes menores · visto en 1 · 1 fuentes — La pensión media de jubilación en octubre de 2026 se sitúa en torno a 1.577,6 euros mensuales, según datos de Seguridad Social.
- **H34** una fuente · visto en 1 · 1 fuentes — La revalorización de pensiones en 2027 será la más alta desde el 8,5% aplicado en 2024, según el histórico publicado por Expansión.
