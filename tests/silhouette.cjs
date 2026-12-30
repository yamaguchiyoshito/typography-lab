const {openLabPanel,openLabSave}=require('./lab-ui-helpers.cjs');
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
const p=await browser.newPage({viewport:{width:1080,height:760}}),errors=[];p.on('pageerror',e=>errors.push(e.message));const lab='file://'+path.resolve(__dirname,'../docs/lab.html');
await p.goto(lab+'?tech=1285#play=0&silhouette=work-03&silLayout=center&silInteraction=front');await p.waitForFunction(()=>currentSilhouette.id==='work-03');
const result=await p.evaluate(()=>{const hash=()=>{render();return canvas.toDataURL()};const active=hash();setSilhouette(silhouetteDefault);const inactive=hash();const variants=new Set();for(const id of silhouetteInteractionIds){setSilhouette({id:'work-03',interaction:id});variants.add(hash())}return {different:active!==inactive,count:variants.size,layouts:silhouetteLayoutIds.length,assets:silhouetteAssets.length,vector:silhouetteAssets.every(a=>a.path.includes('C')&&a.path.length>500&&a.path.endsWith('Z')&&a.author==='Typography Lab')}});
assert(result.different);assert.equal(result.count,20);assert.equal(result.layouts,9);assert.equal(result.assets,24);assert(result.vector);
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
assert.equal(composed.count,8);assert(composed.results.every(r=>r.valid&&r.inside),JSON.stringify(composed));assert(!composed.compatible.includes('body-contact'));assert(!composed.compatible.includes('pair'));assert.equal(composed.legacy,'pair');
await openLabPanel(p,'structure');await p.locator('#silPicker').evaluate(e=>e.open=true);await openLabPanel(p,'structure');await p.selectOption('#silMaterial','motion-02');await openLabPanel(p,'structure');await p.selectOption('#silLayout','body-motion');await openLabPanel(p,'structure');await p.selectOption('#silInteraction','outline');await p.waitForFunction(()=>location.hash.includes('silhouette=motion-02'));await p.reload();await p.waitForFunction(()=>currentSilhouette.id==='motion-02'&&currentSilhouette.layout==='body-motion'&&currentSilhouette.interaction==='outline');
await p.goto(lab+'?tech=1285#play=0&silhouette=work-03&silLayout=pair');await p.waitForFunction(()=>currentSilhouette.layout==='pair');assert.equal(await p.locator('#silLayout option[value=pair]').count(),1);
await p.goto(lab.replace('lab.html','catalog.html'));await p.click('[data-axis=silhouette]');assert.equal(await p.locator('.entry').count(),52);await p.waitForSelector('.entry img',{timeout:30000});assert((await p.locator('.entry').first().getAttribute('href')).includes('silhouette='));
await p.goto(lab.replace('lab.html','silhouettes.html'));await p.waitForSelector('.figure svg path');assert.equal(await p.locator('.figure').count(),24);await p.getByRole('button',{name:'運動',exact:true}).click();assert.equal(await p.locator('.figure').count(),5);await Promise.all([p.waitForURL('**/lab.html?**'),p.locator('.figure').first().click()]);await p.waitForFunction(()=>typeof currentSilhouette!=='undefined'&&currentSilhouette.id==='motion-02'&&currentSilhouette.layout==='editorial-person');
assert.deepEqual(errors,[]);console.log('Silhouette: 8 coordinated compositions, interior mask no leakage, compatibility, 20 interactions, legacy URL, catalog and gallery passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
