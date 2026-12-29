// Short 34: planos de las frases 11 a 20 y el cierre en bucle. Las piezas compartidas (Encima, Andante, Paseo, CocheMini) están en `osa_planos.tsx`.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISENOS} from '../short/Muneco';
import {AZUL, Aliento, Bosque, CabezaF, CabezaO, Dib, FORRO, FondoO, HOMBRE, Hombre, Medio, Ondas, Osa, Osezno, P2, Pino, Polvo, Quien, Roto, Sombra, T, Tumbado, circ, lin, pinoC} from './osa_set';
import {Andante, CAM0, CocheMini, Encima, PropsEncima} from './osa_planos';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cam} from './piloto_planos';
import {Mascota, Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const tira = (f: number, a: number) => Math.sin(f * 0.8) * a;
type Cab = [number, number, number];

// ------------------------------------------------------------------ 11 · «Se tira al suelo, y ella le muerde el brazo hasta el hueso»
/** desde atrás de ella: él cae y la sombra lo cubre */
const Tira: React.FC<PropsPlano> = ({f}) => { const k = lim(f / 8), c = k * k; return (
  <Pintado><Cam x={500} y={1000} z={1.12}><Bosque f={f} id="p1" d={1} hueco={[420, 1200]}>
    <Sombra x={mez(1300, 860, tramo(f, 0, 24))} rx={420} /><Osa f={f} x={mez(1130, 760, tramo(f, 0, 24))} anda={f / 13} e={1.26} mancha cab={[-226, mez(-420, -380, tramo(f, 8, 24)), -14]} abre={24} parte="cuerpo" />
    {f < 8 ? <Hombre f={f} roto x={mez(400, 300, c)} y={mez(860, 1190, c)} e={1.42} g={mez(-12, -80, c)} piernas quietas gesto={{ojos: 'cerrados', boca: 'grito'}} manos={[[-110, -90], [-20, -110]]} /> : <Tumbado f={f} x={400} e={1.42} roto nuca={rebote(f, 9, 17)} gesto={{ojos: 'fuerza', boca: 'dientes'}} />}
    <Osa f={f} x={mez(1130, 760, tramo(f, 0, 24))} anda={f / 13} e={1.26} mancha cab={[-226, mez(-420, -380, tramo(f, 8, 24)), -14]} abre={24} parte="cabeza" />
    <Polvo x={330} y={1320} f={f - 8} e={1.6} n={9} c="#C9BC9E" /></Bosque></Cam></Pintado>
); };
/** muy de cerca: las mandíbulas se cierran sobre la manga */
const Hueso: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 9), [tx, ty] = temblor(f - 8, 26), s = f > 9 ? tira(f, 9) : 0, B: P2 = [330 + s, 1010]; return (
  <Pintado><FondoO /><g transform={`translate(${n1(tx)} ${n1(ty)})`}>
    <Dib o={14} q={[{d: lin([-120, 1560], B, [470 + s, 860]), c: HOMBRE.piel, w: 116}, {d: lin([-160, 1610], [250 + s, 1090]), c: AZUL, w: 178}, {d: lin([250 + s, 1090], [380 + s, 960]), c: AZUL, w: 160}]} />
    <Roto x={196 + s} y={1150} g={-52} e={3} /><Roto x={330 + s * 1.2} y={1010} g={-40} e={2.3} />
    <CabezaO x={mez(960, 860, k) + s} y={mez(560, 720, k)} g={mez(-14, -24, k) + s * 0.3} e={3.05} abre={mez(34, 13, k)} mancha mira={[-7, 7]} cuello={[1500, 420]} />
    {f > 9 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${300 + i * 34 + s},${1060 - i * 34} q${-20 - i * 6},${30 + ((f * 3 + i * 9) % 30)} ${-6 - i * 9},${70 + ((f * 3 + i * 9) % 30)}`} stroke={FORRO} strokeWidth={8} fill="none" strokeLinecap="round" />)}
    <Golpe x={420} y={960} f={f - 8} r={150} n={11} c="#FFD23C" /></g></Pintado>
); };

// ------------------------------------------------------------------ 12 · «Algo cruje… y a él se le escapa un gemido»
const Crac: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 1, 9), [tx, ty] = temblor(f - 2, 30), Z: P2[] = [[-80, 1080], [170, 930], [250, 1050], [430, 880], [520, 1010], [690, 850], [780, 970], [1160, 760]]; return (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill="#1B2040" /><g transform={`translate(${n1(tx)} ${n1(ty)})`}>
    <g strokeLinecap="round">{Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.1, r = 420 + rnd(i) * 90; return <path key={i} d={lin([540 + Math.cos(a) * r, 930 + Math.sin(a) * r], [540 + Math.cos(a) * 1500, 930 + Math.sin(a) * 1500])} stroke="#3A4270" strokeWidth={46} />; })}</g>
    <path d={lin(...Z)} stroke="#FFFFFF" strokeWidth={mez(4, 34, k)} fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength={100} strokeDasharray={`${n1(tramo(f, 0, 5) * 100)} 200`} />
    <Texto x={540} y={760} t="¡CRAC!" size={mez(90, 270, k)} c="#FFD23C" borde={44} g={-8} /></g></Pintado>
); };
/** la cara de él: aprieta los dientes y el gemido se escapa hacia la oreja de ella */
const Gemido: React.FC<PropsPlano> = ({f}) => { const on = f > 12; return (
  <Pintado><Cam x={270} y={1080} z={1.86 + f * 0.003}><Encima f={f} id="p4" muerde osa={{abre: 9, cab: [-236 + tira(f, 6), -352, -24], oreja: on ? -16 * tramo(f, 22, 28) : 0}} el={{gesto: on ? {ojos: 'cerrados', boca: f < 44 ? 'grito' : 'o', suda: true} : {ojos: 'fuerza', boca: 'dientes', suda: true}, tiembla: 2.4}}><Ondas x={150} y={1235} f={f - 13} g={-62} r0={110} vel={8} n={5} c="#FFE75A" abre={30} /></Encima></Cam></Pintado>
); };

// ------------------------------------------------------------------ 13 · «Y al oírlo, la osa muerde todavía más»
const Oreja: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 7, 14); return (
  <Pintado><FondoO /><CabezaO x={620} y={960} g={-10 + 6 * k} e={3.7 + f * 0.01} mancha abre={6} mira={[-6 + 3 * k, 6 - 10 * k]} oreja={mez(18, -26, k)} cuello={[1300, 760]} /><Ondas x={-40} y={1560} f={f + 8} g={-50} r0={420} vel={42} n={7} c="#FFE75A" abre={21} /></Pintado>
); };
const MasMuerde: React.FC<PropsPlano> = ({f}) => { const s = Math.sin(f * 1.05), c = Math.abs(Math.cos(f * 1.05)), cab: Cab = [-236 + s * 46, -350 - c * 40, -26 + s * 10]; return (
  <Pintado><Cam x={520 + s * 12} y={990 - c * 10} z={1.14 + f * 0.002} r={s * 0.8}><Encima f={f} id="p6" muerde osa={{cab, abre: 11}} el={{x: 400 + s * 22, giro: s * 9, gesto: {ojos: 'fuerza', boca: 'dientes', suda: true}, tiembla: 4}}>
    {[0, 1].map((i) => <Polvo key={i} x={760 + i * 200} y={1340} f={(f * 1.2 + i * 8) % 17} e={1.1} c="#C9BC9E" />)}</Encima></Cam></Pintado>
); };

// ------------------------------------------------------------------ 14 · «Así que aguanta quieto, sin un solo ruido»
const Aguanta: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={250} y={1130} z={2.0 + f * 0.003}><Encima f={f} id="p7" osa={{abre: 0, cab: [-232 + Math.sin(f * 0.12) * 10, -318 + Math.sin(f * 0.17) * 8, -30], animo: 'duro'}} el={{gesto: {ojos: f < 12 ? 'fuerza' : 'cerrados', boca: 'floja', suda: true}, tiembla: mez(2, 0.3, tramo(f, 0, 20))}}><Aliento x={196} y={1050} f={f} e={0.9} dx={-3} dy={5} /></Encima></Cam></Pintado>
);
/** único plano de las mascotas: detrás de un tronco caído, tapándose la boca */
const Callan: React.FC<PropsPlano> = ({f, voz}) => (
  <AbsoluteFill><Pintado><Cam x={560} y={940} z={1}><Bosque f={f} id="p8" d={1} troncos={[90, 1010]}>{null}</Bosque></Cam></Pintado>
    <AbsoluteFill><Mascota ade={12} diseno={DISENOS.topo} id="p8-topo" x={350} y={1330} escala={1.2} acciones={[{f: 0, accion: 'asustado', mira: [0.9, -0.1]}]} {...(voz.topo ?? {})} /></AbsoluteFill>
    <AbsoluteFill><Mascota ade={4} diseno={DISENOS.chispa} id="p8-chispa" x={740} y={1340} escala={1.12} acciones={[{f: 0, accion: 'asustado', mira: [-0.9, -0.1]}]} {...(voz.chispa ?? {})} /></AbsoluteFill>
    <Pintado><Dib o={11} q={[{d: 'M-60,1290 H1140 V1500 H-60 Z', c: '#7A5564'}]} /><g stroke="#57405A" strokeWidth={13} strokeLinecap="round"><path d="M40,1350 h190 M330,1400 h240 M660,1345 h170 M880,1420 h150 M120,1450 h150" /></g><rect x={-60} y={1500} width={1200} height={600} fill="#D3C4A2" /><path d="M-60,1500 H1140" stroke={T} strokeWidth={10} /></Pintado></AbsoluteFill>
);

// ------------------------------------------------------------------ 15 · «La osa para. Pero no se va» · 16 · «Se queda de pie encima de él»
const Para: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 3, 20); return (
  <Pintado><Cam x={500} y={940} z={1.16 + f * 0.001}><Encima f={f} id="p9" osa={{abre: mez(8, 0, k), animo: k > 0.5 ? 'curioso' : 'duro', cab: [mez(-236, -246, k), mez(-326, -452, k), mez(-26, -10, k)], mira: k > 0.5 ? [-6, 8] : [-5, 5]}} el={{gesto: {ojos: 'cerrados', boca: 'floja'}, tiembla: 0}} /></Cam></Pintado>
); };
const Zarpa: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={390} y={1160} z={1.72 + f * 0.003}><Encima f={f} id="pa" osa={{cab: [-246, -452, -10], abre: 0, pies: [[-140, 26 - 60 * (1 - rebote(f, 0, 9))], [40, -30], [470, 10], [560, -14]]}} el={{gesto: {ojos: 'susto', boca: 'floja', mira: [9, 1]}, tiembla: 0.5}} /><Polvo x={560} y={1330} f={f - 7} e={0.7} n={6} c="#C9BC9E" /></Cam></Pintado>
);
const DePie: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={660} y={mez(990, 900, f / 66)} z={mez(0.98, 0.72, tramo(f, 0, 60))}><Encima f={f} id="pb" crias osa={{abre: 0, animo: 'duro', cab: [-240, -400 + Math.sin(f * 0.12) * 8, -14], mira: [-6, 7]}} el={{gesto: {ojos: 'cerrados', boca: 'floja'}, tiembla: 0}} /></Cam></Pintado>
);

// ------------------------------------------------------------------ 17 · «Diez segundos… veinte… treinta…»
const Seg: React.FC<{f: number; n: number; x?: number}> = ({f, n, x = 540}) => <Texto x={x} y={330} t={`${n} s`} size={mez(80, 190, rebote(f, 2, 10))} c="#FFD23C" borde={36} />;
const Diez: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={236} y={1196} z={2.5}><Encima f={f} id="pc" dx={330} osa={{abre: 0, cab: [-240, -500, -14]}} el={{gesto: {ojos: 'sueno', cierre: f < 20 ? 0.35 : 1, boca: 'floja', mira: [7, -5]}, tiembla: 0.4}} /></Cam><Seg f={f} n={10} /></Pintado>;
/** la baba cae a un palmo de su cara */
const Veinte: React.FC<PropsPlano> = ({f}) => { const c = tramo(f, 3, 13), g = Math.max(0, f - 13); return (
  <Pintado><FondoO /><CabezaO x={900} y={560} g={-16} e={2.9} mancha abre={7} mira={[-6, 9]} cuello={[1500, 260]} />
    <Dib o={8} q={[{d: `M${316},${mez(700, 780, c) - 40} Q${300 - 16 * c},${n1(mez(720, 850, c) + g * g * 2.2)} ${318},${n1(mez(730, 880, c) + g * g * 2.2)} Q${338 + 14 * c},${n1(mez(720, 850, c) + g * g * 2.2)} ${326},${mez(700, 780, c) - 40} Z`, c: '#CFEBFF'}]} />
    <rect x={-100} y={1560} width={1280} height={500} fill="#D3C4A2" /><path d="M-100,1560 H1200" stroke={T} strokeWidth={9} /><g transform="translate(560 1640) scale(1.5)"><Tumbado f={f} x={0} y={0} e={1.5} roto gesto={{ojos: 'cerrados', boca: 'floja'}} /></g><Seg f={f} n={20} x={330} /></Pintado>
); };
/** lo que ve él: ella, desde abajo */
const Treinta: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill="#5C7CA6" />{[[-30, -160, 150], [1110, 200, 158], [140, -170, 128], [960, 210, 132]].map(([x, g, r], i) => <Pino key={i} x={x} y={i % 2 ? 1700 : 1760} e={2.5} g={(x < 540 ? 1 : -1) * 16} c={pinoC(1, i > 1 ? 1 : 0)} o={9} />)}
    <Dib o={12} q={[{d: 'M40,2000 Q60,1180 300,1010 H780 Q1020,1180 1040,2000 Z', c: '#8C5A38'}]} /><CabezaF x={540} y={860 + Math.sin(f * 0.16) * 7} e={2.5 + f * 0.004} mancha animo="duro" mira={[0, 8]} parpado={f > 16 && f < 22 ? 1 : 0} oreja={f > 26 ? -9 : 0} /><Aliento x={470} y={1090} f={f} e={1.7} dx={-6} dy={5} /><Aliento x={610} y={1090} f={f + 3} e={1.7} dx={6} dy={5} /><Seg f={f} n={30} /></Pintado>
);

// ------------------------------------------------------------------ 18 · «Y entonces, se va»
const Fin: React.FC<PropsPlano> = ({f, dur}) => { const u = lim(f / dur), e = mez(0.92, 0.6, u); return (
  <Pintado><Cam x={620} y={960} z={0.92}><Bosque f={f} id="pf" d={mez(0.9, 0.45, tramo(f, 8, dur))} hueco={[700, 1400]}>
    <Osa f={f} x={mez(930, 1300, u)} y={mez(1290, 1236, u)} e={e} flip={-1} mancha anda={f / 26} cab={[-206, -420, -4]} animo="curioso" />
    <Osezno f={f} x={mez(900, 1110, u)} y={mez(1322, 1250, u)} e={e * 1.1} flip={-1} anda={f / 13} cab={[-150, -400, 0]} /><Osezno f={f} x={mez(740, 960, u)} y={mez(1330, 1256, u)} e={e * 1.1} flip={-1} anda={f / 13 + 0.4} cab={[-150, -400, 0]} />
    <Sombra x={330} y={1410} rx={330} /><Tumbado f={f} x={360} y={1420} e={1.4} roto gesto={{ojos: f < 30 ? 'cerrados' : 'susto', boca: f < 30 ? 'floja' : 'o', mira: [8, -2]}} /></Bosque></Cam></Pintado>
); };

// ------------------------------------------------------------------ 19 · «Llega andando al coche y conduce él solo hasta el hospital»
const Llega: React.FC<PropsPlano> = ({f}) => { const x = mez(980, 700, tramo(f, 0, 24)); return (
  <Pintado><Cam x={540} y={1020} z={1.0}><Bosque f={f} id="pg" d={0.15} hueco={[-100, 700]}><Sombra x={330} y={1330} rx={330} /><g transform="translate(330 1330) scale(1.75)"><CocheMini /></g>
    <Sombra x={x} y={1344} rx={150} /><Andante f={f} x={x} y={1340} e={1.12} anda={f < 24 ? f / 24 : undefined} roto inc={-0.42} gesto={{ojos: 'fuerza', boca: 'dientes', suda: true}} giro={-6} manos={f < 24 ? undefined : [[-120, -262], [20, -160]]} /></Bosque></Cam></Pintado>
); };
/** de frente, por el parabrisas */
const Conduce: React.FC<PropsPlano> = ({f}) => { const v = Math.sin(f * 0.35) * 5; return (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill="#BFE6F2" />{Array.from({length: 7}, (_, i) => { const u = ((f * 0.02 + i / 7) % 1); return <g key={i}><Pino x={mez(420, -260, u)} y={mez(900, 1300, u)} e={mez(0.5, 2, u)} c={pinoC(0.1, i % 2 ? 1 : 0)} /><Pino x={mez(660, 1340, u)} y={mez(900, 1300, u)} e={mez(0.5, 2, u)} c={pinoC(0.1, i % 2 ? 0 : 1)} /></g>; })}
    <g transform={`translate(0 ${n1(v)})`}><Dib o={12} q={[{d: 'M60,1240 L190,560 Q204,510 260,510 H820 Q876,510 890,560 L1020,1240 Z', c: '#FFFFFF'}]} /><path d="M140,1210 L246,600 Q252,576 276,576 H804 Q828,576 834,600 L940,1210 Z" fill="#46508A" stroke={T} strokeWidth={12} strokeLinejoin="round" />
      <clipPath id="pg-luna"><path d="M146,1210 L250,604 Q254,582 278,582 H802 Q826,582 830,604 L934,1210 Z" /></clipPath>
      <g clipPath="url(#pg-luna)"><Hombre f={f} roto sinMochila x={600} y={1020} e={1.75} gesto={{ojos: f % 40 < 34 ? 'firme' : 'cerrados', boca: 'dientes', mira: [-4, 0], suda: true}} giro={v * 0.6} manos={[[-92, 96], [84, 96]]} /><path d="M330,560 L250,1220 H350 L450,560 Z" fill="#FFFFFF" opacity={0.18} /></g>
      <path d={`M430,1236 A176,150 ${n1(v)} 0 1 782,1236`} stroke={T} strokeWidth={44} fill="none" /><path d={`M430,1236 A176,150 ${n1(v)} 0 1 782,1236`} stroke="#6E7AA8" strokeWidth={26} fill="none" />
      <Dib o={12} q={[{d: 'M10,1236 H1070 Q1110,1240 1110,1300 V1640 H-30 V1300 Q-30,1240 10,1236 Z', c: '#FFFFFF'}]} /><path d="M230,1246 L270,1340 H810 L850,1246" stroke="#C9D2E8" strokeWidth={12} fill="none" strokeLinejoin="round" />
      <Dib o={10} q={[{d: 'M290,1378 H790 V1520 H290 Z', c: '#3A4270'}]} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${340 + i * 100},1394 V1504`} stroke="#6E7AA8" strokeWidth={16} />)}{[130, 950].map((x) => <g key={x}><Dib o={10} q={[{d: circ(x, 1444, 78), c: '#FFE75A'}]} /><circle cx={x - 20} cy={1424} r={20} fill="#FFFFFF" /></g>)}
      <Dib o={12} q={[{d: 'M-60,1590 H1140 V1700 H-60 Z', c: '#8792B4'}]} /></g><rect x={-100} y={1700} width={1280} height={400} fill="#5B6590" /><path d="M540,1740 V2000" stroke="#FFFFFF" strokeWidth={26} strokeDasharray="70 50" strokeDashoffset={-f * 40} /></Pintado>
); };
const Carretera: React.FC<PropsPlano> = ({f, dur}) => { const u = tramo(f, 0, dur + 6), x = mez(90, 690, u), y = 1210 - Math.sin(u * Math.PI * 0.9) * 40 - 60 * u; return (
  <Pintado><Cam x={640} y={960} z={0.95 + f * 0.001}><Bosque f={f} id="ph" d={0} hueco={[480, 1300]} matas={false}>
    <path d="M-1600,1250 Q100,1262 480,1200 T1500,1130 L2800,1120 V1260 Q900,1250 560,1330 T-1600,1420 Z" fill="#8792B4" stroke={T} strokeWidth={8} /><path d="M-300,1336 Q200,1330 520,1262 T1400,1192" stroke="#FFFFFF" strokeWidth={11} strokeDasharray="60 46" fill="none" />
    <Dib q={[{d: 'M610,1150 V760 H1110 V1150 Z', c: '#FFFFFF'}, {d: 'M580,780 V716 H1140 V780 Z', c: '#E2483D'}, {d: 'M790,1150 V1000 H930 V1150 Z', c: '#46508A'}]} />{[[670, 850], [980, 850], [670, 990], [980, 990]].map(([a, b], i) => <rect key={i} x={a} y={b} width={76} height={70} fill="#9FD3F0" stroke={T} strokeWidth={8} />)}
    <Dib q={[{d: 'M770,560 H950 V716 H770 Z', c: '#2F6FD0'}]} /><Texto x={860} y={690} t="H" size={140} borde={0} />
    <g transform={`translate(${n1(x)} ${n1(y + 100)}) scale(-0.95 0.95)`}><CocheMini giro={f * -22} /></g></Bosque></Cam></Pintado>
); };

// ------------------------------------------------------------------ 20 · «El sheriff cree que lo salvó hacerse el muerto… sin hacer ni un ruido»
const SHERIFF: Quien = {camisa: '#C9A878', pantalon: '#4A3F55', piel: '#D99C6E', pelo: '#5B5560', estilo: 'corto', cab: 1, h: 164, w: 76, largo: true, manga: true};
const Sheriff: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.0014}><Bosque f={f} id="pi" d={0.1}><g transform="translate(860 1330) scale(1.7)"><CocheMini c="#F2EFE6" /><path d="M-150,-84 H150" stroke="#2F6FD0" strokeWidth={20} /><Dib q={[{d: 'M20,-184 V-206 H70 V-184 Z', c: '#E2483D'}]} /></g>
    <Medio f={f} x={440} y={900 + Math.sin(f * 0.3) * 3} e={1.9} q={SHERIFF} flip={-1} piernas quietas gesto={{ojos: 'firme', boca: Math.sin(f * 0.9) > 0 ? 'leve' : 'o', mira: [-5, 0]}} giro={Math.sin(f * 0.25) * 4} manos={[[-104, 34 + Math.sin(f * 0.4) * 22], [104, 128]]} abiertas
      pecho={<g><path d="M-66,150 H66" stroke={T} strokeWidth={26} /><path d="M0,-14 V150" stroke={tinte('#C9A878', T, 0.3)} strokeWidth={6} /><path d="M-34,36 l7,15 16,2 -12,11 3,16 -14,-8 -14,8 3,-16 -12,-11 16,-2 Z" fill="#FFD23C" stroke={T} strokeWidth={6} strokeLinejoin="round" /></g>}
      tocado={<g><Dib o={7} q={[{d: 'M-52,-46 Q-50,-120 -14,-118 Q4,-106 22,-118 Q60,-118 62,-42 Z', c: '#F2E3C2'}, {d: 'M-112,-40 Q-60,-62 0,-60 Q66,-60 112,-34 Q60,-24 2,-32 Q-56,-34 -112,-40 Z', c: '#F2E3C2'}]} /><path d="M-52,-62 Q2,-78 62,-58" stroke="#7A4E3A" strokeWidth={14} fill="none" /></g>} /></Bosque></Cam></Pintado>
);
/** ella lo olfatea, él no se mueve, y ella pierde el interés */
const Muerto: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 16, 30); return (
  <Pintado><Cam x={560} y={960} z={1.0}><Encima f={f} id="pj" osa={{abre: 0, animo: 'curioso', cab: [mez(-240 + Math.sin(f * 0.6) * 8, -190, k), mez(-330, -520, k), mez(-26, 6, k)], mira: k > 0.5 ? [-2, -3] : [-6, 7]}} el={{gesto: {ojos: 'cerrados', boca: 'floja'}, tiembla: 0}} /></Cam></Pintado>
); };
/** los segundos de antes del fotograma 0: baja la cabeza hacia él. Acaba justo donde empieza el vídeo */
const Bucle: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 10, dur - 6), p = lim(f / dur), o: PropsEncima = {f, id: 'pk', osa: {abre: 15 * tramo(f, dur * 0.55, dur - 4), cab: [mez(-246, -236, k), mez(-470, -352, k), mez(-8, -26, k)], mira: [-6, 7]}, el: {gesto: f < dur * 0.45 ? {ojos: 'cerrados', boca: 'floja'} : {ojos: 'susto', boca: 'floja', mira: [6, -7]}, tiembla: 1.4 * k}}; return (
  <Pintado><Cam x={mez(560, CAM0.x, p)} y={mez(860, CAM0.y, p)} z={mez(0.86, CAM0.z, p)}><Encima {...o} /></Cam></Pintado>
); };
// ------------------------------------------------------------------ portada
const Portada: React.FC<PropsPlano> = () => (
  <Pintado><Cam x={505} y={690} z={1.02}><Encima f={6} id="pz" osa={{abre: 24, cab: [-236, -330, -26]}} el={{gesto: {ojos: 'susto', boca: 'floja', mira: [6, -7]}}} /></Cam></Pintado>
);

export const PLANOS_OSA_2: Record<string, React.FC<PropsPlano>> = {osa_tira: Tira, osa_hueso: Hueso, osa_crac: Crac, osa_gemido: Gemido, osa_oreja: Oreja, osa_masmuerde: MasMuerde, osa_aguanta: Aguanta, osa_callan: Callan, osa_para: Para, osa_zarpa: Zarpa, osa_depie: DePie, osa_diez: Diez, osa_veinte: Veinte, osa_treinta: Treinta, osa_fin: Fin, osa_llega: Llega, osa_conduce: Conduce, osa_carretera: Carretera, osa_sheriff: Sheriff, osa_muerto: Muerto, osa_bucle: Bucle, osa_portada: Portada};
