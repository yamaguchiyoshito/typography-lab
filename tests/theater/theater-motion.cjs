const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:700}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../../docs/theater.html')+'?tech=13#text=Motion&duration=0.2&axes=params&motion=1&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const still=await p.evaluate(()=>({time:current.state.time,history:history.length,cursor,bitmap:screen.toDataURL()}));
 await p.waitForFunction(t=>current.state.time>t+.3,still.time);assert.notEqual(await p.evaluate(()=>screen.toDataURL()),still.bitmap);assert.equal(await p.evaluate(()=>history.length),still.history);assert.equal(await p.evaluate(()=>playing),false);
 await p.click('#play');await p.waitForFunction(()=>history.length>=3);await p.click('#play');await p.waitForFunction(()=>!playing&&!advanceBusy);
 const paused=await p.evaluate(()=>({time:current.state.time,history:history.length,cursor,bitmap:screen.toDataURL()}));await p.waitForFunction(t=>current.state.time>t+.3,paused.time);assert.notEqual(await p.evaluate(()=>screen.toDataURL()),paused.bitmap);assert.equal(await p.evaluate(()=>history.length),paused.history);assert.equal(await p.evaluate(()=>cursor),paused.cursor);
 await p.click('#next');await p.waitForFunction(n=>history.length>n,paused.history);assert.equal(await p.evaluate(()=>playing),false);
 await p.click('#settings');await p.locator('#motion').uncheck();await p.waitForFunction(()=>!motionBusy);const frozen=await p.evaluate(()=>current.state.time);await p.waitForTimeout(700);assert.equal(await p.evaluate(()=>current.state.time),frozen);
 assert.deepEqual(errors,[]);console.log('Theater: initial paused sequence, live animation at 0.2s, pause retains motion, manual next, explicit motion off passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
