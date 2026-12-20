// Piezas del Short 22 (Rjukan, Noruega: el pueblo sin sol que se lo trajo con espejos), reutilizables para
// historias de valles, montaña, invierno y luz:
//   valle          · valle noruego en invierno (mundo): montañas, cascada, fábrica, casas con nieve y la plaza;
//                    sombra (0-1) = velo azul de la sombra; sol = el haz baja de los espejos y enciende el óvalo de la
//                    plaza; espejos = los 3 espejos en la ladera soleada; teleferico = la cabina sube al sol; gente
//   seccion_valle  · corte del valle (pantalla): el sol bajo, la línea de sombra que tapa el pueblo; meses = SEP→MAR en gris
//   boceto         · el boceto de 1913 (pantalla): arruga = se arruga y cae a la papelera; rescata = sale y se alisa en color
//   espejos_cerca  · inserto a sangre (pantalla): los 3 espejos con una persona a escala y la cota de 450 m;
//                    gira = el sol cruza y los espejos lo siguen con el haz fijo; placa = aparece la placa solar
//   plaza_cenital  · vista desde arriba (pantalla): el óvalo de sol crece sobre la nieve con la cota ≈ 600 m²
// Todo vectorial y determinista.
import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const muelle = (f: number, t0: number, d = 14, s = 120) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export type ElementoRjukan =
  | {tipo: 'valle'; sombra?: number; sol?: Marca; espejos?: boolean; teleferico?: Marca; gente?: boolean; epoca?: boolean}
  | {tipo: 'seccion_valle'; y?: number; meses?: Marca}
  | {tipo: 'boceto'; y?: number; arruga?: Marca; rescata?: Marca}
  | {tipo: 'espejos_cerca'; gira?: Marca; placa?: Marca; cota?: Marca}
  | {tipo: 'plaza_cenital'; crece?: Marca};

export const TIPOS_RJUKAN = new Set(['valle', 'seccion_valle', 'boceto', 'espejos_cerca', 'plaza_cenital']);
export const MUNDO_RJUKAN = new Set(['valle']);

export type CtxRjukan = {R: (m: string) => number; suelo: number};

// ---------- el valle (mundo) ----------
const MONTE_I = 'M0,330 L170,300 L320,400 L430,700 L520,1080 L560,1470 L0,1470 Z';
const MONTE_D = 'M1080,250 L900,320 L790,600 L700,1000 L640,1470 L1080,1470 Z';
const ESPEJOS = [[836, 742], [874, 722], [912, 702]] as const;
const PLAZA = {cx: 600, cy: 1640, rx: 290, ry: 70};
const CASAS = [
  {x: 40, w: 120, h: 90, c: '#B83A2E'}, {x: 170, w: 100, h: 110, c: '#E1B23E'}, {x: 280, w: 120, h: 80, c: '#F4F1EA'},
  {x: 410, w: 90, h: 100, c: '#2F6E9B'}, {x: 640, w: 110, h: 90, c: '#B83A2E'}, {x: 760, w: 90, h: 120, c: '#F4F1EA'},
];

const Persona: React.FC<{x: number; y: number; c: string; brazos: number; f: number; i: number}> = ({x, y, c, brazos, f, i}) => {
  const bob = Math.sin(f / 9 + i * 1.7) * 2;
  const a = lerp(0, -70, brazos);
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      <ellipse cx={0} cy={2} rx={14} ry={4} fill="#000" opacity={0.15} />
      <path d="M-11,0 L-9,-34 Q0,-42 9,-34 L11,0 Z" fill={c} stroke="#1B1531" strokeWidth={2.5} />
      <line x1={-8} y1={-30} x2={-8 - 14 * Math.cos((a - 60) * Math.PI / 180)} y2={-30 + 14 * Math.sin((a - 60) * Math.PI / 180) * -1}
        stroke="#1B1531" strokeWidth={4} strokeLinecap="round" />
      <line x1={8} y1={-30} x2={8 + 14 * Math.cos((a - 60) * Math.PI / 180)} y2={-30 + 14 * Math.sin((a - 60) * Math.PI / 180) * -1}
        stroke="#1B1531" strokeWidth={4} strokeLinecap="round" />
      <circle cx={0} cy={-46} r={9} fill="#F2C9A0" stroke="#1B1531" strokeWidth={2.5} />
      <path d="M-9,-49 Q0,-60 9,-49 Z" fill="#1B1531" opacity={0.85} />
    </g>
  );
};

const GENTE = [[470, 1640, '#C0392B'], [530, 1665, '#2C3E50'], [590, 1630, '#E1B23E'], [650, 1670, '#27AE60'],
  [710, 1645, '#8E44AD'], [770, 1660, '#2F6E9B'], [835, 1638, '#D35400'], [410, 1668, '#16A085']] as const;

const Valle: React.FC<{e: Extract<ElementoRjukan, {tipo: 'valle'}>; f: number; c: CtxRjukan}> = ({e, f, c}) => {
  const tSol = e.sol ? f - c.R(e.sol) : -1;
  const haz = tSol < 0 ? 0 : interpolate(tSol, [0, 16], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const mancha = tSol < 0 ? 0 : interpolate(tSol, [10, 24], [0, 1], cl);
  const sombra = (e.sombra ?? 1) * (1 - 0.35 * mancha);
  const tTel = e.teleferico ? f - c.R(e.teleferico) : -1;
  const tel = tTel < 0 ? 0 : interpolate(tTel, [0, 110], [0, 1], {...cl, easing: Easing.inOut(Easing.sin)});
  const caida = (f * 7) % 40;
  const humo = (k: number) => ((f * 0.8 + k * 33) % 100) / 100;
  // borde del haz: de los espejos al óvalo de la plaza
  const ex = 874, ey = 722;
  const hx1 = lerp(ex - 20, PLAZA.cx - PLAZA.rx, haz), hy1 = lerp(ey, PLAZA.cy, haz);
  const hx2 = lerp(ex + 20, PLAZA.cx + PLAZA.rx, haz), hy2 = lerp(ey, PLAZA.cy, haz);
  const cab = {x: lerp(735, 1035, tel), y: lerp(1420, 660, tel)};
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="rj-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={e.epoca ? '#C9B48E' : '#8FBCE3'} /><stop offset="1" stopColor={e.epoca ? '#EADBB8' : '#DDEBF6'} />
        </linearGradient>
        <radialGradient id="rj-mancha"><stop offset="0" stopColor="#FFF4B8" /><stop offset="0.7" stopColor="#FFD75A" /><stop offset="1" stopColor="#FFC23A" stopOpacity="0" /></radialGradient>
        <linearGradient id="rj-haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6C8" stopOpacity="0.9" /><stop offset="1" stopColor="#FFD75A" stopOpacity="0.45" /></linearGradient>
        <clipPath id="rj-sombra"><path d="M0,560 L1080,800 L1080,1920 L0,1920 Z" /></clipPath>
        <clipPath id="rj-luz"><path d="M0,0 L1080,0 L1080,800 L0,560 Z" /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#rj-cielo)" />
      {/* el sol de invierno asoma por detrás de la montaña del sur */}
      <circle cx={250} cy={300} r={120} fill="#FFE27A" opacity={0.25} />
      <circle cx={250} cy={300} r={70} fill="#FFE27A" stroke="#F4B73A" strokeWidth={5} />
      <path d="M300,1470 L380,820 L560,640 L760,840 L820,1470 Z" fill="#46566A" stroke="#1B1531" strokeWidth={5} />
      <path d="M500,700 L560,640 L630,710 L590,730 L560,700 L530,730 Z" fill="#F4F7FA" />
      <path d={MONTE_I} fill="#536575" stroke="#1B1531" strokeWidth={5} />
      <path d="M0,330 L170,300 L320,400 L270,430 L200,380 L120,420 L60,380 L0,410 Z" fill="#F4F7FA" />
      <path d="M0,820 L470,880 L560,1470 L0,1470 Z" fill="#3D5A4C" opacity={0.9} />
      <path d={MONTE_D} fill="#5E6F80" stroke="#1B1531" strokeWidth={5} />
      <path d="M1080,250 L900,320 L840,450 L900,420 L960,470 L1020,410 L1080,440 Z" fill="#F4F7FA" />
      <path d="M1080,900 L690,1060 L640,1470 L1080,1470 Z" fill="#3D5A4C" opacity={0.9} />
      {/* la parte alta de la ladera norte sí recibe sol */}
      <g clipPath="url(#rj-luz)"><path d={MONTE_D} fill="#F6C860" opacity={0.5} /></g>
      {/* cascada */}
      <path d="M985,880 Q975,1150 990,1460" stroke="#EAF6FF" strokeWidth={26} fill="none" />
      <path d="M985,880 Q975,1150 990,1460" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeDasharray="22 18" strokeDashoffset={-caida} />
      {/* teleférico hacia la ladera soleada */}
      {e.teleferico ? (
        <g>
          <line x1={735} y1={1400} x2={1040} y2={640} stroke="#1B1531" strokeWidth={4} />
          <path d="M1010,650 L1080,650 L1080,690 L1010,690 Z" fill="#8A6B4E" stroke="#1B1531" strokeWidth={4} />
          <g transform={`translate(${cab.x} ${cab.y})`}>
            <line x1={0} y1={0} x2={0} y2={30} stroke="#1B1531" strokeWidth={4} />
            <rect x={-38} y={30} width={76} height={56} rx={8} fill="#C0392B" stroke="#1B1531" strokeWidth={4} />
            <rect x={-28} y={40} width={56} height={20} rx={4} fill="#DDEBF6" stroke="#1B1531" strokeWidth={3} />
            <circle cx={-12} cy={50} r={6} fill="#F2C9A0" /><circle cx={10} cy={50} r={6} fill="#F2C9A0" />
          </g>
          {tel > 0.98 ? [0, 1, 2].map((i) => <Persona key={i} x={1030 + i * 18} y={648} c={['#E1B23E', '#2F6E9B', '#C0392B'][i]} brazos={1} f={f} i={i} />) : null}
        </g>) : null}
      {/* fábrica */}
      <g>
        <rect x={830} y={1310} width={170} height={160} fill="#8C8C8C" stroke="#1B1531" strokeWidth={5} />
        <rect x={950} y={1180} width={34} height={130} fill="#7A7A7A" stroke="#1B1531" strokeWidth={5} />
        {[0, 1, 2].map((k) => <circle key={k} cx={967 + humo(k) * 40} cy={1170 - humo(k) * 160} r={18 + humo(k) * 26} fill="#E6EAEE" opacity={0.7 * (1 - humo(k))} />)}
        {[0, 1, 2].map((k) => <rect key={k} x={850 + k * 46} y={1340} width={28} height={36} fill="#FFE9A6" stroke="#1B1531" strokeWidth={3} />)}
      </g>
      {/* casas con nieve */}
      {CASAS.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={1470 - h.h} width={h.w} height={h.h} fill={h.c} stroke="#1B1531" strokeWidth={5} />
          <path d={`M${h.x - 10},${1470 - h.h} L${h.x + h.w / 2},${1470 - h.h - 50} L${h.x + h.w + 10},${1470 - h.h} Z`} fill="#F4F7FA" stroke="#1B1531" strokeWidth={5} />
          <rect x={h.x + h.w / 2 - 14} y={1470 - h.h + 22} width={28} height={30} fill="#FFE9A6" stroke="#1B1531" strokeWidth={3} />
        </g>))}
      {/* suelo nevado y plaza */}
      <rect x={0} y={1468} width={1080} height={452} fill="#EEF3F7" />
      <line x1={0} y1={1468} x2={1080} y2={1468} stroke="#1B1531" strokeWidth={5} />
      <ellipse {...PLAZA} fill="#D5DEE7" stroke="#9AA9B8" strokeWidth={4} />
      {e.espejos ? ESPEJOS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <line x1={0} y1={0} x2={0} y2={22} stroke="#1B1531" strokeWidth={4} />
          <rect x={-16} y={-26} width={32} height={26} fill="#E9F4FF" stroke="#1B1531" strokeWidth={3.5} transform="rotate(-18)" />
          <circle cx={-4} cy={-16} r={3 + 2 * Math.abs(Math.sin(f / 7 + i))} fill="#FFFFFF" />
        </g>)) : null}
      {/* la sombra del invierno */}
      <g clipPath="url(#rj-sombra)"><rect width={1080} height={1920} fill="#1E3A6B" opacity={0.42 * sombra} /></g>
      {haz > 0 ? <path d={`M${ex - 20},${ey} L${ex + 20},${ey} L${hx2},${hy2} L${hx1},${hy1} Z`} fill="url(#rj-haz)" opacity={0.75} /> : null}
      {mancha > 0 ? <ellipse cx={PLAZA.cx} cy={PLAZA.cy} rx={PLAZA.rx * 1.08 * mancha} ry={PLAZA.ry * 1.25 * mancha} fill="url(#rj-mancha)" opacity={0.95} /> : null}
      {e.gente ? GENTE.map(([x, y, col], i) => {
        const dentro = Math.abs(x - PLAZA.cx) < PLAZA.rx * mancha;
        return <Persona key={i} x={x} y={y} c={col} brazos={dentro ? interpolate(tSol, [20 + i * 2, 30 + i * 2], [0, 1], cl) : 0} f={f} i={i} />;
      }) : null}
    </svg>
  );
};

// ---------- corte del valle (pantalla) ----------
const MESES = ['SEP', 'OCT', 'NOV', 'DIC', 'ENE', 'FEB', 'MAR'];
const SeccionValle: React.FC<{y: number; f: number; en: number; meses?: number}> = ({y, f, en, meses}) => {
  const s = muelle(f, en);
  const raya = interpolate(f - en, [6, 22], [0, 1], cl);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(540 ${y + 330}) scale(${s}) translate(-540 ${-(y + 330)})`}>
        <rect x={70} y={y} width={940} height={660} rx={34} fill="#FFFDF6" stroke="#1B1531" strokeWidth={7} />
        <path d={`M110,${y + 610} L330,${y + 140} L470,${y + 610} Z`} fill="#6B7C8C" stroke="#1B1531" strokeWidth={5} />
        <path d={`M610,${y + 610} L760,${y + 120} L970,${y + 610} Z`} fill="#6B7C8C" stroke="#1B1531" strokeWidth={5} />
        <rect x={110} y={y + 600} width={860} height={14} fill="#EEF3F7" stroke="#1B1531" strokeWidth={4} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={480 + k * 30} y={y + 572} width={24} height={30} fill={['#B83A2E', '#E1B23E', '#2F6E9B', '#F4F1EA'][k]} stroke="#1B1531" strokeWidth={3} />)}
        <circle cx={150} cy={y + 150} r={40} fill="#FFE27A" stroke="#F4B73A" strokeWidth={5} />
        {/* el rayo roza la cumbre del sur y cae en la ladera de enfrente, muy por encima del pueblo */}
        <line x1={150} y1={y + 150} x2={lerp(150, 860, raya)} y2={lerp(y + 150, y + 380, raya)} stroke="#F4B73A" strokeWidth={8} strokeDasharray="18 10" />
        <path d={`M330,${y + 140} L860,${y + 380} L970,${y + 610} L110,${y + 610} Z`} fill="#1E3A6B" opacity={0.35 * raya} />
        <text x={540} y={y + 520} textAnchor="middle" style={{...fuente, fontSize: 52}} fill="#1E3A6B" opacity={raya}>SOMBRA</text>
        <text x={905} y={y + 300} textAnchor="middle" style={{...fuente, fontSize: 40}} fill="#C98A12" opacity={raya}>SOL</text>
      </g>
      {meses !== undefined ? MESES.map((m, i) => {
        const t = f - meses - i * 5;
        const gris = interpolate(t, [0, 6], [0, 1], cl);
        const sal = interpolate(f - meses - i * 3, [0, 8], [0, 1], cl);
        return (
          <g key={m} opacity={sal}>
            <rect x={78 + i * 134} y={y + 1000} width={118} height={92} rx={14} fill={gris > 0.5 ? '#2B4A7A' : '#FFE9A6'} stroke="#1B1531" strokeWidth={5} />
            <text x={137 + i * 134} y={y + 1062} textAnchor="middle" style={{...fuente, fontSize: 38}} fill={gris > 0.5 ? '#FFFFFF' : '#1B1531'}>{m}</text>
          </g>);
      }) : null}
    </svg>
  );
};

// ---------- el boceto de 1913 (pantalla) ----------
const Boceto: React.FC<{y: number; f: number; en: number; arruga?: number; rescata?: number}> = ({y, f, en, arruga, rescata}) => {
  const entra = muelle(f, en);
  const bin = {x: 540, y: y + 860};
  let esc = 1, dy = 0, rot = 0, bola = false, color = 0, papelera = 0;
  if (arruga !== undefined && f >= arruga) {
    const t = f - arruga;
    esc = interpolate(t, [0, 12], [1, 0.16], {...cl, easing: Easing.in(Easing.quad)});
    rot = t * 9;
    bola = t >= 9;
    dy = interpolate(t, [12, 26], [0, bin.y - (y + 280)], {...cl, easing: Easing.in(Easing.quad)});
    papelera = interpolate(t, [0, 8], [0, 1], cl);
  }
  if (rescata !== undefined && f >= rescata) {
    const t = f - rescata;
    papelera = interpolate(t, [20, 30], [1, 0], cl);
    dy = interpolate(t, [0, 12], [bin.y - (y + 280), 0], {...cl, easing: Easing.out(Easing.back(1.6))});
    esc = interpolate(t, [10, 24], [0.16, 1], {...cl, easing: Easing.out(Easing.cubic)});
    rot = interpolate(t, [10, 24], [200, 0], cl);
    bola = t < 14;
    color = interpolate(t, [26, 38], [0, 1], cl);
  }
  const visible = !(arruga !== undefined && f >= arruga + 27 && (rescata === undefined || f < rescata));
  const linea = color > 0.5 ? '#1B1531' : '#6B4E2E';
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      {papelera > 0 ? (
        <g opacity={papelera} transform={`translate(${bin.x} ${bin.y})`}>
          <path d="M-110,-40 L110,-40 L84,170 L-84,170 Z" fill="#9AA5B1" stroke="#1B1531" strokeWidth={6} />
          {[-60, -20, 20, 60].map((x) => <line key={x} x1={x} y1={-34} x2={x * 0.78} y2={164} stroke="#1B1531" strokeWidth={3} opacity={0.5} />)}
        </g>) : null}
      {visible ? (
        <g transform={`translate(540 ${y + 280 + dy}) scale(${entra * esc}) rotate(${rot})`}>
          {bola ? (
            <g><circle r={330} fill="#EADBB8" stroke="#6B4E2E" strokeWidth={22} />
              <path d="M-200,-80 L-40,40 L120,-120 M-160,140 L60,60 L220,160" stroke="#6B4E2E" strokeWidth={18} fill="none" /></g>
          ) : (
            <g>
              <rect x={-360} y={-270} width={720} height={540} rx={10} fill={color > 0.5 ? '#FFFDF6' : '#EFE0BD'} stroke="#6B4E2E" strokeWidth={6} />
              <path d="M-300,190 L-150,-150 L-40,190 Z M60,190 L170,-180 L310,190 Z" fill={color > 0.5 ? '#8FA3B5' : 'none'} stroke={linea} strokeWidth={6} />
              <rect x={150} y={-90} width={46} height={34} fill={color > 0.5 ? '#E9F4FF' : 'none'} stroke={linea} strokeWidth={5} transform="rotate(-18 173 -73)" />
              <circle cx={-250} cy={-190} r={36} fill={color > 0.5 ? '#FFE27A' : 'none'} stroke={linea} strokeWidth={5} />
              <path d="M-220,-180 L160,-80" stroke={color > 0.5 ? '#F4B73A' : linea} strokeWidth={5} strokeDasharray="14 10" />
              <path d="M165,-60 L-20,175" stroke={color > 0.5 ? '#F4B73A' : linea} strokeWidth={5} strokeDasharray="14 10" />
              <ellipse cx={-20} cy={185} rx={70} ry={16} fill={color > 0.5 ? '#FFD75A' : 'none'} stroke={linea} strokeWidth={5} />
              <text x={0} y={250} textAnchor="middle" style={{fontFamily: 'Inter', fontStyle: 'italic', fontWeight: 700, fontSize: 40}} fill={linea}>«solspeil» · 1913</text>
            </g>)}
        </g>) : null}
    </svg>
  );
};

// ---------- los espejos de cerca (pantalla, a sangre) ----------
const EspejosCerca: React.FC<{f: number; en: number; gira?: number; placa?: number; cota?: number}> = ({f, en, gira, placa, cota}) => {
  const op = interpolate(f - en, [0, 6], [0, 1], cl);
  const tg = gira === undefined ? -1 : f - gira;
  const sol = tg < 0 ? 0 : interpolate(tg, [0, 120], [0, 1], cl);
  const sx = lerp(150, 930, sol), sy = 250 - Math.sin(sol * Math.PI) * 120;
  const giro = tg < 0 ? 0 : lerp(-35, 35, sol);
  const tp = placa === undefined ? -1 : f - placa;
  const pl = tp < 0 ? 0 : muelle(f, placa!, 10, 140);
  const tc = cota === undefined ? -1 : f - cota;
  const ct = tc < 0 ? 0 : interpolate(tc, [0, 16], [0, 1], cl);
  const blanco = {x: 300, y: 1760};
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <g transform={`translate(540 960) scale(${1 + (f - en) * 0.0009}) translate(-540 -960)`}>
      <defs><linearGradient id="rj-cerca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FB2E0" /><stop offset="1" stopColor="#FFE8B0" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#rj-cerca)" />
      <circle cx={sx} cy={sy} r={66} fill="#FFE27A" stroke="#F4B73A" strokeWidth={6} />
      {/* la ladera soleada y, abajo, el pueblo en sombra */}
      <path d="M0,610 L1080,910 L1080,1920 L0,1920 Z" fill="#E7C985" stroke="#1B1531" strokeWidth={6} />
      <path d="M0,1560 L1080,1640 L1080,1920 L0,1920 Z" fill="#2B4A7A" />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={120 + k * 70} y={1690 - (k % 2) * 20} width={50} height={46} fill="#5C7BA5" stroke="#1B1531" strokeWidth={3} />)}
      <ellipse cx={blanco.x} cy={blanco.y} rx={120} ry={26} fill={tg >= 0 ? '#FFD75A' : '#4E6C96'} stroke="#1B1531" strokeWidth={3} />
      {[0, 1, 2].map((i) => {
        const x = 330 + i * 230, y = 750 + i * 64;
        return (
          <g key={i}>
            {tg >= 0 ? <line x1={x} y1={y - 80} x2={blanco.x + (i - 1) * 60} y2={blanco.y} stroke="#FFE9A0" strokeWidth={16} opacity={0.7} /> : null}
            <line x1={x} y1={y} x2={x} y2={y + 70} stroke="#1B1531" strokeWidth={10} />
            <g transform={`translate(${x} ${y - 80}) scale(${Math.cos(giro * Math.PI / 180)} 1)`}>
              <rect x={-80} y={-80} width={160} height={160} fill="#DDEFFF" stroke="#1B1531" strokeWidth={7} />
              <path d="M-60,-60 L-10,-60 L-60,-10 Z" fill="#FFFFFF" opacity={0.8} />
            </g>
          </g>);
      })}
      {/* una persona a escala junto al primer espejo */}
      <g transform="translate(232 850)">
        <path d="M-12,0 L-10,-44 Q0,-52 10,-44 L12,0 Z" fill="#C0392B" stroke="#1B1531" strokeWidth={3} />
        <circle cx={0} cy={-58} r={11} fill="#F2C9A0" stroke="#1B1531" strokeWidth={3} />
      </g>
      <g transform="translate(540 450)">
        <rect x={-240} y={-50} width={480} height={90} rx={20} fill="#FFFFFF" stroke="#1B1531" strokeWidth={6} />
        <text x={0} y={18} textAnchor="middle" style={{...fuente, fontSize: 54}} fill="#1B1531">17 m² CADA UNO</text>
      </g>
      {ct > 0 ? (
        <g opacity={ct}>
          <line x1={1000} y1={750} x2={1000} y2={lerp(750, 1620, ct)} stroke="#1B1531" strokeWidth={8} />
          <path d="M975,750 L1025,750 M975,1620 L1025,1620" stroke="#1B1531" strokeWidth={8} />
          <g transform="translate(900 1185) rotate(-90)">
            <rect x={-150} y={-46} width={300} height={84} rx={18} fill="#FFE75A" stroke="#1B1531" strokeWidth={6} />
            <text x={0} y={16} textAnchor="middle" style={{...fuente, fontSize: 52}} fill="#1B1531">≈ 450 m</text>
          </g>
        </g>) : null}
      {pl > 0 ? (
        <g transform={`translate(820 1290) scale(${pl})`}>
          <rect x={-90} y={-56} width={180} height={112} fill="#1F3B73" stroke="#1B1531" strokeWidth={6} transform="skewX(-12)" />
          {[-45, 0, 45].map((x) => <line key={x} x1={x} y1={-56} x2={x - 12} y2={56} stroke="#8FB2E8" strokeWidth={3} />)}
          <line x1={-96} y1={0} x2={96} y2={0} stroke="#8FB2E8" strokeWidth={3} />
          <text x={0} y={-80} textAnchor="middle" style={{...fuente, fontSize: 40}} fill="#1B1531">☀ ENERGÍA SOLAR</text>
        </g>) : null}
      </g>
    </svg>
  );
};

// ---------- la plaza desde arriba (pantalla, a sangre) ----------
const PlazaCenital: React.FC<{f: number; en: number; crece?: number}> = ({f, en, crece}) => {
  const op = interpolate(f - en, [0, 6], [0, 1], cl);
  const t = crece === undefined ? -1 : f - crece;
  const g = t < 0 ? 0 : interpolate(t, [0, 20], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const cota = t < 0 ? 0 : interpolate(t, [18, 30], [0, 1], cl);
  const tejados = [[60, 260, '#B83A2E'], [320, 220, '#2F6E9B'], [640, 250, '#E1B23E'], [880, 300, '#B83A2E'],
    [60, 1500, '#E1B23E'], [360, 1560, '#B83A2E'], [690, 1520, '#2F6E9B'], [900, 1460, '#F4F1EA']] as const;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <g transform={`translate(540 960) scale(${1 + (f - en) * 0.0012}) translate(-540 -960)`}>
      <defs><radialGradient id="rj-cenital"><stop offset="0" stopColor="#FFF4B8" /><stop offset="0.75" stopColor="#FFD75A" /><stop offset="1" stopColor="#FFC23A" stopOpacity="0.2" /></radialGradient></defs>
      <rect width={1080} height={1920} fill="#C9D6E3" />
      <rect x={0} y={520} width={1080} height={880} fill="#E9EFF5" />
      <path d="M0,500 L1080,500 M0,1420 L1080,1420" stroke="#8D9BAA" strokeWidth={40} />
      {tejados.map(([x, y, c], i) => (
        <g key={i}><rect x={x} y={y} width={170} height={130} fill={c} stroke="#1B1531" strokeWidth={5} />
          <line x1={x} y1={y + 65} x2={x + 170} y2={y + 65} stroke="#1B1531" strokeWidth={3} opacity={0.4} /></g>))}
      <rect x={0} y={520} width={1080} height={880} fill="#1E3A6B" opacity={0.3 * (1 - g)} />
      {g > 0 ? <ellipse cx={540} cy={960} rx={400 * g} ry={260 * g} fill="url(#rj-cenital)" /> : null}
      {Array.from({length: 22}, (_, i) => {
        const a = i * 2.4, r0 = 520 + (i % 5) * 30;
        const r = lerp(r0, 120 + (i % 6) * 40, interpolate(t, [10 + i, 50 + i], [0, 1], cl));
        return <circle key={i} cx={540 + Math.cos(a) * r * 0.75} cy={960 + Math.sin(a) * r * 0.5} r={13} fill={['#C0392B', '#2C3E50', '#E1B23E', '#27AE60'][i % 4]} stroke="#1B1531" strokeWidth={3} />;
      })}
      {cota > 0 ? (
        <g opacity={cota}>
          <path d="M150,960 L930,960" stroke="#1B1531" strokeWidth={6} strokeDasharray="20 12" />
          <g transform="translate(540 1290)">
            <rect x={-200} y={-56} width={400} height={100} rx={22} fill="#FFE75A" stroke="#1B1531" strokeWidth={6} />
            <text x={0} y={18} textAnchor="middle" style={{...fuente, fontSize: 62}} fill="#1B1531">≈ 600 m²</text>
          </g>
        </g>) : null}
      </g>
    </svg>
  );
};

export const PiezaRjukan: React.FC<{e: ElementoRjukan; f: number; en: number; fin: number; c: CtxRjukan}> = ({e, f, en, c}) => {
  const m = (x?: Marca) => (x === undefined ? undefined : c.R(x));
  switch (e.tipo) {
    case 'valle': return <Valle e={e} f={f} c={c} />;
    case 'seccion_valle': return <SeccionValle y={e.y ?? 420} f={f} en={en} meses={m(e.meses)} />;
    case 'boceto': return <Boceto y={e.y ?? 420} f={f} en={en} arruga={m(e.arruga)} rescata={m(e.rescata)} />;
    case 'espejos_cerca': return <EspejosCerca f={f} en={en} gira={m(e.gira)} placa={m(e.placa)} cota={m(e.cota)} />;
    case 'plaza_cenital': return <PlazaCenital f={f} en={en} crece={m(e.crece)} />;
    default: return null;
  }
};
