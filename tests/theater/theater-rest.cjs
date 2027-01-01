// A long evening: a work which stands still is left alone, the loop sleeps, and
// works which have gone by keep no picture but come back as they were.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:900,height:600}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.frames60=0;const r=requestAnimationFrame;window.requestAnimationFrame=f=>r(t=>{frames60++;f(t)})});
 const home=pathToFileURL(path.resolve(__dirname,'../../docs/theater.html')).href;
 const open=async q=>{await p.goto('about:blank');await p.goto(home+q);await p.waitForFunction(()=>typeof current!=='undefined'&&current);await p.evaluate(()=>{window.drawn=0;const o=requestRender;requestRender=function(){drawn++;return o.apply(this,arguments)}})};
 const count=async ms=>{await p.evaluate(()=>{drawn=0;frames60=0});await p.waitForTimeout(ms);return p.evaluate(()=>({drawn,frames:frames60,still:current.still||0,time:current.state.time}))};
 // Plain type: after two seconds it is drawn once a second at most.
 await open('?tech=1285#text=静かな夜&background=plain&play=0');await p.waitForFunction(()=>current.still>=12,null,{timeout:15000});
 const calm=await count(3000);assert(calm.drawn<=4,'drawn '+calm.drawn);assert(calm.frames<=45,'frames '+calm.frames);
 const later=await count(2000);assert(later.time>calm.time+.9,'the time goes on');
 // The next work does not wait for the sleeping loop. A work of WebGL 2 takes seconds
 // the first time where there is no graphics card, and any work may come.
 await p.evaluate(()=>{settings.duration=1;setPlaying(true)});const n=await p.evaluate(()=>history.length);await p.waitForFunction(n=>history.length>=n+4,n,{timeout:45000});await p.evaluate(()=>setPlaying(false));
 await p.evaluate(()=>{settings.duration=.2;setPlaying(true)});const at=await p.evaluate(()=>[history.length,performance.now()]);await p.waitForFunction(n=>history.length>=n+5,at[0],{timeout:45000});await p.evaluate(()=>setPlaying(false));
 // What moves keeps its pace, though it stood still before.
 await p.waitForFunction(()=>!advanceBusy&&!motionBusy);
 await open('?tech=1#text=流れる夜&background=plain&play=0');const moving=await p.evaluate(async()=>{for(let tech=1;tech<60;tech++){const s={...current.state,tech},[a,b]=[await requestRender(s,300),await requestRender({...s,time:s.time+.2},300)];const moves=hashBitmap(a,200)!==hashBitmap(b,200);a.close();b.close();if(moves)return tech}});
 await open('?tech='+moving+'#text=流れる夜&background=plain&play=0');await p.evaluate(()=>{current.still=40});await p.waitForFunction(()=>current.still===0,null,{timeout:9000});
 const run=await count(2000);assert(run.drawn>=6,'moving '+run.drawn);
 // Thirty works back: few pictures are held, and each comes back.
 await open('?tech=1285#text=遠い窓&background=plain&motion=0&play=0');const seen=[];
 for(let i=0;i<9;i++){await p.evaluate(()=>advance(1,true));seen.push(await p.evaluate(()=>[JSON.stringify(current.state),hashBitmap(current.bitmap,300)]))}
 const held=()=>p.evaluate(()=>history.filter(e=>e.bitmap?.width).length);assert(await held()<=3,'held '+await held());
 let same=0;for(let i=7;i>=0;i--){await p.evaluate(()=>advance(-1));const [state,mark]=await p.evaluate(()=>[JSON.stringify(current.state),hashBitmap(current.bitmap,300)]);assert.equal(state,seen[i][0]);same+=mark===seen[i][1]}
 assert(same>=6,'same pictures '+same);assert(await held()<=5);
 await p.evaluate(()=>advance(1));assert.equal(await p.evaluate(()=>JSON.stringify(current.state)),seen[1][0]);assert.equal(await p.evaluate(()=>history.length),10);
 // A song which changes while a picture is drawn again wins.
 await p.evaluate(()=>{const e=history.find(e=>!e.bitmap);cursor=history.indexOf(e)+1;const a=advance(-1);discardPrefetch();return a});assert.equal(await p.evaluate(()=>current.bitmap.width>0),true);
 assert.deepEqual(errors,[]);console.log('Theater at rest valid',JSON.stringify({calm,run,same}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
