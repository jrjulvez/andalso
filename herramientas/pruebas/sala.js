// Prueba y capturas de la maqueta «La sala» (app/maqueta/ideas/sala.html).
// Uso: con `python3 -m http.server 8769` desde la raíz del repositorio,
//   node herramientas/pruebas/sala.js
// Las capturas van a docs/presentacion/capturas/sala/.
// Sin IA ni red: la maqueta es estática.
const { chromium } = require('playwright');
const path = require('path');
const PUERTO = process.env.PUERTO || 8769;
const URL = `http://localhost:${PUERTO}/app/maqueta/ideas/sala.html`;
const DIR = path.join(__dirname, '..', '..', 'docs', 'presentacion', 'capturas', 'sala');
const ok = [], mal = [];
const comprueba = (c, t) => (c ? ok : mal).push(t);

async function preparar(page) {
  const errores = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push(String(e)));
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.goto(URL);
  await page.waitForSelector('body[data-listo="1"]');
  return errores;
}
const salaDe = (page, pid) => page.evaluate(p => JSON.parse(localStorage.getItem('aa_maqueta_sala_v1') || '{}').sala?.[p], pid);
const titulo = page => page.textContent('#sala-t');
const ancho = page => page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);

(async () => {
  const nav = await chromium.launch();

  // ---------------- ESCRITORIO ----------------
  const ctx = await nav.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const err = await preparar(page);
  const cap = async (n, el) => el ? (await page.$(el)).screenshot({ path: path.join(DIR, `escritorio-${n}.png`) }) : page.screenshot({ path: path.join(DIR, `escritorio-${n}.png`) });

  await cap('01-entrada');
  await page.click('.empezar .btn');
  comprueba((await titulo(page)) === 'Antecedentes', 'entrar: sala 1');
  comprueba((await page.evaluate(() => location.hash)) === '#sala-1', 'entrar: la dirección es #sala-1');
  await page.waitForTimeout(150);
  await cap('02-sala-1');
  // la ayuda se dice una vez
  await page.click('#ayuda-ok');
  comprueba(await page.isHidden('#ayuda'), 'la ayuda se cierra');

  await page.keyboard.press('ArrowRight');
  comprueba((await titulo(page)) === 'Las Cortes', 'teclado: flecha derecha pasa a la sala 2');
  await page.waitForTimeout(100);
  await cap('03-sala-2');
  await cap('04-sala-2-piezas', '.piezas');
  comprueba(await page.isVisible('[data-mueve="p3"][data-a="1"]'), 'la pieza de 1808 propone ir a Antecedentes');

  // mover con la propuesta
  await page.click('[data-mueve="p3"][data-a="1"]');
  comprueba((await salaDe(page, 'p3')) === 1, 'mover: p3 pasa a la sala 1');
  comprueba(await page.isVisible('#aviso'), 'mover: aviso con deshacer');
  await cap('05-movida', '.piezas');
  // deshacer y rehacer
  await page.click('#deshacer');
  comprueba((await salaDe(page, 'p3')) === 2, 'deshacer: p3 vuelve a la sala 2');
  await page.click('[data-mueve="p3"][data-a="1"]');

  // arrastrar con el ratón hasta el plano
  const fila = await page.$('.pz[data-p="p4"] .fe');
  const fb = await fila.boundingBox();
  const destino = await (await page.$('.sb[data-sala="1"]')).boundingBox();
  await page.mouse.move(fb.x + 10, fb.y + 6);
  await page.mouse.down();
  await page.mouse.move(fb.x + 60, fb.y - 40, { steps: 5 });
  await page.mouse.move(destino.x + destino.width / 2, destino.y + destino.height / 2, { steps: 12 });
  await page.screenshot({ path: path.join(DIR, 'escritorio-06-arrastrando.png') });
  await page.mouse.up();
  comprueba((await salaDe(page, 'p4')) === 1, 'arrastrar: p4 pasa a la sala 1 soltándola en el plano');

  // el menú «Llevar a otra sala», con teclado
  await page.click('[data-llevar="p7"]');
  comprueba(await page.isVisible('#ll-p7'), 'menú: se abre');
  await cap('07-llevar-menu', '.pz[data-p="p7"]');
  await page.keyboard.press('Escape');
  comprueba(!(await page.isVisible('#ll-p7')), 'menú: Escape lo cierra');
  comprueba((await page.evaluate(() => document.activeElement.dataset.llevar)) === 'p7', 'menú: el foco vuelve al botón');

  // volver
  await page.keyboard.press('ArrowLeft');
  comprueba((await titulo(page)) === 'Antecedentes', 'volver: flecha izquierda a la sala 1');
  const n1 = await page.$$eval('.lista .pz', l => l.length);
  const orden1 = await page.$$eval('.lista .pz .fe', l => l.map(x => x.textContent));
  comprueba(orden1.join('|') === '25 sep 1808|22 may 1809|29 ene 1810', 'las piezas van por fecha (' + orden1.join(', ') + ')');
  comprueba(n1 === 3, 'la sala 1 tiene ahora 3 piezas más la grande (había 1)');
  comprueba(!(await page.textContent('.ent')).includes('a medias'), 'la sala 1 deja de estar a medias');
  await cap('08-sala-1-llena');

  // ver una pieza: sus fuentes
  await page.click('[data-ver="p3"]');
  comprueba(await page.isVisible('.pz[data-p="p3"] .fu'), 'ver: las fuentes se abren');
  comprueba((await page.$$eval('.pz[data-p="p3"] .fu a', a => a.length)) === 2, 'ver: dos fuentes con enlace');

  // la sala 3 desde el plano y una nota tuya
  await page.click('.sb[data-sala="3"]');
  comprueba((await titulo(page)) === 'La Constitución', 'plano: clic en la sala 3');
  await page.fill('#nota-txt', 'Comparar el artículo 3 con la soberanía en la de 1837.');
  await page.click('#escribe .btn');
  const notas3 = await page.$$eval('.notas .nota p:first-child', l => l.map(x => x.textContent));
  comprueba(notas3.some(t => t.startsWith('Comparar el artículo 3')), 'nota: se guarda');
  const color = await page.$eval('.notas .nota', el => getComputedStyle(el, '::before').backgroundColor);
  comprueba(color === 'rgb(31, 77, 58)', 'nota: lleva la raya verde, en papel (revisión de marca)');
  // revisión de marca (05-12): oscuro solo el plano y la lámina; se lee y se compone en papel
  const fondos = await page.evaluate(() => [getComputedStyle(document.querySelector('.lamina')).backgroundColor, getComputedStyle(document.querySelector('#pliego')).backgroundColor, getComputedStyle(document.querySelector('.plano')).backgroundColor]);
  comprueba(fondos[0] === 'rgb(22, 21, 18)' && fondos[2] === 'rgb(22, 21, 18)' && fondos[1] === 'rgb(240, 236, 227)', `marca: lámina y plano en oscuro, piezas y notas en papel (${fondos.join(' | ')})`);
  const textos = await page.evaluate(() => document.body.innerText);
  comprueba(!/sin confirmar|Vuelve dos veces/.test(textos), 'marca: sin «sin confirmar» ni «Vuelve dos veces»');
  comprueba(await page.evaluate(() => !document.querySelector('.salas') || getComputedStyle(document.querySelector('.salas'), '::before').content === 'none'), 'marca: sin textos girados en el plano');
  await page.waitForTimeout(100);
  await cap('09-sala-3');
  await cap('10-sala-3-notas', '.notas');

  await page.evaluate(() => document.activeElement.blur());
  for (const [n, f] of [[4, '11-sala-4'], [5, '12-sala-5'], [6, '13-sala-6']]) {
    await page.keyboard.press(String(n));
    await page.waitForTimeout(120);
    await cap(f);
  }
  await page.keyboard.press('5');
  await cap('14-sala-5-vigencias', '.grande');
  const cifra = await page.textContent('.grande .gr');
  comprueba(cifra.startsWith('6,5'), 'la cifra de la sala 5 sale calculada: 6,5 años');
  // atrás del navegador
  await page.goBack();
  comprueba((await titulo(page)) === 'Tu sala', 'atrás del navegador: vuelve a la sala anterior');
  // persistencia
  await page.reload();
  await page.waitForSelector('body[data-listo="1"]');
  comprueba((await salaDe(page, 'p4')) === 1, 'recargar: se queda lo movido');
  // páginas enteras
  for (const s of [2, 5]) {
    await page.keyboard.press(String(s));
    await page.waitForTimeout(100);
    await page.evaluate(() => document.querySelector('.barra').style.position = 'relative');
    await page.evaluate(() => Object.assign(document.querySelector('.plano').style, { position: 'relative', top: '0' }));
    await page.evaluate(() => scrollTo(0, 0));
    // página entera: se agranda la ventana en vez de usar fullPage, que pisaba la cabecera de la sala
    await page.setViewportSize({ width: 1440, height: await page.evaluate(() => document.documentElement.scrollHeight) });
    await page.waitForTimeout(80);
    await page.screenshot({ path: path.join(DIR, `escritorio-entera-sala-${s}.png`) });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => { document.querySelector('.barra').style.position = ''; Object.assign(document.querySelector('.plano').style, { position: '', top: '' }); });
  }
  const [sw, iw] = await ancho(page);
  comprueba(sw <= iw, `escritorio: sin scroll horizontal (${sw} de ${iw})`);
  // sin movimiento con reduced-motion
  await page.keyboard.press('3');
  comprueba((await page.evaluate(() => document.getAnimations().length)) === 0, 'reduced-motion: no hay animaciones');
  comprueba(err.length === 0, `escritorio: 0 errores de consola (${err.join(' | ')})`);
  await ctx.close();

  // con movimiento: la transición existe
  const ctxM = await nav.newContext({ viewport: { width: 1440, height: 900 } });
  const pm = await ctxM.newPage();
  await preparar(pm);
  await pm.keyboard.press('2');
  const anim = await pm.evaluate(() => document.getAnimations().length);
  comprueba(anim > 0, 'sin reduced-motion: el paso de sala se anima');
  await ctxM.close();

  // ---------------- MÓVIL ----------------
  const ctx2 = await nav.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  const m = await ctx2.newPage();
  const err2 = await preparar(m);
  const capm = async n => m.screenshot({ path: path.join(DIR, `movil-${n}.png`) });
  const baja = async sel => { await m.evaluate(s => { const el = document.querySelector(s); const y = el.getBoundingClientRect().top + scrollY - 52 - 60 - 16; scrollTo(0, y); }, sel); await m.waitForTimeout(80); };
  await capm('01-entrada');
  await m.tap('.empezar .btn');
  comprueba((await titulo(m)) === 'Antecedentes', 'móvil: tocar entra en la sala 1');
  await m.waitForTimeout(150);
  await capm('02-sala-1');
  // deslizar con el dedo (CDP)
  const cdp = await ctx2.newCDPSession(m);
  const desliza = async (x0, x1, y) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y }] });
    for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + (x1 - x0) * i / 8, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await m.waitForTimeout(200);
    // Chromium se come el primer toque después de un gesto sintético: un toque neutro en el título
    await m.tap('#sala-t').catch(() => {});
  };
  await desliza(330, 80, 520);
  comprueba((await titulo(m)) === 'Las Cortes', 'móvil: deslizar a la izquierda pasa a la sala 2');
  await capm('03-sala-2');
  await baja('.piezas');
  await capm('04-sala-2-piezas');
  // llevar con el dedo
  await m.$eval('[data-llevar="p9"]', el => el.scrollIntoView({ block: 'center' }));
  await m.tap('[data-llevar="p9"]');
  await baja('.pz[data-p="p9"]');
  await capm('05-llevar-menu');
  await m.tap('#ll-p9 [data-a="6"]');
  comprueba((await salaDe(m, 'p9')) === 6, 'móvil: tocar «Llevar a» mueve la pieza a Tu sala');
  await desliza(80, 330, 600);
  comprueba((await titulo(m)) === 'Antecedentes', 'móvil: deslizar a la derecha vuelve a la sala 1');
  await m.tap('.sb[data-sala="4"]');
  comprueba((await titulo(m)) === 'La caída', 'móvil: tocar el plano lleva a la sala 4');
  await capm('06-sala-4');
  await baja('.cartela');
  await capm('07-sala-4-cartela');
  await m.tap('.sb[data-sala="5"]');
  await m.waitForTimeout(100);
  await capm('08-sala-5');
  await baja('.vig');
  await capm('09-sala-5-vigencias');
  await baja('.dicho');
  await capm('10-sala-5-dicho');
  await m.tap('.sb[data-sala="6"]');
  await baja('.notas');
  await m.tap('#nota-txt');
  await m.keyboard.type('Buscar el decreto de 1810 sobre la libertad de imprenta.');
  await m.tap('#escribe .btn');
  comprueba((await m.$$eval('.notas .nota', l => l.length)) === 2, 'móvil: nota guardada en Tu sala');
  await m.evaluate(() => { const a = document.activeElement; a && a.blur(); });
  await m.tap('.sb[data-sala="6"]').catch(() => {});
  await m.evaluate(() => scrollTo(0, document.querySelector('#pliego').offsetTop - 52));
  await m.waitForTimeout(80);
  await capm('11-sala-6');
  await baja('.notas');
  await capm('12-sala-6-notas');
  await baja('.paso');
  await capm('13-paso');
  const [sw2, iw2] = await ancho(m);
  comprueba(sw2 <= iw2, `móvil: sin scroll horizontal (${sw2} de ${iw2})`);
  // tamaño de los toques
  // zona de toque: la caja del elemento con su relleno (los márgenes negativos no la recortan)
  const pequeños = await m.$$eval('.sb, .llevar-b, .ver, .nota .m button, .paso a, #escribe .btn', l => l.filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height < 44; }).map(e => e.className + ':' + Math.round(e.getBoundingClientRect().height)));
  comprueba(pequeños.length === 0, `móvil: zonas de toque de 44 px o más (${pequeños.join(', ')})`);
  for (const s of [1, 3]) {
    await m.tap(`.sb[data-sala="${s}"]`);
    await m.evaluate(() => { document.querySelector('.barra').style.position = 'relative'; Object.assign(document.querySelector('.plano').style, { position: 'relative', top: '0' }); scrollTo(0, 0); });
    await m.screenshot({ path: path.join(DIR, `movil-entera-sala-${s}.png`), fullPage: true });
    await m.evaluate(() => { document.querySelector('.barra').style.position = ''; Object.assign(document.querySelector('.plano').style, { position: '', top: '' }); });
  }
  comprueba(err2.length === 0, `móvil: 0 errores de consola (${err2.join(' | ')})`);
  await ctx2.close();
  await nav.close();

  console.log(ok.filter(Boolean).map(t => 'bien  ' + t).join('\n'));
  console.log(mal.map(t => 'MAL   ' + t).join('\n'));
  console.log(`\n${ok.filter(Boolean).length} bien, ${mal.length} mal`);
  process.exit(mal.length ? 1 : 0);
})();
