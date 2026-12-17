// Biblioteca genérica de animación (no ligada a una historia): efectos de las interacciones entre mascotas.
// Los elementos genéricos (fx, prop, transicion, infografías) están en biblioteca_elementos.tsx.
import React from 'react';
import {interpolate} from 'remotion';
import type {ClaseInteraccion} from './movimiento';

const TINTA = '#1B1530';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const rnd = (n: number) => { const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
type Pos = {x: number; cab: number; esc: number};

export const Estallido: React.FC<{x: number; y: number; r: number; color?: string; puntas?: number; giro?: number}> = (
  {x, y, r, color = '#FFE14D', puntas = 12, giro = 0}) => {
  const pts = Array.from({length: puntas * 2}, (_, i) => {
    const ang = (i / (puntas * 2)) * Math.PI * 2 + giro, rr = i % 2 ? r * 0.55 : r;
    return `${(x + rr * Math.cos(ang)).toFixed(1)} ${(y + rr * Math.sin(ang)).toFixed(1)}`;
  });
  return <path d={`M ${pts.join(' L ')} Z`} fill={color} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />;
};

const Texto: React.FC<{t: string; x: number; y: number; size: number; rot?: number; color?: string}> = ({t, x, y, size, rot = 0, color = '#fff'}) => (
  <text x={x} y={y} fontSize={size} fontWeight={900} fontFamily="'Arial Black', sans-serif" fill={color} stroke={TINTA} strokeWidth={size / 7}
    paintOrder="stroke" textAnchor="middle" transform={`rotate(${rot} ${x} ${y})`}>{t}</text>);

const Corazon: React.FC<{x: number; y: number; r: number; op?: number}> = ({x, y, r, op = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${r / 50})`} d="M 0 18 C -60 -20 -40 -70 0 -40 C 40 -70 60 -20 0 18 Z" fill="#FF3B6B" stroke={TINTA}
    strokeWidth={7} opacity={op} />);

// nube de pelea cómica: polvo que gira con brazos, piernas, estrellas y onomatopeyas
export const NubePelea: React.FC<{x: number; y: number; a: number; esc: number; colores?: string[]}> = ({x, y, a, esc, colores = ['#2EC4F1', '#7D7AA6', '#FF8A1F']}) => {
  const r = 260 * esc;
  return (
    <g>
      {Array.from({length: 9}, (_, i) => {
        const ang = (i / 9) * Math.PI * 2 + a * 0.3;
        return <circle key={i} cx={x + Math.cos(ang) * r * 0.55} cy={y + Math.sin(ang) * r * 0.4} r={r * (0.42 + 0.1 * rnd(i + Math.floor(a / 3)))} fill="#EFE7D8" stroke={TINTA} strokeWidth={8} />;
      })}
      {Array.from({length: 9}, (_, i) => {
        const ang = (i / 9) * Math.PI * 2 + a * 0.3;
        return <circle key={`c${i}`} cx={x + Math.cos(ang) * r * 0.55} cy={y + Math.sin(ang) * r * 0.4} r={r * (0.42 + 0.1 * rnd(i + Math.floor(a / 3))) - 8} fill="#EFE7D8" />;
      })}
      {Array.from({length: 5}, (_, i) => {
        const ang = rnd(Math.floor(a / 4) * 7 + i) * Math.PI * 2, d = r * 0.85;
        const px = x + Math.cos(ang) * d, py = y + Math.sin(ang) * d * 0.7;
        const c = colores[i % colores.length];
        return i % 2 ? (
          <g key={`b${i}`}>
            <path d={`M ${x + Math.cos(ang) * d * 0.5} ${y + Math.sin(ang) * d * 0.35} L ${px} ${py}`} stroke={TINTA} strokeWidth={34 * esc + 12} strokeLinecap="round" />
            <path d={`M ${x + Math.cos(ang) * d * 0.5} ${y + Math.sin(ang) * d * 0.35} L ${px} ${py}`} stroke={c} strokeWidth={34 * esc} strokeLinecap="round" />
            <circle cx={px} cy={py} r={44 * esc} fill="#fff" stroke={TINTA} strokeWidth={7} />
          </g>
        ) : (
          <g key={`b${i}`}>
            <path d={`M ${x + Math.cos(ang) * d * 0.5} ${y + Math.sin(ang) * d * 0.35} L ${px} ${py}`} stroke={TINTA} strokeWidth={30 * esc + 12} strokeLinecap="round" />
            <path d={`M ${x + Math.cos(ang) * d * 0.5} ${y + Math.sin(ang) * d * 0.35} L ${px} ${py}`} stroke={c} strokeWidth={30 * esc} strokeLinecap="round" />
            <ellipse cx={px} cy={py} rx={50 * esc} ry={28 * esc} fill="#2B2350" stroke={TINTA} strokeWidth={7} transform={`rotate(${(ang * 180) / Math.PI} ${px} ${py})`} />
          </g>);
      })}
      {[0, 1, 2].map((i) => {
        const ang = a * 0.4 + i * 2.1;
        return <path key={`s${i}`} transform={`translate(${x + Math.cos(ang) * r * 0.9} ${y - r * 0.6 + Math.sin(ang) * 40}) scale(${2.2 * esc + 0.6})`} fill="#FFD23F" stroke={TINTA}
          strokeWidth={3} d="M 0 -14 L 4 -4 L 14 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -14 -4 L -4 -4 Z" />;
      })}
      <Texto t={['¡PAF!', '¡ZAS!', '¡POW!', '¡BONK!'][Math.floor(a / 9) % 4]} x={x + (rnd(Math.floor(a / 9)) - 0.5) * r} y={y - r * 0.75} size={110 * esc + 30}
        rot={(rnd(Math.floor(a / 9) + 3) - 0.5) * 30} color="#FFD23F" />
    </g>);
};

export const EfectoInteraccion: React.FC<{clase: ClaseInteraccion; a: Pos; b: Pos; f: number; en: number; fin: number}> = ({clase, a, b, f, en, fin}) => {
  const t = f - en;
  const mx = (a.x + b.x) / 2, esc = (a.esc + b.esc) / 2;
  switch (clase) {
    case 'choca': {
      const golpe = 10;
      if (t < golpe || t > golpe + 14) return null;
      const k = t - golpe, s = interpolate(k, [0, 3, 14], [0.3, 1.2, 0.9], cl), op = interpolate(k, [8, 14], [1, 0], cl);
      const y = Math.min(a.cab, b.cab) - 250 * esc;
      return (
        <g opacity={op}>
          <Estallido x={mx} y={y} r={150 * esc * s + 30} giro={k * 0.05} />
          <Texto t="¡CHOCA!" x={mx} y={y - 170 * esc - 30} size={90 * esc + 20} rot={-8} color="#FF4D6D" />
        </g>);
    }
    case 'abrazo': return (
      <g>
        {[0, 1, 2, 3].map((i) => { const u = ((t + i * 11) % 44) / 44; return <Corazon key={i} x={mx + (i - 1.5) * 90 * esc + 25 * Math.sin(u * 6)} y={Math.min(a.cab, b.cab) - 120 * esc - u * 300} r={40 * esc + 10} op={1 - u} />; })}
      </g>);
    case 'empujon': {
      const golpe = 7;
      if (t < golpe || t > golpe + 12) return null;
      const k = t - golpe, op = interpolate(k, [6, 12], [1, 0], cl);
      const dir = b.x >= a.x ? 1 : -1, x = b.x - dir * 120 * b.esc, y = b.cab + 120 * b.esc;
      return (
        <g opacity={op} stroke={TINTA} strokeWidth={10} strokeLinecap="round">
          {[-60, 0, 60].map((d, i) => <path key={d} d={`M ${x + dir * 40} ${y + d} l ${dir * (90 + 20 * i)} ${d * 0.4}`} />)}
          <Texto t="¡ZAS!" x={x + dir * 160} y={y - 120} size={90 * b.esc + 20} rot={dir * 10} color="#FFD23F" />
        </g>);
    }
    case 'pelea': {
      if (t < 4 || f >= fin) return null;
      const s = interpolate(t, [4, 10], [0.4, 1], cl);
      return <g transform={`translate(${mx} ${a.cab + 200 * esc}) scale(${s}) translate(${-mx} ${-(a.cab + 200 * esc)})`}><NubePelea x={mx} y={a.cab + 200 * esc} a={t} esc={esc * 1.5} /></g>;
    }
    default: return null;
  }
};
