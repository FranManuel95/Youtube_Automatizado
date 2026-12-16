// Piezas de la versión 2 del Short 05 (Paricutín), reutilizables:
//   cifra  · número gigante que entra de golpe (6 DÍAS, +400 METROS…) con onda expansiva
//   lava   · río de lava que avanza por el suelo (persecución); el frente «persigue» oscilando
//   tapon  · gag del sombrero de paja tapando la grieta: se hincha, sale humo por debajo y sale disparado
//   cae    · objeto que cae del cielo sobre la cabeza de una mascota (piedra que rebota o sombrero que vuelve)
// Todo vectorial y determinista (sin aleatoriedad real).
import React from 'react';
import {interpolate} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import type {Marca, Quien} from './tipos';

const fuente = {fontFamily: 'Inter'} as const;
const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;

export type ElementoVolcan2 =
  // cifra gigante; y = centro del número; sub = rótulo debajo
  | {tipo: 'cifra'; texto: string; sub?: string; y?: number; size?: number; color?: string; rot?: number}
  // río de lava desde de_x hasta a_x (frente) en dur fotogramas; y = nivel del suelo; alto = espesor
  | {tipo: 'lava'; de_x: number; a_x: number; y?: number; alto?: number; dur?: number}
  // sombrero tapando la grieta en (x, y = suelo); despega = sale volando
  | {tipo: 'tapon'; x: number; y?: number; esc?: number; despega: Marca}
  // objeto que cae sobre la cabeza de `quien` y llega en `impacto`
  | {tipo: 'cae'; objeto: 'piedra' | 'sombrero'; quien: Quien; impacto: Marca; desde_x?: number};

type Pos = {x: number; cab: number; esc: number};
export type CtxVolcan2 = {R: (m: string) => number; pos: (q: Quien) => Pos; tm: (fr: number) => number; suelo: number};

// --- cifra gigante ---
export const Cifra: React.FC<{t: string; sub?: string; f: number; en: number; fin: number; y?: number; size?: number; color?: string; rot?: number}> = (
  {t, sub, f, en, fin, y = 330, size = 230, color = '#FFD23F', rot = -4}) => {
  const a = f - en;
  const s = interpolate(a, [0, 5, 9, 13], [3.2, 0.88, 1.06, 1], cl);
  const op = interpolate(a, [0, 2], [0, 1], cl) * interpolate(f, [fin - 5, fin], [1, 0], cl);
  const onda = interpolate(a, [3, 18], [0, 1], cl);
  const temb = 7 * Math.exp(-a / 5) * Math.sin(a * 3);
  const sa = interpolate(a, [6, 11, 14], [0, 1.15, 1], cl);
  return (
    <div style={{position: 'absolute', left: 540, top: y, width: 0, height: 0, opacity: op}}>
      {onda > 0 && onda < 1 && (
        <svg width={1200} height={700} viewBox="-600 -350 1200 700" style={{position: 'absolute', left: -600, top: -350}}>
          <ellipse cx={0} cy={0} rx={160 + onda * 420} ry={90 + onda * 210} fill="none" stroke="#fff" strokeWidth={22 * (1 - onda)} opacity={1 - onda} />
        </svg>
      )}
      <div style={{position: 'absolute', transform: `translate(-50%, -50%) translate(${temb}px, 0) rotate(${rot}deg) scale(${s})`,
        ...fuente, fontWeight: 900, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${size * 0.075}px ${TINTA}`, paintOrder: 'stroke',
        whiteSpace: 'nowrap', letterSpacing: -6, textShadow: `0 ${size * 0.05}px 0 ${TINTA}`}}>{t}</div>
      {sub && (
        <div style={{position: 'absolute', top: size * 0.55, transform: `translate(-50%, 0) rotate(${rot}deg) scale(${sa})`, ...fuente, fontWeight: 900,
          fontSize: size * 0.3, color: '#fff', background: TINTA, padding: '6px 22px', borderRadius: 10, whiteSpace: 'nowrap', letterSpacing: 1}}>{sub}</div>
      )}
    </div>
  );
};

// --- río de lava que avanza por el suelo ---
export const Lava: React.FC<{deX: number; aX: number; y: number; alto: number; dur: number; f: number; en: number}> = (
  {deX, aX, y, alto, dur, f, en}) => {
  const a = f - en;
  const dir = aX >= deX ? 1 : -1;
  const av = interpolate(a, [0, dur], [0, 1], {...cl, easing: (t) => 1 - (1 - t) ** 2});
  // al llegar, el frente sigue «empujando» con oleadas (persecución que casi los alcanza)
  const empuje = av >= 1 ? 45 * Math.sin((a - dur) / 9) - 20 : 0;
  const frente = deX + (aX - deX) * av + dir * empuje;
  const atras = frente - dir * 3200;
  const pts: string[] = [];
  const N = 46;
  for (let k = 0; k <= N; k++) {
    const u = k / N;
    const xx = atras + (frente - atras) * u;
    const morro = u > 0.9 ? Math.sin(((u - 0.9) / 0.1) * Math.PI / 2) : 0;
    const yy = y - alto * (1 + 0.35 * morro) - 10 * Math.sin(xx / 55 + a * 0.3) - 6 * Math.sin(xx / 23 - a * 0.5);
    pts.push(`${k ? 'L' : 'M'} ${xx.toFixed(1)} ${yy.toFixed(1)}`);
  }
  const d = `${pts.join(' ')} Q ${frente + dir * alto * 0.7} ${y - alto * 1.2} ${frente + dir * alto * 0.55} ${y - alto * 0.3} ` +
    `Q ${frente + dir * alto * 0.5} ${y + 6} ${frente} ${y + 10} L ${atras} ${y + 10} Z`;
  const id = `lava${en}`;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD23F" /><stop offset="35%" stopColor="#FF7A1F" /><stop offset="100%" stopColor="#C2271A" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FF9A2F" stopOpacity={0.55} /><stop offset="100%" stopColor="#FF6A1F" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* resplandor del frente */}
      <ellipse cx={frente} cy={y - alto * 0.6} rx={alto * 3.2} ry={alto * 2.2} fill={`url(#${id}h)`} />
      <path d={d} fill={`url(#${id})`} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      {/* costra oscura que fluye hacia el frente, con grietas incandescentes */}
      {Array.from({length: 14}, (_, k) => {
        const per = 230;
        const xx = frente - dir * (120 + ((k * per - a * 5) % (per * 14) + per * 14) % (per * 14));
        const w = 70 + azar(k + 3) * 70, yy = y - alto * (0.45 + 0.3 * azar(k));
        return (
          <g key={k}>
            <path d={`M ${xx - w / 2} ${yy} q ${w * 0.25} -${16 + azar(k) * 10} ${w * 0.5} -4 q ${w * 0.3} 10 ${w * 0.5} 2 q -${w * 0.4} 22 -${w} 2 Z`}
              fill="#3A2A22" stroke={TINTA} strokeWidth={4} />
            <path d={`M ${xx - w * 0.3} ${yy - 2} l ${w * 0.2} 6 l ${w * 0.2} -5`} stroke="#FFD23F" strokeWidth={4} fill="none" opacity={0.8} />
          </g>);
      })}
      {/* burbujas que revientan */}
      {Array.from({length: 7}, (_, k) => {
        const t = ((a + k * 7) % 24) / 24;
        const xx = frente - dir * (40 + azar(k + 9) * 700);
        return <circle key={k} cx={xx} cy={y - alto * (0.9 + 0.2 * azar(k)) - t * 40} r={6 + t * 16} fill="#FFD23F" stroke={TINTA} strokeWidth={3}
          opacity={1 - t} />;
      })}
      {/* chispas del frente */}
      {Array.from({length: 9}, (_, k) => {
        const t = ((a + k * 4) % 20) / 20;
        return <circle key={`c${k}`} cx={frente + dir * (10 + t * (50 + azar(k) * 90))} cy={y - alto * 1.1 - t * 110 + t * t * 170} r={5 + azar(k + 2) * 7}
          fill={k % 2 ? '#FFD23F' : '#FF6A1F'} opacity={1 - t} />;
      })}
    </svg>
  );
};

// --- sombrero de paja (mismo dibujo que el traje «paja» de Muneco), centrado en el ala ---
const Sombrero: React.FC<{esc?: number}> = ({esc = 1}) => (
  <g transform={`scale(${esc})`}>
    <ellipse cx={0} cy={0} rx={235} ry={34} fill="#E3C27A" stroke={TINTA} strokeWidth={9} />
    <path d="M -125 -2 Q -130 -118 0 -126 Q 130 -118 125 -2 Z" fill="#EDD08E" stroke={TINTA} strokeWidth={9} />
    <rect x={-127} y={-34} width={254} height={26} rx={6} fill="#D94A3A" stroke={TINTA} strokeWidth={6} />
    {[-180, -120, 120, 180].map((x) => <path key={x} d={`M ${x} -16 L ${x * 1.06} 14`} stroke="#B8954E" strokeWidth={4} />)}
  </g>
);

// --- gag: el sombrero tapa la grieta, tiembla, se escapa humo y sale disparado ---
export const Tapon: React.FC<{x: number; y: number; esc?: number; f: number; en: number; despega: number}> = ({x, y, esc = 0.62, f, en, despega}) => {
  const a = f - en;
  const antes = f < despega;
  const tension = interpolate(f, [en + 10, despega], [0, 1], cl);
  const tiembla = antes ? Math.sin(a * 2.7) * (2 + 12 * tension) : 0;
  const hincha = antes ? 1 + 0.18 * tension * Math.abs(Math.sin(a * 0.9)) : 1;
  const coloca = interpolate(a, [0, 8], [-120, 0], {...cl, easing: (t) => 1 - (1 - t) ** 3});
  const v = f - despega;
  const vy = antes ? coloca : -(v * 95 - v * v * 1.2);
  const giro = antes ? tiembla : v * 38;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${x} ${y})`}>
        {/* bocanadas que se escapan por debajo del ala (más cuanto más tensión) */}
        {antes && Array.from({length: 10}, (_, k) => {
          const vida = ((a + k * 6) % 30) / 30;
          const lado = k % 2 ? 1 : -1;
          const r = (14 + 30 * vida) * (0.4 + tension);
          return <circle key={k} cx={lado * (150 + vida * 120) * esc} cy={-10 - vida * 90} r={r} fill={k % 3 ? '#B9B3AA' : '#8E8880'}
            opacity={(0.25 + 0.6 * tension) * (1 - vida)} />;
        })}
        {/* chorro de vapor al despegar */}
        {!antes && v < 30 && Array.from({length: 12}, (_, k) => {
          const vida = Math.min(1, (v + k * 2) / 30);
          return <circle key={k} cx={Math.sin(k * 2.1) * 30 * vida} cy={-vida * 520 * (0.4 + k / 12)} r={40 + vida * 70}
            fill={k % 3 ? '#C9C3BA' : '#9A948C'} opacity={0.85 * (1 - vida)} />;
        })}
        {(antes || v < 22) && (
          <g transform={`translate(0 ${vy}) rotate(${giro}) scale(${hincha} ${2 - hincha})`}>
            <Sombrero esc={esc} />
          </g>
        )}
      </g>
    </svg>
  );
};

// --- objeto que cae sobre una cabeza: piedra (rebota) o sombrero (vuelve, planeando) ---
export const Cae: React.FC<{objeto: 'piedra' | 'sombrero'; f: number; impacto: number; x: number; yCab: number; desdeX?: number; esc: number}> = (
  {objeto, f, impacto, x, yCab, desdeX, esc}) => {
  const vuelo = objeto === 'piedra' ? 16 : 34;
  const t = f - impacto;
  if (t < -vuelo || (objeto === 'sombrero' && t >= 0) || t > 30) return null;
  let px: number, py: number, rot: number;
  const x0 = desdeX ?? x + (objeto === 'piedra' ? 260 : -220);
  if (t < 0) {
    const u = (t + vuelo) / vuelo;
    px = x0 + (x - x0) * u + (objeto === 'sombrero' ? Math.sin(u * Math.PI * 3) * 90 * (1 - u) : 0);
    py = -160 + (yCab + 160) * (objeto === 'piedra' ? u * u : u);
    rot = objeto === 'piedra' ? u * 300 : Math.sin(u * Math.PI * 3) * 35;
  } else {
    // rebote de la piedra: sale despedida hacia el lado de donde vino
    const dir = x0 >= x ? 1 : -1;
    px = x + dir * t * 14; py = yCab - t * 26 + t * t * 1.4; rot = 300 + t * 25;
  }
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${px} ${py}) rotate(${rot})`}>
        {objeto === 'piedra' ? (
          <g transform={`scale(${esc * 1.3})`}>
            <path d="M -48 -10 Q -40 -44 0 -46 Q 42 -42 50 -6 Q 46 34 4 40 Q -42 38 -48 -10 Z" fill="#4A3F3A" stroke={TINTA} strokeWidth={8} />
            <path d="M -22 -24 q 14 -8 26 -2" stroke="#7A6A60" strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cx={14} cy={12} r={7} fill="#FF7A1F" opacity={0.85} />
          </g>
        ) : <Sombrero esc={esc} />}
      </g>
    </svg>
  );
};

// --- adaptador para EpisodioMascotas: pinta el elemento con su contexto ---
export const PiezaVolcan2: React.FC<{e: ElementoVolcan2; f: number; en: number; fin: number; c: CtxVolcan2}> = ({e, f, en, fin, c}) => {
  switch (e.tipo) {
    case 'cifra': return <Cifra t={e.texto} sub={e.sub} f={f} en={en} fin={fin} y={e.y} size={e.size} color={e.color} rot={e.rot} />;
    case 'lava': return <Lava deX={e.de_x} aX={e.a_x} y={e.y ?? c.suelo + 20} alto={e.alto ?? 120} dur={e.dur ?? 60} f={f} en={en} />;
    case 'tapon': return <Tapon x={e.x} y={e.y ?? c.suelo} esc={e.esc} f={f} en={en} despega={c.R(e.despega)} />;
    case 'cae': {
      const p = c.pos(e.quien);
      const suelo = p.cab + 380 * p.esc;
      return <Cae objeto={e.objeto} f={f} impacto={c.R(e.impacto)} x={p.x} yCab={suelo - (e.objeto === "piedra" ? 590 : 472) * p.esc}
        desdeX={e.desde_x} esc={p.esc} />;
    }
  }
};
