/* =====================================================================
   Banco de preguntas y exámenes · Complejos Industriales
   - Origen P («Para practicar», preguntas propias) → banco de aprendizaje, con L().
   - J26, E26, E24 y T15 → exámenes por origen y por parte (El suelo, La nave,
     La planta). Son las preguntas «de examen» del test libre y de las lecciones.
   - «Para practicar» también se puede hacer como examen (no se cuenta dos veces).
   Las de desarrollo son de respuesta abierta: se piensa la respuesta y después
   se compara con lo que tiene que aparecer.
   ===================================================================== */
const CI_ORI = { J26: "Julio 2026", E26: "Enero 2026", E24: "Enero 2024", T15: "Tests 2015-16", P: "Para practicar" };
const CI_DIFF = { vf: 1, op: 2, des: 3 };
const CI_OPEN = "Respuesta abierta: compárala con lo que tiene que aparecer";
const _ciTxt = h => String(h).replace(/<[^>]+>/g, "");

CI_PREG.forEach(([t, o, k, q, ops, a, e, sec, ap]) => {
  if (o !== "P") return;
  L(t, sec, ap, CI_DIFF[k], q, ops, k === "des" ? 0 : a, e, CI_ORI.P + " · Tema " + t.slice(2));
  if (k === "des") Object.assign(LEARN[LEARN.length - 1], { open: true, a: [], openNote: CI_OPEN });
});

/* «Números que hay que saber» → tarjetas (y hoja de definiciones) */
CI_NUM.forEach(([t, sec, g, f, b]) => C(t, sec, f + ` <span class="muted">(${g.toLowerCase()})</span>`, b));

/* Exámenes: un conjunto por origen y, dentro, uno por parte */
const CI_SETS = [
  ["J26", "Caído", "examen del 10 de julio de 2026", true, "De los tres exámenes del 10 de julio, con solución: urbanismo y las dos partes de edificación. Las de plantas están recogidas por otra persona."],
  ["E26", "Caído", "recogidas por otra persona", false, "Recogidas de otra persona. La solución es orientativa."],
  ["E24", "Caído", "recogidas por otra persona", false, "Recogidas de otra persona. La solución es orientativa."],
  ["T15", "Caído", "tests antiguos", false, "Tests antiguos. Sirven para teoría que no cambia. La solución es orientativa."],
  ["P", "Practica", "preguntas propias", false, "Preguntas propias para practicar: no son de ningún examen."]
];
const CI_KEY = {
  rec: ["Solución recogida de otros alumnos, orientativa (no oficial)", "según la solución recogida (orientativa, no oficial)"],
  old: ["Solución orientativa de los tests antiguos (no oficial)", "según la solución orientativa (no oficial)"],
  own: ["Solución de la app (preguntas propias)", "según la solución de la app"]
};
const CI_EX = {};
CI_SETS.forEach(([o, kind, date, official, note]) => {
  const sid = "CI-" + o;
  EXAM_SETS[sid] = { official, title: CI_ORI[o], date, short: CI_ORI[o], kind, note };
  ["suelo", "nave", "planta"].forEach(parte => {
    const tps = TOPICS.filter(t => t.part === parte).map(t => t.id);
    const qs = CI_PREG.filter(p => p[1] === o && tps.includes(p[0])).sort((x, y) => tps.indexOf(x[0]) - tps.indexOf(y[0]));
    if (!qs.length) return;
    const id = sid + "-" + parte, part = TOPICS.find(t => t.part === parte).partTitle;
    const off = official && parte !== "planta"; // las de plantas de julio están recogidas
    const kb = o === "P" ? "own" : o === "T15" ? "old" : off ? "doc" : "rec";
    CI_EX[id] = { qs, off, kb, part };
    EXAMS.push({ id, set: sid, year: o === "T15" ? 2016 : o === "E24" ? 2024 : 2026, conv: CI_ORI[o] + " · " + part, short: CI_ORI[o], version: part, time: Math.max(10, qs.length), official: off, kind, neg: false,
      resNote: off ? null : "<b>Nota estimada</b> con una solución " + (o === "P" ? "de la app" : "orientativa (no oficial)") + ". Las preguntas de desarrollo no puntúan; la nota se escala sobre las de test." });
  });
});
/* Exámenes de Edificación resueltos por una alumna (Wuolah): uno por convocatoria, todo de desarrollo */
const CI_WU_LABEL = "Solución de una alumna (Wuolah), no oficial";
const CI_WX = {};
EXAM_SETS["CI-W"] = { official: false, title: "Edificación resuelta", date: "exámenes resueltos por una alumna (Wuolah)", short: "Edificación", kind: "Caído",
  note: "Exámenes de edificación industrial con la solución de una alumna, sacada de Wuolah: no es oficial. Los de julio de 2026 y los de enero de 2026 (Edificación I y II) traen la solución del departamento. Todas son de desarrollo; las figuras son las del documento.<br>📄 <a href=\"pdf/ci/Localizacion_resuelta.pdf\" target=\"_blank\" rel=\"noopener\"><b>Localización: todos los problemas resueltos (PDF)</b></a><br>📄 <a href=\"pdf/ci/Enero2026_parte2_guiado.pdf\" target=\"_blank\" rel=\"noopener\"><b>Enero 2026, parte de trabajo, guiado (PDF)</b></a><br>📄 <a href=\"pdf/ci/Implantacion_caso_practico.pdf\" target=\"_blank\" rel=\"noopener\"><b>Caso práctico de implantación resuelto (PDF)</b></a><br>📄 <a href=\"pdf/ci/Nave_Javea_examen_guiado.pdf\" target=\"_blank\" rel=\"noopener\"><b>Nave de Jávea · examen guiado (PDF)</b></a>: cada apartado con el plano marcado en colores, qué contestar y por qué." };
CI_WU.forEach(w => {
  const id = "CI-W-" + w.id;
  CI_WX[id] = w;
  EXAMS.push({ id, set: "CI-W", year: w.year, conv: "Edificación " + w.version, short: "Edificación", version: w.version, time: Math.max(10, w.qs.length * 5), official: false, kind: "Caído", neg: false,
    resNote: "<b>Sin nota</b>: todas las preguntas son de desarrollo. Compara cada respuesta con " + (w.by || "la solución de una alumna (Wuolah), que no es oficial") + "." });
});
function buildExamQuestions(exam) {
  const w = CI_WX[exam.id];
  if (w) return w.qs.map((x, i) => ({
    id: exam.id + "-P" + (i + 1), n: i + 1, canon: "C" + (i + 1), tema: x.t, apartado: (THEORY[x.t].sections.find(s => s.id === x.sec) || {}).title || "", q: x.q, o: [], a: [], multi: false, open: true,
    sec: x.sec, exp: "", expHtml: x.s, expLabel: w.label || CI_WU_LABEL, fig: x.fig || null, figAlt: "Figura del examen " + w.version, official: null,
    src: w.title + " · apartado " + x.n, keyText: "", keyBy: w.label ? "doc" : "wuolah", keyNote: w.label || CI_WU_LABEL, keyFb: null,
    openNote: CI_OPEN, unofficial: !w.label, noKey: true, pts: 10 / w.qs.length, pen: 0, part: null
  }));
  const ex = CI_EX[exam.id], keyed = ex.qs.filter(p => p[2] !== "des").length || 1, N = ex.qs.length;
  return ex.qs.map(([tema, o, k, q, ops, a, e, sec, ap], i) => {
    const open = k === "des", kn = CI_KEY[ex.kb];
    return {
      id: exam.id + "-P" + (i + 1), n: i + 1, canon: "C" + (i + 1), tema, apartado: ap, q, o: ops, a: open ? [] : [a], multi: false, open,
      sec, exp: e, official: null, src: exam.conv + " · pregunta " + (i + 1),
      keyText: open ? "" : "abcd"[a] + ") " + _ciTxt(ops[a]), keyBy: ex.kb, keyNote: kn ? kn[0] : null, keyFb: kn ? kn[1] : null,
      openNote: open ? CI_OPEN : null, unofficial: !ex.off, noKey: open, pts: 10 / (ex.off ? keyed : N), pen: 0, part: null
    };
  });
}
