'use strict';
// Safari draws nothing soft: its canvas has no filter. Where a browser lacks it,
// the blur of a drawing is worked out here, so that windows, shadows, the quiet
// behind type on a picture and the blurred transition look the same everywhere.
// In the other browsers this file does nothing. Only blur(…px) is known.
(()=>{
 if(typeof CanvasRenderingContext2D==='undefined')return;
 const proto=CanvasRenderingContext2D.prototype,sheet=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c};
 const probe=sheet(9,1).getContext('2d',{willReadFrequently:true});probe.filter='blur(2px)';probe.fillRect(4,0,1,1);
 if(probe.getImageData(1,0,1,1).data[3])return;
 const raw=Object.fromEntries(['drawImage','fill','fillRect','fillText','save','restore'].map(k=>[k,proto[k]]));
 const width=c=>{const v=c.filter;if(!v||v==='none')return 0;const m=/^blur\(([\d.]+)px\)$/.exec(v);return m&&+m[1]>.05?+m[1]:0};
 // Three running means in each direction come close to a bell curve, at a cost
 // which does not grow with its width. Beyond the edge the edge goes on.
 function soften(d,w,h,sigma){
  const size=Math.sqrt(4*sigma*sigma+1),m=Math.floor((size-1)/2),f=(size-1)/2-m;let a=new Float32Array(w*h*4),b=new Float32Array(w*h*4);
  for(let i=0;i<d.length;i+=4){const q=d[i+3]/255;a[i]=d[i]*q;a[i+1]=d[i+1]*q;a[i+2]=d[i+2]*q;a[i+3]=d[i+3]}
  const pass=(n,lines,step,jump)=>{const last=(n-1)*step,away=m*step,next=away+step;
   for(let j=0;j<lines;j++)for(let k=0;k<4;k++){const o=j*jump+k;let sum=0;for(let i=-away;i<=away;i+=step)sum+=a[o+(i<0?0:i>last?last:i)];
    for(let i=0;i<=last;i+=step){const ahead=a[o+(i+next>last?last:i+next)],back=i-away;b[o+i]=(sum+f*(a[o+(back<step?0:back-step)]+ahead))/size;sum+=ahead-a[o+(back<0?0:back)]}}
   [a,b]=[b,a]};
  for(let i=0;i<3;i++){pass(w,h,4,w*4);pass(h,w,w*4,4)}
  for(let i=0;i<d.length;i+=4){const q=a[i+3]/255;d[i]=q?a[i]/q:0;d[i+1]=q?a[i+1]/q:0;d[i+2]=q?a[i+2]/q:0;d[i+3]=a[i+3]}
 }
 // A wide blur needs few pixels, and a large one must not hold up the picture:
 // work on a small copy, a half, a quarter … of the size.
 const steps=(w,h,sigma)=>{let q=1;const large=w*h>5e5;while(Math.min(w,h)/q>16&&(sigma/q>4||large&&(q===1||sigma/q>1.6)))q*=2;return q};
 function put(c,small,x,y,w,h,q,sigma){
  const g=small.getContext('2d'),left=Math.sqrt(Math.max(0,sigma*sigma/q/q-(q>1?.5:0)));
  if(left>.3||q===1){const d=g.getImageData(0,0,small.width,small.height);soften(d.data,small.width,small.height,left);g.putImageData(d,0,0)}
  raw.save.call(c);c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.shadowColor='transparent';
  raw.drawImage.call(c,small,x,y,w,h);raw.restore.call(c);
 }
 // The part of the canvas a drawing can reach, in its pixels.
 function reach(c,x,y,w,h,sigma){
  const m=c.getTransform(),pad=Math.ceil(sigma*3)+1,p=[[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(([a,b])=>[m.a*a+m.c*b+m.e,m.b*a+m.d*b+m.f]),xs=p.map(v=>v[0]),ys=p.map(v=>v[1]);
  const l=Math.max(-pad,Math.floor(Math.min(...xs))-pad),t=Math.max(-pad,Math.floor(Math.min(...ys))-pad),r=Math.min(c.canvas.width+pad,Math.ceil(Math.max(...xs))+pad),b=Math.min(c.canvas.height+pad,Math.ceil(Math.max(...ys))+pad);
  return r>l&&b>t?[l,t,r-l,b-t]:null;
 }
 const looks=['fillStyle','font','textAlign','textBaseline','direction','letterSpacing','imageSmoothingEnabled','imageSmoothingQuality'];
 function soft(c,sigma,area,draw){
  const box=reach(c,...area,sigma);if(!box)return;const [x,y,w,h]=box,q=steps(w,h,sigma),small=sheet(Math.ceil(w/q),Math.ceil(h/q)),g=small.getContext('2d',{willReadFrequently:true}),m=c.getTransform(),u=small.width/w,v=small.height/h;
  for(const k of looks)if(k in c)g[k]=c[k];if(q>1){g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'}g.setTransform(m.a*u,m.b*v,m.c*u,m.d*v,(m.e-x)*u,(m.f-y)*v);draw(g);put(c,small,x,y,w,h,q,sigma);
 }
 proto.drawImage=function(image,...v){const s=width(this);if(!s)return raw.drawImage.call(this,image,...v);const w=image.videoWidth||image.naturalWidth||image.width,h=image.videoHeight||image.naturalHeight||image.height,area=v.length>4?v.slice(4):[v[0],v[1],v[2]??w,v[3]??h];soft(this,s,area,g=>raw.drawImage.call(g,image,...v))};
 proto.fillRect=function(...v){const s=width(this);if(!s)return raw.fillRect.apply(this,v);soft(this,s,v,g=>raw.fillRect.apply(g,v))};
 proto.fillText=function(text,x,y,...most){const s=width(this);if(!s)return raw.fillText.call(this,text,x,y,...most);const n=this.measureText(text),l=n.actualBoundingBoxLeft,t=n.actualBoundingBoxAscent;soft(this,s,[x-l-2,y-t-2,l+n.actualBoundingBoxRight+4,t+n.actualBoundingBoxDescent+4],g=>raw.fillText.call(g,text,x,y,...most))};
 // A path cannot be carried to another canvas. It is drawn on its own one,
 // with what was there laid aside.
 proto.fill=function(...v){const s=width(this);if(!s)return raw.fill.apply(this,v);const {width:w,height:h}=this.canvas,q=steps(w,h,s),before=sheet(w,h),small=sheet(Math.ceil(w/q),Math.ceil(h/q)),g=small.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';raw.drawImage.call(before.getContext('2d'),this.canvas,0,0);
  raw.save.call(this);this.globalAlpha=1;this.globalCompositeOperation='copy';raw.fill.apply(this,v);raw.drawImage.call(g,this.canvas,0,0,small.width,small.height);this.setTransform(1,0,0,1,0,0);raw.drawImage.call(this,before,0,0);raw.restore.call(this);put(this,small,0,0,w,h,q,s)};
 const kept=new WeakMap();
 proto.save=function(){const list=kept.get(this)||[];list.push(this.filter);kept.set(this,list);return raw.save.call(this)};
 proto.restore=function(){const list=kept.get(this);if(list?.length)this.filter=list.pop();return raw.restore.call(this)};
})();
