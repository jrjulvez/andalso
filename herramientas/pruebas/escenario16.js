// Prueba del encargo 16 (mesa/v2/): la primera visita con el ejemplo vivo, un hecho y una pregunta que nacen al traerlos.
// Sin IA: la API se simula con page.route (las respuestas, en herramientas/pruebas/datos16/ si existen; si no, las de los ejemplos).
// Uso: node herramientas/pruebas/escenario16.js   (servidor en PUERTO, 8767 por defecto). Capturas en docs/presentacion/capturas/escenario/.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const raiz = path.resolve(__dirname, '../..'), dir = path.join(raiz, 'docs/presentacion/capturas/escenario'); fs.mkdirSync(dir, { recursive: true });
const URL_ = `http://localhost:${process.env.PUERTO || 8767}/mesa/v2/`;
const solo = process.argv[2] || '';
let fallos = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fallos++; };
const datos = path.join(__dirname, 'datos16');
const grabado = n => { const f = path.join(datos, n); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; };
// respuesta simulada de la IA a partir de un ejemplo: la capa tal cual (para la llamada de la capa y para la verificación)
(async () => {
  const { CASOS } = await import(path.join(raiz, 'herramientas/articular/simuladas.mjs'));
  const caso = id => CASOS.find(c => c.id === id);
  const b = await chromium.launch();
  for (const mov of [false, true]) {
    const nom = mov ? 'movil' : 'escritorio';
    const c = await b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const p = await c.newPage(); const errores = [];
    p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|tile\.openstreetmap|ERR_/.test(m.text())) errores.push(m.text()); });
    let respuesta = null, esquema = null, llamadas = 0, quedanOps = 4;
    await p.route('https://api.andalso.news/**', async r => {
      const u = r.request().url();
      if (/\/yo$/.test(u)) return r.fulfill({ json: { cupo: 5, usadas: 5 - quedanOps, operaciones: { quedan: quedanOps, cupo: 5 } } });
      if (/\/temas|\/bolsillo/.test(u)) return r.fulfill({ json: { temas: [], recortes: [] } });
      if (/\/empezar$/.test(u)) return r.fulfill({ status: 503, json: { error: { message: 'simulada' } } });
      if (r.request().method() === 'POST' && /news\/$/.test(u)) {
        llamadas++; const txt = (JSON.parse(r.request().postData() || '{}').messages || [{}])[0].content || '';
        await new Promise(z => setTimeout(z, 900));
        let out = respuesta;
        if (/ARTICULAS/.test(txt) && esquema) out = esquema;
        else if (/verificador de and also/.test(txt)) { const i = txt.lastIndexOf('Capa:\n'); const capa = JSON.parse(txt.slice(i + 6)); out = { capa, verificacion: { corregidos: [], quitados: [], fuentes: [] } }; }
        return r.fulfill({ json: { content: [{ type: 'text', text: '<json>' + JSON.stringify(out) + '</json>' }] } });
      }
      return r.fulfill({ status: 404, json: {} });
    });
    await p.route(/tile\.openstreetmap\.org/, r => r.abort());
    // 1 · primera visita: el ejemplo vivo nace solo (grabado en docs/contenido: no gasta nada)
    await p.goto(URL_); await p.waitForTimeout(1500);
    await p.screenshot({ path: path.join(dir, `01-primera-nace-${nom}.png`) });
    await p.waitForTimeout(4000);
    await p.screenshot({ path: path.join(dir, `02-primera-${nom}.png`) });
    ok(await p.locator('#visorE .esq-idea.centro').count() === 1, `${nom}: el hecho de ejemplo, en el visor del esquema, tiene centro`);
    ok(/Trae algo/.test(await p.locator('#tit').textContent()), `${nom}: arriba, grande, qué es esto («${await p.locator('#tit').textContent()}»)`);
    const n0 = await p.locator('#visorE .esq-idea:not(.centro)').count();
    ok(n0 >= 10, `${nom}: y piezas alrededor (${n0})`);
    ok(await p.locator('#invita').isVisible(), `${nom}: la invitación a traer lo tuyo se ve`);
    ok(await p.locator('#invita [data-ej]').count() >= 4 && await p.locator('#puertas .puerta').count() === 3, `${nom}: con varios ejemplos de historia y cultura (${await p.locator('#invita [data-ej]').count()} ejemplos, ${await p.locator('#puertas .puerta').count()} hilos)`);
    // tocar una pieza abre su ficha
    await p.locator('#visorE .esq-idea:not(.centro) .et').nth(2).click(); await p.waitForTimeout(600);
    ok(await p.locator('#visorE .esq-ficha.on').count() === 1, `${nom}: tocar una idea abre su ficha`);
    await p.screenshot({ path: path.join(dir, `03-ficha-${nom}.png`) });
    await p.keyboard.press('Escape'); await p.mouse.click(5, 450); await p.waitForTimeout(300);
    // 1b · tirar de un hilo grabado: el ejemplo crece sin IA y sin cupo
    await p.locator('#puertas .puerta').first().click(); await p.waitForTimeout(700);
    await p.screenshot({ path: path.join(dir, `08-ejemplo-crece-borrador-${nom}.png`) });
    await p.waitForTimeout(2600);
    const n1 = await p.locator('#visorE .esq-idea:not(.centro)').count();
    ok(n1 > n0 && llamadas === 0, `${nom}: tirar de un hilo grabado hace crecer el ejemplo (${n0} → ${n1}) sin llamar a la IA (${llamadas})`);
    await p.screenshot({ path: path.join(dir, `08-ejemplo-crece-${nom}.png`) });
    // 1c · las ideas clave, para estudiar
    await p.locator('button:has-text("Las ideas clave")').first().click(); await p.waitForTimeout(400);
    await p.locator('#ficha .idea').first().click(); await p.waitForTimeout(700);
    ok(await p.locator('#ficha .idea.on').count() === 1, `${nom}: las ideas clave para estudiar se abren y se tocan`);
    await p.screenshot({ path: path.join(dir, `09-ideas-clave-${nom}.png`) });
    await p.locator('#ficha .cierra').click();
    // 2 · la pregunta de ejemplo
    // marco 08-12-2026: los otros ejemplos solo salen en la primera visita y hasta el primer gesto (decisión 3); se vuelve a desplegar tocando el título
    await p.evaluate(() => document.body.classList.remove('plegada')); await p.waitForTimeout(150);
    await p.locator('#invita [data-ej="ej-biblioteca-alejandria"]').click(); await p.waitForTimeout(5000);
    await p.screenshot({ path: path.join(dir, `04-pregunta-${nom}.png`) });
    ok(await p.locator('#visorE .esq-idea.centro').count() === 1 && await p.evaluate(() => window.andalsoApp.tema().escenario === 'pregunta'), `${nom}: la pregunta de ejemplo se monta en el visor`);
    // 3 · traer algo que ya está grabado: se abre como tema tuyo, comprobado, sin cuenta y sin gastar
    await p.fill('#q', '¿Por qué cayó Constantinopla en 1453?'); await p.locator('#enviar').click();
    await p.waitForTimeout(500); await p.screenshot({ path: path.join(dir, `05-traes-semilla-${nom}.png`) });
    await p.waitForTimeout(1500); await p.screenshot({ path: path.join(dir, `06-traes-borrador-${nom}.png`) });
    await p.waitForTimeout(2000); await p.screenshot({ path: path.join(dir, `07-traes-sellado-${nom}.png`) });
    ok(await p.locator('#articula .pz.borr').count() === 0 && await p.locator('#visorE .esq-idea').count() > 5, `${nom}: tras comprobar no queda ningún borrador y el esquema está en el visor`);
    ok(await p.locator('#puertas .puerta').count() === 3, `${nom}: tres hilos para seguir (${await p.locator('#puertas .puerta').count()})`);
    ok(await p.evaluate(() => { const t = window.andalsoApp.tema(); return t && !t.demo && t.escenario === 'hecho' && t.forma === 'historia'; }) && llamadas === 0, `${nom}: lo grabado se abre como tema tuyo, hecho histórico, sin llamar a la IA`);
    // 4 · con cuenta, algo nuevo: UNA llamada (motor/articular.js) deja el esquema entero; la comprobación, si queda cupo
    await p.evaluate(() => { localStorage.setItem('aa_codigo', 'prueba-123456'); localStorage.setItem('aa_perfil', JSON.stringify({ donde: 'España' })); }); // el perfil ya no supone país: el hilo de prueba «Porque vives en España» lo necesita
    for (const [id, txt, n] of [['filosofica', '¿Somos libres si todo tiene una causa?', '10-filosofica'], ['noticia', 'Me llega por WhatsApp: «El euríbor se dispara, cierra noviembre en el 3,3 %. Las hipotecas van a subir 95 euros al mes»', '11-whatsapp']]) {
      esquema = Object.assign({}, caso(id).r, id === 'filosofica' ? { hilos: [
        { tipo: 'acercar', pregunta: '¿Qué dice el Código Penal español de la culpa?', porque: 'Porque vives en España: el Código Penal da por hecho que eliges cuando juzga la culpa de alguien.', anade: { lado: 'depende', rama: 'La culpa en el Derecho', cuelga: [] } },
        { tipo: 'escapa', pregunta: '¿Quieres saber más sobre el libre albedrío?', porque: 'Te falta contexto.' }] } : {}); const l0 = llamadas;
      await p.evaluate(() => window.andalsoApp.est.actual = null);
      await p.locator('#tmundo, [data-ir="mundo"]').first().click().catch(() => {});
      await p.evaluate(() => { document.querySelector('#inicio').classList.remove('on'); });
      await p.evaluate(t => { const ej = window.andalsoApp.est.temas.find(x => x.demo); if (ej) window.andalsoApp.abre(ej.id); }, null);
      await p.fill('#q', txt); await p.locator('#enviar').click();
      await p.waitForTimeout(1600); await p.screenshot({ path: path.join(dir, `${n}-borrador-${nom}.png`) });
      await p.waitForTimeout(2600); await p.screenshot({ path: path.join(dir, `${n}-${nom}.png`) });
      const info = await p.evaluate(() => { const t = window.andalsoApp.tema(); return t && { esc: t.escenario, forma: t.formaLibre && t.formaLibre.nombre, piezas: document.querySelectorAll('#visorE .esq-idea:not(.centro)').length, borr: document.querySelectorAll('#articula .pz.borr').length, rot: [...document.querySelectorAll('#articula .rot, #articula .rotulo')].map(x => x.textContent).slice(0, 8) }; });
      const porq = await p.locator('#puertas .puerta').evaluateAll(bs => bs.map(b => b.title).filter(Boolean));
      ok(porq.length === 3 && porq.every(x => /^(Porque estudias|Porque vives en|Se cruza con tu tema|Te falta|Porque preguntaste)/.test(x)) && !(await p.locator('#puertas').textContent()).includes('saber más'), `${nom}: los hilos son personales, cada uno con su porqué (${porq.length}: ${porq.map(x => x.split(/[:,]/)[0]).join(' · ')})`);
      ok(info && info.piezas >= 5 && !info.borr && llamadas - l0 === 2, `${nom}: «${txt.slice(0, 30)}…» nace con forma propia (${info && info.forma}, ${info && info.esc}, ${info && info.piezas} piezas) en ${llamadas - l0} llamadas (esquema + comprobación)`);
    }
    // 5 · sin cupo para la comprobación: el esquema llega entero igualmente, con una sola operación
    quedanOps = 0; esquema = caso('ia').r; const l1 = llamadas;
    await p.evaluate(t => { const ej = window.andalsoApp.est.temas.find(x => x.demo); if (ej) window.andalsoApp.abre(ej.id); }, null);
    await p.fill('#q', '¿La IA nos va a quitar el trabajo?'); await p.locator('#enviar').click(); await p.waitForTimeout(3500);
    ok(llamadas - l1 === 1 && await p.locator('#visorE .esq-idea:not(.centro)').count() >= 4, `${nom}: con el cupo justo, el esquema llega entero con una sola operación (${llamadas - l1})`);
    await p.screenshot({ path: path.join(dir, `12-ia-una-operacion-${nom}.png`) });
    console.log(nom, 'errores de consola:', errores.length, errores.slice(0, 5));
    if (errores.length) fallos++;
    await c.close();
  }
  await b.close(); console.log(fallos ? `${fallos} fallos` : 'todo bien'); process.exit(fallos ? 1 : 0);
})();
