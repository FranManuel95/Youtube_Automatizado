// Short 36: planos de las frases 1 a 11 (1933 → la obra). El pueblo, la compuerta y las olas están en `fudai_set.tsx`.
import React from 'react';
import {ALCALDE, AMAR, Barca, CASAS_C, CasaJ, Corte, Farol, Frente, Gaviota, JOVEN, Luz, MADERA, MX, OlaLado, PAL, RJ, SU, TOPE, Tablon, VIEJO} from './fudai_set';
import {Persona, Ropa} from './hielo_set';
import {Bicho} from './hielo_planos';
import {Medio} from './niagara_set';
import {Golpe, Texto} from './piloto_escenas';
import {Abierta, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';

import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

// ------------------------------------------------------------------ 1 · «¡Que viene el mar!»
/** la cuesta por la que huye: tierra en primer término, con el pueblo detrás */
export const Cuesta: React.FC<{c: string; c2: string}> = ({c, c2}) => (
  <g><Dib o={9} q={[{d: 'M-700,1290 Q-100,1130 540,1150 T1800,1300 V3200 H-700 Z', c}]} /><path d="M430,1158 Q540,1146 650,1160 Q760,1500 1010,3200 H-20 Q250,1500 430,1158 Z" fill={c2} stroke={T} strokeWidth={8} strokeLinejoin="round" />
    <g fill={tinte(c2, T, 0.22)}>{Array.from({length: 22}, (_, i) => { const u = rnd(i), y = 1180 + u * u * 900; return <ellipse key={i} cx={n1(540 + (rnd(i + 9) - 0.5) * (200 + u * 520))} cy={n1(y)} rx={n1(12 + u * 24)} ry={n1(5 + u * 8)} />; })}</g></g>
);
export const CAM0 = {x: 540, y: 960, z: 1.03};
/** la ola del fotograma 0: se curva sobre el pueblo y sobre él */
const OLA0 = (f: number, id: string, o = 1, modo: 'noche' | 'dia' = 'noche') => <OlaLado f={f} id={id} x={mez(250, 130, lim(f / 40))} y={1130} h={mez(900, 1010, lim(f / 40))} modo={modo} o={o} />;
export const F0: React.FC<PropsPlano> = ({f}) => { const b = Math.abs(Math.sin(f * 0.36)) * 26, p = PAL.noche; return (
  <Pintado><Cam x={CAM0.x} y={CAM0.y} z={CAM0.z + f * 0.004} r={Math.sin(f * 0.3) * 0.8}>
    <Frente f={f} id="f0" modo="noche" luces rio={false} casas={6} detras={OLA0(f, 'f0o')} />
    <Cuesta c={p.suelo} c2={p.suelo2} />
    <Luz id="f0l" x={770} y={1080 - b} r={420} o={0.55} />
    <g transform={`translate(0 ${n1(-b)})`}><Medio f={f * 1.25} x={530 + Math.sin(f * 0.36) * 10} y={1030 + f * 2} e={1.72 + f * 0.006} q={JOVEN} piernas gesto={{ojos: 'susto', boca: 'grito', mira: [6, -4], suda: true}} manos={[[-122, 26 + Math.sin(f * 0.36) * 40], [128, -46]]} /><Farol x={530 + 128 * 1.76} y={1030 - 56 + f * 2} g={Math.sin(f * 0.5) * 16} e={1.3} /></g>
  </Cam></Pintado>
); };

// ------------------------------------------------------------------ 2 · «Esto pasó de verdad: de madrugada, una ola arrasa un pueblo de pescadores»
const R_JOV: Ropa = {abrigo: RJ, pantalon: JOVEN.pantalon, gorro: RJ, piel: JOVEN.piel, pelo: JOVEN.pelo};
const NADA = <g />;
/** él, diminuto, en lo alto de la cuesta con el farol */
const Mirador: React.FC<{f: number; x: number; y: number; e: number; id: string}> = ({f, x, y, e, id}) => <g><Luz id={`${id}-mi`} x={x + 60 * e} y={y - 260 * e} r={320 * e} o={0.7} /><g transform={`translate(${x} ${y}) scale(${e})`}><Persona f={f} x={0} y={0} flip={-1} ropa={R_JOV} inc={0.05} gesto={{ojos: 'susto', boca: 'grito'}} manos={[[120, -250], [-60, -190]]} tocado={NADA} /><Farol x={122} y={-240} g={Math.sin(f * 0.3) * 8} e={0.9} /></g></g>;
const Arrasa: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={mez(210, 170, lim(f / 60))} y={1010} z={1.22 + f * 0.0012}><Corte f={f} id="f1" modo="noche" muro={false} luces ola={{x: mez(590, 300, lim(f / 62)), h: 640}} mar={700} casas={[[330, '#5A7F7A'], [90, '#55648F'], [-150, '#6B6F9A'], [-390, '#5A7F7A'], [-630, '#55648F']]}
    detras={<Mirador f={f} x={-110} y={1012} e={0.42} id="f1" />} /></Cam></Pintado>
);
const Rompe: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 50), ox = mez(420, -160, k); return (
  <Pintado><Cam x={mez(60, 0, k)} y={1050} z={1.28} r={Math.sin(f * 1.1) * (f > 8 ? 0.7 : 0)}><Corte f={f} id="f2" modo="noche" muro={false} casas={[]} mar={700} encima={<g>
    <OlaLado f={f} id="f2b" x={ox} y={SU + 30} h={mez(560, 480, k)} />
    <Barca x={ox + 330} y={SU - mez(540, 455, k) + Math.sin(f * 0.25) * 12} g={-22 + Math.sin(f * 0.2) * 8} e={0.8} />
    {[[330, '#5A7F7A'], [70, '#55648F'], [-200, '#6B6F9A'], [-450, '#5A7F7A']].map(([hx, c], i) => { const q = lim(((hx as number) + 90 - ox) / 190), fl = Math.sin(f * 0.2 + i) * 6; return <CasaJ key={i} x={(hx as number) - q * 150} y={SU + 6 - q * 120 + (q > 0.5 ? fl : 0)} e={1.05} g={-32 * q + fl * 0.5 * q} c={tinte(c as string, '#101C45', 0.3)} p="#8A849C" luz={q < 0.1} />; })}
    <Dib o={8} q={Array.from({length: 9}, (_, i) => ({d: circ(ox - 90 + i * 74 + Math.sin(f * 0.5 + i) * 10, SU + 6 - Math.abs(Math.sin(f * 0.33 + i * 1.4)) * 40, 40 + rnd(i) * 26), c: '#fff'}))} />
    {Array.from({length: 11}, (_, i) => { const t = 6 + i * 3.6, u = lim((f - t) / 24); return u <= 0 || u >= 1 ? null : <g key={i} transform={`translate(${n1(ox - 60 - u * 260 * (0.4 + rnd(i)) + 60 * rnd(i + 4))} ${n1(SU - 60 - Math.sin(u * Math.PI) * (200 + rnd(i) * 220))}) rotate(${n1(u * 300 * (rnd(i) - 0.3))})`}><Dib o={7} q={[{d: 'M-62,-11 H62 V11 H-62 Z', c: i % 2 ? MADERA : '#C9A07A'}]} /></g>; })}
  </g>} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3 · «Es la segunda vez en menos de cuarenta años»
/** piedra con el año y los muertos: en esa costa se pusieron de verdad, para que nadie olvidase */
const Piedra: React.FC<{x: number; y: number; e?: number; t: string; t2: string; k?: number}> = ({x, y, e = 1, t, t2, k = 1}) => (
  <g transform={`translate(${x} ${n1(y)}) scale(${n1(e * mez(1.5, 1, k) * 1000)}e-3)`} opacity={lim(k * 3)}><Dib o={10} q={[{d: 'M-196,20 V-60 H196 V20 Z', c: '#8D97B0'}, {d: 'M-160,-50 L-150,-470 Q-120,-560 10,-566 Q130,-560 152,-460 L164,-50 Z', c: '#C3CBDB'}]} /><path d="M-126,-90 L-120,-440 Q-100,-520 -10,-530" stroke="#E4E9F2" strokeWidth={14} fill="none" strokeLinecap="round" /><Texto x={2} y={-336} t={t} size={102} c={T} borde={0} /><Texto x={2} y={-196} t={t2} size={104} c={RJ} borde={12} /><Texto x={2} y={-126} t="muertos" size={56} c={T} borde={0} /></g>
);
const Dos: React.FC<PropsPlano> = ({f}) => { const k = lim((f - 7) / 6), g = f - 13, [tx, ty] = g < 0 || g > 8 ? [0, 0] : [Math.sin(g * 2.7) * 12, Math.cos(g * 3.1) * 16 * (1 - g / 9)]; return (
  <Pintado><Cam x={540 + tx} y={960 + ty} z={1.02 + f * 0.0012}><Frente f={f} id="f3" modo="barro" rio={false} casas={0} sombra={0.7} /><path d="M-600,1180 Q540,1080 1700,1180 V3000 H-600 Z" fill={PAL.barro.suelo} stroke={T} strokeWidth={9} /><Dib o={7} q={[{d: 'M40,1560 L330,1500 L336,1524 L48,1588 Z', c: MADERA}, {d: 'M760,1620 L1010,1560 L1020,1586 L768,1650 Z', c: '#C9A07A'}]} />
    <Piedra x={290} y={1330} t="1896" t2="302" /><Piedra x={796} y={1330} t="1933" t2="137" k={k} /><Golpe x={796} y={1330} f={g} r={150} n={9} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 4 · «Un joven ve sacar a los muertos del barro, y se queda sin palabras»
const gris = (abrigo: string, pelo = '#221C2B', piel = '#EDBE92'): Ropa => ({abrigo, pantalon: '#4B4258', gorro: '#fff', piel, pelo});
const Escombros: React.FC<{y: number}> = ({y}) => <g><Dib o={8} q={[{d: `M-120,${y} L70,${y - 130} L250,${y - 96} L300,${y} Z`, c: '#5E6385'}, {d: `M820,${y} L900,${y - 170} L1130,${y - 120} L1240,${y} Z`, c: '#6B6F9A'}, {d: `M350,${y - 8} L560,${y - 46} L566,${y - 22} L356,${y + 16} Z`, c: MADERA}, {d: `M640,${y - 30} L800,${y - 6} L796,${y + 18} L636,${y - 6} Z`, c: '#C9A07A'}, {d: `M150,${y - 80} L210,${y - 260} L234,${y - 252} L180,${y - 76} Z`, c: MADERA}]} /></g>;
const Barro: React.FC<PropsPlano> = ({f}) => { const x = 560 - f * 3.6, a = f / 26; return (
  <Pintado><Cam x={540} y={980} z={1.03 + f * 0.001}><Frente f={f} id="f4" modo="barro" rio={false} casas={0} /><path d="M-600,1096 Q540,1060 1700,1096 V3000 H-600 Z" fill={PAL.barro.suelo} stroke={T} strokeWidth={9} /><Escombros y={1140} /><Barca x={860} y={1180} g={-24} e={0.8} />
    <g fill={PAL.barro.suelo2}>{Array.from({length: 14}, (_, i) => <ellipse key={i} cx={n1(rnd(i) * 1300 - 100)} cy={n1(1200 + rnd(i + 4) * 500)} rx={n1(60 + rnd(i + 2) * 90)} ry={n1(14 + rnd(i) * 16)} />)}</g>
    {/* dos vecinos se llevan una camilla tapada */}
    <Persona f={f} x={x + 190} y={1330} ropa={gris('#5E6B8E')} anda={a + 0.3} inc={-0.1} gesto={{ojos: 'cerrados', boca: 'floja'}} manos={[[x + 90, 1130], [x + 100, 1136]]} tocado={NADA} />
    <Dib o={8} q={[{d: lin([x - 250, 1140], [x + 110, 1140]), c: MADERA, w: 16}, {d: `M${n1(x - 206)},1134 Q${n1(x - 196)},1064 ${n1(x - 140)},1070 Q${n1(x - 60)},1044 ${n1(x + 40)},1086 Q${n1(x + 76)},1092 ${n1(x + 72)},1134 Z`, c: '#F1EEE6'}]} />
    <Persona f={f} x={x - 330} y={1330} ropa={gris('#4F7A74', '#8A8FA2', '#F3C79C')} anda={a} inc={-0.1} gesto={{ojos: 'cerrados', boca: 'floja'}} manos={[[x - 236, 1130], [x - 246, 1136]]} tocado={NADA} />
    {/* él los mira pasar */}
    <Medio f={0} x={880} y={1230} e={2.0} q={JOVEN} quietas piernas giro={-5} gesto={{ojos: 'susto', boca: 'floja', mira: [-9, 1]}} manos={[[-78, 150], [80, 150]]} /></Cam></Pintado>
); };
/** el mismo encuadre para el joven y para el alcalde: se ve que es él */
export const Primer: React.FC<{f: number; q: typeof JOVEN; gesto: React.ComponentProps<typeof Medio>['gesto']; pecho?: React.ReactNode; giro?: number; manos?: [P2, P2]; y?: number; e?: number; x?: number}> = ({f, q, gesto, pecho, giro = 0, manos = [[-120, 210], [120, 210]], y = 1240, e = 3.9, x = 540}) => <Medio f={f} x={x} y={y} e={e} q={q} gesto={gesto} pecho={pecho} giro={giro} manos={manos} quietas />;
const Mudo: React.FC<PropsPlano> = ({f}) => { const b = rebote(f, 8, 18), pop = lim((f - 40) / 5); return (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.0022}><Frente f={f} id="f5" modo="barro" rio={false} casas={0} nubes={false} /><path d="M-600,1096 Q540,1060 1700,1096 V3000 H-600 Z" fill={PAL.barro.suelo} stroke={T} strokeWidth={9} /><Escombros y={1130} />
    <Primer f={f * 0.4} q={JOVEN} gesto={{ojos: 'susto', boca: f > 14 && f < 40 ? 'o' : 'floja', mira: [-3, 4]}} /><g fill="#8A6A4C" opacity={0.9}><ellipse cx={640} cy={1010} rx={30} ry={15} transform="rotate(-20 640 1010)" /><ellipse cx={420} cy={1330} rx={50} ry={20} /></g>
    {/* el bocadillo sale vacío y se deshace */}
    {pop < 1 && <g transform={`translate(270 420) scale(${n1(b * (1 + pop * 0.25) * 1000)}e-3)`} opacity={1 - pop}><Dib o={10} q={[{d: 'M40,90 L150,80 L176,210 Z', c: '#fff'}, {d: 'M-130,-110 H150 Q200,-110 200,-60 V60 Q200,110 150,110 H-130 Q-180,110 -180,60 V-60 Q-180,-110 -130,-110 Z', c: '#fff'}]} />{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 70} cy={n1(Math.sin(f * 0.35 - i) * 8)} r={17} fill="#B9C2D6" />)}</g>}</Cam></Pintado>
); };

// ------------------------------------------------------------------ 5 · «Años después es el alcalde, y lo tiene claro: tres veces, no»
export const Corbata: React.FC<{h?: number; w?: number}> = ({h = 152, w = 66}) => <g><Dib o={6} q={[{d: `M-34,-16 L0,30 L34,-16 L16,-24 H-16 Z`, c: '#FFFFFF'}]} /><Dib o={5} q={[{d: 'M-11,18 H11 L16,34 L10,96 L0,112 L-10,96 L-16,34 Z', c: '#2F3A78'}]} /><path d={`M${-w * 0.62},${h * 0.52} H${-w * 0.2}`} stroke={T} strokeWidth={5} strokeLinecap="round" /></g>;
/** el despacho: la ventana da al mar y al pueblo */
export const Despacho: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g><rect x={-500} y={-500} width={2100} height={3000} fill="#F2DFC0" /><path d="M-500,1180 H1600 V2600 H-500 Z" fill="#C79A6E" stroke={T} strokeWidth={8} /><defs><clipPath id={`${id}-ve`}><rect x={90} y={250} width={900} height={760} /></clipPath></defs>
    <g clipPath={`url(#${id}-ve)`}><g transform="translate(60 -120) scale(.9)"><Frente f={f} id={id} modo="dia" sombra={0.9} casas={6} /></g></g><path d="M90,250 H990 V1010 H90 Z M540,250 V1010 M90,520 H990" fill="none" stroke={T} strokeWidth={34} strokeLinejoin="round" /><path d="M90,250 H990 V1010 H90 Z M540,250 V1010 M90,520 H990" fill="none" stroke="#A9764C" strokeWidth={18} strokeLinejoin="round" /></g>
);
const Alcalde: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.06 - f * 0.0008}><Despacho f={f} id="f6" /><Primer f={f * 0.5} q={ALCALDE} pecho={<Corbata />} gesto={{ojos: 'firme', boca: 'floja', mira: [-5, 1]}} />
    <g transform={`translate(540 ${n1(mez(1950, 1640, rebote(f, 14, 26)))})`}><Tablon x={0} y={0} w={560} h={150} t="ALCALDE" s={104} c="#FFE9A8" /></g></Cam></Pintado>
);
const OlaIcono: React.FC<{x: number; y: number; t: string; k?: number; x2?: number}> = ({x, y, t, k = 1, x2 = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${n1(k * 1000)}e-3)`}><Dib o={8} q={[{d: 'M-130,-120 H130 V130 H-130 Z', c: '#fff'}]} /><path d="M-104,92 Q-100,-70 20,-74 Q104,-72 96,2 Q80,-34 36,-26 Q4,-16 22,30 Q38,70 104,74 V104 H-104 Z" transform="scale(-1 1)" fill="#3D8FCB" stroke={T} strokeWidth={8} strokeLinejoin="round" /><Texto x={0} y={214} t={t} size={78} c="#fff" borde={16} />{x2 > 0 && [T, RJ].map((c, i) => <path key={c} d={`M-120,-110 L${n1(mez(-120, 120, lim(x2 * 2)))},${n1(mez(-110, 118, lim(x2 * 2)))} ${x2 > 0.5 ? `M120,-110 L${n1(mez(120, -120, lim(x2 * 2 - 1)))},${n1(mez(-110, 118, lim(x2 * 2 - 1)))}` : ''}`} stroke={c} strokeWidth={i ? 30 : 48} strokeLinecap="round" />)}</g>
);
const TresNo: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 26, 34); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0016}><rect x={-500} y={-500} width={2100} height={3000} fill="#2F6B62" /><path d="M-500,1190 H1600 V2600 H-500 Z" fill="#C79A6E" stroke={T} strokeWidth={8} /><path d="M20,120 H1060 V1130 H20 Z" fill="#3B8076" stroke={T} strokeWidth={30} /><path d="M20,120 H1060 V1130 H20 Z" fill="none" stroke="#A9764C" strokeWidth={16} />
    <Texto x={540} y={236} t="LO QUE PASÓ DOS VECES" size={66} c="#FFF3DC" borde={0} /><Texto x={540} y={318} t="NO DEBE PASAR TRES" size={78} c={AMAR} borde={0} />
    <OlaIcono x={205} y={500} t="1896" /><OlaIcono x={540} y={500} t="1933" /><OlaIcono x={875} y={500} t="¿?" k={rebote(f, 14, 23)} x2={k} />
    <Medio f={f * 0.5} x={mez(470, 440, k)} y={1190} e={2.5} q={ALCALDE} flip={-1} pecho={<Corbata />} gesto={{ojos: 'firme', boca: f > 26 ? 'dientes' : 'floja', mira: [-5, -3]}} manos={[[-78, 130], [120, 150]]} sinBrazo={0} />
    <g><Dib o={8} q={[{d: lin([600, 1240], [mez(740, 740, k), mez(1330, 1090, k)], [mez(800, 800, k), mez(1400, 900, k)]), c: RJ, w: 104}]} /><g transform={`translate(${n1(mez(812, 806, k))} ${n1(mez(1430, 872, k))}) scale(2.4)`}><Abierta x={0} y={0} g={-84} piel={ALCALDE.piel} /></g></g><Golpe x={875} y={500} f={f - 34} r={130} n={9} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 6 · «Pide una compuerta de quince metros y medio que cierre el valle»
const Plano: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 22), d = rebote(f, 24, 34), px = mez(330, 850, tramo(f, 2, 22)), l = (n: number, q: string) => <path d={q} pathLength={1} strokeDasharray={1} strokeDashoffset={n1((1 - lim(k * n)) * 100) as unknown as number * 0.01} />; return (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.0016}><rect x={-500} y={-500} width={2100} height={3000} fill="#C79A6E" /><g stroke="#B08458" strokeWidth={12}>{[120, 520, 930, 1360, 1760].map((y) => <path key={y} d={`M-500,${y} H1600`} />)}</g>
    <g transform="rotate(-3 540 760)"><Dib o={11} q={[{d: 'M60,250 H1030 V1330 H60 Z', c: '#2F6EB0'}]} /><g stroke="#4F8CCB" strokeWidth={4}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${160 + i * 100},256 V1324`} />)}{Array.from({length: 10}, (_, i) => <path key={i} d={`M66,${350 + i * 100} H1024`} />)}</g>
      <g fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round">{l(1.6, 'M110,1180 H980')}{l(1, 'M520,1180 V480 H700 V1180 M490,480 V400 H730 V480')}</g>
      <g transform="translate(300 1172) scale(.92)" fill="none" stroke="#fff" strokeWidth={13} strokeLinejoin="round" opacity={k}><path d="M-100,0 V-108 H100 V0 M-146,-92 Q-96,-104 -62,-176 H62 Q96,-104 146,-92 Z M-22,0 V-60 H22 V0" /></g><g opacity={k} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round"><circle cx={450} cy={1092} r={15} /><path d="M450,1110 V1146 L436,1176 M450,1146 L464,1176 M430,1126 H470" /></g>
      <g opacity={lim(d * 2)}><path d={`M800,${n1(mez(1180, 480, lim(d)))} V1180 M772,1180 H828 M772,480 H828`} stroke={AMAR} strokeWidth={14} strokeLinecap="round" fill="none" /><g transform={`translate(590 350) scale(${n1(d * 1000)}e-3)`}><Texto x={0} y={0} t="15,5 METROS" size={98} c={AMAR} borde={18} /></g></g></g>
    <g transform={`translate(${n1(px)} ${n1(mez(1180, 640, tramo(f, 8, 22)) + Math.sin(f * 1.1) * 8)}) rotate(24)`}><Dib o={8} q={[{d: 'M0,0 L-15,34 H15 Z', c: '#F6CBA4'}, {d: 'M-15,34 H15 V210 H-15 Z', c: AMAR}, {d: 'M60,190 L520,1500', c: RJ, w: 130}]} /><g transform="translate(16 168) scale(2.3)"><Mano x={0} y={0} g={-116} piel={ALCALDE.piel} /></g></g></Cam></Pintado>
); };
const Valle: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 26); return (
  <Pintado><Cam x={540} y={mez(960, 930, k)} z={1.06 + f * 0.0014}><Frente f={f} id="v1" modo="dia" sombra={0.8} marca={0.001 + k} muro={{fantasma: true, alto: k}} />
    <Dib o={9} q={[{d: 'M20,1600 Q540,1540 1060,1600 L1080,1700 Q540,1640 0,1700 Z', c: MADERA}]} /><g stroke={tinte(MADERA, T, 0.35)} strokeWidth={8}>{[150, 280, 410, 540, 670, 800, 930].map((x) => <path key={x} d={`M${x},${1586 - 28 * (1 - Math.pow((x - 540) / 540, 2))} V${1682 - 28 * (1 - Math.pow((x - 540) / 540, 2))}`} />)}</g>
    <Medio f={f * 0.5} x={470} y={1290} e={1.5} q={ALCALDE} quietas piernas pecho={<Corbata />} gesto={{ojos: 'firme', boca: 'leve', mira: [4, -5]}} manos={[[-96, 110], [118, -84]]} abiertas /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 7 · «¿Tan alta? ¡Es una locura!» — el único plano de Topo y Chispa
const TanAlta: React.FC<PropsPlano> = ({f, voz}) => { const k = tramo(f, 10, 44), cam = {x: mez(400, 420, k), y: mez(1150, 975, k), z: mez(2.35, 1.5, k)}; return (
  <><Pintado><Cam {...cam}><Corte f={f} id="t1" modo="dia" muro={false} mar={760} nivel={1246} casas={[[120, '#5A7F7A'], [-160, '#55648F']]} encima={<g>
    <path d={`M${MX},${SU} V${TOPE} H${MX + 100} V${SU} Z`} fill="#fff" opacity={0.42} />{[T, '#fff'].map((c, i) => <path key={c} d={`M${MX},${SU} V${TOPE} H${MX + 100} V${SU}`} stroke={c} strokeWidth={i ? 8 : 19} strokeDasharray="34 22" strokeDashoffset={n1(-f * 1.2)} fill="none" />)}
    <g strokeLinecap="round">{[0, 5, 10, 15.5].map((m) => <g key={m}><path d={`M${MX - 46},${SU - m * 30} H${MX - 8}`} stroke={T} strokeWidth={12} />{m > 5 && <Texto x={MX - 92} y={SU - m * 30 + 16} t={m === 15.5 ? '15,5 m' : `${m} m`} size={m === 15.5 ? 60 : 42} c={m === 15.5 ? AMAR : '#fff'} borde={13} />}</g>)}</g></g>} /></Cam></Pintado>
    <Bicho q="chispa" id="tch" cam={cam} en={[276, SU + 4]} e={0.33 * cam.z} acciones={[{f: 0, accion: 'asustado', mira: [0.6, -1]}]} voz={voz} /><Bicho q="topo" id="tto" cam={cam} en={[384, SU + 8]} e={0.37 * cam.z} acciones={[{f: 0, accion: 'asustado', mira: [0.8, -1]}]} voz={voz} /></>
); };

// ------------------------------------------------------------------ 8 · «Eso dicen muchos: que es tirar el dinero»
const VEC = [{camisa: '#3F8F7C', pelo: '#221C2B', piel: '#EDBE92'}, {camisa: '#7A62B8', pelo: '#5B4A5E', piel: '#F6D0A8'}, {camisa: '#E3A23C', pelo: '#8A8FA2', piel: '#F3C79C'}].map((q) => ({...ALCALDE, ...q}));
const Pancarta: React.FC<{x: number; y: number; g: number; t: string; t2: string; s2?: number}> = ({x, y, g, t, t2, s2 = 74}) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`}><Dib o={8} q={[{d: 'M0,0 V400', c: MADERA, w: 20}]} /><Dib o={9} q={[{d: 'M-206,-122 H206 V104 H-206 Z', c: '#fff'}]} /><Texto x={0} y={-26} t={t} size={74} c={T} borde={0} /><Texto x={0} y={62} t={t2} size={s2} c={T} borde={0} /></g>;
const Carteles: React.FC<PropsPlano> = ({f}) => { const h = (i: number) => Math.sin(f * 0.42 + i * 1.9) * 16, a = rebote(f, 26, 36); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0012}><Frente f={f} id="p1" modo="dia" sombra={0.9} casas={6} rio={false} />
    <Pancarta x={240} y={690 + h(0)} g={-6} t="¡TAPA" t2="EL MAR!" /><Pancarta x={828} y={650 + h(1)} g={6} t="¡QUÉ" t2="DERROCHE!" s2={63} />
    <Medio f={f} x={556} y={1010 + h(2) * 0.4} e={1.5} q={{...VEC[2], estilo: 'melena'}} gesto={{ojos: 'firme', boca: f % 12 < 7 ? 'grito' : 'dientes', mira: [-3, 0]}} manos={[[-90, 150], [90, 150]]} piernas quietas />
    <Medio f={f + 4} x={404} y={1250} e={1.9} q={VEC[0]} gesto={{ojos: 'firme', boca: f % 14 < 8 ? 'grito' : 'dientes', mira: [-3, 0]}} manos={[[-86, -96 + h(0) * 0.5], [80, 140]]} piernas quietas />
    <Medio f={f + 9} x={706} y={1240} e={1.9} q={VEC[1]} flip={-1} gesto={{ojos: 'firme', boca: f % 13 < 7 ? 'dientes' : 'grito', mira: [-3, 0]}} manos={[[-80, -108 + h(1) * 0.5], [80, 140]]} piernas quietas />
    {a > 0 && <g transform={`translate(540 330) scale(${n1(a * 1000)}e-3)`}><Texto x={0} y={0} t="¿TÚ LO PAGARÍAS?" size={90} c={AMAR} borde={22} /></g>}</Cam></Pintado>
); };

// ------------------------------------------------------------------ 9 · «Pero él no cede. El mar ya había subido hasta quince»
const NoCede: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0045}><Frente f={f} id="n1" modo="dia" sombra={0.9} casas={6} rio={false} nubes={false} />
    <Primer f={f * 0.4} q={ALCALDE} e={3.5} pecho={<Corbata />} gesto={{ojos: 'firme', boca: 'floja', mira: [-4, 0]}} manos={[[46, 104], [-50, 116]]} />
    {[[-10, 1600, -5, '#3F8F7C'], [1090, 1600, 5, '#7A62B8']].map(([x, y, g, c], i) => <g key={i} transform={`translate(${x} ${n1((y as number) + Math.sin(f * 0.5 + i * 2) * 20)}) rotate(${g})`}><Dib o={10} q={[{d: 'M0,-40 V-520', c: MADERA, w: 30}, {d: 'M-150,-900 H150 V-560 H-150 Z', c: '#F3EFE4'}]} /><g transform="translate(0 -30) scale(3)"><Mano x={0} y={0} g={-90} piel="#EDBE92" /></g><Dib o={10} q={[{d: 'M0,30 V600', c: c as string, w: 130}]} /></g>)}</Cam></Pintado>
);
const Marca: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 34), r = tramo(f, 24, 38), t = rebote(f, 30, 40); return (
  <Pintado><Cam x={176} y={1000} z={1.2 + f * 0.0012}><Corte f={f} id="m1" modo="dia" muro={false} mar={700} casas={[[330, '#5A7F7A'], [90, '#55648F'], [-150, '#6B6F9A'], [-390, '#5A7F7A']]} regla={r} encima={<g><OlaLado f={f} id="m1o" x={mez(760, -260, k)} y={SU + 4} h={452} modo="dia" o={0.62} />
    <Dib o={9} q={[{d: `M-236,${SU} V${TOPE - 60}`, c: '#fff', w: 34}]} /><g stroke={T} strokeWidth={9}>{Array.from({length: 17}, (_, i) => <path key={i} d={`M-250,${SU - i * 30} h${i % 5 ? 14 : 28}`} />)}</g>
    <g transform={`translate(250 ${TOPE - 90}) scale(${n1(t * 1000)}e-3)`}><Tablon x={0} y={0} w={620} h={150} t="1896 · 15 m" s={96} c="#FFE9A8" /></g></g>} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 10 · «Tardan doce años en hacerla, y la ola no llega»
const Grua: React.FC<{x: number; y: number; f: number; s?: 1 | -1}> = ({x, y, f, s = 1}) => { const c = 60 + Math.sin(f * 0.16) * 50; return (
  <g transform={`translate(${x} ${y}) scale(${s} 1)`}><Dib o={8} q={[{d: 'M0,0 V-560', c: AMAR, w: 30}, {d: 'M-120,-540 H400', c: AMAR, w: 24}, {d: 'M-130,-540 V-480 H-70 V-540 Z', c: '#8D97B0'}, {d: 'M-26,-540 H34 V-480 H-26 Z', c: '#EAF3FA'}]} /><path d="M0,-620 L380,-548 M0,-620 L-110,-548 M0,-552 V-620" stroke={T} strokeWidth={8} fill="none" /><path d={`M${n1(180 + c * 2)},-528 V${n1(-400 + c)}`} stroke={T} strokeWidth={8} /><g transform={`translate(${n1(180 + c * 2)} ${n1(-400 + c)})`}><Dib o={7} q={[{d: 'M-54,0 H54 V44 H-54 Z', c: '#CDD3DF'}]} /></g></g>
); };
const Obra: React.FC<PropsPlano> = ({f}) => { const k = lim(f / 40), an = Math.round(mez(1972, 1984, k)); return (
  <Pintado><Cam x={540} y={930} z={1.08 + f * 0.001}><Frente f={f * 7} id="o1" modo="dia" rio={false} sombra={0.5 + 0.3 * k} marca={1} detras={<Grua x={170} y={1000} f={f} />} muro={{alto: mez(0.12, 1, k)}} encima={k < 1 ? <Grua x={930} y={1010} f={f + 20} s={-1} /> : null} />
    {[[330, 1120, 0], [760, 1126, 3], [650, 1240, 6]].map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y}) scale(.36)`}><Persona f={f} x={0} y={0} flip={i % 2 ? -1 : 1} ropa={gris(['#E3A23C', '#3F8F7C', '#7A62B8'][i])} anda={f / 12 + q} tocado={<Dib o={7} q={[{d: 'M-66,-24 Q-66,-98 4,-98 Q74,-96 72,-14 L-92,-24 Z', c: AMAR}]} />} /></g>)}
    <Tablon x={540} y={300} w={430} h={190} t={String(an)} s={150} c="#FFF3DC" e={1 + (f % 4 < 2 && k < 1 ? 0.02 : 0)} /></Cam></Pintado>
); };
const GaviotaPosada: React.FC<{x: number; y: number; e?: number}> = ({x, y, e = 1}) => <g transform={`translate(${x} ${y}) scale(${e})`}><Dib o={7} q={[{d: 'M-8,0 V-24 M12,0 V-24', c: '#F0A030', w: 7}, {d: 'M-52,-52 Q-20,-84 18,-72 L74,-58 L28,-30 Q-24,-12 -52,-52 Z', c: '#fff'}, {d: circ(-44, -76, 24), c: '#fff'}, {d: 'M-64,-80 L-96,-70 L-62,-64 Z', c: '#F0A030'}]} /><circle cx={-50} cy={-80} r={5} fill={T} /><path d="M2,-54 Q34,-44 62,-56" stroke="#8D97B0" strokeWidth={12} fill="none" strokeLinecap="round" /></g>;
/** la compuerta terminada, el mar como un plato y una gaviota encima: no pasa nada */
const Calma: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={mez(470, 560, lim(f / 41))} y={830} z={1.5}><Frente f={f} id="c1" modo="dia" muro={{puertas: 0}} casas={6} detras={<Barca x={760 - f * 0.8} y={664 + Math.sin(f * 0.12) * 3} g={Math.sin(f * 0.1) * 3} e={0.3} />} encima={<g><GaviotaPosada x={470} y={680} e={0.95} /><Gaviota x={300 + f * 4} y={430} f={f} /></g>} /></Cam></Pintado>
);

// ------------------------------------------------------------------ 11 · «Se jubila, y no llega. Se muere, y no llega» — el mismo banco, dos veces
const BancoV: React.FC<{f: number; id: string; el: boolean; t: string}> = ({f, id, el, t}) => { const r = Math.sin(f * 0.09) * 4; return (
  <g><Frente f={f} id={id} modo={el ? 'tarde' : 'barro'} muro={{puertas: 0}} casas={6} rio detras={<g><Gaviota x={300 + f * 2} y={420} f={f} e={0.8} /></g>} />
    <path d="M-600,1370 Q540,1290 1700,1370 V3000 H-600 Z" fill={PAL.tarde.suelo2} stroke={T} strokeWidth={9} />
    {el && <g transform={`translate(520 ${n1(1130 + r)}) scale(1.9)`}><Dib o={7} q={[{d: 'M-88,210 Q-104,28 -56,2 Q0,-22 56,2 Q104,28 88,210 Z', c: RJ}, {d: circ(-62, -72, 15), c: VIEJO.piel}, {d: circ(62, -72, 15), c: VIEJO.piel}, {d: circ(0, -78, 64), c: VIEJO.piel}]} /><path d="M-60,-54 Q-70,-140 0,-142 Q70,-140 60,-54 Q40,-34 0,-34 Q-40,-34 -60,-54 Z" fill={VIEJO.pelo} stroke={T} strokeWidth={7} /><path d="M-26,-118 q24,-14 50,0" stroke="#C9D0E0" strokeWidth={7} fill="none" strokeLinecap="round" /></g>}
    <Dib o={10} q={[{d: 'M170,1300 H910 V1360 H170 Z', c: '#A9764C'}, {d: 'M170,1390 H910 V1450 H170 Z', c: '#A9764C'}, {d: 'M230,1290 V1640', c: '#8A5A3C', w: 36}, {d: 'M850,1290 V1640', c: '#8A5A3C', w: 36}, {d: 'M150,1500 H930 V1540 H150 Z', c: '#B98659'}]} />
    <g transform="translate(772 1186) rotate(9)"><Dib o={7} q={[{d: 'M0,330 V10 Q0,-34 -36,-34 Q-66,-32 -64,2', c: '#6B4A3A', w: 17}]} /></g>
    {!el && <g transform="translate(500 1290)"><Dib o={7} q={[{d: 'M-110,8 L-20,-34 M-100,20 L-10,-14 M-96,30 L0,8', c: '#3E8F63', w: 11}, {d: circ(10, -52, 30), c: '#fff'}, {d: circ(54, -20, 30), c: '#FFE9A8'}, {d: circ(16, 2, 28), c: '#fff'}]} /><circle cx={10} cy={-52} r={9} fill={AMAR} /><circle cx={54} cy={-20} r={9} fill="#E0A030" /><circle cx={16} cy={2} r={9} fill={AMAR} /></g>}
    <Tablon x={540} y={300} w={430} h={190} t={t} s={150} c="#FFF3DC" /></g>
); };
const Jubila: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0012}><BancoV f={f} id="j1" el t="1987" /></Cam></Pintado>;
const Muere: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={960} z={1.07 + f * 0.0012}><BancoV f={f} id="j2" el={false} t="1997" /></Cam></Pintado>;

export const PLANOS_FUDAI: Record<string, React.FC<PropsPlano>> = {fu_f0: F0, fu_arrasa: Arrasa, fu_rompe: Rompe, fu_dos: Dos, fu_barro: Barro, fu_mudo: Mudo, fu_alcalde: Alcalde, fu_tresno: TresNo,
  fu_plano: Plano, fu_valle: Valle, fu_tanalta: TanAlta, fu_carteles: Carteles, fu_nocede: NoCede, fu_marca: Marca, fu_obra: Obra, fu_calma: Calma, fu_jubila: Jubila, fu_muere: Muere};
