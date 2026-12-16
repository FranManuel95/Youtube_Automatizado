// Marioneta 2D a partir de un diseño generado: capas cuerpo/cabeza (herramientas/marioneta.py) + boca y
// párpados dibujados en SVG encima, para que hable con la voz (envolvente por fotograma) y parpadee.
// Todo en coordenadas del lienzo original (rig.lienzo, p. ej. 1024×1024).
import React from 'react';
import {Img, staticFile} from 'remotion';

export type Rig = {
  nombre: string; lienzo: [number, number]; suelo_y: number; pivote_cabeza: [number, number];
  boca: {centro: [number, number]; ancho: number}; ojos: {c: [number, number]; r: number}[]; piel: string;
  brazos?: {nombre: string; pivote: [number, number]}[];
};
export type Pose = 'reposo' | 'habla' | 'asombro' | 'duda';
// gestos del brazo articulado (grados en sentido horario desde la pose de reposo del diseño)
export type Gesto = 'reposo' | 'explica' | 'senala' | 'levanta' | 'saluda';
export type MarcaGesto = {f: number; gesto: Gesto};

const anguloGesto = (g: Gesto, f: number) =>
  g === 'senala' ? 95 + Math.sin(f / 13) * 3
    : g === 'levanta' ? 150 + Math.sin(f / 11) * 4
      : g === 'saluda' ? 140 + Math.sin(f / 3.5) * 16
        : g === 'explica' ? 32 + Math.sin(f / 7) * 14
          : Math.sin(f / 19) * 2;

// ángulo del brazo en el fotograma local fl: cada marca transita en 7 fotogramas desde el ángulo anterior
export const anguloBrazo = (marcas: MarcaGesto[], fl: number) => {
  const orden = [...marcas].sort((a, b) => a.f - b.f);
  let ang = anguloGesto('reposo', fl);
  let previo: Gesto = 'reposo';
  for (const m of orden) {
    if (fl < m.f) break;
    const u = Math.min(1, (fl - m.f) / 7);
    const e = u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2;
    const desde = anguloGesto(previo, m.f);
    ang = desde + (anguloGesto(m.gesto, fl) - desde) * e;
    previo = m.gesto;
  }
  return ang;
};

const TINTA_BOCA = '#2A1712';
const INTERIOR = '#5A1F24';
const LENGUA = '#E07A80';

// cierre de párpado 0..1: parpadeo cada ~3,3 s con desfase por personaje
const parpadeo = (f: number, fase = 0) => {
  const c = (f + fase) % 97;
  return c < 5 ? [0.5, 1, 1, 0.6, 0.2][c] : 0;
};

export const Marioneta: React.FC<{
  rig: Rig; dir: string; f: number; boca: number; pose?: Pose; mirada?: number; fase?: number;
  gestos?: MarcaGesto[]; fl?: number; // marcas de gesto y fotograma local en que se evalúan
}> = ({rig, dir, f, boca, pose = 'habla', fase = 0, gestos = [], fl = 0}) => {
  const angBrazo = anguloBrazo(gestos, fl);
  const [W, H] = rig.lienzo;
  const [px, py] = rig.pivote_cabeza;
  const [bx, by] = rig.boca.centro;
  const a = Math.max(0, Math.min(1, boca)) ** 0.8; // apertura
  const habla = pose === 'habla' ? 1 : 0.4;
  // cuerpo: respiración (estira desde los pies) y balanceo lento
  const resp = 1 + Math.sin(f / 14) * 0.006;
  const balanceo = Math.sin(f / 31) * 0.6;
  // cabeza: asiente al hablar, ladeo en duda, sube en asombro
  const giro = Math.sin(f / 9) * 1.6 * habla * (0.4 + a) + Math.sin(f / 23) * 0.8 + (pose === 'duda' ? 5 : 0);
  const sube = -a * 4 * habla - (pose === 'asombro' ? 10 : 0);
  const cierre = pose === 'asombro' ? 0 : parpadeo(f, fase);
  const w = rig.boca.ancho / 2;
  const abre = pose === 'asombro' ? Math.max(a, 0.55) : a;
  const prof = 8 + abre * 46; // profundidad de la boca abierta
  const sonrisa = 7;
  return (
    <div style={{position: 'relative', width: W, height: H, transformOrigin: `${W / 2}px ${rig.suelo_y}px`,
      transform: `rotate(${balanceo}deg) scaleY(${resp})`}}>
      <Img src={staticFile(`${dir}/cuerpo.png`)} style={{position: 'absolute', inset: 0, width: W, height: H}} />
      {(rig.brazos ?? []).map((b) => (
        <Img key={b.nombre} src={staticFile(`${dir}/${b.nombre}.png`)} style={{position: 'absolute', inset: 0, width: W, height: H,
          transformOrigin: `${b.pivote[0]}px ${b.pivote[1]}px`, transform: `rotate(${angBrazo}deg)`}} />
      ))}
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${px}px ${py}px`, transform: `translateY(${sube}px) rotate(${giro}deg)`}}>
        <Img src={staticFile(`${dir}/cabeza.png`)} style={{position: 'absolute', inset: 0, width: W, height: H}} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
          <defs>
            {rig.ojos.map((o, k) => <clipPath key={k} id={`ojo${k}-${dir}`}><circle cx={o.c[0]} cy={o.c[1]} r={o.r} /></clipPath>)}
            <clipPath id={`boca-${dir}`}>
              <path d={`M${bx - w} ${by} Q${bx} ${by + sonrisa} ${bx + w} ${by} Q${bx} ${by + prof + sonrisa} ${bx - w} ${by} Z`} />
            </clipPath>
          </defs>
          {/* párpados: bajan desde arriba con la línea del borde en tinta */}
          {cierre > 0 && rig.ojos.map((o, k) => {
            const yb = o.c[1] - o.r + 2 * o.r * cierre;
            return (
              <g key={k} clipPath={`url(#ojo${k}-${dir})`}>
                <rect x={o.c[0] - o.r} y={o.c[1] - o.r} width={2 * o.r} height={yb - (o.c[1] - o.r)} fill={rig.piel} />
                <path d={`M${o.c[0] - o.r} ${yb - 2} Q${o.c[0]} ${yb + 4} ${o.c[0] + o.r} ${yb - 2}`} stroke={TINTA_BOCA} strokeWidth={3} fill="none" />
              </g>
            );
          })}
          {/* boca: sonrisa cerrada o abierta según la voz */}
          {abre > 0.06 && (
            <g clipPath={`url(#boca-${dir})`}>
              <rect x={bx - w} y={by - 2} width={2 * w} height={prof + sonrisa + 4} fill={INTERIOR} />
              <ellipse cx={bx} cy={by + sonrisa + prof * 0.95} rx={w * 0.55} ry={prof * 0.45} fill={LENGUA} />
            </g>
          )}
          <path d={abre > 0.06
            ? `M${bx - w} ${by} Q${bx} ${by + sonrisa} ${bx + w} ${by} Q${bx} ${by + prof + sonrisa} ${bx - w} ${by} Z`
            : `M${bx - w} ${by} Q${bx} ${by + sonrisa + 3} ${bx + w} ${by}`}
            stroke={TINTA_BOCA} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" fill="none" />
          {/* comisuras */}
          <path d={`M${bx - w - 4} ${by - 4} Q${bx - w - 1} ${by} ${bx - w + 2} ${by + 1}`} stroke={TINTA_BOCA} strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d={`M${bx + w + 4} ${by - 4} Q${bx + w + 1} ${by} ${bx + w - 2} ${by + 1}`} stroke={TINTA_BOCA} strokeWidth={3} fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
