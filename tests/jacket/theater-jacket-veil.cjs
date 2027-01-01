// The jacket as a print in the paper: whole, in proportion, steady, legible.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:700}}),docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:204,body:''})});
 await p.goto(site+'lab.html');await p.waitForFunction(()=>document.readyState==='complete'&&typeof paintJacketVeil==='function'&&typeof jacketLight==='function');
 const seen=await p.evaluate(()=>{
  const tone='a2.5d37.c8402a80807070.f0e6d070807060.1f5d9630807050',picture=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#f0e6d0';x.fillRect(0,0,w,h);x.fillStyle='#14181c';x.fillRect(0,0,w*.12,h*.12);x.fillRect(w*.88,0,w*.12,h*.12);x.fillRect(0,h*.88,w*.12,h*.12);x.fillRect(w*.88,h*.88,w*.12,h*.12);x.fillStyle='#c8402a';x.fillRect(w*.35,h*.35,w*.3,h*.3);return c};
  const luma=c=>jacketLight(jacketHex(...c)),contrast=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05),out=[];
  for(const id of jacketVeilIds)for(const [ink,ground] of [['#17120e','#f6efe2'],['#f3ece0','#14181f']])for(const [w,h] of [[960,600],[360,760],[600,600]])for(const [iw,ih] of [[600,600],[640,360],[300,450]]){
   const image=picture(iw,ih),plan=jacketPlan('veil',4,w,h,Math.max(iw,ih),jacketRatioOf(iw,ih)),draw=()=>{const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.canvas.width=w;c.canvas.height=h;c.fillStyle=ground;c.fillRect(0,0,w,h);paintJacketVeil(c,id,{...plan,pictures:[]},image,{seed:4,tone,ink,ground,w,h});return c.getImageData(0,0,w,h).data},d=draw(),again=draw();
   const H=Math.min(w/(iw/ih),h),W=H*iw/ih,X=w-W,base=bgRGB(ground),off=(x0,y0,x1,y1)=>{let n=0,all=0;for(let y=Math.floor(y0);y<y1;y+=2)for(let x=Math.floor(x0);x<x1;x+=2){const k=(y*w+x)*4;n+=Math.abs(d[k]-base[0])+Math.abs(d[k+1]-base[1])+Math.abs(d[k+2]-base[2]);all++}return n/Math.max(1,all)};
   const ratios=[];for(let k=0;k<d.length;k+=4*37)ratios.push(contrast(luma([d[k],d[k+1],d[k+2]]),luma(bgRGB(ink))));ratios.sort((a,b)=>a-b);
   // The grain of the paper alone differs by six. The four corners of the picture are on the page, and nothing lies beside it.
   const q=.1,corners=[[X,0],[X+W*(1-q),0],[X,H*(1-q)],[X+W*(1-q),H*(1-q)]].map(([x,y])=>off(x,y,x+W*q,y+H*q)),plainField=off(X+W*.16,H*.16,X+W*.3,H*.3);
   out.push({at:[id,ground,w,h,iw,ih].join(' '),same:d.every((v,i)=>v===again[i]),seen:off(X,0,X+W,H),beside:X>12?off(0,0,X-3,h):h-H>12?off(0,H+3,w,h):0,least:ratios[Math.floor(ratios.length*.01)],corners:corners.map(v=>Math.abs(v-plainField)),sheet:id==='veil-sheet'});
  }
  const small=document.createElement('canvas');small.width=small.height=600;
  const room=(w,h)=>{const plan=jacketPlan('veil',3,w,h,600,1),kept=jacketVeilRoom(plan,small,w,h);return [plan.pictures.length,kept.pictures.length,kept.caption.x-plan.pictures[0].x]};
  return {out,room:[room(1600,1000),room(1000,1000)],kinds:jacketVeilIds.size,parse:jacketLayoutParse('veil.7.600~veil-lines'),fades:[jacketSuits('veil',1186),jacketSuits('cross',1186),jacketSuits('veil',1317)]};
 });
 for(const s of seen.out){assert(s.same,'steady '+s.at);assert(s.seen>s.beside+2,'seen '+s.at+' '+s.seen);assert(s.beside<9,'beside '+s.at+' '+s.beside);assert(s.least>=4.5,'legible '+s.at+' '+s.least);if(!s.sheet)assert(s.corners.every(v=>v>2),'whole '+s.at+' '+s.corners)}
 assert.equal(seen.kinds,6);assert.deepEqual(seen.room,[[1,1,seen.room[0][2]],[1,0,0]]);assert.equal(seen.parse.paper,'veil-lines');assert.deepEqual(seen.fades,[false,true,true]);assert.deepEqual(errors,[]);
 console.log('Jacket prints: six kinds, whole and in proportion on light and dark pages of three shapes, steady and legible passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
