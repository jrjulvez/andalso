// Prueba de la pizarra como herramienta (mesa/vivo): arrastrar, añadir, conectar, quitar, formación y «¿qué te parece mi once?»
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const { tema } = JSON.parse(fs.readFileSync(path.join(raiz, 'docs/bucle/v1/E5.json'), 'utf8'));
const PUERTO = process.env.PUERTO || 8767, salida = process.env.SALIDA || '/tmp';
const b = await chromium.launch(); let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log((c ? 'OK  ' : 'FALLA ') + m); };
for (const movil of [false, true]) {
  const c = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 900 } }), p = await c.newPage();
  p.on('pageerror', e => { fallos++; console.log('ERR', e.message); });
  let pedido = null;
  await p.route('https://api.andalso.news/**', r => { pedido = r.request().postData(); r.fulfill({ contentType: 'application/x-ndjson', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ fin: { content: [{ type: 'text', text: '<json>{"titulo":"Tu once, visto con lupa","entradilla":"x","formas":[{"tipo":"relato","parrafos":["x"]}],"puertas":[]}</json>' }] }, status: 200 }) + '\n' }); });
  await p.addInitScript(t => { localStorage.setItem('aa_vivo', JSON.stringify(t)); localStorage.setItem('aa_codigo', 'PRUEBA1234'); }, tema);
  await p.goto(`http://localhost:${PUERTO}/mesa/vivo/`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
  const sec = p.locator('.forma.f-pizarra').first(); await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(1600);
  const pre = movil ? 'móvil: ' : 'escritorio: ';
  const n0 = await sec.locator('.jug').count(); ok(n0 > 0, pre + `pizarra con ${n0} jugadores`);
  const jug = () => p.evaluate(() => JSON.parse(localStorage.aa_vivo).capitulos.flatMap(c => c.formas).find(f => f.tipo === 'pizarra').jugadores);
  // arrastrar el primero
  const g = sec.locator('.jug').nth(5), bb = await g.boundingBox(), x0 = (await jug())[5];
  await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(bb.x + bb.width / 2 + i * 6, bb.y + bb.height / 2 + i * 5); await p.mouse.up(); await p.waitForTimeout(300);
  const x1 = (await jug())[5]; ok(Math.abs(x1.x - x0.x) + Math.abs(x1.y - x0.y) > 2, pre + `arrastrar mueve y guarda (${x0.x.toFixed(0)},${x0.y.toFixed(0)} → ${x1.x.toFixed(0)},${x1.y.toFixed(0)})`);
  // añadir
  await sec.locator('.piz-alta input[name=n]').fill('Jugador nuevo'); await sec.locator('.piz-alta input[name=r]').fill('MC'); await sec.locator('.piz-alta button').click(); await p.waitForTimeout(300);
  ok((await jug()).some(j => j.n === 'Jugador nuevo'), pre + 'añadir jugador');
  // conectar dos (toque en uno y luego en otro)
  const enl0 = await p.evaluate(() => JSON.parse(localStorage.aa_vivo).capitulos.flatMap(c => c.formas).find(f => f.tipo === 'pizarra').enlaces.length);
  await sec.locator('.jug').nth(1).click(); await p.waitForTimeout(500); await sec.locator('.jug').nth(2).click(); await p.waitForTimeout(300);
  const enl1 = await p.evaluate(() => JSON.parse(localStorage.aa_vivo).capitulos.flatMap(c => c.formas).find(f => f.tipo === 'pizarra').enlaces.length);
  ok(enl1 !== enl0, pre + `conectar dos jugadores (${enl0} → ${enl1} conexiones)`);
  // quitar con doble toque
  const n1 = (await jug()).length; const ult = sec.locator('.jug').last(); await ult.click(); await p.waitForTimeout(120); await ult.click(); await p.waitForTimeout(300);
  ok((await jug()).length === n1 - 1, pre + 'doble toque quita al jugador');
  // formación
  await sec.locator('[data-form="4-4-2"]').click(); await p.waitForTimeout(300); ok((await jug())[0].y === 6, pre + 'formación 4-4-2 recoloca');
  await p.screenshot({ path: `${salida}/pizarra-${movil ? 'movil' : 'escritorio'}.png` });
  // opinión
  await sec.locator('[data-opina]').click(); await p.waitForTimeout(1500);
  ok(pedido && /MI once/.test(pedido) && /siguen en el equipo/.test(pedido), pre + '«¿Qué te parece mi once?» pregunta con TU once y pide comprobar la plantilla');
  ok(await p.locator('.cap').count() === tema.capitulos.length + 1, pre + 'la opinión llega como capítulo nuevo');
  await c.close();
}
await b.close(); process.exit(fallos ? 1 : 0);
