const {openLabPanel,openLabSave}=require('../lib/lab-ui-helpers.cjs');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 // Every technique is drawn on a small screen: without a graphics card the time goes
 // by the pixel. Saving and the controls are tried on a large one.
 const page=await browser.newPage({viewport:{width:500,height:500},acceptDownloads:true});
 let errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.text().startsWith('Typography WebGL2:'))errors.push(m.text())});
 await page.goto('file://'+path.resolve(__dirname,'../../docs/lab.html')+'?tech=1001');await page.waitForFunction(()=>document.getElementById('count').textContent==='1001 / 1536');
 const result=await page.evaluate(()=>{playing=false;const failed=[],unique=new Set();for(let i=1000;i<1096;i++){mode=i;dirty=true;values[i]=[25,35];t=.8;render();const x=canvas.toDataURL(),d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let visible=false;for(let j=4;j<d.length;j+=20){if(d[j]!==d[0]||d[j+1]!==d[1]||d[j+2]!==d[2]){visible=true;break}}values[i]=[72,35];render();let y=canvas.toDataURL();values[i]=[72,77];render();const z=canvas.toDataURL();t=1.7;render();t=.8;render();if(z!==canvas.toDataURL())failed.push([i+1,'time replay']);if(!visible||x===y||y===z)failed.push([i+1,'visible/A/B',visible,x!==y,y!==z]);unique.add(x)}return {failed,unique:unique.size,count:modes.length}});
 console.log('GPU render and parameter checks',result);assert.equal(result.count,1536);assert.equal(result.unique,96);assert.deepEqual(result.failed,[]);
 await page.setViewportSize({width:1050,height:740});await page.waitForFunction(()=>canvas.width>900);
 for(const i of [1000,1010,1018,1023,1024,1032,1040,1055,1056,1066,1080,1095]){await page.evaluate(i=>{selectMode(i);playing=false;t=.8;values[i]=[50,50];render()},i);await openLabSave(page);const [png]=await Promise.all([page.waitForEvent('download'),page.click('#save')]);assert(png.suggestedFilename().endsWith('.png'));if(i===1000||i===1018||i===1040||i===1055||i===1080||i===1095){await openLabSave(page);await page.locator('#gifSettings').evaluate(e=>e.open=true);await page.selectOption('#gifSeconds','2');await page.selectOption('#gifFps','12');await page.selectOption('#gifSize','360');const [gif]=await Promise.all([page.waitForEvent('download',{timeout:90000}),page.click('#saveGif')]);assert(gif.suggestedFilename().endsWith('.gif'));assert.deepEqual(await page.evaluate(()=>values[mode]),[50,50]);console.log('GIF',gif.suggestedFilename());}}
 await page.evaluate(()=>{selectMode(1008);playing=false;t=.8;render()});if(process.env.SHOW)await page.screenshot({path:process.env.SHOW.replace('.png','-typography-webgl2.png')});assert.deepEqual(errors,[]);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

