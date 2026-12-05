// Prueba de motor/investigar.js, sin IA real (la IA se simula).
// Uso: node herramientas/motor/investigar.test.mjs
import { createRequire } from 'module';
import { respuesta } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const I = require('../../motor/investigar.js'), E = require('../../motor/empezar.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05';
const F = (medio, url, fecha) => ({ medio, url, fecha, tipo: 'oficial' });

// un proyecto pequeño de euríbor (datos de prueba)
const base = () => {
  const p = E.nuevoProyecto({ id: 'prueba', titulo: 'El euríbor y mi hipoteca' });
  p.hechos = [
    { id: 'H1', enunciado: 'El euríbor a doce meses cerró octubre en el 2,1 %', corto: 'Euríbor de octubre', cifra: { valor: 2.1, unidad: '%' }, fecha: '2026-10', estado: 'confirmado', fuentes: [F('Banco de España', 'https://www.bde.es/x', '2026-11-02')], de: [], origen: 'separar' },
    { id: 'H2', enunciado: 'El BCE mantuvo los tipos de interés en su reunión de octubre', corto: 'BCE mantiene tipos', fecha: '2026-10-30', estado: 'confirmado', fuentes: [F('BCE', 'https://www.ecb.europa.eu/x', '2026-10-30')], de: [], origen: 'separar' },
    { id: 'H3', enunciado: 'El Banco de España publica el euríbor de noviembre el 2 de diciembre', corto: 'Euríbor de noviembre', fecha: '2026-12-02', vence: '2026-12-02', estado: 'confirmado', fuentes: [F('Banco de España', 'https://www.bde.es/y', '2026-11-20')], de: [], origen: 'separar' },
    { id: 'H4', enunciado: 'El euríbor a doce meses cerró agosto en el 2,0 %', corto: 'Euríbor de agosto', cifra: { valor: 2, unidad: '%' }, fecha: '2026-08', estado: 'confirmado', fuentes: [F('Banco de España', 'https://www.bde.es/z', '2026-09-02')], de: [], origen: 'separar' },
    { id: 'H5', enunciado: 'El euríbor a doce meses cerró septiembre en el 2,05 %', corto: 'Euríbor de septiembre', cifra: { valor: 2.05, unidad: '%' }, fecha: '2026-09', estado: 'confirmado', fuentes: [F('Banco de España', 'https://www.bde.es/w', '2026-10-02')], de: [], origen: 'separar' }
  ];
  p.hilos = [
    { id: 'L1', pregunta: '¿Cuánto cerró el euríbor a doce meses en octubre?', desde: 'H2', estado: 'abierto', resultado: null },
    { id: 'L2', pregunta: '¿Cuánto sube una cuota media de hipoteca variable?', desde: 'H1', estado: 'abierto', resultado: null }
  ];
  p.n = 5; return p;
};
let llamadas = 0;
// la consulta fija de una serie (motor/fijas.js, 11c) no es la búsqueda de investigar: aquí contesta sin dato y no cuenta como búsqueda
const FJ = require('../../motor/fijas.js');
const llamaCon = j => async cuerpo => { llamadas++; if (cuerpo.system === FJ.SISTEMA) return respuesta({ valor: null }); if (cuerpo.tools) { llama.busca = (llama.busca || 0) + 1; llama.ultimo = cuerpo; return respuesta(j); } return respuesta({ relacion: 'distintos' }); };
const llama = {};

// ---------- el atajo: si el proyecto ya lo sabe, no llama ----------
let p0 = base(); const copia = JSON.stringify(p0);
llamadas = 0;
let r = await I.investigar(p0, { hilo: 'L1' }, { llama: llamaCon({}), hoy: HOY });
ok(!r.error && llamadas === 0 && r.usd === 0 && r.hechos.includes('H1') && r.informe.yaLoSabia, 'atajo: el hilo «¿cuánto cerró el euríbor en octubre?» ya lo contesta H1, sin llamar y gratis');
ok(r.proyecto.hilos.find(l => l.id === 'L1').estado === 'investigado' && r.proyecto.hilos.find(l => l.id === 'L1').resultado.hechos.includes('H1'), 'atajo: el hilo queda investigado y apunta a lo que ya había');
ok(JSON.stringify(p0) === copia, 'no toca el proyecto que recibe');
r = await I.investigar(base(), { hueco: { tipo: 'hueco', desde: 'H4', hasta: 'H1', pregunta: '¿Qué pasó entre agosto y octubre?' } }, { hoy: HOY });
ok(!r.error && JSON.stringify(r.hechos) === '["H5"]' && r.usd === 0, 'atajo: el hueco entre agosto y octubre ya lo llena el hecho de septiembre (sin IA)');
r = await I.investigar(base(), { hilo: 'L2' }, { hoy: HOY });
ok(r.error === 'sin IA', 'sin o.llama y sin saberlo: { error: "sin IA" }');
ok((await I.investigar(base(), { hilo: 'L9' }, {})).error && (await I.investigar(base(), {}, {})).error, 'un hilo que no existe o un pedido vacío: error claro');

// ---------- investigar de verdad (IA simulada) ----------
const J = {
  hechos: [
    { enunciado: 'La cuota media de una hipoteca variable de 150.000 euros sube unos 20 euros al mes con el euríbor de octubre', corto: 'Subida de la cuota', cifra: { valor: 20, unidad: 'euros' }, fecha: '2026-11', cambia: false, fuentes: [{ medio: 'Banco de España', url: 'https://www.bde.es/cuota', fecha: '2026-11-05' }], piezas: ['Hipoteca variable'] },
    { enunciado: 'Las hipotecas variables se revisan cada seis o doce meses con el euríbor', corto: 'Revisión de hipotecas', cambia: false, fuentes: [{ medio: 'Banco de España', url: 'https://www.bde.es/revision', fecha: '2025-03-01' }] },
    { enunciado: 'Un dato sin fuente que no debe entrar', fuentes: [] },
    { enunciado: 'El diferencial medio que ofrecen los bancos es del 0,6 %', cifra: { valor: 0.6, unidad: '%' }, cambia: true, fuentes: [{ medio: 'Banco de España', url: 'https://www.bde.es/viejo', fecha: '2024-01-10' }] }
  ],
  relaciones: [
    { de: 'H1', a: 'n1', tipo: 'consecuencia', porque: 'La subida del euríbor encarece la cuota', fuentes: [{ medio: 'Banco de España', url: 'https://www.bde.es/cuota', fecha: '2026-11-05' }] },
    { de: 'n2', a: 'n1', tipo: 'explica', porque: 'Sin fuente: no debe entrar' },
    { de: 'n2', a: 'H1', tipo: 'amplia', porque: 'Explica cuándo afecta el euríbor' },
    { de: 'n1', a: 'H99', tipo: 'amplia', porque: 'Un id que no existe' },
    { de: 'H1', a: 'H2', tipo: 'explica', porque: 'Entre dos que ya estaban: no es lo que se ha traído', fuentes: [{ medio: 'BCE', url: 'https://www.ecb.europa.eu/x', fecha: '2026-10-30' }] }
  ],
  voces: [{ quien: 'Asociación de usuarios de banca', dice: 'Pide revisar la cuota antes de la renovación', fuente: { medio: 'Banco de España', url: 'https://www.bde.es/voz', fecha: '2026-11-06' } }],
  hilos: ['¿Cuántas hipotecas variables hay en España?']
};
llamadas = 0; llama.busca = 0; p0 = base();
r = await I.investigar(p0, { hilo: 'L2' }, { llama: llamaCon(J), hoy: HOY, modelo: 'claude-haiku-5-5' });
ok(!r.error && llama.busca === 1 && r.informe.llamadas === llamadas, 'una sola búsqueda (y el informe cuenta también los arbitrajes de la memoria: ' + llamadas + ' llamadas)');
ok(llama.ultimo.tools[0].allowed_domains.includes('bde.es') && /H1/.test(JSON.stringify(llama.ultimo.messages)) && llama.ultimo.model === 'claude-haiku-5-5', 'la llamada busca en dominios fiables, lleva el hecho de partida y el modelo pedido');
const nuevos = r.hechos.map(id => r.proyecto.hechos.find(h => h.id === id));
ok(nuevos.length === 2 && nuevos.every(h => h.origen === 'investigar' && h.fuentes.length && h.huella), 'entran los dos hechos con fuente, con origen «investigar»');
ok(r.informe.descartados.length === 2 && r.informe.descartados.some(d => /sin fuente/.test(d.por)) && r.informe.descartados.some(d => /reciente/.test(d.por)), 'fuera: el que no trae fuente y el de lo que cambia con fuente vieja');
const cuota = nuevos.find(h => /cuota/.test(h.enunciado));
ok(cuota && cuota.corto === 'Subida de la cuota' && cuota.cifra && cuota.cifra.valor === 20 && cuota.fecha === '2026-11', 'el hecho nuevo trae corto, cifra y fecha');
const rels = r.relaciones.map(id => r.proyecto.relaciones.find(x => x.id === id));
ok(rels.length === 2 && rels.some(x => x.de === 'H1' && x.a === cuota.id && x.tipo === 'consecuencia') && rels.some(x => x.tipo === 'amplia' && x.a === 'H1' && x.fuentes.length), 'relaciones: la causal con su fuente y la «amplía» con la fuente de su hecho');
ok(!rels.some(x => x.tipo === 'explica'), 'la causal sin fuente no entra (coincidir no es causar), ni la que apunta a un id que no existe, ni la que solo une dos viejos');
ok(rels.every(x => x.sostiene === 'fuente' && x.porque), 'cada relación con su porqué y sostenida por fuente');
const l2 = r.proyecto.hilos.find(l => l.id === 'L2');
ok(l2.estado === 'investigado' && l2.resultado.hechos.length === 2 && l2.resultado.relaciones.length === 2, 'el hilo queda investigado con lo que trajo');
ok(r.proyecto.hilos.some(l => /hipotecas variables hay/.test(l.pregunta) && l.desde === 'H1') && r.proyecto.voces.some(v => v.hilo === 'L2' && v.quien), 'los hilos nuevos salen del hecho de partida; la voz apunta al hilo');
ok(r.proyecto.entradas.length === 0 && r.usd > 0 && r.proyecto.mod > p0.mod, 'investigar no crea entradas; cuesta algo y sella el proyecto');

// una pregunta suelta crea su hilo
llamadas = 0;
r = await I.investigar(base(), { pregunta: '¿Qué banco central fija los tipos de interés?' }, { llama: llamaCon({ hechos: [], relaciones: [] }), hoy: HOY });
ok(!r.error && r.proyecto.hilos.some(l => l.id === 'L3' && l.estado === 'investigado'), 'una pregunta suelta queda como hilo investigado (aunque no traiga nada)');

// ---------- un pendiente que vence ----------
const V = { hechos: [{ enunciado: 'El euríbor a doce meses cerró noviembre en el 2,2 %', corto: 'Euríbor de noviembre', cifra: { valor: 2.2, unidad: '%' }, fecha: '2026-11', cambia: false, fuentes: [{ medio: 'Banco de España', url: 'https://www.bde.es/nov', fecha: '2026-12-02' }] }], relaciones: [{ de: 'n1', a: 'H3', tipo: 'actualiza', porque: 'Ya se ha publicado el dato', fuentes: [{ medio: 'Banco de España', url: 'https://www.bde.es/nov', fecha: '2026-12-02' }] }] };
const almacen = new Map(), cache = { get: k => almacen.get(k), put: (k, v) => almacen.set(k, v) };
llamadas = 0; llama.busca = 0;
r = await I.investigar(base(), { vence: 'H3' }, { llama: llamaCon(V), hoy: HOY, cache });
const h3 = r.proyecto.hechos.find(h => h.id === 'H3');
ok(!r.error && llama.busca === 1 && h3.estado === 'superado' && h3.comprobado && r.informe.vence.superado, 'el pendiente vencido se comprueba: llega el dato y el viejo queda superado');
ok(r.proyecto.relaciones.some(x => x.tipo === 'actualiza' && x.a === 'H3'), 'y queda la relación «actualiza»');
r = await I.investigar(base(), { vence: 'H3' }, { llama: llamaCon(V), hoy: HOY, cache });
ok(llama.busca === 1 && r.informe.cache, 'el mismo pendiente, el mismo día y en otro proyecto: sale de la caché, sin llamar');
// sigue igual: queda comprobado y deja de esperar
r = await I.investigar(base(), { vence: 'H3' }, { llama: llamaCon({ hechos: [{ enunciado: 'El Banco de España publica el euríbor de noviembre el 2 de diciembre', fecha: '2026-12-02', fuentes: [{ medio: 'Banco de España', url: 'https://www.bde.es/y', fecha: '2026-12-02' }] }], relaciones: [] }), hoy: HOY });
const h3b = r.proyecto.hechos.find(h => h.id === 'H3');
ok(!r.error && h3b.estado !== 'superado' && h3b.comprobado && !h3b.vence, 'si sigue igual: comprobado hoy y ya no espera');

// «Comprueba a los once»: un comprobar nunca toma el atajo
llama.busca = 0;
r = await I.investigar(base(), { hueco: { tipo: 'comprobar', ids: ['H1', 'H2'] } }, { llama: llamaCon({ hechos: [], relaciones: [] }), hoy: HOY });
ok(!r.error && llama.busca === 1 && /H1/.test(llama.ultimo.messages[0].content[0].text) && /Siguen/.test(llama.ultimo.messages[0].content[0].text), 'comprobar varios hechos: siempre busca, con la pregunta de si siguen siendo ciertos');

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
