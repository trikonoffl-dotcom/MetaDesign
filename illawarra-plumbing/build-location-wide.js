// Location page big images: three slanted photos with a "Servicing <suburb>" card. Run after build-framed.js; replaces framed/<suburb>-02-wide.*
const {chromium}=require('playwright'),fs=require('fs'),os=require('os');const D=__dirname+'/',G=n=>`file://${D}generated/2x-sharp/${n}.jpg`;
// suburb, left photo, right photo, centre photo position, slant direction
const L=[['albion-park','Albion Park','drain-cleaning-01-first','hot-water-repairs-02-what-we-do','64%',1],['shellharbour','Shellharbour','tap-maintenance-01-first','stormwater-roof-plumbing-01-first','97%',-1],['dapto','Dapto','gas-pipe-service-02-what-we-do','toilet-installation-01-first','36%',1],['wollongong','Wollongong','drain-camera-inspection-01-first','hot-water-installation-01-first','50%',-1]];
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{});await Promise.all(L.map(async([k,t,l,r,x,s])=>{const p=await b.newPage({viewport:{width:1450,height:700},deviceScaleFactor:2});
const a=s>0?[470,350]:[350,470],c=s>0?[1100,980]:[980,1100];// slanted cuts: x at top, x at bottom
const poly=(...q)=>`clip-path:polygon(${q.map(([m,n])=>`${m}px ${n}px`).join(',')})`;
const cut=(q,o,w,f)=>`<div style="position:absolute;inset:0;background:${f};${poly([q[0]+o,0],[q[0]+o+w,0],[q[1]+o+w,700],[q[1]+o,700])}"></div>`;
const f=os.tmpdir()+`/loc-${k}.html`;fs.writeFileSync(f,`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;800&display=block"><style>body{margin:0;width:1450px;height:700px;position:relative;overflow:hidden;background:#fff;font-family:Montserrat}img{position:absolute;top:0;height:700px;object-fit:cover}.w{position:absolute;inset:0}</style>
<div class="w" style="${poly([0,0],[a[0],0],[a[1],700],[0,700])}"><img src="${G(l)}" style="left:0;width:480px"></div>
<div class="w" style="${poly([a[0],0],[c[0],0],[c[1],700],[a[1],700])}"><img src="${G(k+'-02-wide')}" style="left:350px;width:750px;object-position:${x} 50%"></div>
<div class="w" style="${poly([c[0],0],[1450,0],[1450,700],[c[1],700])}"><img src="${G(r)}" style="left:970px;width:480px"></div>
<div class="w" style="background:linear-gradient(transparent 62%,rgba(6,20,43,.5))"></div>
${cut(a,-7,14,'#fff')}${cut(c,-7,14,'#fff')}${cut(a,7,8,'linear-gradient(#2EA3F2,#0C71C3)')}${cut(c,-15,8,'linear-gradient(#2EA3F2,#0C71C3)')}
<div style="position:absolute;left:50%;bottom:36px;transform:translateX(-50%);display:flex;align-items:center;gap:22px;background:#0A1E3C;border-radius:22px;padding:18px 40px 18px 18px;white-space:nowrap;box-shadow:0 18px 40px rgba(6,20,43,.4)">
<div style="width:92px;height:92px;border-radius:16px;background:linear-gradient(135deg,#2EA3F2,#0C71C3);display:grid;place-items:center"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4-4.500 7-8.200 7-12a7 7 0 0 0-14 0c0 3.800 3 7.500 7 12z"/><path d="M12 6.500c1.300 1.700 2.300 2.900 2.300 4.300a2.300 2.300 0 0 1-4.600 0c0-1.400 1-2.600 2.300-4.300z"/></svg></div>
<div><div style="font:600 23px Montserrat;color:#FFC20E;letter-spacing:.5px">Servicing</div><div style="font:800 46px/1.1 Montserrat;color:#fff">${t}</div></div></div>`);
await p.goto('file://'+f,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);console.log(k,await p.evaluate(()=>document.fonts.check('800 46px Montserrat')&&[...document.fonts].some(f=>f.status=='loaded')));await p.screenshot({path:D+`framed/${k}-02-wide.png`})}));await b.close()})()
