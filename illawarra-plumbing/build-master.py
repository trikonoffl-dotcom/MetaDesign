"""Builds MASTER-PROMPT.txt, REFERENCE-SHEET.jpg and a flat zip. Usage: python3 build-master.py OUTDIR"""
import json,re,os,sys,zipfile
from PIL import Image,ImageDraw,ImageFont,ImageOps
os.chdir(os.path.dirname(os.path.abspath(__file__)));O=sys.argv[1];os.makedirs(O,exist_ok=True)
P=json.load(open('image-prompts.json'));A=P['assets']
refs=sorted({r['file'] for a in A for r in a['reference_images']});L={f:chr(65+i) for i,f in enumerate(refs)};ALL=len(A);ONLY=sys.argv[2:]
use={r['file']:r['use_for'] for a in A for r in a['reference_images']}
common=set.intersection(*[set(a['negative_prompt'].split(', ')) for a in A])
W,H,B=600,600,54;sh=Image.new('RGB',(4*W,-(-len(refs)//4)*(H+B)),'white');d=ImageDraw.Draw(sh)
try:F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26)
except OSError:F=ImageFont.load_default(26)
for i,f in enumerate(refs):
    x,y=i%4*W,i//4*(H+B);im=ImageOps.contain(Image.open(f),(W-12,H-8));sh.paste(im,(x+(W-im.width)//2,y+B));d.text((x+10,y+12),f"{L[f]}  {os.path.basename(f)[:-4].replace('-',' ')}",fill='black',font=F)
sh.save(O+'/REFERENCE-SHEET.jpg',quality=88)
U='a plain royal-blue short-sleeve work polo with no logo and navy work shorts'
out=[f'''You are making {len(ONLY) or len(A)} separate photos for an Australian plumbing company's website. I have attached one reference sheet with {len(refs)} labelled photos (A to {L[refs[-1]]}).

HOW TO WORK
- Make every image in the list below, in order. Each number is its own separate image. Never make a collage, grid or contact sheet.
- If you can only make one image or a few at a time, make as many as you can, then stop. When I say "next", carry on from the next number. Do not ask me questions and do not skip any.
- Give each image the file name shown.

STYLE FOR EVERY IMAGE
- Realistic candid photo taken on a real job in suburban New South Wales, Australia. Unstaged, natural colour, real skin and metal, ordinary wear and dirt, no retouching.
- UNIFORM means {U}. The face is never shown to the camera.
- SQUARE-ISH and TALL images: use 4:5 portrait. Keep the subject in the middle, away from the side edges, with the lower-left corner plain and darker.
- WIDE images: use 16:9 landscape. Keep the subject right of centre with calm space on the left.
- Hands have five fingers and hold tools properly. Every pipe joins at both ends in a believable way.
- Vary the people, houses and camera angles so the set does not look repeated.

NEVER INCLUDE
{', '.join(x for x in A[0]['negative_prompt'].split(', ') if x in common)}.

REFERENCE SHEET
Use a photo only for the detail named here. Do not copy its layout, and ignore its labels, logos, text and people.''']
out+=[f'{L[f]} = {use[f]}' for f in refs];out.append('\nTHE IMAGES')
page=None
for n,a in enumerate(A,1):
    if ONLY and a['id'] not in ONLY:continue
    s=a['size'];t=a['prompt'].split('Australia. ',1)[1];t=re.split(r' (?:Vertical|Wide horizontal) frame',t)[0].replace(U,'UNIFORM')
    own=[x for x in a['negative_prompt'].split(', ') if x not in common]
    r=[L[x['file']] for x in a['reference_images']]
    shape='WIDE' if s['width']>s['height'] else 'TALL' if s['height']/s['width']>1.15 else 'SQUARE-ISH'
    out.append(f"\n{n}. {a['page']} | {a['file_name']} | {shape}, final crop {s['width']}x{s['height']}\n{t} {a['lighting']} {a['camera']}"+(f" Use reference {' and '.join(r)}." if r else '')+(f" Do not show: {', '.join(own)}." if own else ''))
out.append('\nStart now with the first image.')
t='\n'.join(out)+'\n';open(O+('/REDO-PROMPT.txt' if ONLY else '/MASTER-PROMPT.txt'),'w').write(t)
if ONLY:sys.exit(print(len(ONLY),'redo'))
with zipfile.ZipFile(O+'/illawarra-master-pack.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in ('MASTER-PROMPT.txt','REFERENCE-SHEET.jpg'):z.write(f'{O}/{f}',f)
    for f in refs:z.write(f,f'{L[f]}-{os.path.basename(f)}')
assert zipfile.ZipFile(O+'/illawarra-master-pack.zip').testzip() is None
print(len(refs),len(re.findall(r'^\d+\. ',t,re.M)),len(t),'chars',sh.size)
