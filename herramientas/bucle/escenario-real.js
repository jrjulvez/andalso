// Prueba con IA REAL de mesa/escenario/ (encargo 16): la app de verdad, en Chromium, contra api.andalso.news.
// Lo que traes nace con UNA llamada a motor/articular.js (con los hilos de motor/hilos.js en la misma) y una comprobación.
// Uso: BUCLE_CODIGO="$(cat <archivo privado>)" node herramientas/bucle/escenario-real.js [caso…] [--max N]
// El código solo vive en la memoria del navegador de la prueba: no se imprime ni se escribe en ningún archivo.
// Guarda en docs/bucle/escenario/: <caso>.json (el tema), <caso>-llamadas.json (modelo, tokens, USD, segundos) y la captura.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const raiz = path.resolve(__dirname, '../..'), dir = path.join(raiz, 'docs/bucle/escenario'); fs.mkdirSync(dir, { recursive: true });
const URL_ = `http://localhost:${process.env.PUERTO || 8767}/mesa/escenario/`;
const CODIGO = process.env.BUCLE_CODIGO || ''; if (!CODIGO) { console.error('Falta BUCLE_CODIGO'); process.exit(1); }
const PRECIO = { haiku: [1, 5], sonnet: [3, 15] };
const CASOS = {
  noticia: 'Me ha llegado esto por WhatsApp: «El euríbor se dispara y cierra noviembre en el 3,3 %. Las hipotecas van a subir 95 euros al mes»',
  hecho: 'Granada se rindió a los Reyes Católicos el 2 de enero de 1492',
  filosofica: '¿Qué quiso decir Descartes con pienso, luego existo?',
  geopolitica: '¿Por qué importa Taiwán?',
  sentencia: '¿Qué significa que el Constitucional anulara el estado de alarma de 2020?',
  ia: '¿Nos quitará el trabajo la inteligencia artificial?',
  imprevisto: '¿Por qué el cielo es azul?'
};
const args = process.argv.slice(2), iMax = args.indexOf('--max'), MAX = iMax >= 0 ? +args[iMax + 1] : 16, crece = args.includes('--crece');
const elegidos = args.filter((a, i) => CASOS[a] && args[i - 1] !== '--max');
let total = 0;
(async () => {
  const b = await chromium.launch();
  for (const caso of (elegidos.length ? elegidos : Object.keys(CASOS))) {
    if (total >= MAX) { console.log('tope de llamadas alcanzado'); break; }
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await c.newPage(), llamadas = [], errores = [];
    p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|tile\.openstreetmap|ERR_/.test(m.text())) errores.push(m.text()); });
    await p.route(/tile\.openstreetmap\.org/, r => r.abort());
    await p.route('https://api.andalso.news/**', async r => {
      const u = r.request().url(), m = r.request().method();
      if (/\/temas|\/bolsillo/.test(u)) return r.fulfill({ json: { temas: [], recortes: [] }, headers: { 'access-control-allow-origin': '*' } });
      const cuesta = m === 'POST' && (/news\/$/.test(u) || /\/empezar$/.test(u));
      if (cuesta && total >= MAX) return r.fulfill({ status: 429, json: { error: { message: 'tope de la prueba' } }, headers: { 'access-control-allow-origin': '*' } });
      if (cuesta) total++;
      const t0 = Date.now(), cuerpo = cuesta ? JSON.parse(r.request().postData() || '{}') : null;
      // la invitación de evaluación («bucle…») va sin origen y con «Authorization: Bearer» (docs/METODOLOGIA.md §8): así no la para la pausa de invitaciones
      const hs = Object.assign({}, r.request().headers()); const cod = hs['x-andalso-codigo'] || CODIGO; delete hs['x-andalso-codigo']; delete hs.origin; delete hs.referer; hs.authorization = 'Bearer ' + cod;
      const res = await r.fetch({ headers: hs, timeout: 240000 });
      const txt = await res.text();
      if (cuesta) {
        let fin = null; for (const l of txt.split('\n')) { try { const o = JSON.parse(l); if (o.fin) fin = o.fin; else if (!fin && (o.usage || o.content || o.proyecto)) fin = o; } catch (e) {} }
        const us = (fin && fin.usage) || {}, mod = cuerpo.model || 'motor', pr = /sonnet/.test(mod) ? PRECIO.sonnet : PRECIO.haiku;
        const tipo = /empezar/.test(u) ? 'motor' : /ARTICULAS/.test(JSON.stringify(cuerpo)) ? 'esquema' : /verificador/.test(JSON.stringify(cuerpo)) ? 'comprobación' : 'otra';
        llamadas.push({ tipo, modelo: mod, estado: res.status(), segundos: Math.round((Date.now() - t0) / 100) / 10, entrada: us.input_tokens || 0, salida: us.output_tokens || 0, busquedas: (us.server_tool_use && us.server_tool_use.web_search_requests) || 0, usd: Math.round(((us.input_tokens || 0) * pr[0] + (us.output_tokens || 0) * pr[1]) / 1e3) / 1e3 });
        if (tipo !== 'motor' && fin) fs.writeFileSync(path.join(dir, `${caso}-${llamadas.length}-${tipo}.txt`), ((fin.content || []).filter(x => x.type === 'text').map(x => x.text).join('')));
        if (tipo === 'motor') fs.writeFileSync(path.join(dir, `${caso}-motor.json`), txt);
        if (res.status() >= 400) console.log('  respuesta:', txt.slice(0, 400).replace(/\s+/g, ' '), '· tamaño del cuerpo:', JSON.stringify(cuerpo).length, '· max_tokens:', cuerpo.max_tokens, '· modelo:', cuerpo.model);
        console.log(`  ${caso} · ${tipo} · ${res.status()} · ${llamadas[llamadas.length - 1].segundos} s · ${llamadas[llamadas.length - 1].usd} USD`);
      }
      const h = Object.assign({}, res.headers(), { 'access-control-allow-origin': '*' });
      return r.fulfill({ status: res.status(), headers: h, body: txt });
    });
    await p.addInitScript(([k]) => { if (!sessionStorage.getItem('_p')) { localStorage.setItem('aa_codigo', k); localStorage.setItem('aa_perfil', JSON.stringify({ donde: 'España', estudia: 'Historia y Filosofía en 2.º de Bachillerato' })); sessionStorage.setItem('_p', 1); } }, [CODIGO]);
    await p.goto(URL_); await p.waitForTimeout(6000);
    const t0 = Date.now();
    await p.fill('#q', CASOS[caso]); await p.locator('#enviar').click();
    const listo = async () => p.evaluate(() => { const t = window.andalsoApp.tema(); return !!(t && !t.demo && t.capas.length && !t.capas.some(c => c.comprobando) && !document.querySelector('#pensando.on')); });
    while (Date.now() - t0 < 300000 && !(await listo())) await p.waitForTimeout(2000);
    await p.waitForTimeout(2500);
    await p.screenshot({ path: path.join(dir, `${caso}-escritorio.png`) });
    if (crece && total < MAX - 1) {
      const t1 = Date.now(), n0 = await p.evaluate(() => window.andalsoApp.tema().capas.length);
      await p.locator('#puertas .puerta:not(.prueba)').first().click();
      while (Date.now() - t1 < 300000 && !(await p.evaluate(n => { const t = window.andalsoApp.tema(); return t.capas.length > n && !t.capas.some(c => c.comprobando); }, n0))) await p.waitForTimeout(2000);
      await p.waitForTimeout(2500); await p.screenshot({ path: path.join(dir, `${caso}-crece-escritorio.png`) });
    }
    const tema = await p.evaluate(() => JSON.parse(JSON.stringify(window.andalsoApp.tema())));
    fs.writeFileSync(path.join(dir, `${caso}.json`), JSON.stringify(tema, null, 1));
    const usd = llamadas.reduce((s, l) => s + l.usd, 0);
    fs.writeFileSync(path.join(dir, `${caso}-llamadas.json`), JSON.stringify({ entrada: CASOS[caso], segundos: Math.round((Date.now() - t0) / 1000), usd: Math.round(usd * 1000) / 1000, llamadas, errores }, null, 1));
    const pz = (tema.capas || []).reduce((s, k) => s + (k.elementos || []).length, 0), hs = ((tema.capas[tema.capas.length - 1] || {}).puertas || []);
    console.log(`${caso}: ${tema.titulo} · ${tema.formaLibre ? tema.formaLibre.nombre : tema.forma} · ${pz} piezas · ${hs.length} hilos (${hs.filter(h => h.de === 'ia').length} de la IA) · ${llamadas.length} llamadas · ${usd.toFixed(3)} USD · errores ${errores.length}`);
    await c.close();
  }
  await b.close(); console.log('llamadas totales:', total);
})();
