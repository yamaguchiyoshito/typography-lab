'use strict';
// Album analysis and a deterministic, seekable time envelope. No network or
// image persistence; only ordinary Lab parameters leave this module.
const TheaterMusicVisuals=(()=>{
 const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
 const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const hex=c=>'#'+c.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
 const mix=(a,b,q)=>a.map((v,i)=>v+(b[i]-v)*q);
 const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
 const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 const chroma=c=>Math.max(...c)-Math.min(...c);
 function analyze(data,w,h){
   const buckets=new Map();let wx=0,wy=0,total=0,edge=0,left=0,right=0,top=0,bottom=0,lumSum=0,lumSq=0,pixels=0;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const i=(y*w+x)*4;if(data[i+3]<128)continue;
     const c=[data[i],data[i+1],data[i+2]],key=c.map(v=>Math.floor(v/32)).join(',');
     const px=(x+.5)/w,py=(y+.5)/h,L=lum(c);lumSum+=L;lumSq+=L*L;pixels++;
     const b=buckets.get(key)||{count:0,sum:[0,0,0],x:0,y:0,r2:0};b.count++;b.x+=px;b.y+=py;b.r2+=px*px+py*py;c.forEach((v,j)=>b.sum[j]+=v);buckets.set(key,b);
     const prev=x?i-4:i,above=y?i-w*4:i;
     const delta=(Math.abs(data[i]-data[prev])+Math.abs(data[i+1]-data[prev+1])+Math.abs(data[i+2]-data[prev+2])+Math.abs(data[i]-data[above])+Math.abs(data[i+1]-data[above+1])+Math.abs(data[i+2]-data[above+2]))/1530;
     const weight=.035+delta+chroma(c)/255*.12;wx+=(x+.5)/w*weight;wy+=(y+.5)/h*weight;total+=weight;edge+=delta;
     if(x<w/2)left+=weight;else right+=weight;if(y<h/2)top+=weight;else bottom+=weight;
   }
   if(!buckets.size)throw Error('empty artwork');
   const colors=[...buckets.values()].sort((a,b)=>b.count-a.count).map(b=>({color:b.sum.map(v=>v/b.count),count:b.count,x:b.x,y:b.y,r2:b.r2}));
   const dominant=colors[0].color,accent=[...colors].sort((a,b)=>score(b)-score(a))[0].color;
   function score(b){return Math.sqrt(b.count)*(0.3+dist(b.color,dominant)/180)*(0.4+chroma(b.color)/255)}
   const ranked=[...colors].sort((a,b)=>lum(a.color)-lum(b.color)),dark=ranked[0].color,light=ranked.at(-1).color;
   // Diverse weighted centers retain the full color distribution, not only
   // the dominant or accent. Cluster all occupied histogram bins around up to
   // twelve deterministic centers, then compute their mass-weighted means.
   const centers=[dominant];while(centers.length<Math.min(12,colors.length)){
     let best=null,bestScore=-1;for(const b of colors){const d=Math.min(...centers.map(c=>dist(b.color,c)));const score=d*Math.sqrt(b.count);if(score>bestScore){bestScore=score;best=b.color}}
     if(bestScore<=0)break;centers.push(best);
   }
   const clusters=centers.map(()=>({color:[0,0,0],count:0,x:0,y:0,r2:0}));
   for(const b of colors){let idx=0;for(let j=1;j<centers.length;j++)if(dist(b.color,centers[j])<dist(b.color,centers[idx]))idx=j;const c=clusters[idx];c.count+=b.count;c.x+=b.x;c.y+=b.y;c.r2+=b.r2;b.color.forEach((v,j)=>c.color[j]+=v*b.count)}
   const population=colors.reduce((n,b)=>n+b.count,0),tones=clusters.filter(c=>c.count).map(c=>({color:c.color.map(v=>v/c.count),weight:c.count/population,x:c.x/c.count,y:c.y/c.count,spread:Math.sqrt(Math.max(0,c.r2/c.count-(c.x/c.count)**2-(c.y/c.count)**2))})).sort((a,b)=>b.weight-a.weight);
   const detail=clamp(edge/(w*h)*4),albumTone=albumToneEncode(tones,detail,Math.sqrt(Math.max(0,lumSq/pixels-(lumSum/pixels)**2)));
   const layout=wx/total<.4?'editorial-right-stack':wx/total>.6?'editorial-stack':wy/total<.4?'editorial-margin':wy/total>.6?'editorial-upper':Math.abs(left-right)/total>.23?'editorial-asym':Math.abs(top-bottom)/total>.23?'editorial-islands':'editorial-center-stack';
   return {dominant:hex(dominant),accent:hex(accent),dark:hex(dark),light:hex(light),layout,detail,albumTone,focus:[wx/total,wy/total]};
 }
 function palette(profile,style='dominant'){
   const d=rgb(profile.dominant),a=rgb(profile.accent),dark=rgb(profile.dark),light=rgb(profile.light);
   let bg=d,ink=a;
   if(style==='complement'){ink=d.map(v=>255-v);bg=mix(d,dark,.25)}
   if(style==='tone'){bg=dark;ink=light}
   if(style==='duotone'){bg=mix(d,dark,.55);ink=mix(a,light,.35)}
   // Prefer artwork-derived alternatives, then nudge contrast toward white/black.
   if(contrast(bg,ink)<4.5){
     const options=[light,dark,a,ink].sort((x,y)=>contrast(bg,y)-contrast(bg,x));
     ink=options[0];
     const extreme=contrast(bg,[255,255,255])>contrast(bg,[0,0,0])?[255,255,255]:[0,0,0];
     for(let i=0;i<12&&contrast(bg,ink)<4.5;i++)ink=mix(ink,extreme,.25);
   }
   return {ink:hex(ink),bg:hex(bg)};
 }
 // The base is a weighted mixture, not the single most frequent pixel.
 function backgroundPalette(profile,preferred){
   const entries=albumToneDecode(profile.albumTone).entries;
   const base=entries.reduce((a,e)=>a.map((v,i)=>v+e.color[i]*e.weight),[0,0,0]);
   const options=[rgb(profile.dark),rgb(profile.light),[18,18,18],[250,248,244]];
   if(/^#[0-9a-f]{6}$/i.test(preferred||''))options.unshift(rgb(preferred));
   const score=c=>entries.reduce((n,e)=>n+e.weight*Math.min(7,contrast(c,e.color)),0);
   options.sort((a,b)=>score(b)-score(a));
   const ink=options.find(c=>contrast(c,base)>=3)||options[0];
   return {bg:hex(base),ink:hex(ink)};
 }
 function envelope(position,duration,kind='cinematic'){
   const q=clamp(position/duration),smooth=t=>t*t*(3-2*t);
   const nodes=kind==='breath'?[.18,.7,.25,.82,.18]:kind==='dynamic'?[.08,.7,.42,1,.1]:[.15,.42,.64,.9,.18];
   const f=q*4,i=Math.min(3,Math.floor(f)),intensity=nodes[i]+(nodes[i+1]-nodes[i])*smooth(f-i);
   const phases=['導入','展開','変奏','頂点','終結'];
   return {q,intensity,phase:phases[Math.min(4,Math.floor(q*5))]};
 }
 function timeState(base,position,duration,kind,motion=true){
   const {intensity}=envelope(position,duration,kind);
   const round=(v,min,max)=>Math.round(clamp(v,min,max));
   return {...base,a:round(base.a+(intensity-.5)*70,0,100),b:round(base.b+(intensity-.5)*55,0,100),size:round(base.size+(intensity-.5)*55,40,140),bgStrength:round(base.bgStrength+(intensity-.5)*24,0,100),time:motion?Math.max(0,position):base.time};
 }
 async function imageProfile(blob){
   const bitmap=await createImageBitmap(blob);
   try{
     const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;
     const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0,64,64);
     return analyze(ctx.getImageData(0,0,64,64).data,64,64);
   }finally{bitmap.close()}
 }
 // Large enough for a PNG, opaque, and the only copy which leaves this page
 // for the renderer frame in the same tab.
 async function printBitmap(blob){
   const source=await createImageBitmap(blob);
   try{
     const scale=Math.min(1,1600/Math.max(source.width,source.height)),canvas=document.createElement('canvas');
     canvas.width=Math.max(1,Math.round(source.width*scale));canvas.height=Math.max(1,Math.round(source.height*scale));
     const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(source,0,0,canvas.width,canvas.height);
     return await createImageBitmap(canvas);
   }finally{source.close()}
 }
 return {analyze,palette,backgroundPalette,envelope,timeState,imageProfile,printBitmap};
})();
