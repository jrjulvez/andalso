// Pasa el ejemplo del euríbor (app/datos/ejemplo-euribor.json) al núcleo 2 (contrato § 5 y § 7). Sin IA.
// Idempotente: se puede volver a pasar sobre un ejemplo ya convertido. Uso: node herramientas/laminas/euribor-nucleo2.mjs
// Lo que hace, y por qué (encargo 10):
//   - nucleo: 2, modo 'informarme', obras en lugar de noticias, piezas, n, para, forma y cerrado;
//   - cada hecho lleva corto (de 2 a 6 palabras), vence, cambia, comprobado, verificada, huella y piezas;
//   - la fuente del 3,314 % es el Banco de España (nota del 01-12-2026), no el comparador que copia el dato (regla 10 de ERA);
//   - la nota del corrector (por afirmación y por entrada) sale del estado del hecho: empezar.nota y las frases de separar.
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
const H = new Map(t.hechos.map(h => [h.id, h]));
const NOTA = { confirmado: '', 'una fuente': 'Lo da una sola fuente.', 'fuentes menores': 'Solo fuentes menores: tómatelo con cautela.', 'en disputa': 'Está en disputa: hay fuentes que dicen otra cosa.', superado: 'Ya lo ha superado un dato más nuevo.' };
for (const e of t.entradas) {
  for (const a of e.afirmaciones || []) {
    const h = H.get(a.hecho);
    if (!h) continue;
    if (h.id === 'H1') a.fuentes = conBdE(a.fuentes);
    a.nota = h.estado === 'confirmado' && h.verificada !== true ? 'Por comprobar: la cifra no se ha visto aún en su fuente.' : (NOTA[h.estado] || '');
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
t.actualizado = '2026-12-05T15:00:00.000Z';
t.mod = Date.parse(t.actualizado);
j.nota = 'DATOS DE DESARROLLO, núcleo 2 (05-CONTRATO § 5). Hechos, voces, paja e hilos salen de separaciones REALES del motor (docs/banco/separar-2026-12-03-sonnet-x2.json). '
  + 'Cifra, fecha, lugar y nombre corto de cada hecho se han puesto a mano a partir de su enunciado. La fuente del 3,314 % es la nota del Banco de España del 01-12-2026; '
  + 'la nota del corrector sale del estado de cada hecho. Las relaciones son de EJEMPLO (ejemplo: true). Conversión: herramientas/laminas/euribor-nucleo2.mjs.';
fs.writeFileSync(RUTA, JSON.stringify(j, null, 1) + '\n');
console.log('Ejemplo del euríbor en el núcleo 2:', t.hechos.length, 'hechos;', t.entradas.map(e => e.id + ': ' + (e.estado && e.estado.explicacion)).join('\n  '));
