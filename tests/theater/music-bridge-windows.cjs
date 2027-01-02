// The program for Windows. Its answers to the page are tried in any PowerShell, with a
// made-up player. On a real Windows it is started as with a double click, and reads a
// song which another program puts into the media controls.
const {spawn,spawnSync}=require('node:child_process'),assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),os=require('node:os');
const file=path.resolve(__dirname,'../../docs/tools/music-bridge.cmd'),origin='https://yamaguchiyoshito.github.io',source=fs.readFileSync(file,'utf8');
const shells=[process.env.POWERSHELL,...process.platform==='win32'?['powershell']:[],'pwsh'].filter(Boolean),shell=shells.find(s=>spawnSync(s,['-NoProfile','-Command','1']).status===0);
const wait=ms=>new Promise(r=>setTimeout(r,ms)),folder=fs.mkdtempSync(path.join(os.tmpdir(),'bridge-'));
const ask=(url,{method='GET',headers={},body}={})=>new Promise((resolve,reject)=>{const q=http.request({host:'127.0.0.1',port:8765,path:url,method,agent:false,headers:{Origin:origin,...headers}},r=>{const parts=[];r.on('data',d=>parts.push(d));r.on('end',()=>{const text=Buffer.concat(parts).toString();resolve({status:r.statusCode,headers:r.headers,data:text?JSON.parse(text):null})})});q.setTimeout(15000,()=>q.destroy(Error('no answer')));q.on('error',reject);q.end(body)});
const press=(player,command,more={})=>ask('/v1/'+player+'control',{method:'POST',headers:{'Content-Type':'application/json',...more},body:typeof command==='string'?JSON.stringify({command}):command.raw});
const up=async run=>{let said='';for(const s of [run.stdout,run.stderr])s.on('data',d=>said+=d);for(let i=0;i<120;i++){if(run.exitCode!==null)break;try{await ask('/v1/now-playing');return}catch{}await wait(250)}throw Error('not started: '+said)};
const end=run=>process.platform==='win32'?spawnSync('taskkill',['/pid',run.pid,'/t','/f']):run.kill();
(async()=>{
 assert(source.split('\n').slice(0,-1).every(l=>l.endsWith('\r')),'cmd.exe needs the line ends of Windows');
 if(!shell){console.log('Windows bridge: line ends valid. No PowerShell here; GitHub tries the rest');return}
 // ---- With a made-up player
 const script=path.join(folder,'made-up.ps1');
 fs.writeFileSync(script,'\ufeff'+`$env:THEATER_BRIDGE_TEST='1'
. ([ScriptBlock]::Create([IO.File]::ReadAllText('${file.replace(/'/g,"''")}',[Text.Encoding]::UTF8)))
$dash=[char]0x2014
$n=Split-Names '遠くの街' "架空の楽団 $dash 夜の標本" ''; if("$($n.artist)|$($n.album)" -cne '架空の楽団|夜の標本'){throw 'names'}
$n=Split-Names 'A' "B $dash C" 'D'; if("$($n.artist)|$($n.album)" -cne "B $dash C|D"){throw 'names with an album'}
if((Get-Position 10 200 3 $true 1) -ne 13 -or (Get-Position 10 200 3 $false 1) -ne 10 -or (Get-Position 199 200 9 $true 1) -ne 200 -or (Get-Position 5 200 1e10 $true 1) -ne 5){throw 'position'}
$script:looks=0;$script:covers=0;$script:album='夜の標本'
function Read-Player($Player){$script:looks++;@{state='playing';title='遠くの街の灯り "A"';artist=$Player.App;album=$script:album;id='';duration=200;position=$script:looks}}
function Read-Cover($Player){$script:covers++;if($script:covers -lt 4){,[byte[]](0x89,0x50,0x4e,0x47,1,1,1,1)}else{,[byte[]](0xff,0xd8,0xff,1,1,1,1,1)}}
function Invoke-Command-Of($Player,$Command){if($Command -eq 'previous'){@{ok=$false;reason='not-running'}}else{$script:album='別の'+$Command;@{ok=$true;state=''}}}
Start-Bridge`);
 let run=spawn(shell,['-NoProfile','-ExecutionPolicy','Bypass','-File',script]);
 try{
  await up(run);
  const song=(await ask('/v1/now-playing'));assert.equal(song.status,200);assert.equal(song.headers['access-control-allow-origin'],origin);assert.equal(song.headers['cache-control'],'no-store');
  assert.equal(song.data.title,'遠くの街の灯り "A"');assert.equal(song.data.artist,'Apple Music');assert.equal(song.data.version,1);assert.equal(song.data.bridge,4);assert(!('image' in song.data));
  assert.equal((await ask('/v1/spotify/now-playing')).data.artist,'Spotify');
  // A connection which says nothing keeps nobody waiting.
  const silent=require('node:net').connect(8765,'127.0.0.1');await new Promise(r=>silent.on('connect',r));const from=Date.now();
  const many=await Promise.all(Array.from({length:8},()=>ask('/v1/now-playing')));assert(Date.now()-from<2500);assert(new Set(many.map(r=>r.data.position)).size<=3,'at most one look a second');silent.destroy();
  for(const [url,options] of [['/v1/now-playing',{headers:{Origin:'https://example.com'}}],['/v1/now-playing',{headers:{Origin:'null'}}],['/v1/now-playing',{headers:{Host:'example.com:8765'}}],['/v1/other',{}],['/',{}],['/v1/control',{}],['/v1/now-playing',{method:'POST'}]])assert.equal((await ask(url,options)).status,403,url+JSON.stringify(options));
  const before=await ask('/v1/spotify/control',{method:'OPTIONS',headers:{'Access-Control-Request-Method':'POST'}});assert.equal(before.status,204);assert.equal(before.headers['access-control-allow-private-network'],'true');assert.equal(before.headers['access-control-allow-headers'],'Content-Type');
  assert.equal((await ask('/v1/control',{method:'OPTIONS',headers:{'Access-Control-Request-Method':'PUT'}})).status,403);
  for(const raw of ['{"command":"quit"}','{"command":"play","x":1}','play','{"command":"play"}'.padEnd(200)])assert.equal((await press('',{raw})).status,400,raw);
  assert.equal((await press('','play',{'Content-Type':'text/plain'})).status,415);
  let cover=await ask('/v1/artwork');assert.deepEqual([cover.data.available,cover.data.mime,cover.data.album],[true,'image/png','夜の標本']);
  // The next album: its cover is late, and the old one is not taken for it.
  assert.equal((await press('','next')).status,200);cover=await ask('/v1/artwork');assert.deepEqual([cover.data.available,cover.data.mime,cover.data.album],[true,'image/jpeg','別のnext']);
  assert.deepEqual([(await press('','previous')).status,(await press('','previous')).data.reason],[409,'not-running']);
 }finally{end(run)}
 if(process.platform!=='win32'){console.log('Windows bridge: names, position, one look a second, late covers, commands, other sites and hosts refused');return}
 await wait(1000);await real();
 console.log('Windows bridge: made-up player, and a song, its cover and the four commands through the media controls of Windows');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(folder,{recursive:true,force:true}));
// Chrome plays a tone under the name of a song, and stands in for the Spotify app: a
// copy of the program looks for its name instead. All between the two is Windows.
async function real(){
 const {chromium}=require('playwright'),copy=path.join(folder,'music bridge (1).cmd'),as=source.replace("Session = 'Spotify'","Session = 'Chrome'");assert.notEqual(as,source);fs.writeFileSync(copy,as);
 const site=http.createServer((q,r)=>{r.setHeader('content-type','text/html; charset=utf-8');r.end('<!doctype html><title>Song</title>')});await new Promise(r=>site.listen(0,'127.0.0.1',r));
 const exe=[process.env.ProgramFiles,process.env['ProgramFiles(x86)']].map(d=>path.join(d,'Google/Chrome/Application/chrome.exe')).find(fs.existsSync);
 const chrome=spawn(exe,['--remote-debugging-port=9333','--user-data-dir='+path.join(folder,'chrome'),'--no-first-run','--no-default-browser-check','--autoplay-policy=no-user-gesture-required','http://127.0.0.1:'+site.address().port]);
 const run=spawn('cmd.exe',['/d','/s','/c','""'+copy+'""'],{windowsVerbatimArguments:true});let browser;
 try{
  for(let i=0;i<60&&!browser;i++)browser=await chromium.connectOverCDP('http://127.0.0.1:9333').catch(()=>wait(500));
  let p;for(let i=0;i<40&&!p;i++){p=browser.contexts()[0].pages().find(p=>p.url().startsWith('http://127.0.0.1'));await wait(250)}
  await p.evaluate(async()=>{const rate=8000,n=rate*200,b=new Uint8Array(44+n),v=new DataView(b.buffer),t=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));t(0,'RIFF');v.setUint32(4,36+n,true);t(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate,true);v.setUint16(32,1,true);v.setUint16(34,8,true);t(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)b[44+i]=128+40*Math.sin(i/6);
   const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#16324f';x.fillRect(0,0,512,512);x.fillStyle='#e0a030';x.fillRect(0,0,512,200);
   window.done=[];window.audio=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));audio.volume=.2;const m=navigator.mediaSession,cover=c.toDataURL();
   window.sing=title=>m.metadata=new MediaMetadata({title,artist:'架空の楽団 \u2014 夜の標本',artwork:[{src:cover,sizes:'512x512',type:'image/png'}]});
   for(const a of ['play','pause','previoustrack','nexttrack'])m.setActionHandler(a,()=>{done.push(a);if(a==='play')audio.play();if(a==='pause')audio.pause();if(a==='nexttrack')sing('朝の階段')});
   await audio.play();sing('遠くの街の灯り');audio.currentTime=40});
  await up(run);
  const now=async ok=>{let r;for(let i=0;i<30;i++){r=(await ask('/v1/spotify/now-playing')).data;if(ok(r))return r;await wait(500)}throw Error('last answer: '+JSON.stringify(r)+' names: '+spawnSync('powershell',['-NoProfile','-Command',"$env:THEATER_BRIDGE_TEST=1;. ([ScriptBlock]::Create([IO.File]::ReadAllText('"+copy+"')));(Get-Manager).GetSessions()|%{$_.SourceAppUserModelId+' '+$_.GetPlaybackInfo().PlaybackStatus}"]).stdout)};
  const a=await now(r=>r.title==='遠くの街の灯り'&&r.state==='playing'&&r.position>=39);console.log('Windows says',JSON.stringify(a));
  assert.deepEqual([a.artist,a.album,a.id],['架空の楽団','夜の標本','']);assert(Math.abs(a.duration-200)<1);
  await wait(2500);const b=await now(()=>true),real=await p.evaluate(()=>audio.currentTime);assert(b.position>a.position+1.5&&Math.abs(b.position-real)<1.5,'position '+b.position+' of '+real);
  const cover=(await ask('/v1/spotify/artwork')).data;assert(cover.available&&cover.image.length>200,JSON.stringify(cover).slice(0,200));console.log('Cover',cover.mime,cover.image.length);
  assert.equal((await ask('/v1/now-playing')).data.state,'not-running','the other app is left alone');
  for(const [command,action,ok] of [['pause','pause',r=>r.state==='paused'],['play','play',r=>r.state==='playing'],['next','nexttrack',r=>r.title==='朝の階段'],['previous','previoustrack',()=>true]]){assert.equal((await press('spotify/',command)).status,200,command);await now(ok);await p.waitForFunction(a=>done.includes(a),action,{timeout:5000})}
 }finally{end(run);await browser?.close().catch(()=>{});end(chrome);site.close();await wait(1500)}
}
