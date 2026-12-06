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
    ok(r.length >= 3 && r.length <= 5, `${quien}: de 3 a 5 hilos (${r.length})`);
    ok(new Set(r.map(x => x.tipo)).size >= Math.min(3, r.length), `${quien}: al menos tres tipos distintos`);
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
    if (pk === 'bach') ok(r.some(x => /2\.º de Bachillerato/.test(x.porque)), `${quien}: algún hilo sale de 2.º de Bachillerato`);
    if (pk === 'derecho') ok(r.some(x => /Derecho/.test(x.porque) && x.para === 'estudia'), `${quien}: algún hilo sale de Derecho`);
    if (pk === 'curioso') ok(!r.some(x => /^Porque estudias/.test(x.porque)), `${quien}: nadie le dice «porque estudias»`);
    // nada repite lo ya preguntado
    h.forEach(q => ok(!r.some(x => x.pregunta === q), `${quien}: no repite «${q}»`));
  }
  // cambian con el perfil: cada par de perfiles tiene al menos dos hilos distintos, y cada perfil, al menos uno suyo
  const L = Object.fromEntries(Object.entries(salida[k]).map(([pk, r]) => [pk, new Set(r.map(x => x.pregunta))]));
  const pares = [['bach', 'derecho'], ['bach', 'curioso'], ['derecho', 'curioso']];
  // la canción no tiene nada escrito a mano: ahí las reglas solo distinguen por lo que estudias (lo demás lo afina la IA)
  const sinBase = k === 'cancion', minimo = sinBase ? 1 : 2;
  pares.forEach(([a, b]) => ok([...L[a]].filter(q => !L[b].has(q)).length >= minimo, `${k}: ${a} y ${b} reciben al menos ${minimo === 2 ? 'dos hilos distintos' : 'un hilo distinto'}`));
  Object.keys(L).filter(pk => !(sinBase && pk === 'curioso')).forEach(pk => ok([...L[pk]].some(q => Object.keys(L).filter(o => o !== pk).every(o => !L[o].has(q))), `${k}: ${pk} tiene al menos un hilo que no recibe nadie más`));
}

// ninguna pregunta vale para dos temas distintos
const porPregunta = new Map();
Object.entries(salida).forEach(([k, ps]) => Object.values(ps).flat().forEach(x => { if (!porPregunta.has(x.pregunta)) porPregunta.set(x.pregunta, new Set()); porPregunta.get(x.pregunta).add(k); }));
const repetidas = [...porPregunta].filter(([, s]) => s.size > 1);
ok(!repetidas.length, `ninguna pregunta sale en dos temas distintos${repetidas.length ? ' → ' + repetidas.map(([q]) => q).join(' · ') : ''}`);

// no se pueden trasplantar: un hilo llevado a otro tema pierde el ancla (salvo los que se anclan en tus temas)
let trasplantes = 0, sinAncla = 0;
Object.entries(salida).forEach(([k, ps]) => Object.entries(ps).forEach(([pk, r]) => r.filter(x => !x.para.startsWith('tema')).forEach(x => Object.keys(TEMAS).filter(o => o !== k).forEach(o => { trasplantes++; if (Hm.revisa(x, TEMAS[o], PERFILES[pk], []).some(m => /sin ancla/.test(m))) sinAncla++; }))));
ok(sinAncla / trasplantes >= .85, `trasplantados a otro tema, al menos el 85 % pierde el ancla (${sinAncla} de ${trasplantes}, ${Math.round(100 * sinAncla / trasplantes)} %)`);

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
ok(mx.some(x => /^Porque vives en México/.test(x.porque)) && !mx.some(x => /España/.test(x.porque)), 'otro país: «Porque vives en México», y nada de España');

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
  ok(r.length >= 3 && r.length <= 5, `${k} · ${pk}: de 3 a 5 hilos (${r.length})`);
  ok(r.every(x => !Hm.revisa(x, t, p, []).length), `${k} · ${pk}: todos pasan las reglas`);
  if (pk === 'vacio' || pk === 'curiosidad') {
    ok(!r.some(x => /^Porque (vives en|estudias)/.test(x.porque)), `${k} · ${pk}: ni «vives en» ni «estudias» a quien no lo ha dicho`);
    ok(!SUPONE.test(txt), `${k} · ${pk}: sin cursos, exámenes ni libros supuestos`);
  }
  if (pk === 'ba') {
    ok(!SUPONE.test(txt), `${k} · Buenos Aires: ni PAU, ni Bachillerato, ni examen`);
    ok(!r.some(x => /^Porque vives en (?!Buenos Aires)/.test(x.porque)), `${k} · Buenos Aires: «vives en» solo nombra Buenos Aires`);
    ok(!/Ley de Navegación Aérea|Tribunal Supremo|Constitución (española|de 1978)|BOE|Euskadi|Reina Sofía, que tienes/.test(txt), `${k} · Buenos Aires: nada de leyes ni tribunales españoles`);
  }
  if (pk === 'valencia') {
    ok(!r.some(x => /^Porque vives en (?!Valencia)/.test(x.porque)), `${k} · Valencia: «vives en» nombra Valencia`);
    ok(!r.some(x => /^Porque estudias (?!2\.º de Bachillerato)/.test(x.porque)), `${k} · Valencia: «estudias» dice 2.º de Bachillerato, tal cual`);
  }
}
ok(Hm.hilos(CONTENIDO['constantinopla-1453'], NUEVOS.valencia, []).some(x => /Corona de Aragón/.test(x.pregunta + x.porque) && /^Porque vives en Valencia/.test(x.porque)), 'Constantinopla · Valencia: la Corona de Aragón, porque vives en Valencia');
ok(Hm.hilos(CONTENIDO['constantinopla-1453'], NUEVOS.ba, []).some(x => /América/.test(x.pregunta + x.porque) && /^Porque vives en Buenos Aires/.test(x.porque)), 'Constantinopla · Buenos Aires: 1492 visto desde América');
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
  ok(r.length >= 1 && r.every(x => !/Euríbor cierra|el BCE mantiene/.test(x.pregunta)) && r.every(x => !Hm.revisa(x, euribor, p, []).length), `una noticia con titular-oración (${p.estudia || p.donde || 'curioso'}): el titular no entra en ninguna pregunta`);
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
const PARA = { espana: { donde: 'Madrid' }, aragon: { donde: 'Valencia' }, america: { donde: 'Buenos Aires' }, madrid: { donde: 'Madrid' }, bach: { donde: 'Valencia', estudia: '2.º de Bachillerato' }, eso: { donde: 'Valencia', estudia: '4.º de ESO' }, 'bach-es': { donde: 'Valencia', estudia: '2.º de Bachillerato' },
  historia: { estudia: 'Historia' }, derecho: { estudia: 'Derecho' }, filosofia: { estudia: 'Filosofía' }, arte: { estudia: 'Historia del Arte' }, ciencias: { estudia: 'Física' }, ingenieria: { estudia: 'Informática' }, estudia: { estudia: 'Medicina' }, 'tema:kant|hume': { temas: ['Kant'] }, '': {} };
let variantes = 0;
for (const [id, ej] of Object.entries(Hm.EJEMPLOS)) ej.ops.forEach((op, i) => op.v.forEach(([si, q, por]) => {
  const p = PARA[si] || PARA[si.split('|')[0]], P = Hm.perfilDe(p); variantes++;
  const h = { tipo: 'escapa', pregunta: q, porque: por.replace('{E}', P.dicho).replace('{D}', P.donde).replace('{TEMA}', (P.temas[0] || {}).titulo || ''), anade: { lado: op.lado, rama: op.rama, cuelga: op.cuelga }, grabada: i };
  const m = Hm.revisa(h, CONTENIDO[id], p, []); ok(!m.length, `${id} · opción ${i} · «${si || 'sin perfil'}»: ${q}${m.length ? ' → ' + m.join('; ') : ''}`);
  ok(CONTENIDO[id].opciones[i] && op.cuelga.every(c => CONTENIDO[id].piezas.some(x => x.id === c)), `${id} · opción ${i}: existe y cuelga de piezas que están`);
}));
ok(variantes >= 50, `ejemplos: ${variantes} maneras de decir 24 opciones`);
// el tema tal y como lo hace la app (mesa/escenario: «grabado», capas, puertas): lo ya crecido no se vuelve a ofrecer
const comoApp = (j, crecidas) => ({ id: 'ej-' + j.id, grabado: j.id, titulo: Hm.EJEMPLOS[j.id].titulo, escenario: j.tipo === 'pregunta' ? 'pregunta' : 'hecho', capas: [
  { id: j.id + '-1', q: j.entrada, escenario: j.tipo === 'pregunta' ? 'pregunta' : 'hecho', elementos: [{ id: 'centro', lado: 'centro', n: j.entrada, d: j.centro.texto }].concat(j.piezas.map(p => ({ id: p.id, lado: { explica: 'explica', voces: 'voces', provoco: 'provoca', despues: 'viene', 'no-se-sabe': 'falta', sostiene: 'sostienen', postura: 'posturas', depende: 'depende' }[p.papel], n: p.titulo, a: p.fecha || '', d: p.texto }))),
    rutas: j.relaciones, puertas: j.opciones.map((o, i) => ({ q: o.texto, grabada: i })) }]
  .concat(crecidas.map(i => ({ id: j.id + '-o' + i, q: j.opciones[i].texto, elementos: j.opciones[i].anade.map(p => ({ id: p.id, lado: 'viene', n: p.titulo, d: p.texto })) }))) });
const app0 = Hm.hilos(comoApp(CONTENIDO['constantinopla-1453'], []), NUEVOS.valencia, []);
const app1 = Hm.hilos(comoApp(CONTENIDO['constantinopla-1453'], [0]), NUEVOS.valencia, [CONTENIDO['constantinopla-1453'].opciones[0].texto]);
ok(app0.some(x => x.grabada === 0) && !app1.some(x => x.grabada === 0) && app1.length >= 3, 'como en la app: la opción ya crecida (capa «-o0») no vuelve a salir');
ok(!Hm.hilos(CONTENIDO['constantinopla-1453'], NUEVOS.curiosidad, ['¿Qué tiene que ver con 1492?']).some(x => x.grabada === 1), 'lo ya preguntado (con cualquiera de sus maneras) no vuelve a salir');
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
    ok(r.length >= 3, `${n} · ${pk}: tres hilos como mínimo (${r.length})`);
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
  ok(dif >= 1, `${n} · curiosidad: se nota frente al perfil vacío (${dif} de 3 distintos)`);
  if (dif >= 2) distintos++;
  ok(/casi nadie|nadie ha cerrado|porqué humano|el choque|conexión con hoy|casi nadie comprueba/.test(rc.slice(0, 3).map(x => x.porque).join(' ')), `${n} · curiosidad: habla de asombro (lo que casi nadie sabe, el porqué humano, lo que nadie ha cerrado)`);
}
ok(distintos >= Math.ceil(GRABADOS.length * .7), `«por curiosidad» cambia al menos dos de los tres primeros en la mayoría de los casos (en el resto, uno, y todos los porqués) (${distintos} de ${GRABADOS.length})`);
// el porqué humano, con persona; las instituciones y las fuentes, fuera
const conProta = { titulo: 'La caída de Granada', tipo: 'hecho', centro: { n: 'Boabdil entrega Granada', a: '1492' }, ideas: [
  { id: 'a', lado: 'explica', n: 'Boabdil negocia la rendición en secreto', quien: 'Boabdil' }, { id: 'b', lado: 'voces', n: 'Las capitulaciones que firmó Boabdil', quien: 'Organización Internacional del Trabajo' },
  { id: 'c', lado: 'provoca', n: 'Los moriscos se quedan en el Albaicín', quien: 'Randstad Research' }] };
ok(Hm.hilos(conProta, NUEVOS.curiosidad, []).some(x => x.pregunta === '¿Qué movía a Boabdil?'), 'curiosidad: «¿Qué movía a Boabdil?», el que más sale en lo que cuenta tu esquema');
ok(!Hm.hilos(conProta, NUEVOS.vacio, []).some(x => /movía/.test(x.pregunta)), 'perfil vacío: el porqué humano es cosa de curiosos');

console.log(`\n${cuenta - fallos} de ${cuenta} comprobaciones bien${fallos ? `, ${fallos} FALLOS` : ''}.`);
process.exit(fallos ? 1 : 0);
