// The jacket as the ink of the type: opt-in, kept in this tab, legible on both
// grounds, and gone from everything which is shared or stored.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:820}}),errors=[],outside=[];
 p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',docs=path.resolve(__dirname,'../docs');
 let song={version:1,bridge:3,state:'paused',id:'1',title:'Night Wind',artist:'Artist A',album:'One',position:10,duration:100},image='';
 p.on('request',r=>{if(!r.url().startsWith(prefix)&&!r.url().startsWith('http://127.0.0.1:8765/v1/')&&!/^(blob|data):/.test(r.url()))outside.push(r.url())});
 await p.route(prefix+'**',route=>{
  const file=path.resolve(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));
  return file.startsWith(docs+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''});
 });
 await p.route('http://127.0.0.1:8765/v1/**',route=>route.fulfill({json:route.request().url().endsWith('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':site}}));
 await p.goto(prefix+'theater.html?tech=1317#text=Original&duration=2&axes=font');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const picture=colours=>p.evaluate(colours=>{const c=document.createElement('canvas');c.width=c.height=90;const x=c.getContext('2d');colours.forEach((v,i)=>{x.fillStyle=v;x.fillRect(i*90/colours.length,0,90,90)});return c.toDataURL().split(',')[1]},colours);
 // Near black, red, blue and near white: two of them vanish on some ground.
 image=await picture(['#05060a','#c8202c','#2040c0','#fbfaf2']);
 await p.click('#musicSettings');await p.click('#sourceMusic');
 await p.waitForFunction(()=>current.state.text==='Night Wind');
 assert.equal(await p.locator('#musicJacketInk').isVisible(),false);
 await p.click('[data-music-preset=album]');
 await p.waitForFunction(()=>document.querySelector('#musicArtStatus').textContent==='ジャケット解析済み'&&current.state.bg!=='#161b19');
 assert.equal(await p.locator('#musicJacketInk').isChecked(),false);
 assert.equal(await p.evaluate(()=>'jacket' in current.state),false,'off unless chosen');
 await p.locator('#musicJacketInk').check();await p.waitForFunction(()=>current.state.jacket===1);

 await p.evaluate(()=>{
  // Contrast with the ground and hues of the solid parts of the lettering.
  window.read=async(state,side=900)=>{
   const plain=await requestRender({...state,jacket:undefined,spots:undefined,ink:'#ffffff',bg:'#000000',background:'plain'},side,true),image=await requestRender(state,side,true);
   const mask=imageCanvas(plain).getContext('2d').getImageData(0,0,plain.width,plain.height).data,data=imageCanvas(image).getContext('2d').getImageData(0,0,image.width,image.height).data;
   plain.close();image.close();
   const light=(r,g,b)=>[r,g,b].reduce((s,v,i)=>{v/=255;return s+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0);
   const ground=light(...[1,3,5].map(i=>parseInt(state.bg.slice(i,i+2),16))),hues=new Set();let low=99,hash=0,outside=0;
   for(let i=0;i<data.length;i+=4){
    hash=Math.imul(hash^(data[i]<<16|data[i+1]<<8|data[i+2]),16777619);
    if(mask[i]===0&&[0,1,2].some(k=>Math.abs(data[i+k]-parseInt(state.bg.slice(1+2*k,3+2*k),16))>2))outside++;
    if(mask[i]<255)continue;
    const v=light(data[i],data[i+1],data[i+2]);low=Math.min(low,(Math.max(v,ground)+.05)/(Math.min(v,ground)+.05));
    hues.add([0,1,2].map(k=>data[i+k]>>5).join());
   }
   return {low,hues:hues.size,hash,outside};
  };
 });
 for(const [ink,bg] of [['#f4ead8','#101522'],['#22190f','#f4ead8'],['#ffffff','#6d556c']])for(const format of ['screen','phone','album']){
  const r=await p.evaluate(([ink,bg,format])=>read({...current.state,ink,bg,format,spots:undefined,background:'plain'}),[ink,bg,format]);
  assert(r.low>=2.9,'legible on '+bg+' '+format+': '+r.low);assert(r.hues>=4,'picture is visible on '+bg);assert.equal(r.outside,0,'ground stays clean');
 }
 // The background pattern stays behind the picture, whatever its tones.
 const through=await p.evaluate(async()=>{
  const s={...current.state,ink:'#fbfaf2',bg:'#101522',spots:undefined,background:'plain'},shot=async s=>{const b=await requestRender(s,900,true),d=imageCanvas(b).getContext('2d').getImageData(0,0,b.width,b.height).data;b.close();return d};
  const [a,b,m]=[await shot(s),await shot({...s,background:'split',bgStrength:65}),await shot({...s,jacket:undefined,ink:'#ffffff',bg:'#000000'})];let inked=0,behind=0;
  for(let i=0;i<a.length;i+=4){const d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);if(m[i]===255&&d>3)inked++;if(m[i]===0&&d>3)behind++}return {inked,behind};
 });
 assert.equal(through.inked,0);assert(through.behind>1000);
 // One state gives one image, before and after other work. Without the picture
 // the drawing is the ordinary one. Phototone receives it as its photograph.
 const same=await p.evaluate(async()=>{const s={...current.state},off={...s,jacket:undefined};const a=await read(s),b=await read(off);await read({...s,tech:1493});return [a.hash,(await read(s)).hash,b.hash,(await read(off)).hash,(await read({...s,tech:1492})).hash,(await read({...off,tech:1492})).hash,(await read({...s,jacket:99})).hash]});
 assert.equal(same[0],same[1]);assert.equal(same[2],same[3]);assert.notEqual(same[0],same[2]);assert.notEqual(same[4],same[5]);assert.equal(same[6],same[2]);
 // Art Direction, generic, arranged and hard-coloured techniques all take it.
 for(const tech of [1,33,400,1285,1302,1334,1384,1443,1449,1524]){
  const r=await p.evaluate(tech=>read({...current.state,tech,a:60,b:60}),tech);assert(r.hues>0,'technique '+tech);
 }

 // Nothing shared or stored knows the picture; the choice itself is kept.
 const url=await p.evaluate(()=>theaterUrl());assert.match(url,/jacketInk=1/);assert(!/[#&]jacket=/.test(url));
 assert(!/jacket/.test(await p.locator('#edit').getAttribute('href')));
 await p.click('#closeMusic');await p.click('#favorite');
 assert.equal(await p.locator('#favorite').getAttribute('aria-pressed'),'true');
 assert(!/jacket/.test(await p.evaluate(()=>localStorage.getItem('typography-theater-favorites-v1'))));
 for(const id of ['png','gif']){
  const [file]=await Promise.all([p.waitForEvent('download',{timeout:60000}),p.click('#'+id)]);
  assert(fs.statSync(await file.path()).size>2000);
 }
 // Next work keeps the picture; another album brings its own.
 const font=await p.evaluate(()=>current.state.font);await p.click('#next');await p.waitForFunction(f=>current.state.font!==f,font);
 assert.equal(await p.evaluate(()=>current.state.jacket),1);
 image=await picture(['#0a7a50','#f0c020']);song={...song,id:'2',title:'Second',album:'Two'};
 await p.waitForFunction(()=>current.state.text==='Second'&&current.state.jacket===2,null,{timeout:15000});
 // Back to manual input: the next work is drawn with plain ink again.
 await p.click('#musicSettings');await p.click('#sourceManual');await p.click('#closeMusic');
 const last=await p.evaluate(()=>current.state.font);await p.click('#next');await p.waitForFunction(f=>current.state.font!==f,last);
 assert.equal(await p.evaluate(()=>'jacket' in current.state),false);
 // A shared link restores the choice without connecting.
 const viewer=await browser.newPage();let calls=0;await viewer.route('http://127.0.0.1:8765/**',r=>{calls++;return r.abort()});
 await viewer.route(prefix+'**',route=>{const file=path.join(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''})});
 await viewer.goto(url);await viewer.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await viewer.locator('#musicJacketInk').isChecked(),true);assert.equal(calls,0);assert.equal(await viewer.evaluate(()=>'jacket' in current.state),false);
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);
 console.log('Theater jacket: opt-in, legible picture in the type on three grounds and formats, clean background, Phototone, PNG/GIF, album change and private links passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
