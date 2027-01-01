// Lines in the hues of the jacket and the initial: the jacket without its square, on
// plain paper, also in a link.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[],p=await(await browser.newContext({viewport:{width:1000,height:700}})).newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:204,body:''})});
 await p.goto(site+'theater.html#play=0&duration=60&text=Moonlight');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null,null,{timeout:60000});
 const signs=await p.evaluate(()=>Object.fromEntries(['月の裏の鏡','夜明けまで','Blue Train','The Night','It','さくらいろ','一二三','光','Étude'].map(t=>[t,jacketInitialsOf(t).join('')])));
 assert.deepEqual(signs,{'月の裏の鏡':'月裏鏡','夜明けまで':'夜明','Blue Train':'B','The Night':'N','It':'','さくらいろ':'','一二三':'','光':'','Étude':'É'});
 const seen=await p.evaluate(async()=>{
  const tone='a2.5d37.c8402a80807070.f0e6d070807060.1f5d9630807050',out=[],W=420;
  const data=async s=>{const b=await requestRender(s,W,true),x=new OffscreenCanvas(b.width,b.height).getContext('2d');x.drawImage(b,0,0);b.close();return x.getImageData(0,0,x.canvas.width,x.canvas.height)};
  for(const id of ['curtain','initial'])for(const format of ['screen','album','phone'])for(const [n,[ink,bg]] of [['#17120e','#f6efe2'],['#f3ece0','#14181f']].entries()){
   const seed=7+n*40,s={...current.state,tech:504,text:n?'月の裏の鏡':'Moonlight',typography:'original',layout:'original',format,background:'album-field',bgTone:tone,bgStrength:100,ink,bg,spots:undefined,jacket:undefined,jacketBack:undefined};
   const d=await data({...s,jacketLayout:id+'.'+seed+'.600'}),e=await data({...s,jacketLayout:id+'.'+seed+'.600'}),want=[1,3,5].map(i=>parseInt(bg.slice(i,i+2),16)),plan=jacketPlan(id,seed,d.width,d.height,600),box=plan.curtain||plan.initial;
   let inside=0,outside=0,all=0,rest=0;const colours=new Set();
   for(let y=0;y<d.height;y++)for(let x=0;x<d.width;x++){const k=(y*d.width+x)*4,off=want.some((v,i)=>Math.abs(v-d.data[k+i])>12);if(x>=box.x&&x<box.x+box.w&&y>=box.y&&y<box.y+box.h){all++;if(off){inside++;colours.add([0,1,2].map(i=>d.data[k+i]>>4).join())}}else{rest++;if(off)outside++}}
   out.push({at:[id,format,bg].join(' '),inside:inside/all,outside:outside/rest,colours:colours.size,same:d.data.every((v,i)=>v===e.data[i])});
  }
  // The lines are flat colours with hard edges, nothing of a photograph.
  const flat=[];for(let seed=0;seed<40;seed+=3)for(const format of ['screen','phone']){
   const s={...current.state,tech:504,text:'月',typography:'original',layout:'original',format,background:'album-field',bgTone:tone,ink:'#17120e',bg:'#f6efe2',spots:undefined,jacket:undefined,jacketBack:undefined},d=await data({...s,jacketLayout:'curtain.'+seed+'.600~lines'}),b=jacketPlan('curtain',seed,d.width,d.height,600).curtain,seen=new Map();let n=0,across=0;
   for(let y=Math.ceil(b.y)+2;y<b.y+b.h-2;y++)for(let x=Math.ceil(b.x)+2;x<b.x+b.w-2;x++){const k=(y*d.width+x)*4,c=[0,1,2].map(i=>d.data[k+i]),key=c.map(v=>v>>2).join();seen.set(key,(seen.get(key)||0)+1);n++;const o=b.falls?k-d.width*4:k-4;if([0,1,2].some(i=>Math.abs(d.data[o+i]-c[i])>3))across++}
   const main=[...seen.values()].sort((a,b)=>b-a).slice(0,7).reduce((a,b)=>a+b,0)/n;flat.push({at:seed+' '+format,main,across,kinds:seen.size});
  }
  // With a title which has no such sign a link shows the type alone.
  const s={...current.state,tech:504,text:'さくらいろ',typography:'original',layout:'original',format:'screen',background:'album-field',bgTone:tone,ink:'#17120e',bg:'#f6efe2',spots:undefined},a=await data({...s,jacketLayout:'initial.7.600'}),b=await data({...s,jacketLayout:'type.7.600'});
  return {out,flat,alone:a.data.every((v,i)=>v===b.data[i]),bare:['curtain','initial'].map(id=>jacketPresence(id,1)),paper:[...jacketWindows].flatMap(id=>[...jacketGroundsOf(id),...jacketDropsOf(id,1317)])};
 });
 for(const s of seen.out){assert(s.same,'steady '+s.at);assert(s.colours>=4,'colours of the jacket '+JSON.stringify(s));assert(s.at.startsWith('curtain')?s.inside>.8:s.inside>.2&&s.inside<.85,JSON.stringify(s));assert(s.outside<.25,'plain paper '+JSON.stringify(s))}
 for(const s of seen.flat){assert.equal(s.across,0,'straight '+JSON.stringify(s));assert(s.main>.93,'flat '+JSON.stringify(s));assert(s.kinds>1,'more than one colour '+s.at)}
 assert(seen.alone);assert.deepEqual(seen.bare,['none','none']);assert.deepEqual(seen.paper,[]);
 // With a song: nothing added, only level type beside the large sign, never twice in a row.
 const image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,600,600);['#1d3a5f','#d8472b','#f0c040','#2a8a5a','#7a3a8a'].forEach((v,i)=>{x.fillStyle=v;x.fillRect(60+i*96,330,96,200)});return c.toDataURL().split(',')[1]});
 const title='月の裏の鏡',song={version:1,bridge:3,state:'paused',id:'1',title,artist:'作者名',album:'',position:97,duration:251};
 await p.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().includes('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=random]');await p.waitForFunction(t=>current.state.text===t&&(current.state.jacketLayout||current.state.bgTone)&&!musicTextPending,title);
 const drawn=await p.evaluate(()=>{let s=current.rawState??current.state,last='';const bad=[],count={};for(let i=0;i<500;i++){s=musicArtworkPrepare(generateRaw(s),true);const q=jacketLayoutParse(s._albumBg),id=q?.id;if(jacketWindows.has(id)){count[id]=(count[id]||0)+1;if(q.paper!==(id==='curtain'?'lines':'')||q.ornament||id===last||!jacketSuits(id,s.tech)||id==='initial'&&(!jacketLevel.has(s.tech)||s.layout!=='original'))bad.push([s._albumBg,s.tech,s.layout].join(' '))}last=id}return {bad,count}});
 assert.deepEqual(drawn.bad,[]);assert(drawn.count.curtain>=15&&drawn.count.initial>=10,JSON.stringify(drawn.count));
 // The line which is drawn out passes the colours, not the white around them.
 const lines=await p.frames().find(f=>f.url().includes('lab.html')).evaluate(async src=>{const m=new Image();m.src='data:image/png;base64,'+src;await m.decode();return Array.from({length:9},(_,i)=>jacketLine(m,i/9))},image);
 for(const [along,at] of lines)assert(along&&at>.5&&at<.92,String([along,at]));
 assert.deepEqual(errors,[]);
 console.log('Lines and initial: the colours of the jacket without its square, flat and straight, on plain paper, beside level type, also in a link');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
