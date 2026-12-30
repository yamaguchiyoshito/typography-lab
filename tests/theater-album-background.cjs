const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1100,height:850}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',root=path.resolve(__dirname,'../docs');
 let song={version:1,bridge:2,state:'playing',id:'1',title:'First',artist:'Artist',album:'First Album',position:10,duration:100},artData='',calls=0;
 await p.route(prefix+'**',async route=>{const file=path.resolve(root,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return file.startsWith(root+path.sep)&&fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404})});
 await p.route('http://127.0.0.1:8765/v1/**',async route=>{
   if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':site,'access-control-allow-methods':'GET','access-control-allow-private-network':'true'}});
   const art=route.request().url().endsWith('/artwork');if(art)calls++;return route.fulfill({json:art?{...song,available:true,mime:'image/png',image:artData}:song,headers:{'access-control-allow-origin':site,'cache-control':'no-store'}});
 });
 await p.goto(prefix+'theater.html?tech=1285#text=Original&axes=params&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const arts=await p.evaluate(()=>[0,1].map(variant=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');for(let y=0;y<8;y++)for(let n=0;n<8;n++){x.fillStyle='hsl('+((variant*137+n*35+y*11)%360)+' '+(48+y*6)+'% '+(15+n*8)+'%)';x.fillRect(n*8,y*8,8,8)}return c.toDataURL('image/png').split(',')[1]}));artData=arts[0];
 await p.click('#settings');await p.click('#sourceMusic');await p.waitForFunction(()=>current.state.text==='First');assert.equal(calls,0);
 await p.click('[data-album-bg=album-field]');await p.waitForFunction(()=>current.state.background==='album-field'&&!!albumToneDecode(current.state.bgTone));assert.equal(calls,1);
 const first=await p.evaluate(()=>({tone:current.state.bgTone,profile:albumToneDecode(current.state.bgTone),url:theaterUrl(),link:labUrl(current.state),images:screen.toDataURL()}));assert.equal(first.profile.entries.length,12);assert(first.profile.entries.every(e=>e.weight>0));assert(first.url.includes('bgTone=')&&!first.url.includes(artData));
 const images=[first.images];for(const id of ['album-pigment','album-atmosphere']){await p.click('[data-album-bg='+id+']');await p.waitForFunction(id=>current.state.background===id,id);images.push(await p.evaluate(()=>screen.toDataURL()));assert.equal(await p.evaluate(()=>current.state.bgTone),first.tone)}assert.equal(new Set(images).size,3);
 await p.click('#close');await p.click('#next');await p.waitForFunction(()=>history.length>1);assert.equal(await p.evaluate(()=>current.state.bgTone),first.tone);
 artData=arts[1];song={...song,id:'2',title:'Second',album:'Second Album'};
 await p.waitForFunction(old=>current.state.text==='Second'&&current.state.bgTone&&current.state.bgTone!==old,first.tone,{timeout:15000});assert(calls>=2);
 const second=await p.evaluate(()=>({tone:current.state.bgTone,url:theaterUrl(),link:labUrl(current.state)}));
 // The URL carries only compact color statistics, reproduces the background,
 // and never contains raw artwork or creates a new local connection.
 assert(second.tone.length<130);assert(!second.url.includes(artData));
 await p.click('#settings');await p.click('[data-album-bg=off]');await p.waitForFunction(()=>!albumBackgroundIds.has(current.state.background));assert.equal(await p.evaluate(()=>current.state.bgTone),undefined);
 await p.goto(second.url);await p.waitForFunction(()=>typeof current!=='undefined'&&current?.state.bgTone===undefined?false:current?.state.bgTone===new URLSearchParams(location.hash.slice(1)).get('bgTone'));assert.equal(await p.evaluate(()=>current.state.bgTone),second.tone);assert.equal(await p.evaluate(()=>playing),false);
 await p.goto(second.link);await p.waitForFunction(()=>currentBackground?.tone===new URLSearchParams(location.hash.slice(1)).get('bgTone'));assert.equal(await p.evaluate(()=>currentBackground.tone),second.tone);
 assert.deepEqual(errors,[]);console.log('Album backgrounds: 12 weighted tones, 3 distinct images, track change, random sequence, off, private URLs and Lab restore passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
