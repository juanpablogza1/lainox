// Réplica del panel de 7" con una perilla. Lo visible en la foto se copia; lo demás se marca como no confirmado.
import { ico } from './iconos.js';
const F = c => c * 1.8 + 32;
let gr = 'F';
export const unidad = u => gr = u;
// fino = 1 redondea a 1 grado (núcleo); si no, a 5 (cámara).
export function tmp(c, fino) {
  if (gr === 'C') return Math.round(c) + '\u00a0°C';
  const f = F(c); return (fino || f < 270 && Math.abs(f - Math.round(f / 5) * 5) > .1 && c % 1 === 0 && c <= 130 ? Math.round(f) : f > 565 ? Math.min(572, Math.round(f)) : Math.round(f / 5) * 5) + '\u00a0°F';
}
// Convierte los °C escritos en los textos. "d°C" es una diferencia, no una lectura.
export const tx = s => (gr === 'F' ? s : s.replace(/(\d+)[\u00a0 ]°F/g, (_, n) => Math.round((n - 32) / 1.8) + '\u00a0°C')).replace(/(\d+)((?:,| a| y| o)? )?(\d+)?[\u00a0 ]?(d?)°C/g, (m, a, sep, b, d) => {
  if (gr === 'C') return m.replace('d°C', '°C');
  const f = n => d ? Math.round(n * 1.8) : +tmp(+n, 1).replace(/\D/g, ''); const q = n => { const v = f(n); return d || v < 270 ? v : v > 565 && v < 575 ? 572 : Math.round(v / 5) * 5; };
  if (b && !d && +a < 25) return `${a}${sep || ' '}${q(b)}\u00a0°F`;
  return b ? `${q(a)}${sep || ' '}${q(b)}\u00a0°F` : `${q(a)}\u00a0°F`;
});

const COIL = '<svg viewBox="0 0 40 34" class="p-g"><path d="M3 30h5V9q0-5 3-5t3 5v16q0 5 3 5t3-5V9q0-5 3-5t3 5v16q0 5 3 5t3-5V9q0-5 3-5" /></svg>';
const NUBE = '<svg viewBox="0 0 40 34" class="p-g p-az"><path d="M12 30a6 6 0 0 1-3-11 7 7 0 0 1 11-6 7 7 0 0 1 11 6 6 6 0 0 1-3 11q-4 2-8-1-4 3-8 1zM13 3v5M20 1v6M27 3v5"/></svg>';
const dur = m => m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}` : `${m}'`;

export const ZONAS = {
  barra: ['wifi-high', 'Barra de estado', 'WiFi, nube, sincronización, registro HACCP y la hora. Los tuyos aparecen encendidos: el horno ya está en línea.'],
  manual: ['hand', 'Modo manual', 'La mano indica que estás en Manual: tú pones los valores y corre una sola fase.'],
  reloj: ['timer', 'Reloj superior', 'En tu foto marca 22 minutos mientras la barra marca 2. Parece ser el tiempo total de la cocción.', 1],
  c: ['coil', 'CONVECTION', 'Aire seco. Para sellar, dorar y dejar pieles crujientes.'],
  v: ['cloud', 'STEAM', 'Vapor hasta 266 °F. Para pescado, bolsas al vacío y verduras. No dora.'],
  x: ['combi', 'COMBI', 'Aire más la humedad que tú elijas. Para jugo, colágeno y piezas grandes.'],
  temp: ['thermometer-hot', 'Temperatura', 'Desliza la barra roja. El número blanco es lo que pediste; el rojo, lo que hay ahora en la cámara.'],
  tiempo: ['timer', 'Tiempo', 'Toca el reloj y desliza. Al llegar a cero, se detiene y suena.'],
  sonda: ['crosshair', 'Sonda', 'Toca la aguja y la barra cambia de minutos a temperatura del centro. El horno se detiene cuando la carne llega, no cuando pasa el tiempo.'],
  clima: ['wind', 'Fast Dry o humedad', 'En CONVECTION es Fast Dry: 100 % saca toda la humedad. En COMBI, la misma barra fija el porcentaje de humedad.'],
  fan: ['fan', 'Velocidad del ventilador', 'Dos puntos, dos velocidades. El chico es suave y baja la potencia; el grande es fuerte y dora.'],
  fani: ['fan', 'Ventilador intermitente', 'Aire por pulsos. Para esperar caliente sin secar y para cosas muy delicadas.'],
  hum: ['drop', 'Humidificador manual', 'Un golpe de agua cuando tú lo tocas. Úsalo si la superficie se seca antes de tiempo.'],
  puerta: ['door-open', 'Puerta con flecha', 'El manual no la explica. Por el dibujo, ventila o enfría la cámara. Pruébala con el horno vacío.', 1],
  preheat: ['coil', 'PREHEAT', 'Calienta la cámara vacía antes de meter la carne. Apunta 20 % arriba de tu temperatura.'],
  plus: ['plus', 'PLUS', 'Abre funciones extra. No tengo confirmado qué trae tu versión: busca ahí mantenimiento, humo o Delta T.', 1],
  mynaboo: ['house', 'My Naboo', 'Todas las recetas guardadas. Para usar una, arrástrala a la pantalla de inicio.'],
  stop: ['stop', 'STOP', 'Termina la cocción. Mientras no la uses, puedes mover cualquier barra en marcha.'],
  ayuda: ['question', 'Ayuda', 'Explicación del propio horno para la pantalla en la que estás.'],
  perilla: ['power', 'La perilla', 'Mantenla presionada 5 segundos para encender. Gírala para moverte entre opciones y presiónala para elegir.']
};

// s: {m, t(°C), h|fd, v, n|min, bolsa}. num: muestra el orden en que se ajusta. vivo: barras arrastrables.
export function panel(s, { num = false, vivo = false, hl = '' } = {}) {
  const T = s.t, sonda = s.n !== undefined && s.n !== null, cl = s.m === 'c' ? s.fd ?? 0 : s.m === 'v' ? 100 : s.h, m = s.m === 'h' ? 'x' : s.m;
  const z = (id, html, c = '') => `<${vivo ? 'button type="button"' : 'div'} class="z ${c}${hl === id ? ' hl' : ''}" data-z="${id}"${vivo ? ` aria-label="${ZONAS[id][1]}"` : ''}>${html}</${vivo ? 'button' : 'div'}>`;
  const n = k => num ? `<b class="nn">${k}</b>` : '';
  const barra = (id, pct, col, a) => `<div class="p-b" style="--p:${Math.max(0, Math.min(100, pct))}%;--c:${col}">${vivo ? `<input type="range" data-b="${id}" min="${a[0]}" max="${a[1]}" step="${a[2]}" value="${a[3]}" aria-label="${ZONAS[id === 'tn' ? sonda ? 'sonda' : 'tiempo' : id][1]}">` : ''}</div>`;
  const u = gr === 'F', tv = u ? Math.round(F(T)) : Math.round(T), nv = sonda ? u ? Math.round(F(s.n)) : Math.round(s.n) : s.min;
  return `<div class="horno"><div class="vidrio"><div class="pan${vivo ? ' vivo' : ''}">
    ${z('barra', `<span>${ico('wifi-high')}${ico('cloud')}${ico('arrows-clockwise')}</span><span>8:21 PM</span><span></span>`, 'p-st')}
    <div class="p-r2">${z('manual', ico('hand'))}<span></span>${z('reloj', ico('timer') + `<span>${sonda ? '∞' : dur(s.min || 0)}</span>`)}</div>
    <div class="p-mod">${n(1)}${[['c', COIL, 'CONVECTION'], ['v', NUBE, 'STEAM'], ['x', `<span class="p-2">${COIL}${NUBE}</span>`, 'COMBI']].map(([k, i, t]) => z(k, `${i}<span>${t}</span>`, m === k ? 'on' : '')).join('')}</div>
    <div class="p-f${hl === 'temp' ? ' hl' : ''}">${n(2)}${z('temp', ico('thermometer-hot'), 'p-i rojo')}<div class="p-c">${barra('temp', m === 'v' ? (T - 30) : (T - 30) / 2.7, '#FF5F66', u ? [86, m === 'v' ? 266 : 572, 1, tv] : [30, m === 'v' ? 130 : 300, 1, tv])}<span>${tmp(T, 1).replace('\u00a0', '')}</span></div><em>${tmp(T, 1).replace('\u00a0', '')}</em></div>
    <div class="p-f">${n(3)}<div class="p-i2">${z('tiempo', ico('timer'), sonda ? '' : 'on')}${z('sonda', ico('crosshair'), sonda ? 'on' : '')}</div><div class="p-c">${barra('tn', sonda ? (s.n - 20) / .8 : Math.min(100, (s.min || 0) / (s.min > 180 ? 12 : 1.8)), '#fff', sonda ? u ? [68, 212, 1, nv] : [20, 100, 1, nv] : [0, 180, 1, Math.min(180, nv || 0)])}<span>${sonda ? tmp(s.n, 1).replace('\u00a0', '') : dur(s.min || 0)}</span></div><em class="b">${sonda ? 'centro' : ''}</em></div>
    <div class="p-f">${n(4)}${z('clima', m === 'c' ? ico('wind') + '<i>FAST DRY</i>' : ico('drop') + '<i>HUMEDAD</i>', 'p-i cian')}<div class="p-c">${barra('clima', cl, '#1FE3E8', [0, 100, 5, cl])}<span>${cl}%</span></div><em></em></div>
    <div class="p-f">${n(5)}<div class="p-i2">${z('fan', ico('fan'), s.v !== 'i' ? 'on' : '')}${z('fani', ico('fan') + '<i>•••</i>', s.v === 'i' ? 'on' : '')}</div><div class="p-c p-pts">${[1, 2].map(k => `<${vivo ? 'button type="button"' : 'span'} class="pto p${k}${s.v === k ? ' on' : ''}" data-v="${k}"${vivo ? ` aria-label="Velocidad ${k}"` : ''}></${vivo ? 'button' : 'span'}>`).join('')}</div><em></em></div>
    <div class="p-ac"><span></span>${z('hum', ico('drop') + ico('hand'))}${z('puerta', ico('door-open'))}${z('preheat', ico('coil') + '<i>PREHEAT</i>', s.pre ? 'on' : '')}${z('plus', ico('caret-left', 'abajo') + '<i>PLUS</i>')}</div>
    <div class="p-pie">${z('mynaboo', 'My Naboo')}${z('stop', 'STOP', 'rojo')}${z('ayuda', ico('question'))}</div>
  </div></div>${z('perilla', '<span class="aro"><span class="bot">' + ico('power') + '</span></span>', 'per')}</div>`;
}

// Lista de los cinco ajustes, numerada igual que el panel
export function ajustes(f) {
  const m = { c: ['coil', 'calor', 'CONVECTION'], v: ['cloud', 'frio', 'STEAM'], x: ['combi', 'mixto', 'COMBI'], h: ['combi', 'mixto', 'COMBI'] }[f.m];
  return `<ol class="aj">${[m, ['thermometer-hot', 'calor', tmp(f.t)], f.n ? ['crosshair', 'sonda', `Sonda a ${tmp(f.n, 1)}`] : ['timer', 'reposo', dur(f.min)],
  f.m === 'c' ? ['wind', 'calor', `Fast Dry ${f.fd ?? 0}\u00a0%`] : ['drop', 'frio', f.m === 'v' ? 'Humedad automática' : `Humedad ${f.h}\u00a0%`],
  ['fan', 'aire', f.v === 'i' ? 'Aire intermitente' : f.v === 1 ? 'Punto chico' : 'Punto grande']].map(([i, c, t]) => `<li class="k-${c}">${ico(i)}<span>${t}</span></li>`).join('')}</ol>`;
}

export const LECCIONES = [
  { id: 'sellar', n: 'Sellar un bistec', i: 'flame', c: 'calor', f0: { m: 'x', t: 160, h: 50, v: 1, min: 20 }, p: [['c', 'Toca CONVECTION para tener aire seco.', s => s.m === 'c'], ['temp', 'Sube la temperatura a 550 °F.', s => F(s.t) >= 545], ['clima', 'Lleva Fast Dry a 100 %. Sin humedad hay costra.', s => s.fd === 100], ['fan', 'Toca el punto grande: aire fuerte.', s => s.v === 2], ['preheat', 'Toca PREHEAT con el horno vacío.', s => s.pre]] },
  { id: 'sonda', n: 'Parar por temperatura', i: 'crosshair', c: 'sonda', f0: { m: 'x', t: 110, h: 30, v: 1, min: 30 }, p: [['sonda', 'Toca la aguja, abajo del reloj.', s => s.n !== null], ['tn', 'Desliza hasta 131 °F: medio rojo.', s => s.n !== null && Math.abs(F(s.n) - 131) <= 2.5]] },
  { id: 'lento', n: 'Cocer lento con humedad', i: 'combi', c: 'mixto', f0: { m: 'c', t: 215, fd: 100, h: 0, v: 2, min: 20 }, p: [['x', 'Toca COMBI para mezclar aire y vapor.', s => s.m === 'x'], ['temp', 'Baja la temperatura a 230 °F.', s => Math.abs(F(s.t) - 230) <= 5], ['clima', 'La barra ahora es humedad. Ponla en 30 %.', s => s.h === 30], ['fan', 'Toca el punto chico: aire suave.', s => s.v === 1]] },
  { id: 'vapor', n: 'Pescado al vapor', i: 'fish', c: 'frio', f0: { m: 'c', t: 180, fd: 0, h: 0, v: 2, min: 20 }, p: [['v', 'Toca STEAM.', s => s.m === 'v'], ['temp', 'Baja a 160 °F. Más calor lo reseca.', s => Math.abs(F(s.t) - 160) <= 4], ['sonda', 'Toca la aguja para usar la sonda.', s => s.n !== null], ['fan', 'Punto chico, aire suave.', s => s.v === 1]] },
  { id: 'esperar', n: 'Mantener caliente', i: 'moon', c: 'noche', f0: { m: 'x', t: 115, h: 85, v: 1, min: 0 }, p: [['temp', 'Baja a 150 °F. Nunca menos de 140 °F.', s => F(s.t) >= 145 && F(s.t) <= 155], ['clima', 'Deja la humedad en 60 %.', s => s.h === 60], ['fani', 'Toca el ventilador con puntos: intermitente.', s => s.v === 'i']] }
];
