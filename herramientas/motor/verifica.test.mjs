// Prueba de motor/verifica.js y motor/series.js (segunda vuelta, 11b), sin IA ni red: o.lee va simulado.
// Uso: node herramientas/motor/verifica.test.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const VE = require('../../motor/verifica.js'), SER = require('../../motor/series.js'), S = require('../../motor/separar.js'), MEM = require('../../motor/memoria.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };

// ---------- las cifras, en español y en inglés ----------
const c = (valor, extra) => Object.assign({ valor, unidad: '%' }, extra);
ok(VE.cifraEn(c(3.314), 'stood at 3.314% in November') && VE.cifraEn(c(3.314), 'se sitúa en el 3,314 %') && !VE.cifraEn(c(3.347), 'stood at 3.314% in November'), '3,314 = 3.314, y el 3,347 no está donde pone 3.314');
ok(VE.cifraEn(c(3.31), 'el 3,314 %') && !VE.cifraEn(c(3.314), 'el 3,31 %') && !VE.cifraEn(c(4), 'el 4,1 %'), 'el redondeo de componer: un 3,31 vale para un 3,314; al revés no, y un 4 entero no vale para un 4,1');
ok(VE.cifraEn({ valor: 150000, unidad: '€' }, 'una hipoteca de 150.000 euros') && VE.cifraEn({ valor: 89, hasta: 103, unidad: '€/mes' }, 'entre 89 y 103 euros') && !VE.cifraEn({ valor: 89, hasta: 110, unidad: '€/mes' }, 'entre 89 y 103 euros'), 'miles con punto y horquillas: las dos puntas tienen que estar');
ok(VE.cifraEn(c(14.2), 'entre el 8,8 y el 14,2 por ciento') && VE.cifraEn(c(4.1), 'IPC&nbsp;4,1&#37;'), 'por ciento y entidades HTML');
ok(VE.dichoEn({ enunciado: 'La primera versión del texto es de Don Herold, en College Humor, en 1931.' }, "Don Herold published I'd Pick More Daisies in College Humor in December 1931; the first known version of the text.") && !VE.dichoEn({ enunciado: 'El texto es de Jorge Luis Borges, de 1985.' }, 'Don Herold, College Humor, 1931'), 'un dato bueno sin cifra: sus fechas y la mitad de sus palabras');

// ---------- las series ----------
const id = t => (SER.de(t)[0] || {}).id;
ok(id('el euríbor se ha disparado al 4%') === 'euribor' && id('El IPC adelantado de noviembre fue del 4,1 %') === 'ipc-adelantado' && id('el paro juvenil ha bajado a la mitad desde 2020') === 'paro-menores-25' && id('La tasa de paro de la EPA bajó') === 'paro-epa' && id('las pensiones suben un 3,5 % con la media del IPC') === 'pensiones' && id('El SMI sube a 1.184 euros') === 'smi' && id('La inflación de la zona euro fue del 4,0 %') === 'ipca-zona-euro', 'las series de un texto: euríbor, IPC adelantado, paro juvenil, paro EPA, pensiones, SMI, zona euro');
ok(!SER.deHecho({ enunciado: 'El 62,5 % de las nuevas hipotecas firmadas en septiembre de 2026 fueron a tipo variable, la mayoría referenciadas al euríbor.', cifra: c(62.5) }) && SER.deHecho({ enunciado: 'En noviembre de 2025 el euríbor estaba en el 2,217%.', cifra: c(2.217) }).id === 'euribor' && !SER.deHecho({ enunciado: 'El BCE puede subir 25 puntos básicos el euríbor', cifra: { valor: 25, unidad: 'puntos básicos' } }), 'un hecho es de la serie si su cifra es de la serie (unidad y cerca de su nombre), no si la nombra de lejos');
ok(SER.periodoDe(SER.POR_ID.get('euribor'), '2026-11') === 'noviembre de 2026' && SER.periodoDe(SER.POR_ID.get('paro-epa'), '2026-09') === 'tercer trimestre de 2026' && SER.periodoDe(SER.POR_ID.get('pensiones'), '2027-01') === '2027', 'el periodo de cada serie, dicho en palabras');
ok(SER.SERIES.every(s => s.definicion && s.organismo && /^https:\/\//.test(s.pagina) && s.sale && s.dominios.length) && /euribor: Euríbor a un año/.test(S.REGLAS('2026-12-05')), 'cada serie con su definición, organismo, página oficial y cuándo sale; separar y desgranar las reciben en sus instrucciones');

// ---------- verificar una separación: lo que se lee, lo que no, y el tope ----------
const TEXTOS = { 'https://www.bde.es/nota': 'The 12-month EURIBOR stood at 3.314% in November', 'https://www.rankia.com/x': 'el euríbor cierra en el 3,347 % provisional' };
let leidas = 0; const lee = async u => { leidas++; if (TEXTOS[u]) return { titulo: '', texto: TEXTOS[u] }; throw new Error('no'); };
const H = (id, enunciado, valor, urls, extra) => Object.assign({ id, enunciado, corto: '', cifra: c(valor), fecha: '2026-11', fuentes: urls.map(u => ({ medio: S.medioDe(u), url: u, fecha: '2026-12-01', tipo: S.tipoFuente(u, enunciado) })), de: [], corrige: '' }, extra);
const sep = { afirmaciones: [{ id: 'a1', veredicto: 'no es así' }], grano: [H('h1', 'El euríbor cerró noviembre de 2026 en el 3,314 %, según el Banco de España.', 3.314, ['https://www.bde.es/nota'], { de: ['a1'], corrige: 'a1' }), H('h2', 'El euríbor cerró noviembre en el 3,347 %, según el Banco de España.', 3.347, ['https://www.bde.es/nota', 'https://www.rankia.com/x']), H('h3', 'El IPC adelantado de noviembre fue del 4,1 %, según el INE.', 4.1, ['https://www.ine.es/roto'])] };
sep.grano.forEach(h => { h.estado = S.estadoHecho(h); });
const r = await VE.verificaSeparacion(sep, { lee, hoy: '2026-12-05' });
const [h1, h2, h3] = sep.grano;
ok(h1.verificada === true && h1.estado === 'confirmado' && h1.serie === 'euribor', 'el dato bueno, visto en su fuente: verificada true, confirmado');
ok(h2.verificada === false && h2.estado === 'sin confirmar', 'una cifra que no está en la nota oficial (aunque la dé un comparador): verificada false y baja a «sin confirmar»');
ok(h3.verificada === false || h3.verificada === null, `una fuente que no se puede leer: no cuenta como vista (${h3.verificada}; la página oficial del INE no estaba en la simulación)`);
ok(r.leidas <= VE.MAX_LECTURAS && leidas === r.leidas, `como mucho ${VE.MAX_LECTURAS} lecturas por llamada, y la misma página se lee una sola vez (${r.leidas})`);
const sinLee = { afirmaciones: [], grano: [H('h1', 'El euríbor cerró noviembre de 2026 en el 3,314 %.', 3.314, ['https://www.bde.es/nota'])] };
sinLee.grano[0].estado = 'confirmado'; await VE.verificaSeparacion(sinLee, {});
ok(sinLee.grano[0].verificada === null && sinLee.grano[0].estado === 'confirmado', 'sin o.lee: verificada null y el estado no cambia');
// la página oficial de la serie cuenta como fuente si la cifra se vio allí
const soloPrensa = { afirmaciones: [], grano: [H('h1', 'El IPC adelantado de noviembre de 2026 fue del 4,1 %.', 4.1, ['https://elpais.com/ipc', 'https://www.rtve.es/ipc'])] };
soloPrensa.grano[0].estado = 'confirmado';
const pagina = SER.POR_ID.get('ipc-adelantado').pagina;
await VE.verificaSeparacion(soloPrensa, { hoy: '2026-12-05', lee: async u => { if (u === pagina) return { titulo: 'IPC', texto: 'Indicador adelantado: 4,1%' }; throw new Error('no'); } });
ok(soloPrensa.grano[0].verificada === true && soloPrensa.grano[0].fuentes.some(f => f.url === pagina && f.medio === 'INE' && f.tipo === 'oficial'), 'si la prensa no se deja leer, se mira la página oficial de la serie y, si la cifra está, el organismo entra como fuente');

// ---------- la memoria: lo verificado manda, y un false no deja «confirmado» ----------
const mem = MEM.vacia();
await MEM.incorpora(mem, { entrada: { id: 'e1' }, grano: [Object.assign(H('h1', 'El euríbor cerró noviembre de 2026 en el 3,314 %.', 3.314, ['https://www.bde.es/nota']), { verificada: false })] });
ok(mem.hechos[0].estado === 'sin confirmar', 'en la memoria, un hecho con verificada false no está confirmado aunque su fuente sea oficial');
await MEM.incorpora(mem, { entrada: { id: 'e2' }, grano: [Object.assign(H('h1', 'El euríbor de noviembre de 2026 se situó en el 3,314 %.', 3.314, ['https://elpais.com/e']), { verificada: true, verificada_en: 'https://elpais.com/e' })] });
ok(mem.hechos.length === 1 && mem.hechos[0].verificada === true && mem.hechos[0].estado === 'confirmado', 'cuando llega otra vez y esta vez se ve en su fuente, pasa a verificada y confirmado');

// ---------- lo que pide el intermediario (12 § 9): 4 lecturas por operación, 2 por cifra, el coste del modelo real ----------
ok(VE.MAX_LECTURAS === 4, 'como mucho 4 lecturas por operación, como el intermediario');
let porCifra = 0; const serieH = { afirmaciones: [], grano: [H('h1', 'El euríbor cerró noviembre de 2026 en el 3,314 %.', 3.314, ['https://www.bde.es/a', 'https://www.bde.es/b', 'https://www.bde.es/c'])] };
serieH.grano[0].estado = 'confirmado'; await VE.verificaSeparacion(serieH, { lee: async () => { porCifra++; throw new Error('no'); } });
ok(porCifra <= 2, `como mucho dos lecturas por cifra (${porCifra})`);
ok(S.modeloReal(null, 'claude-haiku-5-5') === 'claude-haiku-4-5' && S.modeloReal({ modelo_bedrock: 'us.anthropic.claude-sonnet-4-6' }, 'claude-sonnet-5-5') === 'claude-sonnet-4-6' && S.usdDe({ usage: { input_tokens: 1e6, output_tokens: 0 } }, 'claude-haiku-5-5') === 1, 'el coste se calcula con el modelo que corre en Bedrock (Haiku 4.5: 1 USD el millón de entrada)');
const E = require('../../motor/empezar.js'), claves = [];
const cache = { get: async k => { claves.push(k); return null; }, put: async () => {} };
for (const m of ['claude-haiku-5-5', 'claude-sonnet-5-5']) await E.empezar(null, { texto: 'El café' }, { cache, modelo: m, llama: async () => ({ content: [{ type: 'text', text: '<json>{"tipo":"tema","titulo":"El café","hechos":[],"dicho":[],"paja":[],"hilos":[],"piezas":[]}</json>' }], usage: {} }), maxArbitrajes: 0 });
ok(claves.length === 2 && claves[0] !== claves[1] && /haiku/.test(claves[0]) && /sonnet/.test(claves[1]), 'la clave de caché de empezar lleva el modelo: Sonnet no recibe lo de Haiku');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
