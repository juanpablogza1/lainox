// Ilustraciones propias de cada corte. Capa inferior oscura para dar espesor.
const G = '#F6E7DA', B = '#EFE0C0', C = { res: ['#B3263A', '#7A1526'], cer: ['#E58C93', '#B85A68'], pol: ['#F4C6A8', '#D29A78'], cor: ['#C2434A', '#872931'], sal: ['#F58A5B', '#C95D33'], bla: ['#F3EEE8', '#CFC5BB'] };
const pz = (c, d, x = '', e = 7) => `<path d="${d}" fill="${C[c][1]}" transform="translate(0 ${e})"/><path d="${d}" fill="${C[c][0]}"/>${x}`;
const l = (d, w = 2.5, c = G, o = 1) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${o}"/>`;
const p = (d, c = G) => `<path d="${d}" fill="${c}"/>`;
const hueso = (x, y, w, h, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" fill="${B}" transform="rotate(${r} ${x + w / 2} ${y + h / 2})"/>`;
const VETA = 'M40 34q7 3 10-2M58 30q3 6 10 4M46 50q8-3 12 3M70 46q6 3 10-1M56 62q6 2 9-2M34 46q3 3 6 1';
const OJO = 'M16 42C14 21 36 10 62 11s44 13 43 33-22 31-47 31S18 62 16 42z';
export const DIB = {
  ribeye: pz('res', OJO, l(OJO, 5) + p('M84 20q12 4 15 14-10 2-16-3z') + l('M80 22q-6 16 4 27 6 8 2 17', 3) + l(VETA)),
  newyork: pz('res', 'M12 40C16 20 58 12 88 17s22 24 11 37-42 22-66 18S8 56 12 40z', l('M13 37C20 19 58 12 88 17q14 3 16 13', 8) + l('M36 40q8 3 12-2M56 34q5 5 12 2M48 54q9-2 13 3M74 46q7 2 10-3M32 56q5 2 8 0')),
  filete: pz('res', 'M28 40c0-18 14-27 32-27s32 9 32 27-14 27-32 27-32-9-32-27z', l('M29 36q31 12 62 0', 2.5, '#E9D3B4') + l('M46 28q4 3 8 1M64 30q5 2 8-1M50 52q6 2 10-1', 2, G, .7), 12),
  tbone: pz('res', 'M14 38C16 18 44 10 70 12s38 16 34 36-28 30-48 27S12 60 14 38z', l('M14 38C16 18 44 10 70 12q24 2 32 16', 5) + `<path d="M22 22l80 6v9l-34-3-4 38-10-1 3-38-35-4z" fill="${B}"/>` + l('M30 48q7 3 11-1M36 60q6 2 9-1M80 48q6 3 10-1M78 60q5 1 7-2')),
  tomahawk: `<path d="M58 44L112 10q8 0 6 9L68 60z" fill="#D9CDB6" transform="translate(0 5)"/><path d="M58 44L110 8q9 0 7 9L66 58z" fill="${B}"/>` + pz('res', 'M8 52c0-18 15-28 33-28s31 12 31 28-14 27-32 27S8 69 8 52z', l('M8 52c0-18 15-28 33-28s31 12 31 28-14 27-32 27S8 69 8 52z', 4.5) + l('M24 46q6 3 10-1M42 40q4 4 10 2M34 60q7-2 11 2M52 56q5 2 8-1')),
  picana: pz('res', 'M10 58Q26 24 66 14q34-6 42 8 4 24-26 42-38 14-72-6z', p('M10 58Q26 24 66 14q34-6 42 8l-1 9q-8-10-38-5Q34 34 17 63z') + l('M44 50q10 3 16-3M66 40q8 3 13-2M54 60q8 1 12-3', 2, G, .8)),
  arrachera: pz('res', 'M6 40Q20 22 54 28t58 2q6 14-2 26-26 14-54 8T10 62Q2 52 6 40z', l('M18 34l-7 20M30 30l-9 32M43 28l-10 36M56 29l-10 37M69 31l-10 36M82 31l-10 35M95 29l-9 33M106 30l-7 27', 2, '#8E1B2C'), 5),
  vacio: pz('res', 'M8 44Q12 20 52 18t58 20q2 26-42 32T8 44z', l('M16 40q40-18 84-4M14 50q44-18 90-4M22 60q38-14 74-4', 2, '#8E1B2C') + l('M30 26q20-6 44-3', 4), 6),
  sirloin: pz('res', 'M14 26Q34 8 66 14t40 20q4 20-14 32t-46 8T12 52Q8 36 14 26z', l('M14 26Q34 8 66 14t38 16', 6) + l('M50 16q2 20-8 30t-6 26', 3) + l('M62 36q8 3 12-2M66 54q8 2 12-2M22 42q5 2 8-1', 2.2)),
  hamburguesa: pz('res', 'M22 40c0-15 17-25 38-25s38 10 38 25-17 25-38 25-38-10-38-25z', [[42, 30], [56, 25], [72, 31], [84, 40], [48, 44], [62, 40], [74, 50], [54, 55], [36, 42], [66, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${G}"/>`).join(''), 13),
  ribroast: hueso(16, 60, 12, 26, 12) + hueso(42, 64, 12, 24) + hueso(70, 62, 12, 25, -10) + pz('res', 'M8 42C8 20 32 6 62 6s50 14 50 34-20 32-52 32S8 62 8 42z', l('M8 42C8 20 32 6 62 6s50 14 50 34', 7) + l('M34 32q8 4 13-2M56 26q5 6 13 3M46 48q9-3 14 3M76 44q7 3 12-2M28 46q4 2 7 0M64 58q6 2 10-1'), 6),
  brisket: pz('res', 'M5 46Q12 22 50 20t62 18q6 12-6 22-44 14-84 8Q2 62 5 46z', p('M5 46Q12 22 50 20t62 18l1 6Q90 30 52 32T9 58z') + l('M24 54h26M34 62h34M60 48h30M74 56h24', 2, '#8E1B2C') + l('M64 40q-6 8 0 16t-4 12', 3), 6),
  shortrib: pz('res', 'M12 22q48-14 96 0v36q-48 10-96 0z', l('M12 34q48-12 96 0M12 46q48-10 96 0', 4) + `<path d="M10 56h26v14H10zM47 59h26v14H47zM84 56h26v14H84z" fill="${B}"/>` + l('M16 63h14M53 66h14M90 63h14', 3, '#E3D6BD'), 8),
  diezmillo: pz('res', 'M12 38C12 20 28 10 46 12S72 8 90 16s20 24 14 38-26 18-44 16-24 6-36-2S12 52 12 38z', l('M44 14q10 16-2 26T30 66', 4.5) + l('M56 40q18-8 44 4M58 42q4 18 16 32', 3.5) + l('M20 38q6 3 10-1M70 26q7 3 11-2M80 58q6 2 10-2', 2.2)),
  cachete: pz('res', 'M16 44c0-20 18-32 44-32s46 12 44 32-22 32-46 32S16 64 16 44z', l('M24 40q22-20 62-8M28 54q26-22 70-4M42 68q20-14 48-4', 2.6, '#E8B7A6')),
  chuleta: `<path d="M74 52q20-2 34-30 8 2 6 12-10 28-34 34z" fill="${B}"/>` + pz('cer', 'M10 44C10 22 30 12 54 14s36 18 32 36-24 26-44 24S10 62 10 44z', l('M10 44C10 22 30 12 54 14q18 2 27 14', 6) + l('M34 40q8 3 12-2M46 54q8 2 12-2', 2, '#F8D5D3')),
  lomo: pz('cer', 'M14 30q46-22 88-4 10 16 2 36-46 14-86 4-14-18-4-36z', l('M14 30q46-22 88-4', 7) + l('M34 20q-8 24 2 49M56 15q-8 28 0 56M80 17q-6 28 0 52', 2.5, '#C9A67C')),
  filetecerdo: pz('cer', 'M6 46Q16 28 54 30t60 12q2 8-8 12-34 14-68 12T6 46z', l('M22 44q30-9 72 0M26 54q26-4 54-1', 2, '#F8D5D3') + l('M40 32q-4 16 0 34M72 32q-4 14 0 31', 2.2, '#C9A67C'), 6),
  costillas: pz('cer', 'M8 24q52-14 104 0l-3 38q-50 12-98 0z', [16, 32, 48, 64, 80, 96].map((x, i) => hueso(x, 18 + Math.abs(i - 2.5), 7, 48 - Math.abs(i - 2.5) * 2, (i - 2.5) * -2)).join(''), 6),
  panceta: `<path d="M12 22h96v46H12z" fill="#A9505E" transform="translate(0 6)"/><path d="M12 22q48-6 96 0v9q-48-5-96 0z" fill="#D7A063"/><path d="M12 31q48-5 96 0v37H12z" fill="${G}"/>` + l('M14 43q24-7 46 0t46-1', 8, C.cer[0]) + l('M14 60q24-6 46 0t46 0', 9, C.cer[0]),
  espaldilla: pz('cer', 'M12 46C10 22 34 8 62 9s46 16 45 37-24 32-48 31S14 68 12 46z', l('M12 46C10 22 34 8 62 9q22 1 35 13', 6) + `<circle cx="70" cy="46" r="11" fill="${B}"/><circle cx="70" cy="46" r="5" fill="#E3CDB6"/>` + l('M30 34q14 4 22-6M28 54q16-4 28 8', 3)),
  pechuga: pz('pol', 'M10 48Q16 18 56 14t54 22q-4 20-36 32T18 66Q8 58 10 48z', l('M26 48q26-20 62-14M34 58q22-12 48-12', 2.2, '#FBE3D1')),
  muslo: pz('pol', 'M18 30Q36 8 64 14t40 24q0 22-24 32t-46 2T14 52q-2-12 4-22z', l('M30 34q14 10 34 2M36 54q18 6 40-6', 2.4, '#FBE3D1') + p('M80 22q14 6 18 16-10 0-18-6z')),
  pierna: `<path d="M74 50l26 18q10-2 12 5-3 5-8 4-1 7-8 6-6-3-4-9L64 62z" fill="${B}"/>` + pz('pol', 'M12 36Q16 12 46 10t42 28q-2 16-14 26-14 10-32 4T12 36z', l('M24 32q12-10 30-8M28 46q12-6 30-2', 2.4, '#FBE3D1')),
  alas: pz('pol', 'M8 54Q12 34 34 36q12 2 20-12 8-14 24-10 34 10 32 24-6 10-24 6-10 2-16 14-10 16-34 14T8 54z', l('M50 40q8 6 12 14M74 26q6 6 4 14', 2.4, '#FBE3D1')),
  rack: [22, 42, 62, 82].map((x, i) => hueso(x, 4, 8, 42, (i - 1.5) * 5)).join('') + pz('cor', 'M10 48q48-16 98 0 6 18-6 28-44 10-86 0-14-10-6-28z', l('M12 50q46-15 94 0', 5) + l('M32 62q8 3 12-1M56 60q8 3 12-1M80 62q6 2 10-1', 2, '#E9A9A4'), 5),
  chuletac: hueso(66, 14, 9, 52, 52) + pz('cor', 'M12 50c0-15 12-24 28-24s28 10 28 25-13 23-29 23-27-9-27-24z', l('M12 50c0-15 12-24 28-24q14 0 22 10', 5) + l('M30 48q7 3 11-1M38 60q6 1 9-2', 2, '#E9A9A4')),
  piernac: `<path d="M82 40l22-8q8-6 11 1 0 5-4 6 5 5 0 9-6 1-9-4l-18 6z" fill="${B}"/>` + pz('cor', 'M8 46C8 24 26 12 50 14q26 4 40 22 4 12-6 18-14 22-42 22T8 46z', l('M8 46C8 24 26 12 50 14q16 2 28 12', 5) + l('M24 44q14-8 32-4M28 58q14-4 30-2', 2.2, '#E9A9A4')),
  salmon: pz('sal', 'M6 40Q30 20 72 22q34 4 42 20-8 20-42 24Q30 68 6 54z', l('M28 30q10 14 0 32M44 26q12 18 0 38M60 24q12 20 0 41M76 24q10 20 0 40M91 28q8 15 0 32', 2.6, '#FFD0B5'), 6),
  blanco: pz('bla', 'M6 40Q30 20 72 22q34 4 42 20-8 20-42 24Q30 68 6 54z', l('M28 30q10 14 0 32M44 26q12 18 0 38M60 24q12 20 0 41M76 24q10 20 0 40M91 28q8 15 0 32', 2.4, '#D9CFC6'), 6)
};
export const dib = (k, c = '') => `<svg class="dib ${c}" viewBox="0 0 120 90" aria-hidden="true">${DIB[k]}</svg>`;

// Color de la carne según la temperatura máxima que alcanzó cada capa.
const E = {
  res: [[40, '#7E1830'], [50, '#A51E3A'], [55, '#CB3B50'], [60, '#DC7276'], [65, '#C99184'], [71, '#A8816F'], [85, '#8A6553'], [105, '#5E3A28']],
  cer: [[40, '#E08A96'], [55, '#EDA3A3'], [62, '#F2BDB4'], [68, '#EFD2C3'], [75, '#E2C7B2'], [90, '#C99F82'], [105, '#8A5636']],
  pol: [[40, '#F2AFA0'], [55, '#F6C6B4'], [65, '#FAE0D0'], [74, '#FCEFE2'], [85, '#F1DCC4'], [105, '#B97A45']],
  sal: [[35, '#F0663A'], [45, '#F67F50'], [52, '#F89A74'], [60, '#F9BBA0'], [70, '#F3CDB9'], [95, '#C98B62']],
  bla: [[35, '#DDE1E0'], [50, '#EDEDE8'], [58, '#FAF8F2'], [75, '#F2EBDD'], [95, '#C9A272']]
};
E.cor = E.res;
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export function tono(esp, t) {
  const e = E[esp]; if (t <= e[0][0]) return e[0][1];
  for (let i = 1; i < e.length; i++) if (t <= e[i][0]) { const u = (t - e[i - 1][0]) / (e[i][0] - e[i - 1][0]), a = hx(e[i - 1][1]), b = hx(e[i][1]); return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * u))})`; }
  return e[e.length - 1][1];
}
let uid = 0;
// Vista del corte por dentro. alto en px de la vista; M = temperaturas de centro a superficie.
export function corteT(esp, M, corteza, { W = 320, H = 120, fijo = false, sonda = false, geo = 0 } = {}) {
  const id = 'k' + ++uid, n = M.length, st = [];
  for (let i = n - 1; i >= 0; i--) st.push([(1 - (i + .5) / n) / 2, M[i]]); for (let i = 0; i < n; i++) st.push([.5 + (i + .5) / n / 2, M[i]]);
  const r = geo === 1 ? H / 2 : Math.min(H / 2, 22), x0 = 4, x1 = W - 4, y0 = 3, y1 = H - 3, w = geo === 1 ? Math.min(W - 8, H * 1.7) : W - 8, xa = (W - w) / 2, b = [0, '#C98C5A', '#A5673A', '#7F4524', '#5A2C15', '#3B1B0D'][Math.round(corteza)];
  const forma = geo === 1 ? `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${w / 2}" ry="${H / 2 - 3}"` : `<rect x="${xa}" y="${y0}" width="${w}" height="${H - 6}" rx="${r}"`;
  const g = geo === 1 ? `<radialGradient id="${id}">${M.map((t, i) => `<stop offset="${((i + .5) / n).toFixed(3)}" stop-color="${tono(esp, t)}"/>`).join('')}</radialGradient>` : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o, t]) => `<stop offset="${o.toFixed(3)}" stop-color="${tono(esp, t)}"/>`).join('')}</linearGradient>`;
  return `<svg class="corte"${fijo ? ` style="height:${H}px"` : ''} viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>${g}</defs>${forma} fill="url(#${id})" stroke="${b}" stroke-width="${(1.5 + corteza * .9).toFixed(1)}"/>${sonda ? `<path d="M${W} ${H / 2}H${W / 2}" stroke="#13262C" stroke-width="5" stroke-linecap="round"/><path d="M${W} ${H / 2}H${W / 2}" stroke="#E9EFF0" stroke-width="2.4" stroke-linecap="round"/><circle cx="${W / 2}" cy="${H / 2}" r="5.5" fill="#FFD25A" stroke="#13262C" stroke-width="2"/>` : ''}</svg>`;
}
