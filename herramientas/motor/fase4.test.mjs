// Prueba de los arreglos del motor de la fase 4 (docs/equipo/REVISION-FASE3.md: arreglos 3, 4 y 10, y la nota del apartado C), sin IA real.
// Uso: node herramientas/motor/fase4.test.mjs
import { createRequire } from 'module';
import fs from 'fs';
import { RECORRIDOS, respuesta, lee } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const C = require('../../motor/componer.js'), E = require('../../motor/empezar.js'), S = require('../../motor/separar.js'), F = require('../../motor/fijas.js'), SER = require('../../motor/series.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05', raiz = new URL('../../', import.meta.url);
const crudo = () => JSON.parse(fs.readFileSync(new URL('app/datos/ejemplo-euribor.json', raiz))).tema;
const ej = E.aNucleo2(crudo());

// ---------- arreglo 4: la revisión de Tu noticia deja desmentir la cifra que llegó ----------
const nt = (titular, parrafos, seleccion) => ({ titular, entradilla: '', seleccion, apartados: [{ titulo: 'Qué ha pasado', parrafos }], nosabe: ['Qué hará el BCE en marzo.'] });
const p1 = [{ texto: 'El euríbor cerró noviembre en el 3,314 %, según el Banco de España.', hechos: ['H1'] }];
const r1 = C.comprueba(ej, nt('El euríbor no se ha disparado al 4 %', p1, ['H1']));
ok(r1.ok, `el titular «El euríbor no se ha disparado al 4 %» pasa: el 4 % es lo que llegó y H1 lo corrige${r1.ok ? '' : ' (' + JSON.stringify(r1.problemas) + ')'}`);
ok(C.comprueba(ej, nt('El euríbor, en el 3,314 %', [{ texto: 'Cerró noviembre en el 3,314 %, no en el 4 % que decía el mensaje.', hechos: ['H1'] }], ['H1'])).ok, 'en un párrafo: «en el 3,314 %, no en el 4 %» pasa si el párrafo cita el hecho que lo corrige');
ok(C.comprueba(ej, nt('Lo que sube la cuota', [{ texto: 'La cuota no sube 300 euros al mes: sube entre 89 y 103.', hechos: ['H2'] }], ['H2'])).ok, '«La cuota no sube 300 euros»: el 300 de la segunda afirmación, negado y citando su hecho, pasa');
const r5 = C.comprueba(ej, nt('El euríbor no ha llegado al 5 %', p1, ['H1']));
const t5 = r5.problemas.find(x => x.tipo === 'cifra');
ok(!r5.ok && t5 && t5.texto === 'El 5 % no sale de ningún hecho que hayas elegido.' && t5.donde === 'en el titular', `una cifra inventada sigue bloqueada aunque se niegue, y se dice con su unidad: «${t5 && t5.texto}» · ${t5 && t5.donde}`);
const r4 = C.comprueba(ej, nt('El euríbor, al alza', [{ texto: 'El euríbor está en el 4 % y la cuota sube 300 euros.', hechos: ['H1'] }], ['H1']));
const t4 = r4.problemas.filter(x => x.tipo === 'cifra').map(x => x.texto);
ok(!r4.ok && t4.includes('El 4 % no sale de ningún hecho que cite este párrafo.') && t4.includes('Los 300 € no salen de ningún hecho que cite este párrafo.'), `lo que llegó, sin negar, sigue bloqueado: ${t4.join(' | ')}`);
const r6 = C.comprueba(ej, nt('El euríbor, hace un año', [{ texto: 'Hace un año estaba en el 2,217 %, no en el 4 %.', hechos: ['H5'] }], ['H5']));
ok(!r6.ok && r6.problemas.some(x => /^El 4 %/.test(x.texto)), 'el 4 % negado no vale si el párrafo no cita el hecho que lo corrige (H5 no corrige nada)');
ok(r4.problemas.every(x => x.tipo !== 'cifra' || x.donde === '«Qué ha pasado», primer párrafo'), `el sitio se dice como lo diría una persona: «${r4.problemas[0] && r4.problemas[0].donde}»`);
ok(C.comprueba(ej, nt('El euríbor', p1, ['H1'])).avisos.length === 0 && C.comprueba(ej, Object.assign(nt('El euríbor', p1, ['H1']), { nosabe: [] })).avisos.some(a => a.texto === 'Quedan preguntas abiertas: ponlas en «Lo que no se sabe».') === (ej.hilos.some(h => h.estado === 'abierto')), 'el aviso de lo que no se sabe, con el texto del apartado C');
ok(C.nombraCifra({ n: 3.314, unidad: '%' }) === 'El 3,314 %' && C.nombraCifra({ n: 1810, unidad: '' }, true) === 'El año 1810' && C.nombraCifra({ n: 25, unidad: 'puntos básicos' }) === 'Los 25 puntos básicos', 'la cifra con su unidad: «El 3,314 %», «El año 1810», «Los 25 puntos básicos»');

// ---------- arreglo 3: el estado y el recuento cuadran; las voces con nombre solo cuentan nombres ----------
const F_ = u => ({ medio: S.medioDe(u), url: u, tipo: S.tipoFuente(u) });
const casos = [
  [['https://www.expansion.com/a', 'https://www.rankia.com/b'], 'sin confirmar', '2 fuentes'],
  [['https://www.rankia.com/a', 'https://www.rankia.com/b'], 'sin confirmar', '2 fuentes (mismo origen)'],
  [['https://www.rankia.com/a'], 'sin confirmar', '1 fuente'],
  [['https://www.rankia.com/a', 'https://www.roams.es/b'], 'fuentes menores', '2 fuentes'],
  [['https://www.expansion.com/a', 'https://www.elpais.com/b'], 'confirmado', '2 fuentes'],
  [['https://www.rankia.com/a', 'https://www.rankia.com/b', 'https://www.roams.es/c'], 'fuentes menores', '3 fuentes de 2 medios']];
const malEst = casos.filter(([us, e, t]) => { const h = { enunciado: 'El euríbor sube', fuentes: us.map(F_) }; h.estado = S.estadoHecho(h); return S.lineaEstado(h) !== `${e} · ${t}`; });
ok(!malEst.length, `estado y recuento: «sin confirmar · 2 fuentes (mismo origen)», «fuentes menores» solo con más de una${malEst.length ? ' (fallan: ' + malEst.map(c => c[0].join(',')).join(' | ') + ')' : ''}`);
ok(S.estadoHecho({ enunciado: 'El euríbor cerró en el 3,347 %', fuentes: [F_('https://www.bde.es/x'), F_('https://www.elpais.com/y')], verificada: false }) === 'sin confirmar', 'con la cifra sin ver en sus fuentes, «sin confirmar» (antes «una fuente» con dos fuentes al lado)');
ok(ej.hechos.every(h => h.estado !== 'una fuente') && ej.hechos.find(h => h.id === 'H2').estado === 'sin confirmar' && ej.hechos.find(h => h.id === 'H6').estado === 'sin confirmar' && ej.hechos.find(h => h.id === 'H28').estado === 'fuentes menores', 'el ejemplo, al día: ninguna «una fuente»; «fuentes menores» solo con dos webs menores distintas (H28), no con una (H6)');
// sobre todo el banco: ningún estado choca con su recuento
let vistos = 0; const choques = [];
for (const f of fs.readdirSync(new URL('docs/banco/', raiz)).filter(f => /^separar-.*\.json$/.test(f))) {
  let pb = E.nuevoProyecto();
  for (const r of (JSON.parse(fs.readFileSync(new URL('docs/banco/' + f, raiz))).resultados || []).filter(r => r && r.sep)) pb = (await E.incorporaEnProyecto(pb, r.sep)).proyecto;
  pb.hechos.forEach(h => { vistos++; const rc = S.recuento(h.fuentes); if (h.estado === 'una fuente' || (h.estado === 'fuentes menores' && rc.medios < 2)) choques.push(f + ':' + h.id); });
}
ok(vistos > 50 && !choques.length, `en los ${vistos} hechos del banco, el estado nunca contradice el recuento${choques.length ? ' (chocan: ' + choques.slice(0, 5).join(', ') + ')' : ''}`);
ok(S.quienDe('Autor anónimo del mensaje de WhatsApp') === '' && S.quienDe('el autor del mensaje') === '' && S.quienDe('Autor de la columna de opinión') === '' && S.quienDe('sin firma') === '', 'un autor anónimo no es un nombre');
ok(S.quienDe('Pablo Vega, experto de Roams') === 'Pablo Vega, experto de Roams' && S.quienDe('HelpMyCash') === 'HelpMyCash' && S.quienDe('Autor de Cien años de soledad, Gabriel García Márquez') !== '', 'un nombre sigue siéndolo');
const cv = E.cuentaVoces(ej);
ok(cv.conNombre === 2 && cv.sinFirma === 3 && cv.texto === '2 voces con nombre y 3 opiniones sin firma', `las voces del ejemplo, contadas bien: «${cv.texto}»`);
ok(E.cuentaVoces({ voces: ej.voces.filter(v => v.entrada === 'euribor-whatsapp') }).texto === '2 opiniones sin firma', 'las dos del mensaje de WhatsApp: «2 opiniones sin firma», nunca «2 voces con nombre»');
const W = RECORRIDOS.find(r => r.id === 'whatsapp');
const rw = await E.empezar(null, W.comienzo, { hoy: HOY, lee, llama: async () => respuesta(W.ia) });
ok(rw.proyecto.voces.length === 1 && rw.proyecto.voces[0].quien === '', 'al separar, «el autor del mensaje» queda sin firma: nace bien en el motor');

// ---------- la plantilla de empezar.nota (apartado C) ----------
const nw = E.nota(ej, 'euribor-whatsapp').texto;
ok(/^Dos cifras no son así y el resto es opinión\. /.test(nw), `el resumen: «${nw.split('. ')[0]}.»`);
ok(/El euríbor cerró noviembre de 2026 en el 3,314 %, su máximo anual \(Banco de España, confirmado\), no en el 4 %\./.test(nw), 'el dato bueno, con el organismo y su estado entre paréntesis y la cifra que llegó: «… (Banco de España, confirmado), no en el 4 %»');
ok(/ronda los 89–103[ \u00a0]€ al mes, no los 300[ \u00a0]€; eso solo lo respalda una fuente de referencia\./.test(nw) && !/una sola fuente/.test(nw), 'la cuota: lo que dice de sus fuentes cuadra con su recuento (3 fuentes, una de referencia), no «una sola fuente»');
ok(!/dato bueno|está confirmado|\bH\d+\b|USD|motor/.test(nw), 'sin «dato bueno», sin «está confirmado», sin ids ni palabras de dentro');
// una sola fuente de verdad: entonces sí «eso lo da una sola fuente»
ok(/no 300 €; eso lo da una sola fuente\./.test(E.nota(rw.proyecto, rw.entrada.id).texto), 'con una sola fuente, «eso lo da una sola fuente»');
const na = E.nota(ej, 'euribor-elpais').texto;
ok(!/ no un 25 %/.test(na), 'lo que es «a medias» no se niega: no sale «no un 25 %»');

// ---------- arreglo 10: la pregunta del repaso sale del enunciado ----------
const h1 = ej.hechos.find(h => h.id === 'H1');
ok(h1.pregunta === '¿En cuánto cerró el euríbor en noviembre de 2026?', `H1: «${h1.pregunta}»`);
ok(ej.hechos.filter(h => h.pregunta).every(h => S.preguntaOK(h.pregunta, h) && !/qué cifra va con/i.test(h.pregunta)), 'ninguna pregunta lleva su respuesta ni es la plantilla «¿Qué cifra va con…?»');
const P = (enunciado, cifra, fecha) => S.preguntaDe({ enunciado, cifra, fecha: fecha || '' });
ok(P('Para una hipoteca de 150.000 € a 25 años, la cuota sube entre 89 y 103 euros al mes.', { valor: 89, hasta: 103, unidad: '€/mes' }) === '¿Cuánto sube la cuota para una hipoteca de 150.000 € a 25 años?', 'una horquilla: «¿Cuánto sube la cuota para una hipoteca de 150.000 € a 25 años?»');
ok(P('Las Cortes tuvieron 308 diputados.', { valor: 308, unidad: 'diputados' }) === '¿Cuántos diputados tuvieron las Cortes?', 'un recuento: «¿Cuántos diputados tuvieron las Cortes?»');
ok(P('La Constitución se promulgó el 19 de marzo de 1812, día de San José; por eso la llamaron «la Pepa».', null, '1812-03-19') === '¿Cuándo se promulgó la Constitución?', 'una fecha (estudio): «¿Cuándo se promulgó la Constitución?»');
ok(P('Cortylandia, en El Corte Inglés de Preciados, funciona hasta el 5 de enero de 2027.', null, '2027-01-05') === '¿Hasta cuándo funciona Cortylandia, en El Corte Inglés de Preciados?', 'un plazo: «¿Hasta cuándo funciona Cortylandia…?»');
ok(P('El mercado descuenta con un 93% de probabilidad que el BCE suba tipos.', { valor: 93, unidad: '%' }) === '' && P('El 62,5 % de las nuevas hipotecas fueron a tipo fijo.', { valor: 62.5, unidad: '%' }) === '', 'si las reglas no la sacan bien, ninguna (mejor nada que una de plantilla)');
const dh = S.datosHecho({ enunciado: 'El euríbor cerró noviembre de 2026 en el 3,314 %.', cifra: { valor: 3.314, unidad: '%' }, fecha: '2026-11', pregunta: '¿En cuánto cerró el euríbor a un año en noviembre de 2026?' }, { hoy: HOY });
const dm = S.datosHecho({ enunciado: 'El euríbor cerró noviembre de 2026 en el 3,314 %.', cifra: { valor: 3.314, unidad: '%' }, fecha: '2026-11', pregunta: '¿Cerró el euríbor en el 3,314 %?' }, { hoy: HOY });
ok(dh.pregunta === '¿En cuánto cerró el euríbor a un año en noviembre de 2026?' && dm.pregunta === '¿En cuánto cerró el euríbor en noviembre de 2026?', 'la de la IA se queda si vale; si lleva la respuesta, la sustituye la de las reglas');
ok(rw.proyecto.hechos[0].pregunta === '¿En cuánto cerró el euríbor en noviembre de 2026?', 'al separar, el hecho nace con su pregunta (la memoria la guarda)');
const s25 = SER.POR_ID.get('paro-menores-25'), hf = F.hechoFijo(s25, { valor: 23.3, periodo: '2026-T3', url: s25.pagina, verificada: true, en: s25.pagina }, 'ultimo', HOY);
ok(hf.pregunta === '¿Cuánto fue el paro juvenil en el tercer trimestre de 2026?', `la consulta fija escribe su pregunta siempre igual: «${hf.pregunta}»`);

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
