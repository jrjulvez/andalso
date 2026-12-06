# Encargo 17: segunda pasada del escenario (06-12-2026)

Vara: `docs/equipo/CONCEPTO.md`. Críticas de la pasada 1 en `docs/equipo/criticas/` (creativo: 2 de 7; diseño: medidas de solapes; estudiante: Lucía, 2.º de Bachillerato). Léelas enteras antes de empezar. Lo que sigue es el resumen y el reparto.

## Lo que coincide en las tres críticas (por orden)

1. **Todos los temas se ven iguales.** Los ejemplos y los siete casos reales salen como el mismo anillo. Cada `docs/contenido/*.json` ya trae `visualizacion` y articular devuelve `escenario`, pero la app los ignora. **Cada tema abre en su forma**: Constantinopla en tiempo o mapa, el libre albedrío en constelación de posturas con dos ejes, Taiwán en actores, Lisboa en mapa, el cielo azul en causa y efecto. Nace como esquema y se transforma con la animación entre vistas que ya existe.
2. **Lo que crece no se ve crecer.** Al tirar de un hilo, la cámara se aleja hasta lo ilegible y lo nuevo cae fuera de la vista: «parece que no ha pasado nada». Lo correcto:
   - la pregunta se convierte en nodo;
   - las piezas nuevas nacen con un halo de «nuevo» que dura unos segundos;
   - la cámara va a lo nuevo, sin alejarse por debajo de un zoom legible.
3. **Traer choca con un muro.** «Traer» abre correo y contraseña y borra lo escrito. Lo correcto:
   - si la frase coincide con un ejemplo, se abre ese;
   - si no, nace la semilla con sus huecos (lo que se sabe sin IA) y después aparece «para que crezca, entra» con el texto conservado;
   - nunca se borra lo escrito.
4. **Las opciones no son personales.** Los hilos de los ejemplos son fijos (con Buenos Aires · Derecho sale «Tu examen · 2.º de Bachillerato»). Con IA real salen plantillas («¿Cómo llegó Pienso, luego existo a la Hispania romana?», gramática rota). El perfil no se ve en el móvil. Lo correcto:
   - el perfil a la vista al entrar, en una línea con tres botones (Bachillerato / universidad / por curiosidad) y dónde vives;
   - al tocar, los hilos cambian al momento;
   - no se supone nada que la persona no haya dicho;
   - no se fuerza España fuera de época.
5. **El esquema no aguanta crecer y se pisa.** Lo ha medido diseño:
   - los rótulos de anillo quedan a 49–195 px de su grupo y se meten en la cabecera y la franja;
   - con 27 ideas se salen 24;
   - hay ideas sin rótulo y textos cortados con «…»;
   - el zoom y la columna de vistas tapan ideas.
6. **Móvil.** La cabecera ocupa 410 de 844 px y el esquema queda en unos 190 px visibles, convertido en lista. La ficha se abre tapada a medias. «Ponte a prueba» queda fuera de pantalla y su cajón tapa los huecos.
7. **«Es así» en todo.** Sale en Descartes y en el cielo azul. Una pregunta o una idea filosófica no es un hecho: su centro es «lo que se sabe y lo que no» o «las posturas».
8. **Volver.** Lo que haces en los ejemplos no se guarda. Al volver, «Te dejaste a medias…». Nada de rachas.

## Reparto (cada uno solo toca sus archivos)

- **Visor** (`mesa/escenario/esquema/`): los 10 arreglos de `criticas/pasada1-diseno.md` y lo que pide la app para los puntos 1 y 2:
  - transformación al abrir en la forma del tema;
  - `enfoca(ids)` / halo de nuevas;
  - zoom mínimo legible;
  - la constelación con dos ejes y polos;
  - el móvil con el esquema como esquema (no lista) y al menos 420 px visibles.

  Mantén la API y que pase `herramientas/pruebas/esquema.js`.
- **App** (`mesa/escenario/index.html`, `app.js`, `sw.js`): los puntos 1, 3, 4 (perfil en la app), 6 (cabecera plegable, ficha a pantalla completa, «Ponte a prueba» visible) y 8. Usa el visor solo por su API. Si necesitas algo nuevo del visor, pídemelo y lo coordino.
- **Hilos** (`motor/hilos.js` y sus pruebas): punto 4 en el motor:
  - sin suposiciones de perfil;
  - el ancla de época (nada de España en una idea sin época ni lugar);
  - gramática (ninguna plantilla con huecos mal rellenos);
  - los hilos de los ejemplos generados por el motor con el perfil, no fijos.
- **Articular** (`motor/articular.js`, cuando termine el agente de fuentes): punto 7, el centro según el tipo.

## Pendiente para después (no ahora)

- Un «Ponte a prueba» tipo PAU que corrija lo que escribes (gasta IA: hay que medir el coste antes).
- Ejemplos del temario de Historia de España (siglos XIX y XX).
- El primer tema sin gastar cupo, que necesita cambiar `proxy/` (propuesta en `16-ESCENARIO.md`).

## Reglas

- Nada a main.
- No tocar `proxy/`.
- Sin llamadas de IA salvo las justas para comprobar (como mucho 10 en total, por el carril de evaluación).
- Capturas en escritorio 1440x900 y móvil 390x844 de: primera visita, tirar de un hilo, cada ejemplo en su forma, traer algo nuevo sin cuenta, y el perfil cambiando los hilos.
- No hagáis commits: los hago yo.
