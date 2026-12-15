// Gancho de 3 segundos del Short 01: una ola de melaza se alza sobre los tejados de Boston,
// sello «BOSTON · 1919», el «21» entra de golpe con la palabra y, en «Y no era de agua», la ola
// barre la pantalla: «AGUA» tachada → «MELAZA».
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FUENTE_TEXTO, FUENTE_TITULO} from '../estilo';
import {AMBAR, AMBAR_BRILLO, AMBAR_OSCURO, FondoPapel, H, PAPEL, TINTA, TINTA_SUAVE, W, entre} from './comun';

const SUELO = 1240;

// silueta de la ola: base ancha, cresta que se enrosca hacia la izquierda (coordenadas locales)
const OLA = 'M620,0 L620,-220 C620,-610 330,-780 20,-735 C-240,-700 -390,-560 -345,-430 C-305,-330 -175,-350 -200,-455 '
  + 'C-70,-320 -230,-110 -640,0 Z';

const Tejados: React.FC = () => {
  const casas = [[0, 210], [120, 280], [230, 190], [330, 320], [450, 240], [560, 300], [670, 200], [770, 270], [880, 230], [980, 310]];
  return (
    <g>
      {casas.map(([x, h], k) => (
        <g key={k}>
          <path d={`M${x},${SUELO} L${x},${SUELO - h} L${x + 55},${SUELO - h - 46} L${x + 110},${SUELO - h} L${x + 110},${SUELO} Z`}
            fill={TINTA} />
          {Array.from({length: Math.floor(h / 70)}, (_, j) => (
            <g key={j}>
              <rect x={x + 22} y={SUELO - h + 30 + j * 70} width={22} height={30} fill={PAPEL} opacity={0.55} />
              <rect x={x + 66} y={SUELO - h + 30 + j * 70} width={22} height={30} fill={PAPEL} opacity={0.55} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
};

const Golpe: React.FC<{f: number; t0: number; children: React.ReactNode; top: number}> = ({f, t0, children, top}) => {
  if (f < t0) return null;
  const u = Math.min(1, (f - t0) / 5);
  const s = 2.8 - 1.8 * u * u;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center',
      transform: `scale(${s})`, opacity: Math.min(1, u * 2.5)}}>{children}</div>
  );
};

export const GanchoOla: React.FC<{dur: number; t21: number}> = ({dur, t21}) => {
  const f = useCurrentFrame();
  const crece = entre(f, 0, dur + 10);
  const s = 0.8 + 0.35 * crece; // grande desde el fotograma 0: el gancho no puede arrancar vacío
  const x = 760 - 220 * crece;
  const temblor = (f < 10 ? (10 - f) * 1.6 : 0) + (f >= t21 && f < t21 + 12 ? (t21 + 12 - f) * 2 : 0) + 2 * crece;
  return (
    <AbsoluteFill style={{transform: `translate(${Math.sin(f * 2.1) * temblor}px, ${Math.cos(f * 1.7) * temblor * 0.6}px)`}}>
      <FondoPapel suelo={SUELO} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="rayado-ola" width="14" height="14" patternUnits="userSpaceOnUse">
            <line x1="0" y1="12" x2="14" y2="12" stroke={AMBAR_OSCURO} strokeWidth="3" opacity="0.45" />
          </pattern>
          <clipPath id="recorte-ola"><path d={OLA} /></clipPath>
        </defs>
        <g transform={`translate(${x} ${SUELO + 20}) scale(${s})`}>
          <path d={OLA} fill={AMBAR} stroke={AMBAR_OSCURO} strokeWidth={10} />
          <g clipPath="url(#recorte-ola)">
            <rect x={-700} y={-800} width={1400} height={820} fill="url(#rayado-ola)" />
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M${-420 + k * 160},-40 C${-300 + k * 160},${-260 - k * 90} ${-60 + k * 140},${-420 - k * 60} ${120 + k * 120},${-500 - k * 40}`}
                fill="none" stroke={AMBAR_BRILLO} strokeWidth={9} opacity={0.75} strokeDasharray={`${200 + 300 * crece} 900`} />
            ))}
          </g>
          {/* espuma espesa en la cresta */}
          {Array.from({length: 9}, (_, k) => (
            <circle key={k} cx={-180 + k * 38 + 8 * Math.sin(f / 3 + k)} cy={-700 + Math.abs(k - 4) * 14 + 6 * Math.cos(f / 4 + k)}
              r={16 + (k % 3) * 6} fill={AMBAR_BRILLO} stroke={AMBAR_OSCURO} strokeWidth={4} />
          ))}
        </g>
        <Tejados />
        <line x1={0} y1={SUELO} x2={W} y2={SUELO} stroke={TINTA} strokeWidth={6} />
      </svg>
      {/* sello de lugar y fecha */}
      <Golpe f={f} t0={2} top={150}>
        <div style={{background: PAPEL, border: `6px solid ${TINTA}`, boxShadow: `10px 10px 0 ${TINTA}`, padding: '14px 40px',
          fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 70, letterSpacing: 6, color: TINTA}}>BOSTON · 1919</div>
      </Golpe>
      {/* la cifra */}
      <Golpe f={f} t0={t21} top={330}>
        <div style={{fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 330, lineHeight: 0.9, color: PAPEL,
          WebkitTextStroke: `14px ${TINTA}`, paintOrder: 'stroke fill', textShadow: `14px 14px 0 ${AMBAR_OSCURO}`}}>21</div>
        <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 64, color: TINTA, background: PAPEL,
          padding: '2px 22px', border: `4px solid ${TINTA}`, marginTop: 10, letterSpacing: 4}}>MUERTOS</div>
      </Golpe>
    </AbsoluteFill>
  );
};

// «Y no era de agua.» → barrido de melaza + AGUA tachada → MELAZA
export const Revelacion: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const barrido = entre(f, 0, 8);
  const cresta = Array.from({length: 25}, (_, k) => {
    const y = (k / 24) * H;
    return `L${W + 200 - barrido * (W + 500) + 90 * Math.sin(k * 0.9 + f / 3)},${y}`;
  }).join(' ');
  const tAgua = 9, tTacha = Math.round(dur * 0.42), tMelaza = Math.round(dur * 0.6);
  const tacha = entre(f, tTacha, tTacha + 5);
  const gotas = entre(f, tMelaza + 4, dur + 6);
  const temblor = f >= tMelaza && f < tMelaza + 8 ? Math.sin(f * 3) * 10 : 0;
  return (
    <AbsoluteFill style={{transform: `translateX(${temblor}px)`}}>
      <FondoPapel suelo={H} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={`M${W + 10},0 ${cresta} L${W + 10},${H} Z`} fill={AMBAR} stroke={AMBAR_OSCURO} strokeWidth={14} />
        <rect width={W} height={H} fill="url(#rayado-revela)" opacity={barrido} />
        <defs>
          <pattern id="rayado-revela" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
            <line x1="0" y1="14" x2="16" y2="14" stroke={AMBAR_OSCURO} strokeWidth="3" opacity="0.35" />
          </pattern>
        </defs>
      </svg>
      {f >= tAgua && f < tMelaza && (
        <div style={{position: 'absolute', top: 640, left: 0, right: 0, textAlign: 'center', fontFamily: FUENTE_TITULO, fontWeight: 900,
          fontSize: 230, color: '#BFD8E6', WebkitTextStroke: `10px ${TINTA}`, paintOrder: 'stroke fill', opacity: entre(f, tAgua, tAgua + 4)}}>
          AGUA
          <svg width={W} height={260} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={190} y1={200} x2={190 + 700 * tacha} y2={200 - 150 * tacha} stroke={AMBAR_OSCURO} strokeWidth={30} strokeLinecap="round" />
          </svg>
        </div>
      )}
      {f >= tMelaza && (
        <div style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center',
          transform: `scale(${2.2 - 1.2 * Math.min(1, ((f - tMelaza) / 5) ** 2)})`}}>
          <div style={{position: 'relative', fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 200, color: PAPEL,
            WebkitTextStroke: `10px ${TINTA}`, paintOrder: 'stroke fill', letterSpacing: 4}}>
            MELAZA
            <svg width={900} height={300} style={{position: 'absolute', left: -60, top: 190}}>
              {[90, 230, 330, 470, 600, 720].map((x, k) => (
                <path key={k} d={`M${x - 14},0 Q${x - 16},${gotas * (60 + k * 23) * 0.6} ${x - 6},${gotas * (60 + k * 23)} L${x + 6},${gotas * (60 + k * 23)}
                  Q${x + 16},${gotas * (60 + k * 23) * 0.6} ${x + 14},0 Z`} fill={PAPEL} stroke={TINTA} strokeWidth={5} />
              ))}
            </svg>
          </div>
        </div>
      )}
      <div style={{position: 'absolute', top: 1000, left: 0, right: 0, textAlign: 'center', fontFamily: FUENTE_TEXTO, fontSize: 44,
        fontStyle: 'italic', color: PAPEL, opacity: entre(f, tMelaza + 6, tMelaza + 12) * 0.9, textShadow: `3px 3px 0 ${TINTA_SUAVE}`}}>
        casi nueve millones de litros
      </div>
    </AbsoluteFill>
  );
};
