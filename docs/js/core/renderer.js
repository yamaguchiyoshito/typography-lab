validateRegistry();
const thumbMode=new URLSearchParams(location.search).get("thumbnail")==="1";
const $=id=>document.getElementById(id),canvas=$('canvas'),stage=$('stage');
let ctx=canvas.getContext('2d');
const mask=document.createElement('canvas'),mc=mask.getContext('2d',{willReadFrequently:true}),target=document.createElement('canvas'),tc=target.getContext('2d',{willReadFrequently:true});
let W=800,H=500,fullH=500,DPR=1,mode=0,playing=true,t=0,last=performance.now(),seed=321,pts=[],edges=[],skeleton=[],glyphs=[],targetPts=[],grid=[],gw=0,gh=0,step=4,fs=80,dirty=true, mic=null,micStream=null,micCtx=null, audioData=null,targetWord="世界のかたち";
const defaults=modes.map((_,i)=>i===16?[55,20]:i===29?[45,65]:i===30?[35,90]:i===32?[35,65]:i===52?[55,40]:i===1284?[50,100]:artStudies[i-artStudyFirst]?.direction==='lenticular'?[14,49]:[50,50]), values=defaults.map(v=>v.slice());
let ripple=null,components=null,analysisCache={};let pointer=null,pointerTrail=[];canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();ripple={x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*fullH/r.height,start:t}});canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*fullH/r.height};pointerTrail.push({...pointer});if(pointerTrail.length>200)pointerTrail.shift()});canvas.addEventListener('pointerleave',()=>pointer=null);
const TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rand=(n)=>{let k=Math.sin(n*127.1+seed*19.19)*43758.5453;return k-Math.floor(k)},mix=(a,b,t)=>a+(b-a)*t;
const ink=()=>$('ink').value,bg=()=>$('bg').value,word=()=>Array.from($('word').value||' ').slice(0,32).join(''),font=sz=>`${$('weight').value} ${sz}px ${$('font').value}`;
const subtitleText=()=>Array.from($('subtitle')?.value??'').slice(0,64).join('').trim();
function resize(){const bounds=stage.getBoundingClientRect(),r=typeof formatResize==='function'?formatResize(bounds):bounds;W=Math.max(100,Math.round(r.width));fullH=Math.max(100,Math.round(r.height));H=subtitleText()?Math.max(80,fullH-Math.max(28,Math.round(fullH*.17))):fullH;DPR=Math.min(2,devicePixelRatio||1);canvas.width=W*DPR;canvas.height=fullH*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);dirty=true}
function drawSubtitle(){
 const text=subtitleText();if(!text)return;
 const height=fullH-H;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=bg();ctx.fillRect(0,H,W,height);
 const px=Math.min(32,Math.max(12,fullH*.047),height*.50);ctx.font='400 '+px+'px '+$('font').value;const width=ctx.measureText(text).width;
 ctx.font='400 '+Math.min(px,px*W*.84/Math.max(1,width))+'px '+$('font').value;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink();ctx.fillText(text,W/2,H+height*.40);ctx.restore();
}
if(!document.body.hasAttribute("data-composition"))new ResizeObserver(resize).observe(stage);
function drawMask(c,cv,str){cv.width=W;cv.height=H;c.clearRect(0,0,W,H);c.fillStyle='#fff';c.font=font(100);const max=c.measureText(str).width||100;const base=Math.min(148,H*.32,W*.81/max*100);const s=Math.max(8,base*Number($('size').value)/100);c.font=font(s);c.textAlign='center';c.textBaseline='middle';c.fillText(str,W/2,H/2);return s}
// Beside a jacket the page is not a whole number of points wide, the canvas is.
function sample(c){const row=c.canvas.width,img=c.getImageData(0,0,row,c.canvas.height).data,out=[];for(let y=step/2;y<H;y+=step)for(let x=step/2;x<W;x+=step){if(img[(Math.floor(y)*row+Math.floor(x))*4+3]>100)out.push({x,y})}return out}
let maskRevision=0;
// A work taken up again beside a jacket may ask for letters read on a finer grid, and for the
// colours of the page in place of its own. See jacket-retouch.js. Everything else is as before.
// A finer cell is a whole number of pixels of the canvas, or the cells would show as a mesh.
// Or the title is set plain, with the technique about it: jacket-ornaments.js.
let letterFineness=1,frameColours=null,frameLetters=null;
function rebuild(){maskRevision++;dirty=false;components=null;analysisCache={};fs=drawMask(mc,mask,word());step=Math.max(3,Math.ceil(Math.sqrt(W*H/36000)));if(letterFineness>1)step=Math.max(1,Math.round(step*DPR/letterFineness))/DPR;pts=sample(mc);drawMask(tc,target,targetWord);targetPts=sample(tc);gw=Math.ceil(W/step);gh=Math.ceil(H/step);grid=new Float32Array(gw*gh);for(const p of pts)grid[Math.floor(p.y/step)*gw+Math.floor(p.x/step)]=1e4;
for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){let j=y*gw+x;if(grid[j])grid[j]=Math.min(grid[j],grid[j-1]+1,grid[j-gw]+1,grid[j-gw-1]+1.414,grid[j-gw+1]+1.414)}
for(let y=gh-2;y>0;y--)for(let x=gw-2;x>0;x--){let j=y*gw+x;if(grid[j])grid[j]=Math.min(grid[j],grid[j+1]+1,grid[j+gw]+1,grid[j+gw+1]+1.414,grid[j+gw-1]+1.414)}
edges=[];skeleton=[];for(const p of pts){let j=Math.floor(p.y/step)*gw+Math.floor(p.x/step),d=grid[j];p.d=d;if(d<=1.5)edges.push(p);if(d>0&&((d>=grid[j-1]&&d>=grid[j+1])||(d>=grid[j-gw]&&d>=grid[j+gw])))skeleton.push(p)}
ctx.font=font(fs);const chars=Array.from(word()),widths=chars.map(ch=>ctx.measureText(ch).width);let x=(W-widths.reduce((s,n)=>s+n,0))/2;glyphs=chars.map((ch,i)=>{let w=widths[i],g={ch,x:x+w/2,y:H/2,w};x+=w;return g})}
const dot=(x,y,r=1)=>{ctx.beginPath();ctx.arc(x,y,Math.max(.2,r),0,TAU);ctx.fill()};
function line(x,y,X,Y){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
function glyph(ch,x,y,scale=1,angle=0,alpha=1,color=ink()){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);ctx.globalAlpha=clamp(alpha);ctx.fillStyle=color;ctx.font=font(fs);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ch,0,0);ctx.restore()}
function whole(x=W/2,y=H/2,s=1,angle=0,alpha=1,color=ink()){glyph(word(),x,y,s,angle,alpha,color)}
// The outlines of the word as closed loops, half way between inside and outside.
function traceOutlines({data,width:w,height:h}){
 const at=(x,y)=>data[(y*w+x)*4+3]-127.5,next=new Map();
 const key=(x,y,down)=>(y*w+x)*2+down,place=k=>{const down=k%2,n=(k-down)/2,x=n%w,y=(n-x)/w,p=at(x,y),q=down?at(x,y+1):at(x+1,y),u=p/(p-q);return {x:x+.5+(down?0:u),y:y+.5+(down?u:0)}};
 for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){
  const c=(at(x,y)>0?1:0)|(at(x+1,y)>0?2:0)|(at(x+1,y+1)>0?4:0)|(at(x,y+1)>0?8:0);
  if(c===0||c===15)continue;
  const N=key(x,y,0),S=key(x,y+1,0),L=key(x,y,1),R=key(x+1,y,1);
  // Ink always lies on the right.
  const join={1:[L,N],2:[N,R],3:[L,R],4:[R,S],5:[L,N,R,S],6:[N,S],7:[L,S],8:[S,L],9:[S,N],10:[N,R,S,L],11:[S,R],12:[R,L],13:[R,N],14:[N,L]}[c];
  for(let i=0;i<join.length;i+=2)next.set(join[i],join[i+1]);
 }
 const loops=[];
 for(const start of [...next.keys()]){
  if(!next.has(start))continue;
  const loop=[];
  for(let k=start;next.has(k);){loop.push(place(k));const n=next.get(k);next.delete(k);k=n}
  if(loop.length>5)loops.push(loop);
 }
 return loops;
}
// The same of the word at twice the size, for letters which are bent as a whole.
function bentWord(bend){
 const big=2,loops=analysisCache.bigOutlines??=(()=>{
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});g.font=font(fs);g.textAlign='center';g.textBaseline='middle';
  const m=g.measureText(word()),l=Math.ceil(m.actualBoundingBoxLeft)+3,o=Math.ceil(m.actualBoundingBoxAscent)+3,r=Math.ceil(m.actualBoundingBoxRight)+3,u=Math.ceil(m.actualBoundingBoxDescent)+3;
  c.width=Math.max(4,(l+r)*big);c.height=Math.max(4,(o+u)*big);
  g.setTransform(big,0,0,big,l*big,o*big);g.font=font(fs);g.textAlign='center';g.textBaseline='middle';g.fillText(word(),0,0);
  return traceOutlines(g.getImageData(0,0,c.width,c.height)).map(loop=>loop.map(p=>({x:p.x/big-l,y:p.y/big-o})));
 })();
 ctx.beginPath();
 for(const loop of loops){loop.forEach((p,i)=>{const [x,y]=bend(p.x,p.y);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath()}
 ctx.fill('evenodd');
}
// Keep analysis masks on the old logical grid. Raster drawing uses a separate
// vector-rendered, tightly cropped glyph mask at the requested output scale.
let activeRasterRatio=1,detailMaskKey='',detailMaskRegion=null;
const detailMask=document.createElement('canvas'),detailMaskCtx=detailMask.getContext('2d');
function getDetailMask(ratio){
 if(ratio<=1.08)return null;
 const key=maskRevision+'|'+ratio;
 if(key===detailMaskKey)return detailMaskRegion;
 detailMaskCtx.font=font(fs);detailMaskCtx.textAlign='center';detailMaskCtx.textBaseline='middle';
 const m=detailMaskCtx.measureText(word()),pad=3;
 const x=Math.max(0,Math.floor(W/2-(m.actualBoundingBoxLeft??m.width/2)-pad)),y=Math.max(0,Math.floor(H/2-(m.actualBoundingBoxAscent??fs)-pad)),r=Math.min(W,Math.ceil(W/2+(m.actualBoundingBoxRight??m.width/2)+pad)),b=Math.min(H,Math.ceil(H/2+(m.actualBoundingBoxDescent??fs)+pad));
 const w=Math.max(1,r-x),h=Math.max(1,b-y),scale=Math.min(ratio,8192/Math.max(w,h),Math.sqrt(8000000/(w*h)));
 detailMask.width=Math.max(1,Math.ceil(w*scale));detailMask.height=Math.max(1,Math.ceil(h*scale));
 const rx=detailMask.width/w,ry=detailMask.height/h;
 detailMaskCtx.setTransform(rx,0,0,ry,-x*rx,-y*ry);detailMaskCtx.font=font(fs);detailMaskCtx.textAlign='center';detailMaskCtx.textBaseline='middle';detailMaskCtx.fillStyle='#fff';detailMaskCtx.fillText(word(),W/2,H/2);
 detailMaskRegion={canvas:detailMask,x,y,w,h,rx,ry};detailMaskKey=key;return detailMaskRegion;
}
function drawGlyphMask(...args){
 const m=getDetailMask(activeRasterRatio);
 if(!m){ctx.drawImage(mask,...args);return}
 let sx=0,sy=0,sw=W,sh=H,dx=0,dy=0,dw=W,dh=H;
 if(args.length===2)[dx,dy]=args;else if(args.length===4)[dx,dy,dw,dh]=args;else [sx,sy,sw,sh,dx,dy,dw,dh]=args;
 if(sw<=0||sh<=0||dw<=0||dh<=0){ctx.drawImage(mask,...args);return}
 const l=Math.max(sx,m.x),top=Math.max(sy,m.y),r=Math.min(sx+sw,m.x+m.w),b=Math.min(sy+sh,m.y+m.h);
 if(r<=l||b<=top)return;
 ctx.drawImage(m.canvas,(l-m.x)*m.rx,(top-m.y)*m.ry,(r-l)*m.rx,(b-top)*m.ry,dx+(l-sx)*dw/sw,dy+(top-sy)*dh/sh,(r-l)*dw/sw,(b-top)*dh/sh);
}
const gpuDetailMask=document.createElement('canvas'),gpuDetailCtx=gpuDetailMask.getContext('2d');let gpuDetailKey='';
function getGPUDetailMask(w,h){
 if(activeRasterRatio<=1.08)return mask;
 const key=maskRevision+'|'+w+'|'+h;if(key===gpuDetailKey)return gpuDetailMask;
 gpuDetailMask.width=w;gpuDetailMask.height=h;gpuDetailCtx.setTransform(w/W,0,0,h/H,0,0);gpuDetailCtx.font=font(fs);gpuDetailCtx.fillStyle='#fff';gpuDetailCtx.textAlign='center';gpuDetailCtx.textBaseline='middle';gpuDetailCtx.fillText(word(),W/2,H/2);gpuDetailKey=key;return gpuDetailMask;
}
function strips(n,transform){let h=H/n;for(let i=0;i<n;i++){let y=Math.floor(i*h),hh=Math.min(H-y,Math.ceil(h)+1);let [dx,dy,s=1]=transform(i,y,h);drawGlyphMask(0,y,W,hh,W/2-W*s/2+dx,y+dy,W*s,hh)}}
function tinted(fn){ctx.save();ctx.globalCompositeOperation='source-over';fn();ctx.restore()}
function colorMask(){ctx.globalCompositeOperation='source-in';ctx.fillStyle=ink();ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}
function maskEffect(fn){ctx.clearRect(0,0,W,H);fn();colorMask();ctx.globalCompositeOperation='destination-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}

function freqItems(){let m=new Map();for(const ch of word())m.set(ch,(m.get(ch)||0)+1);return [...m.entries()].sort((a,b)=>b[1]-a[1])}
function sumGrid(){if(analysisCache.integral)return analysisCache.integral;let stride=gw+1,v=new Uint32Array((gw+1)*(gh+1));for(let y=0;y<gh;y++){let k=0;for(let x=0;x<gw;x++){k+=grid[y*gw+x]>0?1:0;v[(y+1)*stride+x+1]=v[y*stride+x+1]+k}}return analysisCache.integral=v}
function rectCount(x,y,w,h){const v=sumGrid(),z=gw+1;return v[(y+h)*z+x+w]-v[(y+h)*z+x]-v[y*z+x+w]+v[y*z+x]}
function reflectCoord(x,max){let q=((x%(max*2))+max*2)%(max*2);return q>max?max*2-q:q}


function exteriorInfo(){if(analysisCache.exterior)return analysisCache.exterior;let d=new Float32Array(gw*gh);d.fill(1e5);for(let j=0;j<d.length;j++)if(grid[j])d[j]=0;for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let j=y*gw+x;if(x)d[j]=Math.min(d[j],d[j-1]+1);if(y)d[j]=Math.min(d[j],d[j-gw]+1)}for(let y=gh-1;y>=0;y--)for(let x=gw-1;x>=0;x--){let j=y*gw+x;if(x<gw-1)d[j]=Math.min(d[j],d[j+1]+1);if(y<gh-1)d[j]=Math.min(d[j],d[j+gw]+1)}return analysisCache.exterior=d}
function holesInfo(){if(analysisCache.holes)return analysisCache.holes;let visited=new Uint8Array(gw*gh),queue=[];for(let j=0;j<visited.length;j++){let x=j%gw,y=Math.floor(j/gw);if(!grid[j]&&(x===0||x===gw-1||y===0||y===gh-1)){queue.push(j);visited[j]=1}}for(let k=0;k<queue.length;k++){let j=queue[k],x=j%gw,y=Math.floor(j/gw);for(let u of [x>0?j-1:-1,x<gw-1?j+1:-1,y>0?j-gw:-1,y<gh-1?j+gw:-1])if(u>=0&&!grid[u]&&!visited[u]){visited[u]=1;queue.push(u)}}return analysisCache.holes=visited}
function hilbert(n,i){let x=0,y=0;for(let k=1,t=i;k<n;k*=2,t=Math.floor(t/4)){let rx=1&(t>>1),ry=1&(t^rx);if(!ry){if(rx){x=k-1-x;y=k-1-y}[x,y]=[y,x]}x+=k*rx;y+=k*ry}return [x,y]}


function morphGrid(input,r,dilate){let out=new Uint8Array(gw*gh);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let hit=!dilate;outer:for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(dx*dx+dy*dy>r*r)continue;let xx=x+dx,yy=y+dy,v=xx>=0&&xx<gw&&yy>=0&&yy<gh&&input[yy*gw+xx]>0;if(dilate&&v){hit=true;break outer}if(!dilate&&!v){hit=false;break outer}}out[y*gw+x]=hit?1:0}return out}
function compInfo(){if(analysisCache.compInfo)return analysisCache.compInfo;let lab=new Int32Array(gw*gh),sizes=[0],id=0;for(let j=0;j<lab.length;j++){if(!grid[j]||lab[j])continue;id++;lab[j]=id;let queue=[j];for(let i=0;i<queue.length;i++){let k=queue[i],x=k%gw,y=Math.floor(k/gw);for(let n of [x>0?k-1:-1,x<gw-1?k+1:-1,y>0?k-gw:-1,y<gh-1?k+gw:-1])if(n>=0&&grid[n]&&!lab[n]){lab[n]=id;queue.push(n)}}sizes[id]=queue.length}return analysisCache.compInfo={lab,sizes}}


function pointHull(nodes){const a=[...nodes].sort((p,q)=>p.x-q.x||p.y-q.y);if(a.length<3)return a;const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x),lower=[],upper=[];for(let p of a){while(lower.length>1&&cross(lower.at(-2),lower.at(-1),p)<=0)lower.pop();lower.push(p)}for(let i=a.length-1;i>=0;i--){let p=a[i];while(upper.length>1&&cross(upper.at(-2),upper.at(-1),p)<=0)upper.pop();upper.push(p)}return lower.slice(0,-1).concat(upper.slice(0,-1))}
function compStats(){if(analysisCache.stats)return analysisCache.stats;let {lab,sizes}=compInfo(),data=sizes.map((n,id)=>({id,n,x:0,y:0,per:0}));for(let j=0;j<lab.length;j++){let k=lab[j];if(!k)continue;let p=data[k],x=j%gw,y=Math.floor(j/gw);p.x+=(x+.5)*step;p.y+=(y+.5)*step;for(let z of [x>0?j-1:-1,x<gw-1?j+1:-1,y>0?j-gw:-1,y<gh-1?j+gw:-1])if(z<0||lab[z]!==k)p.per+=step}for(let p of data)if(p.n){p.x/=p.n;p.y/=p.n}return analysisCache.stats=data.slice(1)}
function geoDist(start){let key='geo'+start;if(analysisCache[key])return analysisCache[key];let dist=new Int32Array(grid.length).fill(-1),prev=new Int32Array(grid.length).fill(-1),queue=[];if(start>=0&&grid[start]){dist[start]=0;queue.push(start)}for(let i=0;i<queue.length;i++){let j=queue[i],x=j%gw,y=Math.floor(j/gw);for(let z of [x?j-1:-1,x<gw-1?j+1:-1,y?j-gw:-1,y<gh-1?j+gw:-1])if(z>=0&&grid[z]&&dist[z]<0){dist[z]=dist[j]+1;prev[z]=j;queue.push(z)}}return analysisCache[key]={dist,prev,far:queue.at(-1)??start}}
function strokePoly(nodes){if(!nodes.length)return;ctx.beginPath();ctx.moveTo(nodes[0].x,nodes[0].y);for(let p of nodes.slice(1))ctx.lineTo(p.x,p.y);ctx.closePath();ctx.stroke()}


function targetGrid(){if(analysisCache.targetGrid)return analysisCache.targetGrid;let out=new Uint8Array(gw*gh);for(let p of targetPts){let j=Math.floor(p.y/step)*gw+Math.floor(p.x/step);if(j>=0&&j<out.length)out[j]=1}return analysisCache.targetGrid=out}
function dctBlocks(){if(analysisCache.dctBlocks)return analysisCache.dctBlocks;let cos=Array.from({length:8},(_,k)=>Array.from({length:8},(_,x)=>Math.cos((2*x+1)*k*Math.PI/16)*(k===0?Math.sqrt(1/8):.5))),blocks=[];for(let y=0;y<gh;y+=8)for(let x=0;x<gw;x+=8){let count=rectCount(x,y,Math.min(8,gw-x),Math.min(8,gh-y));if(!count)continue;let c=new Float32Array(64);for(let v=0;v<8;v++)for(let u=0;u<8;u++){let val=0;for(let yy=0;yy<8;yy++)for(let xx=0;xx<8;xx++)if(x+xx<gw&&y+yy<gh&&grid[(y+yy)*gw+x+xx])val+=cos[u][xx]*cos[v][yy];c[v*8+u]=val}blocks.push({x,y,c})}return analysisCache.dctBlocks={cos,blocks}}


function growEden(amount,rough){let key='eden'+Math.round(rough*100),m=analysisCache[key];if(!m||m.gen>amount){let arr=Uint8Array.from(grid,v=>v>0?1:0),front=[],seen=new Uint8Array(grid.length);const add=j=>{if(j>=0&&j<arr.length&&!arr[j]&&!seen[j]){seen[j]=1;front.push(j)}};for(let j=0;j<arr.length;j++)if(arr[j]){let x=j%gw,y=Math.floor(j/gw);if(x)add(j-1);if(x<gw-1)add(j+1);if(y)add(j-gw);if(y<gh-1)add(j+gw)}m={arr,front,seen,gen:0};analysisCache[key]=m}while(m.gen<amount&&m.front.length){let k=Math.floor(rand(m.gen+313+rough*99)*m.front.length),j=m.front[k];m.front[k]=m.front.at(-1);m.front.pop();m.arr[j]=2;let x=j%gw,y=Math.floor(j/gw);for(let z of [x>0?j-1:-1,x<gw-1?j+1:-1,y>0?j-gw:-1,y<gh-1?j+gw:-1])if(z>=0&&!m.arr[z]&&!m.seen[z]){m.seen[z]=1;m.front.push(z)}m.gen++}return m.arr}


function byteBits(){return Array.from(new TextEncoder().encode(word()),v=>v.toString(2).padStart(8,'0')).join('')}
function ham74(bits){let d=Array.from(bits,Number),a=[0,0,d[0]||0,0,d[1]||0,d[2]||0,d[3]||0];a[0]=a[2]^a[4]^a[6];a[1]=a[2]^a[5]^a[6];a[3]=a[4]^a[5]^a[6];return a}
function signalProfile(){if(analysisCache.profile)return analysisCache.profile;let f=Array.from({length:gw},(_,x)=>rectCount(x,0,1,gh)),max=Math.max(1,...f);return analysisCache.profile=f.map(x=>x/max)}
function fnv32(str,seed=2166136261){let h=seed>>>0;for(let b of new TextEncoder().encode(str))h=Math.imul(h^b,16777619)>>>0;return h}
function dpAlign(a,b,edit=false){let d=Array.from({length:a.length+1},()=>new Int32Array(b.length+1));for(let i=0;i<=a.length;i++)for(let j=0;j<=b.length;j++){if(edit){if(!i||!j)d[i][j]=i+j;else d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i]!==b[j]?1:0))}else if(i&&j)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1])}return d}

function pageText(str,x,y,maxWidth,scale=.75,alpha=1,color=ink()){ctx.font=font(fs);let width=Math.max(1,ctx.measureText(str).width);glyph(str,x,y,Math.min(scale,maxWidth/width),0,alpha,color)}
function pageRect(x,y,w,h,alpha=.35){ctx.globalAlpha=alpha;ctx.strokeRect(x,y,w,h);ctx.globalAlpha=1}
function astroCircle(x,y,r,alpha=.5){ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,Math.max(.2,r),0,TAU);ctx.stroke();ctx.globalAlpha=1}
function astroEllipse(x,y,rx,ry,alpha=.5){ctx.globalAlpha=alpha;ctx.beginPath();ctx.ellipse(x,y,Math.max(.2,rx),Math.max(.2,ry),0,0,TAU);ctx.stroke();ctx.globalAlpha=1}
function astroDisk(x,y,r,light=1,angle=0,shadow=.12){let cell=Math.max(8,r*.24),seq=glyphs;let k=0;for(let yy=-r;yy<=r;yy+=cell)for(let xx=-r;xx<=r;xx+=cell){let z2=1-(xx*xx+yy*yy)/(r*r);if(z2<.03)continue;let z=Math.sqrt(z2),q=(xx/r*Math.cos(angle)+yy/r*Math.sin(angle))*Math.sqrt(Math.max(0,1-light*light))+z*light;glyph(seq[k++%seq.length].ch,x+xx,y+yy,Math.min(.6,cell/fs*.76),0,q>0?.96:shadow)}astroCircle(x,y,r,.22)}
function astroHue(u){return 'hsl('+Math.round(260*(1-clamp(u)))+',84%,62%)'}
function geoPath(fn,n=100,alpha=.5){ctx.globalAlpha=alpha;ctx.beginPath();for(let j=0;j<=n;j++){let p=fn(j/n*TAU);if(j)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1])}ctx.stroke();ctx.globalAlpha=1}
function geoProject(x,y,z,ang,depth=1){let X=x*Math.cos(ang)+z*Math.sin(ang),Z=-x*Math.sin(ang)+z*Math.cos(ang),Y=y*Math.cos(.35)-Z*Math.sin(.35),D=y*Math.sin(.35)+Z*Math.cos(.35);let r=Math.min(W,H)*.31,k=1/(1+depth*D*.16);return [W/2+X*r*k,H/2+Y*r*k,D]}
function geoGlyphPath(fn){let n=glyphs.length;let data=glyphs.map((g,i)=>({g,p:fn(i/n*TAU+t*.18)})).sort((a,b)=>(b.p[2]||0)-(a.p[2]||0));for(let {g,p} of data)glyph(g.ch,p[0],p[1],.55,0,.82)}
function geo4(v,a,b,dist=3.5){let [x,y,z,w]=v,c=Math.cos(a),d=Math.sin(a);[x,w]=[x*c-w*d,x*d+w*c];c=Math.cos(b);d=Math.sin(b);[y,z]=[y*c-z*d,y*d+z*c];let k=dist/(dist-w);return geoProject(x*k*.65,y*k*.65,z*k*.65,.4,1)}
function paintRenderFrame(renderTarget=null){const displayCtx=ctx,priorRatio=activeRasterRatio;if(renderTarget){ctx=renderTarget.ctx;activeRasterRatio=renderTarget.ratio??1}else if(typeof typographyMode!=='undefined'&&(typographyMode!=='original'||layoutMode!=='original'))activeRasterRatio=DPR;const colours=frameColours?.();try{ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.fillStyle=ink();ctx.strokeStyle=ink();ctx.lineWidth=1;const a=values[mode][0]/100,b=values[mode][1]/100,CX=W/2,CY=H/2;
(frameLetters||renderers[mode])(a,b,CX,CY);ctx.globalAlpha=1;ctx.lineWidth=1;colours?.paint(ctx)}finally{colours?.restore();ctx=displayCtx;activeRasterRatio=priorRatio}}
const pendingFontRenders=new Set();
function render(){
 if(!thumbMode&&!document.body.hasAttribute("data-composition")){
  const value=$('font').value;
  if(displayFontPending(value)){
   if(!pendingFontRenders.has(value)){
    pendingFontRenders.add(value);
    loadDisplayFont(value).then(()=>{
     pendingFontRenders.delete(value);
     if($('font').value===value){dirty=true;render()}
    });
   }
   return;
  }
 }
 if(dirty)rebuild();
 if(typeof typographyMode==='undefined'){paintRenderFrame();drawSubtitle();return}
 const savedType=typographyMode,savedLayout=layoutMode,metaType=metaGlyphById.get(savedType),metaLayout=metaGlyphById.get(savedLayout),metaEffect=isMetaMode(mode)?mode-1285:undefined;
 const swiss=isSwissEffect(mode),study=isArtStudy(mode)&&artStudyNative();
 const integrated=(study||swiss&&swissNative())&&metaType===undefined&&metaLayout===undefined;
 if(!swiss&&!study&&savedLayout==='format-auto'&&typeof currentFormat!=='undefined')layoutMode=formatAutoLayout(currentFormat.id);
 if(metaType!==undefined)typographyMode='original';if(metaLayout!==undefined)layoutMode='original';
 try{
  const arranged=typographyMode!=='original'||layoutMode!=='original',patterns=[...new Set([metaEffect,metaLayout,metaType].filter(v=>v!==undefined))];
  if((swiss||study||isPopEffect(mode))&&!patterns.length){paintRenderFrame()}else if(patterns.length){
   const a=values[mode][0]/100,b=values[mode][1]/100;
   let source=null;
   if(arranged&&(metaEffect!==undefined||mode===1284)){drawNeutralArrangement(.5,1);source=canvas}
   else if(swiss||study||isPopEffect(mode)){paintRenderFrame();source=canvas}
   else if(metaEffect===undefined&&mode!==1284){const target=arrangementRenderTarget();paintRenderFrame(target);applyTypographyLayout(target?target.canvas:canvas,target);source=canvas}
   // Capture once; multiple selected patterns share the same macro stencil.
   const stencil=metaMacro(a,b,source);
   patterns.forEach((p,i)=>paintMetaGlyph(p,a,b,source,i>0,stencil));
  }else{const target=arrangementRenderTarget();paintRenderFrame(target);applyTypographyLayout(target?target.canvas:canvas,target)}
 }finally{typographyMode=savedType;layoutMode=savedLayout}
 if(typeof applySilhouetteComposition==='function')applySilhouetteComposition();if(!integrated)drawSubtitle();if(typeof prepareSilhouette==='function')prepareSilhouette();const cover=typeof applyJacket==='function'?applyJacket():null;if(typeof applyBackground==='function')applyBackground(cover);if(typeof paintSilhouette==='function')paintSilhouette();if(typeof paintFormatView==='function')paintFormatView()
}

