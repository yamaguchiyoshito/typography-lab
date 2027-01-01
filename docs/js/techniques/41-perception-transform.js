// 1116–1131: simulated perceptual phenomena; not clinical tests.
(()=>{
const specs=[
['認識の臨界点','断片が密度の閾値を越えると文字が成立する。','断片密度','閾値'],
['焦点の二重競合','二つの位置に異なる鮮明度の文字を重ねる。','焦点間隔','焦点比'],
['欠損の推測線','離れた輪郭を仮説的な直線で補う。','接続閾値','推測強度'],
['観測距離の相転移','距離に応じて点模様と文字像が切り替わる。','観測距離','点群粗さ'],
['図地の境界争い','字形の内外を交互の帯で対立させる。','境界頻度','反転面積'],
['方向依存の読め方','観測角によって方向別輪郭が現れる。','観測角','方向幅'],
['曖昧な第二像','文字の断片から別の位置に第二像を作る。','第二像の距離','混合比'],
['予測された輪郭','欠けた文字の先に予測輪郭を置く。','欠損位置','予測長'],
['近接と離反の閾値','文字同士の間隔が群化の境界を越える。','近接度','グループ強調'],
['背景の誘導錯視','字形外の線の向きによって視線を誘導する。','誘導角','背景密度'],
['形と色の不一致','輪郭と内部を異なる色軸・位置で分離する。','色相差','位置差'],
['認識の競合窓','二つの観測窓で文字を別の尺度に見せる。','窓間隔','拡大率'],
['偽輪郭の形成','字形の周囲に途切れた輪郭候補を作る。','候補間隔','候補量'],
['文脈による判読','隣の文字の濃度によって中央の判読が変わる。','文脈強度','注目位置'],
['縦横の知覚交替','縦方向と横方向の標本を時間的に交替する。','交替速度','標本幅'],
['認識後の再構成','粗い断片と確定した文字像を混合する。','確定率','断片拡散']
];
registerTechniques(specs.map((s,i)=>[1116+i,'文字の'+s[0],'知覚・認識の変容',s[1],s[2],s[3],'認識の成立・競合・補完を視覚的に模擬する。心理測定ではない。']),function(a,b,CX,CY){
 const i=mode-1116,D=fs*(.12+b*.6),n=4+Math.round(a*22),phase=(1+Math.sin(t*.8))*.5;
 const mark=(x,y,r=step*.45,op=1)=>{ctx.globalAlpha=op;dot(x,y,r)};
 ctx.save();
 switch(i){
 case 0:for(let j=0;j<pts.length;j++){let p=pts[j];if(rand(j)<.1+a*.85)mark(p.x,p.y,step*(.18+b*.65),.45+b*.5)}break;
 case 1:whole(CX-fs*a*.7,CY,.95,0,.25+b*.7);whole(CX+fs*a*.7,CY,.95,0,.9-b*.65);break;
 case 2:for(let j=0;j<edges.length;j+=2+Math.round(a*9)){let p=edges[j],q=edges[Math.min(edges.length-1,j+2+Math.round(b*9))];if(Math.hypot(p.x-q.x,p.y-q.y)<fs*(.1+a*.35)){ctx.globalAlpha=.2+b*.7;line(p.x,p.y,q.x,q.y)}}break;
 case 3:for(let j=0;j<pts.length;j+=1+Math.round(b*10)){let p=pts[j],u=step*(1+a*4);mark(Math.round(p.x/u)*u,Math.round(p.y/u)*u,u*(.2+b*.25))}break;
 case 4:whole();ctx.save();ctx.globalCompositeOperation='source-over';ctx.fillStyle=bg();for(let j=0;j<n;j++){let x=W*j/n;ctx.fillRect(x,CY-fs,W/n*b*.85,fs*2)}ctx.restore();break;
 case 5:for(let j=0;j<edges.length;j++){let p=edges[j],q=edges[Math.min(edges.length-1,j+1)],u=Math.atan2(q.y-p.y,q.x-p.x);let f=Math.abs(Math.cos(u-a*TAU));mark(p.x,p.y,step*(.24+b*.29),.12+.85*Math.pow(f,1+(1-b)*7))}break;
 case 6:whole(CX,CY,1,0,.27+b*.48);for(let j=0;j<pts.length;j+=3){let p=pts[j];mark(p.x+fs*a*.6,p.y-D*.4,step*.5,(1-b)*.85)}break;
 case 7:{let x=W*(.2+a*.6);for(let p of pts)if(p.x<x)mark(p.x,p.y);for(let p of edges)if(p.x>=x&&p.x<x+fs*(.25+b*1.5))mark(p.x,p.y,step*.32,.28+b*.6)}break;
 case 8:{let m=glyphs.length;for(let j=0;j<m;j++){let g=glyphs[j],x=CX+(g.x-CX)*(1.35-a*.65);glyph(g.ch,x,CY,.85,0,j%2?.35+b*.6:1);if(j%2===0){ctx.globalAlpha=.18+b*.35;ctx.strokeRect(x-fs*.43,CY-fs*.55,fs*.85,fs*1.1)}}}break;
 case 9:whole();ctx.globalAlpha=.23;ctx.lineWidth=1;for(let j=0;j<8+b*35;j++){let x=W*j/(8+b*35),d=Math.tan((a-.5)*1.25)*H*.3;line(x-d,CY-H*.32,x+d,CY-fs*.6);line(x+d,CY+fs*.6,x-d,CY+H*.32)}break;
 case 10:whole(CX,CY,1,0,.5);ctx.fillStyle='hsl('+Math.round(a*300+25)+',70%,65%)';for(let p of edges)mark(p.x+D*.4,p.y-D*.2,step*.45,.85);break;
 case 11:{let x=fs*(.4+a*2.5);for(let k of [-1,1]){ctx.save();ctx.beginPath();ctx.arc(CX+k*x,CY,fs*(.72+b*.3),0,TAU);ctx.clip();whole(CX,CY,.8+b*.7,0,.95);ctx.restore();ctx.globalAlpha=.3;ctx.beginPath();ctx.arc(CX+k*x,CY,fs*(.72+b*.3),0,TAU);ctx.stroke()}}break;
 case 12:whole(CX,CY,1,0,.3);for(let j=0;j<edges.length;j+=3+Math.round(a*12)){let p=edges[j];mark(p.x+(p.x-CX)*b*.14,p.y+(p.y-CY)*b*.45,step*.54,.8)}break;
 case 13:{let target=Math.round(b*(glyphs.length-1));for(let j=0;j<glyphs.length;j++){let g=glyphs[j];glyph(g.ch,g.x,CY,j===target?1.13:1,0,j===target?1:.18+a*.7)}}break;
 case 14:for(let p of pts){let ang=(1+Math.sin(t*(.4+a*3)))*Math.PI/4,x=p.x*Math.cos(ang)+p.y*Math.sin(ang);if(Math.floor(x/(step*(1+b*4)))%2===0)mark(p.x,p.y)}break;
 case 15:whole(CX,CY,1,0,.1+a*.9);for(let j=0;j<pts.length;j+=3){let p=pts[j];mark(p.x+(rand(j)-.5)*D*(1-a)*2,p.y+(rand(j+9)-.5)*D*(1-a)*2,step*.4,1-a*.8)}break;
 }
 ctx.restore()
});
// 1537 redraws 1119, whose lines joined only neighbouring points and left the page
// almost empty. Slanted gaps cut the word, and where an outline crosses a gap a few
// straight lines guess the way it took.
// The outlines of the word as closed loops, half way between inside and outside.
function outlines(){
 if(analysisCache.outlines)return analysisCache.outlines;
 const w=mask.width,h=mask.height,alpha=mc.getImageData(0,0,w,h).data,at=(x,y)=>alpha[(y*w+x)*4+3]-127.5,next=new Map();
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
 return analysisCache.outlines=loops;
}
// Keeps only the points which stray from the straight way by more than a tolerance.
function straighten(path,tolerance){
 const p=path[0],q=path[path.length-1],length=Math.hypot(q.x-p.x,q.y-p.y);let far=0,index=0;
 for(let i=1;i<path.length-1;i++){const o=path[i],d=length<.01?Math.hypot(o.x-p.x,o.y-p.y):Math.abs((q.x-p.x)*(p.y-o.y)-(p.x-o.x)*(q.y-p.y))/length;if(d>far){far=d;index=i}}
 return far>tolerance?[...straighten(path.slice(0,index+1),tolerance).slice(0,-1),...straighten(path.slice(index),tolerance)]:[p,q];
}
registerTechniques([[1536,'欠損の推測線','知覚・認識の変容','斜めに欠けた文字の輪郭を、数本の直線で推測して補う。','欠けの幅','推測の強さ','文字の輪郭をたどり、欠けを横切る部分だけを少ない直線に置き換える。欠けは時間とともにゆっくり移る。']],function(a,b,CX,CY){
 const angle=-.5,ux=Math.cos(angle),uy=Math.sin(angle),pitch=fs*.82,gap=pitch*(.18+.52*a),drift=Math.sin(t*.45)*pitch*.5-gap/2;
 const across=p=>(p.y-CY)*ux-(p.x-CX)*uy-drift,lost=p=>{const v=across(p);return v-Math.floor(v/pitch)*pitch<gap};
 const reach=Math.hypot(W,H)/2,rows=Math.ceil(reach/pitch)+1;
 const bands=(from,height)=>{
  ctx.beginPath();
  for(let k=-rows;k<=rows;k++){
   const v=k*pitch+drift+from,x=CX-uy*v,y=CY+ux*v,X=-uy*height,Y=ux*height;
   ctx.moveTo(x-ux*reach,y-uy*reach);ctx.lineTo(x+ux*reach,y+uy*reach);ctx.lineTo(x+ux*reach+X,y+uy*reach+Y);ctx.lineTo(x-ux*reach+X,y-uy*reach+Y);ctx.closePath();
  }
 };
 ctx.save();bands(gap,pitch-gap);ctx.clip();whole(CX,CY);ctx.restore();
 const guesses=[],shapes=[];
 for(const loop of outlines()){
  const turn=loop.findIndex((p,i)=>!lost(p)&&lost(loop[(i+1)%loop.length]));
  if(turn<0){
   if(!lost(loop[0])){shapes.push(loop);continue}
   const half=loop.length>>1,path=[...straighten(loop.slice(0,half+1),fs*.045),...straighten([...loop.slice(half),loop[0]],fs*.045).slice(1)];
   guesses.push(path);shapes.push(path);continue;
  }
  const shape=[];
  for(let i=0;i<loop.length;){
   const p=loop[(turn+1+i)%loop.length];
   if(!lost(p)){shape.push(p);i++;continue}
   const path=[];
   while(i<loop.length&&lost(loop[(turn+1+i)%loop.length]))path.push(loop[(turn+1+i++)%loop.length]);
   if(path.length<2){shape.push(...path);continue}
   const guess=straighten(path,fs*.045);guesses.push(guess);shape.push(...guess);
  }
  shapes.push(shape);
 }
 const trace=path=>path.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
 ctx.save();ctx.fillStyle=ctx.strokeStyle=ink();ctx.lineJoin=ctx.lineCap='round';
 bands(0,gap);ctx.save();ctx.clip();ctx.globalAlpha=.03+.22*b;ctx.beginPath();for(const shape of shapes){trace(shape);ctx.closePath()}ctx.fill('evenodd');ctx.restore();
 ctx.globalAlpha=.35+.65*b;ctx.lineWidth=Math.max(.7,fs*(.005+.013*b));ctx.beginPath();guesses.forEach(trace);ctx.stroke();
 for(const path of guesses)for(const p of path)dot(p.x,p.y,ctx.lineWidth*1.1);
 ctx.restore();
});
})();
