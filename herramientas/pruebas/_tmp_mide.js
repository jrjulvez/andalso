const { chromium } = require('playwright');
const D = '/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/v/';
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
 await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
 await p.goto('http://localhost:8767/mesa/escenario/'); await p.waitForTimeout(6500);
 const confs = JSON.parse(process.argv[2] || '[null]');
 for (const [i, m] of confs.entries()) {
  const r = await p.evaluate(m => { if (m) { const t = JSON.parse(JSON.stringify(window.__t || null)); }
    const R = e => { const x = e.getBoundingClientRect(); return [Math.round(x.left), Math.round(x.top), Math.round(x.right), Math.round(x.bottom)]; };
    const cab = R(document.querySelector('#cab')); const ns = [...document.querySelectorAll('#visorE .esq-idea, #visorE .esq-idea *, #visorE .esq-rot, #visorE [class*=rot]')].filter(e=>e.getBoundingClientRect().width>0).map(R);
    const pie = getComputedStyle(document.body).getPropertyValue('--pie');
    const bx = ns.reduce((a, n) => [Math.min(a[0], n[0]), Math.min(a[1], n[1]), Math.max(a[2], n[2]), Math.max(a[3], n[3])], [1e9, 1e9, -1e9, -1e9]);
    const sol = ns.filter(n => n[0] < cab[2] && n[2] > cab[0] && n[1] < cab[3] && n[3] > cab[1]).length;
    return { cab, bx, sol, pie, n: ns.length, zoom: (document.querySelector('#visorE .esq-zoom') || {}).textContent };
  }, m); console.log(JSON.stringify(r)); }
 await b.close(); })();
