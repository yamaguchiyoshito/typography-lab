// What is chosen by itself beside a jacket: grounds from a pale picture, faces
// and techniques which a title in Japanese stays readable in, and whole words.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:820}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',docs=path.resolve(__dirname,'../../docs');
 const title='遠視のコントラルト',song={version:1,bridge:3,state:'paused',id:'1',title,artist:'架空の楽団',album:'One',position:10,duration:100};let image='';
 await p.route(prefix+'**',route=>{const file=path.resolve(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return file.startsWith(docs+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''})});
 await p.route('http://127.0.0.1:8765/v1/**',route=>route.fulfill({json:route.request().url().endsWith('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':site}}));
 await p.goto(prefix+'theater.html?tech=1334#text=x&duration=60');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);

 // The share of each ground over many draws, by the lightness of the picture.
 const grounds=await p.evaluate(async()=>{
  const draw=async(...parts)=>{const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');let at=0;for(const [colour,share] of parts){x.fillStyle=colour;x.fillRect(0,at*300,300,301);at+=share}
   const profile=await TheaterMusicVisuals.imageProfile(await new Promise(r=>c.toBlob(r))),seen={};let least=99;
   for(let i=0;i<300;i++){const q=TheaterMusicVisuals.pagePalette(profile,i*.618034%1);seen[q.bg]=(seen[q.bg]||0)+1/300;least=Math.min(least,ArtDirection.contrast(q.ink,q.bg))}
   const light=c=>ArtDirection.contrast(c,'#000000')/21;
   return {kinds:Object.keys(seen).length,black:Object.entries(seen).reduce((n,[c,v])=>n+(light(c)<.06?v:0),0),pale:Object.entries(seen).reduce((n,[c,v])=>n+(light(c)>.4?v:0),0),grey:Object.keys(seen).every(c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return Math.max(...v)-Math.min(...v)<14}),seen,least}};
  return {pale:await draw(['#d9c8bb',.8],['#efc3bb',.1],['#a9b6cc',.1]),white:await draw(['#ffffff',.97],['#8a8a8a',.03]),dark:await draw(['#0a0808',.6],['#5b3320',.3],['#d9c3a6',.1]),
   lips:await draw(['#f9f9f7',.8],['#d5af79',.15],['#bd144f',.05]),spark:await draw(['#151013',.5],['#584c55',.46],['#dd3243',.04]),red:await draw(['#f2e2c0',.6],['#c81e1e',.4])};
 });
 assert(grounds.pale.kinds>=5&&grounds.pale.black<.06&&grounds.pale.pale>.7,JSON.stringify(grounds.pale));
 assert(grounds.white.black<.1&&grounds.white.grey,'no colour is made up: '+JSON.stringify(grounds.white));
 // A dark picture keeps the colours it had.
 assert.deepEqual(Object.keys(grounds.dark.seen).sort(),['#ebd4c9','#f9f0ed'],JSON.stringify(grounds.dark.seen));
 // A small red is an accent, and never the whole page. A large one may be.
 const full=g=>Object.keys(g.seen).filter(c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return Math.max(...v)-Math.min(...v)>110});
 assert.deepEqual([full(grounds.lips),full(grounds.spark)],[[],[]]);assert(full(grounds.red).length>0,JSON.stringify(grounds.red.seen));
 for(const g of Object.values(grounds))assert(g.least>=4.5,JSON.stringify(g));

 // A few strong dots on a dark green picture do not colour its page: the green
 // leads, and the dots come second.
 const led=await p.evaluate(()=>{const q=TheaterMusicVisuals.pagePalette({albumTone:'a2.5d37.080c097d887a6a.b2bf911e95923d.263224178d9e62.84946e167ba239.3a4a5b155d876f.2554cc09196726.e235bc07732e69.a76e1f05333f6e',dominant:'#080c09'},.2);return q.spots.split(',').map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)))});
 assert(led[0][1]>led[0][2]&&Math.max(...led[0])-Math.min(...led[0])<70&&led[1][0]>led[1][1]+90,JSON.stringify(led));

 // Lines begin at words beside a jacket, and only there.
 const broken=await p.frames().find(f=>f.url().includes('lab.html')).evaluate(()=>{const out={};wholeWords=true;for(const t of ['遠視のコントラルト','群青と薔薇の憂鬱','丸ノ内サディスティック','夜に駆ける','Space Exploration Disaster','ラブ・ストーリーは突然に'])out[t]=[swissSplit(t),metaRows(t,2)].map(v=>v?.map(s=>s.trim()).join('|'));wholeWords=false;return out});
 assert.deepEqual(broken['遠視のコントラルト'],['遠視の|コントラルト','遠視の|コントラルト']);
 assert.equal(broken['丸ノ内サディスティック'][0],'丸ノ内|サディスティック');
 for(const [t,rows] of Object.entries(broken))for(const r of rows)assert(!/Explora\||コント\||サディ\||\|[のはにーャュョッ]/.test(r||''),t+' '+r);

 // A Japanese title: only faces and techniques which keep its signs.
 image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#d9c8bb';x.fillRect(0,0,600,600);x.fillStyle='#a9b6cc';x.fillRect(60,60,200,120);return c.toDataURL().split(',')[1]});
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=image]');
 await p.waitForFunction(t=>current.state.text===t&&current.state.jacketLayout&&!musicTextPending,title);
 const drawn=await p.evaluate(()=>{const keep=settings.axes,from=current.rawState??current.state,listed=[...jacketOpenClose,...jacketOpenReach,...jacketOpenFigures];settings.axes=new Set(['tech','typography','layout','params','font','background']);
  const run=text=>{let s={...from,text};return Array.from({length:900},()=>s=musicArtworkPrepare({...generateRaw(s),text},true))},made=new Set([...artCompositions.values()].map(c=>c.tech));
  const every=run(from.text),latin=run('Space Exploration Disaster'),
   // Where the title is set plain, the technique is the ornament about it and need not be read.
   plain=s=>!jacketOrnaments[jacketLayoutParse(s._albumBg)?.ornament?.kind]?.letters,ja=every.filter(plain),en=latin.filter(plain);
  settings.axes=new Set(['tech']);const font=from.font,held=run(from.text).every(s=>s.font===font);settings.axes=keep;
  return {face:every.filter(s=>!japaneseFonts.has(s.font)).length,faces:new Set(ja.map(s=>s.font)).size,shut:ja.filter(s=>!jacketClocks.includes(s.tech)).filter(s=>!jacketReads(s.text,s.tech)||!made.has(s.tech)&&!listed.includes(s.tech)).map(s=>s.tech),techs:new Set(ja.map(s=>s.tech)).size,near:ja.filter(s=>!jacketClocks.includes(s.tech)).filter((s,i,ja)=>ja.slice(Math.max(0,i-8),i).some(q=>q.tech===s.tech)).length,
   enFaces:new Set(en.map(s=>s.font)).size,enTechs:new Set(en.map(s=>s.tech)).size,enGrid:en.filter(s=>jacketGrids.has(s.tech)).length,held,foreign:[...ja,...en].filter(s=>jacketForeign.has(s.tech)&&!jacketClocks.includes(s.tech)).length,clocks:[...ja,...en].filter(s=>jacketClocks.includes(s.tech)).length}});
 assert.equal(drawn.foreign,0,'no words or signs of their own');
 // The clocks show the time of the song, and come once in a while, in about one work of a hundred.
 assert(drawn.clocks>=1&&drawn.clocks<60,String(drawn.clocks));
 assert(drawn.face===0&&drawn.faces>=6&&drawn.shut.length===0&&drawn.techs>=120&&drawn.near<=16&&drawn.held,JSON.stringify(drawn));
 assert(drawn.enFaces>drawn.faces&&drawn.enTechs>=170&&drawn.enGrid===0,JSON.stringify(drawn));
 // Chosen by hand, every technique still draws.
 assert.equal(await p.evaluate(async()=>{const m=await requestRender({...current.state,tech:1471},320,true);const w=m.width;m.close();return w>0}),true);
 assert.deepEqual(errors,[]);console.log('Theater jackets with Japanese titles valid',JSON.stringify(drawn));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
