// Formato de public/<episodio>/episodio.json para la plantilla de episodios con mascotas (Chispa, Topo, Bit).
// Documentación y ejemplo: .claude/skills/short-animado-pro/references/mascotas.md
import type {Accion} from '../short/Muneco';

// Marca de tiempo relativa a las frases (1 = primera frase):
//   "3"     inicio de la frase 3        "3+20"  20 fotogramas después     "3-6"  6 antes
//   "3>"    final de la frase 3         "3>+10" 10 fotogramas tras el final
export type Marca = string;

export type Quien = 'chispa' | 'topo' | 'bit';

// palabras: [ini, fin] en segundos de cada palabra del texto (armar_dialogo.py con faster-whisper); opcional
export type Linea = {i: number; quien: Quien; texto: string; ini: number; fin: number; palabras?: [number, number][]};

export type Personaje = {
  x: number;            // posición horizontal del pie (0-1080)
  aparece?: Marca;      // cuándo cae en escena (por defecto, antes de su primera frase)
  espejo?: boolean;     // mirar a la izquierda (útil para el de la derecha)
  color?: string;       // color de fondo cuando habla
  movimientos?: {t: Marca; x: number; brusco?: boolean}[]; // desplazamientos (brusco = empujón: muelle rápido con rebote)
};

// Plano de cámara: desde la marca t, encuadre con zoom (1 = plano general) centrado en una mascota o en (x, y).
// corte = cambio seco (cuenta como cambio visual fuerte); si no, la cámara viaja con un muelle.
export type Plano = {t: Marca; zoom: number; quien?: Quien; x?: number; y?: number; corte?: boolean};

export type MarcaAccionEp = {t: Marca; accion: Accion; mira?: [number, number]};

type Base = {desde: Marca; hasta?: Marca}; // hasta por defecto: inicio de la frase siguiente a «desde»

export type Elemento = Base & (
  | {tipo: 'rotulo'; texto: string; y: number; size?: number; rot?: number; fondo?: string; color?: string}
  | {tipo: 'sello'; texto: string; x?: number; y: number; size?: number; rot?: number; color?: string}
  | {tipo: 'contador'; hasta_valor: number; etiqueta: string; y: number; dur?: number; color?: string}
  | {tipo: 'reloj'; texto: string; minutos: number; y?: number}
  | {tipo: 'taco'; cabecera: string; hojas: {t: Marca; dia: number | string; nombre?: string}[];
      rafaga?: {t: Marca; de: number; a: number; cada?: number; nombre?: string; final?: {dia: number | string; nombre?: string}};
      y?: number; escala?: [number, number]}
  | {tipo: 'mes'; titulo: string; dias: number; tachar?: [number, number]; tacha_desde?: Marca; resaltar?: number[]; y?: number}
  | {tipo: 'tarjeta'; titulo: string; filas: {texto: string; t: Marca; color?: string}[]; y?: number}
  | {tipo: 'cartel'; texto: string; x: number; y: number; rot?: number; cae?: Marca}
  | {tipo: 'bocadillo'; texto: string; quien: Quien; y?: number; color?: string}
  | {tipo: 'zzz'; x: number; y: number; color?: string}
  | {tipo: 'lottie'; src: string; x: number; y: number; ancho: number; loop?: boolean}
  // efecto de cómic pegado a la cabeza de una mascota (la sigue si se mueve)
  | {tipo: 'efecto'; efecto: 'gota' | 'vena' | 'estrellas' | 'rayos' | 'signo'; quien: Quien; texto?: string; color?: string}
  // imagen de archivo enmarcada (public/...), con crédito y licencia en el pie
  | {tipo: 'cuadro'; src: string; credito: string; x?: number; y: number; ancho: number; alto: number; rot?: number;
      marco?: 'oro' | 'papel'; titulo?: string}
) & {capa?: 'mundo' | 'pantalla'}; // mundo = se acerca con la cámara; pantalla = fijo (por defecto según el tipo)

export type DatosEpisodio = {
  titulo: string;
  voz: string;                          // ruta en public/, p. ej. "short-04/voz.wav"
  reparto: Partial<Record<Quien, Personaje>>;
  escala?: {base: number; crece: number}; // tamaño de las mascotas y cuánto crece el que habla
  suelo?: number;                       // y del suelo (pies)
  subtitulos_y?: number;
  acciones: Partial<Record<Quien, MarcaAccionEp[]>>;
  golpes?: {t: Marca; fuerza?: number}[];
  golpe_cada_turno?: number;            // golpe suave automático al cambiar de turno (0 = no)
  noche?: [Marca, Marca][];
  elementos: Elemento[];
  planos?: Plano[];
  escenarios?: {t: Marca; tipo: 'roma' | 'templo' | 'muralla' | 'pueblo' | 'campo' | 'ninguno'}[]; // silueta de fondo desde t
  cola?: number;                        // fotogramas tras la última frase
};

export type PropsMascotas = {
  episodio: string;                     // carpeta en public/, p. ej. "short-03"
  datos?: DatosEpisodio;
  lineas?: Linea[];
  envolventes?: Record<string, number[]>;
  visemas?: Record<string, string>;     // visemas.json (opcional)
};

// --- resolución de marcas ---
export const FPS = 30;
export const resolver = (m: Marca, lineas: Linea[]): number => {
  const r = /^\s*(\d+)\s*(>)?\s*([+-]\s*\d+)?\s*$/.exec(String(m));
  if (!r) throw new Error(`Marca de tiempo no válida: «${m}» (usa "3", "3+20", "3>" o "3>-5")`);
  const l = lineas[Number(r[1]) - 1];
  if (!l) throw new Error(`La marca «${m}» apunta a la frase ${r[1]}, pero solo hay ${lineas.length}`);
  const base = Math.round((r[2] ? l.fin : l.ini) * FPS);
  return base + (r[3] ? Number(r[3].replace(/\s/g, '')) : 0);
};
// fin por defecto de un elemento: inicio de la frase siguiente (o final del vídeo)
export const finPorDefecto = (m: Marca, lineas: Linea[], total: number): number => {
  const r = /^\s*(\d+)/.exec(String(m));
  const n = r ? Number(r[1]) : lineas.length;
  return n < lineas.length ? Math.round(lineas[n].ini * FPS) - 3 : total;
};
