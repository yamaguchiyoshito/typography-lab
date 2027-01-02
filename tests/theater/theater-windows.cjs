// On Windows only what can answer there is offered: YouTube and the shelf, and no
// program for the Mac. Each page keeps within a window with scroll bars which take room.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url'),docs=path.resolve(__dirname,'../../docs');
const systems={Windows:'Windows NT 10.0; Win64; x64',Mac:'Macintosh; Intel Mac OS X 10_15_7'};
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,ignoreDefaultArgs:['--hide-scrollbars'],args:['--no-sandbox']});try{
 const errors=[],open=async(system,scale,viewport)=>{const c=await browser.newContext({viewport,deviceScaleFactor:scale,userAgent:'Mozilla/5.0 ('+systems[system]+') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'});c.on('weberror',e=>errors.push(e.error().message));return c};
 const at=f=>pathToFileURL(path.join(docs,f)).href;
 for(const system of ['Windows','Mac']){
  const c=await open(system,1.25,{width:1228,height:720}),p=await c.newPage();await p.goto(at('theater.html')+'#play=0&duration=60');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null,null,{timeout:40000});
  await p.click('#musicSettings');const mine=system==='Mac',seen=await p.evaluate(()=>Object.fromEntries(['sourceManual','sourceMusic','sourceSpotify','sourceYoutube','sourceShelf','musicSetup','youtubeSetup'].map(id=>[id,document.getElementById(id).checkVisibility()])));
  assert.deepEqual(seen,{sourceManual:true,sourceMusic:mine,sourceSpotify:mine,sourceYoutube:true,sourceShelf:true,musicSetup:mine,youtubeSetup:true},system);
  assert.equal((await p.locator('#musicDisconnected').textContent()).includes('Spotify'),mine);
  // There and back: what is not offered does not come up again.
  await p.click('#sourceShelf');await p.click('#sourceManual');assert.equal(await p.locator('#musicSetup').isVisible(),mine);
  await c.close();
 }
 const c=await open('Windows',1.5,{width:1280,height:600});
 await Promise.all(fs.readdirSync(docs).filter(f=>f.endsWith('.html')).map(async f=>{const p=await c.newPage();await p.goto(at(f));await p.waitForTimeout(1500);const over=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);assert(over<=0,f+' is '+over+' wider than its window');await p.close()}));
 assert.deepEqual(errors,[]);console.log('Windows: what is offered there, and every page within its window');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
