// Short 02 (St. Francis, 1928) · del «la declara segura» al final: inspección, rotura a las 23:57,
// la cita de Mulholland, el veredicto del jurado y la moraleja.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FUENTE_TEXTO, FUENTE_TITULO} from '../../estilo';
import {
  AGUA, AGUA_BRILLO, AMBAR, AMBAR_OSCURO, FondoPapel, H, HORMIGON, NOCHE, PAPEL, Rotulo, TINTA, TINTA_SUAVE, W, entre,
} from '../comun';
import {CorteMoraleja, Lienzo, Sello, temblorSello} from '../CortesFinal';
import {PresaFrontal} from './Presa';

const MONO = "'DejaVu Sans Mono', 'Courier 10 Pitch', monospace";

// renglón de garabatos (no es texto real)
const Garabato: React.FC<{x: number; y: number; largo: number; u: number}> = ({x, y, largo, u}) => (
  <path d={`M${x},${y} ${Array.from({length: Math.round(largo / 30)}, (_, j) => `q15,${j % 2 ? -12 : 12} 30,0`).join(' ')}`}
    fill="none" stroke={TINTA} strokeWidth={4} strokeDasharray={`${u * (largo + 40)} ${largo + 60}`} />
);

// ---------------------------------------------------------------- 6 · Mulholland la inspecciona y la declara segura
export const CortePortapapeles: React.FC<{dur: number; tNombre: number; tInspecciona: number; tSegura: number}> = ({
  dur, tNombre, tInspecciona, tSegura,
}) => {
  const f = useCurrentFrame();
  const nombre = 'W. MULHOLLAND';
  const letras = Math.floor(entre(f, tNombre - 2, tNombre + 14, 0, nombre.length + 0.99));
  return (
    <AbsoluteFill style={{transform: `translateX(${temblorSello(f, tSegura)}px)`}}>
      <FondoPapel suelo={H} />
      <div style={{position: 'absolute', left: 150, top: 300, width: 780, height: 1060, background: '#8A6440', borderRadius: 26,
        border: `6px solid ${TINTA}`, boxShadow: `14px 14px 0 ${TINTA}`, transform: `rotate(${-2 + 1.5 * entre(f, 0, dur)}deg)`}}>
        <div style={{position: 'absolute', left: 270, top: -40, width: 240, height: 90, background: '#9AA0A3', border: `6px solid ${TINTA}`,
          borderRadius: 16}} />
        <div style={{position: 'absolute', left: 50, top: 80, right: 50, bottom: 50, background: PAPEL, border: `3px solid ${TINTA}`}}>
          <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 52, color: TINTA, marginTop: 30, letterSpacing: 6}}>INSPECCIÓN</div>
          <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 34, color: TINTA_SUAVE, marginTop: 6}}>12 · III · 1928</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 46, color: TINTA, margin: '50px 0 0 50px', minHeight: 56}}>
            {nombre.slice(0, letras)}{letras < nombre.length && f % 16 < 8 && f >= tNombre - 2 ? '▌' : ''}
          </div>
          <div style={{fontFamily: FUENTE_TEXTO, fontStyle: 'italic', fontSize: 34, color: TINTA_SUAVE, margin: '4px 0 0 50px',
            opacity: entre(f, tNombre + 10, tNombre + 16)}}>ingeniero jefe</div>
          <svg width={680} height={520} style={{position: 'absolute', left: 0, top: 360}}>
            {[0, 1, 2, 3].map((k) => {
              const t = tInspecciona + k * 6;
              const v = entre(f, t, t + 5);
              return (
                <g key={k}>
                  <rect x={50} y={30 + k * 110} width={56} height={56} fill="none" stroke={TINTA} strokeWidth={5} />
                  <path d={`M60,${58 + k * 110} l16,18 l30,-40`} fill="none" stroke={AMBAR_OSCURO} strokeWidth={10} strokeLinecap="round"
                    strokeDasharray={`${v * 80} 80`} />
                  <Garabato x={140} y={62 + k * 110} largo={360 + (k % 2) * 60} u={entre(f, 4 + k * 3, 16 + k * 3)} />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      <Sello texto="SEGURA" t0={tSegura} f={f} top={1000} tam={120} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 7 · 23:57 → revienta
export const CorteRotura: React.FC<{dur: number; tRevienta: number}> = ({dur, tRevienta}) => {
  const f = useCurrentFrame();
  if (f < tRevienta) {
    const seg = Math.floor(f / 30);
    const tick = Math.min(1, (f % 30) / 3);
    const angSeg = (seg + tick) * 6 + 300;
    const acerca = 1 + 0.12 * entre(f, 0, tRevienta);
    return (
      <AbsoluteFill style={{background: NOCHE}}>
        <Lienzo>
          <g transform={`translate(540 880) scale(${acerca})`}>
            <circle r={370} fill={PAPEL} stroke={AMBAR_OSCURO} strokeWidth={22} />
            <circle r={340} fill="none" stroke={TINTA} strokeWidth={4} />
            {Array.from({length: 60}, (_, k) => (
              <line key={k} x1={0} y1={-330} x2={0} y2={k % 5 ? -312 : -282} stroke={TINTA} strokeWidth={k % 5 ? 4 : 10}
                transform={`rotate(${k * 6})`} />
            ))}
            {['XII', 'III', 'VI', 'IX'].map((r, k) => (
              <text key={r} x={Math.sin((k * Math.PI) / 2) * 225} y={-Math.cos((k * Math.PI) / 2) * 225 + 26} textAnchor="middle"
                fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={72} fill={TINTA}>{r}</text>
            ))}
            <line x1={0} y1={30} x2={0} y2={-170} stroke={TINTA} strokeWidth={22} strokeLinecap="round" transform={`rotate(${358.5})`} />
            <line x1={0} y1={40} x2={0} y2={-270} stroke={TINTA} strokeWidth={14} strokeLinecap="round" transform={`rotate(${342})`} />
            <line x1={0} y1={60} x2={0} y2={-300} stroke={AMBAR} strokeWidth={6} transform={`rotate(${angSeg})`} />
            <circle r={20} fill={AMBAR_OSCURO} />
          </g>
        </Lienzo>
        <div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 150,
          color: PAPEL, letterSpacing: 6, textShadow: `8px 8px 0 ${AMBAR_OSCURO}`, opacity: entre(f, 2, 8)}}>23:57</div>
        <div style={{position: 'absolute', top: 1310, left: 0, right: 0, textAlign: 'center', fontFamily: FUENTE_TEXTO, fontStyle: 'italic',
          fontSize: 46, color: AGUA_BRILLO, opacity: entre(f, 8, 16)}}>12 de marzo de 1928</div>
      </AbsoluteFill>
    );
  }
  const g = f - tRevienta;
  const u = entre(g, 0, Math.max(20, dur - tRevienta));
  const flash = g < 5 ? 1 - g / 5 : 0;
  const temblor = Math.sin(g * 2.7) * 26 * Math.max(0, 1 - g / 30);
  return (
    <AbsoluteFill style={{transform: `translate(${temblor}px, ${temblor * 0.5}px)`}}>
      <Lienzo>
        <g transform={`translate(540 980) scale(${1.05 + 0.15 * u}) translate(-540 -980)`}>
          <PresaFrontal f={f} noche={1} rotura={u} grieta={1} />
        </g>
      </Lienzo>
      <AbsoluteFill style={{background: '#F4F1E6', opacity: flash}} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 10 · «si hubo un error humano, el humano fui yo»
export const CorteCita: React.FC<{dur: number; tCita: number; tFin: number}> = ({dur, tCita, tFin}) => {
  const f = useCurrentFrame();
  const nombre = 'WILLIAM MULHOLLAND';
  const cita = '«Si hubo un error humano, el humano fui yo.»';
  const n1 = Math.floor(entre(f, 2, 16, 0, nombre.length + 0.99));
  const n2 = Math.floor(entre(f, tCita - 2, tFin, 0, cita.length + 0.99));
  const cursor = f % 16 < 8 ? '▌' : ' ';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: NOCHE}} />
      <div style={{position: 'absolute', left: 90, top: 300, width: 900, height: 1100, background: '#F7EFD9', border: `5px solid ${TINTA}`,
        boxShadow: `14px 14px 0 ${TINTA}`, padding: '60px 64px', boxSizing: 'border-box', transform: 'rotate(1.2deg)'}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: AMBAR_OSCURO, letterSpacing: 4, borderBottom: `3px solid ${TINTA}`,
          paddingBottom: 14}}>INVESTIGACIÓN · 1928</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 50, color: TINTA, marginTop: 50, minHeight: 64}}>
          {nombre.slice(0, n1)}{n1 < nombre.length ? cursor : ''}
        </div>
        <div style={{fontFamily: FUENTE_TEXTO, fontStyle: 'italic', fontSize: 34, color: TINTA_SUAVE, opacity: entre(f, 14, 20)}}>
          ingeniero jefe · ante el jurado
        </div>
        <div style={{fontFamily: MONO, fontSize: 64, lineHeight: 1.3, color: TINTA, marginTop: 70, minHeight: 420}}>
          {cita.slice(0, n2)}{n1 >= nombre.length && n2 < cita.length ? cursor : ''}
        </div>
        <div style={{fontFamily: FUENTE_TEXTO, fontStyle: 'italic', fontSize: 32, color: TINTA_SUAVE, opacity: entre(f, tFin + 2, tFin + 10)}}>
          “If there was an error in human judgment, I was the human.”
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 11 · el jurado: una gran presa no puede depender de un solo hombre
export const CorteBalanza: React.FC<{dur: number; tConcluyo: number; tSolo: number}> = ({dur, tConcluyo, tSolo}) => {
  const f = useCurrentFrame();
  const caida = entre(f, tSolo - 4, tSolo + 8);
  const rebote = f > tSolo + 8 ? Math.sin((f - tSolo - 8) / 2.5) * 3 * Math.exp(-(f - tSolo - 8) / 12) : 0;
  const ang = -2 * Math.sin(f / 9) * (1 - caida) - 20 * caida + rebote;
  const P = [540, 760];
  const extremo = (lado: number) => {
    const a = (ang * Math.PI) / 180;
    return [P[0] + lado * 300 * Math.cos(a), P[1] + lado * 300 * Math.sin(a)];
  };
  const [xi, yi] = extremo(-1), [xd, yd] = extremo(1);
  const BAJA = 250;
  return (
    <AbsoluteFill style={{transform: `translateX(${temblorSello(f, tSolo + 4)}px)`}}>
      <FondoPapel suelo={1300} />
      <Lienzo>
        <path d="M440,1300 L540,1230 L640,1300 Z" fill={TINTA} />
        <rect x={528} y={P[1]} width={24} height={470} fill={TINTA} />
        <line x1={xi} y1={yi} x2={xd} y2={yd} stroke={TINTA} strokeWidth={18} strokeLinecap="round" />
        <circle cx={P[0]} cy={P[1]} r={22} fill={AMBAR} stroke={TINTA} strokeWidth={6} />
        {[[xi, yi, 'presa'], [xd, yd, 'hombre']].map(([x, y, q]) => (
          <g key={q as string} transform={`translate(${x} ${y})`}>
            <line x1={0} y1={0} x2={-120} y2={BAJA} stroke={TINTA} strokeWidth={4} />
            <line x1={0} y1={0} x2={120} y2={BAJA} stroke={TINTA} strokeWidth={4} />
            <path d={`M-150,${BAJA} Q0,${BAJA + 70} 150,${BAJA} Z`} fill={PAPEL} stroke={TINTA} strokeWidth={6} />
            {q === 'presa' ? (
              <g transform={`translate(0 ${BAJA - 4})`}>
                <path d="M-120,0 L-90,-150 L90,-150 L120,0 Z" fill={HORMIGON} stroke={TINTA} strokeWidth={5} />
                {[1, 2, 3].map((k) => <line key={k} x1={-120 + k * 7.5} y1={-k * 37} x2={120 - k * 7.5} y2={-k * 37} stroke={TINTA} strokeWidth={2} />)}
                <path d="M-90,-150 L90,-150 L96,-170 L-96,-170 Z" fill={AGUA} stroke={TINTA} strokeWidth={4} />
              </g>
            ) : (
              <g transform={`translate(0 ${BAJA - 6})`}>
                <circle cx={0} cy={-104} r={18} fill={TINTA} />
                <path d="M-20,-84 L20,-84 L18,-38 L10,0 L-10,0 L-18,-38 Z" fill={TINTA} />
              </g>
            )}
          </g>
        ))}
      </Lienzo>
      <Rotulo texto="El jurado" sub="investigación de 1928" op={entre(f, 0, 8)} y={170} />
      <Sello texto="VEREDICTO" t0={tConcluyo} f={f} top={420} tam={84} giro={-6} />
      <div style={{position: 'absolute', top: 600, left: 0, right: 0, display: 'flex', justifyContent: 'space-around', fontFamily: FUENTE_TEXTO,
        fontWeight: 700, fontSize: 44, color: TINTA, letterSpacing: 3, opacity: entre(f, tSolo - 6, tSolo + 2)}}>
        <span>UNA GRAN PRESA</span><span>UN HOMBRE</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 13 · «Más de cuatrocientas vidas. Por fiarse de un solo hombre.»
export const MoralejaPresa: React.FC<{dur: number; tSello: number}> = ({dur, tSello}) => (
  <CorteMoraleja dur={dur} tProbar={tSello} cifra="400+" etiqueta="VIDAS" sello="UN SOLO HOMBRE" tamSello={84}
    objeto={(f) => (
      <g transform="translate(540 1185) scale(0.6) translate(-540 -1250)">
        <PresaFrontal f={f} fondo={false} grieta={1} />
      </g>
    )} />
);

