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
 ['album-pigment','色彩の堆積','色ごとの広がりに顔料の粒を撒く。境目では粒が混ざり合う。'],
 ['album-atmosphere','色彩大気','明暗の分布を柔らかい光と霧の奥行きに変換。'],
 ['album-planes','色面構成','色の面積比を非対称なハードエッジ色面として再構成。'],
 ['album-strata','色彩地層','色の面積比を層の厚みにし、細かな層理を一つのうねりで曲げる。'],
 ['album-veil','透過色面','色調を半透明の面として重ね、印刷物のような色面を形成。'],
 ['album-contours','色調の等高面','色を明るさの順に高さへ置き換え、等高線で刻む。ゆっくり形を変える。'],
 ['album-current','色彩の流線','面積比に従う細い糸の束が、寄り、離れながら斜めにゆっくり流れる。'],
 ['album-horizon','色の地平','明暗と上下の色分布を連続した地平のグラデーションに再構成。'],
 ['album-mosaic','色のモザイク','局所色の分布を細かな矩形セルで再構成。'],
 ['album-radial','色彩の焦点','色の重心を中心に、面積比どおりの同心円を溝とともに刻む。輪はゆっくり広がる。'],
 ['album-spectrum','色のスペクトラム','色の面積比を正確な幅の縦帯に翻訳する。'],
 ['album-flute','縦溝ガラス','色の広がりを、溝のあるガラス越しに見る。ゆっくり移ろう。'],
 ['album-discs','光の円','面積比に従う円が重なり、色を掛け合わせる。ゆっくり巡る。'],
 ['album-weave','格子織','色の順と面積比を、経糸と緯糸の綾織りに組む。']
];
const albumBackgroundIds=new Set(albumBackgroundRows.map(r=>r[0]));
// Light, grain and slow forms come up by themselves. Blocks, bands and grids of
// the same colours read as a chart behind the type and wait to be chosen.
const albumDrawnIds=['album-field','album-pigment','album-atmosphere','album-contours','album-current','album-flute','album-discs'];
// These move, one round in albumRound seconds, and end where they began.
const albumMovingIds=new Set(['album-contours','album-current','album-radial','album-flute','album-discs']),albumRound=40;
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


// Version 2 background renderer. Everything is drawn in the pixels and the
// proportions of the target: an edge is as sharp as the screen, a circle stays
// a circle. Only colour which has no edge is computed small and enlarged, with
// a grain below the steps of eight bits. Strength is applied once, at the end.
// Seed changes vary the design without discarding its source colours.
const albumFieldCache=new Map(),albumSheets=Array.from({length:3},()=>document.createElement('canvas'));
const albumSheet=(i,w,h)=>{const c=albumSheets[i];if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c};
const albumGrain=(()=>{let tile=null;return ()=>{
 if(tile)return tile;tile=document.createElement('canvas');tile.width=tile.height=256;const g=tile.getContext('2d'),image=g.createImageData(256,256),d=image.data;let r=7;
 for(let i=0;i<d.length;i+=4){r=(Math.imul(r,1664525)+1013904223)>>>0;d[i]=d[i+1]=d[i+2]=r>>>31?255:0;d[i+3]=(r>>>16&255)*.016}
 g.putImageData(image,0,0);return tile;
}})();
// Closed outlines of the area where a grid of values lies above a level, with
// the crossing point on each side of a cell interpolated.
function albumOutlines(f,nx,ny,level){
 const next=new Map(),loops=[];
 for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){
  const i=y*nx+x,A=f[i]>=level,B=f[i+1]>=level;if(A===B&&A===f[i+nx]>=level&&A===f[i+nx+1]>=level)continue;
  const v=[f[i],f[i+1],f[i+nx+1],f[i+nx]],on=v.map(n=>n>=level);
  const edge=k=>{
   const t=(level-v[k])/(v[(k+1)%4]-v[k]);
   return k===0?[i*2,x+t,y]:k===1?[(i+1)*2+1,x+1,y+t]:k===2?[(i+nx)*2,x+1-t,y+1]:[i*2+1,x,y+1-t];
  };
  const turn=(v[0]+v[1]+v[2]+v[3])/4>=level?1:3;
  for(let k=0;k<4;k++)if(on[k]&&!on[(k+1)%4]){
   let m=k;do m=(m+turn)%4;while(on[m]||!on[(m+1)%4]);
   const a=edge(k);next.set(a[0],{at:a,to:edge(m)[0]});
  }
 }
 while(next.size){
  const loop=[];let key=next.keys().next().value;
  while(next.has(key)){const e=next.get(key);next.delete(key);loop.push([e.at[1],e.at[2]]);key=e.to}
  if(loop.length>3)loops.push(loop);
 }
 return loops;
}
function paintAlbumBackground(id,o,token){
 const profile=albumToneDecode(token)||albumToneDecode(albumPreviewTone);
 if(profile.version===1&&['album-field','album-pigment','album-atmosphere'].includes(id))return paintLegacyAlbumBackground(id,o,token);
 // time: rounds since the start, for the patterns which move.
 const {c,W,H,a,s,seed,fg,bg,time=0}=o,view=c.getTransform(),moving=o.time!==undefined&&albumMovingIds.has(id),turn=moving?time*Math.PI*2:0;
 const w=Math.max(1,Math.min(4096,Math.round(W*Math.hypot(view.a,view.b)))),h=Math.max(1,Math.min(4096,Math.round(H*Math.hypot(view.c,view.d))));
 const key=[id,token||albumPreviewTone,fg,bg,s,seed,w,h].join('|');
 let field=moving?null:albumFieldCache.get(key);
 if(!field){
   // A frame of a motion is used once, on a sheet which stays.
   if(moving)field=albumSheet(0,w,h);else{field=document.createElement('canvas');field.width=w;field.height=h}
   // unit: about one point of a full-screen page, the finest line worth drawing.
   const g=field.getContext('2d'),size=Math.sqrt(w*h),unit=size/1180,TAU=Math.PI*2;
   const rgb=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),paper=rgb(bg),ink=rgb(fg);
   const mix=(u,v,t)=>u.map((n,i)=>n+(v[i]-n)*t);
   const lum=v=>v.map(n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0);
   const contrast=(u,v)=>(Math.max(lum(u),lum(v))+.05)/(Math.min(lum(u),lum(v))+.05);
   const extreme=lum(ink)>.18?[0,0,0]:[255,255,255];
   // Preserve the original hue and chroma; compress only colors that would
   // conflict with the foreground. Use a minimum large-text contrast of 3:1.
   const safe=v=>{let out=v.slice();for(let n=0;n<30&&contrast(out,ink)<3;n++)out=mix(out,extreme,.09);return out.map(Math.round)};
   let rs=(seed>>>0)^0x968ba31;const rand=()=>{rs=(Math.imul(rs,1664525)+1013904223)>>>0;return rs/4294967296};
   const anchors=profile.entries.map(e=>({...e,color:safe(e.color),x:Math.max(.025,Math.min(.975,(e.x??rand())+(rand()-.5)*.10)),y:Math.max(.025,Math.min(.975,(e.y??rand())+(rand()-.5)*.10)),spread:e.spread??.3,phase:rand()*TAU}));
   // Home is the place which the jacket gave; a moving source circles round it.
   anchors.forEach((e,i)=>{e.home=[e.x,e.y];if(!turn)return;e.x+=(Math.cos(turn*(i%2?1:-1)+e.phase)-Math.cos(e.phase))*.07;e.y+=(Math.sin(turn*(i%3?1:-1)+e.phase)-Math.sin(e.phase))*.07});
   const css=(v,alpha=1)=>'rgba('+v.map(Math.round).join(',')+','+alpha+')';
   const sorted=[...anchors].sort((a,b)=>a.y-b.y||a.x-b.x);
   const safePaper=safe(paper);g.fillStyle=css(safePaper);g.fillRect(0,0,w,h);
   // Edges of rectangles fall between pixels, never inside one.
   const block=(x,y,ww,hh,fill)=>{const X=Math.round(x),Y=Math.round(y);g.fillStyle=fill;g.fillRect(X,Y,Math.round(x+ww)-X,Math.round(y+hh)-Y)};
   const grain=()=>{g.fillStyle=g.createPattern(albumGrain(),'repeat');g.fillRect(0,0,w,h)};
   // Colours over 0…1, each as wide as its weight; near a border they may blend.
   const scale=(list,soft=0)=>{
     let at=0;const stops=list.map(e=>{const from=at;at+=e.weight;return {from,to:at,color:e.color}});
     return q=>{
       const i=Math.max(0,stops.findIndex(e=>q<e.to)),e=stops[q>=1?stops.length-1:i],half=(e.to-e.from)/2,mid=e.from+half,n=stops[stops.indexOf(e)+(q<mid?-1:1)];
       const t=half&&n?Math.max(0,(Math.abs(q-mid)/half-1+soft)/(soft||1)):0;return soft&&n?mix(e.color,n.color,t*t*(3-2*t)*.5):e.color;
     };
   };
   // The weights which the sources of colour have at a place of the page.
   const spread=(wide,warp)=>{
     const sources=anchors.map(e=>({...e,reach:((.10+e.spread*.38+Math.sqrt(e.weight)*.35+(1-profile.contrast)*.04)*s*wide)**2||.01,mass:Math.pow(e.weight,.65)}));
     return (u,v,power,take)=>{for(const e of sources){const dx=u-e.x+Math.sin(v*9+e.phase)*warp,dy=v-e.y+Math.cos(u*8+e.phase)*warp;take(e.mass/(1+(dx*dx+dy*dy)/e.reach)**power,e)}};
   };
   const clouds=(wide,warp,power,veil)=>{
     const fine=moving?130:200,sw=Math.max(8,Math.round(w/size*fine)),sh=Math.max(8,Math.round(h/size*fine)),small=albumSheet(1,sw,sh);
     const sg=small.getContext('2d'),image=sg.createImageData(sw,sh),d=image.data,at=spread(wide,warp);
     for(let y=0,j=0;y<sh;y++)for(let x=0;x<sw;x++,j+=4){
       const u=x/(sw-1),v=y/(sh-1);let sum=0,r=0,l=0,b=0;at(u,v,power,(k,e)=>{sum+=k;r+=k*e.color[0];l+=k*e.color[1];b+=k*e.color[2]});let out=[r/sum,l/sum,b/sum];
       if(veil)out=mix(out,safePaper,Math.max(0,.08+(.5-Math.hypot(u-.5,v-.5))*.12));
       d[j]=out[0];d[j+1]=out[1];d[j+2]=out[2];d[j+3]=255;
     }
     sg.putImageData(image,0,0);g.imageSmoothingQuality='high';
     // Half a small pixel lies outside on each side.
     g.drawImage(small,.5,.5,sw-1,sh-1,0,0,w,h);return small;
   };
   if(id==='album-field'){clouds(1,.025,3.5);grain()}
   else if(id==='album-atmosphere'){clouds(1.65,.012,2,true);grain()}
   else if(id==='album-pigment'){
     // Settled pigment: soft grounds, and grains which belong to the nearest
     // colours. Where two meet, their grains mingle.
     clouds(1,.045+profile.detail*.05,5);const at=spread(1,.045+profile.detail*.05),n=Math.round(w*h/unit/unit/(46-profile.detail*22));
     for(let i=0;i<n;i++){
       const u=rand(),v=rand(),list=[];let sum=0;at(u,v,3.2,(k,e)=>{sum+=k;list.push([k,e])});
       let q=rand()*sum,pick=list[0][1];for(const [k,e] of list){if((q-=k)<=0){pick=e;break}}
       const r=unit*(.55+rand()**3*1.5);g.fillStyle=css(rand()<.22?mix(pick.color,extreme,.3):pick.color,.55+rand()*.45);g.beginPath();g.arc(u*w,v*h,r,0,TAU);g.fill();
     }
   }else if(id==='album-planes'){
     // Weighted binary space partition; exact relative areas before clipping.
     function partition(items,x,y,ww,hh){
       if(items.length===1){block(x,y,ww,hh,css(items[0].color));return}
       const horizontal=ww/hh>1.08*s;const ordered=[...items].sort((a,b)=>horizontal?a.x-b.x:a.y-b.y);
       const total=ordered.reduce((n,e)=>n+e.weight,0);let i=1,m=ordered[0].weight;
       while(i<ordered.length-1&&m+ordered[i].weight/2<total/2)m+=ordered[i++].weight;
       const t=m/total;if(horizontal){partition(ordered.slice(0,i),x,y,ww*t,hh);partition(ordered.slice(i),x+ww*t,y,ww*(1-t),hh)}else{partition(ordered.slice(0,i),x,y,ww,hh*t);partition(ordered.slice(i),x,y+hh*t,ww,hh*(1-t))}
     }
     partition(anchors,0,0,w,h);
   }else if(id==='album-strata'||id==='album-current'){
     // One deformation moves every line, so that lines draw together and part
     // but never cross, and each colour keeps its share of the page.
     const flow=id==='album-current',list=flow?[...anchors].sort((a,b)=>a.home[1]-a.home[0]-(b.home[1]-b.home[0])):sorted,colour=scale(list,flow?.9:0);
     const angle=flow?-.35+(.18-profile.contrast)*.35:0,long=Math.abs(w*Math.cos(angle))+Math.abs(h*Math.sin(angle)),deep=Math.abs(w*Math.sin(angle))+Math.abs(h*Math.cos(angle));
     const calm=Math.min(1,long/deep),[p1,p2,p3,p4]=[-turn,turn,-turn,0].map(n=>rand()*TAU+n),wave=(q,u)=>flow
       ?.10*Math.sin(u*4.6*s+p1)+.075*Math.sin(u*3.1*s+p2+q*3.4)*Math.sin(q*Math.PI)*2+.035*Math.sin(u*8.3*s+p3+q*7)
       :calm*(.035*Math.sin(u*5*s+p1+q*1.6)+.03*Math.sin(u*9.7*s+p2+q*5.2)+.009*Math.sin(u*23*s+p3+q*9));
     const reach=flow?.24:.08,steps=Math.ceil(long/unit/(flow?9:5)),path=q=>{g.beginPath();for(let i=0;i<=steps;i++){const u=i/steps;g.lineTo((u-.5)*long,(q-.5+wave(q,u))*deep)}};
     // A thread reaches under the next one, no further.
     const area=(q,to)=>{path(q);if(to===undefined){g.lineTo(long/2,deep*2);g.lineTo(-long/2,deep*2)}else for(let i=steps;i>=0;i--){const u=i/steps;g.lineTo((u-.5)*long,(to-.5+wave(to,u))*deep)}g.closePath();g.fill()};
     g.save();g.translate(w/2,h/2);g.rotate(angle);g.fillStyle=css(list[0].color);g.fillRect(-long,-deep,long*2,deep*2);
     if(flow){
       // Silk: threads of slightly uneven tone, their colours passing over.
       const n=Math.round(150/s);for(let i=Math.floor(-reach*n);i<n*(1+reach);i++){const q=i/n,tone=colour(Math.max(0,Math.min(1,q)));g.fillStyle=css(mix(tone,extreme,.04+.13*(.5+.5*Math.sin(i*.55+p4))*(.5+.5*Math.sin(i*.137+p3))+(i%2)*.035));area(q,q+1.7/n)}
     }else{
       let at=0;for(const [i,e] of list.entries()){
         if(i){g.fillStyle=css(e.color);area(at)}
         // Fine beds inside a layer, closer towards its foot.
         const beds=Math.max(2,Math.round(e.weight*34));g.lineWidth=unit*.9;
         for(let k=1;k<beds;k++){g.strokeStyle=css(mix(e.color,extreme,.16+.2*rand()),.85);path(at+e.weight*Math.sqrt(k/beds));g.stroke()}
         at+=e.weight;
       }
     }
     g.restore();
   }else if(id==='album-veil'){
     g.fillStyle=css(anchors[0].color);g.fillRect(0,0,w,h);
     for(const e of [...anchors].sort((a,b)=>b.weight-a.weight)){const ww=w*Math.min(1.5,(.16+Math.sqrt(e.weight)*1.55)*s),hh=h*Math.min(1.6,(.24+e.spread*1.8)*s);block(w*e.x-ww/2,h*e.y-hh/2,ww,hh,css(e.color,.78))}
   }else if(id==='album-spectrum'){
     const ordered=[...anchors].sort((a,b)=>a.x-b.x||a.y-b.y);let x=0;
     for(const e of ordered){block(x,0,e.weight*w,h,css(e.color));x+=e.weight*w}
   }else if(id==='album-horizon'){
     const grad=g.createLinearGradient(0,0,0,h);let y=0;
     for(const e of sorted){grad.addColorStop(Math.min(1,y+e.weight*.5),css(e.color));y+=e.weight}
     g.fillStyle=grad;g.fillRect(0,0,w,h);grain();
   }else if(id==='album-radial'){
     // Rings of true circles, each with the area of its colour, turned like a
     // record: fine grooves, and a tone which deepens towards the next ring.
     const cx=anchors.reduce((n,e)=>n+e.home[0]*e.weight,0)*w,cy=anchors.reduce((n,e)=>n+e.home[1]*e.weight,0)*h,far=e=>Math.hypot(e.home[0]*w-cx,e.home[1]*h-cy);
     const radius=Math.max(Math.hypot(cx,cy),Math.hypot(w-cx,cy),Math.hypot(cx,h-cy),Math.hypot(w-cx,h-cy));
     const ordered=[...anchors].sort((a,b)=>far(a)-far(b)),rings=[];let q=time%1-1;
     // Area by area the rings move outward; what leaves comes up in the middle.
     for(const e of [...ordered,...ordered]){const to=q+e.weight;if(to>1e-6&&q<1)rings.push({color:e.color,gap:unit*(7+e.phase%1*9)*s,from:Math.sqrt(Math.max(0,q))*radius,to:Math.sqrt(to)*radius});q=to}
     for(const e of rings.reverse()){
       const grad=g.createRadialGradient(cx,cy,e.from,cx,cy,e.to);grad.addColorStop(0,css(e.color));grad.addColorStop(1,css(mix(e.color,extreme,.2)));g.fillStyle=grad;g.beginPath();g.arc(cx,cy,e.to+unit,0,TAU);g.fill();
       g.lineWidth=unit*.8;
       for(let r=e.to-e.gap;r>e.from+e.gap*.5;r-=e.gap){g.strokeStyle=css(mix(e.color,extreme,.34),.5);g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke()}
     }
     grain();
   }else if(id==='album-contours'){
     // A relief: every colour a height, every place a mean of those around it.
     // Levels are set by rank, so each colour keeps its share of the page.
     const light=[...anchors].sort((a,b)=>lum(a.color)-lum(b.color)),colour=scale(light,1);let sum=0;const height=new Map(light.map(e=>{sum+=e.weight;return [e.phase,sum-e.weight/2]}));
     const cell=size/130,nx=Math.ceil(w/cell)+5,ny=Math.ceil(h/cell)+5,f=new Float64Array(nx*ny),at=spread(.8,.035);let inner=[];
     for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
       const u=(x-2)*cell/w,v=(y-2)*cell/h;let n=0,t=0;at(u,v,3,(k,e)=>{n+=k;t+=k*height.get(e.phase)});
       const edge=!x||!y||x===nx-1||y===ny-1;f[y*nx+x]=edge?-1:t/n;if(u>=0&&u<=1&&v>=0&&v<=1)inner.push(t/n);
     }
     inner=Float64Array.from(inner).sort();const n=Math.round(26/s);g.fillStyle=css(colour(.5/n));g.fillRect(0,0,w,h);
     for(let i=1;i<n;i++){
       g.beginPath();
       for(const loop of albumOutlines(f,nx,ny,inner[Math.floor(i/n*inner.length)])){
         const P=loop.map(([x,y])=>[(x-2)*cell,(y-2)*cell]),last=P.at(-1);g.moveTo((last[0]+P[0][0])/2,(last[1]+P[0][1])/2);
         P.forEach((p,k)=>{const b=P[(k+1)%P.length];g.quadraticCurveTo(p[0],p[1],(p[0]+b[0])/2,(p[1]+b[1])/2)});g.closePath();
       }
       const tone=colour((i+.5)/n);g.fillStyle=css(tone);g.fill();g.strokeStyle=css(mix(tone,extreme,.3),.7);g.lineWidth=unit*.9;g.stroke();
     }
   }else if(id==='album-flute'){
     // Fluted glass: each rib gathers a wide strip of the field behind it.
     const behind=clouds(.85,.03,4.5),n=Math.max(6,Math.round(w/size*22/s)),rib=w/n,B=behind.width,wide=Math.min(B,rib/w*B*6.5);
     for(let i=0;i<n;i++){
       const x=Math.round(i*rib),ww=Math.round((i+1)*rib)-x,from=Math.max(0,Math.min(B-wide,(i+.5)*rib/w*B-wide/2));g.drawImage(behind,from,0,wide,behind.height,x,0,ww,h);
       const shade=g.createLinearGradient(x,0,x+ww,0);for(const [at,k] of [[0,.34],[.3,.02],[.72,0],[1,.16]])shade.addColorStop(at,css(extreme,k));g.fillStyle=shade;g.fillRect(x,0,ww,h);
     }
     grain();
   }else if(id==='album-discs'){
     // Inks which multiply, or lights which add: where two meet, the tone moves
     // away from the lettering, so that no overlap costs legibility.
     const most=[...anchors].sort((a,b)=>b.weight-a.weight),bright=extreme[0]>0;g.fillStyle=css(most[0].color);g.fillRect(0,0,w,h);
     for(const e of most.slice(1)){
       g.beginPath();g.arc(e.x*w,e.y*h,Math.sqrt(e.weight*w*h*1.7/Math.PI)*s,0,TAU);g.fillStyle=css(e.color,.5);g.fill();
       g.globalCompositeOperation=bright?'screen':'multiply';g.fillStyle=css(mix(e.color,bright?[0,0,0]:[255,255,255],.45));g.fill();g.globalCompositeOperation='source-over';
     }
   }else if(id==='album-weave'){
     // Cloth: one order of colours in warp and weft, each as wide as its weight,
     // mirrored at the turn and bound in twill. So fine a pattern disturbs
     // small lettering; its threads keep further from the ink than a plain ground.
     const sett=[...anchors].sort((a,b)=>a.x-b.x).map(e=>({...e,color:mix(e.color,extreme,.2)})),run=[...sett,...[...sett].reverse()],repeat=size*.62*s,thread=Math.max(1,Math.round(unit*1.5));
     const bands=(long,put)=>{let at=long%repeat/2-repeat;while(at<long)for(const e of run){const from=Math.round(at);at+=e.weight*repeat/2;put(from,Math.round(at)-from,css(e.color))}};
     bands(h,(y,t,fill)=>{g.fillStyle=fill;g.fillRect(0,y,w,t)});
     const warp=albumSheet(2,w,h),k=warp.getContext('2d'),tile=document.createElement('canvas');tile.width=tile.height=thread*4;const knot=tile.getContext('2d');
     for(let y=0;y<4;y++)for(const x of [y,y+1])knot.fillRect(x%4*thread,y*thread,thread,thread);
     k.globalCompositeOperation='copy';k.fillStyle=css(run[0].color);k.fillRect(0,0,w,h);k.globalCompositeOperation='source-over';bands(w,(x,t,fill)=>{k.fillStyle=fill;k.fillRect(x,0,t,h)});
     k.globalCompositeOperation='destination-in';k.fillStyle=k.createPattern(tile,'repeat');k.fillRect(0,0,w,h);g.drawImage(warp,0,0);
   }else{
     // Square cells, whatever the page.
     const cell=Math.sqrt(w*h/160)*s,cols=Math.max(1,Math.round(w/cell)),rows=Math.max(1,Math.round(h/cell)),ww=w/cols,hh=h/rows;
     for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
       const x=(i+.5)/cols,y=(j+.5)/rows,weights=anchors.map(e=>e.weight/(.035+(x-e.x)**2+(y-e.y)**2+e.spread*.03)),total=weights.reduce((a,b)=>a+b,0);let q=rand()*total,k=0;while(k<weights.length-1&&(q-=weights[k])>0)k++;
       block(i*ww,j*hh,ww,hh,css(anchors[k].color));
     }
   }
   if(moving){c.save();c.globalAlpha=a;c.drawImage(field,0,0,W,H);c.restore();return}
   albumFieldCache.set(key,field);
   // Small previews may all stay, full pages only the last few.
   const big=[...albumFieldCache].filter(([,f])=>f.width*f.height>2e5),small=albumFieldCache.size-big.length;
   if(big.length>3)albumFieldCache.delete(big[0][0]);if(small>24)albumFieldCache.delete([...albumFieldCache].find(([,f])=>f.width*f.height<=2e5)[0]);
 }
 c.save();c.globalAlpha=a;c.drawImage(field,0,0,W,H);c.restore();
}
