import React from 'react';
import {C} from './estilo';

export type Pose = 'reposo' | 'saludo' | 'explica' | 'asombro' | 'triste';

type Props = {
  frame: number; // fotograma global (parpadeo, balanceo)
  boca: number; // 0..1 apertura según la voz
  pose?: Pose;
  mirada?: number; // -1 izquierda .. 1 derecha
};

// Tinto: un tintero con patas que narra el archivo. Dibujado en un viewBox 200x280.
export const Tinto: React.FC<Props> = ({frame, boca, pose = 'reposo', mirada = 0}) => {
  const bote = Math.sin(frame / 11) * 3;
  const estira = 1 + Math.sin(frame / 11) * 0.012 + boca * 0.015;
  // parpadeo cada ~3.7 s, 4 fotogramas
  const ciclo = frame % 111;
  const parpado = ciclo < 4 ? [0.15, 0.05, 0.1, 0.6][ciclo] : 1;
  const asombro = pose === 'asombro' ? 1.18 : 1;
  const ojoRy = 17 * parpado * asombro;
  const px = mirada * 5;
  const cejaY = pose === 'asombro' ? -10 : pose === 'triste' ? 4 : 0;
  const cejaGiro = pose === 'triste' ? -12 : pose === 'explica' ? 6 : 0;
  const abre = Math.max(0, Math.min(1, boca));
  const saluda = Math.sin(frame / 5) * 18;

  const brazoIzq =
    pose === 'saludo'
      ? `M40 170 Q10 130 ${18 + saluda * 0.3} ${88 + saluda * 0.2}`
      : pose === 'explica'
        ? 'M40 170 Q8 150 14 118'
        : pose === 'asombro'
          ? 'M40 165 Q6 140 12 100'
          : 'M40 175 Q18 200 22 222';
  const manoIzq =
    pose === 'saludo'
      ? {x: 18 + saluda * 0.3, y: 86 + saluda * 0.2}
      : pose === 'explica'
        ? {x: 14, y: 114}
        : pose === 'asombro'
          ? {x: 12, y: 96}
          : {x: 22, y: 226};
  const brazoDer = pose === 'asombro' ? 'M160 165 Q194 140 188 100' : pose === 'triste' ? 'M160 178 Q178 205 172 226' : 'M160 175 Q184 200 178 222';
  const manoDer = pose === 'asombro' ? {x: 188, y: 96} : pose === 'triste' ? {x: 172, y: 230} : {x: 178, y: 226};

  return (
    <svg viewBox="-20 -40 240 330" width="100%" height="100%" style={{overflow: 'visible'}}>
      <ellipse cx="100" cy="272" rx="70" ry="10" fill={C.tinta} opacity={0.18} />
      <g transform={`translate(0 ${bote}) translate(100 270) scale(${1 / estira} ${estira}) translate(-100 -270)`}>
        {/* patas */}
        <ellipse cx="72" cy="262" rx="20" ry="9" fill={C.tintoOscuro} />
        <ellipse cx="128" cy="262" rx="20" ry="9" fill={C.tintoOscuro} />
        {/* brazos */}
        <path d={brazoIzq} stroke={C.tintoOscuro} strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={manoIzq.x} cy={manoIzq.y} r={10} fill={C.blanco} stroke={C.tintoOscuro} strokeWidth={4} />
        <path d={brazoDer} stroke={C.tintoOscuro} strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={manoDer.x} cy={manoDer.y} r={10} fill={C.blanco} stroke={C.tintoOscuro} strokeWidth={4} />
        {/* pluma */}
        <g transform={`rotate(${-18 + Math.sin(frame / 17) * 4} 100 48)`}>
          <path d="M100 52 C 92 10, 112 -18, 134 -34 C 128 -4, 120 24, 104 52 Z" fill={C.rojo} stroke={C.tinta} strokeWidth={4} strokeLinejoin="round" />
          <path d="M102 50 C 110 18, 120 -6, 132 -30" stroke={C.tinta} strokeWidth={2.5} fill="none" />
        </g>
        {/* cuerpo */}
        <rect x="62" y="44" width="76" height="18" rx="8" fill={C.tintoOscuro} />
        <rect x="70" y="56" width="60" height="40" rx="10" fill={C.tinto} stroke={C.tintoOscuro} strokeWidth={5} />
        <rect x="34" y="88" width="132" height="168" rx="46" fill={C.tinto} stroke={C.tintoOscuro} strokeWidth={6} />
        <path d="M54 120 Q48 170 62 222" stroke={C.blanco} strokeWidth={9} strokeLinecap="round" opacity={0.28} fill="none" />
        {/* etiqueta */}
        <rect x="62" y="200" width="76" height="34" rx="8" fill={C.papel} stroke={C.tintoOscuro} strokeWidth={4} />
        <path d="M100 207 C 92 218, 92 226, 100 228 C 108 226, 108 218, 100 207 Z" fill={C.tinto} />
        {/* ojos */}
        <ellipse cx="78" cy="132" rx="16" ry={ojoRy} fill={C.blanco} stroke={C.tintoOscuro} strokeWidth={4} />
        <ellipse cx="122" cy="132" rx="16" ry={ojoRy} fill={C.blanco} stroke={C.tintoOscuro} strokeWidth={4} />
        {parpado > 0.5 && (
          <>
            <circle cx={80 + px} cy="135" r="7" fill={C.tinta} />
            <circle cx={124 + px} cy="135" r="7" fill={C.tinta} />
            <circle cx={82 + px} cy="132" r="2.2" fill={C.blanco} />
            <circle cx={126 + px} cy="132" r="2.2" fill={C.blanco} />
          </>
        )}
        {/* cejas */}
        <path d="M62 108 Q78 100 92 106" stroke={C.tintoOscuro} strokeWidth={6} strokeLinecap="round" fill="none" transform={`translate(0 ${cejaY}) rotate(${cejaGiro} 78 106)`} />
        <path d="M108 106 Q122 100 138 108" stroke={C.tintoOscuro} strokeWidth={6} strokeLinecap="round" fill="none" transform={`translate(0 ${cejaY}) rotate(${-cejaGiro} 122 106)`} />
        {/* boca */}
        {abre < 0.06 ? (
          <path d={pose === 'triste' ? 'M86 172 Q100 164 114 172' : 'M86 166 Q100 176 114 166'} stroke={C.tintoOscuro} strokeWidth={5} strokeLinecap="round" fill="none" />
        ) : (
          <g>
            <ellipse cx="100" cy={168 + abre * 3} rx={12 + abre * 5} ry={3 + abre * 13} fill="#5B1A1A" stroke={C.tintoOscuro} strokeWidth={4} />
            <ellipse cx="100" cy={174 + abre * 8} rx={7 + abre * 2} ry={2 + abre * 4} fill="#C8574F" />
          </g>
        )}
      </g>
    </svg>
  );
};
