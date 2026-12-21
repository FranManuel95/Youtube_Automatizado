// Kit de pintura 2D (reutilizable): da a cualquier dibujo SVG plano volumen, luz con dirección, trazo de brocha y aire entre capas.
// Todo son filtros y gradientes SVG calculados por código: ni imágenes generadas ni 3D.
//
// Uso: <FiltrosPintura p="a" az={225} /> una vez por plano y luego filter="url(#a-vm)" en cada grupo.
//   vs / vm / vg   volumen para piezas pequeñas / medianas / grandes (el brillo cae del lado de la luz; la sombra, fría, del otro)
//   brocha / fina  solo textura de pincel: marcada (fondos, paredes) o muy leve (piel)
//   d4 d10 d24 d50 desenfoques: profundidad de campo, niebla y halos
//   agua           deforma un reflejo; el dibujo se queda quieto y las ondas avanzan (ver `Reflejo`)
//   causticas      red de luz del fondo del agua
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Muneco} from '../short/Muneco';

export const rnd = (i: number) => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
export const n1 = (n: number) => n.toFixed(1);
export const mez = (a: number, b: number, k: number) => a + (b - a) * k;
export const lim = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const suave = (x: number) => { const k = lim(x); return k * k * (3 - 2 * k); };
export const tramo = (f: number, a: number, b: number) => suave((f - a) / (b - a));
/** entra pasándose un poco y vuelve (0 → 1) */
export const rebote = (f: number, a: number, b: number) => { const k = lim((f - a) / (b - a)); return k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(1 - k, 3) * Math.cos(k * 7); };

type RGB = [number, number, number];

const Volumen: React.FC<{id: string; r: number; alto: number; az: number; clara: RGB; sombra: RGB; corte: number; brocha: number; semilla: number}> = (
  {id, r, alto, az, clara, sombra, corte, brocha, semilla}) => {
  // la zona plana recibe 0,75 de luz: ese valor es «neutro» (0,5 en luz fuerte); por encima aclara y por debajo oscurece
  const tabla = (s: number, l: number) => [s, mez(s, 0.5, 0.34), mez(s, 0.5, 0.70), 0.5, l].map((v) => v.toFixed(3)).join(' ');
  return (
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={semilla} result="o" />
      <feDisplacementMap in="SourceGraphic" in2="o" scale={corte} xChannelSelector="R" yChannelSelector="G" result="g" />
      <feGaussianBlur in="g" stdDeviation={r} result="b" />
      <feDiffuseLighting in="b" surfaceScale={alto} diffuseConstant={1} lightingColor="#fff" result="d">
        <feDistantLight azimuth={az} elevation={48.6} />
      </feDiffuseLighting>
      <feComponentTransfer in="d" result="t">
        <feFuncR type="table" tableValues={tabla(sombra[0], clara[0])} />
        <feFuncG type="table" tableValues={tabla(sombra[1], clara[1])} />
        <feFuncB type="table" tableValues={tabla(sombra[2], clara[2])} />
      </feComponentTransfer>
      <feBlend mode="hard-light" in="t" in2="g" result="v" />
      <feTurbulence type="fractalNoise" baseFrequency="0.019 0.034" numOctaves={3} seed={semilla + 7} result="br" />
      <feColorMatrix in="br" values={`${brocha} 0 0 0 ${0.5 - brocha / 2}  ${brocha} 0 0 0 ${0.5 - brocha / 2}  ${brocha} 0 0 0 ${0.5 - brocha / 2}  0 0 0 0 1`} result="bg" />
      <feBlend mode="soft-light" in="bg" in2="v" result="p" />
      <feComposite in="p" in2="g" operator="in" />
    </filter>
  );
};

export const FiltrosPintura: React.FC<{p: string; az?: number; clara?: RGB; sombra?: RGB; brocha?: number}> = (
  {p, az = 225, clara = [0.86, 0.80, 0.62], sombra = [0.13, 0.15, 0.30], brocha = 0.75}) => (
  <defs>
    <Volumen id={`${p}-vs`} r={4} alto={5} {...{az, clara, sombra, brocha}} corte={2} semilla={3} />
    <Volumen id={`${p}-vm`} r={11} alto={13} {...{az, clara, sombra, brocha}} corte={3.5} semilla={5} />
    <Volumen id={`${p}-vg`} r={30} alto={34} {...{az, clara, sombra, brocha}} corte={5} semilla={9} />
    {([['brocha', 1.05, 7], ['fina', 0.42, 3]] as const).map(([n, k, corte]) => (
      <filter key={n} id={`${p}-${n}`} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={4} result="o" />
        <feDisplacementMap in="SourceGraphic" in2="o" scale={corte} xChannelSelector="R" yChannelSelector="G" result="g" />
        <feTurbulence type="fractalNoise" baseFrequency="0.011 0.032" numOctaves={5} seed={11} result="r" />
        <feColorMatrix in="r" values={`${k} 0 0 0 ${0.5 - k / 2}  ${k} 0 0 0 ${0.5 - k / 2}  ${k} 0 0 0 ${0.5 - k / 2}  0 0 0 0 1`} result="rg" />
        <feBlend mode="soft-light" in="rg" in2="g" result="m" />
        <feComposite in="m" in2="g" operator="in" />
      </filter>
    ))}
    {[4, 10, 24, 50].map((d) => (
      <filter key={d} id={`${p}-d${d}`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={d} /></filter>
    ))}
    <filter id={`${p}-agua`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.055" numOctaves={2} seed={8} result="o" />
      <feDisplacementMap in="SourceGraphic" in2="o" scale={70} xChannelSelector="R" yChannelSelector="B" />
    </filter>
    <filter id={`${p}-causticas`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feTurbulence type="turbulence" baseFrequency="0.0068 0.0095" numOctaves={1} seed={21} result="o" />
      {/* las crestas de la turbulencia (valores casi 0) son las líneas de luz */}
      <feColorMatrix in="o" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.88  -6.4 0 0 0 0.92" result="l" />
      <feGaussianBlur in="l" stdDeviation={2.2} />
    </filter>
  </defs>
);

/** lo que hay dentro, reflejado en el agua a partir de y = nivel; las ondas avanzan hacia la cámara sin mover el dibujo */
export const Reflejo: React.FC<{p: string; nivel: number; f: number; op?: number; children: React.ReactNode}> = ({p, nivel, f, op = 0.8, children}) => {
  const id = `${p}-rf${Math.round(nivel)}`;
  const d = f * 2.2;
  return (
    <g clipPath={`url(#${id})`} opacity={op}>
      <defs><clipPath id={id}><rect x={-200} y={nivel} width={1480} height={2400} /></clipPath></defs>
      <g transform={`translate(0 ${n1(d)})`} filter={`url(#${p}-agua)`}>
        <g transform={`translate(0 ${n1(nivel * 2 - d)}) scale(1 -1)`}>{children}</g>
      </g>
    </g>
  );
};

/** haces de luz que bajan por el agua o entran por una ventana (mezcla «pantalla»), con un vaivén muy lento */
export const Haces: React.FC<{p: string; x: number; y: number; f: number; n?: number; largo?: number; abre?: number; dir?: number; op?: number; color?: string}> = (
  {p, x, y, f, n = 8, largo = 1700, abre = 900, dir = -0.25, op = 0.5, color = '#E9FFF2'}) => (
  <g style={{mixBlendMode: 'screen'}} filter={`url(#${p}-d10)`} opacity={op}>
    <defs>
      <linearGradient id={`${p}-hz`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} stopOpacity={0.95} /><stop offset="0.55" stopColor={color} stopOpacity={0.28} /><stop offset="1" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
    {Array.from({length: n}, (_, i) => {
      const u = (i + 0.5) / n - 0.5;
      const vai = Math.sin(f / 34 + i * 1.7) * 26;
      const a = 14 + rnd(i * 3 + 1) * 34, b = a * (2.4 + rnd(i + 8) * 2);
      const x0 = x + u * abre * 0.55, x1 = x + u * abre * 1.5 + dir * largo + vai;
      return <polygon key={i} points={`${n1(x0 - a)},${y} ${n1(x0 + a)},${y} ${n1(x1 + b)},${y + largo} ${n1(x1 - b)},${y + largo}`} fill={`url(#${p}-hz)`}
        opacity={0.45 + 0.55 * (0.5 + 0.5 * Math.sin(f / 21 + i * 2.3))} />;
    })}
  </g>
);

/** motas suspendidas (polvo, polen, sedimento): cada una deriva y titila */
export const Motas: React.FC<{f: number; n?: number; color?: string; semilla?: number; r?: number; vy?: number; vx?: number; y0?: number; y1?: number; op?: number}> = (
  {f, n = 60, color = '#FFFFFF', semilla = 1, r = 4, vy = -0.35, vx = 0.25, y0 = 0, y1 = 1920, op = 0.8}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const al = y1 - y0;
      const x = ((rnd(semilla + i * 2) * 1160 + f * vx * (0.5 + rnd(i)) + Math.sin(f / 30 + i) * 14) % 1160 + 1160) % 1160 - 40;
      const y = y0 + (((rnd(semilla * 5 + i) * al + f * vy * (0.5 + rnd(i + 3) * 1.4)) % al) + al) % al;
      const q = rnd(i * 7 + semilla);
      return <circle key={i} cx={n1(x)} cy={n1(y)} r={n1(r * (0.35 + q * q * 1.6))} fill={color} opacity={op * (0.25 + 0.6 * Math.abs(Math.sin(f / 26 + i * 1.3)))} />;
    })}
  </g>
);

/** acabado de todo el plano: luz de color, viñeta y grano de papel que «respira» a 10 fotogramas por segundo */
export const Acabado: React.FC<{p: string; f: number; luz?: string; lx?: number; ly?: number; opLuz?: number; sombra?: string; vineta?: number; grano?: number}> = (
  {p, f, luz = '#FFE2AE', lx = 0.3, ly = 0.25, opLuz = 0.5, sombra = '#0B1838', vineta = 0.5, grano = 0.16}) => (
  <g>
    <defs>
      <radialGradient id={`${p}-lz`} cx={lx} cy={ly} r={0.85}><stop offset="0" stopColor={luz} stopOpacity={1} /><stop offset="1" stopColor={luz} stopOpacity={0} /></radialGradient>
      <radialGradient id={`${p}-vn`} cx={0.5} cy={0.46} r={0.78}><stop offset="0.52" stopColor={sombra} stopOpacity={0} /><stop offset="1" stopColor={sombra} stopOpacity={1} /></radialGradient>
      <filter id={`${p}-gr`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves={2} seed={Math.floor(f / 3) % 7} />
        <feColorMatrix values="2.6 0 0 0 -0.8  2.6 0 0 0 -0.8  2.6 0 0 0 -0.8  0 0 0 0 1" />
      </filter>
    </defs>
    <rect width={1080} height={1920} fill={`url(#${p}-lz)`} opacity={opLuz} style={{mixBlendMode: 'soft-light'}} />
    <rect width={1080} height={1920} fill={`url(#${p}-vn)`} opacity={vineta} style={{mixBlendMode: 'multiply'}} />
    <rect width={1080} height={1920} filter={`url(#${p}-gr)`} opacity={grano} style={{mixBlendMode: 'soft-light'}} />
  </g>
);

/** brazo o pierna de dos huesos que se afina hacia la punta; `codo` = cuánto se dobla (con signo) */
export const Miembro: React.FC<{a: [number, number]; b: [number, number]; codo?: number; g0: number; g1: number; fill: string}> = ({a, b, codo = 0, g0, g1, fill}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  const nx = -dy / l, ny = dx / l;
  const m: [number, number] = [(a[0] + b[0]) / 2 + nx * codo, (a[1] + b[1]) / 2 + ny * codo];
  const izq: string[] = [], der: string[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, q = 1 - t;
    const x = q * q * a[0] + 2 * q * t * (m[0] * 2 - (a[0] + b[0]) / 2) + t * t * b[0], y = q * q * a[1] + 2 * q * t * (m[1] * 2 - (a[1] + b[1]) / 2) + t * t * b[1];
    const tx = 2 * q * (m[0] * 2 - (a[0] + b[0]) / 2 - a[0]) + 2 * t * (b[0] - m[0] * 2 + (a[0] + b[0]) / 2);
    const ty = 2 * q * (m[1] * 2 - (a[1] + b[1]) / 2 - a[1]) + 2 * t * (b[1] - m[1] * 2 + (a[1] + b[1]) / 2);
    const tl = Math.hypot(tx, ty) || 1, g = mez(g0, g1, t);
    izq.push(`${n1(x - (ty / tl) * g)},${n1(y + (tx / tl) * g)}`);
    der.unshift(`${n1(x + (ty / tl) * g)},${n1(y - (tx / tl) * g)}`);
  }
  return (
    <g fill={fill}>
      <path d={`M${izq.join(' L')} L${der.join(' L')} Z`} />
      <circle cx={a[0]} cy={a[1]} r={g0} /><circle cx={b[0]} cy={b[1]} r={g1} />
    </g>
  );
};

/** pared de sillares: cada piedra con su tono, su canto iluminado arriba y su sombra abajo */
export const Sillares: React.FC<{x: number; y: number; w: number; h: number; tonos: string[]; junta?: string; alto?: number; semilla?: number}> = (
  {x, y, w, h, tonos, junta = '#6E6255', alto = 36, semilla = 1}) => {
  const piedras: React.ReactNode[] = [];
  let yy = y, k = semilla * 100;
  while (yy < y + h - 4) {
    const a = Math.min(alto * (0.82 + rnd(k) * 0.4), y + h - yy);
    let xx = x - rnd(k + 1) * alto;
    while (xx < x + w) {
      const an = alto * (1.0 + rnd(k + 2) * 1.5);
      const x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + an);
      if (x1 - x0 > 5) {
        piedras.push(
          <g key={k}>
            <rect x={n1(x0 + 1.5)} y={n1(yy + 1.5)} width={n1(x1 - x0 - 3)} height={n1(a - 3)} rx={alto * 0.14} fill={tonos[Math.floor(rnd(k + 3) * tonos.length)]} />
            <rect x={n1(x0 + 4)} y={n1(yy + 2.5)} width={n1(Math.max(1, x1 - x0 - 8))} height={alto * 0.10} rx={2} fill="#FFF3DA" opacity={0.18 + rnd(k + 5) * 0.28} />
            <rect x={n1(x0 + 4)} y={n1(yy + a - 3 - alto * 0.14)} width={n1(Math.max(1, x1 - x0 - 8))} height={alto * 0.13} rx={2} fill="#2A2338" opacity={0.16 + rnd(k + 6) * 0.14} />
          </g>);
      }
      xx += an;
      k += 7;
    }
    yy += a;
    k += 13;
  }
  return <g><rect x={x} y={y} width={w} height={h} fill={junta} />{piedras}</g>;
};

// ------------------------------------------------------------------ andar de verdad (siempre hacia la derecha; para ir a la izquierda, scale(-1 1))
// La fase sale de la distancia recorrida, así el pie apoyado queda clavado en el suelo: fase = distancia / (2 · paso).
export type Paso = {cad: [number, number]; rod: [number, number]; tob: [number, number]; ang: number; apoyo: boolean};
/** una pierna en la fase `u` (0 = el talón toca el suelo delante). `paso` = distancia entre pisadas; `alto` = cadera sobre el suelo; `l` = [muslo, espinilla].
 *  Coordenadas con el suelo en y = 0. La rodilla dobla siempre hacia delante. */
export const pierna = (u0: number, paso: number, alto: number, l: [number, number], dx = 0, sube = 20): Paso => {
  const APOYO = 0.62, H = 14, T = 24, K = 9, u = ((u0 % 1) + 1) % 1, r = paso * APOYO;
  const cad: [number, number] = [dx, -alto + 3 * Math.cos(u * 4 * Math.PI)];
  let x: number, y = 0, ang: number;
  if (u < APOYO) {
    const k = u / APOYO;
    x = mez(r, -r, k);
    ang = k < 0.16 ? mez(-17, 0, k / 0.16) : k > 0.58 ? 40 * Math.pow((k - 0.58) / 0.42, 1.35) : 0;
  } else {
    const k = (u - APOYO) / (1 - APOYO);
    x = mez(-r, r, k < 0.5 ? 2 * k * k * 0.9 + k * 0.1 : 1 - 2 * (1 - k) * (1 - k) * 0.9 - (1 - k) * 0.1);
    y = -sube * Math.sin(Math.PI * k);
    ang = mez(40, -17, suave(k * 1.1));
  }
  // el pie gira sobre la punta al despegar y sobre el talón al llegar
  const g = (ang * Math.PI) / 180, px = ang > 0 ? T : -K, vx = -px, vy = -H;
  const tob: [number, number] = [dx + x + px + vx * Math.cos(g) - vy * Math.sin(g), y + vx * Math.sin(g) + vy * Math.cos(g)];
  const ex = tob[0] - cad[0], ey = tob[1] - cad[1], d0 = Math.hypot(ex, ey), d = Math.min(d0, l[0] + l[1] - 0.2);
  const a = (l[0] * l[0] - l[1] * l[1] + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l[0] * l[0] - a * a));
  return {cad, rod: [cad[0] + (ex / d0) * a + (ey / d0) * h, cad[1] + (ey / d0) * a - (ex / d0) * h], tob, ang, apoyo: u < APOYO};
};
/** dibuja la pierna: piel o media, pernera hasta `pernera` (0..1 del muslo; 0 = sin pernera) y zapato que rueda con el pie */
export const Pierna: React.FC<{p: string; q: Paso; g?: [number, number, number]; piel: string; media?: string; pantalon?: string; pernera?: number; zapato: string; zesc?: number}> = (
  {p, q, g = [17, 13, 9], piel, media, pantalon, pernera = 0, zapato, zesc = 1}) => (
  <g>
    <g filter={`url(#${p}-vs)`}>
      <Miembro a={q.cad} b={q.rod} g0={g[0]} g1={g[1]} fill={piel} />
      <Miembro a={q.rod} b={q.tob} g0={g[1]} g1={g[2]} fill={piel} />
      {media && <Miembro a={[mez(q.rod[0], q.tob[0], 0.5), mez(q.rod[1], q.tob[1], 0.5)]} b={q.tob} g0={(g[1] + g[2]) / 2 + 1.5} g1={g[2] + 1.5} fill={media} />}
    </g>
    {pantalon && pernera > 0 && <g filter={`url(#${p}-vs)`}><Miembro a={q.cad} b={[mez(q.cad[0], q.rod[0], pernera), mez(q.cad[1], q.rod[1], pernera)]} g0={g[0] + 6} g1={g[1] + 8} fill={pantalon} /></g>}
    <g transform={`translate(${n1(q.tob[0])} ${n1(q.tob[1])}) rotate(${n1(q.ang)}) scale(${zesc})`} filter={`url(#${p}-vs)`}>
      <path d="M-12,-9 L-15,8 Q-15,14 -8,14 L29,14 Q38,13 35,5 Q30,-3 14,-6 L11,-11 Q0,-14 -12,-9 Z" fill={zapato} />
    </g>
  </g>
);

// ------------------------------------------------------------------ capas: lo pintado y las mascotas de siempre
// Decisión del usuario (21-dic): Chispa, Topo y Bit se quedan como siempre (contorno y color plano, `Muneco`); la pintura es solo para el mundo.
// Orden: capa pintada de atrás (con su `Acabado`) → mascotas → capa pintada de delante. Los filtros de la primera capa sirven para todas.
export const Pintado: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{filter: 'saturate(1.22) contrast(1.06)'}}><svg viewBox="0 0 1080 1920" width={1080} height={1920}>{children}</svg></AbsoluteFill>
);
/** mascota de siempre con su propio reloj: `ade` fotogramas de adelanto para que no parpadeen todas a la vez (las marcas siguen en el tiempo del plano) */
export const Mascota: React.FC<React.ComponentProps<typeof Muneco> & {ade?: number}> = ({ade = 0, acciones = [], visemas, envolvente, ...r}) => (
  <Sequence from={-ade} layout="none">
    <Muneco {...r} acciones={acciones.map((q, i) => (i ? {...q, f: q.f + ade} : q))} visemas={visemas && ' '.repeat(ade) + visemas}
      envolvente={envolvente && [...Array(ade).fill(0), ...envolvente]} />
  </Sequence>
);
/** sílabas (una letra por boca) repartidas en los fotogramas [a, b) → visemas y volumen para `Muneco` */
export const habla = (bocas: string, a: number, b: number, total: number) => {
  const v = Array.from({length: total}, (_, i) => (i >= a && i < b ? bocas[Math.floor(((i - a) / (b - a)) * bocas.length)] : ' '));
  return {visemas: v.join(''), envolvente: v.map((q) => (q === ' ' || q === 'M' ? 0 : 0.7))};
};

/** lo que recibe cada plano pintado de un episodio (`pintados`): fotograma del plano, duración y las voces recortadas a ese plano */
export type Voz = {visemas?: string; envolvente?: number[]};
export type PropsPlano = {f: number; dur: number; voz: Partial<Record<'chispa' | 'topo' | 'bit', Voz>>};
/** mezcla de dos colores #RRGGBB */
export const tinte = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(mez(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), lim(k))).toString(16).padStart(2, '0')).join('');
