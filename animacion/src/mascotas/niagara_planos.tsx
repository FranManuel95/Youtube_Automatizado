// Short 27 · primera mitad: el gancho, la barca y el rescate al borde. El decorado (río en corte, borde y vacío) está en `niagara_set.tsx`;
// la caída y el barco de turistas, en `niagara_abajo.tsx`. El río corre siempre hacia la derecha y el vacío está siempre a la derecha.
import React from 'react';
import {Bicho} from './hielo_planos';
import {Arboles, Barca, Catarata, Chaleco, CieloV, Espuma, Gorra, Gotas, HERMANA, HOMBRE, Medio, NAR, NINO, Niebla, Ola, PropsCuerpo, Quien, Sombrero, enBorde} from './niagara_set';
import {PLANOS_ABAJO} from './niagara_abajo';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Abierta, Cabeza, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, tinte, tramo} from './pintura';

type SinQ = Omit<PropsCuerpo, 'q'>;
export const Nino: React.FC<SinQ> = (p) => <Medio chaleco {...p} q={NINO} />;
/** brazos arriba, pidiendo ayuda */
export const auxilio = (f: number): [P2, P2] => [[-104 + Math.sin(f * 0.7) * 10, -92 + Math.cos(f * 0.7) * 16], [104 + Math.sin(f * 0.8 + 1) * 10, -96 + Math.cos(f * 0.8 + 2) * 16]];
const RESCATE: Quien = {camisa: '#F5C93B', pantalon: '#39415F', piel: '#8A5636', pelo: '#241A22', estilo: 'corto', cab: 1, h: 160, w: 70};

// ------------------------------------------------------------------ 1-3 · el gancho
export const CAM0 = {x: 560, y: 930, z: 1.04};
/** se va con los pies por delante: la cabeza y los brazos, hacia atrás; las piernas ya siguen la curva del agua */
export const F0Escena: React.FC<{f: number; av?: number}> = ({f, av = 0}) => { const p = enBorde(0.2 + av); return (
  <Catarata f={f} id="n0" rapidos={0.9} dentro={<Nino f={f} x={p.x - 74} y={p.y - 66 + Math.sin(f * 0.6) * 7} e={1.5} g={-27 + av * 70 + Math.sin(f * 0.5) * 3} flip={-1} piernas manos={auxilio(f)} abiertas gesto={{ojos: 'susto', boca: f % 12 < 8 ? 'grito' : 'o', mira: [-7, 7]}} />}
    encima={<g><Espuma x={p.x - 176} y={p.y + 22} f={f} n={6} ancho={190} r={32} /><Espuma x={p.x + 104} y={p.y + 50 + av * 60} f={f} n={4} ancho={96} r={25} semilla={5} /><Niebla x={960} y={1900} f={f} ancho={420} alto={420} n={10} r={90} o={0.7} /></g>} />
); };
const F0: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={CAM0.x + f * 0.9} y={CAM0.y} z={CAM0.z + f * 0.0022}><F0Escena f={f} av={0.13 * tramo(f, 3, 36)} /></Cam></Pintado>
);
const Cara: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={470} y={858} z={1.86 + f * 0.01} r={Math.sin(f * 0.5) * 2}><Catarata f={f} id="n1" barco={false} dentro={<Nino f={f} x={440} y={890 + Math.sin(f * 0.5) * 12} e={1.6} g={Math.sin(f * 0.4) * 5} flip={-1} manos={[[-116, -20], [112, 0]]} gesto={{ojos: 'susto', boca: f < 14 ? 'o' : 'grito', mira: f < 15 ? [3, 0] : [-9, 5]}} />}
    encima={<g><Espuma x={330} y={952} f={f} n={5} ancho={170} r={30} /><Espuma x={568} y={962} f={f} n={5} ancho={150} r={28} semilla={6} /></g>} /></Cam></Pintado>
);
/** la catarata entera: el borde arriba, el vacío y las rocas. 50 m = 1000 unidades; el niño va un poco más grande que a escala para que se vea */
export const Vista: React.FC<{f: number; id: string; nino?: P2 | null; medida?: number}> = ({f, id, nino, medida = 0}) => { const Y0 = 560, Y1 = 1560, vel = 26; return (
  <g>
    <CieloV id={id} nubes={[[760, 250, 1.1], [250, 180, 0.8]]} />
    <Arboles y={632} x0={640} x1={1900} e={0.55} c="#6FC088" /><Dib o={9} q={[{d: 'M600,640 Q820,612 1080,626 T1900,616 V1700 H600 Z', c: '#B59DAE'}]} /><g stroke="#9A8296" strokeWidth={14} strokeLinecap="round"><path d="M700,820 H1500 M680,980 H1500 M700,1150 H1500 M720,1330 H1500" strokeDasharray="190 80" /></g>
    {/* cortina: cae por delante de la pared, de frente */}
    <defs><linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3DB4E8" /><stop offset="0.35" stopColor="#8FD9F6" /><stop offset="1" stopColor="#DDF5FF" /></linearGradient></defs>
    <Arboles y={520} x0={-900} x1={200} e={0.8} c="#4FAE72" />
    <Dib o={11} q={[{d: `M-900,640 H330 Q430,640 440,740 V${Y1 + 700} H-900 Z`, c: '#7A5F74'}]} /><g stroke="#5F4860" strokeWidth={15} strokeLinecap="round">{[760, 900, 1040, 1180, 1320, 1460].map((y, i) => <path key={y} d={`M${-60 + (i % 2) * 90},${y} h150 M${190 - (i % 2) * 60},${y + 50} h130`} />)}</g>
    <Dib o={10} q={[{d: `M-900,${Y0} H330 Q548,${Y0} 560,${Y0 + 250} L590,${Y1 + 60} H410 L424,760 Q420,650 330,650 H-900 Z`, c: `url(#${id}-v)`}]} />
    <g fill="none" stroke="#fff" strokeLinecap="round">{[18, 42, 66].map((d, i) => <path key={d} d={`M-900,${Y0 + d} H330 Q${n1(540 - d * 1.1)},${Y0 + d} ${n1(548 - d * 1.5)},${Y0 + 260} L${n1(572 - d * 1.9)},${Y1 + 40}`} strokeWidth={12 - i * 2} strokeDasharray={['120 60', '80 110', '140 90'][i]} strokeDashoffset={n1(-f * vel - i * 60)} />)}</g>
    {/* abajo */}
    <Dib o={10} q={[{d: 'M-900,1640 H2600 V3400 H-900 Z', c: '#1F7FA8'}]} />
    <Dib o={11} q={[{d: 'M640,1690 L668,1540 L742,1496 L800,1560 L836,1690 Z', c: '#6B5468'}, {d: 'M430,1720 L470,1590 L560,1560 L640,1630 L672,1720 Z', c: '#8B7186'}, {d: 'M812,1710 L842,1622 L910,1606 L960,1710 Z', c: '#8B7186'}]} /><path d="M668,1540 L742,1496 L752,1560 M470,1590 L560,1560 L566,1620" stroke="#fff" strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" />
    <Niebla x={560} y={1690} f={f} ancho={520} alto={360} n={13} r={96} o={0.8} />
    <Ola f={f} y={1712} c="#2A95BE" amp={13} largo={200} vel={3} />
    {nino && <g transform={`translate(${n1(nino[0])} ${n1(nino[1])}) scale(0.34)`}><Nino f={f} x={0} y={0} flip={-1} manos={auxilio(f)} abiertas /></g>}
    {medida > 0 && <g><path d={`M700,${Y0 + 10} V${n1(mez(Y0 + 10, Y1 - 90, medida))}`} stroke={T} strokeWidth={34} strokeLinecap="round" /><Dib o={9} q={[{d: `M700,${Y0 + 10} V${n1(mez(Y0 + 10, Y1 - 90, medida))}`, c: '#FFE75A', w: 14}, {d: `M656,${Y0 + 10} H744`, c: '#FFE75A', w: 14}, {d: `M700,${n1(mez(Y0 + 60, Y1 - 40, medida))} l-44,-62 h88 Z`, c: '#FFE75A'}]} /></g>}
  </g>
); };
const Borde: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 5, 22); return (
  <Pintado><Cam x={mez(420, 540, tramo(f, 0, 9))} y={mez(640, 960, tramo(f, 0, 9))} z={mez(2.3, 1, tramo(f, 0, 9)) + f * 0.0006}><Vista f={f} id="n2" nino={[330 + f * 0.8, 548 + Math.sin(f * 0.7) * 5]} medida={k} /></Cam>
    {f > 14 && <g transform={`translate(890 1010) scale(${rebote(f, 14, 23).toFixed(3)})`}><Texto x={0} y={0} t="50" size={210} c="#FFE75A" borde={26} /><Texto x={0} y={92} t="METROS" size={78} borde={18} /></g>}</Pintado>
); };
const Chispa1: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 330, y: 830, z: 1.2 + f * 0.003}; return (
  <><Pintado><Cam {...cam}><Catarata f={f} id="n3" orilla rapidos={0.7} nubes={[[640, 470, 0.8]]} dentro={<Nino f={f} x={556 + f * 0.6} y={866 + Math.sin(f * 0.6) * 8} e={0.92} g={6} flip={-1} manos={auxilio(f)} abiertas />} encima={<Espuma x={560} y={916} f={f} n={6} ancho={190} r={24} />} /></Cam></Pintado>
    <Bicho q="chispa" id="n3-ch" cam={cam} en={[160, 838]} e={1.16} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [1, 0.4]}]} /></>
); };

// ------------------------------------------------------------------ 4-5 · la barca y la roca
export const Rio: React.FC<{f: number; id: string; y?: number; vel?: number; amp?: number; bruma?: number; bravo?: boolean; tarde?: number; nubes?: [number, number, number][]; children?: React.ReactNode}> = ({f, id, y = 1040, vel = 5, amp = 13, bruma = 0, bravo, tarde = 0, nubes = [[240, 360, 1], [860, 250, 0.75]], children}) => (
  <g>
    <CieloV id={id} tarde={tarde} nubes={nubes} />
    {bruma > 0 && <Niebla x={1010} y={y - 60} f={f} ancho={280} alto={560 * bruma} n={12} r={92 * bruma} o={0.95} c="#FFFFFF" />}
    <Arboles y={y - 74} x0={-1700} x1={bruma ? 760 : 2900} e={0.9} c={tinte('#3E9B5E', '#4B5F8E', tarde * 0.6)} />
    <Ola f={f} y={y - 52} c={tinte('#55BDE8', '#5C7CC4', tarde)} amp={amp * 0.6} vel={vel * 0.6} largo={220} linea={6} />
    {children}
    <Ola f={f} y={y + 34} c={tinte('#2C92D0', '#3F62AC', tarde)} amp={amp} vel={vel} fase={1.4} />
    {bravo && [120, 520, 930].map((x, i) => <Espuma key={x} x={x + Math.sin(f * 0.2 + i) * 30} y={y + 50} f={f} n={6} ancho={230} r={36} alto={34} semilla={i * 7} />)}
    <Ola f={f} y={y + 200} c={tinte('#2379BA', '#34509A', tarde)} amp={amp * 1.3} vel={vel * 1.3} largo={340} fase={3} />
    {bravo && [-20, 330, 760, 1120].map((x, i) => <Espuma key={x} x={x - Math.sin(f * 0.17 + i) * 34} y={y + 218} f={f} n={6} ancho={260} r={42} alto={40} semilla={i * 5 + 2} />)}
    <Ola f={f} y={y + 430} c={tinte('#1C65A2', '#2B4287', tarde)} amp={amp * 1.6} vel={vel * 1.6} largo={430} fase={5} />
  </g>
);
type Grupo = {h?: Partial<SinQ>; c?: Partial<SinQ>; n?: Partial<SinQ>};
/** los tres, siempre en el mismo sitio: el hombre atrás (izquierda), la hermana en medio y el niño delante */
const Tres: React.FC<{f: number} & Grupo> = ({f, h, c, n}) => (
  <g><Medio f={f} q={HOMBRE} x={-216} y={-216} flip={-1} gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-88, 92], [92, 66]]} {...h} />
    <Medio f={f + 9} q={HERMANA} x={18} y={-204} flip={-1} gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-98, 98], [84, 104]]} {...c} />
    <Nino f={f + 17} x={226} y={-176} e={0.86} flip={-1} gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-104, 80], [92, 78]]} {...n} /></g>
);
const BarcaTres: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0016}><Rio f={f} id="n4" bruma={0.6}><Barca f={f} x={500 + f * 0.9} y={1062 + Math.sin(f * 0.22) * 7} g={Math.sin(f * 0.18) * 1.6} e={1.06}><Tres f={f} n={{manos: [[-104, 80], [96, -84 + Math.sin(f * 0.6) * 20]], abiertas: true}} /></Barca></Rio></Cam></Pintado>
);
const Amigo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={312 + f * 0.8} y={830} z={1.72 + f * 0.003}><Rio f={f} id="n5" bruma={0.9}><Barca f={f} x={500} y={1062 + Math.sin(f * 0.22) * 7} g={Math.sin(f * 0.18) * 1.6} e={1.06}><Tres f={f} h={{gesto: {ojos: f % 34 > 30 ? 'cerrados' : 'calma', boca: 'sonrisa', mira: [-5, 0]}, giro: -4}} /></Barca></Rio></Cam></Pintado>
);
const Helice: React.FC<PropsPlano> = ({f}) => { const g = f - 17, roto = g >= 0, [tx, ty] = temblor(g, 30), giro = roto ? 34 + Math.sin(g * 1.8) * 16 * Math.exp(-g / 7) : f * 47; return (
  <Pintado>
    <defs><linearGradient id="n6-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FC0EC" /><stop offset="1" stopColor="#14538F" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#n6-w)" />
    <g transform={`translate(${n1(tx)} ${n1(ty)})`}>
      <g stroke="#BFEBFB" strokeWidth={9} strokeLinecap="round" opacity={0.8}>{Array.from({length: 11}, (_, i) => <path key={i} d={`M${n1(((i * 233 + f * 22) % 1500) - 220)},${430 + i * 118} h${120 + (i % 3) * 60}`} />)}</g>
      {/* roca del fondo */}
      <g transform={`translate(${n1(roto ? 0 : (17 - f) * 24)} -70)`}><Dib o={13} q={[{d: 'M560,1950 L604,1230 L676,1040 L790,960 L920,1050 L990,1300 L1100,1950 Z', c: '#8B7186'}]} /><path d="M676,1040 L790,960 L806,1110 L880,1240 M640,1300 L720,1370 L700,1520" stroke="#5F4860" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M640,1180 L690,1074 L770,1010" stroke="#C6B2C2" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
      <Dib o={12} q={[{d: 'M-200,2000 V1760 Q80,1690 300,1770 T760,1750 T1300,1770 V2000 Z', c: '#6B5468'}]} />
      {/* casco y motor */}
      <g transform={`rotate(${n1(roto ? -5 * Math.exp(-g / 16) : 0)} 700 300)`}>
        <Dib o={12} q={[{d: 'M-240,-80 H470 V240 Q440,330 330,336 H-240 Z', c: '#CBD5E8'}]} /><path d="M-240,236 H452" stroke="#E2483D" strokeWidth={34} />
        <Dib o={12} q={[{d: 'M500,-60 H640 V640 H500 Z', c: '#4B567A'}, {d: 'M440,610 H650 Q720,640 720,700 Q700,764 600,766 H460 Q400,740 400,690 Q404,630 440,610 Z', c: '#4B567A'}, {d: 'M520,766 L560,900 L624,766 Z', c: '#4B567A'}]} />
        <g transform="translate(760 690)">{!roto && <ellipse rx={54} ry={196} fill="#DDF5FF" opacity={0.65} />}<g transform={`scale(0.42 1) rotate(${n1(giro)})`}>{[0, 120, 240].map((a, i) => roto && i === 1 ? <g key={a} transform={`rotate(${a})`}><Dib o={11} q={[{d: 'M-34,0 L-46,-62 L-14,-44 L6,-78 L34,0 Z', c: '#F0B93A'}]} /></g> : <g key={a} transform={`rotate(${a})`}><Dib o={11} q={[{d: 'M-34,0 Q-92,-120 -30,-196 Q50,-190 58,-110 Q56,-50 34,0 Z', c: '#F0B93A'}]} /></g>)}</g><Dib o={11} q={[{d: circ(0, 0, 40), c: '#C98A22'}]} /></g>
      </g>
      {roto && g < 34 && <g transform={`translate(${n1(840 - g * 13)} ${n1(620 - g * 15 + g * g * 0.8)}) rotate(${g * 24})`}><Dib o={10} q={[{d: 'M-30,60 Q-84,-30 -26,-104 Q46,-96 52,-30 L16,20 L4,-6 Z', c: '#F0B93A'}]} /></g>}
      {roto && Array.from({length: 9}, (_, i) => { const u = ((g + i * 5) % 30) / 30; return <circle key={i} cx={n1(720 + Math.sin(i * 2.1) * 130 + u * 60)} cy={n1(900 - u * 620)} r={14 + (i % 4) * 7} fill="#E9FAFF" stroke={T} strokeWidth={6} opacity={1 - u} />; })}
      <Golpe x={800} y={900} f={g} r={120} n={11} c="#FFE75A" />
    </g></Pintado>
); };
const Arrastra: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 58), x = mez(-190, 210, k), susto = (m: P2) => ({ojos: 'susto' as const, boca: 'grito' as const, mira: m}); return (
  <Pintado><Cam x={mez(110, 420, k)} y={960} z={0.8}><Catarata f={f} id="n7" rapidos={1.1} vel={30} dentro={<Barca f={f} x={x} y={878 + Math.sin(f * 0.5) * 12} g={Math.sin(f * 0.4) * 4 + 2} e={0.92}><Tres f={f} h={{gesto: {...susto([-8, 0]), boca: 'o'}, manos: [[-110, 40], [100, 30]]}} c={{gesto: susto([-8, 0]), manos: [[-90, -70], [90, -80]], abiertas: true}} n={{gesto: susto([-8, 0]), manos: auxilio(f), abiertas: true}} /></Barca>} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 6-8 · tres personas, dos chalecos
const Rema: React.FC<PropsPlano> = ({f}) => { const w = f * 0.5, hx = 74 + Math.cos(w) * 34, hy = 74 + Math.sin(w) * 30, remo = (s: 1 | -1) => <g key={s}><Dib o={8} q={[{d: lin([s * (hx - 34), hy - 14], [s * (330 + Math.cos(w) * 30), 250 + Math.sin(w) * -60]), c: '#D9A15B', w: 20}, {d: lin([s * (322 + Math.cos(w) * 30), 244 + Math.sin(w) * -60], [s * (430 + Math.cos(w) * 40), 330 + Math.sin(w) * -80]), c: '#F2C27A', w: 58}]} /></g>; return (
  <Pintado><Cam x={540} y={900} z={1.3 + f * 0.004} r={Math.sin(f * 0.35) * 2.4}><Rio f={f} id="n8" vel={17} amp={24} bravo y={1090}>
    <g transform={`translate(540 ${n1(820 + Math.sin(f * 0.4) * 14)})`}>
      <Dib o={10} q={[{d: 'M-330,150 Q0,60 330,150 L300,420 H-300 Z', c: '#6F7B9C'}]} />
      <Medio f={f} q={HOMBRE} x={0} y={Math.sin(w) * 8} e={1.42} g={Math.sin(w) * 5} manos={[[-hx, hy], [hx, hy]]} gesto={{ojos: 'fuerza', boca: 'dientes', suda: true}} />
      <Dib o={10} q={[{d: 'M-356,178 Q0,276 356,178 L318,470 H-318 Z', c: '#CBD5E8'}]} /><path d="M-338,250 Q0,344 338,250" stroke="#8E9AB8" strokeWidth={11} fill="none" />
      <g transform="scale(1.42)">{remo(1)}{remo(-1)}<Mano x={-hx} y={hy} g={-90} piel={HOMBRE.piel} /><Mano x={hx} y={hy} g={-90} piel={HOMBRE.piel} /></g>
    </g></Rio></Cam></Pintado>
); };
const Cuentas: React.FC<PropsPlano> = ({f}) => { const caras: [Quien, number][] = [[HOMBRE, 0], [HERMANA, 0], [NINO, 0]]; return (
  <Pintado><rect width={1080} height={1920} fill="#2F9BD6" /><path d="M0,900 H1080" stroke="#FFFFFF" strokeWidth={10} strokeDasharray="34 30" strokeLinecap="round" opacity={0.6} />
    {caras.map(([q], i) => { const e = rebote(f, 7 + i * 4, 16 + i * 4); return e <= 0 ? null : <g key={i} transform={`translate(${210 + i * 330} 640) scale(${(e * 1.12).toFixed(3)})`}><Dib o={10} q={[{d: circ(0, 0, 122), c: '#FFF3DC'}]} /><Cabeza x={0} y={18} esc={1.02} piel={q.piel} pelo={q.pelo} estilo={q.estilo} ojos="susto" boca="o" mira={[0, 6]} f={f + i * 5} />{q.sombrero && <g transform="translate(0 18)"><Sombrero /></g>}</g>; })}
    <Texto x={540} y={430} t="3 PERSONAS" size={f > 6 ? 128 : 0.1} borde={22} />
    {[0, 1, 2].map((i) => { const e = rebote(f, 33 + i * 5, 42 + i * 5), falta = i === 0; return e <= 0 ? null : <g key={i} transform={`translate(${210 + i * 330} 1040) scale(${(e * 1.5).toFixed(3)}) rotate(${falta ? 0 : n1(Math.sin(f * 0.3 + i) * 3)})`}>{falta
      ? <g><path d="M-76,-4 Q-89,64 -74,128 Q0,144 74,128 Q89,64 76,-4 Q55,-34 27,-26 L0,34 L-27,-26 Q-55,-34 -76,-4 Z" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="17 13" strokeLinecap="round" /><Texto x={0} y={104} t="?" size={92} borde={12} /></g> : <Chaleco />}</g>; })}
    {f > 34 && <Texto x={540} y={1395} t="2 CHALECOS" size={128 * rebote(f, 34, 42)} c="#FFE75A" borde={22} />}</Pintado>
); };
const Lleva: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 30, 45); return (
  <Pintado><Cam x={736 - 60 * k} y={850} z={1.86 - 0.16 * k} r={Math.sin(f * 0.35) * 2}><Rio f={f} id="n10" vel={17} amp={22} bravo y={1090}><Barca f={f} x={500} y={1080 + Math.sin(f * 0.4) * 12} g={Math.sin(f * 0.3) * 3} e={1.06} motor={false}>
    <Tres f={f} h={{gesto: {ojos: 'firme', boca: 'floja'}}} c={{gesto: {ojos: 'susto', boca: 'o', mira: [-8, 5]}, manos: [[-96, 60], [70, 40]]}} n={{gesto: {ojos: 'susto', boca: 'dientes', mira: [f > 26 ? 6 : 0, f < 22 ? 8 : 0]}, manos: [[-58, 58], [58, 58]]}} />
  </Barca></Rio></Cam></Pintado>
); };
const Pone: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 20, 33), y = mez(-330, 0, k), dado = k >= 1, a = tramo(f, 36, 44); return (
  <Pintado><Cam x={476} y={820} z={1.5 + f * 0.004} r={Math.sin(f * 0.35) * 2}><Rio f={f} id="n11" vel={17} amp={22} bravo y={1150}><g transform={`translate(0 ${n1(Math.sin(f * 0.4) * 10)})`}>
    <Dib o={10} q={[{d: 'M-400,1000 Q400,950 1500,990 V1200 H-400 Z', c: '#6F7B9C'}]} />
    <Medio f={f} q={HOMBRE} x={286 - a * 14} y={810} e={1.24} flip={-1} sinBrazo={0} manos={[[-140, 70], [92, 104]]} gesto={{ojos: 'firme', boca: 'floja', mira: [-7, 2]}} giro={2} />
    <Medio f={f + 8} q={HERMANA} x={596} y={840} e={1.24} manos={[[-60, 116], [64, 116]]} gesto={{ojos: 'susto', boca: dado ? 'floja' : 'o', mira: dado ? [-7, 0] : [-4, -8]}} />
    <g transform={`translate(596 ${n1(840 + y * 1.24)}) scale(1.24)`}><Chaleco h={132} w={70} /></g>
    {/* las manos de él */}
    {(() => { const hy = 840 + (y + mez(24, 86, a)) * 1.24, m1: P2 = [mez(516, 566, a), hy]; return <g><Dib q={[{d: lin([352, 846], [430, mez(700, 940, k)], m1), c: HOMBRE.piel, w: 42}, {d: lin([352, 846], [mez(352, 412, 0.7), mez(846, mez(700, 940, k), 0.7)]), c: HOMBRE.camisa, w: 56}]} /><Mano x={m1[0]} y={m1[1]} g={-10} piel={HOMBRE.piel} e={1.15} /></g>; })()}
    <Golpe x={596} y={950} f={f - 41} r={30} n={9} c="#FFE75A" />
    <Dib o={10} q={[{d: 'M-400,1040 Q400,1010 1500,1030 V1300 H-400 Z', c: '#CBD5E8'}]} /></g></Rio></Cam></Pintado>
); };
const Vuelca: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 5, 20), g = mez(-6, -172, k), u = Math.max(0, f - 8); return (
  <Pintado><Cam x={540} y={920} z={0.98 + f * 0.004} r={Math.sin(f * 0.6) * 3}><Rio f={f} id="n12" vel={20} amp={30} bravo y={1080}>
    <Medio f={f} q={HOMBRE} sinSombrero={f > 10} x={320 - u * 6} y={mez(850, 700, k) + u * u * 0.62} e={0.95} g={-u * 7} flip={-1} manos={[[-110, -60], [110, -70]]} abiertas piernas={f > 8} gesto={{ojos: 'susto', boca: 'grito'}} />
    <Medio f={f} q={HERMANA} chaleco x={548 - u * 1.5} y={mez(860, 610, k) + u * u * 0.62} e={0.95} g={u * 4} flip={-1} manos={[[-104, -70], [106, -60]]} abiertas piernas={f > 8} gesto={{ojos: 'susto', boca: 'grito'}} />
    <Nino f={f} x={760 + u * 6} y={mez(890, 640, k) + u * u * 0.6} e={0.86} g={u * 9} flip={-1} manos={auxilio(f)} abiertas piernas={f > 8} />
    <Barca f={f} x={540} y={mez(1060, 1010, Math.sin(k * Math.PI)) + 20 * k} g={g} e={1.02} />
    {f > 8 && <g transform={`translate(${n1(300 - u * 9)} ${n1(660 - u * 14 + u * u * 0.5)}) rotate(${-u * 13})`}><Sombrero /></g>}</Rio>
    <Gotas x={420} y={1120} f={f - 9} n={16} v={1.15} /><Gotas x={720} y={1130} f={f - 12} n={14} semilla={20} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 9-11 · el pulgar, y el niño que pasa de largo
export const Muro: React.FC<{x1?: number}> = ({x1 = 470}) => <g><Dib o={9} q={[{d: `M-2600,716 H${x1} V846 H-2600 Z`, c: '#B9AEB8'}, {d: `M-2620,690 H${x1 + 16} V728 H-2620 Z`, c: '#D6CDD4'}]} /><g stroke="#8F7C86" strokeWidth={9} strokeLinecap="round">{Array.from({length: 16}, (_, i) => <path key={i} d={`M${x1 - 80 - i * 150},728 V782 M${x1 - 154 - i * 150},786 V842`} />)}<path d={`M-2600,784 H${x1 - 6}`} /></g></g>;
/** quien se asoma por el muro; `mano` en coordenadas del mundo */
const Asomado: React.FC<{f: number; x?: number; mano: P2; gesto?: PropsCuerpo['gesto']; abierta?: boolean}> = ({f, x = 390, mano, gesto = {ojos: 'fuerza', boca: 'dientes', suda: true}, abierta = true}) => { const a: P2 = [x - 66, 660], c: P2 = [mez(a[0], mano[0], 0.46) + 34, mez(a[1], mano[1], 0.46) + 12]; return (
  <g><Medio f={f} q={RESCATE} x={x} y={640} e={1.12} g={-24} sinBrazo={0} manos={[[-50, 60], [70, 110]]} gesto={gesto} />
    <Muro />
    <Dib q={[{d: lin(a, c, mano), c: RESCATE.piel, w: 44}, {d: lin(a, [mez(a[0], c[0], 0.8), mez(a[1], c[1], 0.8)]), c: RESCATE.camisa, w: 60}]} />
    {abierta ? <Abierta x={mano[0]} y={mano[1]} g={(Math.atan2(mano[1] - c[1], mano[0] - c[0]) * 180) / Math.PI} piel={RESCATE.piel} /> : <Mano x={mano[0]} y={mano[1]} g={130} piel={RESCATE.piel} e={1.1} />}</g>
); };
const Brazo: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 8, 34), x = mez(-420, 6, tramo(f, 0, 58)), y = 884 + Math.sin(f * 0.5) * 9; return (
  <Pintado><Cam x={mez(150, 210, tramo(f, 0, 56))} y={830} z={1.16 + f * 0.002}><Catarata f={f} id="n13" orilla rapidos={0.9} vel={28} detras={<Asomado f={f} mano={[mez(330, 196, k), mez(700, 836, k)]} />}
    dentro={<Medio f={f} q={HERMANA} chaleco x={x} y={y} e={1.12} flip={-1} g={4} piernas manos={[[-108, 20], [98 + 8 * k, -76]]} abiertas gesto={{ojos: 'susto', boca: 'grito', mira: [-7, -5]}} />} encima={<Espuma x={x} y={y + 46} f={f} n={8} ancho={260} r={26} />} /></Cam></Pintado>
); };
/** las dos manos: la de él baja abierta; la de ella resbala por los dedos hasta el pulgar */
const Pulgar: React.FC<PropsPlano> = ({f}) => { const s = tramo(f, 2, 17), r = tramo(f, 28, 47), tira = f > 50 ? Math.sin(f * 1.5) * 5 : 0, hx = mez(mez(250, 430, s), 470, r), hy = mez(mez(1500, 1010, s), 1216, r) + tira, DEDO = RESCATE.piel; const fin = f - 49; return (
  <Pintado><rect width={1080} height={1920} fill="#7CCBF2" /><g stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" opacity={0.75}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${n1(((i * 311 + f * 34) % 1700) - 320)},${230 + i * 190} h${180 + (i % 3) * 70}`} />)}</g>
    <g transform={`translate(${n1(temblor(fin, 16)[0])} ${n1(temblor(fin, 16)[1] + tira * 0.5)})`}>
      {/* brazo y mano de él */}
      <Dib o={15} q={[{d: lin([1180, 180], [800, 700]), c: DEDO, w: 190}, {d: lin([1240, 98], [990, 440]), c: RESCATE.camisa, w: 260}]} />
      <Dib o={15} q={[{d: lin([610, 860], [430, 980]), c: DEDO, w: 78}, {d: lin([640, 930], [474, 1090]), c: DEDO, w: 82}, {d: lin([690, 980], [560, 1160]), c: DEDO, w: 78}, {d: lin([580, 800], [400, 868]), c: DEDO, w: 70}, {d: 'M560,760 Q640,640 800,640 Q900,720 860,880 Q800,1040 690,1040 Q560,960 560,760 Z', c: DEDO}]} />
      <path d="M610,900 L560,940 M650,966 L610,1012" stroke="#6B3E24" strokeWidth={10} strokeLinecap="round" />
      <Dib o={15} q={[{d: `M800,900 Q810,1060 ${n1(mez(740, 640, r))},${n1(1230)}`, c: DEDO, w: 88}]} /><path d="M764,1000 Q776,930 800,900" stroke={DEDO} strokeWidth={70} strokeLinecap="round" fill="none" />
      {/* brazo y mano de ella */}
      <g transform={`translate(${n1(mez(hx, hx + 150, r))} ${n1(hy)})`}>
        <Dib o={15} q={[{d: lin([-40, 60], [-560, 1360]), c: HERMANA.piel, w: 140}]} />
        {f < 13 ? <g transform="scale(3.3)"><Abierta x={0} y={0} g={-62} piel={HERMANA.piel} /></g> : <g><Dib o={15} q={[{d: 'M-100,-90 Q-30,-150 70,-110 Q120,-20 80,70 Q10,120 -90,84 Q-150,0 -100,-90 Z', c: HERMANA.piel}]} />
        <Dib o={12} q={[0, 1, 2, 3].map((i) => ({d: lin([-52, -82 + i * 48], [72, -92 + i * 46]), c: HERMANA.piel, w: 42}))} /></g>}
      </g>
      <Golpe x={mez(hx, hx + 150, r)} y={hy} f={fin} r={190} n={11} c="#FFE75A" /><Golpe x={hx} y={hy} f={f - 17} r={170} n={9} />
    </g>
    {Array.from({length: 8}, (_, i) => { const u = ((f * 1.3 + i * 9) % 40) / 40; return <circle key={i} cx={n1(mez(hx, hx + 150, r) - 60 + Math.sin(i * 2.3) * 120)} cy={n1(hy + 60 + u * 560)} r={12 + (i % 3) * 6} fill="#E9FAFF" stroke={T} strokeWidth={6} opacity={1 - u} />; })}</Pintado>
); };
const Chispa2: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 250, y: 760, z: 1.24 + f * 0.003}; return (
  <><Pintado><Cam {...cam}><Catarata f={f} id="n15" nubes={[[560, 330, 0.8]]} orilla rapidos={0.9} detras={<Muro />} encima={<g><Espuma x={470} y={905} f={f} n={6} ancho={210} r={26} /></g>} /></Cam></Pintado>
    <Bicho q="chispa" id="n15-ch" cam={cam} en={[190, 696]} e={1.2} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [1, 0.8]}, {f: 16, accion: 'senala', mira: [1, 0.8]}]} /></>
); };
/** se lo lleva con los pies por delante, igual que en el fotograma 0, y se va por el borde */
const Pasa: React.FC<PropsPlano> = ({f}) => { const t = f < 36 ? mez(-0.95, 0.06, f / 36) : mez(0.06, 1.3, Math.pow((f - 36) / 24, 1.4)), u = lim(t), p = enBorde(u), hondo = t > 1 ? (t - 1) * 1700 : 0, k = tramo(f, 8, 24), g = -30 * tramo(t, -0.35, 0.12) + 30 * tramo(t, 0.5, 1); return (
  <Pintado><Cam x={mez(330, 470, tramo(f, 20, 56))} y={mez(850, 980, tramo(f, 34, 58))} z={0.98}><Catarata f={f} id="n16" orilla rapidos={0.9} vel={30} detras={<Asomado f={f} x={350} mano={[mez(300, 226, k) + 60 * tramo(f, 24, 38), mez(720, 812, k)]} gesto={{ojos: 'susto', boca: 'grito', mira: f < 24 ? [-6, 6] : [6, 6]}} />}
    dentro={<Nino f={f} x={p.x - mez(0, 84, tramo(t, -0.35, 0.12))} y={p.y - mez(36, 74, tramo(t, -0.35, 0.12)) + hondo} e={1.12} g={g} flip={-1} piernas manos={auxilio(f)} abiertas gesto={{ojos: 'susto', boca: 'grito', mira: [-6, f < 30 ? -6 : 7]}} />} encima={t < 0.4 ? <Espuma x={p.x - 70 * tramo(t, -0.35, 0.12)} y={p.y + 26} f={f} n={7} ancho={230} r={26} /> : null} /></Cam></Pintado>
); };

export {Gorra, NAR};
export const PLANOS_NIAGARA: Record<string, React.FC<PropsPlano>> = {nia_f0: F0, nia_cara: Cara, nia_borde: Borde, nia_chispa: Chispa1, nia_barca: BarcaTres, nia_amigo: Amigo, nia_helice: Helice, nia_arrastra: Arrastra, nia_rema: Rema, nia_cuentas: Cuentas,
  nia_lleva: Lleva, nia_pone: Pone, nia_vuelca: Vuelca, nia_brazo: Brazo, nia_pulgar: Pulgar, nia_chispa2: Chispa2, nia_pasa: Pasa, ...PLANOS_ABAJO};
