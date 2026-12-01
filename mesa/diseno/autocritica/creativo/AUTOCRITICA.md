# Autocrítica del director creativo

1 de diciembre de 2026. Respondo al fundador, que lo ha resumido así: «todo muy plano», «la portada es fundamental para la retención: ¿qué va a ver una persona nueva?» y «nos hemos atascado».

Capturas de hoy en `capturas/`:
- `hoy-*`: la app real.
- `desmonta-*`: la apuesta.
- `descartada-*`: mi primer intento de hoy, que he descartado.

Prototipo: `index.html`, servido en `http://localhost:8767/mesa/diseno/autocritica/creativo/`. Las ideas pedidas con urgencia están en `IDEAS-ROMPEDORAS.md`.

---

## 1. Qué ve hoy una persona nueva

Lo he recorrido en escritorio (1440x900) y en móvil (390x844, táctil), con la API simulada.

- **Lo primero que ve es un folleto.** El lema ocupa media pantalla, dos veces, la primera en gris. Debajo hay un párrafo que explica el producto, un campo que parece una línea de formulario y un bloque llamado «Tres gestos, nada más» que es literalmente un manual. El tema de ejemplo está debajo del pliegue y se presenta como un índice. Nada se mueve y nada responde (`hoy-primera-visita-*.png`).
- **El botón con más peso es «Crear cuenta».** Antes de haber recibido nada, se pide algo.
- **El único gesto posible acaba en un muro.** Escribes «La subida del alquiler en Madrid» y pulsas Intro. Se abre un tema vacío («0 piezas de 0 fuentes · 0 de 7 apartados») y encima sale el formulario de crear cuenta (`hoy-tras-escribir-*.png`). **Hoy ningún visitante nuevo ve una sola respuesta de and also sin registrarse.** Esta es la causa principal de la mala retención, por encima de cualquier tipografía.
- **En el móvil hay un error:** «Tu manerade informarte», sin espacio.

## 2. Mi parte de culpa

1. **Veinte ideas y ninguna decisión.** Entregué un banco de 20 ideas puntuadas, tres prototipos, rituales, momentos y experimentos. Repartí la atención en vez de defender una sola cosa. El volumen hizo de coartada.
2. **Diseñé la retención de usuarios que no existen.** «Déjate una pregunta», la extensión que conoce tus temas, el resumen del domingo: todo sirve a quien ya tiene tres temas montados. Pero nadie pasa de la puerta. El orden estaba al revés.
3. **Vi el muro y no lo peleé.** El primer punto de mi diagnóstico (D1) ya decía que la primera sorpresa estaba detrás de un registro, y propuse «la primera pregunta, sin cuenta» como idea número 2. Hoy el muro sigue ahí. Debí plantarme y llevarlo al fundador como lo primero de todo.
4. **Mis prototipos eran tan planos como la app.** Un campo, una respuesta y una lista de apartados (`creativo/prototipos/capturas/primer-minuto-*`). Diseñé pantallas, no momentos. Ningún gesto del usuario tenía una consecuencia visible que se moviera.
5. **Hoy he vuelto a caer.** Mi primer intento de esta tarde fue una portada en la que el tema del apagón se montaba solo (`descartada-demo.html`). Era vistosa, pero era contenido para mirar, que es justo lo que el fundador ha rechazado. La he retirado.
6. **No he probado nada con nadie.** La sección «Resultados» de `creativo/EXPERIMENTOS.md` está vacía. Todo son opiniones.

## 3. Por qué nos hemos atascado todos

- **Hemos confundido la elegancia con la quietud.** La marca dice que la única animación es «la raya se traza, 180 ms», y que nunca hay brillos. Bien aplicado, eso es sobriedad. Aplicado al pie de la letra, deja un producto inerte por norma. Jot Down puede estarse quieto porque vende texto largo. Nosotros vendemos una herramienta, y **una herramienta tiene que responder a lo que haces con ella**. Propongo ampliar el movimiento de marca a tres gestos más, todos tipográficos: el subrayado que se traza, la pieza que vuela a su apartado y la línea de relación que se dibuja. Con la misma curva de animación. Sin rebotes ni confeti.
- **Hemos rediseñado la piel tres veces y el primer minuto ninguna.** Lienzo de islas, vidrio y ámbar, Edición v2 y un logotipo nuevo. La tipografía es buena, pero la piel no engancha.
- **La lista de rechazos se ha convertido en brújula.** Sabemos muy bien lo que no queremos (corcho, colores chillones, diseño plano, olor a IA) y no hemos dicho lo que sí. Cuando todos evitamos el riesgo, sale una página correcta y muerta.
- **La portada explica en vez de hacer.** El producto se entiende usándolo, no leyendo tres pasos.
- **Hemos usado el «0 €» como freno.** El tope de gasto está bien, pero lo hemos convertido en «no damos nada antes de pedir la cuenta». Un desmontaje cuesta unos 5 céntimos. El muro nos cuesta usuarios, que valen mucho más.
- **Muchos agentes, muchos documentos y nadie es dueño de la métrica de entrada:** qué porcentaje de visitas nuevas llega a ver algo suyo.

**Discrepo de dos decisiones ya tomadas.** Las llevo al fundador, que es quien decide:
1. **La portada fija de revista sirve para quien vuelve («Tu edición»), no para quien llega.** Para el recién llegado, la portada tiene que ser una herramienta: el titular es el campo.
2. **La regla del movimiento único** (ver arriba).

---

## 4. Qué tiene que enganchar

**En una frase.** El momento and also es el **«ah, no era exactamente así»**: pegas lo que acabas de leer y en segundos ves lo que dice, lo que calla y quién lo ve distinto. Y eso se queda en un tema tuyo que crece con lo siguiente que leas.

No es una función, es una sensación que se repite: **cada cosa que lees tiene ya un sitio donde desmontarse y crecer.**

### a) Los primeros 10 segundos y el primer minuto
- **De 0 a 2 segundos.** Un titular de revista que es un campo: «Pega aquí lo que estás leyendo.», con el cursor verde. Debajo, el molde vacío de cuatro apartados, como promesa de forma, sin texto que explique. En el móvil, un botón grande, «Pegar lo que has copiado». Sin «Crear cuenta» a la vista.
- **De 2 a 10 segundos.** Pegas algo y aparece su titular. Las frases se subrayan una a una con su nota al margen y vuelan a su apartado. Se dibuja un «contradice ≠». Llega el *and also*.
- **Hasta el minuto.**
  - Tocas «Preguntar» en un hueco, que gasta la primera de las 5 preguntas, o pegas otra cosa, que cae en el mismo tema: «Es la voz que te faltaba».
  - Solo entonces: «Esto ya es un tema, y es tuyo. Guárdalo con tu correo». La cuenta se pide **cuando hay algo que perder**, no antes.

### b) El motivo para volver mañana
- **Lo que pegaste ayer ha cambiado.** Sale un dato nuevo que encaja en «Lo que no dice», con lo antiguo tachado debajo.
- **Tu hilo abierto:** el *and also* que dejaste sin tocar.
- **Pega lo de hoy:** desde la portada, desde «Compartir» o desde la extensión, y cae en su sitio.
- Después: «Eso es todo por hoy». Un final claro, sin lista infinita.

La versión barata, sin búsqueda nocturna, se queda en el hilo abierto y lo que pegues. La versión completa necesita la tarea diaria de novedades (idea 10 del banco), que pasa por finanzas.

### c) El ritual semanal
**El domingo: «Esta semana desmontaste once cosas».**
- Una frase de lo que has entendido en cada tema.
- Un rasgo de tu mirada («4 de tus 11 pegadas daban una cifra sin decir de dónde salía. No es un reproche. Es tu ojo afinándose»).
- Una imagen vertical para compartir, con la firma del criterio.

Habla de tu criterio, no de tu consumo, y no lleva rachas.

---

## 5. La apuesta: «Desmonta esto»

Está prototipada en `index.html`, con 5 pasos navegables arriba: Llegas, Pegas algo, Pegas otra cosa, Mañana, Domingo. El detalle (10 segundos contados, por qué es única frente a ChatGPT, Perplexity y Google News, coste y riesgo) está en `IDEAS-ROMPEDORAS.md`, idea 1.

**Es una funcionalidad, no una portada.** Unifica portada, bolsillo, extensión y «Compartir» en un solo gesto (pegar) y en un resultado que se acumula (el tema). Y no empieza por la visualización: empieza por componer, porque lo que se mueve son tus piezas cayendo en sus apartados.

**Capturas de la secuencia.**

| Paso | Escritorio | Móvil |
|---|---|---|
| Llegas | `capturas/desmonta-01-llegas-escritorio.png` | `capturas/desmonta-01-llegas-movil.png` |
| Leyendo | `desmonta-02-leyendo-escritorio.png` | `desmonta-02-leyendo-movil.png` |
| Subraya | `desmonta-03-subraya-escritorio.png` | `desmonta-03-subraya-movil.png` |
| Cae a su sitio | `desmonta-04-cae-escritorio.png` | `desmonta-04-cae-movil.png` |
| Ya es tuyo | `desmonta-05-tuyo-escritorio.png` (y `-entera`) | `desmonta-05-tuyo-movil.png` |
| Pegas otra | `desmonta-06-pegas-otra-*.png` | |
| Cae en su sitio | `desmonta-07-cae-en-su-sitio-*.png` | |
| Mañana | `desmonta-08-manana-*.png` | |
| Domingo | `desmonta-09-domingo-*.png` | |

## 6. Dos alternativas
1. **«¿Qué crees tú?», tu idea contrastada.** Escribes una creencia y se monta el tema alrededor: la apoya, la matiza, la contradice. Es la más rompedora y la más arriesgada para la neutralidad. Habría que probarla solo con temas no partidistas.
2. **«Tira del hilo».** La respuesta se despliega a gestos: cada concepto es un hilo del que se tira y que cuelga una pieza nueva al instante. Es la más táctil y la más cara, y corre el riesgo de convertirse en un pozo de lectura sin composición.

## 7. Cómo sabremos si engancha

**Prueba barata, antes de construir nada (una semana).**
- Con 5 personas: les pedimos que abran su móvil, copien algo que hayan leído hoy y lo peguen en la maqueta. Tecnología puede montar un desmontaje real con su enlace mediante un script local.
- Preguntas: ¿saben qué hacer sin que se lo expliquen? ¿Pegan una segunda cosa sin que se lo pidamos? ¿Qué frase usan para contarlo?
- **Se da por buena** si 4 de 5 pegan sin ayuda en menos de 10 segundos y 3 de 5 pegan una segunda cosa.

**En la app, con los contadores del Worker y sin rastreo.** Prueba A/B de dos semanas, portada actual frente a «Desmonta esto», con 10 desmontajes anónimos al día como mucho.

| Métrica | Hoy | Objetivo |
|---|---|---|
| Visitas nuevas que pegan o escriben en el primer minuto | ? | > 40 % |
| Visitas nuevas que ven al menos una pieza suya | ≈ 0 % (muro) | > 30 % |
| Tiempo hasta la primera pieza | — | < 20 s |
| Segunda pegada o pregunta en la misma sesión | — | > 30 % |
| Cuenta creada tras el primer desmontaje | — | > 25 % |
| Vuelta al día siguiente | ? | > 20 % |
| Vuelta a los 7 días | ? | > 10 % |
| Pegadas por usuario activo y semana | — | ≥ 5 |
| Desmontajes compartidos | — | se mide, sin objetivo aún |

**Se descarta** si en dos semanas menos del 15 % de las visitas nuevas pega algo, o si menos del 10 % de quien desmonta vuelve en 7 días.

## 8. Lo que pido a cada uno (decide el fundador)
- **Tecnología:**
  - Una ruta `/desmonta` en el Worker: bajar el texto o los metadatos og, una llamada a la IA con salida JSON (dice, no dice, voces, falta, *and also*) y un cupo anónimo por huella.
  - Decir si Haiku basta para extraer y Sonnet solo para contrastar.
- **Finanzas:** aprobar o no unos 7 USD y unos 560 créditos de Tavily para la prueba de dos semanas.
- **Marca:**
  - Revisar el tono de «lo que no dice», para que no suene a acusación.
  - Revisar la ampliación del movimiento a tres gestos tipográficos.
  - Si discrepamos, va al fundador.
- **Negocio:** que la primera acción no pida cuenta. El cupo de 5 al día se mantiene con cuenta.
- **Diseño web:** arreglar ya el «Tu manerade informarte» en el móvil.
- **Legal (pendiente en CLAUDE.md):** derechos de los editores de prensa antes de reproducir frases de noticias, aunque sean cortas.
