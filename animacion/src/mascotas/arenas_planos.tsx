// Short 33, primera mitad: el hombre que no puede dormirse, el hallazgo de que la pierna no sale y el recuerdo de cómo empezó.
import React from 'react';
import {AMA, BOTA, CAD, Canon, Capucha, Chal, Dib, EL_Q, El, ElM, FondoR, Nieve, PIE, Rayas, Rio, Salpica, T, Texto, Vaho, WS, circ, lin} from './arenas_set';
import {Cam, Mano} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rnd, tinte, tramo} from './pintura';

const tiembla = (f: number, a = 3): [number, number] => [Math.sin(f * 1.9) * a, Math.cos(f * 2.3) * a];
/** él, de noche, con lo que ella le dejó */
export const NOCHE = {chal: true, frio: 0.42, nieve: 1} as const;

// ------------------------------------------------------------------ 1 · fotograma 0
/** se le cierran los ojos y se va venciendo hacia atrás; con el grito, los abre de golpe */
const Cabecea: React.FC<{f: number; id: string; despierta?: number; g0?: number}> = ({f, id, despierta = 13, g0 = 13}) => {
  const d = lim((f - despierta) / 4), g = mez(g0 + 7 * lim(f / despierta), 4, d) + (d > 0 ? Math.sin((f - despierta) * 1.4) * 2.4 * Math.exp(-(f - despierta) / 9) : 0);
  return (
    <g><Canon id={`${id}c`} /><Nieve f={f} n={26} r={7} o={0.75} s={40} />
      <Rio f={f} id={id} dentro={<El f={f} g={g} {...NOCHE} gesto={d > 0.4 ? {ojos: 'susto', boca: 'o', mira: [-4, 3]} : {ojos: 'sueno', cierre: 0.68 + 0.3 * lim(f / 9), boca: 'floja'}} giro={mez(20, -4, d)} manos={d > 0.4 ? [[-128, 26], [122, 30]] : [[-98, 118], [96, 122]]} />} /><Nieve f={f} n={34} r={11} /></g>
  );
};
const F0: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={960} z={0.98}><Cabecea f={f} id="a0" /></Cam></Pintado>;
/** los instantes de justo antes del fotograma 0: al repetirse, el vídeo enlaza sin salto */
const Final: React.FC<PropsPlano> = ({f, dur}) => <Pintado><Cam x={540} y={960} z={0.98}><Cabecea f={f - dur} id="a0" /></Cam></Pintado>;

// ------------------------------------------------------------------ 2 · «Si se duerme… cae al agua helada»
const Ojos: React.FC<PropsPlano> = ({f, dur}) => { const u = f / dur, c = 0.35 + 0.6 * u - 0.22 * Math.max(0, Math.sin(f * 0.42)) * (1 - u); return (
  <Pintado><FondoR /><Nieve f={f} n={20} r={12} o={0.7} s={9} /><ElM f={0} x={600} y={1270 + 46 * u} e={4.3} {...NOCHE} giro={-4 + 12 * u} gesto={{ojos: 'sueno', cierre: c, boca: 'floja', mira: [-4, 4]}} manos={[[-90, 150], [90, 150]]} /><Vaho f={f} x={390} y={1060} e={1.9} /><Nieve f={f} n={18} r={20} v={9} s={3} /></Pintado>
); };
/** lo que va a pasar: su silueta cae hacia atrás, al agua con hielo */
const Caeria: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 3, 20), g = 6 + 80 * k; return (
  <Pintado><Cam x={620} y={990} z={1.06}><Canon id="a1c" /><Rio f={f} id="a1" x={430} e={1.72} hielo={[-200, 150, 250, 340]} dentro={<g><El f={0} g={6} {...NOCHE} gesto={{ojos: 'sueno', cierre: 0.8, boca: 'floja'}} giro={10} manos={[[-98, 118], [96, 122]]} />
    <g opacity={0.86}><g transform={`translate(${CAD[0]} ${CAD[1] + 16 * k}) rotate(${n1(g)})`}><Dib o={5} q={[{d: 'M-62,-150 Q0,-180 62,-150 L54,0 H-54 Z', c: '#DDF1FF'}, {d: circ(2, -232, 74), c: '#DDF1FF'}, {d: lin([-60, -130], [-96, -60], [-90, 10]), c: '#DDF1FF', w: 38}, {d: lin([60, -130], [100, -60], [96, 10]), c: '#DDF1FF', w: 38}]} /><path d="M-52,-240 q12,12 24,0 M-8,-240 q12,12 24,0" stroke={T} strokeWidth={7} fill="none" strokeLinecap="round" /></g></g></g>} />
    {f > 8 && <g><path d={`M560,470 A430,430 0 0 1 ${n1(560 + 380 * tramo(f, 8, 20))},${n1(470 + 340 * tramo(f, 8, 20))}`} fill="none" stroke={T} strokeWidth={38} strokeLinecap="round" /><path d={`M560,470 A430,430 0 0 1 ${n1(560 + 380 * tramo(f, 8, 20))},${n1(470 + 340 * tramo(f, 8, 20))}`} fill="none" stroke="#FFFFFF" strokeWidth={20} strokeLinecap="round" />{f > 19 && <Dib o={9} q={[{d: 'M876,784 L1010,790 L934,886 Z', c: '#FFFFFF'}]} />}</g>}<Nieve f={f} n={34} r={10} s={5} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3 · «Tira de la pierna. No sale. Son arenas movedizas»
const Tira: React.FC<PropsPlano> = ({f}) => { const t = Math.max(0, Math.sin(f * 0.36 - 0.4)), y = -t * 20; return (
  <Pintado><Cam x={520} y={960} z={1.22}><Canon id="a2c" /><Rio f={f} id="a2" x={560} y={1090} dentro={<El f={f} g={-14 + 12 * t} cad={[6, CAD[1] + y]} {...NOCHE} gesto={{ojos: 'fuerza', boca: 'dientes'}} giro={-6} agarra={[[-44, -34 + y * 0.6], [34, -30 + y * 0.6]]} />} encima={t > 0.6 ? <Rayas x={0} y={-10} r={92} l={34} a0={200} a1={340} n={5} w={9} /> : null} /><Nieve f={f} n={30} r={10} s={7} /></Cam></Pintado>
); };
/** la bota, muy de cerca: sube un dedo y la arena se la vuelve a tragar */
const BotaD: React.FC<PropsPlano> = ({f}) => { const t = Math.max(0, Math.sin(f * 0.4)), y = -t * 13; return (
  <Pintado><Cam x={540} y={960} z={1}><Rio f={f} id="a3" x={560} y={330} e={5.2} hielo={null} dentro={<g><ellipse cx={0} cy={110} rx={74} ry={96} fill="#5B4A86" opacity={0.55} /><El f={0} parte="piernas" cad={[6, -104 + y]} pie={[PIE[0], PIE[1] + y]} pie2={[-300, -20]} /></g>} encima={<g>
    {Array.from({length: 16}, (_, i) => { const s = i % 2 ? 1 : -1, u = (rnd(i) + f * 0.045) % 1; return <circle key={i} cx={n1(s * mez(96, 44, u) + (rnd(i + 3) - 0.5) * 20)} cy={n1(30 + rnd(i + 8) * 150 + u * 12)} r={n1(4 + rnd(i) * 5)} fill="#C3B0E4" stroke={T} strokeWidth={2.4} opacity={Math.sin(u * Math.PI)} />; })}
    <g opacity={0.95}>{[-1, 1].map((s) => <g key={s} transform={`translate(${n1(s * (84 - 9 * Math.sin(f * 0.4)))} 96) scale(${s} 1)`}><Dib o={4} q={[{d: 'M-30,0 L0,-24 V-10 H34 V10 H0 V24 Z', c: '#FFFFFF'}]} /></g>)}</g></g>} /></Cam></Pintado>
); };
/** apoya la mano en el fondo… y también se hunde */
const ManoHunde: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 3, 26), y = mez(-20, 150, k), [tx] = tiembla(f, k * 5); return (
  <Pintado><rect width={1080} height={1920} fill="#27409E" /><g stroke="#8FB6FF" strokeWidth={12} strokeLinecap="round" opacity={0.6}>{[170, 360, 540, 720].map((q, i) => <path key={q} d={`M${n1(1100 - ((f * 14 + i * 330) % 1400))},${q} h190`} />)}</g>
    <g transform={`translate(${n1(tx)} ${n1(y)})`}><Dib o={13} q={[{d: lin([600, 440], [540, 640]), c: tinte(EL_Q.piel, '#A9C4F2', 0.42), w: 140}, {d: lin([840, -260], [614, 400]), c: AMA, w: 210}]} /><path d="M494,424 L676,486" stroke="#FFF3DC" strokeWidth={38} strokeLinecap="round" />
      <Dib o={13} q={[{d: 'M430,640 Q420,560 540,560 Q660,560 652,660 L640,900 H440 Z', c: tinte(EL_Q.piel, '#A9C4F2', 0.42)}, ...[0, 1, 2, 3].map((i) => ({d: lin([462 + i * 54, 860], [440 + i * 66, 1010 - (i === 0 || i === 3 ? 34 : 0)]), c: tinte(EL_Q.piel, '#A9C4F2', 0.42), w: 48}))]} /></g>
    <Dib o={12} q={[{d: `M-100,930 Q150,${n1(900 - 26 * k)} 330,${n1(930 + 20 * k)} Q540,${n1(1010 + 30 * k)} 740,${n1(930 + 20 * k)} Q920,${n1(900 - 26 * k)} 1180,930 V2000 H-100 Z`, c: '#8F78B8'}]} />
    {[0, 1, 2].map((i) => { const u = (f * 0.035 + i / 3) % 1; return <ellipse key={i} cx={536} cy={n1(985 + 30 * k)} rx={n1(150 + u * 360)} ry={n1(26 + u * 80)} fill="none" stroke="#C3B0E4" strokeWidth={12} opacity={(1 - u) * 0.9} />; })}
    {Array.from({length: 60}, (_, i) => <circle key={i} cx={n1(rnd(i) * 1080)} cy={n1(1090 + rnd(i + 5) * 800)} r={n1(8 + rnd(i + 2) * 14)} fill={i % 3 ? '#735E9E' : '#A48DCB'} />)}</Pintado>
); };

// ------------------------------------------------------------------ 4 · «¡Que lo saque alguien!»
const Grita: React.FC<PropsPlano> = ({f}) => { const a = Math.sin(f * 0.55); return (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.0012}><Canon id="a4c" x0={170} x1={900} /><Rio f={f} id="a4" x={620} y={1230} e={1.9} dentro={<El f={f} g={-6 + a * 2} {...NOCHE} gesto={{ojos: 'susto', boca: 'grito', mira: [-7, -3]}} giro={-8} manos={[[-156, -4 + a * 10], [132, -112 + a * 26]]} abiertas />} />
    {[0, 1, 2].map((i) => { const u = ((f * 0.05 + i / 3) % 1); return <path key={i} d={`M${n1(400 - u * 260)},${n1(560 - 70 - u * 130)} Q${n1(330 - u * 330)},${n1(640)} ${n1(400 - u * 260)},${n1(720 + 70 + u * 130)}`} fill="none" stroke="#FFFFFF" strokeWidth={15} strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}<Nieve f={f} n={36} r={11} s={21} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 5 · «No hay nadie. Su novia se fue a por ayuda… hace ocho horas»
const Nadie: React.FC<PropsPlano> = ({f, dur}) => (
  <Pintado><Cam x={540} y={960} z={mez(1.16, 1, tramo(f, 0, dur))}><Canon id="a5c" x0={230} x1={860} v={110} y1={1330} sem={2} /><Rio f={f} id="a5" x={560} y={1400} e={0.5} granos={false} hielo={null} dentro={<El f={f} g={-3} {...NOCHE} gesto={{ojos: 'susto', boca: 'floja', mira: [-8, 0]}} />} /><Nieve f={f} n={70} r={8} s={2} /></Cam></Pintado>
);
const Huella: React.FC<{x: number; y: number; e: number; s: 1 | -1; tapa: number}> = ({x, y, e, s, tapa}) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * s * 100)}e-2 ${n1(e * 0.62)})`} opacity={1 - tapa * 0.75}><path d="M-26,-70 Q0,-96 26,-70 Q34,-20 18,4 H-18 Q-34,-20 -26,-70 Z M-18,18 H18 Q26,52 0,58 Q-26,52 -18,18 Z" fill="#8FA2E8" stroke={T} strokeWidth={9} strokeLinejoin="round" /></g>;
/** sus huellas se pierden cañón arriba y la nieve las va tapando */
const Huellas: React.FC<PropsPlano> = ({f, dur}) => { const N = 11; return (
  <Pintado><Cam x={540} y={960 - f * 0.9} z={1.05}><Canon id="a6c" x0={300} x1={780} v={90} y1={860} sem={6} /><Dib o={10} q={[{d: 'M-300,860 Q200,820 540,832 T1400,850 V2300 H-300 Z', c: '#E9ECFF'}]} /><path d="M-100,1010 Q240,960 420,990 M660,960 Q900,940 1200,1000 M-100,1330 Q160,1280 300,1310 M800,1240 Q960,1210 1200,1250" stroke="#C3CCF6" strokeWidth={18} fill="none" strokeLinecap="round" />
    {Array.from({length: N}, (_, i) => { const u = i / (N - 1), y = mez(1780, 872, 1 - Math.pow(1 - u, 1.7)), e = mez(1.55, 0.16, 1 - Math.pow(1 - u, 1.7)); return <Huella key={i} x={540 + Math.sin(u * 5.2) * 90 * (1 - u) + (i % 2 ? 1 : -1) * 72 * e} y={y} e={e} s={i % 2 ? 1 : -1} tapa={tramo(f, dur * 0.2 + (N - i) * 1.5, dur * 0.8 + (N - i) * 2)} />; })}
    <Nieve f={f} n={54} r={13} v={8} s={13} /></Cam></Pintado>
); };
/** su reloj, con la nieve encima */
const Reloj: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 4), piel = tinte(EL_Q.piel, '#A9C4F2', 0.42); return (
  <Pintado><FondoR k={2} g={6} /><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Dib o={13} q={[{d: lin([900, 980], [300, 860]), c: piel, w: 250}, {d: 'M330,700 Q120,640 60,760 Q-40,800 -20,960 Q20,1060 250,1010 Z', c: piel}, {d: 'M880,780 L1500,900 V1330 L800,1180 Z', c: AMA}]} /><path d="M884,790 L812,1172" stroke="#FFF3DC" strokeWidth={60} strokeLinecap="round" />
    <g transform="translate(520 905) rotate(12)"><Dib o={12} q={[{d: 'M-80,-190 H80 V190 H-80 Z', c: '#3A3468'}, {d: circ(0, 0, 222), c: '#C9D0E6'}]} /><circle r={184} fill="#FFFFFF" stroke={T} strokeWidth={12} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0,-164 V-138" stroke={T} strokeWidth={i % 3 ? 9 : 17} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      <path d="M0,22 V-124" stroke={T} strokeWidth={17} strokeLinecap="round" transform={`rotate(${n1(f * 40)})`} /><path d="M0,18 V-82" stroke={'#E2483D'} strokeWidth={24} strokeLinecap="round" transform={`rotate(${n1(mez(0, 240, tramo(f, 2, 26)))})`} /><circle r={18} fill={T} /></g>
    <Dib o={9} q={[{d: 'M640,770 Q720,730 800,790 Q760,806 640,800 Z', c: '#FFFFFF'}]} /></g><Texto x={540} y={470} t="8 HORAS" size={190} c="#FFFFFF" borde={44} /><Nieve f={f} n={26} r={15} v={8} s={17} /></Pintado>
); };

/** portada: la cara medio dormida, grande, y la pierna metida en la arena */
const Portada: React.FC<PropsPlano> = () => (
  <Pintado><Canon id="pc" x0={120} x1={960} y1={1420} /><Nieve f={12} n={20} r={12} o={0.85} s={40} /><Rio f={8} id="p" x={540} y={1462} e={1.62} hielo={[-262, 240]} dentro={<El f={0} g={7} q={{...EL_Q, cab: 1.62, h: 112}} pie={[10, 98]} {...NOCHE} frio={0.62} gesto={{ojos: 'sueno', cierre: 0.64, boca: 'o', mira: [-4, 5]}} giro={11} manos={[[-112, 84], [108, 90]]} />} /><Vaho f={14} x={400} y={985} e={1.6} /><Nieve f={30} n={22} r={17} s={5} /></Pintado>
);

export {Cabecea, tiembla};
export const PLANOS_ARENAS_1: Record<string, React.FC<PropsPlano>> = {are_f0: F0, are_final: Final, are_portada: Portada, are_ojos: Ojos, are_caeria: Caeria, are_tira: Tira, are_bota: BotaD, are_mano: ManoHunde, are_grita: Grita, are_nadie: Nadie, are_huellas: Huellas, are_reloj: Reloj};
export {BOTA, Capucha, Chal, Mano, Salpica, WS};
