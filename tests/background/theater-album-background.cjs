const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1100,height:850}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',root=path.resolve(__dirname,'../../docs');
 let song={version:1,bridge:2,state:'playing',id:'1',title:'First',artist:'Artist',album:'First Album',position:10,duration:100},artData='',calls=0;
 await p.route(prefix+'**',async route=>{const file=path.resolve(root,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return file.startsWith(root+path.sep)&&fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404})});
 await p.route('http://127.0.0.1:8765/v1/**',async route=>{
   if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':site,'access-control-allow-methods':'GET','access-control-allow-private-network':'true'}});
   const art=route.request().url().endsWith('/artwork');if(art)calls++;return route.fulfill({json:art?{...song,available:true,mime:'image/png',image:artData}:song,headers:{'access-control-allow-origin':site,'cache-control':'no-store'}});
 });
 await p.goto(prefix+'theater.html?tech=1285#text=Original&axes=params&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 // Identical histograms with different spatial structure must not produce the same tone.
 const spatial=await p.evaluate(()=>{
   const cvs=document.createElement('canvas');cvs.width=cvs.height=64;const g=cvs.getContext('2d');
   const samples=[false,true].map(reverse=>{g.fillStyle='#122743';g.fillRect(0,0,64,64);g.fillStyle='#e89f45';g.fillRect(reverse?39:0,0,25,64);return TheaterMusicVisuals.analyze(g.getImageData(0,0,64,64).data,64,64)});
   const [a,b]=samples.map(v=>albumToneDecode(v.albumTone));const c=document.createElement('canvas');c.width=240;c.height=150;const ctx=c.getContext('2d');
   const frames=samples.map(v=>{paintAlbumBackground('album-field',{c:ctx,W:240,H:150,a:1,s:1,seed:321,fg:'#ffffff',bg:'#122743'},v.albumTone);return c.toDataURL()});
   const legacy=albumToneEncode([{color:[18,39,67],weight:1}],.1);
   return {sameColors:JSON.stringify(a.entries.map(({color,weight})=>({color,weight})))===JSON.stringify(b.entries.map(({color,weight})=>({color,weight}))),differentTone:samples[0].albumTone!==samples[1].albumTone,differentFrame:frames[0]!==frames[1],legacy:albumToneDecode(legacy).version,invalid:albumToneDecode('a2.0000.ff')};
 });
 assert.deepEqual(spatial,{sameColors:true,differentTone:true,differentFrame:true,legacy:1,invalid:null});
 // Drawn for the page it is on: an edge as sharp as the screen at any size, the
 // same design small and large, and each colour with its share of the page.
 const drawn=await p.evaluate(()=>{
   const shot=(id,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.scale(w/240,h/150);paintAlbumBackground(id,{c:x,W:240,H:150,a:1,s:1,seed:321,fg:'#fff8df',bg:'#374057'},albumPreviewTone);return c};
   return ['planes','strata','contours','mosaic','radial','spectrum','veil','discs'].flatMap(name=>[[2880,1800],[1400,2450]].map(([w,h])=>{
     const big=shot('album-'+name,w,h),small=shot('album-'+name,w/5,h/5),d=big.getContext('2d').getImageData(0,0,w,h).data;let edges=0,soft=0;
     const at=(x,y,k)=>d[(y*w+x)*4+k],step=(x,y,X,Y)=>Math.abs(at(x,y,0)-at(X,Y,0))+Math.abs(at(x,y,1)-at(X,Y,1))+Math.abs(at(x,y,2)-at(X,Y,2));
     for(const turn of [0,1])for(let line=40;line<(turn?w:h)-40;line+=37)for(let q=8;q<(turn?h:w)-8;q++){
       const s=(a,b)=>turn?step(line,a,line,b):step(a,line,b,line);
       // Most of a change over eight pixels has to happen within two.
       const all=s(q-4,q+4);if(all<70)continue;edges++;if(Math.max(...[-4,-3,-2,-1,0,1,2].map(k=>s(q+k,q+k+2)))>=all*.55)continue;
       // A line which hardly slopes is judged across, not along.
       const r=(a,b)=>turn?step(a,q,b,q):step(q,a,q,b),over=r(line-4,line+4);if(over<70||Math.max(...[-4,-3,-2,-1,0,1,2].map(k=>r(line+k,line+k+2)))<over*.55)soft++;
     }
     const c=document.createElement('canvas');c.width=48;c.height=48;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(big,0,0,48,48);const A=x.getImageData(0,0,48,48).data;x.drawImage(small,0,0,48,48);const B=x.getImageData(0,0,48,48).data;
     let off=0;for(let i=0;i<A.length;i++)off+=Math.abs(A[i]-B[i])/A.length;return {name,w,edges,soft:soft/edges,off};
   }));
 });
 if(process.env.SHOW)console.log(drawn);
 for(const r of drawn){assert(r.edges>40,'edges '+JSON.stringify(r));assert(r.soft<.12,'sharp '+JSON.stringify(r));assert(r.off<4,'same design '+JSON.stringify(r))}
 // The two settings controllers are mutually exclusive and do not start music.
 await p.click('#settings');assert(await p.locator('#panel').isVisible());assert(!await p.locator('#musicPanel').isVisible());assert(!await p.locator('#sourceMusic').isVisible());await p.click('[data-general-tab=design]');assert(await p.locator('#word').isVisible());assert(!await p.locator('#durations').isVisible());await p.click('#musicSettings');assert(!await p.locator('#panel').isVisible());assert(await p.locator('#musicPanel').isVisible());await p.click('[data-music-tab=lyrics]');assert(await p.locator('#lyricsEnabled').isVisible());assert(!await p.locator('#sourceMusic').isVisible());await p.click('[data-music-tab=audio]');assert(await p.locator('#audioSystem').isVisible());await p.click('[data-music-tab=apple]');assert(await p.locator('#sourceMusic').isVisible());await p.click('#closeMusic');assert.equal(calls,0);
 const arts=await p.evaluate(()=>[0,1].map(variant=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');for(let y=0;y<8;y++)for(let n=0;n<8;n++){x.fillStyle='hsl('+((variant*137+n*35+y*11)%360)+' '+(48+y*6)+'% '+(15+n*8)+'%)';x.fillRect(n*8,y*8,8,8)}return c.toDataURL('image/png').split(',')[1]}));artData=arts[0];
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.waitForFunction(()=>current.state.text==='First');assert.equal(calls,0);
 await p.click('[data-album-bg=album-field]');await p.waitForFunction(()=>current.state.background==='album-field'&&!!albumToneDecode(current.state.bgTone));assert.equal(calls,1);
 if(process.env.SHOW)await p.screenshot({path:process.env.SHOW.replace('.png','-album4-theater-desktop.png')});
 // A page is light or dark with the technique. Places and amounts are of the picture.
 const shape=tone=>tone.split('.').map((e,i)=>i>1?e.slice(6):e).join('.');
 const first=await p.evaluate(()=>({tone:current.state.bgTone,profile:albumToneDecode(current.state.bgTone),url:theaterUrl(),link:labUrl(current.state),images:screen.toDataURL()}));assert.equal(first.profile.version,2);assert.equal(first.profile.entries.length,12);assert(first.profile.entries.every(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.spread)));assert(first.profile.entries.every(e=>e.weight>0));assert(first.url.includes('bgTone=')&&!first.url.includes(artData));
 const images=[first.images];for(const id of ['album-pigment','album-atmosphere','album-planes','album-strata','album-veil','album-contours','album-current','album-horizon','album-mosaic','album-radial','album-spectrum','album-flute','album-discs','album-weave']){await p.click('[data-album-bg='+id+']');await p.waitForFunction(id=>current.state.background===id,id);images.push(await p.evaluate(()=>screen.toDataURL()));assert.equal(shape(await p.evaluate(()=>current.state.bgTone)),shape(first.tone))}assert.equal(new Set(images).size,15);
 await p.click('[data-album-bg=random]');await p.waitForFunction(()=>new URLSearchParams(location.hash.slice(1)).get('albumBgMode')==='random'&&albumBackgroundIds.has(current.state.background));
 await p.waitForFunction(()=>!musicTextPending);const randomFirst=await p.evaluate(()=>current.state.jacketLayout||current.state.background);
 await p.click('#closeMusic');await p.click('#next');await p.waitForFunction(old=>(current.state.jacketLayout||current.state.background)!==old&&albumBackgroundIds.has(current.state.background),randomFirst);
 const randomNext=await p.evaluate(()=>({id:current.state.jacketLayout||current.state.background,url:theaterUrl(),tone:current.state.bgTone}));
 assert.equal(new URLSearchParams(new URL(randomNext.url).hash.slice(1)).get('albumBgMode'),'random');assert.equal(shape(randomNext.tone),shape(first.tone));
 await p.waitForTimeout(1200);assert.equal(await p.evaluate(()=>current.state.jacketLayout||current.state.background),randomNext.id);
 await p.click('#musicSettings');await p.click('[data-album-bg=album-veil]');await p.waitForFunction(()=>current.state.background==='album-veil');
 await p.click('#closeMusic');await p.click('#next');await p.waitForFunction(()=>!advanceBusy&&history.length>1);assert.equal(shape(await p.evaluate(()=>current.state.bgTone)),shape(first.tone));
 artData=arts[1];song={...song,id:'2',title:'Second',album:'Second Album'};
 await p.waitForFunction(old=>current.state.text==='Second'&&current.state.bgTone&&current.state.bgTone!==old,first.tone,{timeout:15000});assert(calls>=2);
 const second=await p.evaluate(()=>({tone:current.state.bgTone,url:theaterUrl(),link:labUrl(current.state)}));
 // The URL carries only compact color statistics, reproduces the background,
 // and never contains raw artwork or creates a new local connection.
 assert(second.tone.length<200);assert(!second.url.includes(artData));
 await p.click('#musicSettings');await p.click('[data-album-bg=off]');await p.waitForFunction(()=>!albumBackgroundIds.has(current.state.background));assert.equal(await p.evaluate(()=>current.state.bgTone),undefined);
 await p.goto(second.url);await p.waitForFunction(()=>typeof current!=='undefined'&&current?.state.bgTone!==undefined&&current.state.bgTone===new URLSearchParams(location.hash.slice(1)).get('bgTone'));assert.equal(await p.evaluate(()=>current.state.bgTone),second.tone);assert.equal(await p.evaluate(()=>playing),false);
 await p.goto(second.link);await p.waitForFunction(()=>currentBackground?.tone===new URLSearchParams(location.hash.slice(1)).get('bgTone'));assert.equal(await p.evaluate(()=>currentBackground.tone),second.tone);
 await p.setViewportSize({width:390,height:844});await p.goto(second.url);await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);await p.click('#musicSettings');if(process.env.SHOW)await p.screenshot({path:process.env.SHOW.replace('.png','-album4-theater-mobile.png')});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);console.log('Album backgrounds: 12 weighted tones, 15 distinct images, track change, random sequence, off, private URLs and Lab restore passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
