// Short 31: planos de la segunda mitad, del primer helicóptero al cementerio, y la vuelta atrás («tuvo tiempo»).
// La piloto del primero (blanco, policía) es una mujer; en el segundo (verde, forestal) van piloto y un tripulante que guía.
import React from 'react';
import {AZ, AZ2, BOMB, Bombero, Brazo, CASCOS, Cable, Chispas, Cielo, EL, FIN, FOREST, Fabrica, GRIS, GruaLejos, Heli, Hombre, Humo, LIMA, Llamas, MarFuego, PILOTO, POLI, Par, TOP, Tumbado, Viga} from './grua_set';
import {Bicho} from './hielo_planos';
import {Medio, Quien} from './niagara_set';
import {Golpe, temblor} from './piloto_escenas';
import {Cam, Dib, Mano, Nube, P2, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const Lleno: React.FC<{c: string}> = ({c}) => <rect x={-300} y={-300} width={1700} height={2600} fill={c} />;
const AMAR = '#FFD23C', PIE = 328, CARGADOR: Quien = {...BOMB, camisa: '#E9D8C6'};
/** él de pie sobre los bloques, haciendo señas */
const Senas: React.FC<{f: number; x?: number; feliz?: boolean; alto?: boolean}> = ({f, x = 655, feliz, alto = true}) => { const w = Math.sin(f * 0.75) * 30; return <Hombre f={f} x={x} y={TOP - PIE * 1.05} e={1.05} flip={-1} piernas quietas abiertas gesto={{ojos: 'susto', boca: feliz ? 'sonrisa' : 'grito', mira: [-6, -9]}} giro={9} manos={alto ? [[-104, -116 + w], [104, -116 - w]] : [[-150, -60], [84, 60]]} />; };

// ------------------------------------------------------------------ 9-11 · un helicóptero… que se va
const Llega1: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 18); return (
  <Pintado><Cam x={620} y={860} z={1.04 + f * 0.001}><Brazo f={f} id="w1" cabina={1} fuego={480} detras={<Heli f={f} x={mez(1700, 700, k)} y={mez(120, 400, k) + Math.sin(f * 0.25) * 10} e={0.98} g={mez(-10, -3, k)} {...POLI} />}><Senas f={f} feliz /></Brazo></Cam></Pintado>
); };
/** la piloto: el calor le entra por la puerta y le quema el brazo y la pierna */
const Piloto: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 10, 26), ROJA = tinte(PILOTO.piel, '#FF4A2E', k * 0.85), t = f > 16 ? Math.sin(f * 2.2) * 5 : 0; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002}><Lleno c="#59507A" />
    <path d="M-300,-300 H620 L520,1120 H-300 Z" fill="#FFC768" stroke={T} strokeWidth={16} /><Llamas f={f} x0={-260} x1={mez(420, 560, k)} y={1130} h={mez(520, 880, k)} n={3} s={4} o={12} />
    <Dib o={12} q={[{d: 'M-300,1120 H700 V2300 H-300 Z', c: '#D4D0EA'}, {d: 'M620,980 Q700,900 1300,900 V2300 H620 Z', c: '#7A6FA0'}]} />
    <Dib o={12} q={[{d: lin([330, 1500], [350, 1230]), c: '#3A3F5C', w: 44}, {d: circ(352, 1190, 46), c: T}]} />
    <Dib o={12} q={[{d: lin([820, 1560], [470, 1500], [430, 1900]), c: tinte('#39415F', '#FF4A2E', k * 0.6), w: 170}]} />
    <Medio f={f} x={730 + t} y={1060} e={2.35} q={PILOTO} sinBrazo={0} gesto={{ojos: f > 14 ? 'fuerza' : 'firme', boca: f > 14 ? 'grito' : 'floja', mira: [-8, 3]}} giro={f > 14 ? 9 : -2} manos={[[0, 0], [70, 150]]} tocado={CASCOS} />
    <Dib o={12} q={[{d: lin([600 + t, 1130], [mez(500, 530, k), 1330], [mez(372, 440, k), 1190 + k * 40]), c: ROJA, w: 78}, {d: lin([600 + t, 1130], [mez(520, 545, k), 1290]), c: tinte(PILOTO.camisa, T, 0.14), w: 108}]} /><Mano x={mez(362, 430, k)} y={1176 + k * 50} g={190} piel={ROJA} e={2} />
    {f > 14 && <g fill="none" stroke="#FF4A2E" strokeWidth={16} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${390 + i * 74},${n1(1100 - ((f * 5 + i * 30) % 90))} q22,-30 0,-60 t0,-60`} />)}</g>}<Chispas f={f} n={16} s={8} /></Cam></Pintado>
); };
/** da media vuelta y se pierde en el humo; él se queda con el brazo estirado */
const SeVa: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 30); return (
  <Pintado><Cam x={690} y={860} z={1.08}><Brazo f={f} id="w2" cabina={1} fuego={520} detras={<g><Heli f={f} x={mez(860, 1270, k)} y={mez(440, 90, k)} e={mez(0.84, 0.36, k)} flip={-1} g={8} {...POLI} /></g>}><Senas f={f} alto={false} /></Brazo></Cam></Pintado>
); };
/** su cara: la mano baja, el helicóptero es un punto */
const Solo: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 8, 34); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002}><Cielo id="w3" /><Humo f={f} x={960} y={1700} r={190} alto={1700} n={7} /><Humo f={f + 60} x={40} y={1960} r={170} />
    <Heli f={f} x={mez(850, 930, k)} y={mez(430, 330, k)} e={mez(0.3, 0.14, k)} flip={-1} g={6} {...POLI} />
    <Llamas f={f} x0={-160} x1={1240} y={1880} h={560} n={5} s={4} baja={500} />
    <Hombre f={f} x={430} y={1130} e={2.5} flip={-1} abiertas gesto={{ojos: 'susto', boca: 'floja', mira: [-8, -8 + k * 6]}} giro={mez(12, -4, k)} manos={[[mez(-150, -92, k), mez(-70, 150, k)], [84, 150]]} />
    <Llamas f={f + 5} x0={-160} x1={1240} y={1990} h={420} n={5} s={9} baja={300} /><Chispas f={f} n={22} s={3} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 12 · más de una hora así… hasta que llega otro
const Hora: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 2, dur - 8), a = k * Math.PI * 2, m = (w: number, r: number): P2 => [540 + Math.sin(w) * r, 620 - Math.cos(w) * r]; return (
  <Pintado><Cam x={540} y={960} z={1}><Cam x={650} y={870} z={1.3}><Brazo f={f * 2.4} id="w4" cabina={null} fuego={470} barra={false}><Tumbado f={f} x={650} e={1.06} flip={-1} gesto={{ojos: 'cerrados', boca: 'floja', suda: true}} /></Brazo></Cam>
    <Dib o={16} q={[{d: circ(540, 620, 262), c: '#FFFFFF'}]} />{Array.from({length: 12}, (_, i) => { const w = (i / 12) * 6.2832; return <path key={i} d={lin(m(w, 228), m(w, i % 3 ? 206 : 186))} stroke={T} strokeWidth={i % 3 ? 9 : 17} strokeLinecap="round" />; })}
    <path d={`M540,620 L${m(0, 224).map(n1).join(',')} A224,224 0 ${a > Math.PI ? 1 : 0} 1 ${m(Math.min(a, 6.27), 224).map(n1).join(',')} Z`} fill="#FF6A3E" opacity={0.6} />
    <path d={lin([540, 620], m(4 + a / 12, 122))} stroke={T} strokeWidth={26} strokeLinecap="round" /><path d={lin([540, 620], m(a, 196))} stroke={T} strokeWidth={17} strokeLinecap="round" /><circle cx={540} cy={620} r={22} fill="#E2483D" stroke={T} strokeWidth={9} /></Cam></Pintado>
); };
/** tumbado; el ruido le hace abrir un ojo */
const Despierta: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 6, 11); return (
  <Pintado><Cam x={748} y={1010} z={2.5 + f * 0.006}><Brazo f={f} id="w5" cabina={null} fuego={470} humo={false}><Humo f={f * 2} x={420} y={1700} r={90} alto={1300} n={7} /><Tumbado f={f} x={650} e={1.06} flip={-1} alza={k * 16} gesto={{ojos: f > 6 ? 'susto' : 'cerrados', boca: f > 6 ? 'o' : 'floja', mira: [-4, -10]}} /></Brazo></Cam></Pintado>
); };
/** sale del humo el segundo, verde, y algo cuelga debajo */
const Llega2: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 22), x = mez(1300, 600, k), y = mez(330, 560, k); return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="w6" /><Humo f={f} x={990} y={1900} r={230} alto={2100} n={9} /><Humo f={f + 60} x={30} y={1960} r={150} />
    <Cable a={[x, y + 160]} b={[x + 60 * (1 - k) + Math.sin(f * 0.2) * 16, 2100]} w={10} /><Heli f={f} x={x} y={y} e={mez(0.7, 1.28, k)} g={mez(-9, -2, k)} {...FOREST} piloto={CARGADOR} ayudante />
    <Llamas f={f} x0={-160} x1={1240} y={2010} h={420} n={6} s={4} baja={300} /><Chispas f={f} n={18} s={3} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 13-14 · un bombero colgado de un cable, que nunca lo ha hecho
/** la cámara baja por el cable, del helicóptero al bombero */
const Trae: React.FC<PropsPlano> = ({f}) => { const y = mez(330, 1960, tramo(f, 3, 21)), s = Math.sin(f * 0.16) * 24; return (
  <Pintado><Cam x={540} y={y} z={1.12}><g transform="translate(0 300)"><Cielo id="w7" /></g><Humo f={f} x={60} y={2900} r={170} alto={2900} n={12} /><Humo f={f + 50} x={1040} y={2900} r={160} alto={2900} n={12} />
    <Heli f={f} x={540} y={180} e={1.05} g={-2} {...FOREST} piloto={CARGADOR} ayudante /><Cable a={[540, 316]} b={[540 + s, 1720]} w={11} />
    <g transform={`translate(${n1(540 + s)} 1720) rotate(${n1(-s * 0.18)})`}><Cable a={[0, 0]} b={[0, 180]} w={11} /><Bombero f={f} x={0} y={176} e={1.45} piernas gesto={{ojos: 'susto', boca: 'dientes', mira: [-4, 10]}} manos={[[-46, 50], [48, 40]]} /></g>
    <Llamas f={f} x0={-160} x1={1240} y={2880} h={420} n={6} s={4} baja={500} /></Cam></Pintado>
); };
/** todo junto y de lejos: el helicóptero, el hilo, el bombero y él en la punta */
const Cuelga: React.FC<PropsPlano> = ({f}) => { const s = Math.sin(f * 0.13 + 0.6), x = 740 + s * 60; return (
  <Pintado><Cam x={560} y={900} z={0.94 + f * 0.0015}><Cielo id="w8" /><Humo f={f} x={-20} y={1700} r={150} alto={1900} /><Humo f={f + 80} x={1010} y={1700} r={150} alto={1900} />
    <GruaLejos f={f} id="w8g" x={110} y={1960} calor={0.55} arde={1} el="punta" /><Cable a={[690, 200]} b={[x, 700]} w={8} /><Heli f={f} x={690} y={120} e={0.62} {...FOREST} piloto={CARGADOR} ayudante />
    <g transform={`translate(${n1(x)} 700) rotate(${n1(-s * 8)})`}><Bombero f={f} x={0} y={92} e={0.66} piernas gesto={{ojos: 'susto', boca: 'dientes', mira: [-5, 9]}} manos={[[-46, 50], [48, 40]]} /></g>
    <Fabrica f={f} x0={210} x1={1300} y={1640} alto={600} fuego={360} s={2} /><Llamas f={f} x0={-60} x1={300} y={1900} h={400} n={3} s={9} baja={300} /><Chispas f={f} n={22} s={7} /></Cam></Pintado>
); };
const Traga: React.FC<PropsPlano> = ({f}) => { const t = f > 18 && f < 27 ? Math.sin(((f - 18) / 9) * Math.PI) : 0, s = Math.sin(f * 0.17) * 3; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002} r={s}><Cielo id="w9" /><Humo f={f} x={40} y={1900} r={170} /><Humo f={f + 60} x={1030} y={1900} r={170} />
    <Dib o={10} q={[{d: lin([660, -500], [660, 1300]), c: '#FFFFFF', w: 20}]} />
    <Bombero f={f} x={520} y={1160 + t * 14} e={2.9} gesto={{ojos: 'susto', boca: t > 0.2 ? 'dientes' : 'floja', mira: [-3, 11], suda: true}} giro={-5} manos={[[-60, 130], [66, 24]]} />
    <Llamas f={f} x0={-160} x1={1240} y={2030} h={400} n={6} s={4} baja={200} /><Chispas f={f} n={18} s={5} /></Cam></Pintado>
); };
/** lo que ve él: sus botas, y muy abajo la punta de la grúa y el fuego */
const Vertigo: React.FC<PropsPlano> = ({f}) => { const s = Math.sin(f * 0.16), p = (i: number) => Math.sin(f * 0.3 + i * 2) * 14; return (
  <Pintado><Cam x={540} y={960} z={1}><Cam x={540 + s * 40} y={860} z={0.8 + f * 0.002} r={s * 6}><MarFuego f={f} humo={false} />
    <Viga a={[540, 830]} b={[540, 2900]} w={130} n={14} g={18} o={8} /><Dib o={8} q={[0, 1].map((i) => ({d: `M455,${640 + i * 92} h170 v84 h-170 Z`, c: i ? GRIS : tinte(GRIS, T, 0.12)}))} /><Hombre f={f} x={540} y={690} e={0.54} piernas quietas abiertas gesto={{ojos: 'susto', boca: 'o', mira: [0, -9]}} manos={[[-140, -50 + s * 30], [140, -50 - s * 30]]} /></Cam>
    {[330, 760].map((x, i) => <g key={x} transform={`translate(${n1(x + p(i))} ${n1(1240 + p(i + 1))}) rotate(${i ? 7 : -7})`}><Dib o={13} q={[{d: lin([i ? 40 : -40, 1000], [0, 160]), c: BOMB.pantalon, w: 236}, {d: 'M-96,200 V20 Q-112,-150 0,-168 Q112,-150 96,20 V200 Z', c: '#4A3140'}]} /><path d="M-86,60 Q0,90 86,60 M-94,-10 Q0,22 94,-10" stroke="#E9D8C6" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${i ? -84 : -140},330 L${i ? 134 : 84},330`} stroke={LIMA} strokeWidth={44} /></g>)}</Cam></Pintado>
); };

// ------------------------------------------------------------------ 15-16 · gira, choca… y se agarra
const Gira: React.FC<PropsPlano> = ({f}) => { const w = Math.cos(f * 0.52), s = Math.sin(f * 0.13); return (
  <Pintado><Cam x={540} y={960} z={1.02} r={s * 5}><Cielo id="x1" /><Humo f={f * 3} x={60} y={1900} r={170} /><Humo f={f * 3 + 60} x={1030} y={1900} r={170} />
    <Cable a={[540 - s * 60, -300]} b={[540, 560]} w={12} />
    <g fill="none" strokeLinecap="round">{[[620, 330, 0], [900, 390, 1.6], [1180, 330, 3.1]].map(([y, r, q]) => [T, '#FFFFFF'].map((c, j) => <path key={`${y}${j}`} d={`M${n1(540 + Math.cos(f * 0.52 + q) * r)},${n1(y + Math.sin(f * 0.52 + q) * 60)} A${r},60 0 0 1 ${n1(540 + Math.cos(f * 0.52 + q + 2.5) * r)},${n1(y + Math.sin(f * 0.52 + q + 2.5) * 60)}`} stroke={c} strokeWidth={j ? 12 : 26} />))}</g>
    <g transform={`translate(540 560) scale(${n1(Math.sign(w || 1) * Math.max(0.3, Math.abs(w)) * 1000)}e-3 1)`}><Cable a={[0, 0]} b={[0, 190]} w={12} /><Bombero f={f} x={0} y={190} e={1.62} piernas gesto={{ojos: 'fuerza', boca: 'grito'}} abiertas manos={[[-146, -30], [146, -10]]} /></g>
    <Llamas f={f} x0={-160} x1={1240} y={2030} h={430} n={6} s={4} baja={200} /><Chispas f={f} n={18} s={5} /></Cam></Pintado>
); };
const Choca: React.FC<PropsPlano> = ({f}) => { const G = 5, k = lim(f / G), x = f < G ? mez(1500, 960, k * k) : 960 + 120 * tramo(f, G + 2, G + 22), [tx, ty] = temblor(f - G, 40), r = f < G ? -16 : mez(14, -10, tramo(f, G, G + 20)); return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Cam x={800} y={930} z={1.14}><Brazo f={f} id="x2" cabina={1} fuego={520}>
    <Hombre f={f} x={600} y={TOP - 170} e={1.05} flip={-1} gesto={{ojos: f < G ? 'susto' : 'cerrados', boca: 'grito', mira: [-7, 0]}} abiertas manos={[[-140, 10], [90, 60]]} piernas={false} />
    <Dib o={9} q={[{d: `M${FIN - 330},${TOP} h326 v60 h-326 Z`, c: GRIS}]} />
    <Cable a={[x + 40, -500]} b={[x, 560]} w={9} /><g transform={`translate(${n1(x)} 560) rotate(${n1(r)})`}><Cable a={[0, 0]} b={[0, 180]} w={9} /><Bombero f={f} x={0} y={184} e={1.18} piernas gesto={{ojos: f < G ? 'susto' : 'fuerza', boca: f < G ? 'grito' : 'dientes'}} manos={f < G ? [[-132, 20], [120, -60]] : [[-120, 90], [110, 20]]} /></g>
    <Golpe x={FIN + 20} y={TOP - 30} f={f - G} r={130} n={11} c="#FFE75A" />
    {f > G && <Dib o={7} q={Array.from({length: 6}, (_, i) => { const t = f - G, q = rnd(i + 3); return {d: circ(FIN + 10 + t * (q * 22 - 9), TOP + 20 - t * (4 + 13 * rnd(i + 30)) + 0.95 * t * t, 9 + q * 9), c: GRIS}; })} />}</Brazo></Cam></g></Pintado>
); };
/** el guante en el borde: `k` 0 agarrado, 1 se ha soltado */
const Borde: React.FC<{f: number; id: string; hx: number; hy: number; otra?: number; cierra?: number}> = ({f, id, hx, hy, otra = 0, cierra = 1}) => { const G = BOMB.piel, guante = (x: number, y: number, c: number, key: number) => (
  <g key={key}><Dib o={13} q={[{d: lin([x + 40, y + 130], [x + 190, y + 560], [x + 280, y + 1700]), c: BOMB.camisa, w: 190}, {d: `M${x - 90},${y + 20} H${x + 130} Q${x + 170},${y + 120} ${x + 130},${y + 230} H${x - 30} Q${x - 120},${y + 160} ${x - 90},${y + 20} Z`, c: G}, ...[0, 1, 2, 3].map((j) => ({d: lin([x - 78 + j * 60, y + 70], [x - 84 + j * 60, y - 40], [x - 92 + j * 60 - 40 * c, y - 56 + 62 * c]), c: G, w: 52}))]} /><path d={`M${x + 96},${y + 300} L${x + 262},${y + 246}`} stroke={LIMA} strokeWidth={44} /></g>); return (
  <Cam x={540} y={960} z={1.02}><Cielo id={id} /><Humo f={f} x={70} y={1900} r={170} /><Llamas f={f} x0={-160} x1={1240} y={1950} h={620} n={4} s={4} baja={300} o={12} />
    <Viga a={[-400, 760]} b={[1500, 760]} w={300} n={5} g={60} o={13} /><Dib o={13} q={[{d: 'M-300,560 H1400 V650 H-300 Z', c: '#DAD7EC'}]} />
    {otra > 0 && guante(820, mez(1700, 612, otra), 1, 1)}{guante(hx, hy, cierra, 0)}<Chispas f={f} n={16} s={5} /></Cam>
); };
/** la mano abierta busca el borde y no llega */
const NoLlega: React.FC<PropsPlano> = ({f}) => <Pintado><Borde f={f} id="x3" hx={mez(700, 470, tramo(f, 0, 22)) + Math.sin(f * 0.5) * 34} hy={mez(1290, 880, tramo(f, 0, 14)) + Math.sin(f * 0.8) * 26} cierra={0} /></Pintado>;
const SeAgarra: React.FC<PropsPlano> = ({f}) => { const G = 15, k = rebote(f, G - 4, G + 1), [tx, ty] = temblor(f - G, 26); return <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Borde f={f} id="x4" hx={mez(470 + Math.sin(f * 0.6) * 26, 420, k)} hy={mez(870 + Math.sin(f * 0.9) * 22, 612, k)} cierra={k} otra={rebote(f, G + 8, G + 14)} /><Golpe x={400} y={590} f={f - G} r={170} n={9} c="#FFE75A" /></g></Pintado>; };

// ------------------------------------------------------------------ 17-19 · el arnés, el pulgar y vuelan
const Juntos: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 10, 18); return (
  <Pintado><Cam x={650} y={850} z={1.5 + f * 0.002}><Brazo f={f} id="x5" cabina={null} fuego={470} barra={false}>
    <Cable a={[820, -500]} b={[770, TOP - 380]} w={8} />
    <Hombre f={f} x={566} y={TOP - PIE * 1.0} e={1} flip={-1} piernas quietas arnes={k > 0.3} gesto={{ojos: 'susto', boca: 'floja', mira: [-7, 3], suda: true}} abiertas manos={[[-104, -112], [100, -112]]} />
    <Bombero f={f} x={764} y={TOP - PIE * 1.0} e={1} piernas quietas gesto={{ojos: 'firme', boca: 'floja', mira: [-7, 8]}} manos={[[-146 + Math.sin(f * 0.9) * 8, 62], [-84 + Math.cos(f * 0.9) * 8, 120]]} giro={-6} />
  </Brazo></Cam></Pintado>
); };
/** el mosquetón se cierra sobre la anilla */
const Clic: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 0, 6), [tx, ty] = temblor(f - 5, 14); return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Lleno c={AZ} /><path d="M-300,-300 H1400 M-100,1700 Q540,1800 1180,1700" stroke={AZ2} strokeWidth={30} fill="none" />
    <Dib o={14} q={[{d: lin([120, -200], [440, 1060], [140, 2100]), c: AMAR, w: 150}, {d: lin([960, -200], [640, 1060], [940, 2100]), c: AMAR, w: 150}, {d: lin([400, 1070], [680, 1070]), c: AMAR, w: 170}]} />
    <circle cx={540} cy={1060} r={120} fill="none" stroke={T} strokeWidth={86} /><circle cx={540} cy={1060} r={120} fill="none" stroke="#FFFFFF" strokeWidth={56} />
    <g transform={`translate(0 ${n1(mez(-420, 0, k))})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{([[T, 92], ['#C9CEE4', 62]] as [string, number][]).map(([c, w]) => <path key={c} d="M430,640 Q400,440 540,430 Q690,440 660,640 L640,900 Q600,1000 520,960 Q450,900 440,800" stroke={c} strokeWidth={w} />)}{([[T, 70], ['#E2483D', 42]] as [string, number][]).map(([c, w]) => <path key={c} d={f > 5 ? 'M430,640 L440,800' : 'M430,640 L530,760'} stroke={c} strokeWidth={w} />)}<path d="M540,-600 V430" stroke={T} strokeWidth={44} /><path d="M540,-600 V430" stroke="#FFFFFF" strokeWidth={22} /></g>
    <Golpe x={540} y={860} f={f - 5} r={230} n={11} c="#FFE75A" /></g></Pintado>
); };
const Pulgar: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 2, 11), G = BOMB.piel; return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="x6" /><Humo f={f} x={30} y={1900} r={180} /><Cable a={[850, 420]} b={[980, 2100]} w={9} /><Heli f={f} x={800} y={330} e={0.6} g={-2} {...FOREST} piloto={CARGADOR} ayudante />
    <Llamas f={f} x0={-160} x1={1240} y={1980} h={420} n={6} s={4} baja={300} />
    <g transform={`translate(430 ${n1(mez(2300, 1080, k))}) rotate(${n1(mez(20, -6, k))})`}><Dib o={15} q={[{d: lin([60, 260], [170, 1300]), c: BOMB.camisa, w: 270}, {d: 'M-170,-60 Q-190,-120 -110,-130 H150 Q220,-120 224,-20 L230,190 Q220,300 100,306 H-90 Q-170,290 -176,200 Z', c: G}, {d: lin([60, -110], [20, -330]), c: G, w: 122}, ...[0, 1, 2, 3].map((j) => ({d: lin([-40, -56 + j * 92], [-176, -56 + j * 92]), c: G, w: 84}))]} />
      <path d="M-176,-10 H-20 M-176,82 H-20 M-176,174 H-20" stroke={T} strokeWidth={11} strokeLinecap="round" /><path d="M-60,440 L230,410" stroke={LIMA} strokeWidth={54} /></g>
    <Golpe x={450} y={720} f={f - 9} r={210} n={9} c="#FFE75A" /></Cam></Pintado>
); };
/** cuatro botas sobre el hormigón… y dejan de tocarlo */
const Despegan: React.FC<PropsPlano> = ({f}) => { const k = Math.pow(lim((f - 8) / 11), 1.5), y = 1190 - k * 430, t = f < 8 ? Math.sin(f * 2.4) * 3 : 0; return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="x7" /><Humo f={f} x={1000} y={1900} r={180} /><Llamas f={f} x0={-160} x1={1240} y={1960} h={520} n={5} s={4} baja={300} />
    <Dib o={14} q={[0, 1].map((i) => ({d: `M${-200 + i * 520},1230 h500 v900 h-500 Z`, c: i ? GRIS : tinte(GRIS, T, 0.1)}))} />
    <ellipse cx={400} cy={1236} rx={mez(330, 180, k)} ry={18} fill={T} opacity={0.35 * (1 - k * 0.7)} />
    {[[210, AZ2, '#5A3A4A'], [370, tinte(AZ2, T, 0.18), '#4A2F3D'], [590, BOMB.pantalon, '#4A3140'], [750, tinte(BOMB.pantalon, T, 0.25), '#3B2835']].map(([x, c, z], i) => { const X = x as number, b = y + t + (i % 2) * 16 * k; return <g key={i} transform={`translate(${X} ${n1(b)}) rotate(${n1(k * (i % 2 ? 9 : 16))})`}><Dib o={12} q={[{d: lin([20, -110], [50, -1500]), c: c as string, w: 124}, {d: 'M-50,-150 H88 V12 H-136 Q-146,-58 -78,-68 Q-52,-80 -50,-150 Z', c: z as string}, {d: 'M-142,0 H92 V34 H-142 Z', c: T}]} />{i > 1 && <path d="M-42,-230 L92,-230" stroke={LIMA} strokeWidth={34} />}</g>; })}
    {f > 8 && <Dib o={6} q={Array.from({length: 7}, (_, i) => ({d: circ(170 + i * 105, 1224 - (f - 8) * (3 + (i % 3) * 2), 11), c: GRIS}))} />}</Cam></Pintado>
); };
const Vuelan: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 30), x = mez(840, 1250, k), y = mez(560, 260, k); return (
  <Pintado><Cam x={mez(800, 1080, k)} y={mez(860, 660, k)} z={mez(1.02, 1.12, k)}><Brazo f={f} id="x8" cabina={1} fuego={560}><Par f={f} x={x} y={y} e={1.08} g={-10 + Math.sin(f * 0.2) * 6} hasta={[x + 170, y - 1500]} alegre={f > 10} /></Brazo></Cam></Pintado>
); };
const LosDos: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.003} r={Math.sin(f * 0.2) * 3}><rect x={-600} y={-600} width={2300} height={3200} fill="#7CCBF4" /><Nube x={150 - f * 9} y={360} e={1.2} /><Nube x={1120 - f * 13} y={1540} e={1.5} />
    <g stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.8}>{[260, 700, 1330, 1700].map((y, i) => <path key={y} d={`M${1300 - ((f * 90 + i * 400) % 1900)},${y} h220`} />)}</g>
    <Par f={f} x={560} y={470} e={2.25} alegre hasta={[620, -600]} /></Cam></Pintado>
);

// ------------------------------------------------------------------ 20 · los bajan en un cementerio. Vivos
const Lapida: React.FC<{x: number; y: number; e?: number; t?: 'arco' | 'cruz' | 'obelisco'; c?: string; g?: number}> = ({x, y, e = 1, t = 'arco', c = '#E3E1EF', g = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><Dib o={9 / Math.max(0.7, e)} q={t === 'cruz' ? [{d: 'M-24,0 V-150 H-78 V-196 H-24 V-262 H24 V-196 H78 V-150 H24 V0 Z', c}, {d: 'M-66,-26 H66 V8 H-66 Z', c: tinte(c, T, 0.12)}] : t === 'obelisco' ? [{d: 'M-44,0 L-30,-300 L0,-346 L30,-300 L44,0 Z', c}, {d: 'M-74,-40 H74 V8 H-74 Z', c: tinte(c, T, 0.12)}] : [{d: 'M-84,6 V-150 Q-80,-232 0,-234 Q80,-232 84,-150 V6 Z', c}]} />{t === 'arco' && <path d="M-44,-140 H44 M-34,-104 H34 M-44,-68 H26" stroke={tinte(c, T, 0.35)} strokeWidth={11} strokeLinecap="round" />}</g>
);
const Campo: React.FC<{f: number; id: string; y?: number; children?: React.ReactNode; lejos?: boolean}> = ({f, id, y = 1240, children, lejos}) => (
  <g><Cielo id={id} claro /><Nube x={260 + f * 0.5} y={300} e={0.8} /><Nube x={930 + f * 0.4} y={520} e={0.6} />
    {lejos && <g><Humo f={f} x={130} y={y - 120} r={62} alto={900} n={9} o={6} /><g transform={`translate(180 ${y - 20}) scale(0.24)`}><GruaLejos f={f} id={`${id}g`} x={150} y={0} arde={1} el={null} calor={0.4} /><Fabrica f={f} x0={-520} x1={760} y={-330} alto={500} fuego={330} chimenea={-330} /></g></g>}
    {[-120, 640, 860, 1090, 1330].map((x, i) => <Dib key={x} o={8} q={[{d: `M${x - 18},${y + 20} V${y - 150} h36 V${y + 20} Z`, c: '#A4683C'}, {d: circ(x - 62, y - 190, 78), c: '#4FAE63'}, {d: circ(x + 62, y - 184, 74), c: '#4FAE63'}, {d: circ(x, y - 270, 92), c: i % 2 ? '#66BE6E' : '#4FAE63'}]} />)}
    <path d={`M-600,${y + 20} Q200,${y - 40} 700,${y} T1900,${y + 6} V3000 H-600 Z`} fill="#8CCB6A" stroke={T} strokeWidth={9} /><g stroke="#6BB04C" strokeWidth={10} strokeLinecap="round">{Array.from({length: 20}, (_, i) => { const x = -260 + i * 92 + rnd(i) * 50, q = y + 80 + rnd(i + 5) * 560; return <path key={i} d={`M${n1(x)},${n1(q)} l-9,-26 M${n1(x + 13)},${n1(q)} l7,-30`} />; })}</g>
    {children}</g>
);
const Bajan: React.FC<PropsPlano> = ({f}) => { const y = mez(520, 800, tramo(f, 0, 46)), x = 610 + Math.sin(f * 0.14) * 16; return (
  <Pintado><Cam x={540} y={960} z={1.02}><Campo f={f} id="y1" y={1420} lejos><Heli f={f} x={650} y={y - 330} e={0.72} g={-3} {...FOREST} piloto={CARGADOR} ayudante /><Par f={f} x={x} y={y + 60} e={0.82} hasta={[650, y - 240]} alegre />
    {[[330, 1560, 0.7, 'arco'], [560, 1600, 0.75, 'cruz'], [820, 1580, 0.72, 'arco'], [1010, 1610, 0.8, 'obelisco']].map(([a, b, e, t], i) => <Lapida key={i} x={a as number} y={b as number} e={e as number} t={t as 'arco'} />)}</Campo></Cam></Pintado>
); };
const Tumbas: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 22), y = mez(420, 880, k); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.001}><Campo f={f} id="y2" y={1080}>
    <Lapida x={120} y={1250} e={0.9} t="cruz" /><Lapida x={900} y={1230} e={0.9} t="arco" g={4} /><Lapida x={560} y={1190} e={0.72} t="obelisco" />
    <ellipse cx={530} cy={1392} rx={mez(90, 230, k)} ry={26} fill={T} opacity={0.22} /><Par f={f} x={520} y={y} e={1.2} hasta={[540, -500]} patas alegre={f > 18} />
    <Lapida x={90} y={1620} e={1.7} t="arco" g={-4} /><Lapida x={960} y={1660} e={1.75} t="cruz" c="#CFCCE2" g={3} /></Campo></Cam></Pintado>
); };
/** vivo: apoyado en una lápida, muerto de risa */
const Vivos: React.FC<PropsPlano> = ({f}) => { const b = Math.abs(Math.sin(f * 0.34)) * 10; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.003}><Campo f={f} id="y3" y={960}><Lapida x={330} y={1420} e={3.1} t="arco" /><Lapida x={960} y={1180} e={1.2} t="cruz" />
    <Bombero f={f} x={850} y={940 + b * 0.5} e={1.72} gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-150, 30], [84, 150]]} /><Hombre f={f} x={400} y={1040 - b * 0.4} e={2.05} flip={-1} arnes gesto={{ojos: 'feliz', boca: 'sonrisa'}} giro={-8} manos={[[-96, 140], [100, 150]]} />
    <path d="M-600,1390 Q200,1340 700,1376 T1900,1370 V3000 H-600 Z" fill="#8CCB6A" stroke={T} strokeWidth={9} /></Campo></Cam></Pintado>
); };
/** el único plano de Topo y Chispa: asomados detrás de una lápida */
const c9 = {x: 540, y: 960, z: 1};
const Asoman: React.FC<PropsPlano> = ({f, voz}) => { const s = 1 - rebote(f, 0, 9), t = 1 - rebote(f, 5, 14); return (
  <><Pintado><Campo f={f} id="y4" y={1060}><Lapida x={70} y={1230} e={0.95} t="cruz" /><Lapida x={1000} y={1240} e={1} t="obelisco" /></Campo></Pintado>
    <Bicho q="chispa" id="y4-c" cam={c9} en={[790, 1300 + t * 420]} e={1.02} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [-0.5, 0.2]}]} />
    <Bicho q="topo" id="y4-t" cam={c9} en={[360, 1330 + s * 460]} e={1.3} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [0.5, 0.1]}]} />
    <Pintado><Lapida x={350} y={1700} e={2.5} t="arco" g={-2} /><Lapida x={800} y={1690} e={2.0} t="arco" c="#CFCCE2" g={3} /><path d="M-600,1640 Q200,1590 700,1626 T1900,1620 V3000 H-600 Z" fill="#8CCB6A" stroke={T} strokeWidth={9} /></Pintado></>
); };

// ------------------------------------------------------------------ 21-23 · tuvo tiempo de bajar… y se quedó
/** antes: el fuego era pequeño y la escalera estaba libre */
const Tiempo: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 12, 36), y0 = 700, y1 = mez(y0, 1720, k); return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="z1" claro /><Nube x={220} y={330} e={0.8} /><Humo f={f} x={930} y={1600} r={48} alto={620} n={7} o={7} c="#A9A3BE" />
    <GruaLejos f={f} id="z1g" x={560} y={1800} gesto={{ojos: 'susto', boca: 'o', mira: [6, 9]}} /><Fabrica f={f} x0={-60} x1={450} y={1560} alto={600} fuego={0} chimenea={90} /><Fabrica f={f} x0={680} x1={1160} y={1590} alto={600} fuego={0} s={6} /><Llamas f={f} x0={880} x1={980} y={1610} h={130} n={2} s={3} o={8} />
    <path d="M-100,1800 H1200 V2200 H-100 Z" fill="#8CCB6A" stroke={T} strokeWidth={9} />
    {k > 0.02 && <g fill="none" strokeLinecap="round" strokeLinejoin="round">{([[T, 62], ['#2FB765', 36]] as [string, number][]).map(([c, w]) => <path key={c} d={`M390,${y0} V${n1(y1)} M310,${n1(y1 - 84)} L390,${n1(y1)} L470,${n1(y1 - 84)}`} stroke={c} strokeWidth={w} />)}</g>}</Cam></Pintado>
); };
/** se sienta otra vez a los mandos */
const SeQueda: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 4, 13), h: P2 = [mez(560, 392, k), mez(1240, 930, k)]; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002}><Lleno c="#6B5C93" /><path d="M-300,-300 H1400 V500 Q540,330 -300,500 Z" fill="#BFE7FA" stroke={T} strokeWidth={14} /><Humo f={f} x={150} y={420} r={60} alto={520} n={6} c="#A9A3BE" /><Llamas f={f} x0={40} x1={270} y={440} h={150} n={2} s={3} />
    <path d="M-300,500 Q540,330 1400,500 V620 Q540,450 -300,620 Z" fill="#6B5C93" />
    <Dib o={12} q={[{d: 'M-200,1240 H760 L860,2200 H-200 Z', c: '#D4D0EA'}, {d: 'M80,1180 H640 V1290 H80 Z', c: '#3A3F5C'}]} />{[[200, 1420, '#2FB765'], [360, 1420, '#FFD23C'], [520, 1420, '#2FB765']].map(([x, y, c]) => <Dib key={x} o={9} q={[{d: circ(x as number, y as number, 44), c: c as string}]} />)}
    <Dib o={11} q={[{d: lin([360, 1200], [360, 960]), c: '#8C93B4', w: 38}, {d: circ(360, 900, 76), c: '#E2483D'}]} />
    <Hombre f={f} x={800} y={990} e={1.95} gesto={{ojos: f < 8 ? 'susto' : 'calma', boca: 'floja', mira: [-8, f < 8 ? -9 : 0]}} sinBrazo={0} manos={[[0, 0], [70, 150]]} giro={-3} />
    <Dib o={11} q={[{d: lin([696, 1050], [570, 1170], [h[0] + 40, h[1] + 10]), c: EL.piel, w: 68}, {d: lin([696, 1050], [592, 1152]), c: tinte(AZ, T, 0.12), w: 94}]} /><Mano x={h[0]} y={h[1] - 14} g={200} piel={EL.piel} e={2.1} /></Cam></Pintado>
); };
/** lo que él pensaba: la grúa ayudando a apagar el fuego. Va en un bocadillo, porque no llegó a pasar */
const Ayuda: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 16, 30), x = 330, agua = f > 18, e = rebote(f, 0, 9); return (
  <Pintado><Lleno c="#6B5C93" />
    <Dib o={14} q={[{d: circ(770, 1545, 40), c: '#FFFFFF'}, {d: circ(800, 1625, 24), c: '#FFFFFF'}]} />
    <g transform={`translate(540 800) scale(${(0.6 + 0.4 * e).toFixed(3)}) translate(-540 -800)`}>
      <Dib o={16} q={[[250, 330, 230], [560, 250, 250], [850, 350, 220], [930, 640, 190], [900, 960, 220], [840, 1230, 210], [520, 1330, 230], [230, 1230, 220], [130, 940, 200], [120, 620, 190], [540, 800, 480]].map(([a, b, r]) => ({d: circ(a, b, r), c: '#FFFFFF'}))} />
      <defs><clipPath id="z3c"><rect x={110} y={250} width={860} height={1090} rx={190} /></clipPath></defs>
      <g clipPath="url(#z3c)"><Cam x={540} y={960} z={1}><rect x={0} y={0} width={1080} height={1920} fill="#D5F1FE" />
        <g transform="translate(720 1240) scale(0.5)"><GruaLejos f={f} id="z3g" x={0} y={0} gesto={{ojos: 'firme', boca: 'sonrisa', mira: [-6, 8]}} gancho={<g />} /></g>
        <path d="M0,1238 H1080 V1500 H0 Z" fill="#8CCB6A" stroke={T} strokeWidth={8} /><Cable a={[409, 634]} b={[x + 79, 740]} w={7} /><g transform={`translate(${x + 79} 740) rotate(${n1(-46 * k)})`}><Dib o={8} q={[{d: 'M-84,40 H84 L62,170 H-62 Z', c: AMAR}, {d: lin([-72, 44], [0, 0], [72, 44]), c: '#3A3F5C', w: 9}]} /></g>
        <Fabrica f={f} x0={40} x1={600} y={1090} alto={400} fuego={mez(230, 0, tramo(f, 26, 70))} e={0.8} s={2} />
        {agua && <Dib o={7} q={[{d: `M${x + 34},806 Q${x - 40},840 ${x - 74 + Math.sin(f) * 6},${n1(mez(880, 1092, tramo(f, 18, 28)))} H${x + 70 + Math.sin(f * 1.3) * 6} Q${x + 60},896 ${x + 70},856 Z`, c: '#5AB8F0'}]} />}
        {f > 28 && <Dib o={6} q={Array.from({length: 7}, (_, i) => { const t = (f + i * 5) % 14; return {d: circ(x + 10 + (i - 3) * (18 + t * 5), 1070 - t * 13 + t * t * 0.9, 13), c: '#8FD6FA'}; })} />}</Cam></g>
      <rect x={110} y={250} width={860} height={1090} rx={190} fill="none" stroke={T} strokeWidth={13} /></g>
    <Hombre f={f} x={900} y={1960} e={1.75} gesto={{ojos: 'calma', boca: 'leve', mira: [-6, -7]}} giro={-5} manos={[[-84, 150], [84, 150]]} /></Pintado>
); };

export const PLANOS_GRUA2: Record<string, React.FC<PropsPlano>> = {gru_llega1: Llega1, gru_piloto: Piloto, gru_seva: SeVa, gru_solo: Solo, gru_hora: Hora, gru_despierta: Despierta, gru_llega2: Llega2, gru_trae: Trae, gru_cuelga: Cuelga, gru_traga: Traga, gru_vertigo: Vertigo, gru_gira: Gira, gru_choca: Choca, gru_nollega: NoLlega, gru_agarra: SeAgarra, gru_juntos: Juntos, gru_clic: Clic, gru_pulgar: Pulgar, gru_despegan: Despegan, gru_vuelan: Vuelan, gru_losdos: LosDos, gru_bajan: Bajan, gru_tumbas: Tumbas, gru_vivos: Vivos, gru_asoman: Asoman, gru_tiempo: Tiempo, gru_sequeda: SeQueda, gru_ayuda: Ayuda};
