const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:820}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/';
 let song={version:1,bridge:2,state:'playing',id:'1',title:'Track One',artist:'Artist A',album:'Album One',genre:'Jazz',position:10,duration:100},artCalls=0,available=true;
 await p.route(prefix+'**',async route=>{
   const relative=decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length));
   const local=path.resolve(__dirname,'../../docs',relative);
   if(!local.startsWith(path.resolve(__dirname,'../../docs')+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404,body:'not found'});
   return route.fulfill({path:local});
 });
 await p.route('http://127.0.0.1:8765/v1/**',async route=>{
   if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':site,'access-control-allow-methods':'GET','access-control-allow-private-network':'true'}});
   const art=route.request().url().endsWith('/artwork');if(art)artCalls++;
   return route.fulfill({json:art?{...song,available,mime:'image/png',image:artData}:song,headers:{'access-control-allow-origin':site,'cache-control':'no-store'}});
 });
 await p.goto(prefix+'theater.html?tech=1285#text=Original&duration=2&axes=font,palette,layout');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const artData=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#a62b39';x.fillRect(0,0,64,64);x.fillStyle='#e9d9ac';x.fillRect(0,0,20,64);x.fillStyle='#172e28';x.fillRect(20,48,44,16);return c.toDataURL('image/png').split(',')[1]});
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.waitForFunction(()=>current.state.text==='Track One');assert.equal(artCalls,0);
 await p.click('[data-music-preset=album]');await p.waitForFunction(()=>document.querySelector('#musicArtStatus').textContent==='ジャケット解析済み'&&current.state.bg!=='#161b19');
 assert.equal(artCalls,1);assert.equal(await p.locator('#musicArtPreview').isVisible(),true);
 const palette=await p.evaluate(()=>[current.state.ink,current.state.bg]);await p.click('[data-music-palette=tone]');await p.waitForFunction(old=>JSON.stringify([current.state.ink,current.state.bg])!==JSON.stringify(old),palette);
 const artPalette=await p.evaluate(()=>[current.state.ink,current.state.bg]);
 await p.locator('#musicComposition').check();await p.waitForFunction(()=>current.state.layout.startsWith('editorial-'));
 await p.click('#closeMusic');await p.click('#next');await p.waitForTimeout(800);assert.deepEqual(await p.evaluate(()=>[current.state.ink,current.state.bg]),artPalette);
 await p.click('#musicSettings');await p.click('[data-music-text=album]');await p.waitForFunction(()=>current.state.text==='Album One');
 await p.click('[data-music-preset=fusion]');await p.waitForFunction(()=>musicTimeDriven&&current.state.time===10);
 assert.equal(await p.locator('#next').isDisabled(),false);
 // Use font-only randomization to isolate the musical parameter envelope.
 await p.evaluate(()=>{selectAxes(['font']);settings.motion=true;refreshUI();changeSettings()});
 await p.click('#closeMusic');
 const initial=await p.evaluate(()=>({a:current.state.a,b:current.state.b,size:current.state.size,tech:current.state.tech,font:current.state.font}));
 await p.click('#next');await p.waitForFunction(old=>current.state.font!==old,initial.font);
 assert.equal(await p.evaluate(()=>current.state.time),10);
 assert.equal(await p.locator('#prev').isDisabled(),false);
 await p.click('#prev');await p.waitForFunction(old=>current.state.font===old,initial.font);
 await p.click('#next');await p.waitForFunction(old=>current.state.font!==old,initial.font);
 await p.click('#play');song={...song,position:78};
 await p.waitForFunction(()=>current.state.time===78);
 assert.equal(await p.evaluate(()=>current.state.tech),initial.tech);assert.notEqual(await p.evaluate(()=>current.state.size),initial.size);
 assert.deepEqual(await p.evaluate(()=>[current.state.ink,current.state.bg]),artPalette);
 // Consecutive music ticks must not reset the artwork switching deadline.
 const startHistory=await p.evaluate(()=>history.length);
 for(const position of [79,80,81,82]){song={...song,position};await p.waitForTimeout(850)}
 await p.waitForFunction(n=>history.length>n,startHistory);
 song={...song,state:'paused',position:82};await p.waitForFunction(()=>document.querySelector('#musicStatus').textContent.includes('一時停止'));
 const pausedStart=await p.evaluate(()=>history.length);
 await p.waitForFunction(n=>history.length>n,pausedStart,{timeout:8000});
 assert.equal(await p.evaluate(()=>current.state.time),82);
 // Seek backwards and ensure deterministic non-cumulative position mapping.
 song={...song,state:'playing',position:10};await p.waitForFunction(()=>current.state.time===10);
 assert.equal(await p.evaluate(()=>current.state.size),initial.size);
 await p.mouse.move(500,720);await p.click('#play');song={...song,position:50};await p.waitForFunction(()=>current.state.time===50);assert.equal(await p.evaluate(()=>playing),false);
 // Time Flow (without cover) retains 0.2-second next/previous and automatic
 // switching despite constantly changing bridge playback positions.
 await p.click('#musicSettings');await p.click('[data-music-preset=time]');await p.waitForFunction(()=>current.state.time===50);
 await p.click('#settings');await p.locator('#duration').fill('0');await p.click('#close');
 await p.click('#play');const fastStart=await p.evaluate(()=>history.length);song={...song,position:51};
 await p.waitForFunction(n=>history.length>=n+3,fastStart,{timeout:10000});
 await p.waitForFunction(()=>current.state.time===51);
 await p.mouse.move(500,720);await p.click('#play');
 await p.click('#musicSettings');await p.click('[data-music-preset=fusion]');
 available=false;song={...song,id:'2',title:'Next',album:'Album Two',position:0};
 await p.waitForFunction(()=>current.state.text==='Album Two'&&document.querySelector('#musicArtStatus').textContent.includes('取得できません'));
 await p.locator('#musicArtFile').setInputFiles({name:'local.png',mimeType:'image/png',buffer:Buffer.from(artData,'base64')});
 await p.waitForFunction(()=>document.querySelector('#musicArtStatus').textContent==='ジャケット解析済み'&&current.state.bg!=='#161b19');
 await p.click('#sourceManual');assert.equal(await p.evaluate(()=>musicTimeDriven),false);assert.equal(await p.locator('#next').isDisabled(),false);
 assert.deepEqual(errors,[]);console.log('Album Art / Time Flow: opt-in artwork, palette, structure, album text, simultaneous random/time, seek/pause, 0.2s, missing cover and local upload passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
