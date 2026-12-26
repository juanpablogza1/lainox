import test from 'node:test';
import assert from 'node:assert/strict';
import { Motor } from '../js/motor.js';
import { aFases } from '../js/simulador.js';
import { RECETAS } from '../js/recetas.js';
import { CORTE } from '../js/carnes.js';
const F = (o) => ({ m: 'c', t: 200, h: 0, fd: 0, v: 2, min: null, n: null, ...o });
const corre = (M, s, f = () => { }) => { for (let i = 0; i < s; i += 5) { M.tick(5); for (const e of M.ev.splice(0)) f(e); } };

test('un programa precalienta, espera la carne, cambia de fase y termina', () => {
  const M = new Motor(), v = []; M.iniciar('prog', { nombre: 'P', fases: [F({ t: 120, min: 10 }), F({ t: 200, min: 5, aviso: 'Voltea' })], pre: true });
  corre(M, 7200, e => { v.push(e.k); if (['meter', 'aviso'].includes(e.k)) { assert.ok(['meter', 'pausa'].includes(M.run.estado)); M.seguir(); } });
  assert.deepEqual(v, ['meter', 'aviso', 'fin']); assert.equal(M.run.estado, 'fin');
});
test('la sonda termina la fase y el tiempo infinito no', () => {
  const M = new Motor(); M.poner({ L: 3, geo: CORTE.ribeye.geo }); M.iniciar('man', { fases: [F({ n: 54 })] }); const c = []; corre(M, 7200, e => c.push(M.centro)); assert.equal(c.length, 1); assert.ok(c[0] >= 54 && c[0] < 55);
  const N = new Motor(); N.iniciar('man', { fases: [F({})] }); corre(N, 36000); assert.equal(N.run.estado, 'coc');
});
test('abrir la puerta detiene el reloj y enfría', () => {
  const M = new Motor(); M.iniciar('man', { fases: [F({ min: 60 })] }); corre(M, 900); const s = M.run.seg, t = M.T; M.puerta = true; corre(M, 120); assert.equal(M.run.seg, s); assert.ok(M.T < t);
});
test('multinivel, JIT, lavado e inicio diferido avisan', () => {
  const M = new Motor(), v = []; M.iniciar('ml', { cfg: F({}), niveles: [{ nombre: 'a', min: 5, n: null, estado: 'coc' }, null, { nombre: 'b', min: 9, n: null, estado: 'espera', entra: 3 }] });
  corre(M, 1200, e => { v.push(e.k + e.i); if (e.k === 'entra') { const n = M.run.niveles[e.i]; n.estado = 'coc'; n.rest = n.min * 60; } }); assert.deepEqual(v, ['entra2', 'nivel0', 'nivel2']);
  const W = new Motor(); let l = 0; W.iniciar('lav', { nombre: 'x', min: 10, gasto: 8 }); corre(W, 700, e => l += e.k === 'lavado'); assert.equal(l, 1); assert.ok(Math.abs(W.det - 62) < .2);
  const D = new Motor(); let d = 0; D.dif = { ts: D.reloj + 6e5, id: 'z' }; corre(D, 700, e => d += e.k === 'dif'); assert.equal(d, 1);
});
test('todas las recetas se pueden cargar en el simulador', () => {
  for (const r of RECETAS) { const f = aFases(r.fases); assert.ok(f.length, r.id); for (const x of f) { assert.ok('cvx'.includes(x.m)); assert.ok(x.t >= 30 && x.t <= (x.m === 'v' ? 130 : 300)); assert.ok(x.n || x.min, r.id); } }
});
