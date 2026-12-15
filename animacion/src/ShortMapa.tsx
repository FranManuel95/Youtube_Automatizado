// Short vertical «mapa animado»: ilustración de gancho → EE. UU. → North End con la ola de melaza.
// Todo se sincroniza con linea_tiempo.json (inicio/fin de cada frase de la locución).
import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import {geoAlbersUsa, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import usAtlas from 'us-atlas/states-10m.json';
import {C, FUENTE_TEXTO, FUENTE_TITULO} from './estilo';
import {AMBAR, AMBAR_BRILLO, AMBAR_OSCURO, FiltroHervor, GranoPapel, H, PINTURA, Rotulo, TINTA, W, entre, suave} from './short/comun';
import {FotoArchivo} from './short/FotoArchivo';
import {GanchoOla, Revelacion} from './short/Gancho';
import {GuiasZonaSegura, PalabrasShort, SubtitulosPalabra} from './short/Subtitulos';
import {CorteCalendario, CorteConstruccion, CorteGoteo, CorteInfo, CorteRemaches} from './short/Cortes';
import {CorteBomba, CorteFirma, CorteFrio, CorteJuicio, CorteMoraleja, OlaFinal} from './short/CortesFinal';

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
  palabras?: PalabrasShort; guias?: boolean;
};

const COLA = 1.2; // segundos tras la última frase (ya incluye la pausa final de la locución)

export const duracionShort = (lt: LineaTiempoShort, fps: number) => Math.ceil((lt.duracion + COLA) * fps);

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
  const zSig = interpolate(f + 1, [0, dur], [1, 7], {extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const estela = Math.min(6, (zSig - z) * 10);
  return (
    <AbsoluteFill style={{background: C.papel}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{filter: `blur(${estela.toFixed(1)}px)`}}>
        <g transform={`translate(${W / 2} ${H * 0.45}) scale(${z}) translate(${-cx} ${-cy})`}>
          {estados.features.map((s: any, k: number) => (
            <path key={k} d={camino(s) ?? ''} fill={s.id === '25' ? '#E9D2A6' : C.papelOscuro}
              stroke={TINTA} strokeWidth={1.4 / z} />
          ))}
          <circle cx={BOSTON[0]} cy={BOSTON[1]} r={(9 * pulso) / Math.sqrt(z)} fill={AMBAR} stroke={TINTA} strokeWidth={2 / z} />
        </g>
      </svg>
      <Rotulo texto="Boston, Massachusetts" op={entre(f, 2, 8) * entre(f, dur - 8, dur, 1, 0)} y={260} />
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

// escombros que salen despedidos en el frente de la ola
const Escombros: React.FC<{f: number; t0: number; cx: number; cy: number; r: number}> = ({f, t0, cx, cy, r}) => {
  const u = f - t0;
  if (u < 0 || u > 90) return null;
  return (
    <g>
      {Array.from({length: 26}, (_, k) => {
        const ang = Math.PI * (0.05 + 0.9 * ((k * 0.618) % 1)); // hacia el sur (abajo) y los lados
        const v = 9 + ((k * 37) % 11);
        const d = r * 0.6 + v * u;
        const x = cx + Math.cos(ang) * d;
        const y = cy + Math.sin(ang) * d * 1.2 - 0.5 * Math.max(0, 40 - u) * 2;
        const tam = 26 + ((k * 13) % 34);
        return <rect key={k} x={x} y={y} width={tam} height={tam * 0.6} fill={k % 3 ? TINTA : PINTURA}
          transform={`rotate(${u * (7 + k)} ${x} ${y})`} opacity={1 - u / 90} />;
      })}
    </g>
  );
};

const NorthEnd: React.FC<{lt: LineaTiempoShort; meta: MetaMapa; mapa: string; desde: number}> = ({lt, meta, mapa, desde}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const T = (i: number) => Math.round(lt.frases[i].inicio * fps) - desde; // frame local de la frase i
  const FIN = (i: number) => Math.round(lt.frases[i].fin * fps) - desde;
  const tanque = meta.marcas['Langone Park'];
  const ppm = meta.ppm;
  const R = 13.7 * ppm; // radio del tanque (~27 m de diámetro) en píxeles de mapa
  const rotura = T(7);

  const claves: Cam[] = [
    {t: 0, s: 0.55, x: meta.ancho * 0.5, y: meta.alto * 0.42},
    {t: 16, s: 0.62, x: tanque.x, y: tanque.y + 250},
    {t: 45, s: 1.05, x: tanque.x, y: tanque.y + 120},
    {t: rotura - 1, s: 1.25, x: tanque.x, y: tanque.y + 90}, // oculto bajo los cortes
    {t: rotura + 6, s: 1.2, x: tanque.x, y: tanque.y + 110},
    {t: FIN(7), s: 0.78, x: tanque.x - 40, y: tanque.y + 380},
    {t: FIN(8), s: 0.85, x: tanque.x - 60, y: tanque.y + 340},
    {t: T(12) - 1, s: 1.2, x: tanque.x, y: tanque.y + 120}, // oculto bajo los cortes del desenlace
    {t: T(12) + 45, s: 0.8, x: tanque.x, y: tanque.y + 200},
    {t: T(12) + 200, s: 0.7, x: tanque.x, y: tanque.y + 220},
  ];
  const cam = camara(f, claves);
  const temblor = f >= rotura && f < rotura + 36 ? Math.sin(f * 2.7) * 22 * (1 - (f - rotura) / 36) : 0;

  // melaza
  const expansion = entre(f, rotura, FIN(7), 0, 1);
  const radio = R * 0.6 + expansion * 120 * ppm * 0.95;
  const espesa = entre(f, T(8), FIN(8));
  const retira = entre(f, T(12) - 2, T(12), 0, 1);
  const opMelaza = (f >= rotura ? 0.88 : 0) * (1 - retira);
  const fase = f / (8 + espesa * 40); // al espesarse se mueve más despacio

  // tanque (pintado de marrón): entero hasta la rotura, luego queda el fondo reventado
  const opTanque = entre(f, 4, 14) * (f < rotura ? 1 : 0.35) * (1 - retira);

  const elevado = meta.calles['Commercial Street'] ?? [];
  const opElevado = entre(f, rotura + 30, rotura + 50) * (1 - retira);
  const mitad8 = Math.round((T(8) + FIN(8)) / 2);
  const parque = tanque.poligono.map((p) => p.join(',')).join(' ');
  const opParque = entre(f, T(12), T(12) + 20);

  return (
    <AbsoluteFill style={{background: C.papel, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: meta.ancho, height: meta.alto, transformOrigin: '0 0',
        transform: `translate(${W / 2 + temblor}px, ${H * 0.4 + temblor * 0.5}px) scale(${cam.s}) translate(${-cam.x}px, ${-cam.y}px)`}}>
        <Img src={staticFile(mapa)} style={{width: meta.ancho, height: meta.alto}} />
        <svg width={meta.ancho} height={meta.alto} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <radialGradient id="melaza" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor={espesa > 0.5 ? AMBAR_OSCURO : AMBAR_BRILLO} />
              <stop offset="70%" stopColor={AMBAR} />
              <stop offset="100%" stopColor={AMBAR_OSCURO} />
            </radialGradient>
            <pattern id="rayas" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#3A1B06" strokeWidth="2" opacity={0.25 + espesa * 0.35} />
            </pattern>
          </defs>
          {/* parque actual */}
          <polygon points={parque} fill="#8FA36A" opacity={opParque * 0.55} stroke={TINTA} strokeWidth={6} strokeDasharray="18 10" />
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
          {/* melaza */}
          <g opacity={opMelaza}>
            <path d={mancha(tanque.x, tanque.y + radio * 0.15, radio, fase)} fill="url(#melaza)" stroke="#2E1404" strokeWidth={8} />
            <path d={mancha(tanque.x, tanque.y + radio * 0.15, radio, fase)} fill="url(#rayas)" />
            {[0.35, 0.6].map((k) => (
              <path key={k} d={mancha(tanque.x, tanque.y + radio * 0.12, radio * k, fase * 1.4 + k * 5)} fill="none"
                stroke={AMBAR_BRILLO} strokeWidth={6} opacity={0.6 * (1 - espesa)} />
            ))}
          </g>
          <Escombros f={f} t0={rotura} cx={tanque.x} cy={tanque.y} r={radio} />
          {/* tanque (vista cenital con sombra) */}
          <g opacity={opTanque} transform={`translate(${tanque.x} ${tanque.y})`}>
            <ellipse cx={14} cy={18} rx={R} ry={R} fill="#000" opacity={0.25} />
            <circle r={R} fill={PINTURA} stroke={TINTA} strokeWidth={8} />
            <circle r={R * 0.72} fill="none" stroke={TINTA} strokeWidth={3} strokeDasharray="4 9" />
            <circle r={R * 0.08} fill={TINTA} />
          </g>
        </svg>
      </div>

      {/* rótulos de pantalla */}
      <Rotulo texto="North End" sub="junto al puerto" op={entre(f, 3, 9) * entre(f, 40, 46, 1, 0)} y={190} />
      <Rotulo texto="Tren elevado" sub="Commercial Street" op={entre(f, rotura + 45, rotura + 55) * entre(f, FIN(7), FIN(7) + 8, 1, 0)} y={190} />
      {/* «21 muertos» va ahora sobre la foto de archivo (FotoArchivo) */}
      {/* cierre: ya no hay parque ni placa en pantalla; la frase 12 es la moraleja (CorteMoraleja) */}

      <div style={{position: 'absolute', bottom: 34, right: 34, fontFamily: FUENTE_TEXTO, fontSize: 22, color: TINTA, opacity: 0.75}}>
        Mapa: {meta.atribucion}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- composición
const Vineta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.85 + 0.15 * Math.sin(f / 38),
      background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(40,22,8,0.42) 100%)'}} />
  );
};

const Hervor: React.FC = () => <FiltroHervor f={useCurrentFrame()} />;
const Grano: React.FC = () => <GranoPapel f={useCurrentFrame()} />;

// entrada de corte: la hoja de papel entra deslizándose con un ligero giro
const Hoja: React.FC<{children: React.ReactNode; lado: number; dur: number}> = ({children, lado, dur}) => {
  const f = useCurrentFrame();
  const u = entre(f, 0, 9);
  const deriva = 1 + 0.035 * (f / Math.max(1, dur)); // empuje lento: ninguna hoja queda fija
  return (
    <AbsoluteFill style={{transform: `translateX(${lado * (1 - u) * W}px) rotate(${lado * (1 - u) * 6}deg)`,
      boxShadow: u < 1 ? '0 0 60px rgba(40,22,8,0.5)' : 'none', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${deriva})`, filter: 'url(#hervor)'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const Fundido: React.FC<{children: React.ReactNode; dur: number}> = ({children, dur}) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 6, dur - 1, dur], [0, 1, 1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: op}}>{children}</AbsoluteFill>;
};

export const ShortMapa: React.FC<PropsShortMapa> = ({lt, meta, voz, mapa, palabras, guias}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const ini = (i: number) => Math.round(lt.frases[i].inicio * fps);
  const fin = (i: number) => Math.round(lt.frases[i].fin * fps);
  // gancho: ola + 21 (frase 0) → AGUA/MELAZA (frase 1) → zoom EE. UU. (1,3 s) → North End
  const b = ini(1) - 3, c = ini(2) - 3, d = ini(2) + 36;
  const veintiuna = palabras?.frases[0]?.palabras.find((p) => /veintiuna/i.test(p.w));
  const t21 = veintiuna ? Math.round(veintiuna.ini * fps) : Math.round(b * 0.6);
  // cortes explicativos: de mitad de la frase 2 hasta que estalla (frase 7)
  const mitad2 = Math.round((ini(2) + fin(2)) / 2) - 6;
  const cortes: {de: number; a: number; C: React.FC<{dur: number}>}[] = [
    {de: mitad2, a: ini(3) - 4, C: CorteInfo},
    {de: ini(3) - 4, a: ini(4) - 4, C: CorteConstruccion},
    {de: ini(4) - 4, a: ini(5) - 4, C: CorteGoteo},
    {de: ini(5) - 4, a: ini(6) - 4, C: CorteCalendario},
    {de: ini(6) - 4, a: ini(7), C: CorteRemaches},
    // desenlace: el frío (1.ª mitad de la frase 8), la excusa, el juicio y las nuevas normas
    {de: ini(8) - 4, a: Math.round((ini(8) + fin(8)) / 2) - 8, C: CorteFrio},
    {de: ini(9) - 4, a: ini(10) - 4, C: CorteBomba},
    {de: ini(10) - 4, a: ini(11) - 4, C: CorteJuicio},
    {de: ini(11) - 4, a: ini(12) - 2, C: CorteFirma},
  ];
  const OLA = 24; // fotogramas del barrido final
  // fotos de archivo (dominio público), colocadas en la palabra exacta de la locución
  const enPalabra = (i: number, patron: RegExp, defecto: number) => {
    const p = palabras?.frases.find((x) => x.i === i)?.palabras.find((w) => patron.test(w.w));
    return p ? Math.round(p.ini * fps) - 2 : defecto;
  };
  const tArraso = enPalabra(7, /arras/i, ini(7) + 45);
  const tVias = enPalabra(7, /^v[ií]as/i, ini(7) + 100);
  const tAtrapo = enPalabra(8, /atrap/i, Math.round((ini(8) + fin(8)) / 2));
  const tProbar = enPalabra(12, /probar/i, ini(12) + 45) - ini(12);
  const Moraleja: React.FC<{dur: number}> = ({dur}) => <CorteMoraleja dur={dur} tProbar={tProbar} />;
  const fotos = [
    {de: tArraso, a: tVias, src: 'short-01/archivo/panorama.jpg', ancho: 1920, alto: 1528,
      ini: {x: 0.3, y: 0.62, s: 1.0}, fin: {x: 0.62, y: 0.55, s: 1.12}, credito: 'Foto: Boston Public Library · 15-ene-1919'},
    {de: tVias, a: fin(7) + 8, src: 'short-01/archivo/elevado.jpg', ancho: 2048, alto: 1534,
      ini: {x: 0.55, y: 0.45, s: 1.15}, fin: {x: 0.5, y: 0.5, s: 1.0}, credito: 'Foto de archivo · 1919 · dominio público'},
    {de: tAtrapo, a: ini(9) - 4, src: 'short-01/archivo/escombros.jpg', ancho: 1176, alto: 878,
      ini: {x: 0.62, y: 0.5, s: 1.0}, fin: {x: 0.45, y: 0.52, s: 1.1}, credito: 'Foto de archivo · 1919 · dominio público',
      rotulo: {texto: '21 muertos', sub: 'unos 150 heridos', grande: true}},
  ];
  return (
    <AbsoluteFill style={{background: C.papel}}>
      <Hervor />
      <Sequence from={0} durationInFrames={b}>
        <AbsoluteFill style={{filter: 'url(#hervor)'}}><GanchoOla dur={b} t21={t21} /></AbsoluteFill>
      </Sequence>
      <Sequence from={b} durationInFrames={c - b}><Revelacion dur={c - b} /></Sequence>
      <Sequence from={c} durationInFrames={d - c}><MapaEEUU dur={d - c} /></Sequence>
      <Sequence from={d - 2}><Fundido dur={durationInFrames - d}><NorthEnd lt={lt} meta={meta} mapa={mapa} desde={d - 2} /></Fundido></Sequence>
      {cortes.map(({de, a: hasta, C: Corte}, k) => (
        <Sequence key={k} from={de} durationInFrames={hasta - de}>
          <Hoja lado={k % 2 ? -1 : 1} dur={hasta - de}><Corte dur={hasta - de} /></Hoja>
        </Sequence>
      ))}
      <Sequence from={ini(12) - 2} durationInFrames={durationInFrames - OLA + 6 - (ini(12) - 2)}>
        <Hoja lado={1} dur={durationInFrames - OLA + 6 - (ini(12) - 2)}><Moraleja dur={durationInFrames - OLA + 6 - (ini(12) - 2)} /></Hoja>
      </Sequence>
      {fotos.map((x, k) => (
        <Sequence key={`foto${k}`} from={x.de} durationInFrames={x.a - x.de}>
          <FotoArchivo src={x.src} ancho={x.ancho} alto={x.alto} dur={x.a - x.de} de={x.ini} a={x.fin} credito={x.credito} rotulo={x.rotulo} />
        </Sequence>
      ))}
      <Sequence from={durationInFrames - OLA}><OlaFinal dur={OLA} /></Sequence>
      <Vineta />
      <Grano />
      <SubtitulosPalabra frases={lt.frases} palabras={palabras} />
      {guias && <GuiasZonaSegura />}
      <Audio src={staticFile(voz)} />
    </AbsoluteFill>
  );
};
