// The page inside the Mac app: the same files, with mac/shell.js before them.
// The music comes from the app, no address is called, and links lead to the web.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),os=require('node:os'),{execFileSync}=require('node:child_process');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const home='https://app.test/',docs=path.resolve(__dirname,'../../docs'),mac=path.resolve(__dirname,'../../mac'),errors=[],outside=[];
 const words=JSON.parse(fs.readFileSync(path.join(mac,'words.json'),'utf8')),columns=['en','ko','zh-Hant','zh-HK'];
 const open=async(address,language)=>{
  const p=await browser.newPage({viewport:{width:1200,height:760}});p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith(home)&&!/^(blob|data):/.test(r.url()))outside.push(r.url())});
  await p.route(home+'**',route=>{const file=path.join(docs,decodeURIComponent(new URL(route.request().url()).pathname));return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''})});
  const icon=fs.readFileSync(path.join(mac,'icon.png')).toString('base64');
  await p.addInitScript(icon=>{window.asked=[];window.song={id:'1',title:'遠くの街の灯り',artist:'架空の楽団',album:'夜の標本'};
   window.webkit={messageHandlers:{theater:{postMessage:async m=>{asked.push(m);if(!('ask' in m))return true;const all={version:1,bridge:4,state:'playing',position:3,duration:90,...song};
    if(window.refuse)return refuse;return [m.command==='next'?409:200,JSON.stringify(m.ask.endsWith('artwork')?{...all,available:true,mime:'image/png',image:icon}:m.command?{...all,ok:m.command!=='next'}:all)]}}}}},icon);
  // The app gives it to the outer page alone.
  const given=language?'window.theaterWords='+JSON.stringify({language,words:Object.fromEntries(Object.entries(words).map(([k,v])=>[k,v[Math.min(columns.indexOf(language),v.length-1)]]))})+';':'';
  await p.addInitScript({content:'if(window===top){'+given+fs.readFileSync(path.join(mac,'shell.js'),'utf8')+'}'});await p.goto(address);return p;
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
 // The whole screen, no figures, one way of going on, and no Art Direction at first.
 const fixed=await p.evaluate(()=>({format:current.state.format,figure:current.state.silhouette,mode:settings.mode,art:artMode,timed:musicTimeDriven,axes:[...settings.axes].sort().join()}));
 assert.deepEqual(fixed,{format:'screen',figure:'none',mode:'random',art:'free',timed:false,axes:'background,font,layout,palette,params,tech,typography'});
 await p.click('#closeMusic');await p.click('#settings');
 assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#axes label')].filter(e=>e.offsetParent).map(e=>e.textContent)),['文字表現','フォント','文字組み','レイアウト','パラメータ','配色','背景']);
 for(const id of ['#modeChoices','#allAxes'])assert.equal(await p.locator(id).isVisible(),false,id);
 await p.click('[data-general-tab=design]');assert(await p.locator('#word').isVisible());assert(await p.locator('#theaterArtDirection').isVisible());
 // One direction, and the works after it stay in it. Or another with every work.
 await p.click('[data-art-mode=fixed]');await p.waitForFunction(()=>!artDirectionUpdating&&artMode!=='free');await p.selectOption('#theaterArtDirection select','swiss');await p.waitForFunction(()=>!artDirectionUpdating&&artMode==='swiss');
 // Each has the jacket, or is a page of type alone in its colours.
 const turn=async n=>{const seen=[];for(let i=0;i<n;i++){await p.evaluate(()=>{window.was=current;return advance(1,true)});await p.waitForFunction(()=>current!==was,null,{timeout:45000});seen.push(await p.evaluate(()=>[current.state.artDirection,current.state.jacketBack>0||artCoverTechs.has(current.state.tech)&&!!current.state.bgTone]))}return seen};
 assert.deepEqual(await turn(3),Array(3).fill(['swiss',true]));
 await p.evaluate(()=>syncTheaterUrl());const swiss=await open(await p.evaluate(()=>location.href));await swiss.waitForFunction(()=>typeof current!=='undefined'&&current?.state.artDirection==='swiss'&&artMode==='swiss',null,{timeout:30000});await swiss.close();
 await p.click('[data-art-mode=random]');await p.waitForFunction(()=>!artDirectionUpdating&&artMode==='random');assert(new Set((await turn(5)).map(v=>v[0])).size>1);
 assert(await p.evaluate(()=>jacketReads(current.state.text,current.state.tech)));
 const shown=await p.evaluate(()=>[current.state.artDirection,document.querySelector('#theaterArtDirection select').value]);assert.equal(shown[0],shown[1]);
 await p.click('[data-art-mode=fixed]');await p.waitForFunction(id=>!artDirectionUpdating&&artMode===id&&current.state.artDirection===id,shown[0]);
 // A lamp is on a dark page, whatever the jacket.
 await p.selectOption('#theaterArtDirection select','neon');await p.waitForFunction(()=>!artDirectionUpdating&&artMode==='neon');
 for(let i=0;i<4;i++){await turn(1);assert(await p.evaluate(()=>parseInt(current.state.bg.slice(3,5),16)<90&&current.state.artDirection==='neon'),'neon ground')}
 await p.click('[data-art-mode=free]');await p.waitForFunction(()=>!artDirectionUpdating&&artMode==='free');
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
 assert.deepEqual(await old.evaluate(()=>[base.format,base.silhouette,settings.mode,artMode,[...settings.axes].join(),document.querySelector('#musicJacketInk').checked]),['screen','none','random','random','tech',false]);
 // The other player answers for itself, and is the one of next time.
 await p.evaluate(()=>{asked.length=0;song={...song,id:'spotify:track:3',title:'朝の階段'}});await p.click('#sourceSpotify');await p.waitForFunction(()=>current.state.text===song.title&&!musicTextPending&&asked.filter(m=>m.ask?.startsWith('spotify/')).length>2);
 // From the first question to Spotify on, no other player is asked.
 assert(await p.evaluate(()=>{const all=asked.filter(m=>m.ask).map(m=>m.ask.startsWith('spotify/'));return all.slice(all.indexOf(true)).every(Boolean)}));assert.equal(await p.locator('.music-source-heading h2').textContent(),'再生アプリ');
 await p.click('[data-album-bg=image]');await p.waitForFunction(()=>current.state.jacketBack>0&&!musicTextPending);
 await p.reload();await p.waitForFunction(()=>typeof current!=='undefined'&&current?.state.text==='遠くの街の灯り');assert.equal(await p.locator('#sourceSpotify').getAttribute('aria-pressed'),'true');
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);assert.deepEqual(await p.evaluate(()=>asked.filter(m=>m.fault)),[]);

 // The other languages: no Japanese is left on the page, nothing runs out of its
 // button, and a song keeps its name.
 const left=p=>p.evaluate(()=>{const kana=/[\u3040-\u30ff]|[\u4e00-\u9fff]/,out=[];
  for(const e of document.querySelectorAll('body *')){if(!e.checkVisibility({visibilityProperty:true})||e.closest('#musicTrack,#musicMeta,#localFontList,script,style,option')||e.matches('#favoriteList .favorite-row>button:first-child'))continue;
   for(const n of e.childNodes)if(n.nodeType===3&&n.data.trim())out.push(n.data.trim());
   for(const a of ['aria-label','title','placeholder'])if(e.getAttribute(a))out.push(e.getAttribute(a))}
  return [...new Set(out)].filter(t=>kana.test(t))});
 const wide=p=>p.evaluate(()=>[...document.querySelectorAll('.panel button,.panel h2,.panel label')].filter(e=>e.checkVisibility({visibilityProperty:true})&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.textContent.trim()));
 const Chinese=new Set(Object.values(words).flatMap(v=>v.slice(2))),fits=(list,language)=>list.filter(t=>/[\u3040-\u30ff]/.test(t)||!language.startsWith('zh')||Object.hasOwn(words,t)&&!Chinese.has(t));
 // The name of any font can come up, the one in use is told in the settings.
 const fontNames=require('node:vm').runInNewContext(fs.readFileSync(path.join(docs,'js/core/local-font-family.js'),'utf8')+';fontPresetGroups.flatMap(g=>g[1].map(r=>r[1]))');
 assert.deepEqual([...fontNames].filter(t=>/[\u3040-\u30ff\u4e00-\u9fff]/.test(t)&&!Object.hasOwn(words,t)),[]);
 const directions=require('node:vm').runInNewContext(fs.readFileSync(path.join(docs,'js/art/art-directions.js'),'utf8')+';[...artDirectionGroups,...artDirections.map(d=>d.name)]');
 assert.deepEqual([...directions].filter(t=>/[\u3040-\u30ff\u4e00-\u9fff]/.test(t)&&!Object.hasOwn(words,t)),[]);
 await Promise.all(columns.map(async language=>{
  const q=await open(home+'theater.html',language),clean=async where=>{assert.deepEqual(fits(await left(q),language),[],language+' '+where);assert.deepEqual(await wide(q),[],language+' too wide '+where)};
  await q.waitForFunction(()=>typeof current!=='undefined'&&current?.state.text===song.title&&current.state.jacketBack&&!musicTextPending,null,{timeout:45000});
  const shot=async name=>{if(process.env.SHOT)await q.screenshot({path:process.env.SHOT.replace('.png','-'+language+'-'+name+'.png')})};
  await q.click('#musicSettings');await clean('music');await shot('music');
  for(const b of await q.evaluate(()=>[...document.querySelectorAll('[data-album-bg]')].filter(e=>e.offsetParent).map(e=>e.dataset.albumBg))){await q.evaluate(b=>document.querySelector('[data-album-bg="'+b+'"]').click(),b);await clean(b)}
  assert.equal(await q.locator('#musicTrack').textContent(),'遠くの街の灯り — 架空の楽団');
  for(const refuse of [[200,'{"version":1,"bridge":4,"state":"stopped"}'],[200,'{"version":1,"bridge":4,"state":"not-running"}'],[403,'{}'],[503,'{}']]){await q.evaluate(r=>{window.refuse=r},refuse);await q.waitForTimeout(2300);await clean('answer '+refuse)}
  await q.evaluate(()=>{window.refuse=null});await q.click('#closeMusic');
  await q.click('#settings');await clean('playback');await shot('playback');await q.evaluate(()=>{for(const r of document.querySelectorAll('#panel input[type=range]')){r.value=r.min;r.dispatchEvent(new Event('input',{bubbles:true}))}});await clean('fastest');
  await q.click('[data-general-tab=design]');await clean('design');await q.click('[data-art-mode=random]');await q.waitForFunction(()=>!artDirectionUpdating&&artMode==='random',null,{timeout:45000});await clean('random');await shot('design');await q.click('[data-general-tab=playback]');await clean('random playback');await q.click('[data-general-tab=design]');await q.click('#close');
  await q.click('#library');await clean('no favourites');await q.keyboard.press('Escape');await q.click('#favorite');await q.click('#library');await clean('favourites');await shot('favourites');await q.keyboard.press('Escape');
  await q.click('#share');await clean('copied');
  // The help speaks of the menu, and of what the page says, in the same words.
  const say=k=>words[k][Math.min(columns.indexOf(language),words[k].length-1)],help=fs.readFileSync(path.join(mac,'languages',language+'.lproj/help.html'),'utf8');
  for(const k of ['ヘルプ','曲の操作を許可する…','Theaterの使い方','いま流れている曲を、一枚の絵に。'])assert(help.includes(say(k).replace('\'','’')),language+' help: '+k);
  assert(help.includes('lang="'+language+'"')&&!/[\u3040-\u30ff]/.test(help));assert.match(fs.readFileSync(path.join(mac,'languages',language+'.lproj/InfoPlist.strings'),'utf8'),/^NSAppleEventsUsageDescription = "[^"]+";\n$/);
  await q.close();
 }));
 for(const m of fs.readFileSync(path.join(mac,'Sources/AppDelegate.swift'),'utf8').matchAll(/"([^"\n]*[\u3040-\u30ff\u4e00-\u9fff][^"\n]*)"/g))assert(Object.hasOwn(words,m[1]),'menu: '+m[1]);
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);

 // The scripts are those of the bridge, and the app copies what the page loads.
 const folder=fs.mkdtempSync(path.join(os.tmpdir(),'theater-'));try{
  execFileSync('python3',['-B',path.join(mac,'scripts.py'),folder]);const names=fs.readdirSync(folder).sort();assert.deepEqual(names,['artwork-Music.txt','artwork-iTunes.txt','control-Spotify.txt','control.txt','now-Spotify.txt','now.txt']);
  for(const n of ['now.txt','control.txt','now-Spotify.txt','control-Spotify.txt'])new Function(fs.readFileSync(path.join(folder,n),'utf8'));
  assert(!fs.readFileSync(path.join(folder,'artwork-Music.txt'),'utf8').includes('APP_NAME'));
 }finally{fs.rmSync(folder,{recursive:true})}
 console.log('Mac app page: music from the app, no address called, web links and kept choices valid');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
