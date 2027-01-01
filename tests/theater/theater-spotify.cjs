// The Spotify app of the Mac, through the same local program as Music.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1100,height:850}}),errors=[],asked=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',docs=path.resolve(__dirname,'../../docs');
 await p.route(prefix+'**',route=>{const file=path.resolve(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return file.startsWith(docs+path.sep)&&fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404})});
 let bridge=4,image='',song={state:'playing',id:'spotify:track:a',title:'夜の回廊',artist:'架空の四人',album:'四つの部屋',position:20,duration:200};const commands=[];
 await p.route('http://127.0.0.1:8765/v1/**',route=>{
  const url=new URL(route.request().url()).pathname,headers={'access-control-allow-origin':site};if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{...headers,'access-control-allow-methods':'GET, POST','access-control-allow-headers':'Content-Type'}});
  asked.push(url);if(!url.startsWith('/v1/spotify/'))return route.fulfill({json:{version:1,bridge,state:'not-running'},headers});
  if(bridge<4)return route.fulfill({status:403,body:''});
  if(url.endsWith('/control')){const {command}=route.request().postDataJSON();commands.push(command);if(command==='pause')song={...song,state:'paused'};if(command==='play')song={...song,state:'playing'};return route.fulfill({json:{version:1,bridge,ok:true,state:song.state},headers})}
  return route.fulfill({json:{version:1,bridge,...song,...(url.endsWith('/artwork')?{available:true,mime:'image/png',image}:{})},headers});
 });
 await p.goto(prefix+'theater.html?tech=1285#text=元の主題&axes=font&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=640;const x=c.getContext('2d');x.fillStyle='#16324f';x.fillRect(0,0,640,640);x.fillStyle='#e0a030';x.fillRect(0,0,640,240);return c.toDataURL().split(',')[1]});
 await p.click('#musicSettings');assert.deepEqual(asked,[],'nothing is asked before the choice');
 const text=()=>p.locator('#musicStatus').textContent();
 // A program of before says what is missing.
 bridge=3;await p.click('#sourceSpotify');await p.waitForFunction(()=>document.querySelector('#musicStatus').textContent.includes('v4に更新'));assert(await p.locator('#musicSetup').isVisible());assert(await p.locator('#youtubeSetup').isHidden());
 bridge=4;asked.length=0;await p.click('#musicRetry');await p.waitForFunction(()=>current.state.text==='夜の回廊'&&current.state.subtitle==='架空の四人');assert.equal(await text(),'接続済み · 再生中');
 await p.click('[data-album-bg=image-half]');await p.waitForFunction(()=>current.state.jacketBack>0&&/^half\.\d+\.640$/.test(current.state.jacketLayout)&&!musicTextPending);
 await p.click('[data-music-preset=time]');await p.waitForFunction(()=>musicTimeDriven&&current.state.time===20);song={...song,position:120};await p.waitForFunction(()=>current.state.time===120);
 // Lyrics of one's own follow the position of the app, forwards and back.
 await p.click('[data-music-tab=lyrics]');await p.locator('#lyricsFile').setInputFiles({name:'a.lrc',mimeType:'text/plain',buffer:Buffer.from('[00:00.00] 窓の朝\n[01:00.00] 青い遠景\n[02:00.00] 静かな地平')});
 await p.waitForFunction(()=>current.state.lyricVisual?.line==='静かな地平');song={...song,position:70};await p.waitForFunction(()=>current.state.lyricVisual?.line==='青い遠景',null,{timeout:12000});
 await p.click('#lyricsClear');await p.waitForFunction(()=>!current.state.lyricVisual&&current.state.text==='夜の回廊');await p.click('[data-music-tab=apple]');
 // The buttons reach Spotify, and Music is left alone.
 await p.click('#closeMusic');const toggle=p.locator('#musicPlayPause');assert.equal(await toggle.getAttribute('aria-label'),'Spotify 一時停止');await toggle.click();await p.waitForFunction(()=>document.querySelector('#musicPlayPause').ariaLabel==='Spotify 再生');await toggle.click();await p.waitForFunction(()=>document.querySelector('#musicPlayPause').ariaLabel==='Spotify 一時停止');await p.click('#musicNext');await p.waitForFunction(()=>!document.querySelector('#musicNext').disabled);assert.deepEqual(commands,['pause','play','next']);
 // An advertisement leaves the work alone; then the next song.
 song={...song,id:'spotify:ad:1',title:'広告',artist:'広告主',position:1,duration:30};await p.waitForTimeout(2300);assert.equal(await p.evaluate(()=>current.state.text),'夜の回廊');
 song={...song,id:'spotify:track:b',title:'朝の階段'};await p.waitForFunction(()=>current.state.text==='朝の階段');
 assert(asked.every(u=>u.startsWith('/v1/spotify/')),asked.join());
 // From one player to another, and back to the keyboard.
 await p.click('#musicSettings');asked.length=0;await p.click('#sourceMusic');await p.waitForFunction(()=>document.querySelector('#musicStatus').textContent.includes('Musicアプリの起動'));assert.equal(await p.locator('#sourceSpotify').getAttribute('aria-pressed'),'false');assert(asked.every(u=>u==='/v1/now-playing'));
 await p.click('#sourceManual');await p.waitForTimeout(300);asked.length=0;await p.waitForTimeout(1300);assert.deepEqual(asked,[]);
 await p.setViewportSize({width:360,height:740});assert.equal(await p.evaluate(()=>{const c=document.querySelector('#musicPanel .panel-content');return c.scrollWidth>c.clientWidth}),false);
 if(process.env.SHOW)await p.screenshot({path:process.env.SHOW});
 assert.deepEqual(errors,[]);console.log('Spotify: old program, song, jacket, time, controls, advertisement and change of player passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
