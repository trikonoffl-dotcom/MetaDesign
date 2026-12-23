// Location page big images: three slanted photos, no text except the photo credit. Run after build-framed.js; replaces framed/<suburb>-02-wide.*
const {chromium}=require('playwright'),fs=require('fs'),os=require('os');const D=__dirname+'/',G=n=>`file://${D}generated/location-panels/${n}.jpg`;
// Credits required by the photo licences
const C={'albion-park':'GoShow, CC BY-SA 3.0','shellharbour':'Maurice van Creij, CC BY 3.0','dapto':'','wollongong':'Alex Proimos, CC BY 2.0'};
// page, slant direction. Photos: generated/location-panels/<suburb>-left|place|right.jpg (left: plumber, place: real photo of the area)
const L=[['albion-park',1],['shellharbour',-1],['dapto',1],['wollongong',-1]];
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{});await Promise.all(L.map(async([k,s])=>{const p=await b.newPage({viewport:{width:1450,height:700},deviceScaleFactor:2});
const a=s>0?[470,350]:[350,470],c=s>0?[1100,980]:[980,1100];// slanted cuts: x at top, x at bottom
const poly=(...q)=>`clip-path:polygon(${q.map(([m,n])=>`${m}px ${n}px`).join(',')})`;
const cut=(q,o,w,f)=>`<div style="position:absolute;inset:0;background:${f};${poly([q[0]+o,0],[q[0]+o+w,0],[q[1]+o+w,700],[q[1]+o,700])}"></div>`;
const f=os.tmpdir()+`/loc-${k}.html`;fs.writeFileSync(f,`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600&display=block"><style>body{margin:0;width:1450px;height:700px;position:relative;overflow:hidden;background:#fff;font-family:Montserrat}img{position:absolute;top:0;height:700px;object-fit:cover}.w{position:absolute;inset:0}</style>
<div class="w" style="${poly([0,0],[a[0],0],[a[1],700],[0,700])}"><img src="${G(k+'-left')}" style="left:0;width:480px"></div>
<div class="w" style="${poly([a[0],0],[c[0],0],[c[1],700],[a[1],700])}"><img src="${G(k+'-place')}" style="left:350px;width:750px"></div>
<div class="w" style="${poly([c[0],0],[1450,0],[1450,700],[c[1],700])}"><img src="${G(k+'-right')}" style="left:970px;width:480px"></div>
${cut(a,-7,14,'#fff')}${cut(c,-7,14,'#fff')}${cut(a,7,8,'linear-gradient(#2EA3F2,#0C71C3)')}${cut(c,-15,8,'linear-gradient(#2EA3F2,#0C71C3)')}
${C[k]?`<div style="position:absolute;right:14px;bottom:10px;font:600 12px Montserrat;color:#fff;text-shadow:0 1px 3px #000">Centre photo: ${C[k]}</div>`:''}`);
await p.goto('file://'+f,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);console.log(k,await p.evaluate(()=>document.fonts.check('600 12px Montserrat')&&[...document.fonts].some(f=>f.status=='loaded')));await p.screenshot({path:D+`framed/${k}-02-wide.png`})}));await b.close()})()
