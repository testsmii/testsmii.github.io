/* =====================================================================
   Exámenes de Edificación industrial resueltos por una alumna (Wuolah).
   Dos documentos: «Examen Edificación industrial 2025-26» y «Recopilación
   de exámenes» (2024-25, 2023-24, 2018 y evaluación continua).
   Enunciado y solución literales; la solución NO es oficial, salvo en
   los de julio de 2026 y enero de 2026, que traen la del departamento (label).
   Cada fila de qs: { t: tema, sec: sección de la teoría, n: número del
   apartado, q: enunciado, fig: figura del enunciado, s: solución (HTML) }.
   ===================================================================== */
const _wuTb = (head, rows) => `<table class="tbl" style="display:table">${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const _wuFig = (src, cap) => `<figure class="qfig"><img src="${src}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
const _wuQ = (stem, n, txt) => stem + "<br><br><b>" + n + "</b> " + txt;

const _wuE1 = "Pregunta 1 (1,5 puntos). En el plano adjunto se define la solución constructiva para la estructura y la envolvente de una nave almacén para la contaminación marina en el muelle sur de Palos de la Frontera (Huelva). Identificar la solución constructiva para la cimentación de la nave, respondiendo a las siguientes preguntas.";
const _wuE2 = "Pregunta 2 (3,5 puntos). En el plano adjunto se define la solución constructiva para la estructura de una nave de almacén municipal en el polígono industrial Alcalá del Valle. Identificar la solución constructiva para la estructura de la nave respondiendo a las siguientes preguntas";
const _wuE3 = "Pregunta 3 (2 puntos). Las siguientes figuras muestran las secciones constructivas de la envolvente de una nave industrial que se proyecta con la misma solución tanto en cerramiento de fachada como para la cubierta. Responder a las siguientes preguntas:";
const _wuR1 = "Pregunta 1. En la siguiente figura se muestra un detalle típico de unión de un pilar prefabricado de hormigón armado con una cimentación aislada.";
const _wuR2 = "Pregunta 2. En la siguiente figura se muestra un detalle de unión viga pilar atornillada.";
const _wuR3 = "Pregunta 3. Responder a las cuestiones de los apartados 1 y 2 para el siguiente detalle de estructura";
const _wuR4 = "Pregunta 4. Se proyecta una nave industrial sin uso específico de 24,70 m² de superficie (así en el documento: se entiende una nave de 24 × 70 m) y 7 m de altura máxima de fachada en un área rural de baja contaminación atmosférica, altitud inferior a 2000 m.<br>La tensión admisible del terreno sobre la que se va a cimentar es de 2 kg/cm²";
const _wuR5 = "Pregunta 5. La cubierta de una nave industrial de 18 m de ancho y 36 metros de largo se planea a dos aguas con un 10% de pendiente. Contestar a las siguientes preguntas con ayuda del catálogo de cerramientos de cubierta de Arval de ArcelorMital que se incluye a continuación";
const _wu18 = "A partir del detalle de apoyo de pilar que se representan en la siguiente figura responde a las cuestiones.";
const _wuEC = "A partir del detalle de apoyo de pilar que se representa en la siguiente figura";

const _edJ1 = "En el plano adjunto se define la solución constructiva para la estructura y la envolvente de una nave almacén en Jávea (Alicante). Responder a las siguientes preguntas:<br><br>";
const _edJ1P1 = _edJ1 + "PREGUNTA 1. Identificar la solución constructiva para la cimentación de la nave y proponer materiales para su ejecución (2 puntos).";
const _edJ1P2 = _edJ1 + "PREGUNTA 2. Identificar la solución constructiva para la estructura de la nave y proponer una estrategia de durabilidad para la misma (5 puntos).";
const _edJ1P3 = _edJ1 + "PREGUNTA 3. Identificar la solución constructiva para la envolvente de la nave y justificar cómo se han cumplido los requisitos de seguridad y habitabilidad (3 puntos)";
const _edJav = "img/ci/edif1_j26-plano.jpg";
const _edJ26 = "PREGUNTA 1. Proponer una alternativa para la estructura de la nave almacén de Javea descrita en la pregunta 2 con prefabricados de hormigón, indicando el esquema estático resistente en el plano y fuera del plano, las formas resistentes para cada elemento estructural y uniones tipo habituales. Discutir sobre las ventajas e inconvenientes constructivos de esta solución. Indicar los requisitos de seguridad y habitabilidad que debe cumplir la fachada.";

const _wuPalos = "img/ci/edif2526-anejo1-palos.jpg";
const _wuNave = "img/ci/edif2526-anejo2-alcala.jpg";
const _wuEnv = "img/ci/edif2526-p3.jpg";

const CI_WU = [
{ id: "ED1J26", version: "I · julio 2026", year: 2026, title: "Edificación I · julio 2026 (con solución)",
  label: "Solución del examen (departamento)", by: "la solución del departamento",
  note: "📄 <a href=\"pdf/ci/Nave_Javea_examen_guiado.pdf\" target=\"_blank\" rel=\"noopener\"><b>Examen guiado en PDF</b></a> (plano marcado en colores). Examen «Edificación industrial» del 10 de julio de 2026 (ETSII, Departamento de Ingeniería Mecánica): nave almacén en Jávea (Alicante). Tres preguntas: cimentación (2 puntos), estructura (5) y envolvente (3). La solución viene en azul dentro de la propia hoja del examen: es la del departamento. El plano es el que trae el documento; en las soluciones se repiten los detalles que copia el documento.",
  qs: [
  { t: "CI9", sec: "ci9-1", n: "1.1", fig: _edJav, q: _wuQ(_edJ1P1, "1.1.", "Tipología (0,20 puntos):"),
    s: `<p>Cimentación superficial; zapata aislada bajo pilares principales</p><p class="small muted">En sencillo: «Tipología» pregunta <b>qué tipo de cimentación es</b>. Se contesta con una frase: superficial o profunda (aquí superficial, no hay pilotes); aislada, corrida o losa (aquí aislada: una zapata bajo cada pilar); y, si se ve en el plano, de qué es y qué la acompaña (hormigón armado, enano y vigas de atado entre zapatas). Vale poco, no hace falta justificarla.</p>` },
  { t: "CI7", sec: "ci7-1", n: "1.2", fig: _edJav, q: _wuQ(_edJ1P1, "1.2.", "Materiales para el hormigón y el acero de las armaduras pasivas. Explicar el significado de cada término. La clase de exposición para una cimentación enterrada en un suelo no agresivo es XC2 (0,60 puntos)."),
    s: `<p><b>Hormigón: HA-25 (o superior)/B/20/XC2</b></p>
<ul><li>Hormigón armado: <b>HA</b></li>
<li>Resistencia característica en compresión a los 28 días (en N/mm²): <b>25</b> (o superior)</li>
<li>Consistencia: Blanda (<b>B</b>)</li>
<li>Tamaño máximo de árido en mm: <b>20</b></li>
<li>Clase de exposición: <b>XC2</b> (corrosión por carbonatación; entorno húmedo)</li></ul>
<p><b>Acero de armadura pasiva (barras corrugadas): B 500S</b></p>
<ul><li>Acero soldable sin características especiales de soldabilidad (S) y límite elástico asegurado de 500 N/mm²</li></ul>` },
  { t: "CI9", sec: "ci9-3", n: "1.3", fig: _edJav, q: _wuQ(_edJ1P1, "1.3.", "Dimensiones resistentes (0,20 puntos):"),
    s: `<ul><li>Zapata: 3,20 x 2,00 x 0,70 metros</li>
<li>Enano (plinto): 0,8 x 0,6 x 0,850 metros</li></ul>` },
  { t: "CI7", sec: "ci7-3", n: "1.4", fig: _edJav, q: _wuQ(_edJ1P1, "1.4.", "Cuantía geométrica de armadura (área de acero/área de hormigón en tanto por mil (‰) suponiendo que las armaduras de la cara inferior son barras de 16 mm de espesor separadas cada 200 mm (ϕ16/200) en ambas direcciones y que el recubrimiento es de 7 cm (0,5 puntos)."),
    s: `<p><b>Armadura en dirección del ancho de 3,20 m:</b></p>
$$n=\\dfrac{200-(2\\cdot 7+1{,}6)}{20}+1=10$$
<p style="text-align:center">$A_s=10\\cdot\\dfrac{1{,}6^2\\cdot\\pi}{4}=20\\ \\text{cm}^2$; &nbsp; $\\dfrac{A_s}{A_c}=\\dfrac{20}{200\\cdot 70}=1{,}4$ ‰</p>
<p><b>En la otra dirección la cuantía es la misma (igual diámetro y separación):</b></p>
$$n=\\dfrac{320-(2\\cdot 7+1{,}6)}{20}+1=16$$
<p style="text-align:center">$A_s=16\\cdot\\dfrac{1{,}6^2\\cdot\\pi}{4}=32\\ \\text{cm}^2$; &nbsp; $\\dfrac{A_s}{A_c}=\\dfrac{32}{320\\cdot 70}=1{,}4$ ‰</p>
${_wuFig("img/ci/edif1_j26-zapata.jpg", "Zapata 3,20 x 2,00 x 0,70 del plano, que acompaña la solución")}` },
  { t: "CI7", sec: "ci7-3", n: "1.5", fig: _edJav, q: _wuQ(_edJ1P1, "1.5.", "Explicar qué es y para qué se utiliza la cuantía mínima de armadura y el recubrimiento (0,25 puntos)."),
    s: `<p>La cuantía geométrica expresa de forma adimensional el nivel de armado de una sección lo que permite:</p>
<ol><li>verificar el cumplimiento de cuantías mínimas y máximas establecidas por la normativa;</li>
<li>comparar secciones de distinto tamaño o tipología; y</li>
<li>servir como parámetro de referencia para comprobar el dimensionamiento de las secciones.</li></ol>` },
  { t: "CI7", sec: "ci7-3", n: "1.6", fig: _edJav, q: _wuQ(_edJ1P1, "1.6.", "Explicar qué es y para qué se utiliza el recubrimiento (0,25 puntos)."),
    s: `<ul><li>El <b>recubrimiento</b> del hormigón es la distancia entre la superficie exterior de la armadura (incluyendo cercos y estribos) y la superficie de hormigón más cercana.</li>
<li>El <b>recubrimiento mínimo</b> de una armadura es aquel que debe cumplirse en cualquier punto de la misma.</li>
<li>Para garantizar estos valores mínimos, los planos de proyecto deben definir los <b>recubrimientos nominales</b> de las armaduras. Los recubrimientos nominales incluyen, además de los valores mínimos, un margen de recubrimiento en función del nivel de control de ejecución del elemento constructivo.</li>
<li>Los recubrimientos mínimos dependen fundamentalmente de la <b>clase de exposición</b> ya que su objeto es proteger a las armaduras, tanto de la corrosión como de la posible acción del fuego.</li></ul>` },
  { t: "CI8", sec: "ci8-2", n: "2.1", fig: _edJav, q: _wuQ(_edJ1P2, "2.1.", "Tipología estructural (0,5 puntos)<br>Describir el esquema estático resistente, justificando cómo se garantiza la estabilidad en el plano y fuera del plano."),
    s: `<p><b>Pórticos rígidos estables en plano arriostrados fuera del plano en cubierta y en los pórticos laterales.</b></p>
<ul><li><b>En el plano:</b> la estabilidad se asegura con nudos rígidos en las uniones pilar-cimentación y pilar-viga dintel. En el apartado 2.3 y 2.4 se describen los mecanismos de resistencia de estas uniones.</li>
<li><b>Fuera del plano (cubierta):</b> las cabezas de compresión de la viga dintel se arriostran con las correas que sirven de sujeción a la cubierta y con los planos arriostrados con cruces de San Andrés entre los dos pórticos extremos. Esta rigidización horizontal en el plano de la cubierta permite llevar las cargas de viento frontales sobre los pórticos laterales y asegura un comportamiento uniforme entre pórticos para los empujes laterales.<br><span class="muted"><b>En sencillo:</b> La parte de arriba del dintel está apretada y tiende a doblarse de lado; las correas la sujetan cada poco para que no se escape, y las cruces de San Andrés de la cubierta sujetan a su vez las correas. (dibujo en la lección 8.2)</span></li>
<li><b>Fuera del plano (fachada):</b> de la misma forma, las correas de fachada estabilizan los pilares fuera del plano.</li>
<li><b>Pórticos laterales:</b> encargados de soportar el viento sobre los pórticos frontales, están formados por una viga de atado longitudinal (tubo 120x120x4), en principio, unida rígidamente a los pilares (no hay detalles) y arriostramientos en cruz en los pórticos extremos.</li></ul>
${_wuFig("img/ci/edif1_j26-esquema.jpg", "Esquema de situación del plano: pórticos principales y arriostramientos")}` },
  { t: "CI10", sec: "ci10-1", n: "2.2", fig: _edJav, q: _wuQ(_edJ1P2, "2.2.", "Formas y dimensiones resistentes (1,5 punto).<br>Justificar la conveniencia o no de utilizar estos perfiles o formas estructurales."),
    s: `<p><b>Viga dintel: IPE-300 acartelada en los extremos y en cumbrera con perfiles ⊥ de IPE-300.</b></p>
<ul><li>El canto de la viga-dintel en apoyos (unión con el pilar) es de 600 mm y en centro de vano (cumbrera) es de 450 mm. De esta forma se obtiene una viga de canto variable con perfiles laminados que proporciona rigidez y resistencia en las zonas más solicitadas, máximo momento flector negativo y positivo respectivamente, sin añadir peso en las secciones con menos esfuerzos.</li>
<li>Los perfiles en I ofrecen gran rigidez y resistencia con un mínimo peso ya que concentran el material donde estructuralmente es necesario (fibras extremas) y elimina material donde es ineficiente (zona cercana al eje neutro).</li>
<li>El ala comprimida de la viga dintel en flexión positiva se arriostra con las correas que sirven de sujeción a la cubierta (IPE-120). Además, las vigas de los dos pórticos extremos se arriostran en el plano horizontal con tubos 100x100x4 formando cruces de San Andrés. Ver tipología estructural (apartado 2.1), detalles de unión viga-pilar (apartado 2.4) y tabla de resumen de materiales.</li>
<li>Los perfiles tubulares (circulares o rectangulares cerrados) son especialmente adecuados para arriostramientos sometidos a tracción y compresión porque combinan alta eficiencia estructural, comportamiento simétrico y excelente estabilidad frente al pandeo.</li></ul>
<p><b>Pilares: IPE-400</b></p>
<ul><li>Tal y como se ha comentado antes, los perfiles en I proporcionan una relación rigidez-resistencia/peso óptima para la flexión uniaxial. Los perfiles en H proporcionan mayor rigidez transversal y mejor estabilidad frente al pandeo que los perfiles en I, por lo que soportan mejor las flexiones biaxiales y flexocompresiones.</li>
<li>En este caso, los pilares han de soportar flexiones en los dos planos debidos a las cargas horizontales de viento (y sismo) y compresiones debidas a las cargas verticales (permanentes, uso, etc). Las cargas verticales también producen flexiones en el plano.</li>
<li>La estabilidad fuera del plano se debe asegurar con la escasa rigidez y resistencia de la sección en el eje débil, y la coacción en cabeza con un perfil tubular 120x120x4 unido rígidamente al pilar (soldadura perimetral).</li>
<li>Además, los pilares de los dos pórticos extremos se arriostran en el plano lateral con las correas de fachada (tubos de 120x80x3) y con cruces de San Andrés. Los perfiles utilizados en estos arriostramientos están acotados en el detalle de cerramiento: tubos 100x100x4. Ver detalles de unión viga-pilar (apartado 2.4) y tipología estructural (apartado 2.1).</li></ul>
${_wuFig("img/ci/edif1_j26-alzado.jpg", "Alzado del pórtico principal (plano): dintel IPE-300 acartelado, pilares IPE-400 y correas")}` },
  { t: "CI10", sec: "ci10-3", n: "2.3", fig: _edJav, q: _wuQ(_edJ1P2, "2.3.", "Uniones pilar-cimentación (1 punto)<br>Explicar el mecanismo de resistencia."),
    s: `<p>Se presenta una <b>unión rígida</b> a falta de comprobar las dimensiones resistentes del dispositivo de anclaje:</p>
<ul><li>disposición (brazo mecánico con momento flector dominante, $z=500$ mm);</li>
<li>diámetro y longitud de los pernos (barras de acero roscadas con métrica de paso normal de 22 mm y longitud de anclaje de 850 mm con terminación en patilla);</li>
<li>dimensión y espesores de la placa (700x400x20 mm), así como de sus rigidizadores (chapas de 14 mm).</li></ul>
<p>Aunque no está acotado, debe asegurarse que el pilar IPE-400 está unido rígidamente a la placa base por medio de soldaduras en ángulo en todo su perímetro o soldaduras de penetración total en alas y alma. También ha de asegurarse que todas las cartelas de rigidización de la placa base están unidas rígidamente a ésta y al pilar por medio de soldaduras. La rigidez de la placa base debe asegurar que no se producen rotaciones locales entre pilar y placa, y que el momento del pilar se transmite íntegramente a la cimentación, por compresión del hormigón y tracción en las barras de acero.</p>
<p>Los 4 pernos de 22 mm de diámetro separados 500 mm del eje del ala del pilar en compresión deben garantizar el <b>par interno de fuerzas (tracción–compresión)</b> entre anclajes y hormigón, condición necesaria para la transmisión de momento. Así mismo, la <b>longitud de anclaje</b> de 850 mm de los pernos debe ser suficiente para transmitir al hormigón los esfuerzos de tracción y cortante de éstos, evitando el arrancamiento del perno o del cono de hormigón.</p>
${_wuFig("img/ci/edif1_j26-base.jpg", "Base de anclaje del plano (escala 1:10)")}` },
  { t: "CI10", sec: "ci10-2", n: "2.4", fig: _edJav, q: _wuQ(_edJ1P2, "2.4.", "Unión pilar-viga (1 punto)<br>Explicar el mecanismo de resistencia."),
    s: `<p><b>Unión rígida</b> a falta de comprobar las dimensiones resistentes de los elementos de conexión (<mark class="mk mk6"><i>6</i>soldaduras de unión entre perfiles</mark>) y de los perfiles rigidizados.</p>
<ul><li>Tal y como se ha comentado antes, <mark class="mk mk1"><i>1</i>el aumento de canto del IPE-300 hasta 600 mm en la unión con el pilar</mark> indica la necesidad de sección resistente en la viga para soportar flexiones negativas (<mark class="mk mk2"><i>2</i>tracciones en el ala superior</mark>).</li>
<li>Además, la presencia de <mark class="mk mk3"><i>3</i>rigidizadores en el pilar dando continuidad a las alas de la viga (chapas de 12 mm de espesor)</mark> y <mark class="mk mk4"><i>4</i>en el alma de éste (chapa de 15 mm)</mark> indican la necesidad de evitar fenómenos locales de inestabilidad en <mark class="mk mk5"><i>5</i>las alas y alma del pilar (IPE-400)</mark> por las cargas de tracción y compresión en las alas de la viga.</li>
<li><mark class="mk mk6"><i>6</i>No están acotadas las soldaduras de unión entre los perfiles</mark>, pero debe asegurarse que éstas garantizan la continuidad estructural sin pérdida de rigidez ni resistencia, es decir, que transmiten íntegramente los esfuerzos de tracción y compresión de las alas de la viga al pilar, así como los cortantes de alma.</li>
<li>Se recomiendan <mark class="mk mk6"><i>6</i>soldaduras de penetración total en las alas y de ángulo para el alma</mark> ya que posiblemente se ejecutarán en obra y en altura.</li></ul>
${_wuFig("img/ci/edif1_j26-esquina-marcado.jpg", "Nudo de esquina del plano con cada frase de la solución marcada con su color y número. Tócalo para verlo en grande")}
<div class="modelo"><b class="t">Dónde está cada cosa y por qué</b><ol class="mk-list"><li><mark class="mk mk1"><i>1</i>Cartabón</mark> El triángulo bajo la línea rayada (el ala de abajo del IPE-300) hace crecer la viga de 300 a <b>600</b> en 2200 mm. Junto al pilar el momento es máximo y negativo: la viga necesita más canto justo ahí.</li><li><mark class="mk mk2"><i>2</i>Ala superior + chapa de cabeza ≠700x180x12</mark> Con momento negativo, el ala de arriba <b>tira</b> (tracción). La chapa de cabeza, que se ve en planta arriba (400 sobre el pilar + 300 sobre la viga), cose esa ala al pilar para que esa tracción pase.</li><li><mark class="mk mk3"><i>3</i>Rigidizadores 2≠373x80x12</mark> La línea horizontal dentro del pilar, a la altura de donde acaba la cartela, que es donde el ala de abajo de la viga <b>empuja</b> (compresión). Sin ella, ese empuje aplastaría el alma del pilar. 373 es la altura libre entre las alas del IPE-400.</li><li><mark class="mk mk4"><i>4</i>Chapa diagonal 2≠486x80x15</mark> Une las dos esquinas del recuadro del nudo. El par tracción arriba + compresión abajo intenta deformar ese recuadro (cortante): la diagonal lo impide.</li><li><mark class="mk mk5"><i>5</i>Pilar IPE-400</mark> Es la pieza que hay que proteger: sus alas y su alma son las que se abollarían sin 3 y 4.</li><li><mark class="mk mk6"><i>6</i>Soldaduras</mark> La raya donde la viga toca el pilar. El plano no da su tamaño; por eso la solución dice «a falta de comprobar» y recomienda penetración total en las alas y de ángulo en el alma.</li></ol></div>
` },
  { t: "CI10", sec: "ci10-6", n: "2.5", fig: _edJav, q: _wuQ(_edJ1P2, "2.5.", "Materiales y tratamientos (1 punto)<br>Indicar los materiales propuestos para los distintos productos de acero y proponer materiales para los no indicados. Proponer también una estrategia de durabilidad para la estructura."),
    s: `<ul><li>Chapas y perfiles laminados: <b>S275JR</b> (según plano)</li>
<li>Tubos: <b>S275J0H o S235JRH</b></li>
<li>Pernos de anclaje: <b>B500S</b> (no se especifica en plano)</li></ul>
<p>Sólo se define el material para los perfiles laminados. Los tubos de arriostramientos pueden ser acabados en caliente (según UNE-EN 10201) o conformados en frío (según UNE-EN 10219). No hay tornillos ya que todas las uniones parecen soldadas.</p>
${_wuFig("img/ci/edif1_j26-cuadros.jpg", "Medición del pórtico principal y cuadro de características técnicas del plano")}
<p>Para un ambiente de baja corrosividad (C2) como el indicado se propone:</p>
<ol><li>Diseño y construcción adecuada evitando acumulaciones de agua, asegurando superficies lisas y secciones cerradas secas, etc.;</li>
<li>sistema de protección superficial (1/2 capas de imprimación y capas de acabado);</li>
<li>plan de mantenimiento (repintado cada 5 años).</li></ol>
<p><b>Nota: Los errores conceptuales califican cero en toda la pregunta.</b></p>` },
  { t: "CI12", sec: "ci12-3", n: "3.1", fig: _edJav, q: _wuQ(_edJ1P3, "3.1.", "Identificar los sistemas de cubierta y fachadas, proponiendo un sistema para los no definidos en el plano (0,5 puntos)."),
    s: `<ul><li><b>Cubierta:</b> panel sándwich de 40 mm de canto</li>
<li><b>Fachada:</b> (1) Panel prefabricado de hormigón de 160 mm en los 4 metros inferiores, y (2) panel sándwich en los 2,4 metros superiores. No se acota el espesor del panel de fachada.</li></ul>
<p>No se especifican las características del panel de cubierta ni del de fachada. Tampoco se dan datos de requerimientos de habitabilidad.</p>
${_wuFig("img/ci/edif1_j26-alzado.jpg", "Alzado del plano con el detalle cerramiento-riostra: panel sándwich de cubierta de 4 cm y panel prefabricado de hormigón de 16 cm")}` },
  { t: "CI6", sec: "ci6-5", n: "3.2", fig: "img/ci/edif1_j26-hojas.jpg", q: _wuQ(_edJ1P3, "3.2.", "Suponiendo un panel sándwich de cubierta tipo Ondatherm 900 con núcleo aislante de espuma de poliisocianurato (PIR) cuyas características se indican en la hoja adjunta, verificar si se cumplen los requisitos de resistencia para las cargas indicadas y qué requisitos de aislamiento térmico podría cumplir (1,25 puntos).<br>Se sabe que el peso del panel es de unos 10 kg/m² y el viento en cubierta produce succiones. Adoptar los coeficientes de mayoración (γ) y simultaneidad (Ψ<sub>0</sub>) que aparecen en las tablas siguientes.<br><br><i>En la figura: Tabla 4.1 (coeficientes parciales de seguridad γ), Tabla 4.2 (coeficientes de simultaneidad ψ) y la hoja adjunta del panel Arval Ondatherm 900C, con su aislamiento térmico y su tabla de utilización.</i>"),
    s: `<p><b>Cargas máximas en Estado Límite Último (ELU):</b></p>
<ul><li>Máxima carga vertical: $1{,}35\\cdot 0{,}10+1{,}5\\cdot 0{,}40+1{,}5\\cdot 0{,}5\\cdot 0{,}30=0{,}96\\ \\text{kN/m}^2$</li>
<li>Mínima carga vertical: $0{,}8\\cdot 0{,}10-1{,}5\\cdot 0{,}45=-0{,}595\\ \\text{kN/m}^2$ <span class="muted">(el documento escribe 0,595, sin el signo)</span></li>
<li>Separación máxima entre apoyos: 2,505 m</li></ul>
<p>Según la información del fabricante, el panel sándwich de 40 mm soportaría una carga de 1,66 kN/m² como viga continua con 2,5 metros de luz, por lo que es válido para este caso ya que la carga máxima estimada es de 0,96 kN/m².</p>
<p>Por lo que se refiere a los requisitos de aislamiento térmico, el panel tiene una transmitancia térmica de 0,53 W/m²K que es un valor relativamente alto para garantizar condiciones térmicas de confort. En caso de demandas energéticas mayores se recomienda aumentar el espesor de panel o cambiar el material del núcleo aislante.</p>
${_wuFig("img/ci/edif1_j26-utilizacion.jpg", "Tabla de utilización que acompaña la solución: 40 mm y 2,5 m → 166 daN/m² = 1,66 kN/m²")}` },
  { t: "CI12", sec: "ci12-1", n: "3.3", fig: _edJav, q: _wuQ(_edJ1P3, "3.3.", "Indicar cómo se resuelven los requisitos de seguridad y habitabilidad para las envolventes y proponer alternativas para mejorar las prestaciones de los sistemas (1,25 puntos)."),
    s: `<p>Los requisitos de seguridad y habitabilidad en las envolventes se resuelven con un diseño correcto y una ejecución adecuada, cumpliendo la normativa técnica aplicable (en España, el Código Técnico de la Edificación).</p>
<p><b>Seguridad y funcionalidad estructural</b></p>
<ul><li>Incluyen: resistencia, estabilidad y aptitud al servicio de las envolventes (soportar las cargas permanentes y variables sin riesgo de colapso y deformaciones excesivas, fundamentalmente) y protección contra el fuego.</li>
<li>Se aseguran por la parte resistente de las envolventes, es decir, por la chapa metálica grecada en el panel de cubierta y por las paredes de hormigón pretensado en fachada.</li>
<li>La resistencia contra el fuego se garantiza, además de por la resistencia al fuego de los materiales resistentes (fundamentalmente por el hormigón ya que el acero tiene baja resistencia al fuego), por los materiales aislantes. En este caso, no parece que el riesgo de incendio sea elevado ya que el panel prefabricado de hormigón no lleva aislante.</li>
<li>Para mejorar la seguridad y funcionalidad estructural se pueden colocar capas grecadas de mayor canto, lo que conlleva normalmente paneles de mayor espesor en cubierta, y aumentar el espesor de las placas alveolares en fachada. Para aumentar la resistencia contra el fuego se puede sustituir el núcleo aislante de PIR por lana de roca.</li></ul>
<p><b>Habitabilidad</b></p>
<ul><li>Incluyen: salubridad (estanqueidad, impermeabilización y ventilación), aislamiento térmico y aislamiento acústico.</li>
<li>El núcleo de PIR proporciona el aislamiento térmico y acústico en la cubierta.</li>
<li>La impermeabilización y la estanqueidad dependen, además de los materiales en contacto con el exterior, de la correcta ejecución de todas las juntas.</li>
<li>No hay información sobre el sistema de ventilación, pero seguramente se disponga de huecos en la envolvente para garantizar la ventilación natural.</li></ul>
<p><b>Alternativas para mejorar</b></p>
<ul><li>Paneles prefabricados de cubierta de mayores espesores y con núcleos aislantes de poliuretano (PUR) o lana de roca pueden proporcionar mayor aislamiento térmico y acústico, así como una mayor protección contra el fuego sin necesidad de ir a paneles prefabricados in situ. Esta solución permite comparar las soluciones de varios fabricantes y una instalación rápida.</li>
<li>Los paneles prefabricados in situ posibilitan soluciones a medida para grandes requisitos de resistencia y habitabilidad: doble chapa trabajando conjuntamente, distintos materiales aislantes y espesores, así como la posibilidad de colocar barrera de vapor.</li>
<li>Los sistemas de chapa y membrana impermeabilizante se suelen utilizar en cubiertas planas.</li>
<li>De la misma forma, las prestaciones aislantes de la fachada se pueden mejorar colocando núcleos aislantes en las zonas aligeradas del panel prefabricado de hormigón, o colocando paneles ligeros de altas prestaciones similares a los empleados en cubierta.</li></ul>
<p><b>Nota: Los errores conceptuales califican cero en toda la pregunta.</b></p>` }
  ] },
{ id: "ED2J26", version: "II · julio 2026", year: 2026, title: "Edificación II · julio 2026 (con solución)",
  label: "Solución del examen (departamento)", by: "la solución del departamento",
  note: "Examen «Edificación industrial (II)» del 10 de julio de 2026 (ETSII, Departamento de Ingeniería Mecánica). Una pregunta en cinco apartados de 2 puntos. La solución viene en azul dentro de la propia hoja del examen: es la del departamento. La pregunta remite a la nave almacén de Jávea, la del examen de la parte I: la figura es el plano de ese examen.",
  qs: [
  { t: "CI11", sec: "ci11-1", n: "1", fig: _edJav, q: _wuQ(_edJ26, "1.", "Tipología estructural (2 puntos)<br>Describir el esquema estático resistente, justificando cómo se garantiza la estabilidad en el plano y fuera del plano."),
    s: `<ul><li>La solución más habitual para estas dimensiones de nave es la de <b>vigas Delta apoyada sobre pilares</b>.</li>
<li>La alternativa de <b>pórtico rígido triarticulado</b> también está disponible en hormigón prefabricado para estas luces (hasta 22-24 m) y alturas (hasta 7 m).</li>
<li>Al ser una nave de pequeñas dimensiones y sin esfuerzos sísmicos, la <b>estabilidad fuera del plano</b> podría garantizarse con las correas de cubierta y cerramientos laterales de bloques en toda la altura.</li>
<li>Si fuera necesario se podrían colocar <b>arriostramientos metálicos adicionales</b> en los planos de cubierta y pórticos laterales.</li></ul>` },
  { t: "CI11", sec: "ci11-1", n: "2", fig: _edJav, q: _wuQ(_edJ26, "2.", "Formas resistentes (2 puntos)"),
    s: `<ul><li>Los <b>pilares</b> son secciones rectangulares de hormigón armado.</li>
<li>Las <b>vigas Delta</b> son secciones en I de canto variable de hormigón pretensado.</li>
<li>El canto mínimo es en apoyos (momento flector nulo) y el canto máximo en el centro de vano (momento flector máximo).</li></ul>` },
  { t: "CI11", sec: "ci11-2", n: "3", fig: _edJav, q: _wuQ(_edJ26, "3.", "Uniones tipo (2 puntos)"),
    s: `<p><b>Unión pilar-cimentación</b></p>
<ul><li>Debe ser <b>rígida</b> para asegurar la estabilidad de la estructura.</li>
<li>La unión se puede realizar por <b>cáliz, vainas y pernos</b>.</li>
<li>También hay <b>uniones mixtas con vainas y pernos</b> que ofrece ventajas constructivas con respecto a las anteriores cuando las tolerancias de montaje no sean muy restrictivas: mejor nivelación que con la unión con cáliz y vainas, así como la no necesidad de arriostramiento provisional.</li>
<li>Si las exigencias de nivelación son muy restrictivas habría que realizar uniones con <b>pernos</b>.</li></ul>
<p><b>Unión pilar-viga</b></p>
<ul><li>Es <b>articulada en el plano</b> y se realiza por medio de una barra pasante a cada lado del alma.</li></ul>` },
  { t: "CI7", sec: "ci7-7", n: "4", fig: _edJav, q: _wuQ(_edJ26, "4.", "Ventajas e inconvenientes de la solución en hormigón prefabricado (2 puntos)"),
    s: `<p>La solución de hormigón prefabricado presenta, al igual que el acero, las ventajas e inconvenientes de la construcción industrializada fuera de obra:</p>
<ul><li><b>Por un lado:</b> calidad y seguridad constructiva con fabricación controlada en taller y montaje fácil y rápido en obra.</li>
<li><b>Por otro:</b> los problemas de enlace característicos de las estructuras no monolíticas.</li></ul>
<p>Frente a la solución metálica:</p>
<ul><li><b>Ventajas del hormigón:</b> mejores prestaciones de durabilidad y resistencia frente al fuego.</li>
<li><b>Inconvenientes del hormigón:</b> errores de montaje mayores; requiere maquinaria en obra de mayores dimensiones, ya que es mucho más pesada.</li>
<li><b>A favor del acero:</b> mayor versatilidad funcional, ya que cuenta con un amplio catálogo de formas y dimensiones resistentes fácilmente reciclables y reutilizables.</li></ul>` },
  { t: "CI12", sec: "ci12-1", n: "5", fig: _edJav, q: _wuQ(_edJ26, "5.", "Indicar de forma concisa los requisitos de seguridad y habitabilidad que debería cumplir la fachada de esa nave industrial (2 puntos)"),
    s: `<ul><li><b>Requisitos de seguridad y funcionalidad estructural:</b> resistencia, estabilidad y aptitud al servicio de la fachada (soportar el peso propio, el viento y las acciones accidentales sin riesgo de colapso y deformaciones excesivas, fundamentalmente) y protección contra el fuego.</li>
<li><b>Requisitos de habitabilidad:</b> salubridad (estanqueidad, impermeabilización y ventilación), aislamiento térmico y aislamiento acústico.</li></ul>` }
  ] },
{ id: "ED2526", version: "I · enero 2026", year: 2026, title: "Edificación I · enero 2026 (con solución)",
  label: "Solución del examen (departamento)", by: "la solución del departamento",
  note: "Primera parte del módulo I, 27 de enero de 2026. Tres preguntas de desarrollo (cimentación, estructura de acero y envolvente) con la solución del departamento. El plano de la pregunta 1 (Anejo 1) viene del documento de planos de la convocatoria; las figuras de la pregunta 2 son las del plano.",
  qs: [
  { t: "CI9", sec: "ci9-1", n: "1.1", fig: _wuPalos, figCap: "Plano del examen (Anejo 1). Tócalo para verlo en grande", q: _wuQ(_wuE1, "1.1", "Tipología (0,20 puntos):"),
    s: `<p>Cimentación superficial; zapata aislada bajo pilares principales unidas con vigas riostras</p><p class="small muted">En sencillo: «Tipología» pregunta <b>qué tipo de cimentación es</b>. Se contesta con una frase: superficial o profunda (aquí superficial, no hay pilotes); aislada, corrida o losa (aquí aislada: una zapata bajo cada pilar); y, si se ve en el plano, de qué es y qué la acompaña (hormigón armado, enano y vigas de atado entre zapatas). Vale poco, no hace falta justificarla.</p>` },
  { t: "CI7", sec: "ci7-1", n: "1.2", fig: _wuPalos, figCap: "Plano del examen (Anejo 1). Tócalo para verlo en grande", q: _wuQ(_wuE1, "1.2", "Materiales para el hormigón y el acero de las armaduras pasivas. Asumiendo que la designación equivalente para el hormigón según el Código Estructural es HA-35/B/30/XC2+XS1, explicar el significado de cada término (0,20 puntos)"),
    s: `<ul><li>Hormigón armado: <b>HA</b></li>
<li>Resistencia característica en N/mm²: <b>35</b></li>
<li>Clase de Consistencia: Blanda (<b>B</b>)</li>
<li>Tamaño máximo del árido en mm: <b>30</b></li>
<li>Designación al Ambiente (o clase de exposición): <b>XC2</b> (Corrosión por carbonatación, entorno húmedo, raramente seco); <b>XS1</b> (Corrosión por cloruros de origen marino, contacto con aerosoles marinos, pero no en contacto directo con el agua del mar)</li>
<li>Acero de armadura pasiva (barras corrugadas): <b>B 500S</b></li></ul>
<p>Acero soldable sin características especiales de soldabilidad (S) y límite elástico de 500 N/mm²</p>` },
  { t: "CI9", sec: "ci9-3", n: "1.3", fig: _wuPalos, figCap: "Plano del examen (Anejo 1). Tócalo para verlo en grande", q: _wuQ(_wuE1, "1.3", "Dimensiones resistentes (0,20 puntos)"),
    s: `<ul><li>Zapatas pórticos intermedios: 2,00 x 2,00 x 0,65 m</li>
<li>Zapatas pórticos extremos: 2,20 x 2,20 x 0,65 m</li>
<li>Vigas riostras: 0,40 x 0,40 m</li></ul>` },
  { t: "CI7", sec: "ci7-3", n: "1.4", fig: _wuPalos, figCap: "Plano del examen (Anejo 1). Tócalo para verlo en grande", q: _wuQ(_wuE1, "1.4", "Recubrimientos de la armadura de zapatas. Explicar qué es el recubrimiento nominal y para qué sirve."),
    s: `<ul><li>Recubrimiento inferior en contacto con el terreno: $\\gt 8$ cm</li>
<li>Recubrimiento lateral en contacto con el terreno: $\\gt 8$ cm</li></ul>
<p>En las zapatas de los pórticos intermedios se adopta:</p>
$$\\begin{cases} \\text{recubrimiento en } x: \\dfrac{200-9\\cdot 19}{2}=14{,}5\\ \\text{cm} \\\\[6pt] \\text{recubrimiento en } y: \\dfrac{200-10\\cdot 17}{2}=15\\ \\text{cm} \\end{cases}$$
<p>El recubrimiento del hormigón es la distancia entre la superficie exterior de la armadura (incluyendo cercos y estribos) y la superficie de hormigón más cercana.</p>
<p>El recubrimiento mínimo de una armadura es aquel que debe cumplirse en cualquier punto de la misma. Para garantizar estos valores mínimos, los planos de proyecto deben definir los recubrimientos nominales de las armaduras. Los recubrimientos nominales, incluyen, además de los valores mínimos, un margen de recubrimiento en función del nivel de control y ejecución del elemento constructivo.</p>
<p>Los recubrimientos mínimos dependen fundamentalmente de la clase de exposición ya que su objeto es proteger las armaduras, tanto de la corrosión como de la posible acción del fuego.</p><p class="muted"><b>¿Por qué más de 8 cm?</b> La solución no lo justifica. La zapata se hormigona directamente contra el terreno, y ahí el recubrimiento mínimo es de 70 mm (EHE-08, art. 37.2.4). Sumando el margen de ejecución: $c_{nom}=70+10=80$ mm. Si se hubiera puesto hormigón de limpieza, regiría el recubrimiento normal por clase de exposición.</p>` },
  { t: "CI7", sec: "ci7-3", n: "1.5", fig: _wuPalos, figCap: "Plano del examen (Anejo 1). Tócalo para verlo en grande", q: _wuQ(_wuE1, "1.5", "Calcular la cuantía geométrica de armadura (área de acero/área de hormigón en tanto por mil (‰) de las zapatas de los pórticos intermedios y explicar para que se utiliza (0,30 puntos)"),
    s: `<p>Armadura en $x$ (flexión fuera del plano del pórtico):</p>
$$10\\cdot\\dfrac{1{,}2^2\\cdot\\pi}{4}=11{,}3\\ \\text{cm}^2$$
<p style="text-align:center">$\\dfrac{A_s}{A_c}=\\dfrac{11{,}3}{200\\cdot 65}=0{,}8$ ‰</p>
<p>Armadura en $y$ (flexión en el plano del pórtico):</p>
$$11\\cdot\\dfrac{1{,}2^2\\cdot\\pi}{4}=12{,}4\\ \\text{cm}^2$$
<p style="text-align:center">$\\dfrac{A_s}{A_c}=\\dfrac{12{,}4}{200\\cdot 65}=0{,}95$ ‰</p>
<p>La cuantía geométrica expresa de forma adimensional el nivel de armado de una sección lo que permite: (1) verificar el cumplimiento de cuantías mínimas y máximas establecidas en la normativa; (2) comparar secciones de distinto tamaño o tipología; y (3) servir como parámetro de referencia para comprobar el dimensionamiento de las secciones.</p>` },
  { t: "CI9", sec: "ci9-3", n: "1.6", fig: _wuPalos, figCap: "Plano del examen (Anejo 1). Tócalo para verlo en grande", q: _wuQ(_wuE1, "1.6", "Dibujar una planta y una sección transversal esquemática indicando la posición de las armaduras (0,30 puntos)"),
    s: `<p>Croquis de la solución: sección transversal (izquierda) y planta con la parrilla (derecha).</p>${_wuFig("img/ci/edif2526-p1-sol.jpg", "Sección y planta de la zapata con la posición de las armaduras")}` },
  { t: "CI8", sec: "ci8-2", n: "2.1", fig: _wuNave, q: _wuQ(_wuE2, "2.1", "Tipología estructural. Describir el esquema estático resistente cómo se garantiza la estabilidad en el plano y fuera del plano (0,50 puntos)"),
    s: `${_wuFig("img/ci/edif2526-p2-21-marcado.jpg", "Plano de la nave de Alcalá (Anejo 2) con cada frase de la solución marcada con su color y número. Tócalo para verlo en grande")}
<p>Pórticos rígidos estables en el plano arriostrados fuera del plano en cubierta y en los pórticos laterales.</p>
<p>La estabilidad <b>en el plano</b> se asegura con nudos rígidos en las uniones <mark class="mk mk1"><i>1</i>pilar-cimentación</mark> y <mark class="mk mk2"><i>2</i>pilar-viga dintel</mark>. En el apartado 2.3 y 2.4 se describen los mecanismos de resistencia de estas uniones.</p>
<p>Por lo que se refiere a la estabilidad <b>fuera del plano</b>, <mark class="mk mk4"><i>4</i>las cabezas de compresión de la viga dintel</mark> se arriostran con <mark class="mk mk3"><i>3</i>las correas que sirven de sujeción a la cubierta</mark> y con los planos arriostrados con cruces de San Andrés entre los dos pórticos extremos. Esta rigidización horizontal en el plano de la cubierta permite llevar las cargas de viento frontales sobre los pórticos laterales y asegura un comportamiento uniforme entre pórticos para los empujes laterales. Los pórticos laterales, encargados de soportar el viento sobre los pórticos frontales, están formados por una viga de atado longitudinal (IPE-100), articulada o semirrígida (ver detalle 2 de unión viga-pilar) y arriostramientos en cruz en los pórticos extremos.<br><span class="muted"><b>En sencillo:</b> La parte de arriba del dintel está apretada y tiende a doblarse de lado; las correas la sujetan cada poco para que no se escape, y las cruces de San Andrés de la cubierta sujetan a su vez las correas. (dibujo en la lección 8.2)</span></p>
<div class="modelo"><b class="t">Cada número del dibujo, y por qué</b><ol class="mk-list"><li><mark class="mk mk1"><i>1</i>Detalle 1</mark> El círculo del pie de cada pilar: la base empotrada (la placa con 14 pernos de la pregunta 2.3).</li><li><mark class="mk mk2"><i>2</i>Nudo pilar-dintel</mark> El círculo de la esquina (y el de la cumbrera): la unión rígida con cartela de la pregunta 2.4.</li><li><mark class="mk mk4"><i>4</i>Dintel IPE 240</mark> La viga inclinada. Su ala de arriba está comprimida y tiende a pandear de lado.</li><li><mark class="mk mk3"><i>3</i>Correas ZF-140x3.0 cada 2,00 m</mark> Los ganchitos dibujados sobre el dintel (círculos azules) y el recuadro de datos. Atan el ala comprimida cada 2 m.</li></ol><p class="small muted mb0">Las cruces de San Andrés y la viga de atado IPE-100 solo aparecen en la vista 3D del plano (en el enunciado), en los vanos de los extremos; allí las etiquetas no se leen bien, por eso no las marco.</p></div>` },
  { t: "CI10", sec: "ci10-1", n: "2.2", fig: _wuNave, q: _wuQ(_wuE2, "2.2", "Formas y dimensiones resistentes. Justificar la conveniencia o no de utilizar estos perfiles o formas estructurales. Proponer soluciones para los elementos estructurales no definidos. (1 punto)"),
    s: `${_wuFig("img/ci/edif2526-p2-22-marcado.jpg", "Plano de la nave de Alcalá (Anejo 2) con cada frase de la solución marcada con su color y número. Tócalo para verlo en grande")}
<p><b><mark class="mk mk1"><i>1</i>Viga dintel: IPE-240</mark> acartelada en los extremos con perfiles ⊥ de IPE-240</b></p>
<p><mark class="mk mk2"><i>2</i>El canto de la viga-dintel en apoyos (unión con el pilar) es de unos 450 mm</mark>. De esta forma se obtiene una viga de canto variable con perfiles laminados que proporciona rigidez y resistencia en la zona más solicitada (máximo momento flector negativo) sin añadir peso en las secciones con menos esfuerzos.</p>
<p>Los perfiles en I ofrecen gran rigidez y resistencia con un mínimo peso ya que concentran el material donde estructuralmente es necesario (fibras extremas) y elimina donde es ineficiente (zona cercana al eje neutro).</p>
<p>El ala comprimida de la viga dintel en flexión se arriostra con las correas que sirven de sujeción a la cubierta (<mark class="mk mk3"><i>3</i>perfiles ZF-140x3</mark>). Los perfiles en Z conformados en frío son ligeros y proporcionan rigidez y resistencia a flexión en los dos planos y gran ligereza. Por esta razón, se utilizan ampliamente como correas de cubierta.</p>
${_wuFig("img/ci/edif2526-p2-perfiles.jpg", "Perfil en I (IPE) y perfil en Z conformado en frío")}
<p>No está definido el tipo perfil que se utiliza como arriostramiento de cubierta. Seguramente se emplean los <mark class="mk mk4"><i>4</i>angulares L 60 x 80</mark> indicados en la tabla de materiales. Los perfiles tubulares (circulares o rectangulares cerrados) son especialmente adecuados para arriostramientos sometidos a tracción y compresión porque combinan alta eficiencia estructural, comportamiento simétrico y excelente estabilidad frente al pandeo. Tradicionalmente se ha utilizado, por las mismas razones, perfiles angulares de alas iguales.</p>
<p><b><mark class="mk mk5"><i>5</i>Pilares: HE-240 A</mark></b> <span class="muted">(así en la solución; en el plano figura HE 280 A)</span></p>
<p>Tal y como se ha comentado antes los perfiles en I proporcionan una relación rigidez-resistencia/peso óptima para la flexión uniaxial. Los perfiles en H proporcionan mayor rigidez transversal y mejor estabilidad frente al pandeo que los perfiles en I, por lo que soportan mejor las flexiones biaxiales y flexocompresiones. Dentro de la gama de perfiles europeos de alas anchas HE, la gama HE A es la más ligera.</p>
<p>En este caso, los pilares han de soportar flexiones en los dos planos debidas a las cargas horizontales de viento (y sismo) y compresiones debidas a las cargas verticales (permanentes, uso, etc.). Las cargas verticales también producen flexiones en el plano. La estabilidad fuera del plano se debe asegurar con la rigidez y resistencia de la sección en el eje más débil, y la coacción en cabeza con un perfil IPE 100 unido únicamente al pilar por medio de una sobre soldadura en ángulo a lo largo del alma, por lo que se puede considerar como articulada o semirrígida con muy poca capacidad para transmitir momentos. Los pilares de los pórticos extremos se arriostran en el plano lateral con cruces de San Andrés para dar rigidez longitudinal al conjunto. Los perfiles utilizados en estos arriostramientos no están definidos y es válido todo lo comentado para arriostramientos de vigas. Ver comentarios de unión viga-pilar (apartado 2.4) y tipología estructural (apartado 2.1)</p>
<div class="modelo"><b class="t">Cada número del dibujo, y por qué</b><ol class="mk-list"><li><mark class="mk mk1"><i>1</i>IPE 240</mark> El dintel, en los dos faldones.</li><li><mark class="mk mk2"><i>2</i>Cartela</mark> En la esquina (círculo): la viga crece a unos 450 mm, con media IPE-240 soldada debajo. El detalle está en la pregunta 2.4.</li><li><mark class="mk mk3"><i>3</i>ZF-140x3.0</mark> Las correas, en el recuadro de datos del pórtico: perfil en Z de 140 mm y 3 mm de espesor, cada 2 m.</li><li><mark class="mk mk4"><i>4</i>L60x8</mark> En la tabla de «Angulares», fila «Anclajes de tirantes»: angular de 60 × 8 mm. La solución escribe «L 60 x 80», pero el plano dice L60x8.</li><li><mark class="mk mk5"><i>5</i>HE 280 A</mark> Los pilares. La solución escribe HE-240 A, pero en el plano pone HE 280 A.</li></ol></div>` },
  { t: "CI10", sec: "ci10-3", n: "2.3", fig: "img/ci/edif2526-p2-base.jpg", figCap: "Detalle 1 del plano (Anejo 2): unión pilar-cimentación", q: _wuQ(_wuE2, "2.3", "Uniones pilar-cimentación. Explicar el mecanismo de resistencia (0,75 puntos)"),
    s: `${_wuFig("img/ci/edif2526-p2-base-marcado.jpg", "Detalle 1 del plano (Anejo 2) con cada dato de la solución marcado con su color y número. Tócalo para verlo en grande")}
<p>Se representa una <b>unión rígida</b> a falta de comprobar las dimensiones resistentes del dispositivo de anclaje: disposición (<mark class="mk mk1"><i>1</i>brazo máximo de 470 mm</mark>), <mark class="mk mk2"><i>2</i>diámetro (20 mm)</mark> y longitud de los pernos (<mark class="mk mk3"><i>3</i>anclaje en patilla con longitud de 450 mm</mark>); <mark class="mk mk4"><i>4</i>dimensión y espesores de la placa (350x550x25)</mark> así como de <mark class="mk mk5"><i>5</i>sus rigidizadores (chapas de 50 mm de espesor)</mark>. Los pernos son <mark class="mk mk2"><i>2</i>barras roscadas de calidad B 400 S</mark>.</p>
<p>El pilar HE 280 está unido rígidamente a la placa base por medio de <mark class="mk mk6"><i>6</i>soldaduras en ángulo de 6 mm de garganta en todo su perímetro</mark>. También las cartelas de rigidización de la placa base están unidas rígidamente a ésta y al pilar por medio de <mark class="mk mk6"><i>6</i>soldaduras en ángulo de 5 mm de garganta en ambas caras</mark>. La rigidez de la placa base debe asegurar que no se producen rotaciones locales entre pilar y placa, y que el momento del pilar se transmite íntegramente a la cimentación, por compresión del hormigón y tracción en las barras de acero.</p>
<p>Los <mark class="mk mk7"><i>7</i>4 pernos de 20 mm de diámetro separados 510 mm del borde</mark> deben garantizar el par interno de fuerzas (tracción-compresión) entre anclajes y hormigón, condición necesaria para la transmisión de momento en el plano. De la misma forma, fuera del plano del pórtico se disponen <mark class="mk mk8"><i>8</i>5 pernos de 20 mm a 310 mm del borde</mark> para transmitir a la cimentación los momentos de flexión longitudinal. Así mismo, la <mark class="mk mk3"><i>3</i>longitud de anclaje de 450 mm</mark> de los pernos debe ser suficiente para transmitir al hormigón los esfuerzos de tracción y cortante de éstos, evitando el arrancamiento del perno o del cono del hormigón.</p>
<div class="modelo"><b class="t">Cada número del dibujo, y por qué</b><ol class="mk-list"><li><mark class="mk mk1"><i>1</i>470 mm</mark> La distancia entre la primera y la última columna de pernos: 4 × 117,5 = 470 (o 550 − 40 − 40). Es el <b>brazo</b> del par: un perno tira en un lado y el hormigón empuja en el otro. Cuanto más separados, más momento aguantan.</li><li><mark class="mk mk2"><i>2</i>14 Ø 20, B 400 S</mark> Los círculos rojos: 14 pernos de 20 mm de diámetro, de barra corrugada B 400 S (acero de armar, $\gamma_s=1{,}15$).</li><li><mark class="mk mk3"><i>3</i>450 mm y patilla de 100</mark> Lo que el perno se mete en el hormigón HA-25, con la punta doblada (patilla de 100 mm). Sirve para que no se arranque al tirar de él.</li><li><mark class="mk mk4"><i>4</i>Placa 350 × 550 × 25</mark> La placa base: 350 de ancho, 550 de largo y 25 mm de espesor. Reparte la compresión sobre el hormigón y agarra los pernos. Debajo lleva 20 mm de mortero de nivelación.</li><li><mark class="mk mk5"><i>5</i>Rigidizadores</mark> Las cartelas del alzado (el trapecio). Impiden que la placa se doble, para que el momento del pilar llegue entero a los pernos. La solución dice 50 mm de espesor; en la tabla del plano (rigidizadores pasantes) pone 8 mm, así que el 50 parece una errata.</li><li><mark class="mk mk6"><i>6</i>Soldaduras 6 y 5</mark> El símbolo «6» de la sección A-A: el pilar va soldado a la placa por todo su contorno, con garganta de 6 mm. El «5» del alzado: las cartelas van soldadas con garganta de 5 mm por las dos caras.</li><li><mark class="mk mk7"><i>7</i>4 pernos a 510 mm</mark> Cada columna de los lados tiene 4 pernos. La de la derecha está a 550 − 40 = 510 mm del borde izquierdo. Este par da el momento <b>en el plano del pórtico</b>.</li><li><mark class="mk mk8"><i>8</i>5 pernos a 310 mm</mark> Cada fila de arriba y de abajo tiene 5 pernos, a 350 − 40 = 310 mm del otro borde. Dan el momento <b>fuera del plano</b> (flexión longitudinal, viento en el hastial).</li></ol><p class="small muted mb0">Las 4 esquinas cuentan en las dos cosas: 5 + 5 + 2 + 2 = 14 pernos.</p></div>` },
  { t: "CI10", sec: "ci10-2", n: "2.4", fig: "img/ci/edif2526-p2-nudo.jpg", q: _wuQ(_wuE2, "2.4", "Unión pilar-viga. Explicar el mecanismo de resistencia (0,75)"),
    s: `${_wuFig("img/ci/edif2526-p2-nudo-marcado.jpg", "Detalle 2 del plano (Anejo 2) con cada frase de la solución marcada con su color y número. Tócalo para verlo en grande")}
<p><b>Unión rígida</b> a falta de comprobar las dimensiones resistentes de los elementos de conexión (soldaduras de unión entre perfiles) y de los perfiles rigidizados.</p>
<p>Tal y como se ha comentado antes, <mark class="mk mk1"><i>1</i>el aumento de canto del IPE-240 hasta 450 mm en la unión con el pilar</mark> indica la necesidad de sección resistente en la viga para soportar flexiones negativas (<mark class="mk mk2"><i>2</i>tracciones en el ala superior</mark>). Además, la presencia de <mark class="mk mk3"><i>3</i>rigidizadores en el pilar dando continuidad a las alas de la viga (chapas de 11 mm de espesor)</mark> indican la necesidad de evitar fenómenos locales de inestabilidad en <mark class="mk mk4"><i>4</i>las alas y el alma del pilar (HE-280 A)</mark> por las cargas de tracción y compresión en las alas de la viga.</p>
<p><mark class="mk mk5"><i>5</i>Las soldaduras de unión entre perfiles, en ángulo por ambas caras</mark>, deben asegurar que garantizan la continuidad estructural sin pérdida de rigidez ni resistencia, es decir, que transmiten íntegramente los esfuerzos de tracción y compresión de las alas de la viga al pilar, así como los cortantes del alma.</p>
<p>Se recomienda cambiar las soldaduras en ángulo que se ejecuten en obra y en techo por <mark class="mk mk5"><i>5</i>soldaduras de penetración total</mark> (unión de las alas de la viga al pilar)</p>
<div class="modelo"><b class="t">Cada número del dibujo, y por qué</b><ol class="mk-list"><li><mark class="mk mk1"><i>1</i>Cartela</mark> El triángulo bajo la viga: media IPE-240 soldada debajo (la «Cartela 1/2 IPE 240»), que en el pilar da 240 + 215 ≈ 450 mm de canto. Va junto al pilar porque ahí el momento negativo es máximo.</li><li><mark class="mk mk2"><i>2</i>Ala superior</mark> Con momento negativo, el ala de arriba de la viga tira (tracción) del pilar.</li><li><mark class="mk mk3"><i>3</i>Rigidizadores 251x135x11 y 244x135x11</mark> Las dos chapas horizontales dentro del pilar, de 11 mm: una a la altura del ala de arriba de la viga y otra a la del final de la cartela. En el D1 se ven en planta, a los dos lados del alma.</li><li><mark class="mk mk4"><i>4</i>Pilar HE 280 A</mark> La pieza que hay que proteger: sin los rigidizadores, el tirón y el empuje de las alas de la viga abollarían sus alas y su alma.</li><li><mark class="mk mk5"><i>5</i>Soldaduras</mark> Los símbolos de soldadura en ángulo (los números 4 y 3, la garganta en mm, con el triángulo). La solución propone cambiar las que se hagan en obra por soldaduras de penetración total.</li><li><mark class="mk mk6"><i>6</i>Viga IPE 240</mark> El dintel, que llega al pilar ya agrandado por la cartela.</li></ol></div>` },
  { t: "CI10", sec: "ci10-6", n: "2.5", fig: _wuNave, q: _wuQ(_wuE2, "2.5", "Materiales y tratamientos. Indicar los materiales propuestos para los distintos productos de acero y proponer materiales para los no indicados. Proponer una estrategia de durabilidad para la estructura (0,50 puntos)"),
    s: `${_wuFig("img/ci/edif2526-p2-25-marcado.jpg", "Plano de la nave de Alcalá (Anejo 2) con cada frase de la solución marcada con su color y número. Tócalo para verlo en grande")}
<ul><li><mark class="mk mk1"><i>1</i>Chapas y perfiles laminados: <b>S275JR</b></mark> (no se especifica el grado en el plano)</li>
<li><mark class="mk mk2"><i>2</i>Correas: <b>S235JRZ</b></mark> (no se especifica el grado en el plano)</li>
<li><mark class="mk mk3"><i>3</i>Pernos de anclaje: <b>B400S</b></mark></li></ul>
<p>Se desconoce el ambiente de corrosividad, pero, en general, cualquier ambiente se recomienda:</p>
<ol><li>Diseño adecuado evitando acumulaciones de agua, asegurando superficies lisas y secciones cerradas secas, etc.</li>
<li>Sistemas de protección superficial (1/2 capas de imprimación y capas de acabado)</li>
<li>Plan de mantenimiento (repintado cada 5 años como mínimo)</li></ol>
<p>El sistema de protección superficial y el plan de mantenimiento se fijarán en función del ambiente de corrosividad.</p>
<div class="modelo"><b class="t">Cada número del dibujo, y por qué</b><ol class="mk-list"><li><mark class="mk mk1"><i>1</i>S275</mark> Columna «Material» de las tablas de placas, chapas y angulares. El plano no dice el grado (JR, J0…): lo propone la solución.</li><li><mark class="mk mk2"><i>2</i>S235</mark> En el recuadro de las correas: «Tipo de Acero: S235».</li><li><mark class="mk mk3"><i>3</i>B 400 S</mark> En las filas de los pernos (curvos y rectos): acero de armar corrugado, $\gamma_s=1{,}15$.</li></ol></div>` },
  { t: "CI12", sec: "ci12-2", n: "3.1", fig: _wuEnv, q: _wuQ(_wuE3, "3.1", "Clasifica el tipo de cubierta y cerramiento (0,20 puntos)"),
    s: `<p>Cubierta de doble chapa o panel sándwich montado in-situ</p>` },
  { t: "CI12", sec: "ci12-2", n: "3.2", fig: _wuEnv, q: _wuQ(_wuE3, "3.2", "Identifica los siguientes elementos que constituyen el cerramiento indicado el nombre, material y función (1,2 puntos)"),
    s: _wuTb(["Nº", "Nombre", "Material", "Función"], [
      ["1", "Correa (perfil UPN)", "Acero laminado en caliente", "Estructura secundaria soporte de la envolvente. Transmite las cargas que actúan sobre la envolvente a la estructura principal."],
      ["2", "Tornillo autorroscante", "Acero galvanizado", "Fijación del panel a las correas (por medio del elemento separador)"],
      ["3", "Chapa interior perfilada o grecada", "Acero o aluminio pre-galvanizado", "Soporte del aislante térmico<br>Capa envolvente exterior hermética<br>Coacción a las correas y elemento estructural resistente de las cargas interiores"],
      ["4", "Sistema separador (perfil en Z en fachada y perfil omega en cubierta)", "Acero galvanizado", "Resistencia y rigidez adecuadas para transmitir las cargas que actúan sobre la chapa exterior a las correas"],
      ["5", "Aislamiento", "Lana de roca, lana de vidrio u otro material aislante", "Barrera que frena el flujo del calor y también contribuye acústica"],
      ["6", "Tornillo autorroscante con arandela de estanqueidad", "Acero galvanizado", "Fijación exterior a sistema separador"],
      ["7", "Chapa exterior perfilada o grecada", "Acero o aluminio pre-galvanizado", "Capa envolvente exterior hermética (acabado e impermeabilización)<br>Elemento estructural resistente de las cargas exteriores"],
      ["8", "Pórtico principal (vigas en I de sección variable armadas o formadas con perfiles laminados)", "Acero laminado en caliente", "Estructura principal soporte de las correas de fachada y cubierta. Transmite las cargas que actúan sobre la envolvente al terreno."]]) },
  { t: "CI12", sec: "ci12-1", n: "3.3", fig: _wuEnv, q: _wuQ(_wuE3, "3.3", "Indica los requisitos indispensables que deben cumplir el cerramiento y la cubierta desde el punto de vista de Seguridad y Habitabilidad (0,60 puntos)"),
    s: `<p><b>Requisitos de seguridad y funcionalidad estructural</b></p>
<ul><li><b>Resistencia, estabilidad y aptitud al servicio:</b> Capacidad para soportar las cargas permanentes, variables (uso, viento y nieve) y accidentales sin riesgo de colapso y deformaciones excesivas.</li>
<li><b>Seguridad frente al Fuego:</b> Estabilidad de la estructura y no contribución al incendio (especialmente relevante con núcleos de lana de roca incombustibles)</li></ul>
<p><b>Habitabilidad:</b></p>
<ul><li><b>Aislamiento térmico y acústico:</b> Control de la temperatura y reducción del ruido</li>
<li><b>Impermeabilidad:</b> frente al agua y al vapor (barreras de vapor)</li>
<li><b>Estanqueidad:</b> frente al viento y a la combinación del agua y viento</li></ul>` }
  ] },
{ id: "EDT26", version: "II · enero 2026", year: 2026, title: "Edificación II · enero 2026, parte de trabajo (con solución)",
  label: "Solución del examen (departamento)", by: "la solución del departamento",
  note: "Parte II del módulo I (trabajo), sobre las naves de Palos y Alcalá de la primera parte. El documento pone «27 de enero de 2025», pero usa los planos de enero de 2026. 📄 <a href=\"pdf/ci/Enero2026_parte2_guiado.pdf\" target=\"_blank\" rel=\"noopener\"><b>Examen guiado en PDF</b></a>.",
  qs: [
  { t: "CI3", sec: "ci3-4", n: "U", fig: "img/ci/edif2526-t-parcela.jpg", q: "Pregunta de urbanismo industrial (10 puntos). Se solicita la cumplimentación de la tabla de justificación del cumplimiento de la normativa urbanística del PGOU para la parcela del proyecto (nave de Palos de la Frontera).<br><br>Condiciones: «Área Industrial Grado 2b», industria aislada · parcela mínima 1200 m² · retranqueo de 10 m a la alineación exterior y de 5 m a linderos (las casetas de portería pueden ir en la alineación con un frente máximo de 3 m) · altura máxima PB+1 y 10 m · edificabilidad 0,60 m²t/m²s · ocupación 80 % · una planta subterránea como máximo · 1 plaza de aparcamiento por cada 100 m² de superficie útil · usos compatibles terciarios, dotacionales, de servicio, de transporte e infraestructura.<br>Superficie construida 540 m², útil 524 m², altura a cumbrera 8,7 m.",
    s: `<p>La parcela sale de las cotas del plano: $(10+30+10)\\times(5+18+5)=50\\times28=1400$ m².</p>` + _wuTb(["", "Parámetro", "Normativa", "Proyecto", "¿Cumple?"], [
      ["1", "Calificación (uso)", "Industria grado 2b", "Almacén de medios de lucha contra la contaminación marina, muelle sur del puerto de Huelva (Palos de la Frontera)", "Sí"],
      ["2", "Usos compatibles", "Terciarios, dotacionales, de transporte e infraestructura", "Aseos, talleres y aparcamientos en la urbanización", "Sí"],
      ["3", "Sistema de ordenación tipológica", "Industrial aislada", "Edificio exento", "Sí"],
      ["4", "Nº de plantas", "PB+1", "Planta baja", "Sí"],
      ["5", "Ocupación", "80 %", "1400 × 0,8 = 1120 m²; 18 × 30 = 540 m² &lt; 1120 m²", "Sí"],
      ["6", "Edificabilidad", "0,6 m²/m²", "540 m² &lt; 840 m²", "Sí"],
      ["7", "Altura máxima", "10 m", "8,7 m &lt; 10 m", "Sí"],
      ["8", "Parcela mínima", "1200 m²", "1400 m² &gt; 1200 m²", "Sí"],
      ["9", "Separación a linderos", "Vial exterior 10 m; parcelas colindantes 5 m", "Calle 10 m; colindantes 5 m", "Sí"],
      ["10", "Aparcamientos", "1 plaza / 100 m² útiles", "540/100 = 5,4 → 6 plazas; el plano muestra 10 &gt; 6", "Sí"]]) +
      `<p class="muted">La norma habla de superficie útil: 524/100 = 5,24 → 6 plazas. Sale lo mismo.</p>` },
  { t: "CI11", sec: "ci11-3", n: "1.1", fig: _wuNave, q: "Pregunta 1 (7 puntos). Proponer una alternativa con prefabricados de hormigón para la estructura de la nave almacén municipal en el polígono industrial Alcalá del Valle, indicando y justificando el esquema estático resistente en el plano y fuera del plano, las formas resistentes para cada elemento estructural y uniones tipo habituales. Discutir sobre las ventajas e inconvenientes constructivos de esta solución.<br><br><b>1.1</b> Tipología estructural (1,75 puntos)",
    s: `<p>La solución más habitual para estas dimensiones de nave es la de <b>vigas Delta apoyadas sobre pilares</b>. La alternativa de pórtico rígido triarticulado también está disponible en hormigón prefabricado para estas luces, pero con alturas inferiores. Habría que consultar con distintos fabricantes la posibilidad de suministrar esta solución.</p><p>Al ser una nave de pequeñas dimensiones y estar situada en una zona de vientos moderados y con riesgo sísmico bajo, la estabilidad fuera del plano podría garantizarse con las correas de cubierta y los cerramientos laterales de bloques. Si fuera necesario se podrían colocar arriostramientos metálicos adicionales en los planos de cubierta y pórticos laterales.</p>` },
  { t: "CI11", sec: "ci11-1", n: "1.2", fig: _wuNave, q: "Pregunta 1 (7 puntos). Alternativa con prefabricados de hormigón para la nave de Alcalá del Valle.<br><br><b>1.2</b> Formas resistentes (1,75 puntos)",
    s: `<p>Los pilares son secciones rectangulares de hormigón armado y las vigas Delta son secciones en I de canto variable de hormigón pretensado. El canto mínimo es en apoyos (momento flector nulo) y el canto máximo en el centro de vano (momento flector máximo).</p>` },
  { t: "CI11", sec: "ci11-2", n: "1.3", fig: _wuNave, q: "Pregunta 1 (7 puntos). Alternativa con prefabricados de hormigón para la nave de Alcalá del Valle.<br><br><b>1.3</b> Uniones tipo (1,75 puntos)",
    s: `<p>La unión <b>pilar-cimentación</b> debe ser <b>rígida</b> para asegurar la estabilidad de la estructura. La unión se puede realizar por cáliz, vainas y pernos. También hay uniones mixtas con vainas y pernos que ofrecen ventajas constructivas con respecto a las anteriores cuando las tolerancias de montaje no sean muy restrictivas: mejor nivelación que con la unión con cáliz y vainas, así como la no necesidad de arriostramiento provisional. La solución con pernos permite mayor precisión en el montaje.</p><p>La unión <b>pilar-viga</b> es <b>articulada</b> en el plano y se realiza por medio de una barra pasante a cada lado del alma.</p>` },
  { t: "CI11", sec: "ci11-1", n: "1.4", fig: _wuNave, q: "Pregunta 1 (7 puntos). Alternativa con prefabricados de hormigón para la nave de Alcalá del Valle.<br><br><b>1.4</b> Ventajas e inconvenientes de la solución en hormigón prefabricado (1,75 puntos)",
    s: `<p>La solución de hormigón prefabricado presenta, al igual que el acero, las ventajas e inconvenientes de la construcción industrializada fuera de obra. Por un lado, calidad y seguridad constructiva con fabricación controlada en taller, así como montaje fácil y rápido en obra. Por otro, los problemas de enlace característicos de las estructuras no monolíticas.</p><p>La solución de hormigón ofrece mejores prestaciones de durabilidad y resistencia frente al fuego que la solución metálica, pero presenta errores de montaje mayores y requiere maquinaria en obra de mayores dimensiones, ya que es mucho más pesada. En cambio, la solución metálica presenta mayor versatilidad funcional, ya que cuenta con un amplio catálogo de formas y dimensiones resistentes fácilmente reciclables y reutilizables.</p>` },
  { t: "CI12", sec: "ci12-3", n: "2.1", fig: _wuPalos, figCap: "Plano de la nave de Palos (Anejo 1)", q: "Pregunta 2 (3 puntos). Identificar la solución constructiva para la envolvente de la nave almacén para la contaminación marina en el muelle sur de Palos de la Frontera (Huelva).<br><br><b>2.1</b> Identificar los sistemas de cubierta y fachadas (0,5 puntos)",
    s: `<ul><li>Cubierta: <b>panel sándwich de 40 mm</b> de canto</li><li>Fachada: <b>panel prefabricado de hormigón (placas alveolares) de 140 mm</b></li></ul><p>No se especifican las características del panel de cubierta ni de fachada. Tampoco se dan datos de requerimientos de habitabilidad.</p>` },
  { t: "CI12", sec: "ci12-4", n: "2.2", fig: "img/ci/edif2526-t-coef.jpg", q: "Pregunta 2. Envolvente de la nave de Palos.<br><br><b>2.2</b> Suponiendo un panel sándwich de cubierta tipo Ondatherm 900 con núcleo aislante de espuma de poliisocianurato (PIR), verificar si se cumplen los requisitos de resistencia para las cargas indicadas y qué requisitos de aislamiento térmico podría cumplir (1 punto).<br>Peso del panel 10 kg/m² · sobrecarga de uso 0,40 kN/m² · nieve (altitud inferior a 1000 m) 0,30 kN/m² · viento (succión) −0,45 kN/m². Coeficientes en las tablas.",
    s: `<p>Cargas máximas en estado límite último (ELU):</p>
$$q_{máx}=1{,}35\\cdot0{,}10+1{,}5\\cdot0{,}40+1{,}5\\cdot0{,}5\\cdot0{,}30=0{,}96\\ \\text{kN/m}^2$$
$$q_{mín}=0{,}8\\cdot0{,}10-1{,}5\\cdot0{,}45=-0{,}595\\ \\text{kN/m}^2$$
<p>Separación máxima entre apoyos: 2,2 m.</p>${_wuFig("img/ci/edif2526-t-ficha.jpg", "Ficha del Ondatherm 900 C: transmitancia y tabla de utilización (kg/m²)")}
<p>Según el fabricante, el panel sándwich de 40 mm soportaría una carga de 1,66 kN/m² como viga continua con 2,5 m de luz, por lo que es válido, ya que la carga máxima estimada es de 0,96 kN/m². En cuanto al aislamiento térmico, el panel tiene una transmitancia de 0,53 W/m²K, un valor relativamente alto para garantizar condiciones de confort. Si las demandas energéticas son mayores, se recomienda aumentar el espesor del panel o cambiar el material del núcleo aislante.</p>
<p class="muted">El documento escribe la carga mínima sin el signo: es succión, −0,595 kN/m². La tabla da 166 kg/m², que son unos 1,63 kN/m² con g = 9,81.</p>` },
  { t: "CI12", sec: "ci12-1", n: "2.3", fig: _wuPalos, figCap: "Plano de la nave de Palos (Anejo 1)", q: "Pregunta 2. Envolvente de la nave de Palos.<br><br><b>2.3</b> Indicar cómo se resuelven los requisitos de seguridad y habitabilidad para las envolventes y proponer alternativas para mejorar las prestaciones de los sistemas (1,5 puntos).",
    s: `<p>Los requisitos de seguridad y habitabilidad se resuelven con un diseño correcto y una ejecución adecuada, cumpliendo la normativa técnica aplicable (en España, el Código Técnico de la Edificación).</p>
<p><b>Seguridad y funcionalidad estructural</b>: resistencia, estabilidad y aptitud al servicio (soportar las cargas permanentes, variables y accidentales sin riesgo de colapso ni deformaciones excesivas) y protección contra el fuego. Se aseguran por la parte resistente de las envolventes: la chapa metálica grecada del panel de cubierta y la losa aligerada de hormigón armado en fachada. La resistencia al fuego la dan también los materiales aislantes. Para mejorar se pueden colocar grecas de mayor canto (paneles más gruesos) y, frente al fuego, sustituir el núcleo de PIR por lana de roca en cubierta.</p>
<p><b>Habitabilidad</b>: salubridad (estanqueidad, impermeabilización y ventilación), aislamiento térmico y acústico. El núcleo de PIR aísla la cubierta. La impermeabilización y la estanqueidad dependen de los materiales exteriores y de la correcta ejecución de todas las juntas. No hay información de ventilación; seguramente hay huecos para ventilación natural.</p>
<p><b>Mejoras</b>: paneles de cubierta más gruesos con núcleo de PUR o lana de roca, sin necesidad de ir a paneles in situ; esto permite comparar fabricantes e instalar rápido. Los paneles in situ permiten soluciones a medida: doble chapa trabajando conjuntamente, otros aislantes y espesores, y barrera de vapor. Los sistemas de chapa y membrana impermeabilizante se usan en cubiertas planas. En fachada, se pueden colocar núcleos aislantes en las zonas aligeradas del panel de hormigón.</p>` }
  ] },
{ id: "ED2425", version: "2024-25", year: 2025, title: "Examen 2024-25 · Edificación industrial",
  note: "Cinco preguntas: unión de pilar prefabricado, unión atornillada, forjado de placas alveolares, esquema de una nave y cubierta con catálogo. El catálogo de Arval de la pregunta 5 no viene en el documento.",
  qs: [
  { t: "CI7", sec: "ci7-1", n: "1.1", fig: "img/ci/edif2425-p1.jpg", q: _wuQ(_wuR1, "1.1", "Definir los materiales para la cimentación enterrada en un suelo no agresivo (XC2) y los pilares para una edificación con humedad del aire baja (XD1)"),
    s: _wuTb(["Material", "Designación (tipificación del hormigón, art. 33 CE)"], [
      ["Hormigón en cimentación", "HA-25 (o superior)/B/20/XC2"],
      ["Hormigón en pilares", "HA-30-35 (o superior)/F/20/XD1"],
      ["Acero pasivo", "B 500S"]]) },
  { t: "CI11", sec: "ci11-2", n: "1.2", fig: "img/ci/edif2425-p1.jpg", q: _wuQ(_wuR1, "1.2", "Explicar el proceso constructivo"),
    s: `<p><b>Zapata hormigonada in situ</b></p>
<ol><li>Excavación y preparación del terreno bajo zapata (en caso de que se requiera)</li>
<li>Vertido y endurecimiento de la capa de hormigón de limpieza</li>
<li>Colocación de la armadura de zapata (sobre separadores para asegurar el recubrimiento nominal)</li>
<li>Instalación de las esperas del pilar (armadura vertical y estribos) sobre la armadura de la zapata, y de las vainas metálicas corrugadas asegurando la posición.</li>
<li>Hormigonado de la zapata</li>
<li>Montaje y nivelación del pilar prefabricado</li>
<li>Inyección del mortero sin retracción dentro de las vainas</li></ol>
<p><b>Zapata prefabricada</b></p>
<ol><li>Excavación y preparación del terreno bajo zapata (en caso de que se requiera)</li>
<li>Vertido y endurecimiento de la capa de hormigón de limpieza</li>
<li>Colocación de zapata prefabricada</li>
<li>Montaje, nivelación y fijación del pilar prefabricado</li>
<li>Hormigonado in situ de la zapata prefabricada</li>
<li>Retirada de los dispositivos de ajuste del pilar</li></ol>` },
  { t: "CI11", sec: "ci11-2", n: "1.3", fig: "img/ci/edif2425-p1.jpg", q: _wuQ(_wuR1, "1.3", "Indicar si se trata de una unión rígida, nominalmente articulada o semirrígida explicando el mecanismo de resistencia (transmisión de esfuerzos del pilar a la cimentación)"),
    s: `<p><b>Unión rígida</b> a falta de comprobar las longitudes de anclaje de las armaduras pasantes del pilar dentro de la zapata (vainas). La continuidad de las armaduras del pilar asegura la transmisión de esfuerzos del pilar a la zapata. Los momentos flectores se transmiten por compresión del hormigón y tracción en las barras de acero.</p>` },
  { t: "CI7", sec: "ci7-5", n: "2.1", fig: "img/ci/edif2425-p2.jpg", q: _wuQ(_wuR2, "2.1", "Definir los materiales para chapas, perfiles y tornillos"),
    s: _wuTb(["Material", "Designación"], [["Chapas y perfiles", "S 275 JR"], ["Tornillos de alta resistencia", "10.9"]]) },
  { t: "CI10", sec: "ci10-2", n: "2.2", fig: "img/ci/edif2425-p2.jpg", q: _wuQ(_wuR2, "2.2", "Indicar si se trata de una unión rígida, nominalmente articulada o semirrígida explicando el mecanismo de resistencia"),
    s: `<p><b>Unión rígida</b> a falta de comprobar las dimensiones resistentes de los elementos de conexión. La distribución de tornillos por encima y debajo de las alas del dintel, así como a lo largo del alma de ésta, permite la transmisión de esfuerzos entre alas y almas de pilar y viga, asegurando el equilibrio de momentos, cortantes y axiles en el nudo.</p>
<p>Además, el aumento de sección en la viga y los rigidizadores en el pilar dando continuidad a las alas de las vigas indican la necesidad de sección resistente en la viga para soportar flexiones y la necesidad de evitar fenómenos de inestabilidad en el pilar por las cargas locales de las alas de la viga, respectivamente.</p>` },
  { t: "CI11", sec: "ci11-4", n: "3.1", fig: "img/ci/edif2425-p3.jpg", q: _wuQ(_wuR3, "3.1", "Clasificar el tipo de forjado"),
    s: `<p>Forjado unidireccional de hormigón armado por placas alveolares prefabricadas con capa de compresión hormigonada in situ. Las placas alveolares se apoyan en vigas de carga también prefabricadas.</p>` },
  { t: "CI11", sec: "ci11-4", n: "3.2", fig: "img/ci/edif2425-p3.jpg", q: _wuQ(_wuR3, "3.2", "Completar el siguiente cuadro para los elementos numerados en la figura"),
    s: _wuTb(["Nº", "Nombre", "Material", "Función"], [
      ["1", "Capa de compresión", "Hormigón armado (in situ)", "Continuidad de los elementos estructurales y rigidez estructural en centro de vano"],
      ["2", "Armadura de la capa de compresión", "Acero para armar (pasivo)", "Asegurar el buen comportamiento de la capa de compresión; evitar fisuración (retracción)"],
      ["3", "Armadura en apoyos", "Acero para armar (pasivo)", "Asegurar la continuidad de la losa en apoyos (tracción)"],
      ["4", "Placa alveolar", "Hormigón armado o pretensado", "Elemento estructural de piso (flexión)"],
      ["5", "Viga de carga", "Hormigón armado o pretensado", "Elemento estructural que transmite la carga de piso a los pilares (flexión). Soporte de las placas alveolares"]]) },
  { t: "CI7", sec: "ci7-7", n: "4.1", q: _wuQ(_wuR4, "4.1", "Discutir inconvenientes y ventajas de construir la nave en acero o en hormigón prefabricado, indicando ventajas e inconvenientes"),
    s: `<p>Se trata de una nave de dimensiones pequeñas viable tanto en prefabricados de hormigón como en perfiles laminados de acero. Al tratarse de una zona rural y con baja contaminación atmosférica podría ser más adecuada la solución metálica ya que el suministro es más fácil y requiere equipos más pequeños de montaje.</p>` },
  { t: "CI10", sec: "ci10-6", n: "4.2", q: _wuQ(_wuR4, "4.2", "Proponer una estrategia de durabilidad contra el fuego para la opción elegida"),
    s: `<p><b>Estrategia de durabilidad:</b> diseño adecuado que evite acumulaciones de agua y puntos susceptibles de corrosión, sistema de protección superficial (1/2 capas de imprimación y capas de acabado) y plan de mantenimiento (repintado cada 5 años)</p>
<p><b>Estrategia contra el fuego:</b> pintura intumescente o mortero ignífugo</p>` },
  { t: "CI8", sec: "ci8-2", n: "4.3", q: _wuQ(_wuR4, "4.3", "Definir el esquema de la nave explicando cómo se asegura la estabilidad en plano y fuera del plano y las razones que justifican la solución adoptada"),
    s: `<p>Se deberá indicar:</p>
<ul><li>Separación entre pórticos</li>
<li>Tipología de pórticos: vigas apoyadas sobre pilares; pórticos monolíticos; biarticulados</li>
<li>Cimentación o tirantes apoyados sobre clave</li>
<li>Sistema de arriostramiento horizontal y/o vertical entre pórticos</li></ul>
<p>La estructura principal podría estar formada por pórticos planos estables en el plano separados cada 7 metros, arriostrados horizontalmente por el sistema de cubierta y verticalmente por pórticos rígidos y/o reticulados arriostrados.</p>
<p>La separación de 7 metros encaja con las dimensiones de la nave y permite sistemas de cerramiento lateral (ligeros y pesados) y cubierta estándar.</p>
<p>Los pórticos monolíticos pueden ser una buena opción ya que permite que pilares y vigas soporten conjuntamente las cargas verticales y horizontales. La resistencia del terreno permite a priori transmitir momentos.</p>
<p>La rigidez se puede conseguir arriostrando con cruces de San Andrés el plano de cubierta y con pórticos rígidos longitudinales si se opta por un cerramiento lateral pesado. Si los cerramientos laterales son ligeros, puede ser adecuado también el arriostrado lateral con cruces de San Andrés</p>` },
  { t: "CI12", sec: "ci12-1", n: "5.1", q: _wuQ(_wuR5, "5.1", "Enumerar los requisitos que debe cumplir la cubierta desde el punto de vista de seguridad y habitabilidad"),
    s: `<p class="muted">El documento no trae la respuesta de este apartado.</p>
<p>La misma alumna la responde en el examen de 2025-26 (pregunta 3.3): seguridad y funcionalidad estructural (resistencia, estabilidad y aptitud al servicio; seguridad frente al fuego) y habitabilidad (aislamiento térmico y acústico, impermeabilidad frente al agua y al vapor, estanqueidad frente al viento y a la combinación de agua y viento).</p>` },
  { t: "CI12", sec: "ci12-4", n: "5.2", q: _wuQ(_wuR5, "5.2", "Definir una solución para el panel de cubierta en base a los incluidos en el catálogo adjunto que cumpla con los siguientes requerimientos<br>• Seguridad y funcionalidad estructural frente a una carga total 1,5 kN/m<sup>2</sup><br>• Seguridad contra el fuego: REI 60<br>• Aislamiento térmico: U<sub>lim</sub> = 0,50 (Zona A)<br>• Aislamiento acústico a ruido aéreo: 30 dB (Lc ≤ 65 dBA)"),
    s: `<ul><li><b>Gama Promistyl:</b> panel de 100 mm de espesor apoyado sobre correas en torno a los tres metros</li>
<li><b>Gama Luxsonor:</b> panel de 80 mm de espesor apoyado sobre correas separadas en torno a los 1,8 metros</li></ul>` },
  { t: "CI12", sec: "ci12-2", n: "5.3", q: _wuQ(_wuR5, "5.3", "Dibujar de forma esquemática un detalle de la sección transversal de la nave donde se represente el panel de cubierta y la estructura auxiliar portante. Indicar material y tipo de perfil para las correas, así como la función de cada componente del panel. La estructura principal de la nave está formada por pórticos metálicos monolíticos separados 6 metros (dintel IPE-300 y pilares IPE-400)"),
    s: `<p>Las correas podrían ser perfiles de acero laminados en caliente tipo IPE/HEB. El panel está formado por un núcleo aislante de lana de roca intercalado entre dos recubrimientos metálicos. No se especifica si las dos chapas trabajan conjuntamente o no, pero cumplen la función resistente e impermeabilizante. El aislante asegura aislamiento térmico, acústico y contra el fuego</p>
${_wuFig("img/ci/edif2425-p5-seccion.jpg", "Croquis: chapa exterior, aislante (lana de roca) y chapa interior sobre las correas y el dintel IPE-300")}` },
  { t: "CI12", sec: "ci12-4", n: "5.4", q: _wuQ(_wuR5, "5.4", "Dibujar de forma esquemática la planta de estructura de cubierta a escala 1:200 que sirve de soporte al panel de cubierta definido en el apartado 2. Se deben representar los ejes de todos los elementos portantes y acotar las distancias entre ellos"),
    s: `<p>Croquis de la solución: seis vanos de 6 m entre pórticos (36 m) y las correas acotadas a lo ancho de los 18 m, con dinteles IPE-300 y pilares IPE-400.</p>
${_wuFig("img/ci/edif2425-p5-planta.jpg", "Planta de estructura de cubierta (croquis de la solución)")}` },
  { t: "CI12", sec: "ci12-2", n: "5.5", q: _wuQ(_wuR5, "5.5", "Discutir las ventajas e inconvenientes de otra(s) posible(s) solución(es) al sistema de cubierta desarrollado en los apartados anteriores"),
    s: `<p>El panel prefabricado es una buena opción cuando los requisitos de habitabilidad no son muy restrictivos como es este caso. Permite comparar las soluciones de varios fabricantes y una instalación rápida</p>
<p>Los paneles montados in situ posibilitan soluciones a medida para grandes requisitos de resistencia y habitabilidad: doble chapa trabajando conjuntamente, distintos materiales aislantes y espesores, así como la posibilidad de colocar barrera de vapor</p>
<p>Los sistemas de chapa y membrana impermeabilizante se suelen utilizar en cubiertas planas</p>` }
  ] },
{ id: "ED2324", version: "2023-24", year: 2024, title: "Examen 2023-24",
  note: "Una sola pregunta, sobre la cubierta deck. La respuesta del documento es muy corta.",
  qs: [
  { t: "CI12", sec: "ci12-2", n: "1", q: "Explica qué es y cómo funciona una cubierta industrial tipo deck. Se valorará positivamente un croquis explicativo.",
    s: `<p>La cubierta Deck está diseñada principalmente para el uso industrial. Se caracteriza por su simplicidad, poco peso y facilidad constructiva.</p>
<p class="muted">Es todo lo que trae el documento: no incluye croquis ni explica las capas. Repásalo en la teoría del tema 12 (cuatro cubiertas).</p>` }
  ] },
{ id: "ED2018", version: "2018", year: 2018, title: "Examen 2018",
  note: "Detalle de apoyo de un pilar prefabricado sobre encepado de pilotes.",
  qs: [
  { t: "CI9", sec: "ci9-1", n: "1", fig: "img/ci/edif2018-p1.jpg", q: _wuQ(_wu18, "1", "Clasifica la tipología estructural que corresponda"),
    s: _wuTb(null, [["Tipo de nudo", "Encepado de cimentación"], ["Tipo de Cimentación", "Cimentación profunda mediante pilotes"]]) },
  { t: "CI11", sec: "ci11-2", n: "2", fig: "img/ci/edif2018-p1.jpg", q: _wuQ(_wu18, "2", "Completa el siguiente recuadro en relación a los elementos representados en la figura"),
    s: _wuTb(["Nº", "Nombre", "Material", "Función"], [
      ["1", "Pilar prefabricado", "Hormigón armado", "Recibir las cargas de la estructura a la cimentación"],
      ["2", "Armadura de cáliz", "Redondos de acero estructural", "Reforzar el cáliz frente a los esfuerzos transmitidos por el pilar"],
      ["3", "Unión encepado pilar", "Mortero de baja retracción", "Rellenar el hueco del cáliz para asegurar el anclaje entre pilar y encepado"],
      ["4", "Cajón de empotramiento o cajón de encofrado perdido", "Chapa metálica o chapa grecada", "Encofrado perdido para dar forma al cáliz"],
      ["5", "Armadura de cortante", "Redondos de acero estructural", "Resistir esfuerzos a tracción en el HA"],
      ["6", "Parrilla superior", "Redondos de acero estructural", "Resistir esfuerzos a tracción en el HA"],
      ["7", "Parrilla inferior", "Redondos de acero estructural", "Resistir esfuerzos a tracción en el HA"],
      ["8", "Hormigón de limpieza", "Hormigón de bajas prestaciones", "Nivelar el suelo de la excavación y aislar la zapata del terreno"],
      ["9", "Separador", "Plástico o mortero", "Asegurar el espesor del recubrimiento"],
      ["10", "Pilotes", "Hormigón armado", "Transferir las cargas de la estructura al terreno"]]) }
  ] },
{ id: "EDEC", version: "Ev. continua", year: 2018, title: "Examen «2028» de evaluación continua",
  note: "El documento lo titula «Examen 2028 Ev continua» (seguramente una errata del año). Detalle de placa de anclaje de un pilar de acero sobre zapata.",
  qs: [
  { t: "CI10", sec: "ci10-3", n: "1", fig: "img/ci/edif-evc-p1.jpg", q: _wuQ(_wuEC, "1", "Clasifica la tipología estructural que corresponda"),
    s: _wuTb(null, [["Tipo de estructura", "Enlace de pilar con cimentación mediante placa de anclaje"], ["Tipo de Cimentación", "Superficial mediante zapata"]]) },
  { t: "CI10", sec: "ci10-3", n: "2", fig: "img/ci/edif-evc-p1.jpg", q: _wuQ(_wuEC, "2", "Completa el siguiente recuadro en relación a los elementos representados en la figura"),
    s: _wuTb(["Nº", "Nombre", "Material", "Función"], [
      ["1", "Pilar", "Acero estructural", "Transmitir las cargas a la cimentación"],
      ["2", "Cartelas de rigidización", "Acero estructural", "Rigidizar el nudo pilar-placa de anclaje"],
      ["3", "Soldadura", "Material de aporte. Electrodo", "Unir los distintos elementos del nudo"],
      ["4", "Mortero de nivelación", "Hormigón de baja retracción", "Asegura el asiento entre la placa de anclaje y cimentación"],
      ["5", "Tuercas de anclaje y nivelación", "Acero estructural", "Permiten el aplomado y fijación de la placa de anclaje"],
      ["6", "Placa de anclaje", "Acero estructural", "Recibe la base de pilar y transmite las cargas a los pernos de anclaje"],
      ["7", "Pernos de anclaje", "Acero estructural", "Transmite las cargas de la placa de anclaje a la zapata"],
      ["8", "Zapata", "Hormigón armado", "Recibe las cargas de la superestructura y las transmite al terreno"],
      ["9", "Hormigón de limpieza", "Hormigón de bajas prestaciones", "Nivela el suelo de la excavación para aislar la zapata del terreno"],
      ["10", "Armadura", "Redondos de acero estructural", "Armado para resistir los esfuerzos a tracción en el HA"],
      ["11", "Terreno", "Terreno (estudio geotécnico)", "Resistir las cargas de la zapata sin colapsar"]]) }
  ] }
];
