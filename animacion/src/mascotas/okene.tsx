// Piezas del Short 23 (Harrison Okene, Nigeria 2013: casi tres días en una burbuja de aire dentro de un barco
// hundido), reutilizables para historias de mar, naufragios y rescates:
//   pasillo      · pasillo del barco volcado, a oscuras (mundo): la linterna del buzo barre; mano = aparece una mano
//                  en la luz; agarra = la mano agarra el guante del buzo
//   mar_noche    · el remolcador en el oleaje de madrugada (mundo); vuelca = da la vuelta y se hunde
//   corte_barco  · corte del barco (mundo): Okene en el baño; gira = el barco da la vuelta (180°); agua = el agua sube
//                  y deja una bolsa de aire en la oficina, con Okene dentro
//   vaso         · inserto (pantalla, a sangre): un vaso boca abajo entra en el agua y el aire se queda dentro
//   fondo_mar    · el barco boca abajo en el fondo (mundo): burbuja = brillo de la bolsa de aire; cota = 30 m;
//                  superficie = barco de buzos arriba (de día); buzos = dos buzos bajan por el cabo
//   camara_deco  · inserto (pantalla, a sangre): cámara de descompresión con el manómetro bajando
// Todo vectorial y determinista. Okene es una silueta sin rasgos (persona real).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {cl} from './piezas';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const TINTA = '#1B1531';
const PIEL = '#7A4A2E';

export type ElementoOkene =
  | {tipo: 'pasillo'; mano?: Marca; agarra?: Marca; quieto?: boolean}
  | {tipo: 'mar_noche'; vuelca?: Marca}
  | {tipo: 'corte_barco'; gira?: Marca; agua?: Marca; volcado?: boolean}
  | {tipo: 'vaso'; mete?: Marca}
  | {tipo: 'fondo_mar'; burbuja?: boolean; cota?: Marca; superficie?: boolean; buzos?: Marca; dia?: boolean}
  | {tipo: 'camara_deco'; baja?: Marca};

export const TIPOS_OKENE = new Set(['pasillo', 'mar_noche', 'corte_barco', 'vaso', 'fondo_mar', 'camara_deco']);
export const MUNDO_OKENE = new Set(['pasillo', 'mar_noche', 'corte_barco', 'fondo_mar']);

export type CtxOkene = {R: (m: string) => number};

// motas en suspensión (agua turbia)
const Motas: React.FC<{f: number; n: number; color: string; op: number; semilla?: number}> = ({f, n, color, op, semilla = 0}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const k = i * 7.13 + semilla;
      const x = ((k * 97) % 1080 + Math.sin(f / 40 + k) * 30 + 1080) % 1080;
      const y = ((k * 211) % 1920 - f * (0.4 + (i % 3) * 0.2) + 1920 * 4) % 1920;
      return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill={color} opacity={op * (0.4 + (i % 5) * 0.12)} />;
    })}
  </g>
);

// ---------- el pasillo a oscuras con la linterna (mundo) ----------
type P = {x: number; y: number};
const rad = (d: number) => (d * Math.PI) / 180;
const avanza = (o: P, a: number, r: number): P => ({x: o.x + Math.cos(a) * r, y: o.y + Math.sin(a) * r});
const PIEL_C = '#9A6142';

// trazo con contorno (dos pasadas): para dedos y brazos de dibujo animado
const Trazo: React.FC<{pts: P[]; w: number; color: string; borde?: number}> = ({pts, w, color, borde = 7}) => {
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  return (
    <g>
      <path d={d} stroke={TINTA} strokeWidth={w + borde * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
};

// mano de Okene en coordenadas locales: muñeca en el origen, dedos hacia +x.
// cierre 0 = abierta y estirada hacia la luz; 1 = cerrada (agarra)
const ManoOkene: React.FC<{cierre: number}> = ({cierre}) => {
  const dedos = [
    {y: -30, l1: 50, l2: 38, abre: -14},
    {y: -10, l1: 56, l2: 42, abre: -5},
    {y: 10, l1: 54, l2: 40, abre: 4},
    {y: 29, l1: 44, l2: 32, abre: 13},
  ];
  const curva = (i: number) => {
    const d = dedos[i];
    const b = {x: 82, y: d.y};
    const a1 = rad(d.abre * (1 - cierre) + 60 * cierre);
    const p1 = avanza(b, a1, d.l1);
    const p2 = avanza(p1, a1 + rad(12 + 95 * cierre), d.l2);
    return [b, p1, p2];
  };
  const ap = rad(-62 + 55 * cierre);
  const t0 = {x: 34, y: -34};
  const t1 = avanza(t0, ap, 40);
  const t2 = avanza(t1, ap + rad(18 + 45 * cierre), 32);
  return (
    <g>
      {[3, 2, 1, 0].map((i) => <Trazo key={i} pts={curva(i)} w={24} color={PIEL_C} />)}
      <rect x={-8} y={-44} width={100} height={88} rx={36} fill={PIEL_C} stroke={TINTA} strokeWidth={7} />
      <path d="M30,-18 Q55,-8 70,-22 M34,14 Q58,22 72,10" stroke="#6E3F25" strokeWidth={4} fill="none" opacity={0.7} />
      <Trazo pts={[t0, t1, t2]} w={26} color={PIEL_C} />
      {[0, 1, 2, 3].map((i) => {
        const [, , p2] = curva(i);
        return <circle key={i} cx={p2.x} cy={p2.y} r={5} fill="#E9C9B0" opacity={0.8} />;
      })}
    </g>
  );
};

const Pasillo: React.FC<{e: Extract<ElementoOkene, {tipo: 'pasillo'}>; f: number; c: CtxOkene}> = ({e, f, c}) => {
  const tm = e.mano ? f - c.R(e.mano) : -1;
  const ta = e.agarra ? f - c.R(e.agarra) : -1;
  // el buzo: hombro fuera de cuadro abajo a la izquierda; el brazo, la linterna y el haz son UNA pieza rígida
  const S = {x: -180, y: 2120};
  const fija = tm < 0 ? 0 : interpolate(tm, [0, 14], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const acerca = tm < 0 ? 0 : interpolate(tm, [0, 40], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const busca = e.quieto ? -52 : -53 + 11 * Math.sin(f / 24) + 3 * Math.sin(f / 9);
  const ang = rad(lerp(busca, -50, fija));
  const L = lerp(960, 1150, acerca) + Math.sin(f / 13) * 6; // el buzo avanza hacia la mano
  const W = avanza(S, ang, L); // la muñeca (guante)
  const lente = avanza(W, ang, 250);
  const n = {x: -Math.sin(ang), y: Math.cos(ang)}; // perpendicular al brazo
  const abre = 0.2, largo = 1500;
  const c1 = avanza(lente, ang - abre, largo), c2 = avanza(lente, ang + abre, largo);
  const cono = `M${lente.x + n.x * 30},${lente.y + n.y * 30} L${c2.x},${c2.y} L${c1.x},${c1.y} L${lente.x - n.x * 30},${lente.y - n.y * 30} Z`;
  // la mano de Okene: espera en la puerta oscura de la derecha, entra en la luz y se cierra en la muñeca del buzo
  const angF = rad(-50);
  const Wf = avanza(S, angF, 1150);
  const H0 = avanza(avanza(Wf, angF, 250), angF, 200); // en el haz, un poco más allá de la lente
  const R = {x: 1110, y: 860}; // el brazo sale de la puerta
  const muneca = avanza(Wf, angF, 60); // donde se cierra la mano: la palma (no la muñeca de Okene) cae aquí
  const angG = Math.atan2(muneca.y - R.y, muneca.x - R.x);
  const G = avanza(muneca, angG, -120);
  const oculta = {x: 1010, y: 900};
  const sale = tm < 0 ? 0 : interpolate(tm, [6, 26], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const lanza = ta < 0 ? 0 : interpolate(ta, [0, 7], [0, 1], {...cl, easing: Easing.out(Easing.back(1.4))});
  const cierre = ta < 0 ? 0.05 : interpolate(ta, [4, 11], [0.05, 1], cl);
  const temb = ta >= 0 ? Math.sin(f * 1.9) * 2.5 : 0;
  const H = {x: lerp(lerp(oculta.x, H0.x, sale), G.x, lanza) + temb, y: lerp(lerp(oculta.y, H0.y, sale), G.y, lanza) + Math.sin(f / 7) * 4 * (1 - lanza)};
  const angH = Math.atan2(H.y - R.y, H.x - R.x);
  const codo = {x: (R.x + H.x) / 2 + 20, y: (R.y + H.y) / 2 + 40};
  const burbujas = Array.from({length: 9}, (_, i) => {
    const t = ((f * 2.2 + i * 37) % 260) / 260;
    return {x: 120 + i * 12 + Math.sin(f / 6 + i) * 14 + t * 60, y: 1900 - t * 1400, r: 6 + (i % 4) * 4, op: 1 - t};
  });
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <filter id="ok-suave" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="38" /></filter>
        <mask id="ok-oscuro" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#FFFFFF" />
          <g filter="url(#ok-suave)">
            <path d={cono} fill="#000000" />
            <circle cx={W.x} cy={W.y} r={230} fill="#000000" />
          </g>
        </mask>
        <linearGradient id="ok-haz" gradientUnits="userSpaceOnUse" x1={lente.x} y1={lente.y} x2={avanza(lente, ang, 1300).x} y2={avanza(lente, ang, 1300).y}>
          <stop offset="0" stopColor="#FFF8DA" stopOpacity="0.55" /><stop offset="0.45" stopColor="#D8F0F7" stopOpacity="0.18" /><stop offset="1" stopColor="#D8F0F7" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* el pasillo, boca abajo: arriba el suelo (rejilla), abajo el techo (lámparas); al fondo, la oscuridad */}
      <rect width={1080} height={1920} fill="#4C7884" />
      <path d="M0,0 L1080,0 L690,720 L390,720 Z" fill="#3B6370" stroke={TINTA} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={k * 216} y1={0} x2={390 + k * 60} y2={720} stroke="#2C4C57" strokeWidth={6} />)}
      {[160, 330, 470, 600].map((y, k) => <line key={y} x1={y * 0.54} y1={y} x2={1080 - y * 0.54} y2={y} stroke="#2C4C57" strokeWidth={4 + (3 - k)} />)}
      <path d="M0,1920 L1080,1920 L690,1080 L390,1080 Z" fill="#628F9A" stroke={TINTA} strokeWidth={5} />
      <path d="M470,1150 L610,1150 L630,1195 L450,1195 Z" fill="#E8F1E8" stroke={TINTA} strokeWidth={4} />
      <path d="M380,1420 L700,1420 L740,1520 L340,1520 Z" fill="#E8F1E8" stroke={TINTA} strokeWidth={5} />
      <path d="M0,0 L390,720 L390,1080 L0,1920 Z" fill="#557F8B" stroke={TINTA} strokeWidth={5} />
      <path d="M1080,0 L690,720 L690,1080 L1080,1920 Z" fill="#4F7884" stroke={TINTA} strokeWidth={5} />
      <rect x={390} y={720} width={300} height={360} fill="#16303A" stroke={TINTA} strokeWidth={5} />
      {/* tuberías por la esquina techo-pared */}
      <path d="M0,1700 L390,1060" stroke="#8E6E4E" strokeWidth={26} strokeLinecap="round" />
      <path d="M0,1780 L390,1075" stroke="#6E7E86" strokeWidth={18} strokeLinecap="round" />
      {/* puerta con ojo de buey (izquierda) y cartel de salida boca abajo */}
      <path d="M120,470 L300,690 L300,1130 L120,1430 Z" fill="#6E8F98" stroke={TINTA} strokeWidth={6} />
      <ellipse cx={210} cy={850} rx={44} ry={64} fill="#1B3440" stroke={TINTA} strokeWidth={8} />
      <circle cx={275} cy={950} r={13} fill="#C9A43A" stroke={TINTA} strokeWidth={4} />
      <g transform="translate(250 380) rotate(180) skewY(-28)">
        <rect x={-70} y={-30} width={140} height={60} rx={8} fill="#2E9E5B" stroke={TINTA} strokeWidth={5} />
        <path d="M-40,0 L30,0 M10,-16 L30,0 L10,16" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
      {/* la puerta abierta de la derecha: negra */}
      <path d="M745,640 L1010,420 L1010,1520 L745,1200 Z" fill="#071018" stroke={TINTA} strokeWidth={6} />
      {/* una silla flotando boca abajo */}
      <g transform={`translate(540 ${880 + Math.sin(f / 30) * 14}) rotate(${172 + Math.sin(f / 40) * 8}) scale(0.8)`}>
        <rect x={-50} y={-10} width={100} height={18} fill="#A5793E" stroke={TINTA} strokeWidth={5} />
        <rect x={-50} y={-90} width={16} height={80} fill="#A5793E" stroke={TINTA} strokeWidth={5} />
        <path d="M-42,8 L-42,70 M42,8 L42,70" stroke={TINTA} strokeWidth={9} />
      </g>
      {/* el brazo y la mano de Okene */}
      {sale > 0 ? (
        <g>
          <Trazo pts={[R, codo, {x: H.x - Math.cos(angH) * 10, y: H.y - Math.sin(angH) * 10}]} w={58} color={PIEL_C} borde={7} />
          <g transform={`translate(${H.x} ${H.y}) rotate(${(angH * 180) / Math.PI}) scale(1.25)`}><ManoOkene cierre={cierre} /></g>
        </g>) : null}
      {/* la oscuridad: todo negro salvo el haz y el halo de la linterna */}
      <rect width={1080} height={1920} fill="#02060C" opacity={0.8} mask="url(#ok-oscuro)" />
      <path d={cono} fill="url(#ok-haz)" style={{mixBlendMode: 'screen'}} />
      <Motas f={f} n={46} color="#CFEAF5" op={0.45} />
      {burbujas.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="#BFE3EE" strokeWidth={3} opacity={0.55 * b.op} />)}
      {/* el brazo del buzo: manga de neopreno, guante amarillo agarrando la linterna; el haz sale de la lente */}
      <path d={`M${S.x + n.x * 120},${S.y + n.y * 120} L${W.x + n.x * 58},${W.y + n.y * 58} L${W.x - n.x * 58},${W.y - n.y * 58} L${S.x - n.x * 120},${S.y - n.y * 120} Z`}
        fill="#16191F" stroke={TINTA} strokeWidth={7} />
      <path d={`M${S.x + n.x * 30},${S.y + n.y * 30} L${W.x + n.x * 14},${W.y + n.y * 14}`} stroke="#2F6E9B" strokeWidth={14} />
      <Trazo pts={[avanza(W, ang, -30), avanza(W, ang, 200)]} w={58} color="#3A404B" borde={7} />
      <Trazo pts={[avanza(W, ang, 190), avanza(W, ang, 240)]} w={86} color="#1D2026" borde={7} />
      <ellipse cx={lente.x} cy={lente.y} rx={14} ry={40} transform={`rotate(${(ang * 180) / Math.PI} ${lente.x} ${lente.y})`} fill="#FFF6C8" stroke={TINTA} strokeWidth={5} />
      <circle cx={lente.x} cy={lente.y} r={70} fill="#FFF6C8" opacity={0.25} />
      <g transform={`translate(${W.x} ${W.y}) rotate(${(ang * 180) / Math.PI})`}>
        <rect x={-62} y={-64} width={112} height={128} rx={44} fill="#E1B23E" stroke={TINTA} strokeWidth={7} />
        {[-36, -12, 12, 36].map((x) => <path key={x} d={`M${x},-60 Q${x + 8},0 ${x},60`} stroke="#B9871F" strokeWidth={5} fill="none" />)}
      </g>
      {/* si la mano ya agarró, va por encima del guante */}
      {lanza > 0.6 ? (
        <g transform={`translate(${H.x} ${H.y}) rotate(${(angH * 180) / Math.PI}) scale(1.25)`}><ManoOkene cierre={cierre} /></g>) : null}
    </svg>
  );
};

// ---------- el remolcador en el oleaje (mundo) ----------
const Remolcador: React.FC<{luces?: boolean}> = ({luces = true}) => (
  <g>
    <path d="M-300,0 L300,0 L250,110 L-260,110 Q-300,60 -300,0 Z" fill="#B83A2E" stroke={TINTA} strokeWidth={7} />
    <rect x={-300} y={-8} width={600} height={22} fill="#F4F1EA" stroke={TINTA} strokeWidth={5} />
    <rect x={-170} y={-170} width={260} height={162} fill="#F4F1EA" stroke={TINTA} strokeWidth={7} />
    <rect x={-120} y={-270} width={170} height={100} fill="#F4F1EA" stroke={TINTA} strokeWidth={7} />
    {[-150, -95, -40, 15].map((x) => <rect key={x} x={x} y={-140} width={40} height={36} fill={luces ? '#FFE9A6' : '#9FB7C7'} stroke={TINTA} strokeWidth={4} />)}
    {[-105, -50, 0].map((x) => <rect key={x} x={x} y={-250} width={38} height={34} fill={luces ? '#FFE9A6' : '#9FB7C7'} stroke={TINTA} strokeWidth={4} />)}
    <rect x={120} y={-120} width={44} height={112} fill="#2C3E50" stroke={TINTA} strokeWidth={6} />
    <line x1={-40} y1={-270} x2={-40} y2={-380} stroke={TINTA} strokeWidth={7} />
    <circle cx={-40} cy={-385} r={10} fill={luces ? '#FF5B4A' : '#7A2A24'} />
    <path d="M190,-8 L190,-60 L270,-60" fill="none" stroke={TINTA} strokeWidth={8} />
  </g>
);

const ola = (y: number, a: number, fase: number, k = 0.008) => {
  let d = `M0,1920 L0,${y}`;
  for (let x = 0; x <= 1080; x += 30) d += ` L${x},${y + Math.sin(x * k + fase) * a}`;
  return d + ' L1080,1920 Z';
};

const MarNoche: React.FC<{e: Extract<ElementoOkene, {tipo: 'mar_noche'}>; f: number; c: CtxOkene}> = ({e, f, c}) => {
  const tv = e.vuelca ? f - c.R(e.vuelca) : -1;
  const giro = tv < 0 ? 0 : interpolate(tv, [0, 34], [0, 180], {...cl, easing: Easing.inOut(Easing.cubic)});
  const hunde = tv < 0 ? 0 : interpolate(tv, [20, 90], [0, 260], {...cl, easing: Easing.in(Easing.quad)});
  const balanceo = tv < 0 ? Math.sin(f / 14) * 9 : 0;
  const cy = 1010 + Math.sin(f / 14 + 1) * 18 + hunde;
  const salpica = tv < 0 ? 0 : interpolate(tv, [14, 26, 60], [0, 1, 0], cl);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs><linearGradient id="ok-noche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1430" /><stop offset="1" stopColor="#24365E" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#ok-noche)" />
      {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={(i * 97) % 620 + 60} r={2 + (i % 3)} fill="#FFFFFF" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />)}
      <circle cx={840} cy={300} r={70} fill="#F4F1EA" opacity={0.9} />
      <circle cx={870} cy={285} r={62} fill="#0F1A3A" />
      <path d={ola(1060, 40, f / 12, 0.006)} fill="#1C3A66" />
      <g transform={`translate(540 ${cy}) rotate(${balanceo + giro}) scale(1.35)`}><Remolcador luces={giro < 90} /></g>
      <path d={ola(1100, 46, -f / 10 + 1, 0.009)} fill="#183258" opacity={0.95} />
      <path d={ola(1180, 30, f / 8 + 2, 0.012)} fill="#142B4D" />
      {salpica > 0 ? [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={360 + i * 70} cy={1060 - salpica * (80 + (i % 3) * 60)} r={22 + (i % 2) * 12} fill="#DCEBFA" opacity={salpica} />) : null}
      <path d={ola(1300, 24, -f / 9, 0.01)} fill="#0F2240" />
      {[0, 1, 2].map((k) => <path key={k} d={Array.from({length: 10}, (_, i) => {
        const x = ((i * 130 + k * 47 + f * (3 + k)) % 1200) - 60;
        const y = [1100, 1180, 1300][k] + Math.sin(x * [0.009, 0.012, 0.01][k] + [-f / 10 + 1, f / 8 + 2, -f / 9][k]) * [46, 30, 24][k];
        return `M${x - 30},${y} Q${x},${y - 14} ${x + 30},${y}`;
      }).join(' ')} stroke="#DCEBFA" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />)}
      {Array.from({length: 70}, (_, i) => {
        const x = (i * 157 + f * 9) % 1180 - 50, y = (i * 263 + f * 38) % 1920;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#9FB7D6" strokeWidth={3} opacity={0.45} />;
      })}
    </svg>
  );
};

// ---------- corte del barco (mundo) ----------
// coordenadas del barco sin girar, centrado en (540, 960)
const CASCO = 'M110,900 L970,900 L900,1180 L190,1180 Q120,1060 110,900 Z';
const OFICINA = {x: 600, y: 920, w: 280, h: 240}; // aquí queda el aire
const BANO = {x: 230, y: 920, w: 170, h: 240};

// Okene: figura sin rasgos (persona real), camiseta de tirantes y pantalón corto. Pies en (x, y).
// brazos 0 = abajo; 1 = arriba, con las manos apoyadas en el «techo» (el suelo del barco volcado)
const Silueta: React.FC<{x: number; y: number; esc?: number; brazos?: number; f: number}> = ({x, y, esc = 1, brazos = 0, f}) => {
  const resp = Math.sin(f / 11) * 3;
  const mano = (lado: number) => ({x: lado * lerp(34, 46, brazos), y: lerp(-58, -190, brazos)});
  const codo = (lado: number) => ({x: lado * lerp(40, 58, brazos), y: lerp(-92, -150, brazos)});
  return (
    <g transform={`translate(${x} ${y + resp}) scale(${esc})`}>
      <Trazo pts={[{x: -14, y: -62}, {x: -16, y: -4}]} w={20} color={PIEL_C} borde={5} />
      <Trazo pts={[{x: 14, y: -62}, {x: 16, y: -4}]} w={20} color={PIEL_C} borde={5} />
      <path d="M-30,-80 L30,-80 L32,-44 L4,-44 L0,-54 L-4,-44 L-32,-44 Z" fill="#2B4A7A" stroke={TINTA} strokeWidth={5} />
      {[-1, 1].map((l) => <Trazo key={l} pts={[{x: l * 24, y: -124}, codo(l), mano(l)]} w={17} color={PIEL_C} borde={5} />)}
      <path d="M-30,-130 Q0,-140 30,-130 L30,-78 L-30,-78 Z" fill="#F1ECE2" stroke={TINTA} strokeWidth={5} />
      <path d="M-14,-131 Q0,-118 14,-131" stroke={TINTA} strokeWidth={4} fill="none" />
      {[-1, 1].map((l) => <circle key={l} cx={mano(l).x} cy={mano(l).y} r={11} fill={PIEL_C} stroke={TINTA} strokeWidth={4} />)}
      <rect x={-8} y={-146} width={16} height={18} fill={PIEL_C} stroke={TINTA} strokeWidth={4} />
      <circle cx={0} cy={-166} r={25} fill={PIEL_C} stroke={TINTA} strokeWidth={5} />
      <path d="M-24,-172 Q0,-198 24,-172 Q12,-184 0,-184 Q-12,-184 -24,-172 Z" fill="#1E1410" />
    </g>
  );
};

const CorteBarco: React.FC<{e: Extract<ElementoOkene, {tipo: 'corte_barco'}>; f: number; c: CtxOkene}> = ({e, f, c}) => {
  const tg = e.gira ? f - c.R(e.gira) : -1;
  const giro = e.volcado ? 180 : tg < 0 ? 0 : interpolate(tg, [0, 36], [0, 180], {...cl, easing: Easing.inOut(Easing.cubic)});
  const ta = e.agua ? f - c.R(e.agua) : -1;
  const nivel = e.volcado && !e.agua ? 1 : ta < 0 ? 0 : interpolate(ta, [0, 80], [0, 1], {...cl, easing: Easing.out(Easing.quad)});
  const volcado = giro >= 179;
  // en coordenadas del barco: con el barco boca abajo el agua «sube» de y=900 (cubierta) hacia y=1180 (quilla)
  const alto = 280 * nivel;
  const aire = OFICINA.y + OFICINA.h * 0.5; // la mitad de la oficina, junto a su suelo (ahora arriba), queda con aire
  const okeneEnOficina = volcado && nivel > 0.15;
  const okeneOp = okeneEnOficina ? (e.agua ? interpolate(ta, [12, 24], [0, 1], cl) : 1) : 1;
  const fondo = interpolate(giro, [0, 180], [0, 1], cl);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="ok-corte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={fondo > 0.5 ? '#0E2A45' : '#152447'} /><stop offset="1" stopColor={fondo > 0.5 ? '#061322' : '#2A3E66'} /></linearGradient>
        <clipPath id="ok-casco"><path d={CASCO} /></clipPath>
        <mask id="ok-aire">
          <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" />
          <rect x={OFICINA.x} y={aire} width={OFICINA.w} height={OFICINA.h * 0.5 + 2} fill="#000000" />
        </mask>
      </defs>
      <rect width={1080} height={1920} fill="url(#ok-corte)" />
      <Motas f={f} n={fondo > 0.5 ? 30 : 0} color="#9CC8DC" op={0.5} />
      <g transform={`rotate(${giro} 540 1040)`}>
        {/* superestructura (puente) */}
        <rect x={300} y={700} width={420} height={200} fill="#DCE3E8" stroke={TINTA} strokeWidth={7} />
        <rect x={380} y={590} width={250} height={110} fill="#DCE3E8" stroke={TINTA} strokeWidth={7} />
        {[0, 1, 2].map((k) => <rect key={k} x={400 + k * 75} y={612} width={55} height={44} fill="#9FB7C7" stroke={TINTA} strokeWidth={4} />)}
        {/* casco y compartimentos */}
        <path d={CASCO} fill="#F1E9DA" stroke={TINTA} strokeWidth={8} />
        <rect x={BANO.x} y={BANO.y} width={BANO.w} height={BANO.h} fill="#D9ECF2" stroke={TINTA} strokeWidth={5} />
        <rect x={OFICINA.x} y={OFICINA.y} width={OFICINA.w} height={OFICINA.h} fill="#EADBB8" stroke={TINTA} strokeWidth={5} />
        <rect x={420} y={920} width={160} height={240} fill="#E7D3C0" stroke={TINTA} strokeWidth={5} />
        {/* muebles: retrete en el baño, mesa y estantería en la oficina (en el suelo del barco: y=1160) */}
        <path d={`M${BANO.x + 100},1160 L${BANO.x + 100},1110 L${BANO.x + 150},1110 L${BANO.x + 150},1160 Z`} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
        <rect x={OFICINA.x + 30} y={1100} width={130} height={14} fill="#8A6B4E" stroke={TINTA} strokeWidth={4} />
        <line x1={OFICINA.x + 50} y1={1114} x2={OFICINA.x + 50} y2={1160} stroke={TINTA} strokeWidth={5} />
        <line x1={OFICINA.x + 140} y1={1114} x2={OFICINA.x + 140} y2={1160} stroke={TINTA} strokeWidth={5} />
        <rect x={OFICINA.x + 200} y={960} width={60} height={200} fill="#B88A5E" stroke={TINTA} strokeWidth={4} />
        <path d="M110,900 L970,900" stroke={TINTA} strokeWidth={8} />
        {/* el agua: entra desde la cubierta (abajo en pantalla) y deja aire junto al suelo de la oficina */}
        {nivel > 0 ? (
          <g clipPath="url(#ok-casco)" mask="url(#ok-aire)">
            <rect x={100} y={900} width={880} height={alto} fill="#2F7FA8" opacity={0.82} />
            <path d={`M100,${900 + alto} ${Array.from({length: 23}, (_, i) => `L${100 + i * 40},${900 + alto + Math.sin(f / 5 + i) * 5}`).join(' ')} L980,${900 + alto}`}
              stroke="#BFE8F7" strokeWidth={5} fill="none" />
          </g>) : null}
        {/* la bolsa de aire: línea de agua dentro de la oficina */}
        {volcado && nivel > 0.6 ? (
          <g>
            <path d={`M${OFICINA.x},${aire} ${Array.from({length: 8}, (_, i) => `L${OFICINA.x + i * 40},${aire + Math.sin(f / 6 + i) * 4}`).join(' ')} L${OFICINA.x + OFICINA.w},${aire}`}
              stroke="#BFE8F7" strokeWidth={6} fill="none" />
          </g>) : null}
        {/* Okene: en el baño; con el barco volcado, en la oficina con la cabeza en el aire */}
        {okeneEnOficina ? null : <Silueta x={BANO.x + 60} y={1160} esc={0.8} f={f} />}
        {/* el puente también se llena */}
        {volcado && nivel > 0.3 ? <g opacity={0.82}><rect x={300} y={700} width={420} height={200} fill="#2F7FA8" /><rect x={380} y={590} width={250} height={110} fill="#2F7FA8" /></g> : null}
      </g>
      {/* en pantalla, la bolsa de aire queda en x 200-480, y 920-1040 (la oficina, boca abajo) */}
      {okeneEnOficina ? <g opacity={okeneOp}><Silueta x={340} y={1150} esc={0.85} brazos={1} f={f} /></g> : null}
      {okeneEnOficina ? <rect x={200} y={1040} width={280} height={120} fill="#2F7FA8" opacity={0.55 * okeneOp} /> : null}
      {/* burbujas que suben mientras se hunde */}
      {fondo > 0.5 ? Array.from({length: 14}, (_, i) => {
        const y = 1500 - ((f * (3 + (i % 4)) + i * 140) % 1500);
        return <circle key={i} cx={200 + (i * 61) % 700 + Math.sin(f / 9 + i) * 10} cy={y} r={5 + (i % 4) * 3} fill="none" stroke="#BFE8F7" strokeWidth={3} opacity={0.6} />;
      }) : null}
    </svg>
  );
};

// ---------- el vaso boca abajo (pantalla, a sangre) ----------
const Vaso: React.FC<{f: number; en: number; mete?: number}> = ({f, en, mete}) => {
  const op = interpolate(f - en, [0, 6], [0, 1], cl);
  const t = mete === undefined ? f - en - 10 : f - mete;
  const baja = interpolate(t, [0, 40], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const sup = 980; // superficie del agua en el cubo
  const vy = lerp(560, 1180, baja); // borde de la boca del vaso
  const dentro = Math.max(sup, vy - 330 + 60 * baja); // nivel del agua dentro del vaso: apenas sube
  const etiqueta = interpolate(t, [44, 56], [0, 1], cl);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <g transform={`translate(540 960) scale(${1 + (f - en) * 0.0008}) translate(-540 -960)`}>
        <rect width={1080} height={1920} fill="#F6EFDF" />
        <rect x={0} y={1640} width={1080} height={280} fill="#C9A77E" />
        {/* el cubo de cristal */}
        <rect x={150} y={720} width={780} height={920} rx={20} fill="#EAF6FB" stroke={TINTA} strokeWidth={8} />
        <rect x={158} y={sup} width={764} height={652} fill="#5FB3D6" />
        <path d={`M158,${sup} ${Array.from({length: 20}, (_, i) => `L${158 + i * 40},${sup + Math.sin(f / 6 + i) * 5}`).join(' ')} L922,${sup}`} stroke="#E4F6FC" strokeWidth={5} fill="none" />
        {/* el vaso: boca abajo */}
        <g>
          <path d={`M400,${vy - 420} L680,${vy - 420} L700,${vy} L380,${vy} Z`} fill="#FFFFFF" opacity={0.35} />
          <rect x={386} y={dentro} width={308} height={Math.max(0, vy - dentro)} fill="#5FB3D6" />
          <path d={`M400,${vy - 420} L680,${vy - 420} L700,${vy} L380,${vy} Z`} fill="none" stroke={TINTA} strokeWidth={8} />
          <path d={`M425,${vy - 390} L440,${vy - 120}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
        </g>
        {/* la mano que lo empuja */}
        <g transform={`translate(540 ${vy - 470})`}>
          <rect x={-90} y={-60} width={180} height={70} rx={30} fill="#F2C9A0" stroke={TINTA} strokeWidth={6} />
          <rect x={-60} y={-260} width={120} height={210} fill="#2F6E9B" stroke={TINTA} strokeWidth={6} />
        </g>
        {etiqueta > 0 ? (
          <g opacity={etiqueta}>
            <g transform={`translate(540 ${(vy - 420 + dentro) / 2})`}>
              <rect x={-110} y={-48} width={220} height={86} rx={20} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
              <text x={0} y={18} textAnchor="middle" style={{...fuente, fontSize: 56}} fill={TINTA}>AIRE</text>
            </g>
            <g transform="translate(820 1480)">
              <rect x={-110} y={-44} width={220} height={78} rx={18} fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
              <text x={0} y={14} textAnchor="middle" style={{...fuente, fontSize: 46}} fill="#2F6E9B">AGUA</text>
            </g>
          </g>) : null}
      </g>
    </svg>
  );
};

// ---------- el fondo del mar (mundo) ----------
const FondoMar: React.FC<{e: Extract<ElementoOkene, {tipo: 'fondo_mar'}>; f: number; c: CtxOkene}> = ({e, f, c}) => {
  const tc = e.cota ? f - c.R(e.cota) : -1;
  const ct = tc < 0 ? 0 : interpolate(tc, [0, 18], [0, 1], cl);
  const tb = e.buzos ? f - c.R(e.buzos) : -1;
  const bajan = tb < 0 ? 0 : interpolate(tb, [0, 140], [0, 1], {...cl, easing: Easing.inOut(Easing.sin)});
  const dia = !!e.dia;
  const latido = 0.75 + 0.25 * Math.sin(f / 9);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="ok-mar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dia ? '#3E9BC4' : '#1A4C70'} /><stop offset="0.5" stopColor={dia ? '#1C5A80' : '#0D2A45'} /><stop offset="1" stopColor={dia ? '#0E2F4C' : '#050F1C'} />
        </linearGradient>
        <radialGradient id="ok-brillo"><stop offset="0" stopColor="#FFF3B0" stopOpacity="0.95" /><stop offset="0.5" stopColor="#FFD75A" stopOpacity="0.45" /><stop offset="1" stopColor="#FFD75A" stopOpacity="0" /></radialGradient>
        <linearGradient id="ok-rayo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ok-mar)" />
      {/* superficie y rayos de luz */}
      <path d={ola(250, 10, f / 15, 0.015)} fill="none" />
      <rect x={0} y={0} width={1080} height={250} fill={dia ? '#BFE6F5' : '#203A5A'} opacity={0.6} />
      <path d={`M0,250 ${Array.from({length: 37}, (_, i) => `L${i * 30},${250 + Math.sin(i * 0.5 + f / 12) * 8}`).join(' ')} L1080,250`} stroke="#E4F6FC" strokeWidth={5} fill="none" opacity={0.8} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${120 + k * 260 + Math.sin(f / 30 + k) * 30},250 L${60 + k * 260},1500 L${200 + k * 260},1500 Z`} fill="url(#ok-rayo)" opacity={dia ? 1 : 0.4} />)}
      {e.superficie ? (
        <g transform={`translate(720 ${250 + Math.sin(f / 16) * 6})`}>
          <path d="M-260,-60 L260,-60 L220,40 L-230,40 Z" fill="#2C3E50" stroke={TINTA} strokeWidth={6} />
          <rect x={-160} y={-170} width={240} height={110} fill="#F4F1EA" stroke={TINTA} strokeWidth={6} />
          <rect x={120} y={-150} width={20} height={90} fill="#E1B23E" stroke={TINTA} strokeWidth={4} />
          <text x={-40} y={-100} textAnchor="middle" style={{...fuente, fontSize: 34}} fill={TINTA}>BUZOS</text>
        </g>) : null}
      {/* cabo hasta el barco hundido */}
      {e.superficie ? <path d={`M700,290 Q${640 + Math.sin(f / 20) * 20},800 520,1330`} stroke="#E9D8A6" strokeWidth={5} fill="none" /> : null}
      {/* fondo de arena */}
      <path d="M0,1500 Q270,1460 540,1500 T1080,1490 L1080,1920 L0,1920 Z" fill="#8C7A5B" stroke={TINTA} strokeWidth={6} />
      {[80, 300, 860, 990].map((x, i) => <path key={x} d={`M${x},1500 q${10 + i * 4},-${70 + i * 20} ${-6},-${150 + i * 30}`} stroke="#3F7A55" strokeWidth={14} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(f / 18 + i) * 6} ${x} 1500)`} />)}
      {/* el remolcador boca abajo, con la quilla arriba, la hélice y el timón (para que se lea como barco) */}
      <g transform="translate(560 1490) scale(1.5)">
        <rect x={-170} y={0} width={260} height={120} fill="#7F8C8D" stroke={TINTA} strokeWidth={5} />
        <path d="M-300,0 L300,0 L250,-110 L-260,-110 Q-300,-60 -300,0 Z" fill="#9C3A2E" stroke={TINTA} strokeWidth={5} />
        <rect x={-300} y={-14} width={600} height={18} fill="#C9C2B4" stroke={TINTA} strokeWidth={4} />
        <path d="M-250,-110 L240,-110" stroke={TINTA} strokeWidth={9} />
        <path d="M250,-110 L262,-170 L300,-170 L290,-110 Z" fill="#6B6B6B" stroke={TINTA} strokeWidth={4} />
        <g transform={`translate(215 -128) rotate(${f * 0.4})`}>
          <ellipse cx={0} cy={-22} rx={9} ry={22} fill="#C9A43A" stroke={TINTA} strokeWidth={3} />
          <ellipse cx={0} cy={22} rx={9} ry={22} fill="#C9A43A" stroke={TINTA} strokeWidth={3} />
          <circle r={7} fill="#6B6B6B" stroke={TINTA} strokeWidth={3} />
        </g>
        {[-210, -150, -60, 30, 120].map((x, i) => <circle key={x} cx={x} cy={-55 - (i % 2) * 8} r={10 + (i % 3) * 4} fill="#6E2A22" opacity={0.6} />)}
        {[-140, -60, 20].map((x) => <circle key={x} cx={x} cy={-40} r={14} fill={x === -60 && e.burbuja ? '#FFE9A6' : '#3B4A5A'} stroke={TINTA} strokeWidth={4} />)}
      </g>
      <path d="M0,1530 Q300,1500 560,1540 T1080,1520 L1080,1920 L0,1920 Z" fill="#8C7A5B" stroke={TINTA} strokeWidth={6} />
      <rect x={0} y={1290} width={1080} height={630} fill="#061322" opacity={dia ? 0.1 : 0.25} />
      {e.burbuja ? (
        <g>
          <circle cx={470} cy={1430} r={130 * latido} fill="url(#ok-brillo)" />
        </g>) : null}
      {/* los buzos bajan por el cabo */}
      {tb >= 0 ? [0, 1].map((i) => {
        const u = Math.max(0, bajan - i * 0.12);
        const x = lerp(690, 575, u) + i * 60, y = lerp(330, 1180, u) - i * 90;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${70 + Math.sin(f / 8 + i) * 6})`}>
            <rect x={-70} y={-22} width={140} height={44} rx={22} fill="#1C1C22" stroke={TINTA} strokeWidth={5} />
            <rect x={-40} y={-40} width={70} height={22} rx={10} fill="#E1B23E" stroke={TINTA} strokeWidth={4} />
            <circle cx={-84} cy={0} r={24} fill="#1C1C22" stroke={TINTA} strokeWidth={5} />
            <rect x={-100} y={-10} width={22} height={18} rx={5} fill="#9FD3E8" />
            <path d={`M70,-10 L120,${-30 + Math.sin(f / 4 + i) * 14} M70,10 L120,${30 - Math.sin(f / 4 + i) * 14}`} stroke="#1C1C22" strokeWidth={14} strokeLinecap="round" />
            <path d="M-96,8 L-260,60 L-260,-30 Z" fill="#FFF7D6" opacity={0.25} />
          </g>);
      }) : null}
      <Motas f={f} n={36} color="#CFEAF5" op={0.45} semilla={3} />
      {ct > 0 ? (
        <g opacity={ct}>
          <line x1={190} y1={250} x2={190} y2={lerp(250, 1470, ct)} stroke="#FFFFFF" strokeWidth={8} strokeDasharray="26 14" />
          <path d="M160,250 L220,250 M160,1470 L220,1470" stroke="#FFFFFF" strokeWidth={8} />
          <g transform="translate(250 620)">
            <rect x={-95} y={-60} width={190} height={104} rx={22} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
            <text x={0} y={18} textAnchor="middle" style={{...fuente, fontSize: 54}} fill={TINTA}>30 m</text>
          </g>
        </g>) : null}
    </svg>
  );
};

// ---------- la cámara de descompresión (pantalla, a sangre) ----------
const CamaraDeco: React.FC<{f: number; en: number; baja?: number}> = ({f, en, baja}) => {
  const op = interpolate(f - en, [0, 6], [0, 1], cl);
  const t = baja === undefined ? f - en : f - baja;
  const aguja = interpolate(t, [0, 120], [70, -70], cl);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <g transform={`translate(540 960) scale(${1 + (f - en) * 0.0009}) translate(-540 -960)`}>
        <rect width={1080} height={1920} fill="#D7DEE3" />
        <rect x={0} y={1420} width={1080} height={500} fill="#9AA5B1" />
        {/* el cilindro */}
        <rect x={60} y={760} width={960} height={560} rx={280} fill="#C8CFD6" stroke={TINTA} strokeWidth={9} />
        {[260, 540, 820].map((x) => <line key={x} x1={x} y1={765} x2={x} y2={1315} stroke="#8C98A4" strokeWidth={8} />)}
        <circle cx={160} cy={1040} r={70} fill="#AEB8C2" stroke={TINTA} strokeWidth={7} />
        {/* ventanilla con Okene tumbado, en silueta */}
        <circle cx={540} cy={1000} r={150} fill="#1E3550" stroke={TINTA} strokeWidth={12} />
        <circle cx={540} cy={1000} r={150} fill="none" stroke="#E1B23E" strokeWidth={6} />
        <g transform="translate(540 1050) rotate(-90)">
          <circle cx={0} cy={-40} r={34} fill={PIEL} stroke={TINTA} strokeWidth={5} />
          <path d="M-34,0 L-30,140 L30,140 L34,0 Z" fill="#E9E2D2" stroke={TINTA} strokeWidth={5} />
        </g>
        <path d="M440,900 L500,880" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
        {/* manómetro: la presión baja poco a poco */}
        <g transform="translate(860 560)">
          <line x1={0} y1={90} x2={0} y2={200} stroke={TINTA} strokeWidth={10} />
          <circle r={110} fill="#FFFFFF" stroke={TINTA} strokeWidth={9} />
          <path d="M-80,40 A90,90 0 0 1 80,40" fill="none" stroke="#C0392B" strokeWidth={10} strokeDasharray="20 10" />
          <line x1={0} y1={0} x2={Math.sin(aguja * Math.PI / 180) * 80} y2={-Math.cos(aguja * Math.PI / 180) * 80} stroke={TINTA} strokeWidth={9} strokeLinecap="round" />
          <circle r={14} fill={TINTA} />
        </g>
        <text x={540} y={1490} textAnchor="middle" style={{...fuente, fontSize: 50}} fill={TINTA}>CÁMARA DE DESCOMPRESIÓN</text>
      </g>
    </svg>
  );
};

export const PiezaOkene: React.FC<{e: ElementoOkene; f: number; en: number; fin: number; c: CtxOkene}> = ({e, f, en, c}) => {
  const m = (x?: Marca) => (x === undefined ? undefined : c.R(x));
  switch (e.tipo) {
    case 'pasillo': return <Pasillo e={e} f={f} c={c} />;
    case 'mar_noche': return <MarNoche e={e} f={f} c={c} />;
    case 'corte_barco': return <CorteBarco e={e} f={f} c={c} />;
    case 'vaso': return <Vaso f={f} en={en} mete={m(e.mete)} />;
    case 'fondo_mar': return <FondoMar e={e} f={f} c={c} />;
    case 'camara_deco': return <CamaraDeco f={f} en={en} baja={m(e.baja)} />;
    default: return null;
  }
};
