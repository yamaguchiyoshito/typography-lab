const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:650},acceptDownloads:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const url='file://'+path.resolve(__dirname,'../docs/theater.html')+'?tech=1285#text=認識のかたち&format=book&layout=format-auto&play=0';
 await p.goto(url);await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null,{},{timeout:30000});
 await p.evaluate(()=>setPlaying(false));await p.click('#settings');assert.equal(await p.locator('[data-duration="0.2"]').count(),1);assert.equal(await p.locator('[data-duration="2"]').getAttribute('aria-pressed'),'true');
 // Only parameters may change: all other state axes must remain frozen.
 for(const axis of ['tech','font','typography','layout','palette','background','format'])await p.locator('[data-axis='+axis+']').uncheck();
 await p.locator('#motion').uncheck();await p.locator('[data-duration="0.2"]').click();assert.equal(await p.locator('[data-transition-time="0.2"]').isDisabled(),true);await p.click('#close');
 const before=await p.evaluate(()=>({...current.state}));await p.click('#next');await p.waitForFunction(previous=>current.state.a!==previous.a||current.state.b!==previous.b||current.state.seed!==previous.seed,before);
 const after=await p.evaluate(()=>({...current.state}));for(const key of ['tech','font','typography','layout','ink','bg','background','format'])assert.equal(after[key],before[key],key);
 await p.click('#prev');await p.waitForFunction(s=>JSON.stringify(current.state)===JSON.stringify(s),before);await p.click('#next');await p.waitForFunction(s=>JSON.stringify(current.state)===JSON.stringify(s),after);
 await p.click('#play');const start=await p.evaluate(()=>history.length);await p.waitForFunction(n=>history.length>=n+3,start,{timeout:15000});await p.evaluate(()=>setPlaying(false));
 await p.click('#favorite');assert.equal(await p.locator('#favorite').getAttribute('aria-pressed'),'true');await p.click('#library');assert.equal(await p.locator('.favorite-row').count(),1);await p.click('#closeFavorites');
 const link=await p.locator('#edit').getAttribute('href');assert(link.includes('tech=1285')&&link.includes('format=book'));
 const [png]=await Promise.all([p.waitForEvent('download'),p.click('#png')]);const b=fs.readFileSync(await png.path());assert(Math.abs(b.readUInt32BE(16)/b.readUInt32BE(20)-2/3)<.02);assert(b.readUInt32BE(20)>=1600);
 const [gif]=await Promise.all([p.waitForEvent('download',{timeout:90000}),p.click('#gif')]);const g=fs.readFileSync(await gif.path());assert.equal(g.subarray(0,6).toString(),'GIF89a');assert(Math.abs(g.readUInt16LE(6)/g.readUInt16LE(8)-2/3)<.02);assert(g.includes(Buffer.from('NETSCAPE2.0')));
 await p.click('#settings');await p.selectOption('#mode','media');await p.locator('[data-axis=format]').check();await p.click('#close');const old=await p.evaluate(()=>current.state.format);await p.click('#next');await p.waitForFunction(old=>current.state.format!==old,old);assert.equal(await p.evaluate(()=>current.state.tech),1285);
 await p.click('#full');await p.waitForFunction(()=>document.fullscreenElement===document.querySelector('#theater')||fullFallback);await p.click('#full');
 await p.setViewportSize({width:390,height:844});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);console.log('Theater: renderer, axis lock, 0.2s, exact history, favorites, URL, PNG/GIF aspect, media traversal, fullscreen and mobile passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
