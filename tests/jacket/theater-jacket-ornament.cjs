// The title once more as an ornament: what comes up, where it may lie, and that it stays weaker.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:700}}),docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[];p.on('pageerror',e=>errors.push(e.message));
 const serve=q=>q.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404,body:''})});await serve(p);
 const song={version:1,bridge:4,state:'playing',id:'1',title:'月の裏の鏡',artist:'Imaginary Band',album:'x',position:97,duration:251};let image='';
 await p.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().endsWith('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await p.goto(site+'theater.html');await p.waitForFunction(()=>typeof current!=='undefined'&&current);
 image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#8c1f16';x.fillRect(0,0,600,600);x.fillStyle='#f4e9da';x.fillRect(0,300,600,300);x.fillStyle='#2b5f8f';x.fillRect(420,40,120,120);return c.toDataURL().split(',')[1]});
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=image]');await p.waitForFunction(()=>current.state.text==='月の裏の鏡'&&current.state.jacketLayout&&!musicTextPending);
 // What comes up by itself, and when it must not.
 const drawn=await p.evaluate(()=>{const bad=[],kinds={};let n=0,found=0;
  for(const text of ['月の裏の鏡','Space Exploration Disaster']){let s={...current.rawState,text},last='';
   for(let i=0;i<700;i++){s=musicArtworkPrepare({...generateRaw(s),text},true);n++;const place=jacketLayoutParse(s._albumBg),o=place?.ornament,z=musicTransform(s),wrong=m=>bad.push([m,s._albumBg,s.tech,s.layout].join(' '));
    if(o){found++;kinds[o.kind]=(kinds[o.kind]||0)+1;if(o.kind===last)wrong('twice');if(!jacketOrnamentOf(z))wrong('lost');if(!jacketStands(z))wrong('stands');if(place.id==='cross'||/full|fade|double/.test(place.paper))wrong('place');
     const plans=jacketOrnamentPlans[o.kind];if(plans&&!plans.includes(place.id))wrong('plan');if(o.kind==='turn'&&!jacketTurns(text))wrong('long');if(jacketOrnamentSettings.has(s.layout))wrong('setting')}
    last=o?.kind}}
  const none=change=>{const undo=change();let s={...current.rawState},count=0;for(let i=0;i<150;i++){s=musicArtworkPrepare(generateRaw(s),true);if(jacketLayoutParse(s._albumBg)?.ornament)count++}undo();return count};
  const locked=none(()=>{settings.axes.delete('tech');return ()=>settings.axes.add('tech')});
  return {bad:bad.slice(0,9),share:found/n,kinds:Object.keys(kinds).sort(),locked}});
 assert.deepEqual(drawn.bad,[]);assert.deepEqual(drawn.kinds,['crest','field','mirror','orbit','turn','wrap']);assert(drawn.share>.2&&drawn.share<.37,String(drawn.share));assert.equal(drawn.locked,0);
 // As drawn: beside the title there is more than before, weaker than the title, and never on the jacket.
 const look=await p.evaluate(async()=>{
  const base={...current.state,text:'月の裏の鏡',subtitle:'名前',typography:'original',layout:'original',format:'album',font:'sans-serif',weight:'700',size:100,a:50,b:50,time:2,ink:'#101010',bg:'#f0f0f0',spots:'#a03020,#305080',background:'album-field',bgTone:'a2.5d37.80808070807070.f0f0f070807060.10101030807050',jacketBack:undefined,jacket:undefined,clock:undefined,fine:undefined};
  const read=async s=>{const b=await requestRender({...base,...s},900,true),c=document.createElement('canvas').getContext('2d');c.canvas.width=b.width;c.canvas.height=b.height;c.drawImage(b,0,0);return c.getImageData(0,0,b.width,b.height)};
  const plain={},out=[];for(const [kind,{techs,letters}] of Object.entries(jacketOrnaments))for(const tech of Object.keys(techs)){
   const id=kind==='orbit'?'center':'plate',of={tech:letters?+tech:504,jacketLayout:id+'.7.600~'+kind+'.'+tech},a=await read(of),b=plain[id]??=await read({tech:504,jacketLayout:id+'.7.600'}),again=await read({...of,time:9}),w=a.width;
   const plan=jacketPlan(id,7,w,a.height,600),pic=plan.pictures[0];let more=0,strong=0,on=0;
   for(let i=0;i<a.data.length;i+=4){const d=Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2]);if(d<8)continue;more++;const x=i/4%w,y=i/4/w|0;if(x>pic.x+1&&x<pic.x+pic.w-1&&y>pic.y+1&&y<pic.y+pic.h-1)on++;if(!letters&&a.data[i]<60&&b.data[i]>200)strong++}
   out.push({at:kind+' '+tech,more,strong,on,still:letters?a.data.every((v,i)=>v===again.data[i]):true})}
  const same=async(x,y)=>{const [a,b]=[await read(x),await read(y)];return a.data.every((v,i)=>v===b.data[i])};
  // New works keep the ornament clear of the name of the artist; older links stay as they were.
  const ring=async v=>{const b=plain.center,a=await read({tech:504,jacketLayout:'center.7.600~orbit.661'+v}),w=a.width,n=jacketPlan('center',7,w,a.height,600).caption,long=n.size*2,left=n.align==='right'?n.x-long:n.x;let hit=0;for(let y=n.y-n.size|0;y<n.y;y++)for(let x=left|0;x<left+long;x++)if(Math.abs(a.data[(y*w+x)*4]-b.data[(y*w+x)*4])>8)hit++;return hit},ringed=[await ring(''),await ring('.n')];
  // A technique changed by hand leaves the ornament of the letters behind, and an unknown one is no ornament.
  return {ringed,out,changed:await same({tech:1317,jacketLayout:'plate.7.600~wrap.1081'},{tech:1317,jacketLayout:'plate.7.600'}),parse:['plate.7.600~ground-grain~field.1057','plate.7.600~crest.738','plate.7.600~crest.5'].map(v=>{const q=jacketLayoutParse(v);return q&&[q.paper,q.ornament?.kind]})}});
 for(const o of look.out){assert(o.more>150,'nothing to see: '+o.at);assert.equal(o.on,0,'on the jacket: '+o.at);assert.equal(o.strong,0,'as strong as the title: '+o.at);assert(o.still,'moves: '+o.at)}
 assert(look.ringed[0]>0&&look.ringed[1]===0,'behind the name: '+look.ringed);
 assert(look.changed);assert.deepEqual(look.parse,[['ground-grain','field'],['','crest'],['',undefined]]);
 // The link keeps it.
 const link=await p.evaluate(async()=>{const {lead,...raw}=current.rawState,rawState={...raw,tech:1057,layout:'original',typography:'original',_albumBg:'plate.137~ground-grain~mirror.1057'},s=musicTransform(rawState);display({state:s,rawState,bitmap:await requestRender(s,0,true)},false);return [theaterUrl(),s.jacketLayout]});
 assert.match(link[1],/^plate\.137\.600~ground-grain~mirror\.1057$/);const other=await browser.newPage();await serve(other);await other.goto(link[0].replace(/albumBgMode=[^&]*/,''));await other.waitForFunction(()=>typeof current!=='undefined'&&current);
 assert.equal(await other.evaluate(()=>current.state.jacketLayout),link[1]);
 assert.deepEqual(errors,[]);console.log('Ornaments: six kinds, in their places, weaker than the title, still, and kept by a link passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
