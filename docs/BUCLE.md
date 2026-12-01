# Registro del bucle

Una entrada por vuelta. El método está en [METODOLOGIA.md](METODOLOGIA.md). Los datos y capturas de cada vuelta, en `docs/bucle/vN/`.

| Vuelta | Fecha | Palanca | Cambio | E1 | E2 | E3 | E4 | E5 | E6 | E7 | Media | Coste | Decisión |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 01-12-2026 | — | Instrumentación: ejecutor, capturas y juez probados en simulado | — | — | — | — | — | — | — | — | 0 | A la espera del acceso de evaluación |

## Cómo se ejecuta una vuelta
1. `python3 -m http.server 8767` en la raíz.
2. `node herramientas/bucle/ejecuta.mjs --vuelta N` (IA real; gasta de la invitación «bucle»).
3. `node herramientas/bucle/captura.mjs --vuelta N`.
4. Juez ciego con `herramientas/bucle/JUEZ.md`.
5. Anotar aquí la vuelta y decidir la palanca de la siguiente.
