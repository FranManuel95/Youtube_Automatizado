"""Genera las imágenes de un episodio con un modelo abierto en local (SDXL base + SDXL-Lightning, 4 pasos, CPU).

Entrada: un escenas.json con sección "imagenes" (y opcional "estilo_imagenes", que se añade a cada prompt para
que todo el episodio comparta estilo), o un JSON que sea directamente la lista. Cada imagen:
  {"nombre": "laboratorio", "prompt": "...", "semilla": 7, "ancho": 768, "alto": 1344, "estilo": true}
Salida: SALIDA_DIR/<nombre>.png y SALIDA_DIR/registro_imagenes.json (prompt, semilla, modelo, fecha, sha256),
que sirve para reproducir cada imagen y como prueba de autoría para la revisión humana.
Las que ya existen con el mismo prompt y semilla no se regeneran (usa --forzar para rehacerlas).

Licencias: SDXL base 1.0 (CreativeML Open RAIL++-M) y SDXL-Lightning (OpenRAIL++): permiten uso comercial.
Entorno: /home/user/.venv-gen (diffusers 0.35, transformers 4.57, peft; torch CPU). ~30-40 s por imagen,
pico de ~11 GB de RAM al cargar en bfloat16 (en float32 no cabe en la sesión).
Uso: python generar_imagen.py ESCENAS.json SALIDA_DIR [--forzar] [--solo nombre1,nombre2]
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import time
from pathlib import Path

MODELO = "stabilityai/stable-diffusion-xl-base-1.0"
LORA = ("ByteDance/SDXL-Lightning", "sdxl_lightning_4step_lora.safetensors")


def cargar_lista(ruta: Path) -> list[dict]:
    datos = json.loads(ruta.read_text())
    if isinstance(datos, list):
        return datos
    estilo = datos.get("estilo_imagenes", "")
    lista = []
    for e in datos.get("imagenes", []):
        e = dict(e)
        if estilo and e.get("estilo", True):
            e["prompt"] = f"{e['prompt']}, {estilo}"
        lista.append(e)
    return lista


def pipeline():  # noqa: ANN201 - import pesado y diferido
    import torch
    from diffusers import EulerDiscreteScheduler, StableDiffusionXLPipeline

    torch.set_num_threads(4)
    pipe = StableDiffusionXLPipeline.from_pretrained(MODELO, variant="fp16", torch_dtype=torch.bfloat16)
    pipe.load_lora_weights(LORA[0], weight_name=LORA[1])
    pipe.fuse_lora()
    pipe.unload_lora_weights()
    pipe.scheduler = EulerDiscreteScheduler.from_config(pipe.scheduler.config, timestep_spacing="trailing")
    return pipe, torch


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("spec", type=Path)
    ap.add_argument("salida", type=Path)
    ap.add_argument("--forzar", action="store_true")
    ap.add_argument("--solo", default="")
    args = ap.parse_args()
    args.salida.mkdir(parents=True, exist_ok=True)
    reg_ruta = args.salida / "registro_imagenes.json"
    registro = json.loads(reg_ruta.read_text()) if reg_ruta.exists() else {}
    solo = set(filter(None, args.solo.split(",")))
    pendientes = []
    for e in cargar_lista(args.spec):
        if solo and e["nombre"] not in solo:
            continue
        previo = registro.get(e["nombre"], {})
        hecho = (args.salida / f"{e['nombre']}.png").exists() and previo.get("prompt") == e["prompt"] \
            and previo.get("semilla") == e.get("semilla", 1)
        if args.forzar or not hecho:
            pendientes.append(e)
    if not pendientes:
        print("nada que generar")
        return
    pipe, torch = pipeline()
    for e in pendientes:
        t = time.time()
        sem = e.get("semilla", 1)
        img = pipe(e["prompt"], num_inference_steps=4, guidance_scale=0, width=e.get("ancho", 1024),
                   height=e.get("alto", 1024), generator=torch.Generator().manual_seed(sem)).images[0]
        ruta = args.salida / f"{e['nombre']}.png"
        img.save(ruta)
        registro[e["nombre"]] = {
            "prompt": e["prompt"], "semilla": sem, "ancho": img.width, "alto": img.height,
            "modelo": f"{MODELO} + {LORA[0]}/{LORA[1]} (4 pasos, guidance 0)",
            "fecha": dt.datetime.now().isoformat(timespec="seconds"),
            "sha256": hashlib.sha256(ruta.read_bytes()).hexdigest(),
        }
        reg_ruta.write_text(json.dumps(registro, ensure_ascii=False, indent=1))
        print(e["nombre"], f"{time.time() - t:.0f} s", flush=True)


if __name__ == "__main__":
    main()
