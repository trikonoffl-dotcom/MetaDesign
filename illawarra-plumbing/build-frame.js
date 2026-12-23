// Builds frame-template/pipe-frame.css: one frame, with the corner icon picked from the photo's file name. Run: node build-frame.js
const fs=require('fs'),path=require('path'),D=p=>path.join(__dirname,p);
const uri=s=>'url("data:image/svg+xml,'+s.replace(/"/g,"'").replace(/%/g,'%25').replace(/#/g,'%23').replace(/</g,'%3C').replace(/>/g,'%3E')+'")';
const coll=[[34,6,0],[80,6,0],[34,114,0],[80,114,0],[6,34,1],[6,80,1],[114,34,1],[114,80,1]].map(([x,y,v])=>v?`<rect x="${x-6}" y="${y}" width="12" height="6" rx="1.5" fill="#0A1E3C"/><rect x="${x-3}" y="${y+1}" width="2" height="4" fill="#7CC4F8"/>`:`<rect x="${x}" y="${y-6}" width="6" height="12" rx="1.5" fill="#0A1E3C"/><rect x="${x+1}" y="${y-3}" width="4" height="2" fill="#7CC4F8"/>`).join('');
const pipe=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><g fill="none"><rect x="6" y="6" width="108" height="108" rx="20" stroke="#0A1E3C" stroke-width="9.500"/><rect x="6" y="6" width="108" height="108" rx="20" stroke="#0C71C3" stroke-width="7.500"/><rect x="5" y="5" width="110" height="110" rx="21" stroke="#2EA3F2" stroke-width="3"/><rect x="4.500" y="4.500" width="111" height="111" rx="21.500" stroke="#BFE3FF" stroke-width="1"/></g>${coll}</svg>`;
const inner=f=>fs.readFileSync(D('icons/'+f+'.svg'),'utf8').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/currentColor|#000\b/g,'#fff');
const tab=g=>`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72"><path d="M0 0H56a16 16 0 0 1 16 16V72H20A20 20 0 0 1 0 52z" fill="#0A1E3C"/><path d="M27 61h20" stroke="#FFC20E" stroke-width="3" stroke-linecap="round"/><g transform="translate(17 13) scale(1.6)" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${g}</g></svg>`;
const X={drop:'<path d="M12 3c3 4 6 7.300 6 11a6 6 0 0 1-12 0c0-3.700 3-7 6-11zM9 14.500a3 3 0 0 0 3 3"/>',
 pin:'<path d="M12 22c4-4.500 7-8.200 7-12a7 7 0 0 0-14 0c0 3.800 3 7.500 7 12z"/><path d="M12 6.500c1.300 1.700 2.300 2.900 2.300 4.300a2.300 2.300 0 0 1-4.600 0c0-1.400 1-2.600 2.300-4.300z"/>',
 home:'<path d="M3 11l9-8 9 8M5.500 9.500V21h13V9.500"/><path d="M12 11c1.500 2 2.500 3.200 2.500 4.700a2.500 2.500 0 0 1-5 0c0-1.500 1-2.700 2.500-4.700z"/>',
 shield:'<path d="M12 3l8 3v6c0 4.500-3.300 7.800-8 9-4.700-1.200-8-4.500-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>'};
const M=['drain-cleaning','blocked-sewer-pipe','gas-pipe-service','tap-maintenance','drain-camera-inspection','water-leak-detection','gas-leak-detection','emergency-plumber','hot-water-repairs','toilet-installation','hot-water-installation','burst-pipe-repairs','stormwater-roof-plumbing','gas-appliance-installation'].map(k=>[[k+'-0'],inner(k)]);
M.push([['albion-park-0','dapto-0','shellharbour-0','wollongong-0'],X.pin],[['home-about'],X.home],[['about-why-choose'],X.shield]);
const B=['.about__media','.wwd__img','.story__media','.article__figure'],each=f=>B.map(f).join(',\n');
fs.writeFileSync(D('frame-template/pipe-frame.css'),`/* PIPE FRAME: one template for every main photo.
   Paste into Bricks > Settings > Custom code > Custom CSS. Nothing else to set:
   the corner icon is chosen from the photo's file name, so keep the file names as supplied. */
${B.join(',')}{--pf-icon:${uri(tab(X.drop))}}
${M.map(([k,g])=>B.map(b=>b+`:has(${k.map(n=>`img[src*="${n}"]`).join(',')})`).join(',')+`{--pf-icon:${uri(tab(g))}}`).join('\n')}
${each(b=>b)}{position:relative;overflow:hidden}
.wwd__img{isolation:isolate} /* keeps the white label card above the frame */
${each(b=>b+'::before')}{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;box-sizing:border-box;border:40px solid transparent;border-image:${uri(pipe)} 40 / 40px / 0 stretch;background:var(--pf-icon) right 9px top 9px/72px 72px no-repeat border-box}
@media (max-width:767px){${B.map(b=>b+'::before').join(',')}{border-width:28px;border-image-width:28px;background-size:52px 52px;background-position:right 6px top 6px}
${[['albion-park',62],['shellharbour',88],['dapto',42],['wollongong',36]].map(([k,x])=>`.article__figure img[src*="${k}-02-wide"]{object-position:${x}% 50%}`).join('\n')}}
`);
