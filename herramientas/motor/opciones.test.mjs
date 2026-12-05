// Prueba de motor/opciones.js con el ejemplo y los seis recorridos (IA simulada). Uso: node herramientas/motor/opciones.test.mjs
import { createRequire } from 'module';
import fs from 'fs';
import { RECORRIDOS, VIVIENDA, respuesta } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const E = require('../../motor/empezar.js'), O = require('../../motor/opciones.js'), V = require('../../motor/vistas.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05';
const ejemplo = E.aNucleo2(JSON.parse(fs.readFileSync(new URL('../../app/datos/ejemplo-euribor.json', import.meta.url))).tema);
const proyectos = { ejemplo };
for (const r of RECORRIDOS) proyectos[r.id] = (await E.empezar(null, r.comienzo, { hoy: HOY, modo: r.modo, llama: async () => respuesta(r.ia) })).proyecto;
proyectos.vivienda = (await E.empezar(null, VIVIENDA.comienzo, { hoy: HOY, llama: async () => respuesta(VIVIENDA.ia) })).proyecto;
const listas = {};
for (const [id, p] of Object.entries(proyectos)) {
  const ops = O.opciones(p, { hoy: HOY }); listas[id] = ops;
  const v = O.valida(p, ops);
  ok(v.ok, `${id}: ${ops.length} opciones, al menos una construye y una no gasta, nombra ids que existen, sin cifras ni nombres de fuera, en su asunto${v.ok ? '' : ' → ' + v.problemas.join(' · ')}`);
  console.log('       ' + ops.map(o => `${o.texto} [${o.gasta ? o.usd + ' USD' : 'gratis'}${o.vista ? ', ' + o.vista : ''}]`).join(' · '));
}
// regla 6: dos proyectos distintos no reciben la misma lista
const firmas = Object.values(listas).map(l => l.map(o => o.texto).sort().join('|'));
ok(new Set(firmas).size === firmas.length, 'regla 6: ninguna lista repetida entre los ocho proyectos');
const textos = Object.values(listas).flat().map(o => o.texto.toLowerCase());
ok(!textos.some(t => /colaps|red electrica|red eléctrica/.test(t)), 'ninguna opción fuera de su asunto: «cómo colapsó la red» no sale en vivienda, euríbor, pensiones, la sala, los apuntes ni el plan');
ok(!textos.some(t => O.GENERICAS.test(t.normalize('NFD').replace(/[̀-ͯ]/g, ''))), 'ninguna pregunta genérica de chat («¿quieres saber más?», «explorar»…)');
ok(!textos.some(t => /ancelotti|5 %|20 %|2028/.test(t)), 'los hilos que meten nombres o cifras que el proyecto no tiene (Ancelotti, el 5 %, el 20 %) se quedan fuera');
// regla 5: vista, gasta y usd, del código
const op = listas.whatsapp.find(o => o.accion.op === 'investigar');
ok(op && op.gasta === 'hilo' && op.usd === O.USD.hilo['claude-haiku-5-5'] && listas.whatsapp.filter(o => !o.gasta).every(o => o.usd === 0), 'regla 5: lo que gasta y cuánto lo pone el código');
ok(O.valida(ejemplo, listas.ejemplo.map(o => Object.assign({}, o, { usd: 0, gasta: o.gasta }))).problemas.some(p => /regla 5/.test(p)) || !listas.ejemplo.some(o => o.gasta), 'valida detecta un coste que no es el del código');
// lo que vence pronto sale primero, y con su fecha
ok(listas.whatsapp[0].texto === '17 de diciembre: Reunión del BCE' && listas.whatsapp[0].deja === 'fecha' && !listas.whatsapp[0].gasta, 'lo que vence pronto va primero: «17 de diciembre: Reunión del BCE», gratis hoy');
ok(listas.plan.some(o => o.texto === 'Monta los días, del 20 de diciembre al 6 de enero' && o.accion.op === 'lamina'), 'el plan: «Monta los días, del 20 de diciembre al 6 de enero»');
ok(listas.estudio.some(o => o.texto === 'Llena «Antecedentes»') && listas.estudio.some(o => o.accion.op === 'repasar'), 'el tema de estudio: «Llena «Antecedentes»» y «Ponte a prueba»');
// los huecos de las vistas: los mismos tipos que alPedir
const hueco = listas.ejemplo.find(o => o.accion.hueco);
ok(hueco && ['hueco', 'sin-fecha', 'suelto', 'eslabon', 'antes', 'despues', 'encaja', 'sin-lugar', 'investigar', 'puente'].includes(hueco.accion.hueco.tipo) && hueco.accion.hueco.pregunta, `un hueco de las vistas, con el tipo de alPedir (${hueco && hueco.accion.hueco.tipo})`);
// entre proyectos: el mismo hecho por su huella
const ipc = proyectos.pregunta.hechos.find(h => h.corto === 'IPC de noviembre');
const conOtro = O.opciones(proyectos.pregunta, { hoy: HOY, otros: [{ id: ejemplo.id, titulo: ejemplo.titulo, huellas: [ipc.huella] }] });
ok(conOtro.some(o => o.accion.op === 'unir' && o.texto.includes('El euríbor y tu hipoteca')) && O.valida(proyectos.pregunta, conOtro, { otros: [{ titulo: ejemplo.titulo }] }).ok, '«Une con «El euríbor y tu hipoteca»»: lo que comparte con otro proyecto');
// el primer tiempo: plantillas por tipo, con las palabras del comienzo
const f = O.deForma('partido', { texto: 'Real Madrid - Atlético de Madrid de esta jornada', id: 'e1' });
ok(f.length === 3 && f[0].texto === 'Pon tu once del Real Madrid' && f.every(o => o.nombra[0] === 'e1'), 'deForma: «Pon tu once del Real Madrid», nombrando la entrada');
ok(O.deForma('plan', 'Navidad en Madrid con niños').some(o => o.deja === 'obra') && O.deForma('cita', '«x y z» Borges').some(o => !o.gasta), 'deForma: una construye y una no gasta');
// un desgranado sin hechos todavía: las de forma
const vacio = (await E.incorporaEnProyecto(null, { tipo: 'tema', original: 'Bizancio', afirmaciones: [], premisa: null, grano: [], dicho: [], paja: [], hilos: [], piezas: [], obra: null, puerta: 'desgranar', entrada: { id: 'e9', tipo: 'tema' } })).proyecto;
const ov = O.opciones(vacio, { hoy: HOY });
ok(ov.length === 3 && O.valida(vacio, ov).ok, 'sin hechos todavía: tres de forma, con las palabras del comienzo');
// motor/vistas.huecos, cuando exista, manda (contrato § 3.8)
if (typeof V.huecos === 'function') ok(Array.isArray(V.huecos(ejemplo)), 'usa vistas.huecos de la secundaria');
else console.log('(aviso) motor/vistas.js aún no tiene huecos(): opciones usa su sustituto con los mismos tipos');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
