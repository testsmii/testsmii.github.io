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
