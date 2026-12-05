// Pruebas de app/vistas/ (encargo 08): las cuatro vistas con el ejemplo, con 200 hechos y con un tema vacío,
// en escritorio (1440x900, ratón) y móvil (390x844, táctil por CDP).
// Comprueba: pintan; tocar llama a alTocar; arrastrar de un hecho a otro llama a alRelacionar (y se deshace);
// cada hueco o pregunta llama a alPedir; zoom con rueda, Ctrl + rueda y pellizco; teclado; ampliar; rendimiento con 200;
// movimiento reducido; 0 errores de consola. Deja capturas en docs/presentacion/capturas/vistas/.
// Uso: servidor en la raíz (python3 -m http.server 8767) y `node herramientas/pruebas/vistas.js` (PUERTO para otro puerto; SIN_CAPTURAS=1 para no guardarlas).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const PUERTO = process.env.PUERTO || 8767;
const BASE = `http://localhost:${PUERTO}/app/vistas/`;
const CAP = path.join(__dirname, '..', '..', 'docs', 'presentacion', 'capturas', 'vistas');
const VISTAS = ['tiempo', 'red', 'causa', 'mapa'];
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
    await p.addInitScript(m => { window.movilPrueba = m; }, movil);
    p.on('pageerror', e => errores.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    const cdp = await ctx.newCDPSession(p);
    const abre = async (vista, datos) => {
      await p.goto(`${BASE}?vista=${vista}&datos=${datos}`);
      await p.waitForFunction(() => window.__listo);
      await p.waitForTimeout(400);
    };
    const reg = () => p.evaluate(() => window.__registro.map(r => r.que));
    const k = () => p.evaluate(() => window.__vistas.handle.camara.k);
    const toque = async (x, y) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };

    // 1 · las cuatro vistas pintan con el ejemplo, con 200 hechos y con un tema vacío
    for (const datos of ['ejemplo', 'grande', 'vacio']) {
      for (const v of VISTAS) {
        await abre(v, datos);
        await p.waitForTimeout(datos === 'ejemplo' ? 1900 : 600);
        const info = await p.evaluate(() => {
          const r = document.querySelector('#vista .av');
          return { hay: !!r, titulo: r && r.querySelector('.av-tit').textContent, sub: r && r.querySelector('.av-sub').textContent, hechos: r ? r.querySelectorAll('[data-h]').length : 0, puntos: r ? r.querySelectorAll('.av-punto').length : 0, ancho: document.documentElement.scrollWidth };
        });
        const esperaHechos = datos !== 'vacio';
        ok(info.hay && info.sub.length > 10 && (esperaHechos ? (info.hechos > 0 || info.puntos > 0) : info.hechos === 0), `${nom} · ${datos} · ${v}: pinta (${info.hechos} hechos a la vista${info.puntos ? ', ' + info.puntos + ' lugares' : ''}) · «${info.sub.slice(0, 70)}…»`);
        ok(info.ancho <= (movil ? 390 : 1440), `${nom} · ${datos} · ${v}: sin scroll horizontal (${info.ancho} px)`);
        if (!process.env.SIN_CAPTURAS && datos !== 'vacio') {
          await p.evaluate(() => document.querySelector('.sala-cab').scrollIntoView());
          await p.waitForTimeout(150);
          await p.screenshot({ path: path.join(CAP, `${pre}-${datos}-${v}.png`), fullPage: false });
        }
        if (!process.env.SIN_CAPTURAS && datos === 'vacio' && v === 'mapa') { await p.evaluate(() => document.querySelector('.sala-cab').scrollIntoView()); await p.screenshot({ path: path.join(CAP, `${pre}-vacio-mapa.png`) }); }
      }
    }

    // 1 bis · el contorno del mapa: tierra donde hay tierra y mar donde hay mar (en coordenadas del mundo, con la misma proyección)
    for (const datos of ['ejemplo', 'grande']) {
      await abre('mapa', datos); await p.waitForTimeout(300);
      const res = await p.evaluate(() => {
        const V = window.__vistas.handle._v, cs = V.est.cosc, path = V.root.querySelector('.av-geo .tierra');
        const dentro = (lat, lon) => path.isPointInFill(new DOMPoint(lon * cs, -lat));
        const TIERRA = { 'París': [48.86, 2.35], 'Lyon': [45.76, 4.84], 'Burdeos': [44.84, -0.58], 'Madrid': [40.42, -3.70], 'Zaragoza': [41.65, -0.88], 'interior de Portugal': [39.6, -8.0], 'Roma': [41.90, 12.50], 'Florencia': [43.77, 11.25], 'Londres': [51.51, -0.13], 'Birmingham': [52.49, -1.89], 'Fráncfort': [50.11, 8.68], 'Varsovia': [52.23, 21.01], 'Moscú': [55.75, 37.62], 'Pekín': [39.9, 116.4], 'Chicago': [41.88, -87.63], 'Denver': [39.74, -104.99], 'Nairobi': [-1.29, 36.82] };
        const MAR = { 'golfo de Vizcaya': [46, -5], 'Atlántico frente a Galicia': [43, -12], 'golfo de León': [42.5, 4.5], 'Tirreno': [40, 12], 'mar del Norte': [55, 3], 'canal de la Mancha': [50.1, -2.5], 'Adriático': [43, 15.5], 'Atlántico central': [30, -40], 'Pacífico norte': [40, -170], 'Pacífico sur': [-20, -140], 'Índico': [-20, 80] };
        const malT = Object.entries(TIERRA).filter(([, [a, o]]) => !dentro(a, o)).map(([n]) => n);
        const malM = Object.entries(MAR).filter(([, [a, o]]) => dentro(a, o)).map(([n]) => n);
        return { malT, malM, nT: Object.keys(TIERRA).length, nM: Object.keys(MAR).length };
      });
      ok(!res.malT.length, `${nom} · mapa (${datos}): los ${res.nT} puntos de tierra conocidos caen en tierra${res.malT.length ? ' → fuera: ' + res.malT.join(', ') : ''}`);
      ok(!res.malM.length, `${nom} · mapa (${datos}): los ${res.nM} puntos de mar conocidos caen en mar${res.malM.length ? ' → en tierra: ' + res.malM.join(', ') : ''}`);
    }
    // y de cerca: Francia, la Península, Italia y Gran Bretaña enteras al acercarse
    if (!process.env.SIN_CAPTURAS) {
      await abre('mapa', 'ejemplo'); await p.waitForTimeout(1200);
      await p.evaluate(() => { const V = window.__vistas.handle._v, cs = V.est.cosc; V.tocado = true; Object.assign(V.cam, V.centraEn(2 * cs, -44, V.limites().kMax * 0.8)); V.aplica(); document.querySelector('.sala-cab').scrollIntoView(); });
      await p.waitForTimeout(200);
      await p.screenshot({ path: path.join(CAP, `${pre}-ejemplo-mapa-cerca.png`) });
    }

    // 2 · tocar un hecho llama a alTocar y abre su ficha (en las cuatro vistas)
    for (const v of VISTAS) {
      await abre(v, 'ejemplo');
      await p.waitForTimeout(1200);
      const sel = '#vista .av-capa [data-h], #vista .av-pantalla [data-h], #vista .av-extra [data-h]';
      const el = p.locator(sel).first();
      await el.scrollIntoViewIfNeeded();
      const bb = await el.boundingBox();
      if (movil) await toque(bb.x + Math.min(20, bb.width / 2), bb.y + Math.min(14, bb.height / 2)); else await el.click({ position: { x: Math.min(20, bb.width / 2), y: Math.min(14, bb.height / 2) } });
      await p.waitForTimeout(450);
      const r = await reg(), ficha = await p.evaluate(() => document.querySelector('#vista .av-ficha').classList.contains('abierta'));
      ok(r[r.length - 1] === 'alTocar' && ficha, `${nom} · ${v}: tocar un hecho llama a alTocar y abre la ficha`);
      if (!process.env.SIN_CAPTURAS && v === 'red') await p.screenshot({ path: path.join(CAP, `${pre}-ejemplo-red-ficha.png`) });
      if (!process.env.SIN_CAPTURAS && v === 'mapa' && !movil) await p.screenshot({ path: path.join(CAP, `${pre}-ejemplo-mapa-ficha.png`) });
      // Escape cierra
      await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      ok(!(await p.evaluate(() => document.querySelector('#vista .av-ficha').classList.contains('abierta'))), `${nom} · ${v}: Escape cierra la ficha`);
    }

    // 3 · arrastrar de un hecho a otro llama a alRelacionar; se guarda como tuya y se deshace
    await abre('red', 'ejemplo');
    await p.waitForTimeout(1600);
    await p.evaluate(() => document.querySelector('#vista .av-capa [data-h="H6"]').scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(200);
    const centro = async id => { const bb = await p.locator(`#vista .av-capa [data-h="${id}"]`).boundingBox(); return { x: bb.x + bb.width * 0.5, y: bb.y + bb.height * 0.45 }; };
    const A = await centro('H5'), B = await centro('H6');
    if (!movil) {
      await p.mouse.move(A.x, A.y); await p.mouse.down();
      for (let i = 1; i <= 12; i++) await p.mouse.move(A.x + (B.x - A.x) * i / 12, A.y + (B.y - A.y) * i / 12);
      await p.mouse.up();
    } else {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: A.x, y: A.y }] });
      await p.waitForTimeout(520); // mantener pulsado
      for (let i = 1; i <= 10; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: A.x + (B.x - A.x) * i / 10, y: A.y + (B.y - A.y) * i / 10 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
    await p.waitForTimeout(300);
    const hayElige = await p.locator('#vista .av-elige').count();
    ok(hayElige === 1, `${nom} · Conexiones: al soltar sobre otro hecho sale «qué relación hay»`);
    if (!process.env.SIN_CAPTURAS && hayElige) await p.screenshot({ path: path.join(CAP, `${pre}-ejemplo-red-elegir.png`) });
    if (hayElige) {
      const op = p.locator('#vista .av-elige [data-tipo="explica"]');
      if (movil) { const bb = await op.boundingBox(); await toque(bb.x + 20, bb.y + bb.height / 2); } else await op.click();
      await p.waitForTimeout(700);
    }
    let r = await reg();
    const tuya = await p.evaluate(() => (window.__vistas.tema.relaciones || []).some(x => x.de === 'H5' && x.a === 'H6' && x.tipo === 'explica' && x.sostiene === 'tuya'));
    const verde = await p.evaluate(() => [...document.querySelectorAll('#vista path.ar')].some(x => x.getAttribute('stroke') === '#7FB89A'));
    ok(r[r.length - 1] === 'alRelacionar' && tuya && verde, `${nom} · Conexiones: arrastrar de un hecho a otro llama a alRelacionar(H5, H6, explica); queda guardada como tuya y en verde`);
    if (!process.env.SIN_CAPTURAS) await p.screenshot({ path: path.join(CAP, `${pre}-ejemplo-red-tuya.png`) });
    const des = p.locator('#vista [data-acc="deshacer"]');
    ok(await des.isVisible(), `${nom} · Conexiones: aparece «Deshacer»`);
    await des.click(); await p.waitForTimeout(400);
    r = await reg();
    const quitada = await p.evaluate(() => !(window.__vistas.tema.relaciones || []).some(x => x.de === 'H5' && x.a === 'H6' && x.sostiene === 'tuya'));
    ok(r[r.length - 1] === 'deshacer' && quitada, `${nom} · Conexiones: «Deshacer» quita la relación tuya (alQuitar)`);

    // 4 · cada hueco o pregunta llama a alPedir (todas las de las cuatro vistas)
    const tiposPedir = new Set();
    for (const v of VISTAS) {
      await abre(v, 'ejemplo');
      await p.waitForTimeout(1400);
      let datos = 'ejemplo';
      if (!(await p.locator('#vista .av [data-pide]').count())) { datos = 'grande'; await abre(v, 'grande'); await p.waitForTimeout(500); } // el ejemplo no tiene sueltos: se prueba con el grande
      await p.evaluate(() => { const b = document.querySelector('#vista [data-acc="falta-todo"]'); if (b) b.click(); });
      const n = Math.min(40, await p.locator('#vista .av [data-pide]').count());
      let bien = 0;
      for (let i = 0; i < n; i++) {
        const antes = (await reg()).length;
        await p.evaluate(i => { const els = document.querySelectorAll('#vista .av [data-pide]'); if (els[i]) els[i].click(); }, i);
        const r2 = await reg();
        if (r2.length === antes + 1 && r2[r2.length - 1] === 'alPedir') { bien++; tiposPedir.add(await p.evaluate(() => window.__registro[window.__registro.length - 1].txt.split(' · ')[0])); }
      }
      ok(n > 0 && bien === n, `${nom} · ${v} (${datos}): ${bien} de ${n} huecos y preguntas llaman a alPedir`);
    }
    console.log('      tipos de alPedir vistos: ' + [...tiposPedir].join(', '));

    // 5 · zoom: rueda (tras pulsar dentro), Ctrl + rueda (pellizco del trackpad) y pellizco táctil
    for (const v of ['red', 'mapa', 'tiempo']) {
      if (movil && v === 'tiempo') continue; // en el móvil, Tiempo es una lista vertical
      await abre(v, 'ejemplo'); await p.waitForTimeout(1200);
      await p.evaluate(() => document.querySelector('#vista .av-lienzo').scrollIntoView({ block: window.movilPrueba ? 'start' : 'center' }));
      await p.waitForTimeout(150);
      const L = await p.locator('#vista .av-lienzo').boundingBox();
      const cx = L.x + L.width * 0.5, cy = L.y + Math.min(L.height * 0.5, 300);
      const k0 = await k();
      if (!movil) {
        const zona = { x: L.x + 12, y: L.y + 14 }; // esquina del lienzo: vacía en las tres vistas
        await p.mouse.move(cx, cy);
        await p.keyboard.down('Control'); await p.mouse.wheel(0, -60); await p.keyboard.up('Control'); await p.waitForTimeout(150);
        const k1 = await k();
        ok(k1 > k0, `escritorio · ${v}: Ctrl + rueda (pellizco del trackpad) acerca (${k0.toFixed(3)} → ${k1.toFixed(3)})`);
        await p.mouse.click(zona.x, zona.y); await p.mouse.move(cx, cy); await p.mouse.wheel(0, 300); await p.waitForTimeout(150);
        const k2 = await k();
        ok(k2 < k1, `escritorio · ${v}: tras pulsar dentro, la rueda aleja (${k1.toFixed(3)} → ${k2.toFixed(3)})`);
        const x0 = await p.evaluate(() => window.__vistas.handle.camara.x);
        await p.mouse.move(zona.x + 200, zona.y); await p.mouse.down(); await p.mouse.move(zona.x + 90, zona.y + 4, { steps: 6 }); await p.mouse.up();
        const x1 = await p.evaluate(() => window.__vistas.handle.camara.x);
        ok(Math.abs(x1 - x0) > 20, `escritorio · ${v}: arrastrar en vacío mueve el lienzo (${Math.round(x1 - x0)} px)`);
        // al salir del lienzo, la rueda vuelve a ser de la página
        await p.mouse.move(cx, L.y - 40); await p.mouse.move(cx, cy);
        const k3 = await k(), y0 = await p.evaluate(() => scrollY);
        await p.mouse.wheel(0, 200); await p.waitForTimeout(200);
        ok((await k()) === k3 && (await p.evaluate(() => scrollY)) !== y0, `escritorio · ${v}: sin pulsar dentro, la rueda mueve la página y no secuestra el panel`);
      } else {
        const tp = d => [{ x: cx - d, y: cy, id: 1 }, { x: cx + d, y: cy, id: 2 }];
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(30) });
        for (let d = 30; d <= 120; d += 10) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(d) });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await p.waitForTimeout(200);
        const k1 = await k();
        ok(k1 > k0 * 1.5, `móvil · ${v}: pellizcar con dos dedos acerca (${k0.toFixed(3)} → ${k1.toFixed(3)})`);
        if (!process.env.SIN_CAPTURAS) await p.screenshot({ path: path.join(CAP, `movil-ejemplo-${v}-pellizco.png`) });
        const x0 = await p.evaluate(() => window.__vistas.handle.camara.x);
        const y1 = L.y + L.height * 0.62;
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: L.x + 8, y: y1 }] });
        for (let i = 1; i <= 6; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: L.x + 8 + i * 15, y: y1 + i * 6 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        const x1 = await p.evaluate(() => window.__vistas.handle.camara.x);
        ok(Math.abs(x1 - x0) > 20, `móvil · ${v}: arrastrar con un dedo mueve el lienzo (${Math.round(x1 - x0)} px)`);
      }
      // «Ver todo» vuelve a encajar
      await p.locator('#vista [data-acc="encaja"]').click(); await p.waitForTimeout(500);
    }

    // 6 · teclado: Tab llega a un hecho, Intro lo toca; R + Intro relaciona
    if (!movil) {
      await abre('red', 'ejemplo'); await p.waitForTimeout(1500);
      await p.locator('#vista .av-capa [data-h="H2"]').focus();
      await p.keyboard.press('Enter'); await p.waitForTimeout(300);
      r = await reg();
      ok(r[r.length - 1] === 'alTocar', 'escritorio · teclado: Intro sobre un hecho llama a alTocar');
      await p.keyboard.press('Escape');
      await p.locator('#vista .av-capa [data-h="H4"]').focus(); await p.keyboard.press('r');
      await p.locator('#vista .av-capa [data-h="H6"]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      ok(await p.locator('#vista .av-elige').count() === 1, 'escritorio · teclado: R sobre un hecho y después Intro sobre otro abre «qué relación hay»');
      await p.keyboard.press('Escape');
      const foco = await p.evaluate(() => { const el = document.querySelector('#vista .av-capa [data-h]'); el.focus(); return getComputedStyle(el).outlineStyle; });
      ok(foco !== 'none', `escritorio · teclado: el foco se ve (outline ${foco})`);
      // ampliar a pantalla completa y volver
      await p.locator('#vista [data-acc="ampliar"]').click(); await p.waitForTimeout(500);
      const amp = await p.evaluate(() => document.fullscreenElement === document.querySelector('#vista .av') || document.querySelector('#vista .av').classList.contains('av-ampliada'));
      ok(amp, 'escritorio · «Ampliar» pone el panel a pantalla completa');
      if (!process.env.SIN_CAPTURAS) await p.screenshot({ path: path.join(CAP, 'escritorio-ejemplo-red-ampliada.png') });
      await p.locator('#vista [data-acc="ampliar"]').click(); await p.waitForTimeout(400);
    }

    // 6 bis · Tiempo: acercarse a «hoy» estira el tiempo (marcas por semanas) sin agrandar las tarjetas
    if (!movil) {
      await abre('tiempo', 'ejemplo'); await p.waitForTimeout(1500);
      await p.evaluate(() => document.querySelector('#vista .av-lienzo').scrollIntoView({ block: 'center' }));
      const hb = await p.locator('#vista .av-hoy').boundingBox();
      await p.mouse.move(hb.x, hb.y + hb.height / 2);
      for (let i = 0; i < 6; i++) { await p.keyboard.down('Control'); await p.mouse.wheel(0, -40); await p.keyboard.up('Control'); await p.waitForTimeout(60); }
      await p.waitForTimeout(300);
      const kt = await k(), semanas = await p.evaluate(() => [...document.querySelectorAll('#vista .av-eje text')].some(t => /^\d+ \w+$/.test(t.textContent)));
      ok(kt > 3 && semanas, `escritorio · Tiempo: acercarse estira el tiempo hasta las semanas (k ${kt.toFixed(2)})`);
      if (!process.env.SIN_CAPTURAS) await p.screenshot({ path: path.join(CAP, 'escritorio-ejemplo-tiempo-acercado.png') });
    }

    // 7 · rendimiento con 200 hechos: lo que tarda cada paso de zoom (pinta incluido)
    if (!movil) {
      for (const v of ['red', 'tiempo', 'mapa']) {
        await abre(v, 'grande'); await p.waitForTimeout(800);
        const t = await p.evaluate(() => {
          const V = window.__vistas.handle._v, L = V.lienzo, W = L.clientWidth / 2, H = L.clientHeight / 2, ms = [];
          for (let i = 0; i < 40; i++) { const t0 = performance.now(); V.zoomEn(i < 20 ? 1.06 : 1 / 1.06, W, H); cancelAnimationFrame(V.raf); V.raf = 0; V.aplica(); void L.offsetHeight; ms.push(performance.now() - t0); }
          ms.sort((a, b) => a - b); return { media: ms.reduce((s, x) => s + x, 0) / ms.length, p90: ms[Math.floor(ms.length * 0.9)], max: ms[ms.length - 1] };
        });
        // el máximo es el paso en que cambia el zoom semántico (se rehace el estilo de los 200 hechos una vez)
        ok(t.p90 < 16 && t.max < 50, `escritorio · ${v} con 200 hechos: cada paso de zoom tarda ${t.media.toFixed(1)} ms de media (p90 ${t.p90.toFixed(1)} ms, máximo ${t.max.toFixed(1)} ms; un fotograma son 16,7)`);
      }
    }

    // 8 · movimiento reducido: nada se anima
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await abre('red', 'ejemplo'); await p.waitForTimeout(200);
    const anims = await p.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
    ok(anims === 0, `${nom} · con prefers-reduced-motion no hay animaciones en marcha (${anims})`);
    await p.emulateMedia({ reducedMotion: 'no-preference' });

    ok(errores.length === 0, `${nom}: 0 errores de consola${errores.length ? ' → ' + errores.slice(0, 3).join(' | ') : ''}`);
    await ctx.close();
  }
  await b.close();
  console.log(`\n${oks} bien, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
})();
