// Prueba de motor/relacionar.js (tuya, quita, propone, entre y une), sin IA real (la IA se simula).
// Uso: node herramientas/motor/relacionar.test.mjs
import { createRequire } from 'module';
import { respuesta } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const R = require('../../motor/relacionar.js'), S = require('../../motor/separar.js'), E = require('../../motor/empezar.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const F = url => ({ medio: 'Banco de España', url, fecha: '2026-11-02', tipo: 'oficial' });
const hecho = (id, enunciado, x) => Object.assign({ id, enunciado, estado: 'confirmado', fuentes: [], huella: S.huellaHecho(enunciado, x && x.cifra, x && x.fecha) }, x);
const proyecto = (id, hechos, relaciones) => Object.assign(E.nuevoProyecto({ id, titulo: id }), { hechos, relaciones: relaciones || [], mod: 1 });

// ---------- tuya y quita no cambian ----------
const p = proyecto('a', [
  hecho('H1', 'El BCE subió los tipos de interés en julio', { fecha: '2026-07', fuentes: [F('https://www.ecb.europa.eu/tipos')] }),
  hecho('H2', 'El euríbor a doce meses cerró octubre en el 2,1 %', { cifra: { valor: 2.1, unidad: '%' }, fecha: '2026-10', fuentes: [F('https://www.bde.es/euribor-octubre')] }),
  hecho('H3', 'La cuota media de una hipoteca variable sube 20 euros al mes', { fecha: '2026-11', fuentes: [F('https://www.bde.es/cuota')] }),
  hecho('H4', 'El euríbor de julio fue el 2,0 %', { estado: 'superado', fuentes: [F('https://www.bde.es/julio')] })
]);
const copia = JSON.stringify(p);
const t1 = R.tuya(p, 'H1', 'H2', 'explica', 'porque sí');
ok(t1.relacion && t1.relacion.sostiene === 'tuya' && t1.relacion.id === 'R1' && R.tuya(p, 'H1', 'H9', 'explica').error && R.tuya(t1.tema, 'H1', 'H2', 'explica').error, 'tuya: igual que antes');
ok(R.quita(t1.tema, 'R1').relaciones.length === 0 && JSON.stringify(p) === copia, 'quita: igual que antes, y no tocan el tema que reciben');

// ---------- propone ----------
ok((await R.propone(p, {})).error === 'sin IA', 'propone sin o.llama: { error: "sin IA" }');
let cuerpo = null;
const IA = { relaciones: [
  { de: 'H1', a: 'H2', tipo: 'explica', porque: 'La subida de tipos del BCE empuja el euríbor', fuente: 'https://ecb.europa.eu/tipos/' },
  { de: 'H2', a: 'H3', tipo: 'consecuencia', porque: 'El euríbor más alto encarece la cuota', fuente: 'https://www.elpais.com/una-que-no-es-de-ellos' },
  { de: 'H2', a: 'H3', tipo: 'amplia', porque: 'Sin fuente' },
  { de: 'H4', a: 'H2', tipo: 'actualiza', porque: 'Un hecho superado', fuente: 'https://www.bde.es/julio' },
  { de: 'H1', a: 'H9', tipo: 'explica', porque: 'No existe', fuente: 'https://www.ecb.europa.eu/tipos' },
  { de: 'H3', a: 'H2', tipo: 'causa', porque: 'Tipo inventado', fuente: 'https://www.bde.es/cuota' },
  { de: 'H3', a: 'H1', tipo: 'ejemplo', porque: 'La cuota es un ejemplo del efecto', fuente: 'https://www.bde.es/cuota' }
] };
const r = await R.propone(p, { llama: async c => { cuerpo = c; return respuesta(IA); } });
ok(cuerpo && !cuerpo.tools && cuerpo.model === 'claude-haiku-5-5' && /H3 · .*cuota/.test(cuerpo.messages[0].content) && !/H4/.test(cuerpo.messages[0].content), 'propone: Haiku sin búsqueda, con los hechos vivos (id, corto, enunciado, fuentes)');
const nuevas = r.relaciones.map(id => r.proyecto.relaciones.find(x => x.id === id));
ok(nuevas.length === 2 && nuevas[0].de === 'H1' && nuevas[0].tipo === 'explica' && nuevas[0].fuentes[0].url === 'https://www.ecb.europa.eu/tipos' && nuevas.every(x => x.sostiene === 'fuente'), 'quedan las que se apoyan en una fuente de sus dos hechos, con sostiene «fuente»');
ok(r.descartadas.length === 5 && r.descartadas.filter(d => /fuente/.test(d.por)).length === 2, 'fuera: la de una fuente ajena, la que no trae fuente, la de un superado, la de un id que no existe y la de un tipo inventado');
const r2 = await R.propone(r.proyecto, { llama: async () => respuesta(IA) });
ok(r2.relaciones.length === 0 && r2.descartadas.some(d => d.por === 'ya está'), 'las que ya están no se repiten');
ok(JSON.stringify(p) === copia && r.usd > 0 && r.proyecto.mod > p.mod, 'propone no muta, sella y dice lo que cuesta');

// ---------- entre y une ----------
const q = proyecto('b', [
  hecho('H1', 'El euríbor a 12 meses terminó octubre en el 2,1 por ciento', { cifra: { valor: 2.1, unidad: 'por ciento' }, fecha: '2026-10', fuentes: [F('https://www.bde.es/euribor-octubre')] }),
  hecho('H2', 'Los alquileres en Madrid subieron un 10 % en un año', { fecha: '2026-09', fuentes: [F('https://www.ine.es/alquiler')] })
]);
const pr = r.proyecto, vacio = proyecto('c', []), borrado = Object.assign(proyecto('d', [hecho('H1', 'El euríbor a doce meses cerró octubre en el 2,1 %', { cifra: { valor: 2.1, unidad: '%' }, fecha: '2026-10' })]), { borrado: true });
const comp = R.entre([pr, q, vacio, borrado]);
ok(comp.length === 1 && comp[0].en.length === 2 && comp[0].en.some(e => e.proyecto === 'a' && e.hecho === 'H2') && comp[0].en.some(e => e.proyecto === 'b' && e.hecho === 'H1'), 'entre: el euríbor de octubre, contado con otras palabras, está en los dos proyectos (y no en el borrado)');
ok(comp[0].corto && R.entre({ temas: [pr, q] }).length === 1 && R.entre([pr]).length === 0, 'entre: con corto, acepta { temas } y sin pareja no da nada');
const u = R.une(pr, q, comp[0].huella);
const hb = u.proyecto.hechos.find(h => h.id === u.hechos[0]);
ok(u.hechos.length === 1 && hb.enunciado.startsWith('El BCE') && hb.desde.proyecto === 'a' && hb.huella, 'une: copia al segundo el hecho que explica el compartido, con su huella y de dónde viene');
ok(u.relaciones.length === 1 && u.proyecto.relaciones[0].de === hb.id && u.proyecto.relaciones[0].a === 'H1' && u.proyecto.n === 3, 'une: la relación queda dentro del segundo proyecto, entre sus hechos');
ok(R.une(pr, u.proyecto, comp[0].huella).hechos.length === 0 && R.une(pr, vacio, comp[0].huella).error && q.hechos.length === 2, 'une: no duplica, pide que el dato esté en los dos y no muta');

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
