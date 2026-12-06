// Una llamada de motor/articular.js con el modelo que digas, para comparar Haiku y Sonnet con la misma entrada.
// Uso: BUCLE_CODIGO="$(cat <archivo privado>)" node herramientas/bucle/articular-modelo.mjs sonnet "entrada" nombre
// Guarda docs/bucle/escenario/<nombre>-<modelo>.txt y .json (tiempo, tokens, USD, ideas, descartadas). No imprime el código.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(import.meta.url), AR = require('../../motor/articular.js');
const [m, entrada, nombre] = process.argv.slice(2), modelo = m === 'sonnet' ? 'claude-sonnet-5-5' : 'claude-haiku-5-5';
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../docs/bucle/escenario');
const perfil = { donde: 'España', estudia: 'Historia y Filosofía en 2.º de Bachillerato', otros: [], antes: [] };
const t0 = Date.now(), cu = AR.cuerpo(entrada, { perfil, modelo, max_tokens: 5000 });
const r = await fetch('https://api.andalso.news/', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + (process.env.BUCLE_CODIGO || '') } /* carril de evaluación: sin origen (docs/METODOLOGIA.md §8) */, body: JSON.stringify(cu) });
const j = await r.json().catch(() => ({})), txt = AR.textoRespuesta(j);
fs.writeFileSync(path.join(dir, `${nombre}-${m}.txt`), txt);
let es = null; try { es = AR.lee(txt, { entrada }); } catch (e) {}
const c = AR.coste(j, modelo, t0), out = { modelo, estado: r.status, coste: c, ideas: es ? es.ideas.length : 0, relaciones: es ? es.relaciones.length : 0, descartadas: es ? es.verificacion.descartadas.length : 0, papeles: es ? es.papeles.map(p => p.nombre) : [], escenario: es && es.escenario.principal, titulo: es && es.titulo };
fs.writeFileSync(path.join(dir, `${nombre}-${m}.json`), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
