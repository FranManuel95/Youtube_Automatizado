// Escenas «de corte» del Short 01: el tanque visto de lado (infografía, construcción, fugas,
// remaches) y el calendario. Todo en SVG, estilo grabado sepia con la melaza como único color.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FUENTE_TEXTO, FUENTE_TITULO} from '../estilo';
import {
  ACERO, AMBAR, AMBAR_BRILLO, AMBAR_OSCURO, FondoPapel, H, PAPEL, PINTURA, Rotulo, TINTA, TINTA_SUAVE, W, entre,
} from './comun';

// ---------------------------------------------------------------- geometría del tanque (vista lateral)
// Proporción real aproximada: más ancho que alto (≈15 m de alto).
const SUELO = 1180;
const X0 = 130, X1 = 950, TW = X1 - X0;
const TH = 455, TOP = SUELO - TH;
const FILAS = 5, FH = TH / FILAS;
const yFila = (r: number) => SUELO - (r + 1) * FH; // borde superior de la fila r (0 = abajo)

const remachesFila = (r: number) => {
  const pts: [number, number][] = [];
  for (let x = X0 + 14; x < X1 - 8; x += 27) pts.push([x, yFila(r) + 6]);
  return pts;
};
const costuras = (r: number) => {
  const xs: number[] = [];
  for (let x = X0 + (r % 2 ? 82 : 164); x < X1 - 20; x += 164) xs.push(x);
  return xs;
};
export const FUENTES_GOTEO: [number, number][] = [[262, yFila(2) + 8], [478, yFila(1) + 8], [694, yFila(3) + 8], [858, yFila(1) + 8]];

type PropsTanque = {
  f: number; filas?: number; techo?: number; nivel?: number; rayosX?: boolean;
  goteo?: number; pintura?: number; grieta?: number; huecos?: Set<number>;
};

export const TanqueLateral: React.FC<PropsTanque> = ({
  f, filas = FILAS, techo = 1, nivel = 0, rayosX = false, goteo = 0, pintura = 0, grieta = 0, huecos,
}) => {
  const completas = Math.floor(filas);
  const parcial = filas - completas;
  const sombreado = Array.from({length: 34}, (_, i) => X0 + TW * (0.5 - 0.5 * Math.cos((Math.PI * i) / 33)));
  const fila = (r: number, desplaza: number, op: number) => (
    <g key={r} transform={`translate(${desplaza} 0)`} opacity={op}>
      <rect x={X0} y={yFila(r)} width={TW} height={FH} fill={ACERO} fillOpacity={rayosX ? 0.35 : 1} stroke={TINTA} strokeWidth={4} />
      {costuras(r).map((x) => <line key={x} x1={x} y1={yFila(r)} x2={x} y2={yFila(r) + FH} stroke={TINTA} strokeWidth={3} />)}
    </g>
  );
  const bordePintura = X0 + pintura * TW;
  return (
    <g>
      {/* sombra en el suelo */}
      <ellipse cx={(X0 + X1) / 2 + 30} cy={SUELO + 8} rx={TW * 0.55} ry={22} fill={TINTA} opacity={0.18} />
      {/* contenido visto «con rayos X» */}
      {rayosX && nivel > 0 && (
        <g>
          <rect x={X0 + 4} y={SUELO - nivel * TH} width={TW - 8} height={nivel * TH} fill={AMBAR} opacity={0.9} />
          <path d={`M${X0 + 4},${SUELO - nivel * TH} ${Array.from({length: 21}, (_, k) =>
            `L${X0 + 4 + (k * (TW - 8)) / 20},${SUELO - nivel * TH + 5 * Math.sin(k * 0.9 + f / 5)}`).join(' ')}`}
          fill="none" stroke={AMBAR_BRILLO} strokeWidth={5} />
        </g>
      )}
      {/* filas de chapa */}
      {Array.from({length: completas}, (_, r) => fila(r, 0, 1))}
      {parcial > 0 && completas < FILAS && fila(completas, (completas % 2 ? 1 : -1) * 700 * (1 - parcial) ** 2, Math.min(1, parcial * 3))}
      {/* sombreado cilíndrico */}
      {completas > 0 && sombreado.map((x, i) => (
        <line key={i} x1={x} y1={SUELO - completas * FH} x2={x} y2={SUELO} stroke={TINTA_SUAVE} strokeWidth={2} opacity={rayosX ? 0.15 : 0.35} />
      ))}
      {/* fugas: chorretones ámbar que bajan desde las costuras */}
      {goteo > 0 && FUENTES_GOTEO.map(([x, y], k) => {
        const largo = goteo * (SUELO - y) * (0.6 + 0.4 * ((k * 37) % 10) / 10);
        const cae = (f * 7 + k * 53) % Math.max(1, SUELO - y);
        return (
          <g key={k}>
            <path d={`M${x - 6},${y} Q${x - 9},${y + largo * 0.5} ${x - 4},${y + largo} L${x + 4},${y + largo} Q${x + 9},${y + largo * 0.5} ${x + 6},${y} Z`}
              fill={AMBAR} stroke={AMBAR_OSCURO} strokeWidth={2} />
            {goteo > 0.4 && <ellipse cx={x} cy={y + cae} rx={6} ry={9} fill={AMBAR} stroke={AMBAR_OSCURO} strokeWidth={2} />}
            <ellipse cx={x} cy={SUELO + 4} rx={10 + goteo * 46} ry={4 + goteo * 9} fill={AMBAR} opacity={0.85} />
          </g>
        );
      })}
      {/* pintura marrón que tapa las fugas */}
      {pintura > 0 && (
        <g>
          <rect x={X0} y={TOP} width={bordePintura - X0} height={TH} fill={PINTURA} opacity={0.96} />
          {sombreado.filter((x) => x < bordePintura).map((x, i) => (
            <line key={i} x1={x} y1={TOP} x2={x} y2={SUELO} stroke={AMBAR_OSCURO} strokeWidth={2} opacity={0.45} />
          ))}
        </g>
      )}
      {/* costuras horizontales y remaches (relieve visible incluso pintado) */}
      {Array.from({length: Math.min(FILAS, completas)}, (_, r) => (
        <g key={r}>
          {remachesFila(r).map(([x, y], k) => {
            const hueco = huecos?.has(r * 100 + k);
            return <circle key={k} cx={x} cy={y} r={hueco ? 6 : 5} fill={hueco ? '#140A04' : TINTA} opacity={hueco ? 1 : 0.85} />;
          })}
        </g>
      ))}
      {/* techo cónico */}
      <path d={`M${X0 - 6},${TOP} L${(X0 + X1) / 2},${TOP - 46} L${X1 + 6},${TOP} Z`} fill={pintura >= 1 ? PINTURA : ACERO}
        stroke={TINTA} strokeWidth={4} opacity={techo} />
      {/* grieta */}
      {grieta > 0 && (
        <path d={`M700,${SUELO} L688,${SUELO - 60} L716,${SUELO - 120} L694,${SUELO - 190} L722,${SUELO - 260} L700,${SUELO - 330}`}
          fill="none" stroke="#140A04" strokeWidth={9} strokeDasharray={`${grieta * 420} 420`} />
      )}
      {/* rodillo de pintura */}
      {pintura > 0 && pintura < 1 && (
        <g transform={`translate(${bordePintura} 0)`}>
          <rect x={-16} y={TOP - 10} width={32} height={TH + 20} rx={14} fill={PINTURA} stroke={TINTA} strokeWidth={4} />
          <line x1={16} y1={(TOP + SUELO) / 2} x2={70} y2={(TOP + SUELO) / 2 + 40} stroke={TINTA} strokeWidth={8} />
          <line x1={70} y1={(TOP + SUELO) / 2 + 40} x2={70} y2={SUELO + 160} stroke={TINTA} strokeWidth={10} />
        </g>
      )}
    </g>
  );
};

const Lienzo: React.FC<{children: React.ReactNode; transform?: string}> = ({children, transform}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
    <g transform={transform}>{children}</g>
  </svg>
);

// ---------------------------------------------------------------- 1 · infografía: tamaño y contenido
export const CorteInfo: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const nivel = entre(f, 6, dur * 0.8, 0, 0.92);
  const litros = Math.round(((nivel / 0.92) * 8_700_000) / 10_000) * 10_000;
  return (
    <AbsoluteFill>
      <FondoPapel suelo={SUELO} />
      <Lienzo>
        <TanqueLateral f={f} rayosX nivel={nivel} />
        {/* cota de altura */}
        <g opacity={entre(f, 4, 14)}>
          <line x1={995} y1={SUELO} x2={995} y2={TOP} stroke={TINTA} strokeWidth={4} />
          <path d={`M985,${TOP + 18} L995,${TOP} L1005,${TOP + 18} M985,${SUELO - 18} L995,${SUELO} L1005,${SUELO - 18}`} fill="none" stroke={TINTA} strokeWidth={4} />
          <text x={1012} y={(TOP + SUELO) / 2} fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={44} fill={TINTA}
            transform={`rotate(90 1012 ${(TOP + SUELO) / 2})`} textAnchor="middle">15 m</text>
        </g>
        {/* persona para escala (~1,7 m) */}
        <g opacity={entre(f, 10, 20)} transform={`translate(105 ${SUELO})`}>
          <circle cx={0} cy={-46} r={7} fill={TINTA} />
          <path d="M-7,-38 L7,-38 L6,-16 L3,0 L-3,0 L-6,-16 Z" fill={TINTA} />
          <text x={0} y={34} fontFamily={FUENTE_TEXTO} fontSize={26} fill={TINTA} textAnchor="middle" fontStyle="italic">una persona</text>
        </g>
      </Lienzo>
      <Rotulo texto="El tanque" sub="North End · junto al puerto" op={entre(f, 0, 8)} y={190} />
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center', fontFamily: FUENTE_TITULO,
        fontWeight: 900, fontSize: 104, color: AMBAR, WebkitTextStroke: `4px ${TINTA}`, paintOrder: 'stroke fill',
        opacity: entre(f, 4, 12)}}>
        {litros.toLocaleString('es-ES')}
        <div style={{fontFamily: FUENTE_TEXTO, fontSize: 44, color: TINTA, WebkitTextStroke: '0px', fontWeight: 700}}>litros de melaza</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2 · construcción deprisa (1915)
export const CorteConstruccion: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const filas = entre(f, 2, dur * 0.55, 0, FILAS);
  const techo = entre(f, dur * 0.52, dur * 0.6);
  const tSello = Math.round(dur * 0.66);
  const s = f < tSello ? 0 : interpolate01(f - tSello, 6);
  const escala = 2.6 - 1.6 * s;
  const temblor = f >= tSello + 6 && f < tSello + 14 ? Math.sin(f * 3) * 8 : 0;
  return (
    <AbsoluteFill style={{transform: `translateX(${temblor}px)`}}>
      <FondoPapel suelo={SUELO} />
      <Lienzo><TanqueLateral f={f} filas={filas} techo={techo} /></Lienzo>
      <Rotulo texto="1915" sub="construido deprisa" op={entre(f, 0, 8)} y={190} grande />
      {f >= tSello && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center',
          opacity: Math.min(1, s * 2)}}>
          <div style={{transform: `rotate(-11deg) scale(${escala})`, border: `10px solid ${AMBAR_OSCURO}`, padding: '10px 36px',
            fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 104, color: AMBAR_OSCURO, letterSpacing: 6,
            background: 'rgba(243,230,200,0.55)'}}>SIN PROBAR</div>
        </div>
      )}
    </AbsoluteFill>
  );
};
const interpolate01 = (x: number, n: number) => Math.min(1, Math.max(0, x / n)) ** 2;

// ---------------------------------------------------------------- 3 · fugas y pintura marrón
export const CorteGoteo: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const goteo = entre(f, 0, dur * 0.45);
  const pintura = entre(f, dur * 0.5, dur * 0.88);
  return (
    <AbsoluteFill>
      <FondoPapel suelo={SUELO} />
      <Lienzo><TanqueLateral f={f} goteo={goteo} pintura={pintura} /></Lienzo>
      <Rotulo texto="Goteaba" sub="melaza por las costuras" op={entre(f, 0, 8) * entre(f, dur * 0.5, dur * 0.56, 1, 0)} y={190} />
      <Rotulo texto="Pintado de marrón" sub="para que no se notara" op={entre(f, dur * 0.56, dur * 0.64)} y={190} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 4 · calendario: 15 de enero de 1919
export const CorteCalendario: React.FC<{
  dur: number; mes?: string; dia?: number; anio?: number; rotulo?: string; sub?: string; termometro?: boolean;
}> = ({dur, mes = 'ENERO', dia = 15, anio = 1919, rotulo = '15 · enero · 1919', sub = 'mediodía templado', termometro = true}) => {
  const f = useCurrentFrame();
  const pasos = dia, tFlip = 1.7;
  const n = Math.min(pasos, 1 + Math.floor(f / tFlip));
  const fase = n < pasos ? (f % tFlip) / tFlip : 1;
  const sol = entre(f, 0, dur * 0.8);
  const mercurio = entre(f, 8, dur * 0.75, 0.25, 0.62);
  return (
    <AbsoluteFill>
      <FondoPapel suelo={H} />
      <Lienzo>
        {/* sol */}
        <g transform={`translate(860 ${560 - sol * 200}) rotate(${f * 1.5})`} opacity={0.4 + 0.6 * sol}>
          {Array.from({length: 12}, (_, k) => (
            <line key={k} x1={0} y1={-78} x2={0} y2={-118} stroke={AMBAR} strokeWidth={8} transform={`rotate(${k * 30})`} />
          ))}
          <circle r={62} fill={AMBAR_BRILLO} stroke={TINTA} strokeWidth={5} />
        </g>
        {/* termómetro */}
        <g transform="translate(150 640)" opacity={termometro ? 1 : 0}>
          <rect x={-22} y={0} width={44} height={460} rx={22} fill={PAPEL} stroke={TINTA} strokeWidth={5} />
          <circle cx={0} cy={490} r={42} fill={AMBAR} stroke={TINTA} strokeWidth={5} />
          <rect x={-11} y={460 - mercurio * 440} width={22} height={mercurio * 440 + 30} fill={AMBAR} />
          {Array.from({length: 9}, (_, k) => <line key={k} x1={22} y1={40 + k * 48} x2={44} y2={40 + k * 48} stroke={TINTA} strokeWidth={3} />)}
        </g>
      </Lienzo>
      {/* bloque de calendario */}
      <div style={{position: 'absolute', left: 300, top: 650, width: 480, height: 560, background: PAPEL,
        border: `6px solid ${TINTA}`, boxShadow: `14px 14px 0 ${TINTA}`, perspective: 1200}}>
        <div style={{height: 120, background: TINTA, color: PAPEL, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 66,
          letterSpacing: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{mes}</div>
        <div style={{position: 'absolute', top: 120, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 250, color: n === pasos ? AMBAR : TINTA, lineHeight: 1}}>{n}</div>
          <div style={{fontFamily: FUENTE_TEXTO, fontSize: 64, color: TINTA, letterSpacing: 6}}>{anio}</div>
        </div>
        {n < pasos && (
          <div style={{position: 'absolute', top: 120, left: 0, right: 0, bottom: 0, background: PAPEL, transformOrigin: 'top',
            transform: `rotateX(${fase * 100}deg)`, opacity: 1 - fase, borderBottom: `3px solid ${TINTA}`, display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 250, color: TINTA}}>
            {Math.max(1, n - 1)}
          </div>
        )}
      </div>
      <Rotulo texto={rotulo} sub={sub} op={entre(f, dur * 0.25, dur * 0.35)} y={190} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5 · los remaches saltan
const FILA_ROTA = 1;
const remachesRotos = remachesFila(FILA_ROTA).map((p, k) => ({p, k})).filter(({p}) => p[0] > 560 && p[0] < 860);
const orden = [5, 2, 8, 0, 6, 3, 9, 1, 7, 4];

export const CorteRemaches: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const P = [710, yFila(FILA_ROTA)];
  const z = 1.15 + 0.75 * entre(f, 0, 26);
  const t0 = 26; // primer remache (coincide con «remaches»)
  const huecos = new Set<number>();
  const vuelos: React.ReactNode[] = [];
  remachesRotos.forEach(({p, k}, i) => {
    const ti = t0 + (orden[i % orden.length] ?? i) * 4;
    if (f >= ti) huecos.add(FILA_ROTA * 100 + k);
    const u = (f - ti) / 12;
    if (u >= 0 && u <= 1) {
      const ang = ((k * 73) % 360) * (Math.PI / 180);
      vuelos.push(
        <g key={k}>
          {u < 0.3 && <circle cx={p[0]} cy={p[1]} r={30 * (1 - u)} fill="#FFF3D6" opacity={1 - u * 3} />}
          <circle cx={p[0] + Math.cos(ang) * 260 * u} cy={p[1] + Math.sin(ang) * 260 * u - 120 * u} r={6 + 60 * u * u}
            fill={TINTA} opacity={1 - u} />
        </g>,
      );
    }
  });
  const tGrieta = t0 + 44;
  const grieta = entre(f, tGrieta, tGrieta + 10);
  const chorro = entre(f, tGrieta + 6, dur);
  const temblor = f >= t0 ? Math.sin(f * 2.3) * (6 + 22 * entre(f, t0, dur)) : 0;
  const flash = entre(f, dur - 6, dur);
  return (
    <AbsoluteFill style={{transform: `translate(${temblor}px, ${temblor * 0.6}px)`}}>
      <FondoPapel suelo={SUELO} />
      <Lienzo transform={`translate(${W / 2} ${H * 0.48}) scale(${z}) translate(${-P[0]} ${-P[1]})`}>
        <TanqueLateral f={f} pintura={1} grieta={grieta} huecos={huecos} />
        {remachesRotos.filter(({k}) => huecos.has(FILA_ROTA * 100 + k)).map(({p, k}) => (
          <path key={k} d={`M${p[0]},${p[1]} q${(k % 2 ? 1 : -1) * 40 * chorro},${60 * chorro} ${(k % 2 ? 1 : -1) * 30 * chorro},${190 * chorro}`}
            stroke={AMBAR} strokeWidth={10 * chorro + 1} fill="none" opacity={chorro > 0 ? 1 : 0} strokeLinecap="round" />
        ))}
        {grieta > 0.6 && (
          <path d={`M700,${SUELO} L688,${SUELO - 60} L716,${SUELO - 120} L694,${SUELO - 190}`} stroke={AMBAR_BRILLO}
            strokeWidth={22 * chorro} fill="none" opacity={0.9} />
        )}
        {vuelos}
      </Lienzo>
      <AbsoluteFill style={{background: AMBAR_BRILLO, opacity: flash}} />
    </AbsoluteFill>
  );
};
