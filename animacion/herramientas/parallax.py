"""Parallax 2.5D: imagen + mapa de profundidad -> MP4 con movimiento de cámara."""
import sys, subprocess, numpy as np, cv2
img_p, dep_p, out, segs = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
W, H, FPS = 1080, 1920, 30
img = cv2.imread(img_p); dep = cv2.imread(dep_p, 0).astype(np.float32)/255
img = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA)
dep = cv2.GaussianBlur(cv2.resize(dep, (W, H)), (0, 0), 6)   # suaviza bordes -> menos desgarro
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
cx, cy = W/2, H*0.55
n = int(segs*FPS)
ff = subprocess.Popen(["ffmpeg","-loglevel","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{W}x{H}",
     "-r",str(FPS),"-i","-","-c:v","libx264","-crf","18","-pix_fmt","yuv420p",out], stdin=subprocess.PIPE)
for i in range(n):
    t = i/(n-1); e = t*t*(3-2*t)                     # ease in-out
    zoom = 1.10 + 0.05*e + 0.10*e*dep                 # lo cercano se acerca más
    dx = (e-0.5)*28*dep; dy = -(e-0.5)*12*dep         # deriva lateral por capas
    mx = (xx-cx)/zoom + cx - dx; my = (yy-cy)/zoom + cy - dy
    ff.stdin.write(cv2.remap(img, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT).tobytes())
ff.stdin.close(); ff.wait(); print("ok", out)
