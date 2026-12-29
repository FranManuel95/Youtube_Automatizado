// Short 34: la osa que volvió (Montana, 1-oct-2016). El decorado: un sendero entre pinos, siempre el mismo. `d` 0 = el claro del primer ataque; 1 = el bosque cerrado del segundo.
// Él es lo único azul; la osa, lo más oscuro y siempre a la derecha. Desde que atraviesa el espray lleva el hocico naranja: así se la reconoce al volver.
// Nada de sangre ni heridas: mangas rotas y tierra. Personas genéricas.
import React from 'react';
import {Abierta, Boca, Cabeza, Dib, Mano, Ojos, P2, T, circ, lin} from './piloto_planos';
import {dobla} from './hielo_set';
import {Medio, PropsCuerpo, Quien} from './niagara_set';
import {lim, mez, n1, rnd, tinte} from './pintura';

export const AZUL = '#2492FF', FORRO = '#FFF3DC', SUELO = 1300, SPRAY = '#FF9A3C';
export const PELO = '#8C5A38', LOMO = '#BE8653', HOC = '#E3BE92', UNA = '#FFF3DC', BOCA_R = '#7A1F2C';

// ------------------------------------------------------------------ bosque
/** pino recortado: tres faldones; y = pie; alto ≈ 560·e */
export const Pino: React.FC<{x: number; y: number; e?: number; c: string; tr?: string; o?: number; g?: number}> = ({x, y, e = 1, c, tr = '#7A4E3A', o = 8, g = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Dib o={o} q={[{d: 'M-24,0 V-120 H24 V0 Z', c: tr}, {d: 'M-150,-84 Q-70,-150 -40,-260 H40 Q70,-150 150,-84 Q76,-54 0,-84 Q-76,-54 -150,-84 Z', c}, {d: 'M-116,-220 Q-54,-290 -30,-380 H30 Q54,-290 116,-220 Q58,-196 0,-222 Q-58,-196 -116,-220 Z', c}, {d: 'M-84,-344 Q-24,-430 0,-560 Q24,-430 84,-344 Q42,-322 0,-346 Q-42,-322 -84,-344 Z', c}]} />
    <path d="M-104,-94 Q-52,-78 0,-104 M-78,-230 Q-40,-216 0,-240" stroke={tinte(c, T, 0.24)} strokeWidth={13} fill="none" strokeLinecap="round" /></g>
);
/** tronco grande de primer término, sin copa */
export const Tronco: React.FC<{x: number; w?: number; c: string; y?: number}> = ({x, w = 120, c, y = 1330}) => (
  <g><Dib o={9} q={[{d: `M${x - w / 2},-900 H${x + w / 2} L${x + w * 0.56},${y - 70} Q${x + w * 0.7},${y - 10} ${x + w * 1.05},${y} H${x - w * 1.05} Q${x - w * 0.7},${y - 10} ${x - w * 0.56},${y - 70} Z`, c}]} />
    <g stroke={tinte(c, T, 0.3)} strokeWidth={11} strokeLinecap="round">{Array.from({length: 11}, (_, i) => <path key={i} d={`M${n1(x + (rnd(i + x) - 0.5) * w * 0.7)},${n1(-200 + i * 128 + rnd(i) * 60)} v${n1(46 + rnd(i + 4) * 60)}`} />)}</g></g>
);
export const Mata: React.FC<{x: number; y: number; e?: number; c: string; mueve?: number}> = ({x, y, e = 1, c, mueve = 0}) => (
  <g transform={`translate(${n1(x + mueve)} ${n1(y)}) scale(${e})`}><Dib q={[{d: circ(-92, -50, 62), c}, {d: circ(88, -46, 58), c}, {d: circ(0, -92, 84), c}, {d: 'M-150,0 Q-150,-50 -90,-60 H90 Q150,-50 146,0 Z', c}]} /><path d="M-60,-92 l16,-26 M-6,-120 l16,-26 M52,-84 l14,-24 M-24,-52 l14,-22" stroke={tinte(c, T, 0.28)} strokeWidth={11} strokeLinecap="round" /></g>
);
export const pinoC = (d: number, k: 0 | 1 | 2 = 0) => tinte(['#3F9A68', '#66B384', '#9CCFAE'][k], ['#235864', '#3D7A7E', '#6B9FA0'][k], d);
export type PropsBosque = {f: number; id: string; d?: number; children?: React.ReactNode; delante?: React.ReactNode; /** sin pinos de fondo: para los primeros planos */ liso?: boolean; /** desplaza los árboles cercanos y lejanos (travelling) */ corre?: number; troncos?: number[]; matas?: boolean; hueco?: P2};
export const Bosque: React.FC<PropsBosque> = ({f, id, d = 0, children, delante, liso, corre = 0, troncos = [], matas = true, hueco}) => {
  const fila = (n: number, sep: number, y: number, e: number, k: 0 | 1 | 2, par: number, s: number) => <g>{Array.from({length: n}, (_, i) => { const x = ((((i * sep + corre * par) % (n * sep)) + n * sep) % (n * sep)) - 620 + rnd(i + s) * sep * 0.4; return hueco && k < 2 && x > hueco[0] && x < hueco[1] ? null : <Pino key={i} x={x} y={y + rnd(i + s + 9) * 26} e={e * (0.82 + rnd(i * 3 + s) * 0.4)} c={pinoC(d, k)} tr={tinte('#8A5A3C', '#4A3850', d)} o={k === 2 ? 6 : 8} />; })}</g>;
  return (
    <g>
      <defs><linearGradient id={`${id}-ci`} gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="1200"><stop offset="0" stopColor={tinte('#A9DCE8', '#44608F', d)} /><stop offset="1" stopColor={tinte('#FFF1CF', '#C6DCC9', d)} /></linearGradient></defs>
      <rect x={-1600} y={-1500} width={4400} height={3000} fill={`url(#${id}-ci)`} />
      {!liso && <g>
        <Dib o={6} q={[{d: 'M-900,1130 L-520,640 L-330,800 L-40,470 L190,720 L420,560 L700,860 L980,600 L1260,820 L1500,640 L2000,1130 Z', c: tinte('#C9DCE6', '#7E94B4', d)}]} />
        <path d="M-40,470 L34,552 L-10,590 L-52,556 L-96,584 L-116,556 Z M980,600 L1046,652 L1000,690 L962,654 L920,684 L918,656 Z M420,560 L486,622 L440,650 L400,618 L352,648 L356,628 Z" fill="#FFFFFF" />
        {fila(18, 150, 1150, 0.86, 2, 0.25, 3)}{fila(13, 230, 1210, 1.36, 1, 0.5, 20)}</g>}
      <rect x={-1600} y={1180} width={4400} height={1700} fill={tinte('#A6D67F', '#5E9A7C', d)} /><path d="M-1600,1180 H2800" stroke={T} strokeWidth={8} />
      {!liso && fila(10, 350, 1236, 1.9, 0, 1, 40)}
      {/* el sendero */}
      <path d={`M-1600,1262 Q-1000,1236 -400,1256 T600,1250 T1700,1256 T2800,1250 V1560 Q2200,1530 1500,1552 T300,1548 T-900,1556 T-1600,1550 Z`} fill={tinte('#F3DAAA', '#D3C4A2', d)} stroke={T} strokeWidth={8} />
      <g fill={tinte('#DDBB82', '#A99A84', d)}>{Array.from({length: 30}, (_, i) => { const w = 4400, x = ((((rnd(i) * w + corre) % w) + w) % w) - 1600; return <ellipse key={i} cx={n1(x)} cy={n1(1300 + rnd(i + 30) * 220)} rx={n1(12 + rnd(i + 7) * 22)} ry={7} />; })}</g>
      <g stroke={tinte('#6DAE52', '#3D7466', d)} strokeWidth={11} strokeLinecap="round">{Array.from({length: 34}, (_, i) => { const w = 4400, x = ((((i * 130 + rnd(i) * 70 + corre) % w) + w) % w) - 1600, y = i % 3 ? 1620 + rnd(i + 5) * 420 : 1236; return <path key={i} d={`M${n1(x)},${n1(y)} l-10,-28 M${n1(x + 14)},${n1(y)} l7,-32`} />; })}</g>
      {matas && !liso && [-420, 1240, 1560].map((x, i) => <Mata key={x} x={x + corre * 1.05} y={1262} e={0.9 + i * 0.12} c={pinoC(d, 0)} />)}
      {troncos.map((x) => <Tronco key={x} x={x + corre * 1.2} w={150} c={tinte('#8A5A3C', '#57405A', d)} />)}
      {children}{delante}
    </g>
  );
};
export const Sombra: React.FC<{x: number; y?: number; rx: number; o?: number}> = ({x, y = SUELO + 6, rx, o = 0.22}) => <ellipse cx={n1(x)} cy={y} rx={n1(rx)} ry={n1(rx * 0.1 + 8)} fill={T} opacity={o} />;
/** fondo liso de primer plano: dos bandas oscuras de bosque */
export const FondoO: React.FC<{c?: string; c2?: string}> = ({c = '#3D7A7E', c2 = '#235864'}) => <g><rect x={-700} y={-700} width={2500} height={3400} fill={c} /><path d="M-700,-700 H1800 V120 Q1300,300 900,180 T100,240 T-700,160 Z M-700,2700 V1720 Q-100,1600 400,1720 T1800,1660 V2700 Z" fill={c2} /></g>;

// ------------------------------------------------------------------ la osa
export type Animo = 'duro' | 'curioso' | 'alerta';
/** cabeza de perfil, mira a la izquierda; origen = centro del cráneo (r ≈ 105); hocico hasta x = -222. `abre` en grados */
export const CabezaO: React.FC<{x: number; y: number; g?: number; e?: number; abre?: number; animo?: Animo; mira?: P2; mancha?: boolean; oreja?: number; pelo?: string; cria?: boolean; cuello?: P2; parpado?: boolean; os?: string}> = ({x, y, g = 0, e = 1, abre = 0, animo = 'duro', mira = [-5, 5], mancha, oreja = 0, pelo = PELO, cria, cuello, parpado}) => {
  const a = (abre * Math.PI) / 180, H: P2 = [-26, 42], P = (px: number, py: number): P2 => { const u = px - H[0], v = py - H[1]; return [H[0] + u * Math.cos(-a) - v * Math.sin(-a), H[1] + u * Math.sin(-a) + v * Math.cos(-a)]; };
  const q = (px: number, py: number) => P(px, py).map(n1).join(','), os = tinte(pelo, T, 0.28), hoc = cria ? '#EBCDA4' : HOC;
  return (
    <g>
      {cuello && <Dib q={[{d: lin(cuello, [x + (cria ? 8 : 34), y + 14]), c: pelo, w: 206 * e}]} />}
      {cuello && !cria && <path d={lin([cuello[0] + 4, cuello[1]], [cuello[0] + 44, cuello[1] + 6])} stroke={pelo} strokeWidth={226} strokeLinecap="round" />}
      <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`} strokeLinecap="round" strokeLinejoin="round">
        <Dib q={[{d: circ(-26, -106, 33), c: os}]} />
        {/* boca por dentro, quijada y dientes de abajo */}
        {abre > 1 && <g><path d={`M-20,26 L-196,30 L${q(-178, 46)} L${q(-60, 74)} Z`} fill={BOCA_R} stroke={T} strokeWidth={10} /><path d={`M-46,48 Q${q(-100, 34)} ${q(-150, 40)}`} stroke="#F0797F" strokeWidth={20} fill="none" /></g>}
        <Dib q={[{d: `M${q(6, 34)} L${q(-160, 40)} Q${q(-194, 42)} ${q(-184, 62)} Q${q(-146, 88)} ${q(-86, 88)} Q${q(-20, 88)} ${q(20, 70)} Z`, c: tinte(hoc, T, 0.12)}]} />
        {abre > 6 && [[-164, 46, 32], [-136, 42, 17], [-114, 42, 17]].map(([px, , l], i) => <path key={i} d={`M${q(px - 11, 44)} L${q(px, 44 - l)} L${q(px + 11, 44)} Z`} fill="#FFFFFF" stroke={T} strokeWidth={5} />)}
        <Dib q={[{d: 'M84,-66 Q36,-134 -42,-110 Q-84,-94 -100,-54 Q-150,-54 -196,-38 Q-226,-24 -220,12 Q-214,38 -182,40 L-92,44 Q-20,96 66,88 Q132,40 84,-66 Z', c: pelo}]} />
        <path d="M-100,-46 Q-150,-48 -194,-32 Q-216,-20 -212,10 Q-208,30 -182,33 L-92,37 Q-70,-6 -100,-46 Z" fill={hoc} />
        {mancha && <path d="M-100,-46 Q-150,-48 -194,-32 Q-216,-20 -212,10 Q-190,22 -176,4 Q-160,28 -142,8 Q-124,26 -108,6 Q-84,2 -84,-20 Q-88,-36 -100,-46 Z" fill={SPRAY} />}
        {abre > 6 && [[-190, 38], [-158, 18], [-134, 18], [-110, 18]].map(([px, l], i) => <path key={i} d={`M${px - 11},34 L${px},${34 + l} L${px + 11},35 Z`} fill="#FFFFFF" stroke={T} strokeWidth={5} />)}
        <path d="M-186,38 L-92,42 Q-64,46 -46,30" stroke={T} strokeWidth={8} fill="none" />
        <path d="M-226,-20 Q-224,-44 -192,-42 Q-176,-40 -184,-20 Q-196,-2 -212,-4 Q-226,-6 -226,-20 Z" fill={T} /><path d="M-212,-30 q8,-6 18,-3" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />
        {parpado ? <path d="M-84,-34 q17,12 34,0" stroke={T} strokeWidth={9} fill="none" /> : <g><circle cx={-66} cy={-36} r={19} fill="#fff" stroke={T} strokeWidth={7} /><circle cx={-66 + mira[0]} cy={-36 + mira[1]} r={9} fill={T} /></g>}
        {[T, os].map((c, i) => <path key={i} d={animo === 'duro' ? 'M-84,-50 L-40,-66' : animo === 'alerta' ? 'M-84,-72 Q-64,-82 -46,-72' : 'M-84,-62 Q-64,-70 -46,-62'} stroke={c} strokeWidth={i ? 13 : 25} fill="none" />)}
        <g transform={`rotate(${n1(oreja)} 40 -84)`}><Dib q={[{d: circ(44, -104, 41), c: pelo}]} /><circle cx={40} cy={-100} r={22} fill={LOMO} /></g>
        <path d="M44,20 l20,18 M22,40 l20,18 M64,-8 l18,16" stroke={os} strokeWidth={9} />
      </g>
    </g>
  );
};
/** pata: pie ancho con uñas largas */
const Pie: React.FC<{x: number; y: number; c: string; e?: number; g?: number}> = ({x, y, c, e = 1, g = 0}) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Dib q={[{d: 'M58,2 Q74,-52 22,-74 H-30 Q-92,-56 -92,-6 Q-92,2 -80,2 Z', c}]} />{[-84, -58, -32].map((k, i) => <path key={k} d={`M${k + 14},-22 Q${k - 12},-22 ${k - 24},${6 + i * 0} Q${k - 2},-2 ${k + 14},-2 Z`} fill={UNA} stroke={T} strokeWidth={5} strokeLinejoin="round" />)}</g>;
export type PropsOsa = {f: number; x: number; y?: number; e?: number; flip?: 1 | -1; /** centro del cráneo y giro, desde el suelo bajo los hombros */ cab?: [number, number, number]; abre?: number; animo?: Animo; mira?: P2; mancha?: boolean; oreja?: number; parpado?: boolean; /** pies: delantero de este lado, delantero del otro, trasero de este lado, trasero del otro */ pies?: [P2, P2, P2, P2]; anda?: number; parte?: 'cuerpo' | 'cabeza'; cria?: boolean; resp?: number; g?: number};
/** la osa a cuatro patas, mira a la izquierda; origen = suelo bajo los hombros; joroba a ≈ 640. `parte`: 'cuerpo' va detrás de él y 'cabeza' (con la pata de delante), por encima */
export const Osa: React.FC<PropsOsa> = ({f, x, y = SUELO, e = 1, flip = 1, cab, abre = 0, animo = 'duro', mira, mancha, oreja, parpado, pies = [[-30, 0], [96, 0], [470, 0], [560, 0]], anda, parte, cria, resp = 1, g = 0}) => {
  const pelo = cria ? '#A8703F' : PELO, os = tinte(pelo, T, 0.28), re = Math.sin(f * 0.17) * 6 * resp, w = anda === undefined ? null : anda * Math.PI * 2;
  const paso = (p: P2, k: number): P2 => (w === null ? p : [p[0] + Math.cos(w + k) * 74, p[1] - Math.max(0, Math.sin(w + k)) * 60]);
  const F = [paso(pies[0], 0), paso(pies[1], Math.PI), paso(pies[2], Math.PI * 0.8), paso(pies[3], -0.2 * Math.PI)], C = cab ?? [-196, -430, -6], bo = w === null ? 0 : Math.sin(w * 2) * 8;
  const del = (p: P2, l: boolean) => { const a: P2 = [l ? 70 : 10, -350 + re], b: P2 = [p[0] + 8, p[1] - 62], c = dobla(a, b, 154, 150, -1), col = l ? os : pelo; return <g><Dib q={[{d: lin(a, c, b), c: col, w: 116}, {d: lin(a, c), c: col, w: 142}]} /><Pie x={p[0]} y={p[1]} c={col} /></g>; };
  const tra = (p: P2, l: boolean) => { const a: P2 = [l ? 540 : 500, -300], b: P2 = [p[0] + 30, p[1] - 62], c = dobla(a, b, 136, 130, 1), col = l ? os : pelo; return <g><Dib q={[{d: lin(a, c, b), c: col, w: 122}, {d: lin(a, c), c: col, w: 178}]} /><Pie x={p[0] + 14} y={p[1]} c={col} /></g>; };
  return (
    <g transform={`translate(${n1(x)} ${n1(y + bo * e)}) scale(${n1(flip * e * 1000)}e-3 ${e}) rotate(${n1(g)})`} strokeLinecap="round" strokeLinejoin="round">
      {parte !== 'cabeza' && <g>
        {del(F[1], true)}{tra(F[3], true)}
        <Dib q={[{d: circ(628, -440, 34), c: pelo}, {d: `M-126,-330 Q-140,-470 -64,-560 Q-2,${n1(-660 + re)} 126,${n1(-650 + re)} Q230,${n1(-636 + re)} 324,-576 Q470,-590 566,-500 Q650,-410 610,-256 Q540,-176 400,-206 Q210,-176 70,-202 Q-104,-216 -126,-330 Z`, c: pelo}]} />
        <path d={`M-52,-560 Q4,${n1(-650 + re)} 126,${n1(-640 + re)} Q226,${n1(-628 + re)} 322,-567 Q466,-580 558,-494 Q604,-446 606,-386 Q560,-470 470,-486 L446,-456 L418,-496 L380,-452 L348,-494 L304,-450 L270,-502 L226,-458 L190,-510 L140,-470 L106,-520 L56,-486 L30,-534 L-12,-506 Z`} fill={cria ? '#D3A06A' : LOMO} />
        <path d="M170,-330 l24,26 M250,-300 l24,26 M330,-330 l24,26 M400,-290 l22,24" stroke={os} strokeWidth={10} />
        {tra(F[2], false)}{parte === 'cuerpo' ? null : del(F[0], false)}</g>}
      {parte === 'cabeza' && del(F[0], false)}
      {parte !== 'cuerpo' && <CabezaO x={C[0]} y={C[1] + re * 0.5} g={C[2]} e={cria ? 1.42 : 1.12} abre={abre} animo={animo} mira={mira} mancha={mancha} oreja={oreja} parpado={parpado} pelo={pelo} cria={cria} cuello={[mez(16, C[0], 0.12), -452 + re]} />}
    </g>
  );
};
export const Osezno: React.FC<Omit<PropsOsa, 'cria'>> = (p) => <Osa animo="curioso" {...p} cria e={(p.e ?? 1) * 0.42} />;
/** cabeza de frente; origen = entre los ojos; alto ≈ 330. `boca` 0 cerrada - 1 rugido */
export const CabezaF: React.FC<{x: number; y: number; e?: number; g?: number; boca?: number; animo?: Animo; mira?: P2; mancha?: boolean; oreja?: number; parpado?: number}> = ({x, y, e = 1, g = 0, boca = 0, animo = 'duro', mira = [0, 5], mancha, oreja = 0, parpado = 0}) => { const os = tinte(PELO, T, 0.28), b = lim(boca), jy = 118 + b * 66; return (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`} strokeLinecap="round" strokeLinejoin="round">
    {[-1, 1].map((k) => <g key={k} transform={`rotate(${n1(k * oreja)} ${k * 100} -80)`}><Dib q={[{d: circ(k * 118, -112, 46), c: PELO}]} /><circle cx={k * 116} cy={-108} r={25} fill={LOMO} /></g>)}
    <Dib q={[{d: `M-146,-30 Q-152,-158 0,-164 Q152,-158 146,-30 Q172,34 118,92 Q84,${n1(jy + 34)} 0,${n1(jy + 38)} Q-84,${n1(jy + 34)} -118,92 Q-172,34 -146,-30 Z`, c: PELO}]} />
    <path d="M-60,-152 Q0,-166 60,-152 L42,-112 L20,-136 L0,-104 L-20,-136 L-42,-112 Z" fill={LOMO} />
    <path d={`M-86,46 Q-84,-18 0,-22 Q84,-18 86,46 Q92,${n1(jy - 10)} 0,${n1(jy + 24)} Q-92,${n1(jy - 10)} -86,46 Z`} fill={HOC} />
    {mancha && <path d="M-86,46 Q-84,-18 0,-22 Q84,-18 86,46 Q84,72 66,58 Q50,86 34,62 Q14,90 0,64 Q-18,92 -34,62 Q-52,84 -66,58 Q-84,72 -86,46 Z" fill={SPRAY} />}
    {b > 0.05 ? <g><path d={`M-68,62 Q-34,48 0,62 Q34,48 68,62 Q82,${n1(62 + b * 62)} 44,${n1(66 + b * 98)} Q0,${n1(78 + b * 106)} -44,${n1(66 + b * 98)} Q-82,${n1(62 + b * 62)} -68,62 Z`} fill={BOCA_R} stroke={T} strokeWidth={9} /><ellipse cx={0} cy={n1(62 + b * 82)} rx={30} ry={n1(8 + b * 20)} fill="#F0797F" />
      {[-46, 46].map((k) => <path key={k} d={`M${k - 13},58 L${k * 0.94},${n1(58 + b * 46)} L${k + 13},58 Z`} fill="#fff" stroke={T} strokeWidth={5} />)}{[-20, 0, 20].map((k) => <path key={k} d={`M${k - 9},60 L${k},${n1(60 + b * 18)} L${k + 9},60 Z`} fill="#fff" stroke={T} strokeWidth={4} />)}{[-34, 34].map((k) => <path key={k} d={`M${k - 11},${n1(66 + b * 90)} L${k},${n1(66 + b * 52)} L${k + 11},${n1(66 + b * 90)} Z`} fill="#fff" stroke={T} strokeWidth={5} />)}</g>
      : <path d="M0,46 V70 M-54,88 Q-30,96 0,72 Q30,96 54,88" stroke={T} strokeWidth={9} fill="none" />}
    <path d="M-42,12 Q-40,-16 0,-16 Q40,-16 42,12 Q34,44 0,48 Q-34,44 -42,12 Z" fill={T} /><path d="M-22,-2 q14,-7 30,-3" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />
    {[-66, 66].map((k) => <g key={k}><circle cx={k} cy={-46} r={21} fill="#fff" stroke={T} strokeWidth={8} /><circle cx={k + mira[0]} cy={-46 + mira[1]} r={9.5} fill={T} />{parpado > 0 && <path d={`M${k - 23},-46 A23,23 0 0 1 ${k + 23},-46 Z`} fill={PELO} stroke={T} strokeWidth={7} transform={`translate(0 ${n1(-8 + parpado * 12)})`} />}
      {[T, os].map((c, i) => <path key={i} d={animo === 'duro' ? `M${k - Math.sign(k) * -32},-88 L${k - Math.sign(k) * 34},-62` : `M${k - 32},-86 Q${k},-102 ${k + 32},-86`} stroke={c} strokeWidth={i ? 15 : 30} fill="none" />)}</g>)}
  </g>); };
/** la osa de frente, viniendo: `galope` = fase */
export const OsaFrente: React.FC<{f: number; x: number; y: number; e: number; boca?: number; mancha?: boolean; galope?: number; animo?: Animo; cy?: number}> = ({x, y, e, boca = 0, mancha, galope = 0, animo, cy = 0}) => { const s = Math.sin(galope * Math.PI * 2), os = tinte(PELO, T, 0.28); const pata = (k: 1 | -1) => { const up = Math.max(0, k * s) * 120; return <g key={k}><Dib q={[{d: lin([k * 120, -330], [k * (170 + up * 0.2), -180 - up * 0.5], [k * 150, -56 - up]), c: PELO, w: 118}]} /><g transform={`translate(${k * 150} ${n1(-10 - up)})`}><Dib q={[{d: 'M-74,6 Q-82,-66 0,-72 Q82,-66 74,6 Q0,26 -74,6 Z', c: PELO}]} />{[-46, -16, 16, 46].map((u) => <path key={u} d={`M${u - 12},-6 L${u},34 L${u + 12},-6 Z`} fill={UNA} stroke={T} strokeWidth={5} strokeLinejoin="round" />)}</g></g>; }; return (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    {[-1, 1].map((k) => <Dib key={k} q={[{d: lin([k * 150, -260], [k * 216, -60 - Math.max(0, -k * s) * 40]), c: os, w: 120}]} />)}
    <Dib q={[{d: 'M-270,-330 Q-270,-660 0,-690 Q270,-660 270,-330 Q230,-170 0,-160 Q-230,-170 -270,-330 Z', c: PELO}]} /><path d="M-196,-560 Q-110,-672 0,-680 Q110,-672 196,-560 L150,-590 L112,-540 L70,-600 L30,-548 L0,-604 L-30,-548 L-70,-600 L-112,-540 L-150,-590 Z" fill={LOMO} />
    {pata(-1)}{pata(1)}<CabezaF x={0} y={-420 + s * 16 + cy} e={1.12} boca={boca} mancha={mancha} animo={animo} /></g>); };

// ------------------------------------------------------------------ él
export const HOMBRE: Quien = {camisa: AZUL, pantalon: '#505A7C', piel: '#F2BE96', pelo: '#5A3324', estilo: 'corto', cab: 1, h: 156, w: 68, largo: true, manga: true, zapato: '#8A4B2E'};
export type Gesto = {ojos?: Ojos; boca?: Boca; mira?: P2; suda?: boolean; cierre?: number};
/** tierra en la cara */
export const Tierra: React.FC = () => <g stroke="#A9764A" strokeWidth={10} strokeLinecap="round" opacity={0.85}><path d="M-52,18 l12,10 M22,14 l18,8 M24,30 l12,5 M-20,-54 l20,-4" /></g>;
/** desgarrón de la manga: el forro claro asoma en pico */
export const Roto: React.FC<{x: number; y: number; g?: number; e?: number}> = ({x, y, g = 0, e = 1}) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><path d="M-30,-9 L-16,-17 L-4,-10 L8,-19 L18,-9 L31,-12 L24,4 L30,13 L12,10 L2,18 L-10,9 L-22,15 L-20,2 Z" fill={FORRO} stroke={T} strokeWidth={5} strokeLinejoin="round" /></g>;
/** correas de la mochila, para el pecho de `Medio` */
const Correas: React.FC = () => <g>{[-42, 42].map((k) => <g key={k}><path d={`M${k},-12 V96`} stroke={T} strokeWidth={30} strokeLinecap="round" /><path d={`M${k},-12 V96`} stroke={FORRO} strokeWidth={16} strokeLinecap="round" /></g>)}</g>;
type SinQ = Omit<PropsCuerpo, 'q'>;
/** él, de pie o a media figura. `roto` 1 = después del primer ataque */
export const Hombre: React.FC<SinQ & {roto?: boolean; sinMochila?: boolean}> = ({roto, sinMochila, ...p}) => {
  const {x, y, e = 1, g = 0, flip = 1, manos = [[-128, -70], [120, -84]]} = p, L = 156 * 0.56, br = (i: 0 | 1) => { const a: P2 = [(i ? 1 : -1) * 62, 14], b = manos[i], c = dobla(a, b, L, L, i ? 1 : -1); return {a, b, c}; };
  const t = `translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(flip * e * 1000)}e-3 ${e})`;
  return (
    <g>
      {!sinMochila && <g transform={t}><Dib q={[{d: 'M-52,-34 Q0,-64 92,-40 Q124,40 100,128 Q20,150 -40,128 Z', c: '#F6C76A'}]} /></g>}
      <Medio {...p} q={HOMBRE} tocado={<g>{p.tocado}{roto && <Tierra />}</g>} pecho={sinMochila ? undefined : <Correas />} />
      {roto && <g transform={t}>{([0, 1] as const).filter((i) => i !== p.sinBrazo).map((i) => { const {a, b, c} = br(i), G = (u: P2, v: P2) => (Math.atan2(v[1] - u[1], v[0] - u[0]) * 180) / Math.PI; return <g key={i}><Roto x={mez(a[0], c[0], 0.62)} y={mez(a[1], c[1], 0.62)} g={G(a, c)} e={0.86} /><Roto x={mez(c[0], b[0], 0.42)} y={mez(c[1], b[1], 0.42)} g={G(c, b) + 14} e={0.86} /></g>; })}</g>}
    </g>
  );
};
/** boca abajo, la cabeza a la izquierda y la cara hacia nosotros; origen = centro de la espalda, y = suelo; mide ≈ 500 de largo. `mano` = adónde le llevan el brazo de este lado; sin ella, a la nuca */
export type PropsTumbado = {f: number; x: number; y?: number; e?: number; gesto?: Gesto; roto?: boolean; mano?: P2; /** 0 = las manos aún no están en la nuca */ nuca?: number; alza?: number; tiembla?: number; sinMochila?: boolean; giro?: number; flip?: 1 | -1};
export const Tumbado: React.FC<PropsTumbado> = ({f, x, y = SUELO + 14, e = 1, gesto = {}, roto, mano, nuca = 1, alza = 0, tiembla = 0, sinMochila, giro = 0, flip = 1}) => {
  const r = Math.sin(f * 0.2) * 2, tx = Math.sin(f * 2.3) * tiembla, ty = Math.cos(f * 1.9) * tiembla * 0.5, cx = -150, cy = -70 - alza, N: P2 = [mez(-250, cx + 58, nuca), mez(-14, cy - 58, nuca)];
  const A: P2 = [-34, -56], B: P2 = mano ?? N, C: P2 = mano ? dobla(A, B, 92, 92, -1) : [mez(-140, -84, nuca), mez(-26, -12, nuca)], ang = (Math.atan2(B[1] - C[1], B[0] - C[0]) * 180) / Math.PI, piel = HOMBRE.piel, camO = tinte(AZUL, T, 0.16), pantO = tinte(HOMBRE.pantalon, T, 0.26);
  return (
    <g transform={`translate(${n1(x + tx)} ${n1(y + ty)}) scale(${n1(flip * e * 1000)}e-3 ${e})`}>
      <Dib q={[{d: lin([84, -38], [160, -30], [226, -24]), c: pantO, w: 52}, {d: 'M224,-48 H262 Q280,-22 268,4 H226 Z', c: '#6E3B26'}]} />
      <Dib q={[{d: lin([84, -38], [150, -46], [206, -24]), c: HOMBRE.pantalon, w: 56}, {d: 'M204,-46 H242 Q262,-16 250,6 H206 Z', c: HOMBRE.zapato!}]} />
      {/* brazo del otro lado, por detrás de la cabeza */}
      <Dib q={[{d: lin([-50, -92 - alza * 0.4], [cx + 6, cy - 100], [cx + 34, cy - 66]), c: camO, w: 38}]} />
      <Dib q={[{d: `M-74,${n1(-14)} Q-86,${n1(-84 - alza + r)} -24,${n1(-98 - alza * 0.7 + r)} Q50,${n1(-106 + r)} 108,-80 Q124,-30 102,-4 H-60 Z`, c: AZUL}]} />
      {!sinMochila && <g><Dib q={[{d: `M-46,${n1(-92 + r)} Q-54,${n1(-172 + r)} 14,${n1(-178 + r)} Q92,${n1(-178 + r)} 100,-128 Q106,-92 96,-78 Q20,-104 -46,${n1(-92 + r)} Z`, c: '#F6C76A'}]} /><path d={`M-14,${n1(-168 + r)} Q0,-130 -10,-98 M58,-170 Q70,-130 62,-92`} stroke="#D79A3C" strokeWidth={11} fill="none" strokeLinecap="round" /></g>}
      <g transform={`translate(${n1(cx)} ${n1(cy)}) rotate(${n1(-28 + alza * 0.5 + giro)}) scale(1.08)`}><Cabeza x={0} y={0} piel={piel} pelo={HOMBRE.pelo} estilo="corto" ojos={gesto.ojos ?? 'susto'} boca={gesto.boca ?? 'floja'} mira={gesto.mira} suda={gesto.suda} cierre={gesto.cierre} f={f} />{roto && <Tierra />}</g>
      {nuca > 0.5 && <Mano x={cx + 34} y={cy - 74} g={150} piel={piel} e={0.9} />}
      <Dib q={[{d: lin(A, C, B), c: piel, w: 32}, {d: lin(A, C, [mez(C[0], B[0], 0.7), mez(C[1], B[1], 0.7)]), c: camO, w: 44}]} />
      {roto && <g><Roto x={mez(A[0], C[0], 0.55)} y={mez(A[1], C[1], 0.55)} g={(Math.atan2(C[1] - A[1], C[0] - A[0]) * 180) / Math.PI} e={0.9} /><Roto x={mez(C[0], B[0], 0.34)} y={mez(C[1], B[1], 0.34)} g={ang} e={0.9} /></g>}
      {mano ? <Abierta x={B[0]} y={B[1]} g={ang} piel={piel} /> : <Mano x={B[0]} y={B[1]} g={ang} piel={piel} e={0.96} />}
    </g>
  );
};
// ------------------------------------------------------------------ efectos
/** nube del espray: bolas naranjas con un contorno común; `k` 0-1 crece */
export const NubeS: React.FC<{x: number; y: number; k: number; f: number; e?: number; o?: number}> = ({x, y, k, f, e = 1, o = 1}) => k <= 0 ? null : (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * 1000)}e-3)`} opacity={o}><Dib q={Array.from({length: 13}, (_, i) => ({d: circ((rnd(i + 2) - 0.36) * 620 * k, (rnd(i + 21) - 0.5) * 460 * k + Math.sin(f * 0.13 + i) * 9, (60 + rnd(i + 8) * 96) * (0.35 + 0.65 * k)), c: i % 3 ? SPRAY : '#FFB866'}))} /></g>
);
export const Polvo: React.FC<{x: number; y: number; f: number; n?: number; e?: number; c?: string}> = ({x, y, f, n = 7, e = 1, c = '#E8D2A6'}) => f < 0 || f > 16 ? null : <g opacity={1 - f / 17}><Dib o={6} q={Array.from({length: n}, (_, i) => ({d: circ(x + (i / (n - 1) - 0.5) * (170 + f * 26) * e, y - rnd(i) * 40 * e - f * 3, (20 + rnd(i + 3) * 24 + f * 1.4) * e), c}))} /></g>;
/** ondas del sonido, saliendo de un punto hacia arriba a la derecha */
export const Ondas: React.FC<{x: number; y: number; f: number; g?: number; n?: number; c?: string; abre?: number; r0?: number; vel?: number}> = ({x, y, f, g = -40, n = 4, c = '#FFFFFF', abre = 34, r0 = 70, vel = 9}) => <g strokeLinecap="round" fill="none">{Array.from({length: n}, (_, i) => { const u = f - i * 6; if (u < 0) return null; const r = r0 + u * vel, a = ((g - abre) * Math.PI) / 180, b = ((g + abre) * Math.PI) / 180, d = `M${n1(x + Math.cos(a) * r)},${n1(y + Math.sin(a) * r)} A${n1(r)},${n1(r)} 0 0 1 ${n1(x + Math.cos(b) * r)},${n1(y + Math.sin(b) * r)}`; return <g key={i} opacity={lim(1.5 - u / 26)}><path d={d} stroke={T} strokeWidth={26} /><path d={d} stroke={c} strokeWidth={12} /></g>; })}</g>;
/** vaho de la osa: bolas claras que salen del hocico */
export const Aliento: React.FC<{x: number; y: number; f: number; e?: number; dx?: number; dy?: number}> = ({x, y, f, e = 1, dx = -5, dy = 3}) => <g fill="#FFFFFF">{[0, 1, 2, 3].map((i) => { const u = ((f + i * 7) % 28) / 28; return <circle key={i} cx={n1(x + dx * u * 28 * e)} cy={n1(y + dy * u * 28 * e + Math.sin(i * 2) * 16)} r={n1((12 + u * 34) * e)} opacity={n1(0.62 * (1 - u) * 100) + 'e-2'} />; })}</g>;
export {Abierta, Cabeza, Dib, Mano, Medio, T, circ, dobla, lin};
export type {P2, Quien};
