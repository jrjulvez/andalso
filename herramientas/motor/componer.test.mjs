// Prueba de motor/componer.js y motor/relacionar.js sobre el tema de ejemplo real. Uso: node herramientas/motor/componer.test.mjs
import { createRequire } from 'module';
import { readFileSync } from 'fs';
const require = createRequire(import.meta.url);
const C = require('../../motor/componer.js'), R = require('../../motor/relacionar.js');
const tema = JSON.parse(readFileSync(new URL('../../app/datos/ejemplo-euribor.json', import.meta.url))).tema;
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const noticia = (parrafos, extra) => Object.assign({ titular: 'El euríbor sube al 3,3 %, no al 4 %', entradilla: '', seleccion: ['H1', 'H2', 'H5', 'H28'], apartados: [{ titulo: 'Qué ha pasado', parrafos }], nosabe: ['Qué hará el BCE en marzo.'] }, extra || {});

const buena = noticia([
  { texto: 'El euríbor cerró noviembre en el 3,314 %, su máximo del año, según el Banco de España.', hechos: ['H1'] },
  { texto: 'Hace un año estaba en el 2,217 %.', hechos: ['H5'] },
  { texto: 'Para una hipoteca de 150.000 € a 25 años, la cuota subiría entre 89 y 103 euros al mes, según varios medios.', hechos: ['H2'] },
  { texto: 'Detrás está la inflación de la zona euro, del 4 % en octubre.', hechos: ['H28'] }
]);
const r1 = C.comprueba(tema, buena);
ok(r1.ok, 'noticia correcta pasa' + (r1.ok ? '' : ': ' + JSON.stringify(r1.problemas)));
ok(!C.comprueba(tema, noticia([{ texto: 'El euríbor está en el 4 % y la cuota sube 300 euros.', hechos: ['H1'] }])).ok, 'cifra inventada (4 % y 300 €) no pasa');
ok(C.comprueba(tema, noticia([{ texto: 'El euríbor llegó al 3,3 % en noviembre.', hechos: ['H1'] }])).ok, 'cifra redondeada (3,3 de 3,314) pasa');
ok(!C.comprueba(tema, noticia([{ texto: 'El euríbor cerró noviembre en el 3,314 %.', hechos: [] }])).ok, 'párrafo sin hecho no pasa');
ok(!C.comprueba(tema, noticia([{ texto: 'El BCE se reúne el 17 de diciembre.', hechos: ['H3'] }])).ok, 'hecho que no elegiste no pasa');
ok(!C.comprueba(tema, noticia([{ texto: 'Los bancos se están forrando a nuestra costa con el euríbor.', hechos: ['H1'] }])).ok, 'lo dicho como hecho no pasa');
ok(C.comprueba(tema, noticia([{ texto: 'El mensaje dice que los bancos se están forrando a nuestra costa.', hechos: ['H1'] }])).ok, 'lo dicho atribuido pasa');
const disputa = Object.assign({}, tema, { hechos: tema.hechos.map(h => h.id === 'H2' ? Object.assign({}, h, { estado: 'en disputa' }) : h) });
ok(!C.comprueba(disputa, noticia([{ texto: 'La cuota subirá 89 euros al mes.', hechos: ['H2'] }])).ok, 'hecho en disputa contado como cerrado no pasa');
ok(C.comprueba(disputa, noticia([{ texto: 'Las estimaciones no coinciden: entre 89 y 103 euros al mes.', hechos: ['H2'] }])).ok, 'hecho en disputa contado como abierto pasa');
ok(!C.comprueba(tema, noticia(buena.apartados[0].parrafos, { titular: 'El euríbor, al 5 %' })).ok, 'cifra inventada en el titular no pasa');
ok(C.comprueba(tema, noticia(buena.apartados[0].parrafos, { nosabe: [] })).avisos.some(a => a.tipo === 'lo que no se sabe'), 'avisa si no dice qué falta por saber');

const t1 = R.tuya(tema, 'H32', 'H1', 'explica', 'la inflación empuja al BCE y el euríbor lo descuenta');
ok(t1.relacion && t1.relacion.sostiene === 'tuya' && t1.tema.relaciones.length === tema.relaciones.length + 1 && tema.relaciones.length === 10, 'relación tuya añadida sin tocar el tema original');
ok(R.tuya(t1.tema, 'H32', 'H1', 'explica').error, 'no repite una relación');
ok(R.tuya(tema, 'H1', 'H1', 'explica').error && R.tuya(tema, 'H1', 'X', 'explica').error && R.tuya(tema, 'H1', 'H2', 'causa').error, 'rechaza sí misma, hecho inexistente y tipo inventado');
ok(R.quita(t1.tema, t1.relacion.id).relaciones.length === 10, 'quita la relación');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
