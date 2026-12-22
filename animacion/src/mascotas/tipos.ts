// Formato de public/<episodio>/episodio.json para la plantilla de episodios con mascotas (Chispa, Topo, Bit).
// Documentación y ejemplo: .claude/skills/short-animado-pro/references/mascotas.md
import type {Accion, Traje} from '../short/Muneco';
import type {TrajeCompleto} from '../short/vestuario';
import type {Gag} from '../short/gags';
import type {Luz, TipoMundo} from './cine';
import type {ClaseInteraccion} from './movimiento';
import type {ElementoVolcan2} from './volcan2';
import type {ElementoRayo} from './rayo';
import type {ElementoHipo} from './hipo';
import type {ElementoPueblo} from './pueblo';
import type {ElementoCiudad} from './ciudad';
import type {ElementoSau} from './sau';
import type {ElementoValdivia} from './valdivia';
import type {ElementoSkylab} from './skylab';
import type {ElementoIndiana} from './indiana';
import type {ElementoEscena} from './escenas';
import type {ElementoRecursos} from './recursos';
import type {ElementoBiblioteca, MundoGenerico} from './biblioteca_elementos';
import type {DatosCine} from './camara_cine';
import type {ElementoSelva, MundoCine} from './selva';
import type {ElementoBrasil, MundoBrasil} from './brasil';
import type {ElementoRjukan} from './rjukan';
import type {ElementoOkene} from './okene';
import type {ElementoApolo} from './apolo';
import type {ElementoAlvarenga} from './alvarenga';
import type {ElementoLos33} from './los33';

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
  espejos?: {t: Marca; espejo: boolean}[]; // cambios de orientación desde t (p. ej. para huir corriendo)
  color?: string;       // color de fondo cuando habla
  // desplazamientos. Sin «accion»: muelle de siempre (brusco = empujón). Con «accion» (anda · corre · gatea · nada · vuela ·
  // trepa · resbala · arrastrado · salta · cae): se desplaza con ese ciclo y los pies siguen la distancia (no patinan).
  // y = altura final sobre el suelo en px · dur = fotogramas · alto = altura del arco de «salta» · gira: false = no se vuelve
  movimientos?: {t: Marca; x: number; y?: number; brusco?: boolean; accion?: string; dur?: number; alto?: number; gira?: boolean; objeto?: string}[];
  trajes?: {t: Marca; traje: Traje | TrajeCompleto | 'ninguno'}[];          // vestuario desde t (sombrero de general, salacot, gorra…)
};

// Plano de cámara: desde la marca t, encuadre con zoom (1 = plano general) centrado en una mascota o en (x, y).
// corte = cambio seco (cuenta como cambio visual fuerte); si no, la cámara viaja con un muelle.
// Recetas: seguimiento = quien (la cámara sigue a la mascota cada fotograma) · whip pan = latigo · plano detalle = zoom 2.2-3
// sobre quien o (x, y) · paneo / dolly = «a»: tras llegar al encuadre, la cámara viaja en línea hasta «a» en a.dur fotogramas
// (paneo: cambia x/y; dolly: cambia zoom; ambos a la vez = travelling).
export type Plano = {t: Marca; zoom: number; quien?: Quien; x?: number; y?: number; corte?: boolean; latigo?: boolean; // latigo = barrido con desenfoque
  a?: {x?: number; y?: number; zoom?: number; quien?: Quien; dur?: number}};

// acción de una mascota desde t. objeto: lo que lleva en la mano (come → muslo|manzana|pizza|helado|bocata ·
// carga → caja|roca|saco|cofre|sandia). Lista completa de acciones: src/short/locomocion.ts y references/mascotas.md
export type MarcaAccionEp = {t: Marca; accion: Accion; mira?: [number, number]; objeto?: string};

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
  // gag de reacción de la biblioteca (src/short/gags.tsx): deforma/colorea a la mascota y dibuja piezas pegadas a ella.
  //   duración por defecto DUR_GAG[gag] si no hay «hasta»; objeto: chatarra|ladrillo|tornillo (incrustado), derecha (pegado),
  //   izquierda (vuela_paraguas). propio = gag exclusivo de esta historia (el auditor exige ≥ 2 por vídeo).
  //   Topo: tortita · carbonizado · congelado · chicle · disparado · flan · globo · alma · sin_casco* · incrustado ·
  //         mandibula · escondido* · abollado* · hundido · vuela_paraguas · enredado · pegado      (* necesitan casco)
  //   Bit: error404 · antena_chispas      Chispa: erizada · ojos_tapados · antena_chispas
  | {tipo: 'gag'; gag: Gag; quien: Quien; objeto?: string; propio?: boolean}
  //   ampliación: corazones · bombilla · derretida · mareo · vapor · revolcon · ojos_estrella · sonrojo (cualquiera) ·
  //   pantallazo_azul · cortocircuito · escaneo · descargando (Bit)
  // interacción entre dos mascotas (src/mascotas/movimiento.ts): se acercan, actúan y vuelven a su sitio al acabar
  //   choca (choque de manos) · abrazo · empujon (quien empuja a con) · carga (quien levanta a con) · hombros (con se sube a
  //   hombros de quien) · pelea (nube de pelea cómica) · esconde (con se esconde detrás de quien) · tira_mano (quien arrastra a con)
  | {tipo: 'interaccion'; clase: ClaseInteraccion; quien: Quien; con: Quien}
  // efecto de cómic pegado a la cabeza de una mascota (la sigue si se mueve)
  | {tipo: 'efecto'; efecto: 'gota' | 'vena' | 'estrellas' | 'rayos' | 'signo'; quien: Quien; texto?: string; color?: string}
  // imagen de archivo enmarcada (public/...), con crédito y licencia en el pie
  | {tipo: 'cuadro'; src: string; credito: string; x?: number; y: number; ancho: number; alto: number; rot?: number;
      marco?: 'oro' | 'papel'; titulo?: string}
  // --- cine (episodios de viaje) ---
  | {tipo: 'emu'; x: number; y?: number; esc?: number; corre?: boolean; espejo?: boolean; jefe?: boolean; mira?: 'frente' | 'camara';
      movimientos?: {t: Marca; x: number; y?: number}[]; delante?: boolean; soloCabeza?: boolean}
  | {tipo: 'bandada'; n: number; de_x: number; a_x: number; y?: number; prof?: [number, number]; semilla?: number; dur?: number;
      dispersa?: Marca; quietos?: boolean; delante?: boolean}
  | {tipo: 'portal'; x: number; y: number; r?: number; absorbe?: Marca; escupe?: Marca}
  | {tipo: 'camion'; x: number; y?: number}
  | {tipo: 'ametralladora'; x: number; y?: number; esc?: number; dispara?: Marca; atasca?: Marca; espejo?: boolean}
  | {tipo: 'onomatopeya'; texto: string; x: number; y: number; size?: number; color?: string; rot?: number}
  | {tipo: 'particulas'; clase: 'polvo' | 'plumas' | 'confeti' | 'ceniza' | 'melaza'; x: number; y: number; ancho?: number; n?: number}
  // volcán que crece: cada fase (0 grieta · 1 montículo · 2 cerro · 3 cono con lava) se alcanza en `dur` fotogramas desde t
  | {tipo: 'volcan'; x: number; y?: number; esc?: number; fases: {t: Marca; fase: number; dur?: number}[]}
  | {tipo: 'edificio'; x: number; y?: number; pisos?: number; esc?: number}   // referencia de escala
  | {tipo: 'torre'; x: number; y?: number; esc?: number}                      // torre de iglesia en un campo de lava
  | {tipo: 'jinete'; de_x: number; a_x: number; y?: number; esc?: number; dur?: number; bueyes?: boolean}
  | {tipo: 'cartela'; texto: string; sub?: string; y?: number}
  // cierre «síguenos» SIN voz, adaptado al vídeo: texto con *resaltado* (p. ej. «¿Más historias que *YA PASARON*?»); se funde al
  // final para que el bucle con el fotograma 0 no se note. Va en la franja de arriba (y 300 por defecto), lejos de subtítulos y UI
  | {tipo: 'siguenos'; texto: string; boton?: string; y?: number}
  // --- Short 06 (melaza) ---
  // tanque: fases 0 entero · 1 pintado de marrón con goteras · 2 remaches que saltan · 3 reventado (dur en fotogramas, 1 = corte)
  | {tipo: 'tanque'; x: number; y?: number; esc?: number; fases: {t: Marca; fase: number; dur?: number}[]}
  // ola de melaza que avanza de de_x a a_x (frente) en dur fotogramas; delante = se pinta delante de las mascotas (pies pegados)
  | {tipo: 'ola'; de_x: number; a_x: number; y?: number; alto?: number; dur?: number; espesa?: Marca; delante?: boolean}
  | {tipo: 'elevado'; x: number; y: number; ancho?: number; dobla?: Marca}          // tren elevado que se dobla
  | {tipo: 'termometro'; x?: number; y?: number; de?: number; a?: number; dur?: number; etiqueta?: string}
  | {tipo: 'bomba'; x?: number; y?: number; tacha?: Marca; texto?: string}       // bomba con mecha; tacha = X roja
  | ElementoVolcan2                                                          // cifra, lava, tapon, cae (volcan2.tsx)
  | ElementoRayo                                                             // rayo, rascacielos, torre_vigia, silueta, vineta, chamusca (rayo.tsx)
  | ElementoHipo                                                             // hipopotamo, manada, verja, sedal, bicho (hipo.tsx)
  | ElementoSkylab                                                           // chatarra, agujero, estacion, lluvia, multa, paraguas, canguro (skylab.tsx)
  | ElementoEscena                                                           // destello, estela_humo, onda, fachada, comparacion, aula, casas, nivel, aguacero, grifo (escenas.tsx)
  | ElementoRecursos                                                         // vuela, bombo, billetes, cava, ovejas, enchufe, linterna, muneco_nieve, atasco (recursos.tsx)
  | ElementoSau                                                              // iglesia, agua, pez (sau.tsx)
  | ElementoValdivia                                                         // grieta, farola, sismografo, planeta, mapa_pacifico, derrumbe (valdivia.tsx)
  | ElementoCiudad                                                           // semaforo, coche, radio, esquiador, bola, avalancha, oscuridad, centrales, ventanas (ciudad.tsx)
  | ElementoIndiana                                                         // oficina, bell, caja, plano_calle, rodillos, centralita, pasarela (indiana.tsx)
  | ElementoPueblo                                                           // casa, decimo, vecino, casitas, niebla, ventana, nevada (pueblo.tsx)
  // --- biblioteca genérica (biblioteca_elementos.tsx), válida para cualquier historia ---
  //   fx (efectos) · prop (objetos y vehículos, con «lleva» para montar mascotas) · transicion · dato · linea_tiempo · mapa_pin ·
  //   flecha · comparativa · cronometro · barras. Tabla de parámetros en references/mascotas.md
  | ElementoBiblioteca
  // --- cine / Short 18 (selva.tsx): asiento_avion · avion_lansa · semilla_arce · asiento_giro · copas_brocoli · inventario ·
  //   caramelos · sandalia · gusanos · cartel_ruta · lianas_estudio
  | ElementoSelva
  // --- Short 21 (brasil.tsx): botella_techo · botella_pet · tejado · vela · ojos_noche · mapa_luces · tejados_luz · coche_viejo
  | ElementoBrasil
  // --- Short 22 (rjukan.tsx): valle · seccion_valle · boceto · espejos_cerca · plaza_cenital
  | ElementoRjukan
  | ElementoOkene
  // --- Short 19 v2 (apolo.tsx): cosmos · apolo · cabina_lm · buzon · filtros · tripulacion · control_mision · radio_houston · amerizaje
  | ElementoApolo
  // --- Short 24 (alvarenga.tsx): atolon · puerto · mar_abierto · mapa_deriva · comida · calendario · regreso
  | ElementoAlvarenga
  | ElementoLos33
) & {capa?: 'mundo' | 'pantalla'}; // mundo = se acerca con la cámara; pantalla = fijo (por defecto según el tipo)

export type DatosEpisodio = {
  titulo: string;
  voz: string;                          // ruta en public/, p. ej. "short-04/voz.wav"
  reparto: Partial<Record<Quien, Personaje>>;
  escala?: {base: number; crece: number}; // tamaño de las mascotas y cuánto crece el que habla
  suelo?: number;                       // y del suelo (pies)
  subtitulos_y?: number;
  subtitulos_corte?: number;  // máximo de letras por trozo (p. ej. 38): la frase se enseña por partes, nunca más de 2 líneas
  subtitulos_sombra?: boolean;  // sombra difusa oscura alrededor del subtítulo (fondos oscuros/lluvia de cine); por defecto, solo contorno
  acciones: Partial<Record<Quien, MarcaAccionEp[]>>;
  golpes?: {t: Marca; fuerza?: number}[];
  golpe_cada_turno?: number;            // golpe suave automático al cambiar de turno (0 = no)
  noche?: [Marca, Marca][];
  // tomas 3D ya renderizadas con Blender (animacion/blender/): desde «t» y hasta la siguiente, el vídeo ocupa toda la pantalla y no se
  //   pinta el mundo 2D ni las mascotas; subtítulos, cifras, cierre y sonido siguen igual. archivo = ruta en public/; ini = segundos que se saltan
  planos3d?: {t: Marca; archivo: string; ini?: number}[];
  // planos 2D «pintura» a pantalla completa (planos_pintados.tsx): mismas reglas que planos3d; plano = nombre en PLANOS
  pintados?: {t: Marca; plano: string}[];
  elementos: Elemento[];
  planos?: Plano[];
  escenarios?: {t: Marca; tipo: 'roma' | 'templo' | 'muralla' | 'pueblo' | 'campo' | 'ninguno'}[]; // silueta de fondo desde t
  cola?: number;                        // fotogramas tras la última frase
  // --- cine ---
  mundos?: {t: Marca; tipo: TipoMundo | MundoGenerico | MundoCine | MundoBrasil; luz?: Luz; viaje?: number; apagon?: boolean; nieve?: boolean;
    agua?: 'ninguna' | 'arroyo' | 'riachuelo' | 'rio'; campamento?: boolean}[]; // decorado desde t (viaje = travelling en px/s)
  // cine (selva.tsx, con capas de paralaje reales): selva_amazonica (agua, campamento) · cielo_tormenta
  // genéricos (biblioteca_elementos.tsx): campo · playa · montana · casa · laboratorio · espacio · desierto · mar · urbe · arboleda
  nombres?: boolean;                    // false = sin la etiqueta con el nombre de quien habla encima del subtítulo
  bandas?: [Marca, Marca][];            // bandas negras de cine
  lento?: [Marca, Marca, number?][];    // cámara lenta del mundo (factor, por defecto 0.3): emús, partículas, ruedas
  // --- vestuario, estados, pantallas de Bit, luz y estudio vestido (vestuario.tsx · vestuario_episodio.tsx · mascotas.md §Vestuario) ---
  vestuario?: MarcaVestuario[];         // trajes completos y accesorios de mano desde t (cada marca hereda lo anterior de esa mascota)
  estados?: MarcaEstado[];              // estados 0-1 que se funden hasta el valor nuevo en «dur» fotogramas (30 por defecto)
  pantallas?: MarcaPantalla[];          // modo temático de la pantalla de Bit (sustituye a los ojos; la boca sigue hablando)
  luz?: MarcaLuz[] | MarcaLuz;          // ambiente: oscuro (con conos de linternas/cascos) · alarma · selva · agua
  estudio?: MarcaEstudio[];             // estudio «vestido» con el tema del episodio (sigue siendo el estudio de color)
} & DatosCine; // --- MOTOR DE CINE (camara_cine.tsx · mascotas.md §Cine): tomas · profundidad · atmosfera · primer_termino ·
//   luz_cine · relampagos · grado · pausas. Si «tomas» existe, sustituye a «planos».

// valores 0-1 de cada estado (ver ESTADOS en short/vestuario.tsx)
export type EstadosEp = Partial<Record<'barro' | 'tiznado' | 'mojado' | 'roto' | 'cansado' | 'barba' | 'hojas' | 'despeinado' | 'sudor'
  | 'frio' | 'quemado', number>>;
// traje: astronauta · minero · explorador · chubasquero · buzo · piloto · azafata · bombero · medico · cientifico · cocinero · granjero
//   · invierno · playa · policia · detective · pirata · rey · obrero · deportista · superheroe · mago · (sombreros antiguos) · ninguno
// mano/manoI: linterna · mapa · brujula · cinta · calcetin · walkie · cuerda · paraguas · baston · lupa · llave · antorcha · bandera
//   · nota · null (suelta lo que llevaba)
export type MarcaVestuario = {
  t: Marca; quien: Quien; traje?: string; mano?: string | null; manoI?: string | null;
  estado?: EstadosEp;      // estados de golpe (sin fundido) en esa marca
  lampara?: boolean;       // enciende/apaga la lámpara del casco (minero, o el casco de Topo); proyecta luz si hay «luz: oscuro»
  apunta?: number;         // grados del haz de la lámpara del casco (0 = al frente, + hacia abajo; 17 por defecto). La linterna sigue al brazo
  poof?: boolean;          // nube de cambio (por defecto sí cuando cambia el traje)
};
export type MarcaEstado = {t: Marca; quien: Quien; dur?: number} & EstadosEp;
export type MarcaPantalla = {t: Marca; hasta?: Marca; quien?: Quien; modo: 'gps' | 'brujula' | 'radar' | 'co2' | 'dias' | 'senal'
  | 'fenix' | 'texto' | 'bateria' | 'ninguno'; valor?: number; texto?: string; dur?: number};
export type MarcaLuz = {t: Marca; hasta?: Marca; tipo: 'oscuro' | 'alarma' | 'selva' | 'agua'; nivel?: number; fundido?: number;
  ver?: number; fase?: number}; // fase (alarma) = adelanto del latido en fotogramas (15 → rojo a tope en su inicio); ver = cuánto se ve a las mascotas fuera del haz en «oscuro» (0-1, por defecto 0.28)
export type MarcaEstudio = {t: Marca; hasta?: Marca; tema: 'selva' | 'nave' | 'mina' | 'mar' | 'nieve' | 'desierto' | 'ninguno'};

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
  if (Number(r[1]) === 0) return r[3] ? Number(r[3].replace(/\s/g, '')) : 0; // "0" = fotograma 0 (inicio del vídeo)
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
