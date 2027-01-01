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
 // Four colours for a page on which the jacket itself stands: paper, ink and
 // two accents, all taken from its hues. Lightness is chosen in OKLab, so that
 // no ground is muddy and the picture never sinks into it. r in 0..1 decides.
 const linear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};
 function toLab(c){
   const [r,g,b]=c.map(linear),l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);
   return [.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s];
 }
 function fromLab([L,a,b]){
   const l=(L+.3963*a+.2158*b)**3,m=(L-.1056*a-.0639*b)**3,s=(L-.0895*a-1.2915*b)**3;
   return [4.0767*l-3.3077*m+.231*s,-1.2685*l+2.6098*m-.3413*s,-.0042*l-.7034*m+1.7076*s].map(v=>clamp(255*(v<=.0031308?12.92*Math.max(0,v):1.055*v**(1/2.4)-.055),0,255));
 }
 const toned=(c,L,share,most)=>{const [,a,b]=toLab(c),C=Math.hypot(a,b)||1e-6,k=Math.min(C*share,most)/C;return fromLab([L,a*k,b*k])};
 const readable=(c,ground,least)=>{const up=toLab(ground)[0]<.6;let [L,a,b]=toLab(c),out=c;for(let i=0;i<40&&contrast(out,ground)<least;i++){L=clamp(L+(up?.02:-.02));out=fromLab([L,a,b])}return out};
 // The colours of a jacket as the whole page, without the picture. Their mean would
 // be mud where a picture has both dark and light, so the page decides for night or
 // day, and every tone moves there in its own hue and order: ink stays clear on all.
 function tonePage(profile,r,night=false){
   const source=albumToneDecode(profile.albumTone),labs=source.entries.map(e=>toLab(e.color)),L=labs.map(c=>c[0]),mean=source.entries.reduce((n,e,i)=>n+L[i]*e.weight,0),hued=c=>Math.hypot(...toLab(c).slice(1));
   const dark=night||r<clamp(1.5-mean*1.7,.15,.85),low=Math.min(...L),span=Math.max(.001,Math.max(...L)-low),from=dark?.13:.965-Math.min(.13,span*.25),to=dark?.13+Math.min(.34,span*.6):.965;
   // A deep shade holds less colour than a light one before it turns garish.
   const entries=source.entries.map((e,i)=>{const l=from+(L[i]-low)/span*(to-from);return {...e,color:toned(e.color,l,1.05,dark?l*.27:.1)}});
   const middle=toLab(entries.reduce((n,e)=>n.map((v,i)=>v+e.color[i]*e.weight),[0,0,0])),worst=fromLab([dark?to:from,middle[1],middle[2]]);
   const vivid=[...source.entries].sort((p,q)=>hued(q.color)*Math.sqrt(q.weight)-hued(p.color)*Math.sqrt(p.weight)).map(e=>e.color),ink=dark?toned(vivid[0],.965,.2,.02):toned(vivid[0],.19,.35,.04),used=[ink];
   const next=least=>{const c=vivid.map(v=>readable(v,worst,least)).find(c=>used.every(u=>Math.hypot(...toLab(c).map((v,i)=>v-toLab(u)[i]))>.1))||fromLab([dark?.78:.42,...toLab(ink).slice(1)]);used.push(c);return hex(c)};
   return {bg:hex(fromLab(middle)),ink:hex(ink),spots:next(3.2)+','+next(2.6),tone:albumToneEncode(entries,source.detail,source.contrast)};
 }
 // over: the type crosses the picture, so paper and picture must lie on the
 // same side of the ink; otherwise one of them would swallow the letters.
 // A veil sinks into the paper instead, so there the nearest grounds are best.
 // night: the type is a light, which needs the dark whatever the picture is.
 function pagePalette(profile,r,over=false,veil=false,night=false){
   const entries=albumToneDecode(profile.albumTone).entries,C=c=>Math.hypot(...toLab(c).slice(1));
   const mean=toLab(entries.reduce((a,e)=>a.map((v,i)=>v+e.color[i]*e.weight),[0,0,0]));
   const vivid=[...entries].sort((p,q)=>C(q.color)*Math.sqrt(q.weight)-C(p.color)*Math.sqrt(p.weight)),main=rgb(profile.dominant);
   const apart=(p,q)=>{const [s,t]=[p,q].map(c=>{const [,a,b]=toLab(c);return Math.atan2(b,a)});return Math.abs(Math.atan2(Math.sin(s-t),Math.cos(s-t)))};
   // How much of the picture is of one hue.
   const part=(c,least=.05)=>entries.reduce((n,e)=>n+(C(e.color)>least&&apart(e.color,c)<.5?e.weight:0),0);
   // Paper, ink and the first spot take a hue which fills a good part of the
   // picture, or else the widest it has. The strongest may be a few dots: it comes
   // second, where the techniques set the smaller things.
   const wide=vivid.filter(e=>C(e.color)>.02&&e.weight>=.04).sort((p,q)=>part(q.color,.02)-part(p.color,.02))[0];
   const lead=vivid.find(e=>C(e.color)>.05&&e.weight>=.04&&part(e.color)>=.15)||(part(vivid[0].color,.02)<.15?wide:null),hue=(lead||vivid[0]).color;
   if(lead)vivid.splice(0,0,...vivid.splice(vivid.indexOf(lead),1));
   const clear=c=>{const [L,a,b]=toLab(c);return fromLab([L<.6?Math.min(L,.4):Math.max(L,.79),a,b])};
   const grounds=[[toned(hue,.962,.16,.014),3],[toned(hue,.17,.25,.028),2.2],[toned(hue,.27,.5,.06),1.6]];
   if(C(hue)>.035)grounds.push([toned(hue,.885,.45,.05),1.3],[clear(main),1.5],[clear(hue),1.7]);
   if(vivid[1]&&C(vivid[1].color)>.05)grounds.push([clear(vivid[1].color),1]);
   // Beside a pale jacket black lies farthest and would win nearly every time,
   // though nothing in the picture is black. Its faint tints make the paper
   // instead: every hue it holds, however little of it, and seldom a deep shade.
   const pale=mean[0]>.6;
   // A full colour may be the whole page only if it is a good part of the
   // picture: lips on white or a red spark in the dark are an accent, and stay one.
   for(let i=grounds.length-1;i>2;i--)if(C(grounds[i][0])>.06&&part(grounds[i][0])<.15)grounds.splice(i,1);
   if(pale){
     const turn=c=>{const [,a,b]=toLab(c);return Math.atan2(b,a)},far=(p,q)=>Math.abs(Math.atan2(Math.sin(turn(p)-turn(q)),Math.cos(turn(p)-turn(q))));
     const of=(c,L,share)=>{const [,a,b]=toLab(c),n=Math.hypot(a,b)||1e-6,k=Math.min(share,n*2.2,held*3)/n;return fromLab([L,a*k,b*k])};
     // White, grey and black alone stay so: how much colour the whole picture holds.
     const held=entries.reduce((n,e)=>n+C(e.color)*e.weight,0),tints=[];for(const e of vivid)if(C(e.color)>.009&&tints.length<3&&tints.every(t=>far(t,e.color)>.6))tints.push(e.color);
     // On near-white pictures the paper is a step darker, or the edge is lost.
     const top=Math.max(mean[0],toLab(main)[0]),white=top>.85,L=white?Math.min(.83,top-.1):.93,share=white?.034:.024;
     grounds.splice(0,3,[toned(hue,.962,.16,.014),2.4],[toned(hue,.27,.5,.035),.35]);
     if(!tints.length)tints.push(vivid[0].color);
     for(const g of grounds)if(toLab(g[0])[0]<.6)g[1]*=.5;
     tints.forEach((t,i)=>grounds.push([of(t,L,share),i?1.5:2.4],[of(t,.37,.03),i?.3:.5]));
   }
   // Far from the picture as a whole and from its largest tone, often its rim.
   const away=c=>Math.min(...[mean,toLab(main)].map(from=>Math.hypot(...toLab(c).map((v,i)=>(v-from[i])*(i?1.6:1)))));
   const clearOf=L=>entries.reduce((n,e)=>n+(contrast(e.color,fromLab([L,0,0]))>=3?e.weight:0),0),dim=clearOf(.955)>=clearOf(.2);
   const sided=night?grounds.filter(([c])=>toLab(c)[0]<.3):over?grounds.filter(([c])=>toLab(c)[0]<.6===dim):grounds;
   // The square has to show its edge: no paper of the picture's own tone.
   const framed=veil?sided:sided.filter(([c])=>away(c)>=(pale?.09:.14));
   // A print needs room between paper and type: pale or deep paper leaves it.
   const room=c=>{const L=toLab(c)[0];return !veil?1:L<.32||L>.86?1:.1};
   const weighed=(framed.length?framed:sided).map(([c,w])=>[c,room(c)*w*(.06+(veil?Math.max(0,1-away(c)/.4):Math.min(1,away(c)/(pale?.15:.34))**1.5))]);
   let at=r*weighed.reduce((n,[,w])=>n+w,0);const bg=(weighed.find(([,w])=>(at-=w)<0)||weighed[0])[0],light=toLab(bg)[0]>.6;
   const plain=light?toned(hue,.2,.35,.04):toned(hue,.955,.2,.022),used=[];
   const next=least=>{
     const rest=vivid.map(e=>readable(e.color,bg,least)).filter(c=>used.every(u=>Math.hypot(...toLab(c).map((v,i)=>v-toLab(u)[i]))>.12));
     const c=rest[0]||fromLab([light?.45:.72,...toLab(plain).slice(1)]);used.push(c);return c;
   };
   used.push(plain);const accent=next(3.2),second=next(2.6);
   // Now and then the title itself takes the colour, where it stays clear.
   const tinted=!over&&r*37%1<.3&&contrast(accent,bg)>=4.5&&C(accent)>.07;
   return {ink:hex(tinted?accent:plain),bg:hex(bg),spots:hex(tinted?plain:accent)+','+hex(second)};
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
 return {analyze,palette,pagePalette,tonePage,envelope,timeState,imageProfile,printBitmap};
})();
