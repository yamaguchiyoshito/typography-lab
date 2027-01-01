// The real extension in a real browser, between Theater and a stand-in for
// YouTube on a server of this machine. Names and addresses are the real ones.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),os=require('node:os'),https=require('node:https'),{execFileSync}=require('node:child_process');
const docs=path.resolve(__dirname,'../../docs'),home=fs.mkdtempSync(path.join(os.tmpdir(),'theater-youtube-'));
const site='https://yamaguchiyoshito.github.io/typography-lab/',watch='https://www.youtube.com/watch?v=';
const videoPage=`<!doctype html><title>(3) x - YouTube</title><div id="movie_player"><video></video><a class="ytp-prev-button" style="display:none">p</a><button class="ytp-next-button">n</button></div><script>
 const v=document.querySelector('video'),rate=8000;window.songs=[];
 function sound(s){const b=new DataView(new ArrayBuffer(44+rate*s)),t=(o,x)=>[...x].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));t(0,'RIFF');b.setUint32(4,36+rate*s,1);t(8,'WAVEfmt ');b.setUint32(16,16,1);b.setUint16(20,1,1);b.setUint16(22,1,1);b.setUint32(24,rate,1);b.setUint32(28,rate,1);b.setUint16(32,1,1);b.setUint16(34,8,1);t(36,'data');b.setUint32(40,rate*s,1);for(let i=0;i<rate*s;i++)b.setUint8(44+i,128+Math.sin(i/6)*20);return URL.createObjectURL(new Blob([b.buffer],{type:'audio/wav'}))}
 window.load=async s=>{navigator.mediaSession.metadata=new MediaMetadata({title:s.title,artist:s.artist,album:s.album||'',artwork:s.artwork});v.src=sound(s.seconds||200);await v.play()};
 document.querySelector('.ytp-next-button').onclick=()=>load(songs.shift());
</script>`;
(async()=>{let context,server;try{
 execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','2','-subj','/CN=test','-keyout',home+'/k.pem','-out',home+'/c.pem'],{stdio:'ignore'});
 const pictures={},asked=[];
 server=https.createServer({key:fs.readFileSync(home+'/k.pem'),cert:fs.readFileSync(home+'/c.pem')},(req,res)=>{
   const url=new URL(req.url,'https://'+req.headers.host);
   if(url.hostname==='www.youtube.com'||url.hostname==='music.youtube.com')return res.writeHead(200,{'content-type':'text/html; charset=utf-8'}).end(videoPage);
   // The browser itself fetches the small one for its media keys.
   if(url.hostname!=='yamaguchiyoshito.github.io'){if(/maxres|hq720|sddefault/.test(url.pathname))asked.push(url.hostname+url.pathname);const p=pictures[url.pathname];return p?res.writeHead(200,{'content-type':'image/png'}).end(p):res.writeHead(404).end()}
   const file=path.join(docs,decodeURIComponent(url.pathname.slice('/typography-lab/'.length)));
   if(!file.startsWith(docs+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
   res.writeHead(200,{'content-type':{'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'}[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const extension=path.join(docs,'tools/youtube-bridge');
 const open=extra=>chromium.launchPersistentContext(path.join(home,extra?'with':'without'),{channel:process.env.CHROMIUM_PATH?undefined:'chromium',executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,viewport:{width:1100,height:850},ignoreHTTPSErrors:true,
   args:['--no-sandbox','--no-proxy-server','--ignore-certificate-errors','--autoplay-policy=no-user-gesture-required','--host-resolver-rules=MAP * 127.0.0.1:'+server.address().port,...extra]});
 const errors=[];
 context=await open(['--disable-extensions-except='+extension,'--load-extension='+extension]);
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.goto(site+'theater.html?tech=1285#text=元の主題&axes=font&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);

 // Three pictures: a still of 16:9, one with black bars, and a jacket between margins.
 const make=(w,h,kind)=>p.evaluate(([w,h,kind])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=kind==='bars'?'#000':'#f2c500';x.fillRect(0,0,w,h);
   if(kind==='bars'){x.fillStyle='#1c6e8c';x.fillRect(0,h/8,w,h*3/4)}x.fillStyle='#b3261e';x.fillRect(w*.4,h*.4,w*.2,h*.2);if(kind==='album'){x.fillStyle='#16324f';x.fillRect((w-h)/2,0,h,h)}return c.toDataURL().split(',')[1]},[w,h,kind]).then(s=>Buffer.from(s,'base64'));
 pictures['/vi/aaaaaaaaaaa/maxresdefault.jpg']=await make(1280,720,'still');pictures['/vi/bbbbbbbbbbb/hqdefault.jpg']=await make(480,360,'bars');pictures['/vi/ccccccccccc/maxresdefault.jpg']=await make(1280,720,'album');pictures['/jacket=w544']=await make(544,544,'still');
 const still=id=>[{src:'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg',sizes:'480x360'}];

 // Nothing is asked before the choice. Then: no video yet, and the first one.
 const first=()=>p.locator('#musicStatus').textContent();await p.click('#musicSettings');assert.equal(await p.evaluate(()=>document.querySelector('#sourceYoutube').getAttribute('aria-pressed')),'false');
 await p.click('#sourceYoutube');await p.waitForFunction(()=>document.querySelector('#musicStatus').textContent.includes('動画の再生を待っています'));assert(await p.locator('#musicSetup').isHidden());
 const tab=await context.newPage();await tab.goto(watch+'aaaaaaaaaaa');
 await tab.evaluate(art=>load({title:'【MV】架空の歌手 - 夜を渡る風 (Official Video)',artist:'Some Label',artwork:art}),still('aaaaaaaaaaa'));await p.bringToFront();
 await p.waitForFunction(()=>current.state.text==='夜を渡る風'&&current.state.subtitle==='架空の歌手',null,{timeout:15000});assert.equal(await first(),'接続済み · 再生中');
 assert.deepEqual(asked,[],'no picture before it is wanted');

 await p.click('[data-album-bg=album-discs]');await p.waitForFunction(()=>document.querySelector('#musicArtStatus').textContent==='ジャケット解析済み'&&current.state.background==='album-discs');
 assert.deepEqual(asked,['i.ytimg.com/vi/aaaaaaaaaaa/maxresdefault.jpg']);
 const shape=()=>p.evaluate(()=>{const i=document.querySelector('#musicArtPreview');return [i.naturalWidth,i.naturalHeight]});await p.waitForFunction(()=>document.querySelector('#musicArtPreview').naturalWidth>0);assert.deepEqual(await shape(),[1280,720]);

 // Whole and undistorted on the page.
 await p.click('[data-album-bg=image-plate]');await p.waitForFunction(()=>current.state.jacketBack>0&&/^plate/.test(current.state.jacketLayout)&&!musicTextPending);
 // Type may take the yellow of the picture, so it is measured with another ink.
 const size=await p.evaluate(async()=>{const b=await requestRender({...current.state,ink:'#ffffff',bg:'#101522',spots:undefined},0,true),c=imageCanvas(b),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;b.close();let l=1e9,r=0,t=1e9,e=0;for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-242)+Math.abs(d[i+1]-197)+d[i+2]<24){const x=i/4%c.width,y=Math.floor(i/4/c.width);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);e=Math.max(e,y)}return (r-l+1)/(e-t+1)});
 assert(Math.abs(size-16/9)<.05,'whole picture '+size);
 // The plans know its shape, the link keeps it, and a record is not offered.
 assert(/^plate\.\d+\.1280x720$/.test(await p.evaluate(()=>current.state.jacketLayout)));assert(await p.locator('[data-album-bg=image-sleeve]').isHidden());
 await p.click('[data-album-bg=album-radial]');await p.waitForFunction(()=>current.state.background==='album-radial');

 // The time follows, also where the video was wound to, while its tab is hidden.
 await p.click('[data-music-preset=time]');await p.waitForFunction(()=>musicTimeDriven&&current.state.time>0&&current.state.time<60);await tab.evaluate(()=>{document.querySelector('video').currentTime=120});await p.waitForFunction(()=>current.state.time>=120&&current.state.time<150);

 // Lyrics of one's own follow the video, back as well.
 await p.click('[data-music-tab=lyrics]');await p.locator('#lyricsFile').setInputFiles({name:'a.lrc',mimeType:'text/plain',buffer:Buffer.from('[00:00.00] 窓の朝\n[01:00.00] 青い遠景\n[02:00.00] 静かな地平')});
 await p.waitForFunction(()=>current.state.lyricVisual?.line==='静かな地平');await tab.evaluate(()=>{document.querySelector('video').currentTime=70});await p.waitForFunction(()=>current.state.lyricVisual?.line==='青い遠景',null,{timeout:12000});
 await p.click('#lyricsClear');await p.waitForFunction(()=>!current.state.lyricVisual);await p.click('[data-music-tab=apple]');

 // Pause and go on from Theater.
 await p.click('#closeMusic');const toggle=p.locator('#musicPlayPause');assert.equal(await toggle.getAttribute('aria-label'),'YouTube 一時停止');await toggle.click();
 await tab.waitForFunction(()=>document.querySelector('video').paused);await p.waitForFunction(()=>document.querySelector('#musicPlayPause').ariaLabel==='YouTube 再生');await toggle.click();await tab.waitForFunction(()=>!document.querySelector('video').paused);

 // An advertisement leaves the work alone; then the next video, black bars cut.
 await tab.evaluate(art=>{document.querySelector('#movie_player').className='ad-showing';songs.push({title:'今だけ半額',artist:'広告主',artwork:[],seconds:15},{title:'架空「朝の光」MV',artist:'架空 Official Channel',artwork:art})},still('bbbbbbbbbbb'));
 await p.click('#musicNext');await tab.waitForFunction(()=>songs.length===1);await p.waitForTimeout(2300);assert.equal(await p.evaluate(()=>current.state.text),'夜を渡る風');
 await p.click('#musicNext');await tab.evaluate(()=>{document.querySelector('#movie_player').className=''});
 await p.waitForFunction(()=>current.state.text==='朝の光'&&current.state.subtitle==='架空');await p.waitForFunction(()=>document.querySelector('#musicArtPreview').naturalWidth===480);assert.deepEqual(await shape(),[480,270]);
 // Outside a playlist 'previous' begins again.
 await tab.evaluate(()=>{document.querySelector('video').currentTime=90});await p.click('#musicPrev');await tab.waitForFunction(()=>document.querySelector('video').currentTime<20);

 // A video made from an album is its jacket alone. YouTube Music has it square,
 // and the video which was started last is the one which counts.
 await tab.evaluate(art=>load({title:'第七番',artist:'室内合奏団 - Topic',artwork:art}),still('ccccccccccc'));
 await p.waitForFunction(()=>current.state.text==='第七番'&&current.state.subtitle==='室内合奏団');await p.waitForFunction(()=>document.querySelector('#musicArtPreview').naturalWidth===720);assert.equal(await p.evaluate(()=>document.querySelector('[data-album-bg=image-sleeve]').hidden),false);assert.deepEqual(await shape(),[720,720]);
 const music=await context.newPage();await music.goto('https://music.youtube.com/watch?v=ddddddddddd');await music.evaluate(()=>load({title:'Quiet - Hours',artist:'Mira Oda',album:'Rooms',artwork:[{src:'https://lh3.googleusercontent.com/jacket=w544',sizes:'544x544'}]}));await p.bringToFront();
 await p.waitForFunction(()=>current.state.text==='Quiet - Hours'&&current.state.subtitle==='Mira Oda');await p.waitForFunction(()=>document.querySelector('#musicArtPreview').naturalWidth===544);
 await music.close();await p.waitForFunction(()=>current.state.text==='第七番');

 // The link carries words and colours, but no address of a video or picture.
 const link=await p.evaluate(()=>theaterUrl());assert(!/youtube|ytimg|ccccccccccc/.test(link));
 if(process.env.SHOW){await p.click('#musicSettings');await p.waitForTimeout(600);await p.screenshot({path:process.env.SHOW})}
 // Another page may not ask the extension, and manual input ends the asking.
 await p.evaluate(()=>document.querySelector('#sourceManual').click());await p.evaluate(()=>{window.heard=0;addEventListener('message',e=>{if(e.data?.type==='theater-youtube-ask')heard++})});await p.waitForTimeout(1500);assert.equal(await p.evaluate(()=>heard),0);
 const other=await context.newPage();await other.goto(site+'lab.html');assert.equal(await other.evaluate(()=>new Promise(r=>{addEventListener('message',e=>{if(e.data?.type==='theater-youtube-answer')r('answered')});postMessage({type:'theater-youtube-ask',id:1,ask:'now-playing'},location.origin);setTimeout(r,1200,'silent')})),'silent');
 await context.close();

 // Without the extension it says so, and the way to it is at hand.
 context=await open([]);const q=await context.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(site+'theater.html#play=0');await q.waitForFunction(()=>typeof current!=='undefined'&&current!==null);await q.click('#musicSettings');await q.click('#sourceYoutube');
 await q.waitForFunction(()=>document.querySelector('#musicStatus').textContent.includes('拡張機能を追加'));const archive=await q.evaluate(async()=>(await fetch(document.querySelector('#youtubeSetup a').href)).status);assert.equal(archive,200);
 // Names of videos.
 const names=await q.evaluate(()=>[['米津玄師 - Lemon','Kenshi Yonezu 米津玄師'],['夜を渡る風／架空 feat. 誰か【Official Music Video】','Label'],['Bohemian Rhapsody','QueenVEVO'],['How it works - a visual guide','Science'],['(Official Video)','Z']].map(([title,artist])=>{const s=TheaterYoutube.song({title,artist});return s.title+'|'+s.artist}));
 assert.deepEqual(names,['Lemon|米津玄師','夜を渡る風|架空 feat. 誰か','Bohemian Rhapsody|Queen','How it works - a visual guide|Science','(Official Video)|Z']);
 assert.deepEqual(errors,[]);console.log('YouTube: extension, names, pictures, time, controls, advertisement, several tabs, privacy and missing extension passed');
}finally{await context?.close();server?.close();fs.rmSync(home,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exit(1)});
