// Casting de mascotas: tres diseños del mismo motor (Muneco) haciendo la misma secuencia de acciones.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {DISENOS, MarcaAccion, Muneco} from '../short/Muneco';
import env from '../../public/prueba-topo/envolvente.json';
import '@fontsource/inter/latin-900.css';

const FONDOS = ['#FFD23F', '#FF9F43', '#1FD1A5'];
const SOLO: MarcaAccion[] = [
  {f: 0, accion: 'entra'}, {f: 22, accion: 'saluda'}, {f: 58, accion: 'sorpresa'}, {f: 78, accion: 'senala'},
  {f: 104, accion: 'sale'},
];

// fondo con rayos que giran y trama de puntos: mucho movimiento sin distraer
const Fondo: React.FC<{color: string}> = ({color}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #ffffff55, transparent 60%), ${color}`}}>
      <svg viewBox="-540 -960 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`rotate(${f * 0.4})`} opacity={0.18}>
          {Array.from({length: 16}, (_, k) => (
            <path key={k} d="M 0 0 L -120 -1600 L 120 -1600 Z" fill="#fff" transform={`rotate(${k * 22.5})`} />
          ))}
        </g>
      </svg>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#00000022 3px, transparent 3.5px)', backgroundSize: '26px 26px',
        backgroundPosition: `${f * 0.6}px ${f * 0.6}px`}} />
    </AbsoluteFill>
  );
};

// golpe de cámara: zoom rápido y temblor que se amortigua
const golpe = (f: number, en: number, fuerza = 1) => {
  const a = f - en;
  if (a < 0) return {s: 1, x: 0, y: 0};
  const e = Math.exp(-a / 5);
  return {s: 1 + 0.08 * fuerza * e, x: 14 * fuerza * e * Math.sin(a * 2.1), y: 10 * fuerza * e * Math.cos(a * 2.7)};
};

const Solo: React.FC<{nombre: string; i: number}> = ({nombre, i}) => {
  const f = useCurrentFrame();
  const c = golpe(f, 12, 0.8), c2 = golpe(f, 58, 1);
  const s = c.s * c2.s;
  return (
    <AbsoluteFill>
      <Fondo color={FONDOS[i]} />
      <AbsoluteFill style={{transform: `translate(${c.x + c2.x}px, ${c.y + c2.y}px) scale(${s})`}}>
        <Muneco diseno={DISENOS[nombre]} acciones={SOLO} envolvente={env as number[]} desde={i * 70} x={490} y={1560} escala={1.2} id={nombre} />
      </AbsoluteFill>
      {/* el tramo de voz que corresponde a la boca (desde = i*70) */}
      <Audio src={staticFile('short-02/voz.wav')} startFrom={i * 70} endAt={i * 70 + 104} />
      <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 900,
        fontSize: 120, color: '#1B1530', letterSpacing: '-0.03em', textShadow: '6px 6px 0 #ffffff',
        transform: `scale(${interpolate(f, [4, 10, 14], [0, 1.15, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}) rotate(-4deg)`}}>
        {nombre.toUpperCase()}
      </div>
    </AbsoluteFill>
  );
};

export const Casting: React.FC = () => {
  const f = useCurrentFrame();
  const grupo = golpe(f, 372, 1.2);
  return (
    <AbsoluteFill>
      {(['chispa', 'topo', 'bit'] as const).map((n, i) => (
        <Sequence key={n} from={i * 120} durationInFrames={120} name={n}>
          <Solo nombre={n} i={i} />
        </Sequence>
      ))}
      <Sequence from={360} durationInFrames={120} name="grupo">
        <Fondo color="#FF5E7E" />
        <AbsoluteFill style={{transform: `translate(${grupo.x}px, ${grupo.y}px) scale(${grupo.s})`}}>
          {(['chispa', 'topo', 'bit'] as const).map((n, k) => (
            <Muneco key={n} diseno={DISENOS[n]} id={`g${n}`} x={200 + k * 340} y={1500 - (k === 1 ? 60 : 0)} escala={0.62}
              acciones={[{f: k * 4, accion: 'entra'}, {f: 20 + k * 3, accion: 'salta'}]} />
          ))}
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
