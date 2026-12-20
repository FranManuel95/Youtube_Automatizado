// Acabado de decorados (reutilizable en todas las historias): nubes con volumen, destellos en el agua, rayos de luz,
// textura de arena o tierra, matas de primer término y sombras en el suelo. Todo vectorial y determinista, sin IA.
import React from 'react';
import {TINTA} from './piezas';

const rnd = (i: number) => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const f1 = (n: number) => n.toFixed(1);

/** nube con volumen: base plana, panza en sombra y brillo arriba; contorno único. vel = px por fotograma */
export const Nube: React.FC<{x: number; y: number; esc?: number; f?: number; vel?: number; ancho?: number; tono?: 'dia' | 'tarde' | 'noche';
  semilla?: number; op?: number}> = ({x, y, esc = 1, f = 0, vel = 0.2, ancho = 1300, tono = 'dia', semilla = 1, op = 1}) => {
  const col = tono === 'tarde' ? ['#FFE9D6', '#F2B89A', '#FFF8EE'] : tono === 'noche' ? ['#46557A', '#2E3A5A', '#6A7AA0'] : ['#FFFFFF', '#D6E6F2', '#FFFFFF'];
  const bolas = Array.from({length: 6}, (_, i) => {
    const bx = -150 + i * 60 + (rnd(semilla * 7 + i) - 0.5) * 30;
    const r = 52 + rnd(semilla * 3 + i) * 40 - Math.abs(i - 2.5) * 8;
    return [bx, -r * 0.55, r] as const;
  });
  const dx = ((x + f * vel + 300) % ancho + ancho) % ancho - 300;
  const forma = (k: number) => (
    <>
      {bolas.map(([bx, by, r], i) => <circle key={i} cx={bx} cy={by} r={r + k} />)}
      <rect x={-200 - k} y={-30 - k} width={400 + k * 2} height={34 + k * 2} rx={17} />
    </>
  );
  return (
    <g transform={`translate(${f1(dx)} ${y}) scale(${esc})`} opacity={op}>
      <g fill={TINTA} opacity={0.9}>{forma(5)}</g>
      <g fill={col[0]}>{forma(0)}</g>
      {/* panza en sombra */}
      <path d="M-196,-18 Q0,-48 196,-18 L196,4 L-196,4 Z" fill={col[1]} opacity={0.9} />
      {/* brillos */}
      {bolas.slice(1, 4).map(([bx, by, r], i) => <ellipse key={i} cx={bx - r * 0.25} cy={by - r * 0.45} rx={r * 0.35} ry={r * 0.18} fill={col[2]} opacity={0.7} />)}
    </g>
  );
};

/** destellos del sol en el agua: estrellitas que se encienden y apagan */
export const Destellos: React.FC<{x0?: number; x1?: number; y0: number; y1: number; n?: number; f: number; semilla?: number; color?: string;
  tam?: number}> = ({x0 = 0, x1 = 1080, y0, y1, n = 24, f, semilla = 3, color = '#FFFFFF', tam = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const per = 40 + rnd(semilla + i * 5) * 50;
      const fase = ((f + rnd(semilla + i) * per) % per) / per;
      const a = Math.max(0, Math.sin(fase * Math.PI));
      if (a < 0.05) return null;
      const x = x0 + rnd(semilla * 13 + i) * (x1 - x0), y = y0 + rnd(semilla * 29 + i) * (y1 - y0);
      const r = (5 + rnd(i + 9) * 7) * a * tam * (0.6 + 0.4 * (y - y0) / Math.max(1, y1 - y0));
      return <path key={i} d={`M${f1(x - r * 2)},${f1(y)} Q${f1(x)},${f1(y)} ${f1(x)},${f1(y - r)} Q${f1(x)},${f1(y)} ${f1(x + r * 2)},${f1(y)} Q${f1(x)},${f1(y)} ${f1(x)},${f1(y + r)} Q${f1(x)},${f1(y)} ${f1(x - r * 2)},${f1(y)} Z`}
        fill={color} opacity={0.9 * a} />;
    })}
  </g>
);

/** rayos de luz que salen de (cx, cy), muy suaves, girando despacio */
export const RayosLuz: React.FC<{cx: number; cy: number; n?: number; largo?: number; op?: number; f?: number; color?: string; abre?: number}> = (
  {cx, cy, n = 9, largo = 1400, op = 0.16, f = 0, color = '#FFF6D8', abre = 7}) => {
  const id = `rl${Math.round(cx)}${Math.round(cy)}`;
  return (
    <g>
      <defs>
        <radialGradient id={id} cx={cx} cy={cy} r={largo} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity={1} /><stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * 360 + f * 0.05 + rnd(i) * 10;
        const w = abre * (0.6 + rnd(i + 4));
        return <path key={i} d={`M${cx},${cy} L${f1(cx + Math.cos((a - w) / 57.3) * largo)},${f1(cy + Math.sin((a - w) / 57.3) * largo)} L${f1(cx + Math.cos((a + w) / 57.3) * largo)},${f1(cy + Math.sin((a + w) / 57.3) * largo)} Z`}
          fill={`url(#${id})`} opacity={op} />;
      })}
    </g>
  );
};

/** textura de arena o tierra: motas y ondas pequeñas (estática) */
export const Grano: React.FC<{y0: number; y1: number; n?: number; semilla?: number; claro?: string; oscuro?: string; ondas?: boolean}> = (
  {y0, y1, n = 160, semilla = 5, claro = '#FFF6E0', oscuro = '#C9AE7E', ondas = true}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const x = rnd(semilla + i * 3) * 1080, y = y0 + Math.pow(rnd(semilla * 7 + i), 0.8) * (y1 - y0);
      const r = 1.5 + rnd(i + semilla) * 3 * (0.5 + (y - y0) / Math.max(1, y1 - y0));
      return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={i % 3 ? oscuro : claro} opacity={0.55} />;
    })}
    {ondas ? Array.from({length: 18}, (_, i) => {
      const x = rnd(semilla * 5 + i) * 1000, y = y0 + 40 + rnd(semilla * 11 + i) * (y1 - y0 - 40);
      const w = 40 + rnd(i * 7) * 60 * (0.6 + (y - y0) / Math.max(1, y1 - y0));
      return <path key={`o${i}`} d={`M${f1(x)},${f1(y)} q${f1(w / 2)},-8 ${f1(w)},0`} stroke={oscuro} strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />;
    }) : null}
  </g>
);

/** mata de hierba / hojas oscuras en primer término (para dar profundidad en una esquina) */
export const MataPrimerTermino: React.FC<{x: number; y: number; esc?: number; f?: number; color?: string; espejo?: boolean}> = (
  {x, y, esc = 1, f = 0, color = '#1E3A2A', espejo}) => (
  <g transform={`translate(${x} ${y}) scale(${(espejo ? -1 : 1) * esc} ${esc})`}>
    {Array.from({length: 9}, (_, i) => {
      const a = -70 + i * 17 + Math.sin(f / 20 + i) * 3;
      const l = 220 + rnd(i + 3) * 160;
      const ex = Math.cos((a - 90) / 57.3) * l, ey = Math.sin((a - 90) / 57.3) * l;
      return <path key={i} d={`M-14,0 Q${f1(ex * 0.3 - 10)},${f1(ey * 0.6)} ${f1(ex)},${f1(ey)} Q${f1(ex * 0.3 + 14)},${f1(ey * 0.55)} 14,0 Z`} fill={color}
        stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />;
    })}
  </g>
);

/** sombra en el suelo, alargada hacia el lado contrario a la luz */
export const SombraSuelo: React.FC<{cx: number; cy: number; rx: number; ry?: number; dx?: number; op?: number; color?: string}> = (
  {cx, cy, rx, ry = rx * 0.14, dx = 0, op = 0.22, color = '#1B1030'}) => (
  <ellipse cx={cx + dx} cy={cy} rx={rx} ry={ry} fill={color} opacity={op} />
);

/** neblina horizontal (aire entre el fondo y el primer plano) */
export const Neblina: React.FC<{y: number; alto?: number; color?: string; op?: number}> = ({y, alto = 140, color = '#FFFFFF', op = 0.35}) => {
  const id = `nb${Math.round(y)}${Math.round(alto)}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0} /><stop offset="0.5" stopColor={color} stopOpacity={op} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-100} y={y - alto / 2} width={1280} height={alto} fill={`url(#${id})`} />
    </g>
  );
};
