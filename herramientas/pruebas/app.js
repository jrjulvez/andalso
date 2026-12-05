// Pruebas de la app nueva (encargo 09): app/index.html con el motor, las vistas y el cliente.
// Recorrido del euríbor de punta a punta, en escritorio (1440x900, ratón) y en móvil (390x844, táctil):
//   la caja → la galerada (respuesta grabada) → la corrección en cartel → llévalo a un proyecto → otra cosa que llega
//   y se junta con lo que ya había → Conexiones: relacionar con el teclado → un relato con una cifra inventada
//   (no se publica) → arreglado (pasa la guarda) → publicar (/n simulado) → el diario.
// Después, con invitación y el intermediario simulado (escritorio): /empezar saturado (cae en lo grabado y lo dice),
// sin cupo (429), otra operación en marcha (409), /investigar con un hecho nuevo, la sincronización de /temas
// (una subida por proyecto cada 60 s y al salir, con keepalive) y que nunca sale un cuerpo de mensajes de la IA.
// Sin red y sin IA: todo lo de fuera se simula con page.route. 0 errores de consola; sin desbordes horizontales.
// Uso: servidor en la raíz (python3 -m http.server 8767) y `node herramientas/pruebas/app.js`
//      (PUERTO para otro puerto; SIN_CAPTURAS=1 para no guardar las capturas en docs/presentacion/capturas/app/).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const PUERTO = process.env.PUERTO || 8767;
const BASE = `http://localhost:${PUERTO}/app/`;
const CAP = path.join(__dirname, '..', '..', 'docs', 'presentacion', 'capturas', 'app');
const CAPTURAS = !process.env.SIN_CAPTURAS;
let fallos = 0, oks = 0;
const ok = (c, txt) => { if (c) { oks++; console.log('OK    ' + txt); } else { fallos++; console.log('FALLA ' + txt); } };
const WHATSAPP = '⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros al mes. Los bancos se están forrando a nuestra costa. Pasadlo.';
const TITULAR = 'El euríbor cierra noviembre en el 3,314%, su nivel más alto en lo que va de año';

/* el intermediario simulado: cada prueba dice qué contesta cada ruta */
function intermediario(p, reg, plan) {
  return p.route('https://api.andalso.news/**', async r => {
    const req = r.request(), url = new URL(req.url()), ruta = url.pathname;
    let cuerpo = null; try { cuerpo = req.postDataJSON(); } catch (e) { cuerpo = req.postData(); }
    reg.push({ ruta, metodo: req.method(), cuerpo, codigo: req.headers()['x-andalso-codigo'] || '', t: Date.now() });
    const f = plan[ruta] || plan['*'];
    const res = f ? await f(cuerpo, req) : { status: 404, json: { error: { type: 'peticion', message: 'No existe.' } } };
    await r.fulfill({ status: res.status || 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(res.json || {}) });
  });
}
const ERR = (type, status, message) => ({ status, json: { error: { type, message } } });

async function sinDesborde(p) { return p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1); }
async function captura(p, nombre, completa) { if (!CAPTURAS) return; await p.waitForTimeout(350); await p.screenshot({ path: path.join(CAP, nombre + '.png'), fullPage: !!completa }); }
async function espera(p, fn, arg, ms) { return p.waitForFunction(fn, arg, { timeout: ms || 8000 }).then(() => true).catch(() => false); }
const pulsa = (p, sel, movil) => movil ? p.locator(sel).first().tap() : p.locator(sel).first().click();

async function recorrido(b, movil) {
  const nom = movil ? 'móvil' : 'escritorio', pre = movil ? 'movil' : 'escritorio';
  const ctx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const errores = [], reg = [];
  p.on('pageerror', e => errores.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  await intermediario(p, reg, {
    '/n': c => ({ json: { id: 'abc123', url: 'https://andalso.news/n/abc123' } }),
    '/temas': () => ({ json: { ok: true, res: [], temas: [] } }),
    '/yo': () => ({ json: { rol: 'invitado', operaciones: { usadas: 1, cupo: 5, quedan: 4, texto: 'Te quedan 4 de 5 operaciones hoy. Lo que sale de la caché no cuenta.' } } })
  });

  // 1 · la caja y tu diario
  await p.goto(BASE);
  await espera(p, () => window.__app && window.__app.listo);
  ok(await p.locator('#caja-t').count() === 1, `${nom} · la caja está arriba`);
  ok((await p.title()).includes('Tu diario'), `${nom} · la portada se llama «Tu diario»`);
  ok(await sinDesborde(p), `${nom} · la caja sin desborde horizontal`);
  await captura(p, `${pre}-1-caja`);

  // 2 · el mensaje del euríbor: la galerada
  await pulsa(p, '[data-grabada="0"]', movil);
  ok(await espera(p, () => document.querySelector('#galerada') && document.querySelectorAll('.glosa li').length >= 3), `${nom} · la galerada con su glosa`);
  const gal = await p.evaluate(() => ({
    no: document.querySelectorAll('#galerada .m-no').length, dicho: document.querySelectorAll('#galerada .m-dicho').length,
    corr: [...document.querySelectorAll('#galerada .corr')].map(x => x.dataset.c), nota: (document.querySelector('.nota-corr') || {}).textContent || '',
    ops: [...document.querySelectorAll('.tirar .opciones > li .t')].map(x => x.textContent), grano: document.querySelectorAll('.grano-fila').length
  }));
  ok(gal.no === 2 && gal.dicho >= 1, `${nom} · marcas: ${gal.no} «no es así» y ${gal.dicho} «dicho»`);
  ok(gal.corr.some(c => /3,314/.test(c)), `${nom} · el dato bueno sobre el tachado sale del hecho (${gal.corr.join(' · ')})`);
  ok(/confirmado/.test(gal.nota) && !/ Dos/.test(gal.nota), `${nom} · la nota del corrector sale del estado de los hechos`);
  ok(gal.ops.length >= 3 && gal.ops.length <= 5, `${nom} · ${gal.ops.length} opciones, con su texto tal cual`);
  ok(gal.grano === 3, `${nom} · el grano: 3 hechos con fuente`);
  ok(await sinDesborde(p), `${nom} · la galerada sin desborde horizontal`);
  // las opciones se pintan con opciones[].texto tal cual
  const textos = await p.evaluate(() => window.__app.est.llega.opciones.map(o => o.texto));
  ok(JSON.stringify(textos) === JSON.stringify(gal.ops), `${nom} · el texto de cada opción es el del motor, sin tocar`);
  await p.waitForTimeout(900);   // las marcas se trazan una tras otra
  await captura(p, `${pre}-2-galerada`);
  await captura(p, `${pre}-2-galerada-entera`, true);

  // 3 · la corrección, en cartel (dibujado en el navegador, sin IA)
  await pulsa(p, '[data-accion="cartel"]', movil);
  ok(await espera(p, () => { const c = document.querySelector('#cartel'); if (!c) return false; const d = c.getContext('2d').getImageData(540, 300, 1, 1).data; return document.querySelector('#cartel-baja').href.startsWith('data:image/png'); }), `${nom} · el cartel se dibuja y se puede bajar`);
  await p.waitForTimeout(300);
  await captura(p, `${pre}-3-cartel`);
  await p.keyboard.press('Escape');

  // 4 · llévalo a un proyecto
  await p.locator('#destino-n').fill('El euríbor y tu hipoteca');
  await pulsa(p, '#llevar', movil);
  ok(await espera(p, () => /^#\/p\//.test(location.hash) && document.querySelector('#pr-tit')), `${nom} · el proyecto se abre`);
  const pid = await p.evaluate(() => decodeURIComponent(location.hash.split('/')[2]));
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('aa_proyectos')).length === 1), `${nom} · guardado en este navegador`);
  ok(await sinDesborde(p), `${nom} · el proyecto sin desborde horizontal`);
  await p.evaluate(() => { document.querySelector('#avisos').innerHTML = ''; });
  await captura(p, `${pre}-4-proyecto`);

  // 5 · llega otra cosa al mismo proyecto: se junta con lo que ya tenía
  await p.locator('#anade-t').fill(TITULAR);
  await p.locator('#anade-t').press('Enter');
  ok(await espera(p, () => document.querySelector('#llevar') && /Guárdalo en/.test(document.querySelector('#llevar').textContent)), `${nom} · el titular llega con destino`);
  const unido = await p.evaluate(() => (window.__app.est.llega.informe || {}).unidos || []);
  ok(unido.length >= 1, `${nom} · la memoria lo junta con ${unido.length} hecho(s) que ya tenías`);
  await pulsa(p, '#llevar', movil);
  ok(await espera(p, pid => location.hash === '#/p/' + pid && document.querySelector('#pr-tit'), pid), `${nom} · de vuelta en el proyecto`);
  const tras = await p.evaluate(pid => { const q = window.__app.proyectos.find(x => x.id === pid); const h1 = q.hechos.find(h => /3,314/.test(h.enunciado) && h.vistas.length > 1); return { entradas: q.entradas.length, veces: h1 ? h1.vistas.length : 0 }; }, pid);
  ok(tras.entradas === 2 && tras.veces >= 2, `${nom} · 2 cosas llegadas; el 3,314 % te ha llegado ${tras.veces} veces y es un solo hecho`);

  // 6 · Conexiones: relacionar con el teclado (R sobre un hecho, Intro sobre otro)
  await pulsa(p, '[data-vista="red"]', movil);
  ok(await espera(p, () => document.querySelectorAll('#vista [data-h]').length >= 3), `${nom} · Conexiones pinta los hechos`);
  const ids = await p.evaluate(() => [...new Set([...document.querySelectorAll('#vista .av-capa [data-h]')].map(x => x.dataset.h))]);
  const antes = await p.evaluate(pid => window.__app.proyectos.find(x => x.id === pid).relaciones.filter(r => r.sostiene === 'tuya').length, pid);
  let par = null;
  for (let i = 0; i < ids.length && !par; i++) for (let j = 0; j < ids.length && !par; j++) {
    if (i === j) continue;
    const ya = await p.evaluate(([pid, a, b]) => window.__app.proyectos.find(x => x.id === pid).relaciones.some(r => (r.de === a && r.a === b) || (r.de === b && r.a === a)), [pid, ids[i], ids[j]]);
    if (!ya) par = [ids[i], ids[j]];
  }
  if (par) {
    await p.locator(`#vista .av-capa [data-h="${par[0]}"]`).first().focus(); await p.keyboard.press('r');
    await p.locator(`#vista .av-capa [data-h="${par[1]}"]`).first().focus(); await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    const elige = p.locator('#vista .av-elige [data-tipo="explica"]');
    if (await elige.count()) await elige.first().click();
    await p.waitForTimeout(300);
  }
  const despues = await p.evaluate(pid => window.__app.proyectos.find(x => x.id === pid).relaciones.filter(r => r.sostiene === 'tuya').length, pid);
  ok(par && despues === antes + 1, `${nom} · relación tuya guardada (alRelacionar → relacionar.tuya)`);
  ok(await p.evaluate(() => /1 (relación )?tuya/.test(document.querySelector('.sala-pie .tuya').textContent)), `${nom} · el pie de la sala cuenta la tuya, en verde`);
  // el aviso trae «deshacer» (alQuitar → relacionar.quita)
  const des = p.locator('#avisos [data-a="deshacer"]');
  if (await des.count()) {
    await des.click(); await p.waitForTimeout(200);
    const tras2 = await p.evaluate(pid => window.__app.proyectos.find(x => x.id === pid).relaciones.filter(r => r.sostiene === 'tuya').length, pid);
    ok(tras2 === antes, `${nom} · deshacer la quita (alQuitar → relacionar.quita)`);
  } else ok(false, `${nom} · el aviso de la relación trae «deshacer»`);

  // 7 · construir: un relato con una cifra inventada no se publica
  await p.evaluate(() => document.querySelector('#obras').scrollIntoView());
  await pulsa(p, '[data-obra="noticia"]', movil);
  ok(await espera(p, () => /\/o\//.test(location.hash) && document.querySelector('#ed-tit')), `${nom} · el editor del relato`);
  const oid = await p.evaluate(() => location.hash.split('/o/')[1]);
  await p.locator('#ed-tit').fill('Lo que no cuenta el mensaje del euríbor');
  await p.locator('[data-par="0-0"]').fill('El euríbor cerró noviembre en el 3,314 %, y en enero llegará al 5 %, según el mensaje que corre por los grupos.');
  await p.waitForTimeout(500);
  const malo = await p.evaluate(([pid, oid]) => { const o = window.__app.proyectos.find(x => x.id === pid).obras.find(x => x.id === oid); return { ok: o.comprobacion && o.comprobacion.ok, problemas: (o.comprobacion && o.comprobacion.problemas || []).map(x => x.tipo + ': ' + x.texto) }; }, [pid, oid]);
  ok(malo.ok === false && malo.problemas.some(x => /5/.test(x)), `${nom} · la guarda para la cifra inventada (${malo.problemas[0] || 'nada'})`);
  ok(await p.locator('[data-ed="publicar"]').getAttribute('aria-disabled') === 'true', `${nom} · «Publicar» queda desactivado`);
  await p.locator('[data-ed="publicar"]').dispatchEvent('click');   // aria-disabled: se puede pulsar y dice por qué no
  await p.waitForTimeout(200);
  ok(/no se publica/.test(await p.locator('#avisos').textContent()), `${nom} · y si se pulsa, dice por qué no`);
  ok(!reg.some(r => r.ruta === '/n'), `${nom} · con problemas no sale nada hacia /n`);
  await p.locator('#rev').scrollIntoViewIfNeeded();
  await captura(p, `${pre}-6-no-se-publica`);
  // arreglado: solo cifras de los hechos citados
  await p.locator('#ed-tit').fill('El euríbor cierra noviembre en el 3,314 %, no en lo que dice el mensaje');
  await p.locator('[data-par="0-0"]').fill('El euríbor cerró noviembre en el 3,314 %, su máximo del año. La cifra del mensaje que corre por los grupos no sale en ninguna fuente.');
  await p.locator('#ed-ent').fill('El dato oficial del Banco de España desmiente el mensaje que circula por WhatsApp.');
  await p.waitForTimeout(500);
  const bueno = await p.evaluate(([pid, oid]) => { const o = window.__app.proyectos.find(x => x.id === pid).obras.find(x => x.id === oid); return { ok: o.comprobacion && o.comprobacion.ok, problemas: (o.comprobacion && o.comprobacion.problemas || []).map(x => x.tipo + ': ' + x.texto) }; }, [pid, oid]);
  ok(bueno.ok === true, `${nom} · arreglado, pasa la guarda de componer${bueno.ok ? '' : ' (' + bueno.problemas.join(' | ') + ')'}`);
  ok(await sinDesborde(p), `${nom} · el editor sin desborde horizontal`);
  await p.evaluate(() => { document.querySelector('#avisos').innerHTML = ''; document.querySelector('#ed-tit').scrollIntoView({ block: 'start' }); window.scrollBy(0, -90); });
  await captura(p, `${pre}-7-relato`);
  // publicar: con invitación, POST /n (simulado)
  await p.evaluate(() => localStorage.setItem('aa_codigo', 'prueba-app'));
  await pulsa(p, '[data-ed="publicar"]', movil);
  ok(await espera(p, () => /Publicada/.test((document.querySelector('#avisos') || {}).textContent || '')), `${nom} · publicada en /n`);
  const n = reg.find(r => r.ruta === '/n');
  ok(n && n.cuerpo && n.cuerpo.noticia && n.cuerpo.noticia.hechos.length >= 1 && !n.cuerpo.messages, `${nom} · /n recibe la noticia con sus hechos y fuentes, nada más`);
  await p.evaluate(() => localStorage.removeItem('aa_codigo'));

  // 8 · el diario
  await p.goto(BASE + '#/');
  await espera(p, () => document.querySelector('#caja-t'));
  await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelectorAll('[data-borra]').length === 1), `${nom} · tu diario lista el proyecto`);
  ok(await sinDesborde(p), `${nom} · tu diario sin desborde horizontal`);
  await p.evaluate(() => { document.querySelector('#avisos').innerHTML = ''; });
  await captura(p, `${pre}-8-diario`, true);

  // 9 · estudiar: modo estudio, repaso y «Ponte a prueba»
  await p.goto(BASE + '#/p/' + encodeURIComponent(pid));
  await espera(p, () => document.querySelector('#pr-tit'));
  await pulsa(p, '[data-accion="modo"]', movil);
  await p.waitForTimeout(200);
  ok(await p.evaluate(pid => window.__app.proyectos.find(x => x.id === pid).modo === 'estudiar', pid), `${nom} · modo estudiar`);
  await p.goto(BASE + '#/p/' + encodeURIComponent(pid) + '/repaso');
  ok(await espera(p, () => document.querySelector('.ficha') || document.querySelector('[data-resp]')), `${nom} · el repaso y la prueba se pintan`);
  const v = p.locator('[data-ver]');
  if (await v.count()) { await v.first().click(); await p.waitForTimeout(100); const s = p.locator('[data-sabia]'); if (await s.count()) await s.first().click(); }
  const r0 = p.locator('[data-resp^="0-"]');
  if (await r0.count()) { await r0.first().click(); await p.waitForTimeout(100); }
  ok(await sinDesborde(p), `${nom} · el repaso sin desborde horizontal`);
  await p.evaluate(() => { document.querySelector('#avisos').innerHTML = ''; });
  await captura(p, `${pre}-9-repaso`);

  // 10 · un plan grabado se desgrana y se monta en días: la lámina (app/laminas/) en su hueco
  await p.goto(BASE + '#/');
  await espera(p, () => document.querySelector('[data-grabada="5"]'));
  await pulsa(p, '[data-grabada="5"]', movil);
  ok(await espera(p, () => document.querySelector('.semilla') && document.querySelectorAll('.grano-fila').length >= 3), `${nom} · el plan de Navidad se desgrana con sus hechos`);
  await pulsa(p, '#llevar', movil);
  await espera(p, () => document.querySelector('#pr-tit'));
  const lam = await p.evaluate(() => { const q = window.__app.proyectos.find(x => /Navidad/.test(x.titulo)); const o = q && q.obras.find(x => x.forma === 'dias'); return q && o ? `#/p/${q.id}/o/${o.id}` : ''; });
  if (lam) await p.goto(BASE + lam);
  ok(lam && await espera(p, () => document.querySelector('#lamina') && document.querySelector('#lamina').children.length > 0), `${nom} · la lámina de los días se pinta en la app`);
  ok(await sinDesborde(p), `${nom} · la lámina sin desborde horizontal`);
  await p.evaluate(() => { document.querySelector('#avisos').innerHTML = ''; });
  await captura(p, `${pre}-11-lamina`);

  // los paneles se enseñan con el ejemplo completo, no con el proyecto recién creado (revisión de la fase 3, § 9)
  await p.goto(BASE + '#/');
  await espera(p, () => document.querySelector('[data-accion="ejemplo"]'));
  await pulsa(p, '[data-accion="ejemplo"]', movil);
  await espera(p, () => document.querySelector('#pr-tit'));
  await pulsa(p, '[data-vista="red"]', movil);
  await espera(p, () => document.querySelectorAll('#vista [data-h]').length >= 5);
  await p.evaluate(() => { document.querySelector('#avisos').innerHTML = ''; document.querySelector('#sala').scrollIntoView({ block: 'start' }); });
  await p.waitForTimeout(500);
  await captura(p, `${pre}-5-conexiones`);

  ok(!reg.some(r => r.cuerpo && typeof r.cuerpo === 'object' && (r.cuerpo.messages || r.cuerpo.system || r.cuerpo.model)), `${nom} · ningún cuerpo de mensajes de la IA sale del navegador`);
  ok(!reg.some(r => ['/empezar', '/investigar', '/relaciones', '/redacta', '/'].includes(r.ruta)), `${nom} · sin invitación no se llama a la IA`);
  ok(errores.length === 0, `${nom} · 0 errores de consola${errores.length ? ': ' + errores.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}

/* con invitación, el intermediario simulado: errores, investigar y sincronización */
async function conInvitacion(b) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const errores = [], reg = [];
  p.on('pageerror', e => errores.push(e.message));
  p.on('console', m => { if (m.type() === 'error' && !/status of (409|429|503)/.test(m.text())) errores.push(m.text()); });
  const estado = { empezar: 'cola', investigar: 'ocupado' };
  await p.addInitScript(() => { try { localStorage.setItem('aa_codigo', 'prueba-app'); } catch (e) { /* nada */ } });
  await intermediario(p, reg, {
    '/yo': () => ({ json: { rol: 'cuenta', operaciones: { usadas: 2, cupo: 5, quedan: 3, texto: 'Te quedan 3 de 5 operaciones hoy. Lo que sale de la caché no cuenta.' } } }),
    '/temas': (c, req) => req.method() === 'GET' ? { json: { temas: [{ id: 'mesa-vieja', titulo: 'De la Mesa', secciones: [], mod: 1 }] } } : { json: { ok: true, res: (c.temas || []).map(t => ({ id: t.id, ok: true })) } },
    '/empezar': () => estado.empezar === 'cola' ? ERR('cola', 503, 'Hay mucha gente usando and also ahora mismo. No te ha contado: prueba otra vez en un minuto.') : ERR('cupo', 429, 'Has hecho tus 5 operaciones de hoy. Mañana sigues; mientras, puedes seguir componiendo con lo que ya tienes.'),
    '/investigar': c => {
      if (estado.investigar === 'ocupado') return ERR('ocupado', 409, 'Ya tienes otra operación en marcha. Cuando termine, sigue con esta: esta no te ha contado.');
      const q = c.proyecto; q.n = (q.n || 40) + 1;
      const id = 'H' + q.n;
      q.hechos.push({ id, enunciado: 'El BCE mantuvo los tipos en su reunión de octubre de 2026.', corto: 'el BCE en octubre', cifra: null, fecha: '2026-10-30', estado: 'confirmado', fuentes: [{ url: 'https://www.ecb.europa.eu/', medio: 'BCE', tipo: 'oficial' }], vistas: [], origen: 'investigar', creado: new Date().toISOString(), actualizado: new Date().toISOString() });
      return { json: { proyecto: q, informe: { nuevos: [{ hecho: id }] }, hechos: [id], relaciones: [], usd: 0.02, servidor: { op: 'investigar', cache: false, cupo: { usadas: 3, cupo: 5, quedan: 2 } } } };
    }
  });
  await p.goto(BASE);
  await espera(p, () => window.__app && window.__app.listo);
  ok(await espera(p, () => /Preguntas de hoy: 3 de 5/.test(document.querySelector('#ia').textContent)), 'invitación · la barra dice las preguntas que quedan hoy (GET /yo)');
  ok(await p.evaluate(() => !window.__app.proyectos.some(x => x.id === 'mesa-vieja')), 'invitación · lo de la Mesa que trae /temas no entra (solo núcleo 2)');

  // /empezar en cola (503): se dice, no bloquea, y se enseña lo grabado
  await p.locator('[data-grabada="0"]').click();
  ok(await espera(p, () => document.querySelector('#galerada')), 'invitación · con /empezar saturado, la galerada grabada aparece igual');
  ok(await espera(p, () => /mucha gente/.test(document.querySelector('#avisos').textContent)), 'invitación · y el aviso lo dice con claridad');
  const emp = reg.find(r => r.ruta === '/empezar');
  ok(emp && emp.cuerpo && emp.cuerpo.comienzo && emp.cuerpo.comienzo.texto && !emp.cuerpo.messages && !emp.cuerpo.system && emp.codigo === 'prueba-app', 'invitación · POST /empezar con { comienzo } y la cabecera x-andalso-codigo; sin instrucciones');
  await p.locator('#llevar').click();
  await espera(p, () => document.querySelector('#pr-tit'));
  const pid = await p.evaluate(() => decodeURIComponent(location.hash.split('/')[2]));

  // /empezar sin cupo (429): la pantalla lo dice y deja guardarlo como nota
  estado.empezar = 'cupo';
  await p.goto(BASE + '#/');
  await espera(p, () => document.querySelector('#caja-t'));
  await p.locator('#caja-t').fill('¿Cuántos pisos turísticos hay en Lavapiés?');
  await p.locator('#traer button[type="submit"]').click();
  ok(await espera(p, () => document.querySelector('.sin-ia') && /preguntado lo tuyo/.test(document.querySelector('.sin-ia').textContent)), 'invitación · sin cupo (429): la frase de VOZ, sin bloquear');
  ok(await p.locator('[data-accion="como-nota"]').count() === 1, 'invitación · y se puede guardar como nota sin IA');
  ok(await espera(p, () => /Preguntas de hoy: 0 de 5/.test(document.querySelector('#ia').textContent)), 'invitación · la barra pasa a «Preguntas de hoy: 0 de 5»');
  await captura(p, 'escritorio-10-sin-cupo');

  // /investigar: 409 (otra en marcha) y después, bien
  await p.goto(BASE + '#/p/' + encodeURIComponent(pid));
  await espera(p, () => document.querySelector('#pr-tit'));
  const hilo = p.locator('[data-hilo]');
  ok(await hilo.count() > 0, 'invitación · hay hilos que investigar');
  await hilo.first().click();
  await p.locator('.capa [data-si]').click();
  ok(await espera(p, () => /otra pregunta en marcha/.test(document.querySelector('#avisos').textContent)), 'invitación · 409: «ya tienes otra pregunta en marcha»');
  ok(await p.locator('#avisos [data-a="reintenta"]').count() === 1, 'invitación · el aviso deja probar otra vez');
  estado.investigar = 'bien';
  await p.locator('#avisos [data-a="reintenta"]').click();
  await p.locator('.capa [data-si]').click();
  ok(await espera(p, () => /hecho nuevo/.test(document.querySelector('#avisos').textContent)), 'invitación · /investigar trae un hecho nuevo con su fuente');
  const inv = reg.filter(r => r.ruta === '/investigar').pop();
  ok(inv && inv.cuerpo.proyecto && inv.cuerpo.pedido && inv.cuerpo.pedido.hilo && !inv.cuerpo.messages, 'invitación · POST /investigar con { proyecto, pedido: { hilo } }');
  ok(await p.evaluate(pid => window.__app.proyectos.find(x => x.id === pid).hechos.some(h => /octubre de 2026/.test(h.enunciado)), pid), 'invitación · el hecho nuevo queda en el proyecto');

  // sincronización: muchos cambios seguidos → como mucho una subida por proyecto cada 60 s
  const subidas = () => reg.filter(r => r.ruta === '/temas' && r.metodo === 'POST');
  const n0 = subidas().length;
  for (let i = 0; i < 6; i++) {
    await p.locator('[data-accion="modo"]').click(); await p.waitForTimeout(400);
  }
  await p.waitForTimeout(1500);
  const n1 = subidas().length;
  ok(n1 - n0 <= 1, `invitación · 6 cambios en 4 s → ${n1 - n0} subida(s) a /temas (como mucho una por proyecto cada 60 s)`);
  // al salir de la página, lo pendiente sale con keepalive
  const sale = new Promise(res => { p.on('request', rq => { if (rq.url().endsWith('/temas') && rq.method() === 'POST') res(rq); }); setTimeout(() => res(null), 4000); });
  await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  const rq = await sale;
  ok(!!rq, 'invitación · al salir de la página, lo pendiente se sube a /temas');
  const ultimo = rq && rq.postDataJSON();
  ok(ultimo && ultimo.temas && ultimo.temas.every(t => t.nucleo === 2 && !t.provisional), 'invitación · lo que se sube es el proyecto en núcleo 2');
  ok(!reg.some(r => r.ruta === '/' && r.metodo === 'POST'), 'invitación · nunca se llama a la ruta libre de la IA (/)');
  ok(errores.length === 0, `invitación · 0 errores de consola${errores.length ? ': ' + errores.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}

(async () => {
  if (CAPTURAS) fs.mkdirSync(CAP, { recursive: true });
  const b = await chromium.launch();
  try {
    await recorrido(b, false);
    await recorrido(b, true);
    await conInvitacion(b);
  } catch (e) { fallos++; console.log('FALLA ' + (e && e.stack || e)); }
  await b.close();
  console.log(`\n${oks} bien, ${fallos} mal`);
  process.exit(fallos ? 1 : 0);
})();
