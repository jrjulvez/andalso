#!/usr/bin/env node
// Prueba local del intermediario (proxy/worker.js) SIN red: simula KV, Bedrock y Tavily con un fetch falso.
// Comprueba el bucle de herramientas, la reparación de JSON, el 422 que no cuenta (con su límite), el gasto de los
// intentos fallidos, la caché de Tavily, el estado en /cfg y «Tira del hilo» (cron + GET /hilo + topes).
// Uso: node herramientas/pruebas/worker_local.mjs
const worker = (await import('../../proxy/worker.js')).default;

let fallos = 0;
const ok = (c, m) => { console.log((c ? 'OK    ' : 'FALLA ') + m); if (!c) fallos++; };

// ---- KV en memoria (lo justo de la API de Workers KV) ----
const datos = new Map();
const PIEZAS = {
  async get(k, tipo) { const v = datos.get(k); if (!v) return null; return tipo === 'arrayBuffer' ? v.v : v.v; },
  async getWithMetadata(k) { const v = datos.get(k); return { value: v ? v.v : null, metadata: v ? v.meta : null }; },
  async put(k, v, o = {}) { datos.set(k, { v, meta: o.metadata }); },
  async delete(k) { datos.delete(k); },
  async list({ prefix = '' } = {}) { return { keys: [...datos.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; }
};
const env = { PIEZAS, CODIGO: 'maestro-de-prueba', BEDROCK_API_KEY: 'x', TAVILY_API_KEY: 'x' };
const ORIGEN = 'https://andalso.news';

// ---- fetch falso: Tavily y Bedrock ----
let tavily = 0, guion = [], peticionesBedrock = [], sinToolsConHistorial = 0;
const tavilyResultados = q => ({ results: Array.from({ length: 6 }, (_, i) => ({ title: `Titular ${i + 1} sobre ${q.slice(0, 30)}`, url: `https://medio${i % 4}.es/${encodeURIComponent(q.slice(0, 20))}/${i}`, published_date: '2026-12-01', content: 'Extracto del artículo número ' + i + '.' })) });
const respBedrock = (content, stop = 'end_turn', u = { input_tokens: 2000, output_tokens: 400 }) => new Response(JSON.stringify({ id: 'm', content, stop_reason: stop, usage: u }), { status: 200 });
const usa = q => ({ type: 'tool_use', id: 'tu' + Math.random().toString(36).slice(2, 8), name: 'buscar_web', input: { consulta: q, tipo: 'noticias' } });
globalThis.fetch = async (url, op = {}) => {
  url = String(url);
  if (url.startsWith('https://api.tavily.com/search')) { tavily++; return new Response(JSON.stringify(tavilyResultados(JSON.parse(op.body).query)), { status: 200 }); }
  if (url.includes('bedrock-runtime')) {
    const modelo = decodeURIComponent(url.split('/model/')[1].split('/')[0]), cuerpo = JSON.parse(op.body);
    peticionesBedrock.push({ modelo, cuerpo });
    if (modelo === 'eu.anthropic.claude-sonnet-5') return new Response('{"message":"not available for this account"}', { status: 403 });
    // lo que Bedrock rechaza de verdad: historial con tool_use y sin tools definidas
    const conToolUse = cuerpo.messages.some(m => Array.isArray(m.content) && m.content.some(b => b.type === 'tool_use' || b.type === 'tool_result'));
    if (conToolUse && !cuerpo.tools) { sinToolsConHistorial++; return new Response('{"message":"tool_use without tools"}', { status: 400 }); }
    const f = guion.shift();
    if (!f) return respBedrock([{ type: 'text', text: '<json>{"ok":true}</json>' }]);
    return f(cuerpo, modelo);
  }
  return new Response('no simulado: ' + url, { status: 599 });
};

const llamar = async (ruta, { metodo = 'GET', codigo, cuerpo } = {}) => {
  const h = { Origin: ORIGEN, 'content-type': 'application/json' };
  if (codigo) h['x-andalso-codigo'] = codigo;
  const r = await worker.fetch(new Request('https://api.andalso.news' + ruta, { method: metodo, headers: h, body: cuerpo ? JSON.stringify(cuerpo) : undefined }), env, { waitUntil: p => p });
  let o = null; const t = await r.text(); try { o = JSON.parse(t); } catch (e) { o = t; }
  return { st: r.status, o };
};
const espera = () => new Promise(r => setTimeout(r, 20)); // deja terminar los ESPERA (waitUntil) pendientes
const contador = async k => Number((await PIEZAS.get('n:' + k)) || 0);
const hoy = new Date().toISOString().slice(0, 10);

// ---- preparación: cupo amplio y una cuenta ----
await llamar('/cfg', { metodo: 'POST', codigo: env.CODIGO, cuerpo: { cupo_cuenta: 50, cupo_cuentas_dia: 100 } });
const alta = await llamar('/cuenta/alta', { metodo: 'POST', cuerpo: { email: 'prueba@example.com', clave: 'contraseña-larga' } });
ok(alta.st === 200 && alta.o.token, 'alta de cuenta');
const tok = alta.o.token;
const pregunta = (q = '¿Qué pasó con el apagón?') => ({ model: 'claude-sonnet-5-5', max_tokens: 3000, messages: [{ role: 'user', content: q + '\n<json>{"titulo":"","respuesta":""}</json>' }], tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 3 }] });

// 1. el modelo quiere buscar sin parar: 3 búsquedas, un «no quedan», y la última llamada sin herramientas responde
guion = Array.from({ length: 5 }, (_, i) => () => respBedrock([{ type: 'text', text: 'Busco.' }, usa('apagón consulta ' + i)], 'tool_use'));
guion.push(c => respBedrock([{ type: 'text', text: c.tools ? 'mal' : '<json>{"titulo":"Fallo de tensión","respuesta":"Según REE."}</json>' }]));
let t0 = tavily; peticionesBedrock = [];
let r = await llamar('/', { metodo: 'POST', codigo: tok, cuerpo: pregunta() });
ok(r.st === 200 && /Fallo de tensión/.test(r.o.content[0].text), 'bucle de herramientas termina con respuesta JSON (' + r.st + ')');
ok(tavily - t0 === 3, 'solo 3 búsquedas en Tavily (' + (tavily - t0) + ')');
ok(sinToolsConHistorial === 0, 'nunca se manda historial con tool_use sin herramientas');
ok(!peticionesBedrock[peticionesBedrock.length - 1].cuerpo.tools, 'la última llamada va sin herramientas y con el historial en texto');
ok(r.o.usage && r.o.usage.urls === undefined, 'la respuesta no expone las URL internas del uso');
await espera();
ok(await PIEZAS.get('bedrock:sin_sonnet5'), 'Sonnet 5 no disponible: se marca y se usa 4.6');

// 2. respuesta sin JSON → Haiku la repara
guion = [() => respBedrock([{ type: 'text', text: 'Aquí tienes: titulo Fallo, respuesta "sin comillas' }]), () => respBedrock([{ type: 'text', text: '<json>{"titulo":"Fallo","respuesta":"x"}</json>' }], 'end_turn', { input_tokens: 1000, output_tokens: 100 })];
r = await llamar('/', { metodo: 'POST', codigo: tok, cuerpo: { ...pregunta(), tools: undefined } });
ok(r.st === 200 && /"titulo":"Fallo"/.test(r.o.content[0].text), 'reparación con Haiku');
ok(peticionesBedrock.some(p => /haiku/.test(p.modelo)), 'la reparación usa Haiku');

// 3. sin JSON ni tras reparar → 502 legible, no cuenta en el cupo, pero sí en el gasto de AWS
await espera();
const usadasAntes = await contador('q:' + hoy + ':' + tok), globalAntes = await contador('qc:' + hoy), gastoAntes = await contador('gastoaws:total');
guion = [() => respBedrock([{ type: 'text', text: 'nada de json' }]), () => respBedrock([{ type: 'text', text: 'tampoco' }])];
r = await llamar('/', { metodo: 'POST', codigo: tok, cuerpo: { ...pregunta(), tools: undefined } });
await espera();
ok(r.st === 502 && /No te ha contado/.test(r.o.error.message), 'sin JSON válido: error legible (' + r.st + ')');
ok(await contador('q:' + hoy + ':' + tok) === usadasAntes, 'la pregunta fallida no cuenta en tu cupo');
ok(await contador('qc:' + hoy) === globalAntes, 'ni en el tope global de cuentas');
ok(await contador('gastoaws:total') > gastoAntes, 'pero lo gastado sí cuenta en AWS');

// 4. límite de reembolsos: a partir del tercero, los fallos cuentan (contra el abuso)
for (let i = 0; i < 3; i++) { guion = [() => respBedrock([{ type: 'text', text: 'no' }]), () => respBedrock([{ type: 'text', text: 'no' }])]; await llamar('/', { metodo: 'POST', codigo: tok, cuerpo: { ...pregunta(), tools: undefined } }); }
await espera();
ok(await contador('q:' + hoy + ':' + tok) === usadasAntes + 1, 'tras 3 reembolsos, el siguiente fallo ya cuenta (' + (await contador('q:' + hoy + ':' + tok) - usadasAntes) + ')');

// 5. caché de Tavily: la misma consulta (con otras mayúsculas y signos) no gasta otra búsqueda
guion = [() => respBedrock([usa('¿Precio de la LUZ hoy?')], 'tool_use'), () => respBedrock([{ type: 'text', text: '<json>{"a":1}</json>' }]),
         () => respBedrock([usa('precio de la luz hoy')], 'tool_use'), () => respBedrock([{ type: 'text', text: '<json>{"a":2}</json>' }])];
t0 = tavily;
await llamar('/', { metodo: 'POST', codigo: tok, cuerpo: pregunta() }); await espera();
await llamar('/', { metodo: 'POST', codigo: tok, cuerpo: pregunta() }); await espera();
ok(tavily - t0 === 1, 'caché de búsquedas: 2 preguntas, 1 llamada a Tavily (' + (tavily - t0) + ')');

// 6. /cfg enseña el cupo de Tavily
r = await llamar('/cfg', { codigo: env.CODIGO });
ok(r.o.tavily && r.o.tavily.usados > 0 && ['avanzada', 'basica'].includes(r.o.tavily.modo) && r.o.tavily.hoy.de_cache >= 1 && typeof r.o.tavily.preguntas_que_caben === 'number', '/cfg: tavily ' + JSON.stringify(r.o.tavily));

// 7. paso a básica cuando se va por delante del ritmo del mes
const mes = hoy.slice(0, 7);
await PIEZAS.put('n:tavily:' + mes, '690');
r = await llamar('/cfg', { codigo: env.CODIGO });
ok(r.o.tavily.modo === 'basica', 'con 690 créditos gastados el día ' + hoy.slice(8) + ' se busca en básico');

// 8. «Tira del hilo»: el cron genera, GET /hilo sirve, no repite y respeta el tope diario
await PIEZAS.put('n:tavily:' + mes, '100');
r = await llamar('/hilo');
ok(r.st === 404, 'sin hilo todavía: 404');
guion = [
  () => respBedrock([{ type: 'text', text: '<json>{"elegida":{"titular":"La UE aprueba una norma de prueba","consulta":"norma UE","indices":[1,2,3],"por_que":"4 cabeceras"},"alternativas":[{"titular":"Otra historia","indices":[5]}]}</json>' }], 'end_turn', { input_tokens: 3000, output_tokens: 200 }),
  () => respBedrock([usa('norma UE reacciones')], 'tool_use', { input_tokens: 5000, output_tokens: 100 }),
  (c) => { const url = c.messages[0].content.match(/URL: (\S+)/)[1];
    return respBedrock([{ type: 'text', text: '<json>' + JSON.stringify({ centro: { titular: 'La UE aprueba una norma', entradilla: 'Entradilla.', fecha: hoy },
      piezas: [{ id: 'p1', hilo: 'porque', titulo: 'Causa', texto: 'Texto causa.', voz: 'Comisión Europea', fuente: 'medio0', url }, { id: 'p2', hilo: 'antes', titulo: 'Antes', texto: 'Texto antes.', url: 'https://inventada.example/x' },
        { id: 'p3', hilo: 'dice', titulo: 'Dice', texto: 'Texto dice.', voz: 'Gobierno' }, { id: 'p4', hilo: 'niega', titulo: 'Niega', texto: 'Texto niega.', voz: 'Oposición' }, { id: 'p5', hilo: 'nosabe', titulo: 'No se sabe', texto: 'Hueco.' }, { id: 'p6', hilo: 'raro', titulo: 'x', texto: 'x' }],
      relaciones: [{ de: 'p3', a: 'p4', tipo: 'contradice', porque: 'Chocan.' }, { de: 'p1', a: 'centro', tipo: 'explica', porque: 'Por esto.' }, { de: 'p9', a: 'centro', tipo: 'explica', porque: 'inventada' }, { de: 'p2', a: 'p1', tipo: 'odia', porque: 'x' }],
      huecos: ['¿Cuándo entra en vigor?'] }) + '</json>' }], 'end_turn', { input_tokens: 9000, output_tokens: 1500 }); }
];
await worker.scheduled({ cron: '17 5 * * *' }, env, { waitUntil: p => p });
await espera();
const intento = JSON.parse(await PIEZAS.get('hilo:ultimo_intento'));
ok(intento.ok === true, 'cron: hilo generado ' + JSON.stringify(intento));
r = await llamar('/hilo');
ok(r.st === 200 && r.o.piezas.length === 5, 'GET /hilo: 5 piezas válidas (descarta el hilo desconocido)');
ok(r.o.piezas.find(x => x.hilo === 'antes').url === '', 'la URL inventada se quita');
ok(r.o.piezas.find(x => x.hilo === 'porque').url.startsWith('https://medio'), 'la URL vista se conserva');
ok(r.o.relaciones.length === 2 && r.o.relaciones.some(x => x.tipo === 'contradice'), 'relaciones: solo las que unen piezas existentes y con tipo válido');
ok(r.o.criterio && r.o.alternativas.length === 1 && r.o.huecos.length === 1, 'criterio público, alternativas y huecos');
const gastoHilo = await contador('hilo:usd:' + hoy);
ok(gastoHilo > 0 && gastoHilo < 0.30, 'gasto del hilo bajo el tope: ' + gastoHilo.toFixed(4) + ' USD');
const pb = peticionesBedrock.length;
await worker.scheduled({ cron: '47 7 * * *' }, env, { waitUntil: p => p }); await espera();
ok(peticionesBedrock.length === pb && JSON.parse(await PIEZAS.get('hilo:ultimo_intento')).motivo === 'ya_hecho', 'segundo disparo: no repite');
await PIEZAS.put('n:hilo:usd:' + hoy, '0.15');
r = await llamar('/hilo/generar', { metodo: 'POST', codigo: env.CODIGO, cuerpo: { forzar: true } });
ok(r.o.ok === false && r.o.motivo === 'tope_diario', 'forzar con 0,15 USD ya gastados: no cabe bajo 0,30');
r = await llamar('/hilo/generar', { metodo: 'POST', codigo: tok, cuerpo: { forzar: true } });
ok(r.st === 403, '/hilo/generar solo con el código maestro');

console.log(fallos ? `\n${fallos} fallo(s)` : '\nTodo bien');
process.exitCode = fallos ? 1 : 0;
