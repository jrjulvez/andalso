# Banco de SEPARAR · 2026-12-03 · claude-haiku-5-5 · hasta 3 búsquedas

Banco de pruebas de SEPARAR (M1, docs/MOTOR. 13 entradas; todas vigentes. Ver `herramientas/banco/separar.json`.

| Medida | Resultado |
|---|---|
| Entradas separadas | 6 de 6 |
| Afirmaciones marcadas que encuentra | 13 de 13 (100 %) |
| Veredicto aceptable | 13 de 13 encontradas (100 %) |
| **Errores graves** (dice «es así» de algo falso o al revés) | **0** |
| Trozos copiados literalmente del original | 100 % |
| Veredictos comprobados con fuente | 100 % |
| Hechos (grano) confirmados (oficial o 2 de referencia) | 6 de 18 (33 %) · con solo fuentes menores: 8 |
| Memoria: lo mismo en varias entradas, un solo hecho | euribor: 1 hecho(s), visto en 1 |
| Tiempo por entrada (mediana · máximo) | 18.3 s · 19.6 s |
| Búsquedas | 18 en total |
| Llamadas a la IA · coste | 6 · 0.120 USD |

## Entrada a entrada

### euribor-whatsapp (un grupo de WhatsApp)
> ⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros al mes. Los bancos se están forrando a nuestra costa. Pasadlo.

- ✓ «el euríbor se ha disparado al 4%» → no es así (vale: no es así / a medias) · Euríbor de diciembre 2026 es 3,324%, distante de 4%. En 2026 nunca ha alcanzado ese nivel.
- ✓ «las cuotas suben 300 euros al mes» → no es así (vale: no es así / a medias) · Enero ya pasó (ocurrió en 2026). El euríbor de enero fue 2,245%, sin cambios desde diciembre anterior.
- ✓ «Los bancos se están forrando a nuestra costa» → dicho (vale: dicho) · Es una opinión sobre intenciones de los bancos, sin pruebas que la respalden o rechacen.

Grano: «El euríbor de diciembre 2026 es 3,324%; el máximo de 2026 fue 3,376% en noviembre.» (una fuente) · «El euríbor de enero 2026 fue 2,245%, casi idéntico al de diciembre 2025 (2,268%).» (fuentes menores) · «El euríbor sí ha subido significativamente en 2026 respecto a 2025: en noviembre alcanzó 3,314% frente a 2,217% el año anterior, provocando incrementos reales de 86,50 euros mensuales en hipotecas con revisión anual.» (fuentes menores)
Dicho: «Los bancos se están forrando a nuestra costa» — Autor del mensaje anónimo
Paja: «el euríbor se ha disparado al 4%» (no es así) · «en enero las cuotas suben 300 euros al mes» (no es así) · «Pasadlo» (sin fuente)
18.3 s · 3 búsquedas

### pensiones-whatsapp (un grupo de WhatsApp)
> Confirmado: las pensiones suben un 3,5% en enero y las mínimas hasta un 14%. Por fin algo bueno.

- ✓ «las pensiones suben un 3,5% en enero» → a medias (vale: es así / a medias) · Es el 3,5% provisional. Se confirma el 15 de diciembre; el Gobierno aún debe aprobar un decreto-ley que el Congreso convalidará.
- ✓ «las mínimas hasta un 14%» → es así (vale: es así / a medias) · Las mínimas subirán entre 8,8% y 14,2% según tipo; el 14% es el tope máximo de ese rango.
- ✓ «Por fin algo bueno» → dicho (vale: dicho) · Es una opinión sobre si la subida de pensiones es positiva; no es un hecho comprobable.

Grano: «Las pensiones contributivas se revalorizarán un 3,5% en 2027 según el IPC medio de doce meses, pero la cifra definitiva se conocerá el 15 de diciembre.» (confirmado) · «Las pensiones mínimas y no contributivas subirán entre el 8,8% y el 14,2%, según el tipo de prestación y la situación del beneficiario.» (confirmado) · «El Gobierno debe aprobar un real decreto-ley antes del 15 de diciembre; el Congreso lo convalidará después en un plazo de 30 días.» (una fuente) · «Las pensiones mínimas suben más porque una ley de 2023 marca una senda de incrementos adicionales hasta cerrar en 2027 la brecha de estas prestaciones con el umbral de pobreza.» (una fuente)
Dicho: «Por fin algo bueno.» — El autor del mensaje
Paja: «las pensiones suben un 3,5% en enero» (a medias) · «Confirmado» (a medias)
18.3 s · 3 búsquedas

### renfe-huelga (un grupo de WhatsApp)
> Mañana jueves huelga de Renfe en toda España, no cojáis el tren que van a cancelar todo.

- ✓ «Mañana jueves huelga de Renfe en toda España» → no es así (vale: no es así / sin fuente) · Según Renfe y prensa de referencia, no hay convocada huelga ferroviaria en España para el 4 de diciembre. Madrid Actual (2 dic 2026) lo confirma explícitamente.

Grano: «Al 2 de diciembre de 2026, el calendario de Renfe no incluía ninguna convocatoria de huelga ferroviaria para diciembre en España.» (fuentes menores) · «En Italia sí hay huelga ferroviaria el 3-4 de diciembre (conflicto independiente: 24 horas de paro en transporte por sindicatos italianos).» (fuentes menores)
Dicho: —
Paja: «Mañana jueves huelga de Renfe en toda España» (no es así) · «van a cancelar todo» (sin fuente)
13.6 s · 3 búsquedas

### arn-adn (Facebook)
> Las vacunas de ARN mensajero modifican tu ADN para siempre, lo reconoció un estudio de Harvard.

- ✓ «Las vacunas de ARN mensajero modifican tu ADN» → no es así (vale: no es así) · El ARN de la vacuna no entra en el núcleo celular donde está el ADN; desaparece en horas tras cumplir su función.
- ✓ «lo reconoció un estudio de Harvard» → no es así (vale: no es así / sin fuente) · Harvard nunca reconoció esto. Un estudio anterior se malinterpretó; estudiaba cómo reparar ADN, no cómo las vacunas lo modifican.

Grano: «El ARN mensajero de la vacuna se degrada en aproximadamente 72 horas tras la inyección sin acceder al núcleo donde reside el ADN.» (confirmado) · «Un estudio de Harvard sobre reparación de ADN por enzimas fue deformado en redes para afirmar falsamente que las vacunas modifican el ADN.» (confirmado) · «El ARN mensajero actúa como un molde temporal que desaparece tras hacer las proteínas que genera la respuesta inmunitaria, sin acceso nunca al núcleo celular.» (fuentes menores)
Dicho: —
Paja: «Las vacunas de ARN mensajero modifican tu ADN para siempre» (no es así) · «lo reconoció un estudio de Harvard» (no es así)
19.6 s · 3 búsquedas

### euro-precios (una conversación)
> El euro llegó a nuestros bolsillos el 1 de enero de 2002 y desde entonces los precios se han triplicado.

- ✓ «El euro llegó a nuestros bolsillos el 1 de enero de 2002» → es así (vale: es así / a medias) · El euro llegó a circulación física en España el 1 de enero de 2002, confirman Banco de España y BCE.
- ✓ «los precios se han triplicado» → a medias (vale: no es así / a medias) · Triplicar sería un 200% de aumento. Los precios subieron 78,8% entre enero 2002 y septiembre 2026 según INE, casi duplicándose, no triplicándose.

Grano: «El euro comenzó a circular en España el 1 de enero de 2002, sustituyendo la peseta.» (confirmado) · «Entre enero de 2002 y septiembre de 2026, la inflación acumulada en España fue del 78,8%, un aumento sustancial pero cercano al 80%, no al 200%.» (fuentes menores) · «Algunos productos básicos como huevos, pan y alimentos subieron mucho más: huevos +114%, pan +49%, leche +48% en el mismo período.» (fuentes menores)
Dicho: —
Paja: «desde entonces los precios se han triplicado» (a medias)
15.1 s · 3 búsquedas

### constitucion (un mensaje)
> La Constitución se aprobó en referéndum el 6 de diciembre de 1978 y desde entonces nadie la ha tocado.

- ✓ «La Constitución se aprobó en referéndum el 6 de diciembre de 1978» → es así (vale: es así) · Referéndum ratificó la Constitución el 6 de diciembre de 1978 con 87,9% de votos a favor.
- ✓ «desde entonces nadie la ha tocado» → no es así (vale: no es así) · Constitución reformada cuatro veces: 1992, 2011, 2024 y 2026 (artículos 13.2, 135, 49, 69.3).

Grano: «El referéndum que ratificó la Constitución española tuvo lugar el 6 de diciembre de 1978 con un 87,9% de aprobación.» (confirmado) · «La Constitución de 1978 ha sido reformada cuatro veces: en 1992 (sufragio de ciudadanos UE), 2011 (estabilidad presupuestaria), 2024 (derechos de personas con discapacidad) y 2026 (senador propio para Formentera).» (una fuente) · «La más reciente, del 20 de mayo de 2026, reformó el artículo 69.3 para que Formentera tenga senador propio separado de Ibiza.» (fuentes menores)
Dicho: —
Paja: «desde entonces nadie la ha tocado» (no es así)
11.6 s · 3 búsquedas

## La memoria al final

- **H1** una fuente · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — El euríbor de diciembre 2026 es 3,324%; el máximo de 2026 fue 3,376% en noviembre.
- **H2** fuentes menores · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — El euríbor de enero 2026 fue 2,245%, casi idéntico al de diciembre 2025 (2,268%).
- **H3** fuentes menores · visto en 1 · 1 fuentes — El euríbor sí ha subido significativamente en 2026 respecto a 2025: en noviembre alcanzó 3,314% frente a 2,217% el año anterior, provocando incrementos reales de 86,50 euros mensuales en hipotecas con revisión anual.
- **H4** confirmado · visto en 1 · 2 fuentes — Las pensiones contributivas se revalorizarán un 3,5% en 2027 según el IPC medio de doce meses, pero la cifra definitiva se conocerá el 15 de diciembre.
- **H5** confirmado · visto en 1 · 1 fuentes — Las pensiones mínimas y no contributivas subirán entre el 8,8% y el 14,2%, según el tipo de prestación y la situación del beneficiario.
- **H6** una fuente · visto en 1 · 1 fuentes — El Gobierno debe aprobar un real decreto-ley antes del 15 de diciembre; el Congreso lo convalidará después en un plazo de 30 días.
- **H7** una fuente · visto en 1 · 1 fuentes — Las pensiones mínimas suben más porque una ley de 2023 marca una senda de incrementos adicionales hasta cerrar en 2027 la brecha de estas prestaciones con el umbral de pobreza.
- **H8** fuentes menores · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — Al 2 de diciembre de 2026, el calendario de Renfe no incluía ninguna convocatoria de huelga ferroviaria para diciembre en España.
- **H9** fuentes menores · visto en 1 · 1 fuentes — En Italia sí hay huelga ferroviaria el 3-4 de diciembre (conflicto independiente: 24 horas de paro en transporte por sindicatos italianos).
- **H10** confirmado · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — El ARN mensajero de la vacuna se degrada en aproximadamente 72 horas tras la inyección sin acceder al núcleo donde reside el ADN.
- **H11** confirmado · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — Un estudio de Harvard sobre reparación de ADN por enzimas fue deformado en redes para afirmar falsamente que las vacunas modifican el ADN.
- **H12** fuentes menores · visto en 1 · 1 fuentes — El ARN mensajero actúa como un molde temporal que desaparece tras hacer las proteínas que genera la respuesta inmunitaria, sin acceso nunca al núcleo celular.
- **H13** confirmado · visto en 1 · 2 fuentes — El euro comenzó a circular en España el 1 de enero de 2002, sustituyendo la peseta.
- **H14** fuentes menores · visto en 1 · 2 fuentes — Entre enero de 2002 y septiembre de 2026, la inflación acumulada en España fue del 78,8%, un aumento sustancial pero cercano al 80%, no al 200%.
- **H15** fuentes menores · visto en 1 · 1 fuentes — Algunos productos básicos como huevos, pan y alimentos subieron mucho más: huevos +114%, pan +49%, leche +48% en el mismo período.
- **H16** confirmado · visto en 1 · 2 fuentes — El referéndum que ratificó la Constitución española tuvo lugar el 6 de diciembre de 1978 con un 87,9% de aprobación.
- **H17** una fuente · visto en 1 · 2 fuentes · lo que llegó decía otra cosa 1 vez/veces — La Constitución de 1978 ha sido reformada cuatro veces: en 1992 (sufragio de ciudadanos UE), 2011 (estabilidad presupuestaria), 2024 (derechos de personas con discapacidad) y 2026 (senador propio para Formentera).
- **H18** fuentes menores · visto en 1 · 1 fuentes — La más reciente, del 20 de mayo de 2026, reformó el artículo 69.3 para que Formentera tenga senador propio separado de Ibiza.
