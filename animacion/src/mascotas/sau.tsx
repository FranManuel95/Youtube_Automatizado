// Piezas de pantano (Short 14, la iglesia de Sau), reutilizables para episodios de agua y sequía:
//   Pantano   · mundo «pantano»: embalse casi vacío entre montes, orillas de barro agrietado y la marca blanca del
//               nivel antiguo; al fondo, la presa
//   iglesia   · campanario románico de piedra con la nave; emerge = brota del suelo (con chorros de agua y barro)
//   agua      · el agua del embalse sube (o baja) de y_de a y_a en dur fotogramas, tapando lo que hay detrás
//   pez       · pececillo que salta y vuelve al agua
// Todo vectorial y determinista.
import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const muelle = (f: number, t0: number, d = 14, s = 120) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));

export type ElementoSau =
  | {tipo: 'iglesia'; x: number; y?: number; esc?: number; emerge?: Marca; mojada?: boolean}
  | {tipo: 'agua'; y_de: number; y_a: number; dur?: number; color?: string}
  | {tipo: 'pez'; x: number; y: number; cada?: number};

export const TIPOS_SAU = new Set(['iglesia', 'agua', 'pez']);
export const MUNDO_SAU = new Set(['iglesia', 'agua', 'pez']);

export type CtxSau = {R: (m: string) => number; suelo: number};

const cielo = (luz: string) =>
  luz === 'noche' ? ['#1D2350', '#3B3F7A'] : luz === 'atardecer' ? ['#F08A5D', '#FFD39A'] : ['#6CC6F0', '#D3F1FF'];

export const Pantano: React.FC<{luz: string; scroll: number; cx: number; f: number; suelo: number}> = ({luz, scroll, cx, f, suelo}) => {
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const [c0, c1] = cielo(luz);
  const orilla = suelo - 170;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 60%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        <circle cx={230} cy={250} r={86} fill="#FFF3A8" stroke={TINTA} strokeWidth={5} />
        {/* montes boscosos */}
        <g transform={`translate(${-capa(0.15)} 0)`}>
          <path d={`M -400 ${orilla - 380} Q -100 ${orilla - 620} 200 ${orilla - 420} Q 500 ${orilla - 700} 850 ${orilla - 430} Q 1150 ${orilla - 600} 1500 ${orilla - 400} L 1500 ${orilla} L -400 ${orilla} Z`}
            fill="#6E9F5B" stroke={TINTA} strokeWidth={5} />
          {Array.from({length: 26}, (_, k) => (
            <circle key={k} cx={-380 + k * 72} cy={orilla - 420 - azar(k + 3) * 140} r={34 + azar(k + 4) * 14} fill="#4F8545" stroke={TINTA} strokeWidth={3} />
          ))}
          {/* la presa al fondo */}
          <path d={`M 860 ${orilla - 420} L 1180 ${orilla - 440} L 1200 ${orilla - 240} L 880 ${orilla - 230} Z`} fill="#CFCAC0" stroke={TINTA} strokeWidth={5} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${900 + k * 75} ${orilla - 425} L ${905 + k * 75} ${orilla - 232}`} stroke="#A59F94" strokeWidth={4} />)}
        </g>
        {/* laderas del vaso: barro con la franja blanca del nivel antiguo */}
        <path d={`M -400 ${orilla - 360} L 1500 ${orilla - 360} L 1500 ${orilla - 330} L -400 ${orilla - 330} Z`} fill="#EEE7D6" transform={`translate(${-capa(0.3)} 0)`} />
        <path d={`M -400 ${orilla - 330} Q 540 ${orilla - 300} 1500 ${orilla - 330} L 1500 ${orilla} L -400 ${orilla} Z`} fill="#B99467" stroke={TINTA} strokeWidth={5} />
        {/* charco que queda en el fondo */}
        <ellipse cx={540 - capa(0.45)} cy={orilla - 120} rx={520} ry={60} fill="#5FA8C9" stroke={TINTA} strokeWidth={5} />
        {/* lecho de barro agrietado */}
        <rect x={-300} y={orilla} width={1700} height={900} fill="#C9A577" />
        <path d={`M -300 ${orilla} L 1400 ${orilla}`} stroke={TINTA} strokeWidth={5} />
        {Array.from({length: 30}, (_, k) => {
          const x = ((-capa(1) + k * 110) % 1600 + 1600) % 1600 - 260, y = orilla + 60 + azar(k + 11) * 360;
          return <path key={k} d={`M ${x} ${y} l ${30 + azar(k) * 40} ${-14} l ${24} ${20} M ${x + 30} ${y - 10} l ${-6} ${30}`} stroke="#8E7048" strokeWidth={4} fill="none" strokeLinecap="round" />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// campanario románico de piedra (Sant Romà de Sau, simplificado) con la nave
const Iglesia: React.FC<{mojada: boolean}> = ({mojada}) => {
  const piedra = '#C8B79A', sombra = '#A8977A';
  return (
    <g>
      {/* nave */}
      <path d="M -260 0 L -260 -190 L -60 -250 L 120 -190 L 120 0 Z" fill={piedra} stroke={TINTA} strokeWidth={6} />
      <path d="M -170 0 L -170 -90 Q -130 -140 -90 -90 L -90 0 Z" fill="#3A3230" stroke={TINTA} strokeWidth={5} />
      {/* campanario */}
      <rect x={20} y={-560} width={180} height={560} fill={piedra} stroke={TINTA} strokeWidth={6} />
      {[-470, -360, -250].map((y) => (
        <g key={y}>
          <path d={`M 50 ${y + 60} L 50 ${y + 20} Q 80 ${y - 10} 110 ${y + 20} L 110 ${y + 60} Z`} fill="#3A3230" stroke={TINTA} strokeWidth={4} />
          <path d={`M 120 ${y + 60} L 120 ${y + 20} Q 150 ${y - 10} 180 ${y + 20} L 180 ${y + 60} Z`} fill="#3A3230" stroke={TINTA} strokeWidth={4} />
          <path d={`M 20 ${y + 75} L 200 ${y + 75}`} stroke={sombra} strokeWidth={6} />
        </g>
      ))}
      {Array.from({length: 18}, (_, k) => (
        <rect key={k} x={30 + (k % 3) * 56 + azar(k) * 10} y={-140 + Math.floor(k / 3) * -18 - (k % 2) * 6} width={40} height={14} fill="none" stroke={sombra} strokeWidth={3} />
      ))}
      {/* tejado roto */}
      <path d="M 10 -560 L 110 -610 L 210 -560 Z" fill="#9E8466" stroke={TINTA} strokeWidth={5} />
      {/* marcas de barro y algas */}
      {mojada && <path d="M -260 -60 Q -100 -40 20 -70 Q 120 -60 200 -90 L 200 0 L -260 0 Z" fill="#7E6A48" opacity={0.6} />}
      {mojada && [40, 90, 150].map((x) => <path key={x} d={`M ${x} -300 q 6 30 0 60`} stroke="#5F7D3E" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>
  );
};

export const PiezaSau: React.FC<{e: ElementoSau; f: number; en: number; fin: number; c: CtxSau}> = ({e, f, en, c}) => {
  switch (e.tipo) {
    case 'iglesia': {
      const y = e.y ?? c.suelo - 300;
      const s = e.emerge ? muelle(f, c.R(e.emerge), 12, 90) : 1;
      const t = e.emerge ? f - c.R(e.emerge) : 999;
      const alto = 640 * (e.esc ?? 1);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <defs><clipPath id={`suelo${e.x}`}><rect x={-2000} y={-4000} width={5000} height={4000 + y + 4} /></clipPath></defs>
          <g clipPath={`url(#suelo${e.x})`}>
            <g transform={`translate(${e.x} ${y + alto * (1 - s)}) scale(${e.esc ?? 1})`}><Iglesia mojada={e.mojada ?? true} /></g>
          </g>
          {t >= 0 && t < 40 && Array.from({length: 16}, (_, k) => {
            const ang = -Math.PI / 2 + (azar(k + 30) - 0.5) * 2.2, v = 18 + azar(k + 31) * 22;
            const px = e.x + Math.cos(ang) * v * t, py = y + Math.sin(ang) * v * t + 0.9 * t * t;
            return <circle key={k} cx={px} cy={py} r={10 + azar(k + 32) * 14} fill={k % 3 ? '#7EC8E8' : '#8E7048'} stroke={TINTA} strokeWidth={3}
              opacity={interpolate(t, [0, 30, 40], [1, 1, 0], cl)} />;
          })}
        </svg>
      );
    }
    case 'agua': {
      const a = interpolate(f - en, [0, e.dur ?? 60], [0, 1], cl);
      const y = e.y_de + (e.y_a - e.y_de) * a;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <path d={`M -60 ${y} ${Array.from({length: 13}, (_, k) => `Q ${k * 100 - 10} ${y - 18 + Math.sin(f / 6 + k) * 6} ${k * 100 + 40} ${y}`).join(' ')} L 1140 1960 L -60 1960 Z`}
            fill={e.color ?? '#4F9CC4'} stroke={TINTA} strokeWidth={5} opacity={0.93} />
          {Array.from({length: 8}, (_, k) => (
            <path key={k} d={`M ${azar(k + 50) * 1000} ${y + 60 + k * 40} l 60 0`} stroke="#BFE8FF" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
          ))}
        </svg>
      );
    }
    case 'pez': {
      const cada = e.cada ?? 50;
      const t = ((f - en) % cada) / cada;
      if (t > 0.5) return null;
      const p = t / 0.5;
      const x = e.x + p * 160, y = e.y - Math.sin(p * Math.PI) * 180;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) rotate(${(p - 0.5) * 120})`}>
            <ellipse rx={40} ry={20} fill="#9AC3D6" stroke={TINTA} strokeWidth={4} />
            <path d="M -38 0 L -66 -18 L -66 18 Z" fill="#9AC3D6" stroke={TINTA} strokeWidth={4} />
            <circle cx={22} cy={-5} r={4} fill={TINTA} />
          </g>
        </svg>
      );
    }
  }
};
