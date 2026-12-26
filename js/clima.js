// Física y dibujo del clima de cámara.
export const T0 = 30, T1 = 300;
const psat = t => Math.pow(10, 8.07131 - 1730.63 / (233.426 + t)) * 0.133322; // kPa, Antoine
const tsat = p => 1730.63 / (8.07131 - Math.log10(p / 0.133322)) - 233.426;

// Punto de rocío aproximado: % de humedad como fracción del vapor máximo posible a esa temperatura.
export function rocio(t, h) {
  if (h < 2) return null;
  return Math.min(100, tsat(h / 100 * Math.min(101.325, psat(Math.min(t, 100)))));
}

export const modoDe = (t, h) => h >= 95 && t <= 130 ? 'v' : h < 10 ? 'c' : 'x';

export function regimen(t, h) {
  if (t < 60) return h >= 50 ? ['Fermentar y atemperar', 'La masa crece sin formar piel. Con carne solo un paso breve: esta zona favorece bacterias.']
    : ['Secado lento', 'Quita agua sin cocer. Sirve para hierbas; para carne no es seguro.'];
  if (t <= 130) {
    if (h >= 95) return t < 92 ? ['Vapor delicado', 'Pescado, flan y huevo cuajan parejo porque la cámara casi iguala el punto final.']
      : ['Vapor pleno', 'Máxima transferencia sin dorar. Verduras, arroz, papas y tamales.'];
    if (h >= 60) return ['Romper colágeno', 'La humedad frena la evaporación y evita el estancamiento. Brisket, pierna y costilla.'];
    if (h >= 20) return ['Corteza lenta', 'La superficie se seca poco a poco y toma humo y color. Primera fase de un BBQ.'];
    return ['Deshidratar', 'Fruta, jitomate y merengue pierden agua sin dorarse.'];
  }
  if (t <= 200) {
    if (h >= 60) return ['Recalentar y brasear', 'Calor rápido con superficie húmeda. Platos servidos, guisos y cortes duros.'];
    if (h >= 20) return ['Asado jugoso', 'Dora despacio y pierde menos peso. Pollo, lomo y lasaña.'];
    return ['Horneado seco', 'Galletas, gratinados y empanizados.'];
  }
  if (h >= 50) return ['Golpe de vapor', 'La masa crece antes de formar corteza. Primeros minutos del pan.'];
  if (h >= 20) return ['Dorado con jugo', 'Color rápido en piezas magras que no quieres resecar.'];
  return ['Sellar', 'Superficie seca y muy caliente. Arrachera, piel de pollo y cuero de cerdo.'];
}

const col = { c: 'var(--conv)', v: 'var(--vapor)', x: 'var(--mixto)', h: 'var(--reposo)' };

// Gráfica del programa. mini = miniatura para listas.
export function grafica(r, mini, tmp) {
  const W = mini ? 112 : 360, H = mini ? 48 : 190, L = mini ? 0 : 30, R = mini ? 0 : 36, A = mini ? 3 : 12, B = mini ? 3 : 22;
  const w = r.fases.map(f => Math.pow(f.est, .55)), tot = w.reduce((a, b) => a + b, 0);
  const y = t => A + (H - A - B) * (1 - t / 300), yh = h => A + (H - A - B) * (1 - h / 100), base = H - B;
  let x = L, core = r.n0, hum = '', lin = '', son = '', eje = '', prev = null;
  r.fases.forEach((f, i) => {
    const x2 = x + w[i] / tot * (W - L - R), h = f.h || 0, fin = f.n ?? f.nc;
    if (h) hum += `<rect x="${x.toFixed(1)}" y="${yh(h).toFixed(1)}" width="${(x2 - x).toFixed(1)}" height="${(base - yh(h)).toFixed(1)}" fill="var(--vapor)" opacity=".2"/>`;
    let y1 = y(f.t), y2 = y1;
    if (f.dt) { y1 = y((core ?? 5) + f.dt); y2 = y(f.n + f.dt); }
    if (prev !== null) lin += `<path d="M${x.toFixed(1)} ${prev.toFixed(1)}V${y1.toFixed(1)}" stroke="var(--linea)" stroke-width="${mini ? 1 : 1.5}"/>`;
    lin += `<path d="M${x.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${col[f.m]}" stroke-width="${mini ? 4 : 6}"/>`;
    prev = y2;
    if (core !== null && core !== undefined) {
      const a = core, b = fin ?? (f.m === 'h' ? f.t : core);
      for (let k = i ? 1 : 0; k <= 12; k++) { const u = k / 12; son += `${son ? 'L' : 'M'}${(x + (x2 - x) * u).toFixed(1)} ${y(a + (b - a) * (1 - Math.pow(1 - u, 1.6))).toFixed(1)}`; }
      core = b;
    }
    if (!mini) {
      if (i) eje += `<path d="M${x.toFixed(1)} ${A}V${base}" stroke="var(--linea)" stroke-dasharray="2 3"/>`;
      if (x2 - x > 22) eje += `<text x="${((x + x2) / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${dur(f.est)}</text>`;
    }
    x = x2;
  });
  if (!mini) {
    for (const t of [0, 100, 200, 300]) eje = `<path d="M${L} ${y(t)}H${W - R}" stroke="var(--linea)" stroke-width=".7"/><text x="${L - 5}" y="${y(t) + 4}" text-anchor="end">${tmp ? tmp(t).replace(/[^\d]/g, '') : t}°</text>` + eje;
    for (const h of [50, 100]) eje += `<text x="${W - R + 4}" y="${yh(h) + 4}" fill="var(--vapor)">${h}%</text>`;
  }
  const alt = mini ? 'aria-hidden="true"' : `role="img" aria-label="Programa: ${r.fases.map(f => f.l + ' a ' + (f.dt ? 'Delta T ' + f.dt : f.t) + ' grados').join(', ')}"`;
  return `<svg class="${mini ? 'mini' : 'graf'}" viewBox="0 0 ${W} ${H}" ${alt} fill="none">${eje && `<g class="eje">${eje}</g>`}${hum}${lin}${son && `<path d="${son}" stroke="var(--sonda)" stroke-width="${mini ? 1.6 : 2.5}"/>`}</svg>`;
}

export function dur(m) {
  if (m < 60) return m + ' min';
  const h = Math.floor(m / 60), r = Math.round(m % 60);
  return h + ' h' + (r ? ' ' + r + ' min' : '');
}
