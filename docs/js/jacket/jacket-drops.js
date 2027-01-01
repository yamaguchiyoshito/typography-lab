'use strict';
// The jacket as the material of a background. Here it is no longer the cover but
// a photograph to work with: it fills the page to every edge, may be entered,
// thrown out of focus or dissolved, and takes the tones on which the type reads.
// The cover itself, whole and in its own colours, stands on top by the plan, or
// not at all. The two are chosen apart: see theater-music-works.js.
//
// Everything is worked out on a small sheet, in numbers, and drawn large: a file
// of 600 pixels is soft at this size, never coarse, and grain binds it to the page.
function jacketSheetOf(image,w,h,n,zoom,fx,fy){
 const k=n/Math.max(w,h),gw=Math.max(8,Math.round(w*k)),gh=Math.max(8,Math.round(h*k)),g=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 g.canvas.width=gw;g.canvas.height=gh;g.imageSmoothingQuality='high';
 const q=Math.max(gw/image.width,gh/image.height)*zoom,iw=image.width*q,ih=image.height*q;g.drawImage(image,(gw-iw)*fx,(gh-ih)*fy,iw,ih);
 const d=g.getImageData(0,0,gw,gh).data,lab=[0,1,2].map(()=>new Float32Array(gw*gh));
 for(let i=0;i<gw*gh;i++){const v=jacketLab([d[i*4],d[i*4+1],d[i*4+2]]);lab[0][i]=v[0];lab[1][i]=v[1];lab[2][i]=v[2]}
 return {w:gw,h:gh,lab,context:g};
}
// Three running means come close to a true blur and look alike in every browser.
function jacketSoften(sheet,rx,ry){
 const {w,h,lab}=sheet,run=(v,n,m,step,skip,r)=>{
  r=Math.min(n-1,Math.round(r));if(r<1)return;const line=new Float32Array(n);
  for(let j=0;j<m;j++){
   const at=i=>v[j*skip+Math.max(0,Math.min(n-1,i))*step];let sum=0;for(let i=-r;i<=r;i++)sum+=at(i);
   for(let i=0;i<n;i++){line[i]=sum/(2*r+1);sum+=at(i+r+1)-at(i-r)}
   for(let i=0;i<n;i++)v[j*skip+i*step]=line[i];
  }
 };
 for(const v of lab)for(let i=0;i<3;i++){run(v,w,h,1,w,rx*w);run(v,h,w,w,1,ry*w)}
}
// Where to enter the picture: rather coloured and varied than empty, rather
// calm than full of small things, such as the lettering of the cover.
function jacketEntry(image,zoom,r){
 const n=32,g=document.createElement('canvas').getContext('2d',{willReadFrequently:true});g.canvas.width=g.canvas.height=n;g.imageSmoothingQuality='high';g.drawImage(image,0,0,n,n);
 const d=g.getImageData(0,0,n,n).data,lab=Array.from({length:n*n},(_,i)=>jacketLab([d[i*4],d[i*4+1],d[i*4+2]])),size=Math.max(4,Math.round(n/zoom)),found=[];
 for(const fx of [0,.25,.5,.75,1])for(const fy of [0,.25,.5,.75,1]){
  const x0=Math.round((n-size)*fx),y0=Math.round((n-size)*fy),mean=[0,0,0];let fine=0,wide=0;
  for(let y=y0;y<y0+size;y++)for(let x=x0;x<x0+size;x++)lab[y*n+x].forEach((v,i)=>mean[i]+=v/size/size);
  for(let y=y0;y<y0+size;y++)for(let x=x0;x<x0+size;x++){const v=lab[y*n+x];wide+=Math.hypot(v[0]-mean[0],(v[1]-mean[1])*2,(v[2]-mean[2])*2);if(x>x0)fine+=Math.abs(v[0]-lab[y*n+x-1][0]);if(y>y0)fine+=Math.abs(v[0]-lab[(y-1)*n+x][0])}
  found.push([wide-fine*.55+Math.hypot(mean[1],mean[2])*size*size,fx,fy]);
 }
 return found.sort((a,b)=>b[0]-a[0])[Math.floor(r*4)].slice(1);
}
function paintJacketDrop(c,id,plan,image,{seed,tone,ink:fore,ground,w,h}){
 const r=k=>{const x=Math.sin(seed*3.917+k*27.31+2)*23917.731;return x-Math.floor(x)},pick=(k,...list)=>list[Math.floor(r(k)*list.length)];
 const u=Math.min(w,h),base=jacketLab(bgRGB(ground)),type=jacketLight(fore),up=base[0]<.55,kind=id.slice(5);
 // The tones of the page: from a little beyond the paper to the last at which the
 // smallest type still reads, five to one.
 const far=up?Math.cbrt(Math.max(.004,(type+.05)/5.5-.05)):Math.cbrt(Math.min(1,(type+.05)*5.5-.05));
 const back=up?Math.max(.1,base[0]-.06):Math.min(.975,base[0]+.03),front=up?Math.min(far,base[0]+.3):Math.max(far,base[0]-.24);
 const [n,zoom]={blur:[200,1.15],close:[420,pick(1,2.2,2.8,3.4)],full:[640,pick(1,1.08,1.3)],fade:[640,pick(1,1.08,1.3)],pan:[360,1.3]}[kind];
 const entry=zoom>2?jacketEntry(image,zoom,r(2)):[pick(2,0,.5,1),pick(3,.15,.5,.8)],sheet=jacketSheetOf(image,w,h,n,zoom,...entry);
 // One pixel of the file, as a share of the width of the page.
 const grainOf=Math.max(1/image.width,h/w/image.height)*zoom;
 if(kind==='blur'){const q=pick(4,.05,.075,.1);jacketSoften(sheet,q,q*w/h)}
 else if(kind==='close'){const q=pick(4,.022,.03,.04);jacketSoften(sheet,q,q*w/h)}
 else if(kind==='pan'){const long=pick(4,.3,.42),across=.012;if(r(5)<.5)jacketSoften(sheet,long,across);else jacketSoften(sheet,across,long)}
 else{
  // The lettering of the cover would be read with the title. Where small things
  // crowd the picture goes out of focus; its large forms stay.
  const {w:sw,h:sh}=sheet,tones=sheet.lab[0].slice().sort(),range=tones[Math.floor(tones.length*.98)]-tones[Math.floor(tones.length*.02)];
  // A nearly even picture is made of the steps its file was packed in.
  const q=range<.2?.014:Math.max(grainOf*.5,.003);jacketSoften(sheet,q,q*w/h);
  const edge=new Float32Array(sw*sh),v=sheet.lab[0];for(let y=1;y<sh;y++)for(let x=1;x<sw;x++){const k=y*sw+x;edge[k]=Math.abs(v[k]-v[k-1])+Math.abs(v[k]-v[k-sw])}
  const crowd={w:sw,h:sh,lab:[edge]},deep={w:sw,h:sh,lab:sheet.lab.map(v=>v.slice())};jacketSoften(crowd,.03,.03*w/h);jacketSoften(deep,.03,.03*w/h);
  for(let i=0;i<edge.length;i++){let m=Math.max(0,Math.min(1,(edge[i]/Math.max(.24,range)-.011)/.014));m=m*m*(3-2*m);for(let k=0;k<3;k++)sheet.lab[k][i]+=(deep.lab[k][i]-sheet.lab[k][i])*m}
 }
 const {lab:[L,A,B]}=sheet,sorted=L.slice().sort(),low=sorted[Math.floor(L.length*.02)],high=sorted[Math.floor(L.length*.98)],span=Math.max(.24,high-low);
 // Two inks for the photograph: the hues of the jacket, the fuller one in the light.
 const force=e=>Math.hypot(e[1],e[2])*Math.sqrt(e[3]),hues=(albumToneDecode(tone)?.entries||[]).map(e=>[...jacketLab(e.color),e.weight]).sort((a,b)=>force(b)-force(a));
 const turn=(a,b)=>Math.abs(Math.atan2(Math.sin(Math.atan2(a[2],a[1])-Math.atan2(b[2],b[1])),Math.cos(Math.atan2(a[2],a[1])-Math.atan2(b[2],b[1])))),one=hues[0]||base,two=hues.find(e=>Math.hypot(e[1],e[2])>.04&&turn(e,one)>.5)||one;
 const dye=(e,most)=>{const C=Math.hypot(e[1],e[2])||1e-6,q=Math.min(1.1,most/C);return [e[1]*q,e[2]*q]},most=up?.115:.07,inks=[dye(two,most*.6),dye(one,most)];
 // Away from the type, or along one of the edges.
 const T=plan.type,at=T?Math.atan2(h/2-T.y-T.h/2,w/2-T.x-T.w/2):pick(6,0,Math.PI,-Math.PI/2,-.6,Math.PI+.6),[dx,dy]=T&&Math.hypot(w/2-T.x-T.w/2,h/2-T.y-T.h/2)<u*.06?[Math.cos(-.6),Math.sin(-.6)]:[Math.cos(at),Math.sin(at)],reach=(Math.abs(dx)*sheet.w+Math.abs(dy)*sheet.h)/2;
 const I=sheet.context.createImageData(sheet.w,sheet.h);
 for(let i=0;i<L.length;i++){
  let t=Math.max(0,Math.min(1,(L[i]-low)/span)),a=A[i],b=B[i];t=t*t*(3-2*t)*.5+t*.5;
  let l=up?back+(front-back)*t:front+(back-front)*t;
  if(kind==='full'||kind==='fade'&&seed%2){a=inks[0][0]+(inks[1][0]-inks[0][0])*(up?t:1-t);b=inks[0][1]+(inks[1][1]-inks[0][1])*(up?t:1-t)}
  else{const C=Math.hypot(a,b),q=C>most?most/C:1;a*=q;b*=q}
  if(kind==='fade'){const x=i%sheet.w-sheet.w/2,y=Math.floor(i/sheet.w)-sheet.h/2;let m=Math.max(0,Math.min(1,((x*dx+y*dy)/reach+.35)/1.05));m=m*m*(3-2*m);l=base[0]+(l-base[0])*m;a=base[1]+(a-base[1])*m;b=base[2]+(b-base[2])*m}
  const v=jacketUnlab([l,a,b]);I.data[i*4]=v[0];I.data[i*4+1]=v[1];I.data[i*4+2]=v[2];I.data[i*4+3]=255;
 }
 sheet.context.putImageData(I,0,0);
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(sheet.context.canvas,0,0,w,h);
 c.restore();jacketGrain(c,w,h,kind==='full'||kind==='fade'||kind==='close'?.06:.04,!up);
 // The cover lifts a little from what is made of itself.
 for(const p of plan.pictures){c.save();c.shadowColor=up?'rgba(0,0,0,.5)':'rgba(30,24,20,.3)';c.shadowBlur=u*.05;c.shadowOffsetY=u*.012;c.fillStyle=ground;c.fillRect(p.x+1,p.y+1,p.w-2,p.h-2);c.restore()}
}
