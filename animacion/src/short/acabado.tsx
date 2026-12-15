// Acabado y transiciones comunes a todos los Shorts: viñeta que respira, «hervor» de línea, grano,
// hoja de papel que entra deslizándose, fundido y cámara por fotogramas clave.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FiltroHervor, GranoPapel, W, entre, suave} from './comun';

export const Vineta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.85 + 0.15 * Math.sin(f / 38),
      background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(40,22,8,0.42) 100%)'}} />
  );
};

export const Hervor: React.FC = () => <FiltroHervor f={useCurrentFrame()} />;
export const Grano: React.FC = () => <GranoPapel f={useCurrentFrame()} />;

// entrada de corte: la hoja de papel entra deslizándose con un ligero giro
export const Hoja: React.FC<{children: React.ReactNode; lado: number; dur: number; entra?: number}> = ({children, lado, dur, entra = 9}) => {
  const f = useCurrentFrame();
  const u = entre(f, 0, entra);
  const deriva = 1 + 0.035 * (f / Math.max(1, dur)); // empuje lento: ninguna hoja queda fija
  return (
    <AbsoluteFill style={{transform: `translateX(${lado * (1 - u) * W}px) rotate(${lado * (1 - u) * 6}deg)`,
      boxShadow: u < 1 ? `0 0 ${entra < 9 ? 140 : 60}px rgba(40,22,8,${entra < 9 ? 0.85 : 0.5})` : 'none', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${deriva})`, filter: 'url(#hervor)'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Fundido: React.FC<{children: React.ReactNode; dur: number}> = ({children, dur}) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 6, dur - 1, dur], [0, 1, 1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: op}}>{children}</AbsoluteFill>;
};

export type Cam = {t: number; s: number; x: number; y: number};
export const camara = (f: number, claves: Cam[]): Cam => {
  if (f <= claves[0].t) return claves[0];
  for (let k = 1; k < claves.length; k++) {
    const a = claves[k - 1], b = claves[k];
    if (f <= b.t) {
      const u = suave((f - a.t) / Math.max(1, b.t - a.t));
      return {t: f, s: a.s + (b.s - a.s) * u, x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u};
    }
  }
  return claves[claves.length - 1];
};
