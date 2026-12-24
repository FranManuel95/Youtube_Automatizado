// Short 29 · primera parte: del borde de la cola al hoyo en la nieve. Decorado en `salto_set.tsx`; lo de tierra, en `salto_tierra.tsx`.
import React from 'react';
import {Bicho} from './hielo_planos';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Abierta, Cam, Dib, Mano, P2, T, Viento, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';
import {AMA, AvionLejos, Casco, Cayendo, Cola, Copos, Cuerpo, EL, EnBorde, Fuego, Manto, Mochila, Nieve, Noche, Pavesas, Pino, Polvareda, Tumbado} from './salto_set';
import {PLANOS_TIERRA} from './salto_tierra';

const CAM0 = {x: 560, y: 960, z: 1.42};
export const F0Salto: React.FC<{f: number; id: string}> = ({f, id}) => { const r = tramo(f, 9, 14) - tramo(f, 24, 32); return (
  <><Noche f={f} id={id} luna={[880, 250]} nubes={[[200, 330, 0.6]]} /><Manto f={f} y={1690} /><Viento f={f} ys={[180, 420, 1490]} />
    <Cam x={CAM0.x} y={CAM0.y} z={CAM0.z + f * 0.0016} r={3 + Math.sin(f * 1.9) * 0.4}><Cola f={f} id={`${id}c`} fuego={262 + f * 1.2} fuera={<EnBorde f={f} resbala={r} gesto={{ojos: 'susto', boca: f % 12 < 8 ? 'grito' : 'dientes', mira: [-6, 9], suda: true}} />} />{f > 9 && f < 30 && <g>{[0, 1, 2].map((i) => <circle key={i} cx={650 + i * 16 + (f - 10) * 3} cy={1300 + (f - 10) * (12 + i * 5)} r={9} fill="#7C8CD8" stroke={T} strokeWidth={5} />)}</g>}</Cam></>
); };
const F0: React.FC<PropsPlano> = ({f}) => <Pintado><F0Salto f={f} id="s0" /></Pintado>;
const Cara: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="s1" luna={null} nubes={[[300, 420, 0.9]]} vel={44} /><Viento f={f} ys={[260, 520, 1560]} vel={150} />
    <Cam x={690} y={900} z={2.5 + f * 0.012} r={-4 + Math.sin(f * 1.7) * 0.6}><Cola f={f} id="s1c" fuego={260} fuera={<EnBorde f={f} luz="#FF7A1F" gesto={{ojos: 'susto', boca: 'o', mira: [-7, 9]}} />} /></Cam></Pintado>
);
const Alto: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 16); return (
  <Pintado><Noche f={f} id="s2" luna={[220, 260]} r={80} nubes={[[180, 760, 0.5]]} vel={12} />
    <Dib o={7} q={[{d: 'M-60,1560 Q300,1500 620,1540 T1140,1510 V2000 H-60 Z', c: '#3E63A8'}]} /><Dib o={5} q={Array.from({length: 78}, (_, i) => { const x = 10 + (i % 26) * 43 + (i % 5) * 6, y = 1586 + (i % 3) * 34 + Math.floor(i / 26) * 116; return {d: `M${x - 17},${y} L${x},${y - 52} L${x + 17},${y} Z`, c: '#2F9A86'}; })} />
    <AvionLejos f={f} id="s2a" x={mez(560, 900, k)} y={mez(960, 560, k)} e={Math.exp(mez(Math.log(1.9), Math.log(0.22), k))} g={2} fuera={<EnBorde f={f} />} />
    <g opacity={tramo(f, 12, 20)}><path d={`M900,640 V${n1(mez(640, 1500, tramo(f, 12, 32)))}`} stroke="#FFFFFF" strokeWidth={10} strokeDasharray="30 20" /><Dib o={6} q={[{d: 'M872,1476 L900,1530 L928,1476 Z', c: '#FFFFFF'}]} /></g>
    <g transform={`translate(520 1130) scale(${rebote(f, 14, 26).toFixed(3)})`}><Texto x={0} y={0} t="5.500" size={210} c="#FFE75A" borde={26} /><Texto x={0} y={128} t="METROS" size={118} borde={20} /></g></Pintado>
); };
const chC = {x: 480, y: 940, z: 1.2};
const Chispa1: React.FC<PropsPlano> = ({f, voz}) => (
  <><Pintado><Noche f={f} id="s3" luna={[900, 260]} nubes={[[500, 200, 0.7]]} /><Manto f={f} y={1690} /><Viento f={f} ys={[170, 1520]} /><Cam {...chC} r={2}><Cola f={f} id="s3c" fuego={90} fuera={<EnBorde f={f} gesto={{ojos: 'susto', boca: 'dientes', mira: [6, -9]}} />} /></Cam></Pintado>
    <Bicho q="chispa" id="s3-ch" cam={chC} en={[250, 735]} e={1.12} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [0.9, 0.9]}, {f: 16, accion: 'senala', mira: [0.7, 1]}]} /></>
);
const Arde: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 2, dur - 4); return (
  <Pintado><Noche f={f} id="s4" luna={null} /><Cam x={mez(440, 230, k)} y={990} z={mez(1.6, 1.3, k)} r={2 + Math.sin(f * 1.6) * 0.5}><Cola f={f} id="s4c" fuego={mez(-60, 130, k)} fuera={<EnBorde f={f} miraFuego gesto={{ojos: 'susto', boca: 'grito', mira: [-9, 2]}} />} /></Cam></Pintado>
); };
const tpC = {x: 240, y: 1010, z: 1.24};
const Topo1: React.FC<PropsPlano> = ({f, voz}) => (
  <><Pintado><Noche f={f} id="s5" luna={null} /><Cam {...tpC} r={2}><Cola f={f} id="s5c" fuego={-150} fuera={<EnBorde f={f} miraFuego gesto={{ojos: 'susto', boca: 'o', mira: [-9, 0]}} />} /></Cam></Pintado>
    <Bicho q="topo" id="s5-t" cam={tpC} en={[210, 1228]} e={1.12} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [-1, -0.2]}]} /></>
);
const Mochi: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect width={1080} height={1920} fill="#7A3358" />{[130, 430, 730, 1030].map((x) => <path key={x} d={`M${x},-20 V1940`} stroke="#9A4A70" strokeWidth={44} />)}
    <Cam x={540} y={960} z={1 + f * 0.006} r={Math.sin(f * 1.8) * 0.8}><Dib o={12} q={[{d: 'M540,300 V520 Q540,570 590,556', c: '#A9B8F0', w: 34}]} /><Mochila x={540} y={880} e={2.5} f={f} arde /><Fuego f={f + 5} x={140} y={1960} w={700} h={760} n={5} /><Fuego f={f} x={960} y={1960} w={600} h={640} n={4} s={2} /></Cam><Pavesas f={f} x={60} y={1500} w={1000} h={1300} n={18} /></Pintado>
);
const Edad: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect width={1080} height={1920} fill="#B8402F" /><Fuego f={f} x={90} y={1980} w={900} h={1250} n={5} viento={120} />
    <g transform={`translate(${n1(640 + Math.sin(f * 1.5) * 3)} ${n1(960)}) scale(${(3.1 + f * 0.008).toFixed(3)})`}><Cuerpo f={f} x={0} y={96} luz="#FF7A1F" gesto={{ojos: 'susto', boca: 'dientes', mira: [-9, 3], suda: true}} p={{sh: [0, 0], hip: [30, 150], manos: [[-20, 260], [60, 260]], pies: [[0, 340], [50, 340]], giro: -4}} /></g><Pavesas f={f} x={-60} y={1500} w={1200} h={1300} n={20} v={20} /></Pintado>
);
const Solo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="s8" luna={[300, 300]} r={150} nubes={[[900, 480, 0.6]]} vel={14} /><Manto f={f} y={1600} v={10} /><AvionLejos f={f} id="s8a" x={820} y={900} e={0.27 + f * 0.001} g={3} fuera={<EnBorde f={f} />} /></Pintado>
);
const Pies: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="s9" luna={null} /><Cam x={470} y={1080} z={1.95 + f * 0.004} r={2 + Math.sin(f * 1.6) * 0.5}><Cola f={f} id="s9c" fuego={mez(210, 372, tramo(f, 0, 28))} fuera={<EnBorde f={f} luz="#FF7A1F" miraFuego gesto={{ojos: 'susto', boca: 'grito', mira: [-8, 7], suda: true}} />} /></Cam></Pintado>
);
const t2C = {x: 500, y: 940, z: 1.2};
const Topo2: React.FC<PropsPlano> = ({f, voz}) => (
  <><Pintado><Noche f={f} id="s10" luna={[900, 250]} /><Manto f={f} y={1690} /><Viento f={f} ys={[190, 1510]} /><Cam {...t2C} r={2}><Cola f={f} id="s10c" fuego={300} fuera={<EnBorde f={f} gesto={{ojos: 'susto', boca: 'dientes', mira: [-5, 9], suda: true}} />} /></Cam></Pintado>
    <Bicho q="topo" id="s10-t" cam={t2C} en={[270, 738]} e={1.12} ade={20} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [0.9, 0.9]}]} /></>
);
const Quema: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="s11" luna={null} /><Cam x={520} y={975} z={1.9 + f * 0.005} r={2 + Math.sin(f * 1.7) * 0.6}><Cola f={f} id="s11c" fuego={330 + f * 1.5} fuera={<EnBorde f={f} luz="#FF7A1F" miraFuego gesto={{ojos: 'susto', boca: 'grito', mira: [-9, 2], suda: true}} />} /></Cam></Pintado>
);
/** lo que ve él: sus botas en la repisa y, debajo, nada */
const Abajo: React.FC<PropsPlano> = ({f}) => { const d = Math.sin(f * 0.8) * 5; return (
  <Pintado><rect width={1080} height={1920} fill="#2C3A9C" /><g transform={`translate(540 1080) scale(${(1 + f * 0.007).toFixed(3)}) rotate(${n1(f * 0.25)}) translate(-540 -1080)`}><ellipse cx={540} cy={1100} rx={420} ry={420} fill="#3E63A8" stroke={T} strokeWidth={8} /><Dib o={4} q={Array.from({length: 46}, (_, i) => { const a = i * 2.4, r = 30 + Math.sqrt(i) * 54, x = 540 + Math.cos(a) * r, y = 1100 + Math.sin(a) * r; return {d: `M${n1(x - 14)},${n1(y + 14)} L${n1(x)},${n1(y - 24)} L${n1(x + 14)},${n1(y + 14)} Z`, c: '#2F9A86'}; })} />
      <Dib o={8} q={[[130, 1420], [250, 1500], [380, 1545], [960, 1330], [900, 1450], [1000, 1220], [90, 900], [40, 1010], [980, 840]].map(([x, y]) => ({d: circ(x, y, 110), c: '#8D93EA'}))} /></g>
    <Dib o={14} q={[{d: 'M-40,-40 H1120 V330 Q540,400 -40,330 Z', c: '#7C8CD8'}]} /><path d="M-40,270 Q540,340 1120,270" stroke="#A9B8F0" strokeWidth={26} fill="none" />
    {[330, 750].map((x, i) => <g key={x} transform={`translate(${x + (i ? d : 0)} ${i ? 60 + d * 2 : 40}) rotate(${i ? -4 : 5})`}><Dib o={13} q={[{d: 'M-105,-220 H105 L100,150 H-100 Z', c: AMA}, {d: 'M-112,110 H112 Q138,330 96,470 Q0,540 -96,470 Q-138,330 -112,110 Z', c: '#7A4238'}]} /><path d="M-70,210 H70 M-74,270 H74 M-72,330 H72" stroke="#F4F0E2" strokeWidth={14} strokeLinecap="round" /></g>)}
    <Viento f={f} ys={[760, 1040, 1700]} vel={140} /></Pintado>
); };
/** la mano se abre y se va */
const Suelta: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 5, 9), y = 760 + tramo(f, 8, 22) * 1700 * lim((f - 7) / 12); return (
  <Pintado><Noche f={f} id="s13" luna={null} nubes={[[700, 1350, 1.2]]} /><Viento f={f} ys={[1050, 1330]} vel={160} />
    <Dib o={15} q={[{d: 'M-60,560 Q500,470 1140,640 L1140,840 Q520,660 -60,760 Z', c: '#A8EEFF'}]} /><path d="M200,540 L190,716 M560,540 L548,712 M900,590 L884,762" stroke={T} strokeWidth={15} />
    <g transform={`translate(560 ${n1(y)})`}><Dib o={14} q={[{d: lin([120, 900], [20, 130]), c: AMA, w: 210}]} />{k > 0.4 ? <g transform="scale(4.2)"><Abierta x={0} y={0} g={-92} piel={EL.piel} /></g> : <g>{[0, 1, 2, 3].map((i) => <Dib key={i} o={14} q={[{d: `M${-108 + i * 74},-150 V${-10 + Math.abs(i - 1.4) * -8}`, c: EL.piel, w: 66}]} />)}<Dib o={14} q={[{d: 'M-140,-30 Q0,-60 150,-30 Q140,130 70,170 H-60 Q-150,110 -140,-30 Z', c: EL.piel}]} /></g>}</g></Pintado>
); };
const Cae1: React.FC<PropsPlano> = ({f}) => { const u = f / 24; return (
  <Pintado><Noche f={f} id="s14" luna={[880, 300]} nubes={[[300, 1300, 0.8]]} /><Manto f={f} y={1720} />
    <Cam x={mez(540, 600, u)} y={mez(1000, 1400, tramo(f, 2, 26))} z={mez(1.1, 0.8, tramo(f, 0, 22))} r={3}><Cola f={f} id="s14c" fuego={400} /><Cayendo f={f} x={640 + f * 12} y={1130 + f * 10 + f * f * 1.05} g={-20 + f * 5} e={1} /></Cam></Pintado>
); };
const Cae2: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="s15" luna={null} a="#24309A" b="#5A62D8" />{[0, 1, 2, 3, 4].map((i) => { const y = 2150 - ((i * 520 + f * 62) % 2500); return <g key={i} opacity={0.9}><g transform={`translate(${[180, 940, 80, 980, 520][i]} ${n1(y)}) scale(${[0.8, 0.9, 1, 0.7, 0.6][i]})`}><Dib o={7} q={[{d: 'M-150,40 Q-190,38 -182,2 Q-170,-32 -128,-24 Q-112,-78 -52,-66 Q-12,-112 46,-74 Q104,-84 118,-28 Q176,-34 180,8 Q184,40 148,40 Z', c: '#8D93EA'}]} /></g></g>; })}
    <g stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round">{Array.from({length: 9}, (_, i) => { const y = 2100 - ((rnd(i) * 2100 + f * 130) % 2300); return <path key={i} d={`M${n1(60 + i * 122)},${n1(y)} v${n1(130 + rnd(i + 3) * 160)}`} opacity={0.75} />; })}</g>
    <Cayendo f={f} x={560 + Math.sin(f * 0.3) * 20} y={900 + Math.sin(f * 0.5) * 14} e={1.95 + f * 0.004} g={Math.sin(f * 0.22) * 9} />
    <g transform="translate(1000 0)">{Array.from({length: 14}, (_, i) => { const y = 2000 - ((i * 160 + f * 74) % 2240); return <path key={i} d={`M0,${n1(y)} h${i % 2 ? 40 : 76}`} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />; })}</g></Pintado>
);
const Cae3: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="s16" luna={[560, 720]} r={350} nubes={[[100, 1250, 0.8], [900, 1500, 1]]} vel={6} /><Cayendo f={f} x={560 + f * 1.2} y={560 + f * 9} e={0.52} g={18 + f * 1.4} /></Pintado>
);
const CaeCara: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="s17" luna={null} a="#24309A" b="#5A62D8" /><g stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round">{Array.from({length: 11}, (_, i) => { const y = 2100 - ((rnd(i) * 2100 + f * 170) % 2400); return <path key={i} d={`M${n1(40 + i * 100)},${n1(y)} v${n1(200 + rnd(i + 3) * 160)}`} opacity={0.75} />; })}</g>
    <Cayendo f={f} x={540} y={1360} e={3.4 + f * 0.02} g={Math.sin(f * 0.9) * 2.4} gesto={{ojos: f % 40 < 24 ? 'cerrados' : 'susto', boca: 'dientes', mira: [0, 9]}} /></Pintado>
);
const c12 = {x: 540, y: 960, z: 1};
const Chispa2: React.FC<PropsPlano> = ({f, voz}) => (
  <><Pintado><Noche f={f} id="s18" luna={[210, 330]} /><g transform={`translate(${n1(760 - f * 0.6)} ${n1(170 + f * 7)}) scale(${(0.12 + f * 0.0045).toFixed(3)})`}><Cayendo f={f} x={0} y={0} g={f * 3} /></g>
      <Pino x={120} y={1960} e={1.5} c="#3AA88F" /><Pino x={960} y={2010} e={1.7} c="#3AA88F" /><Pino x={540} y={2080} e={1.35} /><Copos f={f} n={14} /></Pintado>
    <Bicho q="chispa" id="s18-ch" cam={c12} en={[540, 1190]} e={1.3} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [0.5, -1]}]} /></>
);
/** él entra en el bosque y rompe ramas: la cámara baja con él */
const ROT = [8, 19, 30, 41, 52, 63];
const Ramas: React.FC<PropsPlano> = ({f}) => { const y = 200 + f * 46 - f * f * 0.24, g = ROT.reduce((s, a, i) => s + (i % 2 ? -1 : 1) * 46 * tramo(f, a, a + 6), 0), tb = ROT.map((a) => temblor(f - a, 16)).reduce((s, q) => [s[0] + q[0], s[1] + q[1]], [0, 0]); return (
  <Pintado><Noche f={f} id="s19" luna={[230, 260]} a="#1F2A86" b="#4E6FC4" />
    <Cam x={540 + tb[0]} y={y + 180 + tb[1]} z={1.02}>{[-40, 330, 800, 1140].map((x, i) => <g key={x}><Dib q={[{d: `M${x},-300 V4200`, c: '#4A3F86', w: 90 - (i % 2) * 26}]} /></g>)}
      {Array.from({length: 14}, (_, i) => <g key={i} transform={`translate(${i % 2 ? 330 : 800} ${-100 + i * 260}) scale(${i % 2 ? 1 : -1} 1)`}><path d="M-330,20 Q-120,-60 190,30 Q60,40 30,78 Q-30,44 -70,84 Q-130,48 -180,86 Q-240,50 -330,70 Z" fill="#3E5AA8" /></g>)}
      <Dib o={12} q={[{d: 'M190,-200 V4300', c: '#8A5A48', w: 92}, {d: 'M930,-200 V4300', c: '#8A5A48', w: 104}]} />
      {ROT.map((a, i) => { const Y = 200 + (a + 2) * 46 - (a + 2) * (a + 2) * 0.24 + 130, izq = i % 2 === 0, b = f >= a, q = Math.max(0, f - a); const rama = (l: number, k: string) => <g key={k}><Dib o={9} q={[{d: `M0,0 Q${l * 0.5},-20 ${l},30`, c: '#8A5A48', w: 36}]} />{[0.3, 0.55, 0.8, 1].filter((t) => t * 480 <= l + 20).map((t) => <Dib key={t} o={8} q={[{d: `M${n1(t * 480 - 90)},10 Q${n1(t * 480)},${n1(96)} ${n1(t * 480 + 80)},14 Q${n1(t * 480)},-66 ${n1(t * 480 - 90)},10 Z`, c: t > 0.7 ? '#3AA88F' : '#2F9A86'}, {d: `M${n1(t * 480 - 60)},-10 Q${n1(t * 480)},-70 ${n1(t * 480 + 54)},-6 Q${n1(t * 480)},-20 ${n1(t * 480 - 60)},-10 Z`, c: '#FFFFFF'}]} />)}</g>; return (
        <g key={a} transform={`translate(${izq ? 210 : 910} ${n1(Y)}) scale(${izq ? 1 : -1} 1)`}>{!b ? rama(480, 'r') : <g><g transform={`rotate(${n1(24 * rebote(f, a, a + 9))})`}>{rama(150, 'm')}</g><g transform={`translate(${n1(230 + q * 9)} ${n1(q * 22 + q * q * 1.4)}) rotate(${q * 13})`}>{rama(230, 'p')}</g>{Array.from({length: 7}, (_, j) => <circle key={j} cx={n1(300 + (rnd(j + i) - 0.5) * 30 * q)} cy={n1(-20 - rnd(j) * 14 * q + q * q * 1.3)} r={n1(26 * lim(1 - q / 22))} fill="#FFFFFF" stroke={T} strokeWidth={5} />)}</g>}</g>); })}
      <Cayendo f={f} x={540 + Math.sin(f * 0.28) * 50} y={y} e={1.12} g={-14 + g} gesto={{ojos: 'fuerza', boca: 'dientes'}} />{ROT.map((a, i) => <Golpe key={a} x={i % 2 ? 640 : 440} y={y + 110} f={f - a} r={90} c="#FFE75A" />)}</Cam></Pintado>
); };
const Fondo: React.FC<{f: number; id: string; z?: number}> = ({f, id}) => <><Noche f={f} id={id} luna={[850, 280]} a="#24309A" b="#7F9BE8" /></>;
export const Claro: React.FC<{hoyo?: boolean; children?: React.ReactNode; tapa?: React.ReactNode}> = ({hoyo, children, tapa}) => <g><Pino x={-60} y={1000} e={1.05} c="#4E86B8" /><Pino x={330} y={1000} e={0.8} c="#4E86B8" /><Pino x={760} y={1000} e={0.86} c="#4E86B8" /><Pino x={1130} y={1000} e={1.1} c="#4E86B8" /><Nieve hoyo={hoyo} tapa={tapa}>{children}</Nieve></g>;
const PUM = 11;
const Nieva: React.FC<PropsPlano> = ({f}) => { const g = f - PUM, [tx, ty] = temblor(g, 34); return (
  <Pintado><Fondo f={f} id="s20" /><Cam x={540 + tx} y={940 + ty} z={1.02 + Math.max(0, g) * 0.002}><Claro hoyo={g >= 0}>{g >= 0 && <Tumbado f={0} />}</Claro>{g < 0 && <Cayendo f={f} x={540} y={940 - (PUM - f) * 120} e={1} g={8} gesto={{ojos: 'cerrados', boca: 'dientes'}} />}<Polvareda x={540} y={1000} f={g} e={1.5} n={19} /></Cam><Copos f={f} n={18} /></Pintado>
); };
const hC = {x: 560, y: 1050, z: 1.24};
const Topo3: React.FC<PropsPlano> = ({f, voz}) => (
  <><Pintado><Fondo f={f} id="s21" /><Cam {...hC}><Claro hoyo><Tumbado f={0} /></Claro></Cam><Copos f={f} n={16} /></Pintado>
    <Bicho q="topo" id="s21-t" cam={hC} en={[800, 1012]} e={0.98} ade={22} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [-0.9, 1]}]} /></>
);
const Mueve: React.FC<PropsPlano> = ({f}) => { const a = rebote(f, 5, 17), b = rebote(f, 40, 52), c = rebote(f, 78, 90); return (
  <Pintado><Fondo f={f} id="s22" /><Cam x={f < 37 ? 480 : f < 75 ? 420 : 770} y={f < 37 ? 1090 : f < 75 ? 1120 : 1100} z={(f < 37 ? 1.5 : f < 75 ? 2.3 : 1.75) + f * 0.0008}><Claro hoyo><Tumbado f={f} a={a} b={b} c={c} gesto={{ojos: f > 58 ? 'susto' : 'cerrados', boca: f > 58 ? 'o' : 'floja', mira: [-4, 0]}} />
    {[[5, 480, 1060], [40, 560, 1050], [78, 760, 1100]].map(([t, x, y]) => <g key={t}><Polvareda x={x} y={y} f={f - t} e={0.62} n={9} /></g>)}</Claro></Cam><Copos f={f} n={16} /></Pintado>
); };
const vC = {x: 500, y: 960, z: 1.1};
const Vivo: React.FC<PropsPlano> = ({f, voz}) => (
  <><Pintado><Fondo f={f} id="s23" /><Cam {...vC}><Claro hoyo><g transform={`translate(0 ${n1(mez(240, 0, rebote(f, 0, 9)))})`}><Cuerpo f={f} x={600} y={1090} e={1.15} abiertas nieve gesto={{ojos: 'feliz', boca: 'sonrisa'}} p={{sh: [0, -100], hip: [0, 40], manos: [[-140, -250 + Math.sin(f * 0.9) * 12], [140, -244 - Math.sin(f * 0.9) * 12]], pies: [[-24, 130], [30, 130]], codo: [1, -1], ancho: 44}} /></g><path d="M206,1150 Q400,1070 560,1110 T886,1120 L860,1240 L800,1296 H300 L226,1230 Z" fill="#F4F7FF" /><path d="M206,1150 Q400,1070 560,1110 T886,1120" stroke={T} strokeWidth={9} fill="none" /></Claro><Polvareda x={600} y={1090} f={f - 1} e={1.2} /></Cam><Copos f={f} n={16} /></Pintado>
    <Bicho q="chispa" id="s23-ch" cam={vC} en={[215, 992]} e={0.98} voz={voz} acciones={[{f: 0, accion: 'salta', mira: [0.9, -0.2]}]} /></>
);
/** para la portada: el gancho con sitio arriba */
const Portada: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Noche f={f} id="sp" luna={null} /><Manto f={f} y={1720} /><Cam x={560} y={850} z={1.6} r={4}><Cola f={f} id="spc" fuego={345} fuera={<EnBorde f={f} resbala={1} gesto={{ojos: 'susto', boca: 'grito', mira: [-6, 9], suda: true}} />} /></Cam></Pintado>
);
export const PLANOS_SALTO: Record<string, React.FC<PropsPlano>> = {...PLANOS_TIERRA, sal_f0: F0, sal_cara: Cara, sal_alto: Alto, sal_chispa: Chispa1, sal_arde: Arde, sal_topo: Topo1, sal_mochila: Mochi, sal_edad: Edad, sal_solo: Solo, sal_pies: Pies, sal_topo2: Topo2, sal_quema: Quema, sal_abajo: Abajo, sal_suelta: Suelta, sal_cae1: Cae1, sal_cae2: Cae2, sal_cae3: Cae3, sal_caecara: CaeCara, sal_chispa2: Chispa2, sal_ramas: Ramas, sal_nieve: Nieva, sal_topo3: Topo3, sal_mueve: Mueve, sal_vivo: Vivo, sal_portada: Portada};
