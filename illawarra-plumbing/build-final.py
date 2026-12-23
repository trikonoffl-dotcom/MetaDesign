"""Packs the finished images into folders that mirror the staging site. Usage: python3 build-final.py OUTPUT.zip"""
import json,os,sys,zipfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))
A={a['id']:a for a in json.load(open('image-prompts.json'))['assets']}
SV={'drain-cleaning':'drain-cleaning','blocked-sewer-pipe':'blocked-sewer-pipe','gas-pipe-service':'gas-pipe-services','tap-maintenance':'tap-maintenance','drain-camera-inspection':'drain-camera','water-leak-detection':'water-leak','gas-leak-detection':'gas-leak','emergency-plumber':'emergency-plumber-in-illawarra','hot-water-repairs':'hot-water-repair-services','toilet-installation':'toilet-installation','hot-water-installation':'hot-water-installations','burst-pipe-repairs':'burst-pipe-repair','stormwater-roof-plumbing':'stormwater-and-roof-plumbing','gas-appliance-installation':'gas-appliance-installation'}
LO={'dapto':'professional-plumbing-services-in-dapto','albion-park':'plumbing-services-albion-park','shellharbour':'plumbing-services-shellharbour','wollongong':'plumbing-services-wollongong'}
R=[] # folder, file id, section, size, alt
def add(f,i,sec=None):q=A[i];R.append((f,i,sec or q['section'],f"{q['size']['width']}x{q['size']['height']}",q['alt_text']))
add('home','home-about');add('about-us','about-intro')
R+=[('about-us','award-finalist-2022-660x690','Award, large image','660x690','Illawarra Plumbing and Drainer, Champion Awards 2022 finalist certificate'),('about-us','award-best-tradie-270x360','Award, small image','270x360','Best Tradie award plaque')]
add('about-us','about-why-choose')
for k,s in SV.items():
    for e in('01-first','02-what-we-do'):add('services/'+s,f'{k}-{e}')
for k,s in LO.items():
    for e in('01-first','02-wide'):add('locations/'+s,f'{k}-{e}')
assert len(R)==41==len({r[1] for r in R}) and set(A)<={r[1] for r in R}
IC=[('home/service-icons',k,'Complete Plumbing Solutions, '+A[k+'-01-first']['page']) for k in SV]+[('about-us/problem-icons',k,'Common Plumbing Problems We Fix, '+t) for k,t in(('leaky-tap','Leaky Faucet'),('clogged-drain','Clogged Drains'),('pipe-damage','Pipe Damage'),('overflowing-toilet','Overflowing Toilet'))]
assert {i[1]+'.svg' for i in IC}=={f for f in os.listdir('icons') if f.endswith('.svg')}
T=['ILLAWARRA PLUMBING WEBSITE IMAGES','','website-images/ = use these on the site (sharp on phones and high-resolution screens)','exact-size/     = same folders, at the exact pixel sizes in the brief','frame-template/ = pipe-frame.css puts the pipe frame on all the photos above. Paste it into Bricks > Settings > Custom code > Custom CSS','                  Keep the photo file names: they choose the corner icon','framed-images/  = frame already on the photo, for social posts or ads. Do not use on the site, or the frame shows twice or gets cut off','Each folder has the same name as the page address on the staging site.','']
last=None
for f,i,s,z,alt in R:
    if f!=last:T+=['',f'/{f}/' if f!='home' else 'home (front page)'];last=f
    T+=[f'  {i}.jpg','     Section: '+s,'     Size: '+z,'     Alt text: '+alt]
T+=['','ICONS (inside website-images)']+[f'  {f}/{k}.svg = {t}' for f,k,t in IC]+['  icons.css = the same icons ready for the site\'s existing .icon class']
O=sys.argv[1]
with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('READ-ME-IMAGE-LIST.txt','\r\n'.join(T)+'\r\n')
    for top,src in(('website-images','2x-sharp'),('exact-size','exact-size')):
        for f,i,*_ in R:z.write(f'generated/{src}/{i}.jpg',f'{top}/{f}/{i}.jpg')
    for f,i,*_ in R:
        if i in A:z.write(f'framed/{i}.jpg',f'framed-images/{f}/{i}.jpg')
    z.write('frame-template/pipe-frame.css','frame-template/pipe-frame.css')
    for f,k,_ in IC:z.write(f'icons/{k}.svg',f'website-images/{f}/{k}.svg')
    z.write('icons/icons.css','website-images/icons.css')
z=zipfile.ZipFile(O);assert z.testzip() is None
print('\n'.join(sorted({n.rsplit('/',1)[0]+f"  ({sum(m.rsplit('/',1)[0]==n.rsplit('/',1)[0] for m in z.namelist())})" for n in z.namelist() if '/' in n})),len(z.namelist()))
