// Writes icons/*.svg and icons/icons.css. Same 24px grid and 1.8 stroke as the site's existing icon set.
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'icons');
const flame="M12 2c.8 2.600 3.500 4 3.500 7a3.500 3.500 0 0 1-7 0c0-1.300.6-2.200 1.300-3 .2.800.6 1.200 1.100 1.200C11.500 5.700 11 4 12 2z";
const wrench="M14.7 6.3a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940l-3.760 3.760z";
const p=d=>`<path d='${d}'/>`, at=(x,y,s,d)=>`<g transform='translate(${x} ${y}) scale(${s})' stroke-width='${+(1.8/s).toFixed(2)}'>${p(d)}</g>`;
const tank=`<rect x='3' y='2' width='10' height='18' rx='3.500'/>`+p('M3 7h10M5.500 20v2M10.500 20v2');
const toilet=p('M4 3h5v8H4zM4 11h15a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4zM8.500 17l-1 4.500h7l-1-4.500');
const tap=p('M3 9h11a4 4 0 0 1 4 4v1.500h-4V13H3zM5.500 4.500h6M8.500 4.500V9M16 18v.8M16 21.500v.3');
const icons={
 'drain-cleaning':p('M12 2v11M6 19a6 6 0 0 1 12 0zM4.500 22h15'),
 'blocked-sewer-pipe':p('M3 6v12M21 6v12M3 8h18M3 16h18M10.200 10.200l3.600 3.600M13.800 10.200l-3.600 3.600'),
 'gas-pipe-service':p(flame)+p('M3 15v7M21 15v7M3 16.500h18M3 20.500h18'),
 'tap-maintenance':tap,
 'drain-camera-inspection':`<rect x='2.500' y='2.500' width='19' height='13' rx='2'/><circle cx='12' cy='9' r='3.700'/><circle cx='12' cy='9' r='.6'/>`+p('M12 15.500V18a3.500 3.500 0 0 0 3.500 3.500H20'),
 'water-leak-detection':`<circle cx='10.500' cy='10.500' r='8'/>`+p('M16.300 16.300l5.200 5.200M10.500 6s3 3.200 3 5.400a3 3 0 0 1-6 0c0-2.200 3-5.400 3-5.400z'),
 'gas-leak-detection':p('M10.300 3.500 1.900 18.500A2 2 0 0 0 3.600 21.500h16.800a2 2 0 0 0 1.700-3L13.700 3.500a2 2 0 0 0-3.400 0z')+at(3.600,7.600,.7,flame),
 'emergency-plumber':p('M7 17v-5a5 5 0 0 1 10 0v5M4 21.500v-2.500a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.500zM12 2v2M4.500 5l1.300 1.300M19.500 5l-1.300 1.300M2 12h1.500M20.500 12H22'),
 'hot-water-repairs':tank+at(11.500,10.500,.5,wrench),
 'toilet-installation':toilet,
 'hot-water-installation':tank+p('M18.500 8v8M14.500 12h8').replace('M14.500 12h8','M15.500 12h6'),
 'burst-pipe-repairs':p('M2 10v9M22 10v9M2 11.500h7l1.500 3-1.500 3H2M22 11.500h-7l-1.500 3 1.500 3h7M12 8V3M8.500 8 6.500 4.500M15.500 8l2-3.500'),
 'stormwater-roof-plumbing':p('M2 10l9-7 9 7M1.500 10h19v2.500h-19zM17.500 12.500V21.500H22M5 16v1.500M9 18.500V20M13 16v1.500'),
 'gas-appliance-installation':at(4.200,.6,.65,flame)+p('M5 9.500h14M3 12.500h18v9H3zM7.500 17v.01M12 17v.01M16.500 17v.01'),
 'leaky-tap':tap,
 'clogged-drain':p('M2 4h20M4 4v3a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5V4M10 12v4.500a3 3 0 0 0 6 0V16h5M7 7.500h10'),
 'pipe-damage':p('M2 7v10M22 7v10M2 8.500h20M2 15.500h20M13 8.500l-2.500 2.500 3 1.500-2.500 3M10 19v.8M13 21v.8'),
 'overflowing-toilet':p('M4 2h5v7H4zM4 9h15a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4zM8.500 15l-.7 3h6.400l-.7-3M20.500 12.500v2M2 21.500c1.700-1.500 3.300-1.500 5 0s3.300 1.500 5 0 3.300-1.500 5 0 3.300 1.500 5 0'),
};
fs.mkdirSync(dir,{recursive:true});let css="/* Drop-in replacements for the site's i-* mask icons. Use with the existing .icon class. */\n";
for(const [k,b] of Object.entries(icons)){const o=c=>`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${c}' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'>${b}</svg>`;
 fs.writeFileSync(path.join(dir,k+'.svg'),o('currentColor').replace(/'/g,'"')+'\n');css+=`.i-${k}{--m:url("data:image/svg+xml,${o('%23000').replace(/</g,'%3C').replace(/>/g,'%3E')}")}\n`}
fs.writeFileSync(path.join(dir,'icons.css'),css);console.log(Object.keys(icons).length,'icons');
