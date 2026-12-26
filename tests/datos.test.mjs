import test from 'node:test';
import assert from 'node:assert/strict';
import { FUNCIONES, GRUPOS } from '../js/funciones.js';
import { RECETAS, RUTA } from '../js/recetas.js';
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
