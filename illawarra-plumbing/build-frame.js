// Builds the photo frame CSS. Output: frame-template/photo-frame.css
// The icon and accent colour come from the photo's file name. Run: node build-frame.js
const fs=require('fs'),path=require('path'),D=p=>path.join(__dirname,p);
const N='#06142B',N2='#0A1E3C',B1='#0C71C3',B2='#2EA3F2';
const svg=(w,h,b,a='')=>'url("data:image/svg+xml,'+`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${a}>${b}</svg>`.replace(/"/g,"'").replace(/%/g,'%25').replace(/#/g,'%23').replace(/</g,'%3C').replace(/>/g,'%3E')+'")';
const inner=f=>fs.readFileSync(D('icons/'+f+'.svg'),'utf8').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/currentColor|#000\b/g,'#fff');
const X={drop:'<path d="M12 3c3 4 6 7.300 6 11a6 6 0 0 1-12 0c0-3.700 3-7 6-11zM9 14.500a3 3 0 0 0 3 3"/>',pin:'<path d="M12 22c4-4.500 7-8.200 7-12a7 7 0 0 0-14 0c0 3.800 3 7.500 7 12z"/><path d="M12 6.500c1.300 1.700 2.300 2.900 2.300 4.300a2.300 2.300 0 0 1-4.600 0c0-1.400 1-2.600 2.300-4.300z"/>',home:'<path d="M3 11l9-8 9 8M5.500 9.500V21h13V9.500"/><path d="M12 11c1.500 2 2.500 3.200 2.500 4.700a2.500 2.500 0 0 1-5 0c0-1.500 1-2.700 2.500-4.700z"/>',shield:'<path d="M12 3l8 3v6c0 4.500-3.300 7.800-8 9-4.700-1.200-8-4.500-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>'};
const S={'#5CC1FF':['drain-cleaning','blocked-sewer-pipe','tap-maintenance','drain-camera-inspection','water-leak-detection','toilet-installation','burst-pipe-repairs','stormwater-roof-plumbing'],'#FF8A2B':['hot-water-repairs','hot-water-installation'],'#FFC20E':['gas-pipe-service','gas-leak-detection','gas-appliance-installation'],'#FF5347':['emergency-plumber']};
const M=Object.entries(S).flatMap(([c,a])=>a.map(k=>[c,[k+'-0'],inner(k)]));
M.push(['#FFC20E',['albion-park-0','dapto-0','shellharbour-0','wollongong-0'],X.pin],['#FFC20E',['home-about'],X.home],['#5CC1FF',['about-why-choose'],X.shield]);
const B=['.about__media','.wwd__img','.story__media','.article__figure'],all=B.join(','),has=k=>B.map(b=>b+`:has(${k.map(n=>`img[src*="${n}"]`).join(',')})`).join(',');
const u=n=>`calc(${n}*var(--u))`,ic=(g,x,y,s,w=1.5)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${g}</g>`;
const blue=`<linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${B2}"/><stop offset="1" stop-color="${B1}"/></linearGradient>`;
// One long curve, fine ripple lines, corner line, icon tile
const A={
 icon:(g)=>svg(72,72,`<defs>${blue}</defs><rect x="1" y="1" width="70" height="70" rx="18" fill="url(#b)" stroke="#fff" stroke-opacity=".45"/>${ic(g,16,16,1.667)}`),
 shape:c=>svg(600,180,`<defs><linearGradient id="b"><stop stop-color="${B1}" stop-opacity=".25"/><stop offset="1" stop-color="${B2}" stop-opacity=".9"/></linearGradient><linearGradient id="n"><stop stop-color="${N}" stop-opacity=".75"/><stop offset="1" stop-color="${N2}"/></linearGradient><linearGradient id="c"><stop stop-color="${c}" stop-opacity="0"/><stop offset=".55" stop-color="${c}"/></linearGradient></defs><path d="M0 180V156C190 180 400 122 600 18V180z" fill="url(#b)"/><path d="M0 180V170C200 186 410 140 600 50V180z" fill="url(#n)"/><path d="M0 170C200 186 410 140 600 50" fill="none" stroke="url(#c)" stroke-width="3" vector-effect="non-scaling-stroke"/>`,'preserveAspectRatio="none"'),
 layers:[['var(--pf-icon)',`right calc(20*var(--u) + var(--ix,0px)) top ${u(20)}`,`${u(72)} ${u(72)}`],
  [svg(240,240,[50,80,110,140,170,200,230].map((r,i)=>`<circle cx="240" cy="240" r="${r}" fill="none" stroke="#fff" stroke-opacity="${(.34-i*.04).toFixed(2)}" stroke-width="1.200"/>`).join('')),'right bottom',`${u(240)} ${u(240)}`],
  ['var(--pf-shape)','left bottom',`100% ${u(180)}`],
  [svg(260,170,`<defs><linearGradient id="h"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="v" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M20.750 40.750A20 20 0 0 1 40.750 20.750" fill="none" stroke="#fff" stroke-width="1.500"/><path d="M40.750 20H260v1.500H40.750z" fill="url(#h)"/><path d="M20 40.750h1.500V170H20z" fill="url(#v)"/>`),'left var(--ix,0px) top 0',`${u(260)} ${u(170)}`],
  [`linear-gradient(200deg,rgba(6,20,43,.42),transparent 32%)`,'0 0','100% 100%']]};
const css=O=>`/* PHOTO FRAME: one template for every main photo.
   Paste into Bricks > Settings > Custom code > Custom CSS (delete any older version of this frame first).
   The icon and accent colour are chosen from the photo's file name, so keep the file names as supplied. */
${all}{--u:1px;--pf-icon:${O.icon(X.drop,'#5CC1FF')};--pf-shape:${O.shape('#5CC1FF')}}
${M.map(([c,k,g])=>`${has(k)}{--pf-icon:${O.icon(g,c)};--pf-shape:${O.shape(c)}}`).join('\n')}
${all}{position:relative;overflow:hidden}
.wwd__img{isolation:isolate} /* keeps the white label card above the frame */
.about__media .about__chip{z-index:3!important} /* keeps the dark label above the frame */
${B.map(b=>b+'::before').join(',')}{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:${O.layers.map(([i,p,s])=>`${i} ${p}/${s} no-repeat`).join(',\n ')}}
@media (max-width:767px){${all}{--u:.68px}
${[['albion-park',62],['shellharbour',88],['dapto',42],['wollongong',36]].map(([k,x])=>`.article__figure img[src*="${k}-02-wide"]{object-position:${x}% 50%}`).join('\n')}}
`;
fs.mkdirSync(D('frame-template'),{recursive:true});
fs.writeFileSync(D('frame-template/photo-frame.css'),css(A));
