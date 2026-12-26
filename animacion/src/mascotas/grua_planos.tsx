// Short 31: planos de la primera mitad (hasta que se acaba la grúa) y los dos que se repiten: el fotograma 0 y el final.
// El decorado y los personajes están en `grua_set.tsx`. Él huye siempre hacia la derecha: cabina a la izquierda, punta a la derecha.
import React from 'react';
import {ACERO, AZ, AZ2, BY, Brazo, Cabina, Chispas, Cielo, EL, ELR, FIN, Fabrica, GRIS, GruaLejos, Hombre, Humo, Llamas, MarFuego, TOP, Viga, alRojo} from './grua_set';
import {PLANOS_GRUA2} from './grua_planos2';
import {Persona} from './hielo_set';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Abierta, Cam, Dib, P2, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, tinte, tramo} from './pintura';

const Lleno: React.FC<{c: string}> = ({c}) => <rect x={-300} y={-300} width={1700} height={2600} fill={c} />;
const tiembla = (f: number, a = 3): P2 => [Math.sin(f * 1.9) * a, Math.cos(f * 2.3) * a];
const Vapor: React.FC<{x: number; y: number; f: number; n?: number; e?: number; c?: string}> = ({x, y, f, n = 5, e = 1, c = '#FFFFFF'}) => <Dib o={6} q={Array.from({length: n}, (_, i) => { const u = (i / n + f * 0.03) % 1; return {d: circ(x + Math.sin(i * 2.3 + u * 3) * 34 * e, y - u * 190 * e, (12 + 26 * Math.sin(u * Math.PI)) * e), c}; })} />;

// ------------------------------------------------------------------ 1 · el gancho (y el final)
type G = NonNullable<React.ComponentProps<typeof Hombre>['gesto']>;
/** él, asomado a la cabina, y debajo todo ardiendo. `sin` fuego = el flashback */
export const Asomado: React.FC<{f: number; id: string; gesto: G; manos?: [P2, P2]; y?: number; giro?: number; alto?: boolean}> = ({f, id, gesto, alto, manos = [[-96, 58], [96, 58]], y = 0, giro = 0}) => (
  <g>
    <Cielo id={id} /><Humo f={f} x={60} y={1960} r={150} alto={2300} dir={-40} /><Humo f={f + 77} x={1010} y={1980} r={165} alto={2300} dir={50} />
    <Llamas f={f + 9} x0={-160} x1={1240} y={1830} h={760} n={5} s={4} baja={500} />
    <Dib o={7} q={[{d: lin([540, 330], [540, -200]), c: ACERO, w: 34}, {d: lin([-300, 1000], [540, -60], [1400, 1000]), c: '#3A3F5C', w: 6}]} />
    <Viga id={`${id}-t`} a={[540, 1240]} b={[540, 1990]} w={300} w2={130} n={8} g={28} o={9} calor={[[ACERO, 0], [ACERO, 0.18], ['#FF9B7A', 0.45], ['#FF5A2E', 0.8]]} />
    <Llamas f={f} x0={-60} x1={1140} y={1960} h={360} n={6} s={11} baja={200} />
    {alto && <g><Llamas f={f} x0={-300} x1={1380} y={1190} h={760} n={8} s={3} baja={620} /><Viga a={[540, 1240]} b={[540, 1990]} w={300} w2={200} n={6} g={28} o={9} c="#FF9B7A" /><Llamas f={f + 9} x0={-330} x1={1410} y={1640} h={430} n={8} s={12} baja={600} /></g>}
    <Viga a={[-200, 1212]} b={[1280, 1212]} w={132} n={9} g={24} o={9} /><Dib o={9} q={[{d: 'M-200,1112 H1280 V1146 H-200 Z', c: '#DAD7EC'}]} />
    <Cabina f={f} x={540} y={1112} e={1.78} dentro={<Hombre f={f} x={0} y={-222 + y} e={1.12} gesto={gesto} giro={giro} manos={manos} />} delante={<Agarra f={f} />} />
    <Chispas f={f} n={26} />
  </g>
);
/** sus dos manos agarradas al borde de la ventana (en coordenadas de `Cabina`) */
const Agarra: React.FC<{f: number}> = ({f}) => <g>{[-104, 104].map((x, i) => <Dib key={x} o={6} q={[0, 1, 2, 3].map((j) => ({d: lin([x - 27 + j * 18, -178], [x - 27 + j * 18, -146 + (i ? j : 3 - j) * 1.5 + Math.sin(f * 1.3) * 0.8]), c: EL.piel, w: 16}))} />)}</g>;
const F0: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 2.5); return <Pintado><Cam x={540 + tx} y={920 + ty + f * 0.9} z={1.03 + f * 0.003}><Asomado f={f} id="u0" gesto={{ojos: 'susto', boca: f > 3 ? 'grito' : 'o', mira: [-3, 10]}} giro={-5} /></Cam></Pintado>; };
/** el mismo sitio, al final: ya no tiene cara de susto. Está ahí porque quiere */
const Final: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, dur - 9, dur - 1); return <Pintado><Cam x={540} y={920} z={1.03}><Asomado f={f} id="u0b" gesto={k > 0.5 ? {ojos: 'susto', boca: 'o', mira: [-3, 10]} : {ojos: 'calma', boca: 'floja', mira: [-2, 5]}} giro={-5} /></Cam></Pintado>; };
const Portada: React.FC<PropsPlano> = () => <Pintado><Cam x={540} y={396} z={0.8}><Asomado f={6} alto id="u0p" gesto={{ojos: 'susto', boca: 'grito', mira: [-3, 10]}} giro={-5} /></Cam></Pintado>;

// ------------------------------------------------------------------ 2 · «No puede. Debajo arde todo.»
/** la escalera de la torre: las llamas se la comen y él retira el pie */
const Escalera: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 18), y = mez(1900, 1080, k), p = -150 * rebote(f, 12, 20); return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="u1" /><Humo f={f} x={90} y={1900} r={150} /><Humo f={f + 60} x={1000} y={1900} r={150} />
    <Viga id="u1v" a={[540, 2300]} b={[540, -260]} w={560} n={5} g={40} o={11} calor={[['#FF5A2E', 0], ['#FF5A2E', 0.25], ['#FF9B7A', 0.42], [ACERO, 0.55]]} />
    <Dib o={9} q={[{d: lin([430, -100], [430, 2200]), c: '#FFD23C', w: 26}, {d: lin([650, -100], [650, 2200]), c: '#FFD23C', w: 26}, ...Array.from({length: 15}, (_, i) => ({d: lin([430, 40 + i * 150], [650, 40 + i * 150]), c: '#FFD23C', w: 24}))]} />
    {[[610, 610], [466, 760]].map(([x, b], i) => { const q = b + (i ? p : p * 0.5); return <Dib key={i} o={9} q={[{d: lin([x + (i ? -10 : 14), -200], [x + (i ? -46 : 40), mez(120, q - 240, 0.5)], [x, q - 40]), c: i ? AZ2 : tinte(AZ2, T, 0.22), w: 118}, {d: `M${x - 64},${n1(q - 70)} H${x + 60} Q${x + 66},${n1(q - 20)} ${x + 84},${n1(q + 10)} Q${x + 92},${n1(q + 62)} ${x + 40},${n1(q + 66)} H${x - 44} Q${x - 96},${n1(q + 62)} ${x - 88},${n1(q + 10)} Q${x - 70},${n1(q - 20)} ${x - 64},${n1(q - 70)} Z`, c: '#6B4250'}, {d: `M${x - 92},${n1(q + 48)} H${x + 88} V${n1(q + 80)} H${x - 92} Z`, c: '#2B2338'}]} />; })}
    <Llamas f={f} x0={-80} x1={1160} y={y + 520} h={640} n={5} s={2} baja={1400} o={11} /><Chispas f={f} n={24} s={4} /></Cam></Pintado>
); };
/** la grúa entera, él arriba y la fábrica ardiendo. Cota de 67 metros */
const Entera: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 6, 22); return (
  <Pintado><Cam x={540} y={960} z={mez(1.06, 1, tramo(f, 0, 30))}><Cielo id="u2" /><Humo f={f} x={80} y={1500} r={150} alto={1800} n={8} /><Humo f={f + 80} x={860} y={1500} r={170} alto={1800} n={8} />
    <GruaLejos f={f} id="u2g" x={610} y={1800} calor={0.34} />
    <Fabrica f={f} x0={-60} x1={480} y={1560} alto={600} fuego={360} s={2} chimenea={90} /><Fabrica f={f + 5} x0={690} x1={1160} y={1590} alto={600} fuego={330} s={6} />
    <Llamas f={f} x0={440} x1={740} y={1850} h={330} n={3} s={9} baja={300} />
    <g opacity={lim(k * 3)}><path d={`M250,${n1(mez(560, 1790, k))} V560 M206,560 H294 M206,${n1(mez(560, 1790, k))} H294`} stroke={T} strokeWidth={26} strokeLinecap="round" fill="none" /><path d={`M250,${n1(mez(560, 1790, k))} V560 M206,560 H294 M206,${n1(mez(560, 1790, k))} H294`} stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" />
      <g transform={`translate(262 1010) scale(${rebote(f, 10, 20).toFixed(3)}) rotate(-4)`}><Texto x={0} y={0} t="67" size={250} c="#FFD23C" borde={36} /><Texto x={0} y={110} t="METROS" size={104} c="#FFFFFF" borde={26} /></g></g>
    <Chispas f={f} n={22} s={7} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3-4 · la bomba: el fuego toca la base; si cede, se cae con él
const Base: React.FC<PropsPlano> = ({f, dur}) => { const k = mez(0.12, 0.8, tramo(f, 8, dur - 4)); return (
  <Pintado><Cam x={540} y={1010 - f * 0.8} z={1.02 + f * 0.0028}><Cielo id="u3" /><Humo f={f} x={40} y={1500} r={170} /><Humo f={f + 50} x={1050} y={1500} r={170} />
    <Fabrica f={f} x0={-300} x1={250} y={1080} alto={1300} fuego={420} s={3} e={1.6} /><Fabrica f={f} x0={840} x1={1400} y={1140} alto={1300} fuego={400} s={8} e={1.6} />
    <Viga id="u3v" a={[540, 1660]} b={[540, -300]} w={360} n={6} g={36} o={11} calor={alRojo(k)} />
    <Dib o={10} q={[{d: 'M280,1640 H800 V1760 H280 Z', c: GRIS}]} />
    <Llamas f={f} x0={180} x1={900} y={1780} h={mez(420, 860, tramo(f, 0, dur * 0.7))} n={4} s={5} baja={700} o={11} /><Chispas f={f} n={26} s={2} /></Cam></Pintado>
); };
/** un nudo de la torre, al rojo: los tornillos tiemblan */
const Tornillos: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 5 + f * 0.12), r = '#FF5A2E', a = tinte('#FF9B7A', '#FF5A2E', tramo(f, 0, 26)); return (
  <Pintado><Lleno c="#FF9B4C" /><Llamas f={f} x0={-140} x1={1220} y={2000} h={1500} n={3} s={6} o={13} /><g transform={`translate(${n1(tx)} ${n1(ty)})`}>
    <Dib o={14} q={[{d: lin([540, -200], [540, 2200]), c: a, w: 210}, {d: lin([540, 960], [1300, 300]), c: a, w: 150}, {d: lin([540, 960], [1300, 1620]), c: a, w: 150}, {d: lin([540, 960], [-200, 960]), c: a, w: 150}]} />
    <Dib o={14} q={[{d: 'M330,640 H700 L860,800 V1120 L700,1280 H330 L250,1180 V740 Z', c: r}]} />
    {[[420, 780], [660, 800], [420, 1140], [660, 1120]].map(([x, y], i) => { const v = i === 1 ? 26 * tramo(f, 14, 24) : 0; return <g key={i} transform={`translate(${n1(x + v + Math.sin(f * 2.1 + i) * 4)} ${n1(y - v)}) rotate(${n1(f * (i === 1 ? 6 : 0.6))})`}><Dib o={10} q={[{d: 'M-56,0 L-28,-50 H28 L56,0 L28,50 H-28 Z', c: '#FFD84A'}]} /><circle r={22} fill="none" stroke={T} strokeWidth={8} /></g>; })}
    <path d={`M${n1(570)},900 l40,60 l-34,40 l${n1(30 + 30 * tramo(f, 10, 24))},${n1(50 + 60 * tramo(f, 10, 24))}`} stroke={T} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></Pintado>
); };
/** lo que pasaría: una copia transparente de la grúa que cae, con él dentro */
const Caeria: React.FC<PropsPlano> = ({f}) => { const g = 52 * Math.pow(lim((f - 2) / 26), 1.7), [tx, ty] = tiembla(f, 2.5), P = [330, 1830], a = (g * Math.PI) / 180, R = 1010; const q = (w: number): P2 => [P[0] + Math.sin(w) * R, P[1] - Math.cos(w) * R], [ex, ey] = q(a - 0.02), [bx, by] = q(0.17); return (
  <Pintado><Cam x={690} y={930} z={0.74}><Cielo id="u4" /><Humo f={f} x={-60} y={1500} r={150} n={7} />
    <GruaLejos f={f} id="u4g" x={P[0] + tx} y={P[1] + ty} calor={0.5} />
    <g opacity={0.62}><GruaLejos f={f} id="u4h" x={P[0]} y={P[1]} giro={g} calor={0.5} gancho={<g />} /></g>
    {g > 14 && <g fill="none" strokeLinecap="round" strokeLinejoin="round">{([[T, 54], ['#E2483D', 28]] as [string, number][]).map(([c, w]) => <path key={c} d={`M${n1(bx)},${n1(by)} A${R},${R} 0 0 1 ${n1(ex)},${n1(ey)} M${n1(ex - 100 * Math.cos(a - 0.6))},${n1(ey - 100 * Math.sin(a - 0.6))} L${n1(ex)},${n1(ey)} L${n1(ex - 100 * Math.cos(a + 0.75))},${n1(ey - 100 * Math.sin(a + 0.75))}`} stroke={c} strokeWidth={w} />)}</g>}
    <Fabrica f={f} x0={-520} x1={160} y={1610} alto={600} fuego={330} s={2} /><Fabrica f={f + 5} x0={500} x1={1900} y={1640} alto={600} fuego={300} s={6} /><Llamas f={f} x0={130} x1={530} y={1890} h={400} n={3} s={9} baja={300} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 5 · «Aguanta… aguanta…» (Topo, en off, sobre él)
const Aguanta: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 4); return (
  <Pintado><Lleno c="#443A62" />
    <g transform={`translate(${n1(tx)} ${n1(ty)})`}><Hombre f={f} x={540} y={1040} e={3.3 + f * 0.004} gesto={{ojos: f % 34 > 25 ? 'cerrados' : 'susto', boca: 'dientes', mira: [-3, 11], suda: true}} giro={-4} manos={[[-96, 60], [96, 60]]} />
      <Dib o={14} q={[{d: 'M-200,1262 H1300 V1370 H-200 Z', c: GRIS}, {d: 'M-200,1370 H1300 V2200 H-200 Z', c: '#FFFFFF'}]} />
      {[250, 830].map((x, i) => <Dib key={x} o={12} q={[0, 1, 2, 3].map((j) => ({d: lin([x - 78 + j * 52, 1236], [x - 78 + j * 52, 1300 + (i ? j : 3 - j) * 3]), c: EL.piel, w: 50}))} />)}
      <path d="M-200,1610 H1300" stroke="#E2483D" strokeWidth={110} /></g><Llamas f={f} x0={-120} x1={1200} y={2010} h={520} n={4} s={3} o={13} /><Chispas f={f} n={20} s={6} /></Pintado>
); };

// ------------------------------------------------------------------ 6 · la cabina quema, sale… y arde
/** toca el mando y aparta la mano: quema */
const Quema: React.FC<PropsPlano> = ({f}) => { const a = 17, k = rebote(f, a, a + 5), h: P2 = [mez(440, 610, k), mez(985, 860, k)]; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002}><Lleno c="#6B5C93" /><path d="M-300,-300 H1400 V500 Q540,330 -300,500 Z" fill="#FFC768" stroke={T} strokeWidth={14} />
    <Llamas f={f} x0={-200} x1={1300} y={470} h={330} n={5} s={3} baja={30} />
    <Dib o={12} q={[{d: 'M-200,1240 H760 L860,2200 H-200 Z', c: '#D4D0EA'}, {d: 'M80,1180 H640 V1290 H80 Z', c: '#3A3F5C'}]} />
    {[[200, 1420, '#FF5A2E'], [360, 1420, '#FFD23C'], [520, 1420, '#FF5A2E']].map(([x, y, c]) => <Dib key={x} o={9} q={[{d: circ(x as number, y as number, 44), c: c as string}]} />)}
    <Dib o={11} q={[{d: lin([360, 1200], [360, 960]), c: '#8C93B4', w: 38}, {d: circ(360, 900, 76), c: tinte('#FF9B7A', '#FF4A2E', tramo(f, 0, 12))}]} />
    <Hombre f={f} x={860} y={960} e={1.7} gesto={{ojos: f > a ? 'fuerza' : 'susto', boca: f > a ? 'grito' : 'o', mira: [-8, 6]}} sinBrazo={0} manos={[[0, 0], [70, 150]]} giro={f > a ? 8 : -4} />
    <Dib o={11} q={[{d: lin([770, 1010], [f > a ? 800 : 640, f > a ? 1130 : 1080], [h[0] + 30, h[1] - 60]), c: EL.piel, w: 60}, {d: lin([770, 1010], [f > a ? 797 : 690, f > a ? 1110 : 1058]), c: tinte(AZ, T, 0.12), w: 84}]} />
    <g transform={`translate(${n1(h[0])} ${n1(h[1] - 70)}) scale(1.9)`}><Abierta x={0} y={0} g={f > a ? -110 : 150} piel={f > a ? '#FF8A6B' : EL.piel} /></g>
    {f > a && <Vapor x={360} y={800} f={f} e={1.5} />}<Golpe x={400} y={900} f={f - a} r={110} n={8} c="#FFE75A" /></Cam></Pintado>
); };
const paso = (f: number, v = 0.055) => f * v;
/** fuera: del suelo de la cabina al brazo */
const Sale: React.FC<PropsPlano> = ({f}) => { const x = mez(-880, -560, tramo(f, 0, 24)); return (
  <Pintado><Cam x={-690} y={930} z={1.16 + f * 0.002}><Brazo f={f} id="u5" cabina={0}>
    <Dib o={8} q={[{d: `M-800,${BY - 520} L-690,${BY - 480} V${BY - 14} L-800,${BY} Z`, c: '#FFFFFF'}, {d: `M-782,${BY - 440} L-708,${BY - 416} V${BY - 220} L-782,${BY - 210} Z`, c: '#D8F5FF'}]} />
    <Persona f={f} x={x} y={BY} flip={-1} ropa={ELR} anda={paso(f, 0.045)} inc={0.35} tocado={<g />} gesto={{ojos: 'susto', boca: 'dientes', mira: [-7, 6]}} /></Brazo></Cam></Pintado>
); };
/** la cabina revienta en llamas a su espalda */
const Arde: React.FC<PropsPlano> = ({f}) => { const G = 11, k = lim(rebote(f, G, G + 6)), [tx, ty] = temblor(f - G, 34); return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Cam x={-770 + f * 2.2} y={900} z={1.0}><Brazo f={f} id="u6" cabina={k}>
    {f > G && <Humo f={f} x={-1040} y={BY - 700} r={120} alto={900} n={6} />}
    <Golpe x={-1040} y={BY - 300} f={f - G} r={330} n={12} c="#FFE75A" />
    <Persona f={f} x={-560 + f * 7} y={BY} flip={-1} ropa={ELR} anda={paso(f, 0.06)} inc={-0.3} tocado={<g />} gesto={{ojos: f > G ? 'fuerza' : 'susto', boca: f > G ? 'grito' : 'dientes', mira: [-7, 6]}} /></Brazo></Cam></g></Pintado>
); };

// ------------------------------------------------------------------ 7 · corre; el metal le derrite los zapatos
const Corre: React.FC<PropsPlano> = ({f}) => { const x = -480 + f * 13; return (
  <Pintado><Cam x={x + 30} y={960} z={1.06}><Brazo f={f} id="u7" cabina={1} fuego={680}><Persona f={f} x={x} y={BY} flip={-1} ropa={ELR} anda={paso(f, 0.066)} inc={-0.45} tocado={<g />} gesto={{ojos: 'susto', boca: 'dientes', mira: [-8, 4]}} />
    <Llamas f={f} x0={x - 900} x1={x - 330} y={BY + 10} h={mez(260, 380, tramo(f, 0, 40))} n={3} s={4} /></Brazo></Cam></Pintado>
); };
/** las botas, enormes, sobre la chapa al rojo: la suela se estira como chicle */
const Zapatos: React.FC<PropsPlano> = ({f}) => {
  const ciclo = (u0: number) => { const u = ((u0 % 1) + 1) % 1; return u < 0.5 ? 0 : Math.sin((u - 0.5) * 2 * Math.PI); };
  const bota = (x: number, k: number, o: boolean, i: number) => { const y = 1230 - k * 250; return (
    <g key={i}>{k > 0.02 && [-150, -60, 40, 120].map((q, j) => <path key={q} d={`M${x + q},${n1(y + 6)} Q${n1(x + q + 16)},${n1((y + 1236) / 2)} ${x + q + (j % 2 ? 10 : -10)},1236`} stroke={T} strokeWidth={n1(40 - k * 26) as unknown as number} fill="none" strokeLinecap="round" />)}
      <ellipse cx={x - 10} cy={1240} rx={n1(230 - k * 30) as unknown as number} ry={26} fill={T} />
      <g transform={`translate(${x} ${n1(y)}) rotate(${n1(k * 13)})`}><Dib o={13} q={[{d: lin([70, -170], [130, -560], [150, -1100]), c: o ? tinte(AZ2, T, 0.25) : AZ2, w: 230}, {d: 'M-40,-220 H190 V-30 H-230 Q-250,-120 -130,-134 Q-60,-150 -40,-220 Z', c: o ? '#3B2835' : '#5A3A4A'}, {d: 'M-244,-44 H196 V4 Q80,26 -20,8 T-244,0 Z', c: T}]} /><path d="M-60,-160 l60,26 M-86,-132 l60,28" stroke="#E9D8C6" strokeWidth={13} strokeLinecap="round" /></g>
      <Vapor x={x - 40} y={1190} f={f + i * 7} e={1.4} c="#6B6482" /></g>); };
  return (
    <Pintado><Cam x={540} y={1000} z={1.02}><g transform="translate(1080 0) scale(-1 1)"><Cielo id="u8" /><Llamas f={f} x0={-200} x1={1300} y={1200} h={560} n={5} s={2} />
      {bota(800, ciclo(f / 26 + 0.5), true, 1)}
      <Dib o={12} q={[{d: 'M-300,1250 H1400 V1330 H-300 Z', c: '#FF6A3E'}]} /><g stroke="#FFD84A" strokeWidth={16} strokeLinecap="round">{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-60 + i * 150 - ((f * 5) % 150)},1290 h70`} />)}</g>
      <Viga a={[-300, 1450]} b={[1400, 1450]} w={210} n={6} g={42} o={12} c="#FF9B7A" /><Llamas f={f} x0={-300} x1={1400} y={2080} h={620} n={5} s={9} baja={200} />
      <g transform="translate(0 26)">{bota(400, ciclo(f / 26), false, 0)}</g><Chispas f={f} n={16} s={3} /></g></Cam></Pintado>
  ); };

// ------------------------------------------------------------------ 8 · llega al final. Ya no queda más grúa
const Llega: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 15), x = mez(330, 752, k), b = f > 14 ? Math.sin((f - 14) * 0.7) * 0.16 * (1 - tramo(f, 14, 40)) : 0; return (
  <Pintado><Cam x={mez(520, 700, k)} y={940} z={1.12}><Brazo f={f} id="u9" cabina={1} fuego={520}>
    <Persona f={f} x={x} y={TOP} flip={-1} ropa={ELR} anda={f < 14 ? paso(f, 0.06) : undefined} inc={f < 14 ? -0.4 : 0.02 + b} tocado={<g />} gesto={{ojos: 'susto', boca: f > 14 ? 'grito' : 'dientes', mira: [-6, 11]}} manos={f < 14 ? undefined : [[x + 150, TOP - 420 + b * 300], [x - 160, TOP - 400 - b * 300]]} />
    <Dib o={7} q={Array.from({length: 5}, (_, i) => { const t = Math.max(0, f - 13 - i * 2), q = [0.7, 0.1, 1, 0.4, 0.85][i]; return {d: circ(FIN + 14 + t * (2 + q * 9), TOP + 8 - t * 9 * (1 - q) + 0.95 * t * t, f > 13 + i * 2 ? 8 + q * 9 : 0.1), c: GRIS}; })} /></Brazo></Cam></Pintado>
); };
/** desde arriba: la punta, él encima, y fuego por todas partes */
const Cenital: React.FC<PropsPlano> = ({f, dur}) => { const z = mez(1.5, 0.92, tramo(f, 0, dur)); return (
  <Pintado><Cam x={540} y={960} z={z} r={-4 + f * 0.1}><MarFuego f={f} />
    <Viga a={[540, 1190]} b={[540, 2900]} w={280} n={8} g={34} o={11} /><Dib o={9} q={[{d: lin([540, 1190], [540, 2900]), c: '#DAD7EC', w: 120}]} />
    <Dib o={12} q={[0, 1, 2].map((i) => ({d: `M330,${640 + i * 196} h420 v184 h-420 Z`, c: i === 1 ? GRIS : tinte(GRIS, T, 0.1)}))} />
    <Hombre f={f} x={540} y={790} e={1.28} piernas quietas gesto={{ojos: 'susto', boca: 'o', mira: [Math.sin(f * 0.25) * 9, -2]}} abiertas manos={[[-142, 30], [142, 40]]} /><Chispas f={f} n={18} s={5} /></Cam></Pintado>
); };

export const PLANOS_GRUA: Record<string, React.FC<PropsPlano>> = {...PLANOS_GRUA2, gru_f0: F0, gru_final: Final, gru_portada: Portada, gru_escalera: Escalera, gru_entera: Entera, gru_base: Base, gru_tornillos: Tornillos, gru_caeria: Caeria, gru_aguanta: Aguanta, gru_quema: Quema, gru_sale: Sale, gru_arde: Arde, gru_corre: Corre, gru_zapatos: Zapatos, gru_llega: Llega, gru_cenital: Cenital};
