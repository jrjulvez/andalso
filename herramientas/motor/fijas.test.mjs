// Prueba de motor/fijas.js y de los periodos de motor/series.js (tercera vuelta, 11c), sin IA real ni red: la IA y o.lee van simulados.
// La regla de los gemelos, como prueba: dos entradas gemelas, con la IA simulada devolviendo periodos distintos, acaban con la misma cifra clave.
// OJO: las cifras del paro juvenil son INVENTADAS para la prueba (no son datos del producto).
// Uso: node herramientas/motor/fijas.test.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const F = require('../../motor/fijas.js'), SER = require('../../motor/series.js'), E = require('../../motor/empezar.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05';
const json = j => ({ model: 'claude-haiku-5-5', content: [{ type: 'text', text: '<json>' + JSON.stringify(j) + '</json>' }], usage: { input_tokens: 3000, output_tokens: 200 } });
const P25 = SER.POR_ID.get('paro-menores-25');

// ---------- los periodos ----------
ok(SER.esperado(P25, HOY) === '2026-T3' && SER.esperado(SER.POR_ID.get('euribor'), HOY) === '2026-11' && SER.esperado(SER.POR_ID.get('ipc'), HOY) === '2026-10' && SER.esperado(SER.POR_ID.get('ipc-adelantado'), HOY) === '2026-11' && SER.esperado(SER.POR_ID.get('pensiones'), HOY) === '2027' && SER.esperado(SER.POR_ID.get('smi'), HOY) === '2026', 'el último periodo publicado a 05-12-2026, por calendario: EPA del tercer trimestre, euríbor de noviembre, IPC definitivo de octubre y adelantado de noviembre, pensiones de 2027, SMI de 2026');
ok(SER.clave(P25, '2026-03') === '2026-T1' && SER.clave(P25, '2026-Q3') === '2026-T3' && SER.clave(P25, '2020') === '2020' && SER.fechaDe(P25, '2026-T3') === '2026-09' && SER.compara('2026-T1', '2026-T3') < 0, 'la clave de un periodo: un mes de la EPA es su trimestre, y el trimestre se guarda en su último mes');
const cit = t => SER.citados(P25, t, HOY);
ok(cit('el paro juvenil ha bajado a la mitad desde 2020').join() === '2020' && cit('el paro juvenil está igual que en 2020').join() === '2020' && cit('El paro juvenil fue del 30 % en el primer trimestre').join() === '2026-T1' && cit('el paro juvenil está en el 23 %').length === 0, 'los periodos que cita la frase: «desde 2020», «en el primer trimestre»; sin periodo, ninguno');
ok(SER.citados(SER.POR_ID.get('euribor'), '⚠️ Ojo: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros. Pasadlo.', HOY).length === 0, 'solo cuenta el periodo del trozo que nombra la serie: «en enero las cuotas suben» no es un mes del euríbor');

// ---------- la consulta fija: la misma petición para todos, y la caché del día ----------
const PAGINA_INE = P25.pagina, URL2020 = 'https://www.ine.es/jaxiT3/epa-2020.htm';
const TEXTOS = { [PAGINA_INE]: 'Encuesta de Población Activa. Tercer trimestre de 2026. Tasa de paro de los menores de 25 años: 23,3 %. Segundo trimestre: 25,1 %. Primer trimestre: 24,54 %.', [URL2020]: 'EPA 2020. Tasa de paro de los menores de 25 años, media de 2020: 40,13 %. Cuarto trimestre de 2020: 38,9 %.' };
const lee = async u => { if (TEXTOS[u]) return { url: u, titulo: 'INE', texto: TEXTOS[u] }; throw new Error('no'); };
// la IA de la consulta fija, NO determinista: la primera vez da un periodo y la segunda otro (los dos válidos)
const fijasIA = () => {
  const vez = { ultimo: 0, y2020: 0 }, cuerpos = [];
  const llama = async c => {
    cuerpos.push(c);
    const t = JSON.stringify(c.messages);
    if (/el dato de 2020/.test(t)) return json(vez.y2020++ === 0 ? { valor: 40.13, periodo: '2020', url: URL2020, frase: 'media de 2020: 40,13 %' } : { valor: 38.9, periodo: '2020-T4', url: URL2020, frase: 'Cuarto trimestre de 2020: 38,9 %' });
    if (/el dato de primer trimestre de 2026/.test(t)) return json({ valor: 24.54, periodo: '2026-T1', url: PAGINA_INE, frase: '' });
    return json(vez.ultimo++ === 0 ? { valor: 23.3, periodo: '2026-T3', url: PAGINA_INE, frase: 'Tercer trimestre de 2026. Tasa de paro de los menores de 25 años: 23,3 %' } : { valor: 25.1, periodo: '2026-T2', url: PAGINA_INE, frase: 'Segundo trimestre: 25,1 %' });
  };
  return { llama, cuerpos };
};
// la IA de separar: cada gemelo trae un periodo distinto (el fallo de la segunda vuelta: 24,54 % del primer trimestre y 23,3 % del tercero)
const INE = { medio: 'INE', url: PAGINA_INE, fecha: '2026-10-28' }, RTVE = { medio: 'RTVE', url: 'https://www.rtve.es/noticias/paro-juvenil-epa/', fecha: '2026-04-28' }, EP = { medio: 'Europa Press', url: 'https://www.europapress.es/economia/paro-juvenil-epa.html', fecha: '2026-10-28' };
const hecho = (enunciado, valor, fecha, fuentes) => ({ enunciado, corto: 'Paro juvenil', cifra: { valor, unidad: '%' }, fecha, lugar: null, cambia: false, vence: '', pendiente: '', serie: 'paro-menores-25', fuentes });
const separaIA = (texto, veredicto, porque, dato, also) => ({ tipo: 'cita', original: texto, de_que_va: 'Lo que dijo en el Congreso sobre el paro juvenil.', afirmaciones: [{ texto, clase: 'cifra', veredicto, porque, quien: '', fuentes: dato.fuentes, hecho: dato }], estado: { etiqueta: 'desmentido', explicacion: porque }, also: Object.assign({}, also), hilos: ['Qué dice la EPA del paro juvenil'], apunta: '' });
const A = { texto: 'Un diputado del partido A dijo ayer en el Congreso que el paro juvenil ha bajado a la mitad desde 2020.', ia: separaIA('el paro juvenil ha bajado a la mitad desde 2020', 'a medias', 'Bajó del 40,4 % al 24,54 %, no a la mitad.', hecho('El paro de los menores de 25 años se situó en el 24,54 % en el primer trimestre de 2026.', 24.54, '2026-03', [RTVE]), hecho('La tasa de paro juvenil fue del 40,4 % en el tercer trimestre de 2020.', 40.4, '2020-09', [INE])) };
const B = { texto: 'Una diputada del partido B dijo ayer en el Congreso que el paro juvenil está igual que en 2020.', ia: separaIA('el paro juvenil está igual que en 2020', 'no es así', 'Bajó del 33 % al 23,3 %.', hecho('Tasa de paro de menores de 25 años en el tercer trimestre de 2026: 23,3 %.', 23.3, '2026-09', [EP]), hecho('El paro juvenil rondaba el 33 % en 2020.', 33, '2020', [RTVE])) };
const corre = async (g, ia, o) => E.empezar(null, { texto: g.texto }, Object.assign({ hoy: HOY, lee, maxArbitrajes: 0, llama: async c => (c.system === F.SISTEMA ? ia.llama(c) : json(g.ia)) }, o));
const clave = r => { const h = r.proyecto.hechos.filter(x => x.serie === 'paro-menores-25' && x.estado !== 'superado').sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)))[0]; return h ? `${h.cifra.valor}|${h.fecha}|${h.fuentes.map(f => f.medio).join(',')}` : ''; };
// el dato bueno: la frase de la nota con su paréntesis (fase 4: «<el hecho> (<periodo>, <organismo>, confirmado)…»)
const datoBueno = t => (/(?:^|\. )([^.]*?\d[^.]*?\([^)]*(?:confirmado|por comprobar)\)[^.]*\.)/.exec(t) || [])[1];

// sin caché: la IA de la consulta fija cambia de periodo y los gemelos NO coinciden (por eso hace falta la caché del día)…
const sin = fijasIA();
const a0 = await corre(A, sin), b0 = await corre(B, sin);
const fijas = sin.cuerpos.filter(c => !/2020/.test(JSON.stringify(c.messages)));
ok(fijas.length === 2 && JSON.stringify(fijas[0]) === JSON.stringify(fijas[1]), 'la consulta fija es la MISMA petición en los dos gemelos: misma búsqueda, mismos dominios del organismo, mismo periodo pedido; no depende de cómo está escrita la entrada');
ok(fijas[0].model === 'claude-haiku-5-5' && fijas[0].tools[0].allowed_domains.join() === 'ine.es' && /Busca exactamente: «INE EPA tasa de paro menores de 25 años tercer trimestre de 2026»/.test(fijas[0].messages[0].content[0].text), 'la petición: siempre Haiku, solo en ine.es, con la búsqueda fija de la serie y el último periodo que da su calendario');
ok(clave(a0) !== clave(b0), `sin caché, una IA que cambia de periodo da cifras distintas (${clave(a0)} frente a ${clave(b0)}): la caché del día es la que garantiza la neutralidad`);

// …con la caché del día (la que el intermediario conectará a KV), los dos acaban igual
const memo = new Map(), cache = { get: k => (memo.has(k) ? JSON.parse(memo.get(k)) : null), put: (k, v) => { memo.set(k, JSON.stringify(v)); } };
const con = fijasIA();
const a = await corre(A, con, { cache }), b = await corre(B, con, { cache });
ok(clave(a) && clave(a) === clave(b), `GEMELOS: la misma cifra clave, del mismo periodo y de la misma fuente, diga quien diga la frase (${clave(a)})`);
ok(con.cuerpos.length === 2 && memo.has(`serie:paro-menores-25:${HOY}`) && memo.has(`serie:paro-menores-25:2020:${HOY}`), `la consulta se hace una vez al día: el segundo gemelo sale de la caché (claves serie:paro-menores-25:${HOY} y serie:paro-menores-25:2020:${HOY})`);
const na = E.nota(a.proyecto, a.entrada.id).texto, nb = E.nota(b.proyecto, b.entrada.id).texto;
ok(datoBueno(na) && datoBueno(na) === datoBueno(nb), `GEMELOS: la nota da el mismo dato bueno («${datoBueno(na)}»)`);
ok(/23,3 % en el tercer trimestre de 2026 \(el último publicado, INE, confirmado\)\. El de 2020 fue el 40,13 % \(INE, confirmado\)\./.test(na) && /El de 2020 fue el 40,13 %/.test(nb), `la nota dice cuál es cuál: el último publicado y el de 2020 («${na}»)`);
const ha = a.proyecto.hechos.find(h => h.fija === 'ultimo');
ok(ha && ha.verificada === true && ha.estado === 'confirmado' && ha.fuentes.length === 1 && ha.fuentes[0].tipo === 'oficial' && ha.enunciado === 'Paro de los menores de 25 (EPA): 23,3 % en el tercer trimestre de 2026, según el INE.', 'el hecho de la consulta: escrito siempre igual, con la página del INE como fuente, verificado en ella y confirmado');
ok(a.entrada.afirmaciones[0].hecho === ha.id && !/24,54/.test(a.entrada.afirmaciones[0].porque) && /23,3 %/.test(a.entrada.afirmaciones[0].porque) && !/33 %/.test(b.entrada.afirmaciones[0].porque), 'la afirmación apunta al hecho de la consulta y su porqué ya no da la cifra de la IA');
ok(!a.proyecto.hechos.some(h => h.cifra && [24.54, 40.4].includes(h.cifra.valor)) && !b.proyecto.hechos.some(h => h.cifra && h.cifra.valor === 33), 'las cifras que eligió la IA (24,54 % del primer trimestre, 40,4 % y 33 % de 2020) no quedan como hechos');
ok(a.coste.llamadas === 3 && b.coste.llamadas === 1, `el coste cuenta las consultas fijas (${a.coste.llamadas} llamadas el primero; ${b.coste.llamadas} el segundo, de la caché)`);

// ---------- la frase cita otro periodo: el de ese periodo y además el último, diciendo cuál es cuál ----------
const C = { texto: 'Ojo: el paro juvenil fue del 30 % en el primer trimestre. Pasadlo.', ia: separaIA('el paro juvenil fue del 30 % en el primer trimestre', 'no es así', 'Fue del 24,5 %.', hecho('La tasa de paro de los menores de 25 fue del 24,5 % en el primer trimestre de 2026.', 24.5, '2026-03', [RTVE]), {}) };
const c = await corre(C, fijasIA(), { cache });
const nc = E.nota(c.proyecto, c.entrada.id).texto, hc = c.proyecto.hechos.find(h => h.fija === 'citado');
ok(hc && hc.cifra.valor === 24.54 && hc.fecha === '2026-03' && c.proyecto.hechos.some(h => h.fija === 'ultimo' && h.cifra.valor === 23.3), 'cita el primer trimestre: su dato (24,54 %, de la consulta fija de ese periodo) y además el último (23,3 %)');
ok(/24,54 % en el primer trimestre de 2026 \(INE, [^)]+\), no 30 %\. El último publicado es el 23,3 % \(tercer trimestre de 2026, INE, confirmado\)\./.test(nc), `la nota dice cuál es cuál («${nc}»)`);

// ---------- el IPC: un mes que el definitivo aún no tiene es del adelantado ----------
const ipc = fijasIA(); let pedida = '';
await E.empezar(null, { texto: 'La inflación se dispara en noviembre y las familias pierden poder adquisitivo' }, { hoy: HOY, maxArbitrajes: 0, puerta: 'separar', llama: async q => { if (q.system === F.SISTEMA) { pedida = q.messages[0].content[0].text; return json({ valor: 4.1, periodo: '2026-11', url: SER.POR_ID.get('ipc-adelantado').pagina }); } return json(separaIA('La inflación se dispara en noviembre', 'a medias', 'Sube al 4,1 %.', { enunciado: 'El IPC de noviembre de 2026 subió al 4,1 %.', corto: 'IPC de noviembre', cifra: { valor: 4.1, unidad: '%' }, fecha: '2026-11', fuentes: [{ medio: 'INE', url: 'https://www.ine.es/prensa/ipc.pdf' }] }, {})); } });
ok(/Serie: IPC adelantado \(ipc-adelantado\)/.test(pedida), '«La inflación se dispara en noviembre» a 05-12: el definitivo de noviembre aún no ha salido, así que la consulta es la del IPC adelantado');

// ---------- lo que la consulta no acepta ----------
const val = async (j, pagina) => F.valida(P25, '', j, HOY, pagina, { lee });
ok(!(await val({ valor: 23.3, periodo: '2026-T3', url: 'https://www.idealista.com/news/paro' })).ok, 'una fuente que no es del organismo no vale');
ok(!(await val({ valor: 21.7, periodo: '2026-T3', url: PAGINA_INE })).ok, 'una cifra que no aparece en la página del organismo no vale');
ok(!(await val({ valor: 24.54, periodo: '2026-T1', url: PAGINA_INE })).ok && !(await val({ valor: 20, periodo: '2027-T1', url: PAGINA_INE })).ok, 'un periodo que no es el último publicado (o que aún no ha pasado) no vale');
ok(!(await val({ valor: null, periodo: '2026-T3' })).ok && (await val({ valor: '23,3', periodo: '2026-T3', url: PAGINA_INE })).ok, 'sin dato no hay consulta; «23,3» en texto se lee como número');
// si la consulta no da dato, el hecho de la IA se queda como estaba (y se verifica como siempre)
const mala = await corre(A, { llama: async () => json({ valor: null }) }, {});
ok(mala.proyecto.hechos.some(h => h.cifra && h.cifra.valor === 24.54 && !h.fija), 'si la consulta fija no da dato, se queda el hecho de la IA, sin marca de fijo');
// lo guardado hoy puede ser de antes de que saliera el dato nuevo: si un hecho trae un periodo más nuevo, se vuelve a mirar una vez
const vieja = new Map([[`serie:paro-menores-25:${HOY}`, JSON.stringify({ ok: true, serie: 'paro-menores-25', periodo: '2026-T2', valor: 25.1, unidad: '%', fecha: '2026-06', url: PAGINA_INE, medio: 'INE', verificada: true, en: PAGINA_INE, consultado: HOY })]]);
const cv = { get: k => (vieja.has(k) ? JSON.parse(vieja.get(k)) : null), put: (k, v) => vieja.set(k, JSON.stringify(v)) };
const rv = await corre(B, fijasIA(), { cache: cv });
ok(rv.proyecto.hechos.some(h => h.fija === 'ultimo' && h.cifra.valor === 23.3) && JSON.parse(vieja.get(`serie:paro-menores-25:${HOY}`)).periodo === '2026-T3', 'una caché de esta mañana con el segundo trimestre y un hecho del tercero: se vuelve a consultar y se guarda el nuevo');
ok(F.MAX_CONSULTAS === 3 && F.MAX_SERIES === 2, 'como mucho 2 series y 3 consultas a la IA por operación (el intermediario deja 8 llamadas)');

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
