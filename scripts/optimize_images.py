from pathlib import Path
from PIL import Image, ImageOps, ImageFilter
import numpy as np
root=Path("public/images")
for name in ("studio","trattamento"):
    src=root/f"atotis-{name}.png"
    im=ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    for width in (640,1000,1600,2200):
        out=im.copy()
        out.thumbnail((width,round(width*1.5)),Image.Resampling.LANCZOS)
        out.save(root/f"atotis-{name}-{width}.webp","WEBP",quality=88,method=6)
        print(name,im.size,out.size,(root/f"atotis-{name}-{width}.webp").stat().st_size)
# Preserve source pixels; remove white matte by estimating opacity and undoing white compositing.
im=Image.open(root/"atotis-logo-hd.png").convert("RGBA")
a=np.asarray(im).astype(np.float32)/255
rgb=a[:,:,:3]; original_alpha=a[:,:,3]
if original_alpha.min()<0.05 and np.mean(original_alpha<0.05)>0.02:
    alpha=original_alpha
    clean=rgb
else:
    # White-matted artwork: opaque saturated interiors, transparent neutral white.
    distance=1-rgb.min(axis=2)
    alpha=np.clip(distance/0.55,0,1)*original_alpha
    alpha=np.where(distance<0.035,0,alpha)
    clean=np.clip((rgb-(1-alpha[:,:,None]))/np.maximum(alpha[:,:,None],0.001),0,1)
rgba=np.concatenate([clean,alpha[:,:,None]],axis=2)
out=Image.fromarray(np.uint8(np.clip(rgba*255+0.5,0,255)),"RGBA")
box=out.getchannel("A").point(lambda x:255 if x>20 else 0).getbbox()
if not box: raise RuntimeError("Empty logo")
out=out.crop(box)
out.save(root/"atotis-logo-clean.png",optimize=True)
# Reverse blue tones for dark surfaces, keeping warm accents intact.
z=np.asarray(out).copy(); blue=(z[:,:,2].astype(float)>z[:,:,0]*1.12)&(z[:,:,2].astype(float)>z[:,:,1]*1.03)
for ch,target in enumerate((195,211,235)):
    z[:,:,ch]=np.where(blue,np.round(z[:,:,ch]*0.22+target*0.78),z[:,:,ch]).astype(np.uint8)
Image.fromarray(z,"RGBA").save(root/"atotis-logo-dark.png",optimize=True)
print("Logo",im.size,out.size)

# Responsive lockup and favicon from the original brand file.
out.resize((204,round(out.height*204/out.width)),Image.Resampling.LANCZOS).save(root/"brand.webp",quality=95,method=6)
icon=out.crop((0,0,out.width,round(out.height*.55)))
icon.thumbnail((64,64), Image.Resampling.LANCZOS)
square=Image.new("RGBA",(64,64))
square.paste(icon,((64-icon.width)//2,(64-icon.height)//2))
square.save(root/"symbol.png")
