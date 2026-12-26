// Conducción de calor 1D (placa o cilindro) con convección, radiación, evaporación y condensación.
// Sirve para estimar tiempos y comparar métodos. En la cocina manda la sonda.
const psat = t => Math.pow(10, 8.07131 - 1730.63 / (233.426 + t)) * 133.322; // Pa
const P = 101325, K = .5, RC = 1060 * 3500, LV = 2.26e6, N = 20;

function superficie(Tn, dx, f, mojado) {
  const g = K / (dx / 2), hc = f.aire ? 13 : f.fan === 2 ? 34 : 22, pv = f.bolsa ? null : f.aire ? 1500 : f.h ? f.h / 100 * Math.min(P, psat(Math.min(f.t, 100))) : f.fd === 100 ? 2500 : 9000;
  const q = Ts => {
    if (f.bolsa) return [180 * (f.t - Ts), 0];
    const Tk = (f.t + Ts) / 2 + 273, rad = .9 * 5.67e-8 * 4 * Tk ** 3;
    const d = pv - psat(Math.min(Ts, 130)), hm = hc / 1000; // Lewis
    let m = hm * .018 / (8.314 * Tk) * d; if (m < 0) m *= mojado;
    return [(hc + rad) * (f.t - Ts) + m * LV, m];
  };
  let a = 0, b = 300;
  for (let i = 0; i < 22; i++) { const c = (a + b) / 2; q(c)[0] > g * (c - Tn) ? a = c : b = c; }
  const Ts = (a + b) / 2; return [Ts, g * (Ts - Tn), q(Ts)[1]];
}

// L en metros. geo: 0 placa, 1 cilindro, intermedios para cortes chicos. fases: [{t,h,fd,fan,bolsa,aire, nucleo|min|dosis}]
export function cocer({ L, geo = 0, T0 = 5, fases, tope = 40 * 3600 }) {
  const R = L / 2, dx = R / N, T = Array(N).fill(T0), M = Array(N).fill(T0), A = [], Vv = [];
  for (let i = 0; i <= N; i++) A.push(Math.pow(i * dx / R, geo));
  for (let i = 0; i < N; i++) Vv.push(R * (Math.pow((i + 1) / N, geo + 1) - Math.pow(i / N, geo + 1)) / (geo + 1));
  const alfa = K / RC, dt = Math.min(.42 * dx * dx / alfa, 12);
  let seg = 0, agua = 0, cond = 0, dorado = 0, dosis = 0, Ts = T0; const out = [], curva = [];
  for (const f of fases) {
    const t0 = seg; let nMax = 0;
    while (seg - t0 < tope) {
      const nuc = T[0]; nMax = Math.max(nMax, nuc);
      if (f.min !== undefined && seg - t0 >= f.min * 60) break;
      if (f.min === undefined && nuc >= (f.nucleo ?? -1) && dosis >= (f.dosis ?? 0)) break;
      const moj = Math.max(.008, 1 / (1 + Math.pow(agua / .9, 1.6))), [ts, qs, m] = superficie(T[N - 1], dx, f, moj); Ts = ts;
      if (m < 0) agua -= m * dt; else cond += m * dt;
      if (Ts > 105) dorado += Math.pow(2, (Ts - 150) / 13) * dt / 60;
      dosis += Math.pow(2, (nuc - 90) / 6) * dt / 3600;
      const q = [0]; for (let i = 1; i < N; i++) q.push(A[i] * K * (T[i] - T[i - 1]) / dx); q.push(A[N] * qs);
      for (let i = 0; i < N; i++) T[i] += dt * (q[i + 1] - q[i]) / (RC * Vv[i]);
      for (let i = 0; i < N; i++) if (T[i] > M[i]) M[i] = T[i];
      seg += dt; if (curva.length < 1 || seg - curva[curva.length - 1][0] > 60) curva.push([seg, nuc]);
    }
    out.push({ min: (seg - t0) / 60, nucleo: T[0], nMax, sup: Ts });
  }
  return { min: seg / 60, T: [...T], M, V: Vv.map(v => v / Vv.reduce((a, b) => a + b)), Ts, agua: agua * (geo + 1) / (1060 * R), dorado, dosis, fases: out, curva, pico: out[out.length - 1].nMax };
}

// Busca el valor libre x (núcleo al sacar) para que el pico tras el reposo sea el objetivo.
export function resolver(cfg, hacer, objetivo) {
  let a = Math.max(20, objetivo - 32), b = objetivo + 1, r;
  for (let i = 0; i < 8; i++) { const x = (a + b) / 2; r = cocer({ ...cfg, fases: hacer(x) }); r.x = x; r.pico > objetivo ? b = x : a = x; }
  return r;
}

// Pieza con memoria para el simulador: avanza poco a poco con la cámara del momento.
export function pieza({ L, geo = 0, T0 = 5 }) {
  const R = L / 2, dx = R / N, T = Array(N).fill(T0), A = [], Vv = []; let agua = 0, ts = T0;
  for (let i = 0; i <= N; i++) A.push(Math.pow(i * dx / R, geo)); for (let i = 0; i < N; i++) Vv.push(R * (Math.pow((i + 1) / N, geo + 1) - Math.pow(i / N, geo + 1)) / (geo + 1));
  const max = Math.min(.42 * dx * dx / (K / RC), 12);
  return {
    get centro() { return T[0]; }, get sup() { return ts; }, T,
    paso(f, seg) {
      const n = Math.ceil(seg / max), dt = seg / n;
      for (let k = 0; k < n; k++) {
        const moj = Math.max(.008, 1 / (1 + Math.pow(agua / .9, 1.6))), [a, qs, m] = superficie(T[N - 1], dx, f, moj); ts = a; if (m < 0) agua -= m * dt;
        const q = [0]; for (let i = 1; i < N; i++) q.push(A[i] * K * (T[i] - T[i - 1]) / dx); q.push(A[N] * qs); for (let i = 0; i < N; i++) T[i] += dt * (q[i + 1] - q[i]) / (RC * Vv[i]);
      }
    }
  };
}
