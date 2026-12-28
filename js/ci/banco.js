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
/* Pórtico 3D girable: posición I y II de las armaduras (lección 7.4) */
function ciPortalSvg(deg) {
  const a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), t = 0.42, ct = Math.cos(t), st = Math.sin(t);
  const P = ([x, y, z]) => { x -= 3.3; const X = x * ca - y * sa, Y = x * sa + y * ca; return [460 + X * 64, 425 - z * 64 * ct + Y * 64 * st, Y]; };
  const f = n => n.toFixed(1);
  const box = (x0, y0, z0, x1, y1, z1) => {
    const v = [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]].map(P);
    const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
    return faces.map(fc => `<path d="M${fc.map(i => f(v[i][0]) + " " + f(v[i][1])).join("L")}Z" fill="#9aa5a0" fill-opacity=".10" stroke="#5f6b66" stroke-width="1"/>`).join("");
  };
  const bars = [];
  const bar = (p, q, c) => { const A = P(p), B = P(q); bars.push([(A[2] + B[2]) / 2, `<path d="M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`]); };
  const G = "#178a43", R = "#c0392b";
  for (const x0 of [0, 6]) for (const dx of [0.12, 0.48]) for (const dy of [0.12, 0.68]) bar([x0 + dx, dy, 0], [x0 + dx, dy, 4.75], G);
  for (const dy of [0.12, 0.4, 0.68]) bar([0.05, dy, 4.15], [6.55, dy, 4.15], G);
  for (const dy of [0.12, 0.68]) bar([0.05, dy, 4.85], [6.55, dy, 4.85], R);
  bars.sort((u, v) => u[0] - v[0]);
  const lab = (p, txt, c) => { const A = P(p); return `<text x="${f(A[0])}" y="${f(A[1])}" text-anchor="middle" font-size="17" font-weight="700" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${txt}</text>`; };
  return `<svg viewBox="0 0 920 540" role="img" aria-label="Pórtico de hormigón armado con las barras en posición I (verde) y posición II (rojo)">` +
    box(0, 0, 0, 0.6, 0.8, 4.0) + box(6, 0, 0, 6.6, 0.8, 4.0) + box(0, 0, 4.0, 6.6, 0.8, 5.0) +
    bars.map(b => b[1]).join("") +
    lab([3.3, 0.4, 5.55], "Horizontales de arriba: II", R) + lab([3.3, 0.4, 3.45], "Horizontales de abajo: I", G) + lab([3.3, 0.4, 1.6], "Verticales del pilar: I", G) +
    `</svg>`;
}
function ciPortal(el) { const s = el.closest(".ci-3d").querySelector(".ci-3d-svg"); if (s) s.innerHTML = ciPortalSvg(+el.value); }
