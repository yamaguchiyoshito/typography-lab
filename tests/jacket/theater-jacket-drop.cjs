// The jacket as the material of a background: to every edge of the page, steady,
// legible, and chosen apart from the place of the jacket itself.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[],shares=3;
 // The kinds are shared out among a few pages, which draw at the same time.
 const parts=await Promise.all(Array.from({length:shares},async(_,part)=>{
 const p=await(await browser.newContext({viewport:{width:1000,height:700}})).newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:204,body:''})});
 await p.goto(site+'lab.html');await p.waitForFunction(()=>document.readyState==='complete'&&typeof paintJacketDrop==='function'&&typeof jacketLight==='function');
 return p.evaluate(([part,shares])=>{
  const tone='a2.5d37.c8402a80807070.f0e6d070807060.1f5d9630807050',luma=c=>jacketLight(jacketHex(...c)),contrast=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05),out=[];
  const picture=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f0e6d0');g.addColorStop(.5,'#c8402a');g.addColorStop(1,'#101a2c');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='700 '+h*.1+'px sans-serif';x.fillText('ALBUM TITLE',w*.05,h*.2);return c};
  for(const id of [...jacketDropIds].filter((_,i)=>i%shares===part))for(const [ink,ground] of [['#17120e','#f6efe2'],['#f3ece0','#14181f']])for(const [w,h] of [[960,600],[360,760],[600,600]])for(const [iw,ih] of [[600,600],[640,360],[300,450]])for(const seed of [4,7]){
   const image=picture(iw,ih),plan=jacketPlan('veil',seed,w,h,Math.max(iw,ih),jacketRatioOf(iw,ih)),draw=()=>{const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.canvas.width=w;c.canvas.height=h;c.fillStyle='#00ff00';c.fillRect(0,0,w,h);paintJacketDrop(c,id,{...plan,pictures:[]},image,{seed,tone,ink,ground,w,h});return c.getImageData(0,0,w,h).data},d=draw(),again=draw();
   const ratios=[];let bare=0;for(let k=0;k<d.length;k+=4){if(d[k+1]>d[k]+90&&d[k+1]>d[k+2]+90)bare++;if(k%148===0)ratios.push(contrast(luma([d[k],d[k+1],d[k+2]]),luma(bgRGB(ink))))}ratios.sort((a,b)=>a-b);
   // A square which ends in the page would show as a straight step across it.
   const mean=(x,y,vertical)=>{let n=0;const m=vertical?h:w;for(let i=0;i<m;i+=2){const k=4*(vertical?i*w+x:y*w+i);n+=d[k]+d[k+1]+d[k+2]}return n/(m/2)/3};let step=0;
   for(let x=2;x<w;x++)step=Math.max(step,Math.abs(mean(x,0,true)-mean(x-2,0,true)));for(let y=2;y<h;y++)step=Math.max(step,Math.abs(mean(0,y,false)-mean(0,y-2,false)));
   out.push({at:[id,ground,w,h,iw,ih,seed].join(' '),same:d.every((v,i)=>v===again[i]),bare,least:ratios[Math.floor(ratios.length*.01)],spread:ratios.at(-20)/ratios[20],step});
  }
  return {out,kinds:jacketDropIds.size,parse:jacketLayoutParse('plate.7.600~drop-close').paper,none:['split','mat'].flatMap(id=>jacketDropsOf(id,1317)),large:jacketDropsOf('half',1317),alone:jacketDropsOf('veil',1317),thin:jacketDropsOf('veil',92)};
 },[part,shares])}));
 // All are drawn, for links; what bends the picture or draws it out does not come up.
 const seen={...parts[0],out:parts.flatMap(q=>q.out)};assert.equal(seen.out.length,seen.kinds*36);
 for(const s of seen.out){assert(s.same,'steady '+s.at);assert.equal(s.bare,0,'every edge '+s.at);assert(s.least>=4.5,'legible '+s.at+' '+s.least);assert(s.spread>1.12,'seen '+s.at+' '+s.spread);assert(s.step<9,'no edge within the page '+s.at+' '+s.step)}
 assert.equal(seen.kinds,10);assert.equal(seen.parse,'drop-close');assert.deepEqual(seen.none,[]);assert.deepEqual(seen.large,['drop-blur','drop-close','drop-pan','drop-zoom','drop-spin']);assert.equal(seen.alone.length,8);assert.equal(seen.thin.length,5);assert.deepEqual(errors,[]);
 console.log('Jacket backgrounds: ten kinds fill light and dark pages of three shapes, steady, legible and without an edge passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
