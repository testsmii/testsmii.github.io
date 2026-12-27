/* Configuración de la asignatura «Complejos Industriales» */
(function () {
const secRules = {};
TOPICS.forEach(t => { secRules[t.id] = [[/./, THEORY[t.id].sections[0].id]]; });
// Portada (de la app original): la nave con enlaces a sus temas y el reparto de la nota
const homeHtml = () => `<section class="ci-portada"><div class="ci-portada-txt"><h2>De la parcela a la planta en marcha</h2><p>Todo el temario en 20 temas, con las preguntas que ya han caído. Toca una parte de la nave para ir a su tema.</p></div>${CI_NAVE}
  <div class="ci-atajos"><a href="#/tema/CI3">Parcela</a><a href="#/tema/CI9">Zapata y solera</a><a href="#/tema/CI10">Pórtico</a><a href="#/tema/CI8">Cruces</a><a href="#/tema/CI12">Cubierta y fachada</a></div></section>
  <section class="card mt ci-nota"><h3>Cómo se reparte la nota</h3><div class="ci-reparto"><div style="width:15%;background:#4b7d2c"><b>15 %</b>Trabajo en equipo</div><div style="width:35%;background:#0b5a43"><b>35 %</b>Examen de Complejos I, con un 4 como mínimo</div><div style="width:50%;background:#c23a22"><b>50 %</b>Examen de Complejos II</div></div><p class="small mb0">Es la evaluación progresiva. Necesitas un <strong>5 en cada bloque</strong>: si uno se queda por debajo, esa es la nota del acta. El bloque aprobado se guarda para la extraordinaria. Los cuestionarios de las conferencias mueven hasta 0,5 puntos y los de Complejos II suman hasta otro 0,5.</p></section>`;
window.SUBJECT = {
  id: "ci", lsKey: "ci_complejos_v1",
  name: "Complejos Industriales", logo: "img/logo-ci.svg", brand: "Complejos", sub: "Complejos Industriales I y II · MII",
  // «Para practicar» ya está en el banco de aprendizaje: no se cuenta dos veces
  examPool: EQ => Object.entries(EQ).filter(([id]) => !/^CI-P-/.test(id)).flatMap(([, qs]) => qs.map(q => q.id)),
  secRules,
  decks: {}, temaDeck: {}, secSlides: {}, slideDir: "",
  p2: false,
  homeHtml,
  examsBlurb: "Lo que ha caído: julio de 2026 (con solución), enero de 2026, enero de 2024 y tests de 2015-16, por partes, con las preguntas de desarrollo y su respuesta modelo. Además, los exámenes de edificación de 2018 a 2025-26 resueltos por una alumna (Wuolah).",
  examIntro: "Contesta antes de mirar. En edificación, un error conceptual puede poner a cero la pregunta entera. Cada examen está separado por partes (el suelo, la nave y la planta). En la app el fallo no resta y las preguntas de desarrollo no puntúan: piensa la respuesta y mira lo que tiene que aparecer.",
  examKinds: [["Caído", "Lo que ha caído", "Las de julio de 2026 salen de los exámenes con solución. Las de enero y las de 2015-16 son recogidas de otros años y su solución no es oficial. Los de edificación resueltos traen la solución de una alumna (Wuolah), tampoco oficial."],
    ["Practica", "Para practicar", "Preguntas propias, también como examen. Ya están en las lecciones y en el test libre."]],
  examFoot: "* Nota estimada con una solución no oficial (recogida u orientativa)."
};
})();
