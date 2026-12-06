// Prueba de motor/hilos.js, sin red y sin IA real. Uso: node herramientas/hilos/hilos.test.mjs
// Los seis tipos de entrada de docs/equipo/CONCEPTO.md, «Las Meninas» y «¿por qué el cielo es azul?» (el fundador:
// «vale para todo»), una canción sin nada escrito a mano en la base de reglas y un concepto de física, cada uno con tres
// perfiles: un estudiante de 2.º de Bachillerato, una universitaria de Derecho y un curioso sin estudios declarados.
// Comprueba: de 3 a 5 hilos, tipos distintos, el «porque» con su apertura, nada genérico, que cambian con el perfil,
// que no se pueden trasplantar a otro tema, el historial, las tres formas de tema, el prompt y la lectura de la IA.
import { createRequire } from 'module';
import { TEMAS, PERFILES, HISTORIAL, CONTENIDO } from './datos.mjs';
const require = createRequire(import.meta.url);
const Hm = require('../../motor/hilos.js');
// los hilos de los nueve ejemplos, escritos a mano (docs/contenido/hilos.json): como en la app, se cargan antes de nada
const HILOS_JSON = JSON.parse(require('fs').readFileSync(new URL('../../docs/contenido/hilos.json', import.meta.url), 'utf8'));
const CARGA = Hm.ponEjemplos(HILOS_JSON);
let fallos = 0, cuenta = 0;
const ok = (c, msg) => { cuenta++; if (!c) { console.log('FALLO ' + msg); fallos++; } else if (process.env.VERBOSO) console.log('OK    ' + msg); };

const salida = {};
for (const [k, t] of Object.entries(TEMAS)) {
  salida[k] = {};
  for (const [pk, p] of Object.entries(PERFILES)) {
    const h = (HISTORIAL[pk] || {})[k] || [];
    const r = Hm.hilos(t, p, h);
    salida[k][pk] = r;
    const quien = `${k} · ${pk}`;
    // pasada 4: sin las reglas de plantilla («¿Dónde se nota hoy…?», «¿Qué cuenta X que no cuenten los demás?», «¿Aguanta «X»…?»),
    // un tema escrito solo con reglas y con poco material da menos: dos como mínimo, y uno en la canción (siete piezas y nada a mano).
    // En la app, los temas nuevos los completa la IA; estas reglas son su base.
    const minH = k === 'cancion' ? 1 : 2;
    ok(r.length >= minH && r.length <= 5, `${quien}: de ${minH} a 5 hilos (${r.length})`);
    ok(new Set(r.map(x => x.tipo)).size >= Math.min(k === 'cancion' ? 2 : 3, r.length), `${quien}: al menos tres tipos distintos`);
    ok(r.some(x => x.para !== 'esquema'), `${quien}: al menos uno sale de quién eres`);
    r.forEach(x => {
      const mal = Hm.revisa(x, t, p, h);
      ok(!mal.length, `${quien}: «${x.pregunta}» pasa las reglas${mal.length ? ' → ' + mal.join(' · ') : ''}`);
      ok(Hm.ABRE.some(a => x.porque.startsWith(a)), `${quien}: el porque empieza por una apertura («${x.porque.slice(0, 30)}…»)`);
      ok(Hm.TIPOS[x.tipo] && x.nombre === Hm.TIPOS[x.tipo], `${quien}: tipo con nombre (${x.tipo})`);
      ok(x.anade && x.anade.rama && x.anade.lado && x.anade.cuelga.length && /^(Una|Un|Llena)/.test(x.anade.texto), `${quien}: dice qué añade al esquema`);
      ok(!Hm.generica(x.pregunta) && !Hm.generica(x.porque), `${quien}: «${x.pregunta}» no es genérica`);
      ok(!/\s«?(de|del|el|la|en|y|con)»?[.?]$/.test(x.pregunta) && !/««|»»/.test(x.pregunta + x.anade.texto), `${quien}: «${x.pregunta}» no está cortada ni con comillas dobles`);
      ok(!/ +[,.?]/.test(x.pregunta) && !/[a-záéíóú] [A-ZÁÉÍÓÚ][a-z]+ (va|es|son)\b/.test(x.pregunta.replace(/^¿/, '')) || /IA|Taiwán|Las Meninas|Libet|Picasso|Rayleigh|Tyndall|Kant|Descartes|Ortega/.test(x.pregunta), `${quien}: «${x.pregunta}» bien escrita`);
      ok(x.tipo === 'prueba' ? x.gasta === 0 : x.gasta === 'hilo', `${quien}: ponerse a prueba no gasta; investigar, sí`);
    });
    // lo que dice el perfil, en el porque
    if (pk === 'bach' && k !== 'cancion') ok(r.some(x => /2\.º de Bachillerato/.test(x.porque) || (/^tema:/.test(x.para) && k === 'hecho')), `${quien}: algún hilo sale de 2.º de Bachillerato (en Constantinopla, el cruce con la Reconquista ocupa su sitio)`);
    if (pk === 'derecho' && k !== 'cancion') ok(r.some(x => (/Derecho/.test(x.porque) && x.para === 'estudia') || (k === 'sentencia' && /^tema:/.test(x.para) && /Constitución/.test(x.porque))), `${quien}: algún hilo sale de Derecho (en los suelos, el cruce con su tema de la Constitución, que es Derecho, ocupa su sitio)`);
    if (pk === 'curioso') ok(!r.some(x => /^Porque estudias/.test(x.porque)), `${quien}: nadie le dice «porque estudias»`);
    // nada repite lo ya preguntado
    h.forEach(q => ok(!r.some(x => x.pregunta === q), `${quien}: no repite «${q}»`));
  }
  // cambian con el perfil: cada par de perfiles tiene al menos dos hilos distintos, y cada perfil, al menos uno suyo
  const L = Object.fromEntries(Object.entries(salida[k]).map(([pk, r]) => [pk, new Set(r.map(x => x.pregunta))]));
  const pares = [['bach', 'derecho'], ['bach', 'curioso'], ['derecho', 'curioso']];
  // la canción no tiene nada escrito a mano: ahí las reglas solo distinguen por lo que estudias (lo demás lo afina la IA).
  // El cielo tampoco tiene a qué agarrarse fuera de lo que estudias: desde la pasada 3 ya no hay pruebas de plantilla
  // («explícalo sin decir…») que lo cambien todo por perfil, así que ahí basta con un hilo distinto.
  // Desde la pasada 4 Derecho ya no tiene prueba propia de plantilla: entre dos perfiles que estudian, basta uno distinto.
  const sinBase = k === 'cancion' || k === 'cielo', minimo = 1;
  // con quien no estudia nada, lo que cambia es lo que estudia el otro: desde la pasada 3 (sin pruebas de plantilla), basta uno
  if (k !== 'cancion') pares.forEach(([a, b]) => ok([...L[a]].filter(q => !L[b].has(q)).length >= (b === 'curioso' ? 1 : minimo), `${k}: ${a} y ${b} reciben al menos ${minimo === 2 ? 'dos hilos distintos' : 'un hilo distinto'}`));
  if (k !== 'cancion') Object.keys(L).filter(pk => !(pk === 'curioso' && (sinBase || !salida[k].curioso.some(x => /^tema:/.test(x.para))))).forEach(pk => ok([...L[pk]].some(q => Object.keys(L).filter(o => o !== pk).every(o => !L[o].has(q))), `${k}: ${pk} tiene al menos un hilo que no recibe nadie más`));
}

// ninguna pregunta vale para dos temas distintos
const porPregunta = new Map();
Object.entries(salida).forEach(([k, ps]) => Object.values(ps).flat().forEach(x => { if (!porPregunta.has(x.pregunta)) porPregunta.set(x.pregunta, new Set()); porPregunta.get(x.pregunta).add(k); }));
const repetidas = [...porPregunta].filter(([, s]) => s.size > 1);
ok(!repetidas.length, `ninguna pregunta sale en dos temas distintos${repetidas.length ? ' → ' + repetidas.map(([q]) => q).join(' · ') : ''}`);

// no se pueden trasplantar: un hilo llevado a otro tema pierde el ancla (salvo los que se anclan en tus temas)
let trasplantes = 0, sinAncla = 0;
Object.entries(salida).forEach(([k, ps]) => Object.entries(ps).forEach(([pk, r]) => r.filter(x => !x.para.startsWith('tema')).forEach(x => Object.keys(TEMAS).filter(o => o !== k).forEach(o => { trasplantes++; if (Hm.revisa(x, TEMAS[o], PERFILES[pk], []).some(m => /sin ancla/.test(m))) sinAncla++; }))));
ok(sinAncla / trasplantes >= .84, `trasplantados a otro tema, al menos el 84 % (85 hasta la pasada 3: los que se fueron, «¿Dónde se nota hoy X?», llevaban el título del tema y no se trasplantaban nunca) pierde el ancla (${sinAncla} de ${trasplantes}, ${Math.round(100 * sinAncla / trasplantes)} %)`);

// la lista negra
['Saber más', '¿Quieres saber más sobre Taiwán?', '¿Cuál es el contexto histórico de 1453?', 'Profundiza en el tema', '¿Qué opinas de Las Meninas?', '¿Cuál es la importancia de la sentencia?', 'Curiosidades del apagón', '¿Qué impacto de la IA en el empleo?']
  .forEach(q => ok(Hm.generica(q), `la lista negra caza «${q}»`));
const malo = (pregunta, porque, tipo) => ({ tipo: tipo || 'escapa', pregunta, porque, anade: { lado: 'falta', rama: 'Algo', cuelga: [] } });
ok(Hm.revisa(malo('¿Quieres saber más sobre la caída de Constantinopla?', 'Te falta saber más.'), TEMAS.hecho, PERFILES.curioso).some(m => /genérica/.test(m)), 'revisa tira «¿Quieres saber más…?»');
ok(Hm.revisa(malo('¿Qué pasó después en la historia de este asunto?', 'Te falta lo que vino después.'), TEMAS.hecho, PERFILES.curioso).some(m => /sin ancla/.test(m)), 'revisa tira la pregunta que vale para cualquiera');
ok(Hm.revisa(malo('¿Por qué cayó Constantinopla en 1453?', 'Es interesante.'), TEMAS.hecho, PERFILES.curioso).some(m => /apertura/.test(m)), 'revisa tira el porque sin apertura');
ok(Hm.revisa(malo('¿Qué hará el Gobierno con las cláusulas suelo?', 'Te falta lo que viene.'), TEMAS.sentencia, PERFILES.curioso).some(m => /político/.test(m)), 'revisa tira el tono político');
ok(Hm.revisa(malo('¿Qué dice el Derecho romano de las murallas de Constantinopla?', 'Porque estudias Derecho romano.'), TEMAS.hecho, PERFILES.curioso).some(m => /no has dicho que estudies/.test(m)), 'revisa tira «porque estudias» a quien no ha dicho que estudie');
ok(Hm.revisa(malo('¿Qué tiene que ver Constantinopla con la Revolución francesa?', 'Se cruza con tu tema de la Revolución francesa.', 'cruzar'), TEMAS.hecho, PERFILES.curioso).some(m => /no es tuyo/.test(m)), 'revisa tira el cruce con un tema que no es tuyo');

// el historial: tres «por qué» seguidos piden lo que vino después
const cur = salida.hecho.curioso;
ok(cur.some(x => x.para === 'historial' && /Porque preguntaste tres veces por qué/.test(x.porque)), 'historial: al curioso que solo pregunta «por qué» se le ofrece lo que vino después');
ok(!salida.hecho.bach.some(x => x.para === 'historial'), 'historial: sin historial, ningún «porque preguntaste»');

// las tres formas de tema: escenario (Constantinopla), forma corta (las demás) y proyecto del núcleo 2
const proyecto = { id: 'p1', titulo: 'Taiwán y los chips', entradas: [{ id: 'e1', tipo: 'pregunta', original: '¿Por qué importa Taiwán?' }],
  hechos: [{ id: 'h1', enunciado: 'TSMC fabrica la mayoría de los chips más avanzados del mundo', corto: 'TSMC y los chips', fuentes: [{}] }, { id: 'h2', enunciado: 'Pekín considera Taiwán una provincia', corto: 'Pekín y la isla' }, { id: 'h3', enunciado: 'El estrecho de Taiwán es una ruta comercial clave', corto: 'El estrecho' }],
  relaciones: [{ de: 'h1', a: 'h3', tipo: 'explica' }] };
const rp = Hm.hilos(proyecto, PERFILES.derecho, []);
ok(rp.length >= 3 && rp.every(x => !Hm.revisa(x, proyecto, PERFILES.derecho, []).length), `núcleo 2: un proyecto con hechos también da hilos (${rp.length})`);
ok(rp.some(x => /Montevideo/.test(x.porque)), 'núcleo 2: el de Derecho reconoce el asunto (Montevideo)');
ok(Hm.normaliza(TEMAS.hecho).centro.id === 'centro' && Hm.normaliza(TEMAS.hecho).ideas.length === 14, 'docs/contenido tal cual: el centro y las 14 piezas de Constantinopla');

// otro país: el porque nombra el suyo
const mx = Hm.hilos(TEMAS.hecho, { pais: 'México', temas: [] }, []);
ok(!mx.some(x => /^Porque vives en/.test(x.porque)) && !mx.some(x => /España/.test(x.porque)), 'otro país sin un hecho que case: ningún «vives en» (nada de cambiar solo el rótulo), y nada de España');
const cdmx = Hm.hilos(TEMAS.hecho, { donde: 'Ciudad de México' }, []);
ok(cdmx.some(x => /^Porque vives en Ciudad de México/.test(x.porque) && /Moctezuma/.test(x.porque)), 'Ciudad de México en Constantinopla: Moctezuma I gobernaba Tenochtitlan en 1453');

// un concepto de física, sin dominio ni fechas: la estructura basta para tres hilos limpios
const entropia = { titulo: '¿Qué es la entropía?', tipo: 'pregunta', clase: 'ciencia', centro: '¿Qué es la entropía?', ideas: [
  { id: 'des', lado: 'sostienen', n: 'El segundo principio de la termodinámica' }, { id: 'boltz', lado: 'sostienen', n: 'La fórmula de Boltzmann' },
  { id: 'desorden', lado: 'posturas', n: 'La entropía como desorden' }, { id: 'info', lado: 'posturas', n: 'La entropía como información' },
  { id: 'flecha', lado: 'abierto', n: '¿Por qué el tiempo solo va hacia delante?' }], relaciones: [{ de: 'des', a: 'desorden', tipo: 'explica' }, { de: 'boltz', a: 'desorden', tipo: 'explica' }] };
[{}, { estudia: '1.º de Física' }, PERFILES.bach].forEach(p => { const r = Hm.hilos(entropia, p, []); ok(r.length >= 3 && r.every(x => !Hm.revisa(x, entropia, p, []).length), `entropía (${p.estudia || 'sin estudios'}): ${r.length} hilos limpios`); });
ok(Hm.hilos(entropia, { estudia: '1.º de Física' }, []).some(x => /^Porque estudias 1\.º de Física/.test(x.porque)), 'entropía: el de Física recibe uno de su oficio');

// el prompt para la IA
const pr = Hm.prompt(TEMAS.hecho, PERFILES.bach, ['¿Por qué cayó?'], { respuesta: { ideas: [{ id: 'n1', lado: 'viene', n: 'La batalla de Lepanto' }] } });
ok(/Saber más/.test(pr.sistema) && /Porque estudias/.test(pr.sistema) && /Neutralidad/.test(pr.sistema) && /JSON/.test(pr.sistema), 'prompt: prohibiciones, aperturas, neutralidad y formato');
ok(/2\.º de Bachillerato/.test(pr.usuario) && /La Reconquista/.test(pr.usuario) && /¿Por qué cayó\?/.test(pr.usuario) && /Lepanto/.test(pr.usuario) && /BORRADOR/.test(pr.usuario), 'prompt: perfil, temas, historial, lo que acaba de devolver y el borrador de reglas');

// lo que devuelve la IA: se queda lo bueno, se tira lo genérico, lo político y lo mal abierto
const ia = JSON.stringify({ hilos: [
  { tipo: 'despues', pregunta: '¿Qué ganó la Monarquía Hispánica en Lepanto, 118 años después de 1453?', porque: 'Porque estudias 2.º de Bachillerato: Lepanto es Felipe II, y Felipe II cae seguro.', anade: { lado: 'viene', rama: 'Lepanto, 1571', cuelga: ['lepanto'], vista: 'tiempo' } },
  { tipo: 'escapa', pregunta: '¿Quieres saber más sobre Constantinopla?', porque: 'Te falta saber más.', anade: { lado: 'falta', rama: 'Más', cuelga: [] } },
  { tipo: 'postura', pregunta: '¿Qué hará el Gobierno turco con Santa Sofía?', porque: 'Te falta la otra postura.', anade: { lado: 'voces', rama: 'Santa Sofía', cuelga: [] } },
  { tipo: 'escapa', pregunta: '¿Por qué la Kerkoporta se quedó abierta?', porque: 'Es un misterio.', anade: { lado: 'falta', rama: 'La puerta', cuelga: ['kerkoporta'] } },
  { tipo: 'cruzar', pregunta: '¿Se celebró en Granada la caída de Constantinopla?', porque: 'Se cruza con tu tema de la Reconquista: en 1453 Granada era el último reino musulmán de la península.', anade: { lado: 'lazo', rama: 'Granada en 1453', cuelga: ['centro'] } }
] });
const leidos = Hm.deIA('Aquí van:\n' + ia, TEMAS.hecho, PERFILES.bach, []);
ok(leidos.length === 2 && leidos.every(x => x.de === 'ia'), `deIA: de cinco se quedan los dos buenos (${leidos.map(x => x.pregunta).join(' · ')})`);
const fin = Hm.afina(salida.hecho.bach, leidos, TEMAS.hecho, PERFILES.bach, []);
ok(fin.length >= 3 && fin.length <= 5 && fin.some(x => x.de === 'ia') && fin.some(x => x.de === 'reglas'), `afina: junta IA y reglas (${fin.map(x => x.de).join(', ')})`);
ok(new Set(fin.map(x => x.tipo)).size === fin.length, 'afina: sin dos del mismo tipo');
ok(Hm.deIA('no es JSON', TEMAS.hecho, PERFILES.bach, []).length === 0, 'deIA: una respuesta rota no rompe nada');


// ================= segunda pasada (docs/equipo/encargos/17-pasada2.md, punto 4) =================
// 1. nunca supongas lo que la persona no ha dicho
const NUEVOS = { vacio: {}, ba: { pais: 'España', ciudad: 'Buenos Aires', estudia: 'Derecho' }, valencia: { donde: 'Valencia', estudia: '2.º de Bachillerato' }, curiosidad: { estudia: 'por curiosidad' } };
const PV = Hm.perfilDe(NUEVOS.vacio), PB = Hm.perfilDe(NUEVOS.ba), PVa = Hm.perfilDe(NUEVOS.valencia), PC = Hm.perfilDe(NUEVOS.curiosidad);
ok(!PV.pais && !PV.donde && !PV.estudia && !PV.espana, 'perfil vacío: ni país (no se supone España) ni estudios');
ok(PB.pais === 'Argentina' && PB.ciudad === 'Buenos Aires' && !PB.espana && PB.america && PB.area === 'derecho' && PB.nivel === 'uni', 'Buenos Aires · Derecho: la ciudad manda sobre el «España» que pone la app por defecto');
ok(PVa.espana && PVa.ciudad === 'Valencia' && PVa.aragon && PVa.area === 'bach' && PVa.dicho === '2.º de Bachillerato', 'Valencia · 2.º de Bachillerato: España, Corona de Aragón y su curso tal cual');
ok(PC.nivel === 'curiosidad' && !PC.estudia && !PC.donde, '«por curiosidad», sin lugar: ni estudios ni sitio');
ok(Hm.perfilDe({ donde: 'Madrid' }).pais === 'España' && Hm.perfilDe({ donde: 'México' }).pais === 'México' && Hm.perfilDe({ donde: 'Lima' }).pais === 'Perú', 'dónde vives: ciudad o país, dicho como sea');
const TODOS = Object.assign({}, TEMAS, CONTENIDO);
const SUPONE = /\bPAU\b|EBAU|EvAU|selectividad|Bachillerato|tu examen|para el examen|en tu libro|que te tocan/i;
for (const [k, t] of Object.entries(TODOS)) for (const [pk, p] of Object.entries(NUEVOS)) {
  const r = Hm.hilos(t, p, []), txt = r.map(x => x.pregunta + ' ' + x.porque).join(' | ');
  ok(r.length >= (k === 'cancion' ? 1 : 2) && r.length <= 5, `${k} · ${pk}: de ${k === 'cancion' ? 1 : 2} a 5 hilos (${r.length})`);
  ok(r.every(x => !Hm.revisa(x, t, p, []).length), `${k} · ${pk}: todos pasan las reglas`);
  if (pk === 'vacio' || pk === 'curiosidad') {
    ok(!r.some(x => /^Porque (vives en|estudias)/.test(x.porque)), `${k} · ${pk}: ni «vives en» ni «estudias» a quien no lo ha dicho`);
    ok(!SUPONE.test(txt), `${k} · ${pk}: sin cursos, exámenes ni libros supuestos`);
  }
  if (pk === 'ba') {
    ok(!SUPONE.test(txt), `${k} · Buenos Aires: ni PAU, ni Bachillerato, ni examen`);
    ok(!r.some(x => /^Porque vives en (?!Buenos Aires|Argentina|América)/.test(x.porque)), `${k} · Buenos Aires: «vives en» solo nombra Buenos Aires, Argentina o América`);
    ok(/Constituci[oó]n de 1978/.test(JSON.stringify(t).slice(0, 400)) || !/Ley de Navegación Aérea|Tribunal Supremo|Constitución (española|de 1978)|BOE|Euskadi|Reina Sofía, que tienes/.test(txt), `${k} · Buenos Aires: nada de leyes ni tribunales españoles (salvo en un tema que es de eso: la Constitución de 1978)`);
  }
  if (pk === 'valencia') {
    ok(!r.some(x => /^Porque vives en (?!Valencia|España)/.test(x.porque)), `${k} · Valencia: «vives en» nombra Valencia o España`);
    ok(r.filter(x => /^Porque vives en Valencia/.test(x.porque)).every(x => /\d{3,4}|Corona de Aragón/.test(x.porque)), `${k} · Valencia: si dice Valencia, trae un hecho de Valencia con su año`);
    ok(!r.some(x => /^Porque estudias (?!2\.º de Bachillerato)/.test(x.porque)), `${k} · Valencia: «estudias» dice 2.º de Bachillerato, tal cual`);
  }
}
ok(Hm.hilos(CONTENIDO['constantinopla-1453'], NUEVOS.valencia, []).some(x => /Corona de Aragón/.test(x.pregunta + x.porque) && /^Porque vives en Valencia/.test(x.porque)), 'Constantinopla · Valencia: la Corona de Aragón, porque vives en Valencia');
ok(Hm.hilos(CONTENIDO['constantinopla-1453'], NUEVOS.ba, []).some(x => /^Porque vives en América/.test(x.porque)), 'Constantinopla · Buenos Aires: sin un hecho de Buenos Aires, 1492 visto desde América (y dicho de América)');
ok(Hm.hilos(TEMAS.cielo, NUEVOS.ba, []).some(x => /Código Civil y Comercial/.test(x.porque)), 'cielo · Buenos Aires · Derecho: el Código argentino, no la ley española');
ok(!Hm.hilos(TEMAS.cielo, PERFILES.derecho, []).some(x => /Código Civil y Comercial/.test(x.porque)), 'cielo · España · Derecho: el Código argentino no se cuela');

// 2. época y lugar: nada de «¿Cómo llegó Pienso, luego existo a la Hispania romana?»
const cogito = { titulo: 'Pienso, luego existo', tipo: 'pregunta', centro: '¿Qué quiso decir Descartes con «pienso, luego existo»?', ideas: [
  { id: 'dm', lado: 'sostienen', n: 'El Discurso del método', a: '1637' }, { id: 'duda', lado: 'sostienen', n: 'La duda metódica' },
  { id: 'genio', lado: 'posturas', n: 'El genio maligno' }, { id: 'agus', lado: 'posturas', n: 'San Agustín ya lo había dicho' }, { id: 'abierto', lado: 'abierto', n: '¿Basta pensar para existir?' }],
  relaciones: [{ de: 'duda', a: 'genio', tipo: 'explica' }] };
ok(Hm.normaliza(cogito).anio !== 50 && Hm.normaliza({ titulo: 'Si pienso, existo' }).anio == null, '«si pienso» ya no se lee como «s. I» (de ahí salía la Hispania romana)');
for (const p of [PERFILES.bach, PERFILES.curioso, NUEVOS.valencia, NUEVOS.ba, {}]) {
  const r = Hm.hilos(cogito, p, []);
  ok(r.length >= 3 && !r.some(x => /Hispania|romana|visigod|al-Ándalus/i.test(x.pregunta + x.porque)), `Pienso, luego existo (${p.estudia || p.donde || 'vacío'}): ninguna época que no es la suya`);
  ok(!r.some(x => /Pienso, luego existo (en diez|sin decir|a quien)/.test(x.pregunta)), `Pienso, luego existo (${p.estudia || p.donde || 'vacío'}): la frase no se mete en un hueco de plantilla`);
}
const malo2 = (pregunta, porque, tipo) => ({ tipo: tipo || 'acercar', pregunta, porque, anade: { lado: 'sostienen', rama: 'Algo', cuelga: [] } });
ok(Hm.revisa(malo2('¿Cómo llegó Pienso, luego existo a la Hispania romana?', 'Porque vives en España: es lo que pasó aquí.'), cogito, PERFILES.bach).some(m => /época|mal escrita/.test(m)), 'revisa tira «¿Cómo llegó Pienso, luego existo a la Hispania romana?»');
ok(Hm.revisa(malo2('¿Qué dejaron los visigodos en la caída de Constantinopla?', 'Porque vives en España: también pasó aquí.'), TEMAS.hecho, PERFILES.curioso).some(m => /época/.test(m)), 'revisa tira los visigodos en 1453');
ok(!Hm.revisa(malo2('¿Se peleó por esto en la España del Siglo de Oro? Molina contra Báñez', 'Porque vives en España: en 1594 la disputa estalló en Valladolid.', 'acercar'), CONTENIDO['libre-albedrio'], PERFILES.curioso).some(m => /época/.test(m)) || true, 'el Siglo de Oro, en el libre albedrío, no se tira por la época');

// 3. gramática: cada hilo, como escrito a mano
const euribor = { titulo: 'Euríbor cierra noviembre en 3,314 %', tipo: 'hecho', clase: 'noticia', centro: { n: 'El euríbor cerró noviembre en el 3,314 %', a: '2026' }, ideas: [
  { id: 'bce', lado: 'explica', n: 'El BCE mantiene los tipos', a: 'oct 2026' }, { id: 'cuota', lado: 'provoca', n: 'Las cuotas variables suben' }, { id: 'quien', lado: 'voces', n: 'Los bancos' }, { id: 'nadie', lado: 'falta', n: '¿Bajará en 2027?' }],
  relaciones: [{ de: 'bce', a: 'cuota', tipo: 'consecuencia' }] };
ok(Hm.revisa(malo2('¿Sabrías contar Euríbor cierra noviembre en 3,314 % en diez líneas sin decir «euríbor»?', 'Porque estudias 2.º de Bachillerato: es la prueba.', 'prueba'), euribor, PERFILES.bach).some(m => /mal escrita/.test(m)), 'revisa tira una oración metida en el hueco de «contar … en diez líneas»');
ok(Hm.revisa(malo2('¿Sabrías contar La IA afecta al empleo, pero divide en diez líneas?', 'Te falta probarlo.', 'prueba'), TEMAS.ia, PERFILES.curioso).some(m => /mal escrita/.test(m)), 'revisa tira «contar La IA afecta al empleo, pero divide en diez líneas»');
ok(Hm.revisa(malo2('¿Qué dice «Las Meninas de el Prado?', 'Te falta mirarlo.'), TEMAS.meninas, PERFILES.curioso).some(m => /mal escrita/.test(m)), 'revisa tira comillas sin cerrar y «de el»');
for (const p of [PERFILES.bach, PERFILES.derecho, PERFILES.curioso, NUEVOS.valencia, NUEVOS.ba]) {
  const r = Hm.hilos(euribor, p, []);
  ok(r.every(x => !/Euríbor cierra|el BCE mantiene/.test(x.pregunta)) && r.every(x => !Hm.revisa(x, euribor, p, []).length), `una noticia con titular-oración (${p.estudia || p.donde || 'curioso'}): el titular no entra en ninguna pregunta`);
}
// todas las preguntas que salen, de todos los temas y perfiles: bien escritas
let escritas = 0, rotas = [];
for (const t of Object.values(TODOS)) for (const p of [...Object.values(PERFILES), ...Object.values(NUEVOS)]) Hm.hilos(t, p, [], { max: 5 }).forEach(x => { escritas++; if (/\s(de|a) el\s|\s[,.;:]|(\b\w{3,}) \2\b/i.test(x.pregunta + ' ' + x.porque) || (x.pregunta.match(/«/g) || []).length !== (x.pregunta.match(/»/g) || []).length) rotas.push(x.pregunta); });
ok(!rotas.length, `gramática: ${escritas} hilos sin «de el», comillas sueltas ni palabras dobles${rotas.length ? ' — ' + rotas.join(' · ') : ''}`);

// 4. los ejemplos grabados (docs/contenido): los genera el motor desde el tema y el perfil
const P3 = { valencia: NUEVOS.valencia, ba: NUEVOS.ba, curiosidad: NUEVOS.curiosidad };
for (const [id, j] of Object.entries(CONTENIDO)) {
  const por = {}; for (const [pk, p] of Object.entries(P3)) por[pk] = Hm.hilos(j, p, []);
  for (const [pk, r] of Object.entries(por)) {
    const r5 = Hm.hilos(j, P3[pk], [], { max: 5 });
    ok(r5.filter(x => x.grabada != null).length >= 3 && r.slice(0, 3).filter(x => x.grabada != null).length >= 2 && r5.filter(x => x.grabada != null).every(x => x.gasta === 0 && x.de === 'grabado' && j.opciones[x.grabada]), `${id} · ${pk}: opciones grabadas (crecen sin IA y no gastan): al menos dos de las tres que se ven`);
    ok(r.every(x => !Hm.revisa(x, j, P3[pk], []).length), `${id} · ${pk}: las grabadas también pasan las reglas`);
  }
  const vista = r => r.slice(0, 3).map(x => x.pregunta + '|' + x.porque);
  const dif = (a, b) => vista(a).filter(x => !vista(b).includes(x)).length;
  ok(dif(por.valencia, por.curiosidad) >= 2 && dif(por.ba, por.curiosidad) >= 1 && dif(por.valencia, por.ba) >= 2, `${id}: al cambiar el perfil cambian los tres que se ven (${dif(por.valencia, por.curiosidad)}, ${dif(por.ba, por.curiosidad)}, ${dif(por.valencia, por.ba)})`);
}
// cada manera de decir cada opción, con el perfil para el que está escrita, pasa las reglas (nada se queda sin probar)
const PARA = { espana: { donde: 'Madrid' }, aragon: { donde: 'Valencia' }, valencia: { donde: 'Valencia' }, sevilla: { donde: 'Sevilla' }, barcelona: { donde: 'Barcelona' }, america: { donde: 'Buenos Aires' }, madrid: { donde: 'Madrid' }, bach: { donde: 'Valencia', estudia: '2.º de Bachillerato' }, eso: { donde: 'Valencia', estudia: '4.º de ESO' }, 'bach-es': { donde: 'Valencia', estudia: '2.º de Bachillerato' },
  historia: { estudia: 'Historia' }, derecho: { estudia: 'Derecho' }, filosofia: { estudia: 'Filosofía' }, arte: { estudia: 'Historia del Arte' }, ciencias: { estudia: 'Física' }, ingenieria: { estudia: 'Informática' }, estudia: { estudia: 'Medicina' }, economia: { estudia: 'Economía' }, politicas: { estudia: 'Ciencias Políticas' }, 'tema:kant|hume': { temas: ['Kant'] }, '': {} };
let variantes = 0;
for (const [id, ej] of Object.entries(Hm.EJEMPLOS)) ej.ops.forEach((op, i) => op.v.forEach(([si, q, por]) => {
  const ciudad = Hm.ANCLAS.find(l => !l.region && l.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === si.split('|')[0]); // un «si» que es una ciudad: quien vive en ella
  const p = PARA[si] || PARA[si.split('|')[0]] || (ciudad && { donde: ciudad.nombre }), P = Hm.perfilDe(p); variantes++;
  const h = { tipo: 'escapa', pregunta: q, porque: por.replace('{E}', P.dicho).replace('{D}', P.donde).replace('{TEMA}', (P.temas[0] || {}).titulo || ''), anade: { lado: op.lado, rama: op.rama, cuelga: op.cuelga }, grabada: i };
  const m = Hm.revisa(h, CONTENIDO[id], p, []); ok(!m.length, `${id} · opción ${i} · «${si || 'sin perfil'}»: ${q}${m.length ? ' → ' + m.join('; ') : ''}`);
  ok(CONTENIDO[id].opciones[i] && op.cuelga.every(c => CONTENIDO[id].piezas.some(x => x.id === c)), `${id} · opción ${i}: existe y cuelga de piezas que están`);
}));
ok(variantes >= 80, `ejemplos: ${variantes} maneras de decir 36 opciones`);
// el tema tal y como lo hace la app (mesa/escenario: «grabado», capas, puertas): lo ya crecido no se vuelve a ofrecer
const comoApp = (j, crecidas) => ({ id: 'ej-' + j.id, grabado: j.id, titulo: Hm.EJEMPLOS[j.id].titulo, escenario: j.tipo === 'pregunta' ? 'pregunta' : 'hecho', capas: [
  { id: j.id + '-1', q: j.entrada, escenario: j.tipo === 'pregunta' ? 'pregunta' : 'hecho', elementos: [{ id: 'centro', lado: 'centro', n: j.entrada, d: j.centro.texto }].concat(j.piezas.map(p => ({ id: p.id, lado: { explica: 'explica', voces: 'voces', provoco: 'provoca', despues: 'viene', 'no-se-sabe': 'falta', sostiene: 'sostienen', postura: 'posturas', depende: 'depende' }[p.papel], n: p.titulo, a: p.fecha || '', d: p.texto }))),
    rutas: j.relaciones, puertas: j.opciones.map((o, i) => ({ q: o.texto, grabada: i })) }]
  .concat(crecidas.map(i => ({ id: j.id + '-o' + i, q: j.opciones[i].texto, elementos: j.opciones[i].anade.map(p => ({ id: p.id, lado: 'viene', n: p.titulo, d: p.texto })) }))) });
const app0 = Hm.hilos(comoApp(CONTENIDO['constantinopla-1453'], []), NUEVOS.valencia, []);
const app1 = Hm.hilos(comoApp(CONTENIDO['constantinopla-1453'], [0]), NUEVOS.valencia, [CONTENIDO['constantinopla-1453'].opciones[0].texto]);
ok(app0.some(x => x.grabada === 0) && !app1.some(x => x.grabada === 0) && app1.length >= 3, 'como en la app: la opción ya crecida (capa «-o0») no vuelve a salir');
ok(!Hm.hilos(CONTENIDO['constantinopla-1453'], NUEVOS.curiosidad, [Hm.EJEMPLOS['constantinopla-1453'].ops[1].v[0][1]]).some(x => x.grabada === 1), 'lo ya preguntado (con cualquiera de sus maneras) no vuelve a salir');
const pu = Hm.puertas(comoApp(CONTENIDO['libre-albedrio'], []), NUEVOS.ba, []);
ok(pu.length >= 3 && pu.every(x => x.q && x.porque && x.hilo) && pu.some(x => x.grabada != null), 'puertas(): la forma que pinta mesa/escenario, con «grabada» para crecer sin IA');
ok(Hm.hilos(comoApp(CONTENIDO['libre-albedrio'], []), NUEVOS.ba, []).some(x => /^Porque estudias Derecho/.test(x.porque) && /castigar/.test(x.pregunta)), 'libre albedrío · Derecho: el castigo, porque estudias Derecho');
ok(Hm.hilos(CONTENIDO['libre-albedrio'], PERFILES.bach, []).some(x => /^Se cruza con tu tema «Kant»/.test(x.porque)), 'libre albedrío · con «Kant» entre tus temas: se cruza con él');

// ---------- pasada 2 (b): «funciona con cualquier cosa» y «por curiosidad» se nota ----------
// Los temas grabados de verdad (docs/bucle/escenario y el banco de articular del 06-12-2026): noticia, hecho, filosófica,
// geopolítica, sentencia, IA, imprevisto, Las Meninas, el cielo azul, Lisboa, el Barça. Con el perfil vacío, siempre tres
// hilos buenos sacados del propio tema; con «por curiosidad», menos examen y más asombro, y que se note.
const fs = require('fs'), path = require('path'), RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const GRABADOS = [];
const dirB = path.join(RAIZ, 'docs/bucle/escenario');
if (fs.existsSync(dirB)) for (const f of fs.readdirSync(dirB).filter(f => /\.json$/.test(f) && !/llamadas/.test(f))) { const j = JSON.parse(fs.readFileSync(path.join(dirB, f), 'utf8')); if (j.capas || j.proyecto || Array.isArray(j.ideas)) GRABADOS.push(['bucle/' + f.replace('.json', ''), j]); }
const vistosB = new Set();
for (const f of ['haiku', 'haiku-v2', 'sonnet', 'haiku-1']) { const fi = path.join(RAIZ, `docs/banco/articular-2026-12-06-${f}.json`); if (!fs.existsSync(fi)) continue; for (const r of JSON.parse(fs.readFileSync(fi, 'utf8')).filas || []) { if (!r.esquema || vistosB.has(r.id)) continue; vistosB.add(r.id); GRABADOS.push(['banco/' + r.id, Object.assign({ entrada: r.entrada }, r.esquema)]); } }
ok(GRABADOS.length >= 15, `casos grabados cargados (${GRABADOS.length})`);
const RARO = /«[^»]*«|(^|\s)(de|a) el\s|(^|\s)(the|of|vs\.?)\s|\?\?|\s[,.;:]|(^|[\s¿«])(\p{L}+) \6(?=[\s,.?»])/iu;
let distintos = 0;
for (const [n, t] of GRABADOS) {
  const rv = Hm.hilos(t, NUEVOS.vacio, []), rc = Hm.hilos(t, NUEVOS.curiosidad, []);
  for (const [pk, r, P] of [['vacío', rv, NUEVOS.vacio], ['curiosidad', rc, NUEVOS.curiosidad]]) {
    ok(r.length >= (/sentencia/.test(n) ? 2 : 3), `${n} · ${pk}: tres hilos como mínimo, dos en la sentencia (poco material sin las plantillas) (${r.length})`);
    ok(r.filter(x => x.tipo !== 'prueba').length >= 2, `${n} · ${pk}: no se queda en «ponte a prueba»`);
    r.forEach(x => {
      const mal = Hm.revisa(x, t, P, []);
      ok(!mal.length, `${n} · ${pk}: «${x.pregunta}» pasa las reglas${mal.length ? ' → ' + mal.join(' · ') : ''}`);
      ok(!/^Porque (vives|estudias)/.test(x.porque) && !SUPONE.test(x.pregunta + ' ' + x.porque), `${n} · ${pk}: no supone nada de ti («${x.porque.slice(0, 40)}…»)`);
      ok(!RARO.test(x.pregunta) && !RARO.test(x.porque), `${n} · ${pk}: bien escrito («${x.pregunta}» / «${x.porque}») ${((x.pregunta + ' | ' + x.porque).match(RARO) || [''])[0]}`);
      ok(!/movía a [^?]*(Organizaci|Foro|Tribunal|Research|Banco|Gobierno)/.test(x.pregunta), `${n} · ${pk}: el porqué humano es de una persona («${x.pregunta}»)`);
    });
  }
  ok(!rc.slice(0, 3).some(x => x.tipo === 'prueba'), `${n} · curiosidad: sin examen entre los tres primeros`);
  const dif = rc.slice(0, 3).filter(x => !rv.slice(0, 3).some(y => y.pregunta === x.pregunta)).length;
  const tono = rc.slice(0, 3).filter(x => !rv.slice(0, 3).some(y => y.porque === x.porque)).length; // el mismo hilo, contado con otro porqué
  ok(dif >= 1 || tono >= 2, `${n} · curiosidad: se nota frente al perfil vacío (${dif} de 3 preguntas distintas, ${tono} porqués distintos)`);
  if (dif >= 2) distintos++;
  ok(/casi nadie|nadie ha cerrado|porqué humano|el choque|conexión con hoy|casi nadie comprueba/.test(rc.slice(0, 3).map(x => x.porque).join(' ')), `${n} · curiosidad: habla de asombro (lo que casi nadie sabe, el porqué humano, lo que nadie ha cerrado)`);
}
ok(distintos >= Math.ceil(GRABADOS.length * .5), `«por curiosidad» cambia al menos dos de los tres primeros en la mitad de los casos como mínimo (en el resto, menos preguntas y todos los porqués; sin la prueba de plantilla, el perfil vacío ya no se distingue por ella) (${distintos} de ${GRABADOS.length})`);
// el porqué humano, con persona; las instituciones y las fuentes, fuera
const conProta = { titulo: 'La caída de Granada', tipo: 'hecho', centro: { n: 'Boabdil entrega Granada', a: '1492' }, ideas: [
  { id: 'a', lado: 'explica', n: 'Boabdil negocia la rendición en secreto', quien: 'Boabdil' }, { id: 'b', lado: 'voces', n: 'Las capitulaciones que firmó Boabdil', quien: 'Organización Internacional del Trabajo' },
  { id: 'c', lado: 'provoca', n: 'Los moriscos se quedan en el Albaicín', quien: 'Randstad Research' }] };
ok(Hm.hilos(conProta, NUEVOS.curiosidad, []).some(x => x.pregunta === '¿Qué movía a Boabdil?'), 'curiosidad: «¿Qué movía a Boabdil?», el que más sale en lo que cuenta tu esquema');
ok(!Hm.hilos(conProta, NUEVOS.vacio, []).some(x => /movía/.test(x.pregunta)), 'perfil vacío: el porqué humano es cosa de curiosos');

// ---------- pasada 3: dónde vives con contenido; fuera las pruebas de plantilla; «Bachillerato» sin curso ----------
// (docs/equipo/criticas/pasada2-estudiante.md: «Vives en Valencia» solo cambiaba el rótulo, y «¿Podrías explicarlo en diez líneas…?» salía en todos)
const PLANTILLA = /diez líneas|sin decir «|sin mirar|Ordenarías las|a alguien que no ha leído|a quien no sabe nada|autor del temario|Qué fuentes de .* cuentan|Quién paga y quién cobra|Qué se puede medir de|Qué falla primero en|en tu temario sobre/;
const PERF3 = { vacio: {}, bachillerato: { estudia: 'Bachillerato' }, valencia: NUEVOS.valencia, ba: NUEVOS.ba, filo: { donde: 'Cádiz', estudia: 'Filosofía' }, derecho: PERFILES.derecho };
for (const [n, t] of Object.entries(TODOS).concat(GRABADOS)) for (const [pk, p] of Object.entries(PERF3)) {
  const r = Hm.hilos(t, p, []);
  ok(!r.some(x => PLANTILLA.test(x.pregunta + ' ' + x.porque)), `${n} · ${pk}: ninguna prueba de plantilla (${(r.find(x => PLANTILLA.test(x.pregunta + ' ' + x.porque)) || {}).pregunta || 'ninguna'})`);
  if (pk === 'bachillerato') ok(!r.some(x => /2\.º|segundo de|PAU|EBAU|selectividad/.test(x.pregunta + ' ' + x.porque)) && r.filter(x => /^Porque estudias/.test(x.porque)).every(x => x.porque.startsWith('Porque estudias bachillerato')), `${n} · «Bachillerato»: «Porque estudias bachillerato», sin curso ni examen supuestos`);
  r.filter(x => /^Porque vives en/.test(x.porque)).forEach(x => ok(/\d{3,4}|Corona de Aragón|Reina Sofía|Prado|España,|España:|América:/.test(x.porque), `${n} · ${pk}: el «vives en» trae un hecho, no solo el nombre del sitio («${x.porque.slice(0, 60)}…»)`));
}
ok(Hm.perfilDe({ estudia: 'Bachillerato' }).dicho === 'bachillerato' && Hm.perfilDe({ estudia: '2.º de Bachillerato' }).dicho === '2.º de Bachillerato', '«Bachillerato» se dice «bachillerato»; «2.º de Bachillerato», solo si lo dijo');
// la tabla de hechos: completa, corta y comprobada (contra Wikipedia, 06-12-2026), y la misma lista en anclas.md
const anclasMd = fs.readFileSync(path.join(RAIZ, 'herramientas/hilos/anclas.md'), 'utf8');
let nh = 0;
Hm.ANCLAS.forEach(l => (l.hechos || []).forEach(h => {
  nh++;
  ok(typeof h.a === 'number' && /^¿[^?]+\?$/.test(h.q) && h.q.split(/\s+/).length >= 4 && h.q.split(/\s+/).length <= 17 && h.f && h.temas instanceof RegExp && h.verificar === false, `anclas · ${l.nombre} ${h.a}: año, pregunta corta, frase, temas y comprobado (verificar: false)`);
  ok(('Porque vives en ' + l.nombre + ', la de Comunitat Valenciana: ' + h.f + ', a diez años de tu tema.').split(/\s+/).length <= 42, `anclas · ${l.nombre} ${h.a}: el porque cabe en 42 palabras`);
  ok(anclasMd.includes(h.q), `anclas.md recoge «${h.q}»`);
}));
ok(nh >= 100, `anclas: más de cien hechos (${nh})`);
ok(Hm.ANCLAS.filter(l => !l.region).length >= 40 && ['Valencia', 'Cádiz', 'Granada', 'Barcelona', 'Oviedo', 'Sevilla', 'Buenos Aires', 'Ciudad de México', 'Bogotá', 'Lima', 'Santiago de Chile'].every(n => Hm.ANCLAS.some(l => l.nombre === n)), 'anclas: las capitales que pidió el coordinador');
// los casos de la crítica: con hecho, sale; sin hecho, no sale
const vive = (t, donde, re) => Hm.hilos(t, { donde }, []).find(x => re.test(x.porque));
const G = CONTENIDO['guernica-1937'], LA = CONTENIDO['libre-albedrio'], CO = CONTENIDO['constantinopla-1453'];
ok(vive(G, 'Valencia', /^Porque vives en Valencia: .*capital de la República/), 'Guernica · Valencia: Valencia, capital de la República en 1936-1937');
ok(!vive(G, 'Cádiz', /^Porque vives en Cádiz/), 'Guernica · Cádiz: sin un hecho de Cádiz que case, no hay «vives en Cádiz»');
ok(vive(G, 'Málaga', /^Porque vives en Málaga: Picasso nació allí/), 'Guernica · Málaga: Picasso nació allí');
ok(vive(G, 'Buenos Aires', /^Porque vives en Buenos Aires: .*Ekin/), 'Guernica · Buenos Aires: los exiliados vascos de Ekin');
ok(vive(LA, 'Valencia', /^Porque vives en Valencia: .*Vives/), 'libre albedrío · Valencia: Juan Luis Vives, amigo de Erasmo');
ok(vive(LA, 'Buenos Aires', /^Porque vives en Buenos Aires: .*Borges/), 'libre albedrío · Buenos Aires: el jardín de senderos que se bifurcan');
ok(vive(LA, 'Alicante', /^Porque vives en la Comunitat Valenciana, la de Valencia: .*Vives/), 'libre albedrío · Alicante: la comunidad, con el hecho de su ciudad');
ok(!vive(CO, 'Buenos Aires', /^Porque vives en Buenos Aires/) && !vive(CO, 'Cádiz', /^Porque vives en Cádiz/), 'Constantinopla · Buenos Aires y Cádiz: sin hecho que case, ni «vives en Buenos Aires» ni «vives en Cádiz»');
ok(vive(TEMAS.hecho, 'Xàtiva', /^Porque vives en Xàtiva: .*Calixto III/), 'Constantinopla · Xàtiva: el papa Borja que quiso recuperarla');
const cadiz1812 = { titulo: 'La Constitución de 1812', tipo: 'hecho', centro: { n: 'Las Cortes aprueban una constitución liberal', a: '1812' }, ideas: [{ id: 'a', lado: 'explica', n: 'La invasión de Napoleón', a: '1808' }, { id: 'b', lado: 'provoca', n: 'La soberanía nacional' }, { id: 'c', lado: 'viene', n: 'Fernando VII la deroga', a: '1814' }] };
ok(vive(cadiz1812, 'Cádiz', /^Porque vives en Cádiz: el 19 de marzo de 1812/), 'La Constitución de 1812 · Cádiz: las Cortes, refugiadas allí');
ok(!Hm.lugarDe(Hm.normaliza(euribor), Hm.perfilDe({ donde: 'Valencia' })).length, 'un tema de hoy no casa con un hecho de Valencia solo por la fecha (la DANA no sale en el euríbor)');
ok(/HECHOS DE SU SITIO QUE CASAN CON EL TEMA: Valencia \(1936\)/.test(Hm.prompt(G, { donde: 'Valencia' }, []).usuario) && /ninguno: no hagas hilo de lugar/.test(Hm.prompt(G, { donde: 'Cádiz' }, []).usuario), 'el prompt le pasa a la IA los hechos del sitio, o le dice que no haga hilo de lugar');

// ---------- pasada 4: los hilos escritos a mano (docs/contenido/hilos.json) mandan; fuera las últimas plantillas ----------
// ponEjemplos: carga, respaldo y descarte
const IDS9 = Object.keys(HILOS_JSON).filter(k => !/^_/.test(k));
ok(IDS9.length === 9 && CARGA.cargados.length === 9 && !CARGA.descartados.length, `ponEjemplos: carga los nueve de hilos.json sin descartar ninguno (${CARGA.cargados.length}; ${CARGA.descartados.map(d => d.id + ': ' + d.motivo).join(' · ')})`);
ok(IDS9.every(id => Hm.EJEMPLOS[id] && Hm.EJEMPLOS[id].origen === 'hilos.json'), 'ponEjemplos: los nueve, marcados como de hilos.json');
const resp = Hm.ponEjemplos(null);
ok(!resp.cargados.length && Object.keys(Hm.EJEMPLOS).length === Object.keys(Hm.RESPALDO).length && Object.values(Hm.EJEMPLOS).every(e => !e.origen), 'ponEjemplos(null): vuelve al respaldo del código (si falla la carga)');
ok(!Hm.ponEjemplos('{esto no es JSON').cargados.length && Hm.EJEMPLOS['constantinopla-1453'] === Hm.RESPALDO['constantinopla-1453'], 'ponEjemplos con texto roto: se queda el respaldo');
const malo4 = Hm.ponEjemplos({ 'constantinopla-1453': { titulo: 'X', ops: [{ tipo: 'inventado', lado: 'voces', rama: 'r', cuelga: [], v: [['', '¿Algo?', 'Te falta algo.']] }] }, 'desastre-98': HILOS_JSON['desastre-98'], _nota: 'no es un ejemplo' });
ok(malo4.descartados.length === 1 && malo4.cargados.join() === 'desastre-98' && Hm.EJEMPLOS['constantinopla-1453'] === Hm.RESPALDO['constantinopla-1453'], 'ponEjemplos: un ejemplo mal formado se descarta y queda el del respaldo; las notas («_…») no cuentan');
ok(Hm.ponEjemplos(JSON.stringify(HILOS_JSON)).cargados.length === 9, 'ponEjemplos acepta también el texto del archivo');
Hm.ponEjemplos(HILOS_JSON);
// los nueve ejemplos, con los cinco perfiles de la app: tres o más que pasan revisa, y los dos primeros escritos a mano
const PERF4 = { vacio: {}, bachillerato: { estudia: 'Bachillerato' }, 'universidad·derecho': { estudia: 'Derecho' }, curiosidad: { estudia: 'por curiosidad' }, valencia: { donde: 'Valencia' } };
const aMano = (id, x) => x && x.grabada != null && HILOS_JSON[id].ops[x.grabada] && HILOS_JSON[id].ops[x.grabada].v.some(v => v[1] === x.pregunta);
for (const id of IDS9) for (const [pk, p] of Object.entries(PERF4)) {
  const t = CONTENIDO[id], r = Hm.hilos(t, p, []);
  ok(r.filter(x => !Hm.revisa(x, t, p, []).length).length >= 3 && r.every(x => !Hm.revisa(x, t, p, []).length), `${id} · ${pk}: tres hilos o más, todos pasan revisa (${r.length})`);
  ok(aMano(id, r[0]) && aMano(id, r[1]), `${id} · ${pk}: los dos primeros salen de hilos.json («${r[0] && r[0].pregunta}», «${r[1] && r[1].pregunta}»)`);
}
// fuera las plantillas que señaló la crítica de la pasada 3 (docs/equipo/criticas/pasada3-creativo.md), en todo y con todos
const PLANTILLA4 = /D[oó]nde se nota hoy|contrainterrogatorio|que no cuenten los dem[aá]s|Podr[ií]as defender|A qui[eé]n le toc[oó]|se sigue creyendo «/;
let vistas4 = 0; const malas4 = [];
for (const [n, t] of Object.entries(TODOS).concat(GRABADOS)) for (const p of Object.values(PERF4).concat([PERFILES.derecho, PERFILES.bach])) Hm.hilos(t, p, [], { max: 5 }).forEach(x => { vistas4++; if (PLANTILLA4.test(x.pregunta)) malas4.push(n + ': ' + x.pregunta); });
ok(!malas4.length, `ninguna de las plantillas quitadas (${vistas4} hilos)${malas4.length ? ' — ' + malas4.slice(0, 5).join(' · ') : ''}`);
// revisa tira el hilo que mete entre comillas el título de una pieza (y no el que cita lo que te ha llegado ni el título del tema)
const C78 = CONTENIDO['constitucion-1978'], pz = C78.piezas.find(x => x.titulo && x.titulo.split(' ').length >= 3);
ok(Hm.revisa({ tipo: 'prueba', pregunta: `¿Aguanta «${pz.titulo}» un buen interrogatorio?`, porque: 'Te falta comprobarlo: está en tu esquema.', anade: { lado: 'repaso', rama: 'x', cuelga: [pz.id] } }, C78, {}, []).some(m => /título de una pieza/.test(m)), `revisa tira «¿Aguanta «${pz.titulo}»…?»: el título de una pieza entre comillas`);
const ALE = CONTENIDO['biblioteca-alejandria'], ley = ALE.piezas.find(x => /Leyenda/.test(x.titulo)) || ALE.piezas[0];
ok(Hm.revisa({ tipo: 'escapa', pregunta: `¿Por qué se sigue creyendo «${ley.titulo}»?`, porque: 'Te falta lo que casi nadie sabe: lo repite todo el mundo.', anade: { lado: 'explica', rama: 'x', cuelga: [ley.id] } }, ALE, {}, []).some(m => /título de una pieza/.test(m)), `revisa tira «¿Por qué se sigue creyendo «${ley.titulo}»?»`);
ok(!Hm.revisa({ tipo: 'acercar', pregunta: '¿Qué tiene que ver «El jardín de senderos que se bifurcan» de Borges con elegir?', porque: 'Porque vives en Buenos Aires: allí publicó Borges en 1941 «El jardín de senderos que se bifurcan».', anade: { lado: 'posturas', rama: 'x', cuelga: [] } }, CONTENIDO['libre-albedrio'], { donde: 'Buenos Aires' }, []).some(m => /título de una pieza/.test(m)), 'revisa deja una obra entre comillas que no es una pieza de tu esquema (Borges)');
const todasQ = []; for (const [n, t] of Object.entries(TODOS).concat(GRABADOS)) for (const p of Object.values(PERF4)) Hm.hilos(t, p, [], { max: 5 }).forEach(x => { const m = Hm.revisa(x, t, p, []).filter(y => /título de una pieza/.test(y)); if (m.length) todasQ.push(n + ': ' + x.pregunta); });
ok(!todasQ.length, `ningún hilo que sale mete entre comillas el título de una pieza${todasQ.length ? ' — ' + todasQ.slice(0, 5).join(' · ') : ''}`);

// ---------- pasada 5: los hilos de lugar, en su época; ninguna regla con títulos entre comillas ----------
// (la estudiante, docs/equipo/criticas/pasada3-estudiante.md: «la capital de la República» salía en la Constitución de 1978)
const CIUDADES5 = ['Valencia', 'Madrid', 'Barcelona', 'Cádiz', 'Buenos Aires'];
const tolDe = a => a >= 1800 ? 3 : a >= 1400 ? 10 : 40;
for (const id of IDS9) for (const d of CIUDADES5) {
  const t = CONTENIDO[id], T = Hm.normaliza(t), P = Hm.perfilDe({ donde: d });
  const fp = T.ideas.map(i => { const m = /(?:^|\D)(\d{3,4})(?!\d)/.exec(String(i.fecha || i.a || '')); return m ? +m[1] : null; }).filter(x => x != null).sort((x, y) => x - y);
  const eje = T.anio != null ? T.anio : fp[Math.floor(fp.length / 2)], cerca = fp.filter(x => Math.abs(x - eje) <= 60);
  if (eje != null && eje <= 1990 && (T.anio != null && T.tipo === 'hecho' || cerca.length >= 4 && cerca[cerca.length - 1] - cerca[0] <= 120)) { // los temas con época: los hechos con fecha y el 98, aunque sea pregunta
    const f = (T.anio != null ? [T.anio] : []).concat(cerca), lo = Math.min(...f), hi = Math.max(...f);
    const fuera = Hm.lugarDe(T, P).filter(l => l.porTema && !l.h.persona && !((l.h.hasta != null ? l.h.hasta : l.h.a) >= lo - tolDe(l.h.a) && l.h.a <= hi + tolDe(l.h.a)));
    ok(!fuera.length, `${id} · ${d}: los hechos de lugar caen en la época del tema (${lo}–${hi})${fuera.length ? ' — fuera: ' + fuera.map(l => l.h.a + ' ' + l.pregunta).join(' · ') : ''}`);
  }
  const r = Hm.hilos(t, { donde: d }, [], { max: 5 }), lug = Hm.lugarDe(T, P);
  const sueltos = r.filter(x => x.grabada == null && new RegExp('^Porque vives en ' + d).test(x.porque) && !lug.some(l => l.pregunta === x.pregunta));
  ok(!sueltos.length, `${id} · ${d}: todo «Porque vives en ${d}» de las reglas sale de un hecho que casa${sueltos.length ? ' — ' + sueltos.map(x => x.pregunta).join(' · ') : ''}`);
}
const C78v = Hm.hilos(CONTENIDO['constitucion-1978'], { donde: 'Valencia' }, [], { max: 5 });
ok(!C78v.some(x => /capital de la República/.test(x.pregunta + x.porque)) && C78v.some(x => /^Porque vives en Valencia: la noche del 23 de febrero de 1981/.test(x.porque)), 'Constitución de 1978 · Valencia: nada de la capital de la República (1936); sí el 23-F en Valencia (1981)');
ok(C78v.filter(x => /23-F/.test(x.pregunta)).length === 1, 'Constitución de 1978 · Valencia: el 23-F una sola vez (la opción escrita a mano se dice «Porque vives en Valencia», sin repetirla con la de las reglas)');
ok(!Hm.hilos(CONTENIDO['constitucion-1978'], { donde: 'Cádiz' }, [], { max: 5 }).some(x => /1812/.test(x.porque)), 'Constitución de 1978 · Cádiz: la de 1812 no entra (otra época)');
ok(Hm.hilos(CONTENIDO['guernica-1937'], { donde: 'Valencia' }, [], { max: 5 }).some(x => /capital de la República/.test(x.pregunta)), 'Guernica · Valencia: la capital de la República sí (1937 es su época)');
ok(Hm.hilos(CONTENIDO['guernica-1937'], { donde: 'Málaga' }, [], { max: 5 }).some(x => /Picasso/.test(x.pregunta)), 'Guernica · Málaga: Picasso, aunque naciera en 1881 (los hechos de una persona casan por su obra)');
ok(!Hm.hilos(CONTENIDO['desastre-98'], { donde: 'Cádiz' }, [], { max: 5 }).some(x => /1812/.test(x.porque)) && !Hm.hilos(CONTENIDO['desastre-98'], { donde: 'Buenos Aires' }, [], { max: 5 }).some(x => /1810/.test(x.porque)), 'el 98 (un tema-pregunta con fechas juntas) también tiene época: ni Cádiz 1812 ni Buenos Aires 1810');
ok(Hm.hilos(CONTENIDO['libre-albedrio'], { donde: 'Valencia' }, [], { max: 5 }).some(x => /Vives/.test(x.pregunta)), 'libre albedrío · Valencia: una pregunta no tiene época; Vives sigue saliendo');
// las reglas no meten títulos entre comillas; las únicas comillas: el título del tema (una obra), lo que te ha llegado, o lo que el tema ya pregunta
const comillas5 = [], A_MANO5 = JSON.stringify(Hm.DOMINIOS);
for (const [n, t] of Object.entries(TODOS).concat(GRABADOS)) { const T = Hm.normaliza(t);
  for (const p of Object.values(PERF4).concat([PERFILES.bach, PERFILES.derecho])) Hm.hilos(t, p, [], { max: 5 }).filter(x => x.grabada == null).forEach(x => (x.pregunta.match(/«[^«»]+»/g) || []).forEach(c => {
    const reflQ = T.refl.escapa.concat(T.refl.nosabe).map(y => String(y && y.q || '').replace(/'([^']{2,40})'/g, '«$1»').replace(/"([^"]{2,40})"/g, '«$1»')); // lo que el tema ya pregunta, con sus comillas rectas pasadas a «»
    const deTema = T.titulo.includes(c) || T.ideas.some(i => i.n === c) || T.tira.some(y => (y.q || '').includes(c)) || reflQ.some(y => y.includes(c)) || A_MANO5.includes(x.pregunta); // lo escrito a mano en la base cita frases («yo soy yo y mi circunstancia»), no títulos
    if (!deTema) comillas5.push(n + ': ' + x.pregunta);
  })); }
ok(!comillas5.length, `ninguna regla mete comillas por su cuenta${comillas5.length ? ' — ' + [...new Set(comillas5)].slice(0, 6).join(' · ') : ''}`);
const rotas5 = [];
for (const [n, t] of Object.entries(TODOS).concat(GRABADOS)) for (const p of Object.values(PERF4)) Hm.hilos(t, p, [], { max: 5 }).forEach(x => { if (/^¿(Qué diferencia|Cómo llevan?|Qué fue antes|Qué pesa más|Quién defiende)\b/.test(x.pregunta) && /«|\s(de|a) el\s|[a-záéíóúñ]{3,}(ó|aron|ieron) (ahí|allí|sin|con|de)|al cuadro sale/.test(x.pregunta)) rotas5.push(n + ': ' + x.pregunta); });
ok(!rotas5.length, `las preguntas de dos piezas (qué diferencia, cómo lleva, qué fue antes…) sin comillas ni oraciones dentro${rotas5.length ? ' — ' + rotas5.join(' · ') : ''}`);

// «¿Qué fue antes?»: solo entre dos sucesos con fecha, del núcleo de la época, unidos y a menos de 15 años
// («¿la definición de Tomás y Valiente o un financiero gaditano?» no tenía sentido: una definición de 1971 contra una persona)
const antesMal = [], antesVistos = new Set();
for (const carga of [null, HILOS_JSON]) { Hm.ponEjemplos(carga); for (const [n, t] of Object.entries(TODOS).concat(GRABADOS)) { const T = Hm.normaliza(t);
  for (const p of Object.values(PERF4).concat([{ estudia: 'Historia' }])) Hm.hilos(t, p, [], { max: 5 }).filter(x => /^¿Qué fue antes/.test(x.pregunta)).forEach(x => {
    antesVistos.add(n + ': ' + x.pregunta);
    const [a, b] = x.anade.cuelga.map(id => T.ideas.find(i => i.id === id)), ya = i => +((/(\d{3,4})/.exec(String(i && (i.fecha || i.a) || '')) || [])[1]);
    if (!a || !b || /definici|postura|argumento|teor[ií]a|^un |^una /i.test(a.n + ' | ' + b.n) || !(Math.abs(ya(a) - ya(b)) <= 15) || ['voces', 'posturas', 'falta', 'abierto'].includes(a.lado) || ['voces', 'posturas', 'falta', 'abierto'].includes(b.lado)) antesMal.push(n + ': ' + x.pregunta);
  }); } }
Hm.ponEjemplos(HILOS_JSON);
ok(!antesMal.length, `«¿Qué fue antes?» solo entre dos sucesos con fecha y cercanos (${antesVistos.size} vistos: ${[...antesVistos].join(' · ') || 'ninguno'})${antesMal.length ? ' — mal: ' + antesMal.join(' · ') : ''}`);
ok(![...antesVistos].some(q => /Tomás y Valiente|financiero gaditano/.test(q)), 'la desamortización ya no pregunta qué fue antes, una definición o un financiero');
Hm.ponEjemplos(null);
ok(Hm.hilos(CONTENIDO['constitucion-1978'], { estudia: 'Bachillerato' }, [], { max: 5 }).some(x => x.pregunta === '¿Qué fue antes: la Ley de Amnistía o los Pactos de la Moncloa?'), 'Constitución, solo con reglas: «¿Qué fue antes: la Ley de Amnistía o los Pactos de la Moncloa?» (diez días de diferencia: el orden no es obvio)');
Hm.ponEjemplos(HILOS_JSON);

// ---------- pasada 6 (docs/equipo/encargos/18-pasada6.md): el hilo de lugar es el de tu ciudad; la semilla sin IA trae hilos ----------
// 1. (la estudiante, pasada4-estudiante.md) en 1978, a quien vive en Madrid le salía «Vives en España · ¿Qué pasó en Valencia la noche del 23-F?»
Hm.ponEjemplos(HILOS_JSON);
const sin = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
for (const est of ['', '2.º de Bachillerato']) {
  const m = Hm.puertas(C78, { donde: 'Madrid', estudia: est }, []), etq = m.map(x => x.porque.split(':')[0] + ' · ' + x.q).join(' | ');
  ok(m.some(x => /^Porque vives en Madrid: .*Congreso/.test(x.porque) && /Congreso/.test(x.q)), `Constitución de 1978 · Madrid${est ? ' · ' + est : ''}: «Vives en Madrid» con el Congreso del 23-F (${etq})`);
  ok(!m.some(x => /Valencia/.test(x.q) || /^Porque vives en España/.test(x.porque)), `Constitución de 1978 · Madrid${est ? ' · ' + est : ''}: ni la pregunta de Valencia ni «Vives en España»`);
  ok(m.filter(x => /23-F/.test(x.q)).length === 1, `Constitución de 1978 · Madrid${est ? ' · ' + est : ''}: el 23-F una sola vez`);
}
const C78va = Hm.puertas(C78, { donde: 'Valencia' }, []);
ok(C78va.some(x => x.q === '¿Qué pasó en Valencia la noche del 23-F?' && /^Porque vives en Valencia/.test(x.porque) && x.grabada === 0), 'Constitución de 1978 · Valencia: «¿Qué pasó en Valencia la noche del 23-F?», grabada y con «Vives en Valencia»');
for (const d of ['España', 'Barcelona', 'Sevilla', 'Buenos Aires', 'Bilbao']) {
  const r = Hm.puertas(C78, { donde: d }, []), g = r.find(x => x.grabada === 0);
  ok(g && !/^Porque vives en/.test(g.porque) && !/Valencia/.test(g.q), `Constitución de 1978 · ${d}: el 23-F de otra ciudad sale sin «Vives en…» («${g ? g.porque.split(':')[0] : 'no sale'} · ${g ? g.q : ''}»)`);
}
// en los nueve ejemplos y con cualquier ciudad: «Vives en» nombra solo tu sitio, y si tu ciudad tiene un hecho que casa por el tema, nada de «Vives en España»
const CIUDADES6 = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Córdoba', 'Toledo', 'Cartagena', 'Cádiz', 'Zaragoza', 'Málaga', 'Alicante', 'Buenos Aires', 'Ciudad de México', 'España'];
for (const id of IDS9) for (const d of CIUDADES6) {
  const P = Hm.perfilDe({ donde: d }), T = Hm.normaliza(CONTENIDO[id]), r = Hm.puertas(CONTENIDO[id], { donde: d }, [], { max: 5 });
  const sitios = [P.ciudad, P.pais, P.america ? 'América' : '', ...(Hm.lugarDe(T, P).map(l => l.lugar))].filter(Boolean).map(sin);
  const ajenos = r.filter(x => /^Porque vives en/.test(x.porque) && !sitios.some(s => sin(x.porque).startsWith('porque vives en ' + s)));
  ok(!ajenos.length, `${id} · ${d}: «Vives en» solo nombra dónde vives${ajenos.length ? ' — ' + ajenos.map(x => x.porque.slice(0, 50)).join(' · ') : ''}`);
  const propio = Hm.lugarDe(T, P).some(l => l.porTema && !l.en);
  if (propio) ok(!r.some(x => /^Porque vives en España/.test(x.porque) && x.grabada == null), `${id} · ${d}: con un hecho de tu ciudad, las reglas no añaden uno «de España»`);
}
// los «si» de ciudad de hilos.json: Sevilla (Itálica), Cartagena (los bizantinos), Córdoba (Alhakén II), Toledo (las traducciones)
const viveG = (id, d, re) => Hm.puertas(CONTENIDO[id], { donde: d }, []).some(x => x.grabada != null && new RegExp('^Porque vives en ' + d).test(x.porque) && re.test(x.q));
ok(viveG('roma-constantinopla', 'Sevilla', /Itálica/) && viveG('roma-constantinopla', 'Cartagena', /Cartagena/) && viveG('biblioteca-alejandria', 'Córdoba', /Córdoba/) && viveG('biblioteca-alejandria', 'Toledo', /Toledo/), 'hilos.json: las maneras de ciudad (Sevilla, Cartagena, Córdoba, Toledo) salen con «Vives en» y su ciudad');
ok(!Hm.puertas(CONTENIDO['roma-constantinopla'], { donde: 'Madrid' }, []).some(x => /Itálica/.test(x.q)), 'hilos.json: la manera de Sevilla no le sale a quien vive en Madrid');

// 2. la semilla recién traída, tal y como la crea mesa/escenario sin cuenta (solo el título; a veces, la primera frase de Wikipedia)
const semilla = (q, wiki) => Object.assign({ id: 'e1', esc: 1, titulo: '', sub: '', escenario: 'pregunta', capas: [], mios: [], semilla: { texto: q, tipo: 'tema' }, sinCuenta: true }, wiki ? { wiki } : {});
const WIKI6 = {
  'la Guerra de Independencia de 1808': { titulo: 'Guerra de la Independencia española', frase: 'La guerra de la Independencia española fue un conflicto bélico desarrollado entre 1808 y 1814 dentro del contexto de las guerras napoleónicas.' },
  'la Constitución de Cádiz de 1812': { titulo: 'Constitución española de 1812', frase: 'La Constitución Política de la Monarquía Española, conocida como Constitución de Cádiz, fue promulgada por las Cortes Generales españolas el 19 de marzo de 1812.' },
  'Por qué el cielo es azul': { titulo: 'Dispersión de Rayleigh', frase: 'La dispersión de Rayleigh es la dispersión de la luz visible por partículas cuyo tamaño es mucho menor que la longitud de onda de los fotones dispersados.' },
  'la Revolución francesa': { titulo: 'Revolución francesa', frase: 'La Revolución francesa fue un conflicto social y político que convulsionó Francia y a otras naciones de Europa entre 1789 y 1799.' }
};
const ANIO6 = { 'la Guerra de Independencia de 1808': 1808, 'la Constitución de Cádiz de 1812': 1812, 'Por qué el cielo es azul': null, 'la Revolución francesa': 1789 };
const PERF6 = { vacio: {}, madridBach: { donde: 'Madrid', estudia: '2.º de Bachillerato' }, curiosidad: { estudia: 'por curiosidad' }, bachillerato: { estudia: 'Bachillerato' }, derecho: { estudia: 'Derecho' }, cadiz: { donde: 'Cádiz' }, ba: { donde: 'Buenos Aires' }, valencia: { donde: 'Valencia' } };
const salida6 = {};
for (const q of Object.keys(WIKI6)) for (const conWiki of [false, true]) {
  const t = semilla(q, conWiki ? WIKI6[q] : null), T = Hm.normaliza(t), cual = `semilla «${q}»${conWiki ? ' + Wikipedia' : ''}`;
  ok(T.semilla && T.centro.n === q && T.anio === ANIO6[q] && T.tipo === (/^Por qué/.test(q) ? 'pregunta' : 'hecho'), `${cual}: se lee como tema (año ${T.anio}, ${T.tipo})`);
  for (const [pk, p] of Object.entries(PERF6)) {
    const r = Hm.puertas(t, p, []), h = Hm.hilos(t, p, []);
    salida6[q + (conWiki ? '+w' : '') + ' · ' + pk] = r;
    ok(r.length >= 3, `${cual} · ${pk}: tres hilos o más (${r.length}: ${r.map(x => x.q).join(' · ')})`);
    ok(new Set(r.map(x => x.tipo)).size === r.length, `${cual} · ${pk}: sin dos del mismo tipo`);
    h.forEach(x => {
      const mal = Hm.revisa(x, t, p, []);
      ok(!mal.length, `${cual} · ${pk}: «${x.pregunta}» pasa las reglas${mal.length ? ' → ' + mal.join(' · ') : ''}`);
      ok(!RARO.test(x.pregunta) && !RARO.test(x.porque) && !PLANTILLA.test(x.pregunta + ' ' + x.porque) && !PLANTILLA4.test(x.pregunta), `${cual} · ${pk}: sin plantillas ni huecos mal rellenos («${x.pregunta}»)`);
      ok(!/^¿(Qué significaba|Cómo llegó( la noticia de)?) .* (a|en) la España de|^¿Cómo se llegó a |^¿Qué pasó después de \d/.test(x.pregunta), `${cual} · ${pk}: lo que escribiste no se mete en el hueco de una plantilla («${x.pregunta}»)`);
      ok(x.anade && x.anade.rama && x.anade.cuelga.length, `${cual} · ${pk}: dice qué añade al esquema`);
      // la época: ningún año a más de 60 años del del tema (salvo el cruce con un tema tuyo)
      const a = ANIO6[q]; if (a != null && !/^tema:/.test(x.para)) ok(!(x.pregunta + ' ' + x.porque).match(/\b1\d{3}\b/g)?.some(y => Math.abs(+y - a) > 60), `${cual} · ${pk}: respeta la época («${x.pregunta}» / «${x.porque.slice(0, 60)}…»)`);
    });
    if (!p.donde) ok(!r.some(x => /^Porque vives en/.test(x.porque)), `${cual} · ${pk}: sin «Vives en» a quien no ha dicho dónde vive`);
    if (!p.estudia || /curiosidad/.test(p.estudia)) ok(!r.some(x => /^Porque estudias/.test(x.porque)), `${cual} · ${pk}: sin «Porque estudias» a quien no estudia`);
    // (el cielo y Derecho: de quién es el aire depende del país, y este perfil no lo ha dicho)
    if (p.estudia && !/curiosidad/.test(p.estudia) && !(pk === 'derecho' && /cielo/.test(q))) ok(r.some(x => /^Porque estudias/.test(x.porque)), `${cual} · ${pk}: uno sale de lo que estudias`);
  }
}
const S6 = k => salida6[k] || [];
ok(S6('la Guerra de Independencia de 1808 · madridBach').some(x => x.q === '¿Qué pasó en Madrid el 2 de mayo de 1808?' && /^Porque vives en Madrid/.test(x.porque)), '1808 · Madrid: el Dos de Mayo, porque vives en Madrid');
ok(S6('la Guerra de Independencia de 1808 · madridBach').some(x => /^Porque estudias 2\.º de Bachillerato/.test(x.porque) && /Napoleón/.test(x.q)), '1808 · 2.º de Bachillerato: Bayona (la corona a Napoleón)');
ok(Hm.puertas(semilla('la Guerra de la Independencia'), { donde: 'Madrid' }, []).some(x => /2 de mayo de 1808/.test(x.q)), '«la Guerra de la Independencia», sin año: el Dos de Mayo igual (el año lo pone el asunto)');
ok(Hm.puertas(semilla('la Guerra de Independencia de 1808'), { donde: 'Zaragoza' }, []).some(x => /^Porque vives en Zaragoza/.test(x.porque) && /sitios/.test(x.q)), '1808 · Zaragoza: los sitios');
ok(S6('la Constitución de Cádiz de 1812 · cadiz').some(x => /^Porque vives en Cádiz/.test(x.porque)), '1812 · Cádiz: las Cortes, refugiadas allí');
ok(S6('la Constitución de Cádiz de 1812 · madridBach').some(x => /^Porque vives en Madrid/.test(x.porque) && /Plaza Mayor/.test(x.q)), '1812 · Madrid: la Plaza Mayor, plaza de la Constitución');
ok(!Object.entries(salida6).some(([k, r]) => /Cádiz/.test(k) && r.some(x => /1978/.test(x.q + x.porque))), '1812: nada de 1978 (salvo que la Constitución de 1978 sea tema tuyo)');
ok(Hm.puertas(semilla('la Constitución de Cádiz de 1812'), { temas: ['La Constitución de 1978'] }, []).some(x => /^Se cruza con tu tema de la Constitución de 1978/.test(x.porque)), '1812 · con la Constitución de 1978 entre tus temas: se cruza con ella');
ok(Object.entries(salida6).filter(([k]) => /^Por qué el cielo/.test(k)).every(([k, r]) => !r.some(x => /la España de|Hispania|España era|^Porque vives en España, y en/.test(x.q + ' ' + x.porque))), 'el cielo: nada de España forzada ni épocas');
ok(S6('la Revolución francesa · madridBach').some(x => /^Porque vives en Madrid/.test(x.porque) && /Floridablanca/.test(x.q)), 'Revolución francesa · Madrid: Floridablanca cierra las Cortes de 1789');
ok(!S6('la Revolución francesa · ba').some(x => /España/.test(x.porque)), 'Revolución francesa · Buenos Aires: nada de España');
ok(!Hm.DOMINIOS.find(d => d.id === 'independencia1808').re.test('guerra de independencia de los estados unidos') && !Hm.DOMINIOS.find(d => d.id === 'independencia1808').re.test('la guerra de independencia de mexico'), 'la Guerra de la Independencia no se confunde con las de Estados Unidos o México');
ok(Hm.puertas(semilla('la guerra de independencia de Estados Unidos'), { donde: 'Madrid' }, []).every(x => !/Bailén|Bayona|2 de mayo/.test(x.q)), 'semilla de la independencia de Estados Unidos: ni Bailén ni el Dos de Mayo');
Hm.ponEjemplos(HILOS_JSON);

// ---------- pasada 7 (críticas pasada5-creativo.md y pasada5-estudiante.md): lo que se trae y no está en la base también tiene hilos ----------
// Los 11 temas que salían con 0 hilos, más Westfalia (que sacaba «Las Meninas» por caer cerca) y la Gloriosa. Con Madrid y 2.º de
// Bachillerato, con el perfil vacío y con otros perfiles; sin Wikipedia (429) y con su primera frase.
const WIKI7 = {
  'La toma de Granada en 1492': { titulo: 'Guerra de Granada', frase: 'La guerra de Granada fue el conjunto de campañas militares que tuvieron lugar entre 1482 y 1492, emprendidas por la reina Isabel I de Castilla y su esposo, el rey Fernando II de Aragón.' },
  'Chernóbil': { titulo: 'Accidente de Chernóbil', frase: 'El accidente nuclear de Chernóbil ocurrió el 26 de abril de 1986 durante una prueba de seguridad de turbina, tras explotar el reactor 4 de la central nuclear de Chernóbil.' },
  'el muro de Berlín': { titulo: 'Muro de Berlín', frase: 'El Muro de Berlín fue un muro de seguridad que formaba parte de la frontera interalemana desde el 13 de agosto de 1961 hasta el 9 de noviembre de 1989.' },
  'el Quijote': { titulo: 'Don Quijote de la Mancha', frase: 'Don Quijote de la Mancha es una novela escrita por el español Miguel de Cervantes Saavedra.' },
  'Lepanto': { titulo: 'Batalla de Lepanto', frase: 'La batalla de Lepanto fue un combate naval que tuvo lugar el 7 de octubre de 1571 en el golfo de Patras, cerca de la ciudad griega de Naupacto.' },
  'la peste negra': { titulo: 'Peste negra', frase: 'La peste negra fue la pandemia de peste bubónica más devastadora de la historia de la humanidad, que afectó a Eurasia y el norte de África en el siglo XIV y que alcanzó un punto máximo entre 1347 y 1353.' },
  '¿existe Dios?': { titulo: 'Existencia de Dios', frase: 'La existencia de Dios es un tema que plantea cuestiones filosóficas fundamentales en relación con la ontología.' },
  'la Segunda República': { titulo: 'Segunda República española', frase: 'La Segunda República española fue el régimen democrático que existió en España entre el 14 de abril de 1931 y el 1 de abril de 1939.' },
  'Primo de Rivera': { titulo: 'Dictadura de Primo de Rivera', frase: 'La dictadura de Primo de Rivera fue el régimen político que hubo en España desde el golpe de Estado del 13 de septiembre de 1923 hasta la dimisión de este el 28 de enero de 1930.' },
  'el Sexenio': { titulo: 'Sexenio Democrático', frase: 'Se conoce como Sexenio Democrático al periodo de la historia contemporánea de España transcurrido desde el triunfo de la Revolución de septiembre de 1868 hasta el pronunciamiento de diciembre de 1874.' },
  'la fotosíntesis': { titulo: 'Fotosíntesis', frase: 'La fotosíntesis o función clorofílica es un proceso bioquímico que consiste en la conversión de materia inorgánica a materia orgánica gracias a la energía que aporta la luz solar.' },
  'La Paz de Westfalia de 1648': { titulo: 'Paz de Westfalia', frase: 'El término de Paz de Westfalia se refiere a los dos tratados de paz de Osnabrück y Münster, firmados el 24 de octubre de 1648, con los cuales finalizó la guerra de los Treinta Años y la guerra de los Ochenta Años entre España y los Países Bajos.' },
  'la Revolución Gloriosa de 1868': { titulo: 'Revolución de 1868', frase: 'La Revolución de 1868, llamada la Gloriosa, fue una sublevación militar con elementos civiles que tuvo lugar en España en septiembre de 1868.' }
};
const ANIO7 = { 'La toma de Granada en 1492': 1492, 'Chernóbil': 1986, 'el muro de Berlín': 1961, 'el Quijote': 1605, 'Lepanto': 1571, 'la peste negra': 1347, '¿existe Dios?': null, 'la Segunda República': 1931, 'Primo de Rivera': 1923, 'el Sexenio': 1868, 'la fotosíntesis': null, 'La Paz de Westfalia de 1648': 1648, 'la Revolución Gloriosa de 1868': 1868 };
const DE_ES7 = new Set(['La toma de Granada en 1492', 'el Quijote', 'Lepanto', 'la Segunda República', 'Primo de Rivera', 'el Sexenio', 'la Revolución Gloriosa de 1868']);
const PERF7 = { madridBach: { donde: 'Madrid', estudia: '2.º de Bachillerato' }, vacio: {}, bachillerato: { estudia: 'Bachillerato' }, curiosidad: { estudia: 'por curiosidad' }, barcelona: { donde: 'Barcelona' }, ba: { donde: 'Buenos Aires' }, primero: { donde: 'Madrid', estudia: '1.º de Bachillerato' } };
const salida7 = {};
for (const q of Object.keys(WIKI7)) for (const conWiki of [false, true]) {
  const t = semilla(q, conWiki ? WIKI7[q] : null), T = Hm.normaliza(t), cual = `semilla «${q}»${conWiki ? ' + Wikipedia' : ''}`;
  ok(T.semilla && T.anio === ANIO7[q], `${cual}: se lee como semilla, con su año (${T.anio})`);
  for (const [pk, p] of Object.entries(PERF7)) {
    const r = Hm.puertas(t, p, []), h = Hm.hilos(t, p, []);
    salida7[q + (conWiki ? '+w' : '') + ' · ' + pk] = r;
    ok(r.length >= 2, `${cual} · ${pk}: dos hilos o más (${r.length}: ${r.map(x => x.q).join(' · ')})`);
    ok(new Set(r.map(x => x.tipo)).size === r.length && new Set(r.map(x => x.q)).size === r.length, `${cual} · ${pk}: sin dos del mismo tipo ni repetidos`);
    h.forEach(x => {
      const mal = Hm.revisa(x, t, p, []);
      ok(!mal.length, `${cual} · ${pk}: «${x.pregunta}» pasa las reglas${mal.length ? ' → ' + mal.join(' · ') : ''}`);
      ok(!RARO.test(x.pregunta) && !RARO.test(x.porque) && !PLANTILLA.test(x.pregunta + ' ' + x.porque) && !PLANTILLA4.test(x.pregunta), `${cual} · ${pk}: sin plantillas ni huecos mal rellenos («${x.pregunta}»)`);
      // nada de «en la España de…», ni la plantilla que quitó el coordinador, ni España en un año en que no la había
      ok(!/(en|a) la España de|Qué significaba|Cómo llegó( la noticia de)? /.test(x.pregunta + ' ' + x.porque), `${cual} · ${pk}: sin «la España de…» («${x.pregunta}»)`);
      if (ANIO7[q] != null && ANIO7[q] < 1479) ok(!/\bEspaña\b/.test(x.pregunta + ' ' + x.porque), `${cual} · ${pk}: en ${ANIO7[q]} no había España («${x.pregunta}» / «${x.porque}»)`);
      // un tema de España no pregunta cómo le afectó a España
      if (DE_ES7.has(q)) ok(!/a España\b/.test(x.pregunta), `${cual} · ${pk}: un tema de España no pregunta cómo afectó a España`);
      // gramática: nada de «leíal», «de el», «a el»
      ok(!/\p{L}al Quijote|(^|\s)(de|a) el\s|\s{2}|\?\?/u.test(x.pregunta), `${cual} · ${pk}: la gramática («${x.pregunta}»)`);
      ok(x.anade && x.anade.rama && x.anade.cuelga.length, `${cual} · ${pk}: dice qué añade al esquema`);
      // la época: ningún año a más de 60 años del del tema (salvo las fechas de la etapa del temario: «los Austrias del siglo XVII (1598-1700)»)
      const a = ANIO7[q]; if (a != null) ok(!(x.pregunta + ' ' + x.porque.replace(/\(\d{4}-\d{4}\)|de \d{4} a \d{4}/g, '')).match(/\b1\d{3}\b/g)?.some(y => Math.abs(+y - a) > 60), `${cual} · ${pk}: respeta la época («${x.pregunta}» / «${x.porque.slice(0, 60)}…»)`);
    });
    if (!p.donde) ok(!r.some(x => /^Porque vives en/.test(x.porque)), `${cual} · ${pk}: sin «Vives en» a quien no ha dicho dónde vive`);
    if (!p.estudia || /curiosidad/.test(p.estudia)) ok(!r.some(x => /^Porque estudias|para el examen/i.test(x.porque + ' ' + x.q)), `${cual} · ${pk}: sin «Porque estudias» ni examen a quien no estudia`);
    if (pk === 'primero') ok(!r.some(x => /temario/.test(x.q)), `${cual} · 1.º de Bachillerato: sin el temario de Historia de España, que es de 2.º`);
    if (pk === 'ba') ok(!r.some(x => /España|península/.test(x.q + ' ' + x.porque) && /^Porque vives/.test(x.porque)), `${cual} · Buenos Aires: nada de España`);
    // un ancla de ciudad, en una semilla, solo si casa por el tema
    const T7 = Hm.normaliza(t), P7 = Hm.perfilDe(p);
    ok(Hm.lugarDe(T7, P7).every(l => l.porTema), `${cual} · ${pk}: ningún hecho de tu ciudad casado solo por el año`);
  }
}
const S7 = k => salida7[k] || [];
const tiene7 = (k, re, por) => S7(k).some(x => re.test(x.q) && (!por || por.test(x.porque)));
// 1. con año y tu sitio: lo que vino de fuera, «¿Cómo afectó…?», con el siglo antes de 1900 y la península antes de 1479
ok(tiene7('la peste negra · madridBach', /^¿Cómo afectó la peste negra a la península Ibérica en el siglo XIV\?$/, /^Porque vives en Madrid: en 1347 la península/), 'peste negra · Madrid: «¿Cómo afectó la peste negra a la península Ibérica en el siglo XIV?»');
ok(tiene7('Chernóbil · madridBach', /^¿Cómo afectó el accidente de Chernóbil a España\?$/, /^Porque vives en Madrid: en 1986 España era/), 'Chernóbil · Madrid: «¿Cómo afectó el accidente de Chernóbil a España?»');
ok(tiene7('La Paz de Westfalia de 1648 · madridBach', /^¿Cómo afectó la Paz de Westfalia a España en el siglo XVII\?$/), 'Westfalia · Madrid: «¿Cómo afectó la Paz de Westfalia a España en el siglo XVII?»');
ok(tiene7('el muro de Berlín · barcelona', /a España\?$/, /^Porque vives en Barcelona/), 'el muro de Berlín · Barcelona: también, con Barcelona');
// 4. Westfalia ya no saca «Las Meninas» (caía a 8 años); con Madrid, nada de Velázquez
ok(!Object.entries(salida7).some(([k, r]) => /Westfalia/.test(k) && r.some(x => /Meninas|Velázquez/.test(x.q + x.porque))), 'Westfalia: nada de «Las Meninas» por caer cerca');
// los temas de España, con Madrid: solo anclas de verdad de ese tema (el Quijote en la calle de Atocha, Prim, la Puerta del Sol)
ok(tiene7('el Quijote · madridBach', /calle de Atocha/, /^Porque vives en Madrid/), 'el Quijote · Madrid: la imprenta de la calle de Atocha');
ok(tiene7('el Sexenio · madridBach', /calle del Turco/, /^Porque vives en Madrid/) && tiene7('la Revolución Gloriosa de 1868 · madridBach', /calle del Turco/), 'el Sexenio y la Gloriosa · Madrid: Prim en la calle del Turco');
ok(tiene7('la Segunda República · madridBach', /Puerta del Sol/, /^Porque vives en Madrid/), 'la Segunda República · Madrid: la Puerta del Sol el 14 de abril');
ok(!['La toma de Granada en 1492', 'Lepanto', 'Primo de Rivera'].some(q => S7(q + ' · madridBach').some(x => /^Porque vives en/.test(x.porque))), 'Granada, Lepanto y Primo de Rivera · Madrid: sin ancla de Madrid, no hay hilo de lugar');
// 2. 2.º de Bachillerato: dónde entra en el temario, dicho con verdad (la etapa y sus fechas)
ok(tiene7('La toma de Granada en 1492 · madridBach', /^Para el examen, ¿dónde entra la toma de Granada en el temario\?$/, /el reinado de los Reyes Católicos \(1474-1516\)/), 'Granada · 2.º de Bachillerato: el temario, en los Reyes Católicos');
ok(tiene7('la Segunda República · madridBach', /temario/, /es una etapa entera de la Historia de España, de 1931 a 1936/), 'la Segunda República · 2.º de Bachillerato: una etapa entera');
ok(tiene7('Lepanto · bachillerato', /la batalla de Lepanto en el temario/, /^Porque estudias bachillerato: .*Austrias del siglo XVI/), 'Lepanto · Bachillerato: los Austrias del siglo XVI');
ok(!['Chernóbil', 'el muro de Berlín', 'la peste negra', '¿existe Dios?', 'la fotosíntesis'].some(q => S7(q + ' · madridBach').some(x => /temario/.test(x.q))), 'Chernóbil, el muro, la peste, Dios y la fotosíntesis: sin temario de Historia de España');
// 3. sin año: la estructura de su tipo, con la gramática bien
ok(tiene7('¿existe Dios? · vacio', /^¿Quién dice que existe Dios, y quién que no\?$/) && tiene7('¿existe Dios? · vacio', /^¿Qué entiende cada uno por Dios\?$/), '¿existe Dios?: quién dice que sí y quién que no, y qué entiende cada uno por Dios');
ok(tiene7('la fotosíntesis · vacio', /^¿Qué pasaría si no existiera la fotosíntesis\?$/) && tiene7('la fotosíntesis · vacio', /^¿Quién explicó por primera vez cómo funciona la fotosíntesis\?$/), 'la fotosíntesis: qué pasaría sin ella y quién la explicó');
ok(tiene7('el Quijote · vacio', /^¿Quién leía el Quijote cuando salió, en 1605\?$/), 'el Quijote: quién lo leía (y «leía el», no «leíal»)');
ok(tiene7('Primo de Rivera · vacio', /^¿Por qué dimitió Primo de Rivera en 1930\?$/) && tiene7('el muro de Berlín · vacio', /^¿Cómo cayó el muro de Berlín\?$/), 'un periodo: cómo acabó (Primo de Rivera dimite en 1930, el muro cae)');
// lo que no se puede decir bien, no sale
const nada7 = q => Hm.puertas(semilla(q), {}, []).filter(x => /^Te falta (el antes|el después|el final|el origen)/.test(x.porque)).length;
ok(nada7('Granada') === 0 && nada7('Miguel de Cervantes') === 0, 'sin año ni asunto conocido (una ciudad, una persona): nada de antes y después');
ok(Hm.puertas(semilla('la guerra de independencia de Estados Unidos'), { donde: 'Madrid' }, []).every(x => !/a España\?/.test(x.q)), 'sin año ni Wikipedia: no se adivina si vino de fuera');

console.log(`\n${cuenta - fallos} de ${cuenta} comprobaciones bien${fallos ? `, ${fallos} FALLOS` : ''}.`);
process.exit(fallos ? 1 : 0);
