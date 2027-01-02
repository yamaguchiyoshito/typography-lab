// A page drawn whole as a cover while a song plays: no square and no background beside it,
// the tones of the jacket in it, two in step with the song, and the same from a link. One
// has the picture itself in its ground; a link, which carries no picture, has its tones.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[],context=await browser.newContext({viewport:{width:1000,height:700}}),p=await context.newPage();
 await context.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:204,body:''})});
 p.on('pageerror',e=>errors.push(e.message));await p.goto(site+'theater.html#play=0&duration=60');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null,null,{timeout:60000});
 const image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#1d3a5f';x.fillRect(0,0,600,600);x.fillStyle='#d8472b';x.fillRect(60,60,260,300);x.fillStyle='#f0e6d0';x.fillRect(380,300,160,240);return c.toDataURL().split(',')[1]});
 const title='月の裏の鏡',song={version:1,bridge:3,state:'paused',id:'1',title,artist:'作者名',album:'',position:97,duration:251};
 await p.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().includes('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=random]');
 await p.waitForFunction(t=>current.state.text===t&&(current.state.jacketLayout||current.state.bgTone)&&!musicTextPending,title);
 const seen=await p.evaluate(()=>{const bad=[],techs={},works=[];let s=current.rawState??current.state;
  for(let i=0;i<700;i++){s=musicArtworkPrepare(generateRaw(s),true);const own=artCoverTechs.has(s.tech);if(own!==(s._albumBg==='cover'))bad.push('beside a jacket: '+s.tech+' '+s._albumBg);if(!own)continue;
   const z=musicTransform(s);if(!techs[s.tech])works.push(s);techs[s.tech]=(techs[s.tech]||0)+1;
   if(z.jacketLayout||!!z.jacketBack!==(z.tech===1563)||z.jacket||z.bgStrength!==0||!albumToneDecode(z.bgTone)||z.layout!=='original'||!artCoverSuits(z.text,z.tech,z.subtitle)||(z.clock===251)!==[1559,1562].includes(z.tech))bad.push(JSON.stringify(z));
   if(musicArtworkPrepare(s).tech!==s.tech)bad.push('does not stay '+s.tech)}
  return {bad,techs,works}});
 assert.deepEqual(seen.bad,[]);assert.deepEqual(Object.keys(seen.techs),Array.from({length:12},(_,i)=>String(1556+i)));
 // The pixels come as text: a million numbers one by one take seconds.
 const look=async q=>Buffer.from(await q.evaluate(async()=>{const b=await requestRender({...current.state,time:97},300,true),x=new OffscreenCanvas(b.width,b.height).getContext('2d');x.drawImage(b,0,0);const d=x.getImageData(0,0,b.width,b.height).data;let text='';for(let i=0;i<d.length;i+=32768)text+=String.fromCharCode(...d.subarray(i,i+32768));return btoa(text)}),'base64');
 for(const raw of seen.works){
  await p.evaluate(async raw=>{const state=musicTransform(raw);display({state,rawState:raw,bitmap:await requestRender(state,0,true)},false)},raw);
  const here=await look(p),link=await p.evaluate(()=>theaterUrl()),other=await context.newPage();await other.goto(link);await other.waitForFunction(()=>typeof current!=='undefined'&&current);
  const there=await look(other);await other.close();assert.equal(here.length,there.length,raw.tech+' size');const length=Math.floor(here.length*(raw.tech===1563?.35:1));let off=0;for(let i=0;i<length;i++)if(Math.abs(here[i]-there[i])>24)off++;off/=length;assert(off<.01,raw.tech+' from a link: '+off);
 }
 assert.deepEqual(errors,[]);console.log('Pages drawn as a cover: colours of the jacket, in step with the song, the same from a link');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
