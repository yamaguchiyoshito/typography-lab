// Techniques drawn anew under their own number: both sliders, the same picture for
// the same time, motion, PNG and GIF. The old numbers open from a link and nothing
// offers them. Techniques made of points keep their letters beside a jacket.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const docs='file://'+path.resolve(__dirname,'../../docs')+'/',{openLabSave}=require('../lib/lab-ui-helpers.cjs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1200,height:800},acceptDownloads:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(docs+'lab.html?tech=1541#play=0');await p.waitForFunction(()=>document.querySelector('#count').textContent==='1541 / 1555');
 const bad=await p.evaluate(()=>{playing=false;const out=[],shot=(i,a,b,at)=>{mode=i;dirty=true;t=at;values[i]=[a,b];render();const d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let h=7,ink=0;for(let j=0;j<d.length;j+=4){h=Math.imul(h^(d[j]<<16|d[j+1]<<8|d[j+2]),16777619);ink+=d[j]!==d[0]}return [h,ink]};
  for(let i=1537;i<1544;i++){const one=shot(i,20,25,1.6),seen=[one,shot(i,80,25,1.6),shot(i,20,80,1.6),shot(i,20,25,2.9)].map(v=>v[0]);if(new Set(seen).size<4||shot(i,20,25,1.6)[0]!==one[0]||one[1]<500)out.push([i+1,...seen,one[1]])}return out});
 assert.deepEqual(bad,[]);
 for(const i of [1537,1538,1539,1540,1541,1542,1543]){
  await p.evaluate(i=>{selectMode(i);playing=false;t=.8;values[i]=[50,50];render()},i);
  await openLabSave(p);const [png]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);assert(png.suggestedFilename().endsWith('.png'));
  await openLabSave(p);await p.locator('#gifSettings').evaluate(e=>e.open=true);await p.selectOption('#gifSeconds','2');await p.selectOption('#gifFps','12');await p.selectOption('#gifSize','360');
  const [gif]=await Promise.all([p.waitForEvent('download',{timeout:90000}),p.click('#saveGif')]);assert(gif.suggestedFilename().endsWith('.gif'));assert.deepEqual(await p.evaluate(()=>values[mode]),[50,50]);
 }
 for(const old of [144,633,635,1170]){await p.goto('about:blank');await p.goto(docs+'lab.html?tech='+old+'#play=0');await p.waitForFunction(v=>document.querySelector('#count').textContent===v+' / 1555',old);assert.equal(await p.evaluate(()=>shuffledTechniques(0).includes(mode)),false)}
 // Beside a jacket the page is not a whole number of points wide.
 const points=await p.evaluate(()=>{const keep=[W,H,canvas.width,canvas.height];W=531.37;H=402.81;dirty=true;rebuild();const wide=pts.length;W=531;H=402;rebuild();const whole=pts.length;[W,H]=keep;dirty=true;return [wide,whole]});
 assert(points[0]>100&&Math.abs(points[0]-points[1])<points[1]*.1,String(points));assert.deepEqual(errors,[]);console.log('Redrawn techniques valid',points);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
