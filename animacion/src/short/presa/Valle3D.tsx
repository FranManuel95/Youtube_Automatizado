// Plano 3D del valle: relieve real (USGS vía Terrain Tiles) dibujado como grabado —papel, sombreado
// con rayado y curvas de nivel en tinta— y la ola en azul pizarra avanzando por el cauce (OSM) hasta el mar.
// La cámara vuela detrás del frente de agua. Exageración vertical ×2,5 (se indica en pantalla).
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {FUENTE_TEXTO, FUENTE_TITULO} from '../../estilo';
import {AGUA_OSCURA, PAPEL, TINTA, entre, suave} from '../comun';
import type {DatosValle} from './MapaValle';

const EXAG = 2.5;
const PASO = 2; // submuestreo de la malla (1 vértice cada 2 px de 100 m)

type Relieve = {ancho: number; alto: number; pxkm: number; alturas: Float32Array; mascara: THREE.Texture};

// desenfoque de caja separable (×2 ≈ gaussiano) para quitar el ruido del MDT antes de mallar
const suavizar = (src: Float32Array<ArrayBuffer>, w: number, h: number, rad: number, pasadas: number) => {
  let a = src, b = new Float32Array(w * h);
  for (let p = 0; p < pasadas; p++) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let s = 0, n = 0;
      for (let d = -rad; d <= rad; d++) { const x = i + d; if (x >= 0 && x < w) { s += a[j * w + x]; n++; } }
      b[j * w + i] = s / n;
    }
    [a, b] = [b, a];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let s = 0, n = 0;
      for (let d = -rad; d <= rad; d++) { const y = j + d; if (y >= 0 && y < h) { s += a[y * w + i]; n++; } }
      b[j * w + i] = s / n;
    }
    [a, b] = [b, a];
  }
  return a;
};

const vert = /* glsl */ `
  varying vec3 vPos; varying vec3 vNormal; varying vec2 vUv; varying float vH;
  attribute float altura;
  void main() {
    vPos = position; vNormal = normal; vUv = uv; vH = altura;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const frag = /* glsl */ `
  uniform sampler2D uMascara; uniform float uProgreso; uniform float uT;
  varying vec3 vPos; varying vec3 vNormal; varying vec2 vUv; varying float vH;
  const vec3 PAPEL = vec3(0.953, 0.902, 0.784);
  const vec3 PAPEL_OSC = vec3(0.894, 0.820, 0.659);
  const vec3 TINTA = vec3(0.251, 0.161, 0.102);
  const vec3 AGUA = vec3(0.310, 0.498, 0.549);
  const vec3 AGUA_BRILLO = vec3(0.663, 0.796, 0.816);
  float linea(float v, float grosor) {
    float d = abs(fract(v - 0.5) - 0.5) / max(fwidth(v), 1e-4);
    return 1.0 - smoothstep(0.0, grosor, d);
  }
  void main() {
    vec3 n = normalize(vNormal);
    float luz = clamp(dot(n, normalize(vec3(-0.7, 0.6, -0.4))), 0.0, 1.0);
    vec3 col = mix(PAPEL_OSC * 0.72, PAPEL, smoothstep(0.25, 0.9, luz));
    // rayado de grabado solo en las laderas en sombra fuerte
    float sombra = 1.0 - smoothstep(0.15, 0.5, luz);
    float rayas = linea((vPos.x - vPos.z) * 4.0, 0.7);
    col = mix(col, TINTA, rayas * sombra * 0.4);
    // curvas de nivel cada 100 m (maestras cada 500 m)
    col = mix(col, TINTA, linea(vH / 100.0, 0.7) * 0.22 + linea(vH / 500.0, 1.0) * 0.4);
    // mar
    if (vH < 1.0) {
      col = mix(AGUA_BRILLO, AGUA, 0.35) ;
      col = mix(col, vec3(0.18, 0.29, 0.33), linea(vPos.z * 2.5, 0.9) * 0.45);
    }
    // inundación
    vec4 m = texture2D(uMascara, vUv);
    float frac = m.r;
    float dentro = smoothstep(0.0, 0.04, m.g) * (1.0 - smoothstep(m.b - 2.0, m.b + 2.0, vH)) * (1.0 - smoothstep(uProgreso - 0.002, uProgreso + 0.002, frac));
    if (dentro > 0.0 && vH >= 1.0) {
      float frente = smoothstep(uProgreso - 0.015, uProgreso, frac);
      float olas = linea(frac * 300.0 - uT * 0.5, 1.0);
      vec3 agua = mix(AGUA, AGUA_BRILLO, frente * 0.95 + olas * 0.2);
      agua = mix(agua, TINTA, (1.0 - smoothstep(0.5, 4.0, m.b - vH)) * 0.45); // orilla entintada
      col = mix(col, agua, 0.94 * dentro);
    }
    gl_FragColor = vec4(col, 1.0);
  }`;

const Terreno: React.FC<{r: Relieve; progreso: number; f: number}> = ({r, progreso, f}) => {
  const {geo, mat} = useMemo(() => {
    const nx = Math.floor(r.ancho / PASO), ny = Math.floor(r.alto / PASO);
    const kmX = r.ancho / r.pxkm, kmZ = r.alto / r.pxkm;
    const pos = new Float32Array(nx * ny * 3), uv = new Float32Array(nx * ny * 2), alt = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      const h = r.alturas[(j * PASO) * r.ancho + i * PASO];
      pos[3 * k] = (i * PASO) / r.pxkm - kmX / 2;
      pos[3 * k + 1] = (h / 1000) * EXAG;
      pos[3 * k + 2] = (j * PASO) / r.pxkm - kmZ / 2;
      uv[2 * k] = (i * PASO + 0.5) / r.ancho; uv[2 * k + 1] = (j * PASO + 0.5) / r.alto;
      alt[k] = h;
    }
    const idx = new Uint32Array((nx - 1) * (ny - 1) * 6);
    let p = 0;
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      idx.set([a, c, b, b, c, d], p); p += 6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('altura', new THREE.BufferAttribute(alt, 1));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeVertexNormals();
    const m = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag,
      uniforms: {uMascara: {value: r.mascara}, uProgreso: {value: 0}, uT: {value: 0}},
    });
    return {geo: g, mat: m};
  }, [r]);
  mat.uniforms.uProgreso.value = progreso;
  mat.uniforms.uT.value = f;
  return <mesh geometry={geo} material={mat} />;
};

// punto y dirección del cauce (en km del mundo) a una fracción dada
const enCauce = (datos: DatosValle, r: Relieve, u: number) => {
  const P = datos.cauce.map((p) => [p[0] / datos.pxkm - r.ancho / r.pxkm / 2, p[1] / datos.pxkm - r.alto / r.pxkm / 2]);
  const acc = [0];
  for (let k = 1; k < P.length; k++) acc.push(acc[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
  const d = Math.min(1, Math.max(0, u)) * acc[acc.length - 1];
  let k = 1;
  while (k < acc.length - 1 && acc[k] < d) k++;
  const t = (d - acc[k - 1]) / Math.max(1e-6, acc[k] - acc[k - 1]);
  return [P[k - 1][0] + (P[k][0] - P[k - 1][0]) * t, P[k - 1][1] + (P[k][1] - P[k - 1][1]) * t];
};
const alturaEn = (r: Relieve, x: number, z: number) => {
  const i = Math.round((x + r.ancho / r.pxkm / 2) * r.pxkm), j = Math.round((z + r.alto / r.pxkm / 2) * r.pxkm);
  const h = r.alturas[Math.min(r.alto - 1, Math.max(0, j)) * r.ancho + Math.min(r.ancho - 1, Math.max(0, i))];
  return (h / 1000) * EXAG;
};

const Camara: React.FC<{r: Relieve; datos: DatosValle; u: number; abre: number}> = ({r, datos, u, abre}) => {
  const sube = Math.min(1, u * 1.6);
  const delante = enCauce(datos, r, u + 0.05), detras = enCauce(datos, r, u - 0.1), aqui = enCauce(datos, r, u);
  const dx = delante[0] - detras[0], dz = delante[1] - detras[1], l = Math.hypot(dx, dz) || 1;
  const altoCam = 2.6 + 5.5 * sube + 9 * abre;
  const atras = 4.5 + 5 * sube + 10 * abre;
  const cx = aqui[0] - (dx / l) * atras, cz = aqui[1] - (dz / l) * atras;
  const cy = Math.max(alturaEn(r, cx, cz) + 1.5, alturaEn(r, aqui[0], aqui[1]) + altoCam);
  const mira = [aqui[0] + (dx / l) * (2.5 + 2 * sube + 8 * abre), aqui[1] + (dz / l) * (2.5 + 2 * sube + 8 * abre)];
  const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
  camera.fov = 55; camera.near = 0.1; camera.far = 400; camera.updateProjectionMatrix();
  camera.position.set(cx, cy, cz);
  camera.lookAt(mira[0], alturaEn(r, mira[0], mira[1]), mira[1]);
  return null;
};

export const Valle3D: React.FC<{dur: number; datos: DatosValle; tOla: number; tMar: number; t20: number}> = ({dur, datos, tOla, tMar, t20}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const [r, setR] = useState<Relieve | null>(null);
  const [handle] = useState(() => delayRender('relieve 3D'));
  useEffect(() => {
    (async () => {
      const meta = await (await fetch(staticFile('short-02/relieve.json'))).json();
      const buf = await (await fetch(staticFile('short-02/relieve.bin'))).arrayBuffer();
      const img = new Image();
      img.src = staticFile('short-02/inundacion.png');
      await img.decode();
      const cv = document.createElement('canvas');
      cv.width = img.width; cv.height = img.height;
      const cx = cv.getContext('2d')!;
      cx.drawImage(img, 0, 0);
      const px = cx.getImageData(0, 0, img.width, img.height).data;
      // RG = fracción a lo largo del cauce (16 bits), B = intensidad dentro de la zona inundable
      const crudo = new Uint16Array(buf), f32 = new Float32Array(crudo.length);
      for (let k = 0; k < crudo.length; k++) f32[k] = crudo[k];
      const alt = suavizar(f32, meta.ancho, meta.alto, 1, 1);
      for (let k = 0; k < crudo.length; k++) if (crudo[k] === 0) alt[k] = 0; // el mar sigue plano
      // cota del lecho a lo largo del cauce (mínimo local, nunca sube hacia el mar)
      const N = 400, lecho = new Float32Array(N + 1);
      for (let q = 0; q <= N; q++) {
        const [x, z] = enCauce(datos, {ancho: meta.ancho, alto: meta.alto, pxkm: meta.pxkm} as Relieve, q / N);
        const i0 = Math.round((x + meta.ancho / meta.pxkm / 2) * meta.pxkm), j0 = Math.round((z + meta.alto / meta.pxkm / 2) * meta.pxkm);
        let m = 1e9;
        for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
          const i = Math.min(meta.ancho - 1, Math.max(0, i0 + di)), j = Math.min(meta.alto - 1, Math.max(0, j0 + dj));
          m = Math.min(m, alt[j * meta.ancho + i]);
        }
        lecho[q] = q ? Math.min(lecho[q - 1], m) : m;
      }
      const fl = new Float32Array(img.width * img.height * 4);
      for (let k = 0; k < img.width * img.height; k++) {
        const fr = (px[4 * k] * 256 + px[4 * k + 1]) / 65535;
        fl[4 * k] = fr;
        fl[4 * k + 1] = px[4 * k + 2] / 255;
        // cota de la lámina: lecho + calado que decrece aguas abajo (solo visual, no se rotula)
        fl[4 * k + 2] = lecho[Math.round(fr * N)] + 45 - 37 * fr;
        fl[4 * k + 3] = 1;
      }
      const tex = new THREE.DataTexture(fl, img.width, img.height, THREE.RGBAFormat, THREE.FloatType);
      tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
      setR({ancho: meta.ancho, alto: meta.alto, pxkm: meta.pxkm, alturas: alt, mascara: tex});
      continueRender(handle);
    })();
  }, [handle, datos]);
  const progreso = suave(Math.min(1, Math.max(0, (f - tOla) / Math.max(1, tMar - tOla))));
  const abre = entre(f, tMar - 18, dur);
  const uCam = Math.min(0.97, progreso * 0.97);
  return (
    <AbsoluteFill style={{background: PAPEL}}>
      {r && (
        <ThreeCanvas width={width} height={height} style={{position: 'absolute', inset: 0}}>
          <color attach="background" args={['#EFE3C6']} />
          <fog attach="fog" args={['#EFE3C6', 30, 120]} />
          <Camara r={r} datos={datos} u={uCam} abre={abre} />
          <Terreno r={r} progreso={progreso} f={f} />
        </ThreeCanvas>
      )}
      {f >= t20 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', opacity: entre(f, t20, t20 + 4) * entre(f, tMar - 10, tMar - 2, 1, 0),
          transform: `scale(${2 - Math.min(1, (f - t20) / 5)})`}}>
          <div style={{display: 'inline-block', background: PAPEL, border: `5px solid ${TINTA}`, boxShadow: `8px 8px 0 ${TINTA}`, padding: '6px 26px',
            fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 84, color: AGUA_OSCURA}}>20 m</div>
          <div style={{fontFamily: FUENTE_TEXTO, fontStyle: 'italic', fontSize: 32, color: TINTA, textShadow: `0 0 6px ${PAPEL}, 0 0 6px ${PAPEL}`}}>de altura de ola</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: FUENTE_TEXTO, fontStyle: 'italic', fontWeight: 700,
        fontSize: 46, letterSpacing: 6, color: AGUA_OSCURA, textShadow: `0 0 8px ${PAPEL}, 0 0 8px ${PAPEL}`, opacity: entre(f, tMar - 4, tMar + 4)}}>
        OCÉANO PACÍFICO
      </div>
      <div style={{position: 'absolute', bottom: 34, right: 34, width: 700, textAlign: 'right', fontFamily: FUENTE_TEXTO, fontSize: 21, color: TINTA, opacity: 0.8,
        textShadow: `0 0 4px ${PAPEL}`}}>
        Relieve: USGS (Terrain Tiles, AWS) · altura ×2,5 · Cauce: © OpenStreetMap
      </div>
      {!r && <AbsoluteFill style={{background: PAPEL}} />}
    </AbsoluteFill>
  );
};
