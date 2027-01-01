// 48 additional backgrounds. All drawing is deterministic and palette-derived.
// The registry is shared by the lab, gallery, and catalog (original IDs unchanged).
const expandedBackgroundGroups=[
 ['建築的空間',[['arch-corridor','回廊','消失点へ連続する矩形の通路'],['arch-columns','柱列','反復する柱と細い影'],['arch-opening','開口部','面に穿たれた光の窓'],['arch-threshold','内外の境界','異なる密度を持つ二つの空間'],['arch-floating','浮遊する平面','奥行き方向に重なる薄い面'],['arch-shadow','建築的陰影','面の交差が作る斜めの影']]],
 ['物質の断面',[['material-strata','地層','うねりと厚さが異なる地質の層'],['material-marble','大理石の脈','細い鉱物脈の分岐'],['material-wood','木質繊維','成長方向を持つ繊維'],['material-sediment','堆積粒子','下方に向けて密度を増す粒子'],['material-laminate','半透明の積層','透過する薄膜の深まり'],['material-erosion','侵食面','欠けた境界と侵食の痕跡']]],
 ['光学現象',[['optic-caustics','コースティクス','集光の曲線が作る光の網'],['optic-film','薄膜干渉','薄い膜で変化する帯状の光'],['optic-diffraction','回折縞','狭い開口から広がる明暗の縞'],['optic-focus','レンズ焦点','収束する光線と焦点'],['optic-refraction','光の屈折','境界で向きを変える光線'],['optic-volume','体積光','空間を通過する光の筋']]],
 ['時間の堆積',[['time-exposure','残留露光','以前の露光を思わせる連続残像'],['time-section','時間断面','変化する状態の水平断面'],['time-aging','経年変化','徐々に退色する表面'],['time-cycles','周期の重層','異なる速度で移る周期構造'],['time-memory','記憶の残像','断片化した過去の像を模す構造'],['time-erosion','時間的侵食','欠落と再生を繰り返す線']]],
 ['情報空間',[['info-density','疎密マップ','情報量が異なる点群の分布'],['info-levels','等値領域','値の範囲に応じた段階的色面'],['info-network','接続網','近接点がつながるグラフ'],['info-axes','座標系の重層','異なる角度と間隔の座標系'],['info-probability','確率分布','複数の確率密度の重なり'],['info-signal','信号の痕跡','微細な信号列の集積']]],
 ['自己組織化',[['org-reaction','反応拡散','Gray–Scott反応拡散による濃淡'],['org-voronoi','ボロノイ分割','最近傍点による領域の構成'],['org-branch','樹枝状成長','局所的な分岐規則による樹形'],['org-division','細胞分裂','再帰的な領域分裂'],['org-flow','流線場','方向場に沿って生成される線'],['org-crystal','結晶成長','六方向の規則で広がる結晶']]],
 ['図と地の反転',[['figure-hollow','意図的な空洞','背景構造の中央を大きく欠落させる'],['figure-negative','負の空間','字形から離れた余白を造形する'],['figure-ambiguous','境界の曖昧化','境界付近の形態を徐々に溶かす'],['figure-reverse','前後反転','領域の前後関係を反転する'],['figure-vanish','選択的消失','局所的に背景の構造を消す'],['figure-gradient','余白の勾配','文字からの距離で疎密を変える']]],
 ['文字との相互作用',[['glyph-gravity','文字の重力場','実描画の字形へ粒子を引き寄せる'],['glyph-pressure','文字の圧力場','文字周辺で格子を外側へ押し広げる'],['glyph-terrain','文字の地形化','字形の距離場を等高線に変換する'],['glyph-seep','文字の浸透','文字の輪郭から色が拡散する'],['glyph-growth','文字の成長源','字形の輪郭から枝を成長させる'],['glyph-warp','文字の空間歪曲','字形の距離場で背景の座標を曲げる']]]
];
const expandedBackgroundIds=new Set(expandedBackgroundGroups.flatMap(([,rows])=>rows.map(([id])=>id)));
const expandedResponsive=new Set(expandedBackgroundGroups.slice(-2).flatMap(([,rows])=>rows.map(([id])=>id)));
const expandedAnimated=['optic-caustics','optic-film','optic-diffraction','optic-focus','optic-volume','time-exposure','time-section','time-aging','time-cycles','time-memory','time-erosion','org-flow','figure-ambiguous','figure-reverse','figure-vanish','glyph-gravity','glyph-pressure','glyph-seep','glyph-growth','glyph-warp'];

// Distance to the actual foreground silhouette, in the normalized 240×150
// background coordinates. Chamfer distances are bounded and reproducible.
function makeBackgroundField(pixels,w,h){
 const values=new Uint8Array(w*h),distance=new Float32Array(w*h),dx=240/w,dy=150/h,di=Math.hypot(dx,dy);
 for(let i=0;i<values.length;i++){values[i]=pixels[i*4+3]>63?1:0;distance[i]=values[i]?0:1e5}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;distance[i]=Math.min(distance[i],x?distance[i-1]+dx:1e5,y?distance[i-w]+dy:1e5,x&&y?distance[i-w-1]+di:1e5,x<w-1&&y?distance[i-w+1]+di:1e5)}
 for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){let i=y*w+x;distance[i]=Math.min(distance[i],x<w-1?distance[i+1]+dx:1e5,y<h-1?distance[i+w]+dy:1e5,x<w-1&&y<h-1?distance[i+w+1]+di:1e5,x&&y<h-1?distance[i+w-1]+di:1e5)}
 const at=(x,y)=>distance[Math.min(h-1,Math.max(0,Math.round(y/dy)))*w+Math.min(w-1,Math.max(0,Math.round(x/dx)))];
 return {w,h,values,distance,at};
}
const reactionCache=new Map();
function reactionField(seed,s,rng){
 const key=seed+'|'+s;if(reactionCache.has(key))return reactionCache.get(key);
 const w=72,h=45,n=w*h,A=new Float32Array(n).fill(1),B=new Float32Array(n),a=new Float32Array(n),b=new Float32Array(n);
 for(let k=0;k<19;k++){let x=3+Math.floor(rng(k+819)*66),y=3+Math.floor(rng(k+999)*39);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const p=((y+j+h)%h)*w+(x+i+w)%w;A[p]=.5;B[p]=.85}}
 const feed=.031+s*.004,kill=.061;
 for(let t=0;t<150;t++){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x,l=y*w+(x+w-1)%w,r=y*w+(x+1)%w,u=((y+h-1)%h)*w+x,d=((y+1)%h)*w+x,react=A[i]*B[i]*B[i];a[i]=Math.max(0,Math.min(1,A[i]+.19*(A[l]+A[r]+A[u]+A[d]-4*A[i])-react+feed*(1-A[i])));b[i]=Math.max(0,Math.min(1,B[i]+.095*(B[l]+B[r]+B[u]+B[d]-4*B[i])+react-(kill+feed)*B[i]))}
  A.set(a);B.set(b)
 }
 const result={w,h,data:B};reactionCache.set(key,result);if(reactionCache.size>8)reactionCache.delete(reactionCache.keys().next().value);return result;
}
function paintExpandedBackground(id,o){
 const {c,W,H,CX,CY,T,a,s,ph,seed,fg,bg,tint,soft,rng,rect,line,circle,dot,radial,linear,poly,curve,silhouette,shape}=o;
 const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v)),dist=(x,y)=>shape?.field?.at(x,y)??Math.hypot(Math.max(0,Math.abs(x-CX)-45),Math.max(0,Math.abs(y-CY)-13)),metric=(x,y)=>{const d=dist(x,y),gx=dist(x+2,y)-dist(x-2,y),gy=dist(x,y+2)-dist(x,y-2),m=Math.hypot(gx,gy)||1;return {d,gx:gx/m,gy:gy/m}};
 const path=(points,k=.5,l=.7,close=false)=>{if(!points.length)return;c.strokeStyle=soft(k);c.lineWidth=l;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();c.stroke()};
 const outlineRect=(x,y,w,h,k=.6,l=.7)=>path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],k,l,true);
 const band=(fn1,fn2,k)=>{const p=[];for(let x=-6;x<=246;x+=4)p.push([x,fn1(x)]);for(let x=246;x>=-6;x-=4)p.push([x,fn2(x)]);poly(p,k)};
 const gridPath=(transform,spacing=12*s,k=.6)=>{for(let x=0;x<=W;x+=spacing){const p=[];for(let y=0;y<=H;y+=3)p.push(transform(x,y));path(p,k,.55)}for(let y=0;y<=H;y+=spacing){const p=[];for(let x=0;x<=W;x+=3)p.push(transform(x,y));path(p,k,.55)}};
 const sites=(count,offset=0)=>Array.from({length:count},(_,i)=>[rng(i*2+offset)*W,rng(i*2+offset+1)*H]);
 const branch=(x,y,ang,len,depth,n)=>{if(depth<=0||len<1)return;const xx=x+Math.cos(ang)*len,yy=y+Math.sin(ang)*len;line(x,y,xx,yy,.32+depth*.12,Math.max(.28,depth*.36));branch(xx,yy,ang-.32-rng(n)*.45,len*.67,depth-1,n*2+1);branch(xx,yy,ang+.32+rng(n+1)*.48,len*.70,depth-1,n*2+2)};
 const wave=(x,i,p=0)=>Math.sin(x/(21*s)+i*.7+p)*5*s+Math.sin(x/(43*s)-i*.4+p*.5)*8*s;
 const particles=(count,fn)=>{for(let i=0;i<count;i++)fn(rng(i*3+19)*W,rng(i*3+20)*H,rng(i*3+21),i)};
 switch(id){
 // A. architecture
 case 'arch-corridor':{
  const vx=CX+12*s,vy=CY-9;poly([[0,0],[vx-16,vy-14],[vx-16,vy+14],[0,H]],.65);poly([[W,0],[vx+16,vy-14],[vx+16,vy+14],[W,H]],.34);
  for(let i=0;i<8;i++){const r=Math.pow(.72,i)*s*.92,ww=112*r,hh=70*r;outlineRect(vx-ww,vy-hh,ww*2,hh*2,.72,.9);line(0,H,vx-ww,vy+hh,.15)}
  line(0,0,vx,vy,.7);line(W,0,vx,vy,.45);line(0,H,vx,vy,.7);line(W,H,vx,vy,.45);break}
 case 'arch-columns':for(let i=-1;i<11;i++){let x=i*29*s;rect(x,0,9*s,H,.52);poly([[x+9*s,0],[x+15*s,0],[x+27*s,H],[x+9*s,H]],.24);line(x,0,x,H,.72,1)}break;
 case 'arch-opening':{rect(0,0,W,H,.55);let ww=64*s,hh=99*Math.min(s,1.35);rect(CX-ww/2,CY-hh/2,ww,hh,0);poly([[CX-ww/2,CY+hh/2],[CX+ww/2,CY+hh/2],[CX+ww,H],[CX-ww,H]],.28);outlineRect(CX-ww/2,CY-hh/2,ww,hh,.9,1.2);break}
 case 'arch-threshold':{let x=CX+28*(s-1);rect(0,0,x,H,.35);poly([[x,0],[x+42*s,0],[x+18*s,H],[x,H]],.62);for(let y=5;y<H;y+=9*s)line(0,y,x,y,.24);break}
 case 'arch-floating':for(let i=0;i<6;i++){let x=36+i*22*s,y=25+i*14*s;poly([[x,y],[x+88*s,y-14*s],[x+111*s,y+25*s],[x+20*s,y+41*s]],.20+i*.065);path([[x,y],[x+88*s,y-14*s],[x+111*s,y+25*s],[x+20*s,y+41*s]],.65,.7,true)}break;
 case 'arch-shadow':poly([[0,0],[W*.65,0],[W*.35,H],[0,H]],.32);poly([[W*.72,0],[W,0],[W,H],[W*.27,H]],.62);for(let i=0;i<7;i++)poly([[i*42*s,0],[i*42*s+12*s,0],[i*42*s-40*s,H],[i*42*s-56*s,H]],.2);break;
 // B. material
 case 'material-strata':for(let i=-4;i<23;i++){let y=i*9*s;band(x=>y+wave(x,i),x=>y+9*s+wave(x,i+1),.22+.55*rng(i+80));curve(x=>y+wave(x,i),.46,.45)}break;
 case 'material-marble':for(let i=-5;i<13;i++){let y=i*15*s;curve(x=>y+wave(x,i)*2+Math.sin(x*.07+i)*3,.25+.62*rng(i+60),.3+rng(i+69)*.9);if(i%2===0)curve(x=>y+wave(x,i)*2+Math.max(0,x-90)*.27,.45,.38)}break;
 case 'material-wood':for(let i=-6;i<38;i++)curve(x=>i*5*s+Math.sin(x*.023/s+i*.18)*3*s+Math.exp(-(((x-152)/34/s)**2))*Math.sin(i*.6)*12*s,.38+.26*rng(i+180),.4);break;
 case 'material-sediment':particles(2000,(x,y,r)=>{if(rng(y*31+x)<Math.pow(y/H,.85))dot(x,y,(.2+r*.8)*s,.2+.52*y/H)});break;
 case 'material-laminate':for(let i=0;i<10;i++){let x=15+i*13*s,y=10+i*7*s;poly([[x,y],[x+130*s,y+4],[x+143*s,y+92*s],[x+9*s,y+87*s]],.1+i*.035);outlineRect(x,y,130*s,87*s,.38,.38)}break;
 case 'material-erosion':for(let i=0;i<7;i++){let x=i*40*s-15,pts=[[x,0]];for(let y=0;y<=H;y+=3)pts.push([x+7*s*Math.sin(y*.11+i)+rng(y+i*90)*9*s,y]);pts.push([x-23*s,H],[x-23*s,0]);poly(pts,.13+.1*i);path(pts.slice(1,-2),.4,.5)}particles(250,(x,y,r)=>{if(x<30*s||x>W-25*s)dot(x,y,.5*s,.5)});break;
 // C. stylized optical phenomena
 case 'optic-caustics':for(let i=-4;i<23;i++){curve(x=>i*9*s+Math.sin(x/(18*s)+i*.85+ph*.25)*9*s+Math.sin(x/(40*s)-ph*.12)*10*s,.75,.65);curve(x=>i*9*s+Math.sin(x/(18*s)+i*.85+ph*.25)*9*s+Math.sin(x/(40*s)-ph*.12)*10*s+1.2,.25,1.6)}break;
 case 'optic-film':for(let i=-3;i<16;i++){let f=x=>i*12*s+Math.sin(x/(31*s)+ph*.2+i*.2)*15*s;band(f,x=>f(x)+5*s,.13+.55*(.5+.5*Math.sin(i*.68+ph*.28)))}break;
 case 'optic-diffraction':for(let i=0;i<26;i++){let r=5+i*7*s+Math.sin(ph*.3)*2;path(Array.from({length:61},(_,k)=>{let p=-Math.PI/2+Math.PI*k/60;return [22+Math.cos(p)*r,75+Math.sin(p)*r]}),.6/(1+i*.022),.6)}line(22,0,22,63,.7,1.2);line(22,87,22,H,.7,1.2);break;
 case 'optic-focus':{let x=CX+35*Math.sin(ph*.3),y=CY-6;for(let i=0;i<17;i++){let yy=i*10*s-10;line(0,yy,x,y,.44,.55);line(x,y,W,y+(y-yy)*.65,.38,.55)}radial(x,y,31*s,.56);break}
 case 'optic-refraction':{let x=100*s*.74+32;rect(x,0,W-x,H,.15);line(x,0,x,H,.55,.9);for(let i=-4;i<18;i++){let y=i*12*s;path([[0,y-36*s],[x,y],[W,y+14*s]],.6,.7)}break}
 case 'optic-volume':for(let i=0;i<8;i++){let x=28+i*25*s+Math.sin(ph*.2+i)*5;poly([[x,0],[x+3*s,0],[x+65*s,H],[x+37*s,H]],.12+.07*(i%3));radial(x+44*s,H*.8,26*s,.08)}break;
 // D. procedural time motifs (no history is stored)
 case 'time-exposure':for(let i=0;i<12;i++){let x=CX-80+i*13*s+Math.sin(ph*.15+i*.3)*12,y=CY+Math.cos(i*.4+ph*.2)*16;outlineRect(x-35*s,y-28*s,70*s,56*s,.14+i*.045,.65)}break;
 case 'time-section':for(let i=-2;i<24;i++){let y=i*8*s;band(x=>y+Math.sin(x*.045+ph*.22-i*.3)*3,x=>y+5*s+Math.sin(x*.045+ph*.22-i*.3)*3,.12+.65*rng(i+823));}break;
 case 'time-aging':{let k=.55+.35*Math.sin(ph*.08);linear(0,0,W,H,[[0,k],[.35,k*.55],[1,.02]]);particles(850,(x,y,r)=>{if(r<.32+.42*x/W)dot(x,y,.4*s,.35*(1-x/W))});break}
 case 'time-cycles':for(let i=-4;i<16;i++)curve(x=>i*12*s+Math.sin(x/(16*s)+ph*.27)*6+Math.sin(x/(31*s)-ph*.16+i*.5)*5,.58,.65);break;
 case 'time-memory':for(let i=0;i<42;i++){let x=rng(i*3)*W,y=rng(i*3+1)*H,k=.12+.3*(.5+.5*Math.sin(ph*.13+i));rect(x,y,(8+rng(i+83)*36)*s,(2+rng(i+94)*9)*s,k)}break;
 case 'time-erosion':for(let i=-3;i<20;i++){let y=i*10*s;for(let x=0;x<W;x+=5*s){let v=Math.sin(x*.063+i*.7+ph*.33)+Math.sin(x*.13-i*.8);if(v>.05)line(x,y,x+3.5*s,y+.8*s,.6,.62)}}break;
 // E. information
 case 'info-density':particles(1100,(x,y,r)=>{let q=.22+.65*Math.exp(-(((x-65)/48/s)**2+((y-45)/31/s)**2))+.40*Math.exp(-(((x-184)/38/s)**2+((y-103)/25/s)**2));if(r<q)dot(x,y,.42*s,.56)});break;
 case 'info-levels':for(let y=0;y<H;y+=5*s)for(let x=0;x<W;x+=5*s){let z=Math.sin(x/(33*s))+Math.cos(y/(24*s))+Math.sin((x+y)/(45*s)),k=Math.floor((z+3)/1.15)/5;rect(x,y,5*s+.1,5*s+.1,.11+.57*k)}break;
 case 'info-network':{const p=sites(Math.round(36/s)+10,291);p.forEach(([x,y],i)=>{for(let j=i+1;j<p.length;j++){let d=Math.hypot(p[j][0]-x,p[j][1]-y);if(d<34*s)line(x,y,...p[j],.46*(1-d/(38*s)),.5)}dot(x,y,.8*s,.8)});break}
 case 'info-axes':gridPath((x,y)=>[x,y],18*s,.32);c.save();c.translate(CX,CY);c.rotate(.245);c.translate(-CX,-CY);gridPath((x,y)=>[x,y],26*s,.62);c.restore();break;
 case 'info-probability':for(let i=0;i<5;i++){let x=30+rng(i*2+11)*180,y=22+rng(i*2+12)*106;radial(x,y,(25+rng(i+71)*29)*s,.27);for(let j=1;j<=4;j++)circle(x,y,j*8*s,.20,.4)}break;
 case 'info-signal':for(let i=0;i<16;i++)curve(x=>i*10*s+Math.sin(x*.16+i)*1.7*s+Math.sin(x*.061+i*.5)*3.4*s+(rng(Math.floor(x)+i*53)-.5)*1.8*s,.45,.42);break;
 // F. self-organization
 case 'org-reaction':{const f=reactionField(seed,s,rng),ww=W/f.w,hh=H/f.h;for(let y=0;y<f.h;y++)for(let x=0;x<f.w;x++)rect(x*ww,y*hh,ww+.1,hh+.1,clamp(f.data[y*f.w+x]*2.8));break}
 case 'org-voronoi':{const p=sites(Math.round(34/s)+8,481);p.forEach(([x,y],i)=>{let cell=[[0,0],[W,0],[W,H],[0,H]];p.forEach(([u,v],j)=>{if(i===j||!cell.length)return;const f=([X,Y])=>(X-(x+u)/2)*(u-x)+(Y-(y+v)/2)*(v-y),next=[];for(let k=0;k<cell.length;k++){let A=cell[k],B=cell[(k+1)%cell.length],a=f(A),b=f(B);if(a<=0)next.push(A);if((a<=0)!==(b<=0)){let q=a/(a-b);next.push([A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q])}}cell=next});poly(cell,.12+.35*rng(i+81));path(cell,.57,.5,true);dot(x,y,.6,.75)});break}
 case 'org-branch':for(let i=0;i<6;i++)branch(20+i*43,H,-Math.PI/2+(rng(i+51)-.5)*.9,36*s,5,i+90);break;
 case 'org-division':{const split=(x,y,w,h,d,n)=>{if(!d||Math.min(w,h)<6*s){outlineRect(x+1,y+1,w-2,h-2,.62,.65);rect(x+2,y+2,w-4,h-4,.09+.27*rng(n+18));return}let r=.35+.3*rng(n);if(w>h){split(x,y,w*r,h,d-1,n*2);split(x+w*r,y,w*(1-r),h,d-1,n*2+1)}else{split(x,y,w,h*r,d-1,n*2);split(x,y+h*r,w,h*(1-r),d-1,n*2+1)}};split(0,0,W,H,Math.round(6/s)+1,1);break}
 case 'org-flow':particles(130,(x,y,r)=>{const p=[];for(let i=0;i<38;i++){p.push([x,y]);const theta=Math.sin(x/(29*s)+ph*.3)*1.8+Math.cos(y/(25*s)-ph*.2);x+=Math.cos(theta)*2;y+=Math.sin(theta)*2;if(x<0||x>W||y<0||y>H)break}path(p,.28+r*.34,.45)});break;
 case 'org-crystal':for(let j=0;j<7;j++){const x=rng(j*2+11)*W,y=rng(j*2+12)*H,L=(17+rng(j+7)*18)*s;for(let k=0;k<6;k++){let p=k*T/6;line(x,y,x+Math.cos(p)*L,y+Math.sin(p)*L,.65,.8);for(let m=1;m<=3;m++){let u=x+Math.cos(p)*L*m/4,v=y+Math.sin(p)*L*m/4;for(let sign of [-1,1])line(u,v,u+Math.cos(p+sign*T/6)*L*.25,v+Math.sin(p+sign*T/6)*L*.25,.56,.5)}}}break;
 // G. figure–ground
 case 'figure-hollow':for(let y=0;y<H;y+=7*s)for(let x=0;x<W;x+=7*s){let r=Math.hypot((x-CX)/(65*s),(y-CY)/(36*s));if(r>1)outlineRect(x,y,5*s,5*s,.64,.6)}break;
 case 'figure-negative':for(let y=0;y<H;y+=4*s)for(let x=0;x<W;x+=4*s){if(dist(x,y)>10*s)line(x,y,x+3*s,y+3*s,.72,.55)}break;
 case 'figure-ambiguous':particles(1500,(x,y,r)=>{let q=clamp((dist(x,y)-2)/(22*s));if(r<q)dot(x,y,(.35+.45*r)*s,.25+.4*q*(.7+.3*Math.sin(x*.04+ph*.3)))});break;
 case 'figure-reverse':for(let y=0;y<H;y+=12*s)for(let x=0;x<W;x+=12*s){let v=dist(x,y)<16*s,even=(Math.round(x/(12*s))+Math.round(y/(12*s)))%2===0;rect(x,y,12*s,12*s,v===even?.45+.25*Math.sin(ph*.5):.08);outlineRect(x,y,12*s,12*s,.22,.45)}break;
 case 'figure-vanish':{let x=CX+42*Math.sin(ph*.3),y=CY+16*Math.cos(ph*.3);for(let i=0;i<24;i++){const yy=i*7*s;for(let xx=0;xx<W;xx+=6*s){if(Math.hypot((xx-x)/1.6,yy-y)>30*s)line(xx,yy,xx+4*s,yy,.55,.6)}}break}
 case 'figure-gradient':for(let y=0;y<H;y+=5*s)for(let x=0;x<W;x+=5*s){let q=clamp(dist(x,y)/(45*s));dot(x,y,(.15+1.65*q)*s,.24+.45*q)}break;
 // H. actual glyph-distance field
 case 'glyph-gravity':particles(650,(x,y,r)=>{let {d,gx,gy}=metric(x,y),v=Math.min(d*.8,25*s)*(.55+.35*Math.sin(ph*.4+r*5));dot(x-gx*v,y-gy*v,(.32+r*.55)*s,.45+.23*(1-clamp(d/70)))});break;
 case 'glyph-pressure':gridPath((x,y)=>{let {d,gx,gy}=metric(x,y),v=12*s*Math.exp(-d/(16*s))*(.75+.25*Math.sin(ph*.5));return [x+gx*v,y+gy*v]},9*s,.67);break;
 case 'glyph-terrain':{let z=5*s,step=2;for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){const a=Math.floor(dist(x,y)/z);if(a!==Math.floor(dist(x+step,y)/z))line(x+step/2,y,x+step/2,y+step,.68,.5);if(a!==Math.floor(dist(x,y+step)/z))line(x,y+step/2,x+step,y+step/2,.68,.5)}break}
 case 'glyph-seep':for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){let d=dist(x,y),v=(.45+.4*Math.cos(d/(4*s)-ph*.6))*Math.exp(-d/(25*s));rect(x,y,3.1,3.1,v)}break;
 case 'glyph-growth':{const f=shape?.field;const points=[];if(f){for(let y=0;y<f.h;y++)for(let x=0;x<f.w;x++){let d=f.distance[y*f.w+x];if(d>1&&d<3)points.push([x*W/f.w,y*H/f.h])}}else{for(let x=70;x<=170;x+=4)points.push([x,60],[x,90])}for(let i=0;i<45&&points.length;i++){let [x,y]=points[Math.floor(rng(i+571)*points.length)],{gx,gy}=metric(x,y);branch(x,y,Math.atan2(gy,gx)+Math.sin(ph*.25+i)*.18,8*s,3,i+30)}break}
 case 'glyph-warp':gridPath((x,y)=>{let {d,gx,gy}=metric(x,y),v=12*s*Math.sin(d/(5*s)-ph*.4)*Math.exp(-d/(28*s));return [x-gy*v,y+gx*v]},11*s,.61);break;
 }
}
