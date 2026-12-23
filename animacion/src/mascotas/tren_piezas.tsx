// Short 28 · piezas que comparten las dos mitades: él corriendo junto al tren, el puño grande y la barra de cerca.
import React from 'react';
import {BAR, BARRA_X, EL, Hombre, MALVA, Polvo} from './tren_set';
import {Abierta, Dib, P2, T, lin} from './piloto_planos';
import {mez, n1, rnd, tinte} from './pintura';

/** él corre pegado al tren; `d` = lo que le falta a la mano para llegar a la barra */
export const Corriendo: React.FC<{f: number; d?: number; x?: number; /** 1 = brazos de correr; 0 = la mano a por la barra */ libre?: number; paso?: number; gesto?: React.ComponentProps<typeof Hombre>['gesto']}> = ({f, d = 58, x = 226, libre = 0, paso = 0.085, gesto = {ojos: 'susto', boca: 'dientes', suda: true, mira: [-10, -4]}}) => { const v = Math.sin(f * paso * 6.28), mano: P2 = [mez(BARRA_X - 24 - d, x + 120 - v * 60, libre), mez(1000 + Math.sin(f * 0.5) * 6, 1160 - v * 26, libre)]; return (
  <g><Polvo x={x - 40} y={1476} f={f} /><Hombre f={f} x={x} y={1450} inc={-0.5} giro={-6} anda={f * paso} gesto={gesto} manos={[mano, [x - 84 + Math.sin(f * paso * 6.28) * 26, 1206]]} />
    <Abierta x={mano[0]} y={mano[1]} g={-14} piel={EL.piel} /></g>
); };
/** puño grande cerrado en una barra vertical (origen: centro del puño, sobre la barra) */
export const Puno: React.FC<{y: number; piel: string; manga: string; barra?: React.ReactNode; x?: number}> = ({x = 540, y, piel, manga, barra}) => { const os = tinte(piel, T, 0.3); return (
  <g><g transform={`translate(${x} ${n1(y)})`}><Dib o={15} q={[{d: lin([-900, 560], [-150, 40]), c: piel, w: 170}, {d: lin([-1000, 630], [-430, 234]), c: manga, w: 250}]} /><Dib o={15} q={[{d: 'M-200,-60 Q-150,-190 -20,-190 L30,170 Q-120,190 -190,110 Z', c: piel}]} /></g>
    {barra}
    <g transform={`translate(${x} ${n1(y)})`}>{[0, 1, 2, 3].map((i) => <Dib key={i} o={14} q={[{d: `M-70,${-98 + i * 82} Q20,${-122 + i * 82} ${88 - Math.abs(i - 1.3) * 12},${-88 + i * 82}`, c: piel, w: 74}]} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${66 - Math.abs(i - 1.3) * 12},${-106 + i * 82} q22,6 22,26`} stroke={os} strokeWidth={8} fill="none" strokeLinecap="round" />)}<path d="M-120,-60 Q-80,0 -90,90" stroke={os} strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>
); };
export const BarraGrande: React.FC<{mojada?: boolean; f: number; x?: number}> = ({mojada, f, x = 540}) => (
  <g><Dib o={15} q={[{d: `M${x},-200 V2200`, c: BAR, w: 104}]} /><path d={`M${x - 26},-200 V2200`} stroke="#FFF1A8" strokeWidth={18} />{mojada && Array.from({length: 11}, (_, i) => { const u = (rnd(i) + f * 0.013) % 1; return <path key={i} d={`M${n1(x - 40 + rnd(i + 3) * 84)},${n1(-60 + u * 1900)} q-17,30 0,42 q17,-12 0,-42 Z`} fill="#8FE0FF" stroke={T} strokeWidth={6} />; })}</g>
);
export const FondoLoco: React.FC<{f: number; v?: number; c?: string}> = ({f, v = 40, c = MALVA}) => <g><rect width={1080} height={1920} fill={c} /><path d="M0,1240 H1080" stroke="#FFF3DC" strokeWidth={150} /><g stroke={tinte(c, '#FFFFFF', 0.35)} strokeWidth={16} strokeLinecap="round">{Array.from({length: 9}, (_, i) => <path key={i} d={`M${n1(1300 - ((i * 311 + f * v) % 1700))},${190 + i * 205} h${170 + (i % 3) * 80}`} />)}</g></g>;
