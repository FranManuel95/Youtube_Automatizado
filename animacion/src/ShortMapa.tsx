// Short vertical «mapa animado»: ilustración de gancho → EE. UU. → North End con la ola de melaza.
// Todo se sincroniza con linea_tiempo.json (inicio/fin de cada frase de la locución).
import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import {geoAlbersUsa, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import usAtlas from 'us-atlas/states-10m.json';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './estilo';

export type Frase = {i: number; texto: string; inicio: number; fin: number};
export type LineaTiempoShort = {duracion: number; frases: Frase[]};
export type MetaMapa = {
  ancho: number; alto: number; ppm: number;
  marcas: Record<string, {x: number; y: number; poligono: number[][]}>;
  calles: Record<string, number[][][]>;
  atribucion: string;
};
export type PropsShortMapa = {
  lt: LineaTiempoShort; meta: MetaMapa; voz: string; mapa: string; ilustracion: string;
};

const W = 1080, H = 1920;
const TINTA = '#40291A';
const AMBAR = '#8A4512';
const AMBAR_BRILLO = '#C9792E';
const COLA = 1.2; // segundos tras la última frase

export const duracionShort = (lt: LineaTiempoShort, fps: number) => Math.ceil((lt.duracion + COLA) * fps);

const suave = Easing.bezier(0.45, 0, 0.25, 1);
const entre = (f: number, a: number, b: number, de = 0, a2 = 1) =>
  interpolate(f, [a, b], [de, a2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: suave});

// ---------------------------------------------------------------- textos
const Rotulo: React.FC<{texto: string; sub?: string; op: number; y: number; grande?: boolean}> = ({texto, sub, op, y, grande}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: op,
    transform: `translateY(${(1 - op) * 20}px)`}}>
    <div style={{background: C.papel, border: `4px solid ${TINTA}`, boxShadow: `8px 8px 0 ${TINTA}`, padding: '18px 34px',
      textAlign: 'center', maxWidth: 900}}>
      <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: grande ? 78 : 54, color: TINTA, letterSpacing: 3,
        textTransform: 'uppercase', lineHeight: 1.05}}>{texto}</div>
      {sub && <div style={{fontFamily: FUENTE_TEXTO, fontSize: 38, color: AMBAR, marginTop: 8, fontStyle: 'italic'}}>{sub}</div>}
    </div>
  </div>
);

const Subtitulos: React.FC<{lt: LineaTiempoShort}> = ({lt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const fr = lt.frases.find((x) => t >= x.inicio - 0.05 && t <= x.fin + 0.25);
  if (!fr) return null;
  const palabras = fr.texto.split(/\s+/);
  const pesos = palabras.map((p) => p.length + 2);
  const total = pesos.reduce((a, b) => a + b, 0);
  // bloques de ≤4 palabras: el bloque activo es el que contiene la palabra actual
  let acc = 0;
  const tiempos = pesos.map((p) => {const ini = fr.inicio + (acc / total) * (fr.fin - fr.inicio); acc += p; return ini;});
  let actual = 0;
  tiempos.forEach((ti, k) => {if (t >= ti) actual = k;});
  const bloque = Math.floor(actual / 4);
  const vis = palabras.slice(bloque * 4, bloque * 4 + 4);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1290, display: 'flex', flexWrap: 'wrap',
      justifyContent: 'center', gap: '10px 34px'}}>
      {vis.map((p, k) => {
        const idx = bloque * 4 + k;
        const activa = idx === actual;
        return (
          <span key={idx} style={{fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 84, lineHeight: 1.1,
            color: activa ? '#F7C873' : '#FFF8E8', WebkitTextStroke: `10px ${TINTA}`, paintOrder: 'stroke fill',
            transform: `scale(${activa ? 1.08 : 1})`, textTransform: 'uppercase', display: 'inline-block', padding: '0 4px'}}>{p}</span>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- escena 1: ilustración
const Gancho: React.FC<{src: string; dur: number}> = ({src, dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.papel}}>
      <OffthreadVideo src={staticFile(src)} playbackRate={Math.min(1, 4 / Math.max(dur, 0.1))} muted
        style={{width: W, height: H, objectFit: 'cover'}} />
      <Rotulo texto="Boston · 1919" op={entre(f, 6, 18)} y={150} grande />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- escena 2: EE. UU. → Boston
const estados = feature(usAtlas as any, (usAtlas as any).objects.states) as any;
const proy = geoAlbersUsa().fitSize([980, 640], estados);
const camino = geoPath(proy);
const BOSTON = proy([-71.0589, 42.3601]) as [number, number];

const MapaEEUU: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [1, 7], {extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const cx = interpolate(f, [0, dur * 0.6], [490, BOSTON[0]], {extrapolateRight: 'clamp', easing: suave});
  const cy = interpolate(f, [0, dur * 0.6], [320, BOSTON[1]], {extrapolateRight: 'clamp', easing: suave});
  const pulso = 1 + 0.25 * Math.sin(f / 4);
  return (
    <AbsoluteFill style={{background: C.papel}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <g transform={`translate(${W / 2} ${H * 0.45}) scale(${z}) translate(${-cx} ${-cy})`}>
          {estados.features.map((s: any, k: number) => (
            <path key={k} d={camino(s) ?? ''} fill={s.id === '25' ? '#E9D2A6' : C.papelOscuro}
              stroke={TINTA} strokeWidth={1.4 / z} />
          ))}
          <circle cx={BOSTON[0]} cy={BOSTON[1]} r={(9 * pulso) / Math.sqrt(z)} fill={AMBAR} stroke={TINTA} strokeWidth={2 / z} />
        </g>
      </svg>
      <Rotulo texto="Boston, Massachusetts" op={entre(f, 4, 14) * entre(f, dur - 8, dur, 1, 0)} y={260} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- escena 3: North End
type Cam = {t: number; s: number; x: number; y: number};
const camara = (f: number, claves: Cam[]) => {
  if (f <= claves[0].t) return claves[0];
  for (let k = 1; k < claves.length; k++) {
    const a = claves[k - 1], b = claves[k];
    if (f <= b.t) {
      const u = suave((f - a.t) / Math.max(1, b.t - a.t));
      return {t: f, s: a.s + (b.s - a.s) * u, x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u};
    }
  }
  return claves[claves.length - 1];
};

// mancha de melaza: círculo deformado con ruido, desplazado hacia tierra (sur)
const mancha = (cx: number, cy: number, r: number, fase: number, n = 64) => {
  const pts: string[] = [];
  for (let k = 0; k <= n; k++) {
    const a = (k / n) * Math.PI * 2;
    const ruido = 1 + 0.18 * Math.sin(a * 3 + fase) + 0.1 * Math.sin(a * 7 - fase * 1.3) + 0.06 * Math.sin(a * 13 + fase * 0.7);
    const sur = 1 + 0.55 * Math.max(0, Math.sin(a)); // a=90º → abajo (sur en pantalla)
    pts.push(`${(cx + Math.cos(a) * r * ruido * (1 + 0.25 * Math.abs(Math.cos(a)))).toFixed(1)},${(cy + Math.sin(a) * r * ruido * sur).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
};

const NorthEnd: React.FC<{lt: LineaTiempoShort; meta: MetaMapa; mapa: string; desde: number}> = ({lt, meta, mapa, desde}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const T = (i: number) => Math.round(lt.frases[i].inicio * fps) - desde; // frame local de la frase i
  const FIN = (i: number) => Math.round(lt.frases[i].fin * fps) - desde;
  const tanque = meta.marcas['Langone Park'];
  const ppm = meta.ppm;
  const R = 13.7 * ppm; // radio del tanque (~27 m de diámetro) en píxeles de mapa

  const claves: Cam[] = [
    {t: 0, s: 0.55, x: meta.ancho * 0.5, y: meta.alto * 0.42},
    {t: T(3), s: 0.6, x: tanque.x, y: tanque.y + 250},
    {t: FIN(3), s: 1.25, x: tanque.x, y: tanque.y + 120},
    {t: T(4) + 20, s: 1.6, x: tanque.x, y: tanque.y + 60},
    {t: T(5) + 10, s: 1.0, x: tanque.x, y: tanque.y + 260},
    {t: FIN(5), s: 0.78, x: tanque.x - 40, y: tanque.y + 380},
    {t: FIN(6), s: 0.85, x: tanque.x - 60, y: tanque.y + 340},
    {t: T(7) + 15, s: 1.4, x: tanque.x, y: tanque.y + 90},
    {t: FIN(7), s: 1.45, x: tanque.x, y: tanque.y + 90},
    {t: T(8) + 25, s: 0.95, x: tanque.x, y: tanque.y + 160},
    {t: T(8) + 200, s: 0.9, x: tanque.x, y: tanque.y + 170},
  ];
  const cam = camara(f, claves);
  const temblor = f >= T(4) && f < T(4) + 24 ? Math.sin(f * 2.7) * 14 * (1 - (f - T(4)) / 24) : 0;

  // melaza
  const rotura = T(4) + 12;
  const expansion = entre(f, rotura, FIN(5), 0, 1);
  const radio = R * 0.6 + expansion * 120 * ppm * 0.95;
  const espesa = entre(f, T(6), FIN(6));
  const retira = entre(f, T(8), T(8) + 30, 0, 1);
  const atenua = entre(f, T(7), T(7) + 12, 0, 1) * (1 - entre(f, FIN(7), FIN(7) + 10, 0, 1));
  const opMelaza = (f >= rotura ? 0.88 : 0) * (1 - retira) * (1 - 0.6 * atenua);
  const fase = f / (8 + espesa * 40); // al espesarse se mueve más despacio

  // tanque
  const grieta = entre(f, T(4), T(4) + 14);
  const opTanque = entre(f, T(3), T(3) + 12) * (1 - entre(f, T(4) + 10, T(4) + 22) * 0.75 * (1 - entre(f, T(7), T(7) + 12))) * (1 - retira);
  const goteo = entre(f, T(7) + 10, FIN(7));

  const elevado = meta.calles['Commercial Street'] ?? [];
  const opElevado = entre(f, T(5) + 15, T(5) + 35) * (1 - retira);
  const parque = tanque.poligono.map((p) => p.join(',')).join(' ');
  const opParque = entre(f, T(8) + 10, T(8) + 30);

  return (
    <AbsoluteFill style={{background: C.papel, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: meta.ancho, height: meta.alto, transformOrigin: '0 0',
        transform: `translate(${W / 2 + temblor}px, ${H * 0.4}px) scale(${cam.s}) translate(${-cam.x}px, ${-cam.y}px)`}}>
        <Img src={staticFile(mapa)} style={{width: meta.ancho, height: meta.alto}} />
        <svg width={meta.ancho} height={meta.alto} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <radialGradient id="melaza" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor={espesa > 0.5 ? '#4A230A' : AMBAR_BRILLO} />
              <stop offset="70%" stopColor={AMBAR} />
              <stop offset="100%" stopColor="#4A230A" />
            </radialGradient>
            <pattern id="rayas" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#3A1B06" strokeWidth="2" opacity={0.25 + espesa * 0.35} />
            </pattern>
          </defs>
          {/* parque actual */}
          <polygon points={parque} fill="#8FA36A" opacity={opParque * 0.55} stroke={TINTA} strokeWidth={6} strokeDasharray="18 10" />
          {/* melaza */}
          <g opacity={opMelaza}>
            <path d={mancha(tanque.x, tanque.y + radio * 0.15, radio, fase)} fill="url(#melaza)" stroke="#2E1404" strokeWidth={8} />
            <path d={mancha(tanque.x, tanque.y + radio * 0.15, radio, fase)} fill="url(#rayas)" />
            {[0.35, 0.6].map((k) => (
              <path key={k} d={mancha(tanque.x, tanque.y + radio * 0.12, radio * k, fase * 1.4 + k * 5)} fill="none"
                stroke={AMBAR_BRILLO} strokeWidth={6} opacity={0.6 * (1 - espesa)} />
            ))}
          </g>
          {/* tren elevado sobre Commercial Street */}
          <g opacity={opElevado}>
            {elevado.map((linea, k) => (
              <g key={k}>
                <polyline points={linea.map((p) => p.join(',')).join(' ')} fill="none" stroke={TINTA} strokeWidth={22} />
                <polyline points={linea.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.papel} strokeWidth={10}
                  strokeDasharray="6 14" />
              </g>
            ))}
          </g>
          {/* tanque (vista cenital con sombra) */}
          <g opacity={opTanque} transform={`translate(${tanque.x} ${tanque.y})`}>
            <ellipse cx={14} cy={18} rx={R} ry={R} fill="#000" opacity={0.25} />
            <circle r={R} fill="#B9AE98" stroke={TINTA} strokeWidth={8} />
            <circle r={R * 0.72} fill="none" stroke={TINTA} strokeWidth={3} strokeDasharray="4 9" />
            <path d={`M${-R * 0.2},${-R} L${R * 0.05},${-R * 0.3} L${-R * 0.15},${R * 0.2} L${R * 0.1},${R}`}
              fill="none" stroke="#2E1404" strokeWidth={10} strokeDasharray={`${grieta * 400} 400`} />
            {goteo > 0 && [0, 1, 2].map((k) => (
              <circle key={k} cx={R * (0.6 - k * 0.5)} cy={R + 10 + ((goteo * 120 + k * 40) % 120)} r={9} fill={AMBAR} stroke="#2E1404" strokeWidth={3} />
            ))}
          </g>
        </svg>
      </div>

      {/* rótulos de pantalla */}
      <Rotulo texto="15 · enero · 1919" sub="mediodía templado" op={entre(f, T(2), T(2) + 10) * entre(f, FIN(2), FIN(2) + 8, 1, 0)} y={190} />
      <Rotulo texto="North End" sub="junto al puerto" op={entre(f, T(3), T(3) + 10) * entre(f, T(3) + 45, T(3) + 55, 1, 0)} y={190} />
      <Rotulo texto="Tanque de 15 m" sub="≈ 8,7 millones de litros de melaza" op={entre(f, T(3) + 55, T(3) + 65) * entre(f, FIN(3) + 5, FIN(3) + 14, 1, 0)} y={190} />
      <Rotulo texto="Tren elevado" sub="Commercial Street" op={entre(f, T(5) + 30, T(5) + 40) * entre(f, FIN(5), FIN(5) + 8, 1, 0)} y={190} />
      <Rotulo texto="21 muertos" sub="unos 150 heridos" op={entre(f, T(6) + 20, T(6) + 30) * entre(f, FIN(6), FIN(6) + 8, 1, 0)} y={190} grande />
      <Rotulo texto="Construido en 1915" sub="sin las pruebas necesarias" op={entre(f, T(7), T(7) + 10) * entre(f, FIN(7), FIN(7) + 8, 1, 0)} y={190} />
      <Rotulo texto="Hoy: Langone Park" sub="con una pequeña placa" op={entre(f, T(8) + 15, T(8) + 25)} y={190} />

      <div style={{position: 'absolute', bottom: 34, right: 34, fontFamily: FUENTE_TEXTO, fontSize: 22, color: TINTA, opacity: 0.75}}>
        Mapa: {meta.atribucion}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- composición
const Vineta: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none',
    background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(40,22,8,0.38) 100%)'}} />
);

const Fundido: React.FC<{children: React.ReactNode; dur: number}> = ({children, dur}) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 6, dur - 1, dur], [0, 1, 1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: op}}>{children}</AbsoluteFill>;
};

export const ShortMapa: React.FC<PropsShortMapa> = ({lt, meta, voz, mapa, ilustracion}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const ini = (i: number) => Math.round(lt.frases[i].inicio * fps);
  const a = 0, b = ini(1) - 3, c = ini(2) - 3;
  return (
    <AbsoluteFill style={{background: C.papel}}>
      <Sequence from={a} durationInFrames={b - a + 6}><Gancho src={ilustracion} dur={(b - a) / fps} /></Sequence>
      <Sequence from={b} durationInFrames={c - b + 6}><Fundido dur={c - b + 6}><MapaEEUU dur={c - b} /></Fundido></Sequence>
      <Sequence from={c}><Fundido dur={durationInFrames - c}><NorthEnd lt={lt} meta={meta} mapa={mapa} desde={c} /></Fundido></Sequence>
      <Vineta />
      <Subtitulos lt={lt} />
      <Audio src={staticFile(voz)} />
    </AbsoluteFill>
  );
};
