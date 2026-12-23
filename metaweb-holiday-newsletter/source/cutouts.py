"""Turns the glass objects on black into see-through cut-outs (assets/*.png)."""
import numpy as np, os
from PIL import Image, ImageFilter
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')
for k,body in dict([('02-glass-bauble',.62),('03-glass-star',.75),('04-glass-snowflake',.7),('05-icon-search',.55),('06-icon-website',.8),('07-icon-voice',.8),('08-glass-gift',.8)]).items():
    im=Image.open(f'{R}/{k}.webp').convert('RGB').resize((1000,1000),Image.LANCZOS)
    a=np.clip(np.asarray(im).astype(float)-9,0,None)*255/246
    m=a.max(2)
    s=np.clip((np.asarray(Image.fromarray(m.clip(0,255).astype('uint8')).filter(ImageFilter.MedianFilter(5))).astype(float)-10)/22,0,1)
    al=np.maximum(m/255,s*body)
    rgb=np.where(al[...,None]>0,a/np.maximum(al,1e-3)[...,None],0).clip(0,255)
    o=Image.fromarray(np.dstack([rgb,al*255]).round().astype('uint8'),'RGBA')
    o=o.crop(Image.fromarray((al>.06).astype('uint8')*255).getbbox()); o.save(f'{R}/{k}.png'); print(k,o.size)
