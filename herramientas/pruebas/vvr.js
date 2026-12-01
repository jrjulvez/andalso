// Voces y Repaso: ejemplo sin IA, hueco de Voces → pregunta → pieza, repaso espaciado, análisis de la IA validado y estado vacío.
// Capturas en /tmp/vvr-*.png (escritorio 1440x900 y móvil 390x844 táctil).
const { chromium } = require('playwright'); const { rutas } = require('./int_comun');
const U = 'http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/';
const ok = (c, m) => console.log((c ? 'OK    ' : 'FALLA ') + m);
const resp = txt => { const q = (txt.match(/Su pregunta: «([^»]+)»/) || [0, ''])[1]; return { titulo: 'La CNMC sobre el apagón', respuesta: 'Respuesta simulada a «' + q + '».', puntos: [{ texto: 'Dato de prueba', fuente: 'Fuente de prueba', url: 'https://example.org' }], foto: '', fecha: '', seccion: 'partes', relacion: {}, caminos: [] }; };
// análisis simulado de un tema nuevo: incluye un actor sin postura, un id inventado y una postura inválida, que deben filtrarse
const anNuevo = () => ({ relaciones: [], cadena: [], faltan: [], explorar: [], tiempo: [], porPieza: {},
  actores: [{ id: 'Ayto', n: 'Ayuntamiento', tipo: 'administracion', parte: true }, { id: 'veci', n: 'Asociación vecinal', tipo: 'sociedad', parte: true }, { id: 'uni', n: 'Universidad', tipo: 'experto', parte: false }],
  quien: { b1: 'ayto', b2: 'veci', b9: 'uni' },
  cuestiones: [{ q: '¿Hace falta cerrar la calle al tráfico?', posturas: [{ actor: 'ayto', postura: 'sostiene', cita: 'El cierre reduce el ruido un 30 %.', pieza: 'b1' }, { actor: 'veci', postura: 'niega', cita: 'Los comercios pierden clientes.', pieza: 'b2' }, { actor: 'fantasma', postura: 'sostiene', cita: 'x', pieza: 'b1' }, { actor: 'uni', postura: 'opina', cita: 'x', pieza: 'b1' }] }],
  tarjetas: [{ q: '¿Cuánto reduce el ruido el cierre según el Ayuntamiento?', r: 'Un 30 %.', pieza: 'b1' }, { q: '¿Qué temen los comercios?', r: 'Perder clientes.', pieza: 'b9' }, { q: '', r: 'sin pregunta' }] });
// re-análisis del apagón tras añadir la respuesta: la CNMC ya tiene postura
const anApagon = () => ({ relaciones: [], cadena: [], faltan: [], explorar: [], tiempo: [], porPieza: {},
  actores: [{ id: 'gob', n: 'Gobierno', tipo: 'gobierno', parte: true }, { id: 'cnmc', n: 'CNMC', tipo: 'regulador', parte: false }],
  quien: { e3: 'gob' }, cuestiones: [{ q: '¿Qué causó el apagón?', posturas: [{ actor: 'gob', postura: 'sostiene', cita: 'Faltó control de tensión.', pieza: 'e3' }, { actor: 'cnmc', postura: 'matiza', cita: 'Pide esperar a todos los informes.', pieza: '' }] }],
  tarjetas: [{ q: '¿A qué atribuye el Gobierno el apagón?', r: 'Al control de tensión.', pieza: 'e3' }, { q: '¿Cuánta generación se perdió a las 12:33?', r: 'Unos 15 GW.', pieza: 'e1' }, { q: '¿Qué confirma el informe de ENTSO-E?', r: 'Sobretensiones y desconexiones en cadena.', pieza: 'e6' }] });
const nuevo = { id: 't1', titulo: 'El cierre de la calle Mayor', modo: 'estudio', creado: new Date().toISOString(), actualizado: new Date().toISOString(), secciones: [['pasa', 'Qué pasa', '¿?'], ['partes', 'Quién dice qué', '¿?']], bloques: [{ id: 'b1', sec: 'pasa', titulo: 'El Ayuntamiento cierra la calle', texto: 'Reduce el ruido un 30 %.', puntos: [], fuentes: [['Ayuntamiento', 'https://example.org/a']], rel: [] }, { id: 'b2', sec: 'partes', titulo: 'Los vecinos protestan', texto: 'Temen perder clientes.', puntos: [], fuentes: [], rel: [] }], hilo: [], caminos: [], fuentes: [] };
(async () => { const b = await chromium.launch();
  for (const mob of [false, true]) {
    const pre = mob ? 'm' : 'd', p = await b.newPage(mob ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } });
    const err = await rutas(p, { respuesta: resp, analisis: txt => /apagón/i.test(txt) ? anApagon() : anNuevo(), espera: 300 });
    const toca = s => mob ? p.tap(s) : p.click(s);
    const T = id => p.evaluate(id => JSON.parse(localStorage.aa_temas).find(t => t.id === id), id);
    await p.goto(U); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('aa_codigo', 'x'); }); await p.reload(); await p.waitForTimeout(900);
    await p.locator('[data-ejemplo]').first().dispatchEvent('click'); await p.waitForTimeout(1300);
    if (mob) await p.click('[data-tvtab="componer"]').catch(() => {});
    await p.locator('[data-vista2="voces"]:visible').first().click(); await p.waitForTimeout(900);
    ok(await p.locator('#vVr:visible').count() === 1, `${pre}: Voces se abre dentro del panel`);
    ok(await p.locator(mob ? '.vr-c:visible' : '.vr-mat tbody tr').count() === 3, `${pre}: el ejemplo muestra 3 cuestiones sin IA`);
    await p.screenshot({ path: `/tmp/vvr-${pre}-voces.png` });
    // abrir una postura: cita, pieza y fuente
    await toca(mob ? '.vr-f >> nth=0' : '.vr-celda[data-vrabre] >> nth=0'); await p.waitForTimeout(300);
    ok(await p.locator('.vr-det:visible').count() === 1, `${pre}: tocar una postura enseña su pieza y su fuente`);
    // hueco: nadie ha preguntado a la CNMC → pregunta al chat → añadir → pieza en el tema
    const n0 = (await T('ej-apagon')).bloques.length;
    await toca(mob ? '.vr-sin[data-vrvoz^="c0|cnmc"]' : '[data-vrvoz="c0|cnmc"]'); await p.waitForTimeout(1200);
    const h = (await T('ej-apagon')).hilo.slice(-1)[0];
    ok(h && /¿Qué dice CNMC sobre qué causó el apagón\?/.test(h.q) && h.ctx && h.ctx.voz && h.ctx.voz.a === 'cnmc', `${pre}: el hueco pregunta al chat con su contexto («${h && h.q}»)`);
    await p.screenshot({ path: `/tmp/vvr-${pre}-pregunta.png` });
    const add = p.locator('[data-anade]:visible').first(); if (await add.count()) { await add.click(); await p.waitForTimeout(900); }
    const t1 = await T('ej-apagon');
    ok(t1.bloques.length === n0 + 1, `${pre}: la respuesta cae como pieza en el tema (${n0} → ${t1.bloques.length})`);
    if (mob) { await p.click('[data-tvtab="componer"]').catch(() => {}); await p.waitForTimeout(300); }
    if (!(await p.locator('#vVr:visible').count())) { await p.locator('[data-vista2="voces"]:visible, [data-vistad="voces"]:visible').first().click(); await p.waitForTimeout(700); }
    await p.waitForTimeout(1200);
    ok(/Pide esperar/.test(await p.locator('#vVr').innerText()), `${pre}: la IA vuelve a analizar y la voz que faltaba ocupa su casilla`);
    await p.screenshot({ path: `/tmp/vvr-${pre}-voz-nueva.png` });
    // Repaso
    await p.locator('[data-vista2="repaso"]:visible, [data-vistad="repaso"]:visible').first().click(); await p.waitForTimeout(700);
    ok(await p.locator('.vr-tarjeta').count() === 1, `${pre}: Repaso enseña una tarjeta`);
    await p.screenshot({ path: `/tmp/vvr-${pre}-repaso.png` });
    if (mob) await p.tap('[data-vrver]'); else await p.keyboard.press('Space');
    await p.waitForTimeout(250);
    ok(await p.locator('.vr-r').count() === 1, `${pre}: se ve la respuesta con su fuente`);
    await p.screenshot({ path: `/tmp/vvr-${pre}-respuesta.png` });
    if (mob) await p.tap('[data-vrsi]'); else await p.keyboard.press('1');
    await p.waitForTimeout(250);
    if (mob) { await p.tap('[data-vrver]'); await p.tap('[data-vrno]'); } else { await p.keyboard.press('Space'); await p.keyboard.press('2'); }
    await p.waitForTimeout(250);
    const rep = (await T('ej-apagon')).repaso || {}, vals = Object.values(rep);
    ok(vals.length === 2 && vals.some(s => s.caja === 1 && s.prox > new Date().toISOString().slice(0, 10)) && vals.some(s => s.caja === 0), `${pre}: el repaso espaciado se guarda en el tema`);
    // tema nuevo con análisis de la IA (simulado): validación y repaso
    await p.evaluate(t => { const L = JSON.parse(localStorage.aa_temas); L.push(t); localStorage.setItem('aa_temas', JSON.stringify(L)); }, nuevo);
    await p.goto(U + '#tema-t1'); await p.reload(); await p.waitForTimeout(1200);
    if (mob) await p.click('[data-tvtab="componer"]').catch(() => {});
    await p.locator('[data-vista2="voces"]:visible').first().click(); await p.waitForTimeout(1800);
    const an = (await T('t1')).analisis || {};
    ok(an.v === 2 && an.cuestiones.length === 1 && an.cuestiones[0].posturas.length === 2 && an.tarjetas.length === 2 && an.tarjetas[1].pieza === '' && an.quien.b1 === 'ayto' && !an.quien.b9, `${pre}: el análisis se valida (sin actores ni piezas inventados)`);
    await p.screenshot({ path: `/tmp/vvr-${pre}-nuevo.png` });
    // estado vacío digno: la IA falla
    await p.unroute('https://api.andalso.news/');
    await p.route('https://api.andalso.news/', r => r.request().method() === 'OPTIONS' ? r.fulfill({ headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } }) : r.fulfill({ status: 500, body: 'error', headers: { 'access-control-allow-origin': '*' } }));
    await p.evaluate(() => { const L = JSON.parse(localStorage.aa_temas); const t = L.find(x => x.id === 't1'); delete t.analisis; localStorage.setItem('aa_temas', JSON.stringify(L)); });
    await p.reload(); await p.waitForTimeout(1000); if (mob) await p.click('[data-tvtab="componer"]').catch(() => {});
    await p.locator('[data-vista2="repaso"]:visible').first().click(); await p.waitForTimeout(1800);
    ok(await p.locator('.vr-vacio [data-vrreintenta]').count() === 1, `${pre}: si la IA falla, estado vacío con «Volver a intentarlo» y nada inventado`);
    await p.screenshot({ path: `/tmp/vvr-${pre}-vacio.png` });
    console.log(pre, 'errores:', err.filter(e => !/ERR_TUNNEL|status of 500/.test(e)).join(' | ') || 'ninguno');
    await p.close();
  }
  await b.close(); })();
