// Fases: m = c convección, v vapor, x mixto, h mantenimiento. h = % Autoclima, fd = % Fast-Dry.
// n = núcleo final, min = tiempo fijo, est = minutos estimados para la gráfica y el planificador.
export const RECETAS = [
  { id: 'huevos', n: 'Huevos al vapor', cat: 'Básicos', d: 1, porc: '12 piezas', act: 5, r: 'La prueba más corta de lo que hace el vapor.',
    fun: ['vapor', 'precal'], prep: 5, n0: null,
    fases: [{ l: 'Vapor', m: 'v', t: 100, h: 100, v: 'media', min: 11, est: 11 }],
    ing: [[12, 'pza', 'huevos del refrigerador'], [1, 'kg', 'hielo con agua']],
    pasos: ['Precalienta en convección a 120 °C con la cámara vacía.', 'Acomoda los huevos en bandeja perforada, sin agua.', 'Cambia a vapor 100 °C: 6 min para yema líquida, 8 para cremosa, 11 para firme.', 'Pásalos al hielo 5 minutos y pela.'],
    por: 'El vapor penetra la cáscara y despega la membrana. Se pelan mejor que los hervidos y no chocan entre sí.',
    seg: 'La USDA recomienda llegar a 71 °C. La yema líquida queda debajo; evítala con niños, embarazadas y adultos mayores.' },

  { id: 'papas', n: 'Papas rostizadas en dos fases', cat: 'Guarniciones', d: 1, porc: '6 porciones', act: 15, r: 'Vapor para el centro, aire seco para la costra.',
    fun: ['vapor', 'conveccion', 'fastdry', 'programacion', 'ventilador'], prep: 15, n0: null,
    fases: [{ l: 'Cocer', m: 'v', t: 100, h: 100, v: 'media', min: 12, est: 12 }, { l: 'Dorar', m: 'c', t: 210, fd: 100, v: 'alta', min: 25, est: 25 }],
    ing: [[1.5, 'kg', 'papa alfa en cubos de 3 cm'], [45, 'ml', 'aceite'], [15, 'g', 'sal'], [4, 'pza', 'dientes de ajo'], [2, 'ramas', 'romero']],
    pasos: ['Programa las dos fases y guárdalas como "Papas".', 'Cuece las papas en bandeja perforada durante la fase de vapor.', 'Sácalas, déjalas soltar vapor 3 minutos y sacúdelas para raspar los bordes.', 'Mezcla con aceite y sal. Pásalas a una bandeja en una sola capa.', 'Mete en la fase de dorado. Agrega ajo y romero en los últimos 5 minutos.'],
    por: 'El vapor gelatiniza el almidón de los bordes. Fast-Dry seca esa capa y la vuelve costra con una fracción del aceite de freír.' },

  { id: 'pollo', antes: 'Sala el pollo y déjalo destapado en el refrigerador', n: 'Pollo rostizado', cat: 'Aves', d: 1, porc: '4 porciones', act: 20, r: 'Tu primera receta con sonda y cambio de clima.',
    fun: ['mixto', 'autoclima', 'conveccion', 'fastdry', 'sonda', 'programacion', 'precal'], prep: 20, n0: 5,
    fases: [{ l: 'Cocer', m: 'x', t: 180, h: 50, v: 'media', n: 65, est: 40 }, { l: 'Dorar piel', m: 'c', t: 225, fd: 100, v: 'alta', n: 75, est: 13 }],
    ing: [[1.8, 'kg', 'pollo entero'], [22, 'g', 'sal'], [5, 'g', 'polvo para hornear, sin aluminio'], [5, 'g', 'pimienta'], [5, 'g', 'paprika'], [1, 'pza', 'limón']],
    pasos: ['La noche anterior seca el pollo, úntalo con la mezcla de sal y déjalo destapado en el refrigerador.', 'Precalienta en convección a 215 °C.', 'Ponlo sobre rejilla con una bandeja abajo. Clava la sonda en lo más grueso de la pechuga, sin tocar hueso.', 'Corre el programa. La fase 2 entra sola a los 65 °C.', 'Comprueba el muslo: debe marcar 80 °C o más. Reposa 10 minutos.'],
    por: 'La humedad del inicio lleva calor al centro sin resecar la pechuga. La sal y el polvo para hornear secan la piel; Fast-Dry termina el trabajo.',
    seg: 'Mínimo 74 °C en la parte más fría, según la USDA.' },

  { id: 'cena', n: 'Cena completa multinivel', cat: 'Menús', d: 2, porc: '4 porciones', act: 25, r: 'Tres bandejas, un clima y todo sale junto.',
    fun: ['multinivel', 'jit', 'mixto', 'autoclima', 'precal'], prep: 25, n0: null,
    fases: [{ l: 'Papas', m: 'x', t: 190, h: 30, v: 'alta', min: 8, est: 8 }, { l: 'Más pollo', m: 'x', t: 190, h: 30, v: 'alta', min: 14, est: 14 }, { l: 'Más verdura', m: 'x', t: 190, h: 30, v: 'alta', min: 10, est: 10 }],
    ing: [[800, 'g', 'papa cambray en mitades'], [900, 'g', 'muslo de pollo sin hueso'], [500, 'g', 'calabacita en medias lunas'], [250, 'g', 'jitomate cherry'], [40, 'ml', 'aceite'], [18, 'g', 'sal'], [5, 'g', 'orégano']],
    pasos: ['Abre Multinivel, elige mixto a 190 °C con 30 % y precalienta a 225 °C.', 'Papas con aceite y sal al nivel 2: 32 minutos.', 'A los 8 minutos, pollo sazonado al nivel 4: 24 minutos.', 'A los 22 minutos, calabacita y jitomate al nivel 1: 10 minutos.', 'Con JIT activo, el horno te avisa en cada entrada. Todo sale al minuto 32.', 'Mide el pollo: 74 °C o más.'],
    por: 'El 30 % de humedad es un punto medio: deja dorar las papas y no seca el pollo. Los tiempos escalonados resuelven el resto.',
    seg: 'El pollo crudo va abajo de la verdura, para que no gotee sobre ella.' },

  { id: 'salmon', n: 'Salmón a 70 °C', cat: 'Pescado', d: 1, porc: '4 porciones', act: 10, r: 'Vapor suave para una textura que el sartén no da.',
    fun: ['vapor', 'sonda', 'ventilador', 'precal'], prep: 25, n0: 5,
    fases: [{ l: 'Vapor suave', m: 'v', t: 70, h: 100, v: 'baja', n: 52, est: 16 }],
    ing: [[800, 'g', 'lomo de salmón de 3 cm en una pieza'], [16, 'g', 'sal'], [8, 'g', 'azúcar'], [20, 'ml', 'aceite de oliva'], [1, 'pza', 'limón']],
    pasos: ['Cubre con sal y azúcar 15 minutos. Enjuaga y seca.', 'Precalienta en convección a 85 °C, después cambia a vapor 70 °C.', 'Engrasa el lomo, ponlo sobre papel y clava la sonda en horizontal por el lado grueso.', 'Saca a 52 °C para jugoso o a 63 °C para bien cocido. Termina con limón y aceite.'],
    por: 'Con la cámara a 70 °C el exterior casi no se pasa. La salmuera seca evita la albúmina blanca en la superficie.',
    seg: 'La USDA indica 63 °C. Para 52 °C usa pescado de calidad para crudo, congelado previamente.' },

  { id: 'arrachera', n: 'Arrachera sobre charola de grill', cat: 'Res', d: 2, porc: '4 porciones', act: 15, r: 'Máxima temperatura, cámara seca y metal caliente.',
    fun: ['conveccion', 'fastdry', 'ventilador', 'precal'], prep: 45, n0: null,
    fases: [{ l: 'Sellar', m: 'c', t: 290, fd: 100, v: 'alta', min: 6, est: 6 }],
    ing: [[1, 'kg', 'arrachera limpia de 2 cm'], [12, 'g', 'sal gruesa'], [15, 'ml', 'aceite de punto de humo alto'], [4, 'g', 'pimienta']],
    pasos: ['Saca la carne 30 minutos antes y sécala con papel.', 'Mete la charola de grill o de hierro y precalienta a 300 °C por 15 minutos.', 'Engrasa la carne, no la charola. Colócala sin encimar y cierra rápido.', 'Cocina 5 a 6 minutos sin voltear. Mide con termómetro de lectura rápida.', 'Reposa 5 minutos y corta contra la fibra.'],
    por: 'El metal precalentado marca por abajo y el aire a 290 °C dora por arriba. Sin Fast-Dry se cocería en su propio vapor.',
    seg: 'Rojo inglés es 52 a 54 °C. La USDA indica 63 °C con 3 minutos de reposo. Si la arrachera viene inyectada o suavizada con agujas, llega a 63 °C.' },

  { id: 'ribroast', antes: 'Sala la pieza y déjala destapada en el refrigerador', n: 'Rib roast con Delta T', cat: 'Res', d: 2, porc: '8 porciones', act: 20, r: 'Rosa de orilla a orilla, sin anillo gris.',
    fun: ['deltat', 'sonda', 'conveccion', 'fastdry', 'mixto', 'autoclima', 'programacion', 'ventilador'], prep: 30, n0: 5,
    fases: [{ l: 'Sellar', m: 'c', t: 230, fd: 100, v: 'alta', min: 12, est: 12, nc: 9 }, { l: 'Delta T 40', m: 'x', t: 60, dt: 40, h: 30, v: 'media', n: 52, est: 150 }],
    fuera: { l: 'Reposo fuera del horno', est: 20 },
    ing: [[3, 'kg', 'rib roast amarrado, con hueso'], [36, 'g', 'sal'], [8, 'g', 'pimienta quebrada'], [20, 'g', 'mostaza'], [4, 'ramas', 'tomillo']],
    pasos: ['Sala un día antes y deja destapado en el refrigerador.', 'Unta mostaza, pimienta y tomillo. Precalienta a 280 °C.', 'Clava la sonda al centro del ojo, lejos del hueso.', 'Fase 1: sella 12 minutos. Fase 2: Delta T de 40 °C hasta 52 °C de núcleo.', 'Reposa 20 minutos fuera. Sube a 54 o 55 °C. Rebana.'],
    por: 'Como la cámara nunca va más de 40 °C arriba del núcleo, el gradiente es pequeño. Sellar primero limpia la superficie antes de la parte lenta.',
    seg: 'La USDA indica 63 °C con 3 minutos de reposo para cortes enteros. Término medio rojo queda debajo.' },

  { id: 'pan', n: 'Baguettes con vapor', cat: 'Panadería', d: 3, porc: '4 piezas', act: 40, r: 'Fermentas y horneas en la misma cámara.',
    fun: ['mixto', 'autoclima', 'humidificador', 'ventilador', 'conveccion', 'fastdry', 'precal', 'programacion'], prep: 100, n0: null,
    fases: [{ l: 'Fermentar', m: 'x', t: 30, h: 80, v: 'baja', min: 45, est: 45 }, { l: 'Precalentar', m: 'c', t: 270, fd: 0, v: 'alta', min: 15, est: 15, vacio: true }, { l: 'Vapor', m: 'x', t: 230, h: 60, v: 'baja', min: 8, est: 8 }, { l: 'Corteza', m: 'c', t: 215, fd: 100, v: 'media', min: 14, est: 14 }],
    ing: [[600, 'g', 'harina de fuerza'], [420, 'g', 'agua a 24 °C'], [12, 'g', 'sal'], [5, 'g', 'levadura seca instantánea']],
    pasos: ['Mezcla todo, reposa 20 minutos y dale 3 dobleces cada 20 minutos.', 'Divide en 4 piezas de unos 255 g, forma y ponlas en bandeja para baguette.', 'Fermenta dentro del horno: mixto 30 °C, 80 %, ventilador bajo, 45 minutos.', 'Saca la bandeja, cubre y precalienta el horno vacío a 270 °C.', 'Haz los cortes, mete y corre las fases de vapor y corteza. Listo a 96 °C de núcleo.'],
    por: 'El vapor mantiene flexible la superficie mientras la masa crece y le da brillo. Después Fast-Dry la seca y cruje.' },

  { id: 'flan', n: 'Flan sin baño María', cat: 'Postres', d: 2, porc: '10 flaneras', act: 20, r: 'Vapor a 86 °C. Sin burbujas y sin charola con agua.',
    fun: ['vapor', 'sonda', 'ventilador'], prep: 25, n0: 22,
    fases: [{ l: 'Cuajar', m: 'v', t: 86, h: 100, v: 'baja', n: 81, est: 38 }],
    ing: [[180, 'g', 'azúcar para caramelo'], [387, 'g', 'leche condensada'], [360, 'ml', 'leche evaporada'], [190, 'g', 'queso crema'], [5, 'pza', 'huevos'], [10, 'ml', 'vainilla']],
    pasos: ['Haz caramelo a 170 °C y repártelo en flaneras de 120 ml.', 'Licúa lo demás a baja velocidad, cuela y retira la espuma.', 'Llena, tapa con aluminio y clava la sonda en una flanera del centro.', 'Vapor a 86 °C hasta 81 °C de núcleo. Deben temblar al centro.', 'Enfría y refrigera al menos 4 horas.'],
    por: 'El huevo con leche cuaja cerca de 80 °C y se corta arriba de 85 °C. A 86 °C de cámara el margen de error es de minutos, no de segundos.' },

  { id: 'costillas', n: 'Costillas BBQ', cat: 'Cerdo', d: 2, porc: '4 porciones', act: 25, r: 'Humo, colágeno y glaseado en tres fases.',
    fun: ['mixto', 'autoclima', 'conveccion', 'fastdry', 'programacion', 'smokegrill', 'precal'], prep: 25, n0: null,
    fases: [{ l: 'Corteza', m: 'x', t: 115, h: 30, v: 'media', min: 90, est: 90, humo: 'medio' }, { l: 'Suavizar', m: 'x', t: 115, h: 90, v: 'media', min: 105, est: 105 }, { l: 'Glasear', m: 'c', t: 190, fd: 100, v: 'alta', min: 8, est: 8 }],
    ing: [[2.4, 'kg', 'costilla St. Louis, 2 costillares'], [30, 'g', 'azúcar mascabado'], [25, 'g', 'sal'], [15, 'g', 'paprika'], [6, 'g', 'ajo en polvo'], [6, 'g', 'pimienta'], [200, 'ml', 'salsa BBQ']],
    pasos: ['Quita la membrana y cubre con la mezcla seca.', 'Precalienta a 140 °C con humo medio.', 'Corre las fases 1 y 2 sobre rejilla, hueso abajo.', 'Prueba el doblez: al levantar un extremo, la superficie debe agrietarse. Busca 93 a 96 °C entre huesos.', 'Barniza y corre el glaseado. Reposa 10 minutos.'],
    por: 'La fase 2 a 90 % hace lo mismo que envolver en papel, sin perder la corteza ni abrir la puerta.',
    sinhumo: 'Cambia la paprika por pimentón ahumado y usa una salsa con chipotle.' },

  { id: 'panceta', antes: 'Pica, sala y seca el cuero en el refrigerador', n: 'Panceta con cuero crujiente', cat: 'Cerdo', d: 3, porc: '8 porciones', act: 20, r: 'El examen de Fast-Dry.',
    fun: ['mixto', 'autoclima', 'sonda', 'conveccion', 'fastdry', 'programacion', 'ventilador'], prep: 20, n0: 5,
    fases: [{ l: 'Suavizar', m: 'x', t: 105, h: 90, v: 'media', n: 90, est: 180 }, { l: 'Inflar cuero', m: 'c', t: 240, fd: 100, v: 'alta', min: 22, est: 22 }],
    ing: [[2.5, 'kg', 'panceta con cuero, sin hueso'], [30, 'g', 'sal'], [8, 'g', 'semilla de hinojo'], [5, 'g', 'pimienta'], [15, 'ml', 'vinagre blanco']],
    pasos: ['Pica el cuero muchas veces con aguja, sin llegar a la carne. Voltea y sazona la carne.', 'Frota el cuero con vinagre y sal. Una noche destapada en el refrigerador.', 'Fase 1 hasta 90 °C de núcleo, cuero arriba.', 'Saca, retira la grasa de la bandeja y seca el cuero muy bien. Nivélalo con aluminio abajo.', 'Fase 2 a 240 °C. Vigila desde el minuto 15: pasa de inflado a quemado en 2 minutos.'],
    por: 'El cuero solo se infla si primero se gelatiniza con vapor y luego pierde el agua de golpe. Son dos climas opuestos en el mismo programa.' },

  { id: 'cabrito', antes: 'Prepara la salmuera de 8 horas', n: 'Cabrito al horno', cat: 'Cabrito', d: 2, porc: '6 porciones', act: 25, r: 'Regio, con control de humedad en lugar de brasas.',
    fun: ['mixto', 'autoclima', 'sonda', 'conveccion', 'fastdry', 'programacion'], prep: 25, n0: 5,
    fases: [{ l: 'Suavizar', m: 'x', t: 130, h: 80, v: 'media', n: 88, est: 95 }, { l: 'Dorar', m: 'c', t: 220, fd: 100, v: 'alta', min: 14, est: 14 }],
    ing: [[4, 'kg', 'cabrito en cuartos'], [45, 'g', 'sal'], [60, 'g', 'manteca'], [6, 'pza', 'dientes de ajo'], [4, 'g', 'orégano'], [2, 'pza', 'limones']],
    pasos: ['Salmuera de 8 horas al 5 % (50 g de sal por litro). Escurre y seca.', 'Reparte en dos bandejas con rejilla y unta la mitad de la manteca con ajo.', 'Clava la sonda en la pierna más gruesa, sin tocar hueso.', 'Fase 1 hasta 88 °C. Retira el jugo y guárdalo para salsa.', 'Barniza con el resto de la manteca y corre la fase 2.'],
    por: 'El cabrito es magro y con colágeno. La humedad alta lo deshace antes de secarlo y la fase corta de convección le da el dorado del pastor.' },

  { id: 'cochinita', antes: 'Marina la carne de 8 a 24 horas', n: 'Cochinita pibil nocturna', cat: 'Cerdo', d: 2, porc: '12 porciones', act: 30, r: 'La primera noche con el horno trabajando solo.',
    fun: ['nocturna', 'mantenimiento', 'mixto', 'autoclima', 'sonda', 'programacion'], prep: 30, n0: 5,
    fases: [{ l: 'Suavizar', m: 'x', t: 105, h: 100, v: 'media', n: 93, est: 420 }, { l: 'Mantener', m: 'h', t: 68, h: 80, v: 'intermitente', min: 480, est: 480, flex: [60, 600] }],
    ing: [[3, 'kg', 'espaldilla de cerdo en trozos de 1 kg'], [150, 'g', 'achiote en pasta'], [350, 'ml', 'jugo de naranja agria'], [40, 'g', 'sal'], [6, 'pza', 'dientes de ajo'], [4, 'g', 'orégano'], [3, 'g', 'comino'], [6, 'pza', 'hojas de plátano asadas']],
    pasos: ['Licúa el adobo y marina de 8 a 24 horas.', 'Forra una bandeja de 10 cm con hoja de plátano, acomoda la carne y cierra.', 'Clava la sonda a través de la hoja, al centro del trozo más grande.', 'Corre el programa antes de dormir. El mantenimiento espera hasta que despiertes.', 'Deshebra en su jugo y desgrasa.'],
    por: 'A 105 °C con 100 % de humedad se reproduce el pib: calor húmedo y cerrado durante horas.',
    seg: 'Mantén el jugo a 60 °C o más hasta servir. La bandeja va en un nivel bajo: lleva líquido caliente.' },

  { id: 'brisket', antes: 'Limpia, sazona y refrigera', n: 'Brisket nocturno', cat: 'Res', d: 3, porc: '10 porciones', act: 45, r: 'Casi todo lo que sabe hacer el horno, en una pieza.',
    fun: ['nocturna', 'mantenimiento', 'smokegrill', 'mixto', 'autoclima', 'sonda', 'programacion', 'ventilador', 'precal'], prep: 45, n0: 5,
    fases: [{ l: 'Corteza', m: 'x', t: 110, h: 30, v: 'media', n: 70, est: 330, humo: 'fuerte' }, { l: 'Romper colágeno', m: 'x', t: 115, h: 85, v: 'media', n: 95, est: 240 }, { l: 'Reposo caliente', m: 'h', t: 66, h: 60, v: 'intermitente', min: 360, est: 360, flex: [120, 600] }],
    ing: [[4, 'kg', 'brisket ya limpio, con 6 mm de grasa'], [40, 'g', 'sal gruesa'], [40, 'g', 'pimienta negra quebrada'], [10, 'g', 'ajo en polvo'], [30, 'g', 'mostaza']],
    pasos: ['Limpia la grasa a 6 mm y quita la grasa dura. Unta mostaza y cubre con sal, pimienta y ajo. Una noche en el refrigerador.', 'Precalienta en convección a 135 °C y elige humo fuerte antes de meter la carne.', 'Rejilla con grasa hacia arriba y bandeja con 1 cm de agua abajo. Sonda en lo más grueso del flat, paralela a la fibra.', 'Fase 1: hasta 70 °C, cuando la corteza ya no se despega al rasparla.', 'Fase 2: hasta 95 °C. La prueba real es el tacto: la sonda debe entrar como en mantequilla. Si no, sube a 97 °C.', 'Fase 3: de 2 a 10 horas a 66 °C, lo que necesites para llegar a la comida. Este tramo absorbe cualquier retraso.', 'Rebana contra la fibra a 6 mm. La fibra del point corre en otra dirección: gíralo 90°.'],
    por: 'Cerca de 70 °C el brisket se estanca porque la evaporación lo enfría. Al subir la humedad a 85 %, la evaporación baja y el núcleo sigue subiendo sin envolver. El colágeno pasa a gelatina entre 80 y 95 °C.',
    sinhumo: 'Ahúmalo 2 o 3 horas a 110 °C en tu asador y mételo al horno al llegar a 65 a 70 °C, directo en la fase 2. Sin asador, usa pimentón ahumado en la mezcla. No metas astillas al horno.',
    talla: 'En GN 2/3 no cabe un packer. Usa un flat de 2.5 kg y espera un 25 % menos de tiempo.',
    seg: 'El mantenimiento nunca debe bajar de 60 °C.' },

  { id: 'regenera', n: 'Brisket recalentado al plato', cat: 'Básicos', d: 1, porc: '4 platos', act: 10, r: 'Sobras que no parecen sobras.',
    fun: ['regenerar', 'mixto', 'autoclima', 'sonda'], prep: 10, n0: 5,
    fases: [{ l: 'Regenerar', m: 'x', t: 130, h: 60, v: 'media', n: 74, est: 14 }],
    ing: [[800, 'g', 'brisket frío en rebanadas'], [120, 'ml', 'jugo de cocción o caldo'], [600, 'g', 'guarnición cocida']],
    pasos: ['Precalienta a 155 °C.', 'Encima las rebanadas en paquetes de 3 cm, moja con el jugo y sirve la guarnición al lado, en plato resistente.', 'Clava la sonda en el paquete más grueso.', 'Mixto 130 °C, 60 %, hasta 74 °C. Los platos salen calientes: usa guantes.'],
    por: 'El vapor se condensa en lo frío y deja de hacerlo cuando ya está caliente. Se regula solo, por eso no reseca.',
    seg: 'Sobras a 74 °C, según la USDA. Refrigera antes de 2 horas.' }
];

// Ruta sugerida: r = receta, f = función que se practica en el panel.
export const RUTA = [
  ['r', 'huevos', 'Pierde el miedo al vapor'], ['r', 'papas', 'Tu primer programa de dos fases'],
  ['r', 'pollo', 'Sonda y Autoclima juntas'], ['f', 'ics', 'Compara tu pollo con el de fábrica'],
  ['f', 'lavado', 'Lava con el ciclo correcto'], ['r', 'cena', 'Tres bandejas a la vez'],
  ['r', 'ribroast', 'Punto parejo con Delta T'], ['r', 'pan', 'Humedad como ingrediente'],
  ['f', 'nube', 'Conecta el horno y baja 3 recetas'], ['r', 'cochinita', 'Ensayo nocturno, muy tolerante'],
  ['r', 'brisket', 'El examen final'], ['r', 'regenera', 'Aprovecha lo que quedó']
];

export const NUCLEO = [
  ['Res, rojo inglés', 52, 63], ['Res, término medio', 57, 63], ['Res, tres cuartos', 63, 63],
  ['Carne molida', 71, 71], ['Brisket, short rib, cachete', 95, 63], ['Lomo de cerdo', 63, 63],
  ['Pierna o espaldilla para deshebrar', 93, 63], ['Cordero, rosa', 57, 63], ['Pollo, pechuga', 74, 74],
  ['Pollo, muslo', 82, 74], ['Salmón, jugoso', 52, 63], ['Pescado blanco', 60, 63], ['Flan y natilla', 81, 71],
  ['Pan', 96, null], ['Sobras', 74, 74]
];

export const ARRANQUE = [
  ['Brócoli y coliflor', 'v', 100, null, '6 a 8 min'], ['Espárragos', 'v', 100, null, '4 a 5 min'],
  ['Zanahoria en rodajas', 'v', 100, null, '10 a 12 min'], ['Arroz blanco, 1 kg con 1.5 L de agua', 'v', 100, null, '22 a 25 min'],
  ['Papa entera mediana', 'v', 100, null, '35 a 40 min'], ['Camarón pelado', 'v', 85, null, '4 a 6 min'],
  ['Pescado blanco, filete', 'v', 75, null, 'núcleo 60 °C'], ['Verduras rostizadas', 'c', 210, 'Fast-Dry 100', '12 a 18 min'],
  ['Papa congelada prefrita', 'c', 210, 'Fast-Dry 100', '12 a 15 min'], ['Milanesa empanizada', 'c', 210, 'Fast-Dry 100', '8 a 10 min'],
  ['Tocino', 'c', 190, 'Fast-Dry 100', '10 a 14 min'], ['Galletas', 'c', 160, 'Fast-Dry 50', '10 a 13 min'],
  ['Pechuga con hueso', 'x', 170, '50 %', 'núcleo 74 °C'], ['Lomo de cerdo', 'x', 150, '50 %', 'núcleo 63 °C'],
  ['Lasaña', 'x', 160, '40 %', 'núcleo 74 °C'], ['Short rib', 'x', 100, '90 %', 'núcleo 93 °C'],
  ['Tamales', 'v', 100, null, '60 a 75 min'], ['Fermentar masa', 'x', 30, '80 %', '45 a 60 min'],
  ['Deshidratar fruta', 'c', 60, 'Fast-Dry 100', '6 a 10 h']
];
