// The jacket as the ink of the type: opt-in, kept in this tab, legible on both
// grounds, and gone from everything which is shared or stored.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:820}}),errors=[],outside=[];
 p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',docs=path.resolve(__dirname,'../../docs');
 let song={version:1,bridge:3,state:'paused',id:'1',title:'Night Wind',artist:'Artist A',album:'One',position:10,duration:100},image='';
 p.on('request',r=>{if(!r.url().startsWith(prefix)&&!r.url().startsWith('http://127.0.0.1:8765/v1/')&&!/^(blob|data):/.test(r.url()))outside.push(r.url())});
 await p.route(prefix+'**',route=>{
  const file=path.resolve(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));
  return file.startsWith(docs+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''});
 });
 await p.route('http://127.0.0.1:8765/v1/**',route=>route.fulfill({json:route.request().url().endsWith('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':site}}));
 await p.goto(prefix+'theater.html?tech=1317#text=Original&duration=2&axes=font');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const picture=(colours,side=900)=>p.evaluate(([colours,side])=>{const c=document.createElement('canvas');c.width=c.height=side;const x=c.getContext('2d');colours.forEach((v,i)=>{x.fillStyle=v;x.fillRect(i*side/colours.length,0,side,side)});return c.toDataURL().split(',')[1]},[colours,side]);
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

 // The plans: in every format and variation the picture is whole and inside
 // the page, nothing but crossing type lies on it, and nothing leaves the page.
 const faults=await p.evaluate(()=>{
  const out=[],inside=(b,w,h)=>b.x>=-.5&&b.y>=-.5&&b.x+b.w<=w+.5&&b.y+b.h<=h+.5,apart=(a,b)=>a.x+a.w<=b.x+.5||b.x+b.w<=a.x+.5||a.y+a.h<=b.y+.5||b.y+b.h<=a.y+.5;
  for(const ratio of [1,16/9,4/3,2.35,2/3,.71,.5])for(const pixels of [1,16/9,2/3].includes(ratio)?[0,100,200,300,600,1000,1600]:[0,480,1280])for(const id of jacketLayoutIds)for(const [w,h] of [[1600,1000],[1000,1000],[900,1000],[1100,1000],[700,1000],[450,1000],[330,1000],[3000,1000]])for(let seed=0;seed<1000;seed+=pixels||ratio!==1?7:3){
   const plan=jacketPlan(id,seed,w,h,pixels,ratio),types=plan.types||[plan.type],bad=why=>out.push([id,seed,w,h,pixels,ratio.toFixed(2),why].join(' '));
   // A small file is never blown up: one of its pixels stays within a point
   // of the screen, whatever the format. Below 200 pixels it keeps a fifth.
   if(pixels>=200&&plan.pictures.some(p=>Math.max(p.w,p.h)/pixels>Math.max(w/1600,h/1000)+1e-6))bad('enlarged');
   for(const p of plan.pictures){
    if(Math.abs(p.w-p.h*ratio)>.01)bad('not its shape');if(!inside(p,w,h))bad('picture outside');
    if(plan.pictures.some(q=>q!==p&&!apart(p,q)))bad('pictures overlap');if(plan.slip&&!apart(p,plan.slip))bad('slip on picture');
   }
   if(plan.slip&&!inside(plan.slip,w,h))bad('slip outside');
   // Fields of colour stay on the page, and the type and its caption off them.
   const c0=plan.caption,words=[...types,{x:c0.align==='right'?c0.x-c0.max:c0.x,y:c0.y-c0.size,w:c0.max,h:c0.size*1.2}];
   for(const f of [...plan.fields||[],...plan.chips||[],...[plan.curtain,plan.initial].filter(Boolean)]){if(!inside(f,w,h))bad('field outside');if(words.some(t=>!apart(t,f)))bad('type on field')}
   if(plan.chips?.some(f=>plan.pictures.some(q=>!apart(f,q))))bad('chip on picture');
   for(const t of types){
    if(!inside(t,w,h))bad('type outside');if(t.w<w*.24||t.h<h*.1)bad('type small');
    if(!plan.over&&!plan.slip&&plan.pictures.some(p=>!apart(p,t)))bad('type on picture');
    if(plan.slip&&!(t.x>=plan.slip.x-.5&&t.y>=plan.slip.y-.5&&t.x+t.w<=plan.slip.x+plan.slip.w+.5&&t.y+t.h<=plan.slip.y+plan.slip.h+.5))bad('type off the slip');
   }
   const c=plan.caption,left=c.align==='right'?c.x-c.max:c.x,line={x:left,y:c.y-c.size,w:c.max,h:c.size*1.2};
   if(c.max<Math.min(c.size*(pixels&&pixels<200?4.5:6),w*.3))bad('caption cut');if(!inside(line,w,h))bad('caption outside');if(!plan.over&&!plan.slip&&plan.pictures.some(p=>!apart(p,line)))bad('caption on picture');
   if(!plan.over&&types.some(t=>!apart(t,line)))bad('caption on type');
  }
  return out;
 });
 assert.deepEqual([faults.length,...faults.slice(0,12)],[0]);

 // One scale for both sides: no picture is stretched or cropped, square or not,
 // from the file to the page. Only the veil runs past the page.
 const scales=await p.evaluate(async()=>{
  const bad=[];
  for(const [iw,ih] of [[600,600],[600,593],[640,360],[1280,720],[300,900],[780,1170],[3000,3000],[2400,1600]]){
   const source=document.createElement('canvas');source.width=iw;source.height=ih;source.getContext('2d').fillRect(0,0,iw,ih);
   const kept=await TheaterMusicVisuals.printBitmap(await new Promise(r=>source.toBlob(r)));
   if(Math.abs(kept.width/kept.height-iw/ih)>.004)bad.push('stored '+[iw,ih,kept.width,kept.height]);
   for(const id of jacketLayoutIds)for(const [w,h] of [[1600,1000],[1000,1000],[700,1000],[3000,1000]])for(let seed=0;seed<1000;seed+=97){
    const c=document.createElement('canvas').getContext('2d'),plan=jacketPlan(id,seed,w,h,0,jacketRatioOf(kept.width,kept.height)),calls=[];c.canvas.width=w;c.canvas.height=h;c.drawImage=(...a)=>calls.push(a);
    drawJacketPictures(c,plan,kept,{ink:'#111111',bg:'#eeeeee'});
    if(calls.length!==plan.pictures.length+(plan.veil?1:0)||calls.some(a=>a.length!==5||Math.abs(a[3]/a[4]-kept.width/kept.height)>1e-6))bad.push([id,seed,w,h,iw,ih].join());
    plan.pictures.forEach((q,i)=>{const a=calls[i+(plan.veil?1:0)];if(a[1]<q.x-.01||a[2]<q.y-.01||a[1]+a[3]>q.x+q.w+.01||a[2]+a[4]>q.y+q.h+.01)bad.push('past its place '+id)});
   }
   kept.close();
  }return bad;
 });
 assert.deepEqual(scales,[]);

 // The colour beside the picture is its own, yet never goes on from its edge.
 const beside=await p.evaluate(()=>['#f5f3ee','#141414','#f2c511'].map(edge=>{const c=document.createElement('canvas').getContext('2d');c.canvas.width=c.canvas.height=300;c.fillStyle=edge;c.fillRect(0,0,300,300);c.fillStyle='#d8321f';c.fillRect(60,60,120,120);c.fillStyle='#2040a0';c.fillRect(190,60,60,120);const own=jacketOwnColours(c.canvas);return [new Set(own).size,jacketEdgeTone(c.canvas,own,'r')===own[0],jacketEdgeTone(c.canvas,[edge,'#d8321f'])]}));
 assert.deepEqual(beside,Array(3).fill([5,false,'#d8321f']));

 // The plans which need a large picture wait for one. The token carries the
 // size, so a link and an export of any size show the same arrangement.
 const sizes=await p.evaluate(()=>({
  few:jacketLayoutIds.filter(id=>!jacketFits(id,300)),none:jacketLayoutIds.filter(id=>jacketFits(id,90)),all:jacketLayoutIds.every(id=>jacketFits(id,1000)&&jacketFits(id,0)),
  token:jacketLayoutParse('plate.137.600'),wide:jacketLayoutParse('plate.137.1600x900'),high:jacketLayoutParse('plate.137.800x1200'),slim:jacketLayoutParse('plate.137.300x900'),old:jacketLayoutParse('plate.137'),paper:jacketLayoutParse('plate.137.600x900~optic-film').paper,wrong:jacketLayoutParse('plate.137.600.1'),
  scaled:jacketLayoutIds.every(id=>{const a=jacketPlan(id,137,800,500,600),b=jacketPlan(id,137,2400,1500,600);return a.pictures.every((q,i)=>Math.abs(q.w*3-b.pictures[i].w)<1e-6&&Math.abs(q.x*3-b.pictures[i].x)<1e-6)})
 }));
 assert.deepEqual(sizes,{few:['half','cross','slip','split','chips','rules','initial'],none:['stamp','row','column','corners','veil','type','curtain'],all:true,token:{id:'plate',seed:137,side:600,ratio:1,paper:'',ornament:null},wide:{id:'plate',seed:137,side:1600,ratio:1600/900,paper:'',ornament:null},high:{id:'plate',seed:137,side:1200,ratio:800/1200,paper:'',ornament:null},slim:{id:'plate',seed:137,side:900,ratio:1,paper:'',ornament:null},old:{id:'plate',seed:137,side:0,ratio:1,paper:'',ornament:null},paper:'optic-film',wrong:null,scaled:true});

 // Type across the jacket: untouched away from the type, legible around it, with
 // or without the picture in the letters.
 await p.click('[data-album-bg=image-cross]');await p.waitForFunction(()=>current.state.jacketBack===1&&/^cross\./.test(current.state.jacketLayout));
 assert.equal(await p.evaluate(()=>current.state.background),'album-field');
 for(const ink of [undefined,1]){
  const r=await p.evaluate(async ink=>{
   const whole=Array.from({length:1000},(_,i)=>i).find(i=>jacketPlan('cross',i,900,900).pictures[0].w===900);
   const s={...current.state,tech:1317,typography:'original',layout:'original',format:'album',subtitle:'',jacketLayout:'cross.'+whole,jacket:ink,ink:'#fbfaf2',bg:'#3a3f5c',spots:undefined};
   const blank=TheaterMusicVisuals.analyze(new Uint8ClampedArray(64*64*4).fill(0).map((v,i)=>i%4===3?255:0),64,64).albumTone;
   const shot=async s=>{const b=await requestRender(s,900,true),c=imageCanvas(b);b.close();return c.getContext('2d').getImageData(0,0,c.width,c.height)};
   const v=await shot(s),again=await shot(s);
   // The same place for the type, on black: a map of the letters alone.
   const page=renderer.contentWindow;page.eval("planned=jacketPlan;place=jacketPagePlan.type;jacketPlan=(...a)=>({...planned(...a),types:undefined,type:{...place}})");
   const m=await shot({...s,jacket:undefined,jacketBack:undefined,bgTone:blank,ink:'#ffffff',bg:'#000000'});page.eval('jacketPlan=planned;jacketPageKey=""');
   const {width:w,height:h}=m;
   const light=i=>[0,1,2].reduce((n,k)=>{const x=v.data[i+k]/255;return n+[.2126,.7152,.0722][k]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},0);
   // Mean contrast across every horizontal edge of a letter, in each quarter.
   const q=[0,0,0,0],n=[0,0,0,0];
   for(let y=0;y<h;y+=3)for(let x=4;x<w-4;x++){const a=(y*w+x-3)*4,b=(y*w+x+3)*4;if(m.data[a]===0&&m.data[b]===255){const A=light(a),B=light(b),k=Math.floor(x/w*4);q[k]+=(Math.max(A,B)+.05)/(Math.min(A,B)+.05);n[k]++}}
   // The lower right corner is free: near white, as in the source.
   const free=(Math.round(h*.93)*w+Math.round(w*.95))*4;
   return {contrast:q.map((v,i)=>n[i]>20?v/n[i]:9),free:[...v.data.slice(free,free+3)],same:v.data.every((x,i)=>x===again.data[i])};
  },ink);
  assert(r.contrast.every(v=>v>2.6),'legible over the picture: '+r.contrast);assert.deepEqual(r.free,[251,250,242],'picture is shown as it is');assert(r.same);
 }
 // Every plan shows the picture and the type, and one state gives one image.
 const sheets=await p.evaluate(async()=>{
  const out=[];for(const id of jacketLayoutIds)for(const format of ['album','phone','ticket']){
   const s={...current.state,tech:1317,typography:'original',layout:'original',format,jacket:undefined,jacketLayout:id+'.137',ink:'#101010',bg:'#f0f0f0',spots:undefined};
   const a=await requestRender(s,600,true),b=await requestRender(s,600,true),d=imageCanvas(a).getContext('2d').getImageData(0,0,a.width,a.height).data,e=imageCanvas(b).getContext('2d').getImageData(0,0,b.width,b.height).data;
   let red=0,blue=0;for(let i=0;i<d.length;i+=4){if(d[i]>170&&d[i+1]<70&&d[i+2]<80)red++;if(d[i+2]>160&&d[i]<70)blue++}
   // The jacket as drawn, against the whole source: every stripe, edge to edge.
   const plan=jacketPlan(id,137,b.width,b.height),[pw,ph]=[b.width,b.height];let cut=0;
   if(!plan.over)for(const q of plan.pictures)for(const [u,want] of [[.03,[5,6,10]],[.37,[200,32,44]],[.63,[32,64,192]],[.97,[251,250,242]]])for(const v of [.04,.5,.96]){
    const k=(Math.floor(q.y+q.h*v)*pw+Math.floor(q.x+q.w*u))*4;if(want.some((c,j)=>Math.abs(d[k+j]-c)>40))cut++;
   }
   out.push({id,format,cut,colour:Math.min(red,blue)/(d.length/4),mass:a.quality.mass,same:d.every((v,i)=>v===e[i])});a.close();b.close();
  }return out;
 });
 for(const s of sheets){assert.equal(s.cut,0,'whole jacket on '+s.id+' '+s.format);assert(s.colour>.002||['veil','type'].includes(s.id),'picture on '+s.id+' '+s.format+': '+s.colour);assert(s.mass>.01,'type on '+s.id+' '+s.format+': '+s.mass);assert(s.same)}
 // Every ground with every plan it may have and, beside the record alone, those
 // which only links still carry, on light and dark pages and five
 // formats: seen, the same each time, whole pictures, and legible small type.
 const grounds=await p.evaluate(async()=>{
  const out=[],data=async s=>{const a=await requestRender(s,420,true),d=imageCanvas(a).getContext('2d').getImageData(0,0,a.width,a.height);a.close();return d},formats=['screen','phone','album','ticket','poster'],plains=new Map();let n=0;
  for(const id of jacketLayoutIds.filter(id=>id!=='veil'))for(const ground of id==='plate'?[...jacketGroundIds,'veil-relief']:[...jacketGroundsOf(id),...jacketDropsOf(id,1317)]){
   const [ink,bg,spots]=[['#15202b','#f6efe2','#a33325,#1f5d96'],['#f3ece0','#1b1016','#e0574a,#4f8fd0'],['#15202b','#f0a24e','#7a1c12,#1f3d66']][n%3],format=formats[n%5],seed=100+n%4,at=id+'.'+seed;n++;
   const base={...current.state,tech:1317,typography:'original',layout:'original',format,jacket:undefined,ink,bg,spots},key=at+format+bg;if(!plains.has(key))plains.set(key,await data({...base,jacketLayout:at}));
   const plain=plains.get(key),d=await data({...base,jacketLayout:at+'~'+ground}),same=n%9?true:(await data({...base,jacketLayout:at+'~'+ground})).data.every((v,i)=>v===d.data[i]),[w,h]=[d.width,d.height],plan=jacketPlan(id,seed,w,h),contrast=[];let changed=0,inside=0,all=0;
   // Across the picture the type may lie; its edges are checked above.
   for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const k=(y*w+x)*4,c=[0,1,2].map(j=>d.data[k+j]),o=[0,1,2].map(j=>plain.data[k+j]),off=Math.max(...c.map((v,j)=>Math.abs(v-o[j])));all++;
    if(plan.pictures.some(q=>x>q.x+2&&x<q.x+q.w-3&&y>q.y+2&&y<q.y+q.h-3)){if(off>3&&id!=='cross')inside++;continue}
    if(off>1)changed++;if(o.every((v,j)=>Math.abs(v-parseInt(bg.slice(1+j*2,3+j*2),16))<2))contrast.push(ArtDirection.contrast('#'+c.map(v=>v.toString(16).padStart(2,'0')).join(''),ink))}
   contrast.sort((a,b)=>a-b);out.push([id+'~'+ground+' '+format+' '+bg,changed/all,inside,contrast[Math.floor(contrast.length*.04)],same]);
  }
  const legacy=await data({...current.state,jacketLayout:'plate.5~rings'}),unknown=await data({...current.state,jacketLayout:'plate.5~no-such-ground'}),none=await data({...current.state,jacketLayout:'plate.5'});
  return {out,ids:jacketGroundIds.size,listed:[...new Set(jacketLayoutIds.flatMap(id=>jacketGroundsOf(id)))].map(v=>v.replace('ground-','')).sort(),legacy:legacy.data.some((v,i)=>v!==none.data[i]),unknown:unknown.data.every((v,i)=>v===none.data[i])};
 });
 assert.equal(grounds.ids,19);assert.deepEqual(grounds.listed,['cast','dusk','fold','glow','grain','shelf','window']);assert(grounds.legacy&&grounds.unknown,'old and unknown names');
 if(process.env.PAPERS)console.log(grounds.out.sort((a,b)=>a[3]-b[3]).slice(0,25).map(v=>v.join(' ')).join('\n')+'\nfaint\n'+grounds.out.sort((a,b)=>a[1]-b[1]).slice(0,12).map(v=>v.join(' ')).join('\n'));
 // A jacket may cover the page of 'cross', and its type looks for the calmest place.
 for(const [name,changed,inside,contrast,same] of grounds.out){assert(same,'steady '+name);if(name.startsWith('cross~'))continue;assert(changed>.004,'ground seen: '+name+' '+changed);assert.equal(inside,0,'picture over '+name);assert(contrast>=3.9,'legible on '+name+': '+contrast)}
 // What came up lately waits, and a locked background keeps the paper plain.
 const drawn=await p.evaluate(()=>{const axes=settings.axes,art=current.rawState??current.state,draw=n=>{let s=art;return Array.from({length:n},()=>{s=musicArtworkPrepare(generateRaw(s),true);const q=jacketLayoutParse(s._albumBg);return {tech:s.tech,layout:s.layout,id:q.id,paper:q.paper}})};const mode=document.querySelector('[data-album-bg=image]');mode.click();
  settings.axes=new Set(['tech','typography','layout','params','background']);const a=draw(300);settings.axes=new Set(['tech']);const b=draw(20);settings.axes=axes;
  return {techs:new Set(a.map(s=>s.tech)).size,papers:new Set(a.map(s=>s.paper)).size,near:a.filter((s,i)=>a.slice(Math.max(0,i-8),i).some(q=>q.tech===s.tech)).length,cut:a.filter(s=>jacketReachTechs.includes(s.tech)&&![...artCompositions.values()].some(c=>c.tech===s.tech)&&!jacketReachSettings.includes(s.layout)).length,plain:b.every(s=>!s.paper||s.id==='veil'),drops:a.filter(s=>s.paper.startsWith('drop-')).length,alone:a.filter(s=>jacketBare.has(s.id)).length,print:a.filter(s=>s.paper==='print').length,retired:a.filter(s=>s.paper.startsWith('veil-')).length,bare:a.filter(s=>s.id==='veil'&&!s.paper).length,kept:new Set(b.map(s=>s.layout)).size}});
 // 300 works showed about 155 techniques before pages drawn as a cover took a part of
 // those with type alone, the most varied; with them about 147, in 20 runs never below 139.
 assert(drawn.techs>=135&&drawn.papers>=12&&drawn.drops>=45&&drawn.drops<=130&&drawn.alone>=125&&drawn.alone<=215&&drawn.print>=15&&drawn.print<=85&&!drawn.retired&&!drawn.bare&&drawn.near<=12&&drawn.cut===0&&drawn.plain,JSON.stringify(drawn));
 // No white mat around a jacket, in random order, in the round of the formats and
 // on a new line of lyrics. Colours alone and a locked format keep theirs.
 const mats=await p.evaluate(()=>{const keep={axes:settings.axes,mode:settings.mode},mat=new Set(registry.formats.filter(r=>r[4]==='mat').map(r=>r[0])),from=current.rawState??current.state,run=(n,set)=>{let s={...from,format:'square',...set};return Array.from({length:n},()=>s=musicArtworkPrepare(generateRaw(s),true))};
  settings.mode='random';settings.axes=new Set(['format','layout','tech']);const any=run(200);
  settings.mode='media';settings.axes=new Set(['format']);const round=run(registry.formats.length-mat.size);
  settings.axes=new Set(['tech']);const locked=run(5,{format:'mat-square'});
  settings.mode='random';settings.axes=new Set(['format','layout']);
  const own=registry.formatLayouts.find(r=>mat.has(r[1])),line=musicArtworkPrepare({...from,_albumBg:'plate.3',format:own[1],layout:own[0]});
  document.querySelector('[data-album-bg=random]').click();const mixed=run(600),colour=mixed.filter(s=>!jacketLayoutParse(s._albumBg)),placed=mixed.filter(s=>jacketLayoutParse(s._albumBg));
  document.querySelector('[data-album-bg=image]').click();Object.assign(settings,keep);
  const held=list=>list.filter(s=>mat.has(s.format)).length;
  return {mat:mat.size,any:held(any),kinds:new Set(any.map(s=>s.format)).size,all:registry.formats.length,round:[held(round),new Set(round.map(s=>s.format)).size],locked:held(locked),line:[mat.has(line.format),line.layout,line._albumBg],placed:held(placed),colour:held(colour)}});
 assert.equal(mats.mat,3);assert.equal(mats.any,0);assert(mats.kinds>=mats.all-6,JSON.stringify(mats));assert.deepEqual(mats.round,[0,mats.all-3]);assert.equal(mats.locked,5);assert.deepEqual(mats.line,[false,'format-auto','plate.3']);assert.equal(mats.placed,0);assert(mats.colour>0,JSON.stringify(mats));
 await p.waitForFunction(()=>current.state.jacketBack===1&&!musicTextPending);
 // A sound background covers the jacket until a placement is chosen again. Off
 // leaves it alone.
 const pattern=id=>p.evaluate(id=>document.querySelector('[data-audio-pattern='+id+']').click(),id),sound=()=>p.evaluate(()=>[document.querySelector('[data-audio-pattern][aria-pressed=true]').dataset.audioPattern,new URLSearchParams(location.hash.slice(1)).get('audioBgMode')]);
 await pattern('music-flow');await p.waitForFunction(()=>current.state.background==='music-flow'&&!audioBgUpdating);
 await p.click('[data-album-bg=off]');await p.waitForFunction(()=>!musicTextPending&&current.state.bgStrength!==100);assert.deepEqual(await sound(),['music-flow',null]);
 await p.click('[data-album-bg=image]');await p.waitForFunction(()=>current.state.jacketBack===1&&current.state.background==='album-field'&&!current.state.bgSignal&&!musicTextPending);
 assert.deepEqual(await sound(),['normal',null]);
 // Any plan: consecutive works differ, avoid unsuited techniques and hold.
 await p.click('[data-album-bg=image]');await p.click('#closeMusic');
 await p.evaluate(()=>{settings.axes=new Set(['tech','typography','layout','params'])});
 const run=[];for(let i=0;i<10;i++){
  await p.evaluate(()=>{window.before=current});await p.click('#next');await p.waitForFunction(()=>current!==before,null,{timeout:30000});
  run.push(await p.evaluate(()=>{const s=current.state,plan=jacketLayoutParse(s.jacketLayout);return {id:plan.id+plan.paper,suits:jacketSuits(plan.id,s.tech),holds:jacketPageHolds(current.bitmap.quality),contrast:ArtDirection.contrast(s.ink,s.bg),listed:[...artCompositions.values()].some(c=>c.tech===s.tech)||[...jacketCloseTechs,...jacketReachTechs,...jacketFigureTechs].includes(s.tech)}}));
 }
 run.forEach((s,i)=>{assert(s.suits&&s.listed&&s.contrast>=4.5,JSON.stringify(s));if(i&&!['type','veil'].includes(s.id))assert.notEqual(s.id,run[i-1].id)});
 assert(run.filter(s=>s.holds).length>=9,'sheets hold: '+JSON.stringify(run));
 await p.evaluate(()=>{settings.axes=new Set(['font'])});await p.click('#musicSettings');
 await p.click('[data-album-bg=random]');await p.waitForFunction(()=>new URLSearchParams(location.hash.slice(1)).get('albumBgMode')==='random'&&!musicTextPending);
 await p.click('[data-album-bg=image]');await p.waitForFunction(()=>current.state.jacketBack===1&&!musicTextPending);

 // Nothing shared or stored knows the picture; the choice itself is kept.
 const url=await p.evaluate(()=>theaterUrl());assert.match(url,/jacketInk=1/);assert.match(url,/albumBgMode=image/);assert(!/[#&]jacket(Back)?=/.test(url));assert.match(url,/jacketLayout=[a-z]+\.\d+/);
 assert(!/jacket/.test(await p.locator('#edit').getAttribute('href')));
 await p.click('#closeMusic');await p.click('#favorite');
 assert.equal(await p.locator('#favorite').getAttribute('aria-pressed'),'true');
 assert(!/jacket(Back)?"/.test(await p.evaluate(()=>localStorage.getItem('typography-theater-favorites-v1'))));
 for(const id of ['png','gif']){
  const [file]=await Promise.all([p.waitForEvent('download',{timeout:60000}),p.click('#'+id)]);
  assert(fs.statSync(await file.path()).size>2000);
 }
 // Next work keeps the picture; another album brings its own.
 const font=await p.evaluate(()=>current.state.font);await p.click('#next');await p.waitForFunction(f=>current.state.font!==f,font);
 assert.deepEqual(await p.evaluate(()=>[current.state.jacket,current.state.jacketBack]),[1,1]);
 image=await picture(['#0a7a50','#f0c020']);song={...song,id:'2',title:'Second',album:'Two'};
 await p.waitForFunction(()=>current.state.text==='Second'&&current.state.jacket===2&&current.state.jacketBack===2,null,{timeout:15000});
 // Back to manual input: the next work is drawn with plain ink again.
 await p.click('#musicSettings');await p.click('#sourceManual');await p.click('#closeMusic');
 const last=await p.evaluate(()=>current.state.font);await p.click('#next');await p.waitForFunction(f=>current.state.font!==f,last);
 assert.equal(await p.evaluate(()=>'jacket' in current.state||'jacketBack' in current.state),false);
 // A shared link restores the choice without connecting.
 const viewer=await browser.newPage();let calls=0;await viewer.route('http://127.0.0.1:8765/**',r=>{calls++;return r.abort()});
 await viewer.route(prefix+'**',route=>{const file=path.join(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404,body:''})});
 await viewer.goto(url);await viewer.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await viewer.locator('#musicJacketInk').isChecked(),true);assert.equal(calls,0);assert.deepEqual(await viewer.evaluate(()=>['jacket' in current.state||'jacketBack' in current.state,current.state.background,!!current.state.bgTone,current.state.jacketLayout]),[false,'album-field',true,new URLSearchParams(new URL(url).hash.slice(1)).get('jacketLayout')]);
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);
 console.log('Theater jacket: opt-in, legible picture in the type on three grounds and formats, clean background, 20 placements of the whole jacket, steady quality, Phototone, PNG/GIF, album change and private links passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
