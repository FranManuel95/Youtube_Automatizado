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
const Pasillo: React.FC<{e: Extract<ElementoOkene, {tipo: 'pasillo'}>; f: number; c: CtxOkene}> = ({e, f, c}) => {
  const tm = e.mano ? f - c.R(e.mano) : -1;
  const ta = e.agarra ? f - c.R(e.agarra) : -1;
  // la linterna barre y, cuando aparece la mano, se queda en ella
  const ox = 170, oy = 1640; // la mano del buzo con la linterna (abajo a la izquierda)
  const fija = tm < 0 ? 0 : interpolate(tm, [0, 10], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const barrido = -0.62 + Math.sin(f / 22) * 0.22;
  const haciaMano = Math.atan2(1230 - oy, 640 - ox);
  const dir = e.quieto ? -0.62 : lerp(barrido, haciaMano, fija); // radianes respecto a la horizontal
  const largo = 1300, abre = 0.22;
  const p1 = {x: ox + Math.cos(dir - abre) * largo, y: oy + Math.sin(dir - abre) * largo};
  const p2 = {x: ox + Math.cos(dir + abre) * largo, y: oy + Math.sin(dir + abre) * largo};
  const cono = `M${ox},${oy} L${p1.x},${p1.y} L${p2.x},${p2.y} Z`;
  // la mano de Okene sale de la puerta de la derecha
  const sale = tm < 0 ? 0 : interpolate(tm, [4, 22], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const coge = ta < 0 ? 0 : interpolate(ta, [0, 8], [0, 1], {...cl, easing: Easing.out(Easing.back(2))});
  const mano = {x: lerp(900, 650, sale) - coge * 90, y: lerp(1200, 1230, sale) + coge * 50};
  const guante = {x: lerp(430, 470, fija), y: lerp(1330, 1290, fija)};
  const tiembla = coge > 0 ? Math.sin(f * 1.7) * 3 : 0;
  const escena = (luz: boolean) => (
    <g>
      <rect width={1080} height={1920} fill={luz ? '#3E6C7E' : '#0B1828'} />
      {/* pasillo en perspectiva: el techo es el suelo (el barco está boca abajo) */}
      <path d="M0,0 L1080,0 L760,620 L320,620 Z" fill={luz ? '#56808E' : '#102236'} />
      <path d="M0,1920 L1080,1920 L760,1300 L320,1300 Z" fill={luz ? '#2F5566' : '#0A1828'} />
      <path d="M0,0 L320,620 L320,1300 L0,1920 Z" fill={luz ? '#467584' : '#0E1F31'} />
      <path d="M1080,0 L760,620 L760,1300 L1080,1920 Z" fill={luz ? '#4B7A8A' : '#0F2134'} />
      <rect x={320} y={620} width={440} height={680} fill={luz ? '#1D3A47' : '#060F1A'} />
      {/* rejilla del suelo arriba, lámparas boca abajo, puertas */}
      {[0, 1, 2, 3].map((k) => <line key={k} x1={120 + k * 280} y1={0} x2={380 + k * 107} y2={620} stroke={luz ? '#2E5260' : '#0B1622'} strokeWidth={8} />)}
      {[0, 1].map((k) => <g key={k}><rect x={470 + k * 0} y={1340 + k * 260} width={140 + k * 90} height={36 + k * 20} rx={10} fill={luz ? '#C9D6D8' : '#0C1520'} stroke={TINTA} strokeWidth={4} /></g>)}
      <path d="M800,640 L1000,420 L1000,1500 L800,1280 Z" fill={luz ? '#173040' : '#03070D'} stroke={luz ? TINTA : '#0B1622'} strokeWidth={6} />
      <path d="M140,500 L280,650 L280,1260 L140,1420 Z" fill={luz ? '#24485A' : '#050A12'} stroke={luz ? TINTA : '#0B1622'} strokeWidth={6} />
      <circle cx={230} cy={900} r={18} fill={luz ? '#C9A43A' : '#0B1622'} stroke={TINTA} strokeWidth={4} />
      {/* la mano de Okene */}
      {sale > 0 ? (
        <g transform={`translate(${mano.x + tiembla} ${mano.y}) rotate(${lerp(-10, 35, coge)})`}>
          <path d="M240,-30 L40,-26 L40,26 L240,30 Z" fill={luz ? '#E9E2D2' : '#1A2A3A'} stroke={TINTA} strokeWidth={5} />
          <path d="M-36,-34 Q-60,-30 -70,-8 L-92,-14 Q-104,-6 -94,6 L-70,14 Q-66,30 -44,34 L36,30 L44,-28 Z"
            fill={luz ? PIEL : '#22303F'} stroke={TINTA} strokeWidth={5} />
          {[-24, -8, 8, 24].map((y, i) => <path key={i} d={`M-40,${y} L${-80 - coge * -30 - (i === 0 ? 0 : 8)},${y + coge * 18}`}
            stroke={luz ? '#5A321D' : '#0A121C'} strokeWidth={13} strokeLinecap="round" />)}
        </g>) : null}
      {/* el brazo del buzo con la linterna y el guante */}
      <g>
        <path d={`M-40,1960 L${guante.x - 60},${guante.y + 40} L${guante.x + 10},${guante.y + 110} L60,1990 Z`} fill={luz ? '#1C1C22' : '#0A0F16'} stroke={TINTA} strokeWidth={6} />
        <rect x={guante.x - 50} y={guante.y - 20} width={110} height={90} rx={34} fill={luz ? '#E1B23E' : '#151A22'} stroke={TINTA} strokeWidth={6} />
      </g>
    </g>
  );
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <clipPath id="ok-cono"><path d={cono} /></clipPath>
        <radialGradient id="ok-luz" cx={ox} cy={oy} r={1300} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF7D6" stopOpacity="0.55" /><stop offset="0.6" stopColor="#CFE8F0" stopOpacity="0.18" /><stop offset="1" stopColor="#CFE8F0" stopOpacity="0" />
        </radialGradient>
      </defs>
      {escena(false)}
      <g clipPath="url(#ok-cono)">{escena(true)}<rect width={1080} height={1920} fill="url(#ok-luz)" /></g>
      <Motas f={f} n={40} color="#BFE3EE" op={0.5} />
      {/* la linterna */}
      <g transform={`translate(${ox} ${oy}) rotate(${dir * 180 / Math.PI})`}>
        <rect x={-30} y={-26} width={110} height={52} rx={12} fill="#2B2B33" stroke={TINTA} strokeWidth={5} />
        <rect x={74} y={-32} width={24} height={64} rx={6} fill="#FFF3B0" stroke={TINTA} strokeWidth={5} />
      </g>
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
      <g transform={`translate(540 ${cy}) rotate(${balanceo + giro})`}><Remolcador luces={giro < 90} /></g>
      <path d={ola(1100, 46, -f / 10 + 1, 0.009)} fill="#183258" opacity={0.95} />
      <path d={ola(1180, 30, f / 8 + 2, 0.012)} fill="#142B4D" />
      {salpica > 0 ? [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={360 + i * 70} cy={1060 - salpica * (80 + (i % 3) * 60)} r={22 + (i % 2) * 12} fill="#DCEBFA" opacity={salpica} />) : null}
      <path d={ola(1300, 24, -f / 9, 0.01)} fill="#0F2240" />
    </svg>
  );
};

// ---------- corte del barco (mundo) ----------
// coordenadas del barco sin girar, centrado en (540, 960)
const CASCO = 'M110,900 L970,900 L900,1180 L190,1180 Q120,1060 110,900 Z';
const OFICINA = {x: 600, y: 920, w: 280, h: 240}; // aquí queda el aire
const BANO = {x: 230, y: 920, w: 170, h: 240};

const Silueta: React.FC<{x: number; y: number; esc?: number; brazos?: number; f: number}> = ({x, y, esc = 1, brazos = 0, f}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 11) * 3}) scale(${esc})`}>
    <path d="M-26,0 L-22,-84 Q0,-100 22,-84 L26,0 Z" fill="#E9E2D2" stroke={TINTA} strokeWidth={5} />
    <line x1={-18} y1={-76} x2={-44} y2={lerp(-30, -110, brazos)} stroke={PIEL} strokeWidth={11} strokeLinecap="round" />
    <line x1={18} y1={-76} x2={44} y2={lerp(-30, -110, brazos)} stroke={PIEL} strokeWidth={11} strokeLinecap="round" />
    <circle cx={0} cy={-114} r={24} fill={PIEL} stroke={TINTA} strokeWidth={5} />
  </g>
);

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
        {okeneEnOficina ? null : <Silueta x={BANO.x + 60} y={1160} esc={0.95} f={f} />}
        {/* el puente también se llena */}
        {volcado && nivel > 0.3 ? <g opacity={0.82}><rect x={300} y={700} width={420} height={200} fill="#2F7FA8" /><rect x={380} y={590} width={250} height={110} fill="#2F7FA8" /></g> : null}
      </g>
      {/* en pantalla, la bolsa de aire queda en x 200-480, y 920-1040 (la oficina, boca abajo) */}
      {okeneEnOficina ? <g opacity={okeneOp}><Silueta x={340} y={1093} esc={0.9} brazos={0.9} f={f} /></g> : null}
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
