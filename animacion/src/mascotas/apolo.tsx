// Piezas del Short 19 v2 (Apolo 13, abril de 1970: el «buzón» de cinta que salvó a los tres astronautas),
// reutilizables para historias del espacio y de ingenio a bordo:
//   cosmos        · fondo de espacio (mundo): estrellas en 3 capas con paralaje, la Tierra y la Luna
//   apolo         · la nave (mundo): módulo lunar + nave de mando + módulo de servicio. de/a/dur = viaja por el plano;
//                   explota = salta el panel del módulo de servicio y sale una nube de gas; roto = el panel ya falta;
//                   luces 'lm' = la nave grande a oscuras y el módulo lunar encendido (apaga = transición);
//                   traslado = tres cascos pasan por el túnel al módulo lunar; sin_servicio = solo mando + lunar;
//                   separa = el módulo lunar se suelta y se aleja; rotulo = etiqueta encima de la nave
//   cabina_lm     · cabina del módulo lunar (mundo): ventanas triangulares con la Tierra, panel, barra de CO₂,
//                   luz MASTER ALARM; co2 (0-1), co2_sube / co2_baja = la barra sube a rojo o baja a verde;
//                   alarma / alarma_desde / alarma_fin; luz oscura · encendida (enciende = transición);
//                   buzon = el buzón flota en la cabina (conectado = con la manguera al panel)
//   buzon         · inserto (pantalla, a sangre): el adaptador se monta por capas (pasos = 4 marcas: cartón, bolsa,
//                   cinta, manguera) con las fichas de cada paso; rotulo = título final («EL BUZÓN»)
//   filtros       · filtros de aire (mundo): redondo (módulo lunar) · cuadrados (de sobra en la nave grande) ·
//                   encaje (choca = el cuadrado choca contra el hueco redondo y rebota) · icono (pantalla: ■ ≠ ●)
//   tripulacion   · ficha (pantalla): 2-3 iconos de astronauta; tercera = el 3.º aparece en rojo; verdes = todos a
//                   salvo; plazo + icono reloj/calendario
//   control_mision· sala de control de Houston en 1970 (mundo): pantallas, consolas, gente en silueta y una mesa a la
//                   que caen los objetos (caen = 4 marcas: cinta, bolsas, cartón, manguera)
//   radio_houston · inserto (pantalla): ondas de radio desde Houston hasta la nave
//   amerizaje     · la cápsula con tres paracaídas cae al mar al amanecer (mundo); cae = marca del chapuzón
// Todo vectorial y determinista, sin IA. Los astronautas y la gente de Houston son siluetas sin rasgos (personas reales).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {TINTA, cl} from './piezas';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number) => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const aparece = (t: number, d = 8) => (t < 0 ? 0 : interpolate(t, [0, d * 0.6, d], [0, 1.12, 1], cl));
const NS = {vectorEffect: 'non-scaling-stroke' as const};

type Vec = [number, number];
export type ElementoApolo =
  | {tipo: 'cosmos'; tierra?: [number, number, number] | null; luna?: [number, number, number] | null; deriva?: number}
  | {tipo: 'apolo'; x?: number; y?: number; de?: Vec; a?: Vec; dur?: number; esc?: number; rot?: number; explota?: Marca; roto?: boolean;
     luces?: 'todo' | 'lm'; apaga?: Marca; traslado?: Marca; sin_servicio?: boolean; separa?: Marca; rotulo?: string; rotulo_t?: Marca; rotulo_dy?: number}
  | {tipo: 'cabina_lm'; luz?: 'oscura' | 'encendida'; enciende?: Marca; alarma?: boolean; alarma_desde?: Marca; alarma_fin?: Marca;
     co2?: number; co2_sube?: Marca; co2_baja?: Marca; buzon?: boolean; conectado?: boolean; fase?: number}
  | {tipo: 'buzon'; pasos?: Marca[]; rotulo?: string; rotulo_t?: Marca}
  | {tipo: 'filtros'; modo: 'redondo' | 'cuadrados' | 'encaje' | 'icono'; choca?: Marca; etiqueta?: string; y?: number}
  | {tipo: 'tripulacion'; n?: number; tercera?: Marca; verdes?: boolean; plazo?: string; icono?: 'reloj' | 'calendario' | 'ninguno';
     plazo_t?: Marca; y?: number; aparece_t?: Marca}
  | {tipo: 'control_mision'; caen?: Marca[]}
  | {tipo: 'radio_houston'}
  | {tipo: 'amerizaje'; cae?: Marca};

export const TIPOS_APOLO = new Set(['cosmos', 'apolo', 'cabina_lm', 'buzon', 'filtros', 'tripulacion', 'control_mision', 'radio_houston', 'amerizaje']);
export const MUNDO_APOLO = new Set(['cosmos', 'apolo', 'cabina_lm', 'filtros', 'control_mision', 'amerizaje']);

export type CtxApolo = {R: (m: string) => number};
const tDe = (f: number, c: CtxApolo, m?: Marca) => (m === undefined ? -1e6 : f - c.R(m));

// ---------- estrellas, Tierra y Luna ----------
const Estrellas: React.FC<{f: number; deriva?: number; semilla?: number; n?: number; alto?: number}> = ({f, deriva = 1, semilla = 0, n = 1, alto = 1960}) => (
  <g>
    {[[90, 0.12, 1.6, 0.55], [50, 0.3, 2.4, 0.75], [22, 0.65, 3.4, 0.95]].map(([cuantas, vel, r, op], capa) => (
      <g key={capa}>
        {Array.from({length: Math.round(cuantas * n)}, (_, i) => {
          const k = i + capa * 1000 + semilla * 97;
          const x = ((rnd(k) * 1200 + f * vel * deriva) % 1200 + 1200) % 1200 - 60;
          const y = rnd(k + 0.5) * alto - 20;
          const brillo = op * (0.65 + 0.35 * Math.sin(f / (9 + (i % 7)) + k));
          return <circle key={i} cx={x} cy={y} r={r * (0.7 + 0.6 * rnd(k + 0.3))} fill="#F4F7FF" opacity={brillo} />;
        })}
      </g>
    ))}
  </g>
);

const CONTINENTES = [
  'M-0.62,-0.52 C-0.34,-0.72 0.06,-0.6 0.02,-0.32 C-0.02,-0.1 -0.3,-0.02 -0.34,0.2 C-0.38,0.44 -0.58,0.32 -0.68,0.06 C-0.78,-0.18 -0.76,-0.4 -0.62,-0.52 Z',
  'M0.3,-0.2 C0.5,-0.32 0.74,-0.18 0.7,0.06 C0.66,0.3 0.44,0.5 0.3,0.66 C0.2,0.76 0.1,0.62 0.16,0.42 C0.22,0.2 0.12,0 0.3,-0.2 Z',
  'M-0.2,0.5 C-0.06,0.44 0.04,0.58 -0.04,0.7 C-0.12,0.8 -0.26,0.72 -0.2,0.5 Z',
];
export const Tierra: React.FC<{x: number; y: number; r: number; f: number; id: string; giro?: number}> = ({x, y, r, f, id, giro = 0.0015}) => {
  const off = ((f * giro) % 2.6 + 2.6) % 2.6;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-oc`} cx="38%" cy="34%" r="70%"><stop offset="0" stopColor="#5DB0FF" /><stop offset="0.6" stopColor="#2566CC" /><stop offset="1" stopColor="#0D2C6E" /></radialGradient>
        <radialGradient id={`${id}-som`} cx="30%" cy="30%" r="95%"><stop offset="0.5" stopColor="#020617" stopOpacity="0" /><stop offset="1" stopColor="#020617" stopOpacity="0.85" /></radialGradient>
        <radialGradient id={`${id}-hal`}><stop offset="0.8" stopColor="#7FC4FF" stopOpacity="0.35" /><stop offset="1" stopColor="#7FC4FF" stopOpacity="0" /></radialGradient>
        <clipPath id={`${id}-clip`}><circle cx={x} cy={y} r={r} /></clipPath>
      </defs>
      <circle cx={x} cy={y} r={r * 1.14} fill={`url(#${id}-hal)`} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id}-oc)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {[0, -2.6].map((d) => (
          <g key={d} transform={`translate(${x + (off + d) * r} ${y}) scale(${r})`}>
            {CONTINENTES.map((p, i) => <path key={i} d={p} fill={i === 1 ? '#C9A35B' : '#4F9A4E'} stroke={TINTA} strokeWidth={3} {...NS} />)}
            <path d="M-0.9,-0.3 Q-0.5,-0.42 -0.1,-0.28 M0.1,0.1 Q0.5,0 0.86,0.16 M-0.7,0.44 Q-0.3,0.34 0.1,0.5" stroke="#FFFFFF" strokeWidth={0.07}
              strokeLinecap="round" fill="none" opacity={0.75} />
          </g>
        ))}
        <circle cx={x} cy={y} r={r} fill={`url(#${id}-som)`} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={TINTA} strokeWidth={Math.max(4, r * 0.03)} />
    </g>
  );
};

const Luna: React.FC<{x: number; y: number; r: number; id: string}> = ({x, y, r, id}) => (
  <g>
    <defs><radialGradient id={`${id}-lu`} cx="35%" cy="35%" r="75%"><stop offset="0" stopColor="#E6E8EC" /><stop offset="0.7" stopColor="#B4B9C1" /><stop offset="1" stopColor="#6E737C" /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-lu)`} stroke={TINTA} strokeWidth={Math.max(3, r * 0.04)} />
    {[[-0.35, -0.25, 0.2], [0.25, -0.4, 0.12], [0.3, 0.2, 0.24], [-0.2, 0.4, 0.14], [-0.55, 0.15, 0.09]].map(([a, b, s], i) => (
      <circle key={i} cx={x + a * r} cy={y + b * r} r={s * r} fill="#9EA4AD" stroke="#7E848D" strokeWidth={2} />
    ))}
  </g>
);

const Cosmos: React.FC<{e: Extract<ElementoApolo, {tipo: 'cosmos'}>; f: number}> = ({e, f}) => {
  const t = e.tierra === undefined ? [820, 1520, 270] : e.tierra;
  const l = e.luna === undefined ? [200, 430, 105] : e.luna;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs><radialGradient id="ap-neb" cx="30%" cy="40%" r="80%"><stop offset="0" stopColor="#1A2350" /><stop offset="0.6" stopColor="#0B1030" /><stop offset="1" stopColor="#070B1A" /></radialGradient></defs>
      <rect x={-60} y={-60} width={1200} height={2040} fill="url(#ap-neb)" />
      <Estrellas f={f} deriva={e.deriva ?? 1} />
      {l ? <Luna x={l[0]} y={l[1]} r={l[2]} id="ap-cos" /> : null}
      {t ? <Tierra x={t[0]} y={t[1]} r={t[2]} f={f} id="ap-cos" /> : null}
    </svg>
  );
};

// ---------- la nave (coordenadas locales: proa a la izquierda; el módulo lunar delante) ----------
const PANEL = 'M20,-95 L100,-95 L100,-22 L20,-22 Z';
const Ventana: React.FC<{d: string; luz: number}> = ({d, luz}) => (
  <path d={d} fill={luz > 0.5 ? '#FFE89A' : '#2B3A52'} stroke={TINTA} strokeWidth={4} opacity={1} />
);

const ModuloLunar: React.FC<{luz: number}> = ({luz}) => (
  <g>
    {/* patas plegadas */}
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M-500,${s * 80} L-570,${s * 132} M-520,${s * 40} L-570,${s * 132}`} stroke="#C9CED6" strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={-574} cy={s * 136} rx={20} ry={10} fill="#D8DCE2" stroke={TINTA} strokeWidth={4} />
      </g>
    ))}
    {/* etapa de descenso: caja octogonal dorada */}
    <defs><linearGradient id="ap-oro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C94C" /><stop offset="0.5" stopColor="#D49A2A" /><stop offset="1" stopColor="#A9741E" /></linearGradient></defs>
    <path d="M-525,-50 L-490,-90 L-410,-90 L-375,-50 L-375,50 L-410,90 L-490,90 L-525,50 Z" fill="url(#ap-oro)" stroke={TINTA} strokeWidth={6} />
    <path d="M-505,-60 L-470,-30 L-440,-62 L-405,-34 M-510,20 L-470,44 L-430,14 L-395,40" stroke="#FCE7A0" strokeWidth={3} fill="none" opacity={0.8} />
    {/* etapa de ascenso: facetada */}
    <path d="M-375,-75 L-330,-105 L-275,-95 L-255,-55 L-255,55 L-275,95 L-330,105 L-375,75 Z" fill="#BCC1C9" stroke={TINTA} strokeWidth={6} />
    <path d="M-345,-90 L-300,-82 L-285,-40 L-340,-30 Z M-345,90 L-300,82 L-285,40 L-340,30 Z" fill="#9097A1" stroke={TINTA} strokeWidth={3} />
    <Ventana d="M-352,-58 L-312,-60 L-330,-22 Z" luz={luz} />
    <path d="M-300,-102 L-292,-140" stroke={TINTA} strokeWidth={5} />
    <circle cx={-292} cy={-146} r={10} fill="#E3E6EA" stroke={TINTA} strokeWidth={4} />
    <path d="M-318,96 L-318,118 M-330,110 L-306,110" stroke={TINTA} strokeWidth={5} />
    {luz > 0 ? <circle cx={-331} cy={-46} r={60} fill="url(#ap-brillo)" opacity={luz} /> : null}
  </g>
);

const NaveMando: React.FC<{luz: number}> = ({luz}) => (
  <g>
    <rect x={-255} y={-18} width={32} height={36} fill="#9AA0A8" stroke={TINTA} strokeWidth={5} />
    <defs><linearGradient id="ap-plata" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F6F9" /><stop offset="0.55" stopColor="#C9CFD7" /><stop offset="1" stopColor="#8F96A0" /></linearGradient></defs>
    <path d="M-225,-24 L-95,-95 L-95,95 L-225,24 Z" fill="url(#ap-plata)" stroke={TINTA} strokeWidth={6} />
    <path d="M-200,-28 L-120,-70" stroke="#FFFFFF" strokeWidth={5} opacity={0.7} />
    <Ventana d="M-178,-46 L-158,-56 L-156,-38 L-176,-30 Z" luz={luz} />
    <rect x={-100} y={-95} width={12} height={190} fill="#7A6A55" stroke={TINTA} strokeWidth={4} />
  </g>
);

const ModuloServicio: React.FC<{roto: boolean}> = ({roto}) => (
  <g>
    <path d="M185,-30 L185,30 L275,78 L275,-78 Z" fill="#8E949C" stroke={TINTA} strokeWidth={6} />
    <path d="M200,-28 L262,-62" stroke="#C3C8CF" strokeWidth={5} />
    <rect x={-88} y={-95} width={273} height={190} fill="url(#ap-plata)" stroke={TINTA} strokeWidth={6} />
    {[-50, -10, 130, 160].map((x) => <rect key={x} x={x} y={-95} width={14} height={190} fill="#E9ECF0" stroke="#9AA1AB" strokeWidth={2} />)}
    {[-1, 1].map((s) => <path key={s} d={`M-40,${s * 95} L-40,${s * 118} M-54,${s * 110} L-26,${s * 110}`} stroke={TINTA} strokeWidth={5} />)}
    {/* antena de alta ganancia: brazo y cuatro platos sobre su placa */}
    <path d="M150,95 L172,148" stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
    <path d="M150,95 L172,148" stroke="#C3C8CF" strokeWidth={5} strokeLinecap="round" />
    <rect x={143} y={136} width={58} height={50} rx={8} fill="#5A616B" stroke={TINTA} strokeWidth={4} />
    {[[160, 150], [184, 150], [160, 172], [184, 172]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#E3E6EA" stroke={TINTA} strokeWidth={3} />)}
    {roto
      ? <g>
        <path d="M18,-95 L32,-88 L44,-97 L60,-86 L74,-96 L90,-87 L102,-95 L98,-60 L104,-40 L96,-20 L70,-26 L50,-18 L30,-26 L16,-22 L22,-50 Z" fill="#1E242E" stroke={TINTA} strokeWidth={4} />
        <path d="M34,-70 L86,-70 M34,-48 L86,-48" stroke="#4A5260" strokeWidth={4} />
      </g>
      : <path d={PANEL} fill="#DCE1E7" stroke={TINTA} strokeWidth={4} />}
  </g>
);

const Nave: React.FC<{f: number; luzLM: number; luzCM: number; roto: boolean; sinServicio?: boolean; separa?: number}> = ({f, luzLM, luzCM, roto, sinServicio, separa = -1}) => {
  const s = separa < 0 ? 0 : interpolate(separa, [0, 130], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  return (
    <g>
      <defs><radialGradient id="ap-brillo"><stop offset="0" stopColor="#FFE89A" stopOpacity="0.7" /><stop offset="1" stopColor="#FFE89A" stopOpacity="0" /></radialGradient></defs>
      <g transform={`translate(${-420 * s} ${120 * s}) rotate(${-28 * s} -400 0)`}>
        <ModuloLunar luz={luzLM} />
        {separa >= 0 && separa < 26 ? [0, 1, 2].map((k) => (
          <circle key={k} cx={-262 + separa * 1.5} cy={-40 + k * 40} r={8 + separa * 0.9} fill="#F2F6FF" opacity={Math.max(0, 0.8 - separa / 26)} />
        )) : null}
      </g>
      {!sinServicio ? <ModuloServicio roto={roto} /> : null}
      <NaveMando luz={luzCM} />
      {luzCM < 0.5 ? <path d={sinServicio ? 'M-225,-24 L-95,-95 L-95,95 L-225,24 Z' : 'M-225,-24 L-95,-95 L185,-95 L185,-30 L275,-78 L275,78 L185,30 L185,95 L-95,95 L-225,24 Z'}
        fill="#050914" opacity={0.42 * (1 - luzCM)} /> : null}
      {/* chispa de luz que recorre la nave (vida) */}
      <circle cx={-120 + ((f * 3) % 300)} cy={-80} r={3} fill="#FFFFFF" opacity={0.4} />
    </g>
  );
};

const Apolo: React.FC<{e: Extract<ElementoApolo, {tipo: 'apolo'}>; f: number; en: number; c: CtxApolo}> = ({e, f, en, c}) => {
  const dur = e.dur ?? 150;
  const u = interpolate(f - en, [0, dur], [0, 1], cl);
  const p0 = e.de ?? [e.x ?? 540, e.y ?? 960], p1 = e.a ?? p0;
  let x = lerp(p0[0], p1[0], u), y = lerp(p0[1], p1[1], u);
  const te = tDe(f, c, e.explota);
  const roto = !!e.roto || te >= 0;
  let rot = e.rot ?? 0;
  if (te >= 0) {
    const k = Math.exp(-te / 14);
    x += Math.sin(te * 2.3) * 16 * k;
    y += Math.cos(te * 3.1) * 12 * k;
    rot += 7 * (1 - Math.exp(-te / 50)) * Math.sin(te / 22);
  }
  const ta = tDe(f, c, e.apaga);
  const modoLM = e.luces === 'lm';
  const luzCM = modoLM ? (e.apaga ? interpolate(ta, [0, 12], [1, 0], cl) : 0) : 1;
  const luzLM = modoLM ? (e.apaga ? interpolate(ta, [6, 18], [0, 1], cl) : 1) : 0;
  const esc = e.esc ?? 1;
  const tt = tDe(f, c, e.traslado);
  const tr = tDe(f, c, e.rotulo_t);
  const ops = te >= 0 ? te : -1;
  const dyR = e.rotulo_dy ?? 230; // altura del rótulo sobre la nave (súbelo si el subtítulo lo tapa)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${esc})`}>
        <Nave f={f} luzLM={luzLM} luzCM={luzCM} roto={roto} sinServicio={e.sin_servicio} separa={e.separa ? f - c.R(e.separa) : -1} />
        {/* explosión: destello, panel que sale volando, nube de gas y esquirlas (sin fuego: en el vacío no hay llama) */}
        {ops >= 0 ? (
          <g>
            <circle cx={60} cy={-60} r={interpolate(ops, [0, 6], [20, 220], cl)} fill="#FFFFFF" opacity={interpolate(ops, [0, 3, 10], [1, 0.9, 0], cl)} />
            {ops < 90 ? (
              <g transform={`translate(${60 + ops * 7} ${-60 - ops * 10}) rotate(${ops * 9})`} opacity={interpolate(ops, [60, 90], [1, 0], cl)}>
                <path d="M-40,-36 L40,-36 L40,36 L-40,36 Z" fill="#DCE1E7" stroke={TINTA} strokeWidth={4} />
              </g>) : null}
            {Array.from({length: 46}, (_, k) => {
              const s0 = k * 1.6;
              const t = ops - s0;
              if (t < 0 || t > 70) return null;
              const ang = (-62 + (rnd(k) - 0.5) * 70) * Math.PI / 180;
              const v = 4 + rnd(k + 3) * 5;
              return <circle key={k} cx={60 + Math.cos(ang) * v * t} cy={-60 + Math.sin(ang) * v * t} r={8 + t * (0.9 + rnd(k + 7) * 0.8)}
                fill="#E8F1FF" opacity={Math.max(0, 0.75 - t / 70) * (s0 < 30 ? 1 : 0.6)} />;
            })}
            {Array.from({length: 14}, (_, k) => {
              const ang = rnd(k + 20) * Math.PI * 2;
              const v = 6 + rnd(k + 40) * 8;
              return ops < 80 ? <path key={k} d="M-8,-5 L9,-3 L2,7 Z" fill="#C9CED6" stroke={TINTA} strokeWidth={2}
                transform={`translate(${60 + Math.cos(ang) * v * ops} ${-60 + Math.sin(ang) * v * ops}) rotate(${ops * (10 + k)})`} /> : null;
            })}
          </g>) : null}
        {/* fuga continua de oxígeno por el boquete */}
        {roto && !e.sin_servicio ? Array.from({length: 10}, (_, k) => {
          const t = ((f + k * 9) % 90);
          return <circle key={`fu${k}`} cx={60 + t * 2.4} cy={-60 - t * 3.6} r={6 + t * 0.5} fill="#E8F1FF" opacity={0.35 * (1 - t / 90)} />;
        }) : null}
        {/* tres cascos pasan por el túnel al módulo lunar */}
        {tt >= 0 && tt < 70 ? (
          <g>
            <path d="M-165,0 L-330,-10" stroke="#FFE89A" strokeWidth={10} strokeDasharray="14 10" opacity={interpolate(tt, [0, 8, 55, 70], [0, 0.8, 0.8, 0], cl)} />
            {[0, 1, 2].map((k) => {
              const u2 = interpolate(tt - k * 9, [0, 34], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
              return tt - k * 9 >= 0 && u2 < 1 ? (
                <g key={k} transform={`translate(${lerp(-160, -330, u2)} ${lerp(0, -10, u2) + Math.sin(f / 4 + k) * 4})`}>
                  <circle r={17} fill="#F4F1EA" stroke={TINTA} strokeWidth={4} />
                  <rect x={-11} y={-7} width={22} height={13} rx={6} fill="#2B3A52" />
                </g>) : null;
            })}
          </g>) : null}
      </g>
      {e.rotulo && tr >= 0 ? (
        <g transform={`translate(${x - 120 * esc} ${y - dyR * esc}) scale(${aparece(tr)})`}>
          <rect x={-150} y={-46} width={300} height={80} rx={18} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
          <text x={0} y={16} textAnchor="middle" style={{...fuente, fontSize: 46}} fill={TINTA}>{e.rotulo}</text>
          <path d={`M0,34 L${40 * esc},${(dyR - 80) * esc}`} stroke="#FFE75A" strokeWidth={6} />
        </g>) : null}
    </svg>
  );
};

// ---------- el buzón (local: centrado; ~360 × 300) ----------
const CajaFiltro: React.FC<{w?: number; h?: number; etiqueta?: boolean}> = ({w = 240, h = 180, etiqueta = true}) => {
  const x0 = -w / 2, y0 = -h / 2 + 10, d = 40;
  return (
    <g>
      <path d={`M${x0},${y0} L${x0 + d},${y0 - d} L${x0 + w + d},${y0 - d} L${x0 + w},${y0} Z`} fill="#EEF1F4" stroke={TINTA} strokeWidth={5} />
      <path d={`M${x0 + w},${y0} L${x0 + w + d},${y0 - d} L${x0 + w + d},${y0 + h - d} L${x0 + w},${y0 + h} Z`} fill="#AEB5BF" stroke={TINTA} strokeWidth={5} />
      <rect x={x0} y={y0} width={w} height={h} fill="#D7DCE2" stroke={TINTA} strokeWidth={5} />
      {Array.from({length: 5}, (_, i) => <line key={i} x1={x0 + 14} x2={x0 + w - 14} y1={y0 + 22 + i * (h - 40) / 4} y2={y0 + 22 + i * (h - 40) / 4} stroke="#B3BAC3" strokeWidth={4} />)}
      {etiqueta ? <g><rect x={-62} y={y0 + h / 2 - 20} width={124} height={40} rx={6} fill="#FFFFFF" stroke={TINTA} strokeWidth={3} />
        <text x={0} y={y0 + h / 2 + 11} textAnchor="middle" style={{...fuente, fontSize: 28}} fill={TINTA}>LiOH</text></g> : null}
    </g>
  );
};

const Manguera: React.FC<{d: string; w?: number}> = ({d, w = 34}) => (
  <g>
    <path d={d} stroke={TINTA} strokeWidth={w + 10} fill="none" strokeLinecap="round" />
    <path d={d} stroke="#5C7FA8" strokeWidth={w} fill="none" strokeLinecap="round" />
    <path d={d} stroke="#3B5A80" strokeWidth={w} fill="none" strokeDasharray="5 11" />
  </g>
);

// capas (0-4) con su tiempo desde que aparecen (en fotogramas); manguera = trazado de la manguera (local)
export const Buzon: React.FC<{capas: number[]; manguera?: string}> = ({capas, manguera}) => {
  const s = (k: number) => aparece(capas[k] ?? -1, 7);
  const vis = (k: number) => (capas[k] ?? -1) >= 0;
  const capa = (k: number, hijo: React.ReactNode) => (vis(k) ? <g transform={`scale(${s(k)})`} opacity={Math.min(1, s(k) * 1.4)}>{hijo}</g> : null);
  return (
    <g>
      {vis(4) ? <g opacity={Math.min(1, s(4) * 1.4)}><Manguera d={manguera ?? 'M-90,-150 C-120,-260 -260,-240 -300,-330'} /></g> : null}
      {capa(0, <CajaFiltro />)}
      {capa(1, <g>
        <path d="M-150,-112 L150,-112 L150,128 L-150,128 Z M-110,-80 L-110,96 L110,96 L110,-80 Z" fillRule="evenodd" fill="#C99A5B" stroke={TINTA} strokeWidth={5} />
        {[-130, 130].map((x) => <line key={x} x1={x} y1={-100} x2={x} y2={116} stroke="#A57A41" strokeWidth={3} strokeDasharray="6 6" />)}
        <path d="M-80,-112 L-60,-170 L60,-170 L80,-112 Z" fill="#C99A5B" stroke={TINTA} strokeWidth={5} />
      </g>)}
      {capa(2, <g>
        <path d="M-182,-150 Q-200,10 -170,150 Q0,182 176,152 Q206,0 184,-150 Q0,-186 -182,-150 Z" fill="#EAF4FF" opacity={0.42} stroke="#FFFFFF" strokeWidth={5} />
        <path d="M-150,-120 Q-160,0 -140,110 M120,-130 Q150,-40 140,40" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
      </g>)}
      {capa(3, <g>
        {[[-72, -7], [6, -3], [84, 4]].map(([y, r], i) => (
          <g key={i} transform={`rotate(${r})`}>
            <rect x={-200} y={y - 18} width={400} height={36} fill="#8E959D" stroke={TINTA} strokeWidth={4} />
            <path d={`M-196,${y - 6} L196,${y - 6} M-196,${y + 8} L196,${y + 8}`} stroke="#A9AFB6" strokeWidth={2} />
          </g>
        ))}
        <rect x={-30} y={-180} width={60} height={70} fill="#8E959D" stroke={TINTA} strokeWidth={4} transform="rotate(10)" />
      </g>)}
      {vis(4) ? <g transform={`scale(${s(4)})`}><ellipse cx={-80} cy={-140} rx={34} ry={20} fill="#3B5A80" stroke={TINTA} strokeWidth={5} /></g> : null}
    </g>
  );
};

// ---------- la cabina del módulo lunar (mundo) ----------
const latidoAlarma = (f: number) => Math.pow(Math.abs(Math.sin((f / 30) * Math.PI)), 1.6); // igual que la luz «alarma»
const VENT_I = '90,230 470,190 430,640';
const VENT_D = '610,190 990,230 650,640';

const CabinaLM: React.FC<{e: Extract<ElementoApolo, {tipo: 'cabina_lm'}>; f: number; c: CtxApolo}> = ({e, f, c}) => {
  const ts = tDe(f, c, e.co2_sube), tb = tDe(f, c, e.co2_baja);
  let co2 = e.co2 ?? 0.2;
  if (ts >= 0) co2 = interpolate(ts, [0, 55], [co2, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  if (tb >= 0) co2 = interpolate(tb, [0, 40], [ts >= 0 ? 1 : co2, 0.12], {...cl, easing: Easing.out(Easing.quad)});
  const tad = tDe(f, c, e.alarma_desde), taf = tDe(f, c, e.alarma_fin);
  const alarma = ((e.alarma ?? false) || tad >= 0) && taf < 0;
  const fa = f + (e.fase ?? 0); // misma fase que la MarcaLuz «alarma»
  const p = alarma ? latidoAlarma(fa) : 0;
  const te = tDe(f, c, e.enciende);
  const luz = e.luz === 'encendida' ? 1 : e.enciende ? interpolate(te, [0, 10], [0, 1], cl) : 0;
  const colorCO2 = co2 < 0.45 ? '#3FD07A' : co2 < 0.72 ? '#F2C94C' : '#FF4A3A';
  const bx = 540 + Math.sin(f / 37) * 14, by = 1150 + Math.sin(f / 29 + 1) * 16, brot = Math.sin(f / 45) * 6;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="ap-cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A3A50" /><stop offset="0.5" stopColor="#1B2738" /><stop offset="1" stopColor="#0E1622" /></linearGradient>
        <clipPath id="ap-vi"><polygon points={VENT_I} /></clipPath>
        <clipPath id="ap-vd"><polygon points={VENT_D} /></clipPath>
        <radialGradient id="ap-roja" cx="50%" cy="18%" r="75%"><stop offset="0" stopColor="#FF2A2A" stopOpacity="0.55" /><stop offset="1" stopColor="#FF2A2A" stopOpacity="0" /></radialGradient>
        <radialGradient id="ap-foco" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#9FC3FF" stopOpacity="0.32" /><stop offset="1" stopColor="#9FC3FF" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-60} y={-60} width={1200} height={2040} fill="url(#ap-cab)" />
      {/* ventanas triangulares: espacio y la Tierra */}
      <g clipPath="url(#ap-vi)"><rect x={60} y={160} width={440} height={500} fill="#02050D" /><Estrellas f={f} deriva={0.2} semilla={2} n={0.5} alto={700} /></g>
      <g clipPath="url(#ap-vd)"><rect x={580} y={160} width={440} height={500} fill="#02050D" /><Estrellas f={f} deriva={0.2} semilla={5} n={0.5} alto={700} />
        <Tierra x={820} y={380} r={92} f={f} id="ap-cabT" giro={0.004} /></g>
      {[VENT_I, VENT_D].map((v) => <polygon key={v} points={v} fill="none" stroke="#4B5563" strokeWidth={30} strokeLinejoin="round" />)}
      {[VENT_I, VENT_D].map((v) => <polygon key={`b${v}`} points={v} fill="none" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />)}
      {/* remaches del mamparo */}
      {Array.from({length: 18}, (_, i) => <circle key={i} cx={40 + (i % 9) * 125} cy={i < 9 ? 120 : 712} r={7} fill="#3A4A60" stroke={TINTA} strokeWidth={2} />)}
      {/* columna central con la MASTER ALARM */}
      <rect x={470} y={250} width={140} height={430} fill="#253447" stroke={TINTA} strokeWidth={6} />
      <rect x={485} y={300} width={110} height={80} rx={10} fill={alarma ? `rgb(${lerp(110, 255, p)},${lerp(20, 60, p)},${lerp(20, 50, p)})` : '#4A1C1C'} stroke={TINTA} strokeWidth={5} />
      <text x={540} y={336} textAnchor="middle" style={{...fuente, fontSize: 19}} fill={alarma && p > 0.4 ? '#FFFFFF' : '#C98A8A'}>MASTER</text>
      <text x={540} y={362} textAnchor="middle" style={{...fuente, fontSize: 19}} fill={alarma && p > 0.4 ? '#FFFFFF' : '#C98A8A'}>ALARM</text>
      {Array.from({length: 8}, (_, i) => <rect key={i} x={490 + (i % 2) * 55} y={410 + Math.floor(i / 2) * 60} width={44} height={36} rx={4}
        fill={(Math.floor(f / 18) + i * 3) % 7 === 0 ? '#F2C94C' : '#2F4A3A'} stroke={TINTA} strokeWidth={3} />)}
      {/* panel principal */}
      <rect x={50} y={760} width={980} height={520} rx={18} fill="#263445" stroke={TINTA} strokeWidth={8} />
      {[180, 330].map((x, i) => {
        const a = (-40 + 30 * Math.sin(f / (40 + i * 13) + i)) * Math.PI / 180;
        return (
          <g key={x}>
            <circle cx={x} cy={880} r={58} fill="#0E141C" stroke={TINTA} strokeWidth={6} />
            <circle cx={x} cy={880} r={58} fill="none" stroke="#8EA0B5" strokeWidth={3} strokeDasharray="4 10" />
            <line x1={x} y1={880} x2={x + Math.sin(a) * 44} y2={880 - Math.cos(a) * 44} stroke="#F4F1EA" strokeWidth={5} strokeLinecap="round" />
          </g>);
      })}
      {/* bola de actitud («8-ball») */}
      <g transform={`translate(560 900) rotate(${Math.sin(f / 60) * 8})`}>
        <circle r={84} fill="#F4F1EA" stroke={TINTA} strokeWidth={7} />
        <path d="M-84,0 A84,84 0 0 0 84,0 Z" fill="#2B2B33" />
        <line x1={-84} y1={0} x2={84} y2={0} stroke="#F2C94C" strokeWidth={5} />
      </g>
      <path d="M520,900 L600,900 M560,870 L560,930" stroke="#F2C94C" strokeWidth={5} />
      {/* interruptores y pilotos */}
      {Array.from({length: 22}, (_, i) => {
        const x = 110 + (i % 11) * 64, y = 1040 + Math.floor(i / 11) * 76;
        const arriba = (i * 7) % 3 !== 0;
        return (
          <g key={i}>
            <rect x={x - 16} y={y - 14} width={32} height={28} rx={5} fill="#3B4A5E" stroke={TINTA} strokeWidth={3} />
            <line x1={x} y1={y} x2={x + (arriba ? 0 : 4)} y2={y + (arriba ? -24 : 22)} stroke="#D7DCE2" strokeWidth={6} strokeLinecap="round" />
          </g>);
      })}
      {Array.from({length: 11}, (_, i) => {
        const on = (Math.floor(f / (11 + i)) + i) % 4 !== 0;
        return <rect key={i} x={95 + i * 64} y={1196} width={30} height={30} rx={5} fill={on ? (i % 3 === 0 ? '#F2C94C' : '#3FD07A') : '#24342C'} stroke={TINTA} strokeWidth={3} />;
      })}
      {/* barra de CO₂ */}
      <rect x={830} y={790} width={160} height={460} rx={16} fill="#0B1118" stroke={TINTA} strokeWidth={7} />
      <rect x={870} y={850} width={80} height={330} rx={8} fill="#18222E" stroke="#3A4A60" strokeWidth={3} />
      <rect x={870} y={850 + 330 * (1 - co2)} width={80} height={330 * co2} rx={8} fill={colorCO2} />
      {[0.25, 0.5, 0.75].map((v) => <line key={v} x1={862} x2={958} y1={850 + 330 * (1 - v)} y2={850 + 330 * (1 - v)} stroke="#0B1118" strokeWidth={4} />)}
      <text x={910} y={835} textAnchor="middle" style={{...fuente, fontSize: 34}} fill="#F4F1EA">CO₂</text>
      {co2 > 0.72 ? <rect x={866} y={846} width={88} height={338} rx={10} fill="none" stroke="#FF4A3A" strokeWidth={6} opacity={0.4 + 0.6 * latidoAlarma(fa)} /> : null}
      {/* parte baja: mamparo, barandilla, taquillas y la toma de la manguera */}
      <rect x={-60} y={1300} width={1200} height={680} fill="#162131" />
      <rect x={40} y={1340} width={1000} height={20} rx={10} fill="#8C97A6" stroke={TINTA} strokeWidth={5} />
      {[120, 520, 920].map((x) => <rect key={x} x={x - 10} y={1360} width={20} height={50} fill="#8C97A6" stroke={TINTA} strokeWidth={4} />)}
      {[[90, 1460], [400, 1460], [710, 1460]].map(([x, y]) => (
        <g key={x}><rect x={x} y={y} width={280} height={300} rx={10} fill="#1F2C3E" stroke={TINTA} strokeWidth={6} />
          <rect x={x + 120} y={y + 130} width={40} height={18} rx={4} fill="#8C97A6" stroke={TINTA} strokeWidth={3} /></g>
      ))}
      <circle cx={180} cy={1420} r={30} fill="#0B1118" stroke="#8C97A6" strokeWidth={8} />
      {/* objetos flotando (ingravidez) */}
      <g transform={`translate(${760 + Math.sin(f / 50) * 30} ${1420 + Math.sin(f / 41) * 20}) rotate(${f * 0.6})`}>
        <rect x={-50} y={-5} width={100} height={10} rx={4} fill="#F2C94C" stroke={TINTA} strokeWidth={3} /><path d="M50,-5 L64,0 L50,5 Z" fill={TINTA} />
      </g>
      <g transform={`translate(${930 + Math.sin(f / 57 + 2) * 24} ${1520 + Math.sin(f / 47) * 26}) rotate(${-12 + Math.sin(f / 70) * 18})`}>
        <rect x={-48} y={-62} width={96} height={124} rx={6} fill="#F4F1EA" stroke={TINTA} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-34} x2={i % 2 ? 20 : 34} y1={-40 + i * 20} y2={-40 + i * 20} stroke="#8C97A6" strokeWidth={4} />)}
      </g>
      {/* poca luz: la cabina va a oscuras (se ahorraba energía) */}
      <rect x={-60} y={-60} width={1200} height={2040} fill="#02040A" opacity={lerp(0.5, 0.08, luz)} />
      {luz > 0 ? <rect x={-60} y={-60} width={1200} height={900} fill="url(#ap-foco)" opacity={luz} /> : null}
      {/* lo que emite luz se ve igual con la cabina a oscuras */}
      {alarma ? <rect x={-60} y={-60} width={1200} height={2040} fill="url(#ap-roja)" opacity={0.25 + 0.75 * p} /> : null}
      <rect x={870} y={850 + 330 * (1 - co2)} width={80} height={330 * co2} rx={8} fill={colorCO2} opacity={0.6} />
      {/* el buzón flotando, con un poco de luz de la ventana */}
      {e.buzon ? (
        <g>
          <ellipse cx={bx} cy={by} rx={360} ry={320} fill="url(#ap-foco)" />
          {e.conectado ? <Manguera d={`M${bx - 80},${by - 140} C${bx - 260},${by - 170} 40,1240 180,1420`} w={30} /> : null}
          <g transform={`translate(${bx} ${by}) rotate(${brot}) scale(1.1)`}>
            <Buzon capas={[99, 99, 99, 99, 99]} manguera={e.conectado ? 'M-80,-140 L-84,-156'
              : `M-90,-150 C-200,-230 ${-330 + Math.sin(f / 23) * 26},-130 ${-320 + Math.sin(f / 31) * 34},${40 + Math.sin(f / 27) * 30}`} />
          </g>
        </g>) : null}
    </svg>
  );
};

// ---------- inserto del buzón, paso a paso (pantalla) ----------
const PASOS = ['CARTÓN', 'BOLSA', 'CINTA', 'MANGUERA'];
const BuzonPasos: React.FC<{e: Extract<ElementoApolo, {tipo: 'buzon'}>; f: number; en: number; c: CtxApolo}> = ({e, f, en, c}) => {
  const op = interpolate(f - en, [0, 5], [0, 1], cl);
  const tp = (e.pasos ?? []).map((m) => f - c.R(m));
  const tr = tDe(f, c, e.rotulo_t);
  const capas = [f - en + 99, ...tp];
  const z = 1 + (f - en) * 0.0012;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <rect width={1080} height={1920} fill="#10233B" />
      {Array.from({length: 19}, (_, i) => <line key={`v${i}`} x1={i * 60} y1={0} x2={i * 60} y2={1920} stroke="#1E3A5C" strokeWidth={2} />)}
      {Array.from({length: 33}, (_, i) => <line key={`h${i}`} x1={0} y1={i * 60} x2={1080} y2={i * 60} stroke="#1E3A5C" strokeWidth={2} />)}
      <g transform={`translate(540 1300) scale(${1.4 * z})`}><Buzon capas={capas} manguera="M-90,-150 C-200,-230 -300,-120 -290,40" /></g>
      {PASOS.map((t, k) => {
        const on = (tp[k] ?? -1) >= 0;
        const x = 140 + k * 267;
        const s = on ? aparece(tp[k], 8) : 1;
        return (
          <g key={t} transform={`translate(${x} 540) scale(${s})`}>
            <rect x={-122} y={-46} width={244} height={92} rx={20} fill={on ? '#FFE75A' : '#1B3251'} stroke={TINTA} strokeWidth={6} />
            <circle cx={-84} cy={0} r={26} fill={on ? TINTA : '#2C4A72'} />
            <text x={-84} y={11} textAnchor="middle" style={{...fuente, fontSize: 32}} fill={on ? '#FFE75A' : '#7F9BC0'}>{k + 1}</text>
            <text x={22} y={12} textAnchor="middle" style={{...fuente, fontSize: t.length > 6 ? 28 : 32}} fill={on ? TINTA : '#7F9BC0'}>{t}</text>
          </g>);
      })}
      {e.rotulo && tr >= 0 ? (
        <g transform={`translate(540 360) scale(${aparece(tr, 10)})`}>
          <text x={0} y={40} textAnchor="middle" style={{...fuente, fontSize: 128}} fill="#FFE75A" stroke={TINTA} strokeWidth={14} paintOrder="stroke">{e.rotulo}</text>
        </g>) : (
        <text x={540} y={380} textAnchor="middle" style={{...fuente, fontSize: 62}} fill="#F4F1EA" stroke={TINTA} strokeWidth={10} paintOrder="stroke">PASO A PASO</text>)}
    </svg>
  );
};

// ---------- filtros de aire (mundo; «icono» va en pantalla) ----------
const FiltroRedondo: React.FC = () => (
  <g>
    <defs><linearGradient id="ap-lata" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8F96A0" /><stop offset="0.4" stopColor="#E3E7EC" /><stop offset="1" stopColor="#7D848E" /></linearGradient></defs>
    <rect x={-140} y={-170} width={280} height={340} fill="url(#ap-lata)" stroke={TINTA} strokeWidth={7} />
    <ellipse cx={0} cy={170} rx={140} ry={42} fill="#7D848E" stroke={TINTA} strokeWidth={7} />
    <rect x={-136} y={-170} width={272} height={338} fill="url(#ap-lata)" />
    {[-90, 90].map((y) => <path key={y} d={`M-140,${y} Q0,${y + 40} 140,${y}`} stroke="#6C737C" strokeWidth={6} fill="none" />)}
    <ellipse cx={0} cy={-170} rx={140} ry={42} fill="#C9CED6" stroke={TINTA} strokeWidth={7} />
    <ellipse cx={0} cy={-170} rx={80} ry={22} fill="#59616C" stroke={TINTA} strokeWidth={5} />
    <rect x={-70} y={-24} width={140} height={48} rx={6} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
    <text x={0} y={13} textAnchor="middle" style={{...fuente, fontSize: 32}} fill={TINTA}>LiOH</text>
  </g>
);

const Filtros: React.FC<{e: Extract<ElementoApolo, {tipo: 'filtros'}>; f: number; en: number; c: CtxApolo}> = ({e, f, en, c}) => {
  if (e.modo === 'icono') {
    const s = aparece(f - en, 9);
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        <g transform={`translate(540 ${e.y ?? 420}) scale(${s})`}>
          <rect x={-300} y={-110} width={600} height={220} rx={34} fill="#0E1622" opacity={0.85} stroke={TINTA} strokeWidth={7} />
          <rect x={-240} y={-64} width={128} height={128} rx={8} fill="#D7DCE2" stroke={TINTA} strokeWidth={7} />
          <circle cx={176} cy={0} r={66} fill="#0B1118" stroke="#D7DCE2" strokeWidth={14} />
          <path d="M-50,-22 L50,-22 M-50,22 L50,22" stroke="#FF5A4A" strokeWidth={16} strokeLinecap="round" />
          <path d="M28,-56 L-28,56" stroke="#FF5A4A" strokeWidth={16} strokeLinecap="round" />
        </g>
      </svg>);
  }
  const tc = tDe(f, c, e.choca);
  // encaje: el cuadrado avanza, choca con el borde del hueco redondo y rebota
  let bx = 330, brot = 0, flash = 0;
  if (e.modo === 'encaje' && tc > -1e5) {
    const golpe = 16;
    if (tc < golpe) bx = lerp(250, 520, interpolate(tc, [0, golpe], [0, 1], {...cl, easing: Easing.in(Easing.quad)}));
    else {
      const t = tc - golpe;
      bx = 520 - 110 * (1 - Math.exp(-t / 6)) + Math.sin(t / 2.5) * 14 * Math.exp(-t / 10);
      brot = Math.sin(t / 2) * 12 * Math.exp(-t / 9);
      flash = interpolate(t, [0, 3, 12], [1, 1, 0], cl);
    }
  }
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs><radialGradient id="ap-fil" cx="50%" cy="62%" r="60%"><stop offset="0" stopColor="#33465E" /><stop offset="1" stopColor="#0E1622" /></radialGradient></defs>
      <rect x={-60} y={-60} width={1200} height={2040} fill="url(#ap-fil)" />
      {Array.from({length: 24}, (_, i) => <circle key={i} cx={60 + (i % 12) * 87} cy={i < 12 ? 140 : 1820} r={8} fill="#3A4A60" stroke={TINTA} strokeWidth={2} />)}
      <rect x={-60} y={1460} width={1200} height={520} fill="#121B28" />
      {e.modo === 'redondo' ? <g transform={`translate(540 ${1230 + Math.sin(f / 30) * 6})`}><FiltroRedondo /></g> : null}
      {e.modo === 'cuadrados' ? (
        <g>
          {[[300, 1390], [540, 1390], [780, 1390], [420, 1190], [660, 1190], [540, 990]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${aparece(f - en - i * 3, 8)})`}><CajaFiltro w={200} h={150} /></g>
          ))}
        </g>) : null}
      {e.modo === 'encaje' ? (
        <g>
          {/* el hueco redondo del módulo lunar, en un panel */}
          <rect x={640} y={980} width={340} height={480} rx={20} fill="#2A3A50" stroke={TINTA} strokeWidth={8} />
          <circle cx={810} cy={1220} r={118} fill="#05080E" stroke="#C9CED6" strokeWidth={18} />
          <circle cx={810} cy={1220} r={118} fill="none" stroke={TINTA} strokeWidth={5} />
          <g transform={`translate(${bx} 1220) rotate(${brot})`}><CajaFiltro w={250} h={210} /></g>
          {flash > 0 ? (
            <g transform="translate(668 1180)" opacity={flash}>
              <path d="M0,-70 L18,-22 L68,-30 L30,6 L56,50 L6,26 L-22,70 L-20,18 L-70,6 L-24,-18 Z" fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
            </g>) : null}
        </g>) : null}
      {e.etiqueta ? (
        <g transform={`translate(540 1560) scale(${aparece(f - en - 6, 8)})`}>
          <rect x={-330} y={-50} width={660} height={92} rx={22} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
          <text x={0} y={14} textAnchor="middle" style={{...fuente, fontSize: e.etiqueta.length > 20 ? 38 : 44}} fill={TINTA}>{e.etiqueta}</text>
        </g>) : null}
    </svg>
  );
};

// ---------- tripulación (pantalla) ----------
const Astronauta: React.FC<{color: string}> = ({color}) => (
  <g>
    <path d="M-46,96 L-46,40 Q-46,8 -14,6 L14,6 Q46,8 46,40 L46,96 Z" fill={color} stroke={TINTA} strokeWidth={6} />
    <rect x={-20} y={38} width={40} height={28} rx={6} fill="#FFFFFF" opacity={0.5} />
    <circle cx={0} cy={-34} r={40} fill={color} stroke={TINTA} strokeWidth={6} />
    <rect x={-27} y={-50} width={54} height={32} rx={14} fill="#1E2A3C" />
  </g>
);

const Tripulacion: React.FC<{e: Extract<ElementoApolo, {tipo: 'tripulacion'}>; f: number; en: number; c: CtxApolo}> = ({e, f, en, c}) => {
  const y = e.y ?? 430;
  const t3 = tDe(f, c, e.tercera);
  const n = e.tercera ? 3 : e.n ?? 3;
  const t0 = e.aparece_t ? f - c.R(e.aparece_t) : f - en;
  const tp = e.plazo_t ? f - c.R(e.plazo_t) : f - en - 12;
  const ancho = 640;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(540 ${y}) scale(1.25)`}>
        <rect x={-ancho / 2} y={-150} width={ancho} height={e.plazo ? 330 : 240} rx={36} fill="#0E1622" opacity={0.82 * interpolate(f - en, [0, 6], [0, 1], cl)} stroke={TINTA} strokeWidth={7} />
        {Array.from({length: n}, (_, k) => {
          const es3 = k === 2 && !!e.tercera;
          const t = es3 ? t3 : t0 - k * 5;
          if (t < 0) return null;
          const color = e.verdes ? '#3FD07A' : es3 ? '#FF5A4A' : '#F4F1EA';
          const lat = es3 && t > 8 ? 1 + 0.06 * Math.sin(t / 3) : 1;
          return <g key={k} transform={`translate(${(k - (n - 1) / 2) * 170} -40) scale(${aparece(t, 8) * lat})`}><Astronauta color={color} /></g>;
        })}
        {e.plazo && tp >= 0 ? (
          <g transform={`translate(0 120) scale(${aparece(tp, 8)})`}>
            {e.icono === 'reloj' ? (
              <g transform="translate(-170 0)">
                <circle r={40} fill="#F4F1EA" stroke={TINTA} strokeWidth={6} />
                <line x1={0} y1={0} x2={0} y2={-28} stroke={TINTA} strokeWidth={6} strokeLinecap="round" transform={`rotate(${Math.min(tp, 24) * 30})`} />
                <line x1={0} y1={0} x2={18} y2={0} stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
              </g>) : null}
            {e.icono === 'calendario' ? [0, 1, 2, 3].map((k) => (
              <g key={k} transform={`translate(${-250 + k * 50} 0) scale(${aparece(tp - k * 3, 6)})`}>
                <rect x={-21} y={-30} width={42} height={58} rx={6} fill="#F4F1EA" stroke={TINTA} strokeWidth={4} />
                <rect x={-21} y={-30} width={42} height={14} rx={5} fill="#FF5A4A" stroke={TINTA} strokeWidth={4} />
              </g>)) : null}
            <text x={e.icono === 'calendario' ? 90 : e.icono === 'reloj' ? 60 : 0} y={22} textAnchor="middle" style={{...fuente, fontSize: 64}} fill="#FFE75A">{e.plazo}</text>
          </g>) : null}
      </g>
    </svg>
  );
};

// ---------- sala de control de Houston, 1970 (mundo) ----------
const OBJETOS = ['CINTA', 'BOLSAS', 'CARTÓN', 'MANGUERA'];
const Persona: React.FC<{x: number; y: number; esc: number; f: number; k: number; camisa?: string}> = ({x, y, esc, f, k, camisa = '#EDEDE4'}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / (23 + k) + k) * 2}) scale(${esc})`}>
    <path d="M-52,70 Q-52,6 0,0 Q52,6 52,70 Z" fill={camisa} stroke={TINTA} strokeWidth={5} />
    <path d="M0,4 L-6,40 L0,60 L6,40 Z" fill="#2E3A55" />
    <circle cx={0} cy={-30} r={30} fill="#3A2A20" stroke={TINTA} strokeWidth={5} />
    {k % 3 === 0 ? <path d="M-30,-36 Q0,-72 30,-36" stroke="#1B1530" strokeWidth={6} fill="none" /> : null}
  </g>
);

const Objeto: React.FC<{k: number}> = ({k}) => {
  switch (k) {
    case 0: return (
      <g>
        <ellipse cx={0} cy={0} rx={78} ry={46} fill="#8E959D" stroke={TINTA} strokeWidth={6} />
        <ellipse cx={0} cy={-4} rx={36} ry={20} fill="#5A4636" stroke={TINTA} strokeWidth={5} />
        <path d="M70,10 L96,60 L70,70" fill="#8E959D" stroke={TINTA} strokeWidth={5} />
      </g>);
    case 1: return (
      <g>
        <path d="M-80,30 Q-96,-40 -40,-60 Q10,-80 50,-56 Q96,-30 80,30 Q0,60 -80,30 Z" fill="#EAF4FF" opacity={0.7} stroke={TINTA} strokeWidth={5} />
        <path d="M-50,-30 Q-20,-10 -36,20 M20,-40 Q40,-10 26,18" stroke="#FFFFFF" strokeWidth={5} fill="none" />
      </g>);
    case 2: return (
      <g transform="rotate(-6)">
        <rect x={-90} y={-56} width={180} height={112} fill="#C99A5B" stroke={TINTA} strokeWidth={6} />
        {[0, 1, 2].map((i) => <line key={i} x1={-66} x2={i === 2 ? 20 : 66} y1={-24 + i * 24} y2={-24 + i * 24} stroke="#8C6A3A" strokeWidth={5} />)}
      </g>);
    default: return <g transform="scale(0.8)"><Manguera d="M-80,20 C-80,-50 40,-60 60,-10 C80,40 -20,60 -30,10 C-36,-20 20,-26 26,0" w={30} /></g>;
  }
};

const ControlMision: React.FC<{e: Extract<ElementoApolo, {tipo: 'control_mision'}>; f: number; c: CtxApolo}> = ({e, f, c}) => {
  const tray = 'M410,470 C470,330 700,250 760,340 C800,410 700,470 620,420 C540,370 470,400 410,470 Z';
  const u = ((f / 300) % 1);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="ap-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4E4536" /><stop offset="1" stopColor="#2C261E" /></linearGradient>
        <linearGradient id="ap-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A6844" /><stop offset="1" stopColor="#5E4429" /></linearGradient>
        <radialGradient id="ap-calida" cx="50%" cy="0%" r="90%"><stop offset="0" stopColor="#FFE9B8" stopOpacity="0.35" /><stop offset="1" stopColor="#FFE9B8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-60} y={-60} width={1200} height={2040} fill="url(#ap-pared)" />
      {/* tubos fluorescentes */}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={60 + i * 255} y={60} width={200} height={22} rx={11} fill="#FFF6DA" stroke={TINTA} strokeWidth={3} />)}
      <rect x={-60} y={-60} width={1200} height={1200} fill="url(#ap-calida)" />
      {/* pantallas de la pared: trayectoria Tierra-Luna y tablas de números */}
      <rect x={290} y={170} width={500} height={390} fill="#0A2018" stroke="#141414" strokeWidth={12} />
      <circle cx={410} cy={470} r={44} fill="none" stroke="#7CFFB2" strokeWidth={5} />
      <circle cx={730} cy={330} r={22} fill="none" stroke="#7CFFB2" strokeWidth={4} />
      <path d={tray} fill="none" stroke="#7CFFB2" strokeWidth={4} strokeDasharray="10 8" />
      <circle cx={lerp(560, 760, Math.sin(u * Math.PI))} cy={lerp(300, 380, u)} r={9} fill="#FFFFFF" />
      {[[30, 220], [810, 220]].map(([x0, y0], j) => (
        <g key={j}>
          <rect x={x0} y={y0} width={240} height={330} fill="#0A2018" stroke="#141414" strokeWidth={10} />
          {Array.from({length: 9}, (_, i) => {
            const w = 60 + rnd(i + j * 20 + Math.floor(f / 20)) * 140;
            return <rect key={i} x={x0 + 22} y={y0 + 28 + i * 32} width={w} height={12} fill="#7CFFB2" opacity={0.75} />;
          })}
        </g>
      ))}
      {/* fila del fondo: consolas con gente */}
      {[150, 330, 510, 690, 870].map((x, k) => <Persona key={x} x={x} y={650} esc={0.75} f={f} k={k} camisa={k % 2 ? '#DDE6F0' : '#EDEDE4'} />)}
      <path d="M0,690 L1080,690 L1080,800 L0,800 Z" fill="#7E7A6C" stroke={TINTA} strokeWidth={6} />
      {[90, 270, 450, 630, 810, 990].map((x) => <rect key={x} x={x - 60} y={705} width={120} height={70} rx={8} fill="#0D2A1F" stroke={TINTA} strokeWidth={4} />)}
      {[90, 270, 450, 630, 810, 990].map((x, i) => <rect key={`b${x}`} x={x - 44} y={720} width={60 + (i % 3) * 10} height={8} fill="#7CFFB2" opacity={0.7} />)}
      {/* bruma de la sala */}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={(200 + i * 340 + f * (0.4 + i * 0.2)) % 1300 - 100} cy={560 + i * 140} rx={300} ry={70} fill="#E8DDC8" opacity={0.06} />)}
      {/* fila delantera: consolas grandes, gente de espaldas */}
      {[180, 540, 900].map((x, k) => <Persona key={x} x={x} y={930} esc={1.15} f={f} k={k + 5} camisa={k === 1 ? '#DDE6F0' : '#EDEDE4'} />)}
      <path d="M-20,1000 L1100,1000 L1100,1190 L-20,1190 Z" fill="#8D8A7C" stroke={TINTA} strokeWidth={7} />
      <rect x={-20} y={990} width={1120} height={22} fill="#5D5A50" stroke={TINTA} strokeWidth={5} />
      {[130, 390, 650, 910].map((x, i) => (
        <g key={x}>
          <rect x={x - 95} y={1030} width={190} height={120} rx={10} fill="#0D2A1F" stroke={TINTA} strokeWidth={6} />
          {[0, 1, 2].map((r) => <rect key={r} x={x - 75} y={1052 + r * 30} width={40 + rnd(i * 5 + r + Math.floor(f / 25)) * 100} height={10} fill="#7CFFB2" opacity={0.8} />)}
        </g>
      ))}
      {/* la mesa donde caen los objetos */}
      <path d="M-40,1230 L1120,1210 L1120,1980 L-40,1980 Z" fill="url(#ap-mesa)" stroke={TINTA} strokeWidth={8} />
      {[1300, 1420, 1560, 1700].map((y) => <path key={y} d={`M-40,${y} Q540,${y - 20} 1120,${y + 8}`} stroke="#6E5032" strokeWidth={4} fill="none" />)}
      {(e.caen ?? []).map((m, k) => {
        const t = f - c.R(m);
        if (t < 0) return null;
        const x = 170 + k * 250, y = 1480;
        const caida = 12;
        const yy = t < caida ? y - 760 * (1 - (t / caida) ** 2) : y - Math.abs(Math.sin((t - caida) / 3)) * 26 * Math.exp(-(t - caida) / 6);
        return (
          <g key={k}>
            {t >= caida && t < caida + 14 ? <ellipse cx={x} cy={y + 50} rx={60 + (t - caida) * 8} ry={14} fill="#E8DDC8" opacity={0.5 * (1 - (t - caida) / 14)} /> : null}
            <g transform={`translate(${x} ${yy})`}><Objeto k={k} /></g>
            {t >= caida ? (
              <g transform={`translate(${x} 1600) scale(${aparece(t - caida - 2, 7)})`}>
                <rect x={-110} y={-36} width={220} height={66} rx={16} fill="#FFE75A" stroke={TINTA} strokeWidth={5} />
                <text x={0} y={10} textAnchor="middle" style={{...fuente, fontSize: OBJETOS[k].length > 6 ? 30 : 34}} fill={TINTA}>{OBJETOS[k]}</text>
              </g>) : null}
          </g>);
      })}
    </svg>
  );
};

// ---------- radio de Houston a la nave (pantalla) ----------
const RadioHouston: React.FC<{f: number; en: number}> = ({f, en}) => {
  const op = interpolate(f - en, [0, 5], [0, 1], cl);
  const a = {x: 360, y: 1360}, b = {x: 830, y: 470};
  const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <rect width={1080} height={1920} fill="#070B1A" />
      <Estrellas f={f} deriva={0.3} semilla={9} />
      <Tierra x={180} y={1760} r={540} f={f} id="ap-rad" giro={0.0008} />
      <path d={`M${a.x},${a.y} L${b.x},${b.y}`} stroke="#9FC3FF" strokeWidth={4} strokeDasharray="12 14" opacity={0.6} />
      {Array.from({length: 5}, (_, k) => {
        const r = ((f - en) * 16 + k * (dist / 5)) % dist;
        const s = Math.max(0.15, 1 - r / dist);
        return (
          <path key={k} d={`M${a.x + r * Math.cos((ang - 16) * Math.PI / 180)},${a.y + r * Math.sin((ang - 16) * Math.PI / 180)} A${r},${r} 0 0 1 ${a.x + r * Math.cos((ang + 16) * Math.PI / 180)},${a.y + r * Math.sin((ang + 16) * Math.PI / 180)}`}
            stroke="#FFE75A" strokeWidth={10 * s + 3} fill="none" strokeLinecap="round" opacity={0.95 * s} />);
      })}
      <circle cx={a.x} cy={a.y} r={16} fill="#FFE75A" stroke={TINTA} strokeWidth={5} />
      <g transform={`translate(${a.x + 10} ${a.y + 90})`}>
        <rect x={-130} y={-40} width={260} height={74} rx={18} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
        <text x={0} y={14} textAnchor="middle" style={{...fuente, fontSize: 44}} fill={TINTA}>HOUSTON</text>
      </g>
      <g transform={`translate(${b.x} ${b.y}) rotate(-24) scale(0.42)`}>
        <Nave f={f} luzLM={1} luzCM={0} roto sinServicio={false} />
      </g>
      <g transform={`translate(${b.x - 10} ${b.y + 130})`}>
        <rect x={-130} y={-40} width={260} height={74} rx={18} fill="#F4F1EA" stroke={TINTA} strokeWidth={6} />
        <text x={0} y={14} textAnchor="middle" style={{...fuente, fontSize: 44}} fill={TINTA}>APOLO 13</text>
      </g>
    </svg>
  );
};

// ---------- el amerizaje al amanecer (mundo) ----------
const Paracaidas: React.FC<{w: number; id: string}> = ({w, id}) => {
  const h = w * 0.55;
  return (
    <g>
      <defs><clipPath id={id}><path d={`M${-w / 2},0 Q${-w / 2},${-h} 0,${-h} Q${w / 2},${-h} ${w / 2},0 Q0,${-h * 0.22} ${-w / 2},0 Z`} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {Array.from({length: 8}, (_, i) => <rect key={i} x={-w / 2 + (i * w) / 8} y={-h - 10} width={w / 8 + 1} height={h + 20} fill={i % 2 ? '#F4F1EA' : '#E4572E'} />)}
      </g>
      <path d={`M${-w / 2},0 Q${-w / 2},${-h} 0,${-h} Q${w / 2},${-h} ${w / 2},0 Q0,${-h * 0.22} ${-w / 2},0 Z`} fill="none" stroke={TINTA} strokeWidth={6} />
    </g>
  );
};

const Capsula: React.FC = () => (
  <g>
    <path d="M-80,60 L80,60 L26,-62 L-26,-62 Z" fill="#B5ABA0" stroke={TINTA} strokeWidth={6} />
    <path d="M-60,40 L-20,-50 M10,50 L36,-30" stroke="#8A7E70" strokeWidth={6} />
    <rect x={-26} y={-78} width={52} height={18} fill="#8C8378" stroke={TINTA} strokeWidth={5} />
    <path d="M-84,60 Q0,80 84,60 L80,72 Q0,92 -80,72 Z" fill="#6B4F3A" stroke={TINTA} strokeWidth={5} />
    <rect x={-14} y={-20} width={24} height={20} rx={4} fill="#2B3A52" stroke={TINTA} strokeWidth={3} />
  </g>
);

const Amerizaje: React.FC<{e: Extract<ElementoApolo, {tipo: 'amerizaje'}>; f: number; c: CtxApolo}> = ({e, f, c}) => {
  const tc = tDe(f, c, e.cae);
  const MAR = 1180;
  const yC = tc < 0 ? Math.max(430, MAR - 40 - (-tc) * 11) : MAR - 30 + Math.sin(tc / 9) * 6;
  const xC = 520 + (tc < 0 ? Math.sin(f / 18) * 10 : 0);
  const sway = tc < 0 ? Math.sin(f / 16) * 4 : Math.sin(tc / 11) * 5;
  const caidos = tc < 0 ? 0 : interpolate(tc, [6, 46], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const sal = tc < 0 ? -1 : tc;
  const domos: [number, number][] = [[-200, -380], [0, -450], [200, -380]];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="ap-alba" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E4A7A" /><stop offset="0.55" stopColor="#E98A62" /><stop offset="1" stopColor="#FFD7A3" /></linearGradient>
        <linearGradient id="ap-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F6894" /><stop offset="1" stopColor="#0F2C4A" /></linearGradient>
        <radialGradient id="ap-sol"><stop offset="0" stopColor="#FFF3CF" /><stop offset="0.5" stopColor="#FFD58A" stopOpacity="0.6" /><stop offset="1" stopColor="#FFD58A" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-60} y={-60} width={1200} height={MAR + 60} fill="url(#ap-alba)" />
      <circle cx={800} cy={MAR} r={260} fill="url(#ap-sol)" />
      <circle cx={800} cy={MAR} r={80} fill="#FFF0C4" />
      {[[200, 520, 1], [760, 380, 0.8], [520, 760, 0.7]].map(([x, y, s], i) => (
        <ellipse key={i} cx={(x + f * 0.3) % 1300 - 100} cy={y} rx={170 * s} ry={34 * s} fill="#F7C6B0" opacity={0.55} />
      ))}
      {/* helicóptero de rescate, lejos */}
      <g transform={`translate(${960 - f * 0.6} 640) scale(0.7)`}>
        <path d="M-50,0 Q-50,-26 -10,-26 L30,-26 Q50,-26 50,0 Q50,16 20,16 L-30,16 Q-50,16 -50,0 Z M50,-8 L130,-14 L130,-2 L50,4 Z" fill="#2B2F3A" />
        <rect x={-90 + Math.sin(f * 1.7) * 30} y={-40} width={180 - Math.abs(Math.sin(f * 1.7)) * 60} height={6} fill="#2B2F3A" />
      </g>
      <rect x={-60} y={MAR} width={1200} height={1920 - MAR + 60} fill="url(#ap-mar)" />
      <path d={`M770,${MAR + 10} L830,${MAR + 10} L900,1920 L700,1920 Z`} fill="#FFE2A8" opacity={0.18} />
      {Array.from({length: 18}, (_, i) => {
        const y = MAR + 30 + (i % 6) * 110 + Math.floor(i / 6) * 30;
        const x = ((i * 233 + f * (1 + (i % 3))) % 1300) - 100;
        return <path key={i} d={`M${x - 50},${y} Q${x},${y - 14} ${x + 50},${y}`} stroke="#BFE0F5" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />;
      })}
      {/* paracaídas: tirantes, cúpulas y, tras el chapuzón, se caen al agua */}
      {domos.map(([dx, dy], i) => {
        const lado = i - 1;
        const px = xC + dx * (1 + caidos * 0.9) + lado * caidos * 120, py = yC + dy * (1 - caidos * 0.92) + caidos * 60;
        const rotP = lado * 12 * (1 - caidos) + lado * 70 * caidos + Math.sin(f / 13 + i) * 3;
        return (
          <g key={i}>
            {caidos < 0.9 ? [-1, 0, 1].map((r) => <line key={r} x1={px + r * 110 * (1 - caidos * 0.6)} y1={py} x2={xC} y2={yC - 70} stroke="#3A2E2A" strokeWidth={3} opacity={1 - caidos} />) : null}
            <g transform={`translate(${px} ${py}) rotate(${rotP}) scale(1 ${1 - caidos * 0.65})`}><Paracaidas w={i === 1 ? 300 : 260} id={`ap-pc${i}`} /></g>
          </g>);
      })}
      <g transform={`translate(${xC} ${yC}) rotate(${sway})`}><Capsula /></g>
      {/* chapuzón */}
      {sal >= 0 && sal < 40 ? (
        <g>
          {Array.from({length: 16}, (_, k) => {
            const ang = (-90 + (rnd(k) - 0.5) * 140) * Math.PI / 180;
            const v = 10 + rnd(k + 5) * 10;
            const t = sal;
            return <circle key={k} cx={xC + Math.cos(ang) * v * t} cy={MAR - 10 + Math.sin(ang) * v * t + 0.55 * t * t} r={10 + rnd(k + 9) * 12} fill="#E8F6FF" opacity={Math.max(0, 1 - t / 40)} />;
          })}
        </g>) : null}
      {sal >= 0 ? [0, 1, 2].map((k) => {
        const t = sal - k * 10;
        return t > 0 && t < 70 ? <ellipse key={k} cx={xC} cy={MAR + 40} rx={110 + t * 6} ry={22 + t * 1.2} fill="none" stroke="#E8F6FF" strokeWidth={5} opacity={1 - t / 70} /> : null;
      }) : null}
    </svg>
  );
};

export const PiezaApolo: React.FC<{e: ElementoApolo; f: number; en: number; fin: number; c: CtxApolo}> = ({e, f, en, c}) => {
  switch (e.tipo) {
    case 'cosmos': return <Cosmos e={e} f={f} />;
    case 'apolo': return <Apolo e={e} f={f} en={en} c={c} />;
    case 'cabina_lm': return <CabinaLM e={e} f={f} c={c} />;
    case 'buzon': return <BuzonPasos e={e} f={f} en={en} c={c} />;
    case 'filtros': return <Filtros e={e} f={f} en={en} c={c} />;
    case 'tripulacion': return <Tripulacion e={e} f={f} en={en} c={c} />;
    case 'control_mision': return <ControlMision e={e} f={f} c={c} />;
    case 'radio_houston': return <RadioHouston f={f} en={en} />;
    case 'amerizaje': return <Amerizaje e={e} f={f} c={c} />;
    default: return null;
  }
};
