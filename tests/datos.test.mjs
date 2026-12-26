import test from 'node:test';
import assert from 'node:assert/strict';
import { FUNCIONES, GRUPOS } from '../js/funciones.js';
import { RECETAS, RUTA } from '../js/recetas.js';
import { CORTES, terminos, opciones, pasos, USDA } from '../js/carnes.js';
import { DIB } from '../js/dibujos.js';
import { I, deTexto } from '../js/iconos.js';
import { tmp, tx, unidad } from '../js/panel.js';
import { rocio, modoDe, grafica } from '../js/clima.js';
const ids = new Set(FUNCIONES.map(f => f.id));

test('las fases respetan los rangos del horno', () => {
  for (const r of RECETAS) for (const f of r.fases) {
    const [a, b] = f.m === 'v' ? [30, 130] : [30, 300];
    assert.ok(f.t >= a && f.t <= b, `${r.id}/${f.l}: ${f.t}`);
    assert.ok(f.n || f.min, `${r.id}/${f.l} sin final`); assert.ok(f.est > 0);
    if (f.min) assert.equal(f.min, f.est, `${r.id}/${f.l}`);
    if (f.m === 'h') assert.ok(f.t >= 60, `${r.id}: mantenimiento bajo 60 °C`);
    if (f.m === 'x') assert.ok(f.h > 0 && f.h <= 100);
    if (f.n && !f.dt) assert.ok(f.n < f.t, `${r.id}/${f.l}: núcleo mayor que la cámara`);
    if (f.dt) assert.ok(r.fun.includes('deltat'));
    if (f.n) assert.ok(r.fun.includes('sonda'), `${r.id} usa sonda`);
    if (f.humo) assert.ok(r.sinhumo, `${r.id} sin alternativa de humo`);
  }
});
test('las funciones declaradas coinciden con las fases', () => {
  const m = { c: 'conveccion', v: 'vapor', x: 'mixto', h: 'mantenimiento' };
  for (const r of RECETAS) {
    for (const i of r.fun) assert.ok(ids.has(i), i);
    for (const f of r.fases) assert.ok(r.fun.includes(m[f.m]), `${r.id}: falta ${m[f.m]}`);
    if (r.fases.length > 1 && r.id !== 'cena') assert.ok(r.fun.includes('programacion'), r.id);
    if (r.fases.some(f => f.fd === 100)) assert.ok(r.fun.includes('fastdry'), r.id);
  }
});
test('la ruta cubre todas las funciones salvo las opcionales', () => {
  const c = new Set(RUTA.flatMap(([k, id]) => k === 'f' ? [id] : RECETAS.find(r => r.id === id).fun));
  assert.deepEqual(FUNCIONES.filter(f => !f.caldera && !c.has(f.id)).map(f => f.id), []);
  for (const f of FUNCIONES) assert.ok(GRUPOS.some(g => g[0] === f.g));
});
test('ninguna receta lleva alcohol ni rebasa 4 kg por pieza', () => {
  for (const r of RECETAS) for (const [q, u, n] of r.ing) { assert.doesNotMatch(n, /vino|cerveza|tequila|brandy|\bron\b/i); if (u === 'kg') assert.ok(q <= 4, r.id); }
});
test('punto de rocío y modo', () => {
  assert.ok(Math.abs(rocio(150, 100) - 100) < .5); assert.ok(Math.abs(rocio(180, 50) - 81.5) < 1.5); assert.equal(rocio(200, 0), null);
  assert.equal(modoDe(100, 100), 'v'); assert.equal(modoDe(180, 100), 'x'); assert.equal(modoDe(220, 0), 'c');
  for (const r of RECETAS) assert.doesNotMatch(grafica(r) + grafica(r, true), /NaN|undefined/);
});

test('cada corte da programas válidos en todo su rango de grosor', () => {
  for (const c of CORTES) {
    assert.ok(DIB[c.id], `falta dibujo ${c.id}`);
    for (const L of new Set([c.L[1], c.L[0], (c.L[0] + c.L[2]) / 2, c.L[2]])) for (const t of terminos(c)) {
      const o = opciones(c, L, t[0]); assert.ok(o.length >= 2, `${c.id} ${L}`);
      for (const x of o) {
        const id = `${c.id} ${L} cm ${t[0]} ${x.id}`;
        for (const f of x.fases) {
          assert.ok(f.est > 0 && Number.isFinite(f.est), id);
          if (f.ext) continue;
          assert.ok(f.F >= 86 && f.F <= (f.m === 'v' ? 266 : 572), id); assert.ok([1, 2, 'i'].includes(f.v), id);
          assert.ok(f.n === undefined || f.n < f.t, `${id}: núcleo sobre cámara`);
          if (f.m === 'h') assert.ok(f.t >= 60, id);
        }
        if (['ave', 'molida'].includes(c.k)) assert.ok(x.pico >= USDA(c), `${id}: ${x.pico}`);
        for (const v of Object.values(x.med)) assert.ok(v >= 1 && v <= 5, id);
        for (const [i, , b, tt] of pasos(c, L, x, 1, tmp)) { assert.ok(I[i], `${id}: icono ${i}`); assert.doesNotMatch(b + tt, /undefined|NaN|object/, id); }
      }
    }
  }
});
test('más grosor nunca tarda menos con el mismo método', () => {
  const c = CORTES.find(c => c.id === 'ribeye'), m = L => opciones(c, L, 'mrojo').find(x => x.id === 'inversa').total;
  assert.ok(m(3) <= m(4) && m(4) <= m(5) && m(5) <= m(6));
});
test('unidades', () => {
  unidad('F'); assert.equal(tmp(100), '212\u00a0°F'); assert.equal(tx('hasta 63 °C'), 'hasta 145\u00a0°F'); assert.equal(tx('Fase 2 a 240 °C'), 'Fase 2 a 465\u00a0°F'); assert.equal(tx('baja 20 d°C'), 'baja 36\u00a0°F');
  unidad('C'); assert.equal(tx('420 °F'), '216\u00a0°C'); assert.equal(tx('baja 20 d°C'), 'baja 20 °C'); unidad('F');
  for (const r of RECETAS) for (const p of r.pasos) assert.ok(I[deTexto(p)[0]]);
});

test('cada corte acepta piezas grandes sin pasar el máximo del horno', () => {
  for (const c of CORTES) assert.ok(c.kg[0] < c.kg[1] && c.kg[1] <= 24, c.id);
  const b = CORTES.find(c => c.id === 'brisket'); assert.ok(b.kg[1] >= 10 && b.L[2] >= 12);
});
