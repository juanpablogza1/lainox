import { cocer, resolver } from './termo.js';
export const f2c = f => (f - 32) / 1.8;
export const ANIMALES = [['res', 'Res', 'vaca'], ['cerdo', 'Cerdo', 'pig'], ['pollo', 'Pollo', 'bird'], ['cordero', 'Cordero y cabrito', 'sheep'], ['pescado', 'Pescado', 'pez']];

// tipo: tierno, asado, ave, pez, molida, colageno. L: [normal, mínimo, máximo] en cm. D: horas equivalentes a 90 °C para ablandar.
export const CORTES = [
  ['ribeye', 'res', 'Rib eye', 'tierno', [3, 1, 7], .35, 'res', 'Graso y tolerante'], ['newyork', 'res', 'New York', 'tierno', [3, 1, 7], .35, 'res', 'Firme, grasa en la orilla'],
  ['filete', 'res', 'Filete', 'tierno', [4, 2, 8], .6, 'res', 'Magro, se pasa fácil'], ['tomahawk', 'res', 'Tomahawk', 'tierno', [5, 3, 8], .3, 'res', 'Grueso, con hueso'],
  ['tbone', 'res', 'T-bone', 'tierno', [3, 1.5, 6], .3, 'res', 'Dos cortes, un hueso'], ['sirloin', 'res', 'Sirloin', 'tierno', [2.5, 1, 6], .3, 'res', 'Magro y con sabor'],
  ['picana', 'res', 'Picaña entera', 'tierno', [6, 3, 9], .4, 'res', 'Tapa de grasa'], ['arrachera', 'res', 'Arrachera', 'tierno', [2, 1, 4], .15, 'res', 'Fibra larga y delgada'],
  ['vacio', 'res', 'Vacío', 'tierno', [3, 1.5, 6], .2, 'res', 'Fibra marcada'], ['hamburguesa', 'res', 'Hamburguesa', 'molida', [2.5, 1, 4], .5, 'res', 'Molida, bien cocida'],
  ['ribroast', 'res', 'Rib roast', 'asado', [12, 8, 18], 1, 'res', 'Pieza de fiesta'], ['brisket', 'res', 'Brisket', 'colageno', [7, 3, 14], .1, 'res', 'Horas para ablandar', 5.5],
  ['shortrib', 'res', 'Short rib', 'colageno', [6, 3, 9], .4, 'res', 'Graso, muy suave', 5], ['diezmillo', 'res', 'Diezmillo', 'colageno', [7, 4, 12], .5, 'res', 'Para deshebrar', 5], ['cachete', 'res', 'Cachete', 'colageno', [5, 3, 8], .5, 'res', 'Puro colágeno', 6],
  ['chuleta', 'cerdo', 'Chuleta', 'tierno', [2.5, 1, 6], .35, 'cer', 'Magra, se seca rápido'], ['filetecerdo', 'cerdo', 'Filete de cerdo', 'asado', [5, 3, 8], 1, 'cer', 'Chico y tierno'], ['lomo', 'cerdo', 'Lomo', 'asado', [8, 5, 13], 1, 'cer', 'Magro y parejo'],
  ['costillas', 'cerdo', 'Costillas', 'colageno', [3, 2, 5], .1, 'cer', 'Listas en una tarde', 2.5], ['espaldilla', 'cerdo', 'Espaldilla', 'colageno', [10, 5, 16], 1, 'cer', 'Cochinita y pulled pork', 4.5], ['panceta', 'cerdo', 'Panceta', 'colageno', [5, 3, 8], .1, 'cer', 'Grasa y cuero', 3.5],
  ['pechuga', 'pollo', 'Pechuga', 'ave', [3, 1, 6], .4, 'pol', 'Magra, se seca fácil'], ['muslo', 'pollo', 'Muslo sin hueso', 'ave', [2, 1, 4], .3, 'pol', 'Jugoso y tolerante'], ['pierna', 'pollo', 'Pierna y muslo', 'ave', [5, 3, 7], .9, 'pol', 'Con hueso y piel'], ['alas', 'pollo', 'Alas', 'ave', [2.5, 2, 4], .8, 'pol', 'Piel crujiente'],
  ['rack', 'cordero', 'Costillar', 'asado', [5, 3, 8], .9, 'cor', 'Elegante y rápido'], ['chuletac', 'cordero', 'Chuletas', 'tierno', [2.5, 1.5, 5], .4, 'cor', 'Minutos de cocción'], ['piernac', 'cordero', 'Pierna', 'asado', [10, 6, 14], 1, 'cor', 'Rosa para rebanar'],
  ['salmon', 'pescado', 'Salmón', 'pez', [3, 1.5, 5], .3, 'sal', 'Graso y sedoso'], ['blanco', 'pescado', 'Pescado blanco', 'pez', [2.5, 1, 5], .3, 'bla', 'Delicado y magro']
].map(([id, a, n, k, L, geo, esp, r, D]) => ({ id, a, n, k, L, geo, esp, r, D }));
// Peso total en kg: [normal, máximo]
const KG = { brisket: [5, 12], ribroast: [4, 12], espaldilla: [4, 12], diezmillo: [3, 10], shortrib: [2.5, 10], costillas: [2.5, 10], panceta: [2.5, 8], cachete: [2, 8], lomo: [2.5, 8], piernac: [2.5, 8], picana: [1.5, 8], rack: [1, 6], filetecerdo: [1, 6] };
for (const c of CORTES) c.kg = KG[c.id] || [1, 8];
export const CORTE = Object.fromEntries(CORTES.map(c => [c.id, c]));

// Término: [id, nombre, °C final, sensación]
export function terminos(c) {
  if (c.k === 'molida') return [['bien', 'Bien cocida', 71, 'Sin rosa, por seguridad']];
  if (c.k === 'ave') return c.id === 'pechuga' ? [['jugosa', 'Jugosa y segura', 74, 'Blanca y con jugo']] : [['firme', 'Firme', 76, 'Se muerde'], ['suave', 'Suave', 83, 'Se suelta del hueso']];
  if (c.k === 'pez') return c.id === 'salmon' ? [['sedoso', 'Sedoso', 50, 'Casi crudo al centro'], ['jugoso', 'Jugoso', 54, 'Se separa en láminas'], ['firme', 'Bien cocido', 63, 'Opaco y firme']] : [['jugoso', 'Jugoso', 57, 'Apenas opaco'], ['firme', 'Bien cocido', 63, 'Se desmenuza']];
  if (c.k === 'colageno') return [['rebanar', 'Para rebanar', 93, 'Suave, conserva forma'], ['deshebrar', 'Para deshebrar', 97, 'Se deshace']];
  if (c.a === 'cerdo') return [['rosa', 'Rosado', 63, 'Jugoso y seguro'], ['claro', 'Claro', 67, 'Apenas rosa'], ['bien', 'Bien cocido', 72, 'Firme']];
  return [['rojo', 'Rojo', 51, 'Frío al centro'], ['mrojo', 'Medio rojo', 55, 'Rojo tibio'], ['medio', 'Medio', 59, 'Rosa'], ['tres', 'Tres cuartos', 64, 'Poco rosa'], ['bien', 'Bien cocido', 71, 'Sin rosa']];
}
export const USDA = c => c.k === 'ave' ? 74 : c.k === 'molida' ? 71 : 63;
export const normalT = c => ({ tierno: c.a === 'cerdo' ? 'rosa' : 'mrojo', asado: c.a === 'cerdo' ? 'rosa' : 'mrojo', ave: c.id === 'pechuga' ? 'jugosa' : 'suave', pez: 'jugoso', molida: 'bien', colageno: ['brisket', 'costillas', 'panceta', 'shortrib'].includes(c.id) ? 'rebanar' : 'deshebrar' })[c.k];

const SECO = (F, fan = 2) => ({ m: 'c', F, fd: 100, v: fan }), MIX = (F, h, fan) => ({ m: 'x', F, h, v: fan }), VAP = F => ({ m: 'v', F, h: 100, v: 1 });
const sim = f => ({ t: f.ext ? f.hielo ? 2 : 26 : f2c(f.F), h: f.h, fd: f.fd, fan: f.v, aire: f.ext && !f.hielo, bolsa: f.bolsa, nucleo: f.n, min: f.min, dosis: f.dosis });
const rep = L => ({ l: 'Reposo', ext: 1, min: L < 4 ? 6 : L < 8 ? 12 : 25 });

/* Cada método arma sus fases. x es el núcleo al que se saca la pieza, resuelto por el modelo. */
const M = {
  fuerte: { n: 'Fuego fuerte', i: 'flame', c: 'c', cor: 5, fac: 5, r: 'Todo a máxima temperatura', si: 'Tienes prisa o el corte es delgado', no: 'Anillo gris grande si pasa de 4 cm', fun: ['conveccion', 'fastdry', 'ventilador', 'precal'], grill: 1, libre: 1,
    f: (L, T) => x => [{ l: 'Sellar', ...SECO(550), n: x }, rep(L)] },
  medio: { n: 'Horno medio', i: 'coil', c: 'c', cor: 3, fac: 5, r: '420 °F, como en tu foto', si: 'Quieres algo simple, sin charola de grill', no: 'Ni la mejor costra ni el centro más parejo', fun: ['conveccion', 'fastdry', 'precal'], libre: 1,
    f: L => x => [{ l: 'Hornear', ...SECO(420), n: x }, rep(L)] },
  inversa: { n: 'Sellado inverso', i: 'swap', c: 'x', cor: 4, fac: 3, r: 'Primero lento, al final fuerte', si: 'Quieres rosa casi de orilla a orilla', no: 'Un paso más: sacar, precalentar y sellar', fun: ['mixto', 'autoclima', 'sonda', 'conveccion', 'fastdry', 'precal'], grill: 1, libre: 1,
    f: L => x => [{ l: 'Lento', ...MIX(230, 30, 1), n: x }, { l: 'Fuera del horno', ext: 1, min: 12 }, { l: 'Sellar', ...SECO(550), min: L < 7 ? 4 : 8 }, rep(L)] },
  precisa: { n: 'Al vacío con vapor', i: 'package', c: 'v', cor: 3, fac: 2, r: 'En bolsa, a la temperatura final', si: 'Buscas el punto más exacto o cocinar antes', no: 'Pide bolsa al vacío y sellar aparte', fun: ['vapor', 'conveccion', 'fastdry', 'precal'], grill: 1,
    f: (L, T) => () => [{ l: 'Vapor en bolsa', m: 'v', F: Math.round((T + 1) * 1.8 + 32), h: 100, v: 1, bolsa: 1, n: T - .7 }, { l: 'Saca y seca', ext: 1, min: 5 }, { l: 'Sellar', ...SECO(550), min: 3 }, rep(2)] },
  escalera: { n: 'Escalera', i: 'chart-line-up', c: 's', cor: 4, fac: 4, r: 'La cámara sube junto con el centro', si: 'Pieza grande con el mismo rosa en cada rebanada', no: 'Tarda más; hay que programar 4 fases', fun: ['deltat', 'sonda', 'conveccion', 'fastdry', 'mixto', 'autoclima', 'programacion', 'precal'], libre: 1,
    f: (L, T) => x => [{ l: 'Sellar', ...SECO(450), min: 12 }, { l: 'Escalón 1', ...MIX(150, 30, 1), n: 25 }, { l: 'Escalón 2', ...MIX(180, 30, 1), n: 40 }, { l: 'Escalón 3', ...MIX(205, 30, 1), n: x }, rep(L)] },
  humedo: { n: 'Húmedo y dorado', i: 'combi', c: 'x', cor: 4, fac: 4, r: 'Vapor para el jugo, aire para la piel', si: 'Lo quieres jugoso y dorado sin vigilar', no: 'La piel queda menos crujiente que en seco', fun: ['mixto', 'autoclima', 'conveccion', 'fastdry', 'sonda', 'programacion', 'precal'], libre: 1,
    f: (L, T) => x => [{ l: 'Cocer', ...MIX(350, 50, 2), n: x - (L < 3 ? 14 : 9) }, { l: 'Dorar', ...SECO(440), n: x }, rep(Math.min(L, 6))] },
  crujiente: { n: 'Seco y crujiente', i: 'fire', c: 'c', cor: 5, fac: 5, r: 'Una fase con Fast-Dry al 100', si: 'La piel es lo más importante', no: 'Pierde más jugo', fun: ['conveccion', 'fastdry', 'ventilador', 'precal'], libre: 1,
    f: L => x => [{ l: 'Rostizar', ...SECO(425), n: x }, rep(Math.min(L, 6))] },
  suave: { n: 'Lento y jugoso', i: 'hourglass-medium', c: 'x', cor: 3, fac: 3, r: 'Baja temperatura y golpe final', si: 'Prefieres jugo sobre costra', no: 'Menos costra que los otros dos', fun: ['mixto', 'autoclima', 'conveccion', 'fastdry', 'sonda', 'programacion'], libre: 1,
    f: (L, T) => x => [{ l: 'Lento', ...MIX(250, 60, 1), n: x - 4 }, { l: 'Dorar', ...SECO(480), min: L < 4 ? 4 : 7 }, rep(Math.min(L, 6))] },
  vaporpez: { n: 'Vapor suave', i: 'cloud', c: 'v', cor: 1, fac: 5, r: '160 °F, sin dorar', si: 'Quieres textura sedosa y cero olor', no: 'No dora la piel', fun: ['vapor', 'sonda', 'ventilador', 'precal'], libre: 1,
    f: L => x => [{ l: 'Vapor suave', ...VAP(160), n: x }, { l: 'Reposo', ext: 1, min: 3 }] },
  mixpez: { n: 'Dorado con jugo', i: 'combi', c: 'x', cor: 3, fac: 5, r: 'Combi al 30 %', si: 'Quieres algo de color sin resecar', no: 'Piel suave, no crujiente', fun: ['mixto', 'autoclima', 'sonda', 'precal'], libre: 1,
    f: L => x => [{ l: 'Combi', ...MIX(375, 30, 2), n: x }, { l: 'Reposo', ext: 1, min: 4 }] },
  secopez: { n: 'Piel crujiente', i: 'fire', c: 'c', cor: 4, fac: 3, r: 'Charola caliente a 500 °F', si: 'El filete trae piel', no: 'Un minuto de más lo seca', fun: ['conveccion', 'fastdry', 'precal'], grill: 1, libre: 1,
    f: L => x => [{ l: 'Sellar', ...SECO(500), n: x }, { l: 'Reposo', ext: 1, min: 4 }] },
  nocturna: { n: 'BBQ lento', i: 'moon-stars', c: 'h', cor: 5, fac: 4, r: 'Corteza, colágeno y espera caliente', si: 'Quieres corteza tipo BBQ y servir a cualquier hora', no: 'Toma de 6 a 15 horas', fun: ['nocturna', 'mantenimiento', 'mixto', 'autoclima', 'sonda', 'programacion', 'precal'], humo: 1,
    f: (L, T, c) => () => [{ l: 'Corteza', ...MIX(230, 30, 2), n: 70, humo: 1 }, { l: 'Ablandar', ...MIX(240, 85, 1), n: T, dosis: c.D, reloj: 1 }, { l: 'Espera caliente', m: 'h', F: 150, h: 60, v: 'i', min: c.id === 'costillas' ? 60 : 240, flex: [60, 600] }] },
  rapida: { n: 'El mismo día', i: 'lightning', c: 'x', cor: 3, fac: 4, r: 'Combi muy húmedo a 275 °F', si: 'Lo decidiste hoy en la mañana', no: 'Menos corteza y menos sabor a BBQ', fun: ['mixto', 'autoclima', 'conveccion', 'fastdry', 'programacion', 'precal'],
    f: (L, T, c) => () => [{ l: 'Ablandar', ...MIX(275, 90, 1), n: T, dosis: c.D, reloj: 1 }, { l: 'Dorar', ...SECO(445), min: c.id === 'panceta' ? 20 : 10 }, rep(6)] },
  larga: { n: 'Un día completo', i: 'calendar', c: 'v', cor: 2, fac: 2, r: 'En bolsa, vapor a 176 °F', si: 'La quieres rebanable, muy jugosa y con mordida', no: 'Casi un día y pide bolsa al vacío', fun: ['vapor', 'conveccion', 'fastdry', 'programacion', 'nocturna'],
    f: (L, T, c) => () => [{ l: 'Vapor en bolsa', m: 'v', F: 176, h: 100, v: 1, bolsa: 1, n: 78, dosis: c.D * (T > 95 ? 1.15 : .85), reloj: 1 }, { l: 'Hielo y secar', ext: 1, hielo: 1, bolsa: 1, min: 10 }, { l: 'Dorar', ...SECO(480), min: 10 }] }
};

const lista = (c, L, T) => c.k === 'colageno' ? ['nocturna', 'rapida', 'larga'] : c.k === 'ave' ? ['humedo', 'crujiente', 'suave'] : c.k === 'pez' ? ['vaporpez', 'mixpez', 'secopez'] : c.k === 'molida' ? ['fuerte', 'medio', 'humedo']
  : L >= 6.5 ? ['escalera', 'inversa', 'humedo'] : c.k === 'asado' ? ['inversa', 'humedo', 'medio'] : L >= 4 ? ['inversa', ...(T >= 55 ? ['precisa'] : ['escalera']), 'medio'] : L >= 3 ? ['inversa', 'fuerte', ...(T >= 55 ? ['precisa'] : ['medio'])] : ['fuerte', 'medio', ...(L >= 2 && T >= 55 ? ['precisa'] : [])];
const red = m => m < 20 ? Math.max(1, Math.round(m)) : m < 90 ? Math.round(m / 5) * 5 : Math.round(m / 15) * 15;
const cache = new Map();

export function opciones(c, L, term) {
  const k = [c.id, L, term].join(); if (cache.has(k)) return cache.get(k);
  const T = terminos(c).find(t => t[0] === term)[2], segura = ['ave', 'molida'].includes(c.k);
  const out = lista(c, L, T).map((id, orden) => {
    const m = M[id], hacer = m.f(L, T, c), cfg = { L: L / 100, geo: c.geo };
    let r, x = T;
    if (m.libre) {
      // Tope de inercia: 12 °C. En aves y molida el núcleo mínimo se alcanza dentro del horno.
      if (segura) r = cocer({ ...cfg, fases: hacer(id === 'suave' ? T + 1 : T).map(sim) });
      else { r = resolver(cfg, v => hacer(v).map(sim), T); x = r.x; if (x < T - 12) { x = T - 12; r = cocer({ ...cfg, fases: hacer(x).map(sim) }); } }
    } else r = cocer({ ...cfg, fases: hacer().map(sim) });
    if (segura) for (x = id === 'suave' ? T + 1 : T; r.pico < T + .5 && x < T + 15;) { x += 2; r = cocer({ ...cfg, fases: hacer(x).map(sim) }); }
    const def = hacer(x), delgado = L < 3 && c.k !== 'colageno';
    const fases = def.map((f, i) => {
      let e = red(r.fases[i].min * (f.dosis ? 1.1 : f.bolsa && !f.ext ? 1.15 : 1)); if (f.min) e = f.min;
      const porReloj = f.min || f.reloj || f.bolsa || (delgado && f.n);
      return { l: f.l, m: f.m, ext: f.ext, hielo: f.hielo, F: f.F, t: f.F && f2c(f.F), h: f.h, fd: f.fd, v: f.v, bolsa: f.bolsa, flex: f.flex, humo: f.humo && 'fuerte', est: e, ...(f.ext ? {} : porReloj ? { min: e } : { n: Math.round(f.n * 10) / 10 }) };
    });
    // Medidores de 1 a 5
    let ok = 0, an = 0; r.M.forEach((t, i) => { if (t <= T + 8) ok += r.V[i]; if (t > T + 10) an++; });
    const merma = r.agua + r.M.reduce((a, t, i) => a + r.V[i] * Math.max(0, Math.min(.27, (t - 48) / 38 * .25)), 0);
    const jugo = c.k === 'colageno' ? { nocturna: 3, rapida: 4, larga: 5 }[id] : Math.max(1, Math.min(5, Math.round(5.4 - (merma - Math.max(0, (T - 48) / 38 * .25)) * 11)));
    return {
      id, ...m, orden, fases, sim: r, T, saca: m.libre && !segura ? x : null, pico: r.pico, total: fases.reduce((a, f) => a + f.est, 0), anillo: an / r.M.length * L * 5, merma,
      med: { corteza: Math.max(1, m.cor - (m.libre && L < 1.8 ? 1 : 0)), jugo, parejo: c.k === 'colageno' ? 5 : Math.max(1, Math.min(5, Math.round(ok * 5 + .4))), facil: m.fac }
    };
  });
  cache.size > 200 && cache.clear(); cache.set(k, out); return out;
}

const r5 = n => Math.round(n / 5) * 5;
// Pasos: [icono, color, título, texto]
export function pasos(c, L, op, kg, tmp) {
  const p = [], g = Math.round(kg * 1000 * (c.k === 'colageno' || c.k === 'asado' ? .013 : .011)), f1 = op.fases[0], grueso = L >= 3 || c.k === 'colageno', bolsa = f1.bolsa;
  const pre = Math.min(572, r5(((f1.t * 1.2) * 1.8 + 32)));
  if (c.k === 'molida') p.push(['hand', 'reposo', 'Forma', `Haz discos de ${L} cm sin apretar y hunde un poco el centro.`], ['jar', 'sonda', 'Sala al final', `${g} g de sal, por fuera, justo antes de meter.`]);
  else p.push(L >= 4 || c.k === 'ave' ? ['snowflake', 'frio', 'Sala y enfría', `${g} g de sal en total. Déjala destapada en el refrigerador de 8 a 24 horas.`] : ['jar', 'sonda', 'Sala', c.k === 'pez' ? `${g} g de sal, 15 minutos antes. Seca bien.` : `${g} g de sal, 45 minutos antes o justo al meter.`]);
  if (c.id === 'costillas') p.push(['scissors', 'filo', 'Quita la membrana', 'Jálala con papel desde una esquina, del lado del hueso.']);
  if (c.id === 'panceta') p.push(['knife', 'filo', 'Pica el cuero', 'Muchos piquetes sin llegar a la carne. Sécalo muy bien antes de dorar.']);
  if (c.id === 'brisket') p.push(['knife', 'filo', 'Limpia la grasa', 'Déjala de 6 mm y quita la grasa dura.']);
  if (['picana', 'newyork', 'chuleta'].includes(c.id)) p.push(['knife', 'filo', 'Marca la grasa', 'Cortes cada 2 cm, solo en la grasa, para que no se enrosque.']);
  if (bolsa) p.push(['package', 'frio', 'Empaca al vacío', 'Bolsa apta para cocción, una sola capa y sin aire.']);
  p.push(['coil', 'calor', 'Precalienta', `Toca PREHEAT con el horno vacío: ${tmp(f2c(pre))}.${op.grill && !['inversa', 'precisa'].includes(op.id) ? ' Mete la charola de grill 15 minutos.' : ''}`]);
  if (op.fases.some(f => f.humo)) p.push(['cloud-fog', 'reposo', 'Humo, si lo tienes', 'Elígelo mientras precalienta. Después ya no se puede cambiar.']);
  if (!bolsa) p.push(['rows', 'reposo', 'Acomoda', op.grill && !['inversa', 'precisa'].includes(op.id) ? 'Sobre la charola caliente, sin encimar. Engrasa la carne, no el metal.' : c.id === 'panceta' ? 'En rejilla, cuero arriba y bandeja abajo.' : c.k === 'pez' ? 'En bandeja perforada con papel, piel abajo.' : 'En rejilla, con una bandeja abajo para el jugo.']);
  if (grueso && !bolsa && op.fases.some(f => f.n)) p.push(['crosshair', 'sonda', 'Clava la sonda', { costillas: 'Entre dos huesos, sin tocarlos.', brisket: 'En la parte plana más gruesa, paralela a la fibra.', pierna: 'En lo más grueso del muslo, sin tocar hueso.' }[c.id] || 'Horizontal, hasta el centro. Sin tocar hueso ni grasa.']);
  op.fases.forEach((f, i) => {
    if (f.ext && /Reposo/.test(f.l)) return;
    if (/^Fuera/.test(f.l)) return p.push(['door-open', 'sonda', 'Saca y calienta', `Deja la carne fuera. Mete la charola de grill y precalienta a ${tmp(f2c(550))}.`]);
    if (f.ext) return p.push([f.hielo ? 'snowflake' : 'hand', f.hielo ? 'frio' : 'reposo', f.l, `${f.hielo ? `${f.est} minutos en agua con hielo, dentro de la bolsa. ` : ''}Sécala muy bien con papel. Mientras, calienta el horno${op.id === 'precisa' ? ' con la charola de grill' : ''}.`]);
    const fin = f.n ? `hasta ${tmp(f.n, 1)} al centro, unos ${f.est >= 90 ? Math.round(f.est / 6) / 10 + ' h' : f.est + ' min'}` : `${f.est >= 90 ? Math.round(f.est / 6) / 10 + ' h' : f.est + ' min'}`;
    p.push([f.m === 'h' ? 'moon' : f.m === 'c' ? 'flame' : f.m === 'v' ? 'cloud' : 'combi', f.m === 'c' ? 'calor' : f.m === 'h' ? 'noche' : 'frio', f.l, `${tmp(f.t)}, ${fin}.`]);
  });
  if (c.k === 'colageno') p.push(['hand', 'reposo', 'Prueba el tacto', '' + (op.id === 'larga' ? 'Debe ceder al presionar la bolsa. Si sigue firme, dale 2 horas más.' : `El centro debe marcar ${tmp(op.T, 1)} o más y la sonda entrar sin resistencia. Si se atora, 30 minutos más.`)]);
  const rp = op.fases.find(f => f.l === 'Reposo'); if (rp) p.push(['hourglass-medium', 'reposo', 'Reposa', `${rp.est} minutos en rejilla.${op.saca ? ` El centro sube solo hasta tu punto: ${tmp(op.T, 1)}.` : ''}`]);
  if (L < 3 && c.k !== 'colageno') p.push(['thermometer', 'sonda', 'Mide', `Con termómetro de lectura rápida: busca ${tmp(op.T, 1)} después del reposo.`]);
  if (c.k !== 'molida' && c.k !== 'pez') p.push(['knife', 'filo', 'Corta', c.k === 'ave' ? 'Separa por la articulación o rebana a lo ancho.' : 'Contra la fibra. Mientras más marcada, más delgada la rebanada.']);
  return p;
}
