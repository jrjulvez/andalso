// Pasa el ejemplo del euríbor (app/datos/ejemplo-euribor.json) al núcleo 2 (contrato § 5 y § 7). Sin IA.
// Idempotente: se puede volver a pasar sobre un ejemplo ya convertido. Uso: node herramientas/laminas/euribor-nucleo2.mjs
// Lo que hace, y por qué (encargo 10):
//   - nucleo: 2, modo 'informarme', obras en lugar de noticias, piezas, n, para, forma y cerrado;
//   - cada hecho lleva corto (de 2 a 6 palabras), vence, cambia, comprobado, verificada, huella y piezas;
//   - la fuente del 3,314 % es el Banco de España (nota del 01-12-2026), no el comparador que copia el dato (regla 10 de ERA);
//   - la nota del corrector (por afirmación y por entrada) sale del estado del hecho: empezar.nota y las frases de separar.
// Segunda pasada de la revisión de la fase 3 (05-12-2026):
//   - los estados, con los nombres de ahora: «una fuente» pasa a «sin confirmar», y «fuentes menores» con una sola fuente, también
//     (lo mismo que hace estadoVer en las vistas). No se pasa por empezar.aNucleo2 porque su alDia recalcula el estado con
//     separar.tipoFuente, que hoy toma por oficial una página de Morningstar que nombra al BCE (H30) y la de euribor.com.es (H1);
//     aquí se usan los tipos de fuente que el equipo puso a mano. El motor ya lo corrigió (separar.propiaDe solo usa la tabla
//     PROPIAS) y da los mismos estados: al final, el tema pasa por E.aNucleo2, que añade hecho.pregunta y deja vacío el
//     «quien» de las voces anónimas (contrato de la fase 4).
//   - H4 («el 3,314 % es la media más alta del año») era el mismo dato que H1, que ya dice «su máximo anual»: se junta en H1,
//     con sus fuentes y sus vistas, y sus afirmaciones pasan a H1. La relación H4 → H1 se va.
//   - los intervalos, en una sola forma: «89–103 € al mes» (raya corta sin espacios y espacio duro antes de la unidad).
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const S = require('../../motor/separar.js');
const E = require('../../motor/empezar.js');
const RUTA = new URL('../../app/datos/ejemplo-euribor.json', import.meta.url);
const j = JSON.parse(fs.readFileSync(RUTA, 'utf8'));
const t = j.tema;

const BDE = { medio: 'Banco de España', url: 'https://www.bde.es/wbe/en/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html', fecha: '2026-12-01', tipo: 'oficial' };
const CORTO = {
  H1: 'Euríbor de noviembre', H2: 'Lo que sube la cuota', H3: 'Reunión del BCE', H4: 'Media más alta del año',
  H5: 'Euríbor un año antes', H6: 'Hipotecas nuevas a tipo fijo', H28: 'Inflación de la zona euro',
  H29: 'Probabilidad de subida en diciembre', H30: 'Probabilidad de subida en marzo', H31: 'Las dos subidas del BCE',
  H32: 'IPC adelantado de noviembre'
};
// lo que espera una fecha: la reunión del BCE del 17-12 (calendario del BCE, en 05-PRODUCTO § 2.1)
const VENCE = { H3: '2026-12-17', H29: '2026-12-17' };
// lo que cambia: las previsiones y los cálculos de cuota
const CAMBIA = ['H2', 'H3', 'H29', 'H30'];
// cifras vistas en su fuente: el 3,314 % (la nota del Banco de España lo dice en su título) y el 4,1 % del INE
// (05-PRODUCTO § 2.1 y § 2.2, comprobados a 05-12-2026). El resto no se ha leído: null, «por comprobar» si está confirmado.
const VERIFICADA = { H1: true, H32: true };

const esCopiaBdE = f => f && /banco de espa/i.test(f.medio || '') && !/bde\.es/.test(f.url || '');
const conBdE = fs_ => { const l = (fs_ || []).filter(f => !esCopiaBdE(f) && f.url !== BDE.url); return [BDE].concat(l); };

t.nucleo = 2;
t.modo = 'informarme';
t.para = t.para || '';
t.cerrado = !!t.cerrado;
t.forma = t.forma || 'noticia';
t.obras = Array.isArray(t.obras) ? t.obras : (t.noticias || []).map((n, i) => Object.assign({ id: n.id || 'O' + (i + 1) }, n, { tipo: 'relato', forma: 'noticia' }));
delete t.noticias;
t.piezas = Array.isArray(t.piezas) ? t.piezas : [];
t.n = Math.max(t.n || 0, ...t.hechos.map(h => +String(h.id).replace(/\D/g, '') || 0));

for (const h of t.hechos) {
  h.corto = CORTO[h.id] || h.corto || '';
  h.vence = VENCE[h.id] || h.vence || '';
  h.cambia = CAMBIA.includes(h.id);
  h.comprobado = h.id === 'H1' ? '2026-12-05T09:30:00.000Z' : (h.comprobado || h.actualizado || '');
  h.verificada = VERIFICADA[h.id] === undefined ? (h.verificada === undefined ? null : h.verificada) : VERIFICADA[h.id];
  h.piezas = Array.isArray(h.piezas) ? h.piezas : [];
  if (h.id === 'H1') h.fuentes = conBdE(h.fuentes);
  h.huella = S.huellaHecho(h.enunciado, h.cifra, h.fecha);
}

// la nota del corrector por afirmación: la del estado de su hecho, nunca otra
// H4 dentro de H1 (idempotente: si ya no está, no hace nada)
const juntaEn = (bueno, malo) => {
  const B = t.hechos.find(h => h.id === bueno), M = t.hechos.find(h => h.id === malo);
  if (!B || !M) return;
  const urls = new Set(B.fuentes.map(f => f.url));
  M.fuentes.forEach(f => { if (!urls.has(f.url)) { B.fuentes.push(f); urls.add(f.url); } });
  (M.vistas || []).forEach(v => { const ya = (B.vistas || []).find(x => x.entrada === v.entrada); if (ya) { ya.afirmaciones = [...new Set(ya.afirmaciones.concat(v.afirmaciones || []))]; ya.corrige = ya.corrige || v.corrige; } else (B.vistas = B.vistas || []).push(v); });
  B.desmiente = (B.desmiente || 0) + (M.desmiente || 0);
  for (const e of t.entradas) for (const a of e.afirmaciones || []) if (a.hecho === malo) a.hecho = bueno;
  const cambia = x => x === malo ? bueno : x;
  for (const k of ['voces', 'paja', 'hilos', 'notas']) for (const x of t[k] || []) for (const c of ['hecho', 'sobre', 'desde']) if (x[c] === malo) x[c] = bueno;
  for (const z of t.piezas || []) if (Array.isArray(z.hechos)) z.hechos = [...new Set(z.hechos.map(cambia))];
  for (const o of t.obras || []) { if (Array.isArray(o.seleccion)) o.seleccion = [...new Set(o.seleccion.map(cambia))]; for (const ap of o.apartados || []) for (const pa of ap.parrafos || []) if (Array.isArray(pa.hechos)) pa.hechos = [...new Set(pa.hechos.map(cambia))]; }
  t.relaciones = t.relaciones.filter(r => !(r.de === malo && r.a === bueno) && !(r.de === bueno && r.a === malo)).map(r => Object.assign(r, { de: cambia(r.de), a: cambia(r.a) }));
  t.relaciones.forEach((r, i) => { r.id = 'R' + (i + 1); });
  t.hechos = t.hechos.filter(h => h.id !== malo);
};
juntaEn('H1', 'H4');
// los estados con su nombre de ahora, con los tipos de fuente puestos a mano
const medios = h => new Set(h.fuentes.filter(f => f.url).map(f => S.dominioDe(f.url))).size;
for (const h of t.hechos) {
  if (h.estado === 'superado' || h.estado === 'en disputa') continue;
  const buenas = new Set(h.fuentes.filter(f => f.tipo === 'oficial' || f.tipo === 'referencia').map(f => S.dominioDe(f.url)));
  const conf = (h.fuentes.some(f => f.tipo === 'oficial') || buenas.size >= 2) && h.verificada !== false;
  h.estado = conf ? 'confirmado' : !buenas.size && medios(h) >= 2 ? 'fuentes menores' : 'sin confirmar';
}

const H = new Map(t.hechos.map(h => [h.id, h]));
for (const e of t.entradas) {
  for (const a of e.afirmaciones || []) {
    const h = H.get(a.hecho);
    if (!h) continue;
    if (h.id === 'H1') a.fuentes = conBdE(a.fuentes);
    // la misma frase que la nota de la entrada (empezar.estadoNota): cuadra con el estado y con el recuento de fuentes
    const x = E.estadoNota(h);
    a.nota = x.marca === 'confirmado' ? '' : x.marca === 'por comprobar' ? 'Por comprobar: la cifra no se ha visto aún en su fuente.' : x.cola ? x.cola[0].toUpperCase() + x.cola.slice(1) + '.' : '';
  }
}
// la nota de cada entrada (la que va arriba de la galerada), escrita a partir del estado de los hechos
for (const e of t.entradas) {
  const n = E.nota(t, e.id);
  // (la mayúscula de en medio de la frase es un error de empezar.nota, avisado al motor: aquí se corrige al guardar)
  const texto = n.texto.replace(/(, | y )(Dos|Tres|Cuatro|Cinco|Seis|Una|Un)\b/g, (m, a, b) => a + b.toLowerCase());
  if (texto) e.estado = Object.assign({}, e.estado || {}, { explicacion: texto });
  e.huella = e.huella || S.huellaEntrada({ texto: e.original || '', url: e.url || '' });
}
// los intervalos con euros, en una sola forma: «89–103 € al mes», sin partir (raya corta, espacio duro antes de la unidad)
const RANGO = /(\d)\s*[-–]\s*(\d+)\s*€(\/mes\b)?/g, EUROS = /(\d) €(\/mes\b)?/g;
const rangos = x => typeof x === 'string' ? x.replace(RANGO, (m, a, b, mes) => `${a}–${b}\u00a0€${mes ? ' al mes' : ''}`).replace(EUROS, (m, a, mes) => `${a}\u00a0€${mes ? ' al mes' : ''}`)
  : Array.isArray(x) ? x.map(rangos) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'url' || k === 'huella' || k === 'unidad' || k === 'original' ? v : rangos(v)])) : x;
Object.assign(t, rangos(t));
const p2 = E.aNucleo2(t);
for (const h of t.hechos) { const g = p2.hechos.find(x => x.id === h.id); if (!g || g.estado !== h.estado) throw new Error('aNucleo2 cambia el estado de ' + h.id + ': ' + h.estado + ' → ' + (g && g.estado)); }
Object.keys(t).forEach(k => delete t[k]); Object.assign(t, p2);
t.actualizado = '2026-12-05T15:00:00.000Z';
t.mod = Date.parse(t.actualizado);
j.nota = 'DATOS DE DESARROLLO, núcleo 2 (05-CONTRATO § 5). Hechos, voces, paja e hilos salen de separaciones REALES del motor (docs/banco/separar-2026-12-03-sonnet-x2.json). '
  + 'Cifra, fecha, lugar y nombre corto de cada hecho se han puesto a mano a partir de su enunciado. La fuente del 3,314 % es la nota del Banco de España del 01-12-2026; '
  + 'la nota del corrector sale del estado de cada hecho. Las relaciones son de EJEMPLO (ejemplo: true). Conversión: herramientas/laminas/euribor-nucleo2.mjs.';
fs.writeFileSync(RUTA, JSON.stringify(j, null, 1) + '\n');
console.log('Ejemplo del euríbor en el núcleo 2:', t.hechos.length, 'hechos;', t.entradas.map(e => e.id + ': ' + (e.estado && e.estado.explicacion)).join('\n  '));
