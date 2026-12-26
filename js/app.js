import { FUNCIONES, GRUPOS } from './funciones.js';
import { RECETAS, RUTA, NUCLEO, ARRANQUE } from './recetas.js';
import { T0, T1, rocio, modoDe, regimen, grafica, dur } from './clima.js';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const V = $('#vista');
const MODO = { c: 'Convección', v: 'Vapor', x: 'Mixto', h: 'Mantenimiento', s: 'Sonda' };
const F = Object.fromEntries(FUNCIONES.map(f => [f.id, f])), R = Object.fromEntries(RECETAS.map(r => [r.id, r]));
const MODELOS = {
  coen026: ['COEN026, 6 niveles GN 2/3', 6, '2/3', 2.6, 15.6], coen061: ['COEN061, 6 niveles GN 1/1', 6, '1/1', 4, 24],
  coen101: ['COEN101, 10 niveles GN 1/1', 10, '1/1', 4, 40], otro: ['Otro o no sé', 6, '1/1', 4, 24]
};

/* Estado guardado en este dispositivo */
const LL = 'horno-naboo';
let S = { hechas: {}, fun: {}, notas: {}, cfg: { modelo: 'otro', humo: false, caldera: false }, x: { t: 110, h: 85 } };
try { const g = JSON.parse(localStorage.getItem(LL)); if (g) S = { ...S, ...g, cfg: { ...S.cfg, ...g.cfg } }; } catch { }
const guardar = () => { try { localStorage.setItem(LL, JSON.stringify(S)); } catch { } };

const activa = f => (!f.humo || S.cfg.humo) && (!f.caldera || S.cfg.caldera);
const misFun = () => FUNCIONES.filter(activa);
const usada = id => !!S.fun[id] || RECETAS.some(r => S.hechas[r.id] && r.fun.includes(id));
const siguiente = () => RUTA.find(([k, id]) => k === 'r' ? !S.hechas[id] : !usada(id));

let av;
function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(av); av = setTimeout(() => a.classList.remove('on'), 3200); }

const num = n => n >= 100 ? Math.round(n).toLocaleString('es-MX') : String(Math.round(n * 100) / 100);
const clima = f => f.m === 'c' ? `Fast-Dry ${f.fd ?? 0} %` : f.m === 'v' ? 'Saturado' : `${f.h} %`;
const temp = f => f.dt ? `Δ ${f.dt} °C` : `${f.t} °C`;
const hasta = f => f.n ? `Núcleo ${f.n} °C` : dur(f.min);
const total = r => r.fases.reduce((a, f) => a + f.est, 0) + (r.fuera?.est || 0);

/* Navegación */
const IC = {
  clima: '<path d="M4 4v16h16"/><circle cx="14" cy="9" r="3"/>',
  funciones: '<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
  recetas: '<path d="M4 17V9h6v5h6V5h4"/>',
  tablas: '<path d="M4 5h16v14H4zM4 10h16M10 10v9"/>',
  horno: '<path d="M5 3h14v18H5zM8 10h8v7H8zM8 6.5h8"/>'
};
const TABS = [['clima', 'Clima'], ['funciones', 'Funciones'], ['recetas', 'Recetas'], ['tablas', 'Tablas'], ['horno', 'Mi horno']];
$('#nav').innerHTML = TABS.map(([k, n]) => `<a href="#/${k}" data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg><span>${n}</span></a>`).join('');

const pos = {};
let ruta = '';
function ir() {
  if (ruta) pos[ruta] = scrollY;
  const antes = ruta; ruta = location.hash.replace(/^#\//, '') || 'clima';
  let [k, id] = ruta.split('/');
  if (!TABS.some(t => t[0] === k)) k = 'clima';
  $$('#nav a').forEach(a => a.dataset.k === k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  bloqueo(false);
  if (k === 'recetas' && R[id]) vReceta(R[id]);
  else if (k === 'funciones' && F[id]) vFuncion(F[id]);
  else ({ clima: vClima, funciones: vFunciones, recetas: vRecetas, tablas: vTablas, horno: vHorno })[k]();
  document.title = ($('h1', V)?.textContent || 'Horno') + ' | Horno';
  scrollTo(0, id ? 0 : pos[ruta] || 0);
  if (antes) V.focus({ preventScroll: true });
}
addEventListener('hashchange', ir);

/* Pieza común: fila de receta con su programa en miniatura */
const fila = r => `<a class="fila" href="#/recetas/${r.id}">${grafica(r, true)}<span class="fila-t"><b>${r.n}</b><small>${r.r}</small></span><span class="fila-d">${dur(total(r))}${S.hechas[r.id] ? '<i>Hecha</i>' : ''}</span></a>`;
const chipF = id => `<a class="chip m-${F[id].c}${usada(id) ? ' ok' : ''}" href="#/funciones/${id}">${F[id].n}</a>`;

/* 1. Clima */
function vClima() {
  const mf = misFun(), u = mf.filter(f => usada(f.id)).length, s = siguiente();
  V.innerHTML = `
  <div class="dos ancho-mapa">
  <section class="mapa-s">
    <h1>Tu horno tiene dos perillas: temperatura y humedad</h1>
    <p class="guia">Mueve el punto. Cada marca blanca es una fase de una receta.</p>
    <div class="mapa" id="mapa">
      <svg class="marcas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M25.9 0V100M63 0V100" /><path d="M0 50H100"/></svg>
      <span class="et" style="left:1.5%;top:2%">Vapor</span><span class="et" style="right:2%;top:45%">Mixto</span><span class="et" style="right:2%;bottom:2%">Convección</span>
      ${RECETAS.flatMap(r => r.fases.map(f => `<i class="pt" style="left:${px(f.t)}%;top:${py(f.h || 0)}%"></i>`)).join('')}
      <button id="punto" role="slider" aria-label="Clima. Flechas izquierda y derecha: temperatura. Arriba y abajo: humedad" aria-valuemin="30" aria-valuemax="300"></button>
    </div>
    <div class="ejes"><span>30 °C</span><span style="left:25.9%">100</span><span style="left:63%">200</span><span>300 °C</span></div>
  </section>
  <section class="lectura" id="lectura" aria-live="polite"></section>
  </div>
  <div class="dos">
  <section>
    <h2>${u} de ${mf.length} funciones usadas</h2>
    <div class="cober">${mf.map(f => `<a class="m-${f.c}${usada(f.id) ? ' ok' : ''}" href="#/funciones/${f.id}">${f.n}<span class="vo">${usada(f.id) ? ', usada' : ', pendiente'}</span></a>`).join('')}</div>
  </section>
  <section>
    <h2>${s ? 'Ruta para usarlo completo' : 'Ruta terminada'}</h2>
    <ol class="ruta">${RUTA.map(([k, id, t]) => {
      const ok = k === 'r' ? S.hechas[id] : usada(id), o = k === 'r' ? R[id] : F[id];
      return `<li class="${ok ? 'ok' : ''}${s && s[1] === id ? ' sig' : ''}"><a href="#/${k === 'r' ? 'recetas' : 'funciones'}/${id}"><b>${o.n}</b><small>${t}</small></a></li>`;
    }).join('')}</ol>
  </section>
  </div>`;
  const m = $('#mapa'), p = $('#punto');
  const pinta = () => {
    const { t, h } = S.x, mo = modoDe(t, h), [n, d] = regimen(t, h), tr = rocio(t, h);
    p.style.left = px(t) + '%'; p.style.top = py(h) + '%';
    p.setAttribute('aria-valuenow', t); p.setAttribute('aria-valuetext', `${t} grados, ${h} por ciento de humedad, ${n}`);
    const cerca = RECETAS.map(r => [r, Math.min(...r.fases.map(f => Math.hypot((f.t - t) / 270, ((f.h || 0) - h) / 100)))]).filter(a => a[1] < .16).sort((a, b) => a[1] - b[1]).slice(0, 3);
    $('#lectura').innerHTML = `<p class="cifra m-${mo}"><span>${t}°</span><span>${h}%</span></p><h2>${n}</h2><p>${d}</p>
      <dl class="datos"><div><dt>Modo</dt><dd>${MODO[mo]}</dd></div><div><dt>Control de clima</dt><dd>${mo === 'c' ? 'Fast-Dry 100 %' : mo === 'v' ? 'Automático' : 'Autoclima ' + h + ' %'}</dd></div>
      <div><dt>Punto de rocío aprox.</dt><dd>${tr ? Math.round(tr) + ' °C' : 'Sin vapor'}</dd></div></dl>
      <p class="nota">${tr ? `Mientras la superficie esté debajo de ${Math.round(tr)} °C, el vapor se condensa sobre ella y la calienta. Arriba de eso, empieza a secarse.` : 'La superficie se seca desde el primer minuto.'}</p>
      ${cerca.length ? `<p class="cerca">Recetas en esta zona: ${cerca.map(([r]) => `<a href="#/recetas/${r.id}">${r.n}</a>`).join(', ')}</p>` : ''}`;
  };
  const mover = e => {
    const b = m.getBoundingClientRect();
    S.x.t = Math.round((T0 + clamp((e.clientX - b.left) / b.width) * (T1 - T0)) / 5) * 5;
    S.x.h = Math.round((1 - clamp((e.clientY - b.top) / b.height)) * 20) * 5;
    pinta();
  };
  m.addEventListener('click', e => { if (e.target !== p) { mover(e); guardar(); } });
  p.addEventListener('pointerdown', e => { p.setPointerCapture(e.pointerId); p.onpointermove = mover; });
  const fin = () => { p.onpointermove = null; guardar(); };
  p.addEventListener('pointerup', fin); p.addEventListener('pointercancel', fin);
  p.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key]; if (!d) return;
    e.preventDefault(); S.x.t = Math.min(T1, Math.max(T0, S.x.t + d[0])); S.x.h = Math.min(100, Math.max(0, S.x.h + d[1])); pinta(); guardar();
  });
  pinta();
}
const clamp = v => Math.min(1, Math.max(0, v)), px = t => ((t - T0) / (T1 - T0) * 100).toFixed(1), py = h => 100 - h;

/* 2. Funciones */
function vFunciones() {
  V.innerHTML = `<h1>Funciones</h1><p class="guia">Qué hace cada una, cuándo conviene y dónde está en la pantalla.</p>
  <div class="cols">${GRUPOS.map(([g, n]) => `<section class="grupo"><h2>${n}</h2>${FUNCIONES.filter(f => f.g === g).map(f =>
    `<a class="ffun m-${f.c}${usada(f.id) ? ' ok' : ''}" href="#/funciones/${f.id}"><b>${f.n}</b><small>${f.r}${activa(f) ? '' : f.humo ? ' Accesorio opcional.' : ' Solo con caldera.'}</small></a>`).join('')}</section>`).join('')}</div>`;
}
function vFuncion(f) {
  const rs = RECETAS.filter(r => r.fun.includes(f.id));
  V.innerHTML = `<a class="volver" href="#/funciones">Funciones</a>
  <header class="cab m-${f.c}"><h1>${f.n}</h1><p>${f.r}</p></header>
  <div class="dos"><section>
    <h2>Qué hace</h2><p>${f.que}</p>
    <h2>Úsala para</h2><ul class="si">${f.si.map(x => `<li>${x}</li>`).join('')}</ul>
    <h2>Evítala en</h2><p>${f.no}</p>
  </section><section>
    <h2>En la pantalla</h2><ol class="pasos">${f.op.map(x => `<li>${x}</li>`).join('')}</ol>
    <p class="ojo">${f.ojo}</p>
    <button class="btn" id="mf">${usada(f.id) ? 'Quitar marca de usada' : 'Marcar como usada'}</button>
  </section></div>
  ${rs.length ? `<section><h2>Practícala con</h2><div class="lista">${rs.map(fila).join('')}</div></section>` : ''}`;
  $('#mf').onclick = () => {
    if (S.fun[f.id]) delete S.fun[f.id];
    else if (usada(f.id)) return aviso('Está usada por una receta que ya cocinaste.');
    else S.fun[f.id] = true;
    guardar(); aviso(S.fun[f.id] ? `${f.n}: marcada como usada` : `${f.n}: pendiente`); vFuncion(f);
  };
}

/* 3. Recetas */
let fil = { cat: '', q: '' };
function vRecetas() {
  const cats = [...new Set(RECETAS.map(r => r.cat))];
  V.innerHTML = `<h1>Recetas</h1><p class="guia">La gráfica es el programa: línea gruesa, temperatura; azul, humedad; amarillo, núcleo.</p>
  <div class="filtros"><input type="search" id="q" placeholder="Buscar receta, ingrediente o función" aria-label="Buscar" value="">
  <div class="tiras">${['', ...cats].map(c => `<button data-c="${c}" aria-pressed="${fil.cat === c}">${c || 'Todas'}</button>`).join('')}</div></div><div class="lista" id="lr"></div>`;
  const q = $('#q'); q.value = fil.q;
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const pinta = () => {
    const rs = RECETAS.filter(r => (!fil.cat || r.cat === fil.cat) && norm([r.n, r.r, r.cat, ...r.ing.map(i => i[2]), ...r.fun.map(i => F[i].n)].join(' ')).includes(norm(fil.q)));
    $('#lr').innerHTML = rs.map(fila).join('') || '<p>Nada coincide. Prueba con otra palabra o quita la categoría.</p>';
  };
  q.oninput = () => { fil.q = q.value; pinta(); };
  $$('.tiras button').forEach(b => b.onclick = () => { fil.cat = b.dataset.c; $$('.tiras button').forEach(x => x.setAttribute('aria-pressed', x === b)); pinta(); });
  pinta();
}

let wl = null;
async function bloqueo(on) {
  try { if (on) wl = await navigator.wakeLock.request('screen'); else if (wl) { await wl.release(); wl = null; } return !!wl; } catch { wl = null; return false; }
}
function vReceta(r) {
  const cfg = S.cfg, mod = MODELOS[cfg.modelo], humo = r.fases.some(f => f.humo), flex = r.fases.find(f => f.flex);
  const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(15, 0, 0, 0);
  const iso = x => new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  V.innerHTML = `<a class="volver" href="#/recetas">Recetas</a>
  <header class="cab-r"><h1>${r.n}</h1><p>${r.r}</p>
  <dl class="datos"><div><dt>En el horno</dt><dd>${dur(total(r))}</dd></div><div><dt>Trabajo tuyo</dt><dd>${dur(r.act)}</dd></div><div><dt>Rinde</dt><dd>${r.porc}</dd></div><div><dt>Dificultad</dt><dd>${['', 'Fácil', 'Media', 'Alta'][r.d]}</dd></div></dl></header>
  <div class="dos"><section>
    <h2>Programa</h2>${grafica(r)}
    <p class="leyenda"><span class="l-t">Cámara</span><span class="l-h">Humedad</span>${r.n0 !== null ? '<span class="l-s">Núcleo estimado</span>' : ''}</p>
    <ol class="fases">${r.fases.map(f => `<li class="m-${f.m}"><div><b>${f.l}</b><span>${f.vacio ? 'Convección, horno vacío' : MODO[f.m]}</span></div>
      <dl><div><dt>${f.dt ? 'Diferencia' : 'Cámara'}</dt><dd>${temp(f)}</dd></div><div><dt>Clima</dt><dd>${clima(f)}</dd></div><div><dt>Hasta</dt><dd>${hasta(f)}</dd></div><div><dt>Ventilador</dt><dd>${f.v}</dd></div>
      ${f.humo ? `<div><dt>Humo</dt><dd>${cfg.humo ? f.humo : 'opcional'}</dd></div>` : ''}</dl></li>`).join('')}
      ${r.fuera ? `<li class="m-h"><div><b>${r.fuera.l}</b><span>${dur(r.fuera.est)}</span></div></li>` : ''}</ol>
    <p class="nota">${r.fases.length > 1 && r.id !== 'cena' ? 'Captúralo en <a href="#/funciones/programacion">Programación</a>: Manual no permite varias fases. ' : ''}${r.fases.some(f => f.n) ? 'Los tiempos con sonda son estimados; manda el núcleo.' : ''}</p>
    ${humo && !cfg.humo && r.sinhumo ? `<p class="ojo"><b>Sin Smokegrill.</b> ${r.sinhumo}</p>` : ''}
    ${mod[2] === '2/3' && r.talla ? `<p class="ojo">${r.talla}</p>` : ''}
    <h2>Por qué funciona</h2><p>${r.por}</p>
    ${r.seg ? `<p class="seg"><b>Seguridad.</b> ${r.seg}</p>` : ''}
  </section><section>
    <div class="h-ctl"><h2>Ingredientes</h2><div class="esc" role="group" aria-label="Cantidad">${[.5, 1, 2].map(k => `<button data-k="${k}" aria-pressed="${k === 1}">×${k === .5 ? '½' : k}</button>`).join('')}</div></div>
    <ul class="ing" id="ing"></ul><p class="nota" id="carga"></p>
    <div class="h-ctl"><h2>Pasos</h2><button class="lig" id="wl" aria-pressed="false">Mantener pantalla encendida</button></div>
    <ol class="pasos tach">${r.pasos.map(p => `<li><label><input type="checkbox"><span>${p}</span></label></li>`).join('')}</ol>
    <h2>Planificador</h2>
    <label class="campo">Quiero servir el<input type="datetime-local" id="hora" value="${iso(d)}"></label>
    ${flex ? `<label class="campo">Reposo caliente: <output id="fo"></output><input type="range" id="fx" min="${flex.flex[0]}" max="${flex.flex[1]}" step="30" value="${flex.est}"></label>` : ''}
    <ol class="plan" id="plan"></ol>
    <h2>Funciones que practicas</h2><p class="chips">${r.fun.filter(i => activa(F[i])).map(chipF).join('')}</p>
    <h2>Tus ajustes</h2><textarea id="nota" rows="3" aria-label="Tus ajustes para la próxima vez" placeholder="Qué cambiarías la próxima vez: humedad, núcleo, sal"></textarea>
    <button class="btn" id="hecha"></button>
  </section></div>`;
  let k = 1;
  const pinta = () => {
    $('#ing').innerHTML = r.ing.map(([q, u, n]) => { let c = q * k, un = u; if (un === 'kg' && c < 1) { c *= 1000; un = 'g'; } return `<li><b>${num(c)}${un === 'pza' || un === 'ramas' ? '' : ' ' + un}</b><span>${un === 'ramas' ? 'ramas de ' : ''}${n}</span></li>`; }).join('');
    $('#carga').textContent = k === 1 ? '' : `${k === 2 ? 'Reparte en más bandejas o piezas.' : 'Usa una pieza más chica.'} El tiempo depende del grosor, no del peso total. Máximo ${mod[3]} kg por bandeja y ${mod[4]} kg por horno.`;
  };
  $$('.esc button').forEach(b => b.onclick = () => { k = +b.dataset.k; $$('.esc button').forEach(x => x.setAttribute('aria-pressed', x === b)); pinta(); });
  pinta();
  const plan = () => {
    const fin = new Date($('#hora').value); if (isNaN(fin)) { $('#plan').innerHTML = '<li>Elige fecha y hora para calcular el plan.</li>'; return; }
    const pre = r.fases[0].t >= 60 ? 15 : 0;
    const ev = [['Empieza a preparar', r.prep], ...(pre ? [['Precalienta', pre]] : []), ...r.fases.map(f => [r.id === 'cena' ? 'Mete: ' + f.l.toLowerCase().replace('más ', '') : f.l, f.flex ? +$('#fx').value : f.est]), ...(r.fuera ? [[r.fuera.l, r.fuera.est]] : [])];
    let t = fin - ev.reduce((a, e) => a + e[1], 0) * 6e4;
    const fh = x => new Date(x).toLocaleString('es-MX', { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    const tarde = t < Date.now(); if (flex) $('#fo').textContent = dur(+$('#fx').value);
    $('#plan').innerHTML = (r.antes ? `<li><time>Un día antes</time><span>${r.antes}</span></li>` : '') + ev.map(([n, m]) => { const h = `<li><time>${fh(t)}</time><span>${n}</span></li>`; t += m * 6e4; return h; }).join('') + `<li class="fin"><time>${fh(t)}</time><span>Sirve</span></li>` + (tarde ? '<li class="tarde">Ya no alcanza el tiempo. Elige una hora más tarde.</li>' : '');
  };
  $('#hora').oninput = plan; if (flex) $('#fx').oninput = plan; plan();
  $('#wl').onclick = async e => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true', ok = await bloqueo(on); b.setAttribute('aria-pressed', ok); if (on && !ok) aviso('Este navegador no permite mantener la pantalla encendida.'); };
  const n = $('#nota'); n.value = S.notas[r.id] || ''; n.oninput = () => { S.notas[r.id] = n.value; guardar(); };
  const h = $('#hecha'), tx = () => h.textContent = S.hechas[r.id] ? 'Quitar marca de cocinada' : 'Marcar como cocinada'; tx();
  h.onclick = () => {
    const a = misFun().filter(f => usada(f.id)).length;
    if (S.hechas[r.id]) delete S.hechas[r.id]; else S.hechas[r.id] = Date.now();
    guardar(); tx(); const b = misFun().filter(f => usada(f.id)).length;
    aviso(S.hechas[r.id] ? `Cocinada. ${b > a ? `${b - a} funciones nuevas, ` : ''}${b} de ${misFun().length} usadas.` : 'Marca retirada.');
    $('.chips').innerHTML = r.fun.filter(i => activa(F[i])).map(chipF).join('');
  };
}

/* 4. Tablas */
function vTablas() {
  V.innerHTML = `<h1>Tablas</h1>
  <div class="dos"><section>
    <h2>Convertir una receta de horno casero</h2>
    <div class="conv"><label class="campo">Temperatura, °C<input id="ct" type="number" inputmode="numeric" min="100" max="280" value="180"></label><label class="campo">Tiempo, min<input id="cm" type="number" inputmode="numeric" min="5" max="600" value="60"></label></div>
    <div id="cr" aria-live="polite"></div>
    <p class="nota">Regla práctica para la primera prueba. Revisa al 75 % del tiempo y usa sonda si la pieza pasa de 3 cm.</p>
  </section><section>
    <h2>Temperatura de núcleo</h2>
    <table><thead><tr><th>Alimento</th><th>Punto</th><th>Mínimo USDA</th></tr></thead><tbody>${NUCLEO.map(([a, b, c]) => `<tr><td>${a}</td><td>${b} °C</td><td class="${c && b < c ? 'bajo' : ''}">${c ? c + ' °C' : 'No aplica'}</td></tr>`).join('')}</tbody></table>
    <p class="nota">En rojo: el punto culinario queda debajo del mínimo recomendado. Los cortes enteros a 63 °C llevan 3 minutos de reposo. Evita los puntos bajos con niños, embarazadas, adultos mayores o defensas bajas.</p>
  </section></div>
  <section><h2>Puntos de arranque</h2>
    <table class="arr"><thead><tr><th>Alimento</th><th>Modo</th><th>Cámara</th><th>Clima</th><th>Hasta</th></tr></thead><tbody>${ARRANQUE.map(([a, m, t, c, h]) => `<tr><td>${a}</td><td><span class="tag m-${m}">${MODO[m]}</span></td><td>${t} °C</td><td>${c || 'Saturado'}</td><td>${h}</td></tr>`).join('')}</tbody></table>
    <p class="nota">Una bandeja, producto refrigerado y cámara precalentada. Con carga llena sube el tiempo entre 10 y 20 %.</p></section>`;
  const c = () => {
    const t = +$('#ct').value, m = +$('#cm').value; if (!(t > 0 && m > 0)) { $('#cr').innerHTML = '<p>Escribe temperatura y tiempo.</p>'; return; }
    const f = (mo, tt, a, b, cl, us) => `<tr><td><span class="tag m-${mo}">${MODO[mo]}</span></td><td>${tt} °C</td><td>${cl}</td><td>${Math.round(m * a)} a ${Math.round(m * b)} min</td><td>${us}</td></tr>`;
    const cv = Math.max(30, t - 20), mx = Math.max(30, t - 10);
    $('#cr').innerHTML = `<table><tbody>${f('c', cv, .85, .95, 'Fast-Dry 50 a 100 %', 'Crujiente')}${f('x', mx, .7, .85, '40 a 60 %', 'Jugoso')}</tbody></table><p>Precalienta a ${Math.min(300, Math.round(cv * 1.2 / 5) * 5)} °C: 20 % arriba, dentro del rango de 15 a 25 % del manual.</p>`;
  };
  $('#ct').oninput = $('#cm').oninput = c; c();
}

/* 5. Mi horno */
function vHorno() {
  const c = S.cfg, m = MODELOS[c.modelo];
  V.innerHTML = `<h1>Mi horno</h1><p class="guia">Con estos datos la app ajusta recetas, límites y funciones.</p>
  <div class="dos"><section>
    <label class="campo">Modelo, en la placa inferior derecha<select id="mo">${Object.entries(MODELOS).map(([k, v]) => `<option value="${k}"${k === c.modelo ? ' selected' : ''}>${v[0]}</option>`).join('')}</select></label>
    <label class="sw"><input type="checkbox" id="hu"${c.humo ? ' checked' : ''}><span><b>Tiene Smokegrill</b><small>Busca el cartucho de humo o la opción de humo al precalentar.</small></span></label>
    <label class="sw"><input type="checkbox" id="ca"${c.caldera ? ' checked' : ''}><span><b>Tiene caldera de vapor</b><small>Si en modo vapor ves EcoVapor y TurboVapor, sí. CBEN lleva caldera; COEN es de vapor directo.</small></span></label>
    <h2>Límites de carga</h2><dl class="datos"><div><dt>Niveles</dt><dd>${m[1]}</dd></div><div><dt>Bandeja</dt><dd>GN ${m[2]}</dd></div><div><dt>Por bandeja</dt><dd>${m[3]} kg</dd></div><div><dt>Total</dt><dd>${m[4]} kg</dd></div></dl>
    <h2>Bandejas que sí necesitas</h2><ul class="si"><li>Perforada: vapor y verduras</li><li>Rejilla: asados, pollo y brisket</li><li>Lisa de aluminio, 2 cm: pan, galletas y papas</li><li>Honda, 6.5 a 10 cm: arroz, cochinita y jugos</li><li>Charola de grill: arrachera y marcado</li></ul>
  </section><section>
    <h2>Rutina de limpieza</h2><ol class="pasos"><li>Deja bajar la cámara a menos de 70 °C con Cool Down.</li><li>Retira restos del filtro del desagüe.</li><li>Elige el <a href="#/funciones/lavado">ciclo de lavado</a> según la grasa.</li><li>Limpia vidrio y junta con paño suave, sin abrasivos.</li><li>Deja la puerta entreabierta al terminar.</li></ol>
    <h2>Reglas que no se negocian</h2><ul class="no"><li>No cocines con alcohol: el manual lo prohíbe. Los vapores pueden encenderse. Evapora el vino en la estufa antes de agregarlo.</li><li>No metas líquidos calientes en niveles a más de 1.6 m de altura.</li><li>No metas leña, astillas ni pellets.</li><li>Si cae sal sobre el acero, enjuaga: lo corroe.</li><li>Abre la puerta despacio después de usar vapor.</li></ul>
    <h2>Si algo no sale</h2><table><tbody>${[['No dora', 'Agrega una fase final con Fast-Dry 100 % y separa las bandejas.'], ['Sale seco', 'Sube Autoclima 20 puntos o baja 15 °C la cámara. Revisa la posición de la sonda.'], ['Dora disparejo', 'Baja el ventilador un nivel y evita bandejas hondas para piezas bajas.'], ['La sonda acaba antes', 'Toca hueso, grasa o quedó salida. Clávala completa en otro punto.'], ['Verdura gris', 'Demasiado tiempo. Corta el vapor antes y pasa por hielo.']].map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join('')}</tbody></table>
    <h2>Fuentes</h2><p class="nota">Operación, límites de carga, precalentado, humo y lavado: guía de uso Lainox LA90028011 (Naboo y Compact by Naboo) y ficha de la gama Boosted. Mínimos de núcleo: USDA FSIS. Recetas, tiempos y puntos de arranque: criterio culinario de esta app, no de Lainox ni probados en tu equipo; ajústalos con tus notas. App personal, sin relación con Lainox.</p>
    <button class="lig" id="exp">Exportar mi avance</button> <button class="lig" id="imp">Importar</button><input type="file" id="arch" accept="application/json" hidden>
  </section></div>`;
  $('#mo').onchange = e => { c.modelo = e.target.value; guardar(); vHorno(); };
  $('#hu').onchange = e => { c.humo = e.target.checked; guardar(); aviso(c.humo ? 'Humo activado en las recetas' : 'Las recetas muestran la alternativa sin humo'); };
  $('#ca').onchange = e => { c.caldera = e.target.checked; guardar(); aviso('Guardado'); };
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'horno-avance.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e3); };
  $('#imp').onclick = () => $('#arch').click();
  $('#arch').onchange = async e => {
    try {
      const g = JSON.parse(await e.target.files[0].text()); if (!g || typeof g.hechas !== 'object' || typeof g.cfg !== 'object') throw 0;
      const modelo = MODELOS[g.cfg.modelo] ? g.cfg.modelo : 'otro';
      S = { hechas: { ...g.hechas }, fun: { ...g.fun }, notas: { ...g.notas }, cfg: { modelo, humo: !!g.cfg.humo, caldera: !!g.cfg.caldera }, x: S.x };
      guardar(); vHorno(); aviso('Avance importado');
    } catch { aviso('Ese archivo no es un avance exportado desde esta app.'); }
  };
}

ir();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
