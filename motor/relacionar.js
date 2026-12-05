// and also · MOTOR · relacionar: las relaciones entre hechos de un tema (contrato del núcleo)
//   tuya(tema, de, a, tipo, porque) → { tema, relacion } | { error }   (sin IA: la relación la pones tú)
//   quita(tema, idRelacion) → tema
// No muta el tema que recibe: devuelve uno nuevo, listo para guardar.
// La propuesta con IA (propone) llega en la fase 3; solo con fuente: coincidir no es causar (regla 4 de ERA).
(function (raiz) {
  const TIPOS = ['explica', 'consecuencia', 'contradice', 'amplia', 'ejemplo', 'actualiza'];
  const lista = x => (Array.isArray(x) ? x : []);
  function tuya(tema, de, a, tipo, porque) {
    const ids = new Set(lista(tema && tema.hechos).map(h => h.id));
    if (!ids.has(de) || !ids.has(a)) return { error: 'Los dos hechos tienen que estar en el tema.' };
    if (de === a) return { error: 'Un hecho no se relaciona consigo mismo.' };
    if (!TIPOS.includes(tipo)) return { error: 'Ese tipo de relación no existe.' };
    const rels = lista(tema.relaciones);
    if (rels.some(r => r.de === de && r.a === a && r.tipo === tipo)) return { error: 'Esa relación ya está.' };
    const n = rels.reduce((m, r) => Math.max(m, +(String(r.id || '').match(/^R(\d+)$/) || [0, 0])[1]), 0) + 1;
    const relacion = { id: 'R' + n, de, a, tipo, porque: String(porque || '').trim().slice(0, 280), sostiene: 'tuya', fuentes: [] };
    const ahora = Date.now();
    return { relacion, tema: Object.assign({}, tema, { relaciones: rels.concat(relacion), actualizado: new Date(ahora).toISOString(), mod: ahora }) };
  }
  function quita(tema, id) {
    const ahora = Date.now();
    return Object.assign({}, tema, { relaciones: lista(tema && tema.relaciones).filter(r => r.id !== id), actualizado: new Date(ahora).toISOString(), mod: ahora });
  }
  const api = { TIPOS, tuya, quita };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).relacionar = api;
})(typeof window !== 'undefined' ? window : globalThis);
