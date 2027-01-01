const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[],commands=[];
 p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/';
 let song={version:1,bridge:3,state:'playing',id:'1',title:'First track',artist:'Artist',position:10,duration:100};
 await p.route(prefix+'**',async route=>{
   const relative=decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length));
   const local=path.resolve(__dirname,'../../docs',relative);
   if(!local.startsWith(path.resolve(__dirname,'../../docs')+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404,body:'not found'});
   return route.fulfill({path:local});
 });
 await p.route('http://127.0.0.1:8765/v1/**',async route=>{
   const req=route.request(),headers={'access-control-allow-origin':site,'access-control-allow-methods':'GET, POST','access-control-allow-headers':'Content-Type','access-control-allow-private-network':'true'};
   if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
   if(req.url().endsWith('/control')){
     assert.equal(req.method(),'POST');assert.equal(req.headers()['content-type'],'application/json');
     const {command}=req.postDataJSON();commands.push(command);
     if(command==='pause')song={...song,state:'paused'};
     if(command==='play')song={...song,state:'playing'};
     if(command==='next')song={...song,id:'2',title:'Second track',position:0};
     if(command==='previous')song={...song,id:'1',title:'First track',position:0};
     return route.fulfill({json:{version:1,bridge:3,ok:true,state:song.state},headers});
   }
   return route.fulfill({json:song,headers});
 });
 await p.goto(prefix+'theater.html?tech=1285#text=Original');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.locator('#musicTransport').isVisible(),false);
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.waitForFunction(()=>current.state.text==='First track');await p.click('#closeMusic');
 assert.equal(await p.locator('#musicTransport').isVisible(),true);
 assert.equal(await p.locator('#musicPlayPause').getAttribute('aria-label'),'Apple Music 一時停止');
 assert.equal(await p.evaluate(()=>playing),false);
 await p.click('#musicNext');await p.waitForFunction(()=>current.state.text==='Second track');
 assert.equal(await p.evaluate(()=>playing),false);
 await p.click('#musicPrev');await p.waitForFunction(()=>current.state.text==='First track');
 await p.click('#musicPlayPause');await p.waitForFunction(()=>document.getElementById('musicPlayPause').getAttribute('aria-label')==='Apple Music 再生');
 await p.click('#musicPlayPause');await p.waitForFunction(()=>document.getElementById('musicPlayPause').getAttribute('aria-label')==='Apple Music 一時停止');
 assert.deepEqual(commands,['next','previous','pause','play']);
 assert.equal(await p.evaluate(()=>playing),false,'Music playback cannot activate Theater playback');
 // The docks never overlap on desktop or a narrow mobile screen.
 for(const width of [1440,820,390]){
   await p.setViewportSize({width,height:800});
   const a=await p.locator('#controls').boundingBox(),b=await p.locator('#musicTransport').boundingBox();
   assert(a.x+a.width<=b.x||b.x+b.width<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y,'transport overlap at '+width);
 }
 await p.click('#musicSettings');await p.click('#sourceManual');assert.equal(await p.locator('#musicTransport').isVisible(),false);
 assert.deepEqual(errors,[]);console.log('Music transport: discrete next/previous/pause/play, independent Theater state, opt-in, and responsive docks passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
