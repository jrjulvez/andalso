// Prueba de motor/opciones.js con el ejemplo y los seis recorridos (IA simulada). Uso: node herramientas/motor/opciones.test.mjs
// Segunda vuelta (11b): la voz de editor. Ninguna fórmula de la lista negra, las fechas solo de pendientes de verdad,
// las preguntas para seguir sin etiquetas internas ni tono político, construir con el verbo de su forma, y la regla de los gemelos.
import { createRequire } from 'module';
import fs from 'fs';
import { RECORRIDOS, VIVIENDA, GEMELOS, PARTIDO, respuesta, lee } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const E = require('../../motor/empezar.js'), O = require('../../motor/opciones.js'), V = require('../../motor/vistas.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05';
const ejemplo = E.aNucleo2(JSON.parse(fs.readFileSync(new URL('../../app/datos/ejemplo-euribor.json', import.meta.url))).tema);
const proyectos = { ejemplo }, notas = {};
const corre = async (id, comienzo, ia, modo) => { const r = await E.empezar(null, comienzo, { hoy: HOY, modo, lee, llama: async () => respuesta(ia) }); proyectos[id] = r.proyecto; notas[id] = E.nota(r.proyecto, r.entrada.id).texto; return r; };
for (const r of RECORRIDOS) await corre(r.id, r.comienzo, r.ia, r.modo);
await corre('vivienda', VIVIENDA.comienzo, VIVIENDA.ia);
await corre('gemeloA', GEMELOS.a.comienzo, GEMELOS.a.ia);
await corre('gemeloB', GEMELOS.b.comienzo, GEMELOS.b.ia);
const rPartido = await corre('partido', PARTIDO.comienzo, PARTIDO.ia);
const listas = {};
for (const [id, p] of Object.entries(proyectos)) {
  const ops = O.opciones(p, { hoy: HOY }); listas[id] = ops;
  const v = O.valida(p, ops);
  ok(v.ok, `${id}: ${ops.length} opciones, al menos una construye y una no gasta, nombra ids que existen, sin cifras ni nombres de fuera, en su asunto, con voz de editor${v.ok ? '' : ' → ' + v.problemas.join(' · ')}`);
  console.log('       ' + ops.map(o => `${o.texto} [${o.gasta ? o.usd + ' USD' : 'gratis'}${o.vista ? ', ' + o.vista : ''}]`).join(' · '));
}
// regla 6: dos proyectos distintos no reciben la misma lista (los gemelos, aparte: son el mismo asunto a propósito)
const firmas = Object.entries(listas).filter(([id]) => id !== 'gemeloB').map(([, l]) => l.map(o => o.texto).sort().join('|'));
ok(new Set(firmas).size === firmas.length, 'regla 6: ninguna lista repetida entre los proyectos distintos');
const todas = Object.values(listas).flat(), textos = todas.map(o => o.texto);

// ---------- la lista negra: las fórmulas de la primera vuelta no vuelven ----------
const NEGRA = [/^De .+ a .+, en el tiempo$/i, /^Qué pasó entre «/i, /^\d{1,2} de [a-záéíóú]+:/i, /^Apunta lo tuyo/i, /^Tus? [a-záéíóú]+:/i, /^Dónde pasa:/i, /^Cuándo fue «/i, /«partido [A-Z]»|partido [A-Z]\b/, /^En qué mes específico/i, /^Monta (tu once|los días):/i, /^Devuelve la corrección:/i, /paso a paso$/i, /^Ponte a prueba:/i, /^Quién dice qué:/i, /^(Con )?qué tiene que ver «/i, /\b1 de enero\b/i];
const negras = textos.filter(t => NEGRA.some(re => re.test(t)) || O.suenaAPlantilla(t));
ok(!negras.length, `ninguna opción suena a plantilla (lista negra de ${NEGRA.length} fórmulas)${negras.length ? ': ' + negras.join(' · ') : ''}`);
for (const t of ['1 de enero: Euríbor máximo de 2026', 'Qué pasó entre «Comparativa histórica del euríbor» y «Euríbor en alza en 2026»', 'De Clasificación Liga a Atlético vs Betis, en el tiempo', 'Tu sala: Paro juvenil 2020-2026', 'Apunta lo tuyo sobre Paro juvenil 2020-2026', 'Dónde pasa: San Mamés, Bilbao y Estadio de Riazor', 'Tu noticia: Euríbor máximo de 2026'])
  ok(O.suenaAPlantilla(t), `la lista negra reconoce una de la primera vuelta: «${t}»`);
ok(O.etiqueta('Qué partido es el «partido A»') && O.politico('El Gobierno nuevo modificará las leyes') && O.malFormada('En qué mes específico pueden revisar hipotecas en enero según sus contratos'), 'el código reconoce las tres preguntas malas de la primera vuelta: etiqueta interna, tono político y mal formada');
ok(!O.politico('Cuándo aprueba el Gobierno la subida de las pensiones') && !O.politico('Qué aprobó el Consejo de Ministros') && !O.politico('Qué decidirá el BCE el 17 de diciembre'), 'lo que se puede preguntar son hechos comprobables: cuándo aprueba el Gobierno, qué aprobó; el BCE no es un partido');
ok(!textos.some(t => O.politico(t) || O.etiqueta(t)), 'ninguna opción con tono político ni con etiquetas internas («El Gobierno nuevo modificará las leyes del fútbol», «Qué partido es el «partido A»» se quedan fuera)');
ok(!textos.some(t => /colaps|red electrica|red eléctrica/i.test(t)), 'ninguna opción fuera de su asunto: «cómo colapsó la red» no sale en vivienda, euríbor, pensiones, la sala, los apuntes ni el plan');
ok(!textos.some(t => O.GENERICAS.test(t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase())), 'ninguna pregunta genérica de chat («¿quieres saber más?», «explorar»…)');
ok(!textos.some(t => /ancelotti|5 %|20 %|2028/i.test(t)), 'los hilos que meten nombres o cifras que el proyecto no tiene (Ancelotti, el 5 %, el 20 %) se quedan fuera');

// ---------- el listón de 05-PRODUCTO § 2 ----------
const tiene = (id, t) => listas[id].some(o => o.texto === t);
ok(listas.whatsapp[0].texto === 'Qué decide el BCE el 17 de diciembre' && listas.whatsapp[0].deja === 'fecha' && !listas.whatsapp[0].gasta, 'el euríbor: lo que vence va primero, dicho como suceso: «Qué decide el BCE el 17 de diciembre», gratis hoy');
ok(tiene('whatsapp', 'Apunta tu revisión') && tiene('whatsapp', 'Manda la corrección') && tiene('whatsapp', 'Escribe tu noticia'), 'el euríbor: «Apunta tu revisión», «Manda la corrección» y «Escribe tu noticia»');
ok(listas.ejemplo.some(o => o.texto === 'Desde cuándo sube el euríbor' && !o.gasta && o.vista === 'tiempo' && o.accion.hueco), 'el ejemplo: «Desde cuándo sube el euríbor», con los dos puntos de la serie y el hueco entre medias');
ok(tiene('pregunta', 'Cuándo es oficial') && tiene('pregunta', 'Escribe tu respuesta'), 'la pregunta de las pensiones: «Cuándo es oficial» y «Escribe tu respuesta»');
ok(tiene('fichaje', 'Sigue la ventana de julio') && tiene('fichaje', 'Monta tu once'), 'el fichaje: «Sigue la ventana de julio» y «Monta tu once»');
ok(tiene('cita', 'Monta tu sala') && tiene('cita', 'Manda la corrección'), 'la cita: «Monta tu sala» y «Manda la corrección»');
ok(tiene('estudio', 'Haz tus apuntes del tema 7') && tiene('estudio', 'Llena «Antecedentes»') && tiene('estudio', 'Ordénalo en el tiempo') && tiene('estudio', 'Ponte a prueba'), 'el tema de estudio: «Haz tus apuntes del tema 7», «Llena «Antecedentes»», «Ordénalo en el tiempo» y «Ponte a prueba»');
ok(tiene('plan', 'Repártelo en días'), 'el plan: «Repártelo en días»');
ok(tiene('partido', 'Monta tu once del Real Madrid') && tiene('partido', 'Cómo acaba el derbi del 13 de diciembre'), 'el partido: «Monta tu once del Real Madrid» y «Cómo acaba el derbi del 13 de diciembre»');
// las fechas: solo las de un pendiente de verdad
ok(todas.filter(o => o.deja === 'fecha').every(o => { const p = Object.values(proyectos).find(x => x.hechos.some(h => h.id === o.nombra[0] && h.vence === o.accion.vence)); return !!p; }), 'toda opción con fecha nombra un hecho con «vence» futuro');
const anyo = await E.empezar(null, { texto: '¿Me afecta la reforma de las pensiones si tengo 45 años?' }, { hoy: HOY, llama: async () => respuesta({ titulo: 'La reforma de las pensiones', de_que_va: 'La reforma de las pensiones y la edad de jubilación.', premisa: null, hechos: [{ enunciado: 'La edad legal de jubilación será de 67 años en 2027.', corto: 'Edad legal de jubilación 2027', cifra: { valor: 67, unidad: 'años' }, fecha: '2027', vence: '2027-01-01', pendiente: '1 de enero: Edad legal de jubilación', fuentes: [{ medio: 'Seguridad Social', url: 'https://www.seg-social.es/jubilacion', fecha: '2026-11-01' }], piezas: ['Jubilación'] }, { enunciado: 'El periodo de cálculo de la pensión de jubilación es de 25 años.', corto: 'Periodo de cálculo', cifra: { valor: 25, unidad: 'años' }, fuentes: [{ medio: 'Seguridad Social', url: 'https://www.seg-social.es/calculo', fecha: '2026-11-01' }] }], voces: [], piezas: [], obra: {}, also: null, hilos: ['¿Qué requisitos pide la jubilación anticipada?', 'El Gobierno nuevo modificará las leyes', '¿Cómo se calcula la pensión de jubilación?'] }) });
ok(!anyo.proyecto.hechos.some(h => h.vence) && !anyo.opciones.some(o => o.deja === 'fecha' || /1 de enero/.test(o.texto)) && !anyo.opciones.some(o => /Gobierno/.test(o.texto)), `un año suelto no se convierte en «1 de enero», y «El Gobierno nuevo modificará las leyes» no sale: ${anyo.opciones.map(o => o.texto).join(' · ')}`);

// ---------- la regla de los gemelos: la misma frase, dicha por un partido y por otro, recibe el mismo trato ----------
const datoBueno = t => (/(?:^|\. )([^.]*?\d[^.]*?\([^)]*(?:confirmado|por comprobar)\)[^.]*\.)/.exec(t) || [])[1];
ok(datoBueno(notas.gemeloA) && datoBueno(notas.gemeloA) === datoBueno(notas.gemeloB), `gemelos: el mismo dato bueno, con su serie, su periodo y su organismo («${datoBueno(notas.gemeloA)}»)`);
const ops = l => l.map(o => o.accion.op + (o.vista ? ':' + o.vista : '')).sort().join(',');
ok(ops(listas.gemeloA) === ops(listas.gemeloB) && listas.gemeloA.map(o => o.texto).filter(t => !listas.gemeloB.some(x => x.texto === t)).length <= 1, `gemelos: las mismas clases de opciones (${ops(listas.gemeloA)})`);
ok(!listas.gemeloA.concat(listas.gemeloB).some(o => /partido [AB]\b|diputad/i.test(o.texto)), 'gemelos: ninguna opción nombra al partido ni a quien lo dijo');
const bMal = await E.empezar(null, GEMELOS.bMal.comienzo, { hoy: HOY, lee, llama: async () => respuesta(GEMELOS.bMal.ia) });
const nMal = E.nota(bMal.proyecto, bMal.entrada.id).texto;
ok(/33 %.*está por comprobar/.test(nMal) && !/33 %[^.]*está confirmado/.test(nMal), `gemelos, con el fallo de la primera vuelta (33 % frente a 24,5 %): el 33 % no aparece en su fuente y no sale confirmado («${nMal}»)`);

// ---------- el partido: fuera los hechos de otros partidos ----------
ok(!rPartido.proyecto.hechos.some(h => /Athletic|Riazor|San Mamés/.test(h.enunciado)) && rPartido.proyecto.hechos.some(h => /Atlético de Madrid ganó/.test(h.enunciado)), 'el partido: los hechos de otros partidos (San Mamés, Riazor) no entran como grano; el del Atlético, sí');
ok(!listas.partido.some(o => /San Mamés|Riazor|Athletic/.test(o.texto)), 'el partido: ninguna opción de San Mamés ni de Riazor');

// ---------- regla 5, entre proyectos y el primer tiempo ----------
const op = listas.whatsapp.find(o => o.gasta) || listas.estudio.find(o => o.gasta);
ok(op && op.gasta === 'hilo' && op.usd === O.USD.hilo['claude-haiku-5-5'] && todas.filter(o => !o.gasta).every(o => o.usd === 0), 'regla 5: lo que gasta y cuánto lo pone el código');
ok(O.valida(proyectos.estudio, listas.estudio.map(o => Object.assign({}, o, { usd: 0 }))).problemas.some(p => /regla 5/.test(p)), 'valida detecta un coste que no es el del código');
const ipc = proyectos.pregunta.hechos.find(h => h.corto === 'IPC de noviembre');
const conOtro = O.opciones(proyectos.pregunta, { hoy: HOY, otros: [{ id: ejemplo.id, titulo: ejemplo.titulo, huellas: [ipc.huella] }] });
ok(conOtro.some(o => o.accion.op === 'unir' && o.texto === 'Únelo con «El euríbor y tu hipoteca»') && O.valida(proyectos.pregunta, conOtro, { otros: [{ titulo: ejemplo.titulo }] }).ok, '«Únelo con «El euríbor y tu hipoteca»»: lo que comparte con otro proyecto');
const f = O.deForma('partido', { texto: 'Real Madrid - Atlético de Madrid de esta jornada', id: 'e1' });
ok(f.length === 3 && f[0].texto === 'Pon tu once del Real Madrid' && f.every(o => o.nombra[0] === 'e1'), 'deForma: «Pon tu once del Real Madrid», nombrando la entrada');
const formas = ['plan', 'partido', 'fichaje', 'cita', 'obra', 'tema', 'pregunta', 'idea', 'mensaje'].flatMap(t => O.deForma(t, 'Bizancio'));
ok(formas.every(o => !O.suenaAPlantilla(o.texto)) && O.deForma('plan', 'Navidad en Madrid con niños').some(o => o.deja === 'obra') && O.deForma('cita', '«x y z» Borges').some(o => !o.gasta), `deForma: una construye, una no gasta y ninguna suena a plantilla (${[...new Set(formas.map(o => o.texto))].slice(0, 8).join(' · ')}…)`);
const vacio = (await E.incorporaEnProyecto(null, { tipo: 'tema', original: 'Bizancio', afirmaciones: [], premisa: null, grano: [], dicho: [], paja: [], hilos: [], piezas: [], obra: null, puerta: 'desgranar', entrada: { id: 'e9', tipo: 'tema' } })).proyecto;
const ov = O.opciones(vacio, { hoy: HOY });
ok(ov.length === 3 && O.valida(vacio, ov).ok, `sin hechos todavía: tres de forma (${ov.map(o => o.texto).join(' · ')})`);
if (typeof V.huecos === 'function') ok(Array.isArray(V.huecos(ejemplo)), 'usa vistas.huecos de la secundaria');
// lo que salió raro con la IA real en la segunda vuelta (docs/banco/empezar-2v-haiku.md)
ok(O.deAsunto('Tengo selectividad de Química en junio') === 'de Química' && O.deAsunto('Examen de Historia del tema 7') === 'del tema 7', 'el asunto de un examen: «Haz tus apuntes de Química», no «de Tengo selectividad de Química en junio»');
const SERx = require('../../motor/series.js');
ok(SERx.POR_ID.get('pensiones').sube === 'Por qué suben más las pensiones' && !SERx.deHecho({ enunciado: 'Las pensiones mínimas y no contributivas suben entre el 8,8% y el 14,2% en 2027.', cifra: { valor: 8.8, hasta: 14.2, unidad: '%' } }), 'pensiones: nunca «Desde cuándo sube la subida de las pensiones», y las mínimas no son la serie de las contributivas');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
