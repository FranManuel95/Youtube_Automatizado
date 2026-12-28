// Short 33, el recuerdo de día (6-9) y la noche: las horas, lo que no está, el sueño, la caída y el palo (10-14).
import React from 'react';
import {AMA, CAD, Canon, CieloC, Dib, EL_Q, ELLA_Q, El, ElM, Ella, EllaM, FondoR, Granos, Nieve, P2, PIE, PropsEl, ROJA, Rayas, Rio, Salpica, T, Texto, Vaho, arena, circ, lin, roca} from './arenas_set';
import {Gorro} from './hielo_set';
import {NOCHE, tiembla} from './arenas_planos';
import {Cam} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rnd, tinte, tramo} from './pintura';

const WSY = -108;
/** de pie en el arroyo (k = 0) o hundido hasta media pierna (k = 1); `x` en el arroyo; `s` -1 = mira a la derecha */
export const EnRio: React.FC<PropsEl & {x: number; s?: 1 | -1; k?: number; paso?: number; ella?: boolean; sube?: number}> = ({x, s = 1, k = 0, paso, ella, sube = 0, ...p}) => {
  const C = ella ? Ella : El, w = paso === undefined ? 0 : Math.sin(paso) * 46, l = paso === undefined ? 0 : Math.max(0, Math.cos(paso)) * 26;
  return <g transform={`translate(${n1(x)} 0) scale(${s} 1)`}><C cad={[0, mez(-246, CAD[1], k) - sube]} pie={[mez(34 - w, PIE[0], k), mez(-16, PIE[1], k) - sube]} pie2={[mez(-36 + w, -122, k), -16 - l - sube * 0.6]} {...p} /></g>;
};
/** ella, después de dejarle el abrigo: jersey blanco y bufanda roja */
const Bufanda = <Dib o={6} q={[{d: 'M-46,-22 Q0,14 46,-22 L42,6 Q0,38 -44,6 Z', c: ROJA}, {d: 'M14,8 L40,4 L46,82 L18,84 Z', c: ROJA}]} />;
const sinAbrigo = {...ELLA_Q, camisa: '#F4F6FB'};

// ------------------------------------------------------------------ 6 · «Y la que cayó primero… fue ella»
const Primero: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 13, 25), a = Math.min(f, 13); return (
  <Pintado><Cam x={540} y={960} z={1}><Canon id="b1c" d={1} x0={200} x1={880} sem={3} /><Rio f={f} id="b1" d={1} x={540} y={1150} e={1.36} hielo={null}
    dentro={<g><EnRio f={f} x={190 - a * 2.6} paso={f < 13 ? f * 0.42 : undefined} gesto={f > 16 ? {ojos: 'susto', boca: 'o'} : {ojos: 'calma', boca: 'leve'}} manos={f > 16 ? [[-126, 10], [112, 60]] : [[-60, 118 + Math.sin(f * 0.42) * 14], [70, 120]]} abiertas={f > 16} />
      <EnRio f={f} ella x={-120 - a * 2.6} k={k} paso={f < 13 ? f * 0.42 + 1.5 : undefined} g={k * 6} gesto={k > 0.1 ? {ojos: 'susto', boca: 'grito'} : {ojos: 'calma', boca: 'sonrisa'}} manos={k > 0.1 ? [[-134, -70 + Math.sin(f * 0.9) * 14], [126, -84]] : [[-60, 116], [70, 118]]} abiertas={k > 0.1} /></g>}
    encima={<g><Salpica f={f - 14} x={-150} y={-112} e={0.62} /></g>} /></Cam></Pintado>
); };
const FueElla: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 5), b = Math.min(1, f / 14); return (
  <Pintado><FondoR d={1} /><g transform={`translate(${n1(tx)} ${n1(ty + 90 * b)})`}><EllaM f={f} x={610} y={1010} e={3.1} gesto={{ojos: 'susto', boca: 'grito', mira: [-5, 7]}} giro={4} manos={[[-150, 96], [140, 90]]} abiertas /></g><rect x={-10} y={1330} width={1100} height={700} fill={tinte('#48B4DC', '#2C86BE', 0.3)} stroke={T} strokeWidth={13} /><path d="M-20,1332 Q200,1300 420,1332 T860,1330 T1300,1332" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeDasharray="190 70" strokeDashoffset={-f * 6} strokeLinecap="round" /></Pintado>
); };

// ------------------------------------------------------------------ 7 · «Él la agarra. La saca. Y se hunde él»
const Agarra: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 7), [tx, ty] = tiembla(f, f > 7 ? 5 : 0), d = (1 - k) * 210, p1 = EL_Q.piel, p2 = '#F0B48C'; return (
  <Pintado><FondoR d={1} k={1} g={10} /><g transform={`translate(${n1(tx)} ${n1(ty)})`}>
    <g transform={`translate(${n1(-d)} ${n1(d)})`}><Dib o={13} q={[{d: lin([40, 1500], [560, 930]), c: p2, w: 124}, {d: 'M470,960 Q520,800 690,760 Q760,790 700,880 Q640,1000 540,1030 Z', c: p2}, {d: lin([-160, 1720], [330, 1186]), c: ROJA, w: 236}]} /><path d="M250,1090 L420,1254" stroke="#FFF3DC" strokeWidth={44} strokeLinecap="round" /></g>
    <g transform={`translate(${n1(d)} ${n1(-d)})`}><Dib o={13} q={[{d: lin([1040, 330], [600, 850]), c: p1, w: 138}, {d: lin([1240, 80], [790, 616]), c: AMA, w: 270}]} /><path d="M680,520 L880,700" stroke="#FFF3DC" strokeWidth={46} strokeLinecap="round" />
      <Dib o={13} q={[{d: 'M660,740 Q540,770 500,900 Q470,960 520,1000 L640,960 Q740,900 740,800 Z', c: p1}, ...[0, 1, 2, 3].map((i) => ({d: `M${n1(620 - i * 34)},${n1(800 + i * 40)} Q${n1(500 - i * 34)},${n1(812 + i * 44)} ${n1(470 - i * 26)},${n1(884 + i * 46)}`, c: p1, w: 50}))]} /></g></g>
    {f > 6 && f < 17 && <Rayas x={560} y={920} r={270 + (f - 6) * 14} l={90} n={10} a0={18} a1={378} />}</Pintado>
); };
const Saca: React.FC<PropsPlano> = ({f}) => { const k = 1 - tramo(f, 3, 12), v = Math.max(0, Math.sin(lim((f - 5) / 15) * Math.PI)) * 74; return (
  <Pintado><Cam x={540} y={960} z={1.05}><Canon id="b3c" d={1} x0={200} x1={880} sem={3} /><Rio f={f} id="b3" d={1} x={540} y={1150} e={1.36} hielo={null}
    dentro={<g><EnRio f={f} ella x={-130 - tramo(f, 5, 20) * 54} k={k} sube={v} g={-4} gesto={{ojos: 'susto', boca: 'o'}} manos={[[-130, -60], [104, 24]]} abiertas /><EnRio f={f} x={128} g={mez(14 * (1 - k), 0, tramo(f, 22, 32))} gesto={f > 24 ? {ojos: 'calma', boca: f > 29 ? 'sonrisa' : 'o'} : {ojos: 'fuerza', boca: 'dientes'}} manos={[[-150, mez(40, 90, tramo(f, 22, 32))], [mez(-122, 84, tramo(f, 22, 32)), mez(74, 100, tramo(f, 22, 32))]]} /></g>} encima={<Salpica f={f - 5} x={-140} y={-112} e={0.72} c={arena(1)} />} /></Cam></Pintado>
); };
const Hunde: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 1, 11); return (
  <Pintado><Cam x={560} y={1010} z={1.16}><Canon id="b4c" d={1} x0={200} x1={880} sem={3} /><Rio f={f} id="b4" d={1} x={540} y={1150} e={1.36} hielo={null}
    dentro={<g><EnRio f={f} ella x={-196} s={-1} gesto={{ojos: 'susto', boca: 'o'}} manos={[[-122, -10], [96, 70]]} abiertas /><EnRio f={f} x={128} k={k} g={8} gesto={{ojos: 'susto', boca: 'grito', mira: [-3, 7]}} manos={[[-128, -76], [124, -84]]} abiertas /></g>} encima={<Salpica f={f - 2} x={110} y={-112} e={0.8} />} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 8 · «Cavan. La arena vuelve a cerrarse»
const Cavan: React.FC<PropsPlano> = ({f}) => { const a = Math.sin(f * 0.8), b = Math.cos(f * 0.8); return (
  <Pintado><Cam x={540} y={1010} z={1.12}><Canon id="b5c" d={1} x0={200} x1={880} sem={3} /><Rio f={f} id="b5" d={1} x={690} y={1130} e={1.42} hielo={null}
    dentro={<g><g transform="translate(-372 0) scale(-1 1)"><Ella f={f} cad={[24, -104]} pie={[66, -14]} pie2={[-74, -14]} g={-38} gesto={{ojos: 'fuerza', boca: 'dientes'}} agarra={[[-190 + a * 22, -44 + b * 26], [-150 - a * 22, -30 - b * 26]]} /></g><El f={f} cad={[24, -98]} g={-34} gesto={{ojos: 'fuerza', boca: 'dientes'}} agarra={[[-98 + b * 20, -40 - a * 26], [-46 - b * 20, -26 + a * 26]]} /></g>}
    encima={<Dib o={4} q={Array.from({length: 14}, (_, i) => { const u = ((f + i * 2.3) % 14) / 14, s = i % 2 ? 1 : -1; return {d: circ(-110 + s * (20 + u * 130), -100 - Math.sin(u * Math.PI) * 120 + u * 40, 6 + rnd(i) * 9), c: arena(1, i % 3 ? 0 : 1)}; })} />} /></Cam></Pintado>
); };
/** el hoyo que han hecho se rellena solo */
const Cierra: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 6, 32), h = mez(152, 4, k), w = mez(150, 60, k); return (
  <Pintado><Cam x={540} y={960} z={1}><rect x={-100} y={-100} width={1300} height={1100} fill="#48B4DC" /><g transform="translate(540 760) scale(4)">
    <Dib o={4} q={[{d: 'M-400,0 H400 V600 H-400 Z', c: arena(1)}]} /><Granos d={1} x0={-140} x1={140} y0={12} y1={300} n={60} r={4} />
    <path d={`M${n1(-w)},-2 C${n1(-w * 0.62)},${n1(h * 0.2)} ${n1(-w * 0.5)},${n1(h)} 0,${n1(h)} C${n1(w * 0.5)},${n1(h)} ${n1(w * 0.62)},${n1(h * 0.2)} ${n1(w)},-2 Z`} fill="#2C86BE" stroke={T} strokeWidth={4} />
    <El f={0} parte="piernas" cad={[-14, -170]} pie={[8, 150]} pie2={[-300, 0]} />
    <path d={`M-400,2 L${n1(-w)},2 C${n1(-w * 0.62)},${n1(h * 0.2)} ${n1(-w * 0.5)},${n1(h)} 0,${n1(h)} C${n1(w * 0.5)},${n1(h)} ${n1(w * 0.62)},${n1(h * 0.2)} ${n1(w)},2 L400,2 V600 H-400 Z`} fill={arena(1, 2)} opacity={0.45} />
    {Array.from({length: 26}, (_, i) => { const s = i % 2 ? 1 : -1, u = (rnd(i) + f * 0.05) % 1, x = s * mez(w * 0.98, 14, u); return <circle key={i} cx={n1(x)} cy={n1(mez(-2, h * 0.92, u * u))} r={n1(3 + rnd(i + 3) * 4)} fill={arena(1, i % 3 ? 1 : 0)} stroke={T} strokeWidth={1.8} opacity={f > 4 && k < 0.98 ? 1 : 0} />; })}
    <g stroke="#FFFFFF" strokeWidth={3.4} strokeLinecap="round" opacity={0.8}>{[-150, -128, -104, -80].map((y, i) => <path key={y} d={`M${n1(130 - ((f * 4 + i * 71) % 290))},${y} h44`} />)}</g>
  </g>{[-1, 1].map((s) => <g key={s} transform={`translate(${n1(540 + s * (330 - 60 * k))} ${n1(880 + 40 * k)}) scale(${s} 1) rotate(28)`} opacity={f > 7 ? 1 : 0}><Dib o={11} q={[{d: 'M-96,0 L-6,-70 V-30 H92 V30 H-6 V70 Z', c: '#FFFFFF'}]} /></g>)}</Cam></Pintado>
); };

// ------------------------------------------------------------------ 9 · «No hay cobertura. Ella le deja ropa de abrigo… y se va sola»
const Movil: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 3), p = f % 16 < 12; return (
  <Pintado><FondoR d={1} k={2} g={-6} /><g transform={`translate(${n1(tx)} ${n1(ty)}) rotate(-5 540 900)`}>
    <Dib o={13} q={[{d: lin([700, 1240], [900, 1560]), c: ELLA_Q.piel, w: 210}, {d: lin([860, 1500], [1120, 1960]), c: ROJA, w: 330}, {d: 'M470,1180 Q560,1080 760,1100 Q860,1180 800,1330 Q680,1420 540,1350 Z', c: ELLA_Q.piel}]} />
    <Dib o={14} q={[{d: 'M330,470 Q330,410 390,410 H690 Q750,410 750,470 V1190 Q750,1250 690,1250 H390 Q330,1250 330,1190 Z', c: '#39415F'}]} /><rect x={366} y={460} width={348} height={736} rx={26} fill="#DDF1FF" stroke={T} strokeWidth={9} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={422 + i * 62} y={860 - i * 56} width={44} height={70 + i * 56} rx={8} fill="#FFFFFF" stroke="#8E9AB8" strokeWidth={8} />)}
    {p && <path d="M424,640 L656,930 M656,640 L424,930" stroke={T} strokeWidth={74} strokeLinecap="round" />}{p && <path d="M424,640 L656,930 M656,640 L424,930" stroke={ROJA} strokeWidth={46} strokeLinecap="round" />}
    <Dib o={12} q={[{d: lin([770, 1090], [700, 1130]), c: ELLA_Q.piel, w: 62}, {d: lin([780, 1180], [712, 1206]), c: ELLA_Q.piel, w: 58}, {d: lin([330, 1000], [392, 1040]), c: ELLA_Q.piel, w: 66}]} /></g></Pintado>
); };
const Ropa: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 17); return (
  <Pintado><Cam x={560} y={960} z={1.06}><Canon id="b8c" d={0.72} x0={160} x1={900} sem={3} nieve={0} /><Rio f={f} id="b8" d={0.72} x={700} y={1170} e={1.72} hielo={null}
    dentro={<g><El f={f} g={2} chal={k > 0.96} gesto={{ojos: 'susto', boca: 'floja', mira: [-6, -1]}} manos={[[-92, 90], [90, 96]]} />
      <g transform="translate(-226 0) scale(-1 1)"><El f={f} q={sinAbrigo} tocado={<Gorro c="#FFFFFF" />} cad={[0, -236]} pie={[30, -16]} pie2={[-40, -16]} g={-9 * k} gesto={{ojos: 'firme', boca: 'floja', mira: [-5, 3]}} manos={[[-144 - 10 * k, mez(-70, 132, k)], [-120 - 6 * k, mez(-40, 146, k)]]} pecho={Bufanda} /></g>
      {k <= 0.96 && <g transform={`translate(${n1(mez(-128, 0, k))} ${n1(mez(-430, -254, k) - Math.sin(k * Math.PI) * 130)}) rotate(${n1(-24 * (1 - k))})`}><Dib o={7} q={[{d: 'M-80,2 Q-62,-34 -20,-36 L20,-36 Q62,-34 82,2 Q92,44 84,78 Q58,92 38,74 L0,34 L-36,76 Q-60,92 -84,76 Q-92,40 -80,2 Z', c: ROJA}]} /></g>}</g>} /></Cam></Pintado>
); };
const SeVa: React.FC<PropsPlano> = ({f, dur}) => { const u = f / dur, e = mez(0.62, 0.2, Math.pow(u, 0.7)); return (
  <Pintado><Canon id="b9c" d={0.5} x0={250} x1={830} v={90} y1={1000} sem={6} nieve={0} /><Dib o={10} q={[{d: 'M-300,1000 Q200,968 540,976 T1400,992 V2300 H-300 Z', c: arena(0.6)}, {d: 'M470,980 Q700,1080 420,1220 T300,2000 H1100 Q900,1500 900,1300 T610,980 Z', c: '#3E8CC4'}]} />
    <g transform={`translate(${n1(mez(430, 520, u))} ${n1(mez(1330, 1010, Math.pow(u, 0.7)))}) scale(${n1(e * 100)}e-2)`}>
      <Dib o={8} q={[{d: lin([-16, -150], [-22 + Math.sin(f * 0.5) * 16, -70], [-20, -Math.max(0, Math.sin(f * 0.5)) * 34]), c: '#3A3468', w: 44}, {d: lin([18, -150], [22 - Math.sin(f * 0.5) * 16, -70], [20, -Math.max(0, -Math.sin(f * 0.5)) * 34]), c: '#3A3468', w: 44}]} />
      <Dib o={8} q={[{d: lin([-56, -278], [-84, -210 + Math.sin(f * 0.5) * 14], [-74, -150]), c: '#D5DBEC', w: 38}, {d: lin([56, -278], [84, -210 - Math.sin(f * 0.5) * 14], [74, -150]), c: '#D5DBEC', w: 38}, {d: 'M-60,-286 Q0,-320 60,-286 L52,-140 H-52 Z', c: '#F4F6FB'}, {d: 'M-50,-292 Q0,-270 50,-292 V-264 Q0,-242 -50,-264 Z', c: ROJA}]} /><Dib o={8} q={[{d: 'M-58,-362 Q-64,-290 -40,-262 H40 Q64,-290 58,-362 Z', c: ELLA_Q.pelo}, {d: circ(0, -440, 16), c: '#FFFFFF'}, {d: 'M-62,-352 Q-66,-428 0,-430 Q66,-428 62,-352 Q0,-334 -62,-352 Z', c: '#FFFFFF'}]} /></g>
    <g transform={`translate(${n1(-12 * u)} ${n1(24 * u)})`}><ElM f={f} x={830} y={1270} e={2.5} chal gesto={{ojos: 'susto', boca: 'floja', mira: [-8, -5]}} giro={-5} manos={[[-104, 116], [96, 120]]} /></g></Pintado>
); };

// ------------------------------------------------------------------ 10 · «Son tres horas a pie. Han pasado ocho. Y no viene nadie»
const Ruta: React.FC<PropsPlano> = ({f, dur}) => { const P: P2[] = [[770, 1200], [600, 1130], [430, 1180], [300, 1060], [390, 930], [610, 900], [760, 800], [690, 660], [500, 620], [340, 540]], n = P.length - 1, u = tramo(f, 4, dur - 6) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i, p: P2 = [mez(P[i][0], P[i + 1][0], k), mez(P[i][1], P[i + 1][1], k)], rio = `M${P.map((q) => q.join(',')).join(' L')}`; return (
  <Pintado><rect width={1080} height={1920} fill={roca(0.35, 1)} />{[0, 1, 2, 3].map((j) => <path key={j} d={rio} transform={`translate(${j * 6} ${j * 10})`} fill="none" stroke={roca(0.35, [2, 0, 3, 2][j])} strokeWidth={430 - j * 100} strokeLinejoin="round" strokeLinecap="round" />)}
    <path d={rio} fill="none" stroke={T} strokeWidth={104} strokeLinejoin="round" strokeLinecap="round" /><path d={rio} fill="none" stroke="#3E8CC4" strokeWidth={82} strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M${P.slice(0, i + 1).map((q) => q.join(',')).join(' L')} L${n1(p[0])},${n1(p[1])}`} fill="none" stroke="#FFFFFF" strokeWidth={20} strokeDasharray="4 38" strokeLinecap="round" />
    <g transform={`translate(${P[0][0]} ${P[0][1]})`}>{[0, 1].map((j) => { const v = ((f / 22 + j / 2) % 1); return <circle key={j} r={n1(48 + v * 70)} fill="none" stroke={AMA} strokeWidth={12} opacity={1 - v} />; })}<Dib o={10} q={[{d: circ(0, 0, 46), c: AMA}]} /></g>
    <g transform={`translate(${n1(p[0])} ${n1(p[1])})`}><Dib o={10} q={[{d: 'M0,0 Q-62,-70 -62,-112 A62,62 0 1 1 62,-112 Q62,-70 0,0 Z', c: ROJA}, {d: circ(0, -112, 25), c: '#FFFFFF'}]} /></g>
    <Texto x={540} y={380} t="3 HORAS" size={170} borde={40} /></Pintado>
); };
/** las horas pasan sobre él: se hace de noche y se va cubriendo de nieve */
export const Pasan: React.FC<PropsPlano & {contador?: boolean}> = ({f, dur, contador = true}) => { const u = lim(f / (dur - 6)), n = Math.min(8, 3 + Math.floor(u * 5.6)), malo = n > 3; return (
  <Pintado><Cam x={540} y={960} z={1.02}><Canon id="c2c" d={0.45 * (1 - u)} nieve={u} sem={6} /><g transform={`rotate(${n1(-50 + 100 * u)} 540 1500)`}><Dib o={8} q={[{d: circ(540, 330, 58), c: '#FFF3C4'}]} /></g><Rio f={f} id="c2" d={0.45 * (1 - u)} hielo={u > 0.5 ? undefined : null} dentro={<El f={f} g={mez(0, 7, u)} chal nieve={u} frio={0.42 * u} gesto={u > 0.5 ? {ojos: 'sueno', cierre: 0.35 + 0.2 * u, boca: 'floja'} : {ojos: 'susto', boca: 'floja', mira: [-7, 0]}} giro={mez(-4, 10, u)} manos={[[-92, 110], [92, 114]]} />} />{u > 0.25 && <Nieve f={f} n={Math.round(56 * u)} r={11} v={11} />}</Cam>
    {contador && <g transform={`translate(540 232) scale(${n1(100 + 12 * Math.max(0, 1 - ((u * 5.6) % 1) * 3))}e-2)`}><Texto x={0} y={0} t={`${n} HORAS`} size={140} c={malo ? '#FF5B4C' : '#FFFFFF'} borde={38} /></g>}</Pintado>
); };
/** por encima de su hombro: el cañón, vacío */
const Vacio: React.FC<PropsPlano> = ({f, dur}) => (
  <Pintado><Cam x={540} y={960} z={1 + 0.06 * (f / dur)}><Canon id="c3c" x0={300} x1={780} v={110} y1={1060} sem={6} a="#141F6B" b="#5563CC" /><Dib o={10} q={[{d: 'M-300,1060 Q200,1020 540,1032 T1400,1050 V2300 H-300 Z', c: '#D5DBFF'}]} /><path d="M536,1036 Q640,1100 430,1230 T260,2000 H860 Q720,1500 740,1290 T566,1034 Z" fill="#27409E" stroke={T} strokeWidth={10} /><Nieve f={f} n={50} r={9} v={6} s={8} /></Cam>
    <g transform={`translate(790 ${n1(1560 + Math.sin(f * 0.2) * 5)}) scale(3)`}><Dib o={5} q={[{d: 'M-120,220 Q-118,4 -52,-22 H52 Q118,4 120,220 Z', c: ROJA}, {d: 'M-72,-40 Q-84,-168 0,-172 Q84,-168 72,-40 Q0,0 -72,-40 Z', c: AMA}, {d: 'M-74,-104 Q-70,-184 0,-186 Q70,-184 74,-104 Q50,-126 28,-114 Q0,-136 -30,-114 Q-52,-128 -74,-104 Z', c: '#FFFFFF'}, {d: 'M-104,30 Q-86,-14 -52,-24 Q-56,8 -104,30 Z M104,30 Q86,-14 52,-24 Q56,8 104,30 Z', c: '#FFFFFF'}]} /></g><Nieve f={f} n={22} r={17} v={10} s={4} /></Pintado>
);

// ------------------------------------------------------------------ 11 · «Él empieza a ver cosas que no están»
/** gente hecha de nieve: `v` = cuánto se ha deshecho (0-1) */
const Sombra: React.FC<{x: number; y: number; e: number; f: number; v: number; s: number}> = ({x, y, e, f, v, s}) => {
  const a = Math.sin(f * 0.34 + s) * 24;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><g opacity={1 - lim(v * 1.9)}><Dib o={8} q={[{d: lin([-20, -120], [-26, 0]), c: '#E9F1FF', w: 46}, {d: lin([22, -120], [26, 0]), c: '#E9F1FF', w: 46}, {d: lin([54, -262], [104, -318], [116 + a, -400]), c: '#E9F1FF', w: 40}, {d: lin([-54, -262], [-88, -196], [-78, -132]), c: '#E9F1FF', w: 40}, {d: 'M-60,-270 Q0,-306 60,-270 L52,-110 H-52 Z', c: '#E9F1FF'}, {d: circ(0, -356, 60), c: '#E9F1FF'}]} /><path d="M-24,-364 q9,-9 18,0 M8,-364 q9,-9 18,0 M-16,-336 Q2,-320 20,-336" stroke={T} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      {v > 0.02 && <g fill="#FFFFFF" opacity={1 - lim((v - 0.5) * 2)}>{Array.from({length: 26}, (_, i) => { const ox = (rnd(i + s) - 0.5) * 130, oy = -rnd(i * 3 + s) * 410; return <circle key={i} cx={n1(ox + v * (110 + rnd(i) * 190))} cy={n1(oy + v * v * 190 - v * 40)} r={n1((9 + rnd(i + 6) * 17) * (1 - v * 0.5))} />; })}</g>}</g>
  );
};
const Visiones: React.FC<{f: number; id: string; ap: number; v: number; gesto: PropsEl['gesto']; brazo: number}> = ({f, id, ap, v, gesto, brazo}) => (
  <g><Canon id={`${id}c`} x0={210} x1={900} sem={6} /><Nieve f={f} n={24} r={8} o={0.8} s={30} /><Rio f={f} id={id} x={760} y={1140} e={1.6} detras={<g opacity={ap}>{[[-452, 0.62, 0], [-330, 0.72, 2], [-206, 0.62, 4]].map(([x, e, s], i) => <Sombra key={i} x={x} y={-116} e={e} f={f} s={s} v={lim(v * 1.35 - i * 0.16)} />)}</g>}
    dentro={<El f={f} g={mez(6, -3, brazo)} {...NOCHE} gesto={gesto} giro={mez(8, -6, brazo)} manos={[[mez(-94, -152, brazo), mez(116, -6, brazo)], [92, 112]]} abiertas={brazo > 0.4} />} /><Nieve f={f} n={34} r={11} /></g>
);
/** marco de nube: esto pasó antes, o solo en su cabeza */
const Nube: React.FC<{f: number}> = ({f}) => <g fill="#FFFFFF">{Array.from({length: 34}, (_, i) => { const [x, y] = i < 10 ? [i * 120, -20] : i < 20 ? [(i - 10) * 120, 1950] : i < 27 ? [-40, (i - 20) * 300 + 80] : [1120, (i - 27) * 300 + 80]; return <circle key={i} cx={x} cy={y} r={n1(118 + rnd(i) * 40 + Math.sin(f * 0.16 + i * 1.7) * 10)} />; })}</g>;
const VeCosas: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={960} z={1.03}><Visiones f={f} id="c4" ap={tramo(f, 5, 17)} v={0} gesto={f > 13 ? {ojos: 'susto', boca: 'sonrisa', mira: [-7, 0]} : {ojos: 'sueno', cierre: 0.55, boca: 'floja'}} brazo={tramo(f, 18, 28)} /></Cam><Nube f={f} /></Pintado>;
const NoEstan: React.FC<PropsPlano> = ({f, dur}) => { const v = tramo(f, 3, dur * 0.72); return <Pintado><Cam x={515} y={985} z={1.18}><Visiones f={f + 46} id="c5" ap={1} v={v} gesto={v > 0.55 ? {ojos: 'susto', boca: 'floja', mira: [-7, 2]} : {ojos: 'susto', boca: 'sonrisa', mira: [-7, 0]}} brazo={1 - tramo(f, 16, 30)} /></Cam><Nube f={f + 46} /></Pintado>; };

// ------------------------------------------------------------------ 12 · «Se le cierran los ojos…»
const Pesan: React.FC<PropsPlano> = ({f, dur}) => { const u = f / dur, c = lim(0.42 + 0.62 * u - 0.24 * Math.max(0, Math.sin(f * 0.36)) * (1 - u)); return (
  <Pintado><FondoR k={2} /><g transform={`translate(0 ${n1(26 * u)})`}><ElM f={0} x={650} y={1760} e={7.4} {...NOCHE} giro={2 + 8 * u} gesto={{ojos: 'sueno', cierre: c, boca: 'floja', mira: [-4, 5]}} manos={[[-90, 150], [90, 150]]} /></g><Nieve f={f} n={16} r={26} v={9} s={3} /></Pintado>
); };
/** lo que ve él: los párpados se cierran sobre el cañón */
const Parpados: React.FC<PropsPlano> = ({f, dur}) => { const a = lim(0.34 + 0.76 * (f / (dur - 8)) - 0.42 * Math.max(0, Math.sin(f * 0.34)) * (1 - f / dur)), h = 1010 * a; return (
  <Pintado><g style={{filter: `blur(${n1(3 + 9 * a)}px)`}}><Canon id="c7c" x0={300} x1={780} v={110} y1={1060} sem={6} a="#141F6B" b="#5563CC" /><Dib o={10} q={[{d: 'M-300,1060 Q200,1020 540,1032 T1400,1050 V2300 H-300 Z', c: '#D5DBFF'}]} /><path d="M536,1036 Q640,1100 430,1230 T260,2000 H860 Q720,1500 740,1290 T566,1034 Z" fill="#27409E" stroke={T} strokeWidth={10} /><Nieve f={f} n={40} r={13} v={5} s={8} /></g>
    <path d={`M-20,-20 H1100 V${n1(h - 260 * (1 - a) - 60)} Q540,${n1(h + 150)} -20,${n1(h - 260 * (1 - a) - 60)} Z`} fill="#141833" /><path d={`M-20,1940 H1100 V${n1(1920 - h * 0.86 + 260 * (1 - a) + 60)} Q540,${n1(1920 - h * 0.86 - 110)} -20,${n1(1920 - h * 0.86 + 260 * (1 - a) + 60)} Z`} fill="#141833" /></Pintado>
); };

// ------------------------------------------------------------------ 13 · «¡Y se cae!» — 14 · «Clava un palo… y aguanta»
const SeCae: React.FC<PropsPlano> = ({f}) => { const k = Math.pow(lim((f - 2) / 21), 2.4), g = mez(16, 77, k) + (f > 23 ? Math.sin((f - 23) * 0.9) * 3 * Math.exp(-(f - 23) / 9) : 0), [tx, ty] = f > 22 && f < 34 ? tiembla(f, 11 * (1 - (f - 22) / 12)) : [0, 0]; return (
  <Pintado><Cam x={600 - tx} y={960 - ty} z={1.06}><Canon id="c8c" /><Rio f={f} id="c8" x={450} hielo={[-240, -150, 270, 330]}
    dentro={<El f={f} g={g} {...NOCHE} gesto={k > 0.12 ? {ojos: 'susto', boca: 'grito', mira: [-3, -5]} : {ojos: 'cerrados', boca: 'floja'}} giro={mez(14, -10, k)} manos={k > 0.12 ? [[-138, -64 + Math.sin(f) * 18], [118, -112 - Math.sin(f) * 16]] : [[-98, 118], [96, 122]]} abiertas={k > 0.12} />} encima={<g><Salpica f={f - 22} x={372} y={WSY} e={0.9} n={9} /><Salpica f={f - 23} x={70} y={WSY} e={0.8} n={9} /></g>} /><Nieve f={f} n={34} r={11} /></Cam></Pintado>
); };
const Rama: React.FC<{d: string; w?: number}> = ({d, w = 24}) => <Dib o={7} q={[{d, c: '#9A5B3A', w}]} />;
const PaloD: React.FC<PropsPlano> = ({f}) => { const k = Math.pow(lim((f - 2) / 9), 2.2), y = mez(-330, 0, k), [tx, ty] = f > 10 && f < 20 ? tiembla(f, 12 * (1 - (f - 10) / 10)) : [0, 0], piel = tinte(EL_Q.piel, '#A9C4F2', 0.42); return (
  <Pintado><FondoR /><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Rio f={f} id="c9" x={540} y={1060} e={4.2} hielo={[-96]} />
    <g transform={`translate(0 ${n1(y)})`}><Dib o={13} q={[{d: lin([640, 60], [520, 1330]), c: '#9A5B3A', w: 88}, {d: lin([612, 420], [760, 330]), c: '#9A5B3A', w: 50}]} /><path d="M626,140 L600,440 M584,560 L560,900" stroke="#C98658" strokeWidth={16} strokeLinecap="round" />
      <Dib o={13} q={[{d: lin([1000, 330], [640, 470]), c: piel, w: 124}, {d: lin([1300, 210], [900, 370]), c: AMA, w: 230}]} /><path d="M860,280 L930,470" stroke="#FFF3DC" strokeWidth={42} strokeLinecap="round" /><Dib o={13} q={[{d: 'M500,400 Q560,340 690,372 L700,560 Q600,610 506,560 Z', c: piel}, ...[0, 1, 2].map((i) => ({d: `M${660 - i * 4},${424 + i * 56} Q560,${404 + i * 56} 498,${430 + i * 56}`, c: piel, w: 50}))]} /></g>
    {/* la arena, por delante de lo clavado */}<path d="M-20,1062 H1100 V1960 H-20 Z" fill={arena(0)} opacity={0.35} />{f > 10 && f < 24 && <Rayas x={540} y={1066} r={120 + (f - 10) * 16} l={90} a0={195} a1={345} n={6} />}<g transform="translate(540 1050)"><Salpica f={f - 10} x={0} y={0} e={1.5} c="#C3B0E4" /></g></g></Pintado>
); };
const Aguanta: React.FC<PropsPlano> = ({f}) => { const v = Math.sin(f * 1.7) * 2.2, top: P2 = [196 + v, -330], pie: P2 = [214, 92], en = (u: number): P2 => [mez(top[0], pie[0], u), mez(top[1], pie[1], u)]; return (
  <Pintado><Cam x={600} y={980} z={1.12}><Canon id="d1c" /><Rio f={f} id="d1" x={450} hielo={[-240, -150, 330]}
    dentro={<g><Rama d={`M${n1(top[0])},${top[1]} L${pie[0]},${pie[1]}`} /><El f={f} g={43 + v} {...NOCHE} nieve={0.2} gesto={{ojos: 'susto', boca: 'dientes', mira: [-3, 5], suda: true}} giro={-24} agarra={[en(0.24), en(0.4)]} /></g>} /><Nieve f={f} n={40} r={11} /><Vaho f={f} x={590} y={620} cada={18} /></Cam></Pintado>
); };

export {Bufanda, CieloC, Rama, Sombra, sinAbrigo};
export const PLANOS_ARENAS_2: Record<string, React.FC<PropsPlano>> = {are_primero: Primero, are_fueella: FueElla, are_agarra: Agarra, are_saca: Saca, are_hunde: Hunde, are_cavan: Cavan, are_cierra: Cierra, are_movil: Movil, are_ropa: Ropa, are_seva: SeVa, are_ruta: Ruta, are_pasan: Pasan, are_vacio: Vacio, are_vecosas: VeCosas, are_noestan: NoEstan, are_pesan: Pesan, are_parpados: Parpados, are_secae: SeCae, are_palo: PaloD, are_aguanta: Aguanta};
