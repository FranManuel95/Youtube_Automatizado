// Short 32: planos de la preparación (primer intento, el periódico, comprar y coser a escondidas, la noche de la fuga).
import React from 'react';
import {AMA, AMIGO, AMIGO_R, Amigo, BOCA_Y, Base, Bosque, Cielo, Dib, Frontera, Globo, H11, H11_R, H15, H15_R, H2, H5, HIERRO, HIERRO2, Haz, MAMA1, MAMA1_R, MAMA2, OCHO, PETER, PETER_R, Peter, Pino, RAYAS, RETAL, Sitio, Suelo, T, Tela, Texto, Torre, Vopo, circ, lin} from './globo_set';
import type {P2} from './globo_set';
import {Persona} from './hielo_set';
import {Medio} from './niagara_set';
import {Abierta, Cam, Mano} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const Lleno: React.FC<{c: string}> = ({c}) => <rect x={-300} y={-300} width={1700} height={2600} fill={c} />;
const NADA = <g />;
const cuatro: [Sitio[], Sitio[]] = [[{q: MAMA1, x: 70, gesto: {ojos: 'susto', boca: 'o', mira: [-4, 8]}, manos: [[-88, 70], [92, -120]]}, {q: H15, x: 190, e: 0.68, gesto: {ojos: 'susto', boca: 'dientes', mira: [-4, 8]}, manos: [[-86, 60], [80, -110]]}], [{q: PETER, x: -190, e: 0.78, gesto: {ojos: 'susto', boca: 'dientes', mira: [6, 9]}, manos: [[-92, 54], [96, -128]]}, {q: H11, x: -40, e: 0.62, gesto: {ojos: 'susto', boca: 'o', mira: [-4, 8]}, manos: [[-86, 20], [84, 26]]}]];

// ------------------------------------------------------------------ 5 · «La otra vez, a Peter le faltaron doscientos metros.»
/** el primer globo (más pequeño, a rayas, solo su familia) cae entre los pinos, antes de la valla */
const Primera: React.FC<PropsPlano> = ({f}) => { const k = lim(f / 34), y = mez(860, 1330, k * k), [tx, ty] = f > 34 ? [Math.sin(f * 2.7) * 8, 0] : [0, 0]; return (
  <Pintado><Cam x={540 + tx} y={960 + ty} z={1}><Cielo id="c1" f={f} a="#3A2A86" b="#C08AD8" luna={[190, 260]} r={70} /><Frontera f={f} x={1000} y={1480} e={0.72} rotulos={false} arboles={false} focos={null} /><Torre x={690} y={1480} e={0.66} foco={-68 + Math.sin(f * 0.07) * 10} />
    <g transform="translate(0 60)"><Pino x={60} y={1440} e={0.8} c="#3F5FA0" /><Pino x={500} y={1440} e={0.74} c="#3F5FA0" /></g>
    <Globo f={f} id="c1g" fino colores={RAYAS} alto={1150} radio={430} x={mez(230, 300, k)} y={y} e={0.62} g={mez(-4, 15, k)} floja={0.9} humito gente={cuatro} nene={false} />
    <Bosque y={1590} x0={-80} x1={620} e={0.62} s={4} /><Suelo y={1640} c="#2F6B78" /></Cam></Pintado>
); };
/** Peter asoma detrás de un matojo: la valla está ahí mismo */
const Metros: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 18); return (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.0014}><Cielo id="c2" a="#3A2A86" b="#C08AD8" /><Frontera f={f} x={930} y={1180} e={0.78} rotulos={false} focos={null} arboles={false} /><Torre x={640} y={1180} e={0.7} foco={-30 - 20 * Math.sin(f * 0.05)} />
    <Suelo y={1180} c="#2F6B78" /><path d={`M330,1290 H${n1(mez(340, 830, k))}`} stroke={T} strokeWidth={36} strokeLinecap="round" /><path d={`M330,1290 H${n1(mez(340, 830, k))}`} stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
    <g opacity={k}>{[330, 830].map((x) => <g key={x}><path d={`M${x},1240 V1340`} stroke={T} strokeWidth={36} strokeLinecap="round" /><path d={`M${x},1240 V1340`} stroke="#fff" strokeWidth={16} strokeLinecap="round" /></g>)}</g>
    <g transform={`translate(540 480) scale(${rebote(f, 8, 18).toFixed(3)}) rotate(-3)`}><Texto x={0} y={0} t="200" size={300} c="#FFFFFF" borde={44} /><Texto x={0} y={130} t="METROS" size={130} c="#FFFFFF" borde={32} /></g>
    <Peter f={f} x={200} y={1180} e={1.32} flip={-1} gesto={{ojos: 'susto', boca: 'o', mira: [-8, 0]}} manos={[[-86, 40], [60, 100]]} />
    <Dib o={10} q={[60, 170, 280, 380, 120, 250, 350].map((x, i) => ({d: circ(x - 30, 1470 - (i % 3) * 56, 96), c: i % 2 ? '#2B8C84' : '#1F7F7A'}))} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 6 · «Volvió a casa sin que lo vieran. Pero dejó allí el globo…»
const Vuelve: React.FC<PropsPlano> = ({f}) => { const s = f * 5.4, u = f * 0.036; return (
  <Pintado><Cielo id="c3" a="#3A2A86" b="#C08AD8" luna={[820, 280]} r={80} /><Bosque y={1250} e={0.95} s={5} c="#4A62A8" x0={-160 + s * 0.35} x1={1500} /><Haz x={-60} y={620} g={26 + Math.sin(f * 0.08) * 12} largo={1300} ancho={7} />
    <Suelo y={1400} c="#2F6B78" /><g transform={`translate(${n1(-s + 180)} 0)`}>{([[MAMA1_R, 560], [H15_R, 800], [H11_R, 1000]] as [typeof PETER_R, number][]).map(([r, x], i) => <Persona key={x} f={f} x={x} y={1440} ropa={r} anda={u + i * 0.27} inc={0.85} tocado={NADA} gesto={{ojos: 'susto', boca: 'floja', mira: [i ? -7 : 6, 2]}} />)}
      <Persona f={f} x={290} y={1440} ropa={PETER_R} anda={u + 0.4} inc={0.95} tocado={NADA} gesto={{ojos: 'susto', boca: 'floja', mira: [7, -2]}} /></g>
    <g transform={`translate(${n1(-s * 1.7)} 0)`}><Bosque y={1960} x0={-60} x1={1900} e={1.15} s={2} paso={420} /></g></Pintado>
); };
/** el globo tirado en el bosque; una linterna lo encuentra */
const Dejado: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 16, 32); return (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.002}><Cielo id="c4" a="#2B2070" b="#7E63B8" /><Bosque y={1120} e={0.9} s={9} c="#3C4F94" /><Suelo y={1130} c="#2A5E70" />
    <g transform="translate(330 1330) rotate(84) scale(0.42 0.62)"><Tela f={0} id="c4t" floja={1} colores={RAYAS} alto={1300} radio={430} /></g><g transform="translate(200 1370) rotate(-24) scale(0.52)"><Base f={0} cuerdas={false} gente={null} /></g><Pino x={960} y={1400} e={0.8} c="#3C4F94" />
    <Navaja x={300} y={1660} e={0.9} g={-16} /><Barometro x={560} y={1650} r={84} /><Alicates x={800} y={1660} e={0.9} g={12} />
    <g opacity={k}><path d={`M1300,520 L${n1(mez(900, 330, k))},1560 A330,130 0 0 0 ${n1(mez(1300, 900, k))},1720 Z`} fill="#FFF9E6" opacity={0.5} /></g></Cam></Pintado>
); };
const Barometro: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g transform={`translate(${x} ${y})`}><Dib o={8} q={[{d: circ(0, 0, r), c: '#C98A4B'}, {d: circ(0, 0, r * 0.76), c: '#FFFFFF'}]} /><g stroke={T} strokeWidth={r * 0.08} strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => { const a = (-200 + i * 55) * 0.01745; return <path key={i} d={lin([Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52], [Math.cos(a) * r * 0.64, Math.sin(a) * r * 0.64])} />; })}<path d={lin([0, 0], [r * 0.36, -r * 0.38])} stroke="#E2483D" strokeWidth={r * 0.12} /></g><circle r={r * 0.1} fill={T} /></g>;
const Navaja: React.FC<{x: number; y: number; e?: number; g?: number}> = ({x, y, e = 1, g = 0}) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><Dib o={8} q={[{d: 'M10,-14 L110,-46 Q136,-20 104,12 L10,16 Z', c: '#DDE3F2'}, {d: 'M-120,-22 Q-128,0 -118,24 H16 Q30,0 16,-24 Z', c: '#E2483D'}]} /><circle cx={-90} cy={0} r={8} fill="#fff" stroke={T} strokeWidth={5} /></g>;
const Alicates: React.FC<{x: number; y: number; e?: number; g?: number}> = ({x, y, e = 1, g = 0}) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><Dib o={8} q={[{d: 'M8,-8 Q46,40 34,118', c: '#4B8BE0', w: 34}, {d: 'M-8,-8 Q-46,40 -34,118', c: '#4B8BE0', w: 34}, {d: 'M-32,-14 L-20,-104 Q-6,-122 -2,-104 V-14 Z', c: HIERRO}, {d: 'M32,-14 L20,-104 Q6,-122 2,-104 V-14 Z', c: HIERRO}, {d: circ(0, 0, 27), c: HIERRO2}]} /></g>;

// ------------------------------------------------------------------ 7-8 · «y un día, sus cosas salen en el periódico.» · «¡Lo están buscando!»
/** empieza muy cerca de sus cosas y se aleja: es la foto de un periódico, y lo tiene él en las manos */
const Diario: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 18, 44); return (
  <Pintado><Cam x={540} y={mez(1010, 960, k)} z={mez(2.05, 1, k)}><Lleno c="#D9A06B" />
    <path d="M-300,1500 H1400 M-300,420 H1400" stroke="#B97E4C" strokeWidth={14} /><Dib o={11} q={[{d: 'M110,270 L970,250 L990,1650 L96,1660 Z', c: '#F6F1E2'}]} />
    <Texto x={540} y={430} t="PERIÓDICO" size={132} c={T} borde={1} /><path d="M160,478 H920" stroke={T} strokeWidth={9} />
    <Texto x={540} y={610} t="¿DE QUIÉN" size={136} c="#D8392F" borde={1} /><Texto x={540} y={738} t="ES ESTO?" size={136} c="#D8392F" borde={1} />
    <path d="M170,790 H910 V1250 H170 Z" fill="#CFC9E2" stroke={T} strokeWidth={11} /><Navaja x={330} y={1010} e={0.95} g={-24} /><Barometro x={560} y={1020} r={104} /><Alicates x={786} y={1010} e={1.05} g={14} />
    <g stroke="#9A94B4" strokeWidth={17} strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M176,${1316 + i * 56} H${500 - (i % 2) * 50} M580,${1316 + i * 56} H${900 - ((i + 1) % 2) * 70}`} />)}</g>
    {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 1000 : 80} ${1180 + Math.sin(f * 1.4 + i) * 4}) scale(${i ? -1 : 1} 1)`}><Dib o={11} q={[{d: lin([-260, 560], [-30, 120]), c: AMA, w: 180}, {d: circ(0, 40, 78), c: PETER.piel}, {d: lin([20, 0], [104, -46]), c: PETER.piel, w: 46}]} /></g>)}</Cam></Pintado>
); };
/** su cara; una luz de coche barre la pared detrás de él */
const Miedo: React.FC<PropsPlano> = ({f}) => { const x = mez(-700, 1300, lim(f / 40)); return (
  <Pintado><Lleno c="#5B4688" /><path d={`M${n1(x)},-100 h420 l-160,2200 h-420 Z`} fill="#FFF3D6" opacity={0.5} /><path d={`M${n1(x + 210)},-100 v2200 M${n1(x - 100)},760 h560`} stroke="#5B4688" strokeWidth={26} opacity={0.8} />
    <Peter f={f} x={540} y={1330} e={3.6 + f * 0.008} gesto={{ojos: 'susto', boca: f > 8 ? 'o' : 'floja', mira: [mez(-9, 9, lim((f - 6) / 26)), 0], suda: true}} giro={Math.sin(f * 1.3) * 1.2} manos={[[-110, 150], [110, 150]]} />
    <g transform={`translate(0 ${n1(Math.sin(f * 1.7) * 5)})`}><Dib o={13} q={[{d: 'M60,1560 L1030,1530 L1060,2100 H30 Z', c: '#F6F1E2'}]} /><path d="M120,1640 H470 M600,1630 H960 M120,1720 H440 M600,1712 H930 M120,1800 H470" stroke="#9A94B4" strokeWidth={20} strokeLinecap="round" />{[90, 990].map((a, i) => <Dib key={a} o={12} q={[0, 1, 2, 3].map((j) => ({d: lin([a - 40, 1600 + j * 56], [a + 40, 1596 + j * 56 + (i ? 4 : -4)]), c: PETER.piel, w: 48}))} />)}</g></Pintado>
); };

// ------------------------------------------------------------------ 9 · «O huye ya… o lo encuentran. Necesita otro globo. Más grande.»
const Casita: React.FC<{x: number; y: number; e?: number}> = ({x, y, e = 1}) => <g transform={`translate(${x} ${y}) scale(${e})`}><Dib o={9} q={[{d: 'M-110,0 V-130 H110 V0 Z', c: '#F4EBD6'}, {d: 'M-146,-120 L0,-240 L146,-120 Z', c: '#D8583F'}]} /><path d="M-60,-92 h50 v50 h-50 Z" fill={AMA} stroke={T} strokeWidth={8} /><path d="M26,0 v-88 h50 v88" fill="#7A4A6A" stroke={T} strokeWidth={8} /></g>;
/** el mapa: las chinchetas se acercan y el cerco se cierra sobre su casa */
const Cerco: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 2, dur - 6), r = mez(760, 210, k); return (
  <Pintado><Lleno c="#BFE0B8" /><g stroke="#FFFFFF" strokeWidth={34} fill="none"><path d="M-100,500 Q400,640 540,960 T1200,1500" /><path d="M-100,1500 Q300,1200 540,960 T1000,-100" /></g><path d="M-100,240 Q300,330 520,180 T1200,300" stroke="#7CC4EC" strokeWidth={56} fill="none" />
    {[[170, 760], [860, 560], [240, 1700], [880, 1240], [140, 1130], [900, 1720], [420, 420]].map(([x, y], i) => <Dib key={i} o={7} q={[{d: circ(x, y, 58), c: '#7CC08A'}, {d: circ(x + 62, y + 22, 46), c: '#7CC08A'}]} />)}
    <Casita x={540} y={1050} e={1.15} /><circle cx={540} cy={980} r={r} fill="#E2483D" opacity={0.14} /><circle cx={540} cy={980} r={r} fill="none" stroke={T} strokeWidth={40} /><circle cx={540} cy={980} r={r} fill="none" stroke="#E2483D" strokeWidth={22} strokeDasharray="70 34" strokeDashoffset={-f * 6} />
    {Array.from({length: 7}, (_, i) => { const a = i * 0.9 + 0.3, q = mez(1000, 300, lim((f - i * 2) / (dur - 10))); return <g key={i} transform={`translate(${n1(540 + Math.cos(a) * q)} ${n1(980 + Math.sin(a) * q)})`}><Dib o={8} q={[{d: 'M0,0 V-60', c: HIERRO, w: 12}, {d: circ(0, -92, 38), c: '#46508A'}]} /></g>; })}</Pintado>
); };
/** Peter mira por la ventana: la frontera, al fondo */
const Huye: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Lleno c="#6A5298" /><path d="M150,260 H930 V1130 H150 Z" fill="#2438A6" stroke={T} strokeWidth={16} /><clipPath id="c9v"><path d="M150,260 H930 V1130 H150 Z" /></clipPath>
    <g clipPath="url(#c9v)"><Cielo id="c9" y1={1300} luna={[790, 420]} r={56} /><Dib o={8} q={[{d: 'M100,1000 Q360,880 620,960 T1000,930 V1200 H100 Z', c: '#3A4A96'}]} /><Torre x={330} y={930} e={0.32} foco={-30 + Math.sin(f * 0.1) * 16} largo={1900} /><Torre x={690} y={950} e={0.32} foco={-150 - Math.sin(f * 0.1) * 16} largo={1900} /><path d="M100,1040 H1000" stroke="#DAD7EC" strokeWidth={8} strokeDasharray="6 26" /></g>
    <Dib o={11} q={[{d: 'M110,1120 H970 V1180 H110 Z', c: '#F4EBD6'}, {d: lin([540, 260], [540, 1120]), c: '#F4EBD6', w: 24}, {d: lin([150, 690], [930, 690]), c: '#F4EBD6', w: 24}]} />
    <Peter f={f} x={400} y={1480} e={2.5} flip={-1} gesto={{ojos: 'susto', boca: 'floja', mira: [-9, -5]}} giro={5} manos={[[-110, -20], [90, 140]]} /></Pintado>
);
/** el plano sobre la mesa: el primero, pequeño; el nuevo crece hasta salirse de la hoja */
const Grande: React.FC<PropsPlano> = ({f}) => { const a = rebote(f, 26, 40), b = 1 + 0.5 * rebote(f, 44, 58), S = 'M-150,0 C-230,-190 -470,-380 -470,-640 A470,470 0 0 1 470,-640 C470,-380 230,-190 150,0 Z'; const gl = (c: string, w: number) => <g><path d={S} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" /><path d="M-60,0 C-90,-300 -170,-400 -170,-660 Q-150,-980 0,-1108 Q150,-980 170,-660 C170,-400 90,-300 60,0 M-440,-440 Q0,-360 440,-440 M-440,-830 Q0,-750 440,-830" fill="none" stroke={c} strokeWidth={w * 0.6} /><path d="M-150,0 L-110,150 M150,0 L110,150 M-130,150 H130 V200 H-130 Z" fill="none" stroke={c} strokeWidth={w * 0.8} /></g>; return (
  <Pintado><Lleno c="#C98F5E" /><Dib o={12} q={[{d: 'M40,180 L1050,150 L1060,1790 L30,1800 Z', c: '#3458B8'}]} /><g stroke="#6E8CE0" strokeWidth={4}>{Array.from({length: 13}, (_, i) => <path key={i} d={`M${100 + i * 74},200 V1770`} />)}{Array.from({length: 21}, (_, i) => <path key={i} d={`M60,${230 + i * 74} H1030`} />)}</g>
    <g transform="translate(250 1560) scale(0.3)">{gl('#E9B98C', 30)}</g><g transform={`translate(650 1530) scale(${n1(a * b * 46)}e-2)`} opacity={lim(a * 2)}>{gl('#FFFFFF', 24)}</g>
    <g transform={`translate(${n1(mez(1250, 930, a))} ${n1(mez(1500, 1640, a) + Math.sin(f * 0.9) * 8)})`}><Dib o={11} q={[{d: lin([260, 330], [40, 70]), c: AMA, w: 170}, {d: lin([-150, -130], [10, 34]), c: '#E2483D', w: 34}, {d: circ(16, 40, 76), c: PETER.piel}]} /></g></Pintado>
); };

// ------------------------------------------------------------------ 10 · «Compran tela a trocitos, lejos de casa. Que nadie sospeche.»
const Compra: React.FC<PropsPlano> = ({f}) => { const n = Math.min(2, Math.floor(f / 13)), k = lim((f % 13) / 7), c = [RETAL[2], RETAL[1], RETAL[0]][n]; return (
  <Pintado><Lleno c="#E9C9A0" />{[0, 1, 2].map((j) => <g key={j}><Dib o={9} q={Array.from({length: 7}, (_, i) => ({d: `M${40 + i * 148},${340 + j * 250} h112 v-170 h-112 Z`, c: RETAL[(i * 3 + j) % 8]}))} /><Dib o={9} q={[{d: `M-60,${344 + j * 250} H1140 v34 H-60 Z`, c: '#A5673F'}]} /></g>)}
    <Medio f={f} x={300} y={960} e={1.75} q={{...MAMA2, camisa: '#8E9A84', pelo: '#9A94B4'}} flip={-1} gesto={{ojos: 'calma', boca: 'floja', mira: [-7, 3]}} manos={[[-150, 150], [70, 130]]} />
    <Dib o={12} q={[{d: 'M-60,1290 H1140 V2000 H-60 Z', c: '#B8764A'}, {d: 'M-60,1290 H1140 V1360 H-60 Z', c: '#D9945F'}]} />
    <g transform={`translate(${n1(mez(1300, 760, k))} 1230)`}><Dib o={11} q={[{d: 'M-150,60 Q-160,0 -120,-20 H110 Q150,0 140,60 Z', c}]} /><path d="M-130,22 H132" stroke={T} strokeWidth={7} /><Dib o={11} q={[{d: lin([560, 260], [180, 40]), c: AMA, w: 140}, {d: circ(136, 16, 62), c: PETER.piel}, {d: lin([120, -6], [50, -26]), c: PETER.piel, w: 40}]} /></g></Pintado>
); };
/** el coche, lejos de casa: el paisaje pasa y el cartel dice ROSTOCK */
const Lejos: React.FC<PropsPlano> = ({f}) => { const s = f * 26, y = 1250 + Math.abs(Math.sin(f * 0.7)) * -7, r = f * 40; return (
  <Pintado><rect x={-300} y={-300} width={1700} height={2600} fill="#9BD8F2" /><Dib o={8} q={[{d: 'M-100,1130 Q250,900 560,1060 T1300,960 V1400 H-100 Z', c: '#8CCB8A'}]} /><g transform={`translate(${n1(-((s * 0.7) % 520))} 0)`}>{[0, 1, 2, 3].map((i) => <g key={i}><Dib o={8} q={[{d: lin([i * 520 + 60, 1200], [i * 520 + 60, 980]), c: '#8A5A3A', w: 30}, {d: circ(i * 520 + 60, 900, 120), c: '#4FAF6E'}]} /></g>)}</g>
    <Dib o={10} q={[{d: 'M-100,1200 H1200 V2100 H-100 Z', c: '#7E86A8'}]} /><path d="M-600,1560 H2000" stroke="#FFFFFF" strokeWidth={26} strokeDasharray="150 110" strokeDashoffset={n1(s)} />
    <g transform={`translate(${n1(mez(1050, 620, lim(f / 30)))} 0)`}><Dib o={10} q={[{d: lin([0, 1240], [0, 600]), c: HIERRO, w: 26}, {d: 'M-300,420 H300 V640 H-300 Z', c: '#FFFFFF'}]} /><Texto x={0} y={575} t="ROSTOCK" size={106} c={T} borde={1} /></g>
    <g transform={`translate(400 ${n1(y)})`}><Dib o={11} q={[{d: 'M-330,60 Q-346,-70 -300,-84 L-190,-100 L-120,-236 Q-110,-254 -84,-254 H130 Q156,-254 168,-234 L226,-104 L310,-84 Q346,-70 336,60 Z', c: '#BFE3D0'}]} /><path d="M-150,-104 L-94,-220 H10 V-104 Z M40,-220 H126 L180,-104 H40 Z" fill="#DDF4FE" stroke={T} strokeWidth={9} strokeLinejoin="round" /><g transform="translate(-60 -150) scale(0.62)"><Peter f={f} x={60} y={72} e={1} flip={-1} gesto={{ojos: 'calma', boca: 'floja', mira: [-6, 0]}} manos={[[-60, 60], [40, 90]]} /></g>
      <path d="M-330,60 Q-346,-70 -300,-84 L-190,-104 H226 L310,-84 Q346,-70 336,60 Z" fill="#BFE3D0" stroke={T} strokeWidth={11} strokeLinejoin="round" /><path d="M-322,-6 H334" stroke="#8FBFA8" strokeWidth={14} />{[-196, 206].map((x) => <g key={x} transform={`translate(${x} 64) rotate(${r})`}><Dib o={10} q={[{d: circ(0, 0, 66), c: '#3A3468'}, {d: circ(0, 0, 32), c: '#E4E0F2'}]} /><path d="M-24,0 H24 M0,-24 V24" stroke={T} strokeWidth={6} /></g>)}
      <Dib o={9} q={[RETAL[0], RETAL[1], RETAL[4]].map((c, i) => ({d: `M${-90 + i * 20},${-268 - i * 44} H${130 - i * 20} v-40 H${-90 + i * 20} Z`, c}))} /></g></Pintado>
); };
/** alguien mira entre las cortinas */
const Sospecha: React.FC<PropsPlano> = ({f}) => { const a = mez(40, 190, tramo(f, 0, 12)); return (
  <Pintado><Lleno c="#2B2358" /><g transform="translate(540 940) scale(4.6)"><g transform={`translate(6 0)`}><circle r={64} fill="#E9C4A4" stroke={T} strokeWidth={5} />{[-38, 6].map((x) => <g key={x}><circle cx={x} cy={-6} r={17} fill="#fff" stroke={T} strokeWidth={5} /><circle cx={x + mez(-6, 6, tramo(f, 13, 20))} cy={-4} r={8} fill={T} /><path d={`M${x - 20},-20 Q${x},-28 ${x + 20},-16`} stroke="#9A94B4" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}</g></g>
    {[-1, 1].map((s) => <Dib key={s} o={14} q={[{d: `M${540 + s * a},-100 Q${540 + s * (a + 90)},900 ${540 + s * (a + 30)},2100 H${540 + s * 900} V-100 Z`, c: '#C9507E'}]} />)}<g stroke="#9E3862" strokeWidth={20} fill="none">{[-1, 1].map((s) => [150, 290, 430].map((d) => <path key={`${s}${d}`} d={`M${n1(540 + s * (a + d))},-100 Q${n1(540 + s * (a + d + 60))},900 ${n1(540 + s * (a + d + 20))},2100`} />))}</g>
    <Dib o={12} q={[0, 1, 2, 3].map((j) => ({d: lin([540 - a - 90, 1180 + j * 62], [540 - a + 20, 1176 + j * 62]), c: '#E9C4A4', w: 54}))} /></Pintado>
); };

// ------------------------------------------------------------------ 11 · «Su amigo cose día y noche. Y la policía sigue buscando.»
const Cose: React.FC<PropsPlano> = ({f}) => { const d = Math.sin(f * 0.36), dia = lim(d * 3 + 0.5), a = f * 0.36, sube = Math.abs(Math.sin(f * 1.6)) * 34, s = f * 15; return (
  <Pintado><Lleno c={tinte('#4F4284', '#E9C27E', dia)} /><path d="M560,400 H1000 V830 H560 Z" fill={tinte('#1E2F96', '#8CD6F6', dia)} stroke={T} strokeWidth={14} /><clipPath id="c11v"><path d="M560,400 H1000 V830 H560 Z" /></clipPath><g clipPath="url(#c11v)"><circle cx={780 - Math.cos(a) * 190} cy={850 - Math.sin(a) * 330} r={62} fill="#FF8A5B" stroke={T} strokeWidth={8} /><circle cx={780 + Math.cos(a) * 190} cy={850 + Math.sin(a) * 330} r={54} fill="#FFF9E6" stroke={T} strokeWidth={8} /></g><path d="M780,400 V830 M560,615 H1000" stroke="#F4EBD6" strokeWidth={18} />
    <Amigo f={f} x={330} y={870} e={1.9} flip={-1} gesto={{ojos: dia > 0.5 ? 'calma' : 'cerrados', boca: 'floja', mira: [-4, 9]}} giro={9 + Math.sin(f * 0.3) * 3} manos={[[-196, 148], [-30, 190]]} />
    <Dib o={12} q={[{d: 'M-60,1290 H1140 V1370 H-60 Z', c: '#A5673F'}]} />
    <g strokeLinejoin="round">{Array.from({length: 10}, (_, i) => { const x = -240 + ((i * 170 + s) % 1700); return <path key={i} d={`M${n1(x)},1290 h170 v${-26} h-170 Z`} fill={RETAL[i % 8]} stroke={T} strokeWidth={8} />; })}
      {Array.from({length: 24}, (_, i) => { const x = (i % 6) * 190 - 40, y = 1370 + Math.floor(i / 6) * 150; return <path key={`b${i}`} d={`M${x},${y} q95,${22 + 10 * Math.sin(f * 0.4 + i)} 190,0 v150 q-95,${20} -190,0 Z`} fill={RETAL[(i * 3 + Math.floor(i / 6) * 2) % 8]} stroke={T} strokeWidth={8} />; })}</g>
    <Dib o={12} q={[{d: 'M560,1266 V1210 H1010 V1266 Z', c: '#3A3468'}, {d: 'M880,1216 V1010 H700 V1062 H622 V930 Q622,900 652,900 H960 Q992,900 992,932 V1216 Z', c: '#3A3468'}, {d: circ(1010, 990, 58), c: HIERRO}]} /><path d={`M1010,990 L${n1(1010 + Math.cos(f * 1.1) * 48)},${n1(990 + Math.sin(f * 1.1) * 48)}`} stroke={T} strokeWidth={13} strokeLinecap="round" /><path d="M700,950 H930" stroke="#F2A0C4" strokeWidth={15} strokeLinecap="round" />
    <Dib o={8} q={[{d: lin([660, 1060], [660, 1150 + sube]), c: HIERRO, w: 24}, {d: lin([660, 1150 + sube], [660, 1216 + sube]), c: '#FFFFFF', w: 8}]} /></Pintado>
); };
/** dos policías con linternas entre los pinos */
const Buscan: React.FC<PropsPlano> = ({f}) => { const a = 20 + Math.sin(f * 0.11) * 17; return (
  <Pintado><Cielo id="c12" a="#1F2A80" b="#6C7CD8" /><Bosque y={1220} e={0.95} s={5} c="#34509A" /><Suelo y={1330} c="#27587A" />
    <Haz x={468} y={1236} g={180 - a} largo={900} ancho={11} o={0.55} /><Haz x={846} y={1230} g={180 - a * 0.5 - 6} largo={1100} ancho={10} o={0.4} />
    {[[800, 0.94, 12], [980, 0.94, 0]].map(([x], i) => <g key={i}><Vopo f={f + i * 9} x={x - 210 + (i ? 150 : 0)} y={1130 + (i ? 0 : 20)} e={1.15} piernas gesto={{ojos: 'firme', boca: 'floja', mira: [-6, 5]}} manos={[[-112, 84], [70, 130]]} /><g transform={`translate(${x - 338 + (i ? 150 : 0)} ${1236}) rotate(${n1(-a * (i ? 0.5 : 1))})`}><Dib o={8} q={[{d: 'M-34,-26 L70,-16 V16 L-34,26 Z', c: '#8B84AE'}]} /></g></g>)}
    <g transform={`translate(${n1(-f * 3)} 0)`}><Pino x={40} y={1960} e={1.5} /><Pino x={1130} y={2000} e={1.6} /></g></Pintado>
); };

// ------------------------------------------------------------------ 12 · «Y una madrugada, suben los ocho. El más pequeño tiene dos años.»
const Claro: React.FC<{f: number; id: string; children?: React.ReactNode}> = ({f, id, children}) => <g><Cielo id={id} f={f} luna={[880, 270]} r={74} /><Bosque y={1430} e={0.95} s={5} c="#34609A" x0={-400} x1={1500} /><Suelo y={1500} c="#2F6B78" />{children}</g>;
const Hincha: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 0, dur - 4); return (
  <Pintado><Cam x={540} y={960} z={1.02}><Claro f={f} id="c13"><g transform={`translate(540 1560) scale(0.66) translate(0 ${BOCA_Y}) rotate(${n1(mez(38, 0, k))}) scale(${n1(mez(52, 100, k))}e-2 ${n1(mez(46, 100, k))}e-2)`}><Tela f={f} id="c13t" fino floja={mez(1, 0.06, k)} luz={0.9} /></g><g transform="translate(540 1560) scale(0.66)"><Base f={f} llama={1.15} gente={null} cuerdas={k > 0.7} /></g>
    {[[-1, 150], [1, 930]].map(([s, x], i) => <g key={i}><path d={lin([540 + s * 200, 1540], [x, 1660])} stroke={T} strokeWidth={16} /><path d={lin([540 + s * 200, 1540], [x, 1660])} stroke="#F4EBD6" strokeWidth={7} /></g>)}
    <Persona f={f} x={300} y={1700} flip={-1} ropa={PETER_R} tocado={NADA} inc={0.3} manos={[[400, 1380 + Math.sin(f * 0.5) * 8], [390, 1430]]} gesto={{ojos: 'susto', boca: 'floja', mira: [-6, -7]}} /><Persona f={f + 8} x={800} y={1700} ropa={AMIGO_R} tocado={NADA} inc={0.3} manos={[[700, 1390 - Math.sin(f * 0.5) * 8], [716, 1430]]} gesto={{ojos: 'susto', boca: 'floja', mira: [-6, -7]}} /></Claro></Cam></Pintado>
); };
/** van apareciendo sobre la plataforma, uno a uno */
const Suben: React.FC<PropsPlano> = ({f}) => { const [a, b] = OCHO('quieto', f), n = Math.floor(f / 4) + 1, sal = (s: Sitio, i: number): Sitio => ({...s, y: -70 * (1 - rebote(f, i * 4 - 4, i * 4 + 5))}); return (
  <Pintado><Cam x={540} y={1300} z={1.32}><Claro f={f} id="c14"><g transform="translate(540 1590) scale(1.06)"><Base f={f} llama={0.55} nene={n > 4} gente={[a.map((s, i) => sal(s, i * 2 + 1)).filter((_, i) => i * 2 + 1 <= n), b.map((s, i) => sal(s, i * 2)).filter((_, i) => i * 2 <= n)]} /></g></Claro></Cam></Pintado>
); };
const Nenito: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cielo id="c15" /><g transform={`translate(0 ${n1(Math.sin(f * 0.12) * 6)})`}><Dib o={13} q={[{d: 'M530,1480 H872 L900,2000 H500 Z', c: MAMA2.camisa}]} /><Medio f={f} x={700} y={1100} e={3} q={MAMA2} gesto={{ojos: 'calma', boca: 'floja', mira: [-7, 6]}} giro={-6} manos={[[-150, 120], [80, 160]]} />
    <Medio f={f} x={350} y={1470} e={2.35} q={H2} flip={-1} gesto={{ojos: f % 50 > 44 ? 'cerrados' : 'calma', boca: 'leve', mira: [-3, -5]}} giro={4} manos={[[-66, 60], [60, 70]]} /><Dib o={13} q={[{d: lin([880, 1240], [800, 1810], [330, 1740]), c: MAMA2.camisa, w: 128}]} /><g transform="translate(286 1730) scale(2.8)"><Mano x={0} y={0} g={186} piel={MAMA2.piel} /></g></g></Pintado>
);
export const PLANOS_GLOBO2: Record<string, React.FC<PropsPlano>> = {glo_primera: Primera, glo_200: Metros, glo_vuelve: Vuelve, glo_dejado: Dejado, glo_diario: Diario, glo_miedo: Miedo, glo_huye: Huye, glo_cerco: Cerco, glo_grande: Grande, glo_compra: Compra, glo_lejos: Lejos, glo_sospecha: Sospecha, glo_cose: Cose, glo_buscan: Buscan, glo_hincha: Hincha, glo_suben: Suben, glo_nene: Nenito};
export {Abierta, AMIGO, H5, circ, rnd};
export type {P2};
