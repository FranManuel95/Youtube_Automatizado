// Animación Lottie (public/lottie/*.json, bajadas con herramientas/lottie_bajar.py) sincronizada con Remotion.
import React, {useEffect, useState} from 'react';
import {Lottie, LottieAnimationData} from '@remotion/lottie';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

export const LottieArchivo: React.FC<{
  src: string; loop?: boolean; velocidad?: number; style?: React.CSSProperties;
}> = ({src, loop = true, velocidad = 1, style}) => {
  const [handle] = useState(() => delayRender(`Lottie ${src}`));
  const [datos, setDatos] = useState<LottieAnimationData | null>(null);
  useEffect(() => {
    fetch(staticFile(src))
      .then((r) => r.json())
      .then((j) => { setDatos(j); continueRender(handle); })
      .catch((e) => cancelRender(e));
  }, [handle, src]);
  if (!datos) return null;
  return <Lottie animationData={datos} loop={loop} playbackRate={velocidad} style={style} />;
};
