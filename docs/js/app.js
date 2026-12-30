validateRegistry();
const thumbMode=new URLSearchParams(location.search).get("thumbnail")==="1";
const $=id=>document.getElementById(id),canvas=$('canvas'),ctx=canvas.getContext('2d'),stage=$('stage');
const mask=document.createElement('canvas'),mc=mask.getContext('2d',{willReadFrequently:true}),target=document.createElement('canvas'),tc=target.getContext('2d',{willReadFrequently:true});
let W=800,H=500,DPR=1,mode=0,playing=true,t=0,last=performance.now(),seed=321,pts=[],edges=[],skeleton=[],glyphs=[],targetPts=[],grid=[],gw=0,gh=0,step=4,fs=80,dirty=true, mic=null,micStream=null,micCtx=null, audioData=null,targetWord="世界のかたち";
const defaults=modes.map((_,i)=>i===16?[55,20]:i===29?[45,65]:i===30?[35,90]:i===32?[35,65]:i===52?[55,40]:[50,50]), values=defaults.map(v=>v.slice());
let ripple=null,components=null,analysisCache={};let pointer=null,pointerTrail=[];canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();ripple={x:e.clientX-r.left,y:e.clientY-r.top,start:t}});canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};pointerTrail.push({...pointer});if(pointerTrail.length>200)pointerTrail.shift()});canvas.addEventListener('pointerleave',()=>pointer=null);
const TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rand=(n)=>{let k=Math.sin(n*127.1+seed*19.19)*43758.5453;return k-Math.floor(k)},mix=(a,b,t)=>a+(b-a)*t;
const ink=()=>$('ink').value,bg=()=>$('bg').value,word=()=>Array.from($('word').value||' ').slice(0,32).join(''),font=sz=>`${$('weight').value} ${sz}px ${$('font').value}`;
function resize(){const r=stage.getBoundingClientRect();W=Math.max(100,Math.round(r.width));H=Math.max(100,Math.round(r.height));DPR=Math.min(2,devicePixelRatio||1);canvas.width=W*DPR;canvas.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);dirty=true}
new ResizeObserver(resize).observe(stage);
function drawMask(c,cv,str){cv.width=W;cv.height=H;c.clearRect(0,0,W,H);c.fillStyle='#fff';c.font=font(100);const max=c.measureText(str).width||100;const base=Math.min(148,H*.32,W*.81/max*100);const s=Math.max(8,base*Number($('size').value)/100);c.font=font(s);c.textAlign='center';c.textBaseline='middle';c.fillText(str,W/2,H/2);return s}
function sample(c){let img=c.getImageData(0,0,W,H).data,out=[];for(let y=step/2;y<H;y+=step)for(let x=step/2;x<W;x+=step){if(img[(Math.floor(y)*W+Math.floor(x))*4+3]>100)out.push({x,y})}return out}
let maskRevision=0;
function rebuild(){maskRevision++;dirty=false;components=null;analysisCache={};fs=drawMask(mc,mask,word());step=Math.max(3,Math.ceil(Math.sqrt(W*H/36000)));pts=sample(mc);drawMask(tc,target,targetWord);targetPts=sample(tc);gw=Math.ceil(W/step);gh=Math.ceil(H/step);grid=new Float32Array(gw*gh);for(const p of pts)grid[Math.floor(p.y/step)*gw+Math.floor(p.x/step)]=1e4;
for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){let j=y*gw+x;if(grid[j])grid[j]=Math.min(grid[j],grid[j-1]+1,grid[j-gw]+1,grid[j-gw-1]+1.414,grid[j-gw+1]+1.414)}
for(let y=gh-2;y>0;y--)for(let x=gw-2;x>0;x--){let j=y*gw+x;if(grid[j])grid[j]=Math.min(grid[j],grid[j+1]+1,grid[j+gw]+1,grid[j+gw+1]+1.414,grid[j+gw-1]+1.414)}
edges=[];skeleton=[];for(const p of pts){let j=Math.floor(p.y/step)*gw+Math.floor(p.x/step),d=grid[j];p.d=d;if(d<=1.5)edges.push(p);if(d>0&&((d>=grid[j-1]&&d>=grid[j+1])||(d>=grid[j-gw]&&d>=grid[j+gw])))skeleton.push(p)}
ctx.font=font(fs);const chars=Array.from(word()),widths=chars.map(ch=>ctx.measureText(ch).width);let x=(W-widths.reduce((s,n)=>s+n,0))/2;glyphs=chars.map((ch,i)=>{let w=widths[i],g={ch,x:x+w/2,y:H/2,w};x+=w;return g})}
const dot=(x,y,r=1)=>{ctx.beginPath();ctx.arc(x,y,Math.max(.2,r),0,TAU);ctx.fill()};
function line(x,y,X,Y){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
function glyph(ch,x,y,scale=1,angle=0,alpha=1,color=ink()){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);ctx.globalAlpha=clamp(alpha);ctx.fillStyle=color;ctx.font=font(fs);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ch,0,0);ctx.restore()}
function whole(x=W/2,y=H/2,s=1,angle=0,alpha=1,color=ink()){glyph(word(),x,y,s,angle,alpha,color)}
function strips(n,transform){let h=H/n;for(let i=0;i<n;i++){let y=Math.floor(i*h),hh=Math.min(H-y,Math.ceil(h)+1);let [dx,dy,s=1]=transform(i,y,h);ctx.drawImage(mask,0,y,W,hh,W/2-W*s/2+dx,y+dy,W*s,hh)}}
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
function render(){if(dirty)rebuild();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.fillStyle=ink();ctx.strokeStyle=ink();ctx.lineWidth=1;const a=values[mode][0]/100,b=values[mode][1]/100,CX=W/2,CY=H/2;
renderers[mode](a,b,CX,CY);ctx.globalAlpha=1;ctx.lineWidth=1}
function frame(now){if(gifExporting){last=now;requestAnimationFrame(frame);return;}const dt=Math.min(.06,(now-last)/1000);last=now;if(playing)t+=dt*Number($('speed').value)/100;render();requestAnimationFrame(frame)}
function buildList(){if(thumbMode)return;let el=$('list');el.innerHTML='';const query=$('search').value.trim().toLowerCase();for(const group of [...new Set(modes.map(m=>m[1]))]){let ids=modes.map((m,i)=>[m,i]).filter(([m])=>m[1]===group&&(m.join(' ').toLowerCase().includes(query)));if(!ids.length)continue;let label=document.createElement('div');label.className='group';label.textContent=group;el.append(label);for(const [m,i] of ids){let btn=document.createElement('button');btn.className='tech'+(mode===i?' active':'');btn.setAttribute('aria-pressed',mode===i);btn.innerHTML='<span class="num">'+String(i+1).padStart(2,'0')+'</span>'+m[0];btn.onclick=()=>selectMode(i);el.append(btn)}}}
function disconnectMic(){if(micStream)micStream.getTracks().forEach(x=>x.stop());if(micCtx)micCtx.close().catch(()=>{});mic=micStream=micCtx=audioData=null}
function selectMode(i){if(mode===27&&i!==27)disconnectMic();mode=((i%modes.length)+modes.length)%modes.length;t=0;ripple=null;pointerTrail=[];const m=modes[mode];$('name').textContent=m[0];$('desc').textContent=m[2];$('count').textContent=String(mode+1).padStart(2,'0')+' / '+modes.length;$('detail').textContent=m[5];$('mobileTech').value=mode;buildList();$('params').innerHTML='';m.slice(3,5).forEach((label,j)=>{const d=document.createElement('div');d.className='field';d.innerHTML='<label for="p'+j+'">'+label+' <span class="value" id="val'+j+'">'+values[mode][j]+'</span></label><input id="p'+j+'" type="range" min="0" max="100" value="'+values[mode][j]+'">';$('params').append(d);$('p'+j).oninput=e=>{$('val'+j).textContent=e.target.value;values[mode][j]=Number(e.target.value)}});$('extra').innerHTML='';if(mode===16||(mode>=340&&mode<=345)||mode===448||mode===449||mode===468||mode===478||[480,481,482,483,484,485,486,490,491,506,572,573,574,575,576,577,590,591,592].includes(mode)){$('extra').innerHTML='<div class="field"><label for="target">変換先</label><input id="target" type="text" value="世界のかたち" maxlength="32"></div>';$('target').value=targetWord;$('target').oninput=()=>{targetWord=$('target').value;dirty=true}}if(mode===27){$('extra').innerHTML='<button class="mic" id="mic">マイクを使用（任意）</button><div class="note" id="micNote">現在：擬似信号</div>';$('mic').onclick=async()=>{if(mic){disconnectMic();$('mic').textContent='マイクを使用（任意）';$('micNote').textContent='現在：擬似信号';return}try{if(!navigator.mediaDevices?.getUserMedia)throw Error('マイクAPI非対応');let stream=await navigator.mediaDevices.getUserMedia({audio:true});if(mode!==27){stream.getTracks().forEach(track=>track.stop());return}micStream=stream;micCtx=new AudioContext();await micCtx.resume();mic=micCtx.createAnalyser();mic.fftSize=1024;micCtx.createMediaStreamSource(micStream).connect(mic);audioData=new Uint8Array(mic.frequencyBinCount);$('mic').textContent='マイクを停止';$('micNote').textContent='現在：実測信号（録音・送信なし）'}catch(e){disconnectMic();if($('micNote'))$('micNote').textContent='マイクを利用できません。擬似信号で継続。'}}}dirty=true}
$('mobileTech').innerHTML=modes.map((m,i)=>'<option value="'+i+'">'+String(i+1).padStart(2,'0')+' '+m[0]+'</option>').join('');$('mobileTech').onchange=e=>selectMode(Number(e.target.value));$('search').oninput=buildList;$('prev').onclick=()=>selectMode(mode-1);$('next').onclick=()=>selectMode(mode+1);$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'一時停止':'再生';$('status').textContent=playing?'実行中':'一時停止中';$('tag').textContent=playing?'LIVE CANVAS':'PAUSED CANVAS'};$('restart').onclick=()=>{t=0;ripple=null};$('random').onclick=()=>{seed=Math.floor(Math.random()*1000000);values[mode]=[Math.floor(rand(1)*85+10),Math.floor(rand(2)*85+10)];selectMode(mode)};$('reset').onclick=()=>{values[mode]=defaults[mode].slice();$('speed').value=100;$('size').value=100;updateVals();selectMode(mode)};
function updateVals(){$('sizeVal').textContent=$('size').value+'%';$('speedVal').textContent=(Number($('speed').value)/100).toFixed(2)+'×'}
// Global foreground/background presets preserve manual color editing.
const paletteRows=paletteGroups.flatMap(([,rows])=>rows);
for(const [group,rows] of paletteGroups){const optgroup=document.createElement('optgroup');optgroup.label=group;for(const [name,fg,bg] of rows){const option=document.createElement('option');option.value=fg+'|'+bg;option.textContent=name;optgroup.append(option)}$('palette').append(optgroup)}
function updatePalette(){let val=ink()+'|'+bg();$('palette').value=paletteRows.some(([,f,b])=>f+'|'+b===val)?val:'custom';$('paletteInk').style.backgroundColor=ink();$('paletteBg').style.backgroundColor=bg()}
function applyPalette(f,b){$('ink').value=f;$('bg').value=b;updatePalette()}
$('palette').onchange=()=>{if($('palette').value!=='custom')applyPalette(...$('palette').value.split('|'))};
$('paletteRandom').onclick=()=>{let rows=paletteRows.filter(([,f,b])=>f!==ink()||b!==bg());let [,f,b]=rows[Math.floor(Math.random()*rows.length)];applyPalette(f,b)};
$('paletteSwap').onclick=()=>{let f=ink(),b=bg();applyPalette(b,f)};
for(let id of ['ink','bg'])$(id).addEventListener('input',updatePalette);updatePalette();
// Local font files stay in browser memory; a new successful load replaces the previous custom face.
let customFace=null,fontLoadId=0;
$('customFont').addEventListener('change',async e=>{
 const file=e.target.files?.[0];if(!file)return;
 const id=++fontLoadId,status=$('customFontStatus');
 if(file.size>40*1024*1024){status.textContent='40MB以下のフォントを選択してください。';return}
 status.textContent='読み込み中…';
 try{
  const family='TypographyLocal'+id,face=new FontFace(family,await file.arrayBuffer());
  await face.load();if(id!==fontLoadId)return;
  document.fonts.add(face);if(customFace)document.fonts.delete(customFace);customFace=face;
  let option=$('customFontOption');if(!option){option=document.createElement('option');option.id='customFontOption';$('font').append(option)}
  option.value='"'+family+'", sans-serif';option.textContent='追加：'+file.name;$('font').value=option.value;dirty=true;
  status.textContent='適用済み：'+file.name+'（このページを開いている間のみ）';
 }catch(err){if(id===fontLoadId)status.textContent='読み込めませんでした。対応するフォントファイルを選択してください。'}
});
for(const id of ['word','font','weight','size'])$(id).addEventListener('input',()=>{dirty=true;updateVals()});$('speed').oninput=updateVals;
$('save').onclick=()=>{render();canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Typography-'+String(mode+1).padStart(2,'0')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)},'image/png')};
// Native fullscreen where supported; CSS viewport fallback for restricted browsers.
const fullBtn=$('fullscreenToggle');let fullFallback=false,fullTimer=null,fontNoticeTimer=null;
const isStageFull=()=>document.fullscreenElement===stage||fullFallback;
function revealFullControl(){if(!isStageFull())return;stage.classList.remove('controls-faded');clearTimeout(fullTimer);fullTimer=setTimeout(()=>stage.classList.add('controls-faded'),1600)}
function hideFontNotice(){clearTimeout(fontNoticeTimer);$('fontNotice').classList.remove('visible')}
function nextFont(){const f=$('font');f.selectedIndex=(f.selectedIndex+1)%f.options.length;f.dispatchEvent(new Event('input'));if(!playing)render();if(isStageFull()){const notice=$('fontNotice');notice.textContent=f.options[f.selectedIndex].textContent;notice.classList.add('visible');clearTimeout(fontNoticeTimer);fontNoticeTimer=setTimeout(hideFontNotice,1400)}}
function syncFullscreen(){const active=isStageFull();stage.classList.toggle('is-fullscreen',active);document.body.classList.toggle('canvas-fullscreen',active);fullBtn.setAttribute('aria-label',active?'全画面表示を終了':'全画面表示');fullBtn.title=active?'全画面表示を終了':'全画面表示';fullBtn.setAttribute('aria-pressed',String(active));clearTimeout(fullTimer);stage.classList.remove('controls-faded');if(active)revealFullControl();else hideFontNotice();requestAnimationFrame(resize)}
fullBtn.onclick=async()=>{if(isStageFull()){if(document.fullscreenElement===stage){try{await document.exitFullscreen()}catch(err){return}}else fullFallback=false;syncFullscreen();return}try{if(!stage.requestFullscreen)throw Error('unsupported');await stage.requestFullscreen()}catch(err){fullFallback=true}syncFullscreen()};
document.addEventListener('fullscreenchange',syncFullscreen);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&fullFallback){fullFallback=false;syncFullscreen();return}
 if(!isStageFull()||e.defaultPrevented)return;
 if((e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key.toLowerCase()==='f')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.target?.matches?.('input, textarea, select, [contenteditable="true"]')){
  e.preventDefault();
  if(e.key.toLowerCase()==='f')nextFont();else selectMode(mode+(e.key==='ArrowLeft'?-1:1));
  // Keep an already-hidden toolbar hidden so keyboard browsing is screenshot-ready.
  if(!stage.classList.contains('controls-faded'))revealFullControl();return;
 }
 revealFullControl();
});
for(const event of ['pointermove','pointerdown','touchstart']) stage.addEventListener(event,revealFullControl,{passive:true});
fullBtn.addEventListener('focus',revealFullControl);
$('fsFont').onclick=()=>{nextFont();revealFullControl()};$('fsFont').addEventListener('focus',revealFullControl);
const fullActions={fsPrev:'prev',fsNext:'next',fsRandom:'random',fsPlay:'play',fsRestart:'restart',fsExit:'fullscreenToggle'};
function syncFullPlay(){const btn=$('fsPlay'),label=playing?'一時停止':'再生';btn.setAttribute('aria-label',label);btn.title=label;btn.querySelector('path').setAttribute('d',playing?'M9 5v14M15 5v14':'M8 5l12 7-12 7z')}
for(const [id,targetId] of Object.entries(fullActions)){const btn=$(id);btn.onclick=()=>{$(targetId).click();syncFullPlay();revealFullControl()};btn.addEventListener('focus',revealFullControl)}
$('play').addEventListener('click',syncFullPlay);syncFullPlay();
initializeGifExport();
window.addEventListener('pagehide',disconnectMic);
if(thumbMode){
 document.body.classList.add('thumbnail-mode');$('word').value='文字表現';playing=false;resize();const previewCanvas=document.createElement('canvas');previewCanvas.width=320;previewCanvas.height=200;const previewContext=previewCanvas.getContext('2d');const origin=location.protocol==='file:'?'*':location.origin;
 window.addEventListener('message',e=>{
  if(e.source!==parent||(location.protocol!=='file:'&&e.origin!==location.origin)||e.data?.type!=='typography-preview'||!Number.isInteger(e.data.id)||e.data.id<1||e.data.id>modes.length)return;
  const id=e.data.id,requestId=e.data.requestId;try{
  const validColor=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
  $('word').value=typeof e.data.text==='string'?e.data.text.slice(0,32):'文字表現';
  $('ink').value=validColor(e.data.ink)?e.data.ink:'#efe8c9';$('bg').value=validColor(e.data.bg)?e.data.bg:'#161b19';
  mode=id-1;t=.8;seed=321;values[mode]=defaults[mode].slice();dirty=true;render();const width=e.data.previewWidth===640?640:320;if(previewCanvas.width!==width){previewCanvas.width=width;previewCanvas.height=width*5/8}previewContext.drawImage(canvas,0,0,previewCanvas.width,previewCanvas.height);parent.postMessage({type:'typography-preview-result',id,requestId,image:previewCanvas.toDataURL('image/webp',.82)},origin)}catch(err){parent.postMessage({type:'typography-preview-result',id,requestId,error:true},origin)}
 });
 parent.postMessage({type:'typography-preview-ready'},origin);
}else{
 const fragment=new URLSearchParams(location.hash.slice(1));const sharedText=fragment.get('text');if(sharedText!==null)$('word').value=sharedText.slice(0,32);
 const sharedInk=fragment.get('ink'),sharedBg=fragment.get('bg');if(sharedInk&&sharedBg&&/^#[0-9a-f]{6}$/i.test(sharedInk)&&/^#[0-9a-f]{6}$/i.test(sharedBg))applyPalette(sharedInk,sharedBg);
 resize();updateVals();const initialTech=Number(new URLSearchParams(location.search).get("tech"));selectMode(Number.isInteger(initialTech)&&initialTech>=1&&initialTech<=modes.length?initialTech-1:0);requestAnimationFrame(frame);
}
