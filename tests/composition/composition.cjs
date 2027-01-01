const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',acceptDownloads:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const url='file://'+path.resolve(__dirname,'../../docs/composition.html');
 await page.goto(url);await page.waitForFunction(()=>typeof gpu!=='undefined'&&gpu&&!seeking&&frameIndex===0);
 const hash=()=>page.evaluate(()=>{let h=2166136261;for(let v of outCtx.getImageData(0,0,out.width,out.height).data)h=Math.imul(h^v,16777619);return h>>>0});
 const ready=()=>page.waitForFunction(()=>!seeking&&frameIndex>=0);
 assert.equal(await page.locator('#stackCount').innerText(),'3 / 8');
 assert(await page.locator('#techPicker').isHidden());
 await page.getByRole('button',{name:'段1の技法を変更',exact:true}).click();assert(await page.locator('#techPicker').isVisible());assert.equal(await page.locator('#techList .tech').count(),1539);await page.locator('#searchTech').fill('zzzzzzzzzzz');assert.equal(await page.locator('#techList .tech').count(),0);await page.locator('#clearTech').click();assert.equal(await page.locator('#techList .tech').count(),1539);await page.locator('#closePicker').click();
 // The first preset uses temporal decay. On frame zero there is no previous
 // frame, so swapping it with the spatial filter can give identical pixels.
 await page.evaluate(()=>seek(3));await ready();
 const result=await hash();await page.locator('#showBase').click();assert.notEqual(await hash(),result);await page.locator('#showFinal').click();assert.equal(await hash(),result);
 await page.getByRole('button',{name:'段3を編集',exact:true}).click();await page.getByRole('button',{name:'段3を上へ',exact:true}).click();await ready();assert.notEqual(await hash(),result);
 await page.getByRole('button',{name:'段2を下へ',exact:true}).click();await ready();assert.equal(await hash(),result);
 await page.locator('#addEffect').click();assert.equal(await page.locator('#stackCount').innerText(),'3 / 8');assert.equal(await page.locator('#techList .tech').count(),30);
 await page.locator('#techList .tech').filter({hasText:'色軸回転'}).click();await ready();assert.equal(await page.locator('#stackCount').innerText(),'4 / 8');
 await page.locator('#addLayer').click();assert.equal(await page.locator('#stackCount').innerText(),'4 / 8');await page.locator('#techList .tech[data-tech="370"]').click();await ready();assert.equal(await page.locator('#stackCount').innerText(),'5 / 8');await page.locator('#inspector select').first().selectOption('mask');await ready();
 await page.locator('.time-details summary').click();await page.locator('#duration').selectOption('2');await ready();
 await page.evaluate(()=>seek(5));await ready();const f=await hash();await page.evaluate(()=>seek(5));await ready();assert.equal(await hash(),f);
 const saved=await page.evaluate(()=>JSON.stringify(recipe));
 const jsonWait=page.waitForEvent('download');await page.locator('#saveRecipe').click();const json=await jsonWait;assert.deepEqual(JSON.parse(await fs.readFile(await json.path(),'utf8')),JSON.parse(saved));
 const pngWait=page.waitForEvent('download');await page.locator('#png').click();const png=await pngWait;assert.equal((await fs.readFile(await png.path())).subarray(1,4).toString(),'PNG');
 const gifWait=page.waitForEvent('download',{timeout:180000});await page.locator('#gif').click();const gif=await gifWait;assert.equal((await fs.readFile(await gif.path())).subarray(0,6).toString(),'GIF89a');await page.waitForFunction(()=>!exporting&&!seeking&&frameIndex===5,{},{timeout:60000});assert.equal(await hash(),f);
 await page.goto(url+'#'+new URLSearchParams({recipe:saved}));await page.waitForFunction(()=>typeof recipe!=='undefined'&&gpu&&!seeking&&frameIndex===0);assert.deepEqual(JSON.parse(await page.evaluate(()=>JSON.stringify(recipe))),JSON.parse(saved));
 await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.goto('file://'+path.resolve(__dirname,'../../docs/lab.html'));assert.equal(await page.locator('#compositionLink').count(),0);assert.deepEqual(errors,[]);await browser.close();
 console.log('composition: pipeline, order, intermediate, 30 operators, layer mask, deterministic seek, exports, share restore, mobile, new tab passed');
})().catch(e=>{console.error(e);process.exit(1)});

