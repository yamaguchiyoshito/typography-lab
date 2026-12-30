const {chromium}=require('playwright');const assert=require('node:assert/strict');const path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try{
 const p=await browser.newPage({viewport:{width:900,height:650}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../docs/lab.html')+'?tech=1261#play=0&text=認識のかたち');
 await p.waitForFunction(()=>document.querySelector('#count').textContent==='1261 / 1285');const current=()=>p.evaluate(()=>mode);
 await p.click('#fullscreenToggle');await p.waitForFunction(()=>isStageFull());
 await p.keyboard.press('ArrowRight');assert.equal(await current(),1261);
 await p.click('#fsShuffle');assert.equal(await p.locator('#fsShuffle').getAttribute('aria-pressed'),'true');
 assert.deepEqual(await p.evaluate(()=>{const b=shuffledTechniques(mode);return [b.length,new Set(b).size,b.includes(mode)]}),[1284,1284,false]);
 const start=await current(),ids=[start];
 for(let i=0;i<8;i++){await p.keyboard.press('ArrowRight');ids.push(await current())}
 assert.equal(new Set(ids).size,ids.length);assert.equal(await p.locator('#word').inputValue(),'認識のかたち');
 await p.keyboard.press('ArrowLeft');assert.equal(await current(),ids.at(-2));
 await p.locator('#fsNext').click();assert.equal(await current(),ids.at(-1));
 await p.click('#fsRandom');assert.equal(await current(),ids.at(-1));assert.equal(await p.locator('#fsShuffle').getAttribute('aria-pressed'),'true');
 await p.waitForFunction(()=>stage.classList.contains('controls-faded'));await p.keyboard.press('ArrowLeft');assert.equal(await current(),ids.at(-2));assert(await p.evaluate(()=>stage.classList.contains('controls-faded')));
 await p.mouse.move(120,180);await p.click('#fsShuffle');const now=await current();await p.keyboard.press('ArrowRight');assert.equal(await current(),(now+1)%1285);
 await p.click('#fsExit');await p.waitForFunction(()=>!isStageFull());await p.click('#fullscreenToggle');await p.waitForFunction(()=>isStageFull());
 await p.setViewportSize({width:320,height:640});await p.mouse.move(100,100);const bounds=await p.locator('#fullscreenTools').boundingBox();assert(bounds.x>=0&&bounds.x+bounds.width<=321);
 // Fallback branch with the same random traversal.
 await p.click('#fsExit');await p.waitForFunction(()=>!isStageFull());await p.evaluate(()=>stage.requestFullscreen=()=>Promise.reject(new Error('test fallback')));
 await p.click('#fullscreenToggle');await p.waitForFunction(()=>fullFallback);await p.click('#fsShuffle');const before=await current();await p.keyboard.press('ArrowRight');assert.notEqual(await current(),before);await p.keyboard.press('ArrowLeft');assert.equal(await current(),before);await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>isStageFull()),false);assert.deepEqual(errors,[]);
 console.log('Fullscreen: sequential, shuffle cycle, history, parameter dice, fade, narrow layout, CSS fallback passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
