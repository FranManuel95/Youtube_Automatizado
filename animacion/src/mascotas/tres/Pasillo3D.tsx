// Pasillo del barco volcado en 3D (Short 23): como en un videojuego, sin IA —geometría sencilla, manos con
// esqueleto, sombreado plano de 3 tonos (cel shading), contorno de tinta y una luz de foco real que sale de la
// linterna: solo se ve lo que toca el haz. El barco está boca abajo: la rejilla del suelo queda arriba y las
// lámparas del techo abajo.
// Tiempos (fotogramas relativos): tm = desde que la luz encuentra la mano · ta = desde que la mano agarra.
// Planos: hasta ta−1, plano subjetivo por encima del hombro del buzo; desde ta, primer plano de las manos.
import React, {useMemo} from 'react';
import {Easing, interpolate} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {ManoEn, rampaToon} from './Mano3D';
import {Contorno} from './contorno';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const lerpV = (a: THREE.Vector3, b: THREE.Vector3, t: number) => a.clone().lerp(b, t);

const Toon: React.FC<{color: string; emisivo?: string}> = ({color, emisivo}) => (
  <meshToonMaterial color={color} gradientMap={rampaToon()} emissive={emisivo ?? '#000000'} />
);

// caja con material toon
const Caja: React.FC<{p: [number, number, number]; s: [number, number, number]; color: string; r?: [number, number, number]; emisivo?: string}> = ({p, s, color, r, emisivo}) => (
  <mesh position={p} rotation={r}><boxGeometry args={s} /><Toon color={color} emisivo={emisivo} /></mesh>
);

// cilindro entre dos puntos
const Barra: React.FC<{a: THREE.Vector3; b: THREE.Vector3; r: number; r2?: number; color: string; emisivo?: string; seg?: number}> = ({a, b, r, r2, color, emisivo, seg = 24}) => {
  const d = b.clone().sub(a);
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
  return (
    <mesh position={a.clone().add(b).multiplyScalar(0.5)} quaternion={q}>
      <cylinderGeometry args={[r2 ?? r, r, d.length(), seg]} />
      <Toon color={color} emisivo={emisivo} />
    </mesh>
  );
};

// el pasillo: x ∈ [−0.8, 0.8], y ∈ [−1.05, 1.05], z de +1 a −9 (boca abajo)
const ANCHO = 0.8, ALTO = 1.05;
const Pasillo: React.FC<{f: number}> = ({f}) => {
  const pared = '#6E9AA4', paredOsc = '#557E89';
  return (
    <group>
      {/* arriba: el suelo de rejilla (el barco está volcado) */}
      <Caja p={[0, ALTO + 0.02, -4]} s={[ANCHO * 2, 0.04, 10]} color="#4E7581" />
      {Array.from({length: 26}, (_, i) => <Caja key={i} p={[0, ALTO - 0.01, 0.8 - i * 0.38]} s={[ANCHO * 2, 0.03, 0.05]} color="#35545E" />)}
      {/* abajo: el techo con las lámparas */}
      <Caja p={[0, -ALTO - 0.02, -4]} s={[ANCHO * 2, 0.04, 10]} color="#7FA6AE" />
      {[-0.6, -2.6, -4.6, -6.6].map((z) => (
        <group key={z}>
          <Caja p={[0, -ALTO + 0.05, z]} s={[0.36, 0.08, 1.0]} color="#C9D6D2" />
          <Caja p={[0, -ALTO + 0.1, z]} s={[0.22, 0.03, 0.9]} color="#F3F7EC" />
        </group>
      ))}
      {/* tuberías por la esquina */}
      <Barra a={V(-ANCHO + 0.1, -ALTO + 0.12, 1)} b={V(-ANCHO + 0.1, -ALTO + 0.12, -9)} r={0.06} color="#9C7650" />
      <Barra a={V(-ANCHO + 0.24, -ALTO + 0.08, 1)} b={V(-ANCHO + 0.24, -ALTO + 0.08, -9)} r={0.035} color="#7C8A90" />
      {/* pared izquierda con una puerta cerrada y su ojo de buey */}
      <Caja p={[-ANCHO - 0.02, 0, -4]} s={[0.04, ALTO * 2, 10]} color={pared} />
      <Caja p={[-ANCHO + 0.01, -0.1, -2.6]} s={[0.03, 1.8, 0.8]} color="#86A9B0" />
      <mesh position={[-ANCHO + 0.035, -0.35, -2.6]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.13, 0.03, 12, 32]} /><Toon color="#B49A52" />
      </mesh>
      <mesh position={[-ANCHO + 0.03, -0.35, -2.6]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.13, 32]} /><meshBasicMaterial userData={{outlineParameters: {visible: false}}} color="#0B1820" />
      </mesh>
      {/* cartel de salida, boca abajo */}
      <group position={[-ANCHO + 0.03, 0.75, -1.4]} rotation={[0, Math.PI / 2, Math.PI]}>
        <mesh><planeGeometry args={[0.34, 0.14]} /><meshBasicMaterial userData={{outlineParameters: {visible: false}}} color="#2E9E5B" /></mesh>
        <mesh position={[0, 0, 0.001]}><planeGeometry args={[0.18, 0.03]} /><meshBasicMaterial userData={{outlineParameters: {visible: false}}} color="#FFFFFF" /></mesh>
      </group>
      {/* pared derecha con la puerta abierta (z de −1.2 a −2.0): detrás, negro */}
      <Caja p={[ANCHO + 0.02, 0, 0.0]} s={[0.04, ALTO * 2, 2.4]} color={paredOsc} />
      <Caja p={[ANCHO + 0.02, 0, -5.5]} s={[0.04, ALTO * 2, 7]} color={paredOsc} />
      <Caja p={[ANCHO + 0.02, -0.92, -1.6]} s={[0.04, 0.26, 0.8]} color={paredOsc} />
      <Caja p={[ANCHO + 0.5, 0, -1.6]} s={[0.02, ALTO * 2, 1.2]} color="#050A10" />
      {/* marco de la puerta */}
      <Caja p={[ANCHO, 0.1, -1.2]} s={[0.06, 1.95, 0.05]} color="#3E5C66" />
      <Caja p={[ANCHO, 0.1, -2.0]} s={[0.06, 1.95, 0.05]} color="#3E5C66" />
      {/* una silla flotando, volcada */}
      <group position={[0.15, 0.25 + Math.sin(f / 30) * 0.04, -3.4]} rotation={[2.9 + Math.sin(f / 40) * 0.1, 0.5, 0.3]}>
        <Caja p={[0, 0, 0]} s={[0.42, 0.05, 0.42]} color="#A5793E" />
        <Caja p={[0, 0.25, -0.19]} s={[0.42, 0.45, 0.04]} color="#A5793E" />
        {[[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].map(([x, z], i) => <Caja key={i} p={[x, -0.22, z]} s={[0.03, 0.42, 0.03]} color="#3A3A40" />)}
      </group>
      {/* fondo */}
      <Caja p={[0, 0, -9]} s={[ANCHO * 2, ALTO * 2, 0.05]} color="#2C4A54" />
    </group>
  );
};

// cono de luz visible (aditivo, se desvanece con la distancia y en los bordes)
const Haz: React.FC<{origen: THREE.Vector3; dir: THREE.Vector3; largo: number; abre: number}> = ({origen, dir, largo, abre}) => {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: {uColor: {value: new THREE.Color('#FFF3CF')}},
    userData: {outlineParameters: {visible: false}},
    vertexShader: `varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){ vT = 0.5 - position.y / ${largo.toFixed(3)}; vec4 mv = modelViewMatrix * vec4(position,1.0);
      vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uColor; varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){ float borde = pow(abs(dot(vN, vV)), 1.6); float a = 0.20 * (1.0 - vT) * (1.0 - vT) * borde;
      gl_FragColor = vec4(uColor * a, a); }`,
  }), [largo]);
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, -1, 0), dir.clone().normalize());
  const centro = origen.clone().add(dir.clone().normalize().multiplyScalar(largo / 2));
  return (
    <mesh position={centro} quaternion={q} material={mat}>
      <cylinderGeometry args={[0.025, Math.tan(abre) * largo, largo, 48, 1, true]} />
    </mesh>
  );
};

// motas en suspensión
const Motas: React.FC<{f: number}> = ({f}) => {
  const pts = useMemo(() => Array.from({length: 260}, (_, i) => {
    const h = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
    return [h(1) * 1.5 - 0.75, h(2) * 2 - 1, -h(3) * 6 + 0.4, h(4)];
  }), []);
  const pos = new Float32Array(pts.length * 3);
  pts.forEach(([x, y, z, s], i) => {
    pos[i * 3] = x + Math.sin(f / 50 + s * 6) * 0.03;
    pos[i * 3 + 1] = ((y + f * 0.0015 * (0.5 + s) + 1) % 2) - 1;
    pos[i * 3 + 2] = z;
  });
  return (
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial userData={{outlineParameters: {visible: false}}} color="#CFE6EE" size={0.006} transparent opacity={0.55} />
    </points>
  );
};

const Camara: React.FC<{pos: THREE.Vector3; mira: THREE.Vector3; fov: number}> = ({pos, mira, fov}) => {
  const {camera} = useThree();
  camera.position.copy(pos);
  camera.lookAt(mira);
  (camera as THREE.PerspectiveCamera).fov = fov;
  camera.updateProjectionMatrix();
  return null;
};

const Escena: React.FC<{f: number; tm: number; ta: number; quieto?: boolean}> = ({f, tm, ta, quieto}) => {
  const {scene} = useThree();
  scene.fog = useMemo(() => new THREE.FogExp2('#06141B', 0.22), []);
  scene.background = useMemo(() => new THREE.Color('#06141B'), []);
  // --- la linterna: barre buscando y se queda fija en la puerta cuando aparece la mano
  const fija = tm < 0 ? 0 : interpolate(tm, [0, 14], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const acerca = tm < 0 ? 0 : interpolate(tm, [0, 40], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const barre = quieto ? 0.15 : 0.28 * Math.sin(f / 24) + 0.06 * Math.sin(f / 9);
  const primer = ta >= 0; // desde que agarra: corte a primer plano de las manos (encuadre propio)
  const EB = 1.12;
  const sale = tm < 0 ? 0 : interpolate(tm, [6, 26], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const lanza = ta < 0 ? 0 : interpolate(ta, [0, 7], [0, 1], {...cl, easing: Easing.out(Easing.back(1.3))});
  const cierre = ta < 0 ? 0.12 : interpolate(ta, [3, 10], [0.12, 1], cl);
  const temb = ta >= 0 ? Math.sin(f * 1.9) * 0.003 : 0;
  let G: THREE.Vector3, dir: THREE.Vector3, palmaB: THREE.Vector3, dedosB: THREE.Vector3, munecaB: THREE.Vector3, codo: THREE.Vector3;
  let mOk: THREE.Vector3, hombroOk: THREE.Vector3, palmaOk: THREE.Vector3, dedosOk: THREE.Vector3;
  let camPos: THREE.Vector3, camMira: THREE.Vector3;
  if (!primer) {
    // plano subjetivo: G = centro de la linterna dentro del puño; el guante con la palma a la izquierda y los
    // nudillos arriba; la linterna cruza el puño del índice al meñique y el antebrazo baja fuera de cuadro
    G = V(0.1, -0.2, lerpV(V(0, 0, 0.1), V(0, 0, -0.45), acerca).z).add(V(0, Math.sin(f / 13) * 0.01, 0));
    const objetivoBusca = V(barre * 1.6, -0.1 + 0.12 * Math.sin(f / 31), -3.5);
    const puerta = V(0.3, -0.02, -1.15); // donde espera la mano, en la boca de la puerta
    dir = lerpV(objetivoBusca, puerta, fija).sub(G).normalize();
    palmaB = new THREE.Vector3().crossVectors(V(0, 1, 0), dir).normalize();
    dedosB = new THREE.Vector3().crossVectors(dir, palmaB).normalize();
    munecaB = G.clone().sub(dedosB.clone().multiplyScalar(0.075 * EB)).sub(palmaB.clone().multiplyScalar(0.03 * EB));
    codo = munecaB.clone().add(V(0.06, -0.42, 0.22));
    // la mano de Okene sale de la puerta y espera en la luz, con la palma hacia la linterna
    mOk = lerpV(V(ANCHO + 0.35, 0.05, -1.6), V(0.3, -0.04, -1.05), sale).add(V(0, Math.sin(f / 7) * 0.006, 0));
    hombroOk = V(ANCHO + 0.9, 0.25, -1.75);
    palmaOk = V(-0.4, -0.2, 1).normalize();
    dedosOk = mOk.clone().sub(hombroOk).normalize();
    camPos = V(0.02, -0.02, 0.75 - acerca * 0.3);
    camMira = V(0.05, -0.08, -1.2);
  } else {
    // primer plano: el antebrazo del buzo en horizontal (hacia la izquierda), el guante con la palma arriba y la
    // linterna apuntando al fondo del pasillo; la mano de Okene cae desde arriba y rodea el antebrazo
    const O = V(0.08, -0.18, -0.25);
    dedosB = V(1, -0.08, 0).normalize();
    palmaB = V(0, 1, 0.12).normalize();
    dir = new THREE.Vector3().crossVectors(palmaB, dedosB).normalize();
    dir.add(V(0.25, 0.05, 0)).normalize();
    munecaB = O;
    G = munecaB.clone().add(dedosB.clone().multiplyScalar(0.075 * EB)).add(palmaB.clone().multiplyScalar(0.03 * EB));
    codo = O.clone().add(V(-0.55, -0.05, 0.1));
    const eje = codo.clone().sub(munecaB).normalize();
    const agarre = munecaB.clone().add(eje.clone().multiplyScalar(0.12));
    const radial = V(0, 1, 0);
    radial.sub(eje.clone().multiplyScalar(radial.dot(eje))).normalize();
    let tang = new THREE.Vector3().crossVectors(eje, radial).normalize();
    if (tang.z < 0) tang = tang.negate(); // los dedos bajan por la cara que ve la cámara
    const munecaAg = agarre.clone().add(radial.clone().multiplyScalar(0.06)).sub(tang.clone().multiplyScalar(0.04));
    const desde = munecaAg.clone().add(V(0.06, 0.22, -0.2));
    mOk = lerpV(desde, munecaAg, lanza).add(V(temb, 0, 0));
    hombroOk = agarre.clone().add(V(0.25, 0.6, -0.5));
    palmaOk = radial.clone().negate();
    dedosOk = tang;
    const vc = (globalThis as any).__cam as [number, number, number] | undefined;
    camPos = agarre.clone().add(vc ? V(...vc) : V(0.0, 0.24, 0.66)).add(V(Math.sin(f / 17) * 0.004, Math.sin(f / 23) * 0.004, -Math.min(ta, 60) * 0.0012));
    camMira = agarre.clone().lerp(G, 0.4).add(V(0, 0.1, 0));
  }
  const lente = G.clone().add(dir.clone().multiplyScalar(0.12));
  const cola = G.clone().add(dir.clone().multiplyScalar(-0.09));
  const eje = codo.clone().sub(munecaB).normalize();
  const dirOk = mOk.clone().sub(hombroOk).normalize();
  return (
    <>
      <Camara pos={camPos} mira={camMira} fov={primer ? 38 : 52} />
      <ambientLight color="#2B4E63" intensity={1.3} />
      <hemisphereLight args={['#16323F', '#050B10', 0.4]} />
      <SpotFoco lente={lente} objetivo={lente.clone().add(dir)} />
      <pointLight position={lente.clone().add(dir.clone().multiplyScalar(-0.02))} color="#FFF0C8" intensity={0.12} distance={0.5} decay={2} />
      {primer ? <pointLight position={camPos.clone().add(V(-0.1, 0.15, -0.1))} color="#9FC4D4" intensity={0.5} distance={2} decay={2} /> : null}
      {primer ? <pointLight position={lente.clone().add(dir.clone().multiplyScalar(-0.15)).add(V(0, 0.1, 0.1))} color="#FFE2A8" intensity={0.07} distance={0.6} decay={2} /> : null}
      <Pasillo f={f} />
      <Motas f={f} />
      {/* el buzo: antebrazo de neopreno, puño del traje, guante amarillo, linterna */}
      <Barra a={codo} b={munecaB} r={0.05} r2={0.04} color="#1C2027" />
      <Barra a={munecaB.clone().add(eje.clone().multiplyScalar(0.025))} b={munecaB.clone().add(eje.clone().multiplyScalar(0.07))} r={0.046} color="#2F6E9B" />
      <Barra a={cola} b={lente.clone().add(dir.clone().multiplyScalar(-0.04))} r={0.02} color="#3A404B" />
      <Barra a={lente.clone().add(dir.clone().multiplyScalar(-0.045))} b={lente} r={0.026} r2={0.032} color="#1D2026" />
      <mesh position={lente.clone().add(dir.clone().multiplyScalar(0.002))} quaternion={new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), dir)}>
        <circleGeometry args={[0.03, 32]} /><meshBasicMaterial userData={{outlineParameters: {visible: false}}} color="#FFF8DC" />
      </mesh>
      <ManoEn lado="right" color="#E1B23E" escala={EB} muneca={munecaB} palma={palmaB} dedos={dedosB}
        pose={{dedos: [0.72, 0.76, 0.8, 0.84], pulgar: 1, oposicion: 0.8}} />
      {/* Okene: antebrazo desde la puerta y la mano */}
      {sale > 0 ? (
        <group>
          <Barra a={hombroOk} b={mOk.clone().add(dirOk.clone().multiplyScalar(-0.02))} r={0.045} r2={0.038} color="#4A2A19" />
          <ManoEn lado="left" color="#5A341F" escala={1.05} muneca={mOk} palma={palmaOk} dedos={dedosOk}
            pose={{dedos: [cierre, cierre * 1.05, cierre * 1.1, cierre * 1.15].map((x) => Math.min(1, x)) as [number, number, number, number], pulgar: cierre * 0.9, oposicion: 0.6, abre: primer ? 0.6 * (1 - lanza) : 1}} />
        </group>) : null}
      <Haz origen={lente} dir={dir} largo={3.2} abre={0.2} />
    </>
  );
};

const SpotFoco: React.FC<{lente: THREE.Vector3; objetivo: THREE.Vector3}> = ({lente, objetivo}) => {
  const luz = useMemo(() => {
    const l = new THREE.SpotLight('#FFF1CC', 30, 9, 0.3, 0.5, 1.2);
    return l;
  }, []);
  luz.position.copy(lente);
  luz.target.position.copy(objetivo);
  luz.target.updateMatrixWorld();
  return (
    <>
      <primitive object={luz} />
      <primitive object={luz.target} />
    </>
  );
};

export const Pasillo3D: React.FC<{f: number; tm: number; ta: number; quieto?: boolean}> = (p) => (
  <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', inset: 0}} gl={{antialias: true}}>
    <Escena {...p} />
    <Contorno grosor={0.0035} />
  </ThreeCanvas>
);
