const {openLabPanel,openLabSave}=require('../lib/lab-ui-helpers.cjs');
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1200,height:780},acceptDownloads:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const lab='file://'+path.resolve(__dirname,'../../docs/lab.html'),theater=lab.replace('lab.html','theater.html');
 await p.goto(lab+'?tech=1285#play=0&text=認識のかたち');await p.waitForFunction(()=>typeof labArtControl!=='undefined'&&labArtControl!==null);
 const registryProof=await p.evaluate(()=>{
   const reg=labArtRegistry(),bad=[],samples=[],all=[];
   const layout=new Set(reg.layouts.map(r=>r[0])),typ=new Set(reg.typography.map(r=>r[0])),bgIds=new Set(reg.backgrounds.map(r=>r.id));
   const initial=labArtState(shuffleSnapshot());
   for(const profile of ArtDirection.profiles){
     if(profile.effects.some(n=>!reg.effects[n-1]))bad.push(profile.id+':effects');
     if(profile.layouts.some(n=>!layout.has(n)))bad.push(profile.id+':layout:'+profile.layouts.filter(n=>!layout.has(n)));
     if(profile.typography.some(n=>!typ.has(n)))bad.push(profile.id+':typography');
     if(profile.backgrounds.some(n=>!bgIds.has(n)))bad.push(profile.id+':background');
     for(let k=0;k<12;k++){const s=ArtDirection.generate(initial,reg,profile.id);
       if(s.artDirection!==profile.id||!profile.effects.includes(s.tech)||!profile.layouts.includes(s.layout)||!profile.typography.includes(s.typography)||!profile.backgrounds.includes(s.background)||ArtDirection.contrast(s.ink,s.bg)<3||!Number.isFinite(s.bgStrength)||s.bgStrength>profile.maxBg||!['400','700','900'].includes(s.weight))bad.push(profile.id+':constraint');
       all.push(JSON.stringify(s));}
     samples.push(profile.id);
   }
   const active=ArtDirection.activeProfiles;
   for(const p of active){if(!p.rule||['intent','composition','type','color','surface','avoid'].some(k=>!p.rule[k]))bad.push(p.id+':rules');for(let i=0;i<20;i++){const s=ArtDirection.generate(initial,reg,p.id);if(!p.rule.recipes.some(r=>r[0]===s.tech&&r[1]===s.layout&&r[2]===s.typography&&r[3]===s.background))bad.push(p.id+':recipe')}}
   for(let i=0;i<100;i++){const s=ArtDirection.generate(initial,reg,'random');if(!active.some(p=>p.id===s.artDirection))bad.push('archived random')}
   return {count:samples.length,active:active.length,groups:ArtDirection.groups.length,bad,unique:new Set(all).size};
 });
 console.log(registryProof);assert.equal(registryProof.count,85);assert.equal(registryProof.active,70);assert.equal(registryProof.groups,6);assert.deepEqual(registryProof.bad,[]);assert(registryProof.unique>300);
 await openLabPanel(p,'direction');await p.locator('#labArtDirection [data-art-mode=fixed]').click();await p.waitForFunction(()=>labArtCurrent==='pop-art');
 const initial=await p.evaluate(()=>shuffleSnapshot());await p.click('#labVariation');const next=await p.evaluate(()=>shuffleSnapshot());assert.notDeepEqual(initial,next);assert.equal(next.artDirection,'pop-art');
 const shared=await p.evaluate(()=>makeShareUrl());await p.goto(shared);await p.waitForFunction(()=>labArtCurrent==='pop-art');assert.deepEqual(await p.evaluate(()=>shuffleSnapshot()),next);
 const shuffleProof=await p.evaluate(()=>{fullShuffle=true;shuffleTargets=new Set(['effect','palette','params']);resetFullShuffle();const before=shuffleSnapshot();stepFullTechnique(1);const after=shuffleSnapshot();stepFullTechnique(-1);const back=shuffleSnapshot();fullShuffle=false;return {before,after,back,allowed:ArtDirection.byId.get('pop-art').effects.includes(after.mode+1)}});assert(shuffleProof.allowed);assert.equal(shuffleProof.after.font,shuffleProof.before.font);assert.equal(shuffleProof.after.layout,shuffleProof.before.layout);assert.deepEqual(shuffleProof.before,shuffleProof.back);
 // Verify every profile produces real, visibly different images. Use fixed seed stream.
 const renderProof=await p.evaluate(()=>{const reg=labArtRegistry(),base=labArtState(shuffleSnapshot()),images=[];for(const profile of ArtDirection.profiles){const s=ArtDirection.generate(base,reg,profile.id,{random:()=>.41});setArrangement(s.typography,s.layout);setBackground(backgroundState({id:s.background,strength:s.bgStrength,scale:s.bgScale,motion:s.bgMotion}));applyPalette(s.ink,s.bg);$('font').value=s.font;$('weight').value=s.weight;$('size').value=s.size;values[s.tech-1]=[s.a,s.b];selectMode(s.tech-1);t=.8;seed=s.seed;render();images.push(canvas.toDataURL('image/webp',.65))}return {count:images.length,unique:new Set(images).size}});
 console.log(renderProof);assert.equal(renderProof.unique,85);
 await p.goto(theater+'?tech=1285#play=0&motion=0&duration=2&axes=tech,font,typography,layout,palette,background,params');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.evaluate(()=>artMode),'free');assert.equal(await p.locator('#theaterArtDirection select option').count(),70);await p.click('#settings');await p.click('[data-general-tab=design]');await p.locator('#theaterArtDirection [data-art-mode=fixed]').click();await p.waitForFunction(()=>current.state.artDirection==='pop-art'&&!artDirectionUpdating);
 const a=await p.evaluate(()=>current.state);await p.locator('#theaterArtDirection [data-art-generate]').click();await p.waitForFunction(seed=>current.state.seed!==seed&&!artDirectionUpdating,a.seed);
 await p.click('#close');await p.click('#next');await p.waitForFunction(()=>history.length>=2);assert.equal(await p.evaluate(()=>current.state.artDirection),'pop-art');
 const url=await p.evaluate(()=>theaterUrl());const snapshot=await p.evaluate(()=>current.state);await p.goto(url);await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);assert.deepEqual(await p.evaluate(()=>current.state),snapshot);
 await p.click('#settings');await p.click('[data-general-tab=design]');await p.locator('#theaterArtDirection [data-art-mode=random]').click();await p.waitForFunction(()=>artMode==='random'&&!artDirectionUpdating);const first=await p.evaluate(()=>current.state.artDirection);await p.click('#close');await p.click('#next');await p.waitForFunction(id=>current.state.artDirection!==id,first);
 await p.click('#settings');await p.click('[data-general-tab=design]');await p.locator('#theaterArtDirection [data-art-mode=free]').click();await p.waitForFunction(()=>artMode==='free'&&!artDirectionUpdating);assert.equal(await p.evaluate(()=>current.state.artDirection),undefined);
 // Every new direction also works in the Theater's separate rendering frame.
 const folios=await p.evaluate(()=>ArtDirection.activeProfiles.filter(v=>v.collection==='folios').map(v=>[v.id,v.effects]));
 assert.equal(folios.length,12);
 const readings=await p.evaluate(()=>ArtDirection.activeProfiles.filter(v=>v.collection==='readings').map(v=>[v.id,v.effects]));
 assert.equal(readings.length,12);
 const emerging=await p.evaluate(()=>ArtDirection.activeProfiles.filter(v=>v.collection==='emerging').map(v=>[v.id,v.effects]));
 assert.equal(emerging.length,12);
 const conditions=await p.evaluate(()=>ArtDirection.activeProfiles.filter(v=>v.collection==='conditions').map(v=>[v.id,v.effects]));
 assert.equal(conditions.length,12);
 await p.locator('#theaterArtDirection [data-art-mode=fixed]').click();
 await p.waitForFunction(()=>!artDirectionUpdating&&artMode!=='free');
 for(const [id,effects] of [...folios,...readings,...emerging,...conditions]){
  await p.selectOption('#theaterArtDirection select',id);
  await p.waitForFunction(id=>current.state.artDirection===id&&!artDirectionUpdating,id);
  assert(effects.includes(await p.evaluate(()=>current.state.tech)));
 }
 await p.goto(theater+'?tech=1416#play=0&artMode=fluxus&artDirection=fluxus&text=Listen+to+the+room');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.evaluate(()=>current.state.tech),1416);
 assert.equal(await p.evaluate(()=>current.state.artDirection),'fluxus');
 await p.goto(theater+'?tech=1452#play=0&artMode=rebus&artDirection=rebus&text=認識のかたち');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.evaluate(()=>current.state.tech),1452);
 assert.equal(await p.evaluate(()=>current.state.artDirection),'rebus');
 await p.goto(theater+'?tech=1488#play=0&artMode=lenticular&artDirection=lenticular&text=認識のかたち');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.evaluate(()=>current.state.tech),1488);
 assert.equal(await p.evaluate(()=>current.state.artDirection),'lenticular');
 await p.goto(theater+'?tech=1524#play=0&artMode=rephrase&artDirection=rephrase&text=ぜったい&subtitle=ぜったい→たぶん');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current?.state?.artDirection==='rephrase');
 assert.equal(await p.evaluate(()=>current.state.tech),1524);
 await p.setViewportSize({width:390,height:844});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);console.log('Art Direction: profile constraints, 85 distinct renders, Lab restore, Theater fixed/random/free, history, URL, mobile passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
