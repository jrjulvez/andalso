// Pruebas de app/laminas/ (encargo 10): el campo, los días y el mapa con los ejemplos, en escritorio (1440x900, ratón)
// y en móvil (390x844, táctil por CDP). Comprueba: pintan; poner, mover y quitar llaman a alPoner, alMover y alQuitar y la
// app de prueba guarda; deshacer lo deja como estaba; arrastrar con el ratón y con el dedo; tocar y poner; la guarda cambia
// al mover (Cortylandia del 25 al 26); alTocar y alPedir; sin scroll horizontal; 0 errores de consola.
// Deja capturas en docs/presentacion/capturas/laminas/.
// Uso: servidor en la raíz (python3 -m http.server 8767) y `node herramientas/pruebas/laminas.js` (PUERTO para otro puerto; SIN_CAPTURAS=1 para no guardarlas).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const PUERTO = process.env.PUERTO || 8767;
const BASE = `http://localhost:${PUERTO}/app/laminas/`;
const CAP = path.join(__dirname, '..', '..', 'docs', 'presentacion', 'capturas', 'laminas');
let fallos = 0, oks = 0;
const ok = (c, txt) => { if (c) { oks++; console.log('OK    ' + txt); } else { fallos++; console.log('FALLA ' + txt); } };

(async () => {
  if (!process.env.SIN_CAPTURAS) fs.mkdirSync(CAP, { recursive: true });
  const b = await chromium.launch();
  for (const movil of [false, true]) {
    const nom = movil ? 'móvil' : 'escritorio', pre = movil ? 'movil' : 'escritorio';
    const ctx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    const errores = [];
    p.on('pageerror', e => errores.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    const cdp = await ctx.newCDPSession(p);
    const abre = async (forma, datos = 'ejemplo') => {
      await p.goto(`${BASE}?forma=${forma}&datos=${datos}&hoy=2026-12-05`);
      await p.waitForFunction(() => window.__listo);
      await p.addStyleTag({ content: '.barra{position:static!important}' });
      await p.waitForTimeout(200);
    };
    const reg = () => p.evaluate(() => window.__registro.map(r => r.que + ' ' + r.txt));
    const limpia = () => p.evaluate(() => { window.__registro.length = 0; });
    const sitio = id => p.evaluate(i => { const s = window.__laminas.obra.sitios.find(x => x.id === i); return s ? JSON.parse(JSON.stringify(s)) : null; }, id);
    const n = () => p.evaluate(() => window.__laminas.obra.sitios.length);
    const centro = async sel => { const e = await p.$(sel); await e.scrollIntoViewIfNeeded(); const r = await e.boundingBox(); return { x: r.x + r.width / 2, y: r.y + Math.min(r.height / 2, 18) }; };
    const toque = async (x, y) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(120); };
    const tocaSel = async sel => { const c = await centro(sel); if (movil) await toque(c.x, c.y); else await p.mouse.click(c.x, c.y); await p.waitForTimeout(120); };
    // arrastrar de un sitio a otro: con el ratón, o con un dedo (eventos táctiles reales por CDP)
    const arrastra = async (de, a) => {
      if (!movil) { await p.mouse.move(de.x, de.y); await p.mouse.down(); for (let i = 1; i <= 12; i++) await p.mouse.move(de.x + (a.x - de.x) * i / 12, de.y + (a.y - de.y) * i / 12); await p.mouse.up(); }
      else {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: de.x, y: de.y }] });
        for (let i = 1; i <= 12; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: de.x + (a.x - de.x) * i / 12, y: de.y + (a.y - de.y) * i / 12 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      }
      await p.waitForTimeout(250);
    };
    // los dos extremos de un arrastre: centra el de salida y mide los dos sin volver a desplazar
    const par = async (sa, sb) => {
      await p.$eval(sa, e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(100);
      const m = async sel => { const r = await (await p.$(sel)).boundingBox(); return { x: r.x + r.width / 2, y: r.y + Math.min(r.height / 2, 18) }; };
      return [await m(sa), await m(sb)];
    };
    const sinScroll = async () => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    const cap = async nombre => { if (process.env.SIN_CAPTURAS) return; const e = await p.$('#lamina'); await e.screenshot({ path: path.join(CAP, `${pre}-${nombre}.png`) }); };
    const capVista = async nombre => { if (process.env.SIN_CAPTURAS) return; await p.waitForTimeout(350); await p.screenshot({ path: path.join(CAP, `${pre}-${nombre}.png`) }); };

    // ---------------- el campo ----------------
    await abre('campo');
    ok(await p.$$eval('.al-s', l => l.length) === 11, `${nom} · campo: pinta los once puestos`);
    ok(await p.$eval('.al-s[data-s="S9"]', e => e.classList.contains('e-aviso') && /Como/.test(e.textContent)), `${nom} · campo: Nico Paz con su aviso («hoy, en el Como»)`);
    ok(await p.$eval('.al-s[data-s="S2"]', e => e.classList.contains('e-vacio') && /2/.test(e.querySelector('.al-vac b').textContent)) && await p.$eval('.al-s[data-s="S11"]', e => e.classList.contains('e-tuyo')), `${nom} · campo: el lateral derecho, vacío y con su dorsal (sin nombres de los que no hay hechos); «Un nueve que fichar», tuyo, en verde`);
    ok(await p.$$eval('.al-s.e-vacio .al-vac', l => l.length === 9 && l.every(e => getComputedStyle(e).borderTopStyle === 'none')), `${nom} · campo: los puestos vacíos llevan su dorsal, sin círculo punteado`);
    ok(await p.$eval('.al-cab', e => /2 de 11 puestos/.test(e.textContent) && /comprobado el 5 dic 2026/.test(e.textContent) && !/Sin IA|guarda|en verde/.test(e.textContent)), `${nom} · campo: la cabecera da datos, sin explicarse a sí misma`);
    ok(await p.$eval('.al-guarda', e => /el Madrid conserva una opción de recompra/.test(e.textContent) && !/Carvajal/.test(e.textContent)), `${nom} · campo: el aviso de Nico Paz dice lo del hecho, y Carvajal ya no está`);
    ok(await p.$$eval('.al-campo-f img, .al-campo-f [style*="background-image"]', l => l.length) === 0, `${nom} · campo: a línea, sin imágenes (ni fotos ni escudos)`);
    ok(await sinScroll(), `${nom} · campo: sin scroll horizontal`);
    await cap('campo');
    // poner: escribir un nombre, tocar un puesto vacío
    await limpia();
    await p.fill('.al-bandeja input[name=t]', 'Un portero de la cantera');
    await tocaSel('.al-bandeja button[type=submit]');
    ok(await p.evaluate(() => document.querySelector('.al').classList.contains('mano')), `${nom} · campo: lo escrito queda en la mano`);
    await tocaSel('.al-s[data-s="S1"]');
    let s1 = await sitio('S1');
    ok(s1 && s1.texto === 'Un portero de la cantera' && s1.puesto === 'POR' && (await reg()).some(r => r.startsWith('alPoner')), `${nom} · campo: poner en el puesto vacío llama a alPoner y se guarda (${JSON.stringify(s1)})`);
    ok(await p.$eval('.al-s[data-s="S1"]', e => e.classList.contains('e-sin-comprobar')), `${nom} · campo: un nombre escrito a mano, sin hechos: sin comprobar`);
    // deshacer
    await tocaSel('.al-herr [data-acc="deshacer"]');
    s1 = await sitio('S1');
    ok(s1 && !s1.texto && s1.puesto === 'POR', `${nom} · campo: deshacer vacía otra vez el puesto`);
    // mover: arrastrar a Nico Paz al puesto vacío de ED (cambian de sitio)
    await limpia();
    await arrastra(...await par('.al-s[data-s="S9"] .al-m', '.al-s[data-s="S8"] .al-m'));
    let s9 = await sitio('S9');
    ok(s9 && s9.puesto === 'ED' && (await reg()).filter(r => r.startsWith('alMover')).length === 2, `${nom} · campo: arrastrar a Nico Paz a ED llama a alMover y cambia de puesto (${s9 && s9.puesto})`);
    await cap('campo-movido');
    await tocaSel('.al-herr [data-acc="deshacer"]');
    s9 = await sitio('S9');
    ok(s9.puesto === 'MP' && (await sitio('S8')).puesto === 'ED', `${nom} · campo: deshacer lo devuelve a MP`);
    // tocar: la ficha, alTocar y un hecho
    await limpia();
    await tocaSel('.al-s[data-s="S9"]');
    ok(await p.$eval('.al-ficha', e => e.classList.contains('abierta') && /Nico Paz/.test(e.textContent) && /Opción de recompra/.test(e.textContent)), `${nom} · campo: tocar abre la ficha con lo que se sabe`);
    ok((await reg()).some(r => r.startsWith('alTocar Z1')), `${nom} · campo: tocar llama a alTocar con la pieza`);
    await capVista('campo-ficha');
    await tocaSel('.al-ficha [data-hecho="H1"]');
    ok((await reg()).some(r => r.startsWith('alTocar H1')), `${nom} · campo: tocar un hecho de la ficha llama a alTocar con el hecho`);
    // quitar: sacar a Nico Paz del puesto (el puesto se queda, vacío)
    await tocaSel('.al-ficha [data-acc="cierra"]');
    await limpia();
    await tocaSel('.al-s[data-s="S9"]');
    await tocaSel('.al-ficha [data-acc="quitar"]');
    const s9b = await sitio('S9');
    ok(s9b && !s9b.pieza && s9b.puesto === 'MP' && (await reg()).some(r => r.startsWith('alMover')), `${nom} · campo: sacar del puesto lo vacía (alMover) y el puesto queda`);
    ok(await p.$eval('.al-pista', e => e.classList.contains('ver') && /Deshacer/.test(e.textContent)), `${nom} · campo: la pista ofrece deshacer`);
    await tocaSel('.al-pista [data-acc="deshacer"]');
    ok((await sitio('S9')).pieza === 'Z1', `${nom} · campo: deshacer desde la pista vuelve a poner a Nico Paz`);
    await p.waitForTimeout(4300);
    ok(await p.$eval('.al-pista', e => !e.classList.contains('ver')) && await p.$eval('.al', e => !e.classList.contains('con-pista')), `${nom} · campo: la pista se cierra sola a los 4 s y deja de reservar sitio`);
    // comprobar: alPedir
    await limpia();
    await tocaSel('.al-herr [data-acc="comprobar"]');
    const pedido = (await reg()).find(r => r.startsWith('alPedir'));
    ok(pedido && /comprobar/.test(pedido) && /Nico Paz/.test(pedido) && /H1/.test(pedido) && !/nueve/.test(pedido), `${nom} · campo: «Comprueba a los once» llama a alPedir con lo del mundo, sin lo tuyo`);

    // ---------------- los días ----------------
    await abre('dias');
    ok(await p.$$eval('.al-dia[data-dia]', l => l.length) === 18, `${nom} · días: pinta los 18 días del plan`);
    ok(await p.$eval('.al-dia[data-dia]', e => e.dataset.dia === '2026-12-20') && await p.$$eval('.al-dia.fuera', l => l.length) === 0, `${nom} · días: la retícula empieza el primer día del plan, sin días de fuera`);
    if (movil) ok(await p.$$eval('.al-agenda.nada .al-dl', l => l.every(e => !e.children.length)) && await p.$$eval('.al-fr', l => l.length) === 0 && await p.evaluate(() => document.querySelector('.al-sem').getBoundingClientRect().height) < 1900, `${nom} · días: la agenda no pinta franjas vacías (${await p.evaluate(() => Math.round(document.querySelector('.al-sem').getBoundingClientRect().height))} px)`);
    else ok(await p.$eval('.al-sem-c', e => e.textContent === 'dom'), `${nom} · días: la semana empieza en domingo, el día que empieza el plan`);
    ok(await p.$eval('.al-d[data-s="S5"]', e => e.classList.contains('e-problema')), `${nom} · días: Cortylandia el 25, tachada (no hay pases)`);
    ok(await p.$eval('.al-guarda', e => /El 25 no hay pases de Cortylandia/.test(e.textContent) && /El 5 por la tarde se pisan/.test(e.textContent)), `${nom} · días: la guarda dice lo del 25 y lo del 5 por la tarde`);
    ok(await sinScroll(), `${nom} · días: sin scroll horizontal`);
    await cap('dias');
    // poner: arrastrar «Las luces» al 22 por la tarde
    await limpia();
    let antes = await n();
    if (!movil) await arrastra(...await par('.al-z[data-z="Z1"]', '[data-zona="2026-12-22|tarde"]'));
    else { await tocaSel('.al-z[data-z="Z1"]'); await tocaSel('[data-zona="2026-12-22|"]'); }
    let nuevo = await p.evaluate(() => window.__laminas.obra.sitios.slice(-1)[0]);
    ok(await n() === antes + 1 && nuevo.pieza === 'Z1' && nuevo.dia === '2026-12-22' && nuevo.hora === '18:00' && (await reg()).some(r => r.startsWith('alPoner')), `${nom} · días: ${movil ? 'tocar la pieza y tocar el día' : 'arrastrar una pieza a un día'} la pone (alPoner), con su hora (${JSON.stringify(nuevo)})`);
    // mover: Cortylandia del 25 al 26 por la tarde, y la guarda deja de quejarse
    await limpia();
    await arrastra(...await par('.al-d[data-s="S5"]', movil ? '[data-zona="2026-12-26|"]' : '[data-zona="2026-12-26|tarde"]'));
    const s5 = await sitio('S5');
    ok(s5.dia === '2026-12-26' && s5.hora === 'tarde' && (await reg()).some(r => r.startsWith('alMover')), `${nom} · días: arrastrar ${movil ? 'con el dedo' : 'con el ratón'} mueve Cortylandia al 26, por la tarde (alMover)`);
    ok(await p.$eval('.al-d[data-s="S5"]', e => !e.classList.contains('e-problema')) && await p.$eval('.al-guarda', e => !/El 25 no hay pases/.test(e.textContent)), `${nom} · días: el 26 sí hay pases: la guarda deja de avisar`);
    await cap('dias-movido');
    // quitar desde la ficha
    await limpia();
    antes = await n();
    await tocaSel('.al-d[data-s="S7"]');
    ok(await p.$eval('.al-ficha', e => /no tienes ningún hecho de esto/.test(e.textContent) && (e.textContent.match(/ningún hecho/g) || []).length === 1 && /Nada con fuente todavía/.test(e.textContent)), `${nom} · días: la ficha de lo que no tiene hechos lo dice una sola vez`);
    await capVista('dias-ficha');
    await tocaSel('.al-ficha [data-acc="quitar"]');
    ok(await n() === antes - 1 && !(await sitio('S7')) && (await reg()).some(r => r.startsWith('alQuitar S7')), `${nom} · días: quitar llama a alQuitar y el sitio desaparece`);
    // deshacer: con el botón, y (en escritorio) con Ctrl+Z
    await tocaSel('.al-herr [data-acc="deshacer"]');
    ok(!!(await sitio('S7')) && await n() === antes, `${nom} · días: deshacer devuelve «Patinar sobre hielo»`);
    if (!movil) {
      await p.click('.al-tit'); await p.keyboard.press('Control+z'); await p.waitForTimeout(200);
      ok((await sitio('S5')).dia === '2026-12-25', `${nom} · días: Ctrl+Z deshace el cambio de día de Cortylandia`);
    } else {
      await tocaSel('.al-herr [data-acc="deshacer"]');
      ok((await sitio('S5')).dia === '2026-12-25', `${nom} · días: deshacer otra vez devuelve Cortylandia al 25`);
    }
    // mover desde la ficha, con el selector de día (sin arrastrar: lo que se hace con teclado o lector de pantalla)
    await tocaSel('.al-d[data-s="S6"]');
    await p.selectOption('.al-ficha select[data-cambia="dia"]', '2026-12-28'); await p.waitForTimeout(200);
    ok((await sitio('S6')).dia === '2026-12-28', `${nom} · días: cambiar el día en la ficha mueve la merienda al 28`);
    // la densidad
    await abre('dias', 'grande');
    ok(await sinScroll() && await p.$$eval('.al-d', l => l.length) > 50, `${nom} · días: un plan con más de 50 cosas sigue sin scroll horizontal`);
    await cap('dias-lleno');

    // ---------------- el mapa ----------------
    await abre('mapa');
    const it = await p.$$eval('.al-ip', l => l.map(e => e.textContent.replace(/\s+/g, ' ').trim()));
    ok(it.length === 3 && /^21 lun · dic 1 Mercado de la Plaza Mayor Plaza Mayor · mañana/.test(it[0]) && /Cortylandia El Corte Inglés de Preciados/.test(it[1]) && /Casa de los abuelos sin sitio todavía/.test(it[2]), `${nom} · mapa: un itinerario numerado por día, con el sitio de cada cosa (${it.join(' | ')})`);
    ok(await p.$eval('.al-tramo', e => /^4[0-9]0\u00a0m en línea recta$/.test(e.textContent.trim())) && await p.$$eval('.al-fondo svg, .al-fondo [class*="coord"]', l => l.length) === 0, `${nom} · mapa: la distancia entre dos sitios seguidos, sin retícula ni coordenadas`);
    await tocaSel('.al-z[data-z="Z2"]');
    ok(await p.$$eval('.al-ip', l => l.length) === 4 && (await reg()).some(r => r.startsWith('alPoner')), `${nom} · mapa: tocar una pieza la añade al itinerario (alPoner)`);
    await tocaSel('.al-herr [data-acc="deshacer"]');
    ok(await sinScroll(), `${nom} · mapa: sin scroll horizontal`);
    await cap('mapa');
    // vacías
    await abre('campo', 'vacio');
    ok(await p.$$eval('.al-s.e-vacio', l => l.length) === 11, `${nom} · campo vacío: once puestos vacíos`);
    await abre('dias', 'vacio');
    ok(await p.$eval('.al-guarda', e => /Nada que no cuadre/.test(e.textContent)), `${nom} · días vacío: la guarda no ve nada`);

    ok(!errores.length, `${nom}: 0 errores de consola${errores.length ? ' (' + errores.slice(0, 3).join(' | ') + ')' : ''}`);
    await ctx.close();
  }
  await b.close();
  console.log(`\n${oks} bien, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
