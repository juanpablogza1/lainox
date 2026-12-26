// Motor del simulador: cámara, carne, reloj, programas, multinivel y lavado. Sin DOM, para poder probarlo.
import { pieza } from './termo.js';
const AMB = 25;
export class Motor {
  constructor() { Object.assign(this, { T: AMB, hum: 40, puerta: false, comida: null, run: null, log: [], ev: [], kwh: 0, agua: 0, det: 70, cal: 80, reloj: Date.now(), dif: null, frio: false, blando: 100 }); }
  poner(c) { this.comida = c ? { ...c, p: pieza({ L: c.L / 100, geo: c.geo }) } : null; }
  get centro() { return this.comida ? this.comida.p.centro : null; }
  get fase() { const r = this.run; return r && r.fases ? r.fases[r.i] : null; }
  get meta() { // temperatura que persigue la cámara
    const r = this.run; if (!r || r.estado === 'fin') return null; if (r.tipo === 'lav') return 65; if (r.estado === 'mant') return r.mant.t;
    const f = r.tipo === 'ml' ? r.cfg : this.fase; if (r.estado === 'pre' || r.estado === 'meter') return Math.min(300, r.tpre || f.t * 1.2);
    return f.dt && this.centro !== null ? Math.min(300, Math.max(30, this.centro + f.dt)) : f.t;
  }
  iniciar(tipo, o) {
    this.frio = false; this.log = []; const pre = o.pre && tipo !== 'lav';
    this.run = { tipo, i: 0, seg: 0, total: 0, estado: pre ? 'pre' : 'coc', ...o };
    if (tipo === 'ml') this.run.niveles.forEach(n => n && this.prep(n));
  }
  prep(n) { n.rest = (n.min || 0) * 60; n.estado = n.estado || 'coc'; }
  parar() { this.run = null; }
  seguir() { const r = this.run; if (r && ['meter', 'pausa'].includes(r.estado)) { r.estado = 'coc'; r.seg = 0; } }
  saltar() { const r = this.run; if (r && r.fases && r.estado === 'coc') this.sig(); }
  sig() {
    const r = this.run, f = this.fase;
    if (r.i < r.fases.length - 1) { r.i++; r.seg = 0; const g = this.fase; if (g.aviso) { r.estado = 'pausa'; this.ev.push({ k: 'aviso', t: g.aviso }); } else this.ev.push({ k: 'fase', i: r.i }); }
    else if (r.mant) { r.estado = 'mant'; r.seg = 0; this.ev.push({ k: 'mant' }); } else { r.estado = 'fin'; this.ev.push({ k: 'fin', t: r.nombre }); }
  }
  tick(seg) { while (seg > .01) { const d = Math.min(5, seg); this.paso(d); seg -= d; } }
  paso(d) {
    this.reloj += d * 1000; const r = this.run, meta = this.meta;
    if (this.dif && this.reloj >= this.dif.ts) { const x = this.dif; this.dif = null; this.ev.push({ k: 'dif', p: x }); }
    const f = r ? r.tipo === 'ml' ? r.cfg : r.tipo === 'lav' ? { m: 'v', v: 2 } : r.estado === 'mant' ? { m: 'x', h: r.mant.h, v: 'i' } : this.fase : null;
    if (this.puerta) { this.T += (AMB - this.T) * (1 - Math.exp(-d / (this.frio ? 60 : 110))); this.hum += (40 - this.hum) * .1; }
    else if (this.frio) { this.T += (AMB - this.T) * (1 - Math.exp(-d / 170)); if (this.T < 50) { this.frio = false; this.ev.push({ k: 'frio' }); } }
    else if (meta !== null && this.T < meta) { const v = .75 * (1 - this.T / 430) * (f.v === 2 ? 1 : .6); this.T = Math.min(meta, this.T + v * d); this.kwh += 8.2 * (f.v === 2 ? 1 : .6) * d / 3600; }
    else { this.T = Math.max(meta ?? AMB, this.T + (AMB - this.T) * d / 1500); if (meta !== null) this.kwh += .012 * (this.T - AMB) * d / 3600; }
    const hm = !f || !r || r.estado === 'pre' ? 8 : f.m === 'v' ? 100 : f.m === 'c' ? 4 + 40 * (1 - (f.fd ?? 0) / 100) : f.h; if (!this.puerta) { this.hum += (hm - this.hum) * (1 - Math.exp(-d / 45)); if (r && hm > 20) this.agua += .0025 * hm / 100 * d; }
    const dentro = this.comida && (!r || r.estado !== 'pre') && !(r && (r.estado === 'meter' || r.estado === 'pausa'));
    if (dentro) { const viva = r && !this.puerta && r.estado !== 'fin'; this.comida.p.paso(viva ? { t: this.T, h: f.m === 'c' ? 0 : this.hum, fd: f.fd ?? 0, fan: f.v === 2 ? 2 : 1, bolsa: f.bolsa } : { t: this.puerta || !r ? 26 : this.T, aire: 1 }, d); }
    if (!r || r.estado === 'fin') return;
    if (r.estado !== 'meter' && r.estado !== 'pausa') r.total += d;
    if (Math.floor(r.total / 60) !== Math.floor((r.total - d) / 60) || !this.log.length) { this.log.push([r.total / 60, this.T, this.centro, this.hum]); if (this.log.length > 1600) this.log = this.log.filter((_, i) => i % 2); }
    if (this.puerta) return;
    if (r.estado === 'pre') { if (this.T >= this.meta - 1) { r.estado = 'meter'; this.ev.push({ k: 'meter' }); } return; }
    if (r.estado === 'coc' || r.estado === 'mant') r.seg += d;
    if (r.tipo === 'lav') { this.det = Math.max(0, this.det - r.gasto * d / (r.min * 60)); if (r.seg >= r.min * 60) { r.estado = 'fin'; this.ev.push({ k: 'lavado', t: r.nombre }); } return; }
    if (r.tipo === 'ml') {
      if (r.estado !== 'coc') return;
      r.niveles.forEach((n, i) => {
        if (!n) return;
        if (n.estado === 'espera' && r.seg >= n.entra * 60) { n.estado = 'entra'; this.ev.push({ k: 'entra', i }); }
        if (n.estado === 'coc') { n.rest -= d; const ok = n.n ? this.centro !== null && this.centro >= n.n : n.rest <= 0; if (ok) { n.estado = 'listo'; n.rest = 0; this.ev.push({ k: 'nivel', i }); } }
      }); return;
    }
    if (r.estado !== 'coc') return; const g = this.fase;
    if (g.n ? this.centro !== null && this.centro >= g.n : g.min !== null && g.min !== undefined && r.seg >= g.min * 60) this.sig();
  }
}
