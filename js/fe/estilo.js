/* Fuentes de Energía: subraya en amarillo, como mucho, una frase corta
   e importante por párrafo (no cifras sueltas ni etiquetas tipo «Ventaja:»),
   y añade el botón «Tapar subrayado» para repasar. */
(function () {
"use strict";
function score(b) {
  const t = b.textContent.trim();
  if (t.length < 10 || t.length > 70 || /[:$]$/.test(t) || b.querySelector(".katex")) return 0;
  const words = t.split(/\s+/).filter(w => /[a-záéíóúñü]{3,}/i.test(w));
  if (words.length < 2) return 0;
  const digits = (t.match(/\d/g) || []).length;
  if (digits / t.length > 0.25) return 0;
  return words.length * 3 - digits;
}
function defin(blk) {
  // «<b>Término</b>: definición…» → subraya la primera parte de la definición
  const f = blk.firstElementChild;
  if (!f || !/^(B|STRONG)$/.test(f.tagName) || blk.firstChild !== f) return false;
  const t = f.nextSibling;
  if (!t || t.nodeType !== 3 || !/^\s*:\s*/.test(t.data)) return false;
  const lead = t.data.match(/^\s*:\s*/)[0], rest = t.data.slice(lead.length);
  let m = rest.match(/^[^.;(]{15,115}?(?=[.;(]|,\s|$)/);
  if (!m) { const c = rest.slice(0, 115), k = c.lastIndexOf(" "); m = k > 15 ? [c.slice(0, k)] : null; }
  if (!m || m[0].trim().split(/\s+/).length < 3) return false;
  const span = document.createElement("span"); span.className = "dato"; span.textContent = m[0].trim();
  const after = document.createTextNode(rest.slice(m[0].trim().length + (m[0].length - m[0].trimStart().length)));
  t.data = lead; t.after(span, after); return true;
}
function tag(root) {
  root.querySelectorAll(".theory p, .theory li, .theory dd").forEach(blk => {
    if (blk.dataset.fe) return; blk.dataset.fe = 1;
    if (blk.closest("summary,th,td,.callout")) return;
    if (defin(blk)) return;
    const bolds = [...blk.querySelectorAll(":scope > b, :scope > strong")];
    let best = null, bs = 0;
    bolds.forEach(b => {
      let sc = score(b);
      if (bolds.length >= 3 && b.textContent.trim().split(/\s+/).filter(w => w.length > 3).length < 4) sc = 0; // enumeraciones
      if (sc > bs) { bs = sc; best = b; }
    });
    if (best) best.classList.add("dato");
  });
  const has = !!document.querySelector(".theory .dato");
  let btn = document.getElementById("fe-tapar");
  if (has && !btn) {
    btn = document.createElement("button"); btn.id = "fe-tapar"; btn.type = "button"; btn.setAttribute("aria-pressed", "false"); btn.textContent = "Tapar subrayado";
    btn.onclick = () => { const on = document.body.classList.toggle("fe-cover"); btn.textContent = on ? "Mostrar subrayado" : "Tapar subrayado"; btn.setAttribute("aria-pressed", on);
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
