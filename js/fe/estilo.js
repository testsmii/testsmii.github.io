/* Fuentes de Energía: marca en amarillo los datos (negritas con cifras)
   y añade el botón «Tapar datos», como en los resúmenes de examen. */
(function () {
"use strict";
const NUM = /\d/;
function tag(root) {
  root.querySelectorAll(".theory b, .theory strong").forEach(b => {
    if (b.dataset.fe) return; b.dataset.fe = 1;
    if (NUM.test(b.textContent) && b.textContent.length < 60 && !b.closest(".katex,summary,th,.callout")) b.classList.add("dato");
  });
  const has = !!document.querySelector(".theory .dato");
  let btn = document.getElementById("fe-tapar");
  if (has && !btn) {
    btn = document.createElement("button"); btn.id = "fe-tapar"; btn.type = "button"; btn.setAttribute("aria-pressed", "false"); btn.textContent = "Tapar datos";
    btn.onclick = () => { const on = document.body.classList.toggle("fe-cover"); btn.textContent = on ? "Mostrar datos" : "Tapar datos"; btn.setAttribute("aria-pressed", on);
      document.querySelectorAll(".theory .dato.see").forEach(m => m.classList.remove("see")); };
    document.body.appendChild(btn);
  } else if (!has && btn) { btn.remove(); document.body.classList.remove("fe-cover"); }
}
document.addEventListener("click", e => {
  const m = e.target.closest && e.target.closest(".theory .dato");
  if (m && document.body.classList.contains("fe-cover") && !m.classList.contains("see")) { m.classList.add("see"); e.preventDefault(); e.stopPropagation(); }
}, true);
const start = () => { const app = document.getElementById("app"); if (!app) return; tag(document); new MutationObserver(() => tag(document)).observe(app, { childList: true, subtree: true }); };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* Portada de inicio al estilo de los resúmenes: bloque rosa con las barras
   de preguntas por tema y enlaces a las hojas de resumen. */
window.feHome = function (c) {
  const T = ((c && c.TOPICS) || []).map(t => ({ t, n: c.topicQs(t.id).length })).filter(x => x.n).sort((a, b) => b.n - a.n);
  const max = Math.max(1, ...T.map(x => x.n));
  const bars = T.map(({ t, n }) => `<a class="fe-bar" href="#/tema/${t.id}"><span>${t.num}. ${t.short || t.title}</span><i><b style="width:${(n / max * 100).toFixed(0)}%"></b>${n}</i></a>`).join("");
  const res = [["eolica", "Eólica"], ["solar", "Solar"], ["fision", "Fisión"], ["fusion", "Fusión"]].map(([f, l]) => `<a href="resumenes/${f}.html" target="_blank" rel="noopener">${l}</a>`).join("");
  return `<section class="fe-portada">
  <svg class="fe-molino" viewBox="0 0 300 300" fill="none" aria-hidden="true"><circle cx="232" cy="70" r="40" fill="#ffd9e8"/><circle cx="232" cy="70" r="26" fill="#ffe26b"/>
  <path d="M138 296L146 120h8l8 176z" fill="#4a1a4f"/><g stroke="#4a1a4f" stroke-width="16" stroke-linecap="round"><path d="M150 118L150 20"/><path d="M150 118L65 168"/><path d="M150 118L235 168"/></g><circle cx="150" cy="118" r="13" fill="#fff" stroke="#4a1a4f" stroke-width="6"/></svg>
  <div class="fe-portada-txt"><h2>Fuentes de energía</h2>
  <p>Preguntas que hay de cada tema: los de arriba son los que más pesan. Toca una barra para ir a su tema.</p></div>
  <div class="fe-bars">${bars}</div>
  <p class="fe-res"><b>Resúmenes de examen:</b> ${res}</p></section>`;
};
