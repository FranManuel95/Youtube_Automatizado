// Foto de archivo real (dominio público) a pantalla completa: entra de golpe con destello de flash
// de magnesio, barrido lento de cámara (de → a) y crédito visible. Tono sepia con tono_archivo.py.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE_TEXTO} from '../estilo';
import {PAPEL, Rotulo, TINTA, entre} from './comun';

type Encuadre = {x: number; y: number; s: number}; // centro en fracción de la imagen (0-1) y zoom sobre «cover»

export const FotoArchivo: React.FC<{
  src: string; ancho: number; alto: number; dur: number; de: Encuadre; a: Encuadre; credito: string;
  rotulo?: {texto: string; sub?: string; grande?: boolean};
}> = ({src, ancho, alto, dur, de, a, credito, rotulo}) => {
  const f = useCurrentFrame();
  const u = entre(f, 0, dur);
  const W = 1080, H = 1920;
  const cubre = Math.max(W / ancho, H / alto);
  const s = cubre * (de.s + (a.s - de.s) * u);
  const cx = (de.x + (a.x - de.x) * u) * ancho;
  const cy = (de.y + (a.y - de.y) * u) * alto;
  // no dejar ver bordes: limitar el centro para que la imagen escalada siempre cubra la pantalla
  const mx = W / 2 / s, my = H / 2 / s;
  const x = Math.min(Math.max(cx, mx), ancho - mx), y = Math.min(Math.max(cy, my), alto - my);
  const flash = f < 6 ? 1 - f / 6 : 0;
  return (
    <AbsoluteFill style={{background: TINTA, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: ancho, height: alto, transformOrigin: '0 0',
        transform: `translate(${W / 2}px, ${H / 2}px) scale(${s}) translate(${-x}px, ${-y}px)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(30,16,6,0.55) 100%)'}} />
      <AbsoluteFill style={{background: '#FFF6E0', opacity: flash}} />
      {rotulo && <Rotulo texto={rotulo.texto} sub={rotulo.sub} op={entre(f, 4, 10)} y={190} grande={rotulo.grande} />}
      <div style={{position: 'absolute', left: 60, top: 1110, background: PAPEL, border: `3px solid ${TINTA}`, padding: '6px 16px',
        fontFamily: FUENTE_TEXTO, fontSize: 26, fontStyle: 'italic', color: TINTA, opacity: 0.92}}>{credito}</div>
    </AbsoluteFill>
  );
};
