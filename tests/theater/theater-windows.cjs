// Each system is offered its own program for Apple Music and Spotify. On Windows the
// frame which Spotify puts round its cover is taken away, and nothing else. Each page keeps within a window with scroll bars which take room.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url'),docs=path.resolve(__dirname,'../../docs');
const systems={Windows:'Windows NT 10.0; Win64; x64',Mac:'Macintosh; Intel Mac OS X 10_15_7'};
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,ignoreDefaultArgs:['--hide-scrollbars'],args:['--no-sandbox']});try{
 const errors=[],open=async(system,scale,viewport)=>{const c=await browser.newContext({viewport,deviceScaleFactor:scale,userAgent:'Mozilla/5.0 ('+systems[system]+') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'});c.on('weberror',e=>errors.push(e.error().message));return c};
 const at=f=>pathToFileURL(path.join(docs,f)).href;
 for(const system of ['Windows','Mac']){
  const c=await open(system,1.25,{width:1228,height:720}),p=await c.newPage();await p.goto(at('theater.html')+'#play=0&duration=60');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null,null,{timeout:40000});
  await p.click('#musicSettings');const mac=system==='Mac',links=()=>p.evaluate(()=>[...document.querySelectorAll('#musicSetup a')].filter(a=>a.checkVisibility()).map(a=>a.getAttribute('href')));
  for(const id of ['sourceManual','sourceMusic','sourceSpotify','sourceYoutube','sourceShelf'])assert(await p.locator('#'+id).isVisible(),id);
  await p.click('#musicSetup summary');const own=await links();assert.deepEqual(own,['./tools/music-bridge.'+(mac?'py':'cmd')]);assert(fs.existsSync(path.join(docs,own[0])));
  // The cover as Spotify gives it to Windows, a cover of that size without a frame, and one with plain sides of its own.
  const size=await p.evaluate(async()=>{const made=(kind)=>{const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');x.fillStyle=kind==='plain'?'#eee':'#122';x.fillRect(0,0,300,300);if(kind==='framed'){x.fillStyle='#c42';x.fillRect(33,0,234,234);x.fillStyle='#fff';x.fillRect(100,250,100,30)}if(kind==='full'){x.fillStyle='#c42';x.fillRect(0,0,300,200)}if(kind==='plain'){x.fillStyle='#c42';x.fillRect(90,90,120,120)}return c.toDataURL().split(',')[1]},kept=window.fetch,out={};let before='';
   window.fetch=async url=>new Response(JSON.stringify(String(url).includes('/spotify/')?{version:1,bridge:4,state:'playing',id:'',title:window.kind,artist:'架空の四人',album:window.kind,position:1,duration:200,...(String(url).endsWith('artwork')?{available:true,mime:'image/png',image:made(window.kind)}:{})}:{}),{status:200});
   document.querySelector('[data-music-tab=apple]')?.click();for(const kind of ['framed','full','plain']){window.kind=kind;if(kind==='framed'){document.getElementById('sourceSpotify').click();document.querySelector('[data-album-bg=image-half]').click()}
    const shown=document.querySelector('.music-art-row img');for(let i=0;i<100&&!(current.state.text===kind&&shown.src!==before&&shown.naturalWidth);i++)await new Promise(r=>setTimeout(r,100));before=shown.src;out[kind]=shown.naturalWidth}window.fetch=kept;return out});
  assert.deepEqual(size,{framed:mac?300:234,full:300,plain:300},system);
  await c.close();
 }
 const c=await open('Windows',1.5,{width:1280,height:600});
 await Promise.all(fs.readdirSync(docs).filter(f=>f.endsWith('.html')).map(async f=>{const p=await c.newPage();await p.goto(at(f));await p.waitForTimeout(1500);const over=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);assert(over<=0,f+' is '+over+' wider than its window');await p.close()}));
 assert.deepEqual(errors,[]);console.log('Windows: its own program, the frame round a cover, and every page within its window');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
