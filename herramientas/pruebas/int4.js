const { chromium } = require('playwright'); const { rutas } = require('./int_comun');
let n = 0;
const resp = txt => { n++; const q = (txt.match(/Su pregunta: «([^»]+)»/) || [0, ''])[1]; const o = { titulo: ['El precio del aceite se duplicó', 'La sequía redujo la cosecha', 'Los productores piden ayudas', 'Bajada prevista para 2026'][(n - 1) % 4], respuesta: 'Respuesta simulada a «' + q + '».', puntos: [{ texto: 'Dato', fuente: 'Fuente', url: 'https://example.org' }], foto: n === 2 ? 'solar field' : '', fecha: ['2023-10-01', '2023-06-15', '', '2026-01-10'][(n - 1) % 4], seccion: ['pasa', 'porque', 'partes', 'viene'][(n - 1) % 4], relacion: n === 2 ? { con: '', tipo: '' } : {}, caminos: [{ tipo: 'profundiza', q: '¿Cuánto costará en 2026?' }] };
  if (/secciones/.test(txt) && /«secciones»/.test(txt)) { o.secciones = [{ k: 'pasa', n: 'Qué pasa', q: '¿Qué pasa con el precio?' }, { k: 'porque', n: 'Por qué', q: '¿Por qué sube?' }, { k: 'partes', n: 'Quién dice qué', q: '¿Qué dice cada parte?' }, { k: 'viene', n: 'Qué viene', q: '¿Qué puede pasar ahora?' }]; o.titulo_tema = 'El precio del aceite'; }
  return o; };
const an = txt => { const ids = [...txt.matchAll(/\[(b[a-z0-9]+)\]/g)].map(m => m[1]); return { relaciones: ids.length > 1 ? [{ a: ids[1], b: ids[0], tipo: 'explica', porque: 'la sequía explica el precio' }] : [], cadena: ids.slice(0, 3), faltan: [], explorar: ids.length > 1 ? [{ a: ids[0], b: ids[1], q: '¿Afecta a otros aceites?' }] : [], tiempo: ['¿Qué pasó en 2022?'] }; };
const legado = { id: 'tviejo', titulo: 'Tema con el lienzo de antes', modo: 'noticia', creado: '2026-10-01T10:00:00Z', actualizado: '2026-10-02T10:00:00Z', secciones: [['pasa', 'Qué pasó', '¿Qué pasó?'], ['porque', 'Por qué', '¿Por qué?']], bloques: [{ id: 'v1', sec: 'pasa', titulo: 'Pieza vieja uno', texto: 'Texto uno', puntos: [], fuentes: [['Fuente', 'https://example.org']], fecha: '2026-09-01', rel: [{ con: 'v2', tipo: 'contradice', porque: '' }] }, { id: 'v2', sec: 'porque', titulo: 'Pieza vieja dos', texto: 'Texto dos', puntos: [], fuentes: [], fecha: '' }], hilo: [], caminos: [], fuentes: [], pos: { v1: [300, 200], v2: [700, 420] }, notas: [{ id: 'n1', x: 500, y: 310, txt: '¿Qué hay entre «uno» y «dos»?', entre: ['v1', 'v2'] }], analisis: { firma: 'v1,v2', relaciones: [{ a: 'v2', b: 'v1', tipo: 'amplia', porque: 'x' }], cadena: ['v1', 'v2'], faltan: [], explorar: [], tiempo: [] } };
(async () => { const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const err = await rutas(p, { respuesta: resp, analisis: an, espera: 300 });
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FALLA ') + m);
  await p.goto('http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/'); await p.evaluate(t => { localStorage.clear(); localStorage.setItem('aa_codigo', 'x'); localStorage.setItem('aa_temas', JSON.stringify([t])); }, legado); await p.reload(); await p.waitForTimeout(1000);
  // tema antiguo
  await p.goto('http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/#tema-tviejo'); await p.reload(); await p.waitForTimeout(1000);
  await p.click('[data-vista2="conexiones"]'); await p.waitForTimeout(1500);
  const vis = await p.evaluate(() => ({ v1: !!document.querySelector('[data-it="v1"]'), n1: !!document.querySelector('[data-it="n1"]'), pos: JSON.stringify(dash.T().pos.v1), aristas: document.querySelectorAll('#cxSvg g').length }));
  ok(vis.v1 && vis.n1 && vis.pos === '[300,200]' && vis.aristas === 3, 'tema antiguo: conserva pos, nota con «entre» y relaciones (' + JSON.stringify(vis) + ')');
  await p.screenshot({ path: '/tmp/int-d-viejo.png' });
  // tema nuevo desde la portada
  await p.evaluate(() => { location.hash = ''; }); await p.goto('http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/'); await p.waitForTimeout(900);
  await p.fill('#ntq', 'Por qué sube el precio del aceite de oliva'); await p.click('#fnt button[type=submit]');
  await p.waitForSelector('[data-anade]', { timeout: 8000 }); await p.click('[data-anade]'); await p.waitForTimeout(400);
  await p.fill('#tvq', '¿Por qué ha subido tanto?'); await p.click('#tvbarra button'); await p.waitForSelector('[data-anade]', { timeout: 8000 }); await p.click('[data-anade]'); await p.waitForTimeout(400);
  await p.click('[data-vista2="conexiones"]'); await p.waitForTimeout(2200);
  let t = await p.evaluate(() => JSON.parse(localStorage.aa_temas).find(x => x.id !== 'tviejo'));
  ok(t.bloques.length === 2 && t.analisis && t.analisis.relaciones.length === 1, 'tema nuevo: 2 piezas y relación propuesta por la IA');
  ok(await p.$('.dx-etq.prop') && await p.$$eval('.dx-hueco', e => e.length) === 2, 'propuesta en discontinuo y huecos de apartados vacíos');
  await p.screenshot({ path: '/tmp/int-d-nuevo.png' });
  // aceptar la propuesta desde su etiqueta
  await p.click('.dx-etq.prop'); await p.waitForTimeout(300); await p.click('.pop-acc button.pri'); await p.waitForTimeout(500);
  t = await p.evaluate(() => JSON.parse(localStorage.aa_temas).find(x => x.id !== 'tviejo'));
  ok(t.bloques.some(x => (x.rel || []).some(r => r.tipo === 'explica')), 'propuesta de la IA aceptada');
  // preguntar desde el hueco (con el chat al lado) y añadir
  await p.click('[data-it="hueco:partes"]'); await p.waitForTimeout(300); await p.click('.pop-acc button.pri');
  await p.waitForSelector('[data-anade]', { timeout: 8000 }); await p.click('[data-anade]'); await p.waitForTimeout(1500);
  t = await p.evaluate(() => JSON.parse(localStorage.aa_temas).find(x => x.id !== 'tviejo'));
  const nb = t.bloques[t.bloques.length - 1];
  ok(nb.sec === 'partes' && t.pos[nb.id], 'respuesta del hueco cae en su apartado y en el mapa');
  await p.screenshot({ path: '/tmp/int-d-nuevo2.png' });
  await p.click('[data-vistad="tiempo"]'); await p.waitForTimeout(1000); await p.screenshot({ path: '/tmp/int-d-nuevo-tx.png' });
  await p.click('[data-vistad="causa"]'); await p.waitForTimeout(1000); await p.screenshot({ path: '/tmp/int-d-nuevo-cz.png' });
  console.log(err.length ? 'ERRORES:\n' + err.join('\n') : 'consola: 0 errores');
  await b.close(); })();
