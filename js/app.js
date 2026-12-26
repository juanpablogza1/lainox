import { FUNCIONES, GRUPOS } from './funciones.js';
import { RECETAS, RUTA, NUCLEO, ARRANQUE } from './recetas.js';
import { T0, T1, rocio, modoDe, regimen, grafica, dur } from './clima.js';
import { ico, deTexto } from './iconos.js';
import { dib } from './dibujos.js';
import { rebanada, muestra } from './rebanada.js';
import { ANIMALES, CORTES, CORTE, terminos, opciones, pasos, normalT, USDA, f2c } from './carnes.js';
import { panel, ajustes, LECCIONES, ZONAS, tmp, tx, unidad } from './panel.js';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const V = $('#vista'), NB = '\u00a0';
const MODO = { c: 'Convección', v: 'Vapor', x: 'Combi', h: 'Mantener' }, MI = { c: 'coil', v: 'cloud', x: 'combi', h: 'moon', s: 'crosshair' };
const F = Object.fromEntries(FUNCIONES.map(f => [f.id, f])), R = Object.fromEntries(RECETAS.map(r => [r.id, r]));
const FI = { conveccion: 'coil', vapor: 'cloud', mixto: 'combi', autoclima: 'gauge', fastdry: 'wind', ventilador: 'fan', humidificador: 'drop', precal: 'thermometer-hot', vaporfino: 'cloud-fog', sonda: 'crosshair', deltat: 'chart-line-up', mantenimiento: 'moon', nocturna: 'moon-stars', multinivel: 'stack', jit: 'timer', regenerar: 'arrows-clockwise', ics: 'star', programacion: 'list-checks', nube: 'cloud-arrow-down', smokegrill: 'cloud-fog', lavado: 'shower' };
const RI = { huevos: 'egg', papas: 'carrot', pollo: 'bird', cena: 'stack', salmon: 'fish', arrachera: 'd:arrachera', ribroast: 'd:ribroast', pan: 'bread', flan: 'cake', costillas: 'd:costillas', panceta: 'd:panceta', cabrito: 'd:rack', cochinita: 'd:espaldilla', brisket: 'd:brisket', regenera: 'arrows-clockwise' };
const RC = { 'Res': 'res', 'Cerdo': 'cerdo', 'Aves': 'pollo', 'Cabrito': 'cordero', 'Pescado': 'pescado', 'Panadería': 'pan', 'Postres': 'pan', 'Guarniciones': 'verde', 'Menús': 'verde', 'Básicos': 'azul' };
const CI = { 'Res': 'cow', 'Cerdo': 'pig', 'Aves': 'bird', 'Cabrito': 'sheep', 'Pescado': 'fish', 'Panadería': 'bread', 'Postres': 'cake', 'Guarniciones': 'carrot', 'Menús': 'stack', 'Básicos': 'egg' };
const MODELOS = {
  coen026: ['COEN026, 6 niveles GN 2/3', 6, '2/3', 2.6, 15.6], coen061: ['COEN061, 6 niveles GN 1/1', 6, '1/1', 4, 24],
  coen101: ['COEN101, 10 niveles GN 1/1', 10, '1/1', 4, 40], otro: ['Otro o no sé', 6, '1/1', 4, 24]
};

/* Estado guardado en este dispositivo */
const LL = 'horno-naboo';
let S = { hechas: {}, fun: {}, notas: {}, carne: {}, animal: 'res', cfg: { modelo: 'otro', humo: false, caldera: false, u: 'F', txt: 100 }, x: { t: 110, h: 85 } };
try { const g = JSON.parse(localStorage.getItem(LL)); if (g) S = { ...S, ...g, cfg: { ...S.cfg, ...g.cfg } }; } catch { }
const guardar = () => { try { localStorage.setItem(LL, JSON.stringify(S)); } catch { } };
unidad(S.cfg.u);
const TX = [85, 100, 115, 130, 150], letra = () => { document.documentElement.classList.toggle('grande', S.cfg.txt >= 130); document.documentElement.style.fontSize = 16 * (S.cfg.txt || 100) / 100 + 'px'; };
letra();

const activa = f => (!f.humo || S.cfg.humo) && (!f.caldera || S.cfg.caldera);
const misFun = () => FUNCIONES.filter(activa);
const usada = id => !!S.fun[id] || RECETAS.some(r => S.hechas[r.id] && r.fun.includes(id)) || Object.values(S.hechas).some(h => h && h.fun && h.fun.includes(id));
const siguiente = () => RUTA.find(([k, id]) => k === 'r' ? !S.hechas[id] : !usada(id));

let av;
function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(av); av = setTimeout(() => a.classList.remove('on'), 3200); }
const num = n => n >= 100 ? Math.round(n).toLocaleString('es-MX') : String(Math.round(n * 100) / 100);
const total = r => r.fases.reduce((a, f) => a + f.est, 0) + (r.fuera?.est || 0);
const clamp = v => Math.min(1, Math.max(0, v)), px = t => ((t - T0) / (T1 - T0) * 100).toFixed(1), py = h => 100 - h;

/* Piezas comunes */
const linea = (i, c, t, b = '') => `<li class="k-${c}"><span class="ic">${ico(i)}</span><span>${b ? `<b>${b}</b>` : ''}${t}</span></li>`;
const lin = t => { const [i, c] = deTexto(t); return linea(i, c, tx(t)); };
const h2 = (i, t, c = 'reposo') => `<h2 class="k-${c}"><span class="ic">${ico(i)}</span>${t}</h2>`;
const caja = (i, c, t) => `<p class="caja k-${c}"><span class="ic">${ico(i)}</span><span>${t}</span></p>`;
const arte = r => { const a = RI[r.id]; return a.startsWith('d:') ? dib(a.slice(2)) : ico(a); };
const dato = (i, d, t) => `<div><span class="ic">${ico(i)}</span><span><b>${d}</b><small>${t}</small></span></div>`;
const medida = (n, i, t) => `<span class="med" role="img" aria-label="${t}: ${n} de 5">${ico(i)}<span class="bar" style="--n:${n}"></span></span>`;
const fila = r => `<a class="rec a-${RC[r.cat]}" href="#/recetas/${r.id}"><span class="arte">${arte(r)}</span><span class="rt"><b>${tx(r.n)}</b><small>${tx(r.r)}</small><span class="rd">${ico('timer')}${dur(total(r))}<span class="ms">${[...new Set(r.fases.map(f => f.m))].map(m => `<i class="m-${m}">${ico(MI[m])}</i>`).join('')}</span></span></span>${S.hechas[r.id] ? `<span class="hecho">${ico('check-circle')}</span>` : ''}</a>`;
const chipF = id => `<a class="chip m-${F[id].c}${usada(id) ? ' ok' : ''}" href="#/funciones/${id}">${ico(FI[id])}${F[id].n}</a>`;

/* Programa: pestañas de fases más la réplica del panel */
function programa(el, fases) {
  let k = 0;
  const pinta = () => {
    const f = fases[k];
    el.innerHTML = `<div class="tabs" role="tablist">${fases.map((x, i) => `<button role="tab" aria-selected="${i === k}" class="m-${x.ext ? 'e' : x.m}" data-i="${i}"><span class="ic">${ico(x.ext ? x.hielo ? 'snowflake' : 'hourglass-medium' : MI[x.m])}</span><b>${x.l}</b><small>${x.n ? tmp(x.n, 1) : dur(x.est)}</small></button>`).join('')}</div>
    ${f.ext ? `<div class="fuera k-${f.hielo ? 'frio' : 'reposo'}"><span class="ic">${ico(f.hielo ? 'snowflake' : 'hourglass-medium')}</span><b>${dur(f.est)}</b><span>${f.l}. La carne va fuera del horno.</span></div>`
        : `<div class="pp">${panel(f, { num: true })}<div>${ajustes(f)}<p class="nota">${f.n ? `Tarda unos ${dur(f.est)}. Manda la sonda.` : f.bolsa ? 'La carne va dentro de la bolsa.' : 'Ajusta en este orden, del 1 al 5.'}</p></div></div>`}`;
    $$('.tabs button', el).forEach(b => b.onclick = () => { k = +b.dataset.i; pinta(); $$('.tabs button', el)[k].focus({ preventScroll: true }); });
  };
  pinta();
}

/* Planificador hacia atrás */
function plan(el, { fases, prep, antes, nombre = f => f.l }) {
  const flex = fases.find(f => f.flex), d = new Date(); d.setDate(d.getDate() + 1); d.setHours(15, 0, 0, 0);
  const iso = x => new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  el.innerHTML = `<label class="campo">Quiero servir el<input type="datetime-local" class="ph" value="${iso(d)}"></label>${flex ? `<label class="campo"><span>Espera caliente: <output class="po"></output></span><input type="range" class="px" min="${flex.flex[0]}" max="${flex.flex[1]}" step="30" value="${flex.est}"></label>` : ''}<ol class="plan"></ol>`;
  const pinta = () => {
    const fin = new Date($('.ph', el).value), o = $('.plan', el); if (isNaN(fin)) { o.innerHTML = '<li>Elige fecha y hora para calcular el plan.</li>'; return; }
    if (flex) $('.po', el).textContent = dur(+$('.px', el).value);
    const pre = !fases[0].t || fases[0].t >= 60 ? 15 : 0;
    const ev = [['knife', 'Prepara', prep], ...(pre ? [['coil', 'Precalienta', pre]] : []), ...fases.map(f => [f.ext ? 'hourglass-medium' : MI[f.m], nombre(f), f.flex ? +$('.px', el).value : f.est])];
    let t = fin - ev.reduce((a, e) => a + e[2], 0) * 6e4; const tarde = t < Date.now(), fh = x => new Date(x).toLocaleString('es-MX', { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    o.innerHTML = (antes ? `<li>${ico('moon-stars')}<time>Un día antes</time><span>${antes}</span></li>` : '') + ev.map(([i, n, m]) => { const h = `<li>${ico(i)}<time>${fh(t)}</time><span>${n}</span></li>`; t += m * 6e4; return h; }).join('') + `<li class="fin">${ico('fork-knife')}<time>${fh(t)}</time><span>Sirve</span></li>` + (tarde ? `<li class="tarde">${ico('warning')}<span>Ya no alcanza el tiempo. Elige una hora más tarde.</span></li>` : '');
  };
  $$('input', el).forEach(i => i.oninput = pinta); pinta();
}

/* Navegación */
const TABS = [['carnes', 'Carnes', 'steak'], ['pantalla', 'Mi pantalla', 'device-mobile'], ['recetas', 'Recetas', 'cooking-pot'], ['aprender', 'Aprender', 'map-trifold'], ['ajustes', 'Ajustes', 'gear']];
$('#nav').innerHTML = TABS.map(([k, n, i]) => `<a href="#/${k}" data-k="${k}">${ico(i)}<span>${n}</span></a>`).join('');
const pos = {}; let ruta = '';
function ir() {
  if (ruta) pos[ruta] = scrollY;
  const antes = ruta; ruta = location.hash.replace(/^#\//, '') || 'carnes';
  let [k, id] = ruta.split('/'); if (k === 'carne') k = 'carnes';
  if (k === 'guia') { k = 'aprender'; id = 'tablas'; }
  const tab = k === 'funciones' ? 'aprender' : TABS.some(t => t[0] === k) ? k : 'carnes';
  $$('#nav a').forEach(a => a.dataset.k === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  bloqueo(false); V.className = 'v-' + tab;
  if (k === 'recetas' && R[id]) vReceta(R[id]);
  else if (k === 'funciones' && F[id]) vFuncion(F[id]);
  else if (k === 'carnes' && CORTE[id]) vCorte(CORTE[id]);
  else ({ carnes: vCarnes, pantalla: vPantalla, recetas: vRecetas, aprender: () => vAprender(id), ajustes: vAjustes })[tab]();
  document.title = ($('h1', V)?.textContent || 'Horno') + ' | Horno';
  scrollTo(0, id && k !== 'aprender' ? 0 : pos[ruta] || 0);
  if (antes) V.focus({ preventScroll: true });
}
addEventListener('hashchange', ir);

/* 1. Carnes */
function vCarnes() {
  V.innerHTML = `<h1>¿Qué carne tienes?</h1>
  <div class="animales" role="group" aria-label="Tipo de carne">${ANIMALES.map(([k, n, i]) => `<button class="a-${k}" data-a="${k}" aria-pressed="${S.animal === k}">${ico(i)}<span>${n}</span></button>`).join('')}</div>
  <div id="cortes"></div>`;
  const pinta = () => {
    const enteros = { pollo: ['pollo'], cordero: ['cabrito'] }[S.animal] || [];
    $('#cortes').innerHTML = `<div class="cortes a-${S.animal}">${CORTES.filter(c => c.a === S.animal).map(c => `<a href="#/carnes/${c.id}">${dib(c.id)}<b>${c.n}</b><small>${c.r}</small></a>`).join('')}
      ${enteros.map(i => `<a href="#/recetas/${i}">${i === 'pollo' ? `<span class="dib gi">${ico('bird')}</span>` : dib('rack')}<b>${i === 'pollo' ? 'Pollo entero' : 'Cabrito'}</b><small>Receta completa</small></a>`).join('')}</div>`;
  };
  $$('.animales button').forEach(b => b.onclick = () => { S.animal = b.dataset.a; guardar(); $$('.animales button').forEach(x => x.setAttribute('aria-pressed', x === b)); pinta(); });
  pinta();
}

const mm = id => `<span class="mm"><button type="button" data-p="${id}" data-d="-1" aria-label="Bajar">${ico('minus')}</button><button type="button" data-p="${id}" data-d="1" aria-label="Subir">${ico('plus')}</button></span>`;
function vCorte(c) {
  const e = { L: c.L[0], t: normalT(c), kg: c.kg[0], m: null, ...S.carne[c.id] };
  const ts = terminos(c); if (!ts.some(t => t[0] === e.t)) e.t = normalT(c);
  S.animal = c.a; e.L = Math.min(c.L[2], Math.max(c.L[1], e.L)); e.kg = Math.min(c.kg[1], Math.max(.25, e.kg));
  V.innerHTML = `<a class="volver a-${c.a}" href="#/carnes">${ico('caret-left')}Cortes</a>
  <div class="mesa"><section class="ctl a-${c.a}">
    <header class="corte-h">${dib(c.id)}<div><h1>${c.n}</h1><p>${c.r}</p></div></header>
    <div class="ctl-b">
    <div class="vista" id="vis"></div>
    <label class="rango"><span>${ico('arrows-out-line-vertical')}Grosor</span><output id="gl"></output>${mm('gr')}<input type="range" id="gr" min="${c.L[1]}" max="${c.L[2]}" step="${c.L[2] > 9 ? .5 : .25}" value="${e.L}"></label>
    ${ts.length > 1 ? `<fieldset class="term"><legend>${ico('thermometer-hot')}Término</legend>${ts.map(t => `<label><input type="radio" name="t" value="${t[0]}"${t[0] === e.t ? ' checked' : ''}><canvas class="mu" data-t="${t[0]}" aria-hidden="true"></canvas><b>${t[1]}</b><small>${tmp(t[2], 1)}</small></label>`).join('')}</fieldset>` : ''}
    <label class="rango"><span>${ico('scales')}Peso total</span><output id="kl"></output>${mm('kg')}<input type="range" id="kg" min=".25" max="${c.kg[1]}" step=".25" value="${e.kg}"></label>
    </div></section>
  <section class="res"><div id="ops"></div><div id="det"></div></section></div>`;
  let t, rapida = () => { }, rf = 0;
  const pinta = todo => {
    S.carne[c.id] = e; guardar();
    const o = opciones(c, e.L, e.t); let sel = o.find(x => x.id === e.m) || o[0]; const tt = ts.find(x => x[0] === e.t);
    $('#gl').textContent = `${num(e.L)} cm, ${(e.L / 2.54).toFixed(1)}"`; $('#kl').textContent = num(e.kg) + ' kg';
    const W = Math.max(220, $('#vis').clientWidth), esc = Math.min(30, 178 / c.L[2]), H = Math.round(e.L * esc + 46);
    $('#vis').innerHTML = `<div class="esce"><canvas id="cv" role="img" aria-label="${c.n} de ${num(e.L)} cm por dentro, ${tt[1].toLowerCase()}"></canvas><div class="regla"><span>${num(e.L)} cm</span></div><b class="tp">${tmp(tt[2], 1)}</b></div><p><b>${sel.n}</b>${tt[1]}: ${tt[3].toLowerCase()}</p>`;
    const q = rebanada($('#cv'), { c, L: e.L, M: sel.sim.M, corteza: sel.med.corteza, humo: sel.id === 'nocturna', grill: sel.grill, W, H, esc, sonda: true });
    Object.assign($('.regla').style, { top: q.y0 + 'px', height: q.fh + 'px', left: Math.max(42, q.x0 - 16) + 'px' }); Object.assign($('.tp').style, { left: q.hx + 'px', top: q.cy + 'px' });
    rapida = () => { const H = Math.round(e.L * esc + 46), z = rebanada($('#cv'), { c, L: e.L, M: sel.sim.M, corteza: sel.med.corteza, humo: sel.id === 'nocturna', grill: sel.grill, W, H, esc, sonda: true, nitidez: .8 }); Object.assign($('.regla').style, { top: z.y0 + 'px', height: z.fh + 'px', left: Math.max(42, z.x0 - 16) + 'px' }); $('.regla span').textContent = num(e.L) + ' cm'; Object.assign($('.tp').style, { left: z.hx + 'px', top: z.cy + 'px' }); };
    $('#ops').innerHTML = `<h2 class="sin">Elige cómo cocinarlo</h2><div class="ops">${o.map((x, i) => `<button class="op m-${x.c}" data-m="${x.id}" aria-pressed="${x === sel}">
      ${i === 0 ? `<span class="reco">${ico('star')}Para ${num(e.L)} cm</span>` : ''}<span class="op-h"><span class="ic">${ico(x.i)}</span><span><b>${x.n}</b><small>${tx(x.r)}</small></span></span>
      <canvas class="cm" data-i="${i}" aria-hidden="true"></canvas>
      <span class="op-t">${ico('timer')}<b>${dur(x.total)}</b></span>
      <span class="meds">${medida(x.med.corteza, 'fire', 'Costra')}${medida(x.med.jugo, 'drop', 'Jugo')}${medida(x.med.parejo, 'target', 'Punto parejo')}${medida(x.med.facil, 'hand', 'Facilidad')}</span></button>`).join('')}</div>
      <ul class="clave">${[['fire', 'Costra'], ['drop', 'Jugo'], ['target', 'Punto parejo'], ['hand', 'Facilidad']].map(([i, n]) => `<li>${ico(i)}${n}</li>`).join('')}</ul>
      <details class="dif"><summary>${ico('swap')}Diferencias</summary><div>${o.map(x => `<div class="m-${x.c}"><h3>${ico(x.i)}${x.n}</h3><ul class="li">${linea('check-circle', 'planta', tx(x.si))}${linea('warning', 'sonda', tx(x.no))}${c.k !== 'colageno' ? linea('target', 'reposo', x.anillo < 1 ? 'Casi sin anillo gris' : `Anillo gris: ${Math.round(x.anillo)} mm por lado`) : ''}</ul></div>`).join('')}</div></details>`;
    $$('.cm').forEach(k => { k.style.width = 0; }); $$('.cm').forEach(k => { const x = o[k.dataset.i]; rebanada(k, { c, L: e.L, M: x.sim.M, corteza: x.med.corteza, humo: x.id === 'nocturna', grill: x.grill, W: Math.max(150, k.parentElement.clientWidth - 26), H: 74, esc: Math.min(18, 58 / e.L), mini: true }); });
    $$('.op').forEach(b => b.onclick = () => { const y = $('.ops').scrollLeft; e.m = b.dataset.m; pinta(true); $('.ops').scrollLeft = y; $(`.op[data-m="${e.m}"]`).focus({ preventScroll: true }); });
    if (todo) detalle(sel, tt);
  };
  const detalle = (o, tt) => {
    const ps = pasos(c, e.L, o, e.kg, tmp), key = `${c.id}:${o.id}`, mod = MODELOS[S.cfg.modelo], min = USDA(c), hecho = S.hechas['c:' + key], enHorno = o.fases.filter(f => !f.ext);
    $('#det').innerHTML = `${h2('device-mobile', 'Pon tu pantalla así', 'frio')}<div id="prog"></div>
      ${enHorno.length > 1 ? caja('list-checks', 'reposo', o.fases.some((f, i) => f.ext && i < o.fases.length - 1) ? 'La carne sale entre fases: hazlo en Manual, una pantalla a la vez.' : 'En Manual cambias de fase a mano. Para que corra solo, guárdalo como <a href="#/funciones/programacion">programa</a>.') : ''}
      <div class="h-ctl">${h2('list-checks', 'Paso a paso')}<button class="lig" id="wl" aria-pressed="false">${ico('sun')}Pantalla activa</button></div>
      <ol class="pasos">${ps.map(([i, cl, b, t]) => `<li class="k-${cl}"><label><input type="checkbox"><span class="ic">${ico(i)}</span><span><b>${b}</b>${t}</span></label></li>`).join('')}</ol>
      ${tt[2] < min ? caja('shield-check', 'sonda', `La USDA pide ${tmp(min, 1)} al centro. Tu término queda abajo: evítalo con niños, embarazadas, adultos mayores o carne inyectada.`) : caja('shield-check', 'planta', `Cumple el mínimo de la USDA: ${tmp(min, 1)}.`)}
      ${e.kg > mod[4] ? caja('scales', 'mal', `Pasas de los ${mod[4]} kg que admite tu horno en total. Hazlo en dos tandas.`) : e.kg > mod[3] ? caja('scales', 'sonda', c.k === 'colageno' || c.k === 'asado' ? `Si es una sola pieza de ${num(e.kg)} kg, va entera en la rejilla y puede tardar más. La guía sugiere ${mod[3]} kg por bandeja: si son varias, repártelas.` : `La guía sugiere ${mod[3]} kg por bandeja. Reparte en ${Math.ceil(e.kg / mod[3])} niveles.`) : ''}
      ${h2('calendar-check', '¿A qué hora empiezo?')}<div id="pl"></div>
      ${h2('pencil-simple', 'Tus ajustes')}<textarea id="nota" rows="3" aria-label="Tus ajustes para la próxima vez" placeholder="Qué cambiarías la próxima vez"></textarea>
      <button class="btn" id="hecha">${ico('check-circle')}<span>${hecho ? 'Quitar marca de cocinada' : 'Ya lo cociné así'}</span></button>
      <p class="nota">Tiempos calculados con un modelo de conducción de calor para ${num(e.L)} cm, carne a ${tmp(5, 1)}. Cuenta con 20 % de variación: decide con la sonda.</p>`;
    programa($('#prog'), o.fases);
    plan($('#pl'), { fases: o.fases, prep: c.k === 'colageno' ? 30 : 15, antes: e.L >= 4 || c.k === 'ave' ? 'Sala y refrigera destapada' : '' });
    const n = $('#nota'); n.value = S.notas['c:' + key] || ''; n.oninput = () => { S.notas['c:' + key] = n.value; guardar(); };
    $('#wl').onclick = pantallaOn;
    $('#hecha').onclick = ev => { if (S.hechas['c:' + key]) delete S.hechas['c:' + key]; else S.hechas['c:' + key] = { d: Date.now(), fun: o.fun }; guardar(); const h = S.hechas['c:' + key]; $('span', ev.currentTarget).textContent = h ? 'Quitar marca de cocinada' : 'Ya lo cociné así'; aviso(h ? `Guardado. Llevas ${misFun().filter(f => usada(f.id)).length} de ${misFun().length} funciones.` : 'Marca retirada.'); };
  };
  const luego = () => { clearTimeout(t); t = setTimeout(() => pinta(true), 160); };
  $('#gr').oninput = ev => { e.L = +ev.target.value; $('#gl').textContent = `${num(e.L)} cm, ${(e.L / 2.54).toFixed(1)}"`; cancelAnimationFrame(rf); rf = requestAnimationFrame(() => rapida()); luego(); };
  $('#kg').oninput = ev => { e.kg = +ev.target.value; $('#kl').textContent = num(e.kg) + ' kg'; luego(); };
  $$('.mm button').forEach(b => b.onclick = ev => { ev.preventDefault(); const i = $('#' + b.dataset.p); +b.dataset.d > 0 ? i.stepUp() : i.stepDown(); i.dispatchEvent(new Event('input')); });
  $$('.mu').forEach(k => muestra(k, c, ts.find(t => t[0] === k.dataset.t)[2], k.dataset.t));
  $$('[name=t]').forEach(r => r.onchange = () => { e.t = r.value; pinta(true); });
  pinta(true);
}

/* 2. Mi pantalla */
function vPantalla() {
  let s = { m: 'c', t: f2c(420), fd: 100, h: 30, v: 2, min: 2, n: null, pre: false }, sel = '', lec = null, paso = 0, vistas = new Set();
  V.innerHTML = `<h1>Tu pantalla</h1><p class="guia">Es la misma de tu foto. Toca cualquier parte o sigue una práctica.</p>
  <div class="lecs">${LECCIONES.map(l => `<button class="k-${l.c}" data-l="${l.id}" aria-pressed="false"><span class="ic">${ico(l.i)}</span><b>${l.n}</b></button>`).join('')}</div>
  <div class="sim"><div id="pan"></div><div id="exp" aria-live="polite"></div></div>
  ${h2('floppy-disk', 'Guarda lo que te salió bien')}<ol class="pasos fijo">${[['house', 'frio', 'Ve al inicio', 'Desde ahí busca el icono de programación.'], ['plus', 'planta', 'Programa manual nuevo', 'Pon la fase 1 igual que en Manual.'], ['stack', 'reposo', 'Agrega fases', 'Toca + por cada fase, hasta 15.'], ['pencil-simple', 'sonda', 'Ponle nombre', 'Mínimo 3 letras, y elige un icono.'], ['hand-grabbing', 'mixto', 'Llévala al inicio', 'En My Naboo, arrástrala a la caja Home.']].map(([i, c, b, t]) => linea(i, c, t, b)).join('')}</ol>
  <p class="nota">Esos pasos salen del manual de Lainox. La réplica copia tu foto; los valores de STEAM y COMBI y lo marcado "sin confirmar" son mi lectura.</p>`;
  const L = () => LECCIONES.find(l => l.id === lec), zona = () => { const z = L()?.p[paso]?.[0]; return z === 'tn' ? 'sonda' : z; };
  const expl = () => {
    const l = L(), e = $('#exp');
    if (l) {
      if (paso >= l.p.length) { e.innerHTML = `<div class="fino k-planta"><span class="ic">${ico('check-circle')}</span><h2 class="sin">Listo: ${l.n.toLowerCase()}</h2><p>Haz lo mismo en tu horno, en ese orden.</p><button class="btn" id="otra">${ico('repeat')}<span>Repetir</span></button></div>`; $('#otra').onclick = () => abre(l.id); return; }
      const z = ZONAS[zona()]; e.innerHTML = `<div class="fino k-${l.c}"><span class="ic">${ico(z[0])}</span><p class="cuenta">Paso ${paso + 1} de ${l.p.length}</p><h2 class="sin">${tx(l.p[paso][1])}</h2><div class="prog">${l.p.map((_, i) => `<i class="${i < paso ? 'ok' : i === paso ? 'ya' : ''}"></i>`).join('')}</div></div>`; return;
    }
    if (!sel) { e.innerHTML = `<ul class="li zonas">${['c', 'x', 'v', 'temp', 'sonda', 'clima', 'fan', 'preheat', 'perilla'].map(k => `<li><button data-x="${k}"><span class="ic">${ico(ZONAS[k][0])}</span>${ZONAS[k][1]}</button></li>`).join('')}</ul>`; $$('[data-x]', e).forEach(b => b.onclick = () => { sel = b.dataset.x; pinta(); }); return; }
    const z = ZONAS[sel]; e.innerHTML = `<div class="fino k-frio"><span class="ic">${ico(z[0])}</span>${z[3] ? '<p class="cuenta">Sin confirmar</p>' : ''}<h2 class="sin">${z[1]}</h2><p>${tx(z[2])}</p><button class="lig" id="todas">Ver todas las partes</button></div>`; $('#todas').onclick = () => { sel = ''; pinta(); };
  };
  const avanza = () => { const l = L(); while (l && paso < l.p.length && l.p[paso][2](s)) paso++; };
  const pinta = foco => {
    $('#pan').innerHTML = panel(s, { vivo: true, hl: lec ? zona() : sel }); expl();
    $$('#pan .z').forEach(b => b.onclick = () => toca(b.dataset.z)); $$('#pan .pto').forEach(b => b.onclick = () => { s.v = +b.dataset.v; toca('fan', 1); });
    $$('#pan input').forEach(i => { i.oninput = () => { pon(i.dataset.b, +i.value); const f = i.closest('.p-f'), v = +i.value, u = '°' + S.cfg.u; i.parentElement.style.setProperty('--p', (v - i.min) / (i.max - i.min) * 100 + '%'); $('.p-c>span', f).textContent = i.dataset.b === 'clima' ? v + '%' : i.dataset.b === 'tn' && s.n === null ? v + "'" : v + u; if (i.dataset.b === 'temp') $('em', f).textContent = v + u; }; i.onchange = () => { const b = i.dataset.b; if (!lec) sel = b === 'tn' ? s.n === null ? 'tiempo' : 'sonda' : b; avanza(); pinta(b); }; });
    if (foco) $(`#pan [data-b="${foco}"], #pan [data-z="${foco}"]`)?.focus({ preventScroll: true });
  };
  const aC = v => S.cfg.u === 'F' ? f2c(v) : v;
  const pon = (b, v) => { if (b === 'temp') s.t = aC(v); else if (b === 'clima') s.m === 'c' ? s.fd = v : s.h = v; else s.n === null ? s.min = v : s.n = aC(v); };
  const toca = (z, ya) => {
    if ('cvx'.includes(z) && z.length === 1) { s.m = z; if (z === 'v') s.t = Math.min(130, s.t); }
    if (z === 'sonda' && s.n === null) s.n = 60; if (z === 'tiempo') s.n = null; if (z === 'fani') s.v = 'i'; if (z === 'fan' && s.v === 'i' && !ya) s.v = 2; if (z === 'preheat') s.pre = !s.pre;
    if (!lec) sel = z; avanza(); pinta(z);
  };
  const abre = id => {
    lec = lec === id && paso < L().p.length ? null : id; paso = 0; sel = ''; const l = L();
    if (l) s = { fd: 100, h: 30, n: null, pre: false, ...l.f0 }; $$('.lecs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lec)); avanza(); pinta();
  };
  $$('.lecs button').forEach(b => b.onclick = () => abre(b.dataset.l)); pinta();
}

/* 3. Recetas */
let fil = { cat: '', q: '' };
function vRecetas() {
  const cats = [...new Set(RECETAS.map(r => r.cat))];
  V.innerHTML = `<h1>Recetas</h1><div class="filtros"><label class="bus">${ico('magnifying-glass')}<input type="search" id="q" placeholder="Receta, ingrediente o función" aria-label="Buscar"></label>
  <div class="tiras">${['', ...cats].map(c => `<button data-c="${c}" aria-pressed="${fil.cat === c}" class="a-${RC[c] || 'azul'}">${ico(CI[c] || 'grid-four')}${c || 'Todas'}</button>`).join('')}</div></div><div class="recs" id="lr"></div>`;
  const q = $('#q'); q.value = fil.q; const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const pinta = () => { $('#lr').innerHTML = RECETAS.filter(r => (!fil.cat || r.cat === fil.cat) && norm([r.n, r.r, r.cat, ...r.ing.map(i => i[2]), ...r.fun.map(i => F[i].n)].join(' ')).includes(norm(fil.q))).map(fila).join('') || '<p>Nada coincide. Prueba con otra palabra o quita la categoría.</p>'; };
  q.oninput = () => { fil.q = q.value; pinta(); };
  $$('.tiras button').forEach(b => b.onclick = () => { fil.cat = b.dataset.c; $$('.tiras button').forEach(x => x.setAttribute('aria-pressed', x === b)); pinta(); }); pinta();
}
let wl = null;
async function bloqueo(on) { try { if (on) wl = await navigator.wakeLock.request('screen'); else if (wl) { await wl.release(); wl = null; } return !!wl; } catch { wl = null; return false; } }
async function pantallaOn(e) { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true', ok = await bloqueo(on); b.setAttribute('aria-pressed', ok); if (on && !ok) aviso('Este navegador no permite mantener la pantalla encendida.'); }

function vReceta(r) {
  const cfg = S.cfg, mod = MODELOS[cfg.modelo], humo = r.fases.some(f => f.humo), prog = [...r.fases, ...(r.fuera ? [{ l: 'Reposo', ext: 1, est: r.fuera.est }] : [])];
  V.innerHTML = `<a class="volver" href="#/recetas">${ico('caret-left')}Recetas</a>
  <header class="cab-r a-${RC[r.cat]}"><span class="arte">${arte(r)}</span><div><h1>${tx(r.n)}</h1><p>${tx(r.r)}</p></div></header>
  <div class="datos">${dato('oven', dur(total(r)), 'En el horno')}${dato('hand', dur(r.act), 'Trabajo tuyo')}${dato('users', r.porc, 'Rinde')}${dato('gauge', ['', 'Fácil', 'Media', 'Alta'][r.d], 'Dificultad')}</div>
  <div class="dos"><section>
    ${h2('device-mobile', 'Pon tu pantalla así', 'frio')}<div id="prog"></div>
    ${r.fases.length > 1 && r.id !== 'cena' ? caja('list-checks', 'reposo', 'Varias fases: guárdalo como <a href="#/funciones/programacion">programa</a> para que corra solo.') : ''}
    ${humo && !cfg.humo && r.sinhumo ? caja('cloud-fog', 'reposo', '<b>Sin Smokegrill.</b> ' + tx(r.sinhumo)) : ''}
    ${mod[2] === '2/3' && r.talla ? caja('ruler', 'sonda', r.talla) : ''}
    ${h2('chart-line-up', 'La curva completa')}${grafica(r, false, tmp)}<p class="leyenda"><span class="l-t">Cámara</span><span class="l-h">Humedad</span>${r.n0 !== null ? '<span class="l-s">Centro, estimado</span>' : ''}</p>
    ${h2('lightning', 'Por qué funciona', 'sonda')}<p>${tx(r.por)}</p>${r.seg ? caja('shield-check', 'planta', tx(r.seg)) : ''}
  </section><section>
    <div class="h-ctl">${h2('bowl-food', 'Ingredientes', 'planta')}<div class="esc" role="group" aria-label="Cantidad">${(r.kgs ? r.kgs.map(x => [x / r.ing[0][0], num(x) + ' kg']) : [[.5, '×½'], [1, '×1'], [2, '×2']]).map(([k, t]) => `<button data-k="${k}" aria-pressed="${k === 1}">${t}</button>`).join('')}</div></div>
    <ul class="ing" id="ing"></ul><p class="nota" id="carga"></p>
    <div class="h-ctl">${h2('list-checks', 'Paso a paso')}<button class="lig" id="wl" aria-pressed="false">${ico('sun')}Pantalla activa</button></div>
    <ol class="pasos">${r.pasos.map(p => { const [i, c] = deTexto(p); return `<li class="k-${c}"><label><input type="checkbox"><span class="ic">${ico(i)}</span><span>${tx(p)}</span></label></li>`; }).join('')}</ol>
    ${h2('calendar-check', '¿A qué hora empiezo?')}<div id="pl"></div>
    ${h2('star', 'Funciones que practicas', 'sonda')}<p class="chips">${r.fun.filter(i => activa(F[i])).map(chipF).join('')}</p>
    ${h2('pencil-simple', 'Tus ajustes')}<textarea id="nota" rows="3" aria-label="Tus ajustes para la próxima vez" placeholder="Qué cambiarías la próxima vez"></textarea>
    <button class="btn" id="hecha">${ico('check-circle')}<span></span></button>
  </section></div>`;
  programa($('#prog'), prog);
  plan($('#pl'), { fases: prog, prep: r.prep, antes: r.antes, nombre: f => r.id === 'cena' ? 'Mete: ' + f.l.toLowerCase().replace('más ', '') : f.l });
  let k = 1; const II = n => /pollo|muslo/.test(n) ? 'muslo' : /res|roast|brisket|arrachera|costilla|panceta|espaldilla|cabrito/.test(n) ? 'steak' : /salm/.test(n) ? 'fish' : /huevo/.test(n) ? 'egg' : /harina|levadura/.test(n) ? 'grains' : /aceite|jugo|agua|vinagre|leche|caldo|salsa/.test(n) ? 'drop' : /limón|naranja/.test(n) ? 'orange' : /papa|calaba|jitomate|guarni/.test(n) ? 'carrot' : /romero|tomillo|orégano|hoja/.test(n) ? 'leaf' : /hielo/.test(n) ? 'snowflake' : 'jar';
  const pinta = () => {
    $('#ing').innerHTML = r.ing.map(([q, u, n]) => { let c = q * k, un = u; if (un === 'kg' && c < 1) { c *= 1000; un = 'g'; } return `<li>${ico(II(n))}<b>${num(c)}${un === 'pza' || un === 'ramas' ? '' : ' ' + un}</b><span>${un === 'ramas' ? 'ramas de ' : ''}${tx(n)}</span></li>`; }).join('');
    $('#carga').textContent = k === 1 ? '' : r.kgs ? 'El tiempo depende del grosor. Para calcularlo exacto, usa Carnes, Brisket.' : `${k === 2 ? 'Reparte en más bandejas o piezas.' : 'Usa una pieza más chica.'} El tiempo depende del grosor. Máximo ${mod[3]} kg por bandeja y ${mod[4]} kg por horno.`;
  };
  $$('.esc button').forEach(b => b.onclick = () => { k = +b.dataset.k; $$('.esc button').forEach(x => x.setAttribute('aria-pressed', x === b)); pinta(); }); pinta();
  $('#wl').onclick = pantallaOn;
  const n = $('#nota'); n.value = S.notas[r.id] || ''; n.oninput = () => { S.notas[r.id] = n.value; guardar(); };
  const h = $('#hecha'), t = () => $('span', h).textContent = S.hechas[r.id] ? 'Quitar marca de cocinada' : 'Ya la cociné'; t();
  h.onclick = () => { if (S.hechas[r.id]) delete S.hechas[r.id]; else S.hechas[r.id] = Date.now(); guardar(); t(); aviso(S.hechas[r.id] ? `Guardada. Llevas ${misFun().filter(f => usada(f.id)).length} de ${misFun().length} funciones.` : 'Marca retirada.'); $('.chips').innerHTML = r.fun.filter(i => activa(F[i])).map(chipF).join(''); };
}

/* 4. Aprender */
const SUB = [['funciones', 'Funciones', 'sliders-horizontal'], ['mapa', 'Mapa', 'map-trifold'], ['tablas', 'Tablas', 'thermometer-hot'], ['cuidado', 'Cuidado', 'broom']];
function vAprender(id) {
  id = SUB.some(x => x[0] === id) ? id : 'funciones';
  V.innerHTML = `<h1>Aprende tu horno</h1><div class="sub">${SUB.map(([k, n, i]) => `<a href="#/aprender/${k}"${k === id ? ' aria-current="true"' : ''}>${ico(i)}${n}</a>`).join('')}</div><div id="sub"></div>`;
  ({ funciones: aFunciones, mapa: aMapa, tablas: aTablas, cuidado: aCuidado })[id]($('#sub'));
}
function aFunciones(el) {
  const mf = misFun(), u = mf.filter(f => usada(f.id)).length, s = siguiente();
  el.innerHTML = `<div class="avance"><b>${u}</b><span>de ${mf.length} funciones usadas</span><span class="bar" style="--n:${u / mf.length * 5}"></span></div>
  <div class="funs">${GRUPOS.map(([g, n]) => { const fs = FUNCIONES.filter(f => f.g === g && activa(f)); return fs.length ? `<section><h2 class="sin">${n}</h2><div>${fs.map(f => `<a class="fu m-${f.c}${usada(f.id) ? ' ok' : ''}" href="#/funciones/${f.id}"><span class="ic">${ico(FI[f.id])}</span><b>${f.n}</b><small>${tx(f.r)}</small>${usada(f.id) ? `<span class="hecho">${ico('check-circle')}</span>` : ''}</a>`).join('')}</div></section>` : ''; }).join('')}</div>
  <section>${h2('list-checks', s ? 'Ruta para usarlo completo' : 'Ruta terminada', 'planta')}<ol class="ruta">${RUTA.map(([k, id, t]) => { const ok = k === 'r' ? S.hechas[id] : usada(id), o = k === 'r' ? R[id] : F[id]; return `<li class="${ok ? 'ok' : ''}${s && s[1] === id ? ' sig' : ''}"><a href="#/${k === 'r' ? 'recetas' : 'funciones'}/${id}"><span class="arte a-${k === 'r' ? RC[o.cat] : 'azul'}">${k === 'r' ? arte(o) : ico(FI[id])}</span><span><b>${tx(o.n)}</b><small>${t}</small></span></a></li>`; }).join('')}</ol></section>`;
}
function aMapa(el) {
  el.innerHTML = `<section class="unmapa">${h2('map-trifold', 'Mapa de temperatura y humedad', 'mixto')}<p class="guia">Mueve el punto. Cada marca blanca es una fase de una receta.</p>
    <div class="mapa" id="mapa"><svg class="marcas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M25.9 0V100M63 0V100"/><path d="M0 50H100"/></svg>
      <span class="et" style="left:1.5%;top:2%">${ico('cloud')}Vapor</span><span class="et" style="right:2%;top:44%">${ico('combi')}Combi</span><span class="et" style="right:2%;bottom:3%">${ico('coil')}Convección</span>
      ${RECETAS.flatMap(r => r.fases.map(f => `<i class="pt" style="left:${px(f.t)}%;top:${py(f.h || 0)}%"></i>`)).join('')}<button id="punto" role="slider" aria-label="Clima. Flechas izquierda y derecha: temperatura. Arriba y abajo: humedad" aria-valuemin="30" aria-valuemax="300"></button></div>
    <div class="ejes"><span>${tmp(30)}</span><span style="left:25.9%">${tmp(100)}</span><span style="left:63%">${tmp(200)}</span><span>${tmp(300)}</span></div><div class="lectura" id="lectura" aria-live="polite"></div></section>`;
  const m = $('#mapa'), p = $('#punto');
  const pinta = () => {
    const { t, h } = S.x, mo = modoDe(t, h), [n, d] = regimen(t, h), tr = rocio(t, h); p.style.left = px(t) + '%'; p.style.top = py(h) + '%';
    p.setAttribute('aria-valuenow', t); p.setAttribute('aria-valuetext', `${tmp(t)}, ${h} por ciento de humedad, ${n}`);
    const cerca = RECETAS.map(r => [r, Math.min(...r.fases.map(f => Math.hypot((f.t - t) / 270, ((f.h || 0) - h) / 100)))]).filter(a => a[1] < .16).sort((a, b) => a[1] - b[1]).slice(0, 3);
    $('#lectura').innerHTML = `<p class="cifra m-${mo}"><span>${ico('thermometer-hot')}${tmp(t).replace(NB, '')}</span><span>${ico('drop')}${h}%</span></p><h3>${ico(MI[mo])}${n}</h3><p>${d}</p>${caja('cloud', 'frio', tr ? `El vapor se condensa y calienta mientras la superficie esté debajo de ${tmp(tr, 1)}. Después empieza a secarse.` : 'Sin vapor: la superficie se seca desde el primer minuto.')}${cerca.length ? `<p class="chips">${cerca.map(([r]) => `<a class="chip a-${RC[r.cat]}" href="#/recetas/${r.id}">${tx(r.n)}</a>`).join('')}</p>` : ''}`;
  };
  const mover = e => { const b = m.getBoundingClientRect(); S.x.t = Math.round((T0 + clamp((e.clientX - b.left) / b.width) * (T1 - T0)) / 5) * 5; S.x.h = Math.round((1 - clamp((e.clientY - b.top) / b.height)) * 20) * 5; pinta(); };
  m.addEventListener('click', e => { if (e.target !== p) { mover(e); guardar(); } });
  p.addEventListener('pointerdown', e => { p.setPointerCapture(e.pointerId); p.onpointermove = mover; }); const fin = () => { p.onpointermove = null; guardar(); }; p.addEventListener('pointerup', fin); p.addEventListener('pointercancel', fin);
  p.addEventListener('keydown', e => { const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key]; if (!d) return; e.preventDefault(); S.x.t = Math.min(T1, Math.max(T0, S.x.t + d[0])); S.x.h = Math.min(100, Math.max(0, S.x.h + d[1])); pinta(); guardar(); });
  pinta();
}
function vFuncion(f) {
  const rs = RECETAS.filter(r => r.fun.includes(f.id));
  V.innerHTML = `<a class="volver" href="#/aprender">${ico('caret-left')}Funciones</a>
  <header class="cab-f m-${f.c}"><span class="ic">${ico(FI[f.id])}</span><div><h1>${f.n}</h1><p>${tx(f.r)}</p></div></header>
  <div class="dos"><section>${h2('gear', 'Qué hace')}<p>${tx(f.que)}</p>${h2('check-circle', 'Úsala para', 'planta')}<ul class="li">${f.si.map(lin).join('')}</ul>${h2('prohibit', 'Evítala en', 'mal')}<p>${tx(f.no)}</p></section>
  <section>${h2('hand-tap', 'En tu pantalla', 'frio')}<ol class="li nume">${f.op.map(lin).join('')}</ol>${caja('warning', 'sonda', tx(f.ojo))}<a class="lig" href="#/pantalla">${ico('device-mobile')}Practicar en la réplica</a>
    <button class="btn" id="mf">${ico('check-circle')}<span>${usada(f.id) ? 'Quitar marca de usada' : 'Marcar como usada'}</span></button></section></div>
  ${rs.length ? `<section>${h2('cooking-pot', 'Practícala con', 'calor')}<div class="recs">${rs.map(fila).join('')}</div></section>` : ''}`;
  $('#mf').onclick = () => { if (S.fun[f.id]) delete S.fun[f.id]; else if (usada(f.id)) return aviso('Está usada por algo que ya cocinaste.'); else S.fun[f.id] = true; guardar(); aviso(S.fun[f.id] ? `${f.n}: marcada como usada` : `${f.n}: pendiente`); vFuncion(f); };
}

function aTablas(el) {
  const c = S.cfg, NI = n => /Pollo/.test(n) ? 'bird' : /Cerdo|cerdo|espaldilla/.test(n) ? 'pig' : /Cordero/.test(n) ? 'sheep' : /Salm|Pesc/.test(n) ? 'fish' : /Flan/.test(n) ? 'egg' : /Pan/.test(n) ? 'bread' : /Sobras/.test(n) ? 'arrows-clockwise' : 'cow';
  el.innerHTML = `<div class="dos"><section>
    ${h2('thermometer-hot', 'Temperatura al centro', 'calor')}<table class="nuc"><thead><tr><th>Alimento</th><th>Punto</th><th>USDA</th></tr></thead><tbody>${NUCLEO.map(([a, b, d]) => `<tr><td>${ico(NI(a))}${a}</td><td>${tmp(b, 1)}</td><td class="${d && b < d ? 'bajo' : ''}">${d ? tmp(d, 1) : 'No aplica'}</td></tr>`).join('')}</tbody></table><p class="nota">En rojo: el punto queda debajo del mínimo. Evítalo con niños, embarazadas y adultos mayores.</p>
    ${h2('calculator', 'Convertir una receta de casa', 'mixto')}<div class="conv"><label class="campo">Temperatura, °${c.u}<input id="ct" type="number" inputmode="numeric" value="${c.u === 'F' ? 350 : 180}"></label><label class="campo">Minutos<input id="cm" type="number" inputmode="numeric" value="60"></label></div><div id="cr" aria-live="polite"></div>
  </section><section>
    ${h2('timer', 'Puntos de arranque')}<ul class="arr">${ARRANQUE.map(([a, mo, t, cl, h]) => `<li class="m-${mo}"><span class="ic">${ico(MI[mo])}</span><span><b>${a}</b><small>${tmp(t)}${cl ? ', ' + (mo === 'x' ? 'humedad ' : '') + cl.replace(/^(Fast-Dry \d+)$/, '$1 %') : ''}</small></span><em>${tx(h)}</em></li>`).join('')}</ul>
  </section></div>`;
  const cv = () => {
    let t = +$('#ct').value; const mi = +$('#cm').value; if (!(t > 0 && mi > 0)) { $('#cr').innerHTML = '<p>Escribe temperatura y minutos.</p>'; return; } if (c.u === 'F') t = f2c(t);
    const f = (mo, tt, a, b, cl, u) => `<li class="m-${mo}"><span class="ic">${ico(MI[mo])}</span><span><b>${u}</b><small>${MODO[mo]}, ${cl}</small></span><em>${tmp(tt)}<br>${Math.round(mi * a)} a ${Math.round(mi * b)} min</em></li>`, k = Math.max(30, t - 20);
    $('#cr').innerHTML = `<ul class="arr">${f('c', k, .85, .95, 'Fast Dry 100 %', 'Crujiente')}${f('x', Math.max(30, t - 10), .7, .85, 'humedad 50 %', 'Jugoso')}</ul><p class="nota">Precalienta a ${tmp(Math.min(300, k * 1.2))}. Revisa al 75 % del tiempo.</p>`;
  }; $('#ct').oninput = $('#cm').oninput = cv; cv();
}
function aCuidado(el) {
  el.innerHTML = `<div class="dos"><section>
    ${h2('prohibit', 'Nunca', 'mal')}<ul class="li">${[['wine', 'Cocinar con alcohol', 'El manual lo prohíbe: los vapores pueden encenderse.'], ['fire', 'Leña, astillas o pellets', 'Riesgo de incendio dentro de la cámara.'], ['bowl-steam', 'Líquidos calientes en alto', 'Nada a más de 1.6 m de altura.'], ['jar', 'Sal sobre el acero', 'Lo corroe. Enjuaga si cae.'], ['door-open', 'Abrir de golpe tras el vapor', 'Abre despacio y hazte a un lado.']].map(([i, b, t]) => linea(i, 'mal', t, b)).join('')}</ul>
    ${h2('broom', 'Limpieza', 'frio')}<ol class="li nume">${[['snowflake', 'Enfría', 'Baja la cámara a menos de 70 °C.'], ['trash', 'Limpia el desagüe', 'Quita restos del filtro del piso.'], ['shower', 'Elige el ciclo', 'Suave a diario; fuerte después de brisket o panceta.'], ['sparkle', 'Vidrio y junta', 'Paño suave, sin abrasivos.'], ['door-open', 'Ventila', 'Deja la puerta entreabierta.']].map(([i, b, t]) => linea(i, 'frio', tx(t), b)).join('')}</ol>
  </section><section>
    ${h2('warning', 'Si algo no sale', 'sonda')}<ul class="li">${[['fire', 'No dora', 'Termina con Fast Dry 100 % y separa las bandejas.'], ['drop', 'Sale seco', 'Sube la humedad 20 puntos o baja 15 d°C la cámara.'], ['fan', 'Dora disparejo', 'Pasa al punto chico y usa bandejas bajas.'], ['crosshair', 'La sonda acaba antes', 'Toca hueso, grasa o quedó salida.']].map(([i, b, t]) => linea(i, 'sonda', tx(t), b)).join('')}</ul>
  </section></div>`;
}

/* 5. Ajustes */
function vAjustes() {
  const c = S.cfg, m = MODELOS[c.modelo], ix = Math.max(0, TX.indexOf(c.txt));
  V.innerHTML = `<h1>Ajustes</h1><div class="dos"><section>
    ${h2('text-aa', 'Tamaño del texto', 'reposo')}
    <div class="letra"><button id="tm" aria-label="Texto más chico"${ix === 0 ? ' disabled' : ''}><span style="font-size:17px">A</span></button><input type="range" id="tr" min="0" max="${TX.length - 1}" step="1" value="${ix}" aria-label="Tamaño del texto" aria-valuetext="${c.txt} %"><button id="tp" aria-label="Texto más grande"${ix === TX.length - 1 ? ' disabled' : ''}><span style="font-size:30px">A</span></button></div>
    <p class="nota" id="tv">${c.txt}${NB}%${c.txt === 100 ? ', normal' : ''}</p>${linea('fire', 'calor', 'Costra firme y centro rosa.', 'Así se leen los pasos').replace('<li', '<div').replace('</li>', '</div>').replace('class="', 'class="muestra ')}
    ${h2('thermometer-hot', 'Grados', 'calor')}
    <div class="uni" role="radiogroup" aria-label="Grados">${['F', 'C'].map(u => `<label><input type="radio" name="u" value="${u}"${c.u === u ? ' checked' : ''}><span>°${u}</span></label>`).join('')}</div>
    ${h2('info', 'De dónde salen los datos')}<p class="nota">Pantalla: tu foto y la ficha del Compact Naboo de 7 pulgadas. Operación, cargas y lavado: manual Lainox LA90028011. Mínimos: USDA FSIS. Tiempos de carnes: modelo de conducción de calor propio, sin probar en tu equipo. Iconos: Phosphor (MIT) y Material Design Icons (Apache 2.0). App personal, sin relación con Lainox. <a href="v1/">Abrir la versión anterior</a>.</p>
  </section><section>
    ${h2('oven', 'Tu horno', 'frio')}
    <label class="campo">Modelo, en la placa inferior derecha<select id="mo">${Object.entries(MODELOS).map(([k, v]) => `<option value="${k}"${k === c.modelo ? ' selected' : ''}>${v[0]}</option>`).join('')}</select></label>
    <label class="sw"><input type="checkbox" id="hu"${c.humo ? ' checked' : ''}><span class="ic k-reposo">${ico('cloud-fog')}</span><span><b>Tiene Smokegrill</b><small>Busca la opción de humo en PLUS o al precalentar.</small></span></label>
    <label class="sw"><input type="checkbox" id="ca"${c.caldera ? ' checked' : ''}><span class="ic k-frio">${ico('cloud')}</span><span><b>Tiene caldera de vapor</b><small>Solo si en STEAM ves EcoVapor y TurboVapor.</small></span></label>
    <div class="datos">${dato('stack', m[1], 'Niveles')}${dato('rows', 'GN ' + m[2], 'Bandeja')}${dato('scales', m[3] + ' kg', 'Por bandeja')}${dato('package', m[4] + ' kg', 'En total')}</div>
    ${h2('floppy-disk', 'Tu avance', 'planta')}<p class="nota">Se guarda solo en este teléfono.</p><div class="chips"><button class="lig" id="exp">${ico('arrow-down')}Exportar</button><button class="lig" id="imp">${ico('arrow-up')}Importar</button></div><input type="file" id="arch" accept="application/json" hidden>
  </section></div>`;
  const pon = (i, foco) => { c.txt = TX[Math.min(TX.length - 1, Math.max(0, i))]; guardar(); letra(); const y = scrollY; vAjustes(); scrollTo(0, y); $(foco).disabled ? $('#tr').focus({ preventScroll: true }) : $(foco).focus({ preventScroll: true }); };
  $('#tm').onclick = () => pon(ix - 1, '#tm'); $('#tp').onclick = () => pon(ix + 1, '#tp'); $('#tr').onchange = e => pon(+e.target.value, '#tr'); $('#tr').oninput = e => { document.documentElement.style.fontSize = 16 * TX[e.target.value] / 100 + 'px'; $('#tv').textContent = TX[e.target.value] + NB + '%'; };
  $('#mo').onchange = e => { c.modelo = e.target.value; guardar(); vAjustes(); };
  $$('[name=u]').forEach(r => r.onchange = () => { c.u = r.value; unidad(c.u); guardar(); aviso(`Todo en °${c.u}`); });
  $('#hu').onchange = e => { c.humo = e.target.checked; guardar(); aviso(c.humo ? 'Humo activado en las recetas' : 'Verás la alternativa sin humo'); };
  $('#ca').onchange = e => { c.caldera = e.target.checked; guardar(); aviso('Guardado'); };
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'horno-avance.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e3); };
  $('#imp').onclick = () => $('#arch').click();
  $('#arch').onchange = async e => {
    try {
      const g = JSON.parse(await e.target.files[0].text()); if (!g || typeof g.hechas !== 'object' || typeof g.cfg !== 'object') throw 0;
      S = { ...S, hechas: { ...g.hechas }, fun: { ...g.fun }, notas: { ...g.notas }, cfg: { modelo: MODELOS[g.cfg.modelo] ? g.cfg.modelo : 'otro', humo: !!g.cfg.humo, caldera: !!g.cfg.caldera, u: g.cfg.u === 'C' ? 'C' : 'F', txt: TX.includes(g.cfg.txt) ? g.cfg.txt : 100 } }; unidad(S.cfg.u); letra(); guardar(); vAjustes(); aviso('Avance importado');
    } catch { aviso('Ese archivo no es un avance exportado desde esta app.'); }
  };
}

// Sin zoom: ni pellizco ni doble toque. El tamaño se cambia en Ajustes.
for (const e of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(e, x => x.preventDefault(), { passive: false });
document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
document.addEventListener('dblclick', e => e.preventDefault());

ir();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
