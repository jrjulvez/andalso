// Capturas de la pasada 2 (encargo 17) para el coordinador, en escritorio y móvil:
// primera visita, tirar de un hilo (antes y después), al volver («Te dejaste a medias»), cada ejemplo en su forma,
// traer algo nuevo sin cuenta (nace la semilla y luego «para que crezca, entra»), el perfil cambiando los hilos,
// las ideas clave encendidas en el esquema y «Ponte a prueba» (y que al salir no se queda nada colgado).
// Uso: node herramientas/pruebas/escenario17-capturas.js (servidor en PUERTO, 8767 por defecto). Sin IA: la API se corta.
const { chromium } = require('playwright'); const path = require('path');
const raiz = path.resolve(__dirname, '../..'), dir = path.join(raiz, 'docs/presentacion/capturas/escenario'), URL_ = `http://localhost:${process.env.PUERTO || 8767}/mesa/escenario/`;
const FORMA = { 'ej-constantinopla-1453': 'tiempo', 'ej-biblioteca-alejandria': 'tiempo', 'ej-libre-albedrio': 'constelacion', 'ej-roma-constantinopla': 'causa', 'ej-guernica-1937': 'tiempo', 'ej-ia-entender': 'constelacion' };
(async () => {
  const b = await chromium.launch(); let mal = 0;
  const ok = (c, txt) => { console.log((c ? '  ok  ' : '  MAL ') + txt); if (!c) mal++; };
  for (const mov of [false, true]) {
    const nom = mov ? 'movil' : 'escritorio'; console.log('— ' + nom);
    const contexto = () => b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } });
    const abre = async (c, q) => { const p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) err.push(m.text()); });
      await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} })); await p.goto(URL_ + (q || '')); await p.waitForTimeout(4200); p.err = err; return p; };
    const foto = (p, n) => p.screenshot({ path: path.join(dir, `${n}-${nom}.png`) });
    const forma = p => p.evaluate(() => (document.querySelector('#visorE') || {}).dataset ? document.querySelector('#visorE').dataset.forma : '');
    const etiquetas = p => p.$$eval('#puertas .puerta', bs => bs.map(x => (x.querySelector('i') || {}).textContent + ' | ' + x.textContent.slice(0, 50)));
    // 1. primera visita
    let c = await contexto(), p = await abre(c); await foto(p, '30-primera');
    ok(await forma(p) === 'tiempo', `primera visita: Constantinopla abre en su forma (${await forma(p)})`);
    ok(await p.locator('#tu [data-niv]').count() === 3 && await p.locator('#tudonde').isVisible(), 'el perfil está a la vista: tres botones y dónde vives');
    // 2. tirar de un hilo: antes y después (la pregunta se vuelve ideas, con halo, y el rótulo dice de dónde vienen)
    await foto(p, '31-hilo-antes'); const cuenta = () => p.$$eval('#visorE .esq-idea[data-id]', xs => xs.filter(x => !/^q-/.test(x.dataset.id)).length), n0 = await cuenta();
    await p.evaluate(() => document.querySelector('#puertas .puerta').click()); await p.waitForTimeout(1400); await foto(p, '32-hilo-despues');
    const n1 = await cuenta(); ok(n1 > n0, `el hilo hace crecer el esquema (${n0} → ${n1})`);
    ok(/de tu pregunta/.test(await p.locator('#aviso').textContent()), 'un rótulo dice de qué pregunta viene lo nuevo');
    // 3. al volver: se guardó lo hecho y dice «Te dejaste a medias»
    await p.reload(); await p.waitForTimeout(4200); ok(/Te dejaste a medias/.test(await p.locator('#sub').textContent()), 'al volver: «Te dejaste a medias…»');
    ok(await cuenta() === n1, 'al volver: el ejemplo sigue con lo que creció'); await foto(p, '33-al-volver');
    // 4. las ideas clave se encienden en el esquema y, al cambiar de vista, no se quedan colgadas
    await p.evaluate(() => [...document.querySelectorAll('.bmio')].find(x => /ideas clave/i.test(x.textContent)).click()); await p.waitForTimeout(400);
    await p.evaluate(() => document.querySelector('#ficha .idea').click()); await p.waitForTimeout(600); await foto(p, '34-ideas-clave');
    ok(await p.locator('#visorE.estudia .esq-idea.clave').count() > 0, 'las ideas clave se encienden en el esquema');
    await p.evaluate(() => [...document.querySelectorAll('#visorE .esq-formas button')].find(x => /Mapa de ideas/.test(x.textContent)).click()); await p.waitForTimeout(1500);
    ok(!(await p.locator('#ficha.on').count()) && !(await p.locator('#visorE.estudia').count()), 'al cambiar de vista, el panel de ideas clave se cierra');
    // 5. «Ponte a prueba»: la franja se aparta; al salir, no queda el cartel
    await p.evaluate(() => document.querySelector('#visorE .esq-formas button.prueba').click()); await p.waitForTimeout(1500); await foto(p, '35-prueba');
    ok(await p.evaluate(() => document.body.classList.contains('en-prueba') && getComputedStyle(document.querySelector('#puertas')).display === 'none'), 'en la prueba, los hilos se apartan');
    await p.evaluate(() => { const b = [...document.querySelectorAll('#visorE .esq-formas button')].find(x => /tiempo/i.test(x.textContent)); b.click(); }); await p.waitForTimeout(1500);
    ok(!(await p.locator('#visorE .esq-aviso.on').count()) && !(await p.evaluate(() => document.body.classList.contains('en-prueba'))), 'al salir de la prueba no se queda el cartel');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // 6. cada ejemplo en su forma
    let i = 36;
    for (const id of Object.keys(FORMA)) {
      c = await contexto(); p = await abre(c, '?ej=' + id); await p.waitForTimeout(600); const f = await forma(p);
      ok(f === FORMA[id], `${id} abre en ${FORMA[id]} (${f})`); await foto(p, `${i++}-${id.replace(/^ej-/, '')}`);
      if (id === 'ej-libre-albedrio') ok(!/Es así/.test(await p.locator('#visorE').textContent()), 'una pregunta filosófica no dice «Es así»');
      ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    }
    // 7. traer algo nuevo sin cuenta: nace la semilla, luego «para que crezca, entra», y no se borra lo escrito
    c = await contexto(); p = await abre(c); const q = '¿Por qué los gatos ronronean?';
    await p.fill('#q', q); await p.locator('#enviar').click(); await p.waitForTimeout(700);
    ok(!(await p.locator('#panel.on').count()), 'traer sin cuenta: no sale el muro de entrada');
    await p.waitForTimeout(1500); await foto(p, '42-traer-sin-cuenta');
    ok(await p.locator('.entra').count() === 1, 'después aparece «para que crezca, entra»');
    ok((await p.locator('#articula').textContent()).includes(q), 'la semilla muestra lo que trajiste');
    await p.evaluate(() => document.querySelector('#eentra').click()); await p.waitForTimeout(300); await foto(p, '43-traer-entra');
    ok(await p.locator('#panel.on').count() === 1, 'al pedir entrar se abre la cuenta'); await p.evaluate(() => document.querySelector('#cno').click());
    await p.reload(); await p.waitForTimeout(3000); ok((await p.locator('#articula').textContent()).includes(q), 'al volver, la semilla sigue ahí');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // 8. el perfil cambia los hilos al momento
    c = await contexto(); p = await abre(c); const antes = await etiquetas(p);
    await p.evaluate(() => document.querySelector('#tu [data-niv="bach"]').click()); await p.selectOption('#tudonde', 'España'); await p.waitForTimeout(900);
    const desp = await etiquetas(p); await foto(p, '44-perfil');
    console.log('     antes:', antes.join(' / ')); console.log('     después:', desp.join(' / '));
    ok(antes.join() !== desp.join(), 'el perfil cambia los hilos al momento');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
  }
  await b.close(); console.log(mal ? `algo falla (${mal})` : 'todo bien'); process.exit(mal ? 1 : 0);
})();
