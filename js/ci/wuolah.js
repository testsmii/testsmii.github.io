/* =====================================================================
   Exámenes de Edificación industrial resueltos por una alumna (Wuolah).
   Dos documentos: «Examen Edificación industrial 2025-26» y «Recopilación
   de exámenes» (2024-25, 2023-24, 2018 y evaluación continua).
   Enunciado y solución literales; la solución NO es oficial.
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

const _wuNave = "img/ci/edif2526-p2-nave.jpg";
const _wuEnv = "img/ci/edif2526-p3.jpg";

const CI_WU = [
{ id: "ED2526", version: "2025-26", year: 2026, title: "Examen Edificación industrial 2025-26",
  note: "Tres preguntas de desarrollo (cimentación, estructura de acero y envolvente). El plano de la pregunta 1 no viene en el documento; las figuras de la pregunta 2 son las que copia la alumna del plano.",
  qs: [
  { t: "CI9", sec: "ci9-1", n: "1.1", q: _wuQ(_wuE1, "1.1", "Tipología (0,20 puntos):"),
    s: `<p>Cimentación superficial; zapata aislada bajo pilares principales unidas con vigas riostras</p>` },
  { t: "CI7", sec: "ci7-1", n: "1.2", q: _wuQ(_wuE1, "1.2", "Materiales para el hormigón y el acero de las armaduras pasivas. Asumiendo que la designación equivalente para el hormigón según el Código Estructural es HA-35/B/30/XC2+XS1, explicar el significado de cada término (0,20 puntos)"),
    s: `<ul><li>Hormigón armado: <b>HA</b></li>
<li>Resistencia característica en N/mm²: <b>35</b></li>
<li>Clase de Consistencia: Blanda (<b>B</b>)</li>
<li>Tamaño máximo del árido en mm: <b>30</b></li>
<li>Designación al Ambiente (o clase de exposición): <b>XC2</b> (Corrosión por carbonatación, entorno húmedo, raramente seco); <b>XS1</b> (Corrosión por cloruros de origen marino, contacto con aerosoles marinos, pero no en contacto directo con el agua del mar)</li>
<li>Acero de armadura pasiva (barras corrugadas): <b>B 500S</b></li></ul>
<p>Acero soldable sin características especiales de soldabilidad (S) y límite elástico de 500 N/mm²</p>` },
  { t: "CI9", sec: "ci9-3", n: "1.3", q: _wuQ(_wuE1, "1.3", "Dimensiones resistentes (0,20 puntos)"),
    s: `<ul><li>Zapatas pórticos intermedios: 2,00 x 2,00 x 0,65 m</li>
<li>Zapatas pórticos extremos: 2,20 x 2,20 x 0,65 m</li>
<li>Vigas riostras: 0,40 x 0,40 m</li></ul>` },
  { t: "CI7", sec: "ci7-3", n: "1.4", q: _wuQ(_wuE1, "1.4", "Recubrimientos de la armadura de zapatas. Explicar qué es el recubrimiento nominal y para qué sirve."),
    s: `<ul><li>Recubrimiento interno en contacto con el terreno: $\\gt 8$ cm</li>
<li>Recubrimiento lateral en contacto con el terreno: $\\gt 8$ cm</li></ul>
<p>En las zapatas de los pórticos intermedios se adopta:</p>
$$\\begin{cases} \\text{recubrimiento en } x: \\dfrac{200-9\\cdot 19}{2}=14{,}5\\ \\text{cm} \\\\[6pt] \\text{recubrimiento en } y: \\dfrac{200-10\\cdot 17}{2}=15\\ \\text{cm} \\end{cases}$$
<p>El recubrimiento del hormigón es la distancia entre la superficie exterior de la armadura (incluyendo cercos y estribos) y la superficie de hormigón más cercana.</p>
<p>El recubrimiento mínimo de una armadura es aquel que debe cumplirse en cualquier punto de la misma. Para garantizar estos valores mínimos, los planos de proyecto deben definir los recubrimientos nominales de las armaduras. Los recubrimientos nominales, incluyen, además de los valores mínimos, un margen de recubrimiento en función del nivel de control y ejecución del elemento constructivo.</p>
<p>Los recubrimientos mínimos dependen fundamentalmente de la clase de exposición ya que su objeto es proteger las armaduras, tanto de la corrosión como de la posible acción del fuego.</p>` },
  { t: "CI7", sec: "ci7-3", n: "1.5", q: _wuQ(_wuE1, "1.5", "Calcular la cuantía geométrica de armadura (área de acero/área de hormigón en tanto por mil (‰) de las zapatas de los pórticos intermedios y explicar para que se utiliza (0,30 puntos)"),
    s: `<p>Armadura en $x$ (flexión del plano del pórtico):</p>
$$10\\cdot\\dfrac{1{,}2^2\\cdot\\pi}{4}=11{,}3\\ \\text{cm}^2$$
<p style="text-align:center">$\\dfrac{A_s}{A_c}=\\dfrac{11{,}3}{200\\cdot 65}=0{,}8$ ‰</p>
<p>Armadura en $y$ (flexión en el plano del pórtico):</p>
$$11\\cdot\\dfrac{1{,}2^2\\cdot\\pi}{4}=12{,}4\\ \\text{cm}^2$$
<p style="text-align:center">$\\dfrac{A_s}{A_c}=\\dfrac{12{,}4}{200\\cdot 65}=0{,}95$ ‰</p>
<p>La cuantía geométrica expresa de forma adimensional el nivel de armado de una sección lo que permite: (1) verificar el cumplimiento de cuantías mínimas y máximas establecidas en la normativa; (2) comparar secciones de distinto tamaño o tipología; y (3) servir como parámetro de referencia para comprobar el dimensionamiento de las secciones.</p>` },
  { t: "CI9", sec: "ci9-3", n: "1.6", q: _wuQ(_wuE1, "1.6", "Dibujar una planta y una sección transversal esquemática indicando la posición de las armaduras (0,30 puntos)"),
    s: `<p>Croquis de la solución: sección transversal (izquierda) y planta con la parrilla (derecha).</p>${_wuFig("img/ci/edif2526-p1-sol.jpg", "Sección y planta de la zapata con la posición de las armaduras")}` },
  { t: "CI8", sec: "ci8-2", n: "2.1", fig: _wuNave, q: _wuQ(_wuE2, "2.1", "Tipología estructural. Describir el esquema estático resistente cómo se garantiza la estabilidad en el plano y fuera del plano (0,50 puntos)"),
    s: `<p>Pórticos rígidos estables en el plano arriostrados fuera del plano en cubierta y en los pórticos laterales.</p>
<p>La estabilidad <b>en el plano</b> se asegura con nudos rígidos en las uniones pilar-cimentación y pilar-viga dintel. En el apartado 2.3 y 2.4 se describen los mecanismos de resistencia de estas uniones.</p>
<p>Por lo que se refiere a la estabilidad <b>fuera del plano</b>, las cabezas de compresión de la viga dintel se arriostran con las correas que sirven de sujeción a la cubierta y con los planos arriostrados con cruces de San Andrés entre los dos pórticos extremos. Esta rigidización horizontal en el plano de la cubierta permite llevar las cargas de viento frontales sobre los pórticos laterales y asegura un comportamiento uniforme entre pórticos para los empujes laterales. Los pórticos laterales, encargados de soportar el viento sobre los pórticos frontales, están formados por una viga de atado longitudinal (IPE-100), articulada o semirrígida (ver detalle 2 de unión viga-pilar) y arriostramientos en cruz en los pórticos extremos.</p>` },
  { t: "CI10", sec: "ci10-1", n: "2.2", fig: _wuNave, q: _wuQ(_wuE2, "2.2", "Formas y dimensiones resistentes. Justificar la conveniencia o no de utilizar estos perfiles o formas estructurales. Proponer soluciones para los elementos estructurales no definidos. (1 punto)"),
    s: `<p><b>Viga dintel: IPE-240 acartelada en los extremos con perfiles ⊥ de IPE-240</b></p>
<p>El canto de la viga-dintel en apoyos (unión con el pilar) es de unos 450 mm. De esta forma se obtiene una viga de canto variable con perfiles laminados que proporciona rigidez y resistencia en la zona más solicitada (máximo momento flector negativo) sin añadir peso en las secciones con menos esfuerzos.</p>
<p>Los perfiles en I ofrecen gran rigidez y resistencia con un mínimo peso ya que concentran el material donde estructuralmente es necesario (fibras extremas) y elimina donde es ineficiente (zona cercana al eje neutro).</p>
<p>El ala comprimida de la viga dintel en flexión se arriostra con las correas que sirven de sujeción a la cubierta (perfiles ZF-140x3). Los perfiles en Z conformados en frío son ligeros y proporcionan rigidez y resistencia a flexión en los dos planos y gran ligereza. Por esta razón, se utilizan ampliamente como correas de cubierta.</p>
${_wuFig("img/ci/edif2526-p2-perfiles.jpg", "Perfil en I (IPE) y perfil en Z conformado en frío")}
<p>No está definido el tipo perfil que se utiliza como arriostramiento de cubierta. Seguramente se emplean los angulares L 60 x 80 indicados en la tabla de materiales. Los perfiles tubulares (circulares o rectangulares cerrados) son especialmente adecuados para arriostramientos sometidos a tracción y compresión porque combinan alta eficiencia estructural, comportamiento simétrico y excelente estabilidad frente al pandeo. Tradicionalmente se ha utilizado, por las mismas razones, perfiles angulares de alas iguales.</p>
<p><b>Pilares: HE-240 A</b> <span class="muted">(así en la solución; en el plano figura HE 280 A)</span></p>
<p>Tal y como se ha comentado antes los perfiles en I proporcionan una relación rigidez-resistencia/peso óptima para la flexión uniaxial. Los perfiles en H proporcionan mayor rigidez transversal y mejor estabilidad frente al pandeo que los perfiles en I, por lo que soportan mejor las flexiones biaxiales y flexocompresiones. Dentro de la gama de perfiles europeos de alas anchas HE, la gama HE A es la más ligera.</p>
<p>En este caso, los pilares han de soportar flexiones en los dos planos debidas a las cargas horizontales de viento (y sismo) y compresiones debidas a las cargas verticales (permanentes, uso, etc.). Las cargas verticales también producen flexiones en el plano. La estabilidad fuera del plano se debe asegurar con la rigidez y resistencia de la sección en el eje más débil, y la coacción en cabeza con un perfil IPE 100 unido únicamente al pilar por medio de una sobre soldadura en ángulo a lo largo del alma, por lo que se puede considerar como articulada o semirrígida con muy poca capacidad para transmitir momentos. Los pilares de los pórticos extremos se arriostran en el plano lateral con cruces de San Andrés para dar rigidez longitudinal al conjunto. Los perfiles utilizados en estos arriostramientos no están definidos y es válido todo lo comentado para arriostramientos de vigas. Ver comentarios de unión viga-pilar (apartado 2.4) y tipología estructural (apartado 2.1)</p>` },
  { t: "CI10", sec: "ci10-3", n: "2.3", fig: "img/ci/edif2526-p2-base.jpg", q: _wuQ(_wuE2, "2.3", "Uniones pilar-cimentación. Explicar el mecanismo de resistencia (0,75 puntos)"),
    s: `<p>Se representa una <b>unión rígida</b> a falta de comprobar las dimensiones resistentes del dispositivo de anclaje: disposición (brazo máximo de 470 mm), diámetro (30 mm) y longitud de los pernos (anclaje en patilla con longitud de 450 mm); dimensión y espesores de la placa (350x550x25) así como de sus rigidizadores (chapas de 50 mm de espesor). Los pernos son barras roscadas de calidad B 400 S.</p>
<p>El pilar HE 280 está unido rígidamente a la placa base por medio de soldaduras en ángulo de 6 mm de garganta en todo su perímetro. También las cartelas de rigidización de la placa base están unidas rígidamente a ésta y al pilar por medio de soldaduras en ángulo de 5 mm de garganta en ambas caras. La rigidez de la placa base debe asegurar que no se producen rotaciones locales entre pilar y placa, y que el momento del pilar se transmite íntegramente a la cimentación, por compresión del hormigón y tracción en las barras de acero.</p>
<p>Los 4 pernos de 20 mm de diámetro separados 510 mm del borde deben garantizar el par interno de fuerzas (tracción-compresión) entre anclajes y hormigón, condición necesaria para la transmisión de momento en el plano. De la misma forma, fuera del plano del pórtico se disponen 5 pernos de 20 mm a 310 mm del borde para transmitir a la cimentación los momentos de flexión longitudinal. Así mismo, la longitud de anclaje de 450 mm de los pernos debe ser suficiente para transmitir al hormigón los esfuerzos de tracción y cortante de éstos, evitando el arrancamiento del perno o del cono del hormigón.</p>` },
  { t: "CI10", sec: "ci10-2", n: "2.4", fig: "img/ci/edif2526-p2-nudo.jpg", q: _wuQ(_wuE2, "2.4", "Unión pilar-viga. Explicar el mecanismo de resistencia (0,75)"),
    s: `<p><b>Unión rígida</b> a falta de comprobar las dimensiones resistentes de los elementos de conexión (soldaduras de unión entre perfiles) y de los perfiles rigidizados.</p>
<p>Tal y como se ha comentado antes, el aumento de canto del IPE-240 hasta 450 mm en la unión con el pilar indica la necesidad de sección resistente en la viga para soportar flexiones negativas (tracciones en el ala superior). Además, la presencia de rigidizadores en el pilar dando continuidad a las alas de la viga (chapas de 11 mm de espesor) indican la necesidad de evitar fenómenos locales de inestabilidad en las alas y el alma del pilar (HE-280 A) por las cargas de tracción y compresión en las alas de la viga.</p>
<p>Las soldaduras de unión entre perfiles, en ángulo por ambas caras, deben asegurar que garantizan la continuidad estructural sin pérdida de rigidez ni resistencia, es decir, que transmiten íntegramente los esfuerzos de tracción y compresión de las alas de la viga al pilar, así como los cortantes del alma.</p>
<p>Se recomienda cambiar las soldaduras en ángulo que se ejecuten en obra y en techo por soldaduras de penetración total (unión de las alas de la viga al pilar)</p>` },
  { t: "CI10", sec: "ci10-6", n: "2.5", fig: _wuNave, q: _wuQ(_wuE2, "2.5", "Materiales y tratamientos. Indicar los materiales propuestos para los distintos productos de acero y proponer materiales para los no indicados. Proponer una estrategia de durabilidad para la estructura (0,50 puntos)"),
    s: `<ul><li>Chapas y perfiles laminados: <b>S275JR</b> (no se especifica el grado en el plano)</li>
<li>Correas: <b>S235JRZ</b> (no se especifica el grado en el plano)</li>
<li>Pernos de anclaje: <b>B400S</b></li></ul>
<p>Se desconoce el ambiente de corrosividad, pero, en general, cualquier ambiente se recomienda:</p>
<ol><li>Diseño adecuado evitando acumulaciones de agua, asegurando superficies lisas y secciones cerradas secas, etc.</li>
<li>Sistemas de protección superficial (1/2 capas de imprimación y capas de acabado)</li>
<li>Plan de mantenimiento (repintado cada 5 años como mínimo)</li></ol>
<p>El sistema de protección superficial y el plan de mantenimiento se fijarán en función del ambiente de corrosividad.</p>` },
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
