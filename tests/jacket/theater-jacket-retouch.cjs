// Techniques taken up again beside a jacket: letters without steps, the colours of the
// page alone, the time of the song, one kanji opened; and links from before as they were.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:700}}),docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[];p.on('pageerror',e=>errors.push(e.message));
 const serve=q=>q.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404,body:''})});await serve(p);
 const song={version:1,bridge:4,state:'playing',id:'1',title:'月の裏の鏡',artist:'Imaginary Band',album:'x',position:97,duration:251};let image='';
 await p.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().endsWith('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await p.goto(site+'theater.html');await p.waitForFunction(()=>typeof current!=='undefined'&&current);
 image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#8c1f16';x.fillRect(0,0,600,600);x.fillStyle='#f4e9da';x.fillRect(0,300,600,300);x.fillStyle='#2b5f8f';x.fillRect(420,40,120,120);return c.toDataURL().split(',')[1]});
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=image]');await p.waitForFunction(()=>current.state.text==='月の裏の鏡'&&current.state.jacketLayout&&!musicTextPending);
 // What comes up by itself.
 const drawn=await p.evaluate(()=>{const out={bad:[],techs:{}};
  for(const text of ['月の裏の鏡','遠視のコントラルト','さよなら','Space Exploration Disaster','Blue Train']){let s={...current.rawState,text};
   for(let i=0;i<350;i++){s=musicArtworkPrepare({...generateRaw(s),text},true);const place=jacketLayoutParse(s._albumBg),t=s.tech;if(!place)continue;
    const wrong=m=>out.bad.push([m,text,t,s._albumBg,s.layout,s.a].join(' '));
    if(jacketOpens.has(t)){const signs=Array.from(text),n=signs.length,at=s.a/100;if(!/\p{Script=Han}/u.test(signs[Math.round(at*(n-1))])||!/\p{Script=Han}/u.test(signs[Math.floor(at*n)]))wrong('sign')}
    if(jacketPanels.has(t)&&/drop/.test(place.paper))wrong('panel');if(!jacketStands(musicTransform(s)))wrong('place');if(jacketParts(text,t))wrong('length');
    if(jacketFine.has(t)!==(musicTransform(s).fine===1))wrong('fine');if([11,1083].includes(t)&&s.layout!=='original')wrong('setting')}
   out.techs[text]=[...jacketTechsFor(text,false).filter(t=>jacketReads(text,t)),...jacketClocks.filter(t=>!jacketParts(text,t)),...[...jacketOpens].filter(t=>jacketReads(text,t))]}
  return out});
 assert.deepEqual(drawn.bad,[]);const has=(text,list)=>list.filter(t=>!drawn.techs[text].includes(t));
 assert.deepEqual(has('月の裏の鏡',[11,1138,146,203,641,1255,90,147,154,298,373,374,1083,1453,1454,1455,1511,1512,1513,1514,1515]),[]);
 for(const text of ['遠視のコントラルト','さよなら','Space Exploration Disaster'])assert(![1511,1512,1513,1514,1515].some(t=>drawn.techs[text].includes(t)),text);
 assert(!drawn.techs['遠視のコントラルト'].includes(11)&&!drawn.techs['Space Exploration Disaster'].some(t=>[11,1083,1454].includes(t)));
 // As drawn: a technique in its own colours has those of the page, and only when it says so.
 const look=await p.evaluate(async()=>{
  // Nothing is taken from the work on the screen: it came up by chance, with its own seed and perhaps fine.
  const base={seed:321,text:'月の裏の鏡',subtitle:'',typography:'original',layout:'original',format:'album',font:'sans-serif',weight:'700',size:100,a:50,b:50,time:2,ink:'#101010',bg:'#f0f0f0',spots:'#505050,#707070',background:'album-field',bgTone:'a2.5d37.80808070807070.f0f0f070807060.10101030807050',jacketLayout:'plate.137.600'};
  const read=async s=>{const b=await requestRender({...base,...s},1400,true),c=document.createElement('canvas').getContext('2d');c.canvas.width=b.width;c.canvas.height=b.height;c.drawImage(b,0,0);const t=jacketPlan('plate',137,b.width,b.height,600).type;return c.getImageData(Math.ceil(t.x),Math.ceil(t.y),Math.floor(t.w),Math.floor(t.h))};
  const hue=d=>{let most=0;for(let i=0;i<d.data.length;i+=4)most=Math.max(most,Math.max(d.data[i],d.data[i+1],d.data[i+2])-Math.min(d.data[i],d.data[i+1],d.data[i+2]));return most};
  // The columns in which an edge lies: on a coarse grid they are few.
  const edges=d=>{const at=new Set();for(let y=0;y<d.height;y++)for(let x=1;x<d.width;x++)if(Math.abs(d.data[(y*d.width+x)*4]-d.data[(y*d.width+x-1)*4])>110)at.add(x);return at.size};
  const out={};for(const tech of [90,147,154,298,373,374,1083])out[tech]=[hue(await read({tech,fine:1})),hue(await read({tech}))];
  const same=async(a,b)=>{const [x,y]=[await read(a),await read(b)];return x.data.every((v,i)=>v===y.data[i])};
  // Where it drips is a matter of the seed: six of them, always the same, counted together.
  const finer=[0,0];for(let seed=1;seed<7;seed++){finer[0]+=edges(await read({tech:146,seed,fine:1}));finer[1]+=edges(await read({tech:146,seed}))}
  return {out,plain:await same({tech:1317},{tech:1317,fine:1}),steady:await same({tech:146,fine:1},{tech:146,fine:1}),finer}});
 for(const [tech,[fine,before]] of Object.entries(look.out)){assert(fine<=6,'own colour left in '+tech+': '+fine);/* the colours of 1083 come with its trail, after some frames */if(tech!=='1083')assert(before>40,tech+' had its own: '+before)}
 assert(look.plain&&look.steady);assert(look.finer[0]>look.finer[1]*1.4,'edges '+look.finer);
 // The time is that of the song, and the link keeps all of it.
 const told=await p.evaluate(async()=>{const rawState={...current.rawState,tech:1454,_albumBg:'plate.137',layout:'original',typography:'original'},s=musicTransform(rawState);display({state:s,rawState,bitmap:await requestRender(s,0,true)},false);return [s.clock,s.time]});assert.equal(told[0],251);assert(Math.abs(told[1]-97)<8,String(told));
 const link=await p.evaluate(async()=>{const rawState={...current.rawState,tech:374,_albumBg:'plate.137'},s=musicTransform(rawState);display({state:s,rawState,bitmap:await requestRender(s,0,true)},false);return [theaterUrl(),labUrl(s)]});
 assert.match(link[0],/fine=1/);assert(!/fine=/.test(link[1]));const other=await browser.newPage();await serve(other);
 for(const [url,fine] of [[link[0],1],[link[0].replace('&fine=1',''),undefined],[link[0].replace('tech=374','tech=1317'),undefined]]){await other.goto('about:blank');await other.goto(url.replace(/albumBgMode=[^&]*/,''));await other.waitForFunction(()=>typeof current!=='undefined'&&current);assert.equal(await other.evaluate(()=>current.state.fine),fine)}
 assert.deepEqual(errors,[]);console.log('Techniques taken up again: smooth, in the colours of the page, with the time of the song and one kanji opened passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
