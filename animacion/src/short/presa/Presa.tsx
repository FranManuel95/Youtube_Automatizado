// Short 02 (St. Francis, 1928) · la presa vista de frente y las escenas del planteamiento:
// gancho día → noche, altura, recrecido, roca que se deshace y la fuga con barro.
// Estilo grabado de la serie; el agua y la noche van en azul pizarra, sellos y cifras en ámbar.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from '../../estilo';
import {
  AGUA, AGUA_BRILLO, AGUA_OSCURA, AMBAR, AMBAR_BRILLO, AMBAR_OSCURO, BARRO, FondoPapel, H, HORMIGON, NOCHE, PAPEL,
  Rotulo, TINTA, TINTA_SUAVE, W, entre, mezcla,
} from '../comun';
import {Lienzo} from '../CortesFinal';

// ---------------------------------------------------------------- geometría de la presa (vista frontal)
export const SUELO_P = 1250;
const CRESTA = 640;
const XL0 = 205, XR0 = 875, XL1 = 440, XR1 = 640; // trapecio: arriba (XL0-XR0) y abajo (XL1-XR1)
const xIzq = (y: number) => XL0 + ((y - CRESTA) * (XL1 - XL0)) / (SUELO_P - CRESTA);
const xDer = (y: number) => XR0 - ((y - CRESTA) * (XR0 - XR1)) / (SUELO_P - CRESTA);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

const FILAS_P = 8, COLS_P = 5;
type Bloque = {r: number; c: number; pts: [number, number][]; cx: number; cy: number};
const BLOQUES: Bloque[] = [];
for (let r = 0; r < FILAS_P; r++) {
  const y0 = CRESTA + (r * (SUELO_P - CRESTA)) / FILAS_P, y1 = CRESTA + ((r + 1) * (SUELO_P - CRESTA)) / FILAS_P;
  for (let c = 0; c < COLS_P; c++) {
    const pts: [number, number][] = [
      [lerp(xIzq(y0), xDer(y0), c / COLS_P), y0], [lerp(xIzq(y0), xDer(y0), (c + 1) / COLS_P), y0],
      [lerp(xIzq(y1), xDer(y1), (c + 1) / COLS_P), y1], [lerp(xIzq(y1), xDer(y1), c / COLS_P), y1],
    ];
    BLOQUES.push({r, c, pts, cx: pts.reduce((a, p) => a + p[0], 0) / 4, cy: (y0 + y1) / 2});
  }
}
const CENTRO = 2; // la columna central quedó en pie (la «lápida»)

export const GRIETA_P = 'M545,640 L528,720 L556,800 L522,880 L560,960 L530,1040 L552,1120';

// paleta día/noche
const cielo = (n: number) => mezcla(PAPEL, NOCHE, n);
const ladera = (n: number) => mezcla(C.papelOscuro, '#2B3846', n);
const trazo = (n: number) => mezcla(TINTA, '#B8C4CC', n);
const hormigon = (n: number) => mezcla(HORMIGON, '#6F7C86', n);

export const PresaFrontal: React.FC<{
  f: number; noche?: number; grieta?: number; rotura?: number; fondo?: boolean; fuga?: number; agua?: number;
}> = ({f, noche = 0, grieta = 0, rotura = 0, fondo = true, fuga = 0, agua = 1}) => {
  const tr = trazo(noche);
  const u = rotura;
  return (
    <g>
      <defs>
        <pattern id="rayado-ladera" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <line x1="0" y1="14" x2="16" y2="14" stroke={tr} strokeWidth="2.5" opacity="0.45" />
        </pattern>
        <clipPath id="recorte-presa"><path d={`M${XL0},${CRESTA} L${XR0},${CRESTA} L${XR1},${SUELO_P} L${XL1},${SUELO_P} Z`} /></clipPath>
      </defs>
      {fondo && <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={cielo(noche)} />}
      {/* embalse detrás de la cresta */}
      <path d={`M150,${CRESTA + 6} L930,${CRESTA + 6} L905,${CRESTA - 46 * agua} L175,${CRESTA - 46 * agua} Z`} fill={AGUA}
        stroke={tr} strokeWidth={3} />
      {[0, 1, 2].map((k) => (
        <line key={k} x1={230 + k * 170 + 20 * Math.sin(f / 9 + k)} y1={CRESTA - 30 + k * 8} x2={330 + k * 170 + 20 * Math.sin(f / 9 + k)}
          y2={CRESTA - 30 + k * 8} stroke={AGUA_BRILLO} strokeWidth={4} opacity={0.7 * agua} />
      ))}
      {/* muro: bloques (con la rotura salen despedidos todos menos la columna central) */}
      <g>
        {BLOQUES.map((b, k) => {
          const vuela = b.c !== CENTRO && u > 0;
          const lado = b.c - CENTRO;
          const retardo = (FILAS_P - b.r) * 0.03 + Math.abs(lado) * 0.02;
          const v = vuela ? Math.max(0, (u - retardo) / (1 - retardo)) : 0;
          const dx = lado * 340 * v + ((k * 37) % 13 - 6) * 12 * v;
          const dy = 900 * v * v + 160 * v;
          const giro = (lado * 50 + ((k * 53) % 30) - 15) * v;
          const esc = 1 + 0.9 * v;
          return (
            <g key={k} transform={`translate(${dx} ${dy}) translate(${b.cx} ${b.cy}) rotate(${giro}) scale(${esc}) translate(${-b.cx} ${-b.cy})`}
              opacity={1 - Math.max(0, v - 0.7) / 0.3}>
              <polygon points={b.pts.map((p) => p.join(',')).join(' ')} fill={hormigon(noche)} stroke={tr} strokeWidth={4} />
              {[0.25, 0.5, 0.75].map((q) => (
                <line key={q} x1={b.pts[3][0] + (b.pts[2][0] - b.pts[3][0]) * 0.02} y1={lerp(b.pts[0][1], b.pts[3][1], q)}
                  x2={b.pts[2][0] - (b.pts[2][0] - b.pts[3][0]) * 0.02} y2={lerp(b.pts[0][1], b.pts[3][1], q)}
                  stroke={tr} strokeWidth={1.5} opacity={0.35} />
              ))}
            </g>
          );
        })}
        {/* pasarela de la cresta */}
        <rect x={XL0 - 6} y={CRESTA - 14} width={XR0 - XL0 + 12} height={16} fill={hormigon(noche)} stroke={tr} strokeWidth={4}
          opacity={u > 0.05 ? 0 : 1} />
      </g>
      {/* grieta y fuga por la grieta */}
      {grieta > 0 && u === 0 && (
        <g clipPath="url(#recorte-presa)">
          <path d={GRIETA_P} fill="none" stroke="#0E1418" strokeWidth={9} strokeDasharray={`${grieta * 560} 560`} />
          {fuga > 0 && (
            <path d={`M552,${1120 - 30} q${10 * Math.sin(f / 3)},${70 * fuga} ${-8},${130 * fuga}`} fill="none" stroke={AGUA_BRILLO}
              strokeWidth={10 * fuga} strokeLinecap="round" />
          )}
        </g>
      )}
      {/* agua que sale por los huecos */}
      {u > 0 && (
        <g opacity={Math.min(1, u * 3)}>
          {[-1, 1].map((s) => {
            const x0 = s < 0 ? XL0 - 40 : 620, x1 = s < 0 ? 460 : XR0 + 40;
            const alto = CRESTA - 40 + (1 - Math.min(1, u * 1.6)) * 500;
            const ondas = Array.from({length: 9}, (_, k) => {
              const x = x0 + ((x1 - x0) * k) / 8;
              return `L${x},${alto + 26 * Math.sin(k * 1.3 + f / 2)}`;
            }).join(' ');
            return (
              <g key={s}>
                <path d={`M${x0},${SUELO_P + 300} ${ondas} L${x1},${SUELO_P + 300} Z`} fill={AGUA} stroke={AGUA_OSCURA} strokeWidth={8} />
                {[0, 1, 2, 3].map((k) => (
                  <path key={k} d={`M${x0 + 40 + k * 60},${alto + 60 + k * 70} q60,-40 120,0`} fill="none" stroke={AGUA_BRILLO}
                    strokeWidth={6} opacity={0.8} />
                ))}
              </g>
            );
          })}
        </g>
      )}
      {/* laderas del cañón */}
      {[`M-60,560 C80,520 160,560 ${XL0},${CRESTA - 20} L${XL1},${SUELO_P} L${XL1 - 40},${SUELO_P + 400} L-60,${SUELO_P + 400} Z`,
        `M1140,500 C980,480 920,560 ${XR0},${CRESTA - 20} L${XR1},${SUELO_P} L${XR1 + 40},${SUELO_P + 400} L1140,${SUELO_P + 400} Z`].map((d, k) => (
        <g key={k}>
          <path d={d} fill={ladera(noche)} stroke={tr} strokeWidth={5} />
          <path d={d} fill="url(#rayado-ladera)" />
        </g>
      ))}
      <rect x={XL1 - 60} y={SUELO_P - 2} width={XR1 - XL1 + 120} height={420} fill={ladera(noche)} />
      <rect x={XL1 - 60} y={SUELO_P - 2} width={XR1 - XL1 + 120} height={420} fill="url(#rayado-ladera)" />
      <path d={`M${(XL1 + XR1) / 2},${SUELO_P} q-30,120 10,220 t-20,200`} fill="none" stroke={AGUA} strokeWidth={10} opacity={0.8} />
      <line x1={-60} y1={SUELO_P} x2={W + 60} y2={SUELO_P} stroke={tr} strokeWidth={5} opacity={0.6} />
    </g>
  );
};

const Golpe: React.FC<{f: number; t0: number; children: React.ReactNode; top: number}> = ({f, t0, children, top}) => {
  if (f < t0) return null;
  const u = Math.min(1, (f - t0) / 5);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center',
      transform: `scale(${2.8 - 1.8 * u * u})`, opacity: Math.min(1, u * 2.5)}}>{children}</div>
  );
};

const Astro: React.FC<{f: number; noche: number}> = ({f, noche}) => (
  <g>
    <g transform={`translate(850 ${330 + 120 * noche}) rotate(${f})`} opacity={1 - noche}>
      {Array.from({length: 12}, (_, k) => (
        <line key={k} x1={0} y1={-80} x2={0} y2={-118} stroke={AMBAR} strokeWidth={8} transform={`rotate(${k * 30})`} />
      ))}
      <circle r={62} fill={AMBAR_BRILLO} stroke={TINTA} strokeWidth={5} />
    </g>
    <g opacity={noche} transform={`translate(240 ${420 - 90 * noche})`}>
      <circle r={58} fill="#E8E2CC" />
      <circle cx={26} cy={-12} r={52} fill={NOCHE} />
      {[[520, -40], [700, 60], [380, 120], [800, -80], [610, 160]].map(([x, y], k) => (
        <circle key={k} cx={x - 240} cy={y} r={4 + (k % 2) * 2} fill="#E8E2CC" opacity={0.6 + 0.4 * Math.sin(f / 5 + k)} />
      ))}
    </g>
  </g>
);

// ---------------------------------------------------------------- 0-1 · gancho: «segura» → «esa noche» → 400+
export const GanchoPresa: React.FC<{dur: number; tSegura: number; tNoche: number; t400: number}> = ({dur, tSegura, tNoche, t400}) => {
  const f = useCurrentFrame();
  const noche = entre(f, tNoche - 2, tNoche + 7);
  const grieta = entre(f, tNoche + 6, tNoche + 30);
  const fuga = entre(f, tNoche + 24, t400);
  const s = 1.1 - 0.08 * entre(f, 0, dur);
  const dy = -60 + 60 * entre(f, 0, dur);
  const temblor = (f < 10 ? (10 - f) * 1.4 : 0) + (f >= t400 && f < t400 + 12 ? (t400 + 12 - f) * 2 : 0)
    + (f >= tSegura + 4 && f < tSegura + 12 ? Math.sin(f * 3) * 5 : 0);
  const rotaSello = entre(f, tNoche + 6, tNoche + 14) * 9;
  return (
    <AbsoluteFill style={{transform: `translate(${Math.sin(f * 2.1) * temblor}px, ${Math.cos(f * 1.7) * temblor * 0.6}px)`}}>
      <Lienzo>
        <g transform={`translate(540 ${960 + dy}) scale(${s}) translate(-540 -960)`}>
          <PresaFrontal f={f} noche={noche} grieta={grieta} fuga={fuga} />
          <Astro f={f} noche={noche} />
        </g>
      </Lienzo>
      {/* sello de lugar y fecha */}
      <Golpe f={f} t0={2} top={150}>
        <div style={{background: PAPEL, border: `6px solid ${TINTA}`, boxShadow: `10px 10px 0 ${TINTA}`, padding: '14px 40px',
          fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 62, letterSpacing: 6, color: TINTA}}>CALIFORNIA · 1928</div>
      </Golpe>
      {/* SEGURA sobre el muro; por la noche se agrieta */}
      {f >= tSegura && f < t400 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center',
          opacity: Math.min(1, (f - tSegura) / 3) * (1 - entre(f, t400 - 6, t400))}}>
          <div style={{position: 'relative', transform: `rotate(${-10 + rotaSello}deg) scale(${2.4 - 1.4 * Math.min(1, ((f - tSegura) / 6) ** 2)})`,
            border: `12px solid ${AMBAR_OSCURO}`, padding: '6px 34px', fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 120,
            color: AMBAR_OSCURO, letterSpacing: 8, background: 'rgba(243,230,200,0.78)'}}>
            SEGURA
            <svg width={520} height={200} style={{position: 'absolute', left: -10, top: -10}}>
              <path d="M250,0 L232,50 L262,92 L236,140 L258,200" fill="none" stroke="#0E1418" strokeWidth={10}
                strokeDasharray={`${grieta * 230} 230`} />
            </svg>
          </div>
        </div>
      )}
      {/* la cifra */}
      <Golpe f={f} t0={t400} top={560}>
        <div style={{fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 300, lineHeight: 0.9, color: PAPEL,
          WebkitTextStroke: `14px ${TINTA}`, paintOrder: 'stroke fill', textShadow: `14px 14px 0 ${AMBAR_OSCURO}`}}>400+</div>
        <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 64, color: TINTA, background: PAPEL,
          padding: '2px 22px', border: `4px solid ${TINTA}`, marginTop: 10, letterSpacing: 4}}>MUERTOS</div>
      </Golpe>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2c · 60 m ≈ un edificio de 20 plantas + agua para Los Ángeles
export const CorteAltura: React.FC<{dur: number; tSesenta: number; tAgua: number; tLA: number}> = ({dur, tSesenta, tAgua, tLA}) => {
  const f = useCurrentFrame();
  const S = 1180, TOPE = 600, PX_M = (S - TOPE) / 60;
  const crece = entre(f, tSesenta - 8, tSesenta + 12);
  const plantas = Math.min(20, Math.floor(entre(f, tSesenta - 4, tSesenta + 16, 0, 20.99)));
  const nivel = entre(f, tAgua - 6, tAgua + 20, 0.15, 0.93);
    return (
    <AbsoluteFill>
      <FondoPapel suelo={S} />
      <Lienzo>
        {/* embalse (aguas arriba) */}
        <rect x={0} y={S - nivel * (S - TOPE)} width={292} height={nivel * (S - TOPE)} fill={AGUA} />
        <path d={`M0,${S - nivel * (S - TOPE)} ${Array.from({length: 9}, (_, k) => `L${k * 36.5},${S - nivel * (S - TOPE) + 6 * Math.sin(k + f / 5)}`).join(' ')}`}
          fill="none" stroke={AGUA_BRILLO} strokeWidth={6} />
        {/* sección de la presa: paramento vertical aguas arriba, escalonado aguas abajo */}
        <path d={`M292,${S} L292,${TOPE} L340,${TOPE} ${Array.from({length: 12}, (_, k) => {
          const y = TOPE + ((k + 1) * (S - TOPE)) / 12, x = 340 + ((k + 1) * 300) / 12;
          return `L${x - 25},${y - (S - TOPE) / 12} L${x},${y - (S - TOPE) / 12} L${x},${y}`;
        }).join(' ')} L640,${S} Z`} fill={HORMIGON} stroke={TINTA} strokeWidth={6}
          transform={`translate(0 ${(1 - crece) * 0})`} />
        {/* edificio de 20 plantas (≈ 3 m por planta) */}
        <g>
          {Array.from({length: plantas}, (_, k) => (
            <g key={k}>
              <rect x={740} y={S - (k + 1) * 3 * PX_M} width={210} height={3 * PX_M} fill={PAPEL} stroke={TINTA} strokeWidth={3} />
              {[0, 1, 2, 3].map((j) => <rect key={j} x={758 + j * 48} y={S - (k + 1) * 3 * PX_M + 7} width={26} height={14} fill={TINTA_SUAVE} />)}
            </g>
          ))}
        </g>
        {/* cota */}
        <g opacity={crece > 0 ? 1 : 0}>
          <line x1={680} y1={S} x2={680} y2={S - crece * (S - TOPE)} stroke={AMBAR} strokeWidth={7} />
          <path d={`M664,${S - crece * (S - TOPE) + 22} L680,${S - crece * (S - TOPE)} L696,${S - crece * (S - TOPE) + 22}`} fill="none" stroke={AMBAR} strokeWidth={7} />
          <line x1={280} y1={TOPE} x2={980} y2={TOPE} stroke={AMBAR} strokeWidth={4} strokeDasharray="14 10" opacity={entre(f, tSesenta + 10, tSesenta + 18)} />
        </g>
      </Lienzo>
      <Rotulo texto="Presa St. Francis" sub="agua para Los Ángeles" op={entre(f, 0, 8)} y={170} />
      <div style={{position: 'absolute', top: TOPE - 150, left: 360, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 112, color: AMBAR,
        WebkitTextStroke: `4px ${TINTA}`, paintOrder: 'stroke fill', opacity: entre(f, tSesenta, tSesenta + 6),
        transform: `scale(${1.6 - 0.6 * entre(f, tSesenta, tSesenta + 6)})`}}>60 m</div>
      <div style={{position: 'absolute', top: TOPE - 60, left: 700, width: 290, textAlign: 'center', fontFamily: FUENTE_TEXTO, fontSize: 38, fontWeight: 700,
        fontStyle: 'italic', color: TINTA, opacity: entre(f, tSesenta + 14, tSesenta + 22)}}>≈ 20 plantas</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 3 · más alta a mitad de obra, misma base
export const CorteRecrecido: React.FC<{dur: number; tAlta: number; tObra: number; tBase: number}> = ({dur, tAlta, tObra, tBase}) => {
  const f = useCurrentFrame();
  const S = 1010, X0 = 300, XB = 860, T0 = 530, T1 = 410, CR = 44;
  const xPend = (y: number, top: number) => X0 + CR + ((y - top) * (XB - X0 - CR)) / (S - top); // talud aguas abajo
  const capas = 22, alto = (S - T1) / capas;
  const hasta = entre(f, 0, tAlta, 0, (S - T0) / alto) + entre(f, tAlta + 2, tObra + 8, 0, (T0 - T1) / alto);
  const llaveBase = entre(f, tBase - 4, tBase + 6);
  const cabeceo = f > tBase + 6 ? Math.sin((f - tBase) / 4) * 1.6 * entre(f, tBase + 6, tBase + 16) : 0;
  return (
    <AbsoluteFill>
      <FondoPapel suelo={S} />
      <Lienzo>
        <g transform={`rotate(${cabeceo} ${XB} ${S})`}>
          {Array.from({length: Math.ceil(hasta)}, (_, k) => {
            const y1 = S - k * alto, y0 = y1 - alto;
            const parcial = Math.min(1, hasta - k);
            const extra = y0 < T0 - 1;
            const cae = (1 - parcial) * -160;
            return (
              <polygon key={k} points={`${X0},${y1 + cae} ${xPend(y1, T1)},${y1 + cae} ${xPend(y0, T1)},${y0 + cae} ${X0},${y0 + cae}`}
                fill={extra ? AMBAR_BRILLO : HORMIGON} stroke={TINTA} strokeWidth={3} opacity={Math.min(1, parcial * 2)} />
            );
          })}
        </g>
        {/* perfil del proyecto original (discontinuo) */}
        <path d={`M${X0},${T0} L${xPend(T0, T1)},${T0}`} stroke={TINTA} strokeWidth={4} strokeDasharray="14 10" opacity={entre(f, tAlta, tAlta + 6)} />
        {/* llave de la base: la misma */}
        <g opacity={llaveBase}>
          <path d={`M${X0},${S + 30} L${X0},${S + 60} L${XB},${S + 60} L${XB},${S + 30}`} fill="none" stroke={AMBAR_OSCURO} strokeWidth={8} />
        </g>
        {/* flecha de altura añadida */}
        <g opacity={entre(f, tObra - 4, tObra + 6)}>
          <line x1={X0 - 60} y1={T0} x2={X0 - 60} y2={T1} stroke={AMBAR_OSCURO} strokeWidth={8} />
          <path d={`M${X0 - 80},${T1 + 24} L${X0 - 60},${T1} L${X0 - 40},${T1 + 24}`} fill="none" stroke={AMBAR_OSCURO} strokeWidth={8} />
        </g>
      </Lienzo>
      <Rotulo texto="A mitad de obra" sub="la hicieron más alta" op={entre(f, 0, 8)} y={170} />
      <div style={{position: 'absolute', top: S + 72, left: 0, right: 0, textAlign: 'center', fontFamily: FUENTE_TEXTO, fontWeight: 700,
        fontSize: 58, letterSpacing: 4, color: AMBAR_OSCURO, opacity: llaveBase, transform: `scale(${1.5 - 0.5 * llaveBase})`}}>
        LA BASE, IGUAL
      </div>
      <div style={{position: 'absolute', top: T1 - 10, left: 40, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 64, color: AMBAR_BRILLO,
        WebkitTextStroke: `3px ${TINTA}`, paintOrder: 'stroke fill', opacity: entre(f, tObra - 2, tObra + 6)}}>MÁS<br />ALTA</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 4 · apoyada sobre una roca que el agua deshacía
export const CorteRoca: React.FC<{dur: number; tRoca: number; tDeshacia: number}> = ({dur, tRoca, tDeshacia}) => {
  const f = useCurrentFrame();
  const BASE = 760, X0 = 260, X1 = 1000;
  const hueco = entre(f, tRoca, tDeshacia, 0, 0.45) + entre(f, tDeshacia, dur, 0, 0.55);
  const tiembla = f > tDeshacia ? Math.sin(f * 2.5) * 6 * entre(f, tDeshacia, tDeshacia + 10) : 0;
  const caminos = [
    'M120,760 C200,860 320,880 420,920 S640,1010 760,980',
    'M150,820 C260,940 380,1000 520,1040 S720,1120 900,1100',
    'M90,900 C220,1000 360,1120 560,1160 S800,1200 1000,1180',
  ];
  return (
    <AbsoluteFill style={{transform: `translateX(${tiembla}px)`}}>
      <FondoPapel suelo={H} />
      <Lienzo>
        <defs>
          <pattern id="esquisto" width="40" height="22" patternUnits="userSpaceOnUse">
            <path d="M0,11 Q10,3 20,11 T40,11" fill="none" stroke={TINTA_SUAVE} strokeWidth="2.5" opacity="0.6" />
          </pattern>
          <pattern id="conglomerado" width="46" height="46" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="12" r="6" fill="none" stroke={TINTA_SUAVE} strokeWidth="2.5" />
            <circle cx="32" cy="30" r="8" fill="none" stroke={TINTA_SUAVE} strokeWidth="2.5" />
            <circle cx="36" cy="8" r="3" fill={TINTA_SUAVE} />
          </pattern>
        </defs>
        {/* embalse a la izquierda */}
        <rect x={0} y={330} width={X0} height={BASE - 330} fill={AGUA} />
        <path d={`M0,330 ${Array.from({length: 8}, (_, k) => `L${k * 37},${330 + 6 * Math.sin(k + f / 5)}`).join(' ')}`} fill="none" stroke={AGUA_BRILLO} strokeWidth={6} />
        {/* roca: dos estratos */}
        <rect x={0} y={BASE} width={W} height={260} fill={C.papelOscuro} />
        <rect x={0} y={BASE} width={W} height={260} fill="url(#esquisto)" />
        <rect x={0} y={BASE + 260} width={W} height={H - BASE - 260} fill="#D9C39A" />
        <rect x={0} y={BASE + 260} width={W} height={H - BASE - 260} fill="url(#conglomerado)" />
        <line x1={0} y1={BASE + 260} x2={W} y2={BASE + 260} stroke={TINTA} strokeWidth={4} />
        {/* filtraciones */}
        {caminos.map((d, k) => (
          <path key={k} d={d} fill="none" stroke={AGUA} strokeWidth={10} strokeLinecap="round"
            strokeDasharray={`${entre(f, k * 6, tRoca + k * 8) * 900} 900`} opacity={0.85} />
        ))}
        {caminos.map((d, k) => (
          <path key={`g${k}`} d={d} fill="none" stroke={AGUA_BRILLO} strokeWidth={14} strokeLinecap="round" strokeDasharray="1 70"
            strokeDashoffset={-f * 6 - k * 23} opacity={entre(f, tRoca, tRoca + 8)} />
        ))}
        {/* hueco que crece bajo la presa */}
        <path d={`M${560 - 260 * hueco},${BASE} Q560,${BASE + 260 * hueco} ${560 + 300 * hueco},${BASE} Z`} fill="#3A2A1C" opacity={hueco > 0.01 ? 0.9 : 0} />
        {/* granos que se desprenden */}
        {Array.from({length: 16}, (_, k) => {
          const t = (f * 1.3 + k * 11) % 50;
          const x = 380 + ((k * 61) % 420) + t * 5;
          const y = BASE + 20 + ((k * 23) % 90) + t * t * 0.08;
          return <circle key={k} cx={x} cy={y} r={5 + (k % 3) * 3} fill={TINTA_SUAVE} opacity={hueco > 0.05 ? 0.8 * (1 - t / 50) : 0} />;
        })}
        {/* base de la presa */}
        <path d={`M${X0},330 L${X0 + 90},330 L${X1},${BASE} L${X0},${BASE} Z`} fill={HORMIGON} stroke={TINTA} strokeWidth={6} />
        {f > tDeshacia + 4 && (
          <path d={`M600,${BASE} L585,${BASE - 70} L610,${BASE - 140} L590,${BASE - 210}`} fill="none" stroke="#140A04" strokeWidth={8}
            strokeDasharray={`${entre(f, tDeshacia + 4, tDeshacia + 14) * 260} 260`} />
        )}
      </Lienzo>
      <Rotulo texto="La roca" sub="se deshacía con el agua" op={entre(f, 0, 8)} y={170} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5b · el vigilante avisa: fugas de agua con barro
const Telefono: React.FC<{f: number; suena: boolean}> = ({f, suena}) => {
  const g = suena ? Math.sin(f * 2.6) * 7 : 0;
  return (
    <g transform={`rotate(${g})`}>
      <ellipse cx={0} cy={120} rx={70} ry={20} fill={TINTA} />
      <rect x={-12} y={-60} width={24} height={180} fill={TINTA} />
      <ellipse cx={0} cy={-70} rx={42} ry={22} fill={TINTA} />
      <g transform="translate(70 -10) rotate(-15)">
        <rect x={-12} y={-50} width={24} height={110} rx={10} fill={TINTA} />
        <ellipse cx={0} cy={-55} rx={22} ry={16} fill={TINTA} />
      </g>
      {suena && [0, 1, 2].map((k) => (
        <path key={k} d={`M${-90 - k * 26},${-100 + k * 10} q-20,40 0,80 M${90 + k * 26},${-100 + k * 10} q20,40 0,80`} fill="none"
          stroke={AMBAR} strokeWidth={6} opacity={0.5 + 0.5 * Math.sin(f / 2 + k)} />
      ))}
    </g>
  );
};

export const CorteFuga: React.FC<{dur: number; tAvisa: number; tFugas: number; tBarro: number}> = ({dur, tAvisa, tFugas, tBarro}) => {
  const f = useCurrentFrame();
  const chorro = entre(f, tFugas - 4, tFugas + 10);
  const barro = entre(f, tBarro - 2, tBarro + 8);
  const color = mezcla(AGUA, BARRO, barro);
  const recorrido = 'M640,760 C700,840 690,950 760,1040 S850,1180 900,1320';
  return (
    <AbsoluteFill>
      <FondoPapel suelo={H} />
      <Lienzo>
        <g transform="translate(-260 40)">
          <PresaFrontal f={f} fondo={false} />
        </g>
        {/* ladera junto al estribo con la fuga */}
        <path d={recorrido} fill="none" stroke={color} strokeWidth={8 + 40 * chorro} strokeLinecap="round"
          strokeDasharray={`${chorro * 900} 900`} />
        <path d={recorrido} fill="none" stroke={mezcla(AGUA_BRILLO, AMBAR_BRILLO, barro)} strokeWidth={6} strokeDasharray="20 40"
          strokeDashoffset={-f * 9} opacity={chorro} />
        <ellipse cx={905} cy={1330} rx={40 + 120 * chorro} ry={14 + 26 * chorro} fill={color} opacity={chorro} />
        {/* viñeta con el teléfono */}
        <g opacity={entre(f, tAvisa - 6, tAvisa)} transform={`translate(300 ${560}) scale(${0.8 + 0.2 * entre(f, tAvisa - 6, tAvisa)})`}>
          <circle r={190} fill={PAPEL} stroke={TINTA} strokeWidth={8} />
          <Telefono f={f} suena={f >= tAvisa && f < tAvisa + 30} />
        </g>
      </Lienzo>
      <Rotulo texto="Fugas" sub="agua con barro" op={entre(f, tFugas, tFugas + 8)} y={170} />
    </AbsoluteFill>
  );
};

