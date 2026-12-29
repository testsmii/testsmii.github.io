/* =====================================================================
   Selector de asignatura y carga de sus datos.
   Cada asignatura tiene sus propios archivos de datos y su propio
   progreso (clave de localStorage distinta).
   ===================================================================== */
(function () {
"use strict";
const SUBJECTS = [
  { id: "est", name: "Cálculo y Diseño de Estructuras", short: "Estructuras", color: "#1e40af", icon: "img/logo.svg",
    desc: "PEC1: temas 1, 2.1, 2.3, 3 y 4. Exámenes PA1 2024-2025 y finales con solución oficial, y 11 PEC antiguas (2014-2020).",
    scripts: ["js/data-theory.js", "js/data-diagrams.js", "js/data-diagrams-2.js", "js/data-diagrams-3.js", "js/data-figs-est.js", "js/data-cards.js", "js/data-drills.js", "js/data-updates.js", "js/data-exams.js", "js/data-exams-2.js", "js/data-exams-old.js", "js/exams-old.js", "js/data-learn-1.js", "js/data-learn-2.js", "js/data-t4.js", "js/est-config.js"] },
  { id: "fe", name: "Fuentes de Energía", short: "Energía", color: "#4a1a4f", icon: "img/logo-fe.svg",
    fonts: "https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Figtree:ital,wght@0,400;0,600;0,700;1,400&display=swap",
    desc: "Biomasa, biogás, fósiles, fisión, fusión, solar, eólica e hidráulica. Examen de 2018 con solución propuesta.",
    scripts: ["js/fe/base.js", "js/fe/estilo.js", "js/fe/biomasa.js", "js/fe/valorizacion.js", "js/fe/biogas.js", "js/fe/fosiles-fision.js", "js/fe/fusion-hidro.js", "js/fe/solar.js", "js/fe/eolica.js", "js/fe/general.js", "js/fe/figs.js", "js/fe/exam-2018.js", "js/fe/exam-2021.js", "js/fe/exam-2020.js", "js/fe/test-biomasa-2025.js", "js/fe/test-temas.js", "js/fe/config.js"] },
  { id: "mmt", name: "Máquinas y Motores Térmicos", short: "Motores", color: "#c2410c", icon: "img/logo-mmt.svg",
    desc: "Temas 1 (fundamentos), 2 (MCIA) y 3 (turbomáquinas: turbinas de vapor). Ejemplos de examen de teoría y problemas.",
    scripts: ["js/mmt/base.js", "js/mmt/t1.js", "js/mmt/t2.js", "js/mmt/t3.js", "js/mmt/figs.js", "js/mmt/exams.js", "js/mmt/config.js"] },
  { id: "ci", name: "Complejos Industriales", short: "Complejos", color: "#0b5a43", icon: "img/logo-ci.svg",
    desc: "De la parcela a la planta en marcha: 20 temas (el suelo, la nave y la planta) y 191 preguntas, con lo que cayó en julio de 2026, enero de 2026 y 2024 y los tests de 2015-16.",
    fonts: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=Source+Sans+3:wght@400;600;700&display=swap",
    scripts: ["js/ci/base.js", "js/ci/temas.js", "js/ci/preguntas.js", "js/ci/wuolah.js", "js/ci/banco.js", "js/ci/config.js"] }
];
const KEY = "testsmii_subject";
const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
const set = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* noop */ } };
const V = "?v=" + (document.currentScript && document.currentScript.dataset.v || "1");

function picker() {
  document.body.classList.add("picking");
  const app = document.getElementById("app"), cur = get();
  app.innerHTML = `<section class="subj-pick"><img src="img/logo-estudio.svg" alt="" width="72" height="72" class="sp-logo"><div class="sp-brand">Estudio <b>ETSII</b></div>
  <h1>¿Qué asignatura quieres estudiar?</h1><p class="muted">Cada asignatura guarda su propio progreso. Podrás cambiar cuando quieras desde la cabecera.</p>
  <div class="subj-grid">${SUBJECTS.map(s => `<button class="card subj-card${s.id === cur ? " cur" : ""}" data-subj="${s.id}" style="--c:${s.color}">
    <img src="${s.icon}" alt="" width="52" height="52"><span><b>${s.name}</b><small>${s.desc}</small></span>${s.id === cur ? `<span class="tag brand">Actual</span>` : ""}</button>`).join("")}</div></section>`;
  app.querySelectorAll("[data-subj]").forEach(b => b.onclick = () => choose(b.dataset.subj));
}
function choose(id) {
  const was = get(); set(id);
  if (window.APP && was === id) { document.body.classList.remove("picking"); location.hash = "#/"; return; }
  location.hash = "#/"; location.reload();
}
function load(s) {
  document.body.dataset.subject = s.id;
  if (s.fonts) { const f = document.createElement("link"); f.rel = "stylesheet"; f.href = s.fonts; document.head.appendChild(f); }
  const list = s.scripts.concat(["js/cloud.js", "js/app.js"]);
  list.forEach(src => { const el = document.createElement("script"); el.src = src + V; el.async = false; document.body.appendChild(el); });
}
window.SUBJECTS = SUBJECTS;
window.showSubjectPicker = picker;
const params = new URLSearchParams(location.search), forced = params.get("asignatura");
if (forced && SUBJECTS.some(s => s.id === forced)) set(forced);
const id = get(), s = SUBJECTS.find(x => x.id === id);
if (!s) picker(); else load(s);
window.addEventListener("hashchange", () => { if (/^#\/asignatura/.test(location.hash) && !window.APP) picker(); });
})();
