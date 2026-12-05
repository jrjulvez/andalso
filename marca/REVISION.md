# Lista de control de marca

Con ella se aprueba o se devuelve cualquier trabajo: pantallas de `mesa/index.html`, páginas públicas del Worker, la extensión, las páginas legales, los correos, los textos y los lanzamientos.

**Niveles**
- 🔴 **Bloqueante**: no sale así. Rompe un principio, una decisión del fundador o la confianza.
- 🟠 **A corregir**: sale, pero se arregla en la siguiente entrega.
- 🟡 **Sugerencia**: lo haría más fuerte.

**Cómo se revisa**: capturas en escritorio (1440×900) y en móvil (390×844, táctil) de cada pantalla tocada, con la API simulada (`page.route` sobre `https://api.andalso.news/**`), y lectura de todos los textos nuevos.

## 1. Principios (todo es 🔴)
- [ ] Ninguna foto de personas, tampoco de espaldas, de lejos ni en multitud.
- [ ] Ningún nombre de persona privada en ejemplos, maquetas, capturas ni datos de prueba.
- [ ] Neutralidad: ningún texto de la interfaz toma partido ni ironiza sobre un partido, un gobierno o una institución.
- [ ] Ningún dato presentado como hecho sin su fuente.
- [ ] Nada inventado presentado como real: noticias, cifras de uso, testimonios ni «en 6 medios».
- [ ] Las fotos llevan licencia abierta y crédito visible.

## 2. Identidad gráfica
| Comprobación | Nivel si falla |
|---|---|
| El logotipo es el de `IDENTIDAD.md §2`: Gloock en minúscula y la raya en su color y proporción. Ni rotulador, ni flúor, ni Instrument Sans. | 🔴 |
| Nada de lo rechazado por el fundador: corcho y chinchetas, flúor, rojo saturado, diseño plano o achatado, paneles que no se tocan, lienzo móvil en la portada. | 🔴 |
| Nada que huela a plantilla: píldoras, controles segmentados, tarjetas redondeadas con sombra iguales, filas de tres tarjetas, versalitas grises, iconos de librería o degradados. | 🔴 en pantallas nuevas, 🟠 en lo heredado |
| Un solo acento, el verde, y solo para lo tuyo, la acción principal y lo nuevo. | 🟠 |
| Cada familia tipográfica en su papel (`IDENTIDAD.md §3`). | 🟠 |
| La jerarquía va por tamaño. Una acción principal por bloque; las demás, texto subrayado. | 🟠 |
| La lectura va a 19/1,58 con un ancho máximo de 64 caracteres. | 🟠 |
| La raya solo marca lo de la persona. La IA, en tinta. | 🟠 |
| Fotos en blanco y negro con un solo tratamiento, y solo donde aportan. | 🟠 |
| Contraste AA en todo el texto, incluido el de los paneles oscuros. | 🟠 |
| En el móvil: una columna, objetivos de 44 px, sin solapes ni textos cortados («Buscar en el map»). | 🟠 |
| Ningún texto girado (rótulos en vertical o inclinados): huele a plantilla y se lee mal en el móvil. | 🟠 |
| Movimiento solo el de `IDENTIDAD.md §8`, y se respeta `prefers-reduced-motion`. | 🟡 |

## 3. Voz
| Comprobación | Nivel |
|---|---|
| «and also» en minúscula siempre. | 🔴 |
| Sin palabras prohibidas ni nombres retirados (`VOZ.md`): mesa, corcho, clavar, cajón, «Tu composición»… | 🟠 |
| Sin emojis ni exclamaciones. Comillas latinas y castellano de España. | 🟠 |
| Cada situación con su tono (`VOZ.md`): error con salida, cupo sin castigo, vacío con invitación. | 🟠 |
| Humor seco como mucho una vez por pantalla y nunca a costa de una de las partes. | 🟠 |
| Los botones llevan verbo. Mayúscula solo al principio. | 🟡 |

## 4. Producto
| Comprobación | Nivel |
|---|---|
| Una puerta para cada cosa: un campo, un bolsillo, una barra de preguntas. | 🟠 |
| La IA enseña lo que hace y no coloca nada sin un gesto de la persona. | 🟠 |
| Ningún mecanismo de los de «no haría nunca» (`PRODUCTO.md`). | 🔴 |
| Lo que se comparte (página, imagen, texto) lleva la identidad y «Compón el tuyo». | 🔴 si sale fuera con otra marca |
| Los momentos de verdad tocados cumplen su regla (`PRODUCTO.md`). | 🟠 |

## 5. Formato del informe
```
# Revisión de marca · <qué> · <fecha>
Veredicto: Aprobado | Aprobado con cambios | Devuelto
## Cumple
- …
## Rompe la marca
| # | Nivel | Dónde (captura o cita) | Qué pasa | Cómo arreglarlo |
## Sugerencias
```
Los informes se guardan en `marca/REVISION-AAAA-MM-DD.md` y sus capturas en `marca/capturas/revision/`.
