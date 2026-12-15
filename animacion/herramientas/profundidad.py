import sys, numpy as np, torch
from PIL import Image
from transformers import pipeline
torch.set_num_threads(2)
p = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
for src in sys.argv[1:]:
    im = Image.open(src).convert("RGB")
    d = p(im)["predicted_depth"].squeeze().numpy()
    d = (d - d.min())/(d.max()-d.min()+1e-6)
    Image.fromarray((d*255).astype(np.uint8)).resize(im.size, Image.BICUBIC).save(src.rsplit(".",1)[0]+"_prof.png")
    print("ok", src)
