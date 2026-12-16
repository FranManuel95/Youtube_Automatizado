// Presentador con poses dibujadas: una imagen completa por pose (generada con ControlNet, recortada con
// herramientas/elenco.py) y tres bocas por pose (cerrada / media / abierta) elegidas con la envolvente de la voz.
// Nada se recorta ni se gira a trozos: cada fotograma es un dibujo entero del personaje.
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Rotulo, entre} from './comun';

export type EstadoBoca = 'cerrada' | 'media' | 'abierta';
export type RigPoses = {lienzo: [number, number]; suelo_y: number; poses: Record<string, Partial<Record<EstadoBoca, string>>>};
export type MarcaPose = {f: number; pose: string};
type Fondo = {src: string; ancho: number; alto: number; zoom?: [number, number]; x?: [number, number]};

// boca a 15 fps (cada 2 fotogramas), como en la animación clásica. Se abre en los picos de la voz (sílabas) y no por
// nivel absoluto: con umbral fijo se quedaba abierta medio segundo seguido y parecía atascada.
const suave = (env: number[], i: number) => ((env[i - 1] ?? 0) + (env[i] ?? 0) * 2 + (env[i + 1] ?? 0)) / 4;
export const bocaDe = (env: number[], g: number): EstadoBoca => {
  const k = g - (g % 2);
  const v = suave(env, k);
  if (v < 0.16) return 'cerrada';
  let pico = 0;
  for (let i = k - 4; i <= k + 4; i++) pico = Math.max(pico, suave(env, i));
  return v >= 0.8 * pico ? 'abierta' : v < 0.35 * pico ? 'cerrada' : 'media';
};

export const PresentadorPoses: React.FC<{
  dur: number; desde?: number; envolvente?: number[]; rig: RigPoses; dir: string; fondo?: Fondo;
  lado?: 'izquierda' | 'derecha' | 'centro'; altura?: number; poses?: MarcaPose[]; pose?: string; entra?: boolean;
  espejo?: boolean; rotulo?: {texto: string; sub?: string; grande?: boolean};
}> = ({dur, desde = 0, envolvente = [], rig, dir, fondo, lado = 'izquierda', altura = 1150, poses = [], pose = 'reposo',
  entra = true, espejo = false, rotulo}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const g = desde + f;
  // pose activa y fotograma en que empezó (para el "pop" del cambio)
  let actual = pose;
  let inicio = 0;
  for (const m of [...poses].sort((a, b) => a.f - b.f)) if (m.f <= f) { actual = m.pose; inicio = m.f; }
  const imgs = rig.poses[actual] ?? rig.poses[pose];
  let boca = bocaDe(envolvente, g);
  if (!imgs[boca]) boca = 'media';
  // movimiento: respiración, pop al cambiar de pose y entrada con muelle
  const pop = inicio > 0 ? interpolate(f - inicio, [0, 3, 8], [0.96, 1.025, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const resp = 1 + 0.008 * Math.sin((g / fps) * Math.PI * 0.9);
  const salto = entra ? spring({frame: f, fps, config: {damping: 12, stiffness: 140}}) : 1;
  const u = entre(f, 0, dur);
  const z = fondo?.zoom ? fondo.zoom[0] + (fondo.zoom[1] - fondo.zoom[0]) * u : 1.06 + 0.06 * u;
  const dx = fondo?.x ? fondo.x[0] + (fondo.x[1] - fondo.x[0]) * u : 0;
  const [Wl, Hl] = rig.lienzo;
  const esc = altura / rig.suelo_y;
  const cx = lado === 'izquierda' ? 360 : lado === 'derecha' ? 720 : 540;
  const pie = 1935;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#2B2530'}}>
      {fondo && (
        <Img src={staticFile(fondo.src)} style={{position: 'absolute', left: '50%', top: '50%', height: 1920 * z,
          width: (1920 * z * fondo.ancho) / fondo.alto, transform: `translate(-50%, -50%) translateX(${dx}px)`}} />
      )}
      <div style={{position: 'absolute', left: cx - (Wl * esc) / 2, top: pie - rig.suelo_y * esc + (1 - salto) * 600,
        width: Wl * esc, height: Hl * esc, transformOrigin: '50% 100%',
        transform: `scaleX(${(espejo ? -1 : 1) * pop}) scaleY(${pop * resp})`}}>
        {/* todas las imágenes montadas (precarga): solo se ve la activa, sin parpadeo al cambiar */}
        {Object.entries(rig.poses).flatMap(([p, est]) => Object.entries(est).map(([e, src]) => (
          <Img key={`${p}_${e}`} src={staticFile(`${dir}/${src}`)} style={{position: 'absolute', inset: 0, width: '100%',
            height: '100%', opacity: p === actual && e === boca ? 1 : 0}} />
        )))}
      </div>
      {rotulo && <Rotulo texto={rotulo.texto} sub={rotulo.sub} op={entre(f, 6, 12)} y={190} grande={rotulo.grande} />}
    </AbsoluteFill>
  );
};
