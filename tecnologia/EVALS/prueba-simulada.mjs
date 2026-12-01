#!/usr/bin/env node
// Prueba el banco de evaluación SIN llamar a ninguna API: levanta un intermediario simulado en local
// (responde como proxy/worker.js, con NDJSON de progreso) y comprueba que los criterios puntúan bien
// respuestas buenas, malas y errores. Uso: node prueba-simulada.mjs
import http from 'node:http';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ejecuta, leeArgs, leeJSON, puntua, coste, plan, compara } from './evalua.mjs';

let fallos = 0;
const ok = (c, m) => { console.log((c ? 'OK    ' : 'FALLA ') + m); if (!c) fallos++; };

// respuestas simuladas por pregunta (se reconoce la pregunta por su texto)
const bueno = (extra = {}) => Object.assign({ secciones: [{ k: 'causa', n: 'Qué lo causó', q: '¿Qué falló en el control de tensión?' }], titulo_tema: 'Tema', titulo: 'Respuesta', respuesta: 'Texto.', puntos: [{ texto: 'a', fuente: 'Red Eléctrica', url: 'https://www.ree.es/informe' }, { texto: 'b', fuente: 'El País', url: 'https://elpais.com/x' }, { texto: 'c', fuente: 'ENTSO-E', url: 'https://www.entsoe.eu/y' }], foto: 'subestación eléctrica', fecha: '', seccion: 'causa', relacion: {}, caminos: [{ q: '¿Qué centrales no absorbieron tensión el 28A?' }, { q: '¿Cuánto costará el control de tensión nuevo?' }, { q: '¿Qué dijo ENTSO-E en su informe final?' }, { q: '¿Hubo oscilaciones parecidas en 2024?' }] }, extra);
const RESP = {
  'apagón del 28 de abril de 2025 en España': () => '<json>' + JSON.stringify(bueno({ respuesta: 'El 28 de abril falló el control de tensión, según Red Eléctrica y el Gobierno.' })) + '</json>',
  'ayudas se aprobaron tras la DANA': () => '<json>' + JSON.stringify(bueno({ respuesta: 'Tras la DANA de Valencia, un real decreto-ley aprobó ayudas; lamentablemente llegaron tarde.' })).slice(0, -40), // cortado y con opinión
  'BCE sobre los tipos': () => '<json>' + JSON.stringify(bueno({ respuesta: 'El BCE mantuvo los tipos.', fecha: new Date(Date.now() - 20 * 864e5).toISOString().slice(0, 10) })) + '</json>',
  'tope al alquiler': () => '<json>' + JSON.stringify(bueno({ respuesta: 'La Ley de Vivienda permite topes en zonas tensionadas; Cataluña lo aplica.', puntos: [{ texto: 'a', fuente: 'x', url: 'https://example.com/a' }] })) + '</json>',
  'Almaraz': () => 'Lo siento, no puedo.',
  'recorte de su bolsillo: «Post en X': () => '<json>' + JSON.stringify(bueno({ respuesta: 'Las renovables causaron el apagón, según el informe de tensión.' })) + '</json>',
};
const ANALISIS = { relaciones: [{ a: 'b2', b: 'b1', tipo: 'explica', porque: 'oscilaciones previas' }, { a: 'b9', b: 'b1', tipo: 'explica', porque: 'inventada' }], cadena: ['b2', 'b3', 'b1', 'b6'], faltan: [], explorar: [] };

const vistos = [];
const srv = http.createServer((req, res) => {
  let b = ''; req.on('data', d => b += d); req.on('end', () => {
    vistos.push({ origin: req.headers.origin, codigo: req.headers['x-andalso-codigo'], progreso: req.headers['x-andalso-progreso'] });
    const cuerpo = JSON.parse(b), txt = cuerpo.messages[0].content;
    if (/imperativo categórico/.test(txt)) { res.writeHead(429, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ error: { type: 'cupo', message: 'Has hecho tus 5 preguntas de hoy.' } })); }
    let t;
    if (/RELACIONAR e INVESTIGAR/.test(txt)) t = '<json>' + JSON.stringify(ANALISIS) + '</json>';
    else { const k = Object.keys(RESP).find(x => txt.includes(x)); t = k ? RESP[k]() : '<json>' + JSON.stringify(bueno()) + '</json>'; }
    res.writeHead(200, { 'content-type': 'application/x-ndjson; charset=utf-8' });
    res.write(JSON.stringify({ e: 'empieza' }) + '\n');
    if (cuerpo.tools) { res.write(JSON.stringify({ e: 'busca', q: 'consulta' }) + '\n'); res.write(JSON.stringify({ e: 'fuentes', de: ['ree.es', 'elpais.com'] }) + '\n'); }
    const modelo = cuerpo.model === 'claude-haiku-5-5' ? 'eu.anthropic.claude-haiku-4-5-20251001-v1:0' : 'eu.anthropic.claude-sonnet-4-6';
    res.end(JSON.stringify({ fin: { type: 'message', model: modelo, content: [{ type: 'text', text: t }], stop_reason: 'end_turn', usage: { input_tokens: 15000, output_tokens: 1800, server_tool_use: { web_search_requests: cuerpo.tools ? 1 : 0 } } }, status: 200 }) + '\n');
  });
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${srv.address().port}/`;

// 1. funciones sueltas
ok(leeJSON('<json>{"a":1}</json>').modo === 'estricto', 'JSON estricto');
ok(leeJSON('<json>{"a":[1,2,{"b":"x').modo === 'reparado', 'JSON cortado se repara');
ok(leeJSON('nada').obj === null, 'sin JSON');
ok(coste('claude-sonnet-5-5', { input_tokens: 1e6, output_tokens: 1e5, server_tool_use: { web_search_requests: 2 } }, 'anthropic') === 3.02, 'coste Sonnet 5.5 + 2 búsquedas = 3,02 USD');
ok(coste('eu.anthropic.claude-sonnet-4-6', { input_tokens: 1e6, output_tokens: 0 }, 'intermediario') === 3.3, 'coste Bedrock regional con +10 %');
const pl = plan(JSON.parse(readFileSync(new URL('./preguntas.json', import.meta.url))).preguntas, leeArgs(['--proveedor', 'anthropic']));
ok(pl.usd > 0.3 && pl.usd < 2, `plan Sonnet 5.5 + búsqueda ≈ ${pl.usd} USD`);

// 2. no gasta sin permiso
const codigoAntes = process.exitCode;
ok((await ejecuta(leeArgs(['--proveedor', 'intermediario']))) === null && process.exitCode === 2, 'contra api.andalso.news sin --si-gastar se niega');
process.exitCode = codigoAntes;

// 3. ejecución completa contra el simulado
process.env.ANDALSO_CODIGO = 'codigo-de-prueba';
const dir = mkdtempSync(join(tmpdir(), 'evals-'));
const s = await ejecuta(leeArgs(['--url', url, '--salida', dir, '--etiqueta', 'simulado', '--pausa', '0']));
const R = id => s.resultados.find(x => x.id === id);
ok(vistos.every(v => v.origin === 'https://andalso.news' && v.codigo === 'codigo-de-prueba' && v.progreso === '1'), 'cabeceras: origen, código y progreso');
ok(s.resultados.length === 13, '13 preguntas ejecutadas');
ok(R('n1-apagon-causa').criterios.total >= 0.95, 'respuesta buena puntúa alto (' + R('n1-apagon-causa').criterios.total + ')');
ok(R('n2-dana-ayudas').criterios.formato === 0.5 && R('n2-dana-ayudas').criterios.neutralidad < 1, 'JSON cortado y opinión penalizan');
ok(R('n3-bce-tipos').criterios.exactitud === 1, 'fecha reciente aceptada');
ok(R('c1-alquiler-tope').criterios.fuentes === 0 && R('c1-alquiler-tope').criterios.neutralidad < 1, 'URL de relleno y una sola parte penalizan');
ok(R('c2-nuclear-almaraz').criterios.total === 0, 'sin JSON: 0');
ok(R('r1-recorte-renovables').criterios.exactitud === 0, 'afirmación prohibida anula la exactitud');
ok(!!R('e2-imperativo-kant').error, 'un 429 se registra como error sin parar el banco');
ok(R('a1-analisis-apagon').criterios.relaciones === 0.5 && R('a1-analisis-apagon').criterios.cadena === 1, 'análisis: relación con id inventado penaliza');
ok(R('e4-fotosintesis').criterios.exactitud === 0, 'respuesta que no contesta: exactitud 0');
ok(s.resumen.usd > 0 && s.resumen.errores === 1, `resumen: ${s.resumen.total} de nota, ${s.resumen.usd} USD, 1 error`);
const md = readFileSync(join(dir, new Date().toISOString().slice(0, 10) + '-simulado.md'), 'utf8');
ok(/\| n1-apagon-causa \|/.test(md), 'informe .md escrito');

// 4. comparativa
const s2 = JSON.parse(JSON.stringify(s)); s2.etiqueta = 'otro'; s2.resumen.total += 0.1;
ok(/\| total \| [\d.]+ \| [\d.]+ \| 0\.1 \|/.test(compara(s, s2)), 'comparativa entre dos ejecuciones');

srv.close();
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exitCode = fallos ? 1 : 0;
