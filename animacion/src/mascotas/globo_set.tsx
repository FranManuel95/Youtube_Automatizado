// Short 32: el globo cosido en casa (Alemania Oriental, 16-sep-1979). De noche siempre. El decorado que se repite: el globo de retales con
// su plataforma (sin paredes, con una cuerda de tender alrededor) y, debajo, la frontera. Peter es lo único amarillo de todo el vídeo:
// por eso ni la tela ni la llama llevan ese amarillo. Personas genéricas.
import React from 'react';
import {Ropa} from './hielo_set';
import {Medio, PropsCuerpo, Quien} from './niagara_set';
import {Texto} from './piloto_escenas';
import {Dib, P2, T, circ, lin} from './piloto_planos';
import {lim, mez, n1, rnd, tinte} from './pintura';
import {NubeN} from './salto_set';

export const AMA = '#FFD23C', HIERRO = '#A9B3D2', HIERRO2 = '#6E7AA6', CUERDA = '#F4EBD6';
export const RETAL = ['#E2483D', '#2FB6A8', '#F2A0C4', '#F4EBD6', '#8E63D6', '#5DB374', '#FF8A5B', '#4B8BE0'];
const q = (camisa: string, piel: string, pelo: string, estilo: Quien['estilo'], h: number, w: number, cab = 1, pantalon = '#39415F'): Quien => ({camisa, pantalon, piel, pelo, estilo, cab, h, w, largo: true, manga: true});
export const PETER = q(AMA, '#F2BE96', '#5A3324', 'corto', 156, 68), AMIGO = q('#2FB6A8', '#F6CBA4', '#D98A3A', 'corto', 156, 66);
export const MAMA1 = q('#E8579A', '#F2BE96', '#7A3F22', 'melena', 146, 60), MAMA2 = q('#EE5A45', '#F6CBA4', '#E9B458', 'melena', 146, 60);
export const H15 = q('#F4EBD6', '#F2BE96', '#5A3324', 'corto', 140, 58), H11 = q('#9A7BEA', '#F2BE96', '#7A3F22', 'corto', 116, 54, 1.1), H5 = q('#FF8A5B', '#F6CBA4', '#D98A3A', 'corto', 100, 50, 1.16), H2 = q('#FFFFFF', '#F6CBA4', '#E9B458', 'rizo', 84, 48, 1.2, '#FFFFFF');
const aRopa = (k: Quien): Ropa => ({abrigo: k.camisa, pantalon: k.pantalon, gorro: k.camisa, piel: k.piel, pelo: k.pelo, estilo: k.estilo});
export const PETER_R = aRopa(PETER), AMIGO_R = aRopa(AMIGO), MAMA1_R = aRopa(MAMA1), H15_R = aRopa(H15), H11_R = aRopa(H11);
type SinQ = Omit<PropsCuerpo, 'q'>;
export const Peter: React.FC<SinQ> = (p) => <Medio {...p} q={PETER} />;
export const Amigo: React.FC<SinQ> = (p) => <Medio {...p} q={AMIGO} />;

// ------------------------------------------------------------------ cielo
/** cielo de noche con margen de sobra para mover la cámara */
export const Cielo: React.FC<{id: string; f?: number; luna?: P2 | null; r?: number; nubes?: [number, number, number][]; vel?: number; a?: string; b?: string; y1?: number}> = ({id, f = 0, luna = null, r = 96, nubes = [], vel = 5, a = '#2438A6', b = '#8C9AF2', y1 = 1900}) => (
  <g><defs><linearGradient id={`${id}-n`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={y1}><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect x={-3000} y={-3000} width={7200} height={8400} fill={`url(#${id}-n)`} />
    {Array.from({length: 46}, (_, i) => <circle key={i} cx={n1(-700 + rnd(i + 3) * 2500)} cy={n1(-500 + rnd(i * 5 + 2) * 1700)} r={n1(4 + rnd(i) * 4)} fill="#E9ECFF" />)}
    {luna && <g><circle cx={luna[0]} cy={luna[1]} r={r * 1.5} fill="#FFF9E6" opacity={0.16} /><Dib q={[{d: circ(luna[0], luna[1], r), c: '#FFF9E6'}]} /><circle cx={luna[0] - r * 0.3} cy={luna[1] - r * 0.2} r={r * 0.2} fill="#E3DDC8" /><circle cx={luna[0] + r * 0.34} cy={luna[1] + r * 0.32} r={r * 0.14} fill="#E3DDC8" /></g>}
    {nubes.map(([x, y, e], i) => <NubeN key={i} x={((x + 400 + f * vel * e) % 2000) - 410} y={y} e={e} />)}</g>
);
/** rayas de aire que suben: caen */
export const Caida: React.FC<{f: number; xs?: number[]; vel?: number; y0?: number; y1?: number; o?: number}> = ({f, xs = [40, 170, 930, 1050], vel = 95, y0 = -100, y1 = 2100, o = 0.9}) => (
  <g strokeLinecap="round" opacity={o}>{xs.map((x, i) => { const L = 170 + rnd(i) * 160, y = y1 - ((f * vel + rnd(i + 4) * 2200) % (y1 - y0 + L)); return <path key={x} d={`M${x},${n1(y)} v${n1(L)}`} stroke="#FFFFFF" strokeWidth={9 + (i % 2) * 4} />; })}</g>
);

// ------------------------------------------------------------------ fuego del quemador: rojo, naranja y crema (nada de amarillo: es de Peter)
const LL = ['#F0402E', '#FF8A2B', '#FFF3D6'];
export const Llama: React.FC<{f: number; x: number; y: number; h: number; w?: number; o?: number; s?: number}> = ({f, x, y, h, w = 84, o = 8, s = 0}) => h < 6 ? null : (
  <g transform={`translate(${n1(x)} ${n1(y)})`} strokeLinejoin="round">{[1, 0.7, 0.4].map((k, i) => { const a = h * k * (1 + 0.07 * Math.sin(f * 1.1 + s)), b = w * (0.35 + 0.65 * k), t = Math.sin(f * 0.8 + s + i) * w * 0.2; return (
    <path key={k} d={`M${n1(-b * 0.42)},0 C${n1(-b * 1.05)},${n1(-a * 0.32)} ${n1(-b * 0.55 + t * 0.4)},${n1(-a * 0.58)} ${n1(-b * 0.2 + t)},${n1(-a * 0.78)} Q${n1(-b * 0.02 + t)},${n1(-a * 0.9)} ${n1(t * 1.3)},${n1(-a)} Q${n1(b * 0.34 + t)},${n1(-a * 0.8)} ${n1(b * 0.3 + t * 0.6)},${n1(-a * 0.62)} C${n1(b * 0.7 + t * 0.3)},${n1(-a * 0.5)} ${n1(b * 1.02)},${n1(-a * 0.28)} ${n1(b * 0.42)},0 Z`} fill={LL[i]} stroke={i ? 'none' : T} strokeWidth={o} />); })}</g>
);

// ------------------------------------------------------------------ la tela. Origen = centro de la boca; crece hacia arriba
export const ALTO = 1480, RADIO = 600;
const T0 = 0.64, NG = 8, NB = 9;
const perfil = (t: number) => (t < T0 ? mez(0.21, 1, Math.sin(((Math.PI / 2) * t) / T0)) : Math.sqrt(Math.max(0, 1 - Math.pow((t - T0) / (1 - T0), 2))));
export type PropsTela = {f: number; id: string; /** 0 = tensa; 1 = floja, cayendo */ floja?: number; /** se vence hacia un lado */ lado?: number; agujero?: boolean; /** la llama la ilumina por dentro */ luz?: number; colores?: string[]; alto?: number; radio?: number; fino?: boolean};
export const puntoTela = (i: number, t: number, {f, floja = 0, lado = 0, alto = ALTO, radio = RADIO}: Pick<PropsTela, 'f' | 'floja' | 'lado' | 'alto' | 'radio'>): P2 => {
  const s = Math.sin(((i / NG) * 2 - 1) * (Math.PI / 2)), r = radio * perfil(t) * (1 - floja * (0.16 + 0.3 * Math.sin(Math.PI * Math.min(1, t * 1.25))));
  return [s * r + lado * t * t * alto + floja * Math.sin(t * 15 + f * 0.7 + i * 0.9) * 26 * Math.sin(Math.PI * t), -alto * t * (1 - floja * 0.07)];
};
export const Tela: React.FC<PropsTela> = (p) => { const {id, luz = 0, colores = RETAL, agujero, alto = ALTO, radio = RADIO, fino} = p, tb = (j: number) => 1 - Math.pow(1 - j / NB, 1.12), P = (i: number, t: number) => puntoTela(i, t, p), S = fino ? 2 : 4;
  const lado = (i: number, a: number, b: number) => Array.from({length: S + 1}, (_, k) => P(i, mez(a, b, k / S))), contorno = [...lado(0, 0, 0.35), ...lado(0, 0.35, 0.7), ...lado(0, 0.7, 0.9), ...lado(0, 0.9, 1), ...lado(NG, 1, 0.9), ...lado(NG, 0.9, 0.7), ...lado(NG, 0.7, 0.35), ...lado(NG, 0.35, 0)], [bx, by] = P(NG / 2, 0), [ux, uy] = P(NG / 2, 0.985);
  return (
    <g strokeLinejoin="round">
      <path d={`${lin(...contorno)} Z`} fill={T} stroke={T} strokeWidth={20} />
      {Array.from({length: NG * NB}, (_, k) => { const i = k % NG, j = Math.floor(k / NG), a = tb(j), b = tb(j + 1), c = colores[(i * 3 + j * 5 + ((i * j) % 3)) % colores.length]; return <path key={k} d={`${lin(...lado(i, a, b), ...lado(i + 1, b, a))} Z`} fill={i > 5 ? tinte(c, T, 0.16) : i < 1 ? tinte(c, '#FFFFFF', 0.12) : c} stroke={T} strokeWidth={fino ? 4 : 5} />; })}
      {luz > 0 && <g><defs><radialGradient id={`${id}-l`} gradientUnits="userSpaceOnUse" cx={0} cy={-120} r={alto * 0.72}><stop offset="0" stopColor="#FFF3D6" stopOpacity={0.85} /><stop offset="0.45" stopColor="#FFC58A" stopOpacity={0.4} /><stop offset="1" stopColor="#FFC58A" stopOpacity={0} /></radialGradient></defs><path d={`${lin(...contorno)} Z`} fill={`url(#${id}-l)`} opacity={luz} /></g>}
      <Dib o={7} q={[{d: `M${n1(bx - radio * 0.2)},${n1(by)} a${n1(radio * 0.2)},${n1(radio * 0.05)} 0 1 0 ${n1(radio * 0.4)},0 a${n1(radio * 0.2)},${n1(radio * 0.05)} 0 1 0 ${n1(-radio * 0.4)},0 Z`, c: luz > 0 ? '#FFD9B0' : '#4A3568'}]} />
      {agujero && <Dib o={6} q={[{d: `M${n1(ux - 74)},${n1(uy + 28)} L${n1(ux - 34)},${n1(uy + 4)} L${n1(ux - 8)},${n1(uy + 22)} L${n1(ux + 30)},${n1(uy + 2)} L${n1(ux + 76)},${n1(uy + 30)} L${n1(ux + 26)},${n1(uy + 62)} L${n1(ux - 30)},${n1(uy + 60)} Z`, c: '#2438A6'}]} />}
    </g>
  );
};

// ------------------------------------------------------------------ la plataforma. Origen = centro del suelo; de -320 a 320
export const BOCA_Y = -690; // donde empieza la tela, por encima del suelo
export const Bombonas: React.FC<{y?: number}> = ({y = 0}) => <Dib o={7} q={[-1, 1, 0].map((i) => ({d: `M${i * 64 - 34},${y} V${y - 150} Q${i * 64 - 34},${y - 186} ${i * 64},${y - 186} Q${i * 64 + 34},${y - 186} ${i * 64 + 34},${y - 150} V${y} Z`, c: i ? HIERRO2 : HIERRO}))} />;
/** quién va y cómo está: x, escala, gesto… Se apoya solo en el suelo */
export type Sitio = {q: Quien; x: number; e?: number; y?: number; g?: number; flip?: 1 | -1; gesto?: PropsCuerpo['gesto']; manos?: [P2, P2]; giro?: number; abiertas?: boolean};
export const DePie: React.FC<Sitio & {f: number; piernas?: boolean; suelo?: number}> = ({f, q: k, x, e = 0.72, y = 0, suelo = 0, piernas = true, ...r}) => <Medio f={f} q={k} x={x} y={suelo + y - ((k.h ?? 150) + 170) * e} e={e} piernas={piernas} quietas {...r} />;
const SUSTO: PropsCuerpo['gesto'] = {ojos: 'susto', boca: 'grito', mira: [-3, 8]};
export type Humor = 'cae' | 'quieto' | 'feliz' | 'mira' | 'frio';
const cara = (h: Humor, i: number): PropsCuerpo['gesto'] => (h === 'cae' ? {ojos: i % 3 === 2 ? 'cerrados' : 'susto', boca: i % 2 ? 'dientes' : 'grito', mira: [-3, 9]} : h === 'feliz' ? {ojos: i % 2 ? 'feliz' : 'calma', boca: 'sonrisa'} : h === 'quieto' ? {ojos: 'susto', boca: 'floja', mira: [i % 2 ? 4 : -4, 8]} : h === 'frio' ? {ojos: 'calma', boca: 'floja', mira: [-4, 3]} : {ojos: 'calma', boca: 'o', mira: [-4, 8]});
/** los ocho: [de atrás, de delante]. `peter` cambia solo su cara */
export const OCHO = (h: Humor, f: number, peter: Partial<Sitio> = {}): [Sitio[], Sitio[]] => { const w = h === 'cae' ? Math.sin(f * 0.9) * 8 : 0; return [
  [{q: AMIGO, x: -92, gesto: cara(h, 1), manos: [[-96, -150 + w], [104, 60]]}, {q: MAMA1, x: 34, gesto: cara(h, 2), manos: [[-88, 70], [92, -120 - w]]}, {q: MAMA2, x: 152, gesto: cara(h, 0), manos: [[-66, 84], [40, 104]]}, {q: H15, x: 252, e: 0.68, gesto: cara(h, 3), flip: -1, manos: [[-86, -118 + w], [80, 90]]}],
  [{q: PETER, x: -222, e: 0.78, gesto: h === 'cae' ? SUSTO : cara(h, 4), manos: [[-92, 54], [96, -128 + w]], ...peter}, {q: H11, x: -28, e: 0.62, gesto: cara(h, 5), manos: [[-86, 20], [84, 26]]}, {q: H5, x: 82, e: 0.56, gesto: cara(h, 0), manos: [[-88, 10], [84, -30]]}],
]; };
/** el de dos años, en brazos de su madre (x, y = pecho de ella) */
export const Nene: React.FC<{f: number; x: number; y: number; e?: number; gesto?: PropsCuerpo['gesto']; flip?: 1 | -1}> = ({f, x, y, e = 0.5, gesto = {ojos: 'susto', boca: 'floja', mira: [-4, 4]}, flip = 1}) => <Medio f={f} q={H2} x={x} y={y} e={e} flip={flip} gesto={gesto} manos={[[-62, 48], [56, 60]]} />;
export type PropsBase = {f: number; gente?: [Sitio[], Sitio[]] | null; nene?: boolean; neneG?: PropsCuerpo['gesto']; llama?: number; humito?: boolean; cuerdas?: boolean; piernas?: boolean};
export const Base: React.FC<PropsBase> = ({f, gente, nene = true, neneG, llama = 0, humito, cuerdas = true, piernas = true}) => (
  <g>
    {cuerdas && <Dib o={4} q={[[-300, -118], [300, 118], [-190, -60], [190, 60]].map(([a, b]) => ({d: lin([a, -196], [b, BOCA_Y + 6]), c: CUERDA, w: 7}))} />}
    <Dib o={6} q={[{d: lin([-190, 0], [-190, -196]), c: HIERRO2, w: 14}, {d: lin([190, 0], [190, -196]), c: HIERRO2, w: 14}]} />
    <Bombonas /><Dib o={7} q={[{d: 'M-26,-180 H26 V-440 H-26 Z', c: HIERRO}, {d: 'M-44,-470 H44 L32,-430 H-32 Z', c: HIERRO2}]} />
    {llama > 0 && <Llama f={f} x={0} y={-466} h={340 * llama} w={96} />}
    {humito && <Dib o={5} q={[0, 1, 2, 3].map((i) => { const u = (i / 4 + f * 0.03) % 1; return {d: circ(Math.sin(u * 5 + i) * 26, -490 - u * 170, 12 + u * 16), c: '#C9CCFF'}; })} />}
    {gente?.[0].map((s, i) => <DePie key={i} f={f + i * 7} piernas={piernas} {...s} />)}
    {gente && nene && <Nene f={f} x={146} y={-196} gesto={neneG} />}
    <Dib o={9} q={[{d: 'M-330,-4 H330 V34 H-330 Z', c: HIERRO}, {d: 'M-270,34 H-226 V60 H-270 Z M226,34 H270 V60 H226 Z', c: HIERRO2}]} />
    {gente?.[1].map((s, i) => <DePie key={i} f={f + 30 + i * 7} piernas={piernas} {...s} />)}
    <Dib o={6} q={[{d: lin([-308, 0], [-308, -200]), c: HIERRO, w: 18}, {d: lin([308, 0], [308, -200]), c: HIERRO, w: 18}]} />
    <Dib o={4} q={[-60, -120].map((y) => ({d: `M-308,${y} Q0,${y + 20} 308,${y}`, c: CUERDA, w: 7}))} />
  </g>
);
export type PropsGlobo = PropsBase & Omit<PropsTela, 'f'> & {x: number; y: number; e?: number; g?: number};
/** el globo entero. (x, y) = centro del suelo de la plataforma */
export const Globo: React.FC<PropsGlobo> = ({x, y, e = 1, g = 0, f, id, floja, lado, agujero, luz, colores, alto, radio, fino, ...b}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><g transform={`translate(0 ${BOCA_Y})`}><Tela {...{f, id, floja, lado, agujero, luz: luz ?? lim((b.llama ?? 0) * 1.2), colores, alto, radio, fino}} /></g><Base f={f} {...b} /></g>
);
/** el primer globo: más pequeño y a rayas */
export const RAYAS = ['#B8684A', '#E9B98C'];

// ------------------------------------------------------------------ bosque
export const Pino: React.FC<{x: number; y: number; e?: number; c?: string; g?: number}> = ({x, y, e = 1, c = '#1F7F7A', g = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Dib o={8} q={[{d: 'M0,20 V-120', c: '#5A3A5A', w: 44}, ...[0, 1, 2, 3].map((i) => { const W = 190 - i * 40, Y = -70 - i * 130; return {d: `M${-W},${Y} Q${-W * 0.5},${Y + 26} 0,${Y + 10} Q${W * 0.5},${Y + 26} ${W},${Y} L0,${Y - 210} Z`, c: tinte(c, i % 2 ? '#FFFFFF' : T, i % 2 ? 0.07 : 0.1)}; })]} /></g>
);
export const Bosque: React.FC<{y: number; x0?: number; x1?: number; e?: number; c?: string; s?: number; paso?: number}> = ({y, x0 = -200, x1 = 1280, e = 0.7, c, s = 0, paso = 230}) => <g>{Array.from({length: Math.ceil((x1 - x0) / (paso * e)) + 1}, (_, i) => <Pino key={i} x={x0 + i * paso * e + (rnd(i + s) - 0.5) * 60 * e} y={y + (rnd(i + 5 + s) - 0.5) * 40 * e} e={e * (0.8 + 0.42 * rnd(i + 9 + s))} c={c} />)}</g>;
export const Suelo: React.FC<{y: number; c?: string; c2?: string}> = ({y, c = '#3C7C78', c2}) => <g><Dib o={9} q={[{d: `M-2600,${y} Q-900,${y - 20} 300,${y - 4} T3600,${y} V${y + 2600} H-2600 Z`, c}]} />{c2 && <g stroke={c2} strokeWidth={13} strokeLinecap="round">{Array.from({length: 16}, (_, i) => <path key={i} d={`M${n1(-300 + rnd(i) * 1700)},${n1(y + 70 + rnd(i + 7) * 700)} h${n1(40 + rnd(i + 2) * 70)}`} />)}</g>}</g>;

// ------------------------------------------------------------------ la frontera, de perfil. Origen = la valla, a ras de suelo. A la izquierda, el Este; a la derecha, el Oeste
export const Torre: React.FC<{x: number; y?: number; e?: number; /** hacia dónde apunta el foco, en grados (0 = derecha, -90 = arriba) */ foco?: number | null; largo?: number; ancho?: number}> = ({x, y = 0, e = 1, foco = null, largo = 1500, ancho = 9}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    <Dib o={8} q={[{d: 'M-46,0 L-38,-430 H38 L46,0 Z', c: '#C9C4DE'}, {d: 'M-104,-430 H104 V-566 H-104 Z', c: '#E4E0F2'}, {d: 'M-122,-566 H122 L96,-606 H-96 Z', c: '#8B84AE'}]} /><path d="M-84,-540 H84 V-474 H-84 Z" fill="#3A3468" stroke={T} strokeWidth={7} />
    {foco !== null && <Haz x={0} y={-640} g={foco} largo={largo} ancho={ancho} />}<Dib o={7} q={[{d: circ(0, -634, 34), c: foco === null ? '#8B84AE' : '#FFFFFF'}]} />
  </g>
);
export const Haz: React.FC<{x: number; y: number; g: number; largo?: number; ancho?: number; o?: number}> = ({x, y, g, largo = 1500, ancho = 9, o = 0.42}) => { const h = Math.tan((ancho * Math.PI) / 180) * largo; return <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`}><path d={`M0,-16 L${largo},${n1(-h)} V${n1(h)} L0,16 Z`} fill="#FFF9E6" opacity={o} /></g>; };
export const Valla: React.FC<{x?: number; y?: number; e?: number; n?: number}> = ({x = 0, y = 0, e = 1, n = 1}) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><Dib o={7} q={[...Array.from({length: n + 1}, (_, i) => ({d: lin([i * 120, 20], [i * 120, -230], [i * 120 - 46, -276]), c: '#DAD7EC', w: 20}))]} /><g stroke="#DAD7EC" strokeWidth={6}>{n > 0 && [-40, -80, -120, -160, -200].map((k) => <path key={k} d={`M0,${k} H${n * 120}`} />)}{n > 0 && Array.from({length: n * 4}, (_, i) => <path key={i} d={`M${i * 30 + 15},-10 V-226`} opacity={0.7} />)}{n > 0 && <path d={`M-22,-252 H${n * 120 - 22} M-44,-274 H${n * 120 - 44}`} />}</g></g>;
/** corte del terreno con los dos lados. `rojo`/`verde` = cuánto se enciende cada lado */
export const Frontera: React.FC<{f: number; x: number; y: number; e?: number; rojo?: number; verde?: number; focos?: [number, number] | null; rotulos?: boolean; arboles?: boolean}> = ({x, y, e = 1, rojo = 0, verde = 0, focos = [-120, -62], rotulos = true, arboles = true}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    {focos && <Torre x={-440} foco={focos[0]} largo={1400} />}
    {arboles && <g>{[[-960, 0.62], [-820, 0.5], [-660, 0.66], [-280, 0.4]].map(([a, k]) => <Pino key={a} x={a} y={8} e={k} c="#4A5A92" />)}{[[380, 0.56], [520, 0.7], [690, 0.52], [860, 0.66]].map(([a, k]) => <Pino key={a} x={a} y={8} e={k} />)}</g>}
    <Dib o={9} q={[{d: 'M-2600,0 H0 V2600 H-2600 Z', c: tinte('#5B4F8C', '#D8392F', rojo)}, {d: 'M0,0 H2600 V2600 H0 Z', c: tinte('#3C8C78', '#35B36B', verde)}]} />
    <path d="M-150,0 H100 V26 H-150 Z" fill="#E9D8B8" stroke={T} strokeWidth={8} />
    <g stroke="#C9C4DE" strokeWidth={6} fill="none">{Array.from({length: 6}, (_, i) => <path key={i} d={`M${-150 + i * 42},0 L${-108 + i * 42 > 100 ? 100 : -108 + i * 42},-120 L${-150 + i * 42},-240 M${-108 + i * 42},0 L${-150 + i * 42},-120 L${-108 + i * 42},-240`} />)}<path d="M-150,-240 H100 M-150,-120 H100" /></g>
    <Dib o={7} q={[-150, 100].map((a) => ({d: lin([a, 20], [a, -300]), c: '#E4E0F2', w: 24}))} /><g stroke={T} strokeWidth={15} fill="none">{Array.from({length: 6}, (_, i) => <circle key={i} cx={-130 + i * 42} cy={-286} r={34} />)}</g><g stroke="#E4E0F2" strokeWidth={7} fill="none">{Array.from({length: 6}, (_, i) => <circle key={i} cx={-130 + i * 42} cy={-286} r={34} />)}</g>
    {rotulos && <g><Texto x={-300} y={190} t="ESTE" size={150} c="#FFFFFF" borde={28} /><Texto x={320} y={190} t="OESTE" size={150} c="#FFFFFF" borde={28} /></g>}
  </g>
);

// ------------------------------------------------------------------ policías y coche
export const GorraP: React.FC<{c: string; v?: string}> = ({c, v = '#1B2040'}) => <g><Dib o={7} q={[{d: 'M-66,-46 Q-92,-92 -30,-104 Q30,-118 84,-96 Q96,-66 70,-40 Z', c}, {d: 'M-62,-48 Q0,-66 70,-42 L68,-26 Q0,-46 -58,-32 Z', c: v}, {d: 'M-94,-22 Q-62,-46 -8,-42 L-14,-28 Q-54,-30 -94,-22 Z', c: v}]} /><circle cx={-14} cy={-78} r={11} fill="#FFFFFF" stroke={T} strokeWidth={5} /></g>;
export const POLI = q('#5C8A54', '#F2BE96', '#8A5A33', 'corto', 158, 70, 1, '#E0CFA2'), VOPO = q('#46508A', '#D9B49A', '#33232A', 'corto', 158, 70, 1, '#343C6C');
export const AGENTE_Q = POLI;
export const Agente: React.FC<SinQ> = (p) => <Medio {...p} q={POLI} tocado={<GorraP c="#5C8A54" v="#2F4A33" />} />;
export const Vopo: React.FC<SinQ> = (p) => <Medio {...p} q={VOPO} tocado={<GorraP c="#46508A" />} />;
/** coche de frente; origen = centro, a ras de suelo; ≈ 760 de ancho */
export const CocheFrente: React.FC<{x: number; y: number; e?: number; c?: string; faros?: number; sirena?: boolean; f?: number}> = ({x, y, e = 1, c = '#F4F2FA', faros = 1, sirena = true}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    <Dib o={10} q={[{d: 'M-330,-40 H-210 V30 H-330 Z M210,-40 H330 V30 H210 Z', c: '#3A3468'}, {d: 'M-250,-300 L-190,-500 Q-184,-520 -160,-520 H160 Q184,-520 190,-500 L250,-300 Z', c}, {d: 'M-370,-270 Q-372,-310 -320,-314 H320 Q372,-310 370,-270 V-60 Q370,-30 336,-30 H-336 Q-370,-30 -370,-60 Z', c}]} />
    <path d="M-216,-312 L-168,-484 H168 L216,-312 Z" fill="#46508A" stroke={T} strokeWidth={9} strokeLinejoin="round" /><path d="M-150,-250 H150 V-130 H-150 Z" fill="#3A3468" stroke={T} strokeWidth={9} strokeLinejoin="round" /><path d="M-150,-210 H150 M-150,-170 H150" stroke="#8B84AE" strokeWidth={8} />
    <Dib o={8} q={[{d: 'M-390,-96 H390 V-44 H-390 Z', c: '#A9B3D2'}, {d: circ(-262, -192, 74), c: tinte('#8B84AE', '#FFFFFF', faros)}, {d: circ(262, -192, 74), c: tinte('#8B84AE', '#FFFFFF', faros)}, ...(sirena ? [{d: 'M-44,-520 V-566 Q-44,-590 0,-590 Q44,-590 44,-566 V-520 Z', c: '#4B8BE0'}] : [])]} />
  </g>
);
export const Faros: React.FC<{x: number; y: number; e?: number; k?: number}> = ({x, y, e = 1, k = 1}) => <g opacity={k}>{[-262, 262].map((dx) => <g key={dx}>{[330, 210, 120].map((r, i) => <circle key={r} cx={x + dx * e} cy={y - 192 * e} r={r * e} fill="#FFFFFF" opacity={[0.16, 0.26, 0.6][i]} />)}</g>)}</g>;
export {Dib, circ, lin, T, Texto};
export type {P2};
