// The colour grounds which move: a round closes, the page under the letters is
// the one the renderer would draw, and stillness stays still.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:640}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',root=path.resolve(__dirname,'../../docs');
 await p.route(prefix+'**',route=>{const file=path.resolve(root,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return file.startsWith(root+path.sep)&&fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404})});
 let song={version:1,bridge:3,state:'playing',id:'1',title:'First',artist:'Artist',album:'Album',position:10,duration:200};
 await p.route('http://127.0.0.1:8765/v1/**',route=>route.fulfill({json:song,headers:{'access-control-allow-origin':site}}));
 const open=async(id,extra='',tech=1285)=>{await p.goto('about:blank');await p.goto(prefix+'theater.html?tech='+tech+'#text=夜を渡る風&subtitle=楽団&play=0&ink=fff8df&bg=374057&seed=321&background=album-'+id+'&bgTone='+tone+'&bgStrength=100&bgScale=105&bgMotion=50'+extra);await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null)};
 await p.goto(prefix+'lab.html');const tone=await p.evaluate(()=>albumPreviewTone);

 const rounds=await p.evaluate(()=>{
   const shot=(id,time)=>{const c=document.createElement('canvas');c.width=480;c.height=300;const x=c.getContext('2d',{willReadFrequently:true});x.scale(2,2);paintAlbumBackground(id,{c:x,W:240,H:150,a:1,s:1,seed:321,fg:'#fff8df',bg:'#374057',time},albumPreviewTone);return x.getImageData(0,0,480,300).data};
   const off=(a,b)=>{let n=0;for(let i=0;i<a.length;i++)n+=Math.abs(a[i]-b[i]);return n/a.length};
   return [...albumBackgroundIds].map(id=>{const start=shot(id,0);return {id,moves:albumMovingIds.has(id),closes:off(start,shot(id,1)),half:off(start,shot(id,.5)),step:off(shot(id,.999),shot(id,1)),next:off(start,shot(id,.001))}});
 });
 assert.equal(rounds.filter(r=>r.moves).length,5);
 for(const r of rounds){assert(r.closes<.02,'closes '+JSON.stringify(r));assert(r.moves?r.half>4:r.half===0,'moves '+JSON.stringify(r));assert(r.step<1&&r.next<1,'no leap '+JSON.stringify(r))}

 for(const [id,extra,tech] of [['flute','',1285],['discs','&format=book',300],['radial','&format=poster',1334],['current','',1285],['contours','',1285]]){
   await open(id,extra,tech);
   const r=await p.evaluate(async()=>{
     let frames=0;const paint=paintLive;paintLive=e=>{frames++;paint(e)};await new Promise(r=>setTimeout(r,1500));paintLive=paint;
     settings.motion=false;const held=current.flow;await new Promise(r=>setTimeout(r,300));const still=current.flow===held;
     paintLive(current);const seen=shown(current),want=await requestRender({...current.state,bgTime:current.flow},0,true);
     const read=m=>{const c=document.createElement('canvas');c.width=want.width;c.height=want.height;const x=c.getContext('2d');x.drawImage(m,0,0);return x.getImageData(0,0,c.width,c.height).data},a=read(seen),b=read(want);let most=0;for(let i=0;i<a.length;i++)most=Math.max(most,Math.abs(a[i]-b[i]));
     return {frames,still,most,same:seen.width===want.width&&seen.height===want.height};
   });
   if(process.env.SHOW)console.log(id,r);
   assert(r.frames>=8,id+' frames '+r.frames);assert(r.still&&r.same,id);assert(r.most<=3,id+' differs by '+r.most);
 }
 // Nothing is drawn live where nothing moves, or on a wish for less motion.
 await open('weave');assert.equal(await p.evaluate(()=>liveMotion()),false);
 await p.emulateMedia({reducedMotion:'reduce'});await open('radial');assert.equal(await p.evaluate(()=>liveMotion()),false);await p.emulateMedia({reducedMotion:'no-preference'});

 // Music sets the time of the letters; the ground neither stops nor leaps.
 await open('radial');await p.click('#musicSettings');await p.click('#sourceMusic');await p.waitForFunction(()=>current.state.text==='First');await p.click('[data-music-preset=time]');await p.waitForFunction(()=>musicTimeDriven&&!musicTextPending&&current.state.time===10&&Number.isFinite(current.flow));
 if(await p.evaluate(()=>albumMovingIds.has(current.state.background))){
   const flow=p.evaluate(async()=>{const list=[];for(let i=0;i<24;i++){list.push(current.flow);await new Promise(r=>setTimeout(r,100))}return list});await p.waitForTimeout(600);song={...song,position:90};
   const list=await flow,steps=list.slice(1).map((v,i)=>v-list[i]);assert.equal(await p.evaluate(()=>current.state.time),90);assert(steps.every(v=>v>=0&&v<.6),'flow '+steps);assert(list.at(-1)-list[0]>1,'flow goes on');
 }else assert.fail('ground was replaced');

 // A GIF: the letters stand still, so its parameters sweep; then back to work.
 await open('discs');const [gif]=await Promise.all([p.waitForEvent('download',{timeout:60000}),p.click('#gif')]);assert(fs.statSync(await gif.path()).size>20000);
 const [png]=await Promise.all([p.waitForEvent('download'),p.click('#png')]);assert(fs.statSync(await png.path()).size>20000);
 await p.waitForFunction(()=>!exporting);assert.equal(await p.evaluate(async()=>{const a=current.flow;await new Promise(r=>setTimeout(r,500));return current.flow>a}),true);

 // The Lab: a GIF of still letters may not take the ground for their motion.
 await p.goto(await p.evaluate(()=>labUrl(current.state)));await p.waitForFunction(()=>currentBackground?.id==='album-discs');
 const lab=await p.evaluate(async()=>{const before={...currentBackground},start=t,own=URL.createObjectURL;let text='';const watch=new MutationObserver(()=>text+=$('gifProgress').textContent);watch.observe($('gifProgress'),{childList:true,characterData:true,subtree:true});$('gifSeconds').selectedIndex=0;$('gifFps').selectedIndex=0;$('gifSize').selectedIndex=0;playing=false;const at=t;await exportLoopGif();watch.disconnect();return {text:text.slice(-40),same:JSON.stringify(before)===JSON.stringify(currentBackground),time:t===at}});
 assert(lab.text.includes('パラメータ'),lab.text);assert(lab.same&&lab.time);
 assert.deepEqual(errors,[]);console.log('Background motion: 5 rounds close, letters stay, live page equals the renderer, music, PNG/GIF and Lab passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
