const {openLabPanel,openLabSave}=require('./lab-ui-helpers.cjs');
const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 // Every technique is drawn on a small screen: without a graphics card the time goes
 // by the pixel. Saving and the controls are tried on a large one.
 const p=await browser.newPage({viewport:{width:760,height:560},acceptDownloads:true});let errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../docs/lab.html'));await p.waitForTimeout(100);
 const result=await p.evaluate(()=>{playing=false;let empty=[];for(let i=0;i<modes.length;i++){mode=i;dirty=true;t=.25;render();let d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let n=0;for(let j=0;j<d.length;j+=16)if(d[j]!==d[0]||d[j+1]!==d[1]||d[j+2]!==d[2]){n++;break}if(!n)empty.push(i)}return {count:modes.length,empty}});
 console.log('render',result);assert(result.count===1536);assert.deepEqual(result.empty,[]);
 const newParams=await p.evaluate(()=>{const failed=[];for(let i=660;i<1284;i++){mode=i;dirty=true;t=1.6;values[i]=[15,20];render();let a=canvas.toDataURL();values[i]=[80,20];render();let b=canvas.toDataURL();values[i]=[80,75];render();let c=canvas.toDataURL();if(a===b||b===c)failed.push(i+1)}return failed});assert.deepEqual(newParams,[]);
 await p.setViewportSize({width:1440,height:900});await p.waitForFunction(()=>canvas.width>1200);
 for(let [id,name] of [[0,'dynamic'],[480,'static'],[677,'network-dynamic'],[670,'network-static'],[718,'statistics-dynamic'],[707,'statistics-static'],[740,'optics-dynamic'],[731,'optics-static'],[774,'crystal-dynamic'],[752,'crystal-static'],[780,'fluid-dynamic'],[783,'fluid-static'],[821,'em-dynamic'],[839,'em-static'],[853,'chaos-dynamic'],[840,'chaos-static'],[891,'map-dynamic'],[870,'map-static'],[900,'mechanism-dynamic'],[925,'ornament-static'],[950,'surface-static'],[975,'complex-static']]){
   await p.evaluate(id=>{selectMode(id);playing=false;t=0;values[id]=[50,50];render()},id);
   await openLabSave(p);await p.locator('#gifSettings').evaluate(e=>e.open=true);await p.selectOption('#gifSeconds','2');await p.selectOption('#gifFps','12');await p.selectOption('#gifSize','360');
   const [d]=await Promise.all([p.waitForEvent('download',{timeout:90000}),p.click('#saveGif')]);await d.saveAs('/tmp/typography-'+name+'.gif');console.log(name,d.suggestedFilename(),await p.locator('#gifProgress').innerText());
   assert.deepEqual(await p.evaluate(()=>values[mode]),[50,50]);
 }
 const fonts=await p.evaluate(async()=>{const sel=document.getElementById('font'),word=document.getElementById('word'),original=sel.value,originalWord=word.value;selectMode(724);playing=false;values[724]=[30,70];word.value='Typography ABC';word.dispatchEvent(new Event('input'));let images=new Set();for(let opt of sel.options){sel.value=opt.value;await loadDisplayFont(opt.value);sel.dispatchEvent(new Event('input'));render();images.add(canvas.toDataURL())}sel.value=original;word.value=originalWord;sel.dispatchEvent(new Event('input'));word.dispatchEvent(new Event('input'));render();return {count:sel.options.length,distinct:images.size}});console.log('fonts',fonts);assert.equal(fonts.count,51);assert(fonts.distinct>=3);
 if(process.env.TEST_FONT_PATH){await p.locator('#customFontSettings').evaluate(e=>e.open=true);await p.locator('#customFont').setInputFiles(process.env.TEST_FONT_PATH);await p.waitForFunction(()=>document.getElementById('customFontStatus').textContent.startsWith('適用済み'));assert(await p.evaluate(()=>document.getElementById('font').value.includes('TypographyLocal')&&document.fonts.check('12px '+document.getElementById('font').value)));console.log('custom font loaded')}
 const colors=await p.evaluate(()=>{let select=document.getElementById('palette'),before=ink()+'|'+bg(),keys=[...select.options].slice(1).map(o=>o.value),failed=[];for(let key of keys){select.value=key;select.dispatchEvent(new Event('change'));if(ink()+'|'+bg()!==key)failed.push(key)}let orig=ink()+'|'+bg();document.getElementById('paletteSwap').click();let swapped=ink()+'|'+bg()===orig.split('|').reverse().join('|');let prior=ink()+'|'+bg();document.getElementById('paletteRandom').click();let random=prior!==ink()+'|'+bg();applyPalette(...before.split('|'));return {count:keys.length,failed,swapped,random}});console.log('palettes',colors);assert.equal(colors.count,61);assert.deepEqual(colors.failed,[]);assert(colors.swapped&&colors.random);
 await openLabSave(p);const [png]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);assert(png.suggestedFilename().endsWith('.png'));
 await p.locator('#fullscreenToggle').click();await p.waitForFunction(()=>document.getElementById('stage').classList.contains('is-fullscreen'));await p.waitForFunction(()=>document.getElementById('stage').classList.contains('controls-faded'));assert.equal(await p.locator('#tag').isVisible(),false);await p.locator('#stage').dispatchEvent('pointermove');await p.waitForFunction(()=>!document.getElementById('stage').classList.contains('controls-faded'));await p.locator('#fsExit').click();await p.waitForFunction(()=>!document.getElementById('stage').classList.contains('is-fullscreen'));console.log('fullscreen toggle and fade passed');
 await p.setViewportSize({width:390,height:844});await p.waitForTimeout(100);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 console.log('errors',errors);assert.deepEqual(errors,[]);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

