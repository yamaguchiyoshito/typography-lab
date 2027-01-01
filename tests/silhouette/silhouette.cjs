const {openLabPanel,openLabSave}=require('../lib/lab-ui-helpers.cjs');
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
const p=await browser.newPage({viewport:{width:1080,height:760}}),errors=[];p.on('pageerror',e=>errors.push(e.message));const lab='file://'+path.resolve(__dirname,'../../docs/lab.html');
await p.goto(lab+'?tech=1285#play=0&silhouette=work-03&silLayout=center&silInteraction=front');await p.waitForFunction(()=>currentSilhouette.id==='work-03');
const result=await p.evaluate(()=>{const hash=()=>{render();return canvas.toDataURL()};const active=hash();setSilhouette(silhouetteDefault);const inactive=hash();const variants=new Set();for(const id of silhouetteInteractionIds){setSilhouette({id:'work-03',interaction:id});variants.add(hash())}return {different:active!==inactive,count:variants.size,layouts:silhouetteLayoutIds.length,assets:silhouetteAssets.length,active:silhouetteActiveAssets.map(a=>a.id),vector:silhouetteAssets.every(a=>a.path.includes('C')&&a.path.length>500&&a.path.endsWith('Z')&&a.author==='Typography Lab')}});
assert(result.different);assert.equal(result.count,20);assert.equal(result.layouts,8);
const expected=[['work-17','gaze'],['work-05','human-scale'],['work-11','body-contact'],['work-14','body-motion'],['motion-08','body-void'],['work-12','body-title'],['work-12','body-flow']];
assert.deepEqual(result.active,[...new Set(expected.map(r=>r[0]))]);
assert.deepEqual(await p.evaluate(()=>silhouetteLayouts.map(r=>[r[4],r[0]])),expected);
assert.equal(result.assets,24);assert(result.vector);
const composed=await p.evaluate(()=>{
 const results=[];const images=new Set();
 for(const [id,name,g,desc,sample] of silhouetteLayouts){
  setSilhouette({id:sample,layout:id,interaction:'front',opacity:100});render();const plan=currentSilhouetteComposition();
  images.add(canvas.toDataURL());const valid=currentSilhouette.layout===id&&plan&&plan.positions.length===1&&plan.figure.w>0;
  let pixels=0,leak=0;
  if(plan.special){const m=silMask.getContext('2d').getImageData(0,0,silMask.width,silMask.height).data,o=silOverlay.getContext('2d').getImageData(0,0,silOverlay.width,silOverlay.height).data;for(let i=3;i<o.length;i+=4){if(o[i]>5)pixels++;if(o[i]>5&&m[i]===0)leak++}}
  results.push({id,valid,inside:plan.special?pixels>0&&leak===0:true});
 }return {results,count:images.size,compatible:silhouetteOptionsFor('work-03'),legacy:silhouetteState({id:'work-03',layout:'pair'}).layout};
});
assert.equal(composed.count,7);assert(composed.results.every(r=>r.valid&&r.inside),JSON.stringify(composed));assert(!composed.compatible.includes('body-contact'));assert(!composed.compatible.includes('pair'));assert.equal(composed.legacy,'pair');
await p.evaluate(()=>setSilhouette({id:'work-03',layout:'center'}));
await openLabPanel(p,'structure');
await p.locator('#silPicker').evaluate(e=>e.open=true);
assert.equal(await p.locator('#silMaterial option:enabled').count(),7);
assert.equal(await p.locator('#silMaterial option:disabled').count(),1);
await p.selectOption('#silMaterial','work-14');
assert.equal(await p.inputValue('#silLayout'),'body-motion');
assert.equal(await p.locator('#silMaterial option:disabled').count(),0);
await p.selectOption('#silInteraction','outline');
await p.waitForFunction(()=>location.hash.includes('silhouette=work-14'));
await p.reload();
await p.waitForFunction(()=>currentSilhouette.id==='work-14'&&currentSilhouette.layout==='body-motion'&&currentSilhouette.interaction==='outline');
await openLabPanel(p,'structure');
await p.locator('#silPicker').evaluate(e=>e.open=true);
await p.selectOption('#silMaterial','work-12');
assert.equal(await p.inputValue('#silLayout'),'body-title');
await p.selectOption('#silLayout','body-flow');
assert(await p.isDisabled('#silInteraction'));
assert.equal(await p.evaluate(()=>currentSilhouette.layout),'body-flow');
await p.selectOption('#silMaterial','none');
await p.selectOption('#silLayout','body-contact');
assert.equal(await p.inputValue('#silMaterial'),'work-11');
for(const [material,layout] of [['work-03','pair'],['human-21','editorial-person'],['work-15','body-flow'],['work-04','gaze']]){
 await p.goto(lab+'?tech=1285&case='+material+'#play=0&silhouette='+material+'&silLayout='+layout);
 await p.waitForFunction(([id,l])=>currentSilhouette.id===id&&currentSilhouette.layout===l,[material,layout]);
 assert.equal(await p.locator('#silLayout option:disabled').count(),1);
 assert.equal(await p.locator('#silMaterial option:disabled').count(),1);
 if(layout!=='pair')assert(await p.evaluate(()=>!!currentSilhouetteComposition()));
}
const checkPairs=items=>{for(const [id,layout] of items)assert(expected.some(r=>r[0]===id&&r[1]===layout),id+' '+layout)};
checkPairs(await p.evaluate(()=>{
 fullShuffle=true;shuffleTargets=new Set(['silhouette']);resetFullShuffle();
 return Array.from({length:18},()=>{stepFullTechnique(1);return [currentSilhouette.id,currentSilhouette.layout]})
}));
await p.goto(lab.replace('lab.html','catalog.html')+'#axis=silhouette');
await p.waitForSelector('.entry img',{timeout:30000});
assert.equal(await p.locator('.entry').count(),33);
const pairs=links=>links.map(link=>{const q=new URLSearchParams(new URL(link).hash.slice(1));return [q.get('silhouette'),q.get('silLayout')]});
const hrefs=selector=>p.locator(selector).evaluateAll(xs=>xs.map(x=>x.href));
assert.deepEqual(pairs(await hrefs('[data-id^="silLayout-"]')),expected);
assert.equal(await p.locator('[data-id^="silhouette-"]').count(),6);
checkPairs(pairs(await hrefs('[data-id^="silhouette-"]')));
await p.selectOption('#category','人物構図');
assert.equal(await p.locator('.entry').count(),7);
await p.goto(lab.replace('lab.html','silhouettes.html'));
await p.waitForSelector('.figure svg path');
assert.equal(await p.locator('.figure').count(),6);
assert.deepEqual(pairs(await hrefs('#grid a')),expected);
await Promise.all([p.waitForURL('**/lab.html?**'),p.locator('.figure').first().click()]);
await p.waitForFunction(()=>currentSilhouette.id==='work-17'&&currentSilhouette.layout==='gaze');
await p.goto(lab.replace('lab.html','explore.html'));
await p.waitForSelector('#silMaterial option[value=body-flow]',{state:'attached'});
assert.equal(await p.locator('#silMaterial option').count(),8);
await p.selectOption('#silMaterial','body-flow');
await p.waitForFunction(()=>location.hash.includes('silhouette=work-12')&&location.hash.includes('silLayout=body-flow'));
await p.reload();await p.waitForFunction(()=>document.querySelector('#silMaterial').value==='body-flow');
await p.goto(lab.replace('lab.html','theater.html')+'?tech=1285#play=0&motion=0&axes=silhouette,silLayout');
await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
checkPairs(await p.evaluate(()=>{
 const s={...current.state};
 return Array.from({length:42},(_,i)=>{randomize(s,i%2?'silhouette':'silLayout');return [s.silhouette,s.silLayout]})
}));
assert.deepEqual(errors,[]);console.log('Silhouette: 6 assets and 7 coordinated compositions, interior mask no leakage, compatibility, 20 interactions, legacy URL, catalog and gallery passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
