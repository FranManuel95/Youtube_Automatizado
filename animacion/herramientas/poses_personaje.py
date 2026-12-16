"""Poses dibujadas de un personaje: SDXL + ControlNet OpenPose (xinsir, Apache-2.0) + IP-Adapter Plus (h94, Apache-2.0)
+ SDXL-Lightning 4 pasos. Cada pose es un dibujo completo, no piezas recortadas y giradas.

Dos procesos para caber en ~14 GB de RAM (CPU, bf16):
  1) codifica: python poses_personaje.py REF.png DIR x SEMILLA IP codifica   -> DIR/embeds.pt (textos + imagen de referencia)
  2) genera:   CN=1.0 python poses_personaje.py REF.png DIR pose1,pose2 7 0.55 genera  -> DIR/<pose>_<semilla>.png
Profesor (personajes/profesor): REF = personajes/topo/original.png, semilla 7, IP 0.55, CN 1.0.
Elegidas: reposo2 (reposo), senala (exclama), levanta, presenta, piensa. SDXL no dibuja bien un índice señalando.
Después: bocas_personaje.py (variantes de boca) y elenco.py (recorte sin fondo)."""
import math, sys, time, resource
import numpy as np, cv2, torch
from PIL import Image

torch.set_num_threads(4)
ref_ruta, salida, poses, semillas = sys.argv[1], sys.argv[2], sys.argv[3].split(','), [int(s) for s in sys.argv[4].split(',')]
escala_ip = float(sys.argv[5]) if len(sys.argv) > 5 else 0.6
pico = lambda m: print(m, resource.getrusage(resource.RUSAGE_SELF).ru_maxrss // 1024, 'MB', flush=True)

# --- esqueletos OpenPose (18 puntos COCO) en el lienzo 1024 del diseño original ---
BASE = {0: (515, 215), 1: (512, 330), 2: (330, 330), 3: (180, 470), 4: (260, 640), 5: (700, 330), 6: (840, 470), 7: (845, 590),
        8: (420, 700), 9: (410, 800), 10: (390, 900), 11: (600, 700), 12: (610, 800), 13: (630, 900),
        14: (468, 168), 15: (560, 168), 16: (380, 165), 17: (645, 165)}
CAMBIOS = {  # solo el brazo libre (derecho del personaje = izquierda de la imagen)
    'reposo': {},
    'senala': {3: (175, 300), 4: (40, 270)},
    'levanta': {3: (250, 190), 4: (235, 50)},
    'presenta': {3: (170, 430), 4: (60, 360)},
    'piensa': {3: (300, 520), 4: (455, 300)},
    'reposo2': {3: (260, 520), 4: (400, 600)},
    'senala2': {3: (190, 330), 4: (40, 330)},
    'senala3': {3: (200, 250), 4: (90, 140)},
}
TEXTO = {
    'reposo': 'standing',
    'senala': 'pointing to the left with his right arm extended and index finger',
    'levanta': 'raising his right hand high above his head',
    'presenta': 'presenting with an open palm, arm extended to the side',
    'piensa': 'thinking with his hand touching his chin',
    'reposo2': 'standing, his free right hand resting on his round belly, only one cane',
    'senala2': 'pointing sideways with his index finger, right arm straight horizontal, only one cane',
    'senala3': 'pointing up and to the left with his index finger, only one cane',
}
LIMBS = [[2, 3], [2, 6], [3, 4], [4, 5], [6, 7], [7, 8], [2, 9], [9, 10], [10, 11], [2, 12], [12, 13], [13, 14], [2, 1], [1, 15], [15, 17], [1, 16], [16, 18]]
COLORES = [[255, 0, 0], [255, 85, 0], [255, 170, 0], [255, 255, 0], [170, 255, 0], [85, 255, 0], [0, 255, 0], [0, 255, 85], [0, 255, 170],
           [0, 255, 255], [0, 170, 255], [0, 85, 255], [0, 0, 255], [85, 0, 255], [170, 0, 255], [255, 0, 255], [255, 0, 170], [255, 0, 85]]


def esqueleto(pose: str) -> Image.Image:
    pts = {**BASE, **CAMBIOS[pose]}
    lienzo = np.zeros((1024, 1024, 3), np.uint8)
    for k, (a, b) in enumerate(LIMBS):
        (x1, y1), (x2, y2) = pts[a - 1], pts[b - 1]
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        largo = math.hypot(x1 - x2, y1 - y2) / 2
        ang = math.degrees(math.atan2(y1 - y2, x1 - x2))
        poli = cv2.ellipse2Poly((int(mx), int(my)), (int(largo), 8), int(ang), 0, 360, 1)
        cv2.fillConvexPoly(lienzo, poli, [int(c * 0.6) for c in COLORES[k]])
    for k in range(18):
        cv2.circle(lienzo, pts[k], 8, COLORES[k], -1)
    return Image.fromarray(lienzo)


from diffusers import ControlNetModel, EulerDiscreteScheduler, StableDiffusionXLControlNetPipeline, StableDiffusionXLPipeline
from transformers import CLIPVisionModelWithProjection
dt = torch.bfloat16
BASE_PROMPT = ('elderly professor mole character, small round spectacles, dark blue hat, red tie, tan vest, dark blue jacket, '
               'chubby, big pink nose, wooden cane in left hand, {accion}, full body, front view, thick dark outlines, flat colors, '
               'cel shading, plain light grey background, 2D cartoon')
FASE = sys.argv[6] if len(sys.argv) > 6 else 'genera'
EMB = f'{salida}/embeds.pt'
if FASE == 'codifica':
    # proceso 1: solo codificadores de texto e imagen (sin UNet ni ControlNet)
    enc = CLIPVisionModelWithProjection.from_pretrained('h94/IP-Adapter', subfolder='models/image_encoder', torch_dtype=dt)
    pipe = StableDiffusionXLPipeline.from_pretrained('stabilityai/stable-diffusion-xl-base-1.0', unet=None, vae=None, image_encoder=enc,
                                                     variant='fp16', torch_dtype=dt)
    from diffusers.models.embeddings import ImageProjection  # noqa
    from diffusers.loaders.ip_adapter import IPAdapterMixin  # noqa
    ref = Image.open(ref_ruta).convert('RGB')
    with torch.no_grad():
        emb = {}
        for pose in CAMBIOS:
            pe, _, pp, _ = pipe.encode_prompt(BASE_PROMPT.format(accion=TEXTO[pose]), device='cpu', num_images_per_prompt=1,
                                              do_classifier_free_guidance=False)
            emb[pose] = (pe, pp)
        # IP-Adapter Plus usa los estados ocultos penúltimos del codificador de imagen
        px = __import__('transformers').CLIPImageProcessor()(ref, return_tensors='pt').pixel_values.to(dt)
        ip = enc(px, output_hidden_states=True).hidden_states[-2]
    torch.save({'emb': emb, 'ip': ip}, EMB)
    pico('codificado')
    sys.exit()

# proceso 2: UNet + ControlNet + VAE (sin codificadores)
cn = ControlNetModel.from_pretrained('xinsir/controlnet-openpose-sdxl-1.0', torch_dtype=dt)
pipe = StableDiffusionXLControlNetPipeline.from_pretrained('stabilityai/stable-diffusion-xl-base-1.0', controlnet=cn, text_encoder=None,
                                                           text_encoder_2=None, image_encoder=None, variant='fp16', torch_dtype=dt)
pipe.load_lora_weights('ByteDance/SDXL-Lightning', weight_name='sdxl_lightning_4step_lora.safetensors')
pipe.fuse_lora(); pipe.unload_lora_weights()
pipe.scheduler = EulerDiscreteScheduler.from_config(pipe.scheduler.config, timestep_spacing='trailing')
pipe.load_ip_adapter('h94/IP-Adapter', subfolder='sdxl_models', weight_name='ip-adapter-plus_sdxl_vit-h.safetensors', image_encoder_folder=None)
pipe.set_ip_adapter_scale(escala_ip)
pico('listo')
d = torch.load(EMB)
ip = [d['ip'].unsqueeze(0)]  # forma (lote, n_imagenes, tokens, dim)
for pose in poses:
    esq = esqueleto(pose)
    esq.save(f'{salida}/esq_{pose}.png')
    for s in semillas:
        t = time.time()
        pe, pp = d['emb'][pose]
        img = pipe(prompt_embeds=pe, pooled_prompt_embeds=pp, image=esq, ip_adapter_image_embeds=ip, controlnet_conditioning_scale=float(__import__('os').environ.get('CN', '1.0')),
                   num_inference_steps=4, guidance_scale=0, width=1024, height=1024, generator=torch.Generator().manual_seed(s)).images[0]
        img.save(f'{salida}/{pose}_{s}.png')
        print(pose, s, f'{time.time() - t:.0f} s', flush=True)
pico('fin')
