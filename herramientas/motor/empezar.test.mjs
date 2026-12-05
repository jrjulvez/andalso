// Prueba de motor/empezar.js (reconoce, empezar, incorporaEnProyecto, nuevoProyecto, aNucleo2 y la nota del corrector), sin IA real.
// Uso: node herramientas/motor/empezar.test.mjs
import { createRequire } from 'module';
import fs from 'fs';
import { RECORRIDOS, respuesta, lee } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const E = require('../../motor/empezar.js'), S = require('../../motor/separar.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05', raiz = new URL('../../', import.meta.url);
const ejemplo = () => JSON.parse(fs.readFileSync(new URL('app/datos/ejemplo-euribor.json', raiz))).tema;

// ---------- reconoce: los 34 casos del banco, los seis de 05 § 2 y los trece de 07 § 2 ----------
const BANCO = JSON.parse(fs.readFileSync(new URL('herramientas/banco/empezar-casos.json', raiz))).casos;
const malBanco = BANCO.filter(c => E.reconoce({ texto: c.comienzo }, { hoy: HOY }).puerta !== c.camino).map(c => c.id);
ok(!malBanco.length, `reconoce: los ${BANCO.length} casos del banco dan su puerta${malBanco.length ? ' (fallan: ' + malBanco.join(', ') + ')' : ''}`);
const malSeis = RECORRIDOS.filter(r => E.reconoce(r.comienzo, { hoy: HOY }).puerta !== r.puerta).map(r => r.id);
ok(!malSeis.length, `reconoce: los seis recorridos de 05 § 2${malSeis.length ? ' (fallan: ' + malSeis.join(', ') + ')' : ''}`);
const TRECE = [['https://www.bbvamijubilacion.es/blog/las-pensiones-contributivas-subiran-un-35-en-2027/', 'separar'], ['⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4 % y en enero las cuotas suben 300 euros al mes. Pasadlo.', 'separar'], [{ imagen: { tipo: 'image/png', datos: 'iVBORw0KGgo' } }, 'separar'], ['«Lo que no te mata te hace más fuerte», de Nietzsche', 'separar'], ['Esto del euríbor es como en 2008', 'separar'], ['¿Por qué el BCE no sube los tipos si la inflación está al 4 %?', 'desgranar'], ['Creo que los veranos son cada vez más largos', 'desgranar'], ['Anoche vi Atrapado en el tiempo y no me la quito de la cabeza', 'desgranar'], ['La caída de Constantinopla', 'desgranar'], ['Tema 5 de la oposición: no distingo bien una ley orgánica de un real decreto-ley', 'desgranar'], ['Real Madrid 1–2 Alavés', 'desgranar'], ['El Madrid recompra a Nico Paz por 9 millones', 'separar'], ['Navidad en Madrid con dos niños de 6 y 9 años, del 26 al 30 de diciembre', 'desgranar']];
const malTrece = TRECE.filter(([c, p]) => E.reconoce(typeof c === 'string' ? { texto: c } : c, { hoy: HOY }).puerta !== p).map(([c]) => JSON.stringify(c).slice(0, 40));
ok(!malTrece.length, `reconoce: los trece comienzos de 07 § 2${malTrece.length ? ' (fallan: ' + malTrece.join(' | ') + ')' : ''}`);
const cita = E.reconoce(RECORRIDOS.find(r => r.id === 'cita').comienzo);
ok(cita.puerta === 'separar' && cita.tipo === 'cita' && cita.duda, 'la cita con película: se separa la firma y queda el interruptor (duda)');
ok(E.reconoce({ texto: 'Los embalses de Cataluña están por debajo del 20 %' }).duda && E.reconoce({ texto: '«En un lugar de la Mancha…» ¿de dónde es?' }).duda, 'cuando chocan dos reglas: duda');
ok(JSON.stringify(E.reconoce({ texto: 'Navidad en Madrid con niños, del 20 de diciembre al 6 de enero' }, { hoy: HOY }).fechas) === '{"desde":"2026-12-20","hasta":"2027-01-06"}', 'un plan: las fechas, con el año que toca');
ok(E.reconoce({ texto: 'Tema 7: las Cortes de Cádiz' }).modo === 'estudiar' && E.reconoce({ texto: 'El café' }).modo === 'informarme', 'reconoce el modo estudio');

// ---------- empezar ----------
const sinIA = await E.empezar(null, { texto: 'El café' }, {});
ok(sinIA.error === 'sin IA' && sinIA.puerta === 'desgranar', 'sin o.llama: { error: "sin IA" }, y la puerta ya se sabe');
const memo = new Map(), cache = { get: k => memo.get(k), put: (k, v) => { memo.set(k, v); } };
const W = RECORRIDOS.find(r => r.id === 'whatsapp');
// la consulta fija de la serie (motor/fijas.js, 11c) es otra llamada: aquí solo se cuentan las de separar y desgranar
const FJ = require('../../motor/fijas.js');
let llamadas = 0; const llama = async c => { if (c.system !== FJ.SISTEMA) llamadas++; return respuesta(W.ia); };
const r1 = await E.empezar(null, W.comienzo, { hoy: HOY, llama, cache, lee });
ok(r1.puerta === 'separar' && r1.proyecto.nucleo === 2 && r1.proyecto.hechos.length === 3 && r1.entrada.afirmaciones.length === 4, 'empezar sin proyecto: una galerada (proyecto sin guardar) con su entrada completa');
ok(r1.entrada.afirmaciones[0].hecho === 'H1' && r1.proyecto.hechos[0].comprobado && r1.proyecto.hechos[0].origen === 'separar', 'cada afirmación apunta a su hecho; el hecho dice cuándo se comprobó y de dónde salió');
ok(r1.opciones.length >= 3 && r1.opciones.length <= 5, `empezar devuelve opciones (${r1.opciones.length})`);
ok(r1.proyecto.voces.length === 1 && r1.proyecto.paja.length >= 3 && r1.proyecto.hilos.length === 5, 'voces, paja e hilos al proyecto');
const r2 = await E.empezar(ejemplo(), W.comienzo, { hoy: HOY, llama, cache });
ok(llamadas === 1 && r2.coste.cache && r2.coste.usd === 0, 'la misma entrada otra vez: sale de la caché, sin llamar');
ok(r2.proyecto.id === 'tema-euribor-01' || r2.proyecto.titulo === ejemplo().titulo, 'con un proyecto: se incorpora a ese proyecto');
const r3 = await E.empezar(null, W.comienzo, { hoy: HOY, llama, cache, puerta: 'desgranar' });
ok(llamadas === 2 && r3.puerta === 'desgranar', 'el interruptor cambia la puerta (y no usa la caché de la otra)');

// ---------- incorporaEnProyecto: el 3,314 % cuatro veces, un solo hecho ----------
const g = (en, url, corrige, de) => ({ enunciado: en, fuentes: [{ medio: S.medioDe(url), url, fecha: '2026-12-01', tipo: S.tipoFuente(url) }], de: de || ['a1'], corrige: corrige ? 'a1' : '', also: false, corto: 'Euríbor de noviembre', cifra: { valor: 3.314, unidad: '%' }, fecha: '2026-11' });
const sepDe = (id, grano) => ({ tipo: 'mensaje', original: 'x', de_que_va: '', estado: null, afirmaciones: [{ id: 'a1', texto: 'x', veredicto: grano[0].corrige ? 'no es así' : 'es así', fuentes: grano[0].fuentes, hecho: grano[0].enunciado }], grano, dicho: [], paja: [], hilos: [], entrada: { id, cuando: '2026-12-0' + id.slice(-1) + 'T10:00:00Z' } });
let p = E.nuevoProyecto({ titulo: 'El euríbor y tu hipoteca' }); const p0 = JSON.stringify(p);
const llegadas = [sepDe('e1', [g('El euríbor cerró noviembre de 2026 en el 3,314 %.', 'https://www.bde.es/nota', true)]), sepDe('e2', [g('El euríbor de noviembre se situó en el 3,314 %, el más alto del año.', 'https://www.expansion.com/a')]), sepDe('e3', [g('La media del euríbor en noviembre fue del 3,314 %.', 'https://www.rtve.es/b')]), sepDe('e4', [g('El euríbor marca en noviembre un 3,314 %.', 'https://elpais.com/c')])];
for (const s of llegadas) p = (await E.incorporaEnProyecto(p, s)).proyecto;
const h = p.hechos[0];
ok(p.hechos.length === 1 && h.fuentes.length === 4 && h.desmiente === 1 && h.vistas.length === 4 && h.estado === 'confirmado', `el 3,314 % que llega cuatro veces es un solo hecho, con sus 4 fuentes y desmiente: 1`);
ok(p.entradas.length === 4 && p.entradas.every(e => e.afirmaciones && e.original === 'x' && e.puerta === 'separar'), 'cada entrada queda completa');
ok(JSON.stringify(E.nuevoProyecto({ titulo: 'El euríbor y tu hipoteca' })).length === p0.length && p.mod > 0 && p.actualizado, 'no muta lo que recibe; pone actualizado y mod');
const arbitra = async () => ({ content: [{ type: 'text', text: '<json>{"relacion":"actualiza","porque":"otro mes"}</json>' }] });
const pOct = (await E.incorporaEnProyecto(E.nuevoProyecto(), sepDe('e5', [Object.assign(g('La media del euríbor de octubre fue del 3,1 %.', 'https://www.bde.es/oct'), { cifra: { valor: 3.1, unidad: '%' }, fecha: '2026-10' })]))).proyecto;
const antes = JSON.stringify(pOct);
const pNov = (await E.incorporaEnProyecto(pOct, sepDe('e6', [g('La media del euríbor de noviembre fue del 3,314 %.', 'https://www.bde.es/nov')]), { llama: arbitra })).proyecto;
ok(pNov.hechos[0].estado === 'superado' && pNov.relaciones.length === 1 && pNov.relaciones[0].tipo === 'actualiza' && pNov.relaciones[0].de === 'H2' && pNov.relaciones[0].a === 'H1' && pNov.relaciones[0].sostiene === 'fuente' && !('relaciones' in pNov.hechos[0]) && JSON.stringify(pOct) === antes, 'no muta el proyecto que recibe; las relaciones de la memoria («actualiza») pasan a proyecto.relaciones');

// ---------- los recorridos con IA simulada: piezas y obra empezada ----------
const pl = RECORRIDOS.find(r => r.id === 'plan'), rp = await E.empezar(null, pl.comienzo, { hoy: HOY, llama: async () => respuesta(pl.ia) });
ok(rp.proyecto.obras[0].id === 'O1' && rp.proyecto.obras[0].fondo.desde === '2026-12-20' && rp.proyecto.forma === 'dias', 'el plan: la obra empezada (días) entra en el proyecto con sus fechas');
const cort = rp.proyecto.piezas.find(z => z.nombre === 'Cortylandia');
ok(cort && cort.hechos.length === 1 && rp.proyecto.hechos.find(x => x.id === cort.hechos[0]).piezas.includes(cort.id), 'las piezas y sus hechos se apuntan unos a otros por id');
const es = RECORRIDOS.find(r => r.id === 'estudio'), re = await E.empezar(null, es.comienzo, { hoy: HOY, llama: async () => respuesta(es.ia) });
ok(re.proyecto.modo === 'estudiar' && re.proyecto.voces.length === 2 && re.proyecto.paja.length === 0 && re.proyecto.obras[0].apartados.length === 4, 'el tema de estudio: modo estudiar, voces como contenido, epígrafes vacíos');

// ---------- la nota del corrector (contrato § 6.6): sale del estado de los hechos ----------
const n1 = E.nota(r1.proyecto, r1.entrada.id);
ok(n1.texto === 'Dos cifras no son así y el resto es opinión o pide reenviarlo. El euríbor cerró noviembre de 2026 en el 3,314 % (Banco de España, confirmado), no en el 4 %. Para una hipoteca de 150.000 € a 25 años, la cuota sube entre 89 y 103 euros al mes, no 300 €; eso lo da una sola fuente.', `nota con la plantilla del apartado C, con la cifra vista en su fuente: «${n1.texto}»`);
ok(r1.proyecto.hechos[0].verificada === true && /bde\.es/.test(r1.proyecto.hechos[0].verificada_en) && r1.proyecto.hechos[0].serie === 'euribor', 'el 3,314 % se ha visto en la nota del Banco de España (escrita «3.314%», en inglés): verificada');
const sinLeer = await E.empezar(null, W.comienzo, { hoy: HOY, llama: async () => respuesta(W.ia) });
ok(/3,314 % \(Banco de España, por comprobar\), no en el 4 %\./.test(E.nota(sinLeer.proyecto, sinLeer.entrada.id).texto) && sinLeer.proyecto.hechos[0].verificada === null && sinLeer.proyecto.hechos[0].estado === 'confirmado', 'sin poder leer la fuente: verificada null, el estado no cambia y la nota dice «por comprobar», nunca «confirmado»');
const falso = JSON.parse(JSON.stringify(W.ia)); falso.afirmaciones[0].porque = 'La media fue del 3,347 %.'; falso.afirmaciones[0].hecho.enunciado = 'El euríbor cerró noviembre de 2026 en el 3,347 %, según el Banco de España.'; falso.afirmaciones[0].hecho.cifra.valor = 3.347;
const rf = await E.empezar(null, W.comienzo, { hoy: HOY, lee, llama: async () => respuesta(falso) });
const hf = rf.proyecto.hechos.find(x => x.cifra && x.cifra.valor === 3.347), nf = E.nota(rf.proyecto, rf.entrada.id).texto;
ok(hf && hf.verificada === false && hf.estado !== 'confirmado' && /3,347 %.*está por comprobar/.test(nf) && !/3,347 %[^.]*confirmado/.test(nf), `el 3,347 % de la primera vuelta: no está en la nota del Banco de España → verificada false, deja de estar confirmado (${hf && hf.estado}) y la nota dice «por comprobar»`);
// lo que la nota tiene que decir de cada dato bueno, sacado aparte del estado y del recuento de fuentes (fase 4: cuadran entre sí)
const FRASE = { confirmado: 'confirmado)', 'fuentes menores': 'solo lo dan fuentes menores', 'en disputa': 'está en disputa', superado: 'ya lo ha superado' };
const frase = h => { if (h.verificada === false) return 'está por comprobar'; if (h.provisional && h.estado !== 'confirmado' && h.verificada !== true) return 'está por comprobar'; if (h.estado === 'confirmado') return h.verificada === true ? 'confirmado)' : 'por comprobar)'; if (h.estado !== 'sin confirmar') return FRASE[h.estado]; const r = S.recuento(h.fuentes); return r.n === 1 ? 'lo da una sola fuente' : r.medios === 1 ? 'lo da un solo medio' : r.buenas === 1 ? 'una fuente de referencia' : 'una fuente menor'; };
let notas = 0, malas = [];
for (const f of fs.readdirSync(new URL('docs/banco/', raiz)).filter(f => /^separar-.*\.json$/.test(f))) {
  const j = JSON.parse(fs.readFileSync(new URL('docs/banco/' + f, raiz)));
  let pb = E.nuevoProyecto();
  for (const r of (j.resultados || []).filter(r => r && r.sep)) {
    const x = await E.incorporaEnProyecto(pb, r.sep); pb = x.proyecto; const n = E.nota(pb, x.informe.entrada); notas++;
    n.hechos.forEach(hh => { const real = pb.hechos.find(y => y.id === hh.id); const otras = ['confirmado)', 'por comprobar)', 'está por comprobar', 'lo da una sola fuente', 'lo da un solo medio', 'una fuente de referencia', 'una fuente menor', 'solo lo dan fuentes menores', 'está en disputa', 'ya lo ha superado'].filter(v => v !== frase(real) && !frase(real).includes(v) && !v.includes(frase(real))); if (!n.texto.includes(frase(real)) || (n.hechos.length === 1 && otras.some(v => n.texto.includes(v)))) malas.push(f + ':' + r.id); if (/confirmado\)/.test(n.texto) && real.verificada !== true && n.hechos.length === 1) malas.push(f + ':' + r.id + ' (confirmado sin verificar)'); });
  }
}
ok(notas > 20 && !malas.length, `la nota nunca contradice el estado del grano ni dice «confirmado» de un dato sin verificar (${notas} entradas del banco${malas.length ? '; fallan ' + malas.join(', ') : ''})`);

// ---------- aNucleo2 (contrato § 7) ----------
const e2 = E.aNucleo2(ejemplo());
ok(e2.nucleo === 2 && Array.isArray(e2.obras) && !('noticias' in e2) && e2.modo === 'informarme' && Array.isArray(e2.piezas) && e2.n === 32 && e2.hechos.length === 11, 'el ejemplo del núcleo 1 pasa al 2 (obras, modo, piezas, n)');
ok(E.aNucleo2(e2).hechos.length === 11 && E.aNucleo2(e2).nucleo === 2, 'un proyecto del núcleo 2 se queda como está');
const mesa = { id: 't1', titulo: 'El apagón', modo: 'estudio', creado: '2026-11-01T00:00:00Z', bloques: [
  { id: 'b1', sec: 'pasa', titulo: 'Se fue la luz', texto: 'El 28 de abril de 2025 hubo un apagón en la península.', fuentes: [{ t: 'REE', u: 'https://www.ree.es/x' }, ['El País', 'https://elpais.com/y']], rel: [{ con: 'b2', tipo: 'explica', porque: 'mío' }, { con: 'b3', tipo: 'amplia' }] },
  { id: 'b2', sec: 'cambia', titulo: 'Se vuelve a encender', texto: 'La luz volvió por la noche.', fuentes: [{ t: 'RTVE', u: 'https://www.rtve.es/z' }] },
  { id: 'b3', sec: 'falta', titulo: 'Mi duda', texto: 'No sé si fue por las renovables.', fuentes: [] }],
  notas: [{ id: 'n1', x: 0, y: 0, txt: 'Preguntar en clase' }], caminos: [{ tipo: 'contrasta', q: '¿Qué dicen los informes?' }] };
const pm = E.aNucleo2(mesa);
ok(pm.nucleo === 2 && pm.id === 'mesa-t1' && pm.modo === 'estudiar' && pm.hechos.length === 2 && pm.hechos.every(x => x.origen === 'tuyo') && pm.hechos[0].estado === 'sin confirmar' && pm.hechos[1].estado === 'sin confirmar', 'un tema de la Mesa: bloques con fuente → hechos tuyos con el estado de sus fuentes (REE no es organismo oficial: sin confirmar)');
ok(pm.notas.length === 2 && pm.relaciones.length === 1 && pm.relaciones[0].sostiene === 'tuya' && pm.hilos.length === 1, 'sin fuente → notas; sus relaciones → tuyas; sus caminos → hilos');
const esc = { id: 'x9', esc: 1, escenario: 'campo', titulo: 'Mi once', capas: [{ id: 'c1', q: '¿Cómo jugaría el Madrid?', titulo: 'El once', elementos: [{ id: 'j1', n: 'Nico Paz', tipo: 'jugador', px: 50, py: 60 }, { id: 'j2', n: 'Estadio', tipo: 'lugar', lat: 40.45, lon: -3.69 }] }], mios: [{ n: 'Mi suplente' }] };
const pe = E.aNucleo2({ temas: [esc] })[0];
ok(pe.entradas[0].tipo === 'pregunta' && pe.entradas[0].puerta === 'desgranar' && pe.piezas.length === 3 && pe.piezas.every(z => !z.hechos.length) && pe.piezas[2].origen === 'tuyo', 'un escenario: sus preguntas → entradas; sus elementos → piezas sin hechos (sin comprobar)');
ok(pe.obras[0].tipo === 'lamina' && pe.obras[0].forma === 'campo' && pe.obras[0].sitios[0].x === 50 && E.aNucleo2(Object.assign({}, esc, { escenario: 'museo' })).obras[0].forma === 'sala' && E.aNucleo2(Object.assign({}, esc, { escenario: 'constelacion' })).obras.length === 0, 'el escenario da la forma de la obra (campo, sala; constelación, ninguna)');

// ---------- la nota junta sus partes en minúscula a partir de la segunda (aviso de las láminas: «… y Dos opiniones») ----------
const af = (v, clase) => ({ texto: 'algo', veredicto: v, clase: clase || 'hecho' });
const pn = { entradas: [{ id: 'E1', afirmaciones: [af('no es así', 'cifra'), af('dicho'), af('dicho'), af('sin fuente'), af('sin fuente'), af('sin fuente')] }], hechos: [] };
const tn = E.nota(pn, 'E1').texto;
ok(tn === 'Una cifra no es así, tres no tienen fuente y el resto es opinión.', `la nota, sin mayúsculas a media frase: «${tn}»`);
const pn2 = { entradas: [{ id: 'E1', afirmaciones: [af('es así'), af('es así'), af('dicho'), af('dicho')] }], hechos: [] };
ok(E.nota(pn2, 'E1').texto === 'Dos son así y el resto es opinión.', 'la primera parte empieza en mayúscula y la segunda no');
ok(E._.junta(['una opinión', 'Dos opiniones', 'INE sin fuente', 'Athletic, sin confirmar']) === 'una opinión, dos opiniones, INE sin fuente y Athletic, sin confirmar', 'al juntar, las siglas y los nombres propios se respetan');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
