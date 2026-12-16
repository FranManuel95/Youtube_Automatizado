// Escenas del desenlace del Short 01: el frío, la excusa de la bomba, el juicio y las nuevas normas.
// Solo se muestran datos de la tabla verificada del piloto (119 demandantes, >5 años, ~1 M$, normas de MA).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FUENTE_TEXTO, FUENTE_TITULO} from '../estilo';
import {TanqueLateral} from './Cortes';
import {
  AMBAR, AMBAR_BRILLO, AMBAR_OSCURO, FondoPapel, H, PAPEL, Rotulo, TINTA, TINTA_SUAVE, W, entre,
} from './comun';

export const Lienzo: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>
);

export const Sello: React.FC<{texto: string; t0: number; f: number; top: number; giro?: number; tam?: number}> = ({texto, t0, f, top, giro = -11, tam = 96}) => {
  if (f < t0) return null;
  const s = Math.min(1, ((f - t0) / 6) ** 2);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: Math.min(1, s * 2)}}>
      <div style={{transform: `rotate(${giro}deg) scale(${2.6 - 1.6 * s})`, border: `10px solid ${AMBAR_OSCURO}`, padding: '8px 32px',
        fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: tam, color: AMBAR_OSCURO, letterSpacing: 5,
        background: 'rgba(243,230,200,0.6)', whiteSpace: 'nowrap'}}>{texto}</div>
    </div>
  );
};
export const temblorSello = (f: number, t0: number) => (f >= t0 + 6 && f < t0 + 14 ? Math.sin(f * 3) * 8 : 0);

// ---------------------------------------------------------------- el frío: la melaza se espesa
export const CorteFrio: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const frio = entre(f, 4, dur * 0.85);
  const mercurio = 0.7 - 0.55 * frio;
  // gota viscosa que cuelga y se va frenando hasta quedarse quieta
  const largo = 160 + 520 * (1 - Math.exp(-f / (10 + 60 * frio)));
  const ancho = 70 + 50 * frio;
  return (
    <AbsoluteFill>
      <FondoPapel suelo={H} />
      <Lienzo>
        {/* escarcha en las esquinas */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <line key={k} x1={k < 4 ? 0 : W} y1={300 + (k % 4) * 60} x2={(k < 4 ? 1 : -1) * 110 * frio + (k < 4 ? 0 : W)}
            y2={300 + (k % 4) * 60 + 40} stroke={TINTA_SUAVE} strokeWidth={4} opacity={0.6 * frio} />
        ))}
        {/* masa de melaza arriba */}
        <path d={`M300,360 Q540,${420 + 30 * Math.sin(f / 9)} 780,360 L780,330 L300,330 Z`} fill={AMBAR} stroke={AMBAR_OSCURO} strokeWidth={5} />
        <path d={`M${540 - ancho / 2},380 C${540 - ancho / 2},${380 + largo * 0.6} ${540 - ancho * 0.8},${380 + largo} 540,${380 + largo + ancho * 0.5}
          C${540 + ancho * 0.8},${380 + largo} ${540 + ancho / 2},${380 + largo * 0.6} ${540 + ancho / 2},380 Z`}
          fill={frio > 0.5 ? AMBAR_OSCURO : AMBAR} stroke={AMBAR_OSCURO} strokeWidth={5} />
        <path d={`M${540 - ancho * 0.18},400 L${540 - ancho * 0.18},${380 + largo * 0.8}`} stroke={AMBAR_BRILLO} strokeWidth={8} opacity={0.7} strokeLinecap="round" />
        {/* termómetro grande */}
        <g transform="translate(870 420)">
          <rect x={-26} y={0} width={52} height={560} rx={26} fill={PAPEL} stroke={TINTA} strokeWidth={6} />
          <circle cx={0} cy={600} r={52} fill={AMBAR} stroke={TINTA} strokeWidth={6} />
          <rect x={-13} y={560 - mercurio * 530} width={26} height={mercurio * 530 + 40} fill={AMBAR} />
          {Array.from({length: 10}, (_, k) => <line key={k} x1={26} y1={40 + k * 52} x2={50} y2={40 + k * 52} stroke={TINTA} strokeWidth={3} />)}
          <path d={`M-80,${120 + frio * 260} l-30,-30 m30,30 l-30,30`} stroke={TINTA} strokeWidth={8} fill="none" opacity={frio > 0.05 ? 1 : 0} />
          <line x1={-80} y1={120 + frio * 260} x2={-160} y2={120 + frio * 260} stroke={TINTA} strokeWidth={8} opacity={frio > 0.05 ? 1 : 0} />
        </g>
      </Lienzo>
      <Rotulo texto="Al enfriarse" sub="más espesa, más pegajosa" op={entre(f, 0, 8)} y={150} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- la excusa: una bomba anarquista
const Bomba: React.FC<{f: number; mecha: number}> = ({f, mecha}) => {
  const x = 540 + 160 * (1 - mecha), y = 640 - 110 * (1 - mecha) ** 1.5;
  return (
    <g>
      <circle cx={540} cy={860} r={210} fill={TINTA} />
      <circle cx={470} cy={790} r={46} fill={TINTA_SUAVE} opacity={0.6} />
      <rect x={490} y={630} width={100} height={60} fill={TINTA} />
      <path d={`M540,630 Q560,${560} ${x},${y}`} fill="none" stroke={TINTA_SUAVE} strokeWidth={10} strokeDasharray={`${mecha * 400 + 30} 600`} />
      {mecha > 0.02 && Array.from({length: 8}, (_, k) => {
        const a = (k / 8) * Math.PI * 2 + f / 3;
        const r = 18 + 14 * Math.abs(Math.sin(f * 1.7 + k));
        return <line key={k} x1={x} y1={y} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={AMBAR_BRILLO} strokeWidth={6} />;
      })}
    </g>
  );
};

export const CorteBomba: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const entra = entre(f, 0, 10);
  return (
    <AbsoluteFill>
      <FondoPapel suelo={H} />
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - entra) * 500}px) rotate(${(1 - entra) * -8}deg)`}}>
        <Lienzo><Bomba f={f} mecha={1 - entre(f, 0, dur * 1.4)} /></Lienzo>
      </div>
      <Rotulo texto="¿Una bomba?" sub="la versión de la empresa" op={entre(f, 0, 8)} y={190} grande />
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, textAlign: 'center', fontFamily: FUENTE_TEXTO, fontSize: 44,
        fontStyle: 'italic', color: TINTA, opacity: entre(f, 12, 22)}}>«anarquistas»</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- el juicio: no hubo bomba, estaba mal construido
export const CorteJuicio: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const tachado = entre(f, 2, 12);
  const fadeBomba = entre(f, dur * 0.22, dur * 0.3, 1, 0);
  const anios = Math.min(5, Math.floor(entre(f, dur * 0.04, dur * 0.28, 0, 5.99))); // llega a 5+ al decir «cinco»
  const tTanque = dur * 0.45;
  const opTanque = entre(f, tTanque, tTanque + 10);
  const tMazo = Math.round(dur * 0.72);
  const tiembla = temblorSello(f, tMazo);
  return (
    <AbsoluteFill style={{transform: `translateX(${tiembla}px)`}}>
      <FondoPapel suelo={1180} />
      <Lienzo>
        <g opacity={fadeBomba} transform="translate(540 760) scale(0.55) translate(-540 -760)">
          <Bomba f={f} mecha={0} />
          <line x1={250} y1={560} x2={250 + 580 * tachado} y2={560 + 560 * tachado} stroke={AMBAR} strokeWidth={34} strokeLinecap="round" />
          <line x1={830} y1={560} x2={830 - 580 * tachado} y2={560 + 560 * tachado} stroke={AMBAR} strokeWidth={34} strokeLinecap="round" />
        </g>
        <g opacity={opTanque}>
          <TanqueLateral f={f} pintura={1} grieta={entre(f, tTanque + 6, tTanque + 20)} />
        </g>
      </Lienzo>
      <Rotulo texto="5+ años de juicio" sub="119 demandantes · ≈ 1 millón de dólares" op={entre(f, dur * 0.1, dur * 0.18)} y={170} />
      <div style={{position: 'absolute', top: 380, left: 0, right: 0, textAlign: 'center', fontFamily: FUENTE_TITULO, fontWeight: 900,
        fontSize: 120, color: AMBAR, WebkitTextStroke: `4px ${TINTA}`, paintOrder: 'stroke fill',
        opacity: entre(f, dur * 0.04, dur * 0.1) * entre(f, tTanque, tTanque + 8, 1, 0)}}>
        {anios === 0 ? '' : `${anios} año${anios > 1 ? 's' : ''}${anios === 5 ? '+' : ''}`}
      </div>
      <Sello texto="MAL CONSTRUIDO" t0={tMazo} f={f} top={860} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- las nuevas normas: cálculos firmados
export const CorteFirma: React.FC<{
  dur: number; rotulo?: string; sub?: string; sello?: string; plano?: 'tanque' | 'presa'; firmante?: string; fondo?: string;
}> = ({dur, fondo, rotulo = 'Nuevas normas', sub = 'Massachusetts', sello = 'CÁLCULOS FIRMADOS', plano = 'tanque',
  firmante = 'ingeniero / arquitecto'}) => {
  const f = useCurrentFrame();
  const traza = entre(f, 0, dur * 0.45);
  const firma = entre(f, dur * 0.5, dur * 0.72);
  const tSello = Math.round(dur * 0.76);
  const AZUL = '#E9DFC6';
  return (
    <AbsoluteFill style={{transform: `translateX(${temblorSello(f, tSello)}px)`}}>
      {fondo ? <AbsoluteFill style={{background: fondo}} /> : <FondoPapel suelo={H} />}
      <div style={{position: 'absolute', left: 90, top: 350, width: 900, height: 1100, background: AZUL, border: `6px solid ${TINTA}`,
        boxShadow: `14px 14px 0 ${TINTA}`, transformOrigin: '50% 0', transform: `scale(0.8) rotate(${-2 + 2 * entre(f, 0, 12)}deg)`}}>
        <svg width={900} height={1100}>
          {/* cuadrícula */}
          {Array.from({length: 22}, (_, k) => <line key={k} x1={0} y1={k * 50} x2={900} y2={k * 50} stroke={TINTA_SUAVE} strokeWidth={1} opacity={0.25} />)}
          {Array.from({length: 18}, (_, k) => <line key={k} x1={k * 50} y1={0} x2={k * 50} y2={1100} stroke={TINTA_SUAVE} strokeWidth={1} opacity={0.25} />)}
          {/* plano del tanque: alzado + planta, dibujados poco a poco */}
          <g fill="none" stroke={TINTA} strokeWidth={5} strokeDasharray={`${traza * 2600} 2600`}>
            {plano === 'tanque' ? (
              <>
                <path d="M120,520 L120,260 L450,260 L450,520 Z M120,260 L285,200 L450,260" />
                <path d="M120,312 L450,312 M120,364 L450,364 M120,416 L450,416 M120,468 L450,468" />
                <circle cx={680} cy={390} r={130} />
                <circle cx={680} cy={390} r={95} strokeDasharray="10 10" />
              </>
            ) : (
              <>
                {/* alzado de la presa curva entre laderas + sección transversal escalonada */}
                <path d="M90,520 L170,250 L450,250 L520,520 Z" />
                <path d="M170,250 Q305,300 450,250 M140,330 Q305,385 480,330 M115,410 Q305,470 500,410" />
                <path d="M600,520 L600,230 L640,230 L650,290 L690,350 L730,410 L780,470 L830,520 Z" />
                <path d="M600,300 L660,300 M600,380 L705,380 M600,460 L760,460" strokeDasharray="8 8" />
              </>
            )}
          </g>
          <g stroke={AMBAR} strokeWidth={4} opacity={traza}>
            <line x1={490} y1={260} x2={490} y2={520} /><line x1={480} y1={260} x2={500} y2={260} /><line x1={480} y1={520} x2={500} y2={520} />
            <line x1={550} y1={560} x2={810} y2={560} />
          </g>
          {/* renglones de cálculos (garabatos genéricos, no son cálculos reales) */}
          {Array.from({length: 6}, (_, k) => (
            <path key={k} d={`M110,${650 + k * 48} ${Array.from({length: 14}, (_, j) => `q15,${j % 2 ? -14 : 14} 30,0`).join(' ')}`}
              fill="none" stroke={TINTA} strokeWidth={4} strokeDasharray={`${entre(f, dur * 0.15 + k * 4, dur * 0.4 + k * 4) * 520} 600`} />
          ))}
          {/* firma */}
          <line x1={480} y1={1010} x2={830} y2={1010} stroke={TINTA} strokeWidth={3} />
          <path d="M500,990 c20,-60 40,-60 30,0 c-8,40 30,-70 50,-30 c14,26 20,-36 44,-20 c22,16 6,40 34,10 c20,-22 30,-10 50,-14 c30,-6 50,-30 80,-20"
            fill="none" stroke={TINTA} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${firma * 700} 700`} />
          <text x={480} y={1050} fontFamily={FUENTE_TEXTO} fontSize={28} fill={TINTA_SUAVE} fontStyle="italic">{firmante}</text>
        </svg>
      </div>
      <Rotulo texto={rotulo} sub={sub} op={entre(f, 0, 8)} y={170} />
      <Sello texto={sello} t0={tSello} f={f} top={1000} giro={-8} tam={76} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cierre: placa + ola que enlaza con el gancho
export const Placa: React.FC<{op: number}> = ({op}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', opacity: op,
    transform: `scale(${0.85 + 0.15 * op})`}}>
    <div style={{width: 520, padding: '30px 34px', background: 'linear-gradient(160deg, #A9814A, #6E4C22)', border: `8px solid ${AMBAR_OSCURO}`,
      borderRadius: 10, boxShadow: '10px 12px 0 rgba(40,22,8,0.6)'}}>
      <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 40, color: '#F3E2BE', textAlign: 'center', letterSpacing: 4}}>BOSTON · 1919</div>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} style={{height: 10, margin: '16px auto 0', width: `${88 - k * 9}%`, background: 'rgba(243,226,190,0.45)', borderRadius: 5}} />
      ))}
    </div>
  </div>
);

// barrido de melaza al final: el último fotograma se parece al primero (la ola del gancho) → el bucle enlaza
export const OlaFinal: React.FC<{dur: number; color?: string; borde?: string; brillo?: string}> = ({
  dur, color = AMBAR, borde = AMBAR_OSCURO, brillo = AMBAR_BRILLO,
}) => {
  const f = useCurrentFrame();
  const u = entre(f, 0, dur);
  const x = -300 + u * (W + 600);
  const cresta = Array.from({length: 25}, (_, k) => {
    const y = (k / 24) * H;
    return `L${x + 120 * Math.sin(k * 0.9 + f / 4) + 60 * Math.sin(k * 2.3)},${y}`;
  }).join(' ');
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <path d={`M-10,0 ${cresta} L-10,${H} Z`} fill={color} stroke={borde} strokeWidth={14} />
        <path d={`M-10,0 ${cresta} L-10,${H} Z`} fill="none" stroke={brillo} strokeWidth={6} transform="translate(-60 0)" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- moraleja: «Veintiuna vidas. Por no probar un tanque.»
// El «21» del gancho vuelve (rima visual) y, con «probar», el tanque agrietado recibe el sello SIN PROBAR.
export const CorteMoraleja: React.FC<{
  dur: number; tProbar: number; cifra?: string; etiqueta?: string; sello?: string; tamSello?: number;
  objeto?: (f: number) => React.ReactNode;
}> = ({dur, tProbar, cifra = '21', etiqueta = 'VIDAS', sello = 'SIN PROBAR', tamSello = 96,
  objeto = (f) => <TanqueLateral f={f} pintura={1} grieta={1} />}) => {
  const f = useCurrentFrame();
  const u21 = Math.min(1, f / 5);
  const sube = entre(f, tProbar - 6, tProbar + 6);
  const opTanque = entre(f, tProbar - 8, tProbar);
  return (
    <AbsoluteFill style={{transform: `translateX(${temblorSello(f, tProbar + 4) + (f < 8 ? Math.sin(f * 3) * (8 - f) : 0)}px)`}}>
      <FondoPapel suelo={1180} />
      <Lienzo>
        <g opacity={opTanque}>{objeto(f)}</g>
      </Lienzo>
      <div style={{position: 'absolute', left: 0, right: 0, top: 520 - 400 * sube, display: 'flex', flexDirection: 'column', alignItems: 'center',
        transform: `scale(${(3.2 - 1.9 * u21 * u21) * (1 - 0.42 * sube)})`, opacity: Math.min(1, u21 * 2.5)}}>
        <div style={{fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 330, lineHeight: 0.9, color: AMBAR_BRILLO,
          WebkitTextStroke: `14px ${TINTA}`, paintOrder: 'stroke fill', textShadow: `14px 14px 0 ${AMBAR_OSCURO}`}}>{cifra}</div>
        <div style={{fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 64, color: TINTA, background: PAPEL,
          padding: '2px 22px', border: `4px solid ${TINTA}`, marginTop: 10, letterSpacing: 4}}>{etiqueta}</div>
      </div>
      <Sello texto={sello} t0={tProbar + 4} f={f} top={860} tam={tamSello} />
    </AbsoluteFill>
  );
};
