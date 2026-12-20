// Mano 3D con esqueleto (modelo generic-hand de WebXR Input Profiles, MIT, hecho a mano —no IA—).
// Las 25 articulaciones son hermanas (jerarquía plana, poses en espacio del modelo), así que la flexión
// de los dedos se hace con cinemática directa propia: al doblar una falange giran con ella las siguientes.
import React, {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

export type Lado = 'left' | 'right';
const DEDOS = ['index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'] as const;
const FALANGES = ['metacarpal', 'phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'];
const PULGAR = ['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'];

const cache: Partial<Record<Lado, Promise<THREE.Group>>> = {};
const cargar = (lado: Lado) =>
  (cache[lado] ??= new GLTFLoader().loadAsync(staticFile(`modelos/manos/${lado}.glb`)).then((g) => g.scene));

// rampa de 3 tonos para el sombreado plano (cel shading)
export const rampaToon = (() => {
  let t: THREE.DataTexture | null = null;
  return () => {
    if (t) return t;
    t = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]), 3, 1);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  };
})();

export type Pose = {
  /** flexión 0..1 de índice, medio, anular, meñique */
  dedos: [number, number, number, number];
  /** flexión 0..1 del pulgar y cuánto se cruza hacia la palma */
  pulgar: number;
  oposicion?: number;
  /** separación lateral de los dedos (−1..1) */
  abre?: number;
};

// ángulos máximos por articulación (radianes), dentro del rango anatómico: MCP 90°, PIP 100°, DIP 70°
const MAX = [1.5, 1.7, 1.2];

type Reposo = Map<string, {p: THREE.Vector3; q: THREE.Quaternion}>;

// Flexión anatómica: cada dedo se dobla en UN plano (el que forman el dedo y la normal de la palma), todas sus
// articulaciones sobre el mismo eje (dedo × palma). Así no hay giros laterales (los dedos «dislocados»).
const aplicarPose = (huesos: Map<string, THREE.Object3D>, reposo: Reposo, lado: Lado, pose: Pose) => {
  const P = new Map<string, THREE.Vector3>();
  const Q = new Map<string, THREE.Quaternion>();
  for (const [n, r] of reposo) { P.set(n, r.p.clone()); Q.set(n, r.q.clone()); }
  const palma = V3(lado === 'right' ? -1 : 1, 0, 0); // la palma: −X en la derecha (el dorso es el +Y local de la muñeca)
  const doblar = (cadena: string[], desde: number, angulos: number[], abre = 0, hacia = palma) => {
    const b0 = P.get(cadena[desde + 1])!.clone().sub(P.get(cadena[desde])!).normalize();
    const eje = new THREE.Vector3().crossVectors(b0, hacia).normalize();
    for (let k = desde; k < cadena.length - 1; k++) {
      let R = new THREE.Quaternion().setFromAxisAngle(eje, angulos[k - desde] ?? 0);
      if (k === desde && abre) R = new THREE.Quaternion().setFromAxisAngle(palma, abre).multiply(R);
      const piv = P.get(cadena[k])!.clone();
      for (let j = k; j < cadena.length; j++) {
        const n = cadena[j];
        if (j > k) P.set(n, P.get(n)!.clone().sub(piv).applyQuaternion(R).add(piv));
        Q.set(n, R.clone().multiply(Q.get(n)!));
      }
    }
  };
  const lado1 = lado === 'right' ? -1 : 1;
  DEDOS.forEach((d, i) => {
    const f = Math.min(1, Math.max(0, pose.dedos[i]));
    // la falange distal sigue a la media (como en una mano real: PIP y DIP van acopladas)
    doblar(FALANGES.map((x) => `${d}-${x}`), 1, [MAX[0] * f, MAX[1] * f, MAX[2] * f * 0.9], (pose.abre ?? 0) * (i - 1.5) * 0.1 * lado1);
  });
  const t = Math.min(1, Math.max(0, pose.pulgar));
  // el pulgar se cierra hacia la palma y cruzando hacia el meñique (+Z en el modelo), por encima de los dedos
  doblar(PULGAR, 0, [0.25 * t + 0.45 * (pose.oposicion ?? 0), 0.55 * t, 0.75 * t], 0, palma.clone().multiplyScalar(0.55).add(V3(0, 0, 1)).normalize());
  for (const [n, h] of huesos) {
    const p = P.get(n), q = Q.get(n);
    if (p && q) { h.position.copy(p); h.quaternion.copy(q); }
  }
};
const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export const useMano = (lado: Lado) => {
  const [g, setG] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender(`mano ${lado}`));
  useEffect(() => {
    cargar(lado).then((esc) => { setG(SkeletonUtils.clone(esc) as THREE.Group); continueRender(handle); });
  }, [lado, handle]);
  return g;
};

// orientación a partir de hacia dónde mira la palma y hacia dónde apuntan los dedos (en el modelo: la palma
// de la derecha mira a −X y la de la izquierda a +X —el pulgar queda de ese lado—; los dedos apuntan a −Y; el índice queda hacia −Z)
export const orientacion = (lado: Lado, palma: THREE.Vector3, dedos: THREE.Vector3) => {
  const ex = palma.clone().normalize().multiplyScalar(lado === 'right' ? -1 : 1);
  const ey = dedos.clone().negate();
  ey.sub(ex.clone().multiplyScalar(ey.dot(ex))).normalize();
  const ez = new THREE.Vector3().crossVectors(ex, ey);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(ex, ey, ez));
};
const MUNECA: Record<Lado, THREE.Vector3> = {right: new THREE.Vector3(0.039, 0.056, 0.009), left: new THREE.Vector3(-0.037, 0.056, 0.008)};

/** Mano colocada por la muñeca: `muneca` en el mundo, palma y dedos como vectores. */
export const ManoEn: React.FC<{
  lado: Lado; pose: Pose; color: string; muneca: THREE.Vector3; palma: THREE.Vector3; dedos: THREE.Vector3; escala?: number;
}> = ({lado, pose, color, muneca, palma, dedos, escala = 1}) => {
  const q = orientacion(lado, palma, dedos);
  const off = MUNECA[lado].clone().multiplyScalar(-escala);
  return (
    <group position={muneca} quaternion={q}>
      <Mano3D lado={lado} pose={pose} color={color} position={[off.x, off.y, off.z]} scale={escala} />
    </group>
  );
};

export const Mano3D: React.FC<{
  lado: Lado; pose: Pose; color: string; signo?: number;
  position?: [number, number, number]; rotation?: [number, number, number]; scale?: number;
}> = ({lado, pose, color, signo = 1, position, rotation, scale = 1}) => {
  const g = useMano(lado);
  const datos = useMemo(() => {
    if (!g) return null;
    const huesos = new Map<string, THREE.Object3D>();
    const reposo: Reposo = new Map();
    g.traverse((o) => {
      if ((o as THREE.Bone).isBone) { huesos.set(o.name, o); reposo.set(o.name, {p: o.position.clone(), q: o.quaternion.clone()}); }
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) {
        const m = o as THREE.SkinnedMesh;
        m.material = new THREE.MeshToonMaterial({color, gradientMap: rampaToon()});
        m.frustumCulled = false;
      }
    });
    return {huesos, reposo};
  }, [g, color]);
  if (g && datos) aplicarPose(datos.huesos, datos.reposo, lado, pose);
  if (!g) return null;
  return <primitive object={g} position={position} rotation={rotation} scale={scale} />;
};
