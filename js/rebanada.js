// Dibuja la rebanada pixel por pixel: color según temperatura, haces de fibra, veteado, grasa, hueso, corteza y humo.
import { tono } from './dibujos.js';
const R = new Float32Array(1024), P = new Uint16Array(2048); let s0 = 7;
for (let i = 0; i < 1024; i++) { s0 = (s0 * 16807) % 2147483647; R[i] = s0 / 2147483647; P[i] = i; }
for (let i = 1023; i > 0; i--) { const j = Math.floor(R[i] * (i + 1)), t = P[i]; P[i] = P[j]; P[j] = t; } for (let i = 0; i < 1024; i++) P[i + 1024] = P[i];
const h = (x, y) => R[P[(x & 1023) + P[y & 1023]] & 1023];
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
const fb = (x, y) => vn(x, y) * .55 + vn(x * 2.1 + 9, y * 2.1 + 3) * .3 + vn(x * 4.3 + 5, y * 4.3 + 11) * .15;
// Haces musculares: distancia al borde de la celda más cercana
function haz(x, y) { const i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9, id = 0; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const r = h(i + p, j + q), dx = i + p + .15 + r * .7 - x, dy = j + q + .15 + h(i + p + 77, j + q + 31) * .7 - y, d = dx * dx + dy * dy; if (d < a) { b = a; a = d; id = r; } else if (d < b) b = d; } return [Math.sqrt(b) - Math.sqrt(a), id]; }
const paso = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = s => s[0] === '#' ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : s.match(/\d+/g).map(Number);

// v veteado, cap grasa arriba (cm), ori grasa en la orilla, sep vetas gruesas, hue huesos, piel, haz tamaño de fibra en cm
const EST = {
  ribeye: { v: .8, ori: .5, sep: [[.18, .5]] }, newyork: { v: .5, ori: 1 }, filete: { v: .12 }, tomahawk: { v: .75, ori: .5, sep: [[-.2, -.5]] }, tbone: { v: .45, ori: .4, hue: [[.12, 0, .55, 9]] }, sirloin: { v: .3, sep: [[-.15, .3]] },
  picana: { v: .3, cap: 1 }, arrachera: { v: .18, haz: .55 }, vacio: { v: .22, haz: .5 }, hamburguesa: { v: 0, mol: 1 }, ribroast: { v: .7, cap: .7, sep: [[.3, .8]] }, brisket: { v: .4, cap: .75, sep: [[-.1, 1.3]], haz: .42, cae: .28 },
  shortrib: { v: .85, cap: .3, sep: [[.0, 3]], hue: [[0, .37, 2.6, .55]] }, diezmillo: { v: .6, sep: [[-.25, .7], [.25, -.6]] }, cachete: { v: .35, sep: [[0, 1.6]] },
  chuleta: { v: .15, ori: .7 }, filetecerdo: { v: .05 }, lomo: { v: .08, cap: .45 }, costillas: { v: .4, hue: [[-.52, .02, .66, .5], [.5, .02, .66, .5]] }, espaldilla: { v: .55, cap: .5, sep: [[-.2, .6], [.25, -.9]], hue: [[.34, .16, 1.1, .95]] }, panceta: { v: .1, capas: 1, piel: 2 },
  pechuga: { v: 0, fib: 1, piel: 1 }, muslo: { v: .12, fib: 1, piel: 1, sep: [[.1, .9]] }, pierna: { v: .1, fib: 1, piel: 1, hue: [[-.42, .1, .62, .62]] }, alas: { v: .05, fib: 1, piel: 1, hue: [[-.12, 0, .22, .22], [.14, 0, .18, .18]] },
  rack: { v: .25, cap: .5 }, chuletac: { v: .25, ori: .7 }, piernac: { v: .2, cap: .3, sep: [[.2, .6]], hue: [[-.12, .1, .8, .8]] }, salmon: { v: 0, lam: 1 }, blanco: { v: 0, lam: 2 }
};
const PAL = { grasa: { res: [246, 218, 170], cer: [250, 226, 196], pol: [245, 214, 150], cor: [248, 224, 184], sal: [255, 214, 184], bla: [255, 253, 246] }, costra: [null, [203, 137, 78], [166, 97, 48], [120, 62, 30], [82, 40, 22], [48, 25, 18]] };

// Devuelve la posición de la cara y del centro para colocar regla y etiqueta.
export function rebanada(cv, { c, L, M, corteza = 3, humo = false, grill = false, W, H, esc, mini = false, sonda = false, nitidez = 2 }) {
  const d = Math.min(nitidez, globalThis.devicePixelRatio || 1), w = Math.round(W * d), alt = Math.round(H * d); cv.width = w; cv.height = alt; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const g = cv.getContext('2d'), e = EST[c.id], cil = c.geo === 1, ex = mini ? 12 : 26, ey = mini ? 9 : 20, mi = mini ? 3 : 54, md = mini ? 3 : sonda ? 42 : 8;
  let fw = W - mi - md - ex, fh = L * esc; if (cil) fw = Math.min(fw, fh * 1.22); const x0 = mi + (W - mi - md - ex - fw) / 2, y0 = H - fh - (mini ? 4 : 14), cx = x0 + fw / 2, cy = y0 + fh / 2;
  const A = fw / esc / 2, B = L / 2, rad = cil ? 0 : Math.min(B * .98, c.k === 'colageno' ? 1.8 : c.k === 'pez' ? 1.1 : 1.3), sem = c.id.length * 13 + c.id.charCodeAt(0);
  const N = M.length, lut = []; for (let i = 0; i <= 64; i++) { const q = i / 64 * (N - 1), k = Math.min(N - 2, Math.floor(q)); lut.push(rgb(tono(c.esp, M[k] + (M[k + 1] - M[k]) * (q - k)))); }
  const cost = PAL.costra[Math.max(1, Math.min(5, Math.round(corteza)))], pielC = [198, 118, 42], gr = PAL.grasa[c.esp], fino = .05 + corteza * .035, bandas = c.k === 'colageno' ? [168, 104, 78] : null;
  // distancia hacia adentro, en cm
  const dentro = (u, v) => {
    const t = u / A, b = B * (1 - (e.cae || .05) * paso(.1, 1, t)), vv = v - (B - b) * .9, on = (vn(u * .55 + sem, v * .5) - .5) * (cil ? .5 : .34) * Math.min(1, B / 1.6) + (vn(u * 3 + sem, v * 3) - .5) * .09;
    if (cil) { const r = Math.hypot(u / A, vv / b); return (1 - r) * Math.min(A, b) + on; }
    const qx = Math.abs(u) - A + rad, qy = Math.abs(vv) - b + rad; return rad - Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - Math.min(Math.max(qx, qy), 0) + on - .05;
  };
  const im = g.createImageData(w, alt), D = im.data, k = 1 / (d * esc);
  const pinta = (i, r, gg, b, a) => { D[i] = r; D[i + 1] = gg; D[i + 2] = b; D[i + 3] = a; };
  for (let py = 0; py < alt; py++) for (let px = 0; px < w; px++) {
    const u = (px - cx * d) * k, v = (py - cy * d) * k, i = (py * w + px) * 4, dd = dentro(u, v);
    if (dd > 0) {
      const f = Math.min(1, dd / B), z = lut[Math.min(64, Math.round((1 - f) * 64))]; let r = z[0], gg = z[1], b = z[2];
      if (bandas) { r = r * .35 + bandas[0] * .65; gg = gg * .35 + bandas[1] * .65; b = b * .35 + bandas[2] * .65; }
      const t = u / A, base = fb(u * .8 + sem, v * .8); let luz = .86 + base * .3, grasa = 0;
      if (e.lam) { // láminas de pescado
        const q = u * 1.5 + Math.abs(v) * (.9 + .2 * B) + fb(u * .5, v * .5 + sem) * 1.1, s = Math.abs(q - Math.round(q)); grasa = (1 - paso(.03, e.lam === 1 ? .15 : .09, s)) * (e.lam === 1 ? .85 : .3); luz *= .9 + .2 * paso(0, .5, s);
        luz += (vn(u * 16 + v * 5, v * 3) - .5) * .1;
      } else if (e.mol) { const [q, id] = haz(u * 5.2 + fb(u * 2, v * 2) * 1.4, v * 5.2); luz *= .84 + .16 * paso(0, .45, q) + id * .2; grasa = id > .9 ? .42 : 0; }
      else if (e.fib) { const q = vn(u * 2.2 + sem, v * 11 + Math.sin(u * 1.3) * 2.5), q2 = vn(u * 5, v * 26); luz *= .88 + q * .17 + q2 * .09; }
      else { // haces cortados a través
        const m = 1 / (e.haz || .34), on = fb(u * .7, v * .7) * 1.6, [q, id] = haz(u * m * .8 + on, v * m * 1.15 + on * .6), bo = 1 - paso(.02, .2, q); luz *= .88 + id * .24; luz += (vn(u * 22, v * 22) - .5) * .16; grasa = bo * (.1 + e.v * .1);
      }
      if (e.v) { const q = 1 - Math.abs(2 * fb(u * 1.15 + sem * 3, v * 1.55 + 40) - 1), q2 = 1 - Math.abs(2 * fb(u * 2.6 + 17, v * 3 + sem) - 1); grasa = Math.max(grasa, paso(.992 - e.v * .045, .999, q) * .9, paso(.992 - e.v * .03, .999, q2) * .7); }
      for (const [x, m] of e.sep || []) { const q = Math.abs((t - x) * A - v * m - Math.sin(v * 1.2 + sem) * .28 - (vn(v * 2, sem) - .5) * .35), an = (.1 + .12 * vn(v * 1.5, u + sem)) * Math.min(1.25, B / 2 + .35); grasa = Math.max(grasa, 1 - paso(an * .55, an, q)); }
      if (e.ori && t < 0) grasa = Math.max(grasa, 1 - paso(e.ori * .75, e.ori, (t + 1) * A + (vn(v * 1.4, 3) - .5) * .5));
      if (e.capas) { const y = (v / B + (fb(u * .55, sem) - .5) * .38 + 1) / 2 * 5, q = y - Math.floor(y); grasa = Math.max(grasa, Math.floor(y) % 2 === 0 ? 1 - paso(.82, 1, q) : 1 - paso(0, .16, q)); }
      const top = v + B * (1 - (e.cae || .05) * paso(.1, 1, t)) * 1 - (B - B * (1 - (e.cae || .05) * paso(.1, 1, t))) * .9;
      if (e.cap) { const q = cil ? dd + (v > -B * .1 ? 9 : 0) : top, an = Math.min(e.cap, B * .42) * (.8 + .45 * vn(u * .7 + sem, 1)); grasa = Math.max(grasa, 1 - paso(an * .82, an, q)); }
      if (grasa > 0) { const t2 = Math.min(1, grasa) * .94, l = .93 + vn(u * 5, v * 5) * .1, do_ = 1 - paso(.1, .9, dd); r += (gr[0] * l - r) * t2; gg += (gr[1] * l - do_ * 26 - gg) * t2; b += (gr[2] * l - do_ * 58 - b) * t2; luz += (1 - luz) * t2 * .75; }
      if (humo) { const q = paso(.1, .26, dd) * (1 - paso(.4, .85, dd + (base - .5) * .5)) * (1 - Math.min(1, grasa)) * .62; r += (198 - r) * q; gg += (80 - gg) * q; b += (82 - b) * q; }
      for (const [x, y, ru, rv] of e.hue || []) { const q = Math.hypot((u - x * A) / Math.min(ru, A * .8), (v - y * L) / Math.min(rv, B * .75)) + (vn(u * 3, v * 3) - .5) * .1; if (q < 1) { const po = haz(u * 7, v * 7)[0], m = q > .72 ? 1 : 0, a = paso(1, .95, q); const l = m ? 1 : .62 + .4 * paso(0, .3, po); r += ((m ? 240 : 214) * l - r) * a; gg += ((m ? 226 : 160) * l - gg) * a; b += ((m ? 196 : 122) * l - b) * a; luz = 1; } }
      const brillo = paso(.7, .8, vn(u * 2.1 + 60, v * 5 + sem)) * paso(.5, .75, vn(u * 9, v * 14)) * (c.k === 'molida' ? .1 : .24); luz *= 1.07 - .13 * (v / B + 1) / 2; r = r * luz + 255 * brillo; gg = gg * luz + 235 * brillo; b = b * luz + 215 * brillo;
      // corteza o piel
      const an = fino * (.65 + vn(u * 2.4, v * 2.4 + 8) * .9) * Math.min(1, .5 + B * .4), pl = e.piel === 1 ? .15 : e.piel === 2 && top < B * .7 ? .3 : 0, bo = 1 - paso(Math.max(an, pl) * .55, Math.max(an, pl) * 1.35, dd);
      if (bo > 0) { const n = .72 + vn(u * 11, v * 11) * .6, q = pl ? pielC : e.lam && corteza < 2 ? [238, 176, 140] : cost; r += (q[0] * n - r) * bo; gg += (q[1] * n - gg) * bo; b += (q[2] * n - b) * bo; }
      const al = dd * esc * d * .8; pinta(i, r, gg, b, al >= 1 || dentro((px / d - 2 - cx) / esc, (py / d + 1.6 - cy) / esc) > 0 ? 255 : 255 * al);
    } else { // cara de arriba y costado, con la costra a la vista
      let t = 0; const n = 14; for (let q = 1; q <= n; q++) { const a = q / n; if (dentro((px / d - ex * a - cx) / esc, (py / d + ey * a - cy) / esc) > 0) { let lo = a - 1 / n, hi = a; for (let z = 0; z < 5; z++) { const m = (lo + hi) / 2; dentro((px / d - ex * m - cx) / esc, (py / d + ey * m - cy) / esc) > 0 ? hi = m : lo = m; } t = hi; break; } }
      if (t) {
        const su = u * 1.1 - v * .3, sv = t * 2.6 + v * .5, n1 = fb(su * 2.6 + sem, sv * 2.6), n2 = fb(su * 2.6 + sem + .12, sv * 2.6 - .16), rel = (n1 - n2) * 3.4, lado = paso(.5, 1.02, u / A), q = e.piel ? pielC : e.lam === 1 && corteza < 2 ? [240, 140, 96] : e.lam && corteza < 2 ? [244, 240, 230] : cost;
        let l = 1.18 + rel * (e.lam ? .3 : 1) + (n1 - .5) * .7 - lado * .42 - (v > 0 ? .1 : 0), r = q[0] * l, gg = q[1] * l, b = q[2] * l;
        if (e.cap && !e.piel) { const m = .42 * paso(.42, .62, n1); r += (214 - r) * m; gg += (150 - gg) * m; b += (84 - b) * m; }
        if (grill && !e.piel) { const m = 1 - paso(.12, .24, Math.abs(((u + t * 1.4) / 1.15 % 1 + 1) % 1 - .5)); r *= 1 - m * .55; gg *= 1 - m * .6; b *= 1 - m * .6; }
        if (humo) { const pi = h(Math.floor(su * 9), Math.floor(sv * 9)); if (pi > .82) { r *= .5; gg *= .5; b *= .5; } else if (pi < .06) { r += 60; gg += 45; b += 30; } }
        const bri = paso(.66, .8, n2) * .2; pinta(i, r + 255 * bri, gg + 220 * bri, b + 180 * bri, 255);
      }
    }
  }
  // sombra, imagen y sonda
  g.scale(d, d); g.save(); g.translate(cx + ex * .4, y0 + fh); g.scale(1, (mini ? 5 : 11) / (fw * .56)); const so = g.createRadialGradient(0, 0, fw * .3, 0, 0, fw * .56); so.addColorStop(0, 'rgba(0,0,0,.42)'); so.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = so; g.beginPath(); g.arc(0, 0, fw * .56, 0, 7); g.fill(); g.restore();
  const tmpc = document.createElement('canvas'); tmpc.width = w; tmpc.height = alt; tmpc.getContext('2d').putImageData(im, 0, 0); g.drawImage(tmpc, 0, 0, W, H);
  if (sonda) {
    const xb = Math.min(W - 40, x0 + fw + ex * .55); g.lineCap = 'round'; g.strokeStyle = 'rgba(10,18,22,.55)'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(xb, cy); g.stroke(); g.strokeStyle = '#F4F8F9'; g.lineWidth = 2.2; g.stroke();
    g.strokeStyle = '#90A2A9'; g.lineWidth = 4; g.beginPath(); g.moveTo(xb, cy); g.lineTo(xb + 9, cy); g.stroke(); g.fillStyle = '#23292C'; g.strokeStyle = '#5E6E75'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(xb + 8, cy - 7, 30, 14, 6); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,210,90,.35)'; g.beginPath(); g.arc(cx, cy, 11, 0, 7); g.fill(); g.fillStyle = '#FFD25A'; g.strokeStyle = '#13262C'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 5.5, 0, 7); g.fill(); g.stroke();
  }
  return { x0, y0, fh, cx, cy, hx: Math.min(W - 40, x0 + fw + ex * .55) + 23 };
}

// Miniatura del término. modo: normal, rebanar o deshebrar.
export function muestra(cv, c, T, modo) {
  if (modo === 'deshebrar') {
    const d = Math.min(2, globalThis.devicePixelRatio || 1), W = 72, H = 48; cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px'; const g = cv.getContext('2d'); g.scale(d, d); g.lineCap = 'round';
    const col = c.a === 'cerdo' ? ['#7E4630', '#B97C5C', '#D9A483', '#EBC5A6', '#C98E6C'] : ['#5E3021', '#8E5139', '#AC6A4C', '#C98A69', '#9C5A40'];
    for (let i = 0; i < 95; i++) { const a = h(i, 5) * 6.28, r = Math.sqrt(h(i, 9)) * .8, x = 36 + Math.cos(a) * r * 30, y = 28 + Math.sin(a) * r * 15 - (i / 95) * 6, an = (h(i, 12) - .5) * 2.4, l = 6 + h(i, 21) * 9; g.strokeStyle = i % 13 === 0 ? '#3A1B12' : col[Math.floor(h(i, 33) * 5)]; g.lineWidth = 1.6 + h(i, 41) * 2.4; g.beginPath(); g.moveTo(x - Math.cos(an) * l, y - Math.sin(an) * l * .6); g.quadraticCurveTo(x, y + (h(i, 55) - .5) * 9, x + Math.cos(an) * l, y + Math.sin(an) * l * .6); g.stroke(); }
    return;
  }
  const M = Array.from({ length: 20 }, (_, i) => T + Math.pow(i / 19, 3.2) * (c.k === 'pez' ? 14 : 24));
  rebanada(cv, { c: { ...c, geo: 0 }, L: c.k === 'colageno' ? 4.5 : 3, M, corteza: c.k === 'pez' ? 1 : 4, humo: c.k === 'colageno', W: 60, H: 42, esc: c.k === 'colageno' ? 6 : 9, mini: true });
}
