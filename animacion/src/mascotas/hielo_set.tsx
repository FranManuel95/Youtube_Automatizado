// Short 26: ochenta minutos bajo el hielo (Narvik, Noruega, 20-may-1999). El decorado: un arroyo helado abierto en corte, siempre el mismo.
// Arriba la nieve y quien tira de los esquís; en medio la losa; debajo el agua, que corre hacia la izquierda, y ella, boca arriba.
// Mismas reglas que el Short 25: una idea por imagen, colores planos y contorno de tinta. Personas genéricas.
import React from 'react';
import {Boca, Cabeza, Dib, Mano, Nube, Ojos, P2, T, circ, cur, lin} from './piloto_planos';
import {lim, mez, n1, rnd, tinte} from './pintura';

/** rodilla o codo entre `a` y `b`. s = 1 dobla hacia la izquierda si el miembro cuelga; -1, hacia la derecha */
export const dobla = (a: P2, b: P2, l1: number, l2: number, s: 1 | -1): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, d = Math.min(h, l1 + l2 - 1), q = (l1 * l1 - l2 * l2 + d * d) / (2 * d), w = Math.sqrt(Math.max(0, l1 * l1 - q * q)), u = dx / h, v = dy / h;
  return [a[0] + u * q - s * v * w, a[1] + v * q + s * u * w];
};
export type Ropa = {abrigo: string; pantalon: string; gorro: string; piel: string; pelo: string; estilo?: 'corto' | 'melena' | 'rizo'};
export const VERDE: Ropa = {abrigo: '#1FA08C', pantalon: '#2F3A78', gorro: '#FFD23C', piel: '#F2BE96', pelo: '#7A3F22'};
export const MORADO: Ropa = {abrigo: '#8D6BC8', pantalon: '#39415F', gorro: '#FFFFFF', piel: '#B97A50', pelo: '#241A22'};
export const ROJO: Ropa = {abrigo: '#E2483D', pantalon: '#39415F', gorro: '#FFFFFF', piel: '#D99C6E', pelo: '#33232A'};
export const ROJO2: Ropa = {abrigo: '#E2483D', pantalon: '#39415F', gorro: '#FFD23C', piel: '#F6CBA4', pelo: '#C9883A'};
export const Gorro: React.FC<{c: string}> = ({c}) => (
  <g><Dib o={7} q={[{d: circ(4, -106, 17), c: '#FFFFFF'}, {d: 'M-66,-26 Q-70,-98 2,-98 Q74,-96 72,-10 Q40,-28 0,-32 Q-40,-34 -66,-26 Z', c}]} /><path d="M-66,-34 Q0,-54 72,-18" stroke={tinte(c, '#1B2040', 0.22)} strokeWidth={17} fill="none" strokeLinecap="round" /></g>
);
export type Gesto = {ojos?: Ojos; boca?: Boca; mira?: P2; suda?: boolean; /** con ojos «sueno»: párpados, 0-1 */ cierre?: number};
/** una persona de pie, de perfil (mira a la izquierda; `flip` = -1, a la derecha). `x` = cadera, `y` = suelo. `inc` 1 = echada hacia atrás, -0.5 = hacia delante. `anda` = fase del paso. */
export const Persona: React.FC<{f: number; x: number; y?: number; flip?: 1 | -1; ropa: Ropa; manos?: [P2, P2]; inc?: number; anda?: number; gesto?: Gesto; parte?: 'cuerpo' | 'brazos' | 'todo'; giro?: number; bata?: boolean; frio?: number; /** sombrero u otra cosa en la cabeza, en vez del gorro */ tocado?: React.ReactNode}> = (
  {f, x, y = 850, flip = 1, ropa, manos, inc = 1, anda, gesto = {}, parte = 'todo', giro, bata, tocado}) => {
  const loc = ([a, b]: P2): P2 => [(a - x) * flip, b - y];
  const sube = anda === undefined ? 0 : -Math.abs(Math.sin(anda * Math.PI * 2)) * 12, recto = anda === undefined && Math.abs(inc) < 0.1, C: P2 = [0, (recto ? -202 : -180) + sube], H: P2 = [74 * inc, C[1] - 172 + Math.abs(inc) * 8];
  const pisada = (u: number): P2 => { const v = ((u % 1) + 1) % 1; return v < 0.5 ? [mez(-96, 100, v / 0.5), -22] : [mez(100, -96, (v - 0.5) / 0.5), -22 - Math.sin(((v - 0.5) / 0.5) * Math.PI) * 58]; };
  const pD: P2 = anda === undefined ? [recto ? -20 : -34 - 82 * lim(inc), -22] : pisada(anda), pT: P2 = anda === undefined ? [recto ? 26 : 34, -22] : pisada(anda + 0.5);
  const kD = dobla(C, pD, 92, 92, 1), kT = dobla(C, pT, 92, 92, 1), W = Math.sin(f * 0.8);
  const m: [P2, P2] = manos ? [loc(manos[0]), loc(manos[1])] : anda !== undefined ? [[H[0] - 92 * Math.cos(anda * 6.28), -230 + sube], [H[0] + 92 * Math.cos(anda * 6.28), -230 + sube]] : [[H[0] - 26, -150], [H[0] + 44, -152]];
  const hb: P2 = [H[0] - 4, H[1] + 20], brazo = (q: P2, dy = 0) => { const c = dobla([hb[0], hb[1] + dy], q, 112, 112, -1); return lin([hb[0], hb[1] + dy], c, q); };
  const bota = ([a, b]: P2) => `M${n1(a + 20)},${n1(b - 26)} L${n1(a + 22)},${n1(b + 20)} H${n1(a - 54)} Q${n1(a - 56)},${n1(b - 8)} ${n1(a - 20)},${n1(b - 14)} Z`;
  const manga = bata ? '#FFFFFF' : ropa.abrigo;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${flip} 1)`}>
      {parte !== 'brazos' && <g>
        <Dib q={[{d: lin([C[0] + 10, C[1]], kT, pT), c: tinte(ropa.pantalon, '#1B2040', 0.3), w: 54}, {d: bota(pT), c: '#4A3140'}]} />
        <Dib q={[{d: brazo(m[1], 4), c: tinte(manga, '#1B2040', 0.22), w: 40}]} />
        <Dib q={[{d: lin(C, kD, pD), c: ropa.pantalon, w: 58}, {d: bota(pD), c: '#5A3A4A'}]} />
        <Dib q={[{d: `M${n1(C[0] - 52)},${n1(C[1] + (bata ? 86 : 22))} L${n1(H[0] - 62)},${n1(H[1] + 6)} Q${n1(H[0])},${n1(H[1] - 34)} ${n1(H[0] + 56)},${n1(H[1] + 12)} L${n1(C[0] + 56)},${n1(C[1] + (bata ? 92 : 28))} Z`, c: manga}]} />
        {bata && <path d={`M${n1(H[0] - 34)},${n1(H[1] - 4)} L${n1(H[0] - 40)},${n1(H[1] + 70)} L${n1(C[0] - 30)},${n1(C[1] + 78)}`} stroke={T} strokeWidth={6} fill="none" />}
        {!bata && <path d={`M${n1(mez(H[0], C[0], 0.55) - 56)},${n1(mez(H[1], C[1], 0.55) + 4)} L${n1(mez(H[0], C[0], 0.55) + 54)},${n1(mez(H[1], C[1], 0.55) + 10)}`} stroke={tinte(ropa.abrigo, '#1B2040', 0.28)} strokeWidth={14} />}
        <g transform={`translate(${n1(H[0] + 14)} ${n1(H[1] - 88)}) rotate(${n1(giro ?? 8 * inc + W * 1.6)})`}><Cabeza x={0} y={0} esc={1} piel={ropa.piel} pelo={ropa.pelo} estilo={ropa.estilo ?? 'corto'} ojos={gesto.ojos ?? 'fuerza'} boca={gesto.boca ?? 'dientes'} mira={gesto.mira} suda={gesto.suda} cierre={gesto.cierre} f={f} />{tocado ?? (!bata && <Gorro c={ropa.gorro} />)}</g>
      </g>}
      {parte !== 'cuerpo' && <g><Dib q={[{d: brazo(m[0]), c: manga, w: 44}]} /><Mano x={m[1][0]} y={m[1][1]} g={190} piel={ropa.piel} e={1.05} /><Mano x={m[0][0]} y={m[0][1]} g={175} piel={ropa.piel} e={1.15} /></g>}
    </g>
  );
};

// ------------------------------------------------------------------ ella
export const PELO = '#F6C65B', PIEL = '#F6CBA4', CHAQ = '#FF7A2F', PANT = '#C93A72', ESQ = '#E2483D';
export const pielFria = (h: number) => tinte(PIEL, '#A5C9EC', h);
export type Ella = {dx?: number; dy?: number; frio?: number; gesto?: Gesto; giro?: number; /** 1 = la mano contra el hielo; 0 = suelta, se la lleva la corriente */ mano?: number; /** escala del corazón; null = no se ve */ corazon?: number | null; parado?: number};
const CORAZON = 'M0,30 C-52,-4 -44,-46 -16,-46 C-6,-46 0,-38 0,-30 C0,-38 6,-46 16,-46 C44,-46 52,-4 0,30 Z';
export const Corazon: React.FC<{x: number; y: number; e: number; parado?: number}> = ({x, y, e, parado = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e.toFixed(3)})`}><circle r={78} cy={-8} fill={tinte('#FF9A8A', '#7FA9CF', parado)} opacity={0.35} /><Dib o={8} q={[{d: CORAZON, c: tinte('#FF3B4E', '#7389A8', parado)}]} />{parado < 0.5 && <path d="M-22,-28 Q-30,-18 -22,-8" stroke="#FFD0D0" strokeWidth={8} fill="none" strokeLinecap="round" />}</g>
);
/** cabeza de ella tumbada boca arriba, con la coronilla a la izquierda */
export const CabezaElla: React.FC<{f: number; x: number; y: number; g?: number; esc?: number; frio?: number; gesto?: Gesto; suelto?: number}> = ({f, x, y, g = -58, esc = 1, frio = 0, gesto = {}, suelto = 1}) => {
  const o = (k: number) => Math.sin(f * 0.22 - k) * 16 * suelto;
  return (
    <g>
      <Dib o={8} q={[34, 8, -20].map((d, i) => ({d: `M${n1(x - 26 * esc)},${n1(y + d * esc + 12)} C${n1(x - 90 * esc)},${n1(y + d * esc + 34 + o(i))} ${n1(x - 130 * esc)},${n1(y + d * esc + 4 + o(i + 1))} ${n1(x - (190 - i * 18) * esc)},${n1(y + d * esc + 30 + o(i + 2))}`, c: tinte(PELO, '#CFE0EE', frio * 0.45), w: 26 * esc}))} />
      <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${-esc} ${esc})`}>
        <Cabeza x={0} y={0} piel={pielFria(frio)} pelo={tinte(PELO, '#CFE0EE', frio * 0.45)} estilo="corto" ojos={gesto.ojos ?? 'susto'} boca={gesto.boca ?? 'o'} mira={gesto.mira ?? [-4, -4]} f={f} />
        {frio > 0.35 && <g stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={lim(frio * 1.6 - 0.5)}><path d="M-30,-58 V-34 M-40,-52 L-20,-40 M-40,-40 L-20,-52 M28,-60 V-38 M18,-55 L38,-43 M18,-43 L38,-55" /></g>}
      </g>
    </g>
  );
};
const Esqui: React.FC<{x: number; y: number; g: number; largo?: number}> = ({x, y, g, largo = 370}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`}><Dib o={8} q={[{d: `M-17,92 V${-largo + 34} Q-16,${-largo - 24} 2,${-largo - 40} Q20,${-largo - 22} 19,${-largo + 34} V92 Q1,104 -17,92 Z`, c: ESQ}]} /><path d={`M1,-168 V${-largo + 26}`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" /><path d="M-15,70 H17" stroke="#FFFFFF" strokeWidth={9} /></g>
);
/** dónde quedan los dos esquís (agarres) según lo que se haya movido ella */
export const agarre = (s: number): {d: [P2, P2]; i: [P2, P2]} => ({d: [[852 + s, 600], [854 + s, 520]], i: [[652 + s, 560], [622 + s, 512]]});
const Piernas: React.FC<{s: number}> = ({s}) => {
  const C: P2 = [540 + s, 1066], bota = (x: number, y: number, g: number) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${g})`}><Dib q={[{d: 'M-34,-34 H18 Q36,-34 38,-14 L42,-78 Q30,-94 8,-88 L2,-34 M-34,-34 V32 H38 V-20 Z', c: '#F4F6FB'}]} /><path d="M-30,-6 H34" stroke={T} strokeWidth={6} /></g>;
  return (
    <g>
      <Esqui x={808 + s} y={752} g={-35} /><Dib q={[{d: lin([C[0] + 8, C[1] - 6], [676 + s * 0.8, 822], [768 + s, 756]), c: tinte(PANT, '#1B2040', 0.28), w: 54}]} />{bota(768 + s, 752, -36)}
      <Esqui x={856 + s} y={814} g={2} /><Dib q={[{d: lin(C, [640 + s * 0.8, 846], [796 + s, 822]), c: PANT, w: 60}]} />{bota(806 + s, 818, 0)}
    </g>
  );
};
export const Cuerpo: React.FC<{f: number; s: number; e: Ella}> = ({f, s, e}) => {
  const b = Math.sin(f * 0.17) * 5, m = e.mano ?? 1, S: P2 = [366 + s + (e.dx ?? 0), 1098 + b + (e.dy ?? 0)], C: P2 = [540 + s, 1066], H: P2 = [266 + s + (e.dx ?? 0), 1018 + b + (e.dy ?? 0)];
  const mano: P2 = [mez(236 + s, 402 + s, m), mez(1236 + Math.sin(f * 0.2) * 14, 946, m)], codo: P2 = [mez(330 + s, 472 + s, m), mez(1190, 1040, m)], lejos: P2 = [250 + s, 1214 + Math.sin(f * 0.2 + 1) * 12];
  const manga = tinte(CHAQ, '#8FB7D8', (e.frio ?? 0) * 0.35);
  return (
    <g>
      <Dib q={[{d: lin([S[0] + 14, S[1]], [330 + s, 1176], lejos), c: tinte(manga, '#1B2040', 0.25), w: 42}]} /><Mano x={lejos[0] - 14} y={lejos[1] + 6} g={170} piel={tinte(pielFria(e.frio ?? 0), '#1B2040', 0.12)} />
      <Dib q={[{d: lin(S, C), c: manga, w: 104}]} /><path d={lin([C[0] - 46, C[1] - 44], [C[0] - 34, C[1] + 54])} stroke={tinte(manga, '#1B2040', 0.3)} strokeWidth={14} />
      <CabezaElla f={f} x={H[0]} y={H[1]} g={e.giro ?? -58} frio={e.frio} gesto={e.gesto} />
      <Dib q={[{d: lin([S[0] + 26, S[1] - 8], codo, mano), c: manga, w: 46}]} /><Mano x={mano[0]} y={mano[1] - 6} g={mez(170, 275, m)} piel={pielFria(e.frio ?? 0)} e={1.1} />
      {typeof e.corazon === 'number' && <Corazon x={S[0] + 62} y={S[1] + 2} e={e.corazon} parado={e.parado} />}
    </g>
  );
};

// ------------------------------------------------------------------ el arroyo
const TOP = 860, BAJO = 982;
export const Cielo: React.FC<{id: string; tarde?: number; /** sin montañas: en los primeros planos solo asomaría un pico suelto */ liso?: boolean}> = ({id, tarde = 0, liso}) => (
  <g><defs><linearGradient id={`${id}-c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tinte('#2F8FDA', '#3E4C9A', tarde)} /><stop offset="0.75" stopColor={tinte('#9BDCF7', '#F2A98F', tarde)} /></linearGradient></defs><rect x={-1600} y={-900} width={5200} height={liso ? 1830 : 1760} fill={`url(#${id}-c)`} />
    {!liso && <><Dib o={10} q={[{d: 'M-900,900 L-420,470 L-180,640 L120,360 L430,660 L640,520 L980,760 L1290,430 L1700,720 L2100,520 L2700,900 Z', c: tinte('#5E8FCB', '#5B5C9E', tarde)}]} />
    <path d="M-420,470 L-560,596 L-480,580 L-420,630 L-340,566 L-292,560 Z M120,360 L-40,508 L40,500 L104,560 L180,494 L268,504 Z M1290,430 L1140,572 L1216,560 L1290,620 L1370,552 L1452,546 Z M640,520 L552,584 L640,606 L734,588 Z M2100,520 L1960,606 L2100,640 L2230,600 Z" fill="#FFFFFF" /></>}</g>
);
const borde = (x0: number, x1: number, y: number, a: number, k: number) => { const n = Math.max(2, Math.round((x1 - x0) / 90)); return Array.from({length: n + 1}, (_, i) => `L${n1(mez(x0, x1, i / n))},${n1(y + (i && i < n ? (rnd(i * 3 + k) - 0.5) * a : 0))}`).join(' '); };
/** losa entre x0 y x1; `q0`/`q1`: cuánto se mete el corte por abajo en cada punta */
const Losa: React.FC<{x0: number; x1: number; q0?: number; q1?: number; bolsa?: boolean}> = ({x0, x1, q0 = 0, q1 = 0, bolsa}) => {
  const techo = bolsa ? 'L446,982 Q436,916 352,912 H190 Q104,916 94,982' : '';
  return (
    <g>
      <Dib o={9} q={[{d: `M${x0},${TOP} L${x1},${TOP} L${n1(x1 + q1 * 0.4)},${TOP + 50} L${x1 + q1},${BAJO} ${techo} L${x0 - q0},${BAJO} L${n1(x0 - q0 * 0.3)},${TOP + 60} Z`, c: '#BFE9FA'}]} />
      <g stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" opacity={0.95}>{Array.from({length: Math.floor((x1 - x0) / 150)}, (_, i) => { const x = x0 + 60 + i * 150, y = TOP + 34; return bolsa && x > 60 && x < 420 ? null : <path key={i} d={`M${n1(x + 40)},${y + 6} l-34,52 M${n1(x + 74)},${y + 22} l-20,30`} />; })}</g>
      <Dib o={9} q={[{d: `M${x0 - 4},${TOP + 14} ${borde(x0 - 4, x1 + 4, TOP - 18, 18, 1)} L${x1 + 4},${TOP + 14} ${borde(x1 + 4, x0 - 4, TOP + 12, 12, 5)} Z`, c: '#FFFFFF'}]} />
    </g>
  );
};
export type Gente = {ropa: Ropa; lado: 'd' | 'i'; dx?: number; k?: number; anda?: number; gesto?: Gesto; inc?: number};
export type PropsArroyo = {f: number; id: string; /** > 0 ganan los que tiran; < 0 gana la corriente */ s?: number; ella?: Ella | null; gente?: Gente[]; agujero?: boolean; piernas?: boolean; /** hueco de rescate, aguas abajo (0-1) */ hueco?: number;
  bolsa?: boolean; vel?: number; flechas?: number; tarde?: number; encima?: React.ReactNode; detras?: React.ReactNode; aire?: number; liso?: boolean};
export const DOS: Gente[] = [{ropa: VERDE, lado: 'd'}, {ropa: MORADO, lado: 'i'}];
export const Arroyo: React.FC<PropsArroyo> = ({f, id, s = 0, ella = {}, gente = DOS, agujero = true, piernas = true, hueco = 0, bolsa = true, vel = 15, flechas = 0, tarde = 0, encima, detras, aire = 0, liso}) => {
  const g = agarre(s);
  const quien = gente.map((p) => { const k = p.k ?? 1, d = p.lado === 'd', x = (d ? 1012 : 452) + s * 0.8 + (p.dx ?? 0), h = d ? g.d : g.i, libre: [P2, P2] = d ? [[x - 120, 610], [x - 100, 580]] : [[x + 120, 610], [x + 100, 580]];
    return {p, x, flip: (d ? 1 : -1) as 1 | -1, manos: (p.anda !== undefined && k <= 0 ? undefined : h.map((q, i) => [mez(libre[i][0], q[0], k), mez(libre[i][1], q[1], k)])) as [P2, P2] | undefined}; });
  const pers = (parte: 'cuerpo' | 'brazos') => quien.map(({p, x, flip, manos}, i) => <Persona key={i} f={f + i * 5} x={x} flip={flip} ropa={p.ropa} manos={manos} anda={p.anda} inc={p.inc ?? 0.85} gesto={p.gesto ?? {suda: true}} parte={parte} />);
  return (
    <g>
      <defs><linearGradient id={`${id}-a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA0DC" /><stop offset="1" stopColor="#123F7C" /></linearGradient><linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA0DC" stopOpacity={0.55} /><stop offset="1" stopColor="#3AA0DC" stopOpacity={0} /></linearGradient></defs>
      <Cielo id={id} tarde={tarde} liso={liso} />{detras}
      <rect x={-1600} y={TOP + 40} width={5200} height={680} fill={`url(#${id}-a)`} />
      {/* corriente: rayas que van hacia la izquierda */}
      <g strokeLinecap="round" stroke="#9FDCF8">{Array.from({length: 12}, (_, i) => { const y = 1030 + ((i * 47) % 340), l = 90 + rnd(i) * 150, x = 1500 - ((rnd(i + 3) * 1900 + f * vel * (0.7 + rnd(i + 8) * 0.6)) % 1900); return <path key={i} d={`M${n1(x)},${y} q${n1(l / 4)},-12 ${n1(l / 2)},0 t${n1(l / 2)},0`} fill="none" strokeWidth={9} opacity={0.75} />; })}</g>
      {/* fondo de piedras */}
      <Dib o={9} q={[{d: 'M-1600,1480 H3600 V2600 H-1600 Z', c: '#22355F'}, ...Array.from({length: 24}, (_, i) => { const x = -1100 + i * 145 + rnd(i) * 50, r = 52 + rnd(i + 4) * 46; return {d: `M${n1(x - r)},1500 Q${n1(x - r)},${n1(1500 - r * 1.1)} ${n1(x)},${n1(1500 - r * 1.05)} Q${n1(x + r)},${n1(1500 - r)} ${n1(x + r)},1500 Z`, c: i % 3 ? '#5D77A6' : '#7C93BC'}; })]} />
      <rect x={-1600} y={1496} width={5200} height={1200} fill="#22355F" />{Array.from({length: 30}, (_, i) => <ellipse key={i} cx={-1500 + i * 150 + rnd(i) * 80} cy={1590 + rnd(i + 6) * 420} rx={34 + rnd(i + 2) * 40} ry={20 + rnd(i + 9) * 18} fill="#2E4576" />)}
      {/* la bolsa de aire */}
      {bolsa && <g><path d="M94,982 Q104,908 190,904 H352 Q436,908 446,982 Q440,1034 384,1038 H156 Q100,1034 94,982 Z" fill={tinte('#EFFCFF', '#FFF3B0', aire)} /></g>}
      {ella && <Cuerpo f={f} s={s} e={ella} />}
      {/* el agua por delante: le tapa media cara */}
      {bolsa && <g><path d={`M98,${n1(1034 + Math.sin(f * 0.2) * 4)} Q180,${n1(1022 + Math.sin(f * 0.26) * 6)} 270,1034 T442,${n1(1034 + Math.sin(f * 0.23) * 4)} L420,1130 H120 Z`} fill={`url(#${id}-v)`} /><path d={`M100,${n1(1034 + Math.sin(f * 0.2) * 4)} Q180,${n1(1022 + Math.sin(f * 0.26) * 6)} 270,1034 T440,${n1(1034 + Math.sin(f * 0.23) * 4)}`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} /></g>}
      {/* flechas de la corriente */}
      {flechas > 0 && [[700, 1180], [420, 1290], [900, 1310]].map(([x, y], i) => { const u = ((f + i * 9) % 26) / 26; return <g key={i} opacity={flechas * Math.sin(u * Math.PI)} transform={`translate(${n1(x + 120 - u * 260)} ${y})`}><Dib o={8} q={[{d: 'M0,0 L70,-54 V-24 H190 V24 H70 V54 Z', c: '#FFFFFF'}]} /></g>; })}
      {/* losa */}
      {agujero ? <Losa x0={748} x1={2700} q0={-34} /> : null}
      {hueco > 0 ? <g><Losa x0={-1500} x1={-190} q1={20} /><Losa x0={mez(-190, 70, hueco)} x1={agujero ? 588 : 2700} q1={agujero ? -40 : 0} /></g> : <Losa x0={-1500} x1={agujero ? 588 : 2700} q1={agujero ? -40 : 0} bolsa={bolsa} />}
      {pers('cuerpo')}
      {agujero && piernas && ella && <Piernas s={s} />}
      {agujero && <path d={`M560,${n1(1000 + Math.sin(f * 0.3) * 4)} q26,-14 52,0 t52,0 t52,0 t52,0`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />}
      {pers('brazos')}{encima}
    </g>
  );
};
export {cur, lin, circ, Nube};
