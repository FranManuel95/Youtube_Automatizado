// Escena con presentador: fondo ilustrado (generado con herramientas/generar_imagen.py) con deriva lenta de
// cámara y la marioneta hablando con la voz. Props desde escenas.json; `desde` lo pone ShortEscenas.
import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Rotulo, entre} from './comun';
import {MarcaGesto, Marioneta, Pose, Rig} from './Marioneta';

type Fondo = {src: string; ancho: number; alto: number; zoom?: [number, number]; x?: [number, number]};

export const Presentador: React.FC<{
  dur: number; desde?: number; envolvente?: number[]; rig: Rig; dir: string; fondo?: Fondo;
  lado?: 'izquierda' | 'derecha' | 'centro'; altura?: number; pose?: Pose; entra?: boolean;
  rotulo?: {texto: string; sub?: string; grande?: boolean}; gestos?: MarcaGesto[];
}> = ({dur, desde = 0, envolvente = [], rig, dir, fondo, lado = 'izquierda', altura = 1050, pose = 'habla', entra = true, rotulo, gestos = []}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const g = desde + f;
  // boca: media de 3 fotogramas para que no tiemble
  const boca = ((envolvente[g - 1] ?? 0) + (envolvente[g] ?? 0) * 2 + (envolvente[g + 1] ?? 0)) / 4;
  const u = entre(f, 0, dur);
  const z = fondo?.zoom ? fondo.zoom[0] + (fondo.zoom[1] - fondo.zoom[0]) * u : 1.06 + 0.06 * u;
  const dx = fondo?.x ? fondo.x[0] + (fondo.x[1] - fondo.x[0]) * u : 0;
  const [Wl, Hl] = rig.lienzo;
  const esc = altura / (rig.suelo_y - 40); // la figura ocupa ~altura px desde el sombrero hasta los pies
  const cx = lado === 'izquierda' ? 330 : lado === 'derecha' ? 750 : 540;
  const pie = 1930; // los pies justo por debajo del borde: plano medio-largo
  const salto = entra ? spring({frame: f, fps, config: {damping: 12, stiffness: 140}}) : 1;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#2B2530'}}>
      {fondo && (
        <Img src={staticFile(fondo.src)} style={{position: 'absolute', left: '50%', top: '50%', height: 1920 * z,
          width: (1920 * z * fondo.ancho) / fondo.alto, transform: `translate(-50%, -50%) translateX(${dx}px)`}} />
      )}
      <div style={{position: 'absolute', left: cx - (Wl * esc) / 2, top: pie - rig.suelo_y * esc + (1 - salto) * 500,
        width: Wl, height: Hl, transformOrigin: '0 0', transform: `scale(${esc})`}}>
        <Marioneta rig={rig} dir={dir} f={g} boca={boca} pose={pose} gestos={gestos} fl={f} />
      </div>
      {rotulo && <Rotulo texto={rotulo.texto} sub={rotulo.sub} op={entre(f, 6, 12)} y={190} grande={rotulo.grande} />}
    </AbsoluteFill>
  );
};
