// Source of truth for the image prompts. Run: node build-prompts.js  ->  image-prompts.json
const fs=require('fs'),path=require('path');
const SLOT={
 about:{w:620,h:690,ar:'4:5'}, why:{w:690,h:890,ar:'4:5'}, first:{w:620,h:690,ar:'4:5'},
 what:{w:550,h:670,ar:'4:5'}, wide:{w:1450,h:700,ar:'16:9'}};
const UNI='a plain royal-blue short-sleeve work polo with no logo and navy work shorts';
const FRAME={
 about:'Vertical frame. Main subject in the middle of the frame, away from the left and right edges. The lower-left corner is plain and uncluttered, with no black shading.',
 why:'Vertical frame. Main subject in the middle of the frame with a little space on every side.',
 first:'Vertical frame. Main subject in the middle of the frame, away from the left and right edges, so it survives a landscape crop. The lower-left corner is plain and uncluttered, with no black shading.',
 what:'Vertical frame, tighter than a full scene. Main subject slightly above centre. The lower-left corner is plain, uncluttered background.',
 wide:'Wide horizontal frame. Main subject right of centre, calm background on the left, nothing important near the top or bottom edge.'};
const AVOID=['readable text','logos','brand names','watermark','face looking at camera','posed smile','extra or fused fingers','hands merging into tools','pipes that lead nowhere or join impossibly','CGI or 3D render look','plastic skin','HDR glow','oversaturated colour','spotless showroom surfaces','glowing water','US-style fittings','watches or jewellery','dark vignette'];
const A=[];
const add=(id,page,slot,o)=>{const s=SLOT[slot];A.push({id,page,section:{about:'About us',why:'Why choose our plumbing team',first:'First section',what:'What we do',wide:'First full-width section'}[slot],
 file_name:id+'.jpg',size:{width:s.w,height:s.h,export_2x:`${s.w*2}x${s.h*2}`},generate:{aspect_ratio:s.ar,then:`crop to ${s.w}:${s.h}`},
 prompt:`Realistic documentary photograph taken on a real job in suburban New South Wales, Australia. ${o.scene} ${o.detail} ${FRAME[slot]} ${o.light} ${o.cam} Natural colour, true-to-life skin and metal, ordinary wear and dirt where work has happened, no retouching.`,
 negative_prompt:[...(o.no||[]),...AVOID].join(', '),
 style:'candid trade photography, unstaged, photorealistic',lighting:o.light,camera:o.cam,alt_text:o.alt,...(o.badge?{badge_text:o.badge}:{}),check_before_use:o.check})};

add('home-about','Home','about',{
 scene:`A plumber in ${UNI} crouches at an open kitchen sink cabinet, seen from behind and to the side, tightening the slip nut on a white plastic P-trap by hand.`,
 detail:'An open canvas tool bag, an old towel and a small bucket sit on the timber floor beside the cabinet. The kitchen is lived-in, with a kettle and a tea towel on the bench.',
 light:'Soft daylight from a window on the left, slightly dim inside the cabinet.',cam:'35mm lens, f/4, camera at waist height.',
 alt:'Plumber repairing the waste pipe under a kitchen sink',check:'Trap runs sink outlet, U-bend, wall. One continuous pipe.'});
add('about-intro','About Us','about',{
 scene:`A plumber in ${UNI} lifts a red tool case from the open side tray of a plain white work ute parked in a suburban driveway, seen from behind at three-quarter angle.`,
 detail:'Lengths of white PVC pipe are strapped to the roof rack and a coiled red hose hangs inside the tray. A brick-veneer house and a clipped lawn are behind, slightly out of focus.',
 light:'Early morning sun, low and soft, with long shadows on the concrete.',cam:'35mm lens, f/4, eye level.',no:['signwriting on the vehicle','readable number plate'],
 alt:'Plumber unloading tools from a work ute outside a home',check:'Ute is right-hand drive. No invented lettering on doors.'});
add('about-why-choose','About Us','why',{
 scene:`A plumber in ${UNI} kneels on a drop sheet in a home bathroom, seen side-on with the face turned to the work, fitting a chrome isolation valve to a copper pipe with an adjustable spanner.`,
 detail:'The tools are laid out in a tidy row on the drop sheet. The vanity door is open and the older cream wall tiles have slightly uneven grout. Boot covers are on the work boots.',
 light:'Daylight from a frosted window mixed with a plain ceiling light.',cam:'35mm lens, f/4, low angle at kneeling height.',
 alt:'Plumber working neatly on a bathroom isolation valve',check:'Spanner jaws sit on the valve nut. Five fingers on each hand.'});

const S=(slug,page,first,what)=>{add(slug+'-01-first',page,'first',first);add(slug+'-02-what-we-do',page,'what',what)};
S('drain-cleaning','Drain Cleaning',{
 scene:'Gloved hands feed a red high-pressure jetting hose into an open round PVC drain inspection opening set in a lawn.',
 detail:'The white PVC rim is scuffed and stained, the screw cap lies on the grass, and there is wet soil around the opening. Black rubber gumboots are visible at the edge of the frame.',
 light:'Bright overcast daylight with soft shadows.',cam:'35mm lens, f/5.6, looking down at about 45 degrees.',
 alt:'High-pressure hose clearing an outdoor drain',check:'One hose, entering the pipe opening. Pipe is about 100mm wide.'},{
 scene:'A gloved hand pulls a thin steel drain snake, with a clump of wet hair and grey sludge on its tip, from an open shower floor waste.',
 detail:'The square chrome grate has been lifted out and rests on small grey floor tiles. The tiles are wet, with faint soap residue in the grout.',
 light:'Plain bathroom ceiling light with a little window light.',cam:'50mm lens, f/4, close and slightly above.',no:['sewage','gore'],
 alt:'Hair blockage being removed from a shower drain',badge:['Blocked drain clearing','Kitchen, bathroom and outdoor drains'],check:'Snake is one continuous coil. Debris looks like hair, not roots.'});
S('blocked-sewer-pipe','Blocked Sewer Pipe',{
 scene:`A plumber in ${UNI} and black gumboots stands in a hand-dug trench beside a house, seen from behind, clearing soil from an old brown earthenware sewer pipe with a short shovel.`,
 detail:'Fine tree roots push through a cracked pipe joint. Clay soil is piled on a tarp and a level leans on the trench wall.',
 light:'Late-morning sun with open shade inside the trench.',cam:'28mm lens, f/5.6, from standing height at the trench edge.',no:['raw sewage'],
 alt:'Plumber exposing a sewer pipe damaged by tree roots',check:'Trench is shallow, about knee to thigh deep. Pipe runs along the trench.'},{
 scene:'Close view of tree roots packed inside the cut end of an old earthenware sewer pipe lying on a tarp beside a trench.',
 detail:'Next to it is a new length of plain white PVC pipe and a rubber coupling with steel clamps, ready to be fitted. The soil is damp, and gloved hands hold the new pipe steady.',
 light:'Flat overcast daylight.',cam:'50mm lens, f/5.6, crouching height.',
 alt:'Tree roots blocking an old sewer pipe beside its replacement',badge:['Sewer pipe clearing','Root removal and pipe repair'],check:'Roots are fibrous and brown. New pipe is plain white PVC.'});
S('gas-pipe-service','Gas Pipe Service',{
 scene:`A gas fitter in ${UNI} uses two spanners to tighten a brass fitting on a copper gas pipe beside an outdoor gas meter, seen from over the shoulder.`,
 detail:'The copper pipe is clipped neatly to a red brick wall with saddle clips. The grey meter is weathered, with a small lever valve on the inlet side.',
 light:'Soft morning shade on the side of the house.',cam:'35mm lens, f/4, chest height.',no:['flame','sparks','smoke','corrugated yellow hose'],
 alt:'Gas fitter tightening a copper gas pipe connection at a meter',check:'Both spanners grip the same fitting. Meter has one inlet and one outlet.'},{
 scene:'Close view of two bare, clean hands pressing a copper fitting onto a copper pipe with a battery press tool in an open wall frame.',
 detail:'The timber studs are plain pine and the pipe passes through neat drilled holes. A pipe cutter and pencil marks are visible on the timber.',
 light:'Work light from the right with daylight behind.',cam:'50mm lens, f/4, level with the pipe.',no:['flame','sparks','electrical wires on the pipe'],
 alt:'Copper gas pipe being joined in a wall frame',badge:['Gas pipe installation','Work by licensed gas fitters'],check:'Tool jaws close around the fitting, not the bare pipe.'});
S('tap-maintenance','Tap Maintenance',{
 scene:'Two hands use an adjustable spanner to loosen the bonnet of an older chrome bathroom tap that has been partly taken apart.',
 detail:'A new rubber washer, the tap handle and a small screwdriver sit on a folded cloth on the vanity. The white basin has light water marks.',
 light:'Window light from the left.',cam:'50mm lens, f/4, just above the basin.',
 alt:'Worn washer being replaced in a chrome bathroom tap',check:'Spout and tap body are one believable tap. Parts on the cloth match it.'},{
 scene:'A plain chrome kitchen mixer tap with a single water drop hanging from the spout over a stainless steel sink.',
 detail:'The sink has fine scratches and a few water spots. A dish brush and an ordinary tiled splashback are behind, out of focus.',
 light:'Soft late-afternoon window light.',cam:'70mm lens, f/4, level with the spout.',no:['splash crown','frozen water stream'],
 alt:'Dripping kitchen mixer tap over a stainless steel sink',badge:['Tap repairs and replacement','Drips, washers and worn cartridges'],check:'Only one drop, directly below the outlet.'});
S('drain-camera-inspection','Drain Camera Inspection',{
 scene:`A plumber in ${UNI} kneels on a lawn, seen from behind, feeding a stiff black push-rod camera cable from a wire reel into an open PVC drain opening.`,
 detail:'A small rugged monitor in an open case stands on the grass, angled away so its screen shows only a soft grey circular pipe view. The gloves are worn and slightly muddy.',
 light:'Bright overcast daylight.',cam:'35mm lens, f/4, kneeling height.',no:['interface graphics on the screen','surveillance camera','video camera on tripod'],
 alt:'Plumber feeding a CCTV camera cable into a drain',check:'Cable runs unbroken from reel to drain.'},{
 scene:'Looking down into an open concrete inspection pit where a small waterproof drain camera head on a black push-rod cable is about to enter a 100mm pipe.',
 detail:'The camera head is a short stainless steel cylinder with a ring of small white lights. A bare hand guides the cable, with four clearly separate, natural fingers and a thumb. There are leaves and dirt around the pit edge.',
 light:'Daylight from above, darker inside the pit.',cam:'35mm lens, f/5.6, from directly above at a slight angle.',no:['surveillance camera','interface graphics'],
 alt:'Drain camera head entering a pipe in an inspection pit',badge:['CCTV drain camera inspection','See the cause before any digging'],check:'Camera head is narrower than the pipe.'});
S('water-leak-detection','Water Leak Detection',{
 scene:`A plumber in ${UNI} and over-ear headphones holds an acoustic leak detector, a slim rod with a round ground sensor, against a tiled floor, seen from the side with the face turned down.`,
 detail:'It is an ordinary hallway beside a laundry. The skirting board has a faint swollen water stain.',
 light:'Daylight from a doorway behind.',cam:'35mm lens, f/4, waist height.',no:['laser beams','thermal colour overlay','metal detector coil'],
 alt:'Plumber listening for a hidden water leak under a floor',check:'Sensor touches the floor. Headphones connect to the device.'},{
 scene:'A neat square opening cut in a plasterboard wall shows a copper water pipe with a pinhole leak and a thin run of water down the pipe.',
 detail:'The surrounding paint is stained and slightly bubbled. A gloved hand holds a torch pointed at the leak, and plaster dust lies on a drop sheet.',
 light:'Torch light on the pipe with dim room light around it.',cam:'50mm lens, f/4, level with the opening.',no:['high-pressure spray','flooding'],
 alt:'Leaking copper pipe found behind a stained wall',badge:['Water leak detection','Find the source, limit the damage'],check:'Leak is small and comes from the pipe.'});
S('gas-leak-detection','Gas Leak Detection',{
 scene:'Hands hold a small handheld gas detector with a flexible metal probe next to the brass connection behind a pulled-out kitchen gas cooker.',
 detail:'The copper supply pipe comes from the wall with a small lever valve. There is a little dust on the floor where the cooker stood. All burners are off.',
 light:'Kitchen daylight with a torch filling the gap.',cam:'35mm lens, f/4, low and close.',no:['flame','lit burner','visible gas cloud','smoke','sparks','candle','cigarette lighter'],
 alt:'Gas detector checking the connection behind a cooker',check:'No flame anywhere. Probe tip is near the fitting.'},{
 scene:'Small soap bubbles form around one brass nut where a copper gas pipe joins the outlet of a grey outdoor gas meter on a brick wall.',
 detail:'The pipe has a small lever valve with a yellow handle. The brass is dull and the brick wall is weathered. No hands are in the frame.',
 light:'Soft outdoor shade.',cam:'90mm macro lens, f/5.6, level with the joint.',no:['flame','smoke','visible gas cloud','sparks','large floating bubbles','water heater or tank','blue plastic valve cap','people'],
 alt:'Gas fitter tightening a pipe joint above a gas meter',badge:['Gas leak detection','Repairs by licensed gas fitters'],check:'Bubbles are a small cluster at the joint only.'});
S('emergency-plumber','Emergency Plumber',{
 scene:`A plumber in ${UNI} and a head torch kneels on a wet concrete path at night, seen from behind, closing a brass stop tap at a front-garden water meter.`,
 detail:'Shallow water runs over the path and reflects a porch light. An open tool bag sits on dry ground.',
 light:'Head torch and warm porch light, with a dark blue evening sky.',cam:'35mm lens, f/2, kneeling height, slight natural grain.',no:['police lights','fire','dramatic storm','lens flare'],
 alt:'Emergency plumber shutting off water at night',check:'The hand is on the tap. Water level is shallow.'},{
 scene:`A plumber in ${UNI} fits a repair clamp to a copper pipe inside a laundry cupboard, seen from the side with the face hidden by the raised arm.`,
 detail:'Towels and a bucket are on the damp vinyl floor. A battery work light stands on an upturned crate.',
 light:'Battery work light from below left, dark window behind.',cam:'35mm lens, f/2.8, crouching height.',no:['high-pressure spray over the plumber'],
 alt:'After-hours repair to a leaking laundry pipe',badge:['24/7 emergency plumbing','Urgent repairs, day or night'],check:'Clamp wraps fully around the pipe.'});
S('hot-water-repairs','Hot Water Repairs',{
 scene:`A plumber in ${UNI} kneels beside an outdoor electric storage hot water tank, seen from behind, testing the relief valve near the top of the cylinder with one hand.`,
 detail:'The off-white tank stands on a concrete slab against a brick wall. Insulated copper pipes connect at the side and a copper drain line runs down to the ground. The casing has light rust at the base.',
 light:'Soft side light in open shade.',cam:'35mm lens, f/4, chest height.',no:['energy label with text','flames'],
 alt:'Plumber checking the relief valve on a hot water tank',check:'Drain line runs downward from the valve. Tank stands upright on a slab.'},{
 scene:'Close view of hands replacing the lower heating element of an electric hot water tank, with the small access cover removed.',
 detail:'The old element is coated in chalky white scale and lies on a cloth beside a new clean one. Insulation shows around the access opening.',
 light:'Overcast daylight.',cam:'50mm lens, f/4, level with the opening.',no:['sparks','live exposed wiring being touched'],
 alt:'Scaled heating element being replaced in a hot water tank',badge:['Hot water repairs','Faults diagnosed and fixed'],check:'Elements are bent metal loops on a round or hexagonal head.'});
S('toilet-installation','Toilet Installation',{
 scene:`A plumber in ${UNI} lowers a new white close-coupled toilet pan into position in a small tiled bathroom, seen from behind.`,
 detail:'The tiled wall has a capped waste outlet and a chrome water stop valve. The cistern waits in open plain cardboard and a spirit level lies on the floor.',
 light:'Daylight from a frosted window.',cam:'28mm lens, f/4, standing height.',no:['person using toilet','US-style tank lever'],
 alt:'Plumber positioning a new toilet in a tiled bathroom',check:'Pan lines up with the waste outlet. No side flush lever.'},{
 scene:'Hands connect a braided stainless steel water hose to the inlet of a white dual-flush toilet cistern.',
 detail:'The other end is fitted to a small chrome stop valve on the wall. The tiles are clean but ordinary and a fresh bead of white silicone is visible at the base.',
 light:'Soft bathroom daylight.',cam:'50mm lens, f/4, low angle beside the toilet.',
 alt:'Water hose being connected to a new toilet cistern',badge:['Toilet installation','New toilets and replacements'],check:'Hose has two ends: stop valve and cistern.'});
S('hot-water-installation','Hot Water Installation',{
 scene:'Two plumbers in plain royal-blue work polos with no logos move a new hot water cylinder on a hand trolley along the side of a brick house, seen from behind.',
 detail:'The new cylinder is off-white with a strap around it. A prepared concrete slab and capped copper pipes are ready on the wall ahead.',
 light:'Mid-morning sun with soft shade from the eaves.',cam:'28mm lens, f/5.6, eye level.',no:['energy label with text'],
 alt:'Plumbers delivering a new hot water system to a home',check:'Tank is roughly shoulder height. The trolley carries the weight.'},{
 scene:'A newly installed heat pump hot water system stands on a concrete slab beside a pale weatherboard house, with a gloved hand opening the cold water valve.',
 detail:'The tall off-white tank has a fan unit with a round grille on top. Neat insulated copper pipes and a brass tempering valve are fixed to the wall.',
 light:'Clear afternoon light in open shade.',cam:'35mm lens, f/5.6, chest height.',no:['air conditioner on a wall bracket','energy label with text'],
 alt:'New heat pump hot water system connected beside a house',badge:['Hot water installation','Electric, gas and heat pump systems'],check:'Hot and cold pipes both reach the tank. Fan unit is a single piece.'});
S('burst-pipe-repairs','Burst Pipe Repairs',{
 scene:'Gloved hands hold a split copper water pipe in a muddy hole in a front lawn while water wells up from the lengthwise crack.',
 detail:'Brown water has pooled in the hole. A small shovel and cut turf lie beside it.',
 light:'Overcast daylight.',cam:'35mm lens, f/5.6, looking down from kneeling height.',no:['geyser','explosion of water','frozen droplets'],
 alt:'Split water pipe found in a front lawn',check:'Split runs along the pipe. Water flows low, without a jet.'},{
 scene:'A finished repair on a buried water pipe: a new bright copper section joined to older dull brown copper with two couplings, in a clean, drained trench.',
 detail:'A pipe cutter and the damaged offcut with its split lie on a cloth at the trench edge. A hand rests near the pipe, checking the joint is dry.',
 light:'Soft daylight with no harsh shadow.',cam:'50mm lens, f/5.6, crouching height.',
 alt:'New copper section joined into a repaired burst pipe',badge:['Burst pipe repair','Damaged sections replaced'],check:'Old, new and old pipe form one straight line.'});
S('stormwater-roof-plumbing','Stormwater and Roof Plumbing',{
 scene:`A plumber in ${UNI} and work gloves stands on a secured ladder at the eaves of a single-storey house, seen from behind, fixing a bracket on a new steel gutter.`,
 detail:'The corrugated steel roof is mid-grey and the gutter drops into a round downpipe on a brick wall. A few leaves remain on the roof edge.',
 light:'Bright cloud after rain, damp surfaces.',cam:'35mm lens, f/5.6, from the ground looking slightly up.',no:['standing on the roof edge','plumber leaning far off the ladder','snow'],
 alt:'Plumber fixing a gutter bracket on a steel roof',check:'Ladder feet are on level ground. Gutter connects to the downpipe.'},{
 scene:'Rainwater runs from a round steel downpipe into a grated stormwater pit set in a concrete path beside a brick house.',
 detail:'Leaves are gathered at one side of the metal grate and the path is wet. A gloved hand clears the leaves away.',
 light:'Grey daylight in light rain.',cam:'50mm lens, f/4, low angle.',no:['flood','frozen droplets','splash crown'],
 alt:'Leaves being cleared from a stormwater pit grate',badge:['Stormwater and roof drainage','Gutters, downpipes and drains'],check:'Water flows from the downpipe into the pit.'});
S('gas-appliance-installation','Gas Appliance Installation',{
 scene:`A gas fitter in ${UNI} lowers a new black glass four-burner gas cooktop into the cut-out of a stone benchtop, seen from the side with the face turned down.`,
 detail:'The cupboard door below is open and shows a copper gas pipe with a lever valve. The cast-iron pot supports are stacked on a towel.',
 light:'Kitchen window light from the right.',cam:'35mm lens, f/4, bench height.',no:['lit burners','flame','pots on the cooktop'],
 alt:'Gas fitter installing a new cooktop in a kitchen bench',check:'Cooktop matches the cut-out. Four burners, evenly spaced.'},{
 scene:'A newly installed gas space heater in an ordinary living room, with a hand tightening the wall gas connection beside it.',
 detail:'The heater is a simple white upright unit against a painted wall. The bayonet-style wall fitting is brass and the timber floor has a rug at the edge.',
 light:'Soft winter daylight from a side window.',cam:'35mm lens, f/4, low angle.',no:['open flames outside the heater','smoke','fireplace with logs'],
 alt:'Gas heater being connected in a living room',badge:['Gas appliance installation','Cooktops, heaters and more'],check:'One hose from the wall fitting to the heater.'});

const L=(slug,town,first,wide)=>{add(slug+'-01-first',town+' location','first',first);add(slug+'-02-wide',town+' location','wide',wide)};
L('albion-park','Albion Park',{
 scene:`A plumber in ${UNI} tightens a brass garden tap on the brick wall of a single-storey family home with one adjustable spanner, seen from behind. Both wrists are bare.`,
 detail:'A green lawn, a timber paling fence and low green hills are in the soft background.',
 light:'Clear morning light.',cam:'35mm lens, f/4, chest height.',alt:'Plumber replacing an outdoor tap at a brick home',check:'Hills are gentle and green. No recognisable landmark.'},{
 scene:'A single-storey brick-veneer home on a wide suburban block, with a plain white work ute in the driveway, seen from the side so no number plate or badge shows, and a plumber in '+UNI+' carrying a white PVC pipe on one shoulder towards the side gate, seen from behind at a distance.',
 detail:'The roof is concrete tile, the lawn is slightly patchy, and green farmland hills rise behind the houses.',
 light:'Soft early-morning sun.',cam:'28mm lens, f/8, eye level from the footpath.',no:['signwriting on the vehicle','American mailbox','two-storey mansion'],alt:'Plumber arriving at a suburban brick home near green hills',check:'Ute parked legally. Houses line up with the street.'});
L('shellharbour','Shellharbour',{
 scene:`A plumber in ${UNI} services an outdoor shower tap on the rendered side wall of a coastal home, seen from behind.`,
 detail:'There is light salt corrosion on the old chrome fitting, sandy paving underfoot and coastal shrubs along the fence.',
 light:'Bright coastal daylight with thin cloud.',cam:'35mm lens, f/5.6, chest height.',alt:'Plumber repairing an outdoor shower at a coastal home',check:'Shower pipe is fixed to the wall and connects to the tap.'},{
 scene:'A street of low modern coastal homes with pale rendered walls, a plain white work ute at the kerb, seen from the side so no number plate shows, and a plumber in '+UNI+' unrolling a red drain hose on the nature strip, seen from behind.',
 detail:'Coastal banksia shrubs and dry grass are along the kerb, with a thin strip of ocean far in the distance.',
 light:'Clear morning light with sea haze.',cam:'28mm lens, f/8, eye level.',no:['signwriting on the vehicle','palm-lined resort','lighthouse','surfers'],alt:'Plumber working on a coastal suburban street',check:'Ocean is only a distant strip. No recognisable landmark.'});
L('dapto','Dapto',{
 scene:`A plumber in ${UNI} kneels at the laundry trough of an older brick home, seen from the side with the face turned down, tightening the nut on a chrome washing machine tap with one simple adjustable spanner. The other hand rests on the trough.`,
 detail:'The trough is stainless steel, the tiles are plain white and the painted cupboard is slightly chipped.',
 light:'Daylight from a louvre window.',cam:'35mm lens, f/4, low angle.',alt:'Plumber replacing a laundry tap in an older home',check:'Hot and cold taps are a matching pair.'},{
 scene:`The front yard of a 1970s red-brick home where a plumber in ${UNI} works in a shallow, neat trench, seen from behind, laying a white PVC drain pipe.`,
 detail:'Turf is stacked on a tarp and safety barriers stand beside the trench. A line of forested escarpment is in the hazy background.',
 light:'Mid-morning light with soft cloud.',cam:'28mm lens, f/8, eye level.',no:['snow-capped mountains','deep unsupported trench'],alt:'Plumber laying drain pipe in front of a brick home',check:'Trench is shallow and straight. The escarpment is forested, not alpine.'});
L('wollongong','Wollongong',{
 scene:`A plumber in ${UNI} turns a single lever valve on a straight copper pipe in the service room of a small apartment building, seen from behind. Both wrists are bare.`,
 detail:'Two vertical copper pipes run from floor to ceiling, clipped to painted brickwork, each with one brass lever valve. There are no meters. The paint is scuffed and the concrete floor is swept.',
 light:'Fluorescent ceiling light with daylight from the doorway.',cam:'28mm lens, f/4, eye level.',no:['tangled pipes','readable meter numbers'],alt:'Plumber checking water valves in an apartment building',check:'Pipes run straight from floor to ceiling. One hand is on the lever.'},{
 scene:'An older weatherboard cottage beside a low brick apartment block on a sloping street, with a plain white work ute parked neatly at the kerb, seen from the side, and a plumber in '+UNI+' kneeling on the grass verge at an open water meter box, seen from behind. The head is bare.',
 detail:'There are overhead power lines and street trees. A steep forested escarpment rises behind the rooftops.',
 light:'Late-afternoon light, slightly warm.',cam:'35mm lens, f/8, eye level.',no:['signwriting on the vehicle','snow-capped mountains','skyscrapers','lighthouse'],alt:'Plumber at a water meter on a street below the escarpment',check:'The escarpment is forested. No recognisable landmark.'});

// Client photos to attach with each prompt. role = what the AI should take from it.
const ROLE={uniform:'shirt and shorts colour only','open-drain-red-hose':'drain opening and hose','drain-pit-camera-cable':'concrete pit and black camera cable','electric-hot-water-tank':'tank shape, copper pipes and slab','gas-hot-water-tank':'neat copper pipework on a brick wall','heat-pump-tank':'tank shape and copper pipe','relief-valve':'brass relief valve shape','brick-home-gutter':'local brick home, roof, gutter and downpipe','garden-trench':'soil, brick edging and trench','pvc-pipe-and-fittings':'white PVC pipe and fittings','dig-with-shovel':'dug soil beside a house','suburban-driveway':'local driveway, fence and trees','toilet':'toilet type and tiled bathroom','kitchen-cooker-gas-hose':'cooker, hose and ordinary kitchen','kitchen-sink':'stainless sink and tap','garden-tap-and-grate':'garden tap and round drain grate'};
const REF={'home-about':['kitchen-cooker-gas-hose'],'about-intro':['suburban-driveway','pvc-pipe-and-fittings'],'drain-cleaning-01-first':['open-drain-red-hose'],'blocked-sewer-pipe-01-first':['dig-with-shovel'],'blocked-sewer-pipe-02-what-we-do':['pvc-pipe-and-fittings'],'gas-pipe-service-01-first':['gas-hot-water-tank'],'tap-maintenance-02-what-we-do':['kitchen-sink'],'drain-camera-inspection-01-first':['open-drain-red-hose','drain-pit-camera-cable'],'drain-camera-inspection-02-what-we-do':['drain-pit-camera-cable'],'gas-leak-detection-01-first':['kitchen-cooker-gas-hose'],'hot-water-repairs-01-first':['electric-hot-water-tank','relief-valve'],'hot-water-repairs-02-what-we-do':['electric-hot-water-tank'],'toilet-installation-01-first':['toilet'],'toilet-installation-02-what-we-do':['toilet'],'hot-water-installation-01-first':['electric-hot-water-tank','brick-home-gutter'],'hot-water-installation-02-what-we-do':['heat-pump-tank'],'burst-pipe-repairs-01-first':['garden-trench'],'burst-pipe-repairs-02-what-we-do':['garden-trench'],'stormwater-roof-plumbing-01-first':['brick-home-gutter'],'stormwater-roof-plumbing-02-what-we-do':['garden-tap-and-grate','brick-home-gutter'],'albion-park-01-first':['garden-tap-and-grate','brick-home-gutter'],'albion-park-02-wide':['brick-home-gutter','suburban-driveway'],'dapto-02-wide':['brick-home-gutter','pvc-pipe-and-fittings']};
for(const a of A){const r=[...(/royal-blue/.test(a.prompt)?['uniform']:[]),...(REF[a.id]||[])];
 a.reference_images=r.map(k=>({file:`references/${k}.jpg`,use_for:ROLE[k]}));
 a.reference_instruction=r.length?`Attached: ${r.map((k,i)=>`image ${i+1} shows the ${ROLE[k]}`).join('; ')}. Use these only for those details. Make a new photo with the scene and framing described here. Ignore any logos, labels, text or people in the attached images.`:'';}
for(const k of Object.values(REF).flat())if(!ROLE[k])throw k;

const out={project:'Illawarra Plumbing & Drainer - website images',
 how_to_use:'Each entry in "assets" is one image. Paste its "prompt" into your generator. If the tool has a negative prompt box, paste "negative_prompt" there; otherwise add it after the prompt as "Avoid: ...". Generate 4 versions, check them against "check_before_use", crop to "size" and export at 2x if the source is large enough.',
 rules:['Do not add the business name or logo in the generator. It will misspell it.','Do not generate the owner, the team, awards or certificates. Use the real photos.','Do not use generated images in Recent Projects or Gallery. Those must show real jobs.','Reject any image with wrong hands, impossible pipe joins or invented lettering.'],
 brand:{navy:'#0A1E3C',navy_deep:'#06142B',blue:'#0C71C3',blue_light:'#2EA3F2'},
 keep_real:[{slot:'About Us - award section, large',size:'660x690',file:'crops/award-finalist-2022-660x690@2x.jpg',why:'Real 2022 finalist certificate'},{slot:'About Us - award section, small',size:'270x360',file:'crops/award-best-tradie-270x360@2x.jpg',why:'Real Best Tradie award photo'}],
 assets:A};
fs.writeFileSync(path.join(__dirname,'image-prompts.json'),JSON.stringify(out,null,2)+'\n');
const ids=new Set(A.map(a=>a.id));console.log(A.length,ids.size,Math.max(...A.map(a=>a.prompt.split(' ').length)),Math.max(...A.map(a=>a.alt_text.length)));
