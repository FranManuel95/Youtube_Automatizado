// Piezas compartidas por las escenas del Short vertical (paleta grabado sepia + ámbar).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {C, FUENTE_TEXTO} from '../estilo';

export const W = 1080, H = 1920;
export const TINTA = '#40291A';
export const TINTA_SUAVE = '#7A5C3E';
export const AMBAR = '#8A4512';
export const AMBAR_BRILLO = '#C9792E';
export const AMBAR_OSCURO = '#4A230A';
export const ACERO = '#B9AE98';
export const PINTURA = '#6B4A2B';
export const PAPEL = C.papel;

export const suave = Easing.bezier(0.45, 0, 0.25, 1);
export const entre = (f: number, a: number, b: number, de = 0, a2 = 1) =>
  interpolate(f, [a, b], [de, a2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: suave});

export const Rotulo: React.FC<{texto: string; sub?: string; op: number; y: number; grande?: boolean}> = ({texto, sub, op, y, grande}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: op,
    transform: `translateY(${(1 - op) * 20}px)`}}>
    <div style={{background: PAPEL, border: `4px solid ${TINTA}`, boxShadow: `8px 8px 0 ${TINTA}`, padding: '18px 34px',
      textAlign: 'center', maxWidth: 900}}>
      <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: grande ? 78 : 54, color: TINTA, letterSpacing: 3,
        textTransform: 'uppercase', lineHeight: 1.05}}>{texto}</div>
      {sub && <div style={{fontFamily: FUENTE_TEXTO, fontSize: 38, color: AMBAR, marginTop: 8, fontStyle: 'italic'}}>{sub}</div>}
    </div>
  </div>
);

// Fondo de papel con rayado de grabado en el suelo
export const FondoPapel: React.FC<{suelo?: number}> = ({suelo = 1180}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    <rect width={W} height={H} fill={PAPEL} />
    <defs>
      <pattern id="suelo" width="12" height="12" patternUnits="userSpaceOnUse">
        <line x1="0" y1="11" x2="12" y2="11" stroke={TINTA_SUAVE} strokeWidth="2" opacity="0.5" />
      </pattern>
    </defs>
    <rect x={0} y={suelo} width={W} height={H - suelo} fill="url(#suelo)" />
    <line x1={0} y1={suelo} x2={W} y2={suelo} stroke={TINTA} strokeWidth={5} />
  </svg>
);

// ---------------------------------------------------------------- acabado de grabado
// «Line boil»: el trazo vibra levemente a 10 fps, como dibujo hecho a mano. Se define una vez por
// fotograma y se aplica con style={{filter: 'url(#hervor)'}}.
export const FiltroHervor: React.FC<{f: number; fuerza?: number}> = ({f, fuerza = 3.2}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id="hervor" x="-2%" y="-2%" width="104%" height="104%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={1} seed={Math.floor(f / 3) % 12} result="ruido" />
      <feDisplacementMap in="SourceGraphic" in2="ruido" scale={fuerza} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
);

// grano de papel que cambia cada 2 fotogramas (multiplica sobre todo salvo los subtítulos)
export const GranoPapel: React.FC<{f: number; opacidad?: number}> = ({f, opacidad = 0.11}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: opacidad, pointerEvents: 'none'}}>
    <filter id="grano">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={Math.floor(f / 2) % 24} stitchTiles="stitch" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 1.4 -0.35" />
    </filter>
    <rect width={W} height={H} filter="url(#grano)" />
  </svg>
);

// ---------------------------------------------------------------- acento del Short 02 (agua y noche)
export const AGUA = '#4F7F8C';
export const AGUA_OSCURA = '#2E4A55';
export const AGUA_BRILLO = '#A9CBD0';
export const NOCHE = '#1C2630';
export const HORMIGON = '#D9CBAE';
export const BARRO = '#6B4A2B';

// mezcla lineal de dos colores #RRGGBB (u = 0 → a, u = 1 → b)
export const mezcla = (a: string, b: string, u: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16);
  const v = [0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * Math.min(1, Math.max(0, u))));
  return `#${v.map((x) => x.toString(16).padStart(2, '0')).join('')}`;
};
