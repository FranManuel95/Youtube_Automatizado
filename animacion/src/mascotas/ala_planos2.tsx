// Short 35: planos de las frases 11 a 20 y la portada. Desde la 11 él está más abajo: una mano en la barra y la otra en la pierna del piloto.
// Las lesiones del final (qué mano, qué brazo) son ilustrativas: las fuentes no coinciden en el lado y la voz no lo dice.
import React from 'react';
import {AMA, Ala, AlaMini, Arnes, BY, Bola, Brazo, Casco, Dib, Espalda, JEAN, Ladera, Mata, ManoBarra, Mosqueton, PILOTO2, PSUELO, Piernas, Prado, Rachas, Suelto, T, TURISTA, Triangulo, Turista, Valle, Vela, circ, lin, sueloL} from './ala_set';
import type {P2, PropsAla} from './ala_set';
import {CAM0, DosCerca} from './ala_planos';
import {Persona} from './hielo_set';
import {Medio, Quien} from './niagara_set';
import {Golpe, Texto} from './piloto_escenas';
import {Abierta, Cam, Mano} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tramo} from './pintura';

// ------------------------------------------------------------------ 11 · «Se resbala. Ya solo alcanza la pierna del piloto»
const CH: P2 = [676, 876], PIE: P2 = [930, 902];
/** segunda postura: él cuelga más abajo y a la derecha, agarrado a la pierna */
export const EnPierna: React.FC<{f: number; g?: number; tur?: Partial<NonNullable<PropsAla['tur']>>; ala?: Partial<PropsAla>; pil?: Partial<NonNullable<PropsAla['pil']>>}> = ({f, g = 4, tur, ala, pil}) => <Ala f={f} pil={{g: -67, giro: 52, gesto: {ojos: 'susto', boca: 'grito', mira: [6, 9]}, ...pil}} tur={{m: [690, BY], g, otra: PIE, gesto: {ojos: 'susto', boca: 'grito', mira: [6, -6]}, giro: 10, ...tur}} {...ala} />;
const Resbala: React.FC<PropsPlano> = ({f}) => { const k = lim((f - 4) / 12), c = k * k; return (
  <Pintado><Cam x={560} y={990 + c * 40} z={1.62}><Valle f={f} id="b0" vel={5} /><Ala f={f} coge={[mez(560, 660, c), mez(1112, 1040, c)]} pil={{gesto: {ojos: 'susto', boca: 'grito', mira: [-2, 9]}}} tur={{m: [356 + c * 30, BY], g: mez(9, -24, c), otra: [mez(CH[0], 720, c), mez(CH[1], 1230, c)], abierta: f > 5, gesto: {ojos: 'susto', boca: 'grito', mira: [6, -8]}, giro: 14, patalea: 1.8, tiembla: 2}} />
    {f > 4 && f < 18 && [0, 1, 2].map((i) => <path key={i} d={`M${n1(690 + i * 26)},${n1(910 + c * 90)} v${n1(70 + 60 * c)}`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.9} />)}</Cam></Pintado>
); };
const Pierna: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 6, 15), g = mez(-20, 4, k) + Math.sin(f * 0.24) * 4; return (
  <Pintado><Cam x={770} y={1030} z={1.42 + f * 0.0016} r={Math.sin(f * 0.2) * 1.5}><Valle f={f} id="b1" vel={5} /><EnPierna f={f} g={g} tur={{otra: [mez(1010, PIE[0], k), mez(1210, PIE[1], k)], abierta: f < 13, gesto: {ojos: 'susto', boca: f < 15 ? 'grito' : 'dientes', mira: [6, -6]}, patalea: 1.5}} /><Golpe x={PIE[0]} y={PIE[1]} f={f - 13} r={50} n={9} /></Cam><Rachas f={f} ys={[280, 1330]} vel={95} w={11} /></Pintado>
); };

// ------------------------------------------------------------------ 12 · «Y en la barra, los dedos se le van abriendo» · 13 · «¡Esa mano no!»
const Dedos: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={940} z={1 + f * 0.0022} r={-3 + Math.sin(f * 0.15) * 1.5}><Valle f={f} id="b2" vel={4} hy={760} lejos={1.2} nubes={[[180, 330, 0.8]]} /><Suelto x={860} y={-60} a={16 + Math.sin(f * 0.3) * 14} l={330} e={1.5} />
    <ManoBarra f={f} abre={rebote(f, 14, 24) + rebote(f, 52, 62)} res={0.25 + 0.45 * tramo(f, 24, 70)} tiembla={5} cae={22 * tramo(f, 10, 70)} /></Cam></Pintado>
);
const EsaMano: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 9); return (
  <Pintado><Cam x={792} y={1012} z={2.35 + f * 0.006}><Valle f={f} id="b3" vel={4} /><EnPierna f={f} tur={{gesto: {ojos: 'susto', boca: f < 10 ? 'floja' : 'grito', mira: [mez(6, -8, k), mez(-4, -9, k)], suda: true}, giro: mez(8, 18, k), tiembla: 2}} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 14 · «Por fin, un prado. Pero bajan a unos setenta por hora»
const ElPrado: React.FC<PropsPlano> = ({f}) => { const k = lim(f / 46), x = mez(880, 560, k), y = mez(430, 760, k); return (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.003}><Valle f={f} id="b4" vel={1.5} hy={820} lejos={0.6} nubes={[[200, 380, 0.7], [820, 250, 0.5]]} />
    <Dib o={8} q={[{d: 'M-140,1230 Q180,1070 620,1090 Q1060,1100 1240,1210 Q1180,1420 620,1450 Q60,1450 -140,1230 Z', c: '#C9F08A'}]} />{[[-60, 1140], [70, 1110], [230, 1086], [860, 1092], [990, 1112], [1090, 1150]].map(([a, b], i) => <Bola key={i} x={a} y={b} e={1.25} c={i % 2 ? '#EF7B3A' : '#3F9C62'} />)}
    <ellipse cx={n1(mez(700, 520, k))} cy={1270} rx={n1(120 + 70 * k)} ry={n1(20 + 12 * k)} fill="#5E9E55" opacity={0.7} /><g transform={`translate(${n1(x)} ${n1(y)}) rotate(-13)`}><AlaMini f={f} e={mez(0.7, 1.15, k)} /></g></Cam></Pintado>
); };
const VEL = 44;
/** el ala rozando el prado: los pies de él a un palmo del suelo */
const Rasante: React.FC<{f: number; id: string; alto?: number; s?: number; x?: number; children?: React.ReactNode} & Omit<React.ComponentProps<typeof EnPierna>, 'f'>> = ({f, id, alto = 30, s = 0.8, x = 540, children, ...r}) => <Prado f={f} id={id} vel={VEL}><ellipse cx={x + 40} cy={PSUELO + 14} rx={260} ry={20} fill="#4A9E55" opacity={0.6} /><g transform={`translate(${n1(x - 700 * s)} ${n1(PSUELO - alto - 1508 * s + Math.sin(f * 0.5) * 6)}) scale(${s})`}><EnPierna f={f} {...r} /></g>{children}</Prado>;
const Rapido: React.FC<PropsPlano> = ({f}) => { const s = Math.sin(f * 2.1) * 4; return (
  <Pintado><Cam x={540 + s} y={940} z={1.06}><Rasante f={f} id="b5" alto={mez(150, 26, tramo(f, 0, 60))} s={0.66} x={600} g={12} tur={{v: 1.1, gesto: {ojos: 'fuerza', boca: 'dientes'}}} /></Cam><Rachas f={f} ys={[210, 470, 760, 1010, 1380]} vel={150} w={12} />
    <Texto x={540} y={290} t="70 KM/H" size={mez(60, 172, rebote(f, 26, 36))} c="#FFFFFF" borde={32} g={-4} /></Pintado>
); };

// ------------------------------------------------------------------ 15 · «Calcula que le quedan cinco segundos»
const Cinco: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={970} z={1.02 + f * 0.003} r={-3}><Prado f={f} id="b6" vel={VEL * 0.8} /><ManoBarra f={f} y={900} abre={2} res={0.6 + 0.3 * tramo(f, 0, 38)} tiembla={7} cae={40 + 22 * tramo(f, 0, 38)} /></Cam><Texto x={540} y={330} t="5 SEGUNDOS" size={mez(50, 138, rebote(f, 26, 34))} c="#FFFFFF" borde={30} g={-3} /></Pintado>
);
const CincoCara: React.FC<PropsPlano> = ({f}) => { const s = 0.8; return (
  <Pintado><Cam x={612 + Math.sin(f * 2.3) * 4} y={905} z={2.55 + f * 0.006}><Rasante f={f} id="b7" alto={20} s={s} x={600} g={8} tur={{gesto: {ojos: 'fuerza', boca: 'dientes', suda: true}, giro: 6, tiembla: 3}} /></Cam><Rachas f={f} ys={[240, 1330]} vel={150} w={14} /></Pintado>
); };

// ------------------------------------------------------------------ 16 · «Toca la hierba… y la barra se le escapa»
/** briznas y tierra que saltan hacia atrás */
const Briznas: React.FC<{x: number; y: number; f: number; n?: number; e?: number}> = ({x, y, f, n = 14, e = 1}) => <g>{Array.from({length: n}, (_, i) => { const u = (f * 0.06 + rnd(i)) % 1, a = -0.25 - rnd(i + 3) * 0.95, d = 330 * u * e * (0.6 + rnd(i + 5)); return <g key={i} transform={`translate(${n1(x + Math.cos(a) * d)} ${n1(y + Math.sin(a) * d + 230 * u * u * e)}) rotate(${n1(f * 20 + i * 50)}) scale(${e})`}><Dib o={5} q={[{d: i % 3 ? 'M-5,16 Q-9,-6 5,-22 Q10,0 5,16 Z' : circ(0, 0, 8), c: i % 3 ? '#4FA85E' : '#A98468'}]} /></g>; })}</g>;
const Toca: React.FC<PropsPlano> = ({f}) => { const k = f >= 9; return (
  <Pintado><Cam x={690} y={1130} z={1.9 + f * 0.002}><Rasante f={f} id="b8" alto={mez(46, -4, tramo(f, 0, 9))} s={0.8} x={600} g={8} tur={{v: 0.9, patalea: k ? 0.35 : 0.8, gesto: {ojos: 'fuerza', boca: 'dientes'}}}>{k && <Briznas x={650} y={PSUELO + 4} f={f} e={0.9} n={18} />}</Rasante></Cam></Pintado>
); };
const Escapa: React.FC<PropsPlano> = ({f}) => { const r = tramo(f, 0, 7), c = lim((f - 7) / 12); return (
  <Pintado><Cam x={540} y={970} z={1.12} r={-3 + (c > 0 ? Math.sin(f * 1.8) * 1.2 * (1 - c) : 0)}><Prado f={f} id="b9" vel={VEL * 0.8} /><ManoBarra f={f} y={900} abre={2 + 2 * r} res={0.95} tiembla={6 * (1 - c)} cae={62 + 60 * r + 1300 * c * c} x={540 + 330 * c} /></Cam></Pintado>
); };
const Rueda: React.FC<PropsPlano> = ({f}) => { const u = lim(f / 24); return (
  <Pintado><Cam x={560} y={1010} z={1.12}><Prado f={f} id="ba" vel={mez(38, 10, u)} /><g transform={`translate(${n1(mez(190, -160, u))} ${n1(mez(560, 430, u))})`}><AlaMini f={f} colgado={false} e={1.3} /></g>
    <ellipse cx={600} cy={PSUELO + 26} rx={230} ry={22} fill="#4A9E55" opacity={0.6} /><g transform={`translate(${n1(mez(520, 640, u))} ${n1(PSUELO - 150 - Math.abs(Math.sin(f * 0.34)) * 60)}) rotate(${n1(-40 - f * 21)})`}><Turista f={f} m={[-130, -240]} e={1.2} suelta abierta gesto={{ojos: 'cerrados', boca: 'dientes'}} otra={[190, -190]} v={1.3} /></g>
    <Briznas x={600} y={PSUELO + 6} f={f} n={20} e={1.2} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 17 · «Está vivo. Ha aguantado dos minutos y catorce segundos»
const Vivo: React.FC<PropsPlano> = ({f}) => { const a = tramo(f, 9, 15), r = Math.sin(f * 0.42) * 6; return (
  <Pintado><Cam x={690} y={1130} z={1.62 + f * 0.004}><Prado f={0} id="bb" vel={0} /><ellipse cx={520} cy={PSUELO + 34} rx={520} ry={26} fill="#4A9E55" opacity={0.55} />
    <g transform={`translate(0 ${n1(r * 0.4)})`}><Medio f={0} x={620} y={1218} e={1.45} g={88} q={TURISTA} piernas quietas gesto={{ojos: 'sueno', cierre: mez(1, 0.1, a), boca: f < 12 ? 'floja' : 'o', mira: [-6, -2]}} manos={[[-90, 120], [150, -20]]} pecho={<Arnes w={62} h={146} />} tocado={<Casco />} /></g>
    {[430, 560, 900, 1010].map((x, i) => <Mata key={x} x={x} y={1376 + (i % 2) * 20} e={1.3} c="#55AE5C" />)}{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${n1(500 + i * 110 + Math.sin(f * 0.15 + i) * 20)} ${n1(860 + ((f * 5 + i * 90) % 420))}) rotate(${f * 8 + i * 60})`}><Dib o={4} q={[{d: 'M-4,13 Q-8,-5 4,-18 Q9,0 4,13 Z', c: '#4FA85E'}]} /></g>)}</Cam></Pintado>
); };
/** sentado en el prado, mirándose la mano que ha aguantado. `m` = la mano, en el mundo */
const EnPrado: React.FC<{f: number; id: string; boca?: 'o' | 'floja' | 'leve'}> = ({f, id, boca = 'floja'}) => { const re = Math.sin(f * 0.45) * 5; return (
  <Prado f={0} id={id} vel={0}><g transform="translate(1010 770) rotate(4)"><AlaMini f={0} colgado={false} e={0.9} /></g><ellipse cx={520} cy={PSUELO + 60} rx={420} ry={30} fill="#4A9E55" opacity={0.55} />
    <Dib q={[{d: lin([640, 1300], [420, 1190], [250, 1330]), c: '#33498C', w: 74}, {d: 'M300,1290 L296,1374 Q250,1386 216,1370 Q196,1300 206,1246 Q226,1224 250,1248 Q258,1284 300,1290 Z', c: TURISTA.zapato!}, {d: lin([630, 1310], [470, 1230], [300, 1356]), c: JEAN, w: 78}, {d: 'M352,1318 L348,1402 Q302,1414 268,1398 Q248,1328 258,1274 Q278,1252 302,1276 Q310,1312 352,1318 Z', c: TURISTA.zapato!}]} />
    <Medio f={f * 0.3} x={640} y={1090 + re} e={1.5} g={-3} q={TURISTA} gesto={{ojos: 'calma', boca, mira: [-6, 4]}} giro={-6} sinBrazo={0} manos={[[0, 0], [90, 126]]} pecho={<Arnes w={62} h={146} aro />} tocado={<Casco />} />
    <Brazo a={[566, 1118 + re]} b={[390 + Math.sin(f * 2.2) * 5, 1010 + re]} c={AMA} piel={TURISTA.piel} l={118} s={-1} w={62} g={-112} parte="brazo" /><g transform={`translate(${n1(390 + Math.sin(f * 2.2) * 5)} ${n1(1010 + re)}) scale(1.6)`}><Abierta x={0} y={0} g={-100} piel={TURISTA.piel} /></g></Prado>
); };
const Sentado: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={560} y={1010} z={1.16 + f * 0.002}><EnPrado f={f} id="bc" boca="o" /></Cam></Pintado>;
const Reloj: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={470} y={mez(930, 910, tramo(f, 0, 60))} z={1.72 + f * 0.003}><EnPrado f={f} id="bd" /></Cam><Texto x={540} y={322} t="2 MIN" size={mez(60, 176, rebote(f, 0, 10))} c="#FFFFFF" borde={32} g={-3} />{f > 24 && <Texto x={540} y={496} t="14 S" size={mez(60, 176, rebote(f, 25, 35))} c="#FFFFFF" borde={32} g={-3} />}</Pintado>
);

// ------------------------------------------------------------------ 18 · «Con la muñeca rota y un bíceps desgarrado»
const CASA: Quien = {...TURISTA, manga: false};
const Muneca: React.FC<PropsPlano> = ({f}) => { const a = rebote(f, 6, 15), b = rebote(f, 40, 50); return (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill="#BFE6EE" /><rect x={-100} y={1240} width={1280} height={800} fill="#8CCBD8" /><path d="M-100,1240 H1180" stroke={T} strokeWidth={9} />
    <Dib o={9} q={[{d: 'M640,330 H980 V700 H640 Z', c: '#FFFFFF'}]} /><rect x={664} y={354} width={292} height={322} fill="#7CC8F4" /><path d="M664,676 V590 L760,480 L830,560 L884,500 L956,590 V676 Z" fill="#8FA6D6" stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M722,524 L760,480 L796,522 L772,512 L756,530 Z" fill="#fff" />
    <Cam x={540} y={960} z={1 + f * 0.0012}><Medio f={f} x={500} y={960} e={2.5} q={CASA} gesto={{ojos: 'calma', boca: 'leve', mira: [f < 36 ? -5 : 5, 4]}} giro={f < 36 ? -5 : 5} manos={[[-104, 96], [40, 104]]} />
      <Dib o={9} q={[{d: 'M-160,1330 H1240 V2200 H-160 Z', c: '#E3A868'}]} /><path d="M-160,1392 H1240" stroke="#C98B4C" strokeWidth={12} />
      <g transform={`translate(500 960) scale(2.5)`}>
        {a > 0 && <g transform={`translate(-104 96) scale(${n1(a * 1000)}e-3)`}><Dib o={7} q={[{d: lin([20, 40], [-3, -6]), c: '#FFFFFF', w: 54}]} /><path d="M-14,22 L30,8 M-6,40 L40,24" stroke="#C9D6EC" strokeWidth={5} strokeLinecap="round" /></g>}
        {b > 0 && <g opacity={n1(b)}><path d="M-52,14 Q26,34 104,64" stroke={T} strokeWidth={31} fill="none" strokeLinecap="round" /><path d="M-52,14 Q26,34 104,64" stroke="#5FB6C9" strokeWidth={18} fill="none" strokeLinecap="round" /><Dib o={7} q={[{d: 'M8,70 Q50,54 116,56 Q126,96 112,124 Q60,136 10,126 Q0,96 8,70 Z', c: '#5FB6C9'}]} /></g>}
      </g>
      <Golpe x={236} y={1210} f={f - 11} r={90} n={9} /><Golpe x={690} y={1150} f={f - 45} r={150} n={9} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 19 · «Y antes de un año, volvió al mismo sitio a volar» · 20 · «Esta vez, enganchado»
const R_TUR = {abrigo: AMA, pantalon: JEAN, gorro: '#FFFFFF', piel: TURISTA.piel, pelo: TURISTA.pelo};
const Vuelve: React.FC<PropsPlano> = ({f}) => { const b = 60, x = mez(1010, 780, lim(f / 50)); return (
  <Pintado><Cam x={560} y={980} z={0.96 + f * 0.0012}><Valle f={f} id="be" vel={0.4} hy={960} nubes={[[200, 420, 0.7], [1500, 560, 0.5]]} /><Ladera f={f} borde={b} />
    <g transform={`translate(${n1(400 - 566)} ${n1(sueloL(400, b) + 10 - BY - 22)}) rotate(-6 566 ${BY})`}><Vela f={f} /><Triangulo /><Suelto x={596} y={490} a={12 + Math.sin(f * 0.2) * 9} l={150} /></g>
    <g transform={`translate(${n1(x)} ${n1(sueloL(x, b) + 46)}) scale(1.12)`}><Persona f={f} x={0} y={0} ropa={R_TUR} anda={f / 26} inc={-0.15} gesto={{ojos: 'calma', boca: 'leve', mira: [-6, -4]}} tocado={<Casco />} /></g></Cam></Pintado>
); };
const CASCO2 = '#F08A3C';
const Acerca: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 6, 40), h: P2 = [mez(660, 560, k), mez(760, 850, k)]; return (
  <Pintado><Cam x={520} y={900} z={1.06 + f * 0.0016}><DosCerca f={f} id="bf" cinta={<g><Dib o={9} q={[{d: lin([560, -300], [h[0], h[1] - 120]), c: AMA, w: 30}]} /><g transform={`translate(${n1(h[0])} ${n1(h[1] - 130)}) rotate(${n1(mez(0, 16, k))})`}><Mosqueton e={1.7} abre={0.9} /></g></g>} tur={{gesto: {ojos: 'susto', boca: 'floja', mira: [-6, -3]}, giro: 6}} pil={{q: PILOTO2, tocado: <Casco c={CASCO2} raya="#FFFFFF" />, sinBrazo: 0, gesto: {ojos: 'calma', boca: 'leve', mira: [-7, 3]}}}
    encima={<g transform={`translate(${n1(h[0] + 18)} ${n1(h[1] - 100)}) scale(2.05)`}><Brazo a={[(740 - h[0] - 18) / 2.05, (1000 - h[1] + 100) / 2.05]} b={[0, 0]} c={PILOTO2.camisa} piel={PILOTO2.piel} l={76} s={-1} em={1.05} /></g>} /></Cam></Pintado>
); };
const CLIC = 12;
const Clic: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 8), t = f >= CLIC ? Math.sin(f * 2) * 5 * lim(1 - (f - CLIC) / 9) : 0; return (
  <Pintado><Cam x={470} y={1010} z={1.12 + f * 0.002}><Valle f={f} id="bg" vel={0.3} hy={700} nubes={[[760, 300, 0.8]]} /><Espalda f={0} />
    <g transform={`translate(${n1(mez(420, 366, k) + t)} ${n1(mez(-110, -30, k))})`}><Dib o={11} q={[{d: 'M0,-900 V930', c: AMA, w: 62}, {d: 'M-46,880 H46 V950 H-46 Z', c: '#E8A91E'}]} /><g transform="translate(0 944)"><Mosqueton e={3.0} abre={f < CLIC ? 0.9 : 0} /></g></g>
    <path d="M274,1150 A66,66 0 0 0 406,1150" fill="none" stroke={T} strokeWidth={50} /><path d="M274,1150 A66,66 0 0 0 406,1150" fill="none" stroke="#EAF0FC" strokeWidth={28} />
    <Golpe x={380} y={1100} f={f - CLIC} r={190} n={11} /></Cam>{f >= CLIC && <Texto x={760} y={760} t="¡CLIC!" size={mez(70, 150, rebote(f, CLIC, CLIC + 9))} c="#FFFFFF" borde={30} g={-7} />}</Pintado>
); };
/** el mismo encuadre del fotograma 0… con el gancho puesto */
const Bucle: React.FC<PropsPlano> = ({f, dur}) => { const g = 5 + Math.sin((f - dur) * 0.21) * 7; return (
  <Pintado><Cam x={CAM0.x} y={CAM0.y} z={CAM0.z} r={Math.sin((f - dur) * 0.16) * 1.6}><Valle f={f - dur} id="bh" vel={5} /><Ala f={f} gancho="puesto" pil={{q: PILOTO2, casco: CASCO2, gesto: {ojos: 'calma', boca: 'sonrisa', mira: [-5, 3]}}} tur={{m: [356, BY], g, giro: 8, gesto: {ojos: 'feliz', boca: 'sonrisa'}, patalea: 0.7}} /></Cam></Pintado>
); };
/** portada: el fotograma 0 más abajo, con sitio arriba para el texto */
const Portada: React.FC<PropsPlano> = () => (
  <Pintado><Cam x={520} y={820} z={1.2}><Valle f={6} id="bp" hy={820} nubes={[]} /><Ala f={3} coge={[690, 1010]} ang={50} tur={{m: [356, BY], g: 9, giro: 8}} /></Cam></Pintado>
);
export const PLANOS_ALA_2: Record<string, React.FC<PropsPlano>> = {ala_resbala: Resbala, ala_pierna: Pierna, ala_dedos: Dedos, ala_esamano: EsaMano, ala_prado: ElPrado, ala_rapido: Rapido, ala_cinco: Cinco, ala_cincocara: CincoCara, ala_toca: Toca, ala_escapa: Escapa, ala_rueda: Rueda, ala_vivo: Vivo, ala_sentado: Sentado, ala_reloj: Reloj, ala_muneca: Muneca, ala_vuelve: Vuelve, ala_acerca: Acerca, ala_clic: Clic, ala_bucle: Bucle, ala_portada: Portada};
export {Mano, Piernas};
