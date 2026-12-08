// Prueba de motor/articular.js sin red (la IA se simula con herramientas/articular/simuladas.mjs).
// Uso: node herramientas/articular/articular.test.mjs
import { createRequire } from 'module';
import { CASOS, respuesta } from './simuladas.mjs';
import fs from 'fs';
const require = createRequire(import.meta.url);
const A = require('../../motor/articular.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05T12:00:00Z';
const caso = id => CASOS.find(c => c.id === id);
const leeCaso = (id, o) => A.lee('<json>' + JSON.stringify(caso(id).r) + '</json>', Object.assign({ hoy: HOY }, o));
const fuera = (es, id) => es.verificacion.descartadas.some(d => d.id === id);
const idea = (es, id) => es.ideas.find(i => i.id === id);

// ---------- reconocer: una pista, no un switch ----------
const esperado = { noticia: 'noticia', hecho: 'hecho', filosofica: 'filosofica', geopolitica: 'geopolitica', sentencia: 'sentencia', ia: 'ia', meninas: 'otro', cielo: 'otro', lisboa: 'otro', barca: 'otro' };
CASOS.forEach(c => ok(A.reconoce(c.entrada).tipo === esperado[c.id], `reconoce «${c.entrada}» → ${A.reconoce(c.entrada).tipo}`));

// ---------- el prompt: los seis tipos como ejemplos guía, los escenarios y la persona ----------
const perfil = { donde: 'Valencia', estudia: '1º de Historia', otros: ['La Reconquista'], antes: ['¿Quién era Mehmed II?'] };
const p = A.prompt('Las Meninas', { perfil, hoy: HOY });
ok(Object.keys(A.TIPOS).every(t => p.includes(`- ${t} (`)) && /no son un catálogo cerrado/.test(p) && /CUALQUIER cosa/.test(p), 'prompt: los tipos van como ejemplos guía, no como catálogo cerrado');
ok(Object.keys(A.ESCENARIOS).every(e => p.includes(`- "${e}"`)) && /lat/.test(p) && /"campo":\{"x","y"\}/.test(p) && /"dia"/.test(p) && /salas/.test(p), 'prompt: los ocho escenarios con los datos que necesita cada uno (coordenadas, días, salas, posiciones)');
ok(/Vive en Valencia/.test(p) && /1º de Historia/.test(p) && /La Reconquista/.test(p) && /Mehmed II/.test(p) && /nunca genéricas/.test(p), 'prompt: opciones personales con quién es la persona');
ok(/pista automática dice «otro»/.test(p) && /decide tú/.test(p), 'prompt: la pista local se da, pero decide la IA');
ok(/Cada cifra, con su "fuente"/.test(p) && /Citas: solo literales/.test(p) && /Nada de pronósticos tuyos/.test(p) && /Neutralidad/.test(p) && /sábado, 5 de diciembre de 2026/.test(p), 'prompt: reglas de verdad, neutralidad y fecha de hoy');
const pl = A.prompt({ texto: 'mira esto', url: 'https://www.elpais.com/x', leido: { sitio: 'El País', titulo: 'Un titular', texto: 'El cuerpo del artículo' } }, { hoy: HOY });
ok(/https:\/\/www\.elpais\.com\/x/.test(pl) && /Un titular/.test(pl) && /El cuerpo del artículo/.test(pl), 'prompt: con un enlace leído, va su contenido');
const c1 = A.cuerpo('¿Por qué el cielo es azul?', { hoy: HOY });
ok(c1.model === 'claude-haiku-5-5' && c1.tools[0].type.startsWith('web_search') && c1.tools[0].max_uses === 3 && c1.max_tokens === 7000 && c1.system === A.SISTEMA, 'cuerpo: Haiku, con búsqueda (3) y 7000 fichas');
ok(!A.cuerpo('x', { busquedas: 0 }).tools && A.cuerpo('x', { modelo: 'claude-sonnet-5-5' }).model === 'claude-sonnet-5-5', 'cuerpo: sin búsqueda si se pide; otro modelo si se pide');

// ---------- cada caso: forma propia, escenario y trampas ----------
const n = leeCaso('noticia');
ok(n.tipo === 'noticia' && n.escenario.principal === 'causa' && n.centro.fuente && n.centro.estado === 'a medias', 'noticia: centro con su comprobación y escenario causa');
ok(fuera(n, 'trampa_cifra') && fuera(n, 'trampa_voz'), 'noticia: fuera la cifra sin fuente y la voz sin nombre');
ok(fuera(n, 'enero'), 'noticia: fuera lo que viene sin fuente que confirme la fecha');
ok(!n.relaciones.some(r => r.a === 'fantasma') && n.verificacion.avisos.some(a => /fantasma/.test(a)), 'noticia: fuera la relación a una idea que no existe');
ok(n.sigue.length === 3 && !n.sigue.some(s => /saber más/i.test(s.q)), 'noticia: fuera la opción genérica «Saber más»');
ok(!n.verificacion.neutralidad.ok && n.verificacion.neutralidad.avisos.some(a => /una sola voz/.test(a)), 'noticia: aviso de neutralidad, queda una sola voz');

const h = leeCaso('hecho');
ok(h.tipo === 'hecho' && h.escenario.principal === 'tiempo' && h.centro.fecha === '1453-05-29', 'hecho: centro con fecha y escenario tiempo');
ok(fuera(h, 'trampa_cifra') && fuera(h, 'trampa_cita') && h.verificacion.descartadas.find(d => d.id === 'trampa_cita').motivo === 'cita entre comillas sin fuente', 'hecho: fuera los 80.000 sin fuente y la frase entre comillas sin fuente');
ok(idea(h, 'muralla').fecha === '0413' && idea(h, 'sabios').estado === 'discutido', 'hecho: fechas antiguas y lo discutido, como tal');
ok(h.relaciones.length === 6 && h.reflexiona.escapa.length && h.reflexiona.contradice[0].entre.length === 2 && h.reflexiona.nosabe.length, 'hecho: relaciones y reflexiona (escapa, contradice, no se sabe)');

const f = leeCaso('filosofica');
ok(f.tipo === 'filosofica' && f.escenario.principal === 'constelacion' && f.escenario.viable.constelacion, 'filosófica: constelación de posturas');
ok(fuera(f, 'trampa_post') && ['compat', 'liber', 'escep'].every(id => idea(f, id) && idea(f, id).quien && idea(f, id).estado === 'opinión'), 'filosófica: posturas con autor, como opinión; fuera la que no tiene autor');
ok(idea(f, 'frank') && !idea(f, 'frank').cita && f.verificacion.avisos.some(a => /cita sin autor/.test(a)), 'filosófica: la cita sin autor se quita y la idea se queda');
ok(f.relaciones.some(r => r.tipo === 'responde') && f.relaciones.some(r => r.tipo === 'sostiene') && f.relaciones.some(r => r.tipo === 'contradice'), 'filosófica: argumentos y contraargumentos (sostiene, responde, contradice)');

const g = leeCaso('geopolitica');
ok(g.tipo === 'geopolitica' && g.escenario.principal === 'actores' && g.escenario.otras.includes('mapa'), 'geopolítica: mapa de actores, y el mapa como alternativa (actores con sede)');
ok(fuera(g, 'trampa_esc') && idea(g, 'bloqueo').estado === 'especulativo', 'geopolítica: escenarios atribuidos y especulativos; fuera el que no tiene autor');
ok(!g.verificacion.neutralidad.ok && g.verificacion.neutralidad.avisos.some(a => /régimen/.test(a)), 'geopolítica: aviso por «régimen» sin atribuir');
ok(idea(g, 'rpc').lugar.lat === 39.9042 && idea(g, 'tsmc').fuente, 'geopolítica: actores con sede y la cifra de TSMC con su fuente');

const s = leeCaso('sentencia');
ok(s.tipo === 'sentencia' && s.escenario.principal === 'causa' && s.centro.fecha === '2021-07-14', 'sentencia: qué dice, con fecha, y escenario causa');
ok(fuera(s, 'trampa_cifra') && idea(s, 'votos') && ['dice', 'cambia', 'opina', 'despues'].every(pp => s.papeles.some(x => x.id === pp)), 'sentencia: forma propia (dice, cambia, opina, después); fuera el millón de multas sin fuente');
ok(s.ideas.filter(i => i.papel === 'opina').every(i => i.estado === 'opinión' && i.quien) && s.verificacion.neutralidad.ok, 'sentencia: quién opina qué, con nombre y las dos partes');

const ia = leeCaso('ia');
ok(ia.tipo === 'ia' && fuera(ia, 'trampa_medido') && fuera(ia, 'trampa_pron'), 'IA: fuera lo «medido» sin estudio y el pronóstico sin autor');
ok(idea(ia, 'amodei').estado === 'especulativo' && idea(ia, 'canarios').fuente && idea(ia, 'acem').estado === 'opinión', 'IA: lo medido con fuente, lo especulado con nombre');
const ia2 = A.normaliza({ tipo: 'ia', centro: { n: 'x' }, ideas: [{ id: 'agi', papel: 'depende', n: 'La AGI llegará en 2031', d: 'Será antes de que acabe la década.' }, { id: 'k', papel: 'postura', n: 'Kokotajlo: AGI en 2027', d: 'Lo plantea en AI 2027.', quien: 'Daniel Kokotajlo', fuente: 'https://ai-2027.com/' }] }, { hoy: HOY });
ok(ia2.verificacion.descartadas.some(d => d.id === 'agi' && /pronóstico sin autor/.test(d.motivo)) && idea(ia2, 'k').estado === 'especulativo', 'IA: una fecha futura sin autor se quita; con autor, especulativa');

const m = leeCaso('meninas');
ok(m.tipo === 'otro' && m.tipo_libre === 'un cuadro' && m.papeles.some(x => x.id === 'lectura') && m.papeles.some(x => x.id === 'se_ve'), 'Las Meninas: «otro» con papeles propios (lo que se ve, lo que significa)');
ok(m.escenario.principal === 'museo' && m.escenario.salas.length === 2 && idea(m, 'espejo').sala === 'corte', 'Las Meninas: museo por salas');
ok(idea(m, 'trampa_cita') && !idea(m, 'trampa_cita').cita && idea(m, 'trampa_cita').estado === 'sin confirmar', 'Las Meninas: la cita sin fuente se quita y la idea queda sin confirmar');
ok(idea(m, 'medidas').fuente && m.sigue.length === 3, 'Las Meninas: las medidas con su fuente; fuera «Saber más»');

const c = leeCaso('cielo');
ok(c.tipo === 'otro' && c.escenario.principal === 'causa' && fuera(c, 'trampa_cifra') && idea(c, 'lambda4'), 'el cielo azul: cadena de causa y efecto; fuera el 9,4 sin fuente y se queda el 5,5 con fuente');
ok(c.papeles.some(x => x.id === 'malentendido') && c.relaciones.some(r => r.tipo === 'precede'), 'el cielo azul: papeles propios (malentendidos) y quién lo probó antes');

const l = leeCaso('lisboa');
ok(l.escenario.principal === 'mapa' && l.ideas.filter(i => i.lugar).length === 6 && idea(l, 'jeronimos').dia === 2 && idea(l, 'jeronimos').orden === 1, 'Lisboa: mapa con lugares, días y orden');
ok(!idea(l, 'trampa_lugar').lugar && fuera(l, 'trampa_precio') && l.relaciones.filter(r => r.tipo === 'ruta').length === 2, 'Lisboa: fuera las coordenadas 0,0 y el precio sin fuente; rutas entre paradas');

const b = leeCaso('barca');
ok(b.escenario.principal === 'campo' && b.ideas.filter(i => i.campo).length === 4 && idea(b, 'busquets').campo.y === 45, 'Barça: el campo, con posiciones');
ok(fuera(b, 'trampa_post') && b.escenario.otras.includes('tiempo'), 'Barça: fuera la voz sin nombre; tiempo como alternativa');
const sinCampo = JSON.parse(JSON.stringify(caso('barca').r)); sinCampo.ideas.forEach(i => delete i.campo);
const b2 = A.normaliza(sinCampo, { hoy: HOY });
ok(b2.escenario.principal === 'tiempo' && b2.escenario.pedido === 'campo' && b2.verificacion.avisos.some(a => /sin datos suficientes/.test(a)), 'Barça sin posiciones: no se pinta un campo vacío, pasa a su alternativa (tiempo)');

// ---------- todos: lo que no puede faltar ----------
CASOS.forEach(cs => {
  const e = leeCaso(cs.id);
  const malas = e.ideas.filter(i => A.tieneCifra(i.n + ' ' + i.d) && !i.fuente).length + e.ideas.filter(i => i.cita && !i.cita.fuente).length + e.ideas.filter(i => ['voces', 'postura', 'opina', 'actor', 'especula', 'escenario'].includes(i.papel) && !i.quien).length + e.ideas.filter(i => i.estado === 'comprobado' && !i.fuente).length;
  ok(malas === 0 && e.ideas.length >= 5 && e.relaciones.length >= 4 && e.relaciones.every(r => r.porque) && A.ESCENARIOS[e.escenario.principal] && e.verificacion.descartadas.length + e.verificacion.avisos.length >= 1, `${cs.id}: ${e.ideas.length} ideas, ${e.relaciones.length} relaciones, escenario ${e.escenario.principal}, ${e.verificacion.descartadas.length} trampas paradas, ninguna cifra, cita o voz sin respaldo`);
});

// ---------- JSON tolerante ----------
const txt = '<json>' + JSON.stringify(caso('meninas').r) + '</json>';
const cortado = A.lee(txt.slice(0, Math.round(txt.length * 0.55)), { hoy: HOY });
ok(cortado.ideas.length >= 2 && cortado.centro.n, `JSON cortado a la mitad: se salva lo que llegó (${cortado.ideas.length} ideas)`);
const comillas = A.lee('Aquí va: <json>{"tipo":"hecho","centro":{"n":"El "Gran" incendio de Roma","fuente":"https://www.britannica.com/event/Great-Fire-of-Rome"},"ideas":[{"id":"a","papel":"explica","n":"Nerón no tocaba la lira","d":"Línea 1\nlínea 2","fuente":"https://www.britannica.com/biography/Nero-Roman-emperor"},],"relaciones":[]}</json>', { hoy: HOY });
ok(comillas.centro.n === 'El "Gran" incendio de Roma' && comillas.ideas.length === 1, 'JSON con comillas sin escapar, saltos de línea y coma final: se repara');
let err = null; try { A.lee('lo siento, no puedo', {}); } catch (e) { err = e; }
ok(err && err.codigo === 'formato', 'sin JSON: error de formato');
ok(A.normaliza({ tipo: 'deportes', centro: { n: 'x' }, ideas: [] }, { hoy: HOY }).tipo === 'otro', 'un tipo inventado se queda en «otro»');

// ---------- el tema crece: un esquema previo ----------
const previo = leeCaso('hecho');
const p2 = A.prompt('¿Cómo afectó a la Corona de Aragón?', { previo, hoy: HOY });
ok(/ESQUEMA QUE YA TIENE/.test(p2) && /canon \[explica\]/.test(p2) && /4 y 8 ideas NUEVAS/.test(p2), 'con previo: el prompt lista las ideas que ya hay y pide nuevas unidas');
const nuevo = A.normaliza({ tipo: 'hecho', centro: { n: 'La Corona de Aragón y Constantinopla' }, ideas: [{ id: 'alfonso', papel: 'provoco', n: 'Alfonso V y su sueño oriental', d: 'El rey de Aragón y Nápoles tenía ambiciones en el Mediterráneo oriental.', quien: 'Alfonso V de Aragón', fuente: 'https://www.britannica.com/biography/Alfonso-V-king-of-Aragon-and-Sicily', fecha: '1453' }, { id: 'canon', papel: 'explica', n: 'Repetida', d: 'Un id que ya existe.', fuente: 'https://www.britannica.com/' }], relaciones: [{ de: 'centro', a: 'alfonso', tipo: 'consecuencia', porque: 'la noticia llega a Nápoles' }, { de: 'alfonso', a: 'capital', tipo: 'contradice', porque: 'planes frente a hechos' }, { de: 'alfonso', a: 'nadie', tipo: 'explica', porque: 'no existe' }] }, { previo, hoy: HOY });
ok(nuevo.relaciones.some(r => r.a === 'capital') && !nuevo.relaciones.some(r => r.a === 'nadie') && nuevo.ideas.some(i => i.id === 'canon_'), 'con previo: une con las ideas que ya había; un id repetido se renombra');

// ---------- articula, con la IA simulada; coste ----------
ok((await A.articula('x', {})).error === 'sin IA', 'articula sin llama: { error: "sin IA" }');
let enviado = null;
const r1 = await A.articula('¿Por qué el cielo es azul?', { hoy: HOY, perfil, llama: async cu => { enviado = cu; return respuesta(caso('cielo').r); } });
ok(enviado && enviado.model === 'claude-haiku-5-5' && r1.coste.modelo_real === 'claude-haiku-4-5' && r1.coste.usd === 0.02 && r1.coste.busquedas === 2 && r1.entrada === '¿Por qué el cielo es azul?', `articula: Haiku 4.5 de verdad, 4200+3100 fichas = ${r1.coste.usd} USD`);
const r2 = await A.articula('x', { modelo: 'claude-sonnet-5-5', hoy: HOY, llama: async () => respuesta(caso('cielo').r, { model: 'claude-sonnet-5-5', bedrock: 'eu.anthropic.claude-sonnet-4-6' }) });
ok(r2.coste.modelo_real === 'claude-sonnet-4-6' && r2.coste.usd === 0.059, `articula: Sonnet 4.6, las mismas fichas = ${r2.coste.usd} USD (×3)`);
const r3 = await A.articula('x', { llama: async () => ({ error: { message: 'Has llegado al límite' } }) });
ok(r3.error === 'Has llegado al límite', 'articula: el error del intermediario se devuelve tal cual');

// ---------- las cifras, en su fuente (con una lectura simulada) ----------
const ce = leeCaso('hecho'), leidas = [];
const PAG = { 'https://www.britannica.com/event/Fall-of-Constantinople-1453': 'The siege began on April 6, 1453 … '.repeat(10) };
await A.compruebaFuentes(ce, { lee: async u => { leidas.push(u); if (!PAG[u]) throw new Error('404'); return { texto: PAG[u] }; } });
ok(ce.verificacion.fuentes && leidas.length <= 12 && ce.ideas.every(i => i.cifra_en_fuente !== false || i.estado !== 'comprobado'), `compruebaFuentes: lee solo las fuentes de ideas con cifra (${leidas.length}) y no deja «comprobado» lo que no halla`);
const cf = A.normaliza({ tipo: 'noticia', centro: { n: 'x' }, ideas: [{ id: 'a', papel: 'explica', n: 'El 3,314 % de noviembre', d: 'La media del mes.', fuente: 'https://www.bde.es/a' }, { id: 'b', papel: 'explica', n: 'Unos 80.000 soldados', d: 'Según la crónica.', fuente: 'https://www.bde.es/b' }] }, { hoy: HOY });
await A.compruebaFuentes(cf, { lee: async u => ({ texto: u.endsWith('/a') ? 'El euríbor se situó en el 3.314 % en noviembre. '.repeat(8) : 'Otra cosa sin la cifra. '.repeat(12) }) });
ok(idea(cf, 'a').cifra_en_fuente === true && idea(cf, 'a').estado === 'comprobado' && idea(cf, 'b').cifra_en_fuente === false && idea(cf, 'b').estado === 'sin confirmar' && cf.verificacion.fuentes.halladas === 1, 'compruebaFuentes: 3,314 hallado como 3.314; la cifra que no está queda sin confirmar');

// ---------- como capa para mesa/v2/ ----------
const capaL = A.aCapa(leeCaso('lisboa'), '4 días en Lisboa'), capaB = A.aCapa(leeCaso('barca'));
const jer = capaL.elementos.find(e => e.id === 'jeronimos');
ok(capaL.escenario === 'mapa' && capaL.elementos[0].lado === 'centro' && jer.lat === 38.6979 && jer.paso === 2 && capaL.rutas.some(r => r.tipo === 'ruta') && capaL.puertas.length === 4 && capaL.lados.some(l => l.id === 'parada'), 'aCapa: Lisboa como capa de mapa (centro, lugares, días, rutas, puertas, lados)');
const bus = capaB.elementos.find(e => e.id === 'busquets'), sext = capaB.elementos.find(e => e.id === 'sextete');
ok(capaB.escenario === 'campo' && bus.px === 50 && bus.py === 45 && bus.y === undefined && sext.fecha === '2009', 'aCapa: en el campo, posiciones en px/py y el año no pisa la y');

// ---------- lo que hace Haiku de verdad (06-12): ideas dentro de los papeles, el campo en una lista aparte ----------
const enPapeles = A.normaliza({ tipo: 'hecho', centro: { n: 'La caída de Constantinopla' }, papeles: [{ id: 'asedio', nombre: '53 días de cerco', que: 'Fuerzas otomanas: 60.000-80.000 hombres frente a unos pocos miles de defensores.' }, { id: 'defensa', nombre: 'Giustiniani, el genovés', que: 'Mandó la defensa de las murallas hasta que cayó herido la madrugada del 29 de mayo.' }], relaciones: [{ de: 'asedio', a: 'defensa', tipo: 'explica', porque: 'el cerco agota a los defensores' }] }, { hoy: HOY });
ok(enPapeles.verificacion.avisos.some(a => /dentro de los papeles/.test(a)) && idea(enPapeles, 'defensa') && fuera(enPapeles, 'asedio') && enPapeles.relaciones.length === 0, 'ideas dentro de los papeles: se rescatan, y la verificación sigue mandando (fuera la cifra sin fuente)');
const suelto = A.normaliza({ tipo: 'otro', centro: { n: 'El Barça de Guardiola' }, ideas: [{ id: 'cruyff', papel: 'herencia', n: 'La herencia de Cruyff', d: 'El 4-3-3 del Dream Team.', quien: 'Johan Cruyff', fuente: 'https://www.fcbarcelona.es/' }], campo: [{ id: 'presion', papel: 'sistema', n: 'Presión arriba', d: 'Recuperar cerca del área rival.', field: { x: 50, y: 90 }, fuente: 'https://www.fcbarcelona.es/' }, { id: 'pivote', n: 'Busquets', d: 'El pivote.', posicion: { x: 50, y: 45 }, fuente: 'https://www.fcbarcelona.es/' }, { id: 'falso9', n: 'Falso nueve', d: 'Messi baja a recibir.', pos: { x: 50, y: 72 }, fuente: 'https://www.fcbarcelona.es/' }], escenario: { principal: 'campo', otras: ['tiempo: de Cruyff al City', 'constelacion (posturas)'] } }, { hoy: HOY });
ok(suelto.ideas.length === 4 && idea(suelto, 'presion').campo.y === 90 && idea(suelto, 'pivote').campo.y === 45 && suelto.escenario.principal === 'campo', 'el campo en una lista aparte, con «field», «posicion» o «pos»: se suma y se pinta el campo');
const alt = A.normaliza({ tipo: 'otro', centro: { n: 'x' }, ideas: ['1988', '2008', '2009'].map((f, k) => ({ id: 'f' + k, papel: 'hito', n: 'Hito ' + f, d: 'Un hito.', fecha: f, fuente: 'https://www.fcbarcelona.es/' })), escenario: { principal: 'campo', otras: ['tiempo: de Cruyff al City', 'constelacion (posturas)'] } }, { hoy: HOY });
ok(alt.escenario.principal === 'tiempo', 'alternativas escritas con explicación («tiempo: …») se leen por su primera palabra');

// ---------- las fuentes: clase, orden, débiles y refuerzo (16h-FUENTES.md) ----------
const clase = u => A.claseFuente(u);
ok(clase('https://es.wikipedia.org/wiki/Ca%C3%ADda_de_Constantinopla') === 'divulgacion' && clase('https://www.worldhistory.org/x') === 'divulgacion', 'fuentes: Wikipedia y la divulgación sin autor → divulgacion (orientan, no prueban)');
ok(['https://plato.stanford.edu/entries/freewill/', 'https://bmcr.brynmawr.edu/2020/x', 'https://dialnet.unirioja.es/x', 'https://www.ox.ac.uk/x', 'https://www.ucm.es/x', 'https://www.realinstitutoelcano.org/x'].every(u => clase(u) === 'enciclopedia'), 'fuentes: enciclopedias, universidades (.edu, .ac.uk, las españolas) y centros de estudio → enciclopedia');
ok(['https://www.boe.es/x', 'https://www.tribunalconstitucional.es/x', 'https://cepc.gob.es/x', 'https://curia.europa.eu/x', 'https://www.who.int/x', 'https://www.museodelprado.es/x', 'https://prado.museum/x', 'https://www.congress.gov/x', 'https://www.visitlisboa.com/x'].every(u => clase(u) === 'oficial'), 'fuentes: boletines, tribunales, organismos (.gob, .gov, .int, europa.eu), museos y turismo oficial → oficial');
ok(['https://elpais.com/x', 'https://cincodias.elpais.com/x', 'https://www.bbc.com/mundo/x', 'https://www.dw.com/es/x', 'https://www.efe.com/x'].every(u => clase(u) === 'prensa') && ['https://legadonazari.blogspot.com/x', 'https://www.lisbon-trip.com/x', 'https://www.raisin.com/x', 'https://www.academia.edu.blog.com/x'].every(u => clase(u) === 'otros') && clase('no es url') === '', 'fuentes: prensa de referencia (con subdominios) y el resto → otros; lo que no es una url, sin clase');
A.FUENTES.prensa.push('diariodeprueba.es'); const ampliada = clase('https://www.diariodeprueba.es/x') === 'prensa'; A.FUENTES.prensa.pop();
ok(ampliada && clase('https://www.diariodeprueba.es/x') === 'otros', 'fuentes: la lista se amplía en caliente (A.FUENTES.prensa.push)');
const tres = { fuente: 'https://legadonazari.blogspot.com/a', fuentes: ['https://legadonazari.blogspot.com/a', 'https://elpais.com/b', 'https://www.boe.es/c', 'https://es.wikipedia.org/wiki/d'] };
ok(A.fuentesDe(tres, 'hecho').join() === 'https://www.boe.es/c,https://elpais.com/b,https://es.wikipedia.org/wiki/d,https://legadonazari.blogspot.com/a' && A.fuentesDe(tres, 'sentencia')[0] === 'https://www.boe.es/c' && A.fuentesDe(tres, 'noticia')[1] === 'https://elpais.com/b', 'fuentes: de la mejor a la peor según lo que es (en un hecho, la enciclopedia; en una sentencia, el BOE; en una noticia, organismo y prensa)');
const fz = A.normaliza({ tipo: 'hecho', centro: { n: 'La toma de Granada', fuente: 'https://exploregranada.org/a', fuentes: ['https://es.wikipedia.org/wiki/Guerra_de_Granada'] }, ideas: [
  { id: 'blogcifra', papel: 'explica', n: 'Unos 50.000 soldados castellanos', d: 'El ejército de Fernando en Santa Fe.', fuente: 'https://legadonazari.blogspot.com/x', estado: 'comprobado' },
  { id: 'blogsin', papel: 'contexto', n: 'Boabdil, el último emir', d: 'Entregó las llaves a los Reyes Católicos.', fuente: 'https://legadonazari.blogspot.com/y', estado: 'comprobado' },
  { id: 'varias', papel: 'despues', n: 'Las Capitulaciones', d: 'Firmadas en Santa Fe.', fuente: 'https://hispanatolia.com/z', fuentes: ['https://www.cervantesvirtual.com/z'] },
  { id: 'citamala', papel: 'voces', n: 'Lo que dijo', d: 'Una frase.', quien: 'Hernando de Baeza', cita: { texto: 'Algo literal', fuente: 'https://www.britannica.com/x' } }] }, { hoy: HOY });
const iz = id => fz.ideas.find(i => i.id === id);
ok(fz.centro.fuente === 'https://es.wikipedia.org/wiki/Guerra_de_Granada' && fz.centro.fuentes.length === 2 && fz.centro.clase_fuente === 'divulgacion' && fz.centro.debil, 'normaliza: el centro se apoya en la mejor de sus fuentes y guarda las demás (con solo Wikipedia y un blog, queda débil)');
ok(iz('blogcifra').debil && iz('blogcifra').estado === 'sin confirmar' && iz('blogcifra').rebaja === 'blog' && iz('blogsin').debil && iz('blogsin').estado === 'comprobado', 'normaliza: solo blogs → débil; si además da una cifra, «sin confirmar»');
ok(iz('varias').fuente === 'https://www.cervantesvirtual.com/z' && !iz('varias').debil && !iz('citamala').fuente && !iz('citamala').cita, 'normaliza: la mejor fuente manda; la de una cita sin autor no cuenta');
ok(fz.verificacion.clases.enciclopedia === 1 && fz.verificacion.clases.divulgacion === 1 && fz.verificacion.clases.otros === 2 && fz.verificacion.clases.debiles === 3 && fz.verificacion.clases.sin === 1 && fz.verificacion.avisos.some(a => /solo un blog/.test(a)), 'normaliza: recuento de clases en la verificación y aviso de cifras con solo un blog');
ok(leeCaso('sentencia').ideas.filter(i => i.fuente).every(i => i.clase_fuente === 'oficial' || i.clase_fuente === 'enciclopedia' || i.clase_fuente === 'prensa') && leeCaso('noticia').ideas.find(i => i.id === 'raisin').debil, 'simuladas: la sentencia, sin débiles; en la noticia, la previsión de Raisin queda débil');
ok(/FUENTES \(quien lo usa estudia/.test(p) && /es\.wikipedia\.org/.test(p) && /"fuentes":\["url","url"\]/.test(p) && /"fuentes":\["url","url"\]/.test(p), `prompt: pide fuentes de referencia y «fuentes» si hay varias`);
const cfi = A.cuerpo('¿Qué dijo el Constitucional sobre la amnistía?', { fiables: true, hoy: HOY });
ok(!c1.tools[0].allowed_domains && cfi.tools[0].allowed_domains.length === 150 && cfi.tools[0].allowed_domains.slice(0, 3).join() === 'boe.es,britannica.com,elpais.com' && !cfi.tools[0].allowed_domains.includes('wikipedia.org') && cfi.tools[0].allowed_domains.includes('tribunalconstitucional.es'), 'cuerpo: búsqueda en dominios fiables solo si se pide (o.fiables), 150 como mucho, por turnos y en el orden del tipo');
const dos = A.normaliza({ tipo: 'noticia', centro: { n: 'x' }, ideas: [{ id: 'a', papel: 'explica', n: 'El 3,314 % de noviembre', d: 'La media.', fuente: 'https://www.bde.es/a', fuentes: ['https://www.expansion.com/b'] }] }, { hoy: HOY });
await A.compruebaFuentes(dos, { lee: async u => ({ texto: u.includes('bde') ? 'Sin la cifra. '.repeat(30) : 'El euríbor cerró en el 3,314 %. '.repeat(10) }) });
ok(dos.ideas[0].cifra_en_fuente === true && dos.ideas[0].fuente === 'https://www.bde.es/a' && dos.ideas[0].fuente_cifra === 'https://www.expansion.com/b' && dos.verificacion.fuentes.leidas === 2, 'compruebaFuentes: con varias fuentes, prueba la siguiente hasta dar con la cifra');
const WIKI = { url: 'https://dialnet.unirioja.es/descarga/articulo/guerra-de-granada.pdf', titulo: 'Guerra de Granada', texto: 'La guerra de Granada enfrentó a la Corona de Castilla y al reino nazarí. '.repeat(4) + 'En el asedio final, los castellanos reunieron unos 50 000 soldados en el campamento de Santa Fe, que Fernando mandó levantar en 1491. ' + 'Boabdil entregó la ciudad el 2 de enero de 1492 a los Reyes Católicos. '.repeat(2) };
const consultas = [];
await A.refuerzaFuentes(fz, { referencia: async q => { consultas.push(q); return /Granada|soldados|Boabdil/i.test(q) ? [WIKI] : [{ url: 'https://es.wikipedia.org/wiki/Otra', titulo: 'Otra', texto: 'Nada que ver. '.repeat(40) }]; } });
ok(iz('blogcifra').fuente === WIKI.url && iz('blogcifra').cifra_en_fuente === true && iz('blogcifra').estado === 'comprobado' && !iz('blogcifra').debil && iz('blogcifra').fuentes.length === 2 && iz('blogcifra').refuerzo.por === 'cifra', 'refuerzaFuentes: la cifra del blog, hallada en la enciclopedia: pasa a ser su fuente y vuelve a «comprobado»');
ok(iz('blogsin').lectura.url === WIKI.url && iz('blogsin').debil && !iz('blogsin').refuerzo && fz.verificacion.refuerzo.lecturas >= 1 && fz.verificacion.clases.debiles === 2 && consultas.length <= 8, `refuerzaFuentes: sin cifra, el artículo que se le parece queda como lectura, no como prueba (${consultas.length} consultas)`);
const fz2 = A.normaliza({ tipo: 'hecho', centro: { n: 'La toma de Granada' }, ideas: [{ id: 'b', papel: 'contexto', n: 'Boabdil, el último emir', d: 'Entregó las llaves a los Reyes Católicos.', fuente: 'https://legadonazari.blogspot.com/y' }] }, { hoy: HOY });
await A.refuerzaFuentes(fz2, { anclas: 'fuente', referencia: async () => [WIKI] });
ok(fz2.ideas[0].fuente === WIKI.url && fz2.ideas[0].refuerzo.por === 'anclas' && !fz2.ideas[0].debil, 'refuerzaFuentes: con o.anclas = «fuente», el parecido sí pasa a ser su fuente');
const soloWiki = A.normaliza({ tipo: 'hecho', centro: { n: 'La toma de Granada' }, ideas: [{ id: 'w', papel: 'explica', n: 'Unos 50.000 soldados castellanos', d: 'En Santa Fe con Fernando.', fuente: 'https://legadonazari.blogspot.com/x', estado: 'comprobado' }] }, { hoy: HOY });
await A.refuerzaFuentes(soloWiki, { referencia: async () => [Object.assign({}, WIKI, { url: 'https://es.wikipedia.org/wiki/Guerra_de_Granada' })] });
ok(soloWiki.ideas[0].estado === 'sin confirmar' && soloWiki.ideas[0].debil && soloWiki.ideas[0].lectura && !soloWiki.ideas[0].refuerzo, 'refuerzaFuentes: Wikipedia orienta pero no prueba: la cifra sigue «sin confirmar» y el artículo queda como lectura');
const falsa = A.normaliza({ tipo: 'hecho', centro: { n: 'x' }, ideas: [{ id: 'f', papel: 'explica', n: 'Unos 90.000 soldados castellanos', d: 'En Santa Fe con Fernando.', fuente: 'https://legadonazari.blogspot.com/x', estado: 'comprobado' }] }, { hoy: HOY });
await A.refuerzaFuentes(falsa, { referencia: async () => [WIKI] });
ok(falsa.ideas[0].debil && falsa.ideas[0].estado === 'sin confirmar' && !falsa.ideas[0].refuerzo, 'refuerzaFuentes: si la referencia no trae la misma cifra, no se añade nada');
const lejos = A.normaliza({ tipo: 'geopolitica', titulo: 'Por qué importa Taiwán', centro: { n: 'Taiwán' }, ideas: [{ id: 'bloqueo', papel: 'explica', n: 'Bloqueo naval: la isla no aguantaría meses', d: 'Si China impone un bloqueo aéreo y naval sobre Taiwán, la isla agotaría su energía.', fuente: 'https://www.diario-red.com/x' }] }, { hoy: HOY });
await A.refuerzaFuentes(lejos, { referencia: async () => [{ url: 'https://es.wikipedia.org/wiki/Banco_de_Taiw%C3%A1n', titulo: 'Banco de Taiwán', texto: 'El Banco de Taiwán es un banco estatal fundado en 1946. China y Taiwán mantienen relaciones comerciales. '.repeat(5) }, { url: 'https://es.wikipedia.org/wiki/Amerika', titulo: 'Amerika (miniserie)', texto: 'Una miniserie sobre un bloqueo naval de China a Taiwán que agotaría su energía en meses. '.repeat(6) }] });
ok(lejos.ideas[0].debil && !lejos.ideas[0].refuerzo && !A.aTema('Amerika (miniserie)', 'Bloqueo naval sobre Taiwán', 'Por qué importa Taiwán') && !A.aTema('Relaciones internacionales de China', 'El estrecho conecta con el mar de China', 'Taiwán y China') && A.aTema('Las meninas', 'El espejo del fondo', 'Las Meninas') && A.aTema('Johan Cruyff', 'El Dream Team de Cruyff', 'El Barça de Guardiola'), 'refuerzaFuentes: ni un artículo que solo comparte el país ni uno cuyo título no tiene que ver sostienen la idea');
const sinRef = await A.refuerzaFuentes(A.normaliza({ tipo: 'hecho', centro: { n: 'x' }, ideas: [] }, { hoy: HOY }), {});
ok(sinRef.verificacion.refuerzo.consultas === 0, 'refuerzaFuentes: sin o.referencia no hace nada');
const pedidas = [];
const wf = A.wikipedia({ cabeceras: { 'User-Agent': 'prueba' }, fetch: async (u, op) => { pedidas.push([u, op]); return { ok: true, json: async () => /list=search/.test(u) ? { query: { search: [{ title: 'Guerra de Granada' }] } } : { query: { pages: [{ title: 'Guerra de Granada', extract: 'Texto del artículo' }] } } }; } });
const wr = await wf('toma de Granada'); await wf('toma de Granada');
ok(wr[0].url === 'https://es.wikipedia.org/wiki/Guerra_de_Granada' && wr[0].texto === 'Texto del artículo' && /origin=\*/.test(pedidas[0][0]) && pedidas[0][1].headers['User-Agent'] === 'prueba' && pedidas.length === 3, 'wikipedia: busca, trae el texto del artículo y no repite los artículos ya leídos');
const capaF = A.aCapa(fz);
ok(capaF.elementos.find(e => e.id === 'varias').clase_fuente === 'enciclopedia' && capaF.elementos.find(e => e.id === 'varias').fuentes.length === 2, 'aCapa: la clase de la fuente y todas las fuentes pasan a la capa');


// ---------- 06-12: el centro según el tipo, los ejes de las posturas y el tamaño del prompt ----------
const RAIZ = new URL('../../', import.meta.url).pathname;
const grabado = f => fs.readFileSync(RAIZ + 'herramientas/articular/grabados/' + f, 'utf8');
// el tamaño: la app solo añade los hilos (unos 2 500 caracteres) si el prompt y el anexo caben en 15 500
ok(p.length < 9000, `prompt: menos de 9 000 caracteres (${p.length})`);
const pMax = A.prompt({ texto: 'x'.repeat(1500), url: 'https://www.elpais.com/x', leido: { sitio: 'El País', titulo: 't'.repeat(200), desc: 'd'.repeat(300), texto: 'c'.repeat(2500) } }, { perfil, hoy: HOY });
ok(p2.length + 2500 < 15500 && pMax.length + 2500 < 15500, `prompt: con un esquema previo (${p2.length}) o un enlace largo (${pMax.length}), caben los hilos`);
ok(/EL CENTRO según lo que es/.test(p) && /nunca "comprobado"/.test(p) && /"ejes":\{"x":\["polo -","polo \+"\]/.test(p) && /"eje":\[x,y\]/.test(p), 'prompt: el centro según lo que es y los ejes de la constelación');
// el centro: lo garantiza el código
const cogito = A.lee(grabado('filosofica-1-esquema.txt'), { hoy: HOY, entrada: 'Pienso, luego existo' });
ok(cogito.centro.forma === 'posturas' && cogito.centro.estado === 'discutido' && cogito.centro.sabe && cogito.verificacion.avisos.some(a => /sin el sello «comprobado»/.test(a)), 'grabado: el cogito (la IA dijo «comprobado») queda como posturas, «se discute»');
const cielo = A.lee(grabado('imprevisto-1-esquema.txt'), { hoy: HOY, entrada: '¿Por qué el cielo es azul?' });
ok(cielo.centro.forma === 'sabe' && cielo.centro.estado === '' && /dispers|Rayleigh/i.test(cielo.centro.sabe) && cielo.centro.nosabe, 'grabado: el cielo azul, sin sello: su centro es el mecanismo (lo que se sabe y lo que no)');
const hechosG = ['hecho-1', 'hecho-3', 'noticia-1', 'sentencia-1'].map(f => A.lee(grabado(f + '-esquema.txt'), { hoy: HOY }));
ok(hechosG.every(es => es.centro.forma === 'hecho' && ['comprobado', 'no es así', 'discutido', 'a medias', 'sin confirmar'].includes(es.centro.estado) && (es.centro.estado !== 'comprobado' || es.centro.fuente)), `grabado: hecho, noticia y sentencia llevan su sello con su fuente (${hechosG.map(es => es.centro.estado).join(', ')})`);
const PREG = new Set(['filosofica', 'ia', 'geopolitica']);
const filas = ['haiku', 'haiku-1', 'haiku-v2', 'sonnet'].flatMap(v => JSON.parse(fs.readFileSync(RAIZ + `docs/banco/articular-2026-12-06-${v}.json`, 'utf8')).filas).filter(f => f.texto);
const banco = filas.map(f => ({ f, es: A.lee(f.texto, { hoy: HOY, entrada: f.entrada }) }));
const malos = banco.filter(({ f, es }) => (PREG.has(es.tipo) || /^¿/.test(f.entrada)) && !['noticia', 'hecho', 'sentencia'].includes(es.tipo) && ['comprobado', 'no es así'].includes(es.centro.estado));
ok(banco.length >= 15 && !malos.length, `grabado: ninguna de las ${banco.filter(({ es }) => es.centro.forma !== 'hecho').length} preguntas del banco (${banco.length} respuestas) sale «es así» (${malos.map(m => m.f.entrada).join('; ') || 'ninguna'})`);
ok(banco.filter(({ es }) => ['noticia', 'hecho', 'sentencia'].includes(es.tipo)).every(({ es }) => es.centro.forma === 'hecho' && es.centro.estado), 'grabado: los hechos del banco conservan su sello');
const meninas = banco.find(({ f }) => f.entrada === 'Las Meninas');
ok(!meninas || (meninas.es.centro.forma === 'sabe' && meninas.es.centro.estado === ''), 'grabado: un cuadro (tema suelto, «otro») es lo que se sabe y lo que no, sin sello');
const bulo = A.normaliza({ tipo: 'otro', centro: { n: 'Los vikingos no llevaban cuernos', sabe: 'Ningún casco hallado los tiene.', estado: 'no es así', fuente: 'https://es.wikipedia.org/wiki/Vikingo' }, ideas: [] }, { hoy: HOY, entrada: 'Los vikingos llevaban cascos con cuernos' });
const sinF = A.normaliza({ tipo: 'hecho', centro: { n: 'Granada se rinde en 1492', estado: 'comprobado' }, ideas: [] }, { hoy: HOY });
ok(bulo.centro.forma === 'hecho' && bulo.centro.estado === 'no es así' && sinF.centro.estado === 'sin confirmar', 'centro: un bulo comprobado es un hecho («no es así»); un hecho «comprobado» sin fuente queda «sin confirmar»');
const ia0 = A.normaliza({ tipo: 'ia', centro: { n: '¿Nos quitará el trabajo la IA?', estado: 'comprobado' }, ideas: [{ id: 'm', papel: 'medido', n: 'Lo medido', d: 'Un estudio mide la exposición.', fuente: 'https://www.oecd.org/x' }], reflexiona: { nosabe: [{ q: 'Cuánto empleo nuevo crea' }] } }, { hoy: HOY });
ok(ia0.centro.estado === 'discutido' && ia0.centro.sabe === 'Un estudio mide la exposición.' && ia0.centro.nosabe === 'Cuánto empleo nuevo crea', 'centro: una pregunta sin «sabe» ni «nosabe» los toma de sus ideas y de lo que no se sabe');
// los ejes de las posturas (16g-ESQUEMA.md, API v2)
const crudo = A.jsonTolerante(grabado('filosofica-1-esquema.txt'));
const EJ = { x: ['La razón basta sola', 'Hace falta algo más que la razón'], y: ['El yo es una cosa', 'El yo es solo actividad'] };
const conEjes = (ejes, sitios, mas) => A.normaliza(Object.assign({}, crudo, { ejes, ideas: crudo.ideas.map(i => sitios[i.id] ? Object.assign({}, i, { eje: sitios[i.id] }) : i) }, mas || {}), { hoy: HOY, entrada: 'Pienso, luego existo' });
const SITIOS = { cogito: [-0.7, 0.4], gassendi: [0.6, -0.5], silogismo: [0.5, 0.6], dios: ['0.8', '-0.2'] };
const e1 = conEjes(EJ, SITIOS), cp = A.aCapa(e1, 'Pienso, luego existo');
ok(e1.ejes && e1.ejes.x[1] === 'Hace falta algo más que la razón' && idea(e1, 'cogito').eje.join() === '-0.7,0.4' && idea(e1, 'dios').eje.join() === '0.8,-0.2' && !idea(e1, 'duda').eje, 'ejes: válidos, se quedan (y un número en texto se lee)');
ok(cp.ejes === e1.ejes && cp.elementos.find(x => x.id === 'gassendi').eje.join() === '0.6,-0.5' && cp.elementos[0].forma === 'posturas', 'ejes: la capa los lleva (ejes y eje) y el centro dice su forma');
const quitados = (es, re) => !es.ejes && !es.ideas.some(i => i.eje) && es.verificacion.avisos.some(a => re.test(a));
ok(quitados(conEjes({ x: EJ.x }, SITIOS), /dos polos/), 'ejes: sin el eje y, fuera todos (los calcula el visor)');
ok(quitados(conEjes({ x: EJ.x, y: ['Lo mismo', 'lo mismo'] }, SITIOS), /dos polos/) && quitados(conEjes({ x: EJ.x, y: EJ.x }, SITIOS), /iguales/), 'ejes: polos repetidos o dos ejes iguales, fuera');
ok(quitados(conEjes(EJ, { cogito: [40, 80], gassendi: [-60, 20], silogismo: [0.2, 0.3] }), /menos de dos/), 'ejes: posiciones fuera de -1…1 (en otra escala), fuera');
ok(quitados(conEjes(EJ, { cogito: [0.1, 0.1], gassendi: [0.2, 0.15], silogismo: [0.15, 0.2] }), /mismo sitio/), 'ejes: todas las posturas amontonadas, fuera');
ok(quitados(conEjes(EJ, { cogito: [0.5, 0.5], gassendi: [0.55, 0.45], silogismo: [-0.8, -0.6] }), /se contradicen/), 'ejes: dos posturas que se contradicen en el mismo sitio, fuera');
ok(quitados(conEjes(undefined, SITIOS), /dos polos/), 'ejes: posiciones sin ejes, fuera');
const enEsc = conEjes(undefined, SITIOS, { escenario: Object.assign({}, crudo.escenario, { ejes: EJ }) });
ok(enEsc.ejes && enEsc.ejes.y[0] === 'El yo es una cosa', 'ejes: también se aceptan dentro de «escenario»');
const hj = A.jsonTolerante(grabado('hecho-1-esquema.txt'));
const hEj = A.normaliza(Object.assign({}, hj, { ejes: EJ, ideas: hj.ideas.map((i, k) => Object.assign({}, i, { eje: [k % 2 ? 0.8 : -0.8, k % 3 ? 0.5 : -0.5] })) }), { hoy: HOY });
ok(!hEj.escenario.viable.constelacion && quitados(hEj, /sin posturas/), `ejes: en un esquema sin posturas que los pidan, fuera (${hEj.escenario.principal})`);
ok(!A.lee(grabado('filosofica-1-esquema.txt'), { hoy: HOY }).ejes && !A.lee(grabado('filosofica-1-esquema.txt'), { hoy: HOY }).verificacion.avisos.some(a => /ejes/.test(a)), 'ejes: si la IA no los da, ni ejes ni aviso');

// datos para los gráficos animados (08-12-2026): solo con fuente buena y números de verdad; pasan a la capa de mesa/v2
{ const r = JSON.parse(JSON.stringify(CASOS[0].r)); r.datos = [
    { t: 'Población de Granada', u: 'habitantes', serie: [['1480', 50000], ['1500', '35.000'.replace('.', '')], ['1530', 40000]], fuente: 'https://www.ine.es/x' },
    { t: 'Solo en Wikipedia', serie: [['a', 1], ['b', 2]], fuente: 'https://es.wikipedia.org/wiki/X' },
    { t: 'Sin fuente', serie: [['a', 1], ['b', 2]] },
    { t: 'Sin números', serie: [['a', 'mucho'], ['b', 'poco']], fuente: 'https://www.ine.es/y' }];
  const e = A.lee('<json>' + JSON.stringify(r) + '</json>', { hoy: '2026-12-05' }), c = A.aCapa ? A.aCapa(e, 'x') : null;
  ok(e.datos && e.datos.length === 1 && e.datos[0].serie.length === 3 && e.datos[0].serie[1][1] === 35000 && e.verificacion.avisos.some(a => /Wikipedia: fuera/.test(a)) && e.verificacion.avisos.some(a => /no tenía fuente/.test(a)), `datos: solo el gráfico con fuente oficial y números (${(e.datos || []).length}); Wikipedia y sin fuente, fuera`);
  ok(!c || (c.datos && c.datos[0].t === 'Población de Granada'), 'datos: pasan a la capa que pinta mesa/v2'); }
// lo que trajo la IA real con Granada (08-12-2026): años como si fueran cifras y una fila de «total»
{ const r = JSON.parse(JSON.stringify(CASOS[0].r)); r.datos = [
    { t: 'Fases de la Reconquista', u: 'años', serie: [['Invasión', 711], ['Reino nazarí', 1238], ['Guerra de Granada', 1482], ['Fin', 1492], ['Duración total (711-1492)', 781]], fuente: 'https://www.ine.es/z' },
    { t: 'Moriscos por zona', u: 'personas', serie: [['Albaicín', 900], ['Alpujarras', 1500], ['Total', 2400]], fuente: 'https://www.ugr.es/m' }];
  const e = A.lee('<json>' + JSON.stringify(r) + '</json>', { hoy: '2026-12-05' });
  ok(e.datos && e.datos.length === 1 && e.datos[0].serie.length === 2 && e.verificacion.avisos.some(a => /fechas, no cifras/.test(a)) && e.verificacion.avisos.some(a => /quitado el total/.test(a)), `datos: fuera las fechas disfrazadas de cifras y la fila de total (${JSON.stringify(e.datos)})`); }

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien.');
process.exit(fallos ? 1 : 0);
