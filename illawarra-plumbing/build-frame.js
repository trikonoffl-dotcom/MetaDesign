// Builds frame-template/pipe-frame.css: one plumbing-scene frame with five themes. Icon and theme come from the photo's file name. Run: node build-frame.js
const fs=require('fs'),path=require('path'),D=p=>path.join(__dirname,p);
const N='#0A1E3C',B1='#0C71C3',B2='#2EA3F2',B3='#BFE3FF',Y='#FFC20E';
const svg=(w,h,b)=>'url("data:image/svg+xml,'+`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`.replace(/"/g,"'").replace(/%/g,'%25').replace(/#/g,'%23').replace(/</g,'%3C').replace(/>/g,'%3E')+'")';
const pipe=(d,h=d)=>`<g fill="none"><path d="${d}" stroke="${N}" stroke-width="18"/><path d="${d}" stroke="${B1}" stroke-width="15"/><path d="${h}" stroke="${B2}" stroke-width="5"/><path d="${h}" stroke="${B3}" stroke-width="1.500"/></g>`;
const fl=(x,y,v)=>v?`<rect x="${x-13}" y="${y}" width="26" height="10" rx="2.500" fill="${N}"/><rect x="${x-9}" y="${y+3}" width="18" height="2" fill="${B2}"/>`:`<rect x="${x}" y="${y-13}" width="10" height="26" rx="2.500" fill="${N}"/><rect x="${x+3}" y="${y-9}" width="2" height="18" fill="${B2}"/>`;
const drop=(x,y,s,f='#8FD0FF',o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M0-10C4-4 7-1 7 4A7 7 0 0 1-7 4C-7-1-4-4 0-10z" fill="${f}" stroke="${N}" stroke-opacity=".35"/><path d="M-3.500 4A3.500 3.500 0 0 0 0 7.500" fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/></g>`;
const inner=f=>fs.readFileSync(D('icons/'+f+'.svg'),'utf8').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/currentColor|#000\b/g,N);
// corner pieces
const elbow=svg(90,90,pipe('M20 90V50A30 30 0 0 1 50 20H90','M17 90V50A33 33 0 0 1 50 17H90')+fl(20,62,1)+fl(62,20,0));
const wheel=c=>{let s='';for(let i=0;i<5;i++)s+=`<path d="M30 30V13" transform="rotate(${i*72} 30 30)"/>`;return svg(60,60,`<g fill="none" stroke="${N}" stroke-width="9"><circle cx="30" cy="30" r="19"/></g><g fill="none" stroke="${c}" stroke-width="5"><circle cx="30" cy="30" r="19"/><g stroke-width="4">${s}</g></g><circle cx="30" cy="30" r="6" fill="${N}"/><circle cx="30" cy="30" r="2.500" fill="${c}"/>`)};
const gauge=(g,c)=>{let t='';for(let a=-130;a<=130;a+=20)t+=`<path d="M98 11.500v${a%60==50||a==-130||a==130?6:4}" transform="rotate(${a} 98 52)"/>`;const arc=(a,b,r)=>{const p=q=>{const z=(q-90)*Math.PI/180;return (98+r*Math.cos(z)).toFixed(1)+' '+(52+r*Math.sin(z)).toFixed(1)};return `M${p(a)}A${r} ${r} 0 0 1 ${p(b)}`};
 return svg(150,150,`<path d="M4 0C8 62 40 138 150 146V0z" fill="${B2}" opacity=".55"/><path d="M12 0C18 58 52 128 150 136V0z" fill="${c}"/><path d="M17 0C24 56 56 122 150 130V0z" fill="${N}"/>`+fl(2,20,0)+fl(130,132,1)+`<circle cx="98" cy="52" r="46" fill="${B1}"/><circle cx="98" cy="52" r="42.500" fill="#fff"/><g stroke="${N}" stroke-width="1.600" stroke-linecap="round">${t}</g><path d="${arc(60,130,38)}" fill="none" stroke="${c}" stroke-width="5"/><g transform="translate(74 29) scale(2)" fill="none" stroke="${N}" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round">${g}</g>`)};
const tap=(c,d)=>svg(100,130,pipe('M80 0V34A20 20 0 0 1 60 54H48A14 14 0 0 0 34 68V76','M83 0V34A23 23 0 0 1 60 51H48A17 17 0 0 0 31 68V76')+fl(80,8,1)+`<rect x="53" y="30" width="8" height="18" fill="${N}"/><rect x="38" y="22" width="38" height="10" rx="5" fill="${c}" stroke="${N}" stroke-width="2"/><rect x="22" y="74" width="24" height="9" rx="2.500" fill="${N}"/>`+drop(34,99,.9,d)+drop(34,120,.6,d));
const valve=svg(100,130,pipe('M80 0V130','M83 0V130')+fl(80,24,1)+fl(80,76,1)+`<circle cx="80" cy="55" r="16" fill="${N}"/><circle cx="80" cy="55" r="11" fill="${B2}"/><rect x="26" y="49" width="60" height="12" rx="6" fill="${Y}" stroke="${N}" stroke-width="2"/><circle cx="80" cy="55" r="4" fill="${N}"/>`);
// base strips, 480 wide, tile sideways
const wv=(y,a,s=0)=>{let d=`M${-s} ${y}`;for(let x=-s;x<480+s;x+=240)d+=`c40 ${-a} 80 ${-a} 120 0s80 ${a} 120 0`;return d+'V100H'+(-s)+'z'};
const waves=(a,b,x='',f='')=>svg(480,100,x+`<path d="${wv(46,22,80)}" fill="${a}" opacity=".75"/><path d="${wv(60,20)}" fill="${b}" opacity=".85"/><path d="${wv(60,20,240).replace(/V100.*/,'')}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" transform="translate(0 1)"/><path d="${wv(80,14,150)}" fill="${N}" opacity=".95"/>`+f);
const bub=[[60,72,4],[92,62,2.500],[208,74,3],[300,60,3.500],[322,70,2],[420,74,4.500],[446,64,2.500]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-opacity=".8"/>`).join('');
const steam=[70,190,310,430].map((x,i)=>`<path d="M${x} ${36-i%2*5}c-9-8 9-13 0-22" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>`).join('');
let haz='';for(let x=-20;x<500;x+=40)haz+=`<path d="M${x} 100l16-16h20l-16 16z" fill="${Y}"/>`;
const roofs=`<g transform="translate(0 -16)"><path d="M0 100V62h14V46l34-24 34 24v14h24V40l10-8V20h9v5l21-15 40 30v20h20V44l32-22 32 22v16h26V34l38-26 16 11v-8h9v14l15 11v24h22V46l30-22 30 22v14h24V100z" fill="${N}" opacity=".8"/>`+[[42,48],[142,42],[250,48],[336,40],[430,48]].map(([x,y])=>`<path d="M${x} ${y}h12v11h-12z" fill="${Y}"/>`).join('')+'</g>';
const T={water:[Y,waves(B2,B1,'',bub),tap(Y,'#8FD0FF')],hot:['#FF7A1A',waves('#FFB24D','#F0641E',steam,bub),tap('#FF7A1A','#FFC27A')],gas:[Y,waves(Y,B1),valve],urgent:['#FF4B3E',waves(B2,B1,'',bub+haz),tap('#FF4B3E','#8FD0FF')],local:[Y,waves('none',B1,roofs),tap(Y,'#8FD0FF')]};
const X={drop:'<path d="M12 3c3 4 6 7.300 6 11a6 6 0 0 1-12 0c0-3.700 3-7 6-11zM9 14.500a3 3 0 0 0 3 3"/>',pin:'<path d="M12 22c4-4.500 7-8.200 7-12a7 7 0 0 0-14 0c0 3.800 3 7.500 7 12z"/><path d="M12 6.500c1.300 1.700 2.300 2.900 2.300 4.300a2.300 2.300 0 0 1-4.600 0c0-1.400 1-2.600 2.300-4.300z"/>',home:'<path d="M3 11l9-8 9 8M5.500 9.500V21h13V9.500"/><path d="M12 11c1.500 2 2.500 3.200 2.500 4.700a2.500 2.500 0 0 1-5 0c0-1.500 1-2.700 2.500-4.700z"/>',shield:'<path d="M12 3l8 3v6c0 4.500-3.300 7.800-8 9-4.700-1.200-8-4.500-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>'};
const S={water:['drain-cleaning','blocked-sewer-pipe','tap-maintenance','drain-camera-inspection','water-leak-detection','toilet-installation','burst-pipe-repairs','stormwater-roof-plumbing'],hot:['hot-water-repairs','hot-water-installation'],gas:['gas-pipe-service','gas-leak-detection','gas-appliance-installation'],urgent:['emergency-plumber']};
const M=Object.entries(S).flatMap(([t,a])=>a.map(k=>[t,[k+'-0'],inner(k)]));
const LOC=['albion-park-0','dapto-0','shellharbour-0','wollongong-0'];
M.push(['local',LOC,X.pin],['local',['home-about'],X.home],['water',['about-why-choose'],X.shield]);
const B=['.about__media','.wwd__img','.story__media','.article__figure'],all=B.join(','),has=k=>B.map(b=>b+`:has(${k.map(n=>`img[src*="${n}"]`).join(',')})`).join(','),pre=B.map(b=>b+'::before').join(',');
const names=t=>M.filter(m=>m[0]==t).flatMap(m=>m[1]);
const u=n=>`calc(${n}*var(--u))`;
const run=(dir)=>`linear-gradient(${dir},${N} 0 8%,${B1} 8% 19%,${B2} 19% 29%,${B3} 29% 37%,${B2} 37% 47%,${B1} 47% 92%,${N} 92%)`;
const L=[['var(--pf-base)',`left bottom`,`${u(480)} ${u(100)}`,'repeat-x'],['var(--pf-gauge)','right top',`${u(150)} ${u(150)}`],['var(--pf-end)',`right bottom ${u(50)}`,`${u(100)} ${u(130)}`],['var(--pf-wheel)',`left 30% top ${u(-10)}`,`${u(60)} ${u(60)}`],['var(--pf-elbow)','left top',`${u(90)} ${u(90)}`],
 [run('180deg'),`left ${u(88)} top ${u(11)}`,`calc(100% - ${u(234)}) ${u(18)}`],[run('90deg'),`left ${u(11)} top ${u(88)}`,`${u(18)} calc(100% - ${u(88)})`],[run('270deg'),`right ${u(11)} top ${u(140)}`,`${u(18)} calc(100% - ${u(318)})`]];
const theme=t=>`--pf-base:${T[t][1]};--pf-end:${T[t][2]};--pf-wheel:${wheel(T[t][0])}`;
fs.mkdirSync(D('frame-template'),{recursive:true});
fs.writeFileSync(D('frame-template/pipe-frame.css'),`/* PLUMBING FRAME: one template for every main photo.
   Paste into Bricks > Settings > Custom code > Custom CSS (replace any older version of this frame).
   The icon and theme are chosen from the photo's file name, so keep the file names as supplied. */
${all}{--u:1px;--pf-elbow:${elbow};--pf-gauge:${gauge(X.drop,Y)};${theme('water')}}
${['hot','gas','urgent','local'].map(t=>`${has(names(t))}{${theme(t)}}`).join('\n')}
${M.map(([t,k,g])=>`${has(k)}{--pf-gauge:${gauge(g,T[t][0])}}`).join('\n')}
${all}{position:relative;overflow:hidden}
.wwd__img{isolation:isolate} /* keeps the white label card above the frame */
.about__media .about__chip{z-index:3!important} /* keeps the dark label above the frame */
${pre}{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:${L.map(([i,p,s,r])=>`${i} ${p}/${s} ${r||'no-repeat'}`).join(',\n ')}}
@media (max-width:767px){${all}{--u:.64px}
${[['albion-park',62],['shellharbour',88],['dapto',42],['wollongong',36]].map(([k,x])=>`.article__figure img[src*="${k}-02-wide"]{object-position:${x}% 50%}`).join('\n')}}
`);
