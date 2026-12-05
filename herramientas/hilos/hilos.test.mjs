// Prueba de motor/hilos.js, sin red y sin IA real. Uso: node herramientas/hilos/hilos.test.mjs
// Los seis tipos de entrada de docs/equipo/CONCEPTO.md, «Las Meninas» y «¿por qué el cielo es azul?» (el fundador:
// «vale para todo»), una canción sin nada escrito a mano en la base de reglas y un concepto de física, cada uno con tres
// perfiles: un estudiante de 2.º de Bachillerato, una universitaria de Derecho y un curioso sin estudios declarados.
// Comprueba: de 3 a 5 hilos, tipos distintos, el «porque» con su apertura, nada genérico, que cambian con el perfil,
// que no se pueden trasplantar a otro tema, el historial, las tres formas de tema, el prompt y la lectura de la IA.
import { createRequire } from 'module';
import { TEMAS, PERFILES, HISTORIAL } from './datos.mjs';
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
ok(Hm.revisa(malo('¿Qué dice el Derecho romano de las murallas de Constantinopla?', 'Porque estudias Derecho romano.'), TEMAS.hecho, PERFILES.curioso).some(m => /no estudia/.test(m)), 'revisa tira «porque estudias» a quien no estudia');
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
ok(Hm.normaliza(TEMAS.hecho).centro.id === 'centro' && Hm.normaliza(TEMAS.hecho).ideas.length === 14, 'escenario: el centro y las 14 piezas de Constantinopla');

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

console.log(`\n${cuenta - fallos} de ${cuenta} comprobaciones bien${fallos ? `, ${fallos} FALLOS` : ''}.`);
process.exit(fallos ? 1 : 0);
