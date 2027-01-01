// The page inside the Mac app: the same files, with mac/shell.js before them.
// The music comes from the app, no address is called, and links lead to the web.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),os=require('node:os'),{execFileSync}=require('node:child_process');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const home='https://app.test/',docs=path.resolve(__dirname,'../docs'),mac=path.resolve(__dirname,'../mac'),errors=[],outside=[];
 const open=async address=>{
  const p=await browser.newPage({viewport:{width:1200,height:760}});p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith(home)&&!/^(blob|data):/.test(r.url()))outside.push(r.url())});
  await p.route(home+'**',route=>{const file=path.join(docs,decodeURIComponent(new URL(route.request().url()).pathname));return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''})});
  const icon=fs.readFileSync(path.join(mac,'icon.png')).toString('base64');
  await p.addInitScript(icon=>{window.asked=[];window.song={id:'1',title:'遠くの街の灯り',artist:'架空の楽団',album:'夜の標本'};
   window.webkit={messageHandlers:{theater:{postMessage:async m=>{asked.push(m);if(!('ask' in m))return true;const all={version:1,bridge:4,state:'playing',position:3,duration:90,...song};
    return [m.command==='next'?409:200,JSON.stringify(m.ask.endsWith('artwork')?{...all,available:true,mime:'image/png',image:icon}:m.command?{...all,ok:m.command!=='next'}:all)]}}}}},icon);
  // The app gives it to the outer page alone.
  await p.addInitScript({content:'if(window===top){'+fs.readFileSync(path.join(mac,'shell.js'),'utf8')+'}'});await p.goto(address);return p;
 };
 const p=await open(home+'theater.html');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current?.state.text===song.title&&current.state.jacketBack&&!musicTextPending,null,{timeout:30000});
 assert.equal(await p.locator('#musicStatus').textContent(),'接続済み · 再生中');
 await p.click('#musicSettings');
 for(const id of ['#sourceMusic','#sourceSpotify','[data-album-bg=image]','[data-album-bg=album-field]','#musicStatus'])assert(await p.locator(id).isVisible(),id);
 for(const id of ['#sourceManual','.music-palette-choice','#musicJacketInk','#musicComposition','#musicArtFile','#musicArtOptions .detail','#musicTimeStatus','[data-music-envelope=breath]','[data-music-preset=time]','[data-music-preset=fusion]','#sourceYoutube','#sourceShelf','#musicSetup','#youtubeSetup','[data-music-tab=lyrics]'])assert.equal(await p.locator(id).isVisible(),false,id);
 await p.evaluate(()=>{song={...song,id:'2',title:'Paper Moon Station'}});await p.waitForFunction(()=>current.state.text===song.title&&!musicTextPending);
 await p.click('#musicPlayPause');await p.waitForFunction(()=>asked.some(m=>m.ask==='control'&&m.command==='pause'));
 await p.click('#share');const link=await p.evaluate(()=>asked.findLast(m=>m.copy)?.copy);assert.match(link,/^https:\/\/yamaguchiyoshito\.github\.io\/typography-lab\/theater\.html/);
 // The whole screen, no figures, one way of going on, no Art Direction.
 const fixed=await p.evaluate(()=>({format:current.state.format,figure:current.state.silhouette,mode:settings.mode,art:artMode,timed:musicTimeDriven,axes:[...settings.axes].sort().join()}));
 assert.deepEqual(fixed,{format:'screen',figure:'none',mode:'random',art:'free',timed:false,axes:'background,font,layout,palette,params,tech,typography'});
 await p.click('#closeMusic');await p.click('#settings');
 assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#axes label')].filter(e=>e.offsetParent).map(e=>e.textContent)),['文字表現','フォント','文字組み','レイアウト','パラメータ','配色','背景']);
 for(const id of ['#modeChoices','#allAxes'])assert.equal(await p.locator(id).isVisible(),false,id);
 await p.click('[data-general-tab=design]');assert(await p.locator('#word').isVisible());assert.equal(await p.locator('#theaterArtDirection').isVisible(),false);
 if(process.env.SHOT){await p.click('[data-general-tab=playback]');await p.screenshot({path:process.env.SHOT})}
 await p.click('#close');await p.click('#musicSettings');if(process.env.SHOT)await p.screenshot({path:process.env.SHOT.replace('.png','-music.png')});
 // A request which is given up ends at once, as it does for the real fetch.
 assert.equal(await p.evaluate(()=>{const stop=new AbortController(),f=fetch('http://127.0.0.1:8765/v1/now-playing',{signal:stop.signal});stop.abort();return f.catch(e=>e.name)}),'AbortError');
 // The app keeps the address. A jacket which was turned off stays off.
 await p.click('[data-album-bg=off]');await p.waitForFunction(()=>!current.state.jacketBack&&!musicTextPending);await p.evaluate(()=>syncTheaterUrl());
 const again=await open(await p.evaluate(()=>location.href));
 await again.waitForFunction(()=>typeof current!=='undefined'&&current&&document.querySelector('#musicStatus').textContent==='接続済み · 再生中'&&!musicTextPending,null,{timeout:30000});
 assert.equal(await again.locator('[data-album-bg=image]').getAttribute('aria-pressed'),'false');
 // An address from before, or from the web, is brought to the same.
 const old=await open(home+'theater.html#format=poster&mode=media&artMode=random&silhouette=walk&jacketInk=1&axes=format,silhouette,tech');
 await old.waitForFunction(()=>typeof current!=='undefined'&&current);
 assert.deepEqual(await old.evaluate(()=>[base.format,base.silhouette,settings.mode,artMode,[...settings.axes].join(),document.querySelector('#musicJacketInk').checked]),['screen','none','random','free','tech',false]);
 // The other player answers for itself, and is the one of next time.
 await p.evaluate(()=>{asked.length=0;song={...song,id:'spotify:track:3',title:'朝の階段'}});await p.click('#sourceSpotify');await p.waitForFunction(()=>current.state.text===song.title&&!musicTextPending);
 assert(await p.evaluate(()=>asked.filter(m=>m.ask).slice(1).every(m=>m.ask.startsWith('spotify/'))));assert.equal(await p.locator('.music-source-heading h2').textContent(),'再生アプリ');
 await p.click('[data-album-bg=image]');await p.waitForFunction(()=>current.state.jacketBack>0&&!musicTextPending);
 await p.reload();await p.waitForFunction(()=>typeof current!=='undefined'&&current?.state.text==='遠くの街の灯り');assert.equal(await p.locator('#sourceSpotify').getAttribute('aria-pressed'),'true');
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);assert.deepEqual(await p.evaluate(()=>asked.filter(m=>m.fault)),[]);

 // The scripts are those of the bridge, and the app copies what the page loads.
 const folder=fs.mkdtempSync(path.join(os.tmpdir(),'theater-'));try{
  execFileSync('python3',['-B',path.join(mac,'scripts.py'),folder]);const names=fs.readdirSync(folder).sort();assert.deepEqual(names,['artwork-Music.txt','artwork-iTunes.txt','control-Spotify.txt','control.txt','now-Spotify.txt','now.txt']);
  for(const n of ['now.txt','control.txt','now-Spotify.txt','control-Spotify.txt'])new Function(fs.readFileSync(path.join(folder,n),'utf8'));
  assert(!fs.readFileSync(path.join(folder,'artwork-Music.txt'),'utf8').includes('APP_NAME'));
 }finally{fs.rmSync(folder,{recursive:true})}
 console.log('Mac app page: music from the app, no address called, web links and kept choices valid');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
