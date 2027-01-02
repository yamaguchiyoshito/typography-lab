// The page inside the app for iPad and iPhone: mac/shell.js and ios/touch.js before
// it. Only the work is seen, and a turned screen shows the same work, drawn anew.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const top=path.resolve(__dirname,'../..'),home='https://app.test/',errors=[],outside=[],read=f=>fs.readFileSync(path.join(top,f),'utf8');
 const p=await browser.newPage({viewport:{width:1180,height:820},hasTouch:true});p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(!r.url().startsWith(home)&&!/^(blob|data):/.test(r.url()))outside.push(r.url())});
 await p.route(home+'**',route=>{const file=path.join(top,'docs',decodeURIComponent(new URL(route.request().url()).pathname));return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''})});
 await p.addInitScript(icon=>{window.shownTitles=[];window.player={state:'stopped'};window.withCover=true;
  window.webkit={messageHandlers:{theater:{postMessage:async m=>{if(m.shown)shownTitles.push(m.shown);if(!m.ask)return true;const all={version:1,bridge:4,...player};
   return [200,JSON.stringify(m.ask==='artwork'?{...all,...withCover?{available:true,mime:'image/png',image:icon}:{available:false}}:all)]}}}}},fs.readFileSync(path.join(top,'mac/icon.png')).toString('base64'));
 await p.addInitScript({content:'if(window===top){'+read('mac/shell.js')+read('ios/touch.js')+'}'});await p.goto(home+'theater.html');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current,null,{timeout:30000});

 // No song yet: the app is told of nothing and keeps its own words on the screen.
 await p.waitForTimeout(1500);assert.deepEqual(await p.evaluate(()=>shownTitles),[]);
 const play=song=>p.evaluate(song=>{player={state:'playing',position:3,duration:90,album:'',...song}},song);
 await play({id:'1',title:'遠くの街の灯り',artist:'架空の楽団'});
 await p.waitForFunction(()=>shownTitles.length===1,null,{timeout:45000});assert.deepEqual(await p.evaluate(()=>[shownTitles[0],current.state.text,current.state.jacketBack>0]),['遠くの街の灯り — 架空の楽団','遠くの街の灯り',true]);
 const seen=()=>p.evaluate(()=>[...document.querySelectorAll('header,button,aside,#notice,#musicDock')].filter(e=>e.checkVisibility({visibilityProperty:true,opacityProperty:true})).map(e=>e.id||e.tagName));
 assert.deepEqual(await seen(),[]);

 // Turned, and the next one, and the one before: each fills the screen.
 const fills=()=>p.waitForFunction(()=>current?.bitmap&&Math.abs(current.bitmap.width/current.bitmap.height/(innerWidth/innerHeight)-1)<.02&&!musicTextPending&&!advanceBusy,null,{timeout:30000});
 const work=()=>p.evaluate(()=>{const {tech,seed,jacketLayout,font}=current.state;return JSON.stringify({tech,seed,jacketLayout,font})});
 await fills();const first=await work();await p.setViewportSize({width:820,height:1180});await fills();assert.equal(await work(),first);
 // As finely upright as on its side.
 assert.deepEqual(await p.evaluate(()=>[current.bitmap.width,current.bitmap.height].map(n=>Math.round(n/devicePixelRatio/20)*20)),[660,960]);
 await p.evaluate(()=>{window.before=current;document.getElementById('next').click()});await p.waitForFunction(()=>current!==before,null,{timeout:30000});await fills();
 await p.setViewportSize({width:852,height:393});await fills();
 await p.evaluate(()=>{window.before=current;document.getElementById('prev').click()});await p.waitForFunction(()=>current!==before,null,{timeout:30000});await fills();assert.equal(await work(),first);

 // A pause and the end of a list leave the work where it is.
 await play({id:'1',title:'遠くの街の灯り',artist:'架空の楽団',state:'paused'});await p.waitForTimeout(2200);await p.evaluate(()=>{player={state:'stopped'}});await p.waitForTimeout(2200);assert.equal(await work(),first);
 // A song without a cover comes as well.
 await p.evaluate(()=>{withCover=false});await play({id:'2',title:'Paper Moon Station',artist:'Imaginary Band'});
 await p.waitForFunction(()=>shownTitles.length===2,null,{timeout:45000});assert.equal(await p.evaluate(()=>current.state.text),'Paper Moon Station');assert.deepEqual(await seen(),[]);
 // The picture is handed over as a file.
 const [file]=await Promise.all([p.waitForEvent('download',{timeout:30000}),p.evaluate(()=>document.getElementById('png').click())]);assert.match(file.suggestedFilename(),/^Theater-.*\.png$/);
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);

 // The words of the app, but for those which only the Mac of its maker is told, are there in each language, and so is the reason for its question.
 const words=JSON.parse(read('mac/words.json')),app=path.join(top,'ios/App');
 for(const f of fs.readdirSync(app).filter(f=>f.endsWith('.swift')&&!['Check.swift','Notes.swift'].includes(f)))for(const m of fs.readFileSync(path.join(app,f),'utf8').matchAll(/"([^"\n]*[\u3040-\u30ff\u4e00-\u9fff][^"\n]*)"/g))assert(Object.hasOwn(words,m[1]),f+': '+m[1]);
 for(const l of ['en','ja','ko','zh-Hant','zh-HK'])assert.match(read('ios/App/languages/'+l+'.lproj/InfoPlist.strings'),/^NSAppleMusicUsageDescription = "[^"]+";\n$/);
 console.log('Touch app page: only the work is seen, turned works drawn anew, songs with and without cover valid');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
