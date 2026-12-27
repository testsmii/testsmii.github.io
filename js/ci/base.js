/* =====================================================================
   COMPLEJOS INDUSTRIALES (MII, ETSII-UPM) · base de datos de la asignatura
   El contenido (20 temas, 191 preguntas, dibujos y «Números que hay que
   saber») sale tal cual de la app de estudio de la usuaria: temas.js y
   preguntas.js se generan a partir de sus archivos fuente.
   ===================================================================== */
const TOPICS = []; // los rellena temas.js (CI1…CI20, en las partes «El suelo», «La nave» y «La planta»)
const MISSING_TOPICS = [];
const THEORY = {};
const DIAGRAMS = [];
const DRILLS = [];
const MNEMO = {};

/* L(tema, sección, apartado, dificultad 1-3, enunciado, [opciones], correctas, explicación, referencia) */
const LEARN = [];
const _lc = {};
function L(t, sec, s, d, q, o, a, e, r) {
  _lc[t] = (_lc[t] || 0) + 1;
  LEARN.push({ id: t + "-" + _lc[t], tema: t, sec: sec, apartado: s, d: d, q: q, o: o, a: Array.isArray(a) ? a : [a], multi: Array.isArray(a), exp: e, ref: r });
}
/* C(tema, sección, anverso, reverso) */
const CARDS = [];
const _cc = {};
function C(t, sec, f, b) { _cc[t] = (_cc[t] || 0) + 1; CARDS.push({ id: "K" + t + "-" + _cc[t], tema: t, sec: sec, f: f, b: b }); }
const EXAMS = [];
const EXAM_SETS = {};
