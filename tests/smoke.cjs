const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const p=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true});let errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../docs/index.html'));await p.waitForTimeout(100);
 const result=await p.evaluate(()=>{playing=false;let empty=[];for(let i=0;i<modes.length;i++){selectMode(i);t=.25;render();let d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let n=0;for(let j=0;j<d.length;j+=16)if(d[j]!==d[0]||d[j+1]!==d[1]||d[j+2]!==d[2]){n++;break}if(!n)empty.push(i)}return {count:modes.length,empty}});
 console.log('render',result);assert(result.count>=720);assert.deepEqual(result.empty,[]);
 const newParams=await p.evaluate(()=>{const failed=[];for(let i=660;i<720;i++){selectMode(i);t=1.6;values[i]=[15,20];render();let a=canvas.toDataURL();values[i]=[80,20];render();let b=canvas.toDataURL();values[i]=[80,75];render();let c=canvas.toDataURL();if(a===b||b===c)failed.push(i+1)}return failed});assert.deepEqual(newParams,[]);
 for(let [id,name] of [[0,'dynamic'],[480,'static'],[677,'network-dynamic'],[670,'network-static'],[718,'statistics-dynamic'],[707,'statistics-static']]){
   await p.evaluate(id=>{selectMode(id);playing=false;t=0;values[id]=[50,50];render()},id);
   await p.locator('#gifSettings').evaluate(e=>e.open=true);await p.selectOption('#gifSeconds','2');await p.selectOption('#gifFps','12');await p.selectOption('#gifSize','360');
   const [d]=await Promise.all([p.waitForEvent('download',{timeout:90000}),p.click('#saveGif')]);await d.saveAs('/tmp/typography-'+name+'.gif');console.log(name,d.suggestedFilename(),await p.locator('#gifProgress').innerText());
   assert.deepEqual(await p.evaluate(()=>values[mode]),[50,50]);
 }
 const [png]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);assert(png.suggestedFilename().endsWith('.png'));
 await p.setViewportSize({width:390,height:844});await p.waitForTimeout(100);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 console.log('errors',errors);assert.deepEqual(errors,[]);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
