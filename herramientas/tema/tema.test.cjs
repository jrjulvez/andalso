// Pruebas del cimiento. Uso: node herramientas/tema/tema.test.cjs
const T = require('../../motor/tema.js'), ok = (c, m) => { if (!c) { console.error('FALLA:', m); process.exitCode = 1; } else console.log('bien:', m); };
const rompe = (f, m) => { try { f(); ok(false, m); } catch (e) { ok(true, m); } };
const E = (que, ops, x) => Object.assign({ que, medio: que, fecha: '2026', ops }, x || {});
let t = T.nuevo('x', 'Prueba');
t = T.digiere(t, E('A', [{ op: 'pregunta', id: 'p', texto: '¿P?' }, { op: 'pregunta', id: 'r', texto: '¿R?' }, { op: 'pregunta', id: 'h', texto: '¿H?', padre: 'p' }, { op: 'hecho', id: 'a', texto: 'a vale 1', valor: '1' }, { op: 'cuelga', hecho: 'a', de: 'h', sentido: 'si' }, { op: 'respuesta', de: 'h', texto: 'Sí', apoyos: ['a'], tumbaria: 'otra cosa' }, { op: 'respuesta', de: 'p', texto: 'Sí', apoyos: ['a'], tumbaria: 'otra cosa' }, { op: 'sintesis', texto: 'S', apoyos: ['p'] }]));
ok(T.seguridad(t, 'h').grado === 'lo dice uno solo', 'una fuente es una fuente');
let u = T.digiere(t, E('B', [{ op: 'repite', hecho: 'a' }])); ok(T.seguridad(u, 'h').grado === 'lo dice uno solo' && u.hechos.a.fuentes.length === 2, 'repetir el mismo origen no da más seguridad');
u = T.digiere(u, E('C', [{ op: 'repite', hecho: 'a', origen: 'C' }])); ok(T.seguridad(u, 'h').grado === 'apunta a eso', 'un origen independiente, sí');
u = T.digiere(t, E('D', [{ op: 'actualiza', hecho: 'a', texto: 'a vale 2', valor: '2' }])); ok(u.preguntas.h.revisar && u.preguntas.p.revisar && u.sintesis.revisar, 'si un hecho se mueve, caen por revisar la respuesta, la de arriba y la síntesis'); ok(!u.preguntas.r.revisar, 'y lo que no dependía de él, no'); ok(u.hechos.a.historia[0].valor === '1', 'se guarda lo que era antes');
rompe(() => T.digiere(t, E('F', [{ op: 'respuesta', de: 'p', texto: 'x', apoyos: ['nada'], tumbaria: 'y' }])), 'no se puede responder con un hecho que no existe');
rompe(() => T.digiere(T.digiere(t, E('G', [{ op: 'caduca', hecho: 'a', porque: 'z' }])), E('H', [{ op: 'respuesta', de: 'p', texto: 'x', apoyos: ['a'], tumbaria: 'y' }])), 'ni con uno que ya no vale');
rompe(() => T.digiere(t, E('I', [{ op: 'respuesta', de: 'p', texto: 'x', apoyos: ['a'] }])), 'ni sin decir qué la tumbaría');
const antes = JSON.stringify(t); try { T.digiere(t, E('J', [{ op: 'hecho', id: 'b', texto: 'b' }, { op: 'cuelga', hecho: 'zz', de: 'p', sentido: 'si' }])); } catch (e) {} ok(JSON.stringify(t) === antes, 'si algo falla, no entra a medias');
let w = T.digiere(T.nuevo('y', 'Y'), E('K', [{ op: 'pregunta', id: 'p', texto: '¿P?' }])); ['1', '2', '3'].forEach(k => { w = T.digiere(w, E(k, [{ op: 'hecho', id: 'o' + k, texto: 'temor ' + k, tipo: 'opinion', origen: k }, { op: 'cuelga', hecho: 'o' + k, de: 'p', sentido: 'si' }])); }); ok(T.seguridad(w, 'p').grado === 'apunta a eso', 'tres opiniones no hacen una certeza');
