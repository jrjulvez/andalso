const { chromium } = require('playwright'); const { rutas } = require('./int_comun');
const an = () => ({ relaciones: [{ a: 'e6', b: 'e3', tipo: 'amplia', porque: 'completa al español' }, { a: 'e7', b: 'e2', tipo: 'consecuencia', porque: 'respuesta a la inestabilidad' }], cadena: ['e2', 'e1', 'e3', 'e6', 'e7'], faltan: [{ entre: ['e6', 'e7'], q: '¿Qué medidas se han aprobado ya?' }], explorar: [{ a: 'e7', b: 'e4', q: '¿Quién pagaría las baterías?' }], tiempo: ['¿Hubo avisos en 2024?'] });
const resp = txt => { const q = (txt.match(/Su pregunta: «([^»]+)»/) || [0, ''])[1]; return { titulo: 'Sobre: ' + q.slice(0, 40), respuesta: 'Respuesta simulada a «' + q + '».', puntos: [{ texto: 'Dato de prueba', fuente: 'Fuente de prueba', url: 'https://example.org' }], foto: /recorte/i.test(q) ? '' : 'battery storage', fecha: '', seccion: 'partes', relacion: {}, caminos: [{ tipo: 'profundiza', q: '¿Y luego?' }] }; };
const RECORTES = [{ id: 'r1', de: 'X', t: 'El 28A fue un problema de control de tensión, no de renovables.', cuando: new Date().toISOString() }, { id: 'r2', de: 'El País', titulo: 'Las eléctricas reclaman a REE', t: 'Piden el coste de los servicios de ajuste.', cuando: new Date().toISOString() }];
(async () => { const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, acceptDownloads: true }); const err = await rutas(p, { analisis: an, respuesta: resp, recortes: RECORTES, espera: 400 });
  const T = () => p.evaluate(() => JSON.parse(localStorage.aa_temas).find(t => t.id === 'ej-apagon'));
  const bb = async s => { const e = await p.$(s); return e ? e.boundingBox() : null; };
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FALLA ') + m);
  await p.goto('http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('aa_codigo', 'x'); localStorage.setItem('aa_dash_ancho', 'false'); }); await p.reload(); await p.waitForTimeout(1000);
  await p.locator('[data-ejemplo]').first().dispatchEvent('click'); await p.waitForTimeout(900); await p.waitForTimeout(600);
  await p.click('[data-vista2="conexiones"]'); await p.waitForTimeout(1500);
  await p.click('#bAncho'); await p.waitForTimeout(700); await p.keyboard.press('f'); await p.waitForTimeout(800);
  ok(await p.$('.tv.dx-ancho') && !(await p.isVisible('.tv-inv')), 'ampliar esconde el chat');
  // relacionar dibujando desde el asa
  const a = await bb('[data-it="e5"]'), z = await bb('[data-it="e1"]');
  await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.waitForTimeout(200);
  const asa = await bb('[data-asa="e5"]'); await p.mouse.move(asa.x + asa.width / 2, asa.y + asa.height / 2); await p.mouse.down();
  for (let i = 1; i <= 12; i++) await p.mouse.move(asa.x + (z.x + z.width / 2 - asa.x) * i / 12, asa.y + (z.y + z.height / 2 - asa.y) * i / 12);
  await p.screenshot({ path: '/tmp/int-d-dibuja.png' }); await p.mouse.up(); await p.waitForTimeout(300);
  await p.click('.pop-tipos [data-tipo="explica"]'); await p.waitForTimeout(500);
  ok((await T()).bloques.find(x => x.id === 'e5').rel.some(r => r.con === 'e1' && r.tipo === 'explica'), 'relación dibujada e5 explica e1');
  // zoom con rueda
  const k0 = await p.evaluate(() => dash.cam.k); await p.mouse.move(700, 500); await p.mouse.wheel(0, -240); await p.waitForTimeout(200);
  ok(await p.evaluate(() => dash.cam.k) > k0, 'zoom con la rueda');
  await p.keyboard.press('f'); await p.waitForTimeout(700);
  // marcar, zona, nota
  await p.click('[data-it="e2"]'); await p.waitForTimeout(700); await p.keyboard.press('1'); await p.waitForTimeout(200);
  ok((await T()).bloques.find(x => x.id === 'e2').marca === 'imp', 'marca importante con 1');
  await p.keyboard.press('Escape'); await p.waitForTimeout(600);
  await p.keyboard.press('Control+a'); await p.waitForTimeout(200); await p.keyboard.press('g'); await p.waitForTimeout(300); await p.keyboard.type('Todo el apagón'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  ok((await T()).grupos.some(g => g.nombre === 'Todo el apagón'), 'zona con nombre');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(300);
  ok((await T()).grupos.every(g => g.nombre !== 'Todo el apagón'), 'deshacer');
  await p.keyboard.press('Control+Shift+z'); await p.waitForTimeout(300);
  ok((await T()).grupos.some(g => g.nombre === 'Todo el apagón'), 'rehacer');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200); await p.keyboard.press('Control+z'); await p.waitForTimeout(300);
  const L = await bb('#cxL'); await p.mouse.dblclick(L.x + 140, L.y + L.height - 140); await p.waitForTimeout(400); await p.keyboard.type('¿Quién paga el apagón?'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  ok((await T()).notas.some(n => n.txt === '¿Quién paga el apagón?'), 'nota con doble clic');
  // pregunta desde un hueco: el chat vuelve encima, la respuesta cae en el hueco
  await p.click('[data-it="hueco:falta"]'); await p.waitForTimeout(300); await p.click('.pop-acc button.pri'); await p.waitForTimeout(300);
  ok(await p.isVisible('.tv.dx-chat .tv-inv'), 'el chat aparece encima al preguntar');
  await p.waitForSelector('[data-anade]', { timeout: 5000 }); await p.screenshot({ path: '/tmp/int-d-chat.png' });
  const huecoPos = await p.evaluate(() => dash.T().pos['hueco:falta']);
  await p.click('[data-anade]'); await p.waitForTimeout(1400);
  let t = await T(); const nb = t.bloques[t.bloques.length - 1];
  ok(nb.sec === 'falta' && t.pos[nb.id] && Math.hypot(t.pos[nb.id][0] - huecoPos[0], t.pos[nb.id][1] - huecoPos[1]) < 5, 'respuesta del hueco colocada en el hueco (' + nb.sec + ')');
  ok(!(await p.isVisible('.tv-inv')), 'al añadir, el chat se esconde y se ve el mapa');
  await p.screenshot({ path: '/tmp/int-d-anadida.png' });
  // pregunta desde la ficha de una pieza (cerca)
  await p.waitForTimeout(600); await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  await p.click('[data-it="e6"]'); await p.waitForTimeout(800); await p.click('.dx-ficha [data-q] >> nth=0'); await p.waitForSelector('[data-anade]', { timeout: 5000 });
  await p.click('[data-anade]'); await p.waitForTimeout(1200);
  t = await T(); const nb2 = t.bloques[t.bloques.length - 1]; const d6 = Math.hypot(t.pos[nb2.id][0] - t.pos.e6[0], t.pos[nb2.id][1] - t.pos.e6[1]);
  ok(nb2.rel.some(r => r.con === 'e6' && r.tipo === 'amplia') && d6 < 700, 'respuesta junto a la pieza de origen, con «amplía» (dist ' + Math.round(d6) + ')');
  // ordenar por fecha
  await p.click('[data-h="ordenar"]'); await p.waitForTimeout(200); await p.click('.pop-acc button:has-text("Por fecha")'); await p.waitForTimeout(1500);
  await p.screenshot({ path: '/tmp/int-d-ordenado.png' });
  // bolsillo: arrastrar un recorte al mapa
  await p.click('[data-h="bol"]'); await p.waitForTimeout(400);
  const rc = await bb('[data-rc="r2"]'); const L2 = await bb('#cxL');
  await p.mouse.move(rc.x + 40, rc.y + 20); await p.mouse.down(); for (let i = 1; i <= 10; i++) await p.mouse.move(rc.x + 40 + (L2.x + L2.width * .6 - rc.x - 40) * i / 10, rc.y + 20 + (L2.y + L2.height * .5 - rc.y - 20) * i / 10); await p.mouse.up(); await p.waitForTimeout(500);
  t = await T(); const nr = t.notas.find(n => n.rc === 'r2');
  ok(nr && nr.tipo === 'recorte' && t.fuentes.includes('r2'), 'recorte del bolsillo al mapa (y a las fuentes del tema)');
  await p.waitForSelector('[data-anade]', { timeout: 5000 }); await p.click('[data-anade]'); await p.waitForTimeout(1000);
  t = await T(); const nb3 = t.bloques[t.bloques.length - 1];
  ok(t.notas.find(n => n.rc === 'r2').entre.includes(nb3.id), 'la respuesta sobre el recorte queda unida a él');
  // exportar
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 8000 }).catch(() => null), p.click('[data-h="exportar"]')]);
  ok(dl && /mapa\.png$/.test(dl.suggestedFilename()), 'exportar PNG ' + (dl ? dl.suggestedFilename() : ''));
  if (dl) await dl.saveAs('/tmp/int-export.png');
  // tiempo: poner fecha arrastrando, hito, zoom
  await p.click('[data-vista2="tiempo"]'); await p.waitForTimeout(1000);
  const ch = await bb('[data-sinf="e7"]'), TL = await bb('#txL');
  await p.mouse.move(ch.x + 20, ch.y + 10); await p.mouse.down(); for (let i = 1; i <= 10; i++) await p.mouse.move(ch.x + 20 + (TL.x + TL.width * .7 - ch.x - 20) * i / 10, ch.y + 10 + (TL.y + 300 - ch.y - 10) * i / 10); await p.mouse.up(); await p.waitForTimeout(400);
  ok(/^\d{4}-\d\d-\d\d$/.test((await T()).bloques.find(x => x.id === 'e7').fecha), 'fecha puesta arrastrando');
  const ppd = await p.evaluate(() => dash.txs.ppd); await p.mouse.move(TL.x + 500, TL.y + 300); await p.mouse.wheel(0, -240); await p.waitForTimeout(200);
  ok(await p.evaluate(() => dash.txs.ppd) > ppd, 'zoom del tiempo estira la escala');
  await p.click('[data-tc="hito"]'); await p.waitForTimeout(200); await p.fill('[data-ht]', 'Empiezo a seguirlo'); await p.click('.pop button.b.dark'); await p.waitForTimeout(400);
  ok((await T()).hitos.length === 1, 'hito propio');
  await p.click('[data-tc="fit"]'); await p.waitForTimeout(800); await p.screenshot({ path: '/tmp/int-d-tx2.png' });
  // causa: meter una pieza de fuera en la cadena
  await p.click('[data-vista2="causa"]'); await p.waitForTimeout(900);
  const fu = await bb('[data-fuera="e4"]'), c2 = await bb('[data-col="1"] .cz-card');
  await p.mouse.move(fu.x + 20, fu.y + 10); await p.mouse.down(); for (let i = 1; i <= 12; i++) await p.mouse.move(fu.x + 20 + (c2.x + 10 - fu.x - 20) * i / 12, fu.y + 10 + (c2.y + c2.height / 2 - fu.y - 10) * i / 12); await p.mouse.up(); await p.waitForTimeout(400);
  ok(((await T()).causa || {}).cadena && (await T()).causa.cadena.includes('e4'), 'pieza metida en la cadena');
  await p.screenshot({ path: '/tmp/int-d-cz2.png' });
  // papel
  await p.click('[data-vista2="conexiones"]'); await p.waitForTimeout(900); await p.click('#bFondo'); await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/int-d-papel.png' }); await p.click('#bFondo');
  // volver a ver el chat al lado
  await p.click('#bChat'); await p.waitForTimeout(600); ok(await p.isVisible('.tv-inv'), 'Investigar abre el chat encima del panel');
  await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok(!(await p.isVisible('.tv-inv')), 'Esc cierra el chat');
  await p.click('#bAncho'); await p.waitForTimeout(600); ok(await p.isVisible('.tema-cab'), 'volver del panel ampliado: vuelve la cabecera del tema');
  await p.click('[data-vista2="apartados"], [data-vistad="apartados"]'); await p.waitForTimeout(500); ok(await p.isVisible('.tv-sec'), 'vuelta a Apartados');
  console.log(err.length ? 'ERRORES:\n' + err.join('\n') : 'consola: 0 errores');
  await b.close(); })();
