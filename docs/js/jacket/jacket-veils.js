'use strict';
// The jacket printed into the paper: not laid over the page faintly, but made
// again in the manner of a print, always the whole picture in its own
// proportions. Each is paper moved towards one tint, as far as the picture is
// from paper there, and never past the tone at which letters on it still read.
// Dots and lines also hide the pixels of a small file.
//
// How far each place of the picture is from paper, 0 to 1: its light parts on a
// dark page, its dark ones on a light page. n: samples along the longer side.
function jacketCover(image,n,up){
 const q=Math.min(1,n/Math.max(image.width,image.height)),w=Math.max(8,Math.round(image.width*q)),h=Math.max(8,Math.round(image.height*q)),g=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 g.canvas.width=w;g.canvas.height=h;g.imageSmoothingQuality='high';g.drawImage(image,0,0,w,h);
 const d=g.getImageData(0,0,w,h).data,v=new Float32Array(w*h);for(let i=0;i<v.length;i++)v[i]=jacketLab([d[i*4],d[i*4+1],d[i*4+2]])[0];
 // A flat picture is stretched, but not so far that its noise becomes a figure.
 const s=v.slice().sort(),lo=s[Math.floor(s.length*.03)],hi=s[Math.floor(s.length*.97)],span=Math.max(.12,hi-lo);
 for(let i=0;i<v.length;i++){const t=Math.max(0,Math.min(1,(v[i]-lo)/span));v[i]=up?t:1-t}
 const at=(x,y)=>{
  x=Math.max(0,Math.min(w-1.001,x*w-.5));y=Math.max(0,Math.min(h-1.001,y*h-.5));const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,k=j*w+i;
  return (v[k]*(1-a)+v[k+1]*a)*(1-b)+(v[k+w]*(1-a)+v[k+w+1]*a)*b;
 };
 return {w,h,v,at};
}
// The tints: the fullest hues of the jacket, as strong as type on them allows.
function jacketVeilTints(tone,ground,fore){
 const base=jacketLab(bgRGB(ground)),type=jacketLight(fore),up=base[0]<.55,clear=v=>{const l=jacketLight(jacketHex(...v));return (Math.max(l,type)+.05)/(Math.min(l,type)+.05)>=5.2};
 const most=(of,far)=>{let last=of(0);for(let k=.02;k<=far;k+=.02){const v=of(k);if(!clear(v))break;last=v}return last};
 const force=e=>Math.hypot(e[1],e[2])*Math.sqrt(e[3]),hues=(albumToneDecode(tone)?.entries||[]).map(e=>[...jacketLab(e.color),e.weight]).sort((a,b)=>force(b)-force(a));
 const tint=(e,far)=>{const C=e?Math.hypot(e[1],e[2]):0,f=C>.03?Math.min(1,.105/C):1,into=e?[e[1]*f,e[2]*f]:[base[1],base[2]];return most(k=>jacketUnlab([base[0]+(up?k:-k),...[0,1].map(i=>base[i+1]+(into[i]-base[i+1])*Math.min(1,k*3.5))]),far)};
 const second=hues[1]&&Math.hypot(hues[1][1],hues[1][2])>.04?hues[1]:hues[0];
 return {up,clear,first:tint(hues[0],.34),second:tint(second,.22),high:up?most(k=>jacketUnlab([base[0]+k,base[1],base[2]]),.21):jacketUnlab([Math.min(1,base[0]+.05),base[1],base[2]]),low:most(k=>jacketUnlab([base[0]+(up?k:-k),base[1]*1.3,base[2]*1.3]),up?.24:.15)};
}
function paintJacketVeil(c,id,plan,image,{seed,tone,ink:fore,ground,w,h}){
 const r=k=>{const x=Math.sin(seed*5.311+k*31.7+1)*19341.17;return x-Math.floor(x)},pick=(k,...list)=>list[Math.floor(r(k)*list.length)];
 const u=Math.min(w,h),ratio=image.width/image.height,{up,clear,first,second,high,low}=jacketVeilTints(tone,ground,fore),css=v=>'rgb('+v.join()+')';
 // As large as the page holds it whole, away from the small jacket and the caption.
 const H=Math.min(w/ratio,h),W=H*ratio,[p]=plan.pictures,right=!p||p.x+p.w/2<w/2,below=!!p&&p.y+p.h/2<h/2,X=right?w-W:0,Y=below?h-H:0;
 const print=(cover,x,y,ww,hh,colour,strength=1)=>{
  const g=document.createElement('canvas').getContext('2d'),I=g.createImageData(cover.w,cover.h);g.canvas.width=cover.w;g.canvas.height=cover.h;
  for(let i=0;i<cover.v.length;i++){I.data[i*4]=colour[0];I.data[i*4+1]=colour[1];I.data[i*4+2]=colour[2];I.data[i*4+3]=255*cover.v[i]*strength}
  g.putImageData(I,0,0);c.drawImage(g.canvas,x,y,ww,hh);
 };
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.beginPath();c.rect(X,Y,W,H);c.clip();
 switch(id.slice(5)){
 case 'mono':print(jacketCover(image,640,up),X,Y,W,H,first);break;
 case 'dots':{
  const k=jacketCover(image,160,up),s=u/pick(2,48,58,70),turn=Math.PI/180*pick(3,15,45,75),a=Math.cos(turn),b=Math.sin(turn),n=Math.ceil(Math.hypot(W,H)/2/s);c.fillStyle=css(first);c.beginPath();
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
   const x=W/2+(i*a-j*b)*s,y=H/2+(i*b+j*a)*s;if(x<-s||y<-s||x>W+s||y>H+s)continue;
   const q=s*.66*Math.sqrt(k.at(x/W,y/H));if(q<s*.07)continue;c.moveTo(X+x+q,Y+y);c.arc(X+x,Y+y,q,0,Math.PI*2);
  }
  c.fill();break}
 case 'lines':{
  // As on a banknote: lines of one direction, swelling where the picture is.
  const k=jacketCover(image,240,up),n=pick(2,64,78,92),s=H/n,steps=260,sway=pick(3,0,1.1,1.8);c.fillStyle=css(first);
  for(let j=-2;j<n+2;j++){
   const y=(j+.5)*s,line=Array.from({length:steps+1},(_,i)=>{const x=i/steps;return [X+x*W,Y+y+Math.sin(x*5+j*.05)*s*sway,s*(.045+.44*k.at(x,y/H))]});
   c.beginPath();for(const [x,at,q] of line)c.lineTo(x,at-q);for(const [x,at,q] of line.reverse())c.lineTo(x,at+q);c.fill();
  }
  break}
 case 'twice':{
  // Two plates in two colours, a little out of register; where both print it deepens.
  // The two together still stay within the tone which the type allows.
  const k=jacketCover(image,560,up),far=u*.022,q=1-far/H,paper=bgRGB(ground),[dx,dy]=pick(2,[1,1],[1,0],[0,1]);
  const plate=v=>v.map((x,i)=>Math.round(up?Math.max(0,x-paper[i]):Math.min(255,x/Math.max(1,paper[i])*255))),plates=[plate(first),plate(second)];
  const both=t=>paper.map((x,i)=>Math.round(Math.max(0,Math.min(255,up?x+t*(plates[0][i]+plates[1][i]):plates.reduce((n,v)=>n*(1-t+t*v[i]/255),x)))));
  let force=.95;while(force>.3&&!clear(both(force)))force-=.05;
  c.globalCompositeOperation=up?'lighter':'multiply';
  print(k,X+(1-dx)*far*ratio/2,Y+(1-dy)*far/2,W*q,H*q,plates[0],force);print(k,X+(1+dx)*far*ratio/2,Y+(1+dy)*far/2,W*q,H*q,plates[1],force);break}
 case 'relief':{
  // No ink at all: thicker and thinner paper, seen against a light from above.
  const k=jacketCover(image,440,up),g=document.createElement('canvas').getContext('2d'),I=g.createImageData(k.w,k.h),o=2/k.w;g.canvas.width=k.w;g.canvas.height=k.h;
  for(let i=0;i<k.v.length;i++){const x=(i%k.w+.5)/k.w,y=(Math.floor(i/k.w)+.5)/k.h,z=(k.at(x+o,y+o)-k.at(x-o,y-o))*1.5+(k.v[i]-.35)*.5;I.data.set(z>0?low:high,i*4);I.data[i*4+3]=255*Math.min(1,Math.abs(z))}
  g.putImageData(I,0,0);c.drawImage(g.canvas,X,Y,W,H);break}
 case 'sheet':{
  const n=pick(2,2,3),k=jacketCover(image,320,up),gap=u*.014,hh=(H-gap*(n-1))/n,ww=(W-gap*(n-1))/n,full=Math.floor(r(3)*n*n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)print(k,X+i*(ww+gap),Y+j*(hh+gap),ww,hh,(i+j)%2?second:first,i*n+j===full?1:.72);break}
 }
 c.restore();jacketGrain(c,w,h,.03,!up);
}
// On a page near the shape of the picture the print takes all the room. The small
// jacket would stand on its own print there, so it goes and its caption moves up.
function jacketVeilRoom(plan,image,w,h){
 const [p]=plan.pictures,ratio=image.width/image.height,H=Math.min(w/ratio,h);if(!plan.veil||!p||Math.max((w-H*ratio)/p.w,(h-H)/p.h)>=1.15)return plan;
 const n=plan.caption,right=n.align==='right';return {...plan,pictures:[],caption:{...n,x:right?p.x+p.w:p.x}};
}
