// Short 33: atrapado en arenas movedizas (parque de Zion, 16-feb-2019). El decorado que se repite: el arroyo del cañón abierto en corte; arriba el agua
// helada y debajo la arena con la pierna metida. Él es lo único amarillo; ella, lo único rojo (y roja es la ropa de abrigo que le deja). Personas genéricas.
import React from 'react';
import {Gesto, Gorro, Ropa, dobla} from './hielo_set';
import {Medio, PropsCuerpo, Quien} from './niagara_set';
import {Texto} from './piloto_escenas';
import {Dib, P2, T, circ, lin} from './piloto_planos';
import {lim, mez, n1, rnd, tinte} from './pintura';

export const AMA = '#FFD23C', ROJA = '#E2483D', BOTA = '#8A3F2E';
const q = (camisa: string, piel: string, pelo: string, estilo: Quien['estilo'], pantalon = '#46508A', h = 150, w = 68): Quien => ({camisa, pantalon, piel, pelo, estilo, cab: 1, h, w, largo: true, manga: true, zapato: BOTA});
export const EL_Q = q(AMA, '#F2BE96', '#5A3324', 'corto'), ELLA_Q = q(ROJA, '#F6CBA4', '#7A3F22', 'melena', '#3A3468', 144, 60);
export const RES = [q('#1FA08C', '#D99C6E', '#33232A', 'corto', '#2F3A78'), q('#1FA08C', '#F6CBA4', '#C9883A', 'melena', '#2F3A78', 144, 62), q('#1FA08C', '#8E5A3C', '#241A22', 'corto', '#2F3A78'), q('#1FA08C', '#F2BE96', '#7A3F22', 'corto', '#2F3A78')];
export const ELLA_R: Ropa = {abrigo: ROJA, pantalon: '#3A3468', gorro: '#FFFFFF', piel: '#F6CBA4', pelo: '#7A3F22', estilo: 'melena'};
export const EL_R: Ropa = {abrigo: AMA, pantalon: '#46508A', gorro: AMA, piel: '#F2BE96', pelo: '#5A3324'};
export const RES_R: Ropa = {abrigo: '#1FA08C', pantalon: '#2F3A78', gorro: '#FFFFFF', piel: '#D99C6E', pelo: '#33232A'};
const FRIO = '#A9C4F2';

// ------------------------------------------------------------------ cañón. d = 0 noche, 1 día
export const roca = (d: number, k = 0) => tinte(['#5A4494', '#6B51A8', '#4A3880', '#7C62BA'][k], ['#E07C45', '#EE955B', '#C4603A', '#F7AE76'][k], d);
export const CieloC: React.FC<{id: string; d?: number; a?: string; b?: string}> = ({id, d = 0, a, b}) => (
  <g><defs><linearGradient id={`${id}-k`} gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="1100"><stop offset="0" stopColor={a ?? tinte('#1D2C86', '#3AA0E4', d)} /><stop offset="1" stopColor={b ?? tinte('#93A2F4', '#BDEBFA', d)} /></linearGradient></defs><rect x={-3000} y={-3000} width={7200} height={8000} fill={`url(#${id}-k)`} /></g>
);
/** una pared: s = -1 izquierda, 1 derecha. `x` = por dónde va el borde a media altura; `v` = cuánto se abre arriba */
const Pared: React.FC<{s: 1 | -1; x: number; v: number; d: number; k?: number; y1?: number; nieve?: number; sem?: number}> = ({s, x, v, d, k = 0, y1 = 1100, nieve = 1, sem = 0}) => {
  const Y = [-300, 40, 300, 560, 820, y1], bx = Y.map((y, i) => x + s * (v * (1 - (y + 300) / (y1 + 300)) + (rnd(i * 3 + sem) - 0.5) * 60)), fuera = 540 + s * 2600;
  return (
    <g><Dib o={10} q={[{d: `M${fuera},-300 L${bx.map((a, i) => `${n1(a)},${Y[i]}`).join(' L')} L${fuera},${y1} Z`, c: roca(d, k)}]} />
      {[1, 2, 3, 4].map((i) => <path key={i} d={`M${n1(bx[i] + s * 14)},${Y[i]} Q${n1(bx[i] + s * 200)},${Y[i] + 40} ${n1(bx[i] + s * 420)},${Y[i] + 8} T${n1(bx[i] + s * 1500)},${Y[i] + 20}`} stroke={i % 2 ? roca(d, 2) : roca(d, 3)} strokeWidth={i % 2 ? 46 : 26} fill="none" strokeLinecap="round" />)}
      {nieve > 0 && [2, 3, 4].map((i) => <Dib key={i} o={6} q={[{d: `M${n1(bx[i] - s * 16)},${Y[i] - 4} q${s * 60},-30 ${s * 150},-16 t${s * 190},4 l${s * -30},26 q${s * -150},-12 ${s * -310},6 Z`, c: '#FFFFFF'}]} />)}</g>
  );
};
export type PropsCanon = {id: string; d?: number; x0?: number; x1?: number; v?: number; nieve?: number; lejos?: boolean; y1?: number; sem?: number; a?: string; b?: string; hueco?: React.ReactNode};
export const Canon: React.FC<PropsCanon> = ({id, d = 0, x0 = 250, x1 = 830, v = 60, nieve = 1 - d, lejos = true, y1 = 1100, sem = 0, a, b, hueco}) => (
  <g><CieloC id={id} d={d} a={a} b={b} />{lejos && <g><Pared s={-1} x={mez(x0, x1, 0.26)} v={v * 1.5} d={d} k={3} y1={y1} nieve={0} sem={sem + 9} /><Pared s={1} x={mez(x0, x1, 0.7)} v={v * 1.5} d={d} k={3} y1={y1} nieve={0} sem={sem + 14} /></g>}{hueco}
    <Pared s={-1} x={x0} v={v} d={d} k={0} y1={y1} nieve={nieve} sem={sem} /><Pared s={1} x={x1} v={v} d={d} k={1} y1={y1} nieve={nieve} sem={sem + 4} /></g>
);
/** pared vista de cerca, para los primeros planos */
export const FondoR: React.FC<{d?: number; g?: number; k?: number}> = ({d = 0, g = -8, k = 0}) => (
  <g><rect x={-600} y={-600} width={2400} height={3200} fill={roca(d, k)} /><g transform={`rotate(${g} 540 960)`} fill="none" strokeLinecap="round">{[140, 420, 760, 1060, 1420, 1760].map((y, i) => <path key={y} d={`M-400,${y} Q200,${y - 50} 600,${y + 12} T1600,${y}`} stroke={roca(d, i % 2 ? 2 : 3)} strokeWidth={i % 2 ? 90 : 50} opacity={0.75} />)}</g></g>
);
export const Nieve: React.FC<{f: number; n?: number; v?: number; viento?: number; r?: number; s?: number; o?: number}> = ({f, n = 46, v = 5, viento = -1.4, r = 9, s = 0, o = 1}) => (
  <g fill="#FFFFFF" opacity={o}>{Array.from({length: n}, (_, i) => { const e = 0.5 + rnd(i + s) * 0.9, L = 2060, x = (((rnd(i * 2 + 1 + s) * 1240 + f * viento * e * v * 0.5 + Math.sin(f * 0.09 + i) * 16) % 1240) + 1240) % 1240 - 80; return <circle key={i} cx={n1(x)} cy={n1((((rnd(i * 5 + s) * L + f * v * e) % L) + L) % L - 70)} r={n1(r * e)} />; })}</g>
);
export const Vaho: React.FC<{f: number; x: number; y: number; e?: number; cada?: number}> = ({f, x, y, e = 1, cada = 34}) => <g fill="#FFFFFF">{[0, 1, 2].map((i) => { const u = ((f + i * 5) % cada) / cada; return <circle key={i} cx={n1(x - (30 + u * 120 + i * 26) * e)} cy={n1(y + (i * 14 - 12 - u * 50) * e)} r={n1((16 + u * 34 - i * 3) * e)} opacity={0.5 * (1 - u)} />; })}</g>;

// ------------------------------------------------------------------ el arroyo en corte. Origen = donde la pierna entra en la arena; el agua llega a WS; la arena, hacia abajo
export const WS = -110, CAD: P2 = [0, -104], PIE: P2 = [8, 148];
export const arena = (d: number, k = 0) => tinte(['#8F78B8', '#A48DCB', '#735E9E'][k], ['#F0C184', '#F9D8A4', '#D79F62'][k], d);
export const Granos: React.FC<{d: number; x0?: number; x1?: number; y0?: number; y1?: number; n?: number; s?: number; r?: number}> = ({d, x0 = -420, x1 = 420, y0 = 26, y1 = 520, n = 70, s = 0, r = 6}) => <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={n1(mez(x0, x1, rnd(i * 3 + s)))} cy={n1(mez(y0, y1, rnd(i * 7 + 2 + s)))} r={n1(r * (0.5 + rnd(i + s)))} fill={arena(d, i % 3 ? 2 : 1)} />)}</g>;
export const Hielo: React.FC<{f: number; xs?: number[]; e?: number}> = ({f, xs = [-300, -190, 150, 290], e = 1}) => <Dib o={5} q={xs.map((x, i) => { const a = (34 + rnd(i) * 26) * e, y = WS + Math.sin(f * 0.12 + i * 2) * 3; return {d: `M${n1(x - a)},${n1(y - 5)} L${n1(x - a * 0.5)},${n1(y - 13)} L${n1(x + a * 0.7)},${n1(y - 11)} L${n1(x + a)},${n1(y - 2)} L${n1(x + a * 0.6)},${n1(y + 8)} L${n1(x - a * 0.7)},${n1(y + 8)} Z`, c: '#EAFBFF'}; })} />;
export type PropsRio = {f: number; id: string; x?: number; y?: number; e?: number; d?: number; /** detrás del agua; dentro del agua y de la arena; y por delante de todo */ detras?: React.ReactNode; dentro?: React.ReactNode; encima?: React.ReactNode; hielo?: number[] | null; granos?: boolean; agua?: number};
export const Rio: React.FC<PropsRio> = ({f, id, x = 540, y = 1080, e = 1.72, d = 0, detras, dentro, encima, hielo = [-262, -176, 170, 268], granos = true, agua = 1}) => {
  const ola = (p: number, a = 5) => Array.from({length: 97}, (_, i) => `${-2400 + i * 50},${n1(WS + Math.sin(i * 1.3 + f * 0.16 + p) * a)}`).join(' L');
  const a = tinte('#27409E', '#48B4DC', d), b = tinte('#1A2C78', '#2C86BE', d);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
      <defs><linearGradient id={`${id}-w`} gradientUnits="userSpaceOnUse" x1="0" y1={WS} x2="0" y2="10"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient><linearGradient id={`${id}-s`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="520"><stop offset="0" stopColor={arena(d)} /><stop offset="1" stopColor={arena(d, 2)} /></linearGradient></defs>
      {/* la otra orilla */}
      <Dib o={6} q={[{d: `M-2400,${WS - 26} L-1000,${WS - 26} Q-600,${WS - 62} -240,${WS - 34} T300,${WS - 40} T1000,${WS - 30} H2400 V20 H-2400 Z`, c: d > 0.5 ? arena(d, 1) : '#E9ECFF'}]} />
      {detras}
      <path d={`M${ola(0)} V30 H-2400 Z`} fill={`url(#${id}-w)`} stroke={T} strokeWidth={6} />
      <Dib o={6} q={[{d: 'M-2400,4 H-1000 Q-640,-10 -300,4 T260,2 T1000,0 H2400 V2600 H-2400 Z', c: `url(#${id}-s)`}]} />{granos && <Granos d={d} />}
      {dentro}
      {agua > 0 && <path d={`M${ola(0)} V-2 H-2400 Z`} fill={a} opacity={0.42 * agua} />}
      <path d={`M${ola(0)}`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="70 26 24 40" strokeDashoffset={n1(-f * 1.6)} opacity={0.95} />
      <g stroke="#BFE3FF" strokeWidth={5} strokeLinecap="round" opacity={0.7}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${n1(((rnd(i) * 900 - f * 2.4 * (0.7 + rnd(i + 3))) % 900 + 900) % 900 - 450)},${n1(WS + 24 + i * 11)} h${n1(26 + rnd(i + 6) * 34)}`} />)}</g>
      {hielo && <Hielo f={f} xs={hielo} />}{encima}
    </g>
  );
};

// ------------------------------------------------------------------ él
/** capucha del abrigo, con la nieve que se le va posando (0-1) y escarcha en las cejas */
export const Capucha: React.FC<{c?: string; nieve?: number; escarcha?: boolean}> = ({c = AMA, nieve = 0, escarcha}) => (
  <g><Dib o={7} q={[{d: 'M-60,-40 Q-72,-112 8,-114 Q100,-112 100,-6 Q100,66 44,92 L14,74 Q52,34 46,-14 Q36,-62 -60,-40 Z', c}]} /><path d="M-54,-46 Q34,-66 46,-14 Q52,30 20,70" stroke="#FFF3DC" strokeWidth={15} fill="none" strokeLinecap="round" />
    {nieve > 0.05 && <Dib o={6} q={[{d: `M-58,-72 Q-58,${n1(-108 - nieve * 14)} -4,${n1(-112 - nieve * 16)} Q82,${n1(-116 - nieve * 14)} 98,-44 Q74,-62 58,-84 Q34,-72 10,-92 Q-18,-72 -58,-72 Z`, c: '#FFFFFF'}]} />}
    {escarcha && <g stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round"><path d="M-54,-30 l12,-5 M-38,-37 l12,0 M-4,-37 l12,0 M12,-34 l12,5" /></g>}</g>
);
/** la ropa que le deja ella, echada por los hombros */
export const Chal: React.FC<{k?: number; nieve?: number}> = ({nieve = 0}) => <g><Dib o={7} q={[{d: 'M-80,2 Q-62,-34 -20,-36 L20,-36 Q62,-34 82,2 Q92,44 84,78 Q58,92 38,74 L0,34 L-36,76 Q-60,92 -84,76 Q-92,40 -80,2 Z', c: ROJA}]} /><path d="M-78,56 Q-58,68 -40,54 M78,56 Q60,68 42,54" stroke="#FFF3DC" strokeWidth={9} fill="none" strokeLinecap="round" />{nieve > 0.1 && <Dib o={5} q={[-1, 1].map((s) => ({d: `M${s * 84},4 Q${s * 66},${n1(-26 - nieve * 22)} ${s * 28},-34 Q${s * 56},-12 ${s * 84},4 Z`, c: '#FFFFFF'}))} />}</g>;
/** de coordenadas del arroyo a las del cuerpo inclinado */
export const aCuerpo = (cad: P2, g: number, [x, y]: P2, h = 150): P2 => { const a = (-g * Math.PI) / 180, dx = x - cad[0], dy = y - cad[1]; return [dx * Math.cos(a) - dy * Math.sin(a), h + dx * Math.sin(a) + dy * Math.cos(a)]; };
export type PropsEl = {f: number; /** grados hacia atrás (derecha) */ g?: number; cad?: P2; pie?: P2; pie2?: P2; gesto?: Gesto; giro?: number; /** en coordenadas del cuerpo */ manos?: [P2, P2]; /** en coordenadas del arroyo (manda sobre `manos`) */ agarra?: [P2 | null, P2 | null]; abiertas?: boolean; nieve?: number; chal?: boolean; frio?: number; q?: Quien; tocado?: React.ReactNode; parte?: 'todo' | 'piernas' | 'cuerpo'; sinBrazo?: 0 | 1; s2?: 1 | -1; pecho?: React.ReactNode};
const Bota: React.FC<{p: P2; g?: number; c?: string}> = ({p, g = 0, c = BOTA}) => <g transform={`translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(g)})`}><Dib o={7} q={[{d: 'M-24,-40 H26 V16 H-58 Q-62,-8 -26,-12 Z', c}, {d: 'M-60,12 H28 V26 H-60 Z', c: '#F4EBD6'}]} /></g>;
export const El: React.FC<PropsEl> = ({f, g = 0, cad = CAD, pie = PIE, pie2 = [-122, -18], gesto = {}, giro = 0, manos = [[-92, 78], [88, 84]], agarra, abiertas, nieve = 0, chal, frio = 0, q: Q = EL_Q, tocado, parte = 'todo', sinBrazo, s2 = 1, pecho}) => {
  const h = Q.h ?? 150, p: Quien = {...Q, piel: tinte(Q.piel, FRIO, frio)}, k1 = dobla(cad, pie, 130, 132, 1), k2 = dobla(cad, pie2, 118, 118, s2), m = [0, 1].map((i) => { const a = agarra?.[i]; return a ? aCuerpo(cad, g, a, h) : manos[i]; }) as [P2, P2];
  return (
    <g>
      {parte !== 'cuerpo' && <g>
        <Dib o={7} q={[{d: lin([cad[0] + 12, cad[1]], k1, [pie[0], pie[1] - 20]), c: tinte(p.pantalon, T, 0.18), w: 50}]} /><Bota p={pie} g={(pie[0] - k1[0]) * -0.3} />
        <Dib o={7} q={[{d: lin([cad[0] - 14, cad[1]], k2, [pie2[0], pie2[1] - 18]), c: p.pantalon, w: 52}]} /><Bota p={pie2} />
      </g>}
      {parte !== 'piernas' && <g transform={`translate(${n1(cad[0])} ${n1(cad[1])}) rotate(${n1(g)})`}><Medio f={f} q={p} x={0} y={-h} gesto={gesto} giro={giro} manos={m} abiertas={abiertas} sinBrazo={sinBrazo} pecho={chal ? <Chal nieve={nieve} /> : pecho} tocado={tocado ?? <Capucha nieve={nieve} escarcha={frio > 0.3} />} /></g>}
    </g>
  );
};
export const Ella: React.FC<Omit<PropsEl, 'q'>> = (p) => <El {...p} q={ELLA_Q} tocado={<Gorro c="#FFFFFF" />} />;
type SinQ = Omit<PropsCuerpo, 'q'>;
export const EllaM: React.FC<SinQ> = (p) => <Medio {...p} q={ELLA_Q} tocado={p.tocado ?? <Gorro c="#FFFFFF" />} />;
export const ElM: React.FC<SinQ & {nieve?: number; chal?: boolean; frio?: number}> = ({nieve = 0, chal, frio = 0, ...p}) => <Medio {...p} q={{...EL_Q, piel: tinte(EL_Q.piel, FRIO, frio)}} pecho={chal ? <Chal nieve={nieve} /> : p.pecho} tocado={p.tocado ?? <Capucha nieve={nieve} escarcha={frio > 0.3} />} />;
/** casco blanco con frontal encendido */
export const Casco: React.FC<{luz?: boolean}> = ({luz = true}) => <g><Dib o={7} q={[{d: 'M-70,-34 Q-72,-106 6,-108 Q82,-106 78,-22 Q4,-50 -70,-34 Z', c: '#FFFFFF'}]} /><path d="M-66,-50 Q4,-68 76,-38" stroke="#FF7A2F" strokeWidth={13} fill="none" />{luz && <circle cx={-44} cy={-66} r={48} fill="#FFFFFF" opacity={0.35} />}<Dib o={5} q={[{d: circ(-44, -66, 19), c: '#FFFFFF'}]} /></g>;
export const Rescate: React.FC<SinQ & {i?: number; luz?: boolean}> = ({i = 0, luz, ...p}) => <Medio {...p} q={RES[i % 4]} tocado={<Casco luz={luz} />} pecho={<path d="M-62,64 Q0,82 62,64 M-34,-8 V120 M34,-8 V120" stroke="#FFF3DC" strokeWidth={13} fill="none" />} />;

// ------------------------------------------------------------------ sueltos
export const Salpica: React.FC<{f: number; x: number; y: number; e?: number; n?: number; c?: string}> = ({f, x, y, e = 1, n = 13, c = '#CFEBFF'}) => f < 0 || f > 24 ? null : (
  <g><Dib o={6} q={[...Array.from({length: n}, (_, i) => { const a = -Math.PI * (0.12 + 0.76 * (i / (n - 1))), v = (17 + rnd(i) * 17) * e; return {d: circ(x + Math.cos(a) * v * f * 0.8, y + Math.sin(a) * v * f + 1.35 * e * f * f, (8 + rnd(i + 5) * 13) * e * (1 - f / 32)), c: i % 3 ? c : '#FFFFFF'}; })]} />
    {f < 11 && <Dib o={6} q={[-1, 0, 1].map((s) => ({d: `M${n1(x + s * 60 * e - 34 * e)},${n1(y)} Q${n1(x + s * 100 * e)},${n1(y - (150 - Math.abs(s) * 50) * e * Math.sin((f / 11) * Math.PI))} ${n1(x + s * 60 * e + 34 * e)},${n1(y)} Z`, c}))} />}</g>
);
export const Rayas: React.FC<{x: number; y: number; r: number; l?: number; a0?: number; a1?: number; n?: number; w?: number; c?: string}> = ({x, y, r, l = 60, a0 = 0, a1 = 360, n = 8, w = 14, c = '#FFFFFF'}) => <g strokeLinecap="round">{[T, c].map((k, j) => Array.from({length: n}, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / (n - (a1 - a0 === 360 ? 0 : 1))) * Math.PI) / 180; return <path key={`${j}${i}`} d={lin([x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + l), y + Math.sin(a) * (r + l)])} stroke={k} strokeWidth={j ? w : w + 14} />; }))}</g>;
export const Heli: React.FC<{f: number; x: number; y: number; e?: number; g?: number; foco?: boolean}> = ({f, x, y, e = 1, g = 0, foco}) => { const a = Math.abs(Math.cos(f * 1.1)); return (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}>
    {foco && <path d="M-90,60 L-420,900 H120 L-40,60 Z" fill="#FFF9E6" opacity={0.35} />}
    <Dib o={9} q={[{d: 'M120,-40 L430,-74 V-34 L140,40 Z', c: '#2B4C9B'}, {d: 'M400,-150 L452,-150 L440,-40 H404 Z', c: '#FF7A2F'}, {d: 'M-10,-86 V-128', c: '#7E8CAE', w: 20}, {d: 'M-230,10 Q-220,-86 -70,-92 H80 Q170,-88 180,-10 Q176,68 80,72 H-120 Q-222,72 -230,10 Z', c: '#F4F6FB'}, {d: 'M-150,72 V116 M60,72 V116', c: '#7E8CAE', w: 14}, {d: 'M-210,120 H130', c: '#7E8CAE', w: 16}]} />
    <path d="M-218,-4 Q-196,-72 -92,-76 V10 H-222 Z" fill="#7CCBF2" stroke={T} strokeWidth={8} strokeLinejoin="round" /><path d="M-228,34 H178" stroke="#FF7A2F" strokeWidth={22} /><path d="M-46,-72 H50 V46 H-46 Z" fill="#46508A" stroke={T} strokeWidth={8} strokeLinejoin="round" />
    <Dib o={7} q={[{d: `M${n1(-10 - 400 * (0.3 + 0.7 * a))},-134 H${n1(-10 + 400 * (0.3 + 0.7 * a))}`, c: '#C9D0E6', w: 15}]} /><path d="M-400,-134 H380" stroke="#FFFFFF" strokeWidth={26} opacity={0.28} />
  </g>
); };
export {Dib, T, Texto, circ, dobla, lim, lin};
export type {Gesto, P2};
