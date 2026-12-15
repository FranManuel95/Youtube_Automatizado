// Mapa vectorial del valle (datos OSM, ODbL): cañón de San Francisquito → río Santa Clara → Pacífico.
// modo «ubicacion»: acercamiento a la presa. modo «ola»: el frente de agua recorre el cauce hasta el mar.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from '../../estilo';
import {AGUA, AGUA_BRILLO, AGUA_OSCURA, AMBAR, AMBAR_OSCURO, H, PAPEL, Rotulo, TINTA, TINTA_SUAVE, W, entre, suave} from '../comun';
import {Cam, camara} from '../acabado';

export type DatosValle = {
  ancho: number; alto: number; pxkm: number; cauce: number[][]; costa: number[][]; presa: number[];
  pueblos: Record<string, number[]>; atribucion: string;
};

const longitudes = (pts: number[][]) => {
  const acc = [0];
  for (let k = 1; k < pts.length; k++) acc.push(acc[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  return acc;
};
const puntoEn = (pts: number[][], acc: number[], d: number) => {
  let k = 1;
  while (k < acc.length - 1 && acc[k] < d) k++;
  const u = Math.min(1, Math.max(0, (d - acc[k - 1]) / Math.max(1e-6, acc[k] - acc[k - 1])));
  return [pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * u, pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * u];
};
const linea = (pts: number[][]) => pts.map((p, k) => `${k ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');

export const MapaValle: React.FC<{
  dur: number; datos: DatosValle; modo: 'ubicacion' | 'ola'; tOla?: number; tMar?: number; t20?: number;
}> = ({dur, datos, modo, tOla = 0, tMar = 60, t20 = 20}) => {
  const f = useCurrentFrame();
  const {cauce, costa, presa, pueblos} = datos;
  const acc = longitudes(cauce);
  const L = acc[acc.length - 1];
  const avance = modo === 'ola' ? suave(Math.min(1, Math.max(0, (f - tOla) / Math.max(1, tMar - tOla)))) : 0;
  const frente = puntoEn(cauce, acc, avance * L);
  const boca = cauce[cauce.length - 1];
  const centroTodo = {x: (presa[0] + boca[0]) / 2, y: (presa[1] + boca[1]) / 2 + 120};

  let cam: Cam;
  if (modo === 'ubicacion') {
    cam = camara(f, [
      {t: 0, s: 0.3, x: centroTodo.x + 300, y: centroTodo.y},
      {t: dur * 0.75, s: 1.0, x: presa[0], y: presa[1] + 120},
      {t: dur, s: 1.08, x: presa[0], y: presa[1] + 120},
    ]);
  } else {
    const sigue = {x: frente[0], y: frente[1]};
    const abre = entre(f, tMar - 14, tMar + 6);
    const s = (0.85 - 0.3 * entre(f, tOla, tOla + 20)) * (1 - abre) + 0.3 * abre;
    cam = {t: f, s, x: sigue.x * (1 - abre) + centroTodo.x * abre, y: sigue.y * (1 - abre) + centroTodo.y * abre};
  }
  const aPantalla = (p: number[]) => [W / 2 + (p[0] - cam.x) * cam.s, H * 0.45 + (p[1] - cam.y) * cam.s];
  const mar = `${linea(costa)} L${costa[costa.length - 1][0]},${datos.alto + 400} L-600,${datos.alto + 400} L-600,${costa[0][1]} Z`;
  const anchoAgua = 26 / Math.max(0.3, cam.s) + 40;
  const temblor = modo === 'ola' && f >= tOla && f < tMar ? Math.sin(f * 2.3) * 5 : 0;
  const etiquetas = modo === 'ola' ? ['Castaic Junction', 'Piru', 'Fillmore', 'Santa Paula', 'Ventura', 'Oxnard'] : ['Los Ángeles'];

  return (
    <AbsoluteFill style={{background: PAPEL, overflow: 'hidden', transform: `translate(${temblor}px, ${temblor * 0.6}px)`}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="rayado-mar" width="18" height="18" patternUnits="userSpaceOnUse">
            <line x1="0" y1="15" x2="18" y2="15" stroke={AGUA_OSCURA} strokeWidth="2.5" opacity="0.45" />
          </pattern>
        </defs>
        <g transform={`translate(${W / 2} ${H * 0.45}) scale(${cam.s}) translate(${-cam.x} ${-cam.y})`}>
          <rect x={-800} y={-800} width={datos.ancho + 1600} height={datos.alto + 1600} fill={PAPEL} />
          <path d={mar} fill={AGUA_BRILLO} opacity={0.55} />
          <path d={mar} fill="url(#rayado-mar)" />
          <path d={linea(costa)} fill="none" stroke={TINTA} strokeWidth={5 / cam.s} />
          {/* cauce */}
          <path d={linea(cauce)} fill="none" stroke={TINTA_SUAVE} strokeWidth={4 / cam.s} strokeDasharray={`${14 / cam.s} ${8 / cam.s}`} />
          {/* inundación */}
          {modo === 'ola' && avance > 0 && (
            <g>
              <path d={linea(cauce)} fill="none" stroke={AGUA} strokeWidth={anchoAgua} strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray={`${avance * L} ${L + 10}`} opacity={0.85} />
              <path d={linea(cauce)} fill="none" stroke={AGUA_OSCURA} strokeWidth={4 / cam.s} strokeDasharray={`${avance * L} ${L + 10}`} />
              <circle cx={frente[0]} cy={frente[1]} r={(anchoAgua * 0.85) * (1 + 0.12 * Math.sin(f / 2))} fill={AGUA_BRILLO}
                stroke={AGUA_OSCURA} strokeWidth={6 / cam.s} opacity={avance < 1 ? 0.95 : 0} />
            </g>
          )}
          {/* presa */}
          <g transform={`translate(${presa[0]} ${presa[1]}) scale(${1 / cam.s})`}>
            <rect x={-24} y={-10} width={48} height={20} fill={modo === 'ola' ? TINTA : AMBAR} stroke={TINTA} strokeWidth={4}
              transform="rotate(-30)" />
            {modo === 'ubicacion' && <circle r={40 + 10 * Math.sin(f / 4)} fill="none" stroke={AMBAR} strokeWidth={6} />}
          </g>
          {/* pueblos */}
          {etiquetas.map((n) => {
            const p = pueblos[n];
            const inundado = modo === 'ola' && Math.hypot(frente[0] - p[0], frente[1] - p[1]) < 900 && f > tOla;
            return <circle key={n} cx={p[0]} cy={p[1]} r={10 / cam.s} fill={inundado ? AGUA_OSCURA : TINTA} stroke={PAPEL} strokeWidth={3 / cam.s} />;
          })}
        </g>
      </svg>
      {/* etiquetas en coordenadas de pantalla (legibles a cualquier zoom) */}
      {etiquetas.map((n) => {
        const [x, y] = aPantalla(pueblos[n]);
        if (x < 40 || x > W - 40 || y < 160 || y > 1460) return null;
        const izq = n === 'Ventura' || n === 'Oxnard';
        return (
          <div key={n} style={{position: 'absolute', left: izq ? x - 330 : x + 16, top: y - 24, width: 314, textAlign: izq ? 'right' : 'left',
            fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 34, color: TINTA, textShadow: `0 0 6px ${PAPEL}, 0 0 6px ${PAPEL}`}}>{n}</div>
        );
      })}
      {(() => {
        const [x, y] = aPantalla(presa);
        return (
          <div style={{position: 'absolute', left: x - 200, top: y - 110, width: 400, textAlign: 'center', fontFamily: FUENTE_TEXTO,
            fontWeight: 700, fontSize: 38, color: modo === 'ola' ? TINTA : AMBAR_OSCURO, textShadow: `0 0 8px ${PAPEL}, 0 0 8px ${PAPEL}`}}>
            Presa St. Francis
          </div>
        );
      })()}
      {modo === 'ola' && (() => {
        const [x, y] = aPantalla(datos.pueblos['Oxnard']);
        return (
          <div style={{position: 'absolute', left: x - 560, top: y + 90, width: 520, textAlign: 'center', fontFamily: FUENTE_TEXTO, fontStyle: 'italic',
            fontWeight: 700, fontSize: 40, letterSpacing: 6, color: AGUA_OSCURA, opacity: entre(f, tMar - 10, tMar)}}>OCÉANO PACÍFICO</div>
        );
      })()}
      {modo === 'ola' && f >= t20 && (() => {
        const [x, y] = aPantalla(frente);
        const u = Math.min(1, (f - t20) / 5);
        return (
          <div style={{position: 'absolute', left: Math.min(W - 420, Math.max(40, x - 190)), top: Math.max(200, y - 300), width: 380, textAlign: 'center',
            opacity: entre(f, t20, t20 + 4) * entre(f, tMar - 16, tMar - 8, 1, 0), transform: `scale(${2 - u})`}}>
            <div style={{display: 'inline-block', background: PAPEL, border: `5px solid ${TINTA}`, boxShadow: `8px 8px 0 ${TINTA}`, padding: '6px 26px',
              fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 84, color: AGUA_OSCURA}}>20 m</div>
            <div style={{fontFamily: FUENTE_TEXTO, fontStyle: 'italic', fontSize: 32, color: TINTA, textShadow: `0 0 6px ${PAPEL}`}}>de altura de ola</div>
          </div>
        );
      })()}
      {modo === 'ubicacion' && <Rotulo texto="Cañón de San Francisquito" sub="al norte de Los Ángeles" op={entre(f, 4, 10)} y={170} />}
      <div style={{position: 'absolute', bottom: 34, right: 34, fontFamily: FUENTE_TEXTO, fontSize: 22, color: TINTA, opacity: 0.75}}>
        Mapa: {datos.atribucion}
      </div>
    </AbsoluteFill>
  );
};

