/* =====================================================================
   EXAMEN TIPO TEST · MII Fuentes de Energía · 22 de enero de 2018
   (simple.pdf). Enunciados y opciones literales, en el orden impreso.
   NO hay hoja de soluciones: la clave es una PROPUESTA razonada (IA),
   con su nivel de confianza. Puntuación del examen: acierto +1,
   fallo −0,3, blanco 0 (sobre 40 → se escala a 10). Tiempo: 45 min.
   ===================================================================== */
const FE18 = [
/* 1. Introducción */
["GEN","Introducción","El consumo mundial de energía primaria aumenta con el transcurso de los años. De la siguientes razones, cual es uno de los principales motivos de este incremento de consumo.",
 ["La disminución de la calidad de vida en los países en desarrollo.","La recesión económica.","El aumento de población mundial.","La reducción del poder calorífico de los combustibles fósiles debido a su agotamiento."],"c","alta",
 "El consumo de energía primaria crece sobre todo por el aumento de la población mundial y por la mejora del nivel de vida (no su disminución) en los países en desarrollo. Una recesión reduce el consumo, y el poder calorífico de un combustible no cambia porque se agote."],
["GEN","Introducción","El índice intensidad energética (IE) se define como",
 ["Es la relación enter consumo de energía y emisiones de CO2 de una economía.","El ratio entre consumo de energía y PIB de una economía, en concreto el IE de España tiene una tendencia desdencente en los últimos 10 años.","Es la relacion entre el PIB de una región y su consumo energético; el IE de España tiene una tendencia positiva durante los últimos 10 años.","El ratio entre consumo de energía y población de una región."],"b","alta",
 "La intensidad energética es energía consumida por unidad de PIB (energía/PIB, no al revés). En España ha bajado en la última década: se necesita menos energía por cada euro producido. Energía por habitante es el consumo per cápita, y CO2 por energía es la intensidad de carbono."],
["GEN","Introducción","La potencia total media recibida de la irradiación solar",
 ["Es de 175 T W mientras que la potencia antropogénica por persona es de aproximadamente 2,000 kW","Es de 175,000 M W mientras que la potencia antropogénica por persona es de aproximadamente 2,000 W","Es de 175,000 GW mientras que la potencia antropogénica por persona es de aproximadamente 2,000 W","Es de 175,000 T W mientras que la potencia antropogénica por persona es de aproximadamente 2 kW"],"d","alta",
 "La Tierra intercepta ≈ 1361 W/m² × π·(6371 km)² ≈ 1,74·10¹⁷ W ≈ 175 000 TW. La potencia media consumida por la humanidad (≈ 18-19 TW entre unos 8000 millones de personas) es del orden de 2 kW por persona. Las demás opciones se equivocan en un factor de 1000 o más en una de las dos cifras."],
["GEN","Introducción","De las siguientes opciones, ¿ cuál puede provocar un cambio en las reservas de una fuente de energía?",
 ["Un nuevo desarrollo tecnológico para explotar dicha fuente de energía.","Todas las otras opciones son correctas.","Un cambio del precio de mercado de esa fuente de energía.","Descubrimiento de nuevos emplazamientos para la explotación de esa fuente de energía."],"b","alta",
 "Las reservas son la parte de los recursos que se puede explotar de forma rentable con la tecnología actual. Por eso cambian con nuevos descubrimientos, con nuevas tecnologías (por ejemplo, el fracking) y con el precio, que hace rentables o no ciertos yacimientos (véase el tema de combustibles fósiles)."],
/* 2. Fisión */
["FIS","Fisión: energía","Aunque la energía de fisión del 235 U, en media, es de unos 200 MeV",
 ["Se aprovecha la energía de los núcleos resultantes y de los neutrinos.","Sólo se aprovecha la energía de los neutrones.","Ninguna de las otras opciones","Sólo se aprovecha la energía de las partículas alfa."],"c","alta",
 "De los ≈ 200 MeV, la mayor parte (≈ 165-170 MeV) es energía cinética de los fragmentos de fisión, que se convierte en calor en el combustible. Los neutrinos escapan sin interaccionar y su energía (≈ 10 MeV) se pierde, así que la primera opción es falsa. Tampoco se aprovecha «solo» la de neutrones o partículas alfa. Por eso: ninguna de las otras."],
["FIS","Combustible","El enriquecimiento del combustible nuclear tiene por objetivo",
 ["aumentar el porcentaje de 235 U en el combustible.","extraer el combustible no quemado para su reutilización.","aumentar el porcentaje de 238 U en el combustible.","Ninguna de las otras opciones."],"a","alta",
 "El uranio natural tiene ≈ 0,7 % de U-235 (fisible con neutrones térmicos). Enriquecer es subirlo, a ≈ 3-5 % en los reactores de agua ligera. Extraer el material no quemado del combustible gastado es el reprocesado, no el enriquecimiento."],
["FIS","Reactores","Indique la afirmación correcta",
 ["Los reactores PWR usan agua pesada como refrigerante y los BWR ligera y ambos producen vapor para mover la turbina.","Los reactores PWR y BWR usan agua ligera como moderador, que es evaporado para mover la turbina.","Los reactores PWR y BWR usan agua pesada como moderador y ambos producen vapor para mover la turbina.","Los reactores PWR y BWR usan agua ligera como refrigerante y ambos producen vapor para mover la turbina."],"d","alta",
 "PWR y BWR son reactores de agua ligera: el agua ligera es a la vez moderador y refrigerante, y ambos acaban produciendo vapor para la turbina. La segunda opción falla porque en el PWR el agua del primario NO hierve (está presurizada): el vapor se genera en el secundario, en los generadores de vapor. El agua pesada es propia de los CANDU."],
["FIS","Física nuclear","El 235 U se puede usar como combustible de fisión porque",
 ["tiene una energía de ligadura media por nucleón menor que los productos resultantes.","Ninguna de las otras opciones.","tiene la misma energía de ligadura media por nucleón que los productos resultantes.","tiene una energía de ligadura media por nucleón mayor que los productos resultantes."],"a","alta",
 "La curva de energía de ligadura por nucleón tiene su máximo hacia el Fe-56 (≈ 8,8 MeV). Los núcleos pesados como el U-235 (≈ 7,6 MeV) están menos ligados que los fragmentos de masa intermedia (≈ 8,5 MeV). Al fisionarse, la diferencia (≈ 0,9 MeV × 235 ≈ 200 MeV) se libera."],
["FIS","Residuos","El combustible gastado se almacena temporalmente en piscinas ya que",
 ["Ninguna de las otras opciones.","así se puede aprovechar la energía residual emitida en forma de radiación de Cherenkov.","los núcleos pesados radiactivos se disuelven en el agua, favoreciendo su contención y posterior tratamiento.","el agua es un excelente moderador."],"a","alta",
 "Las piscinas sirven para evacuar el calor residual de desintegración y blindar la radiación: el agua refrigera y apantalla. La radiación de Cherenkov (el brillo azul) no se aprovecha. Los elementos combustibles no se disuelven, porque las vainas mantienen la contención. Que el agua sea buen moderador no es el motivo: incluso se añade boro para evitar la criticidad. Por eso: ninguna de las otras."],
["FIS","Física nuclear","Los núcleos de mismo número atómico Z pero distinto número másico A se denominan",
 ["Isóbaros.","Ninguna de las anteriores.","Isótopos.","Nucleones."],"c","alta",
 "Isótopos: mismo Z (el mismo elemento) y distinto A, es decir, distinto número de neutrones. Isóbaros: mismo A y distinto Z. Nucleones es el nombre genérico de protones y neutrones."],
["FIS","Física nuclear","La radiactividad natural se debe a",
 ["Ninguna de las otras opciones.","el combustible gastado de centrales nucleares.","el 14 C emitido en forma de CO2 al quemar combustibles fósiles.","las explosiones nucleares atmosféricas."],"a","alta",
 "La radiactividad natural procede de radionúclidos naturales: series del U-238, el U-235 y el Th-232 (radón), el K-40 y los isótopos cosmogénicos como el C-14 que se forma en la atmósfera. El combustible gastado y las pruebas nucleares son fuentes artificiales. Los combustibles fósiles, al ser muy antiguos, ya no contienen C-14. Por eso: ninguna."],
["FIS","Reacción en cadena","En la fisión nuclear, la multiplicación energética se da gracias a, entre otros fenómenos,",
 ["Ninguna de las otras opciones.","la multiplicación neutrónica.","la multiplicación de la carga eléctrica.","la multiplicación neutrínica."],"b","alta",
 "Cada fisión emite unos 2-3 neutrones que pueden provocar nuevas fisiones: es la reacción en cadena, caracterizada por el factor de multiplicación k. Esa multiplicación neutrónica es lo que permite liberar energía de forma sostenida."],
/* 3. Fusión */
["FUS","Confinamiento magnético","De las siguientes acciones, ¿ de cuáles se encarga la cámara de reacción de un reactor de fusión por confinamiento magnéticos?",
 ["Blindaje frente a las radiaciones producidas en la reacción de fusión.","Reproducción del combustible de fusión nuclear.","Recuperación de la energía producida por fusión.","Todas las otras respuestas son correctas."],"d","alta",
 "La cámara de reacción, con su envoltura (blanket), cumple las tres funciones: frena los neutrones de 14 MeV y recupera su energía como calor, regenera tritio a partir del litio (n + Li → T + He) y blinda los imanes superconductores y el exterior."],
["FUS","Confinamiento inercial","El tiempo de confinamiento del plasma en fusión por confinamiento inercial es del orden de:",
 ["Entre 1 µs y 100 µs","Entre 1 ms y 100 ms","Entre 1 ns y 100 ns","Entre 1 ps y 100 ps"],"d","media",
 "En confinamiento inercial el combustible solo está «confinado» por su propia inercia mientras se expande. Con densidades de ≈ 10²⁵-10²⁶ cm⁻³ y un nτ ≈ 10¹⁴-10¹⁵ s·cm⁻³, sale τ ≈ 10⁻¹¹-10⁻¹⁰ s (decenas de picosegundos; el quemado en NIF dura ≈ 100 ps). Confianza media: el límite entre las dos últimas opciones está justo en 100 ps; revisa cómo lo da el profesor."],
["FUS","Confinamiento magnético","El reactor de fusión nuclear de ITER es de tipo",
 ["Tokamak con forma toroidal donde el campo magnético poloidal se genera mediante bobinas poloidales exteriores.","Tokamak con forma toroidal donde el campo magnético poloidal está generado principalmente por el propio plasma.","Tokamak con forma esférica donde el campo magnético confina el plasma mediante su implosión.","Stellarator con forma toroidal donde el campo magnético poloidal se genera únicamente mediante bobinas poloidales exteriores."],"b","alta",
 "ITER es un tokamak toroidal. En un tokamak el campo toroidal lo crean bobinas externas, pero el campo poloidal lo genera principalmente la corriente que circula por el propio plasma (inducida por el solenoide central). En el stellarator, en cambio, todo el campo lo crean bobinas exteriores retorcidas, sin corriente de plasma."],
["FUS","Reacción D-T","El combustible de fusión nuclear utilizado es Deuterio-Tritio. De las siguientes opciones. ¿ cuál es una razón para utilizar DT?",
 ["Ambos isótopos son estables y muy abundantes.","Es la reacción de fusión con la sección eficaz más alta.","Tanto el Deuterio como el Tritio son isótopos naturales.","La reacción de fusión de DT no produce neutrones."],"b","alta",
 "La D-T tiene la mayor sección eficaz a las temperaturas más bajas (máximo hacia ≈ 64 keV), por eso es la más fácil de encender. El tritio es radiactivo (T½ ≈ 12,3 años) y prácticamente no existe en la naturaleza, por lo que se regenera a partir del litio. Además, produce un neutrón de 14,1 MeV."],
["FUS","Inconvenientes","Uno de los inconvenientes de la fusión nuclear es",
 ["Los problemas de seguridad debido a que el reactor de fusión es un reactor crítico.","La escasez de deuterio en la Tierra para abastecer al reactor de combustible.","La generación de productos de fisión nuclear de alta actividad y vida muy larga.","La activación de los materiales del reactor debido a la irradiaciópn neutrónica."],"d","alta",
 "Los neutrones de 14 MeV activan y dañan los materiales estructurales, que se vuelven residuos radiactivos, aunque de vida mucho más corta que los de fisión. Un reactor de fusión no es crítico, porque no hay reacción en cadena. El deuterio es muy abundante en el agua del mar y no hay productos de fisión."],
["FUS","ITER","La instalación de fusión nuclear por confinamiento magnético ITER es",
 ["un reactor para investigación de materiales para fusión nuclear.","un reactor experimental para investigar el confinamiento magnético de plasmas.","un reactor cuyo objetivo es probar todos los elementos necesarios para la construcción y funcionamiento de un reactor de fusión nuclear.","un reactor comercial de fusión nuclear con una potencia térmica de 500 M W ."],"b","media",
 "ITER es un tokamak experimental: debe demostrar un plasma en combustión con Q = 10 (500 MW de fusión) y no produce electricidad, así que no es comercial. Los materiales se ensayan en IFMIF/DONES. Integrar y probar todos los sistemas de una central es el objetivo de DEMO, el paso siguiente. Confianza media: ITER también prueba algunas tecnologías, como los módulos de regeneración de tritio."],
["FUS","Reacción D-T","Al proceso de fusión de Deuterio y Tritio se le denomina fusión termonuclear",
 ["Porque para conseguir condiciones de ignición en el DT es necesario alcanzar temperaturas de cientos de millones de grados Kelvin.","Porque los neutrones que surgen de la reacción de DT son neutrones térmicos.","Debido al calentamiento que los neutrones producen en la cámara de reacción.","Porque la reacción de fusión de DT es una reacción nuclear exotérmica."],"a","alta",
 "Se llama termonuclear porque la energía necesaria para vencer la repulsión coulombiana procede de la agitación térmica: hacen falta temperaturas de ≈ 10⁸ K (≈ 10-20 keV). Los neutrones de la D-T son rápidos (14,1 MeV), no térmicos. Que sea exotérmica no explica el nombre."],
["FUS","Confinamiento magnético","El proceso de fusión por confinamiento magnético",
 ["es un proceso de fusión continuo en el que es necesario inyectar combustible de fusión fresco y retirar los productos de fusión para mantener la producción de energía.","es un proceso de fusión autosostenido debido a que cuando se alcanza la ignición del combustible ya no es necesario continuar confinándolo.","produce una reacción en cadena en el combustible para liberar la energía nuclear.","es un proceso de fusión pulsado en el que es necesario inyectar los blancos de fusión con una frecuencia aproximada de 10 disparos por minuto."],"a","alta",
 "En el confinamiento magnético el plasma se mantiene de forma (cuasi)continua: se repone combustible (inyección de pellets o gas) y se extraen helio e impurezas por el divertor. La ignición evita tener que calentar desde fuera, no tener que confinar. Inyectar blancos de forma pulsada es lo propio del confinamiento inercial. En la fusión no hay reacción en cadena."],
/* 4. Solar */
["SOL","Almacenamiento","La energía sobrante en sistemas heliotérmicos se puede almacenar en",
 ["pilas de combustible.","acumuladores de grava.","baterías.","Ninguna de las otras opciones."],"b","media",
 "En las instalaciones heliotérmicas (solar térmica) el excedente se guarda como calor: depósitos de agua, sales fundidas o lechos de roca o grava (calor sensible). Las baterías almacenan electricidad, que es propio de la fotovoltaica, y una pila de combustible no almacena energía térmica. Confianza media: los apuntes actuales hablan de almacenamiento térmico (calor sensible, cambio de fase) y también citan baterías (Solar II)."],
["SOL","Concentración","Algunos tipos de colectores de concentración son:",
 ["cilíndrico-parabólico, Fraunhofer y de Torre Central.","parabólico, Arquímedes y de Torre Central.","cilíndrico-parabólico, Fresnel y de Torre Central.","Ninguna de las otras opciones."],"c","alta",
 "Los colectores de concentración de los apuntes (Solar II) son el cilindro-parabólico, el Fresnel lineal, la torre central con helióstatos y el disco parabólico. «Fraunhofer» y «Arquímedes» son distractores."],
["SOL","Centrales termosolares","El múltiplo solar",
 ["ha de ser igual que uno.","ha de ser mayor que uno.","ha de ser menor que uno.","Ninguna de las otras opciones."],"b","media",
 "El múltiplo solar es el cociente entre la potencia térmica del campo solar en el punto de diseño y la que necesita el bloque de potencia. Se sobredimensiona el campo (MS > 1) para cubrir el bloque fuera del punto de diseño y cargar el almacenamiento. Las centrales con almacenamiento tienen típicamente un MS de 1,5 a 3."],
["SOL","Balance del colector","La temperatura de equilibrio radiante depende",
 ["Ninguna de las otras opciones.","de la absortancia.","del fluido caloportador del panel.","de la temperatura ambiental."],"b","media",
 "En equilibrio radiante la superficie absorbe αG y emite εσT⁴, así que T = (αG/εσ)^¼: depende del cociente absortancia/emitancia y no del fluido (que no circula, porque es el estado de estancamiento). Confianza media: con pérdidas por convección también influiría la temperatura ambiente, pero la definición «radiante» apunta a la absortancia."],
["SOL","Balance del colector","El rendimiento de un colector solar depende de",
 ["Ninguna de las otras opciones.","el producto transmitancia-absortancia, entre otros factores.","el producto emitancia-absortancia únicamente.","el producto emitancia-absortancia, entre otros factores."],"b","alta",
 "En la ecuación del colector (Hottel-Whillier-Bliss), $\\eta=F_R\\left[(\\tau\\alpha)-U_L(T_e-T_a)/G\\right]$, aparece el producto transmitancia de la cubierta × absortancia de la placa, junto con las pérdidas $U_{L}$, las temperaturas y la irradiancia. Por eso «entre otros factores»."],
["SOL","Fotovoltaica","El rendimiento de una célula solar fotovoltaica depende",
 ["de la concentración de pares electrón-hueco en los bordes de la unión Seebeck.","de la anchura del nivel de Fermi.","de la temperatura ambiente.","Ninguna de las otras opciones."],"c","alta",
 "El rendimiento fotovoltaico baja al aumentar la temperatura de la célula (disminuye $V_{\\mathrm{oc}}$), que depende de la temperatura ambiente; los apuntes (Solar III) recogen el «efecto de la temperatura en el rendimiento». La célula es una unión p-n, no una unión Seebeck (termoeléctrica), y el nivel de Fermi no tiene «anchura»."],
["SOL","Concentración","La concentración en instalaciones heliotérmicas permite",
 ["reducir el volumen de fluido caloportador manteniendo constante su superficie.","aumentar la temperatura máxima teórica alcanzable.","Ninguna de las otras opciones.","reducir la temperatura del fluido caloportador, aumentando así el rendimiento de la instalación."],"b","alta",
 "Al concentrar, la radiación captada en una gran apertura se lleva a un receptor pequeño: las pérdidas (proporcionales al área del receptor) bajan y la temperatura máxima alcanzable sube. Esto permite pasar de baja a media o alta temperatura (Solar II)."],
["SOL","Fotovoltaica","Como célula solar fotovoltaica puede usarse",
 ["una unión Seebeck.","una unión Peltier.","una unión p-n.","Ninguna de las otras opciones."],"c","alta",
 "La célula fotovoltaica es un diodo de gran área (unión p-n): los fotones crean pares electrón-hueco que el campo de la unión separa. Seebeck y Peltier son efectos termoeléctricos."],
/* 5. Eólica */
["EOL","Aerogenerador","El dispositivo del aerogenerador que extrae la energía del viento",
 ["Es el buje.","Es el tren de potencia.","Es el generador eléctrico.","Son las palas."],"d","alta",
 "Las palas (el rotor) convierten la energía cinética del viento en par mecánico. El buje las une al eje, el tren de potencia (eje y multiplicadora) transmite ese par y el generador lo convierte en electricidad."],
["EOL","Ventajas e inconvenientes","Una de las ventajas de la energía eólica es",
 ["La baja variabilidad de la producción de energía","Es una fuente de energía inagotable","El impacto ambiental nulo de los parques eólicos","El bajo precio de los aerogeneradores"],"b","alta",
 "Los apuntes (Eólica II) la presentan como fuente renovable y autóctona, es decir, inagotable. La variabilidad es precisamente su principal inconveniente, el impacto ambiental no es nulo (paisaje, avifauna, ruido) y la inversión inicial es elevada."],
["EOL","Potencia instalada","La potencia eléctrica eólica instalada en España es de",
 ["Unos 23 M W con coberturas de demanda que varían entre el 16 % y el 24 %","Unos 23,000 M W con coberturas de demanda que varían entre el 24 % y el 33 %","Aproximadamente 23 GW y suele rondar una cobertura de demanda eléctrica entre el 18 % y el 22 %","Unos 23,000 M W con coberturas de demanda que varían entre el 8 % y el 12 %"],"c","media",
 "En 2017-2018 España tenía ≈ 23 GW eólicos (23 MW es mil veces menos), que cubrían en torno al 18-20 % de la demanda. OJO, datos actualizados de tus apuntes (Eólica II): ahora hay ≈ 33,3 GW y la eólica cubre ≈ 21-23 % (21,6 % en 2025). Confianza media porque depende del año del dato."],
["EOL","Recurso eólico","La velocidad de viento",
 ["Disminuye con la altura sobre la superficie.","Es independiente de la altura sobre la superficie.","Aumenta con la altura solo en emplazamientos off-shore.","Aumenta con la altura sobre la superficie hasta alcanzar la capa límite terrestre."],"d","alta",
 "Por el rozamiento con el terreno, la velocidad crece con la altura dentro de la capa límite (perfil logarítmico o potencial según la rugosidad, Eólica I). Por encima de la capa límite el viento ya no se ve frenado por la superficie."],
["EOL","Recurso eólico","El aprovechamiento de la energía eólica",
 ["Se basa en el viento local","Se aprovecha de el contenido energético de la turbulencia del viento.","Utiliza los vientos por encima de la capa límite terrestre, por encima de los 2000m.","Se basa en captar las corrientes de viento de la macroescala como los viento alisios."],"a","media",
 "Los aerogeneradores (buje a ≈ 100-150 m) trabajan dentro de la capa límite, con el viento local de la microescala (Eólica I): obstáculos, colinas y rugosidad. La macroescala (alisios) y la mesoescala condicionan ese viento, pero no se captan directamente. La turbulencia es perjudicial (cargas y fatiga), no se aprovecha."],
["EOL","Potencia del viento","La potencia disponible de una corriente de viento",
 ["Es proporcional a la velocidad media del viento al cubo.","Es proporcional al cuadrado del caudal de viento.","Es proporcional al cuadrado de la densidad del viento.","Es inversamente proporcional a la sección que atraviesa el viento."],"a","alta",
 "P = ½·ρ·A·v³: es lineal con la densidad y con el área barrida, y proporcional al cubo de la velocidad. Ojo: la media de v³ no es igual al cubo de la velocidad media, pero entre las opciones la buena es la primera."],
["EOL","Aerogenerador","Las características típicas de un aerogenerador actual para producción de energía eléctrica a la red son",
 ["Potencias nominales en torno a los 5,5 MW con alturas del buje en el rango de los 90m/140m y diámetro del rotor de entre 40m y 60m.","Potencias nominales en torno a los 2,5 MW con alturas del buje en el rango de los 80m/120m y diámetro del rotor de entre 90m y 110m.","Potencias nominales en torno a los 2,0 kW con alturas del buje en el rango de los 70m/110m y diámetro del rotor de entre 80m y 100m.","Potencias nominales en torno a los 3,3 MW con alturas del buje en el rango de los 30m/60m y diámetro del rotor de entre 20m y 40m."],"b","media",
 "Para 2018, la única combinación coherente es ≈ 2,5 MW con un buje de 80-120 m y un rotor de 90-110 m. Un rotor de 40-60 m no puede dar 5,5 MW (P ∝ D²), 2 kW es microeólica, y un rotor de 20-40 m tampoco da 3,3 MW. Hoy las máquinas terrestres son mayores (4-7 MW y rotores de más de 150 m, véase Eólica II, tendencias)."],
["EOL","Aerogenerador","Los aerogeneradores de gran potencia que se emplean para la producción de energíe eléctrica",
 ["Son multipala (más de 12) con eje horizontal y orientados a sotavento.","Son tripala de eje horizontal y orientados a barlovento.","Son tripala de eje vertical y orientados a barlovanto.","Son bipala de eje vertical y orientados a sotavento."],"b","alta",
 "El estándar comercial es el tripala de eje horizontal, con el rotor a barlovento (delante de la torre, para evitar la «sombra» de la torre). Los multipala son lentos y de bombeo, y los de eje vertical no necesitan orientarse."],
/* 6. Sistema eléctrico */
["GEN","Sistema eléctrico","El perfil de demanda eléctrica en España",
 ["sufre variaciones horarias debidas a las fluctuaciones del precio del petróleo.","presenta dos valles marcados en verano.","sufre variaciones diarias y estacionales.","Ninguna de las otras opciones."],"c","alta",
 "La demanda varía a lo largo del día (valle nocturno y puntas de mediodía y tarde-noche), entre laborables y festivos, y según la estación (puntas de invierno por la calefacción y de verano por la climatización). No depende hora a hora del precio del petróleo."],
["GEN","Sistema eléctrico","Dentro de la producción de energía eléctrica en España, la energía hidráulica es",
 ["importante, ya que sólo está detrás de la eólica y del petróleo en potencia instalada.","importante, ya que en renovables sólo está detrás de la eólica en potencia instalada.","despreciable, debido a la escasez de lluvias y de mareas.","Ninguna de las otras opciones."],"b","media",
 "En 2018 la hidráulica (≈ 17-20 GW) era la segunda renovable en potencia instalada, solo por detrás de la eólica (≈ 23 GW), y el petróleo tiene poco peso en la generación eléctrica peninsular. OJO: hoy la fotovoltaica (≈ 41,7 GW según Eólica II) supera a ambas, así que con datos actuales sería «ninguna»."],
["GEN","Sistema eléctrico","El perfil de generación eléctrica en España",
 ["se ha de ajustar al precio del petróleo.","Ninguna de las otras opciones.","se ha de ajustar anualmente teniendo en cuenta las previsiones de crecimiento económico.","se ha de ajustar al perfil de demanda."],"d","alta",
 "La electricidad apenas se almacena a gran escala, así que la generación debe igualar en cada instante a la demanda. Red Eléctrica, como operador del sistema, ajusta la generación al perfil de demanda en tiempo real."],
["GEN","Sistema eléctrico","El sistema eléctrico español consta de empresas",
 ["Ninguna de las otras opciones.","generadoras y comericializadoras, ya que la red eléctrica es pública","generadoras, transportistas, distribuidoras y comercializadoras.","generadoras, transportistas (o distribuidoras, son sinónimos) y comercializadoras."],"c","alta",
 "Las actividades separadas por ley son generación, transporte (alta tensión, Red Eléctrica de España), distribución (media y baja tensión hasta el consumidor) y comercialización. Transporte y distribución son actividades distintas, no sinónimos."]
];
EXAM_SETS["FE-2018"] = { official: false, title: "Examen tipo test", date: "22 de enero de 2018", short: "Enero 2018", kind: "Test" };
EXAMS.push({ id: "FE-2018", set: "FE-2018", year: 2018, conv: "Examen tipo test · 22 de enero de 2018", short: "Enero 2018", version: "Test", time: 45, official: false, kind: "Test", neg: true });
const _FE_EX = { "FE-2018": FE18 };
const _FE_SRC = {}; // nota sobre el origen de la clave de cada examen
const _FE_KEYBY = {}; // "doc" = respuestas marcadas en el documento original; por defecto, propuesta razonada
const _FE_SEC = { "FE-2018": ["gen-intro", "gen-intro", "gen-intro", "gen-intro", "fis-reacciones", "fis-reactores", "fis-reactores", "fis-fisica", "fis-residuos", "fis-fisica", "fis-fisica", "fis-reacciones", "fus-magnetico", "fus-inercial", "fus-magnetico", "fus-termo", "fus-retos", "fus-iter", "fus-termo", "fus-magnetico", "sol-termoelectrica", "sol-concentracion", "sol-termoelectrica", "sol-colector", "sol-colector", "sol-curvaiv", "sol-concentracion", "sol-celula", "eol-aerogen", "eol-ventajas", "eol-futuro", "eol-recurso", "eol-recurso", "eol-principio", "eol-aerogen", "eol-aerogen", "gen-sistema", "gen-sistema", "gen-sistema", "gen-sistema"] };
// Sección más parecida (por palabras en común) para los exámenes sin secciones asignadas a mano
const _feNorm = t => String(t).replace(/<[^>]+>/g, " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ");
function _feSec(tema, ap, q, o) {
  const th = THEORY[tema]; if (!th) return undefined;
  const words = [...new Set(_feNorm(ap + " " + q + " " + o.join(" ")).split(" ").filter(w => w.length > 4))];
  let best = th.sections[0].id, bs = -1;
  th.sections.forEach(s => { const tx = " " + _feNorm(s.title + " " + s.title + " " + s.html) + " "; const sc = words.reduce((n, w) => n + (tx.includes(" " + w) ? 1 : 0), 0); if (sc > bs) { bs = sc; best = s.id; } });
  return best;
}
function buildExamQuestions(exam) {
  return _FE_EX[exam.id].map(([tema, ap, q, o, key, conf, exp, docKey], i) => ({
    id: exam.id + "-P" + (i + 1), n: i + 1, canon: "C" + (i + 1), tema, apartado: ap, q, o, a: key ? key.split(",").map(k => "abcd".indexOf(k.trim())) : [], multi: false, open: !o.length,
    sec: _FE_SEC[exam.id] ? _FE_SEC[exam.id][i] : _feSec(tema, ap, q, o), exp, official: null, src: "Examen " + exam.conv + (_FE_SRC[exam.id] ? " · " + (docKey ? "test de examen por temas (Daypo); respuesta corregida por la app" : _FE_SRC[exam.id]) : ""), keyText: key, conf, keyBy: docKey ? "ia" : (_FE_KEYBY[exam.id] || "ia"), keyFb: docKey ? "según mi respuesta (IA, no oficial); el Daypo marcaba la " + docKey : undefined, unofficial: true, noKey: !key, pts: 10 / _FE_EX[exam.id].length, pen: 3 / _FE_EX[exam.id].length, part: null
  }));
}
