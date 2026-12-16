"""Variantes de boca por pose: repinta solo la zona de la boca (inpainting SDXL + Lightning) a 2x sobre un recorte de la cara.
Uso: python bocas_personaje.py DIR pose1,pose2 estado1,estado2 semilla1,semilla2 [codifica|genera]
Primero `codifica` (solo codificadores de texto), luego `genera` (UNet + VAE). La mezcla se pega con máscara suave sobre
el original: fuera de la boca la imagen queda idéntica, así el cambio de boca no hace parpadear nada más.
"""
import sys, time
import numpy as np, torch
from PIL import Image, ImageDraw, ImageFilter

torch.set_num_threads(4)
d, poses, estados, semillas = sys.argv[1], sys.argv[2].split(','), sys.argv[3].split(','), [int(s) for s in sys.argv[4].split(',')]
FASE = sys.argv[5] if len(sys.argv) > 5 else 'genera'
dt = torch.bfloat16
BASE = ('elderly professor mole character, small round spectacles, dark blue hat, red tie, tan vest, dark blue jacket, chubby, '
        'big pink nose, {boca}, thick dark outlines, flat colors, cel shading, 2D cartoon, close-up of face')
BOCA = {'cerrada': 'mouth closed, gentle closed-lip smile, no teeth visible',
        'abierta': 'mouth wide open talking, open mouth showing tongue, surprised speaking'}
CAJA = (256, 40, 768, 552)            # recorte 512 alrededor de la cara (se trabaja a 1024)
BOCA_ELIPSE = (512, 285, 92, 46)      # centro y semiejes en el lienzo original
EMB = f'{d}/embeds_boca.pt'

if FASE == 'codifica':
    from diffusers import StableDiffusionXLPipeline
    pipe = StableDiffusionXLPipeline.from_pretrained('stabilityai/stable-diffusion-xl-base-1.0', unet=None, vae=None, variant='fp16', torch_dtype=dt)
    with torch.no_grad():
        emb = {e: pipe.encode_prompt(BASE.format(boca=BOCA[e]), device='cpu', do_classifier_free_guidance=False)[0::2] for e in BOCA}
    torch.save(emb, EMB)
    sys.exit()

from diffusers import EulerDiscreteScheduler, StableDiffusionXLInpaintPipeline
pipe = StableDiffusionXLInpaintPipeline.from_pretrained('stabilityai/stable-diffusion-xl-base-1.0', text_encoder=None, text_encoder_2=None,
                                                        variant='fp16', torch_dtype=dt)
pipe.load_lora_weights('ByteDance/SDXL-Lightning', weight_name='sdxl_lightning_4step_lora.safetensors')
pipe.fuse_lora(); pipe.unload_lora_weights()
pipe.scheduler = EulerDiscreteScheduler.from_config(pipe.scheduler.config, timestep_spacing='trailing')
emb = torch.load(EMB)

# máscara en coordenadas del recorte x2
cx, cy, rx, ry = BOCA_ELIPSE
ox, oy = CAJA[:2]
mascara = Image.new('L', (1024, 1024), 0)
ImageDraw.Draw(mascara).ellipse([(cx - rx - ox) * 2, (cy - ry - oy) * 2, (cx + rx - ox) * 2, (cy + ry - oy) * 2], fill=255)
suave = mascara.filter(ImageFilter.GaussianBlur(14))  # para fundir al pegar

for pose in poses:
    orig = Image.open(f'{d}/{pose}.png').convert('RGB')
    cara = orig.crop(CAJA).resize((1024, 1024), Image.LANCZOS)
    for e in estados:
        pe, pp = emb[e]
        for s in semillas:
            t = time.time()
            out = pipe(prompt_embeds=pe, pooled_prompt_embeds=pp, image=cara, mask_image=mascara, strength=0.99, num_inference_steps=4,
                       guidance_scale=0, width=1024, height=1024, generator=torch.Generator().manual_seed(s)).images[0]
            mezcla = Image.composite(out, cara, suave).resize((512, 512), Image.LANCZOS)
            final = orig.copy()
            m = suave.resize((512, 512), Image.LANCZOS)
            final.paste(mezcla, CAJA[:2], m)
            final.save(f'{d}/{pose}__{e}_{s}.png')
            print(pose, e, s, f'{time.time() - t:.0f} s', flush=True)
