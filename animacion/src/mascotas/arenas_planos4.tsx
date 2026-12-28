// Short 33 v2, contado en orden: las dos manos del principio (y del final), él pide que lo deje allí, y ella, que llega.
import React from 'react';
import {Canon, Dib, EL_Q, El, ElM, Ella, EllaM, FondoR, Nieve, P2, PIE, ROJA, Rayas, Rescate, Rio, Salpica, T, Vaho, WS, arena, lin} from './arenas_set';
import {Bufanda, EnRio, Pasan, sinAbrigo} from './arenas_planos2';
import {tiembla} from './arenas_planos';
import {PIEL_ELLA} from './arenas_planos3';
import {Gorro} from './hielo_set';
import {Medio, Quien} from './niagara_set';
import {Cam} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rnd, tramo} from './pintura';

const ELLA_FRIA: Quien = {...sinAbrigo, piel: PIEL_ELLA}, NARANJA = '#FF8A3D';

// ------------------------------------------------------------------ 1 · fotograma 0, final y «él la sacó»
/** los dos, de día, en corte. `u` = cuánto le falta a él para llegar (1 = las manos casi se tocan) · `s` = lo que se escurre ella · `t` = lo que ya ha salido (con las manos cogidas) */
const Dame: React.FC<{f: number; id: string; u?: number; s?: number; t?: number; coge?: boolean; roce?: number}> = ({f, id, u = 1, s = 0, t = 0, coge = false, roce = 0}) => {
  const tir = coge ? Math.sin(f * 0.9) * 3 * (1 - t) : 0, XE = coge ? -186 + 30 * t : -236, XL = coge ? 262 + 26 * t : 338 + 90 * (1 - u);
  const M: P2 = [mez(38, 62, t) + tir, mez(-236, -262, t)];                       // las manos cogidas
  const mE: P2 = coge ? [M[0] - 8, M[1] + 6] : [-8 + 14 * roce - 12 * s, -246 - 6 * roce + 40 * s + Math.sin(f * 0.8) * 3], mL: P2 = coge ? [M[0] + 8, M[1] - 6] : [84 + 90 * (1 - u) - 14 * roce, -262 - 60 * (1 - u) + 22 * s];
  const cadL: P2 = [16, mez(mez(-198, -178, u), -206, t)], gL = mez(mez(-24, -31, u), -4, t), k = 1 - 0.94 * t;
  return (
    <g><Canon id={`${id}c`} d={1} x0={150} x1={950} sem={3} />
      <Rio f={f} id={id} d={1} x={508} y={1100} e={1.56} hielo={null}
        dentro={<g>
          {t < 0.7 && <g opacity={1 - t}><ellipse cx={XE - 6} cy={74} rx={58} ry={104} fill={arena(1, 2)} opacity={0.75} /><ellipse cx={XE - 60} cy={26} rx={44} ry={48} fill={arena(1, 2)} opacity={0.6} /></g>}
          <EnRio f={f} ella x={XE} s={-1} k={k} sube={-20 * s} g={mez(-15, -14, t) + s * 5} pie2={[mez(-64, -46, t), mez(30 + 18 * s, -14, t)]} gesto={coge && t > 0.6 ? {ojos: 'susto', boca: 'o'} : {ojos: 'susto', boca: 'grito', mira: [-7, -5]}} giro={-8} manos={[[0, 0], [98, 30 + Math.sin(f * 0.9) * 16]]} agarra={[[XE - mE[0], mE[1]], null]} abiertas={!coge} />
          <EnRio f={f} x={XL} k={0} cad={cadL} pie={[-62, -16]} pie2={[108, -16]} s2={-1} g={gL} gesto={coge ? {ojos: 'fuerza', boca: 'dientes'} : {ojos: 'susto', boca: 'grito', mira: [-7, 5]}} giro={6} manos={[[0, 0], [92, 92]]} agarra={[[mL[0] - XL, mL[1]], coge ? [mL[0] - XL + 34, mL[1] - 22] : null]} abiertas={!coge} />
        </g>}
        encima={<g>{[0, 1].map((i) => { const v = (f * 0.045 + i / 2) % 1; return <ellipse key={i} cx={XE} cy={WS + 2} rx={n1(70 + v * 90)} ry={n1(9 + v * 9)} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={(1 - v) * (1 - t)} />; })}
          {Array.from({length: 10}, (_, i) => { const v = (rnd(i) + f * 0.05) % 1, l = i % 2 ? 1 : -1; return <circle key={i} cx={n1(XE + l * mez(100, 40, v))} cy={n1(8 + rnd(i + 4) * 90 + v * 16)} r={n1(5 + rnd(i) * 5)} fill={arena(1, 1)} stroke={T} strokeWidth={2.6} opacity={Math.sin(v * Math.PI) * (1 - t)} />; })}</g>} /></g>
  );
};
const F0: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={960} z={1 + 0.03 * lim(f / 26)}><Dame f={f} id="v0" roce={tramo(f, 1, 12) * (1 - tramo(f, 13, 20))} s={tramo(f, 13, 22)} /></Cam></Pintado>;
/** los instantes de justo antes: él llega corriendo y tiende la mano. Al repetirse, el vídeo enlaza con el fotograma 0 */
const Antes: React.FC<PropsPlano> = ({f, dur}) => <Pintado><Cam x={540} y={960} z={1}><Dame f={f - dur} id="v0" u={tramo(f, 2, dur - 2)} /></Cam></Pintado>;
const LaSaca: React.FC<PropsPlano> = ({f}) => { const t = tramo(f, 10, 24), [tx, ty] = f > 9 && f < 18 ? tiembla(f, 7) : [0, 0]; return (
  <Pintado><Cam x={540 - tx} y={960 - ty} z={1.04}><Dame f={f} id="v1" coge t={t} />{f < 27 && <g transform="translate(508 1100) scale(1.56)"><Salpica f={f - 11} x={-180} y={WS} e={0.8} c={arena(1)} /></g>}{f > 2 && f < 11 && <Rayas x={567} y={724} r={86 + (f - 2) * 7} l={46} n={8} a0={200} a1={340} w={11} />}</Cam></Pintado>
); };

// ------------------------------------------------------------------ 2 · «Su novia se hunde en arenas movedizas»
/** la bota de ella, de cerca: la arena se cierra por los dos lados y tira hacia abajo */
const BotaElla: React.FC<PropsPlano> = ({f, dur}) => { const y = -46 + 50 * tramo(f, 0, dur) - Math.max(0, Math.sin(f * 0.5)) * 10; return (
  <Pintado><Cam x={540} y={960} z={1}><Rio f={f} id="v2" x={560} y={420} e={4.9} d={1} hielo={null} dentro={<g><ellipse cx={0} cy={100} rx={72} ry={100} fill={arena(1, 2)} opacity={0.7} /><Ella f={0} parte="piernas" cad={[6, -104 + y]} pie={[PIE[0], PIE[1] + y]} pie2={[-300, -20]} /></g>} encima={<g>
    {Array.from({length: 18}, (_, i) => { const s = i % 2 ? 1 : -1, u = (rnd(i) + f * 0.05) % 1; return <circle key={i} cx={n1(s * mez(100, 42, u))} cy={n1(16 + rnd(i + 8) * 150 + u * 16)} r={n1(4 + rnd(i) * 5)} fill={arena(1, 1)} stroke={T} strokeWidth={2.4} opacity={Math.sin(u * Math.PI)} />; })}
    {[-1, 1].map((s) => <g key={s} transform={`translate(${n1(s * (90 - 12 * Math.sin(f * 0.4)))} 84) scale(${s} 1)`}><Dib o={4} q={[{d: 'M-32,0 L0,-26 V-11 H36 V11 H0 V26 Z', c: '#FFFFFF'}]} /></g>)}</g>} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 2 · «una pareja va de excursión»
const Macuto: React.FC<{x: number; y: number; e?: number; g?: number; c: string; c2: string}> = ({x, y, e = 1, g = 0, c, c2}) => (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><Dib o={9} q={[{d: 'M-92,-40 Q-128,-30 -120,40 Q-112,84 -84,84 Z M92,-40 Q128,-30 120,40 Q112,84 84,84 Z', c: c2}, {d: 'M-96,96 Q-112,-60 -84,-128 Q0,-168 84,-128 Q112,-60 96,96 Q0,116 -96,96 Z', c}, {d: 'M-90,-82 Q-92,-150 0,-156 Q92,-150 90,-82 Q0,-52 -90,-82 Z', c: c2}, {d: 'M-62,-8 Q0,8 62,-8 L56,72 Q0,86 -56,72 Z', c: c2}, {d: lin([-92, -178], [92, -178]), c: '#F4EBD8', w: 62}]} />
    <path d="M-44,-206 V-150 M44,-206 V-150 M-34,-66 V-26 M34,-66 V-26" stroke={T} strokeWidth={11} strokeLinecap="round" /></g>
);
/** plano abierto: el cañón entero, los dos juntos en el arroyo y sus mochilas en la orilla */
const Pareja: React.FC<PropsPlano> = ({f, dur}) => { const u = f / dur, h = Math.sin(f * 0.8) * 5; return (
  <Pintado><Cam x={540} y={1000} z={1 + 0.05 * u}><Canon id="v9c" d={1} x0={250} x1={830} v={80} y1={1000} sem={3} />
    <Dib o={11} q={[{d: 'M-300,930 Q200,902 540,912 T1400,924 V1300 H-300 Z', c: arena(1, 1)}, {d: 'M-300,968 Q200,946 540,956 T1400,962 V1400 H-300 Z', c: '#48B4DC'}]} />
    <ElM f={f} piernas x={mez(770, 706, tramo(f, 0, 14))} y={748 - Math.abs(Math.sin(f * 0.45)) * 8 * (1 - tramo(f, 12, 16))} e={1.24} g={-9} gesto={{ojos: 'susto', boca: 'grito', mira: [-8, 5]}} giro={-3} manos={[[-142, 58 + h * 0.5], [92, 74]]} abiertas />
    <EllaM f={f} x={338} y={832} e={1.24} g={-8} gesto={{ojos: 'susto', boca: 'grito', mira: [8, -5]}} giro={-5} flip={1} manos={[[-128, -34 + h], [134, 4 - h]]} abiertas />
    <Dib o={0} q={[{d: 'M-300,1010 Q200,1002 540,1008 T1400,1006 V1400 H-300 Z', c: '#3FA6D4'}]} />
    {[0, 1].map((i) => { const v = (f * 0.045 + i / 2) % 1; return <g key={i} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={1 - v}><ellipse cx={344} cy={1012} rx={n1(104 + v * 100)} ry={n1(12 + v * 12)} /><ellipse cx={726} cy={1012} rx={n1(100 + v * 60)} ry={n1(10 + v * 8)} /></g>; })}
    <path d="M60,1062 H190 M470,1086 H600 M820,1058 H950 M250,1120 H330 M700,1126 H800" stroke="#CDEFFF" strokeWidth={11} strokeLinecap="round" strokeDasharray="70 40" strokeDashoffset={-f * 4} />
    <Dib o={12} q={[{d: 'M-300,1180 Q100,1140 420,1168 T980,1150 T1400,1172 V2300 H-300 Z', c: arena(1)}]} />
    {Array.from({length: 34}, (_, i) => <circle key={i} cx={n1(rnd(i) * 1080)} cy={n1(1220 + rnd(i + 40) * 660)} r={n1(5 + rnd(i + 9) * 6)} fill={arena(1, i % 3 ? 2 : 1)} />)}
    <path d="M806,1322 L930,986" stroke={T} strokeWidth={30} strokeLinecap="round" /><path d="M806,1322 L930,986" stroke="#D9DEEC" strokeWidth={14} strokeLinecap="round" /><path d="M922,1010 L936,970" stroke={T} strokeWidth={44} strokeLinecap="round" />
    <ellipse cx={800} cy={1340} rx={150} ry={20} fill={arena(1, 2)} /><ellipse cx={250} cy={1352} rx={150} ry={20} fill={arena(1, 2)} />
    <Macuto x={790} y={1246} e={0.98} g={5} c="#2FA36B" c2="#25845A" /><Macuto x={254} y={1262} e={0.92} g={-6} c="#7B57C8" c2="#6242A6" /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3 · «Pero al sacarla… se hunde él»
/** los dos de pie, a salvo: el respiro dura un segundo */
const Alivio: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={545} y={900} z={1.32 + f * 0.002}><Canon id="v3c" d={1} x0={170} x1={930} sem={3} /><Rio f={f} id="v3" d={1} x={540} y={1190} e={1.5} hielo={null}
    dentro={<g><EnRio f={f} ella x={-96} s={-1} g={-5} gesto={{ojos: 'calma', boca: 'o'}} manos={[[-118, 62], [70, 110]]} /><EnRio f={f} x={104} g={-3 + Math.sin(f * 0.3) * 1.5} gesto={{ojos: 'calma', boca: 'sonrisa'}} manos={[[-112, 44], [84, 112]]} /></g>} /></Cam></Pintado>
);
/** bajo el agua: el fondo cede debajo de su bota */
const Cede: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 5, dur), y = 74 * k; return (
  <Pintado><Canon id="v4c" d={1} x0={150} x1={950} sem={3} /><Cam x={540} y={960} z={1}><Rio f={f} id="v4" x={560} y={1050} e={4.2} d={1} hielo={null} dentro={<g>{k > 0 && <ellipse cx={-6} cy={40 * k} rx={74} ry={n1(16 + 50 * k)} fill={arena(1, 2)} />}<El f={0} cad={[26, -246 + y]} pie={[8, -18 + y]} pie2={[150, -18]} manos={[[-120, -60], [120, -60]]} /></g>}
    encima={<g><path d={`M-140,6 Q-70,${n1(6 + 26 * k)} -44,${n1(10 + 34 * k)} M46,${n1(10 + 34 * k)} Q74,${n1(6 + 26 * k)} 130,4`} stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" opacity={k} />{Array.from({length: 14}, (_, i) => { const s = i % 2 ? 1 : -1, u = (rnd(i) + f * 0.07) % 1; return <circle key={i} cx={n1(s * mez(110, 44, u))} cy={n1(10 + rnd(i + 8) * 26 + u * 20)} r={n1(4 + rnd(i) * 5)} fill={arena(1, 1)} stroke={T} strokeWidth={2.4} opacity={f > 4 ? Math.sin(u * Math.PI) : 0} />; })}
      {k > 0.05 && <g transform={`translate(-86 ${n1(-46 + 22 * k)})`}><Dib o={5} q={[{d: 'M0,40 L-30,4 H-12 V-34 H12 V4 H30 Z', c: '#FFFFFF'}]} /></g>}</g>} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 6 · «Él le pide lo más difícil: que lo deje allí»
/** cogidos de la mano; ella dice que no con la cabeza, y él señala el camino de vuelta */
const Pide: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 36, 46), no = Math.sin(f * 0.55) * 9; return (
  <Pintado><Cam x={545} y={930} z={1.16}><Canon id="v5c" d={0.72} x0={150} x1={920} sem={3} nieve={0} /><Rio f={f} id="v5" d={0.72} x={640} y={1170} e={1.72} hielo={null}
    dentro={<g><g transform="translate(-214 0) scale(-1 1)"><Ella f={f} cad={[8, -196]} pie={[-34, -16]} pie2={[92, -16]} s2={-1} g={-12} gesto={{ojos: 'susto', boca: 'floja', mira: [-6, 3]}} giro={no} agarra={[[-118, -206], [-96, -186]]} /></g>
      <El f={f} g={-4} gesto={{ojos: 'firme', boca: f % 9 < 5 ? 'o' : 'floja', mira: k > 0.5 ? [8, -2] : [-7, -2]}} giro={-6 + 8 * k} agarra={[[-88, -200], k > 0 ? [mez(86, 168, k), mez(-120, -286, k)] : null]} manos={[[-92, 90], [90, 96]]} />{k > 0.95 && <Dib o={6} q={[{d: lin([178, -296], [222, -322]), c: EL_Q.piel, w: 21}]} />}</g>} /></Cam></Pintado>
); };
/** la cara de ella */
const LoDeja: React.FC<PropsPlano> = ({f, dur}) => (
  <Pintado><FondoR d={0.72} g={6} /><Cam x={540} y={960} z={1 + 0.06 * (f / dur)}><EllaM f={f} x={510} y={1190} e={4.2} flip={-1} gesto={{ojos: 'susto', boca: 'floja', mira: [-5, 7]}} giro={4 + 5 * tramo(f, 8, 26)} manos={[[-90, 150], [90, 150]]} /></Cam></Pintado>
);

// ------------------------------------------------------------------ 8 · «Se hace de noche, nieva»
const Anochece: React.FC<PropsPlano> = (p) => <Pasan {...p} contador={false} />;

// ------------------------------------------------------------------ 16-17 · «Ella había llegado» · «La encontraron con hipotermia»
const Cartel: React.FC<{x: number; y: number; e?: number}> = ({x, y, e = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}><Dib o={9} q={[{d: 'M-20,0 V-560 H20 V0 Z', c: '#8A5A3C'}, {d: 'M-150,-600 H150 V-400 H-150 Z', c: '#9A5B3A'}]} />
    <g stroke="#FFF3DC" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={-34} cy={-560} r={8} fill="#FFF3DC" /><path d="M-36,-532 L-44,-484 L-70,-440 M-44,-484 L-20,-440 M-36,-524 L-8,-502 M2,-526 V-440" /></g><path d="M50,-500 H112 M88,-526 L114,-500 L88,-474" stroke="#FFF3DC" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <Dib o={7} q={[{d: 'M-160,-596 Q-150,-640 -60,-634 Q40,-652 160,-606 L156,-590 H-156 Z', c: '#FFFFFF'}]} /></g>
);
/** sale del cañón y se agarra al cartel del principio de la ruta */
const Llego: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 16), x = mez(270, 416, k), b = f < 16 ? Math.abs(Math.sin(f * 0.42)) * 16 : 0; return (
  <Pintado><Cam x={560} y={1030} z={1.22 + f * 0.001}><Canon id="v6c" x0={330} x1={760} v={90} y1={1000} sem={6} a="#1B2A86" b="#7D8DF0" /><Dib o={10} q={[{d: 'M-300,1000 Q200,960 540,972 T1400,990 V2300 H-300 Z', c: '#E9ECFF'}]} /><path d="M-100,1130 Q200,1080 420,1110 M700,1090 Q900,1060 1200,1120" stroke="#C3CCF6" strokeWidth={18} fill="none" strokeLinecap="round" />
    <Nieve f={f} n={34} r={9} s={8} o={0.9} /><Cartel x={826} y={1360} e={1.12} />
    <g transform={`translate(${n1(x)} ${n1(1360 - b)}) scale(-1.62 1.62)`}><El f={f} q={ELLA_FRIA} tocado={<Gorro c="#FFFFFF" />} pecho={Bufanda} cad={[0, -232]} pie={[f < 16 ? Math.sin(f * 0.42) * 44 : 34, -16]} pie2={[f < 16 ? -Math.sin(f * 0.42) * 44 : -40, -16]} g={-14} gesto={{ojos: 'susto', boca: f % 12 < 6 ? 'o' : 'floja', mira: [-6, 0]}} giro={4} manos={[[mez(-70, -154, tramo(f, 10, 18)), mez(110, -14, tramo(f, 10, 18))], [30, 96]]} /></g>
    <Dib o={10} q={[{d: 'M-300,1350 Q200,1316 540,1338 T1400,1330 V2300 H-300 Z', c: '#FFFFFF'}]} /></Cam><g transform="translate(1080 0) scale(-1 1)"><Vaho f={f} x={400} y={800} e={1.4} cada={20} /></g><Nieve f={f} n={30} r={15} v={8} s={3} /></Pintado>
); };
/** los guardas la envuelven en una manta */
const Hipotermia: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 16), [tx] = tiembla(f, 5); return (
  <Pintado><Cam x={540} y={1000} z={1.15}><Canon id="v7c" x0={210} x1={900} sem={6} a="#1B2A86" b="#7D8DF0" /><circle cx={150} cy={820} r={330} fill="#FFF3C4" opacity={0.3} /><circle cx={150} cy={820} r={170} fill="#FFF3C4" opacity={0.5} /><Dib o={10} q={[{d: 'M-300,1060 Q200,1020 540,1032 T1400,1050 V2300 H-300 Z', c: '#D5DBFF'}]} /><Nieve f={f} n={30} r={9} s={8} />
    <Rescate f={f} i={1} luz={false} x={170} y={1080} e={1.95} flip={-1} gesto={{ojos: 'calma', boca: 'floja', mira: [-6, 2]}} manos={[[mez(-150, -128, k), 60], [60, 120]]} />
    <Rescate f={f} i={2} luz={false} x={912} y={1080} e={1.95} gesto={{ojos: 'calma', boca: f % 10 < 5 ? 'o' : 'floja', mira: [-6, 2]}} manos={[[mez(-150, -128, k), 60], [60, 120]]} />
    <g transform={`translate(${n1(tx)} 0)`}><Medio f={0} q={ELLA_FRIA} tocado={<Gorro c="#FFFFFF" />} pecho={Bufanda} x={540} y={1110} e={2.05} gesto={{ojos: 'sueno', cierre: 0.32, boca: 'dientes'}} giro={4} manos={[[-36, 96], [36, 96]]} />
      <g transform={`translate(540 ${n1(1110 + 46 * (1 - k))})`} ><Dib o={12} q={[{d: 'M-172,20 Q-120,-62 -52,-52 L0,66 L52,-52 Q120,-62 172,20 Q216,230 196,440 H-196 Q-216,230 -172,20 Z', c: NARANJA}]} /><path d="M0,66 Q-20,220 6,430" stroke={T} strokeWidth={11} fill="none" /><path d="M-184,150 Q-96,196 -14,170 M184,150 Q96,196 14,170 M-196,300 Q-96,346 -10,320 M196,300 Q96,346 14,320" stroke="#FFD9B0" strokeWidth={17} fill="none" strokeLinecap="round" /></g></g><Dib o={10} q={[{d: 'M-300,1372 Q120,1326 420,1352 T980,1344 T1400,1360 V2300 H-300 Z', c: '#F4F6FF'}]} /></Cam><Vaho f={f} x={470} y={960} e={1.4} cada={18} /><Nieve f={f} n={30} r={14} v={8} s={3} /></Pintado>
); };

// ------------------------------------------------------------------ 20 · «Y esa noche… ella lo sacó a él»
/** ella, sola, contra la ventisca, cañón abajo */
const Camina: React.FC<PropsPlano> = ({f, dur}) => { const u = f / dur, p = f * 0.36; return (
  <Pintado><Cam x={540 + 40 * u} y={960} z={1.04}><g transform={`translate(${n1(-70 * u)} 0)`}><Canon id="v8c" x0={190} x1={900} v={80} sem={6} a="#141F6B" b="#5563CC" /></g><Dib o={10} q={[{d: 'M-300,1040 Q200,1000 540,1012 T1400,1030 V2300 H-300 Z', c: '#D5DBFF'}]} /><Nieve f={f} n={40} r={9} v={11} viento={-3.4} s={8} />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={n1(mez(330, 480, u) - 120 - i * 92)} cy={1322 + (i % 2) * 16} rx={30} ry={10} fill="#8FA2E8" stroke={T} strokeWidth={6} />)}
    <g transform={`translate(${n1(mez(400, 560, u))} ${n1(1330 - Math.abs(Math.cos(p)) * 12)}) scale(-1.7 1.7)`}><El f={f} q={ELLA_FRIA} tocado={<Gorro c="#FFFFFF" />} pecho={Bufanda} cad={[0, -236]} pie={[-Math.sin(p) * 62, -16 - Math.max(0, Math.cos(p)) * 30]} pie2={[Math.sin(p) * 62, -16 - Math.max(0, -Math.cos(p)) * 30]} g={-17} gesto={{ojos: 'firme', boca: 'dientes', mira: [-7, 0]}} giro={6} manos={[[-36, 74], [40, 84]]} /></g>
    <Dib o={10} q={[{d: 'M-300,1344 Q200,1310 540,1330 T1400,1322 V2300 H-300 Z', c: '#FFFFFF'}]} /></Cam><Nieve f={f} n={52} r={15} v={15} viento={-3.8} s={3} />
    <g stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.7}>{Array.from({length: 9}, (_, i) => { const v = (f * 0.06 + rnd(i)) % 1; return <path key={i} d={`M${n1(1200 - v * 1500)},${n1(260 + rnd(i + 4) * 1000 + v * 160)} l${n1(120 + rnd(i) * 90)},-20`} />; })}</g></Pintado>
); };
/** él, fuera del agua, con la ropa roja de ella por los hombros */
const Rojo: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 6, 20); return (
  <Pintado><FondoR k={2} g={5} /><circle cx={860} cy={560} r={430} fill="#FFF3C4" opacity={0.2} /><circle cx={860} cy={560} r={240} fill="#FFF3C4" opacity={0.24} /><Nieve f={f} n={24} r={11} s={9} /><Cam x={540} y={960} z={1 + 0.05 * (f / dur)}>
    <Rescate f={f} i={2} x={890} y={1010} e={2.1} gesto={{ojos: 'calma', boca: 'leve', mira: [-6, 4]}} manos={[[-150, 60], [70, 120]]} />
    <ElM f={f} x={440} y={1190} e={3} chal frio={0.18} nieve={0.1} gesto={k > 0.6 ? {ojos: 'calma', boca: 'leve', mira: [-3, 8]} : {ojos: 'susto', boca: 'floja', mira: [-7, 0]}} giro={mez(0, -9, k)} manos={[[mez(-96, -34, k), mez(130, 40, k)], [mez(92, 46, k), mez(134, 74, k)]]} />
    <Dib o={11} q={[{d: 'M-100,1470 Q160,1392 440,1424 T900,1412 T1200,1450 V2100 H-100 Z', c: '#6B51A8'}, {d: 'M-100,1470 Q160,1392 440,1424 T900,1412 T1200,1450 V1500 Q980,1462 820,1486 T420,1490 T-100,1530 Z', c: '#FFFFFF'}]} /></Cam><Nieve f={f} n={20} r={17} v={6} s={3} /></Pintado>
); };

// ------------------------------------------------------------------ portada
/** él, con la pierna tragada por la arena, y la mano de ella que llega desde arriba */
const Portada2: React.FC<PropsPlano> = () => (
  <Pintado><Canon id="vpc" d={1} x0={60} x1={1030} y1={1420} /><Rio f={8} id="vp" d={1} x={620} y={1452} e={1.66} hielo={null}
    dentro={<g><ellipse cx={6} cy={70} rx={74} ry={104} fill={arena(1, 2)} /><El f={0} g={5} q={{...EL_Q, cab: 1.62, h: 112}} pie={[10, 98]} gesto={{ojos: 'susto', boca: 'grito', mira: [-7, -5]}} giro={-6} manos={[[-158, -46], [118, 30]]} abiertas /></g>}
    encima={<g>{[0, 1].map((i) => <ellipse key={i} cx={0} cy={WS + 2} rx={96 + i * 54} ry={11 + i * 6} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.9 - i * 0.4} />)}</g>} />
    <g transform="translate(-66 16)"><Dib o={13} q={[{d: lin([-60, 760], [150, 900]), c: '#F0B48C', w: 104}, {d: 'M120,836 Q220,850 262,930 Q268,1010 200,1012 Q130,1000 96,940 Z', c: '#F0B48C'}, ...[0, 1, 2].map((i) => ({d: lin([238 - i * 34, 930 + i * 26], [318 - i * 40, 972 + i * 40]), c: '#F0B48C', w: 42})), {d: lin([214, 872], [286, 868]), c: '#F0B48C', w: 42}, {d: lin([-240, 640], [40, 826]), c: ROJA, w: 190}]} /><path d="M-10,900 L88,748" stroke="#FFF3DC" strokeWidth={34} strokeLinecap="round" /></g></Pintado>
);

export const PLANOS_ARENAS_4: Record<string, React.FC<PropsPlano>> = {are_dame: F0, are_antes: Antes, are_lasaca: LaSaca, are_botaella: BotaElla, are_pareja: Pareja, are_alivio: Alivio, are_cede: Cede, are_pide: Pide, are_lodeja: LoDeja, are_anochece: Anochece, are_llego: Llego, are_hipotermia: Hipotermia, are_camina: Camina, are_rojo: Rojo, are_portada2: Portada2};
