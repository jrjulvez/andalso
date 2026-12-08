#!/usr/bin/env node
// Prueba local de /ilustra (ilustraciones generadas, prueba con tope) SIN red: KV en memoria y Bedrock falso.
// Comprueba: pide código, hace la escena con Haiku y la imagen con Nova Canvas, la sirve en /il/<huella>, no paga dos veces,
// devuelve la reserva si falla, respeta el tope total y el cupo diario, y nunca deja pasar personas en el estilo.
// Uso: node herramientas/pruebas/worker_ilustra.mjs
const worker = (await import('../../proxy/worker.js')).default;
let fallos = 0; const ok = (c, m) => { console.log((c ? 'OK    ' : 'FALLA ') + m); if (!c) fallos++; };
const datos = new Map();
const PIEZAS = { async get(k, t) { const v = datos.get(k); return v ? v.v : null; }, async getWithMetadata(k) { const v = datos.get(k); return { value: v ? v.v : null, metadata: v ? v.meta : null }; }, async put(k, v, o = {}) { datos.set(k, { v, meta: o.metadata }); }, async delete(k) { datos.delete(k); }, async list({ prefix = '' } = {}) { return { keys: [...datos.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; } };
const env = { PIEZAS, CODIGO: 'maestro-de-prueba', BEDROCK_API_KEY: 'x' };
let nova = 0, haiku = 0, novaFalla = false, ultimoTexto = '';
const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').toString('base64');
globalThis.fetch = async (url, op = {}) => {
  url = String(url);
  if (/nova-canvas/.test(url)) { nova++; const b = JSON.parse(op.body); ultimoTexto = b.textToImageParams.text + ' || ' + b.textToImageParams.negativeText; return novaFalla ? new Response('{"message":"ValidationException: blocked by content filters"}', { status: 400 }) : new Response(JSON.stringify({ images: [PNG] }), { status: 200 }); }
  if (/bedrock-runtime/.test(url)) { haiku++; return new Response(JSON.stringify({ content: [{ type: 'text', text: 'A stone city wall with three defensive lines at dawn, seen from outside, moat in front.' }], usage: { input_tokens: 120, output_tokens: 40 } }), { status: 200 }); }
  return new Response('{}', { status: 404 });
};
const ctx = { waitUntil() {} };
const pide = (ruta, cuerpo, cod = 'maestro-de-prueba', metodo = 'POST') => worker.fetch(new Request('https://api.andalso.news' + ruta, { method: metodo, headers: Object.assign({ origin: 'https://andalso.news', 'content-type': 'application/json' }, cod ? { 'x-andalso-codigo': cod } : {}), body: metodo === 'POST' ? JSON.stringify(cuerpo) : undefined }), env, ctx);

let r = await pide('/ilustra', { que: 'Las murallas de Teodosio', tema: 'Constantinopla 1453' }, '');
ok(r.status === 401, 'sin código no se ilustra (' + r.status + ')');
r = await pide('/ilustra', { que: 'Las murallas de Teodosio', tema: 'Constantinopla 1453' }); let j = await r.json();
ok(r.status === 200 && /^\/il\/[a-f0-9]{32}$/.test(j.url) && nova === 1 && haiku === 1, 'ilustra: escena con Haiku y una imagen de Nova Canvas → ' + j.url);
ok(/no people|empty of people/i.test(ultimoTexto) && /people, person/.test(ultimoTexto), 'el estilo pide sin personas y el negativo las quita');
const img = await pide(j.url, null, '', 'GET');
ok(img.status === 200 && img.headers.get('content-type') === 'image/png' && img.headers.get('access-control-allow-origin') === '*', 'la imagen se sirve en público como PNG');
r = await pide('/ilustra', { que: 'Las murallas de Teodosio', tema: 'Constantinopla 1453' }); j = await r.json();
ok(j.cache === true && nova === 1, 'la misma idea no se paga dos veces');
const gasto = async () => Number((datos.get('n:ilgasto:total') || { v: 0 }).v);
ok(Math.abs(await gasto() - 0.04) < 1e-9, 'lo gastado es lo de verdad: 0,04 USD (' + await gasto() + ')');
novaFalla = true; r = await pide('/ilustra', { que: 'Los cañones de Urbano', tema: 'Constantinopla 1453' });
ok(r.status === 502 && Math.abs(await gasto() - 0.04) < 1e-9 && nova === 2, 'si el filtro la frena, no se insiste y se devuelve la reserva');
novaFalla = false;
datos.set('n:ilgasto:total', { v: '4.97' });
r = await pide('/ilustra', { que: 'El Cuerno de Oro', tema: 'Constantinopla 1453' });
ok(r.status === 403 && nova === 2, 'con el tope de 5 USD alcanzado, no llama a Bedrock (' + r.status + ')');
datos.set('n:ilgasto:total', { v: '0' });
datos.set('inv:invitado-123', { v: JSON.stringify({ nombre: 'x' }) });
let n429 = 0; for (let k = 0; k < 10; k++) { const x = await pide('/ilustra', { que: 'Idea ' + k, tema: 't' }, 'invitado-123'); if (x.status === 429) n429++; }
ok(n429 === 2, 'cupo de 8 ilustraciones al día por código (' + n429 + ' frenadas de 10)');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien.'); process.exit(fallos ? 1 : 0);
