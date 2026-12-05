// Prueba de motor/separar.js y motor/memoria.js con la IA simulada (sin gastar). Uso: node herramientas/motor/separar.test.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const S = require('../../motor/separar.js'), M = require('../../motor/memoria.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05';
const resp = j => ({ model: 'claude-haiku-5-5', content: [{ type: 'text', text: '<json>' + JSON.stringify(j) + '</json>' }], usage: { input_tokens: 9000, output_tokens: 1500, server_tool_use: { web_search_requests: 2 } } });
const BDE = { medio: 'Banco de España', url: 'https://www.bde.es/wbe/en/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html', fecha: '2026-12-01' };
const EXP = { medio: 'Expansión', url: 'https://www.expansion.com/mercados/euribor/2026/12/01/euribor-hoy-1-diciembre-mes-decide-cuota-enero-empieza-3-324.html', fecha: '2026-12-01' };
const MSG = '⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros al mes. Los bancos se están forrando a nuestra costa. Pasadlo.';
const nuevo = { tipo: 'mensaje reenviado', original: MSG, de_que_va: 'Un mensaje que exagera la subida del euríbor.', estado: { etiqueta: 'desmentido', explicacion: 'Las dos cifras no son así.' },
  afirmaciones: [
    { texto: 'el euríbor se ha disparado al 4%', clase: 'cifra', veredicto: 'no es así', porque: 'Cerró noviembre en el 3,314 %.', fuentes: [BDE], hecho: { enunciado: 'El euríbor cerró noviembre de 2026 en el 3,314 %.', corto: 'Euríbor de noviembre', cifra: { valor: 3.314, unidad: '%' }, fecha: '2026-11', lugar: { nombre: 'Banco de España, Madrid', lat: 40.4189, lon: -3.6941 }, cambia: false, vence: '' } },
    { texto: 'en enero las cuotas suben 300 euros al mes', clase: 'predicción', veredicto: 'no es así', porque: 'Los cálculos dan 89-103 €.', fuentes: [EXP], hecho: { enunciado: 'Para una hipoteca de 150.000 € a 25 años, la cuota sube entre 89 y 103 euros al mes.', corto: 'La subida de la cuota', cifra: { valor: 89, hasta: 103, unidad: '€/mes' }, fecha: '', lugar: null, cambia: true, vence: '2027-01-02' } },
    { texto: 'Los bancos se están forrando a nuestra costa.', clase: 'valoración', veredicto: 'dicho', quien: 'el autor del mensaje', fuentes: [] },
    { texto: 'Pasadlo.', clase: 'relleno', veredicto: 'sin fuente', fuentes: [] }],
  also: { enunciado: 'El BCE decide sobre los tipos el 17 de diciembre de 2026.', corto: 'Reunión del BCE', cifra: { valor: 99, unidad: '%' }, fecha: '2026-12-17', vence: '2026-12-17', fuentes: [{ medio: 'BCE', url: 'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html' }] },
  hilos: ['¿Qué decidirá el BCE el 17 de diciembre?'] };
let cuerpo;
const sep = await S.separar({ texto: MSG, de: 'un grupo de WhatsApp' }, { hoy: HOY, modelo: 'claude-haiku-5-5', llama: async c => { cuerpo = c; return resp(nuevo); } });
const [h1, h2, h3] = sep.grano;
ok(cuerpo.model === 'claude-haiku-5-5' && cuerpo.tools[0].allowed_domains.includes('esmadrid.com'), 'el modelo llega en o.modelo y se busca en dominios fiables');
ok(/«corto»/.test(cuerpo.messages[0].content.slice(-1)[0].text) && /«vence»/.test(cuerpo.messages[0].content.slice(-1)[0].text), 'las instrucciones piden corto, cifra, fecha, lugar, cambia y vence');
ok(h1.corto === 'Euríbor de noviembre' && h1.cifra.valor === 3.314 && h1.fecha === '2026-11' && h1.lugar.lat === 40.4189 && h1.estado === 'confirmado', 'el hecho trae sus campos nuevos y el Banco de España lo confirma');
ok(h2.cifra.hasta === 103 && h2.cambia === true && h2.vence === '2027-01-02', 'horquilla, «cambia» y «vence»');
ok(h3.also && h3.cifra === null && h3.vence === '2026-12-17', 'el also: una cifra que no está en el enunciado no se guarda (99 %)');
ok(sep.afirmaciones[0].hecho === h1.enunciado && !('datos' in sep.afirmaciones[0]), 'las afirmaciones siguen igual: «hecho» es el enunciado');
ok(sep.entrada.huella && sep.entrada.huella === S.huellaEntrada({ texto: MSG }), 'la entrada lleva su huella');
ok(sep.coste.usd === 0.017 && sep.coste.cache === false, `el coste lleva usd (${sep.coste.usd})`);
// la forma antigua (hecho como texto) sigue funcionando
const viejo = JSON.parse(JSON.stringify(nuevo)); viejo.afirmaciones.forEach(a => { if (a.hecho) a.hecho = a.hecho.enunciado; }); viejo.also = { hecho: nuevo.also.enunciado, fuentes: nuevo.also.fuentes };
const sv = await S.separar({ texto: MSG }, { hoy: HOY, llama: async () => resp(viejo) });
ok(sv.grano.length === 3 && sv.grano[0].corto === '' && sv.grano[0].cifra === null && sv.grano[2].also, 'la respuesta antigua (hecho en texto) sigue dando el mismo grano');
// datos de un hecho
const d = S.datosHecho({ enunciado: 'El IPC adelantado de noviembre de 2026 es del 4,1 %, según el INE.', corto: 'uno dos tres cuatro cinco seis siete', cifra: { valor: '4,1', unidad: 'por ciento' }, fecha: '2026-11-27', vence: '2026-12-01', lugar: { nombre: 'x', lat: 0, lon: 0 } }, { hoy: HOY });
ok(d.corto.split(' ').length === 6 && d.cifra.valor === 4.1 && d.vence === '' && d.lugar === null, 'corto de 6 palabras como mucho; cifra en texto; vence pasado y lugar 0,0 fuera');
const d2 = S.datosHecho({ enunciado: 'La inflación de noviembre en España fue del 4,1 % (INE, dato adelantado).', cifra: { valor: 4.1, unidad: '%' }, fecha: '2026-11' });
ok(d.huella === d2.huella && d.huella.startsWith('c:'), `misma cifra, unidad y mes: misma huella aunque cambien las palabras (${d.huella})`);
ok(S.datosHecho('El agua hierve a 100 grados').huella === S.datosHecho('el agua   hierve a 100 grados.').huella, 'sin cifra: la huella sale de sus palabras');
ok(S.huellaEntrada({ texto: 'https://elpais.com/a/b/?utm_source=x#c' }) === S.huellaEntrada({ url: 'https://www.elpais.com/a/b' }), 'la huella de un enlace ignora utm, ancla y www');
// las fuentes (añadido del coordinador): primarias de los seis recorridos y webs propias solo para lo suyo
const prim = ['https://www.bde.es/x', 'https://www.ine.es/x', 'https://revista.seg-social.es/x', 'https://www.ecb.europa.eu/x', 'https://www.boe.es/x', 'https://www.congreso.es/x', 'https://www.cervantesvirtual.com/x', 'https://www.esmadrid.com/agenda/cortylandia'];
ok(prim.every(u => S.tipoFuente(u) === 'oficial'), 'BdE, INE, Seguridad Social, BCE, BOE, Congreso, Cervantes Virtual y esmadrid.com son fuente oficial');
ok(S.tipoFuente('https://www.realmadrid.com/n', 'El Real Madrid anunció que Nico Paz seguirá en el Como') === 'oficial' && S.tipoFuente('https://www.realmadrid.com/n', 'El euríbor sube') === 'otra' && S.tipoFuente('https://www.realmadrid.com/n') === 'otra', 'realmadrid.com: primaria de lo que dice el club de sí mismo, no medio de referencia');
ok(S.tipoFuente('https://www.perfectdays-movie.jp/en/collection', 'En Perfect Days, Hirayama lee a Faulkner') === 'oficial' && S.tipoFuente('https://www.perfectdays-movie.jp/en/collection', 'Borges tradujo a Faulkner') === 'otra', 'perfectdays-movie.jp: solo para lo que dice de la película');
ok(S.estadoFuentes([{ url: 'https://www.realmadrid.com/n' }], 'El Real Madrid conserva una opción de recompra') === 'confirmado' && S.estadoFuentes([{ url: 'https://www.realmadrid.com/n' }], 'Nico Paz es el mejor') === 'sin confirmar', 'el estado tiene en cuenta de qué habla el hecho (una sola web menor: «sin confirmar», no «fuentes menores»)');
ok(S.FIABLES().includes('realmadrid.com') && S.FIABLES().includes('perfectdays-movie.jp'), 'se busca también en las webs propias');

// memoria: copia los campos y, con o.completa, guarda la entrada entera
const mem = M.vacia(); const inf = await M.incorpora(mem, sep, { completa: true });
ok(mem.hechos[0].corto === 'Euríbor de noviembre' && mem.hechos[0].cifra.valor === 3.314 && mem.hechos[1].vence === '2027-01-02' && mem.hechos[0].huella === h1.huella, 'la memoria copia corto, cifra, fecha, lugar, cambia, vence y huella');
ok(mem.entradas[0].afirmaciones.length === 4 && mem.entradas[0].original === MSG && mem.entradas[0].huella, 'con o.completa, la entrada entera');
ok(inf.mapa.length === 3 && inf.mapa[0].hecho === 'H1', 'el informe dice qué grano fue a qué hecho');
const mem2 = M.vacia(); await M.incorpora(mem2, sv);
ok(mem2.entradas[0].resumen && !mem2.entradas[0].afirmaciones && mem2.hechos[0].corto === undefined, 'sin o.completa y sin campos nuevos, como antes');
const sinN = { hechos: [{ id: 'H7', enunciado: 'algo distinto del todo', fuentes: [], estado: 'una fuente' }], entradas: [] };
await M.incorpora(sinN, sep); ok(sinN.hechos[1].id === 'H8', 'sin «n», no repite ids (sigue en H8)');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
