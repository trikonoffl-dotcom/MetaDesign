"""python3 -I source/cutouts_v2.py <folder with the original images>: removes the green and garbled lettering"""
import sys,os,numpy as np
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets');I=sys.argv[1]
def key(n,out,size,keep=None):
    a=np.asarray(Image.open(f'{I}/{n}').convert('RGB')).astype(float)
    bg=np.median(np.concatenate([a[:30].reshape(-1,3),a[-30:].reshape(-1,3)]),0);dom=bg[1]-max(bg[0],bg[2])
    k=np.clip((a[...,1]-np.maximum(a[...,0],a[...,2]))/dom,0,1); k=np.clip((k-.03)/.87,0,1); al=1-k
    rgb=(a-k[...,None]*bg)/np.maximum(al,.02)[...,None]
    rgb[...,1]=np.minimum(rgb[...,1],np.maximum(rgb[...,0],rgb[...,2]))
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2];rgb[...,1]=np.where(b<.8*r,np.minimum(g,np.maximum(b,.8*r)),g)   # gold stays gold
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2];rgb[...,1]=np.where((al<.7)&(b<.6*r),np.minimum(g,.5*r),g)   # soft glows turn orange, not olive
    if keep:
        x0,y0,x1,y1=keep;m=np.zeros(al.shape,bool);m[y0:y1,x0:x1]=np.abs(a-bg).sum(2)[y0:y1,x0:x1]>130;rgb[m]=a[m];al[m]=1
    al[al<.05]=0
    o=Image.fromarray(np.dstack([rgb.clip(0,255),al*255]).round().astype('uint8'),'RGBA')
    o=o.crop(Image.fromarray((al>.1).astype('uint8')*255).getbbox());o.thumbnail(size,Image.LANCZOS);o.save(f'{R}/{out}.png');print(out,o.size,bg)
key('21.webp','17-santa-closing',(1000,1000),(1290,615,1470,718))
key('23.webp','11-santa-sleigh',(1300,1300)); key('24.webp','12-garland-top',(1500,900))
def scene(n,out,boxes=()):
    a=np.asarray(Image.open(f'{I}/{n}').convert('RGB')).astype(float).copy()
    for x0,y0,x1,y1 in boxes:   # fill each row smoothly from its left edge to its right edge
        l=a[y0:y1,x0-4:x0].mean(1)[:,None];r=a[y0:y1,x1:x1+4].mean(1)[:,None];t=np.linspace(0,1,x1-x0)[None,:,None];a[y0:y1,x0:x1]=l*(1-t)+r*t
    Image.fromarray(a.round().astype('uint8')).save(f'{R}/{out}.webp',quality=93);print(out,a.shape)
scene('22.webp','10-hero-scene'); scene('25.webp','13-service-search',[(1296,592,1432,616)])
scene('18.webp','14-service-website',[(848,610,892,631),(1056,599,1122,621),(1303,743,1350,762),(1346,815,1410,836)])
scene('19.webp','15-service-social-ads'); scene('20.jpg','16-service-voice')
