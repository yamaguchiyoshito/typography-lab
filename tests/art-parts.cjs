// Spot colours survive a change of ink or ground, and a page composition never
// takes a layout that would cut it apart.
const {openLabPanel}=require('./lab-ui-helpers.cjs');
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const LAST=['#f7eed9','#17396b','#ea5537,#f2bd35'],FIRST=['#1c2021','#f3e8cb','#d43c25,#254683'];
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1200,height:780}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const lab='file://'+path.resolve(__dirname,'../docs/lab.html'),theater=lab.replace('lab.html','theater.html');
 const bauhaus='?tech=1320#'+new URLSearchParams({artMode:'bauhaus',artDirection:'bauhaus',text:'認識のかたち',ink:LAST[0],bg:LAST[1],play:'0',time:'.8'});
 const openLab=async url=>{await p.goto('about:blank');await p.goto(url);await p.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady)};
 const used=()=>p.evaluate(()=>{const d=artPainterData('bauhaus',0,.5,.5);return [d.ink,d.bg,d.accent+','+d.accent2]});
 const pixels=()=>p.evaluate(()=>{render();return canvas.toDataURL()});
 const recolour=(id,value)=>p.evaluate(([id,value])=>{const el=$(id);el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));return makeShareUrl()},[id,value]);

 await openLab(lab+bauhaus);
 assert.deepEqual(await used(),LAST);
 assert(!(await p.evaluate(()=>makeShareUrl())).includes('spots='),'a set of the look needs no extra parameter');
 // A hand-picked ground keeps the accents, in the URL and after reopening it.
 const edited=await recolour('bg','#123456');
 assert.deepEqual(await used(),[LAST[0],'#123456',LAST[2]]);
 assert.equal(new URLSearchParams(new URL(edited).hash.slice(1)).get('spots'),LAST[2]);
 const before=await pixels();await openLab(edited);
 assert.deepEqual(await used(),[LAST[0],'#123456',LAST[2]]);assert.equal(await pixels(),before);
 await recolour('ink','#ffffff');await p.evaluate(()=>$('paletteSwap').onclick());
 assert.deepEqual(await used(),['#123456','#ffffff',LAST[2]]);
 // Another composition of the same look keeps them, one of its own sets replaces all four.
 await p.evaluate(()=>selectMode(1320));assert.equal((await used())[2],LAST[2]);
 await p.evaluate(([a,b])=>applyPalette(a,b),FIRST);
 assert.deepEqual(await used(),FIRST);assert.equal(await p.evaluate(()=>artSpots),'');
 // A look never inherits the accents of another one.
 await recolour('bg','#123456');await p.evaluate(()=>applyPalette('#f7eed9','#17396b'));await recolour('bg','#123456');
 assert.equal(await p.evaluate(()=>artSpots),LAST[2]);await p.evaluate(()=>selectMode(1425));assert.equal(await p.evaluate(()=>artSpots),'');
 await openLab(lab+'?tech=1285#play=0&spots='+encodeURIComponent(LAST[2]));assert.equal(await p.evaluate(()=>artSpots),'');
 await openLab(lab+bauhaus+'&spots=broken');assert.deepEqual(await used(),LAST);
 // The browsing history replays them.
 await openLab(edited);
 const visits=await p.evaluate(()=>{fullShuffle=true;shuffleTargets=new Set(['palette']);resetFullShuffle();const a=artSpots;stepFullTechnique(1);const b=artSpots;stepFullTechnique(-1);fullShuffle=false;return [a,b,artSpots,bg()]});
 assert.deepEqual(visits,[LAST[2],'',LAST[2],'#123456']);

 // A page composition under a direction keeps its own arrangement.
 await openLab(lab+bauhaus);
 const locked=await p.evaluate(()=>{setArrangement('tight','grid');fullShuffle=true;shuffleTargets=new Set(['effect']);resetFullShuffle();stepFullTechnique(1);fullShuffle=false;return [typographyMode,layoutMode,artStudyNative()]});
 assert.deepEqual(locked,['original','original',true]);
 await openLabPanel(p,'structure');
 assert(await p.locator('#labStructureNote').isVisible());
 assert(await p.locator('#labLayoutChoices [data-value=original]').isEnabled());
 assert.equal(await p.locator('#labLayoutChoices .lab-choice:enabled:not([data-value=original]):not([data-value=format-auto]):not([data-value^=meta-])').count(),0);
 assert.deepEqual(await p.evaluate(()=>{const el=$('layoutPreset');el.value='grid';el.onchange();return [el.value,layoutMode]}),['original','original']);
 for(let i=0;i<4;i++)assert(await p.evaluate(()=>{nextArrangement('layoutPreset');nextArrangement('typographyPreset');return ArtDirection.accepts(mode+1,'layout',layoutMode)&&ArtDirection.accepts(mode+1,'typography',typographyMode)}));
 // Free mode leaves the combination open, and a saved link opens as it was saved.
 await openLab(lab+'?tech=1320#play=0');await openLabPanel(p,'structure');
 assert(await p.locator('#labStructureNote').isHidden());
 await p.selectOption('#layoutPreset','grid');assert.equal(await p.evaluate(()=>layoutMode),'grid');
 await openLab(lab+bauhaus+'&layout=grid');assert.equal(await p.evaluate(()=>layoutMode),'grid');
 // With a composition that accepts the locked layout, that one is chosen.
 // Otherwise every composition but the current one stays available.
 const mixed=await p.evaluate(()=>{
  const bauhaus=ArtDirection.byId.get('bauhaus'),open={...artCompositions.get('bauhaus-1'),id:'open',tech:45,params:[[45,72],[55,68]]};
  const profile={...bauhaus,compositions:[...bauhaus.compositions,open],effects:[...bauhaus.effects,45]},set={activeProfiles:[profile],byId:new Map([['bauhaus',profile]])};
  const base={...labArtState(shuffleSnapshot()),artDirection:'bauhaus'},reg=labArtRegistry(),axes=['tech','params'],seen={grid:new Set(),original:new Set()};let ranges=true;
  for(const layout of ['grid','original'])for(let i=0;i<60;i++){const s=ArtSelection.generate(set,{...base,layout},reg,'bauhaus',{axes});seen[layout].add(s.tech+'/'+s.layout);if(s.tech===45)ranges&&=s.a>=45&&s.a<=72&&s.b>=55&&s.b<=68}
  return {grid:[...seen.grid],original:[...seen.original].sort(),ranges};
 });
 assert.deepEqual(mixed,{grid:['45/grid'],original:['1321/original','1322/original','45/original'],ranges:true});

 // Theater carries the same value through its links, morph and jacket colours.
 const openTheater=async url=>{await p.goto('about:blank');await p.goto(url);await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null)};
 await openTheater(edited.replace('lab.html','theater.html'));
 const shared=await p.evaluate(()=>({spots:current.state.spots,theater:new URL(theaterUrl()).hash,lab:new URL(labUrl(current.state)).hash}));
 assert.equal(shared.spots,LAST[2]);for(const hash of [shared.theater,shared.lab])assert.equal(new URLSearchParams(hash.slice(1)).get('spots'),LAST[2]);
 const near=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=current.bitmap.width;c.height=current.bitmap.height;const x=c.getContext('2d');x.drawImage(current.bitmap,0,0);const d=x.getImageData(0,0,c.width,c.height).data;let kept=0,other=0;const like=(i,r,g,b)=>Math.abs(d[i]-r)+Math.abs(d[i+1]-g)+Math.abs(d[i+2]-b)<9;for(let i=0;i<d.length;i+=4){if(like(i,0xea,0x55,0x37))kept++;if(like(i,0xd4,0x3c,0x25))other++}return [kept,other]});
 assert(near[0]>1000&&near[1]===0,'the separate renderer draws the kept accent: '+near);
 await openTheater(theater+bauhaus+'&motion=0');
 assert(!('spots' in await p.evaluate(()=>current.state)));
 const flow=await p.evaluate(async([ink,bg])=>{
  const real=requestRender,sent=[];requestRender=s=>{sent.push(s);return Promise.resolve({close(){}})};
  settings.transition='morph';settings.transitionTime=.5;
  await morphBetween(current.state,{...current.state,ink,bg});requestRender=real;
  settings.mode='theme';settings.axes=new Set(['palette','layout']);anchor={...current.state,spots:'#111111,#222222',bg:'#123456'};sequence=3;
  const home=generateRaw(current.state);
  settings.mode='random';settings.axes=new Set(['params']);
  const plain=generateRaw({...current.state,layout:'grid',spots:'#111111,#222222'});
  return {morph:sent.map(s=>s.spots),home:home.spots,plain:[plain.layout,plain.spots],jacket:ArtDirection.recolour(current.state,'#eeeeee','#332211').spots};
 },FIRST);
 assert.equal(flow.morph.length,3);assert.equal(flow.morph[1],'#df492e,#8c825c','halfway between both sets');assert.equal(new Set(flow.morph).size,3);
 assert.equal(flow.home,'#111111,#222222');assert.deepEqual(flow.plain,['original','#111111,#222222']);assert.equal(flow.jacket,LAST[2]);
 assert.deepEqual(errors,[]);console.log('Art Direction parts: kept accents in Lab, links, history and Theater; page compositions keep their arrangement; locked layout selects an accepting composition');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
