// Piezas del Short 24 (José Salvador Alvarenga, 2012-2014: más de un año a la deriva cruzando el Pacífico),
// reutilizables para historias de náufragos, mar abierto y rescates:
//   atolon       · playa de un atolón con palmeras y la barca varada (mundo). luz día · noche; naufrago = baja (el hombre
//                  se tambalea junto a la barca) · sujetado (dos vecinos lo sostienen) · ninguno; vecinos = marca en la
//                  que llegan corriendo; llega = la barca entra desde la rompiente y se queda varada; barca = false la quita
//   puerto       · costa al amanecer con muelle (mundo); zarpa = la lancha sale del muelle; nombre = etiqueta del
//                  pescador; aleta = pasa una aleta de tiburón
//   mar_abierto  · la lancha en mar abierto (mundo). cielo día · tormenta · noche · ciclo (días y noches que pasan);
//                  figuras 2 → 1; nombres = etiquetas; motor = va · parado; motor_para = humo y la hélice se para;
//                  muere = la figura tumbada se apaga; rayos = relámpagos dibujados; pelo → pelo_a = crece el pelo
//   mapa_deriva  · el Pacífico de México a las Islas Marshall (mundo): la línea de deriva crece de «de» a «a»; km =
//                  contador; marshall = etiqueta; hawai = la universidad; simula = 16 líneas de corriente; encaja = tic
//   comida       · inserto (pantalla, a sangre): peces, aves y tortugas; crudo = sello; lluvia = nube, cubo y agua
//   calendario   · inserto (pantalla): las hojas de los meses vuelan de DIC 2012 a DIC 2013
//   regreso      · vuelta a casa (mundo): modo avion (el avión cruza hacia la costa) · familia (esperan; abrazo = llega
//                  el hijo y se abrazan, con el sol que sale detrás)
// Todo vectorial y determinista, sin IA. Alvarenga, Ezequiel, los vecinos y la familia son siluetas sin rasgos (personas
// reales).
import React from 'react';
import {Easing, interpolate, interpolateColors} from 'remotion';
import {TINTA, cl} from './piezas';
import type {Marca} from './tipos';
import {Destellos, Grano, MataPrimerTermino, Neblina, Nube, RayosLuz, SombraSuelo} from './acabado';
import {Persona, POSE_CABIZBAJO, POSE_PIE, POSE_SENTADO, POSE_SUJETADO, poseAnda, type CaraPersona, type P2, type Pose} from './persona';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number) => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const aparece = (t: number, d = 8) => (t < 0 ? 0 : interpolate(t, [0, d * 0.6, d], [0, 1.12, 1], cl));

export type ElementoAlvarenga =
  | {tipo: 'atolon'; luz?: 'dia' | 'noche'; barca?: boolean; naufrago?: 'baja' | 'sujetado' | 'ninguno'; vecinos?: Marca; llega?: Marca}
  | {tipo: 'puerto'; zarpa?: Marca; nombre?: Marca; aleta?: Marca}
  | {tipo: 'mar_abierto'; cielo?: 'dia' | 'tormenta' | 'noche' | 'ciclo'; figuras?: 1 | 2; nombres?: Marca; motor?: 'va' | 'parado';
     motor_para?: Marca; muere?: Marca; rayos?: Marca[]; pelo?: number; pelo_a?: number; x?: number; y?: number; esc?: number}
  | {tipo: 'mapa_deriva'; de?: number; a?: number; dur?: number; km?: boolean; marshall?: Marca; hawai?: Marca; simula?: Marca;
     encaja?: Marca; tenue?: boolean}
  | {tipo: 'comida'; aves?: Marca; tortugas?: Marca; crudo?: Marca; lluvia?: Marca}
  | {tipo: 'calendario'; y?: number}
  | {tipo: 'regreso'; modo: 'avion' | 'familia'; abrazo?: Marca};

export const TIPOS_ALVARENGA = new Set(['atolon', 'puerto', 'mar_abierto', 'mapa_deriva', 'comida', 'calendario', 'regreso']);
export const MUNDO_ALVARENGA = new Set(['atolon', 'puerto', 'mar_abierto', 'mapa_deriva', 'regreso']);

export type CtxAlvarenga = {R: (m: string) => number};
const tDe = (f: number, c: CtxAlvarenga, m?: Marca) => (m === undefined ? -1e6 : f - c.R(m));

// ---------- olas: franja de mar con borde ondulado (rellena hasta abajo) ----------
const ola = (y: number, amp: number, fase: number, k: number, fondo = 1960) => {
  let d = `M-60,${fondo} L-60,${y}`;
  for (let x = -60; x <= 1140; x += 30) {
    d += ` L${x},${(y + Math.sin(x * k + fase) * amp + Math.sin(x * k * 2.3 + fase * 1.7) * amp * 0.3).toFixed(1)}`;
  }
  return `${d} L1140,${fondo} Z`;
};
const espuma = (y: number, amp: number, fase: number, k: number, f: number, vel: number, semilla: number, color = '#FFFFFF', op = 0.7) => (
  <path d={Array.from({length: 11}, (_, i) => {
    const x = ((i * 117 + semilla * 53 + f * vel) % 1260) - 90;
    const yy = y + Math.sin(x * k + fase) * amp;
    return `M${(x - 28).toFixed(1)},${yy.toFixed(1)} Q${x.toFixed(1)},${(yy - 12).toFixed(1)} ${(x + 28).toFixed(1)},${yy.toFixed(1)}`;
  }).join(' ')} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" opacity={op} />
);

// ---------- personas (persona.tsx: cuerpo con volumen, ropa, cara genérica, sombreado cel) ----------
type Pelo = 'naufrago' | 'corto' | 'gorra' | 'mono' | 'rizado' | 'moño' | 'largo';
const PIEL = '#8A5A3C', PIEL_C = '#A0704C';
const semillaDe = (t: string) => Array.from(t).reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 997, 7);
const Figura: React.FC<{x: number; y: number; esc?: number; pose: Pose; piel?: string; camisa?: string | null; pantalon?: string;
  pelo?: Pelo; largo?: number; vestido?: string; op?: number; rot?: number; espejo?: boolean; cara?: CaraPersona; manga?: 'corta' | 'larga' | 'tirantes'}> = (
  {x, y, esc = 1, pose, piel = PIEL, camisa = null, pantalon = '#5B4A3A', pelo = 'corto', largo = 0, vestido, op = 1, rot = 0, espejo, cara, manga}) => (
  <Persona x={x} y={y} esc={esc} pose={pose} piel={piel} camisa={camisa} pantalon={pantalon} pelo={pelo} largo={largo} vestido={vestido}
    op={op} rot={rot} espejo={espejo} semilla={semillaDe(`${piel}${camisa}${pantalon}${pelo}`)} zapatos={pelo === 'naufrago' ? null : '#3A2E26'}
    cara={cara ?? (pelo === 'naufrago' && largo > 0.6 ? 'cansada' : 'neutra')} manga={manga} />
);

// ---------- la lancha (proa a la izquierda; centro en 0,0; ~560 de largo) ----------
const CASCO = 'M-282,-58 Q-212,-46 238,-50 L234,16 Q70,44 -150,36 Q-252,16 -282,-58 Z';
const Lancha: React.FC<{f: number; id: string; vieja?: boolean; motor?: 'va' | 'parado' | 'ninguno'; humo?: number; lapas?: boolean;
  dentro?: React.ReactNode; detras?: React.ReactNode}> = ({f, id, vieja, motor = 'parado', humo = -1, lapas, dentro, detras}) => {
  const casco = vieja ? '#D9D1BE' : '#F4F0E6', franja = vieja ? '#7E97AE' : '#2F6FB0';
  const gira = motor === 'va';
  return (
    <g>
      {detras}
      {/* motor fuera borda en la popa */}
      {motor !== 'ninguno' ? (
        <g transform="translate(262 -52)">
          <rect x={-6} y={0} width={16} height={92} fill="#4A4F57" stroke={TINTA} strokeWidth={5} />
          <ellipse cx={2} cy={96} rx={7} ry={gira ? 26 * Math.abs(Math.sin(f * 1.7)) + 4 : 24} fill="#6B7078" stroke={TINTA} strokeWidth={4} />
          <path d="M-26,-70 Q-24,-96 4,-96 Q34,-96 36,-66 L30,-4 L-20,-4 Z" fill={vieja ? '#6E6A63' : '#3A3F47'} stroke={TINTA} strokeWidth={6} />
          <rect x={-16} y={-58} width={44} height={10} rx={4} fill={vieja ? '#9E8C6A' : '#D8443A'} />
          {vieja ? <path d="M-4,-4 Q0,30 -8,60" stroke="#8A5A2E" strokeWidth={7} opacity={0.6} fill="none" /> : null}
        </g>
      ) : null}
      {/* gente dentro (la borda los tapa de cintura para abajo) */}
      {dentro}
      <defs><clipPath id={`casco-${id}`}><path d={CASCO} /></clipPath></defs>
      <path d={CASCO} fill={casco} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      <g clipPath={`url(#casco-${id})`}>
        <path d="M-300,-30 Q-200,-20 260,-26 L260,-14 Q-200,-8 -300,-18 Z" fill={franja} />
        <path d="M-300,20 Q0,30 260,6 L260,60 L-300,60 Z" fill={vieja ? '#BFB5A0' : '#D9D3C6'} />
        {vieja ? (
          <>
            {[[-200, -40, 60], [-40, -2, 90], [110, -30, 50], [170, 6, 40]].map(([x, y, w], k) => (
              <path key={k} d={`M${x},${y} l${w},${k % 2 ? 6 : -5}`} stroke="#8F846F" strokeWidth={4} opacity={0.8} />
            ))}
            <path d="M228,-44 Q214,-10 222,16" stroke="#9A6A3A" strokeWidth={10} opacity={0.5} fill="none" />
          </>
        ) : null}
      </g>
      {/* borda */}
      <path d="M-282,-58 Q-212,-46 238,-50" stroke={TINTA} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-282,-58 Q-212,-46 238,-50" stroke={vieja ? '#B9AE96' : '#E4DED0'} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* lapas y algas en el casco */}
      {lapas ? (
        <g>
          {/* franja de verdín en la línea de flotación: mancha sólida e irregular, no burbujas */}
          <g clipPath={`url(#casco-${id})`}>
            <path d="M-300,6 Q-240,-8 -180,2 Q-120,-10 -60,0 Q0,-12 60,-2 Q120,-10 180,0 Q230,-8 262,-4 L262,70 L-300,70 Z" fill="#56704A" opacity={0.75} />
            <path d="M-300,26 Q-150,18 0,24 Q130,30 262,16 L262,70 L-300,70 Z" fill="#46603C" opacity={0.7} />
          </g>
          {/* costra de percebes: pequeños, pegados unos a otros, del tono del casco sucio */}
          {Array.from({length: 90}, (_, k) => {
            const u = rnd(k + 5), x = lerp(-240, 200, u);
            const yb = x < -150 ? lerp(-14, 30, (x + 240) / 90) : 30 + Math.sin(u * 3) * 4;
            const yy = yb - Math.pow(rnd(k + 41), 1.6) * 30;
            const r = 2.6 + rnd(k + 17) * 4.4;
            const tono = ['#A89F88', '#BDB49C', '#948B74', '#B3A78C'][k % 4];
            return (
              <g key={k} transform={`translate(${x.toFixed(1)} ${yy.toFixed(1)})`}>
                <path d={`M${-r},${r * 0.45} Q${-r * 0.75},${-r * 0.2} ${-r * 0.3},${-r * 0.5} L${r * 0.3},${-r * 0.5} Q${r * 0.75},${-r * 0.2} ${r},${r * 0.45} Z`}
                  fill={tono} stroke="#4E4636" strokeWidth={1.3} strokeLinejoin="round" />
                <ellipse cx={0} cy={-r * 0.48} rx={r * 0.3} ry={r * 0.13} fill="#3E3628" />
                <path d={`M${-r * 0.6},${r * 0.1} Q0,${-r * 0.1} ${r * 0.6},${r * 0.1}`} stroke="#FFFFFF" strokeWidth={0.9} opacity={0.35} fill="none" />
              </g>
            );
          })}
          {/* algas cortas que cuelgan pegadas al casco */}
          {Array.from({length: 12}, (_, k) => {
            const x = -220 + k * 36 + rnd(k) * 14, l = 10 + rnd(k + 3) * 14;
            return <path key={`a${k}`} d={`M${x},28 q${3 + rnd(k + 7) * 4},${l * 0.5} -1,${l}`} stroke="#3F6A32" strokeWidth={4.5}
              fill="none" strokeLinecap="round" opacity={0.9} />;
          })}
        </g>
      ) : null}
      {/* humo negro cuando el motor se para */}
      {humo >= 0 && humo < 80 ? Array.from({length: 9}, (_, k) => {
        const t = humo - k * 3;
        if (t < 0) return null;
        return <circle key={k} cx={262 + t * 1.4 + Math.sin(k) * 10} cy={-150 - t * 2.4} r={16 + t * 0.7}
          fill="#3A3A3A" opacity={Math.max(0, 0.75 - t / 70)} />;
      }) : null}
      {gira ? Array.from({length: 4}, (_, k) => {
        const t = (f * 1.2 + k * 9) % 36;
        return <circle key={`e${k}`} cx={252 + t * 0.8} cy={-160 - t * 1.6} r={6 + t * 0.4} fill="#9A9A9A" opacity={0.5 * (1 - t / 36)} />;
      }) : null}
    </g>
  );
};

// figura de Alvarenga y de Ezequiel dentro de la lancha (coordenadas de la lancha)
const Tripulantes: React.FC<{dos: boolean; pelo: number; ezOp?: number; ezTumbado?: boolean; cabizbajo?: boolean; f: number}> = (
  {dos, pelo, ezOp = 1, ezTumbado, cabizbajo, f}) => {
  const resp = Math.sin(f / 12) * 2;
  return (
    <g>
      {dos ? (
        ezTumbado ? (
          // enfermo: encogido y cabizbajo (tumbado quedaría tapado por la borda); al morir se apaga
          <Figura x={-110} y={-4} esc={0.86} pose={POSE_CABIZBAJO} piel={PIEL_C} camisa="#C9B27A" pantalon="#3F5A7A" pelo="gorra" op={ezOp} />
        ) : (
          <Figura x={-110} y={-4 + resp} esc={0.88} pose={POSE_SENTADO} piel={PIEL_C} camisa="#E9C46A" pantalon="#3F5A7A" pelo="gorra" op={ezOp} />
        )
      ) : null}
      <Figura x={90} y={-4 - resp} esc={1} pose={cabizbajo ? POSE_CABIZBAJO : POSE_SENTADO} camisa={pelo > 0.6 ? null : '#D9DDE3'}
        pantalon="#5B4A3A" pelo="naufrago" largo={pelo} />
    </g>
  );
};

const Etiqueta: React.FC<{x: number; y: number; t: number; texto: string; size?: number; color?: string}> = ({x, y, t, texto, size = 40, color = '#FFE75A'}) => {
  if (t < 0) return null;
  const w = texto.length * size * 0.66 + 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${aparece(t)})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.55} rx={14} fill={color} stroke={TINTA} strokeWidth={6} />
      <text y={size * 0.28} textAnchor="middle" style={{...fuente, fontSize: size}} fill={TINTA}>{texto}</text>
      <path d={`M0,${size * 0.6} L0,${size * 1.6}`} stroke={color} strokeWidth={6} />
    </g>
  );
};

// ---------- palmera (pie en 0,0) ----------
const Palmera: React.FC<{f: number; alto: number; curva: number; fase?: number; oscura?: boolean}> = ({f, alto, curva, fase = 0, oscura}) => {
  const tx = curva, ty = -alto;
  const tronco = oscura ? '#2E3345' : '#A87A4E', troncoS = oscura ? '#232838' : '#7E5734';
  const hoja = oscura ? '#1F2A36' : '#2F8A44', hojaC = oscura ? '#2A3646' : '#4FB05C', hojaS = oscura ? '#18212C' : '#22703A';
  const mece = Math.sin(f / 28 + fase) * 4;
  // tronco: curva de la base a la copa, más ancho abajo
  const B = (t: number): P2 => [curva * t * t, -alto * t];
  const N = 12;
  const izq = Array.from({length: N + 1}, (_, i) => { const t = i / N, [x, y] = B(t); return `${(x - lerp(24, 11, t)).toFixed(1)},${y.toFixed(1)}`; });
  const der = Array.from({length: N + 1}, (_, i) => { const t = (N - i) / N, [x, y] = B(t); return `${(x + lerp(24, 11, t)).toFixed(1)},${y.toFixed(1)}`; });
  const derS = Array.from({length: N + 1}, (_, i) => { const t = (N - i) / N, [x, y] = B(t); return `${(x + lerp(24, 11, t)).toFixed(1)},${y.toFixed(1)}`; });
  const medS = Array.from({length: N + 1}, (_, i) => { const t = i / N, [x, y] = B(t); return `${(x + lerp(6, 3, t)).toFixed(1)},${y.toFixed(1)}`; });
  const fronda = (largo: number, caida: number, k: number) => {
    // raquis curvado y foliolos a los dos lados, más cortos hacia la punta
    const R = (t: number): P2 => [largo * t, -largo * 0.42 * t * (1 - t) + caida * t * t];
    const fol: React.ReactNode[] = [];
    for (let i = 1; i <= 11; i++) {
      const t = i / 12, [x, y] = R(t), [x2, y2] = R(t + 0.02);
      const ang = Math.atan2(y2 - y, x2 - x);
      const l = 64 * (1 - t * 0.75);
      for (const lado of [-1, 1]) {
        const a = ang + lado * 1.05 + 0.35;
        const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l;
        fol.push(<path key={`${i}${lado}`} d={`M${x.toFixed(1)},${y.toFixed(1)} Q${((x + ex) / 2 + Math.cos(a + 1.57) * 7).toFixed(1)},${((y + ey) / 2 + Math.sin(a + 1.57) * 7).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`
          + ` Q${((x + ex) / 2 - Math.cos(a + 1.57) * 4).toFixed(1)},${((y + ey) / 2 - Math.sin(a + 1.57) * 4).toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)} Z`}
          fill={lado > 0 ? hojaS : (k % 2 ? hoja : hojaC)} stroke={TINTA} strokeWidth={3} strokeLinejoin="round" />);
      }
    }
    const pts = Array.from({length: 13}, (_, i) => R(i / 12));
    return (
      <g>
        {fol}
        <path d={`M${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L')}`} stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L')}`} stroke={oscura ? '#3A4A3A' : '#8AB84A'} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      <SombraSuelo cx={0} cy={6} rx={150} ry={20} dx={-curva * 0.2 - 60} op={oscura ? 0.15 : 0.2} />
      <path d={`M${izq.join(' L')} L${der.join(' L')} Z`} fill={tronco} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      {/* lado en sombra */}
      <path d={`M${medS.join(' L')} L${derS.join(' L')} Z`} fill={troncoS} opacity={0.75} />
      {/* anillos del tronco */}
      {Array.from({length: 14}, (_, i) => {
        const t = 0.05 + i * 0.066, [x, y] = B(t), w = lerp(24, 11, t);
        return <path key={i} d={`M${(x - w).toFixed(1)},${y.toFixed(1)} Q${x.toFixed(1)},${(y + 9).toFixed(1)} ${(x + w).toFixed(1)},${y.toFixed(1)}`}
          stroke={TINTA} strokeWidth={3} fill="none" opacity={0.45} />;
      })}
      <g transform={`translate(${tx} ${ty}) rotate(${mece})`}>
        {[-165, -125, -85, -40, 0, 40, 85, 130].map((a, k) => (
          <g key={k} transform={`rotate(${a + Math.sin(f / 22 + k + fase) * 3})`}>{fronda(250 - Math.abs(a) * 0.3, 70 + Math.abs(a) * 0.4, k)}</g>
        ))}
        {[[-14, 14], [12, 18], [-2, 32]].map(([x, y], k) => (
          <g key={k}>
            <circle cx={x} cy={y} r={15} fill={oscura ? '#3A3226' : '#6E4E26'} stroke={TINTA} strokeWidth={4} />
            <ellipse cx={x - 4} cy={y - 5} rx={5} ry={3} fill="#FFFFFF" opacity={0.3} />
          </g>
        ))}
      </g>
    </g>
  );
};

// ---------- ATOLÓN (mundo) ----------
const HOR = 880;
const Atolon: React.FC<{e: Extract<ElementoAlvarenga, {tipo: 'atolon'}>; f: number; en: number; c: CtxAlvarenga}> = ({e, f, en, c}) => {
  const noche = e.luz === 'noche';
  const t = f - en;
  const cielo = noche ? ['#0A1630', '#2A3F68'] : ['#2FAFE3', '#C3F0FA'];
  const marLejos = noche ? '#10284A' : '#1786B4', rompiente = noche ? '#1D4566' : '#3EC3C0', arena = noche ? ['#7E7C98', '#5E5B78'] : ['#F5E8C8', '#E6CFA0'];
  const mojada = noche ? '#6A6886' : '#D9C08E';
  // la barca: varada (o entrando desde la rompiente)
  const tl = tDe(f, c, e.llega);
  const u = e.llega ? interpolate(tl, [0, 80], [0, 1], {...cl, easing: Easing.out(Easing.cubic)}) : 1;
  const bx = lerp(840, 650, u), by = lerp(1050, 1335, u), besc = lerp(0.5, 1, u), brot = lerp(5, -6, u) + (u < 1 ? Math.sin(f / 7) * 3 : 0);
  const modo = e.naufrago ?? 'ninguno';
  // vecinos que llegan corriendo desde la derecha
  const tv = tDe(f, c, e.vecinos);
  const corre = (k: number) => interpolate(tv - k * 5, [0, 42], [0, 1], {...cl, easing: Easing.out(Easing.quad)});
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="at-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cielo[0]} /><stop offset="1" stopColor={cielo[1]} /></linearGradient>
        <linearGradient id="at-arena" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={arena[0]} /><stop offset="1" stopColor={arena[1]} /></linearGradient>
      </defs>
      <rect width={1080} height={HOR + 20} fill="url(#at-cielo)" />
      {noche ? (
        <>
          {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 137) % 760 + 30} r={1.5 + (i % 3)} fill="#FFFFFF"
            opacity={0.35 + 0.45 * Math.abs(Math.sin(f / 24 + i))} />)}
          <circle cx={820} cy={300} r={66} fill="#F4F1EA" />
          <circle cx={846} cy={286} r={58} fill="#1A2C50" opacity={0.9} />
        </>
      ) : (
        <>
          <RayosLuz cx={860} cy={260} f={f} op={0.13} largo={1300} />
          <circle cx={860} cy={260} r={150} fill="#FFF6C8" opacity={0.3} />
          <circle cx={860} cy={260} r={96} fill="#FFF6C8" opacity={0.45} />
          <circle cx={860} cy={260} r={72} fill="#FFF4C0" stroke="#FFE38A" strokeWidth={6} />
          <Nube x={180} y={330} esc={0.9} f={f} vel={0.18} semilla={2} />
          <Nube x={640} y={190} esc={0.7} f={f} vel={0.12} semilla={5} op={0.95} />
          <Nube x={420} y={560} esc={0.55} f={f} vel={0.25} semilla={8} op={0.9} />
          <Nube x={1000} y={620} esc={0.45} f={f} vel={0.2} semilla={11} op={0.85} />
        </>
      )}
      {/* mar abierto y el resto del anillo del atolón en el horizonte */}
      <rect y={HOR} width={1080} height={160} fill={marLejos} />
      {[[60, 300], [380, 140], [560, 90]].map(([x, w], k) => (
        <g key={k}>
          <path d={`M${x},${HOR + 6} Q${x + w / 2},${HOR - 14} ${x + w},${HOR + 6} Z`} fill={noche ? '#1B2B3C' : '#2E7A3C'} />
          {Array.from({length: Math.max(1, Math.round(w / 45))}, (_, i) => (
            <path key={i} d={`M${x + 20 + i * 45},${HOR} l4,-34 m0,0 l-16,6 m16,-6 l16,4 m-16,-4 l-6,-14 m6,14 l12,-12`}
              stroke={noche ? '#1B2B3C' : '#2E7A3C'} strokeWidth={5} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ))}
      {espuma(HOR + 40, 6, f / 30, 0.01, f, 0.6, 1, '#FFFFFF', 0.45)}
      {!noche ? <Neblina y={HOR - 6} alto={70} op={0.45} /> : null}
      {/* la laguna se aclara hacia la orilla */}
      <rect y={HOR + 70} width={1080} height={70} fill={noche ? '#163659' : '#22A6C4'} opacity={0.55} />
      <Destellos y0={HOR + 14} y1={1000} f={f} n={noche ? 10 : 26} semilla={4} color={noche ? '#BFD6FF' : '#FFFFFF'} tam={noche ? 0.6 : 1} />
      {/* rompiente y orilla */}
      <path d={ola(1010, 10, f / 16, 0.008)} fill={rompiente} />
      {espuma(1012, 10, f / 16, 0.008, f, 1.1, 2, '#FFFFFF', 0.85)}
      <path d={ola(1085 + Math.sin(f / 26) * 8, 8, f / 22, 0.006)} fill={mojada} />
      <path d={ola(1100 + Math.sin(f / 26) * 8, 6, f / 22 + 1, 0.006)} fill="url(#at-arena)" />
      {espuma(1092 + Math.sin(f / 26) * 8, 6, f / 22, 0.006, 0, 0, 3, '#FFFFFF', 0.8)}
      <Grano y0={1110} y1={1960} semilla={7} claro={noche ? '#9A98B6' : '#FFF8E6'} oscuro={noche ? '#4E4C66' : '#CDB283'} />
      {/* reflejo del cielo en la arena mojada */}
      <path d={ola(1108 + Math.sin(f / 26) * 8, 5, f / 22 + 1, 0.006, 1130 + Math.sin(f / 26) * 8)} fill="#FFFFFF" opacity={noche ? 0.06 : 0.25} />
      {/* restos en la playa: tronco a la deriva, coco y algas */}
      <g transform="translate(860 1560) rotate(-8)">
        <path d="M-120,-14 Q-130,10 -110,16 L110,12 Q126,0 112,-16 Z" fill={noche ? '#5A5470' : '#B08A60'} stroke={TINTA} strokeWidth={5} />
        <path d="M-90,-4 L80,-6 M-60,6 L50,4" stroke={TINTA} strokeWidth={3} opacity={0.4} />
        <ellipse cx={-112} cy={0} rx={9} ry={15} fill={noche ? '#3E3A52' : '#7E6040'} stroke={TINTA} strokeWidth={4} />
      </g>
      <circle cx={240} cy={1630} r={20} fill={noche ? '#3A3226' : '#6E4E26'} stroke={TINTA} strokeWidth={4} />
      <path d="M150,1240 q20,-16 40,0 q20,16 40,0" stroke={noche ? '#3E5A4A' : '#4F7A3A'} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* conchas y huellas */}
      {Array.from({length: 10}, (_, k) => (
        <path key={k} d="M-10,0 Q0,-14 10,0 Z" transform={`translate(${(k * 211 + 70) % 1040} ${1180 + ((k * 97) % 600)}) rotate(${k * 37})`}
          fill={noche ? '#9C98B4' : '#F7C9B8'} stroke={TINTA} strokeWidth={3} opacity={0.8} />
      ))}
      {modo === 'baja' ? Array.from({length: 5}, (_, k) => (
        <ellipse key={`h${k}`} cx={520 - k * 22} cy={1446 + (k % 2) * 16} rx={11} ry={6} fill={noche ? '#58566F' : '#D2B98A'} />
      )) : null}
      {/* palmeras */}
      <g transform="translate(70 1330)"><Palmera f={f} alto={800} curva={120} oscura={noche} /></g>
      <g transform="translate(1040 1260)"><Palmera f={f} alto={660} curva={-140} fase={2} oscura={noche} /></g>
      {/* la barca varada: sombra en la arena */}
      {e.barca !== false ? <SombraSuelo cx={bx - 40 * besc} cy={by + 48 * besc} rx={300 * besc} ry={26 * besc} op={u < 1 ? 0.08 : 0.22} /> : null}
      {/* la barca varada */}
      {e.barca !== false ? (
        <g transform={`translate(${bx} ${by}) rotate(${brot}) scale(${besc})`}>
          <Lancha f={f} id="atolon" vieja motor="parado" lapas
            dentro={e.llega && u < 1 ? <Figura x={60} y={-4} pose={POSE_CABIZBAJO} camisa={null} pelo="naufrago" largo={1} /> : null} />
          {u < 1 && e.llega ? espuma(40, 4, f / 6, 0.05, f, 3, 4, '#FFFFFF', 0.9) : null}
        </g>
      ) : null}
      {/* arena amontonada en la popa */}
      {e.barca !== false && u >= 1 ? <path d="M720,1400 Q820,1350 960,1372 Q1000,1400 960,1420 Q840,1430 720,1400 Z" fill={arena[0]} /> : null}
      {/* el náufrago */}
      {modo === 'baja' ? (() => {
        const anda = interpolate(t, [0, 95], [0, 1], cl);
        const x = lerp(470, 395, anda);
        const fase = t * 0.16;
        const tambalea = Math.sin(t / 9) * 5 + Math.sin(t / 4.3) * 1.5;
        return <Figura x={x} y={1452} esc={1.05} pose={poseAnda(fase, anda < 1 ? 0.7 : 0.15, 6)} rot={tambalea} camisa={null}
          pantalon="#5B4A3A" pelo="naufrago" largo={1} />;
      })() : null}
      {modo === 'sujetado' ? (() => {
        const x = 560 - t * 0.6, fase = t * 0.12;
        const tam = Math.sin(t / 10) * 3;
        return (
          <g>
            {/* los vecinos le pasan el brazo por la espalda (queda detrás de él); él se apoya en sus hombros */}
            <Figura x={x - 104} y={1470} esc={1.02} pose={{...poseAnda(fase + 1, 0.4), bD: [[40, -170], [98, -150]]}} piel="#7A4A2E" camisa="#3BB273"
              pantalon="#2F3F5A" pelo="corto" cara="neutra" />
            <Figura x={x + 104} y={1474} esc={1.0} pose={{...poseAnda(fase, 0.4), bI: [[-38, -170], [-96, -150]]}} piel="#6E4128" camisa="#E5484D"
              pantalon="#3A3A3A" pelo="rizado" />
            <Figura x={x} y={1462} esc={1.05} pose={{...POSE_SUJETADO, bI: [[-66, -210], [-90, -170]], bD: [[62, -210], [88, -168]]}} rot={tam}
              camisa={null} pantalon="#5B4A3A" pelo="naufrago" largo={1} cara="cansada" />
          </g>
        );
      })() : null}
      {/* vecinos que llegan corriendo */}
      {e.vecinos && modo !== 'sujetado' ? [0, 1].map((k) => {
        const u2 = corre(k);
        if (tv - k * 5 < 0) return null;
        const x = lerp(1200 + k * 60, 860 + k * 120, u2);
        const pose = u2 < 1 ? poseAnda(tv * 0.45 + k, 1.25, 14) : {...POSE_PIE, bI: [[-36, -220], [-40, -280]] as [P2, P2]};
        return <Figura key={k} x={x} y={1478 + k * 14} esc={0.98} pose={pose} piel={k ? '#6E4128' : '#7A4A2E'}
          camisa={k ? '#E5484D' : '#3BB273'} pantalon={k ? '#3A3A3A' : '#2F3F5A'} pelo="corto" />;
      }) : null}
      <MataPrimerTermino x={-30} y={1960} esc={0.9} f={f} color={noche ? '#141E2A' : '#2C5A34'} />
      <MataPrimerTermino x={1110} y={1980} esc={0.7} f={f + 40} color={noche ? '#141E2A' : '#2C5A34'} espejo />
    </svg>
  );
};

// ---------- PUERTO: costa de México al amanecer (mundo) ----------
const Puerto: React.FC<{e: Extract<ElementoAlvarenga, {tipo: 'puerto'}>; f: number; en: number; c: CtxAlvarenga}> = ({e, f, en, c}) => {
  const tz = tDe(f, c, e.zarpa);
  const u = e.zarpa ? interpolate(tz, [0, 170], [0, 1], {...cl, easing: Easing.in(Easing.quad)}) : 0;
  const bx = lerp(700, 120, u), by = 1270 + Math.sin(f / 13) * 6;
  const ta = tDe(f, c, e.aleta);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="pu-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6C6FB4" /><stop offset="0.45" stopColor="#F29A7A" /><stop offset="1" stopColor="#FFE2B0" />
        </linearGradient>
        <linearGradient id="pu-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9A27E" /><stop offset="0.12" stopColor="#4E7FA6" />
          <stop offset="1" stopColor="#1F4F78" /></linearGradient>
      </defs>
      <rect width={1080} height={1000} fill="url(#pu-cielo)" />
      <RayosLuz cx={860} cy={930} f={f} op={0.12} largo={1100} color="#FFE2B0" />
      <Nube x={240} y={520} esc={0.8} f={f} vel={0.1} tono="tarde" semilla={3} op={0.9} />
      <Nube x={760} y={330} esc={0.6} f={f} vel={0.08} tono="tarde" semilla={6} op={0.85} />
      <circle cx={860} cy={930} r={150} fill="#FFE7B0" opacity={0.45} />
      <circle cx={860} cy={930} r={80} fill="#FFF0C8" />
      {[[200, 360], [330, 330], [560, 420]].map(([x, y], k) => (
        <path key={k} d={`M${x + ((f * 0.8 + k * 70) % 300)},${y} q18,-16 34,0 q16,-16 34,0`} stroke={TINTA} strokeWidth={5} fill="none" strokeLinecap="round" />
      ))}
      {/* sierra de la costa */}
      <path d="M480,1000 L560,930 L640,960 L720,880 L800,930 L880,890 L960,940 L1080,900 L1080,1000 Z" fill="#6A4A6E" opacity={0.85} />
      <path d="M560,1000 Q700,950 820,972 Q960,940 1080,960 L1080,1010 L560,1010 Z" fill="#4A3A56" />
      <rect y={995} width={1080} height={925} fill="url(#pu-mar)" />
      {Array.from({length: 9}, (_, k) => (
        <rect key={k} x={820 - k * 8 + Math.sin(f / 9 + k) * 14} y={1020 + k * 34} width={80 + k * 18} height={6} rx={3} fill="#FFE2B0" opacity={0.55 - k * 0.05} />
      ))}
      <Destellos x0={700} x1={1060} y0={1010} y1={1330} f={f} n={22} semilla={9} color="#FFF2CC" />
      <path d={ola(1160, 8, f / 18, 0.01)} fill="#2B5E8A" opacity={0.6} />
      {espuma(1180, 8, f / 18, 0.01, f, 0.5, 5, '#FFE9CF', 0.45)}
      {/* muelle de madera */}
      <g>
        {[700, 790, 880, 970, 1060].map((x) => <rect key={x} x={x} y={1150} width={18} height={120} fill="#5A3A26" stroke={TINTA} strokeWidth={5} />)}
        <rect x={680} y={1130} width={420} height={34} fill="#8A5A3A" stroke={TINTA} strokeWidth={6} />
        {Array.from({length: 10}, (_, k) => <path key={k} d={`M${690 + k * 42},1132 l0,30`} stroke={TINTA} strokeWidth={3} opacity={0.6} />)}
      </g>
      {/* otras lanchas amarradas */}
      <g transform={`translate(950 ${1300 + Math.sin(f / 15) * 5}) scale(0.5)`}><Lancha f={f} id="pu-b" motor="parado" /></g>
      {/* la lancha de Alvarenga */}
      {u > 0 && u < 1 ? (
        <path d={`M${bx + 260},${by + 20} Q${bx + 420},${by + 30} ${bx + 600},${by + 14}`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
      ) : null}
      <ellipse cx={bx - 10} cy={by + 40} rx={300} ry={24} fill="#0E2A44" opacity={0.3} />
      <g transform={`translate(${bx} ${by}) rotate(${Math.sin(f / 13) * 2}) scale(0.95)`}>
        <Lancha f={f} id="pu-a" motor={u > 0 ? 'va' : 'parado'} dentro={<Tripulantes dos pelo={0} f={f} />} />
      </g>
      <Etiqueta x={bx + 90} y={by - 330} t={tDe(f, c, e.nombre)} texto="ALVARENGA" size={38} />
      {/* aleta de tiburón */}
      {ta >= 0 && ta < 120 ? (() => {
        const x = lerp(-120, 1200, ta / 120);
        return (
          <g transform={`translate(${x} ${1445 + Math.sin(ta / 6) * 4})`}>
            <path d="M-40,0 Q-6,-30 4,-92 Q22,-40 52,0 Z" fill="#46515C" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
            <path d="M-90,6 Q-50,-4 -36,2 M58,2 Q90,-2 120,6" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
          </g>
        );
      })() : null}
    </svg>
  );
};

// ---------- MAR ABIERTO (mundo) ----------
const CIELOS = {
  dia: {c0: '#4FA9DE', c1: '#CDEBF7', m0: '#1D6E9E', m1: '#165E8A', m2: '#0F4E78'},
  tormenta: {c0: '#26323A', c1: '#56666D', m0: '#2C4752', m1: '#223D48', m2: '#19323C'},
  noche: {c0: '#071228', c1: '#1D2F52', m0: '#10284A', m1: '#0D2240', m2: '#0A1A33'},
};
const MarAbierto: React.FC<{e: Extract<ElementoAlvarenga, {tipo: 'mar_abierto'}>; f: number; en: number; fin: number; c: CtxAlvarenga}> = (
  {e, f, en, fin, c}) => {
  const t = f - en;
  const modo = e.cielo ?? 'dia';
  // ciclo: días y noches que pasan deprisa (0 = día, 1 = noche)
  const ang = modo === 'ciclo' ? (t / 44) * Math.PI * 2 : 0;
  const noche = modo === 'noche' ? 1 : modo === 'ciclo' ? 0.5 - 0.5 * Math.cos(ang) : 0;
  const base = modo === 'tormenta' ? CIELOS.tormenta : null;
  const col = (k: 'c0' | 'c1' | 'm0' | 'm1' | 'm2') => base ? base[k] : interpolateColors(noche, [0, 1], [CIELOS.dia[k], CIELOS.noche[k]]);
  const storm = modo === 'tormenta';
  const A = storm ? 1 : 0.32;
  const vel = storm ? 1.8 : 1;
  const bx = e.x ?? 540, by0 = e.y ?? 1250, esc = e.esc ?? 1;
  const by = by0 + Math.sin(f / 14 * vel) * 26 * A;
  const brot = Math.sin(f / 17 * vel + 0.6) * (storm ? 12 : 3.5);
  const pelo = e.pelo_a !== undefined ? interpolate(f, [en, fin], [e.pelo ?? 0, e.pelo_a], cl) : (e.pelo ?? 0);
  const tm = tDe(f, c, e.muere);
  const tp = tDe(f, c, e.motor_para);
  const motor: 'va' | 'parado' = e.motor_para ? (tp < 0 ? 'va' : 'parado') : (e.motor ?? 'parado');
  // relámpagos dibujados
  const flash = (e.rayos ?? []).reduce((m, r) => Math.max(m, interpolate(f - c.R(r), [0, 1, 9], [0, 1, 0], cl)), 0);
  const tn = tDe(f, c, e.nombres);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="ma-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={col('c0')} /><stop offset="1" stopColor={col('c1')} /></linearGradient>
      </defs>
      <rect width={1080} height={1000} fill="url(#ma-cielo)" />
      {noche > 0.3 ? Array.from({length: 46}, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={(i * 97) % 820 + 40} r={1.5 + (i % 3)} fill="#FFFFFF"
        opacity={(noche - 0.3) / 0.7 * (0.35 + 0.5 * Math.abs(Math.sin(f / 20 + i)))} />) : null}
      {modo === 'noche' ? (
        <>
          <circle cx={230} cy={330} r={62} fill="#F4F1EA" opacity={0.95} />
          <circle cx={256} cy={316} r={56} fill={col('c0')} />
        </>
      ) : null}
      {modo === 'ciclo' ? (
        <>
          {/* el sol y la luna dan vueltas: un día cada 44 fotogramas */}
          <circle cx={540 - Math.sin(ang) * 420} cy={980 - Math.cos(ang) * 620} r={70} fill="#FFE9A0" />
          <circle cx={540 + Math.sin(ang) * 420} cy={980 + Math.cos(ang) * 620} r={56} fill="#F4F1EA" />
        </>
      ) : null}
      {modo === 'dia' ? (
        <>
          <RayosLuz cx={830} cy={330} f={f} op={0.1} largo={1200} />
          <circle cx={830} cy={330} r={120} fill="#FFF6C8" opacity={0.35} />
          <circle cx={830} cy={330} r={74} fill="#FFF3B8" stroke="#FFE38A" strokeWidth={6} />
          <Nube x={220} y={420} esc={0.85} f={f} vel={0.3} semilla={4} />
          <Nube x={700} y={640} esc={0.6} f={f} vel={0.22} semilla={7} op={0.9} />
        </>
      ) : null}
      {modo === 'noche' ? <Nube x={760} y={520} esc={0.7} f={f} vel={0.15} tono="noche" semilla={5} op={0.8} /> : null}
      {storm ? (
        <>
          {[[160, 220], [520, 160], [880, 250], [340, 380], [760, 420]].map(([x, y], k) => (
            <ellipse key={k} cx={x + Math.sin(f / 40 + k) * 30} cy={y} rx={260} ry={90} fill={k % 2 ? '#1E282F' : '#2A363E'} opacity={0.9} />
          ))}
          {(e.rayos ?? []).map((r, k) => {
            const tr = f - c.R(r);
            if (tr < 0 || tr > 8) return null;
            const x0 = 300 + rnd(k + 3) * 480;
            const pts = Array.from({length: 8}, (_, i) => `${(x0 + (rnd(k * 9 + i) - 0.5) * 120).toFixed(0)},${(140 + i * 110).toFixed(0)}`);
            return <polyline key={k} points={pts.join(' ')} fill="none" stroke="#FFFFFF" strokeWidth={12 - tr} strokeLinejoin="round" opacity={1 - tr / 9} />;
          })}
        </>
      ) : null}
      {/* el mar: tres capas; las olas corren a la derecha (la lancha va a la deriva hacia la izquierda) */}
      <path d={ola(990, 30 * A, f / 26 * vel, 0.006)} fill={col('m0')} />
      <path d={ola(1060, 60 * A, f / 18 * vel + 1, 0.007)} fill={col('m1')} />
      {espuma(1060, 60 * A, f / 18 * vel + 1, 0.007, f, 1.4 * vel, 6, '#FFFFFF', storm ? 0.8 : 0.4)}
      {modo === 'dia' ? <Destellos y0={1000} y1={1500} f={f} n={30} semilla={2} /> : null}
      {modo === 'noche' ? (
        <>
          {/* reflejo de la luna en el agua */}
          {Array.from({length: 9}, (_, k) => (
            <rect key={k} x={230 - 30 - k * 6 + Math.sin(f / 9 + k) * 12} y={1010 + k * 38} width={60 + k * 12} height={6} rx={3} fill="#E8EEFF" opacity={0.45 - k * 0.04} />
          ))}
        </>
      ) : null}
      {!storm ? <ellipse cx={bx - 10} cy={by + 40 * esc} rx={300 * esc} ry={22 * esc} fill="#0A1E33" opacity={0.28} /> : null}
      <g transform={`translate(${bx} ${by}) rotate(${brot}) scale(${esc})`}>
        <Lancha f={f} id={`ma-${en}`} motor={motor} humo={tp} vieja={pelo > 0.5}
          dentro={<Tripulantes dos={(e.figuras ?? 1) === 2} pelo={pelo} f={f} ezTumbado={!!e.muere}
            ezOp={e.muere ? interpolate(tm, [0, 50], [1, 0], cl) : 1} cabizbajo={!!e.muere && tm > 34} />} />
        {motor === 'va' ? <path d="M240,30 Q340,40 460,26" stroke="#FFFFFF" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" /> : null}
      </g>
      <path d={ola(1300, 50 * A, -f / 15 * vel + 2, 0.009)} fill={col('m2')} />
      {espuma(1300, 50 * A, -f / 15 * vel + 2, 0.009, f, 2 * vel, 7, '#FFFFFF', storm ? 0.85 : 0.35)}
      {/* etiquetas */}
      {e.nombres ? (
        <>
          <Etiqueta x={bx + 120 * esc} y={by - 340 * esc} t={t - 4} texto="ALVARENGA" size={36} />
          <Etiqueta x={bx - 150 * esc} y={by - 290 * esc} t={tn} texto="EZEQUIEL" size={36} />
        </>
      ) : null}
      {storm ? Array.from({length: 90}, (_, i) => {
        const x = (i * 157 + f * 14) % 1240 - 80, y = (i * 263 + f * 52) % 1960 - 20;
        return <line key={i} x1={x} y1={y} x2={x - 22} y2={y + 58} stroke="#B8C8D6" strokeWidth={3} opacity={0.5} />;
      }) : null}
      {flash > 0 ? <rect width={1080} height={1920} fill="#E8F0FF" opacity={flash * 0.55} /> : null}
    </svg>
  );
};

// ---------- MAPA DE LA DERIVA (mundo) ----------
// proyección: longitud este 150°E → x 0 (8,6 px/grado); latitud 28°N → y 1040 (14,7 px/grado; estirada para el 9:16)
const LON0 = 150, KX = 8.6, Y0 = 1040, KY = 14.7;
const px = (lon: number): number => ((lon < 0 ? lon + 360 : lon) - LON0) * KX;
const py = (lat: number): number => Y0 + (28 - lat) * KY;
const P = (lon: number, lat: number): P2 => [px(lon), py(lat)];
const COSTA: [number, number][] = [[-124.5, 48], [-124.4, 44], [-124.2, 40.4], [-122.5, 37.7], [-120.6, 34.6], [-117.2, 32.6], [-116, 30.5],
  [-114.2, 28], [-112.1, 24.8], [-109.9, 22.9], [-110.4, 24.2], [-111.4, 26], [-112.6, 28.8], [-114.7, 31.6], [-113, 31.2], [-111, 28],
  [-109.4, 25.6], [-107.4, 24], [-105.7, 22.6], [-105.3, 20.4], [-104.3, 19.1], [-102, 17.9], [-99.9, 16.8], [-98, 16.2], [-96, 15.7],
  [-94.6, 16.2], [-93.2, 15.5], [-92.2, 14.5], [-90.9, 13.9], [-89.4, 13.4], [-87.6, 13], [-86.7, 12.2], [-85.7, 11], [-85.6, 9.9],
  [-84.6, 9.6], [-83.6, 8.4], [-82, 8.2], [-80, 7.4], [-70, 7.4], [-70, 60], [-124.5, 60]];
const HAWAI: [number, number, number][] = [[-155.5, 19.6, 15], [-156.3, 20.8, 9], [-158, 21.45, 8], [-159.5, 22.05, 7]];
const MARSHALL: [number, number][] = [[168.7, 4.6], [169.6, 6], [171.2, 7.1], [171.7, 7.2], [167.7, 9], [170.2, 9.4], [162.3, 11.4], [165.4, 11.6],
  [169, 10.2], [171, 8.6]];
const OTRAS: [number, number][] = [[173, 1.4], [174.5, -0.5], [176, -1.5], [-157.4, 1.9], [-159.4, 3.9], [-162.1, 5.9], [166.6, 19.3], [158.2, 6.9]];
const EBON = P(168.7, 4.6), CHIAPAS = P(-93.3, 15.4);
// ruta aproximada (ilustrativa): hacia el oeste por la corriente norecuatorial, al sur de Hawái, hasta Ebon
const RUTA: P2[] = [[-93.3, 15.4], [-97, 13.6], [-104, 12.4], [-113, 11.8], [-123, 11.3], [-133, 10.8], [-143, 10.2], [-153, 9.6], [-163, 9],
  [-173, 8], [178, 6.9], [172.5, 5.6], [168.7, 4.6]].map(([lo, la]) => P(lo, la));
const recorta = (pts: P2[], u: number): P2[] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let falta = total * Math.max(0, Math.min(1, u));
  const out: P2[] = [pts[0]];
  for (let i = 0; i < seg.length; i++) {
    if (falta >= seg[i]) { out.push(pts[i + 1]); falta -= seg[i]; continue; }
    const k = seg[i] ? falta / seg[i] : 0;
    out.push([lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]);
    break;
  }
  return out;
};
const linea = (pts: P2[]) => `M${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L')}`;
const TRAZAS: P2[][] = Array.from({length: 16}, (_, k) => RUTA.map(([x, y], i) => {
  const s = i / (RUTA.length - 1);
  const abre = Math.sin(Math.PI * Math.min(1, s * 1.15)) * 0.7 + s * 0.3;
  return [x + (rnd(k + 70) - 0.5) * 140 * s, y + (rnd(k + 30) - 0.5) * 170 * abre + Math.sin(s * 9 + k) * 10 * s] as P2;
}));

const MapaDeriva: React.FC<{e: Extract<ElementoAlvarenga, {tipo: 'mapa_deriva'}>; f: number; en: number; c: CtxAlvarenga}> = ({e, f, en, c}) => {
  const t = f - en;
  const de = e.de ?? 0, a = e.a ?? de;
  const k01 = interpolate(t, [4, e.dur ?? 60], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const u = lerp(de, a, k01);
  const tramo = recorta(RUTA, u);
  const cab = tramo[tramo.length - 1];
  const tm = tDe(f, c, e.marshall), th = tDe(f, c, e.hawai), ts = tDe(f, c, e.simula), te = tDe(f, c, e.encaja);
  const km = Math.round(k01 * 10000 / 50) * 50;
  const latL = [40, 30, 20, 10, 0, -10];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="md-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B2A47" /><stop offset="0.5" stopColor="#14466F" />
          <stop offset="1" stopColor="#0E3556" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#md-mar)" />
      {/* retícula */}
      {latL.map((la) => (
        <g key={la}>
          <line x1={0} x2={1080} y1={py(la)} y2={py(la)} stroke="#FFFFFF" strokeWidth={la === 0 ? 3 : 2} opacity={la === 0 ? 0.35 : 0.13}
            strokeDasharray={la === 0 ? '18 12' : undefined} />
          {la === 0 ? <text x={1060} y={py(0) - 12} textAnchor="end" style={{...fuente, fontSize: 26}} fill="#FFFFFF" opacity={0.45}>ECUADOR</text> : null}
        </g>
      ))}
      {[160, 180, 200, 220, 240, 260].map((lo) => (
        <line key={lo} x1={(lo - LON0) * KX} x2={(lo - LON0) * KX} y1={700} y2={1640} stroke="#FFFFFF" strokeWidth={2} opacity={0.1} />
      ))}
      <text x={400} y={800} textAnchor="middle" style={{...fuente, fontSize: 44, letterSpacing: 10}} fill="#FFFFFF" opacity={0.28}>OCÉANO PACÍFICO</text>
      {/* tierra */}
      <path d={`${linea(COSTA.map(([lo, la]) => P(lo, la)))} Z`} fill="#E8D7A8" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      <text x={985} y={1150} textAnchor="middle" style={{...fuente, fontSize: 34}} fill={TINTA}>MÉXICO</text>
      {HAWAI.map(([lo, la, r], k) => <circle key={k} cx={px(lo)} cy={py(la)} r={r * 0.8} fill="#E8D7A8" stroke={TINTA} strokeWidth={4} />)}
      <text x={px(-157)} y={py(23.6)} textAnchor="middle" style={{...fuente, fontSize: 30}} fill="#FFFFFF" opacity={0.85}>HAWÁI</text>
      {MARSHALL.map(([lo, la], k) => <circle key={k} cx={px(lo)} cy={py(la)} r={k === 0 ? 8 : 5} fill="#E8D7A8" stroke={TINTA} strokeWidth={3} />)}
      {OTRAS.map(([lo, la], k) => <circle key={k} cx={px(lo)} cy={py(la)} r={4} fill="#E8D7A8" opacity={0.7} />)}
      {/* simulación de la Universidad de Hawái: 16 trazadores que salen de México */}
      {ts >= 0 ? TRAZAS.map((tr, k) => {
        const uu = interpolate(ts - k * 2, [0, 70], [0, 1], {...cl, easing: Easing.out(Easing.quad)});
        if (uu <= 0) return null;
        const pts = recorta(tr, uu);
        const fin = pts[pts.length - 1];
        return (
          <g key={k}>
            <path d={linea(pts)} stroke="#7FE3FF" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={fin[0]} cy={fin[1]} r={6} fill="#CFF6FF" />
          </g>
        );
      }) : null}
      {/* la ruta (aproximada) */}
      {u > 0 ? (
        <g opacity={e.tenue ? 0.5 : 1}>
          <path d={linea(tramo)} stroke="#FFFFFF" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
          <path d={linea(tramo)} stroke="#E8213A" strokeWidth={9} fill="none" strokeDasharray="22 12" strokeDashoffset={-f * 1.5}
            strokeLinecap="round" strokeLinejoin="round" />
          {!e.tenue ? (
            <g transform={`translate(${cab[0]} ${cab[1] - 18}) scale(0.16)`}>
              <Lancha f={f} id={`md-${en}`} motor="parado" />
            </g>
          ) : null}
        </g>
      ) : null}
      {u > 0.06 && !e.tenue ? <text x={px(-150)} y={py(6.2)} textAnchor="middle" style={{...fuente, fontSize: 24}} fill="#FFFFFF" opacity={0.55}>ruta aproximada</text> : null}
      <circle cx={CHIAPAS[0]} cy={CHIAPAS[1]} r={11} fill="#E8213A" stroke={TINTA} strokeWidth={4} />
      {/* Hawái: la universidad */}
      {th >= 0 ? (
        <g>
          <circle cx={px(-156.5)} cy={py(20.8)} r={30 + (th % 30) * 1.6} fill="none" stroke="#7FE3FF" strokeWidth={5} opacity={1 - (th % 30) / 30} />
          <g transform={`translate(${px(-156.5)} ${py(20.8) + 112}) scale(${aparece(th)})`}>
            <rect x={-215} y={-36} width={430} height={62} rx={14} fill="#7FE3FF" stroke={TINTA} strokeWidth={5} />
            <text y={8} textAnchor="middle" style={{...fuente, fontSize: 30}} fill={TINTA}>UNIVERSIDAD DE HAWÁI</text>
          </g>
        </g>
      ) : null}
      {/* Islas Marshall */}
      {tm >= 0 ? (
        <g>
          <circle cx={EBON[0]} cy={EBON[1]} r={22 + (tm % 28) * 1.4} fill="none" stroke="#FFE75A" strokeWidth={5} opacity={1 - (tm % 28) / 28} />
          <g transform={`translate(${EBON[0] + 150} ${EBON[1] + 92}) scale(${aparece(tm)})`}>
            <rect x={-150} y={-34} width={300} height={58} rx={12} fill="#FFE75A" stroke={TINTA} strokeWidth={5} />
            <text y={8} textAnchor="middle" style={{...fuente, fontSize: 30}} fill={TINTA}>ISLAS MARSHALL</text>
          </g>
        </g>
      ) : null}
      {/* contador de kilómetros */}
      {e.km ? (
        <g transform={`translate(540 470) scale(${aparece(t, 10)})`}>
          <text y={-130} textAnchor="middle" style={{...fuente, fontSize: 56}} fill="#FFFFFF">MÁS DE</text>
          <text y={40} textAnchor="middle" style={{...fuente, fontSize: 190}} fill="#FFE75A" stroke={TINTA} strokeWidth={10} paintOrder="stroke">
            {km.toLocaleString('es-ES')}
          </text>
          <text y={130} textAnchor="middle" style={{...fuente, fontSize: 72}} fill="#FFFFFF">KILÓMETROS</text>
        </g>
      ) : null}
      {/* su viaje encaja */}
      {te >= 0 ? (
        <g>
          <circle cx={EBON[0]} cy={EBON[1]} r={30} fill="#3BB273" stroke={TINTA} strokeWidth={5} opacity={aparece(te)} />
          <g transform={`translate(540 470) scale(${aparece(te, 10)})`}>
            <rect x={-330} y={-80} width={660} height={150} rx={30} fill="#3BB273" stroke={TINTA} strokeWidth={8} />
            <path d="M-270,-6 L-236,30 L-170,-44" stroke="#FFFFFF" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x={40} y={26} textAnchor="middle" style={{...fuente, fontSize: 76}} fill="#FFFFFF">¡ENCAJA!</text>
          </g>
        </g>
      ) : null}
    </svg>
  );
};

// ---------- COMIDA (pantalla, a sangre) ----------
const Pez: React.FC = () => (
  <g>
    <path d="M-70,0 Q-20,-48 50,-6 L92,-40 L84,0 L92,40 L50,6 Q-20,48 -70,0 Z" fill="#8FB8D8" stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-10,-30 Q4,0 -10,30" stroke={TINTA} strokeWidth={4} fill="none" opacity={0.6} />
    <circle cx={-44} cy={-6} r={6} fill={TINTA} />
  </g>
);
const Ave: React.FC<{f: number}> = ({f}) => {
  const ala = Math.sin(f / 5) * 18;
  return (
    <g>
      <path d={`M-10,0 Q-50,${-40 - ala} -100,${-30 - ala} Q-60,-6 -10,10 Z`} fill="#F4F1EA" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M10,0 Q50,${-40 - ala} 100,${-30 - ala} Q60,-6 10,10 Z`} fill="#F4F1EA" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={0} cy={6} rx={44} ry={20} fill="#F4F1EA" stroke={TINTA} strokeWidth={6} />
      <path d="M-40,2 L-70,8 L-40,12 Z" fill="#E9A23B" stroke={TINTA} strokeWidth={4} />
      <path d={`M-100,${-30 - ala} l18,6 M100,${-30 - ala} l-18,6`} stroke={TINTA} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};
const Tortuga: React.FC = () => (
  <g>
    {[[-56, -40, -30], [56, -40, 30], [-50, 44, 30], [50, 44, -30]].map(([x, y, r], k) => (
      <ellipse key={k} cx={x} cy={y} rx={34} ry={16} transform={`rotate(${r} ${x} ${y})`} fill="#6DAE5A" stroke={TINTA} strokeWidth={5} />
    ))}
    <circle cx={-84} cy={0} r={22} fill="#6DAE5A" stroke={TINTA} strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={70} ry={56} fill="#4E8A3E" stroke={TINTA} strokeWidth={7} />
    <path d="M-30,-40 L0,-20 L30,-40 M-50,0 L-24,-14 L24,-14 L50,0 M-24,-14 L-30,24 L0,40 L30,24 L24,-14 M-30,24 L-50,30 M30,24 L50,30"
      stroke="#2F5A26" strokeWidth={5} fill="none" />
  </g>
);
const Comida: React.FC<{e: Extract<ElementoAlvarenga, {tipo: 'comida'}>; f: number; en: number; c: CtxAlvarenga}> = ({e, f, en, c}) => {
  const ts = [f - en, tDe(f, c, e.aves), tDe(f, c, e.tortugas)];
  const tc = tDe(f, c, e.crudo), tl = tDe(f, c, e.lluvia);
  const sale = tl >= 0 ? interpolate(tl, [0, 12], [0, 1], {...cl, easing: Easing.in(Easing.quad)}) : 0;
  const entra = tl >= 0 ? interpolate(tl, [4, 18], [0, 1], cl) : 0;
  const nivel = tl >= 0 ? interpolate(tl, [10, 110], [0, 1], cl) : 0;
  const nombres = ['PECES', 'AVES', 'TORTUGAS'];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="co-fondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C2A46" /><stop offset="1" stopColor="#1C557F" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#co-fondo)" />
      {Array.from({length: 7}, (_, k) => (
        <path key={k} d={ola(300 + k * 220, 10, f / 30 + k, 0.01, 300 + k * 220 + 6)} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.06} />
      ))}
      {/* luz que entra desde la superficie y motas en suspensión: da fondo a la infografía */}
      <RayosLuz cx={540} cy={-260} f={f} n={20} op={0.09} largo={2400} color="#9FD3F5" abre={3.5} />
      <Destellos x0={60} x1={1020} y0={200} y1={1800} f={f} n={14} semilla={31} color="#CFE8FF" tam={2.5} />
      {/* peces, aves y tortugas */}
      <g transform={`translate(0 ${sale * 700})`} opacity={1 - sale}>
        {[0, 1, 2].map((k) => {
          const s = aparece(ts[k], 9);
          if (s <= 0) return null;
          const x = 200 + k * 340;
          return (
            <g key={k} transform={`translate(${x} 1230) scale(${s})`}>
              <circle r={150} fill="#F4F1EA" opacity={0.12} />
              <circle r={150} fill="none" stroke="#FFFFFF" strokeWidth={8} />
              <g transform={`translate(0 ${Math.sin(f / 10 + k) * 6}) scale(1.25)`}>
                {k === 0 ? <Pez /> : k === 1 ? <Ave f={f} /> : <Tortuga />}
              </g>
              <text y={215} textAnchor="middle" style={{...fuente, fontSize: 46}} fill="#FFFFFF">{nombres[k]}</text>
            </g>
          );
        })}
        {tc >= 0 ? (
          <g transform={`translate(540 470) rotate(-6) scale(${interpolate(tc, [0, 4, 8], [2, 0.92, 1], cl)})`} opacity={interpolate(tc, [0, 3], [0, 1], cl)}>
            <rect x={-330} y={-90} width={660} height={160} rx={18} fill="none" stroke="#E8213A" strokeWidth={14} />
            <text y={34} textAnchor="middle" style={{...fuente, fontSize: 104}} fill="#E8213A">TODO CRUDO</text>
          </g>
        ) : null}
      </g>
      {/* agua de lluvia en un cubo */}
      {entra > 0 ? (
        <g opacity={entra}>
          <g transform="translate(540 330)">
            {[[-160, 10, 130], [-20, -30, 160], [150, 0, 140], [40, 40, 150]].map(([x, y, r], k) => (
              <ellipse key={k} cx={x} cy={y} rx={r} ry={r * 0.6} fill={k % 2 ? '#5D6B78' : '#71808D'} stroke={TINTA} strokeWidth={6} />
            ))}
          </g>
          {Array.from({length: 40}, (_, i) => {
            const x = 300 + (i * 61) % 480, y = 420 + ((i * 113 + f * 26) % 820);
            return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 40} stroke="#9FD3F5" strokeWidth={5} strokeLinecap="round" opacity={0.8} />;
          })}
          <g transform="translate(540 1310)">
            <path d="M-170,-150 L170,-150 L140,130 L-140,130 Z" fill="#E9EEF2" stroke={TINTA} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M${-170 + 30 * (1 - nivel) + 0},${130 - 270 * nivel} L${170 - 30 * (1 - nivel)},${130 - 270 * nivel} L140,130 L-140,130 Z`}
              fill="#5FB4E6" opacity={0.9} />
            <path d="M-180,-150 Q0,-330 180,-150" stroke={TINTA} strokeWidth={8} fill="none" />
            <path d="M-170,-150 L170,-150" stroke={TINTA} strokeWidth={10} />
          </g>
        </g>
      ) : null}
    </svg>
  );
};

// ---------- CALENDARIO (pantalla) ----------
const MESES = ['DIC', 'ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const Hoja: React.FC<{mes: string; anio: number}> = ({mes, anio}) => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} rx={22} fill="#FFFFFF" stroke={TINTA} strokeWidth={8} />
    <path d="M-150,-128 Q-150,-150 -128,-150 L128,-150 Q150,-150 150,-128 L150,-70 L-150,-70 Z" fill="#E8213A" stroke={TINTA} strokeWidth={8} />
    <text y={-92} textAnchor="middle" style={{...fuente, fontSize: 40}} fill="#FFFFFF">{anio}</text>
    <text y={70} textAnchor="middle" style={{...fuente, fontSize: 120}} fill={TINTA}>{mes}</text>
  </g>
);
const Calendario: React.FC<{e: Extract<ElementoAlvarenga, {tipo: 'calendario'}>; f: number; en: number; fin: number}> = ({e, f, en, fin}) => {
  const t = f - en;
  const n = MESES.length;
  const paso = Math.max(4, (fin - en - 20) / (n - 1));
  const actual = Math.min(n - 1, Math.floor(Math.max(0, t - 8) / paso));
  const anio = (k: number) => (k === 0 ? 2012 : 2013);
  const y = e.y ?? 400;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(540 ${y}) scale(${aparece(t, 10)})`}>
        <rect x={-142} y={-136} width={300} height={300} rx={22} fill="#C9CED6" stroke={TINTA} strokeWidth={8} />
        <Hoja mes={MESES[actual]} anio={anio(actual)} />
        {/* las hojas que se van */}
        {Array.from({length: actual}, (_, k) => {
          const tv = t - 8 - (k + 1) * paso;
          if (tv < 0 || tv > 20) return null;
          return (
            <g key={k} transform={`translate(${tv * 22} ${-tv * 16 + tv * tv * 0.6}) rotate(${tv * 9})`} opacity={1 - tv / 20}>
              <Hoja mes={MESES[k]} anio={anio(k)} />
            </g>
          );
        })}
        {[-80, 0, 80].map((x) => <rect key={x} x={x - 9} y={-176} width={18} height={50} rx={8} fill="#6B7078" stroke={TINTA} strokeWidth={5} />)}
      </g>
    </svg>
  );
};

// ---------- REGRESO (mundo) ----------
const Casa: React.FC<{x: number; y: number; esc?: number; pared?: string; teja?: string; neblina?: number}> = ({x, y, esc = 1, pared = '#EAD3B0', teja = '#B5523A', neblina = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <rect x={-120} y={-170} width={240} height={170} fill={pared} stroke={TINTA} strokeWidth={6} />
    <rect x={20} y={-170} width={100} height={170} fill="#000000" opacity={0.1} />
    <path d="M-150,-160 L0,-262 L150,-160 Z" fill={teja} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
    <path d="M0,-262 L150,-160 L60,-160 Z" fill="#000000" opacity={0.15} />
    {[-110, -60, -10, 40, 90].map((tx) => <path key={tx} d={`M${tx},-162 L${tx * 0.25},-240`} stroke={TINTA} strokeWidth={3} opacity={0.35} />)}
    <rect x={-28} y={-104} width={56} height={104} fill="#6B4A32" stroke={TINTA} strokeWidth={5} />
    <circle cx={16} cy={-52} r={4} fill={TINTA} />
    <rect x={-100} y={-120} width={44} height={40} fill="#3A5A7A" stroke={TINTA} strokeWidth={5} />
    <path d="M-78,-120 L-78,-80 M-100,-100 L-56,-100" stroke={TINTA} strokeWidth={3} />
    <rect x={52} y={-120} width={44} height={40} fill="#3A5A7A" stroke={TINTA} strokeWidth={5} />
    <path d="M74,-120 L74,-80 M52,-100 L96,-100" stroke={TINTA} strokeWidth={3} />
    {neblina > 0 ? <rect x={-160} y={-270} width={320} height={272} fill="#F4C9A8" opacity={neblina} /> : null}
  </g>
);
const Arbol: React.FC<{x: number; y: number; esc?: number; f: number}> = ({x, y, esc = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <SombraSuelo cx={0} cy={4} rx={150} ry={18} dx={-60} />
    <path d="M-18,0 Q-12,-140 -8,-250 L8,-250 Q14,-140 20,0 Z" fill="#7A5A3A" stroke={TINTA} strokeWidth={6} />
    <path d="M4,-10 Q8,-140 6,-246 L8,-250 Q14,-140 20,0 Z" fill="#5A4028" opacity={0.6} />
    <g transform={`rotate(${Math.sin(f / 30) * 1.5} 0 -250)`}>
      {[[-70, -260, 80], [60, -280, 90], [0, -340, 110], [-40, -400, 80], [50, -400, 70]].map(([cx, cy, r], k) => (
        <circle key={`t${k}`} cx={cx} cy={cy} r={r + 6} fill={TINTA} />
      ))}
      {[[-70, -260, 80], [60, -280, 90], [0, -340, 110], [-40, -400, 80], [50, -400, 70]].map(([cx, cy, r], k) => (
        <g key={k}>
          <circle cx={cx} cy={cy} r={r} fill={k % 2 ? '#4E8A3E' : '#5A9A48'} />
          <circle cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 0.45} fill="#7CBF5A" opacity={0.6} />
        </g>
      ))}
    </g>
  </g>
);

const Regreso: React.FC<{e: Extract<ElementoAlvarenga, {tipo: 'regreso'}>; f: number; en: number; c: CtxAlvarenga}> = ({e, f, en, c}) => {
  const t = f - en;
  if (e.modo === 'avion') {
    const u = interpolate(t, [0, 110], [0, 1], cl);
    const ax = lerp(-220, 1300, u), ay = lerp(700, 560, u);
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        <defs>
          <linearGradient id="re-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FB6E0" /><stop offset="0.6" stopColor="#F6C99A" />
            <stop offset="1" stopColor="#FCE6C6" /></linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#re-cielo)" />
        <RayosLuz cx={900} cy={1000} f={f} op={0.12} largo={1300} color="#FFE6B8" />
        <circle cx={900} cy={1000} r={110} fill="#FFF0C8" opacity={0.6} />
        <Nube x={200} y={380} esc={1} f={f} vel={-0.6} tono="tarde" semilla={3} />
        <Nube x={760} y={300} esc={0.8} f={f} vel={-0.45} tono="tarde" semilla={8} />
        <Nube x={520} y={860} esc={0.7} f={f} vel={-0.8} tono="tarde" semilla={12} op={0.9} />
        {/* estela del avión */}
        {u > 0 ? <path d={`M${ax - 170},${ay + 4} L${Math.max(-60, ax - 900)},${ay + 60}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.5} strokeLinecap="round" /> : null}
        {/* costa con volcanes, por capas con aire entre ellas */}
        <path d="M-20,1300 L120,1150 L230,1220 L420,1010 L600,1200 L760,1120 L900,1210 L1100,1090 L1100,1500 L-20,1500 Z" fill="#8FA88A" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
        <path d="M420,1010 L600,1200 L470,1200 Z M1100,1090 L1100,1260 L980,1200 Z" fill="#000000" opacity={0.1} />
        <path d="M398,1032 L420,1010 L444,1034 Q420,1046 398,1032 Z" fill="#8A6A55" />
        <Neblina y={1250} alto={200} color="#FCE6C6" op={0.5} />
        <path d="M-20,1380 Q300,1320 600,1360 Q860,1396 1100,1340 L1100,1520 L-20,1520 Z" fill="#4F8A50" stroke={TINTA} strokeWidth={6} />
        {Array.from({length: 14}, (_, k) => <circle key={k} cx={20 + k * 80 + (k % 3) * 10} cy={1370 + Math.sin(k) * 14} r={26 + (k % 3) * 8} fill="#3F7A44" stroke={TINTA} strokeWidth={4} />)}
        <rect y={1500} width={1080} height={420} fill="#2B6A93" />
        <Destellos y0={1510} y1={1900} f={f} n={20} semilla={6} color="#FFF0C8" />
        {espuma(1505, 4, f / 20, 0.01, f, 0.6, 9, '#FFFFFF', 0.6)}
        {/* avión */}
        <g transform={`translate(${ax} ${ay}) rotate(-5)`}>
          <path d="M-170,0 Q-150,-26 -90,-28 L150,-24 Q190,-20 200,0 Q190,20 150,22 L-90,26 Q-150,26 -170,0 Z" fill="#F4F6F8" stroke={TINTA} strokeWidth={7} />
          <path d="M-160,8 Q-120,22 150,18 Q180,14 196,4 Q190,20 150,22 L-90,26 Q-150,26 -160,8 Z" fill="#C9D2DC" />
          <path d="M-20,-10 L-90,-110 L-50,-110 L50,-10 Z M-10,14 L-70,90 L-34,90 L40,14 Z M-150,-6 L-190,-70 L-160,-70 L-120,-8 Z"
            fill="#2F6FB0" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          {Array.from({length: 7}, (_, k) => <circle key={k} cx={-60 + k * 30} cy={-6} r={6} fill="#2B3A52" />)}
          <path d="M160,-14 Q180,-12 186,-2 L162,-2 Z" fill="#2B3A52" />
        </g>
      </svg>
    );
  }
  // familia: esperan y se abrazan; el sol sale detrás
  const ta = tDe(f, c, e.abrazo);
  const llega = interpolate(ta, [0, 34], [0, 1], {...cl, easing: Easing.out(Easing.quad)});
  const junto = ta >= 34;
  const sol = interpolate(ta, [0, 80], [0, 1], cl);
  const hx = lerp(-120, 470, llega);
  const sy = 1190 - sol * 120;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="re-tarde" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={interpolateColors(sol, [0, 1], ['#6A6FA8', '#F59E6B'])} />
          <stop offset="1" stopColor={interpolateColors(sol, [0, 1], ['#E9A98A', '#FFE4B0'])} />
        </linearGradient>
        <radialGradient id="re-sol"><stop offset="0" stopColor="#FFF4CC" stopOpacity={1} /><stop offset="1" stopColor="#FFD08A" stopOpacity={0} /></radialGradient>
        <linearGradient id="re-suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C99A64" /><stop offset="1" stopColor="#A8784A" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#re-tarde)" />
      <RayosLuz cx={600} cy={sy} f={f} op={0.05 + sol * 0.14} largo={1400} color="#FFF0C0" />
      <circle cx={600} cy={sy} r={260 + sol * 120} fill="url(#re-sol)" opacity={0.4 + sol * 0.6} />
      <circle cx={600} cy={sy} r={84} fill="#FFF0C0" opacity={0.6 + sol * 0.4} />
      <Nube x={240} y={520} esc={0.8} f={f} vel={0.1} tono="tarde" semilla={4} op={0.8} />
      <Nube x={820} y={420} esc={0.6} f={f} vel={0.08} tono="tarde" semilla={9} op={0.75} />
      {/* colinas lejanas con aire */}
      <path d="M-20,1240 Q180,1120 380,1200 Q560,1260 760,1150 Q920,1080 1100,1180 L1100,1330 L-20,1330 Z" fill="#9A8AA0" opacity={0.75} />
      <path d="M-20,1290 Q240,1220 480,1270 Q720,1310 1100,1250 L1100,1330 L-20,1330 Z" fill="#7E8A6A" opacity={0.85} />
      <Neblina y={1270} alto={120} color="#FFE0C0" op={0.4} />
      {/* el pueblo: casas al fondo y la casa de la familia */}
      <Casa x={760} y={1300} esc={0.45} pared="#E4C8A8" teja="#A04A36" neblina={0.35} />
      <Casa x={430} y={1305} esc={0.38} pared="#EBD8BE" teja="#B85E42" neblina={0.4} />
      <Casa x={140} y={1330} />
      <Arbol x={960} y={1320} f={f} />
      <rect y={1320} width={1080} height={600} fill="url(#re-suelo)" />
      <Grano y0={1330} y1={1960} semilla={21} claro="#E6C08C" oscuro="#8E6440" ondas={false} n={120} />
      <path d="M0,1320 Q540,1290 1080,1320" stroke={TINTA} strokeWidth={6} fill="none" />
      {/* valla de madera */}
      {Array.from({length: 6}, (_, k) => <rect key={k} x={262 + k * 46} y={1250} width={12} height={80} fill="#8A6A48" stroke={TINTA} strokeWidth={4} />)}
      <path d="M256,1272 L500,1272 M256,1300 L500,1300" stroke={TINTA} strokeWidth={9} />
      <path d="M256,1272 L500,1272 M256,1300 L500,1300" stroke="#9A7A55" strokeWidth={4} />
      {/* la familia */}
      <Figura x={820} y={1480} esc={1.02} pose={POSE_PIE} piel="#8A5A3C" camisa="#F4F1EA" pantalon="#3A3A3A" pelo="corto" />
      <Figura x={700} y={1488} esc={0.7} pose={POSE_PIE} piel={PIEL_C} vestido="#E9A23B" pelo="moño" />
      <Figura x={910} y={1492} esc={0.96} pose={POSE_PIE} piel="#7A4A2E" camisa="#5B8DEF" pantalon="#2F3F5A" pelo="rizado" />
      {/* la madre y el hijo */}
      {junto ? (
        <g>
          <Figura x={548} y={1476} esc={1.04} pose={{...POSE_PIE, cab: [-14, -244], bI: [[-40, -196], [-74, -186]], bD: [[-24, -176], [-66, -168]]}}
            camisa="#D9DDE3" pantalon="#3A3A3A" pelo="naufrago" largo={0.45} cara="cerrados" />
          <Figura x={470} y={1480} esc={0.9} pose={{...POSE_PIE, cab: [-10, -246], bI: [[-40, -190], [-78, -186]], bD: [[-34, -176], [-70, -168]]}}
            piel={PIEL_C} vestido="#B07CD8" pelo="moño" espejo cara="cerrados" />
        </g>
      ) : (
        <g>
          <Figura x={560} y={1480} esc={0.9} pose={POSE_PIE} piel={PIEL_C} vestido="#B07CD8" pelo="moño" cara={ta >= 0 ? 'sorpresa' : 'triste'} />
          {ta >= 0 ? <Figura x={hx} y={1476} esc={1.04} pose={poseAnda(ta * 0.35, 0.8, 4)} espejo camisa="#D9DDE3" pantalon="#3A3A3A"
            pelo="naufrago" largo={0.45} /> : null}
        </g>
      )}
    </svg>
  );
};

export const PiezaAlvarenga: React.FC<{e: ElementoAlvarenga; f: number; en: number; fin: number; c: CtxAlvarenga}> = ({e, f, en, fin, c}) => {
  switch (e.tipo) {
    case 'atolon': return <Atolon e={e} f={f} en={en} c={c} />;
    case 'puerto': return <Puerto e={e} f={f} en={en} c={c} />;
    case 'mar_abierto': return <MarAbierto e={e} f={f} en={en} fin={fin} c={c} />;
    case 'mapa_deriva': return <MapaDeriva e={e} f={f} en={en} c={c} />;
    case 'comida': return <Comida e={e} f={f} en={en} c={c} />;
    case 'calendario': return <Calendario e={e} f={f} en={en} fin={fin} />;
    case 'regreso': return <Regreso e={e} f={f} en={en} c={c} />;
  }
};
