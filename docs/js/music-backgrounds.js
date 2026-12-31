// Coarse, non-reconstructive audio features only: energy, 8 bands, centroid,
// onset and smoothed memory. A small quantized snapshot makes sharing portable.
const musicBackgroundRows=[
 ['music-resonance','共鳴波紋','低域と音量で波紋が広がる。'],
 ['music-terrain','周波数地形','帯域の分布を重なった地形線へ変換。'],
 ['music-gradient','音響勾配','低・中・高域が色面の重心を変える。'],
 ['music-rhythm-grid','リズム格子','音の立ち上がりで格子の間隔が変わる。'],
 ['music-fog','音響霧','音量と帯域密度が光の霧を形成する。'],
 ['music-particles','音の粒子','帯域のエネルギーで粒の密度と大きさが変化。'],
 ['music-interference','音響干渉','低域と高域の周期が交差する。'],
 ['music-flow','音響流線','帯域と重心で流線の方向が変わる。'],
 ['music-silence','静寂の場','静けさに連れて余白が広がる。'],
 ['music-memory','音の残響','平滑化された過去の音響情報を層にする。']
];
const musicBackgroundIds=new Set(musicBackgroundRows.map(r=>r[0]));
const musicClamp=v=>Math.max(0,Math.min(1,Number.isFinite(+v)?+v:0));
function musicSignalEncode(s){
 const v=[s.energy,s.centroid,s.onset,s.memory,...(s.bands||[]).slice(0,8)];
 if(v.length!==12)return '';
 return 'v1.'+v.map(x=>Math.round(musicClamp(x)*100)).join('.')+'.'+Math.max(0,Math.min(9999,Math.round(Number(s.phase)||0)));
}
function musicSignalDecode(token){
 if(typeof token!=='string'||!/^v1(?:\.\d{1,3}){12}\.\d{1,4}$/.test(token))return null;
 const v=token.split('.').slice(1).map(Number);if(v.slice(0,12).some(x=>x>100))return null;
 return {energy:v[0]/100,centroid:v[1]/100,onset:v[2]/100,memory:v[3]/100,bands:v.slice(4,12).map(x=>x/100),phase:v[12]};
}
const musicSilentSignal=musicSignalEncode({energy:0,centroid:0,onset:0,memory:0,bands:Array(8).fill(0),phase:0});
const musicPreviewSignal=musicSignalEncode({energy:.56,centroid:.42,onset:.38,memory:.48,bands:[.72,.59,.43,.62,.31,.48,.25,.16],phase:17});
function paintMusicBackground(id,o,token){
 const {c,W,H,CX,CY,T,a,s,ph,seed,fg,bg,tint,soft,rng,rect,line,circle,dot,radial,linear,poly,curve}=o;
 const f=musicSignalDecode(token)||musicSignalDecode(musicPreviewSignal);
 const B=f.bands,e=f.energy,L=(B[0]+B[1])/2,M=(B[2]+B[3]+B[4])/3,U=(B[5]+B[6]+B[7])/3;
 const time=f.phase*.1+ph,impact=f.onset,cent=f.centroid,mem=f.memory;
 // Keep the foreground dominant. No full-frame flashes or abrupt inversion.
 switch(id){
 case 'music-resonance':
   for(let i=0;i<14;i++){const r=(i+1)*(6+L*5)*s+(time*5%7);circle(CX,CY,r,(.11+e*.8)*(1-i/18),.4+L*.55)}
   radial(CX,CY,(20+e*44)*s,.23+L*.27);break;
 case 'music-terrain':
   for(let row=0;row<10;row++){const pts=[];for(let j=0;j<8;j++)pts.push([j*W/7,22+row*14-B[j]*(9+row*1.4)*s+Math.sin(j*.8+time*.2+row*.4)*3]);c.strokeStyle=soft(.2+e*.55);c.lineWidth=.45+row*.055;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
   break;
 case 'music-gradient':
   radial(W*(.18+cent*.18),H*.28,(58+L*70)*s,.16+L*.75);radial(W*.72,H*.72,(50+M*75)*s,.1+M*.63);radial(W*.87,H*.13,(25+U*75)*s,.1+U*.55);
   break;
 case 'music-rhythm-grid':{
   const step=(8+L*12)*s;
   for(let y=0;y<H+step;y+=step)for(let x=0;x<W+step;x+=step){const j=Math.floor(x/step)%8,r=(.55+impact*2+B[j]*1.8)*s;dot(x+(Math.floor(y/step)%2)*step*.3,y,r,.22+e*.55)}
   for(let k=0;k<8;k++)line(k*W/7,0,k*W/7,H,.08+B[k]*.25,.35);break}
 case 'music-fog':
   for(let i=0;i<12;i++){const b=B[i%8];radial(rng(i*3)*W+Math.sin(time*.24+i)*9,rng(i*3+1)*H,(17+b*46+mem*17)*s,.07+b*.3+e*.1)}
   break;
 case 'music-particles':
   for(let i=0;i<220;i++){const b=B[i%8],chance=.08+b*.75+e*.14;if(rng(i*7)>chance)continue;const x=(rng(i*7+1)*W+Math.sin(time*.4+i)*s*4+W)%W,y=(rng(i*7+2)*H-time*(.5+b)*2+H*100)%H;dot(x,y,(.24+rng(i*7+3)*(.65+b*1.7))*s,.15+b*.65)}
   break;
 case 'music-interference':
   for(let i=-3;i<13;i++)curve(x=>i*12*s+Math.sin(x/(16+L*23)+time*.7+i*.31)*(2+L*13)+Math.sin(x/(7+U*12)-time*.43+i*.67)*(2+U*8),.17+e*.64,.35+M*.4);
   break;
 case 'music-flow':
   for(let i=0;i<22;i++)curve(x=>-12+i*8+ Math.sin(x/(28+M*28)+time*.16+i*.25)*(3+B[i%8]*15)+x*(cent-.5)*.15,.12+e*.55,.4+B[i%8]*.35);
   break;
 case 'music-silence':{
   const openness=1-e;const n=4+Math.round(e*14);
   for(let i=0;i<n;i++){const p=(i+1)/(n+1),x=p*W;const r=(5+e*28)*s;if(Math.abs(x-CX)>W*(.12+openness*.24))circle(x,CY,r,.09+e*.45,.4)}
   line(0,H*.88,W*(.12+e*.56),H*.88,.12+e*.52,.45);break}
 case 'music-memory':
   for(let i=0;i<12;i++){const q=i/11,b=B[i%8],height=(4+mem*23+b*9)*s;poly([[0,H-q*H*.9],[W*.34,H-q*H*.9-height*.7],[W*.7,H-q*H*.9-height],[W,H-q*H*.9-height*.35],[W,H-q*H*.9+2],[0,H-q*H*.9+2]],(.08+mem*.36)*(1-q*.4))}
   break;
 }
}

// Compact, quantized statistics only: no source pixels or image URL.
const albumBackgroundRows=[
 ['album-field','色調フィールド','色の面積比と重心を保つ、連続的な色面。'],
 ['album-pigment','色彩の堆積','色ごとの広がりと細部の密度を顔料の粒子に変換。'],
 ['album-atmosphere','色彩大気','明暗の分布を柔らかい光と霧の奥行きに変換。'],
 ['album-planes','色面構成','色の面積比を非対称なハードエッジ色面として再構成。'],
 ['album-strata','色彩地層','色の重心と明暗を有機的な層の厚みと曲率に変換。'],
 ['album-veil','透過色面','色調を半透明の面として重ね、印刷物のような色面を形成。'],
 ['album-contours','色調の等高面','局所色の強さを段階化し、境界を持つ有機的な色面へ展開。'],
 ['album-current','色彩の流線','色の重量と重心を滑らかな斜めの流線へ変換。'],
 ['album-horizon','色の地平','明暗と上下の色分布を連続した地平のグラデーションに再構成。'],
 ['album-mosaic','色のモザイク','局所色の分布を細かな矩形セルで再構成。'],
 ['album-radial','色彩の焦点','色の重心を中心とし、面積比に従って色調を放射状に拡張。'],
 ['album-spectrum','色のスペクトラム','色の面積比を正確な幅の縦帯に翻訳する。']
];
const albumBackgroundIds=new Set(albumBackgroundRows.map(r=>r[0]));
function albumToneEncode(entries,detail=0,contrast=0){
 const byte=n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,'0');
 const spatial=entries.every(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.spread));
 return (spatial?'a2.'+byte(musicClamp(detail)*255)+byte(musicClamp(contrast)*255):'a1.'+byte(musicClamp(detail)*255))+'.'+entries.slice(0,12).map(e=>e.color.map(byte).join('')+byte(Math.max(1,e.weight*255))+(spatial?byte(e.x*255)+byte(e.y*255)+byte(e.spread*255):'')).join('.');
}
function albumToneDecode(token){
 if(typeof token!=='string'||!(/^a1\.[0-9a-f]{2}(?:\.[0-9a-f]{8}){1,12}$/i.test(token)||/^a2\.[0-9a-f]{4}(?:\.[0-9a-f]{14}){1,12}$/i.test(token)))return null;
 const [version,d,...chunks]=token.split('.'),spatial=version.toLowerCase()==='a2',b=(s,i)=>parseInt(s.slice(i,i+2),16);
 const entries=chunks.map(c=>({color:[b(c,0),b(c,2),b(c,4)],weight:b(c,6),...(spatial?{x:b(c,8)/255,y:b(c,10)/255,spread:b(c,12)/255}:{})}));
 if(entries.some(e=>!e.weight))return null;
 const sum=entries.reduce((n,e)=>n+e.weight,0);entries.forEach(e=>e.weight/=sum);
 return {version:spatial?2:1,detail:b(d,0)/255,contrast:spatial?b(d,2)/255:0,entries};
}
const albumPreviewTone=albumToneEncode([
 {color:[30,35,61],weight:.20},{color:[54,80,125],weight:.17},{color:[173,65,87],weight:.15},{color:[228,140,78],weight:.13},{color:[237,199,136],weight:.10},{color:[77,153,151],weight:.09},{color:[128,87,150],weight:.08},{color:[211,189,183],weight:.08}
 ].map((e,i)=>({...e,x:[.19,.43,.78,.69,.82,.23,.48,.43][i],y:[.23,.52,.25,.72,.54,.8,.36,.86][i],spread:[.27,.38,.21,.19,.19,.3,.28,.2][i]})),.38,.26);
function paintLegacyAlbumBackground(id,o,token){
 const {c,W,H,a,s,seed,fg,bg}=o,profile=albumToneDecode(token)||albumToneDecode(albumPreviewTone);
 const colors=profile.entries,detail=profile.detail,hash=colors.reduce((n,e)=>((n*31+e.color[0]*7+e.color[1]*13+e.color[2]*17)>>>0),321);
 let rs=(hash^(seed>>>0))>>>0;const rnd=()=>{rs=(Math.imul(rs,1664525)+1013904223)>>>0;return rs/4294967296};
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),base=rgb(bg),ink=rgb(fg),Y=v=>.2126*v[0]+.7152*v[1]+.0722*v[2];
 const light=Y(ink)>Y(base),mix=(v,k,t)=>v.map((x,i)=>Math.round(x+(k[i]-x)*t));
 const tone=(v)=>{let out=mix(base,v,.86);const limit=Y(ink)+(light?-78:78);if(light?Y(out)>limit:Y(out)<limit){const extreme=light?[0,0,0]:[255,255,255];for(let i=0;i<16&&(light?Y(out)>limit:Y(out)<limit);i++)out=mix(out,extreme,.12)}return out};
 const css=(v,alpha=1)=>'rgba('+v.join(',')+','+alpha+')';
 const anchors=colors.map((e,i)=>({color:tone(e.color),weight:e.weight,x:(.08+rnd()*.84)*W,y:(.05+rnd()*.9)*H,phase:rnd()*6.28}));
 // Broad overlapping clouds use every weighted tone rather than a fixed pair.
 c.save();c.globalAlpha=a;
 if(id==='album-field'){
   // A continuous weighted color mesh. Sharply weighted local centers avoid
   // collapsing a colorful photograph into a muddy average; diffuse boundaries
   // remain smooth and the relative area follows the histogram mass.
   const field=document.createElement('canvas');field.width=120;field.height=75;const fc=field.getContext('2d'),image=fc.createImageData(120,75),d=image.data;
   for(let y=0;y<75;y++)for(let x=0;x<120;x++){
     const X=x*W/119,Y=y*H/74,tot=[0,0,0];let sum=0;
     for(const e of anchors){const reach=(25+Math.sqrt(e.weight)*82)*s,dx=X-e.x+Math.sin(Y/27+e.phase)*8,dy=Y-e.y+Math.cos(X/35+e.phase)*8,w=Math.pow(e.weight,.45)/Math.pow(1+(dx*dx+dy*dy)/(reach*reach),3.2);sum+=w;for(let k=0;k<3;k++)tot[k]+=w*e.color[k]}
     const i=(y*120+x)*4;for(let k=0;k<3;k++)d[i+k]=tot[k]/Math.max(sum,1e-8);d[i+3]=255;
   }
   fc.putImageData(image,0,0);c.drawImage(field,0,0,W,H);c.restore();return;
 }
 const broad=c.createLinearGradient(0,0,W,H);const ordered=[...anchors].sort((x,y)=>x.x-y.x);ordered.forEach((e,i)=>broad.addColorStop(ordered.length===1?0:i/(ordered.length-1),css(mix(base,e.color,id==='album-atmosphere'?.48:.66))));if(ordered.length===1)broad.addColorStop(1,css(mix(base,ordered[0].color,.48)));
 c.fillStyle=broad;c.fillRect(0,0,W,H);
 for(const e of anchors){const radius=(id==='album-atmosphere'?76:48)+Math.sqrt(e.weight)*105;
  const g=c.createRadialGradient(e.x,e.y,0,e.x,e.y,radius*s);g.addColorStop(0,css(e.color,id==='album-atmosphere'?.7:.96));g.addColorStop(.55,css(e.color,id==='album-pigment'?.60:.45));g.addColorStop(1,css(e.color,0));c.fillStyle=g;c.fillRect(0,0,W,H)}
 if(id==='album-pigment'){
  // Fine color-specific grains and overlapping organic sediment bands.
  for(let i=0;i<anchors.length;i++){const e=anchors[i];c.fillStyle=css(e.color,.22);c.beginPath();c.moveTo(-5,H);for(let x=-5;x<=W+5;x+=4)c.lineTo(x,e.y+Math.sin(x/24+e.phase)*12*s+Math.sin(x/63+e.phase)*18*s);c.lineTo(W+5,H);c.closePath();c.fill()}
  for(let i=0;i<900+Math.floor(detail*1800);i++){const e=anchors[Math.floor(rnd()*anchors.length)];c.fillStyle=css(e.color,.10+detail*.22);c.fillRect(rnd()*W,rnd()*H,.3+rnd()*1.5,.3+rnd()*.9)}
 }else{
  const veil=c.createRadialGradient(W*.5,H*.5,20,W*.5,H*.5,W*.65);veil.addColorStop(0,css(base,0));veil.addColorStop(1,css(base,id==='album-atmosphere'?.65:.30));c.fillStyle=veil;c.fillRect(0,0,W,H);
  for(let i=0;i<350+Math.floor(detail*800);i++){const e=anchors[Math.floor(rnd()*anchors.length)];c.fillStyle=css(e.color,.07+detail*.10);c.fillRect(rnd()*W,rnd()*H,.3,.3)}
 }
 c.restore();
}


// Version 2 background renderer. Cache an opaque field; strength is applied only
// once at composition time. Seed changes vary the design without discarding its
// source color distribution. Legacy a1 links retain their original renderer.
const albumFieldCache=new Map();
function paintAlbumBackground(id,o,token){
 const profile=albumToneDecode(token)||albumToneDecode(albumPreviewTone);
 if(profile.version===1&&['album-field','album-pigment','album-atmosphere'].includes(id))return paintLegacyAlbumBackground(id,o,token);
 const {c,W,H,a,s,seed,fg,bg}=o;
 const key=[id,token||albumPreviewTone,fg,bg,s,seed].join('|');
 let field=albumFieldCache.get(key);
 if(!field){
   field=document.createElement('canvas');const vector=['album-planes','album-strata','album-veil','album-current','album-horizon','album-mosaic','album-radial','album-spectrum'].includes(id);field.width=vector?960:id==='album-pigment'?360:240;field.height=vector?600:id==='album-pigment'?225:150;
   const g=field.getContext('2d'),w=field.width,h=field.height;
   const rgb=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),paper=rgb(bg),ink=rgb(fg);
   const mix=(u,v,t)=>u.map((n,i)=>n+(v[i]-n)*t);
   const lum=v=>v.map(n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0);
   const contrast=(u,v)=>(Math.max(lum(u),lum(v))+.05)/(Math.min(lum(u),lum(v))+.05);
   const extreme=lum(ink)>.18?[0,0,0]:[255,255,255];
   // Preserve the original hue and chroma; compress only colors that would
   // conflict with the foreground. Use a minimum large-text contrast of 3:1.
   const safe=v=>{let out=v.slice();for(let n=0;n<30&&contrast(out,ink)<3;n++)out=mix(out,extreme,.09);return out.map(Math.round)};
   let rs=(seed>>>0)^0x968ba31;const rand=()=>{rs=(Math.imul(rs,1664525)+1013904223)>>>0;return rs/4294967296};
   const anchors=profile.entries.map(e=>({...e,color:safe(e.color),x:Math.max(.025,Math.min(.975,(e.x??rand())+(rand()-.5)*.10)),y:Math.max(.025,Math.min(.975,(e.y??rand())+(rand()-.5)*.10)),spread:e.spread??.3,phase:rand()*Math.PI*2}));
   const css=(v,alpha=1)=>'rgba('+v.map(Math.round).join(',')+','+alpha+')';
   const sorted=[...anchors].sort((a,b)=>a.y-b.y||a.x-b.x);
   const safePaper=safe(paper);g.fillStyle=css(safePaper);g.fillRect(0,0,w,h);
   if(id==='album-planes'){
     // Weighted binary space partition; exact relative areas before clipping.
     function partition(items,x,y,ww,hh){
       if(items.length===1){g.fillStyle=css(items[0].color);g.fillRect(x,y,ww+.5,hh+.5);return}
       const horizontal=ww/hh>1.08*s;const ordered=[...items].sort((a,b)=>horizontal?a.x-b.x:a.y-b.y);
       const total=ordered.reduce((n,e)=>n+e.weight,0);let i=1,m=ordered[0].weight;
       while(i<ordered.length-1&&m+ordered[i].weight/2<total/2)m+=ordered[i++].weight;
       const t=m/total;if(horizontal){partition(ordered.slice(0,i),x,y,ww*t,hh);partition(ordered.slice(i),x+ww*t,y,ww*(1-t),hh)}else{partition(ordered.slice(0,i),x,y,ww,hh*t);partition(ordered.slice(i),x,y+hh*t,ww,hh*(1-t))}
     }
     partition(anchors,0,0,w,h);
   }else if(id==='album-strata'){
     let y=0;
     for(let i=0;i<sorted.length;i++){const e=sorted[i];g.fillStyle=css(e.color);g.beginPath();g.moveTo(0,y);for(let x=0;x<=w+4;x+=4)g.lineTo(x,y+Math.sin(x/w*5*s+e.phase)*h*(.025+e.spread*.07));g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.fill();y+=e.weight*h}
   }else if(id==='album-veil'){
     g.fillStyle=css(anchors[0].color);g.fillRect(0,0,w,h);
     for(const e of [...anchors].sort((a,b)=>b.weight-a.weight)){const ww=w*Math.min(1.5,(.16+Math.sqrt(e.weight)*1.55)*s),hh=h*Math.min(1.6,(.24+e.spread*1.8)*s);g.fillStyle=css(e.color,.78);g.fillRect(w*e.x-ww/2,h*e.y-hh/2,ww,hh)}
   }else if(id==='album-spectrum'){
     const ordered=[...anchors].sort((a,b)=>a.x-b.x||a.y-b.y);let x=0;
     for(const e of ordered){const ww=e.weight*w;g.fillStyle=css(e.color);g.fillRect(x,0,ww+.5,h);x+=ww}
   }else if(id==='album-horizon'){
     const grad=g.createLinearGradient(0,0,0,h);let y=0;
     for(const e of sorted){grad.addColorStop(Math.min(1,y+e.weight*.5),css(e.color));y+=e.weight}
     g.fillStyle=grad;g.fillRect(0,0,w,h)
   }else if(id==='album-radial'){
     const cx=anchors.reduce((n,e)=>n+e.x*e.weight,0)*w,cy=anchors.reduce((n,e)=>n+e.y*e.weight,0)*h;
     const radius=Math.max(Math.hypot(cx,cy),Math.hypot(w-cx,cy),Math.hypot(cx,h-cy),Math.hypot(w-cx,h-cy));
     const ordered=[...anchors].sort((a,b)=>Math.hypot(a.x-cx/w,a.y-cy/h)-Math.hypot(b.x-cx/w,b.y-cy/h));
     const grad=g.createRadialGradient(cx,cy,0,cx,cy,radius);let q=0;
     for(const e of ordered){const start=Math.sqrt(q),end=Math.sqrt(q+e.weight);grad.addColorStop(Math.min(1,start+(end-start)*.12),css(e.color));grad.addColorStop(Math.min(1,end-(end-start)*.12),css(e.color));q+=e.weight}
     g.fillStyle=grad;g.fillRect(0,0,w,h)
   }else if(id==='album-current'){
     // A single diagonal direction; weighted ribbons fill the surface.
     const ordered=[...anchors].sort((a,b)=>a.y-a.x-(b.y-b.x)),span=w+h,angle=-.35+(.18-profile.contrast)*.35;
     const extent=Math.abs(w*Math.sin(angle))+Math.abs(h*Math.cos(angle));g.save();g.translate(w/2,h/2);g.rotate(angle);g.fillStyle=css(ordered[0].color);g.fillRect(-span/2,-span/2,span,span);let y=-extent/2;
     for(const e of ordered){const size=extent*e.weight;g.fillStyle=css(e.color);g.beginPath();g.moveTo(-span/2,y);for(let x=-span/2;x<=span/2+6;x+=6)g.lineTo(x,y+Math.sin(x/span*6*s+e.phase)*h*.09*e.spread+Math.sin(x/span*3)*h*.13);g.lineTo(span/2,span);g.lineTo(-span/2,span);g.closePath();g.fill();y+=size}
     g.restore()
   }else if(id==='album-mosaic'){
     const cols=Math.round(16/s),rows=Math.round(10/s),ww=w/cols,hh=h/rows;
     for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
       const x=(i+.5)/cols,y=(j+.5)/rows,weights=anchors.map(e=>e.weight/(.035+(x-e.x)**2+(y-e.y)**2+e.spread*.03)),total=weights.reduce((a,b)=>a+b,0);let q=rand()*total,k=0;while(k<weights.length-1&&(q-=weights[k])>0)k++;
       g.fillStyle=css(anchors[k].color);g.fillRect(i*ww,j*hh,ww+.5,hh+.5)
     }
   }else{
     const image=g.createImageData(w,h),d=image.data,atmosphere=id==='album-atmosphere',pigment=id==='album-pigment';
     const prepared=anchors.map(e=>({...e,reach2:((.10+e.spread*.38+Math.sqrt(e.weight)*.35+(1-profile.contrast)*.04)*s*(atmosphere?1.65:1))**2,mass:Math.pow(e.weight,.65)}));
     for(let y=0;y<h;y++)for(let x=0;x<w;x++){
       const u=x/w,v=y/h;let r=0,b=0,gr=0,sum=0,dominant=null,peak=0;
       const warp=id==='album-contours'?.035:pigment?.045+profile.detail*.05:atmosphere?.012:.025;
       for(const e of prepared){const dx=u-e.x+Math.sin(v*9+e.phase)*warp,dy=v-e.y+Math.cos(u*8+e.phase)*warp;const q=1+(dx*dx+dy*dy)/(e.reach2||.01);const k=e.mass/(atmosphere?q*q:pigment?q*q*q*q:q*q*q*Math.sqrt(q));sum+=k;r+=k*e.color[0];gr+=k*e.color[1];b+=k*e.color[2];if(k>peak){peak=k;dominant=e}}
       let out=[r/sum,gr/sum,b/sum];
       if(id==='album-contours'){
         const q=peak/sum,band=Math.floor(q*5)/5;out=mix(out,dominant.color,.46+band*.46)
       }
       if(pigment){const grain=rand(),separation=.18+profile.detail*.35;out=mix(out,dominant.color,separation);if(grain<.28+profile.detail*.27){const e=prepared[Math.floor(rand()*prepared.length)];out=mix(out,e.color,.10+rand()*.20)}}
       if(atmosphere){const veil=.08+(.5-Math.hypot(u-.5,v-.5))*.12;out=mix(out,safePaper,Math.max(0,veil))}
       const j=(y*w+x)*4;d[j]=out[0];d[j+1]=out[1];d[j+2]=out[2];d[j+3]=255;
     }
     g.putImageData(image,0,0);
   }
   albumFieldCache.set(key,field);if(albumFieldCache.size>18)albumFieldCache.delete(albumFieldCache.keys().next().value);
 }
 c.save();c.globalAlpha=a;c.drawImage(field,0,0,W,H);c.restore();
}
