// Advanced geometrical and wave optics; stable IDs 720–749.
// Optical formulas are simplified, normalized 2D illustrations, not optical design simulations.
(()=>{
const amber='#f2b66d',cyan='#70cce4',violet='#a58aee';
const sinc=x=>Math.abs(x)<1e-8?1:Math.sin(x)/x;
const spectrum=u=>'hsl('+Math.round(264-264*clamp(u))+',85%,65%)';
const R=(x,y)=>Math.hypot(x,y);
const range=n=>Array.from({length:n},(_,i)=>i);
const ch=i=>glyphs[i%Math.max(1,glyphs.length)]?.ch||'・';
function ray(x,y,u,v,color=ink(),alpha=.7,width=1.5){ctx.save();ctx.strokeStyle=color;ctx.globalAlpha=alpha;ctx.lineWidth=width;line(x,y,u,v);ctx.restore()}
function ring(x,y,r,color=ink(),alpha=.7){ctx.save();ctx.strokeStyle=color;ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,Math.max(.1,r),0,TAU);ctx.stroke();ctx.restore()}
function token(i,x,y,s=.28,c=ink(),alpha=.85,angle=0){glyph(ch(i),x,y,s,angle,alpha,c)}
function field(fn,color=ink(),stride=1){ctx.save();for(let i=0;i<pts.length;i+=stride){let p=pts[i],x=(p.x-W/2)/(W*.4),y=(p.y-H/2)/(H*.24),v=fn(x,y,i);if(!Number.isFinite(v))continue;ctx.globalAlpha=.05+.95*clamp(v);ctx.fillStyle=typeof color==='function'?color(x,y,i,v):color;ctx.fillRect(p.x-step*.45,p.y-step*.45,step*.9,step*.9)}ctx.restore()}
function backdrop(alpha=.15){whole(W/2,H/2,1,0,alpha)}
function trace(fn,color=ink(),alpha=.8){let last;for(let i=0;i<=120;i++){let x=W*(.09+.82*i/120),y=fn(i/120);if(last&&Number.isFinite(y))ray(last[0],last[1],x,y,color,alpha,1.5);last=[x,y]}}
function waveLetters(fn,color=ink(),count=30){for(let i=0;i<count;i++){let u=(i+.5)/count;token(i,W*(.09+.82*u),fn(u),.25,color)}}
function fresnel(theta,n1,n2){let s=n1/n2*Math.sin(theta);if(Math.abs(s)>=1)return [1,1,null];let tr=Math.asin(s),c=Math.cos(theta),d=Math.cos(tr);return [((n1*c-n2*d)/(n1*c+n2*d))**2,((n2*c-n1*d)/(n2*c+n1*d))**2,tr]}
function markBoundary(y){ray(W*.08,y,W*.92,y,ink(),.4);ray(W/2,H*.08,W/2,H*.92,ink(),.18)}
function samplesAlong(x,y,dx,dy,count,c,alpha=1){for(let i=1;i<=count;i++){let u=i/(count+1);token(i,x+dx*u,y+dy*u,.26,c,alpha,Math.atan2(dy,dx)*.25)}}
// Numerical circular-aperture amplitude: integral of exp(i k x) over unit disk.
function airy(k){let sum=0;const n=30;for(let i=0;i<n;i++){let u=-1+2*(i+.5)/n;sum+=Math.sqrt(1-u*u)*Math.cos(k*u)}return (sum*4/n/Math.PI)**2}
const specs=[
['スネルの屈折光線','境界で入射角と屈折角が変わる文字光線。','入射角','屈折率'],
['全反射の臨界角','臨界角を境に透過光線が消え、反射光線へ移る。','入射角','媒質の屈折率'],
['ブリュースター角','p偏光の反射が弱まる角度を光線と文字の強度で描く。','入射角','屈折率'],
['フレネル反射率','s偏光とp偏光の反射率を角度に沿って描き分ける。','屈折率','角度範囲'],
['マリュスの法則','偏光子の相対角度に応じて透過文字の明るさが変わる。','偏光子の角度','入射強度'],
['位相差板の偏光楕円','直交する電場成分の位相差を文字の軌跡で表す。','位相差','振幅比'],
['直交偏光子と複屈折','位相差を持つ文字領域が直交偏光子間で明暗を生む。','光学軸角度','位相差'],
['旋光性の色帯','波長別の偏光回転を色文字の向きに変換する。','回転量','波長分散'],
['複屈折の二重光線','常光線と異常光線の分離を文字列の二重像で表す。','複屈折量','光学軸角度'],
['二色性吸収','直交偏光成分の異なる吸収を文字の色と濃さで表す。','偏光角','吸収差'],
['薄膜干渉の色彩','膜厚に依存する反射干渉を字形内の色へ変換する。','膜厚','入射角'],
['ニュートンリング','曲面と平面の間隔差から生じる同心干渉縞を字形に重ねる。','曲率','中心の間隔'],
['単スリット回折','スリット幅によるsinc二乗の回折強度を文字で描く。','スリット幅','観測距離'],
['二重スリット回折','単スリット包絡と二光束干渉を重ねた縞。','スリット間隔','スリット幅'],
['多スリット回折格子','等間隔の複数開口による鋭い回折ピークを描く。','開口数','格子間隔'],
['円形開口エアリーパターン','円形開口のフーリエ振幅から中心像と回折輪を表す。','開口径','波長'],
['矩形開口の回折','横と縦の開口幅に応じた直交回折パターン。','横開口幅','縦開口幅'],
['フレネルゾーンプレート','半波長の位相差で区切られた輪帯に文字を配置する。','ゾーン数','焦点距離比'],
['直線端のフレネル回折','半平面の縁に現れる振動性の強度分布を文字に写す。','縁の位置','フレネル尺度'],
['タルボット自己像','周期格子の空間高調波が伝搬距離で再合成する様子。','格子周期','伝搬距離'],
['スペックル干渉','複数のランダム位相波の重ね合わせで粒状の光を描く。','波面数','粒状パターンの尺度'],
['コヒーレンスの変化','位相の揃い方を変えて干渉縞の可視度を操作する。','コヒーレンス','波面周波数'],
['軸上色収差','波長ごとの焦点位置のずれを異なる色の文字光線で描く。','焦点の分散','開口'],
['球面収差の光線束','開口周辺の光線ほど焦点位置がずれる様子を描く。','収差量','開口'],
['コマ収差の像','軸外点のコマ状に伸びる点像を文字の複製で表す。','コマ量','開口'],
['非点収差の焦点','直交する二方向の焦点が分離する字形の変化。','焦点位置','焦点分離'],
['多角形ボケの点像','絞り形状と焦点ずれにより字形点が光の多角形になる。','ボケ半径','絞り羽根数'],
['ピンホール投影','小孔を通る光線が反転した文字像を結ぶ。','孔径','投影距離'],
['ナイフエッジ・シュリーレン','屈折率勾配を光線の偏向と明暗として描く近似。','勾配の強さ','ナイフ位置'],
['曲面反射のコースティクス','曲がった鏡から反射する光線の包絡を文字で描く。','鏡の曲率','入射方向']
];
registerTechniques(specs.map((v,i)=>[720+i,'文字の'+v[0],'光学',v[1],v[2],v[3],'正規化した幾何光学・波動光学の模式表現。定量的な光学設計用ではない。']),function draw(a,b,CX,CY){
 let scale=Math.min(W,H),r=scale*.32;
 switch(mode){
 case 720:case 721:case 722:{
   let n1=mode===721?1.05+b*1.35:1,n2=mode===721?1:1.1+b*1.3,theta=(.04+a*1.47),[Rs,Rp,tr]=fresnel(theta,n1,n2),L=scale*.41;
   let y=CY;markBoundary(y);ray(CX-L*Math.sin(theta),y-L*Math.cos(theta),CX,y,cyan,.9,2);
   samplesAlong(CX,y,-L*Math.sin(theta),-L*Math.cos(theta),9,cyan);
   let reflect=mode===722?Rp:(Rs+Rp)/2;ray(CX,y,CX+L*Math.sin(theta),y-L*Math.cos(theta),amber,.1+.9*reflect,1+reflect*4);
   samplesAlong(CX,y,L*Math.sin(theta),-L*Math.cos(theta),9,amber,.14+.86*reflect);
   if(tr!==null){ray(CX,y,CX+L*Math.sin(tr),y+L*Math.cos(tr),violet,.85*(1-reflect),2);samplesAlong(CX,y,L*Math.sin(tr),L*Math.cos(tr),9,violet,.2+.8*(1-reflect))}
   else{let depth=scale*.035/Math.sqrt(Math.max(.04,n1*n1*Math.sin(theta)**2-n2*n2));for(let j=1;j<=7;j++){let d=j*scale*.012;for(let i=0;i<20;i++)token(i,CX+L*(i/20-.5),y+d,.17,cyan,.58*Math.exp(-d/depth))}}
 }break;
 case 723:{let n=1.04+a*2.1;ray(W*.09,H*.82,W*.91,H*.82,ink(),.4);ray(W*.09,H*.82,W*.09,H*.14,ink(),.4);let f=(u,k)=>{let p=fresnel(u*(.65+b*.91),1,n);return H*(.82-.65*p[k])};trace(u=>f(u,0),cyan);trace(u=>f(u,1),amber);waveLetters(u=>f(u,0),cyan,18);waveLetters(u=>f(u,1),amber,18)}break;
 case 724:{let angle=a*Math.PI,intensity=.12+b*.88,trans=Math.cos(angle)**2;whole(CX,CY,1,0,.08+.92*intensity*trans);for(let i=0;i<11;i++){let x=CX+(i-5)*W*.055,L=scale*.1;ray(x-L*Math.cos(angle),CY-L*Math.sin(angle),x+L*Math.cos(angle),CY+L*Math.sin(angle),cyan,.16+.34*intensity)}ring(CX,CY,r*(.5+b*.4),amber,.3+trans*.5)}break;
 case 725:{let phase=a*TAU,ry=r*(.12+b*.88);ring(CX,CY,r,ink(),.16);let prev;for(let i=0;i<=100;i++){let u=i/100*TAU,x=CX+r*Math.cos(u),y=CY+ry*Math.cos(u+phase);if(prev)ray(...prev,x,y,cyan,.58);if(i%5===0)token(i,x,y,.32,amber,.9);prev=[x,y]}let u=t*1.2;token(1,CX+r*Math.cos(u),CY+ry*Math.cos(u+phase),.64,cyan,1)}break;
 case 726:{let theta=a*Math.PI/2,delta=b*TAU;backdrop(.12);field((x,y)=>Math.sin(2*(theta+x*.32))**2*Math.sin((delta+y*2)/2)**2,(x,y)=>spectrum((Math.sin(delta+y*2)+1)/2));ray(CX-r,CY+r,CX+r,CY-r,cyan,.18);ray(CX-r,CY-r,CX+r,CY+r,amber,.18)}break;
 case 727:{for(let j=0;j<7;j++){let u=j/6,angle=(a*.9+.08)*(1+b*(1-u)*2.5)*Math.PI,yy=H*(.16+.68*u);glyph(word(),CX,yy,.52,angle*.16,.8,spectrum(u));ray(W*.12,yy,W*.2,yy,spectrum(u),.55);token(j,W*.85,yy,.33,spectrum(u),1,angle)}}break;
 case 728:{let angle=b*Math.PI,dx=Math.cos(angle)*r*(.05+a*.44),dy=Math.sin(angle)*r*(.05+a*.44);whole(CX-dx,CY-dy,.95,0,.75,cyan);whole(CX+dx,CY+dy,.95,0,.75,amber);ray(CX-dx*2,CY-dy*2,CX+dx*2,CY+dy*2,ink(),.27)}break;
 case 729:{let angle=a*Math.PI,abs=.15+b*3.8;field((x,y)=>{let u=angle+x*.8;return Math.cos(u)**2*Math.exp(-abs*(.5+y*.25))+Math.sin(u)**2*Math.exp(-.35*(.5+y*.25))},(x,y)=>spectrum((Math.cos(angle+x*2)*.5+.5)*(.6+b*.4)));ring(CX,CY,r*.65,cyan,.2)}break;
 case 730:{let d=.4+a*8,cos=Math.cos(b*1.24);field((x,y)=>.18+.82*Math.sin((d+x*.7+y*.45)*cos*2.4)**2,(x,y)=>{let v=(d+x*.7+y*.45)*cos;return 'rgb('+[.94,.78,.59].map(w=>Math.round(40+215*Math.sin(v/w*Math.PI)**2)).join(',')+')'})}break;
 case 731:{let k=7+a*90,phase=b*TAU;field((x,y)=>.08+.92*Math.cos((x*x+y*y)*k+phase)**2);for(let j=1;j<12;j++){let radius=scale*.15*Math.sqrt((j+.1+b)/(k/13));if(radius<r*1.4)ring(CX,CY,radius,cyan,.19)}}break;
 case 732:case 733:case 734:{let f=u=>{let x=(u-.5)*2;if(mode===732)return sinc(x*(4+a*25)/(.6+b*1.6))**2;if(mode===733)return sinc(x*(3+b*13))**2*Math.cos(x*(7+a*56))**2;let n=2+Math.round(a*12),v=x*(5+b*35);return Math.abs(Math.sin(v))<1e-7?1:(Math.sin(n*v)/(n*Math.sin(v)))**2};
   field((x,y)=>clamp(f((x+1)/2)),cyan);trace(u=>H*(.83-.18*clamp(f(u))),amber);waveLetters(u=>H*(.83-.18*clamp(f(u))),amber,30)}break;
 case 735:{let k=(3+a*22)/(.4+b*1.7);field((x,y)=>airy(R(x,y*.65)*k),cyan,2);for(let j=0;j<8;j++){let radius=scale*(j+.25)*.07;ring(CX,CY,radius,cyan,.08+.65*airy(radius/scale*k*3))}}break;
 case 736:{field((x,y)=>sinc(x*(2+a*24))**2*sinc(y*(2+b*24))**2,cyan);let w=W*(.05+a*.12),h=H*(.05+b*.18);ctx.save();ctx.strokeStyle=amber;ctx.globalAlpha=.6;ctx.strokeRect(CX-w/2,H*.84-h/2,w,h);ctx.restore()}break;
 case 737:{let zones=3+Math.round(a*22),radius=r*(.55+b*.7);for(let j=1;j<=zones;j++){let rr=radius*Math.sqrt(j/zones);ring(CX,CY,rr,j%2?cyan:amber,j%2?.75:.25);let n=5+Math.round(rr/13);for(let i=0;i<n;i++){let u=i/n*TAU;token(i+j,CX+rr*Math.cos(u),CY+rr*Math.sin(u),.19,j%2?cyan:amber,j%2?.9:.25)}}}break;
 case 738:{let edge=(a-.5)*1.6,k=2+b*14;
   // Approximate Fresnel C,S integrals with midpoint quadrature, normalized to illuminated half-plane.
   let f=x=>{let v=(x-edge)*k,C=0,S=0,n=Math.max(12,Math.ceil(Math.abs(v)*Math.abs(v)*8));for(let j=0;j<n;j++){let u=v*(j+.5)/n,p=Math.PI*u*u/2;C+=Math.cos(p)*v/n;S+=Math.sin(p)*v/n}return clamp(((C+.5)**2+(S+.5)**2)/2)};
   const lut=range(241).map(i=>f(-1+2*i/240));field((x,y)=>lut[Math.round(clamp((x+1)/2)*240)],cyan);ray(CX+edge*W*.4,H*.17,CX+edge*W*.4,H*.83,amber,.7)}break;
 case 739:{let k=3+a*18,z=.05+b*1.5;field((x,y)=>{let re=.45,im=0;for(let j=1;j<=7;j++){let amp=.55*sinc(j*Math.PI*.42),phase=-Math.PI*j*j*(z+(y+1)*.24),sp=Math.cos(j*k*x);re+=amp*sp*Math.cos(phase);im+=amp*sp*Math.sin(phase)}return clamp((re*re+im*im)*1.8)},(x,y)=>spectrum((y+1)/2))}break;
 case 740:{let n=4+Math.round(a*22),k=6+b*46;let phases=range(n).map(j=>rand(j+2)*TAU),angles=range(n).map(j=>rand(j+301)*TAU);field((x,y)=>{let re=0,im=0;for(let j=0;j<n;j++){let p=k*(x*Math.cos(angles[j])+y*Math.sin(angles[j]))+phases[j]+t*.15*(j%4);re+=Math.cos(p);im+=Math.sin(p)}return 1-Math.exp(-(re*re+im*im)/n)},cyan,2)}break;
 case 741:{let k=4+b*55;field((x,y)=>.5+.5*a*Math.cos(x*k+y*k*.31),cyan);trace(u=>H*(.84-.12*(.5+.5*a*Math.cos((u-.5)*2*k))),amber)}break;
 case 742:case 743:{let count=15,ap=r*(.16+b*.8),x0=W*.18,x1=W*.85,lensx=W*.42;ray(lensx,CY-ap,lensx,CY+ap,ink(),.45);for(let j=0;j<count;j++){let u=j/(count-1)*2-1,h=u*ap,y0=CY+h;for(let v=0;v<(mode===742?3:1);v++){let focus=mode===742?W*(.67+(v-1)*a*.20):W*(.75-a*.21*u*u),end=CY-h*(x1-focus)/(focus-lensx),color=mode===742?spectrum(v/2):cyan;ray(x0,y0,lensx,y0,color,.38);ray(lensx,y0,x1,end,color,.48);if(j%3===0)token(j+v,x1,end,.22,color,.85);if(j%7===0)token(j,lensx,y0,.2,ink(),.5)}}}break;
 case 744:{let n=32,ap=.16+b*.84;for(let i=0;i<n;i++){let u=rand(i+34)*TAU,q=Math.sqrt(rand(i+587))*ap,dx=(2+Math.cos(2*u))*q*q*a*W*.12,dy=Math.sin(2*u)*q*q*a*H*.16;whole(CX+dx,CY+dy,.72,0,.12,cyan)}whole(CX,CY,.72,0,.24+b*.3,amber)}break;
 case 745:{let z=(a-.5)*2,sep=.12+b*.85;ctx.save();ctx.translate(CX,CY);ctx.scale(1/(1+Math.abs(z-sep)*1.4),1/(1+Math.abs(z+sep)*1.4));whole(0,0,1,0,.9);ctx.restore();for(let i=0;i<14;i++){let d=(i-6.5)/6.5;ray(CX+d*r*.6,CY-r*.86,CX+d*r*.6/(1+Math.abs(z-sep)*2),CY+r*.86,cyan,.17);ray(CX-r*.86,CY+d*r*.6,CX+r*.86,CY+d*r*.6/(1+Math.abs(z+sep)*2),amber,.17)}}break;
 case 746:{let radius=2+a*scale*.043,sides=3+Math.round(b*9);ctx.save();ctx.globalAlpha=.19;for(let i=0;i<pts.length;i+=Math.max(1,Math.floor(pts.length/530))){let p=pts[i];ctx.beginPath();for(let j=0;j<=sides;j++){let u=j/sides*TAU;let x=p.x+radius*Math.cos(u),y=p.y+radius*Math.sin(u);j?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.fill()}ctx.restore()}break;
 case 747:{let hole=scale*(.006+a*.10),src=W*.15,pinhole=W*.47,screen=W*(.65+b*.24),ht=H*.22;ray(pinhole,H*.12,pinhole,CY-hole,ink(),.7,3);ray(pinhole,CY+hole,pinhole,H*.88,ink(),.7,3);ray(screen,H*.12,screen,H*.88,ink(),.36);for(let i=0;i<glyphs.length;i++){let y=CY+(i-(glyphs.length-1)/2)*ht/Math.max(1,glyphs.length/2),dest=CY-(y-CY)*(screen-pinhole)/(pinhole-src);token(i,src,y,.37,cyan);ray(src,y,pinhole,CY-hole*.55,cyan,.32);ray(pinhole,CY-hole*.55,screen,dest-hole*.65,cyan,.32);ray(src,y,pinhole,CY+hole*.55,amber,.25);ray(pinhole,CY+hole*.55,screen,dest+hole*.65,amber,.25);token(i,screen,dest,.33,amber,.85,Math.PI)}}break;
 case 748:{let k=4+a*30,knife=(b-.5)*1.7;field((x,y)=>clamp(.5+(Math.cos(x*k+y*3)*(.18+a*.78)-knife)*.8),(x,y)=>Math.sin(x*k+y*3)>0?cyan:amber);ray(CX+knife*W*.25,H*.72,CX+knife*W*.25,H*.88,ink(),.65,3)}break;
 case 749:{let curvature=.13+a*.85,angle=(b-.5)*1.45;let mirror=u=>[CX+r*u,CY+r*curvature*u*u*.55];for(let j=0;j<40;j++){let u=j/39*2-1,[x,y]=mirror(u),normal=Math.atan2(curvature*u*1.1,1)-Math.PI/2,dx=Math.sin(angle),dy=Math.cos(angle),nx=Math.cos(normal),ny=Math.sin(normal),dot=dx*nx+dy*ny,rx=dx-2*dot*nx,ry=dy-2*dot*ny;ray(x-r*dx,y-r*dy,x,y,cyan,.16);ray(x,y,x+r*rx*1.35,y+r*ry*1.35,amber,.43);if(j%3===0)token(j,x+r*rx*.65,y+r*ry*.65,.18,amber,.75);if(j>0)ray(...mirror((j-1)/39*2-1),x,y,ink(),.9,2)}}break;
 }
});
})();
