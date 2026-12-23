// Saves the frame into every photo (framed/). 620px photos keep the icon 52px further in, because the site trims their sides.
const {chromium}=require('playwright'),fs=require('fs');const D=__dirname+'/',T=require('os').tmpdir()+'/';const css=fs.readFileSync(D+'frame-template/photo-frame.css','utf8');
const A=JSON.parse(fs.readFileSync(D+'image-prompts.json')).assets;fs.mkdirSync(D+'framed',{recursive:true});
(async()=>{const b=await chromium.launch();await Promise.all([0,1,2].map(async t=>{const p=await b.newPage({deviceScaleFactor:2});
for(let i=t;i<A.length;i+=3){const a=A[i],{width:w,height:h}=a.size;await p.setViewportSize({width:w,height:h});const f=T+`frame${t}.html`;
fs.writeFileSync(f,`<style>${css}</style><body style="margin:0;background:#0C71C3"><div class="about__media" style="width:${w}px;height:${h}px;${w==620?"--ix:52px":""}"><img src="file://${D}generated/2x-sharp/${a.id}.jpg" style="width:100%;height:100%;object-fit:cover;display:block"></div>`);
await p.goto('file://'+f);await p.evaluate(()=>document.images[0].decode());await p.screenshot({path:D+'framed/'+a.id+'.png'})}}));await b.close();console.log(fs.readdirSync(D+'framed').length)})()
