// A work which shows a time shows that of the song, and the colours of a jacket
// without its picture carry clear letters, chosen as carefully as beside it.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const home='https://app.test/',docs=path.resolve(__dirname,'../../docs'),errors=[],p=await browser.newPage({viewport:{width:900,height:600}});p.on('pageerror',e=>errors.push(e.message));
 const serve=async p=>{await p.route(home+'**',route=>{const file=path.join(docs,new URL(route.request().url()).pathname);return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''})})};await serve(p);
 const song={version:1,bridge:4,state:'playing',id:'1',title:'月光',artist:'Imaginary Band',album:'x',position:97,duration:251};let image='';
 await p.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().endsWith('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await p.goto(home+'theater.html');await p.waitForFunction(()=>typeof current!=='undefined'&&current);
 // Half night, half white: a mean would be grey.
 image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#050505';x.fillRect(0,0,600,600);x.fillStyle='#fafafa';x.fillRect(0,300,600,300);x.fillStyle='#b9a24a';x.fillRect(420,40,120,120);return c.toDataURL().split(',')[1]});
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=image]');await p.waitForFunction(()=>current.state.text==='月光'&&current.state.jacketLayout&&!musicTextPending);
 // Until a clock comes up by itself.
 const found=await p.evaluate(()=>{const seen=new Set(),glitches=ArtDirection.activeProfiles.find(v=>v.id==='glitch').compositions.map(v=>v.tech??artCompositions.get(v).tech);let s=current.rawState,clock=null,glitch=0;for(let i=0;i<400||!clock&&i<3000;i++){s=musicArtworkPrepare(generateRaw(s),true);const z=musicTransform(s);if(i<400&&glitches.includes(z.tech))glitch++;if(z.clock){clock??=[s,z];if(['cross','veil'].includes(jacketLayoutParse(z.jacketLayout).id)||!jacketClocks.includes(z.tech))throw Error('clock')}else if(!jacketReads(z.text,z.tech)&&!jacketTechsFor(z.text,true).includes(z.tech)&&!jacketTechsFor(z.text,false).includes(z.tech))seen.add(z.tech)}return {clock,glitch,odd:[...seen]}});
 // Glitch comes up in about 8 of 100 works.
 assert(found.glitch>10&&found.glitch<65,'glitch '+found.glitch);
 assert(found.clock,'no clock in 3000 works');assert.deepEqual(found.odd,[]);assert.equal(found.clock[1].clock,251);assert(Math.abs(found.clock[1].time-97)<6,String(found.clock[1].time));
 const show=()=>p.evaluate(async([rawState])=>{const state=musicTransform(rawState);display({state,rawState,bitmap:await requestRender(state,0,true)},false)},found.clock);
 await show();const time=()=>p.evaluate(()=>current.state.time);
 song.position=180;await p.waitForFunction(()=>current.state.time>=180&&current.state.time<188,null,{timeout:8000});
 song.state='paused';song.position=183;await p.waitForFunction(()=>Math.abs(current.state.time-183)<.01,null,{timeout:8000});const held=await time();await p.waitForTimeout(1300);assert.equal(await time(),held);
 // The link keeps both, and another page shows them without the music.
 const link=await p.evaluate(()=>theaterUrl());assert.match(link,/clock=251/);const other=await browser.newPage();await serve(other);await other.goto(link.replace(/albumBgMode=[^&]*/,''));await other.waitForFunction(()=>typeof current!=='undefined'&&current);
 assert.deepEqual(await other.evaluate(()=>[current.state.clock,Math.floor(current.state.time)>=183]),[251,true]);assert.equal(await other.evaluate(()=>new URLSearchParams(new URL(labUrl(current.state)).hash.slice(1)).has('clock')),false);await other.close();
 // A time of its own stays where no song gives one.
 assert.equal(await p.evaluate(()=>musicTransform({...current.rawState,tech:1318}).clock),undefined);

 // Colours alone.
 song.state='playing';
 for(const id of ['album-contours','album-planes']){
  await p.evaluate(id=>document.querySelector('[data-album-bg="'+id+'"]').click(),id);await p.waitForFunction(id=>current.state.background===id&&!musicTextPending,id);
  const r=await p.evaluate(()=>{const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),ratio=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((a,b)=>b-a);return (x+.05)/(y+.05)};
   let s=current.rawState,worst=99,grey=0,dark=0;const techs=new Set(),odd=new Set();for(let i=0;i<300;i++){s=musicArtworkPrepare(generateRaw(s),true);const z=musicTransform(s);techs.add(z.tech);if(!jacketOverTechs.has(z.tech))odd.add(z.tech);for(const e of albumToneDecode(z.bgTone).entries)worst=Math.min(worst,ratio(rgb(z.ink),e.color));const L=lum(rgb(z.bg));if(L<.12)dark++;else if(L<.4)grey++;if(jacketGlows.has(z.tech)&&L>.12)odd.add('bright '+z.tech);if(!/^#[0-9a-f]{6},#[0-9a-f]{6}$/.test(z.spots))odd.add('spots')}
   return {worst,grey,dark,techs:techs.size,odd:[...odd]}});
  assert(r.worst>=4.5,id+' '+r.worst);assert.equal(r.grey,0);assert(r.dark>60&&r.dark<290,String(r.dark));assert(r.techs>=25,String(r.techs));assert.deepEqual(r.odd,[]);
 }
 // A glow fades into such a ground without a rim: no step where the hue begins to count.
 const frame=p.frames().find(f=>f.url().includes('lab.html'));
 const step=await frame.evaluate(()=>{const R=[120,120,119],F=[253,253,252],den=R.reduce((n,x,i)=>n+(F[i]-x)**2,0);let last=0,most=0;for(let i=0;i<=100;i++){const a=toneCoverage(120+i*.35,120-i*.1,119+i*1.2,R,F,den);most=Math.max(most,a-last);last=a}return most});
 assert(step<.08,String(step));assert.deepEqual(errors,[]);console.log('Clock of the song and colours without the picture valid');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
