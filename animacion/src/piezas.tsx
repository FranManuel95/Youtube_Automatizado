// Piezas de escenario reutilizables (SVG en coordenadas 1920x1080).
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {C, FUENTE_TITULO, FUENTE_TEXTO, TRAZO} from './estilo';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const entre = (f: number, a: number, b: number, de = 0, a2 = 1, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [de, a2], {...cl, easing: ease});

// pseudoaleatorio estable
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const Cielo: React.FC<{color?: string; abajo?: string}> = ({color = C.cielo, abajo = C.papel}) => (
  <>
    <defs>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} />
        <stop offset="1" stopColor={abajo} />
      </linearGradient>
    </defs>
    <rect x={-400} y={-400} width={2720} height={1900} fill="url(#cielo)" />
  </>
);

export const Nubes: React.FC<{f: number; y?: number}> = ({f, y = 140}) => (
  <g opacity={0.9}>
    {[0, 1, 2, 3].map((i) => {
      const x = ((i * 620 + f * (0.4 + i * 0.1)) % 2600) - 400;
      return (
        <g key={i} transform={`translate(${x} ${y + i * 38})`}>
          <ellipse cx="0" cy="0" rx="90" ry="34" fill={C.blanco} />
          <ellipse cx="70" cy="-14" rx="70" ry="40" fill={C.blanco} />
          <ellipse cx="140" cy="2" rx="80" ry="30" fill={C.blanco} />
        </g>
      );
    })}
  </g>
);

export const Suelo: React.FC<{y: number; color?: string}> = ({y, color = C.piedra}) => (
  <>
    <rect x={-400} y={y} width={2720} height={800} fill={color} />
    <line x1={-400} y1={y} x2={2320} y2={y} stroke={C.tinta} strokeWidth={TRAZO} />
    {Array.from({length: 26}).map((_, i) => (
      <line key={i} x1={-400 + i * 110} y1={y + 30 + (i % 3) * 40} x2={-340 + i * 110} y2={y + 30 + (i % 3) * 40} stroke={C.tinta} strokeWidth={3} opacity={0.25} />
    ))}
  </>
);

export const Edificio: React.FC<{x: number; base: number; w: number; h: number; color?: string; pisos?: number; semilla?: number; luz?: boolean}> = ({
  x,
  base,
  w,
  h,
  color = C.ladrillo,
  pisos,
  semilla = 1,
  luz = false,
}) => {
  const n = pisos ?? Math.max(2, Math.round(h / 95));
  const cols = Math.max(2, Math.round(w / 90));
  const top = base - h;
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={color} stroke={C.tinta} strokeWidth={TRAZO} />
      <rect x={x - 10} y={top - 14} width={w + 20} height={18} fill={C.piedra} stroke={C.tinta} strokeWidth={TRAZO} />
      {Array.from({length: n}).map((_, p) =>
        Array.from({length: cols}).map((__, c) => {
          const ww = (w / cols) * 0.42;
          const hh = (h / n) * 0.48;
          const cx = x + (w / cols) * (c + 0.5) - ww / 2;
          const cy = top + (h / n) * (p + 0.3);
          const enc = luz && rnd(semilla * 31 + p * 7 + c) > 0.6;
          return (
            <g key={`${p}-${c}`}>
              <rect x={cx} y={cy} width={ww} height={hh} fill={enc ? C.mostaza : C.marOscuro} stroke={C.tinta} strokeWidth={3} />
              <line x1={cx} y1={cy + hh / 2} x2={cx + ww} y2={cy + hh / 2} stroke={C.tinta} strokeWidth={2} opacity={0.6} />
            </g>
          );
        }),
      )}
    </g>
  );
};

export const Mar: React.FC<{y: number; f: number; color?: string}> = ({y, f, color = C.mar}) => {
  const pts: string[] = [];
  for (let x = -400; x <= 2320; x += 40) pts.push(`${x},${y + Math.sin(x / 70 + f / 12) * 6}`);
  return (
    <g>
      <polygon points={`-400,1500 ${pts.join(' ')} 2320,1500`} fill={color} stroke={C.tinta} strokeWidth={TRAZO} />
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M${(i * 170 + f * 0.8) % 2300 - 200} ${y + 40 + (i % 3) * 36} q20 -10 40 0`} stroke={C.blanco} strokeWidth={4} fill="none" opacity={0.5} />
      ))}
    </g>
  );
};

export const Barco: React.FC<{x: number; y: number; f: number; escala?: number}> = ({x, y, f, escala = 1}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 15) * 4}) scale(${escala})`}>
    <path d="M-120 0 L120 0 L90 50 L-95 50 Z" fill={C.tintaSuave} stroke={C.tinta} strokeWidth={TRAZO} />
    <rect x="-60" y="-50" width="90" height="50" fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
    <rect x="-10" y="-100" width="22" height="50" fill={C.rojo} stroke={C.tinta} strokeWidth={TRAZO} />
  </g>
);

export type TanqueProps = {
  x: number;
  base: number;
  w?: number;
  h?: number;
  nivel?: number; // 0..1 melaza visible por la «ventana» de corte
  color?: string;
  grieta?: number; // 0..1
  remaches?: number; // 0..1 remaches saltando
  roto?: number; // 0..1 apertura
  goteo?: number; // fotograma para goteo (o -1)
  corte?: boolean;
};

export const Tanque: React.FC<TanqueProps> = ({x, base, w = 420, h = 520, nivel = 0.85, color = C.acero, grieta = 0, remaches = 0, roto = 0, goteo = -1, corte = false}) => {
  const top = base - h;
  const filas = 6;
  const abre = roto * 120;
  return (
    <g>
      {/* mitad izquierda */}
      <g transform={`rotate(${-roto * 14} ${x} ${base})`}>
        <path d={`M${x} ${base} L${x} ${top + 30} Q${x + w / 4} ${top} ${x + w / 2 - abre * 0.2} ${top} L${x + w / 2 - abre * 0.2} ${base}`} fill={color} stroke={C.tinta} strokeWidth={TRAZO} />
      </g>
      {/* mitad derecha */}
      <g transform={`rotate(${roto * 22} ${x + w} ${base})`}>
        <path d={`M${x + w / 2 + abre * 0.2} ${base} L${x + w / 2 + abre * 0.2} ${top} Q${x + (w * 3) / 4} ${top} ${x + w} ${top + 30} L${x + w} ${base}`} fill={color} stroke={C.tinta} strokeWidth={TRAZO} />
      </g>
      {roto === 0 && (
        <>
          {corte && (
            <g>
              <rect x={x + 40} y={top + 60} width={w - 80} height={h - 80} fill={C.papelOscuro} stroke={C.tinta} strokeWidth={4} strokeDasharray="14 10" />
              <rect x={x + 40} y={top + 60 + (h - 80) * (1 - nivel)} width={w - 80} height={(h - 80) * nivel} fill={C.melaza} />
            </g>
          )}
          {Array.from({length: filas}).map((_, i) => {
            const yy = top + 40 + ((h - 40) / filas) * i;
            return (
              <g key={i}>
                <line x1={x} y1={yy} x2={x + w} y2={yy} stroke={C.tinta} strokeWidth={3} opacity={0.5} />
                {Array.from({length: 9}).map((__, j) => {
                  const salto = remaches > 0 && rnd(i * 13 + j) < remaches ? (remaches - rnd(i * 13 + j)) * 600 : 0;
                  const ang = rnd(i * 7 + j * 3) * Math.PI * 2;
                  return (
                    <circle
                      key={j}
                      cx={x + 20 + j * ((w - 40) / 8) + Math.cos(ang) * salto}
                      cy={yy + Math.sin(ang) * salto - salto * 0.3}
                      r={5}
                      fill={C.aceroOscuro}
                      stroke={C.tinta}
                      strokeWidth={2}
                    />
                  );
                })}
              </g>
            );
          })}
          {grieta > 0 && (
            <path
              d={`M${x + w * 0.52} ${base} l-20 -60 l30 -50 l-25 -70 l28 -60 l-18 -80`}
              stroke={C.melaza}
              strokeWidth={9}
              fill="none"
              strokeLinejoin="round"
              strokeDasharray="1000"
              strokeDashoffset={1000 * (1 - grieta)}
            />
          )}
        </>
      )}
      {goteo >= 0 &&
        [0, 1, 2].map((k) => {
          const px = x + w * (0.25 + k * 0.25);
          const py = top + 120 + k * 110;
          const caida = (goteo * 3 + k * 40) % 120;
          return (
            <g key={k}>
              <path d={`M${px - 6} ${py} q6 ${12 + caida * 0.2} 12 0`} fill={C.melaza} />
              <ellipse cx={px} cy={py + 8 + caida * 2.2} rx={6} ry={9} fill={C.melaza} opacity={caida < 100 ? 1 : 0} />
            </g>
          );
        })}
    </g>
  );
};

export const Persona: React.FC<{x: number; y: number; f: number; escala?: number; color?: string; anda?: boolean; dir?: number; nino?: boolean; brazos?: 'arriba' | 'normal'}> = ({
  x,
  y,
  f,
  escala = 1,
  color = C.tintaSuave,
  anda = true,
  dir = 1,
  nino = false,
  brazos = 'normal',
}) => {
  const s = escala * (nino ? 0.7 : 1);
  const paso = anda ? Math.sin(f / 4) * 14 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      <line x1="0" y1="-40" x2={paso} y2="0" stroke={C.tinta} strokeWidth={9} strokeLinecap="round" />
      <line x1="0" y1="-40" x2={-paso} y2="0" stroke={C.tinta} strokeWidth={9} strokeLinecap="round" />
      <rect x="-17" y="-105" width="34" height="70" rx="15" fill={color} stroke={C.tinta} strokeWidth={4} />
      {brazos === 'arriba' ? (
        <>
          <line x1="-12" y1="-95" x2="-34" y2="-140" stroke={C.tinta} strokeWidth={7} strokeLinecap="round" />
          <line x1="12" y1="-95" x2="34" y2="-140" stroke={C.tinta} strokeWidth={7} strokeLinecap="round" />
        </>
      ) : (
        <line x1="0" y1="-90" x2={-paso * 0.7} y2="-52" stroke={C.tinta} strokeWidth={7} strokeLinecap="round" />
      )}
      <circle cx="0" cy="-125" r="19" fill={C.papel} stroke={C.tinta} strokeWidth={4} />
      {!nino && <rect x="-20" y="-150" width="40" height="12" rx="4" fill={C.tinta} />}
    </g>
  );
};

export const Carro: React.FC<{x: number; y: number; f: number; escala?: number; anda?: boolean}> = ({x, y, f, escala = 1, anda = true}) => {
  const p = anda ? Math.sin(f / 5) * 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      {/* caballo */}
      <g transform="translate(-130 0)">
        <line x1="-30" y1="-40" x2={-30 + p} y2="0" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
        <line x1="25" y1="-40" x2={25 - p} y2="0" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
        <ellipse cx="0" cy="-62" rx="52" ry="28" fill={C.melazaClara} stroke={C.tinta} strokeWidth={4} />
        <path d="M-40 -70 L-70 -110 L-92 -100 L-74 -66 Z" fill={C.melazaClara} stroke={C.tinta} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {/* carro */}
      <rect x="-60" y="-110" width="150" height="70" fill={C.mostaza} stroke={C.tinta} strokeWidth={4} />
      <line x1="-78" y1="-62" x2="-60" y2="-62" stroke={C.tinta} strokeWidth={6} />
      {[-30, 60].map((cx) => (
        <g key={cx} transform={`translate(${cx} -22) rotate(${f * (anda ? 6 : 0)})`}>
          <circle r="22" fill={C.papel} stroke={C.tinta} strokeWidth={4} />
          <line x1="-22" y1="0" x2="22" y2="0" stroke={C.tinta} strokeWidth={3} />
          <line x1="0" y1="-22" x2="0" y2="22" stroke={C.tinta} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

export const TrenElevado: React.FC<{y: number; doblado?: number; desde?: number; hasta?: number}> = ({y, doblado = 0, desde = -400, hasta = 2320}) => {
  const vigas = [];
  for (let x = desde; x <= hasta; x += 160) {
    const caida = doblado * Math.max(0, 1 - Math.abs(x - 900) / 500) * 140;
    vigas.push(
      <g key={x}>
        <line x1={x} y1={y + caida} x2={x + (doblado ? caida * 0.3 : 0)} y2={y + 360} stroke={C.aceroOscuro} strokeWidth={14} />
        <line x1={x} y1={y + caida + 10} x2={x + 80} y2={y + 360} stroke={C.aceroOscuro} strokeWidth={5} opacity={0.7} />
      </g>,
    );
  }
  const pts: string[] = [];
  for (let x = desde; x <= hasta; x += 40) pts.push(`${x},${y + doblado * Math.max(0, 1 - Math.abs(x - 900) / 500) * 140}`);
  return (
    <g>
      {vigas}
      <polyline points={pts.join(' ')} stroke={C.aceroOscuro} strokeWidth={34} fill="none" />
      <polyline points={pts.join(' ')} stroke={C.tinta} strokeWidth={4} fill="none" transform="translate(0 -17)" />
      <polyline points={pts.join(' ')} stroke={C.tinta} strokeWidth={4} fill="none" transform="translate(0 17)" />
    </g>
  );
};

// Ola de melaza: avanza de izquierda a derecha.
export const OlaMelaza: React.FC<{f: number; avance: number; altura: number; suelo: number; origen?: number}> = ({f, avance, altura, suelo, origen = -200}) => {
  const frente = origen + avance * 2600;
  const pts: string[] = [];
  for (let x = -400; x <= frente; x += 30) {
    const dist = frente - x;
    const h = dist < 260 ? altura * (dist / 260) ** 0.6 : altura * (0.75 + 0.25 * Math.exp(-(dist - 260) / 700));
    pts.push(`${x},${suelo - h + Math.sin(x / 60 + f / 6) * 10}`);
  }
  const rizo = `${frente},${suelo}`;
  return (
    <g>
      <polygon points={`-400,${suelo + 400} ${pts.join(' ')} ${rizo} ${frente},${suelo + 400}`} fill={C.melaza} stroke={C.tinta} strokeWidth={TRAZO} />
      <polyline points={pts.map((p) => p.replace(/,(\S+)$/, (_, yv) => `,${Number(yv) + 22}`)).join(' ')} stroke={C.melazaBrillo} strokeWidth={8} fill="none" opacity={0.6} />
      {Array.from({length: 8}).map((_, i) => (
        <circle key={i} cx={frente - 60 - i * 140 + Math.sin(f / 5 + i) * 10} cy={suelo - altura * 0.5 + rnd(i) * 80} r={6 + rnd(i + 9) * 8} fill={C.melazaBrillo} opacity={0.6} />
      ))}
    </g>
  );
};

export const Tarjeta: React.FC<{x: number; y: number; f: number; inicio: number; grande: string; texto: string; color?: string; ancho?: number}> = ({
  x,
  y,
  f,
  inicio,
  grande,
  texto,
  color = C.rojo,
  ancho = 520,
}) => {
  const a = entre(f, inicio, inicio + 14, 0, 1, Easing.out(Easing.back(1.6)));
  if (a <= 0) return null;
  ancho = Math.max(ancho, grande.length * 52 + 90, texto.length * 17 + 90);
  // que no se salga por la derecha
  x = Math.min(x, 1880 - ancho);
  return (
    <g transform={`translate(${x} ${y}) scale(${a}) rotate(${(1 - a) * -8})`}>
      <rect x={6} y={8} width={ancho} height={190} rx={18} fill={C.tinta} opacity={0.25} />
      <rect x={0} y={0} width={ancho} height={190} rx={18} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
      <rect x={0} y={0} width={18} height={190} rx={9} fill={color} />
      <text x={44} y={98} fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={84} fill={color}>
        {grande}
      </text>
      <text x={46} y={152} fontFamily={FUENTE_TEXTO} fontSize={34} fill={C.tinta}>
        {texto}
      </text>
    </g>
  );
};

export const Periodico: React.FC<{x: number; y: number; f: number; inicio: number; cabecera: string; titular: string[]; fecha: string; giro?: number}> = ({
  x,
  y,
  f,
  inicio,
  cabecera,
  titular,
  fecha,
  giro = -4,
}) => {
  const a = entre(f, inicio, inicio + 20, 0, 1, Easing.out(Easing.cubic));
  const vueltas = (1 - a) * 540;
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro + vueltas}) scale(${0.2 + a * 0.8})`} opacity={a}>
      <rect x={-380} y={-260} width={760} height={520} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
      <text x={0} y={-190} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={56} fill={C.tinta}>
        {cabecera}
      </text>
      <line x1={-350} y1={-170} x2={350} y2={-170} stroke={C.tinta} strokeWidth={4} />
      <text x={-350} y={-145} fontFamily={FUENTE_TEXTO} fontSize={22} fill={C.tintaSuave}>
        {fecha}
      </text>
      {titular.map((t, i) => (
        <text key={i} x={0} y={-70 + i * 76} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={66} fill={C.tinta}>
          {t}
        </text>
      ))}
      {Array.from({length: 6}).map((_, i) => (
        <rect key={i} x={-350 + (i % 2) * 360} y={110 + Math.floor(i / 2) * 40} width={330} height={14} fill={C.piedra} />
      ))}
    </g>
  );
};

export const Rotulo: React.FC<{f: number; texto: string; sub?: string}> = ({f, texto, sub}) => {
  const a = entre(f, 6, 22) * (1 - entre(f, 120, 140));
  if (a <= 0) return null;
  return (
    <g transform={`translate(${70 - (1 - a) * 60} 70)`} opacity={a}>
      <rect x={0} y={0} width={Math.max(380, texto.length * 30 + 60)} height={sub ? 112 : 76} rx={10} fill={C.tinta} />
      <text x={30} y={52} fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={42} fill={C.papel}>
        {texto}
      </text>
      {sub && (
        <text x={30} y={94} fontFamily={FUENTE_TEXTO} fontSize={28} fill={C.mostaza}>
          {sub}
        </text>
      )}
    </g>
  );
};

// Textura de papel y viñeta comunes a todo el canal.
export const Papel: React.FC = () => (
  <>
    <defs>
      <filter id="grano">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0.17  0 0 0 0 0.13  0 0 0 0 0.09  0 0 0 0.09 0" />
      </filter>
      <radialGradient id="vineta" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.6" stopColor={C.tinta} stopOpacity={0} />
        <stop offset="1" stopColor={C.tinta} stopOpacity={0.38} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={1080} filter="url(#grano)" />
    <rect x={0} y={0} width={1920} height={1080} fill="url(#vineta)" />
  </>
);
