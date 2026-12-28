// Short 33, el rescate: ¿es de verdad? (15-16), ella llegó (17-18), dos horas tirando (19-20), la tormenta y el claro (21-22), y ya puede dormir (23).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISENOS} from '../short/Muneco';
import {AMA, CAD, Canon, CieloC, Dib, EL_Q, El, ElM, EllaM, FondoR, Heli, Nieve, P2, PIE, RES, ROJA, Rayas, Rescate, Rio, Salpica, T, Texto, Vaho, arena, circ, lin} from './arenas_set';
import {Bufanda, sinAbrigo} from './arenas_planos2';
import {NOCHE, tiembla} from './arenas_planos';
import {Gorro} from './hielo_set';
import {Medio} from './niagara_set';
import {Cam} from './piloto_planos';
import {NubeN} from './salto_set';
import {Mascota, Pintado, PropsPlano, lim, mez, n1, rnd, tinte, tramo} from './pintura';

/** ella, helada tras horas andando */
export const PIEL_ELLA = tinte('#F6CBA4', '#A9C4F2', 0.34);
const NARANJA = '#FF8A3D', PIEL_F = tinte(EL_Q.piel, '#A9C4F2', 0.42), AGUA_D = 'M536,1036 Q640,1100 430,1230 T260,2000 H860 Q720,1500 740,1290 T566,1034 Z';
/** el foco de un frontal: halo y haz */
const Foco: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => <g opacity={o}>{[3.4, 2.1, 1].map((k, i) => <circle key={k} cx={n1(x)} cy={n1(y)} r={n1(r * k)} fill={i === 2 ? '#FFFFFF' : '#FFF6D6'} opacity={[0.2, 0.42, 1][i]} />)}</g>;
/** un rescatador entero, de pie en el agua o en la nieve; origen entre los pies */
export const Equipo: React.FC<{f: number; x: number; y: number; e?: number; s?: 1 | -1; i?: number; g?: number; manos?: [P2, P2]; gesto?: React.ComponentProps<typeof Rescate>['gesto']; luz?: boolean; abre?: number}> = ({f, x, y, e = 1, s = 1, i = 0, g = 0, manos = [[-92, 96], [80, 104]], gesto = {ojos: 'firme', boca: 'leve'}, luz = true, abre = 34}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(s * e * 100)}e-2 ${e})`}><Dib o={7} q={[{d: lin([12, -190], [abre * 0.4 - 16, -110], [abre, -26]), c: '#232B5C', w: 48}, {d: lin([-12, -190], [-abre * 0.6 - 18, -110], [-abre, -26]), c: '#2F3A78', w: 48}]} /><Dib o={7} q={[-1, 1].map((k) => ({d: `M${k * abre - 24},-44 H${k * abre + 24} V0 H${k * abre - 52} Q${k * abre - 54},-22 ${k * abre - 26},-24 Z`, c: '#3B2A33'}))} />
    <g transform={`translate(0 -186) rotate(${n1(g)})`}><Rescate f={f} i={i} x={0} y={-150} manos={manos} gesto={gesto} luz={luz} /></g></g>
);

// ------------------------------------------------------------------ 15 · «Y entonces… ve a alguien»
const Luz: React.FC<PropsPlano> = ({f}) => { const u = tramo(f, 5, 24), x = mez(-260, 420, u); return (
  <Pintado><FondoR /><path d={`M-200,700 L${n1(x + 760)},250 V1500 Z`} fill="#FFF3C4" opacity={0.42} /><Nieve f={f} n={20} r={12} o={0.7} s={9} /><ElM f={f} x={620} y={1230} e={3.9} {...NOCHE} frio={0.42 - 0.26 * u} nieve={0.35} giro={mez(8, -6, u)} gesto={u > 0.45 ? {ojos: 'susto', boca: 'floja', mira: [-8, 0]} : {ojos: 'sueno', cierre: 0.6 - 0.3 * u, boca: 'floja'}} manos={[[-90, 150], [90, 150]]} />
    <Vaho f={f} x={400} y={1040} e={1.8} /><Nieve f={f} n={18} r={20} v={9} s={3} /></Pintado>
); };
/** al fondo del cañón, una figura con una luz en la frente */
const Alguien: React.FC<PropsPlano> = ({f, dur}) => { const u = f / dur, e = mez(0.5, 0.62, u), y = 1130 + 14 * u; return (
  <Pintado><Cam x={540} y={960} z={1 + 0.05 * u}><Canon id="e2c" x0={300} x1={780} v={110} y1={1060} sem={6} a="#141F6B" b="#5563CC" /><Dib o={10} q={[{d: 'M-300,1060 Q200,1020 540,1032 T1400,1050 V2300 H-300 Z', c: '#D5DBFF'}]} /><path d={AGUA_D} fill="#27409E" stroke={T} strokeWidth={10} />
    <path d={`M430,${n1(y - 356 * e)} L-60,1700 H700 Z`} fill="#FFF3C4" opacity={0.3} /><g transform={`translate(${n1(430 + Math.sin(f * 0.5) * 4)} ${n1(y)}) scale(${n1(e * 100)}e-2)`}><Dib o={9} q={[{d: lin([-14, -180], [-22 + Math.sin(f * 0.5) * 18, -92], [-24, 0]), c: '#232B5C', w: 46}, {d: lin([16, -180], [22 - Math.sin(f * 0.5) * 18, -92], [24, 0]), c: '#232B5C', w: 46}, {d: 'M-62,-322 Q0,-350 62,-322 L54,-160 H-54 Z', c: '#232B5C'}, {d: lin([-54, -310], [-86, -240], [-70, -170]), c: '#232B5C', w: 40}, {d: lin([54, -310], [90, -250], [80, -180]), c: '#232B5C', w: 40}, {d: circ(0, -396, 62), c: '#232B5C'}]} /></g><Foco x={426} y={y - 420 * e} r={mez(30, 40, u)} />
    <Nieve f={f} n={50} r={9} v={6} s={8} /></Cam><Nieve f={f} n={22} r={17} v={10} s={4} /></Pintado>
); };

// ------------------------------------------------------------------ 16 · «¿Ese… es de verdad?»
/** el único plano de Chispa y Topo: miran desde detrás de una roca nevada */
const Miran: React.FC<PropsPlano> = ({f, voz}) => (
  <AbsoluteFill><Pintado><Canon id="e3c" x0={170} x1={920} sem={6} /><path d="M-60,560 L1200,1000 V1420 H-60 Z" fill="#FFF3C4" opacity={0.26} /><Nieve f={f} n={24} r={9} o={0.8} s={30} /></Pintado>
    <AbsoluteFill><Mascota ade={12} diseno={DISENOS.topo} id="e3-topo" x={740} y={1340} escala={1.24} acciones={[{f: 0, accion: 'triste', mira: [-0.9, -0.1]}]} {...(voz.topo ?? {})} /></AbsoluteFill>
    <AbsoluteFill><Mascota ade={4} diseno={DISENOS.chispa} id="e3-chispa" x={330} y={1350} escala={1.12} acciones={[{f: 0, accion: 'triste', mira: [-0.9, -0.1]}]} {...(voz.chispa ?? {})} /></AbsoluteFill>
    <Pintado><Dib o={11} q={[{d: 'M-60,1360 Q120,1236 330,1292 Q540,1220 740,1284 Q960,1226 1140,1350 V2000 H-60 Z', c: '#5A4494'}, {d: 'M-60,1360 Q120,1236 330,1292 Q540,1220 740,1284 Q960,1226 1140,1350 L1140,1410 Q960,1316 760,1366 Q560,1310 360,1376 Q140,1330 -60,1430 Z', c: '#FFFFFF'}]} /><Nieve f={f} n={26} r={14} v={8} /></Pintado></AbsoluteFill>
);
/** la mano del rescatador llega… y se puede tocar */
const Toca: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 5, 20), [tx, ty] = tiembla(f, 5), d = (1 - k) * 300, G = '#FF7A2F'; return (
  <Pintado><FondoR k={2} /><Foco x={90} y={420} r={90} o={0.7} />
    <g transform={`translate(${n1(tx)} ${n1(ty)})`}><Dib o={13} q={[{d: lin([1000, 1290], [660, 1000]), c: PIEL_F, w: 150}, {d: 'M720,1080 Q560,1010 520,930 Q540,860 640,880 L790,980 Z', c: PIEL_F}, ...[0, 1, 2].map((i) => ({d: lin([620 + i * 26, 910 + i * 42], [466 + i * 20, 852 + i * 58]), c: PIEL_F, w: 48})), {d: lin([1260, 1530], [890, 1204]), c: AMA, w: 290}]} /><path d="M842,1310 L994,1120" stroke="#FFF3DC" strokeWidth={48} strokeLinecap="round" /></g>
    <g transform={`translate(${n1(-d)} ${n1(-d * 0.6)})`}><Dib o={13} q={[{d: lin([-60, 560], [390, 800]), c: G, w: 170}, {d: 'M330,700 Q470,690 580,790 Q640,860 590,940 Q500,1000 380,930 Z', c: G}, ...[0, 1, 2, 3].map((i) => ({d: `M${520 - i * 40},${800 + i * 30} Q${640 - i * 38},${826 + i * 46} ${636 - i * 44},${914 + i * 40}`, c: G, w: 52})), {d: lin([-240, 460], [210, 700]), c: '#1FA08C', w: 280}]} /><path d="M150,812 L276,598" stroke="#FFF3DC" strokeWidth={46} strokeLinecap="round" /></g>
    {f > 19 && <Rayas x={560} y={900} r={250 + (f - 19) * 14} l={84} n={9} a0={10} a1={370} />}<Nieve f={f} n={20} r={17} v={8} s={12} /></Pintado>
); };

// ------------------------------------------------------------------ 17 · «Es de verdad. Ella lo consiguió»
const EsReal: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 9); return (
  <Pintado><Cam x={540} y={960} z={1.05}><Canon id="e5c" /><Rio f={f} id="e5" x={740} y={1150} e={1.62} hielo={[230, 300]}
    dentro={<g><El f={f} g={2} {...NOCHE} nieve={0.4} gesto={f > 8 ? {ojos: 'calma', boca: 'sonrisa', mira: [-7, -3]} : {ojos: 'susto', boca: 'floja', mira: [-7, -3]}} giro={-6} manos={[[-96, 104], [100, 60]]} />
      <Equipo f={f} x={mez(-330, -246, k)} y={-6} s={-1} g={-10 * k} gesto={{ojos: 'calma', boca: 'sonrisa'}} manos={[[mez(-100, -156, k), 90], [-60, 120]]} /></g>} /><Nieve f={f} n={40} r={11} /></Cam></Pintado>
); };
/** ella, fuera del cañón, con el teléfono por fin con cobertura */
const Consiguio: React.FC<PropsPlano> = ({f}) => { const n = Math.min(4, 1 + Math.floor(f / 4)); return (
  <Pintado><CieloC id="e6" a="#22318F" b="#A9B4FF" /><Dib o={11} q={[{d: 'M-60,900 L160,620 L330,800 L560,560 L800,820 L960,680 L1140,860 V1500 H-60 Z', c: '#6B51A8'}, {d: 'M-60,1060 Q260,960 560,1020 T1140,1000 V2000 H-60 Z', c: '#E9ECFF'}]} />
    <g transform={`translate(0 ${n1(-Math.abs(Math.sin(f * 0.3)) * 12)})`}><Medio f={f} q={{...sinAbrigo, piel: PIEL_ELLA}} tocado={<Gorro c="#FFFFFF" />} pecho={Bufanda} x={700} y={1230} e={2.7} gesto={{ojos: 'susto', boca: f % 11 < 6 ? 'o' : 'floja', mira: [-6, 1]}} giro={-4} manos={[[-150, -10], [92, 118]]} sinBrazo={0} />
      <Dib o={11} q={[{d: lin([560, 1290], [330, 1330], [330, 1110]), c: '#D5DBEC', w: 112}, {d: lin([330, 1150], [332, 1090]), c: PIEL_ELLA, w: 96}]} /><g transform="rotate(-6 330 930)"><Dib o={11} q={[{d: 'M200,760 Q200,730 230,730 H430 Q460,730 460,760 V1100 Q460,1130 430,1130 H230 Q200,1130 200,1100 Z', c: '#39415F'}]} /><rect x={224} y={764} width={212} height={332} rx={16} fill="#DDF1FF" stroke={T} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <rect key={i} x={242 + i * 46} y={990 - i * 46} width={34} height={56 + i * 46} rx={6} fill={i < n ? '#25C26E' : '#FFFFFF'} stroke={T} strokeWidth={7} />)}</g>
      <Dib o={11} q={[0, 1, 2].map((i) => ({d: lin([460, 1000 + i * 48], [412, 1008 + i * 48]), c: PIEL_ELLA, w: 40}))} /></g><Nieve f={f} n={26} r={12} /></Pintado>
); };

// ------------------------------------------------------------------ 18 · «Un rescatador le dice: deberías estar muerto»
const Dice: React.FC<PropsPlano> = ({f}) => (
  <Pintado><FondoR k={0} g={6} /><g transform="translate(0 0)"><Rescate f={f} i={0} x={480} y={1230} e={3.8} flip={-1} gesto={{ojos: 'calma', boca: f > 6 && f % 9 < 4 ? 'o' : 'leve', mira: [-6, 3]}} giro={-4} manos={[[-90, 150], [90, 150]]} /></g><Foco x={647} y={666} r={64} o={0.75} /><Nieve f={f} n={34} r={16} v={8} /></Pintado>
);
const Muerto: React.FC<PropsPlano> = ({f, dur}) => { const [tx, ty] = tiembla(f, 4), z = 1 + 0.1 * tramo(f, 0, dur); return (
  <Pintado><FondoR k={2} /><Cam x={560} y={900} z={z}><g transform={`translate(${n1(tx)} ${n1(ty)})`}><ElM f={0} x={630} y={1360} e={4.1} {...NOCHE} frio={0.66} gesto={{ojos: 'susto', boca: 'dientes', mira: [-6, -3]}} manos={[[-90, 150], [90, 150]]} /></g></Cam><Vaho f={f} x={400} y={1130} e={2} cada={16} /><Nieve f={f} n={18} r={20} v={9} s={3} /></Pintado>
); };

// ------------------------------------------------------------------ 19 · «Tiran entre cuatro. Una hora. Dos» — 20 · «¡Y sale!»
const Tiran: React.FC<PropsPlano> = ({f}) => { const t = Math.max(0, Math.sin(f * 0.3)), g = 7 * t, y = CAD[1] - 16 * t, m: [number, 1 | -1, number, number][] = [[-322, -1, 1, 0.92], [-196, -1, 0, 0.98], [196, 1, 2, 0.98], [322, 1, 3, 0.92]]; return (
  <Pintado><Cam x={540} y={960} z={1}><Canon id="f1c" x0={170} x1={910} /><Rio f={f} id="f1" x={540} y={1150} e={1.24} hielo={null} detras={null}
    dentro={<g>{m.filter((q) => q[2] % 2).map(([x, s, i, e]) => <Equipo key={i} f={f} x={x} y={-10} e={e} s={s} i={i} g={g} gesto={{ojos: 'fuerza', boca: 'dientes'}} manos={[[-104, 40], [-70, 62]]} />)}
      <Dib o={6} q={[-1, 1].map((s) => ({d: lin([s * 250, -300 - 6 * t], [s * 40, y - 60]), c: ROJA, w: 17}))} /><El f={f} cad={[0, y]} g={0} {...NOCHE} nieve={0.25} gesto={{ojos: 'fuerza', boca: 'grito'}} giro={-6} manos={[[-122, 30], [122, 30]]} />
      {m.filter((q) => q[2] % 2 === 0).map(([x, s, i, e]) => <Equipo key={i} f={f} x={x} y={-2} e={e} s={s} i={i} g={g} gesto={{ojos: 'fuerza', boca: 'dientes'}} manos={[[-122, 78], [-96, 104]]} />)}</g>} /><Nieve f={f} n={44} r={10} /></Cam></Pintado>
); };
/** la pierna, de cerca: sube muy poco a poco mientras pasan las horas */
const Horas: React.FC<PropsPlano> = ({f, dur}) => { const dos = f >= 22, k = 0.4 * tramo(f, 0, 20) + 0.6 * tramo(f, 22, dur - 3), t = Math.max(0, Math.sin(f * 0.62)) * 7, y = -52 * k - t, p = dos ? f - 22 : f; return (
  <Pintado><FondoR /><Rio f={f} id="f2" x={520} y={560} e={4} hielo={null} dentro={<g><ellipse cx={0} cy={116} rx={76} ry={92} fill="#5B4A86" opacity={0.5} /><El f={0} parte="piernas" cad={[6, -104 + y]} pie={[PIE[0], PIE[1] + y]} pie2={[-300, -20]} /><Dib o={5} q={[{d: `M-34,${n1(44 + y)} Q4,${n1(60 + y)} 36,${n1(38 + y)}`, c: ROJA, w: 17}, {d: `M34,${n1(38 + y)} Q90,${n1(-20 + y)} 130,-190`, c: ROJA, w: 13}]} /></g>}
    encima={<g transform={`translate(${n1(-84 + Math.sin(f * 0.7) * 10)} ${n1(8 + Math.cos(f * 0.7) * 16)}) rotate(24)`}><Dib o={5} q={[{d: 'M0,-250 V-10', c: '#9A5B3A', w: 15}, {d: 'M-28,-14 H28 V30 Q26,66 0,78 Q-26,66 -28,30 Z', c: '#C9D0E6'}]} /></g>} />
    <g transform={`translate(560 1335) scale(${n1(100 + 22 * Math.max(0, 1 - p / 6))}e-2)`}><Texto x={0} y={0} t={dos ? '2 HORAS' : '1 HORA'} size={150} c={dos ? '#FFD23C' : '#FFFFFF'} borde={42} /></g></Pintado>
); };
const Sale: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 1, 7), v = Math.sin(lim((f - 1) / 20) * Math.PI), y = mez(CAD[1], -300, k) - 40 * v, [tx, ty] = f > 1 && f < 11 ? tiembla(f, 9) : [0, 0]; return (
  <Pintado><Cam x={540 - tx} y={940 - ty} z={1.05}><Canon id="f3c" x0={170} x1={910} /><Rio f={f} id="f3" x={540} y={1180} e={1.24} hielo={null}
    dentro={<g>{([[-370, -1, 1], [370, 1, 3], [-256, -1, 0], [256, 1, 2]] as const).map(([x, s, i]) => <Equipo key={i} f={f} x={x + s * 30 * k} y={-4} s={s} i={i} g={mez(6, 22, k)} gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-110, -90], [100, -110]]} />)}
      <El f={f} cad={[0, y]} pie={[mez(PIE[0], 46, k), y + 246]} pie2={[mez(-122, -64, k), Math.min(-18, y + 226)]} g={4} {...NOCHE} nieve={0} gesto={{ojos: 'susto', boca: 'sonrisa'}} giro={-6} manos={[[-128, -104], [128, -108]]} abiertas /></g>}
    encima={<g><Salpica f={f - 2} x={0} y={-104} e={1.15} n={17} c="#C3B0E4" /><Salpica f={f - 3} x={0} y={-104} e={0.8} /></g>} /><Nieve f={f} n={34} r={10} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 21 · «Pero la tormenta frena al helicóptero. Y hacen noche allí»
const Tormenta: React.FC<PropsPlano> = ({f}) => { const vu = tramo(f, 30, 58), x = mez(mez(1250, 560, tramo(f, 0, 18)), 1240, vu) + Math.sin(f * 0.9) * 12, y = 700 + Math.sin(f * 0.6) * 30 - 90 * vu; return (
  <Pintado><Cam x={540} y={960} z={1.02}><Canon id="g1c" x0={160} x1={930} v={200} y1={2100} lejos={false} a="#1A2262" b="#6E78CF" /><g>{[[160, 330, 1.7], [620, 250, 2], [1010, 360, 1.7]].map(([a, b, e], i) => <NubeN key={i} x={a + Math.sin(f * 0.05 + i) * 20} y={b} e={e} c="#5A63C4" />)}</g>
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${vu > 0.35 ? -1 : 1} 1)`}><Heli f={f} x={0} y={0} e={1.1} g={-6 + Math.sin(f * 0.7) * 7 + 8 * vu} /></g>
    {[[250, 1010, 1.8], [820, 1080, 2], [120, 1300, 1.7], [560, 1360, 1.9], [980, 1330, 1.7]].map(([a, b, e], i) => <NubeN key={i} x={a - Math.sin(f * 0.05 + i) * 26} y={b} e={e} c="#6E78D8" />)}</Cam>
    <Nieve f={f} n={90} r={12} v={16} viento={-4.2} /><g stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={0.75}>{Array.from({length: 14}, (_, i) => { const u = ((f * 0.07 + rnd(i)) % 1), X = 1200 - u * 1500, Y = 150 + rnd(i + 4) * 1200 + u * 220; return <path key={i} d={`M${n1(X)},${n1(Y)} l${n1(130 + rnd(i) * 100)},${n1(-22)}`} />; })}</g></Pintado>
); };
const Acampan: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.0008}><Canon id="g2c" x0={230} x1={850} sem={6} a="#141F6B" b="#5563CC" /><Dib o={10} q={[{d: 'M-300,1080 Q200,1040 540,1052 T1400,1070 V2300 H-300 Z', c: '#D5DBFF'}]} />
    <circle cx={540} cy={1010} r={470 + Math.sin(f * 0.3) * 10} fill="#FFC56B" opacity={0.28} /><Dib o={11} q={[{d: 'M80,1150 L540,640 L1000,1150 Z', c: NARANJA}]} /><path d="M170,1150 L540,744 L910,1150 Z" fill="#FFE0A0" stroke={T} strokeWidth={9} strokeLinejoin="round" /><Dib o={8} q={[{d: 'M84,1140 L540,634 L996,1140 L930,1120 L700,880 Q620,790 540,730 Q460,800 380,880 L150,1120 Z', c: '#FFFFFF'}]} />
    <Rescate f={f} i={1} luz={false} x={330} y={1060} e={0.94} flip={-1} gesto={{ojos: 'calma', boca: 'leve', mira: [-5, 3]}} manos={[[-60, 100], [60, 104]]} /><Rescate f={f} i={2} luz={false} x={770} y={1060} e={0.94} gesto={{ojos: 'calma', boca: 'leve', mira: [-5, 3]}} manos={[[-60, 100], [60, 104]]} />
    <g transform="translate(540 1010)"><ElM f={f} x={0} y={60} e={1.06} nieve={0} frio={0.3} gesto={{ojos: 'sueno', cierre: 0.3, boca: 'leve'}} manos={[[-30, 90], [30, 90]]} /></g><Dib o={9} q={[{d: 'M430,1110 Q540,1040 650,1110 L690,1290 H390 Z', c: '#FF5F3D'}]} /><path d="M430,1190 H650 M418,1236 H664" stroke="#FFB48C" strokeWidth={13} strokeLinecap="round" />
    <Dib o={9} q={[{d: 'M-100,1260 Q200,1200 540,1240 T1200,1230 V2300 H-100 Z', c: '#E9ECFF'}]} /></Cam><Nieve f={f} n={74} r={14} v={9} /></Pintado>
);

// ------------------------------------------------------------------ 22 · «Hasta que se abre un hueco en las nubes»
const HuecoF: React.FC<{f: number; id: string; k: number; children?: React.ReactNode}> = ({f, id, k, children}) => (
  <g><CieloC id={id} a="#1E93E0" b="#BDEBFA" /><g opacity={0.6 * k} fill="#FFF9DC">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M540,260 L${n1(-160 + i * 330 + Math.sin(f / 20 + i) * 20)},1700 h150 Z`} />)}</g>{children}
    {([[-1, 230, 1.9], [-1, 480, 2.3], [-1, 740, 2.2], [-1, 990, 2], [1, 200, 2], [1, 450, 2.2], [1, 720, 2.3], [1, 980, 2]] as const).map(([s, y, e], i) => <NubeN key={i} x={540 + s * mez(150 + (i % 2) * 50, 560 + (i % 3) * 50, k)} y={y} e={e} c={tinte('#5A63C4', '#A9B0F4', k)} />)}</g>
);
const Cresta: React.FC = () => <g><Dib o={11} q={[{d: 'M-200,2100 V900 L60,860 L150,1020 L250,1120 L300,1400 L330,2100 Z', c: '#D86F3F'}, {d: 'M1280,2100 V860 L1010,880 L920,1040 L840,1130 L790,1420 L750,2100 Z', c: '#E8895A'}]} /><Dib o={8} q={[{d: 'M-200,900 L60,852 L150,1014 L110,1040 L40,930 L-200,970 Z', c: '#FFFFFF'}, {d: 'M1280,860 L1010,872 L920,1032 L966,1056 L1036,944 L1280,930 Z', c: '#FFFFFF'}]} /></g>;
const Hueco: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={960} z={1.02}><HuecoF f={f} id="h1" k={tramo(f, 8, 34)} /><Cresta /><Nieve f={f} n={Math.round(40 * (1 - tramo(f, 4, 30)))} r={11} /></Cam></Pintado>;
const Izan: React.FC<PropsPlano> = ({f, dur}) => { const u = f / dur, y = mez(1230, 960, u), g = Math.sin(f * 0.16) * 5; return (
  <Pintado><Cam x={540} y={960} z={1.02}><HuecoF f={f + 40} id="h2" k={1}><Heli f={f} x={560} y={430 + Math.sin(f * 0.2) * 8} e={1.15} /></HuecoF><Cresta />
    <g transform={`rotate(${n1(g)} 540 520)`}><path d={`M540,520 V${n1(y - 100)}`} stroke={T} strokeWidth={13} /><path d={`M540,520 V${n1(y - 100)}`} stroke="#C9D0E6" strokeWidth={5} /><path d={`M540,${n1(y - 104)} L478,${n1(y + 40)} M540,${n1(y - 104)} L602,${n1(y + 40)}`} stroke={T} strokeWidth={17} /><path d={`M540,${n1(y - 104)} L478,${n1(y + 40)} M540,${n1(y - 104)} L602,${n1(y + 40)}`} stroke={ROJA} strokeWidth={8} />
      <ElM f={f} x={540} y={y + 60} e={0.92} piernas quietas gesto={{ojos: 'calma', boca: 'sonrisa', mira: [-3, -7]}} manos={[[-64, 46], [64, 46]]} pecho={<path d="M-60,70 Q0,92 60,70 M-34,-6 V130 M34,-6 V130" stroke={ROJA} strokeWidth={15} fill="none" />} /></g></Cam></Pintado>
); };

// ------------------------------------------------------------------ 23 · «Ahora sí. Ya puede dormir»
/** dentro del helicóptero, tapado hasta el cuello */
const Tapado: React.FC<{f: number; cierre: number; e?: number; x?: number; y?: number; boca?: 'sonrisa' | 'leve'}> = ({f, cierre, e = 1, x = 0, y = 0, boca = 'leve'}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><Dib o={8} q={[{d: 'M-150,-190 Q0,-250 170,-180 Q214,-70 160,30 Q0,70 -146,24 Q-196,-80 -150,-190 Z', c: '#FFFFFF'}]} /><ElM f={0} x={0} y={0} e={1} nieve={0} frio={0.12} giro={9} gesto={{ojos: 'sueno', cierre, boca}} manos={[[-40, 90], [40, 90]]} /><Dib o={8} q={[{d: `M-230,420 Q-200,60 -92,14 Q0,${n1(46 + Math.sin(f * 0.15) * 4)} 96,12 Q214,60 240,420 Z`, c: NARANJA}]} /><path d="M-96,20 Q0,64 100,18" stroke="#FFD9B0" strokeWidth={20} fill="none" strokeLinecap="round" /></g>
);
const Ahora: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect width={1080} height={1920} fill="#5C6BB8" /><path d="M0,330 H1080 M0,1240 H1080" stroke="#4A5698" strokeWidth={26} /><Dib o={12} q={[{d: 'M120,470 Q120,410 180,410 H470 Q530,410 530,470 V800 Q530,860 470,860 H180 Q120,860 120,800 Z', c: '#7CCBF2'}]} /><path d={`M${n1(170 - f)},730 q50,-70 120,-34 q60,-60 130,0 q60,-4 60,40 h-310 Z`} fill="#FFFFFF" />
    <Rescate f={f} i={1} luz={false} x={850} y={990} e={1.75} gesto={{ojos: 'calma', boca: 'sonrisa', mira: [-5, 5]}} manos={[[-128, 96], [70, 120]]} /><Tapado f={f} x={420} y={1130} e={1.55} cierre={0.4 + 0.1 * Math.sin(f * 0.3)} /><Dib o={12} q={[{d: 'M-60,1560 H1140 V2000 H-60 Z', c: '#39415F'}]} /></Pintado>
);
const Duerme: React.FC<PropsPlano> = ({f, dur}) => (
  <Pintado><rect width={1080} height={1920} fill="#5C6BB8" /><Cam x={540} y={960} z={1 + 0.05 * (f / dur)}><Tapado f={f} x={580} y={1290} e={3.4} cierre={0.45 + 0.55 * tramo(f, 6, 26)} /></Cam></Pintado>
);

export {arena, EllaM, RES};
export const PLANOS_ARENAS_3: Record<string, React.FC<PropsPlano>> = {are_luz: Luz, are_alguien: Alguien, are_miran: Miran, are_toca: Toca, are_esreal: EsReal, are_consiguio: Consiguio, are_dice: Dice, are_muerto: Muerto, are_tiran: Tiran, are_horas: Horas, are_sale: Sale, are_tormenta: Tormenta, are_acampan: Acampan, are_hueco: Hueco, are_izan: Izan, are_ahora: Ahora, are_duerme: Duerme};
