// Crystallographic structures and growth; stable IDs 750–779.
// Conventional/primitive cells shown schematically using normalized coordinates.
(()=>{
const specs=[
 ['単純立方格子','立方体の頂点を周期的に繰り返す。','視点角','格子間隔'],
 ['体心立方格子','立方体の頂点と体心に文字を配置する。','視点角','格子間隔'],
 ['面心立方格子','立方体の頂点と面心に文字を配置する。','視点角','格子間隔'],
 ['六方最密充填','ABAB積層を持つ六方最密構造の模式投影。','視点角','格子間隔'],
 ['ダイヤモンド格子','面心立方格子に四面体結合の基底を加える。','視点角','格子間隔'],
 ['岩塩型構造','二種類の文字が交互に六配位の格子を構成する。','視点角','格子間隔'],
 ['塩化セシウム型構造','立方体の頂点と体心を異なる種類の文字にする。','視点角','格子間隔'],
 ['閃亜鉛鉱型構造','異種の文字が四面体配位をつくる。','視点角','格子間隔'],
 ['ペロブスカイト型構造','頂点・体心・面心の三種類のサイトを表示する。','視点角','格子間隔'],
 ['蛍石型構造','面心立方のサイトと四面体間隙に文字を配置する。','視点角','格子間隔'],
 ['グラファイト積層','六角網目をAB積層した文字層として描く。','視点角','層間距離'],
 ['六方晶窒化ホウ素','異種サイトからなる交互の六角網目を積層する。','視点角','層間距離'],
 ['二硫化モリブデン層','三角格子の金属層を上下の硫黄層で挟む。','視点角','層間距離'],
 ['正方晶格子','二つの等しい軸と長さの異なる第三軸で格子を作る。','視点角','軸比'],
 ['斜方晶格子','直交する三本の異なる軸長を持つ格子を描く。','視点角','軸比'],
 ['単斜晶格子','一つの軸間角が直角でない格子を描く。','視点角','斜角'],
 ['三斜晶格子','三軸の長さと軸間角の異なる格子を描く。','視点角','斜角'],
 ['菱面体格子','等しい軸長と等しい非直角の軸間角で格子を描く。','視点角','軸間角'],
 ['逆格子','平面格子に対応する逆格子点を並べる。','実格子の間隔','実格子の斜角'],
 ['ミラー指数と格子面','整数指数で指定される平行な格子面と文字格子を描く。','面指数 h','面指数 k'],
 ['ブラッグ反射','層間の光路差に応じて反射光の強度を変える。','入射角','格子面間隔'],
 ['結晶の極点図','結晶方向をステレオ投影で円内に配置する。','結晶方位','方向数'],
 ['ウルフ構築','方向別の表面エネルギーに比例する平面の内側から平衡形を作る。','異方性','面の方向数'],
 ['正八面体の晶癖','三角形の結晶面を文字と線で構成する。','視点角','結晶サイズ'],
 ['樹枝状結晶成長','六方向の枝に側枝が伸びる樹枝形の成長を描く。','分枝密度','成長速度'],
 ['球晶の放射状成長','核を中心に帯状の結晶片が放射状に伸びる。','核の数','成長速度'],
 ['晶洞の内向き成長','空洞の壁から中心へ向く柱状結晶を描く。','結晶数','成長長さ'],
 ['結晶の累帯構造','成長時の組成変化を同心多角形の帯に変換する。','帯の数','組成差'],
 ['らせん成長段差','結晶表面の連続的ならせん段差を文字軌跡として描く。','段差間隔','成長速度'],
 ['結晶面のエッチピット','異方的な溶解で生じる三角形の穴を文字の点群に刻む。','ピット密度','ピットサイズ']
];
const fcc=[[0,0,0,0],[0,.5,.5,0],[.5,0,.5,0],[.5,.5,0,0]];
const shift=(v,d,type)=>v.map(([x,y,z])=>[x+d,y+d,z+d,type]);
const simple=[[0,0,0,0]], hex=[[1,0,0],[-.5,Math.sqrt(3)/2,0],[0,0,1.63]];
const ident=[[1,0,0],[0,1,0],[0,0,1]];
const range=n=>Array.from({length:n},(_,i)=>i);
const glyphAt=i=>glyphs[i%Math.max(glyphs.length,1)]?.ch||'・';
function tint(k){if(k===0)return ink();let c=ink().slice(1),r=parseInt(c.slice(0,2),16)/255,g=parseInt(c.slice(2,4),16)/255,b=parseInt(c.slice(4,6),16)/255;let max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,h=0;if(d)h=(max===r?(g-b)/d:max===g?2+(b-r)/d:4+(r-g)/d)*60;return 'hsl('+((h+360+k*117)%360)+',68%,62%)'}
function stroke(x,y,u,v,c=ink(),opacity=.65,width=1){ctx.save();ctx.strokeStyle=c;ctx.globalAlpha=opacity;ctx.lineWidth=width;line(x,y,u,v);ctx.restore()}
function polygon(p,c=ink(),alpha=.4,fill=false){if(!p.length)return;ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=c;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...p[0]);for(let j=1;j<p.length;j++)ctx.lineTo(...p[j]);ctx.closePath();if(fill)ctx.fill();else ctx.stroke();ctx.restore()}
function letter(i,x,y,s=.23,c=ink(),alpha=.9,angle=0){glyph(glyphAt(i),x,y,s,angle,alpha,c)}
function project(x,y,z,angle,scale){let u=x*Math.cos(angle)-z*Math.sin(angle),v=x*Math.sin(angle)+z*Math.cos(angle);return [W/2+u*scale,H/2+(y*.83+v*.55)*scale,v*.83-y*.55]}
function lattice(basis,axes,angle,scale,cells=2,bond=0){const nodes=[],seen=new Set();for(let i=0;i<cells;i++)for(let j=0;j<cells;j++)for(let k=0;k<cells;k++)for(let [u,v,w,type=0] of basis){let q=[i+u-(cells-.5)/2,j+v-(cells-.5)/2,k+w-(cells-.5)/2],p=range(3).map(axis=>q.reduce((s,val,l)=>s+val*axes[l][axis],0));let key=p.map(x=>Math.round(x*1000)).join(',');if(seen.has(key))continue;seen.add(key);nodes.push({p,type,proj:project(...p,angle,scale)})}
 if(bond){for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){let p=nodes[i],q=nodes[j],d=Math.hypot(...p.p.map((x,k)=>x-q.p[k]));if(d<bond&&d>.03)stroke(...p.proj.slice(0,2),...q.proj.slice(0,2),p.type===q.type?ink():tint(1),.22)}}
 nodes.sort((p,q)=>p.proj[2]-q.proj[2]);nodes.forEach(({proj,type},i)=>letter(i,...proj.slice(0,2),.25+type*.05,tint(type),.58+.35*(proj[2]+4)/8))
}
function clipPlane(poly,nx,ny,h){let out=[];for(let i=0;i<poly.length;i++){let p=poly[i],q=poly[(i+1)%poly.length],a=p[0]*nx+p[1]*ny-h,b=q[0]*nx+q[1]*ny-h;if(a<=0)out.push(p);if((a<=0)!==(b<=0)){let t=a/(a-b);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}}return out}
registerTechniques(specs.map((v,i)=>[750+i,'文字の'+v[0],'結晶・鉱物',v[1],v[2],v[3],'結晶構造の正規化された模式表現。実測結晶データや定量的な成長予測ではない。']),function draw(a,b,CX,CY){
 const angle=.18+a*TAU,scale=Math.min(W,H)*(.10+b*.055),r=Math.min(W,H)*.33;
 if(mode>=750&&mode<=767){
  let basis=simple,axes=ident,bond=1.03,s=scale;
  switch(mode){
   case 750:break;
   case 751:basis=[...simple,[.5,.5,.5,0]];bond=.89;break;
   case 752:basis=fcc;bond=.73;break;
   case 753:basis=[[0,0,0,0],[2/3,1/3,.5,0]];axes=hex;bond=1.03;s*=.86;break;
   case 754:basis=[...fcc,...shift(fcc,.25,0)];bond=.45;break;
   case 755:basis=[...fcc,...shift(fcc,.5,1)];bond=.53;break;
   case 756:basis=[...simple,[.5,.5,.5,1]];bond=.89;break;
   case 757:basis=[...fcc,...shift(fcc,.25,1)];bond=.45;break;
   case 758:basis=[[0,0,0,0],[.5,.5,.5,1],[0,.5,.5,2],[.5,0,.5,2],[.5,.5,0,2]];bond=.53;break;
   case 759:basis=[...fcc,...range(8).map(i=>[.25+.5*(i&1),.25+.5*((i>>1)&1),.25+.5*((i>>2)&1),1])];bond=.46;s*=.85;break;
   case 760:axes=[[1,0,0],[-.5,.866,0],[0,0,.45+b*1.25]];basis=[[0,0,0,0],[1/3,2/3,0,0],[1/3,2/3,.5,0],[2/3,1/3,.5,0]];bond=.59;s=r*.43;break;
   case 761:axes=[[1,0,0],[-.5,.866,0],[0,0,.45+b*1.25]];basis=[[0,0,0,0],[1/3,2/3,0,1],[0,0,.5,1],[1/3,2/3,.5,0]];bond=.59;s=r*.43;break;
   case 762:axes=[[1,0,0],[-.5,.866,0],[0,0,.9+b*1.2]];basis=[[0,0,.5,0],[1/3,2/3,.27,1],[1/3,2/3,.73,1]];bond=.76;s=r*.40;break;
   case 763:axes=[[1,0,0],[0,1,0],[0,0,.55+b*1.1]];bond=1.8;s=r*.43;break;
   case 764:axes=[[.72,0,0],[0,1,0],[0,0,1.15+b*.9]];bond=2.12;s=r*.36;break;
   case 765:axes=[[1,0,0],[0,1,0],[Math.cos(.55+b*1.4),0,Math.sin(.55+b*1.4)]];bond=1.1;s=r*.47;break;
   case 766:axes=[[1,0,0],[.18+b*.42,.88,0],[.25,.10+b*.37,1.08]];bond=1.23;s=r*.43;break;
   case 767:{let c=Math.cos(.65+b*.85),si=Math.sqrt(1-c*c),y=(c-c*c)/si,z=Math.sqrt(Math.max(.01,1-c*c-y*y));axes=[[1,0,0],[c,si,0],[c,y,z]];bond=1.04;s=r*.43}break;
  }
  lattice(basis,axes,angle,s,3,bond);return
 }
 switch(mode){
 case 768:{let spacing=.45+a*1.1,theta=.5+b*1.7,one=[spacing,0],two=[Math.cos(theta),Math.sin(theta)],det=one[0]*two[1],inv1=[two[1]/det,-two[0]/det],inv2=[0,one[0]/det];let unit=r*.075;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){let x=CX+unit*(i*one[0]+j*two[0]),y=CY+unit*(i*one[1]+j*two[1]);letter(i+j+50,x-r*.76,y,.16,ink(),.42);let u=CX+unit*(i*inv1[0]+j*inv2[0]),v=CY+unit*(i*inv1[1]+j*inv2[1]);letter(i-j+50,u+r*.76,v,.23,tint(1),.86)}stroke(CX,CY-r,CX,CY+r,ink(),.26)}break;
 case 769:{let h=1+Math.floor(a*5),k=1+Math.floor(b*5),n=8,unit=r*.205;for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){let x=CX+i*unit,y=CY+j*unit;if(Math.abs(i)<=5&&Math.abs(j)<=5)letter(i+j+40,x,y,.2,(i*h+j*k)%4===0?tint(1):ink(),.65)}ctx.save();ctx.beginPath();ctx.rect(CX-r,CY-r,r*2,r*2);ctx.clip();for(let q=-20;q<=20;q++){let c=q*4*unit/Math.hypot(h,k),nx=h/Math.hypot(h,k),ny=k/Math.hypot(h,k),x=CX+c*nx,y=CY+c*ny;stroke(x-r*2*ny,y+r*2*nx,x+r*2*ny,y-r*2*nx,tint(1),.85)}ctx.restore()}break;
 case 770:{let theta=.12+a*1.25,d=r*(.15+b*.2),phase=TAU*2*d/r*Math.sin(theta)*3,amp=(Math.sin(5*phase/2)/Math.max(1e-8,Math.abs(Math.sin(phase/2)))/5)**2;for(let i=0;i<5;i++){let y=CY+(i-2)*d;stroke(CX-r*1.05,y,CX+r*1.05,y,ink(),.35);for(let j=-7;j<=7;j++)letter(j+9,CX+j*r*.14,y,.16,ink(),.7);let x=CX+i*r*.08;stroke(x-r*Math.cos(theta),y-r*Math.sin(theta),x,y,tint(1),.55);stroke(x,y,x+r*Math.cos(theta),y-r*Math.sin(theta),tint(2),.12+.88*clamp(amp),1+clamp(amp)*3)}}break;
 case 771:{ctx.save();ctx.strokeStyle=ink();ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(CX,CY,r,0,TAU);ctx.stroke();ctx.restore();let n=12+Math.round(b*56);for(let i=0;i<n;i++){let phi=i*2.399963+angle,cos=1-2*(i+.5)/n,sin=Math.sqrt(1-cos*cos),x=sin*Math.cos(phi),y=sin*Math.sin(phi),z=cos;let xx=x,zz=z*Math.cos(a*2.4)-y*Math.sin(a*2.4),yy=z*Math.sin(a*2.4)+y*Math.cos(a*2.4);if(zz<0){xx=-xx;yy=-yy;zz=-zz}letter(i,CX+r*xx/(1+zz),CY+r*yy/(1+zz),.24,zz>.7?tint(1):ink(),.9)}}break;
 case 772:{let n=6+Math.floor(b*26),p=[[-2,-2],[2,-2],[2,2],[-2,2]];for(let i=0;i<n;i++){let u=i/n*TAU,h=1-a*.42*Math.cos(4*u);p=clipPlane(p,Math.cos(u),Math.sin(u),h);stroke(CX+r*.7*h*Math.cos(u)-r*Math.sin(u),CY+r*.7*h*Math.sin(u)+r*Math.cos(u),CX+r*.7*h*Math.cos(u)+r*Math.sin(u),CY+r*.7*h*Math.sin(u)-r*Math.cos(u),ink(),.09)}let pp=p.map(([x,y])=>[CX+x*r*.7,CY+y*r*.7]);polygon(pp,tint(1),.18,true);polygon(pp,tint(1),.95);pp.forEach(([x,y],i)=>letter(i,x,y,.29))}break;
 case 773:{let v=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],p=v.map(q=>project(...q,angle,r*(.5+b*.65))),faces=[];for(let x of [0,1])for(let y of [2,3])for(let z of [4,5])faces.push([x,y,z]);faces.sort((u,v)=>u.reduce((s,i)=>s+p[i][2],0)-v.reduce((s,i)=>s+p[i][2],0));faces.forEach((ids,i)=>{let q=ids.map(j=>p[j].slice(0,2));polygon(q,tint(i%3),.18,true);polygon(q,ink(),.65);letter(i,q.reduce((s,k)=>s+k[0],0)/3,q.reduce((s,k)=>s+k[1],0)/3,.3,tint(i%3))})}break;
 case 774:{let n=3+Math.floor(a*10),growth=.25+.75*(.5+.5*Math.sin(t*(.4+b*2.2))),R=r*growth;for(let i=0;i<6;i++){let theta=i*TAU/6,dx=Math.cos(theta),dy=Math.sin(theta);stroke(CX,CY,CX+dx*R,CY+dy*R,ink(),.8,2);for(let j=1;j<=n;j++){let rr=j/n*R,x=CX+dx*rr,y=CY+dy*rr;letter(i+j,x,y,.23,tint(i%2));for(let sign of [-1,1]){let u=theta+sign*Math.PI/3,len=R*.28*(1-j/(n+1));stroke(x,y,x+Math.cos(u)*len,y+Math.sin(u)*len,tint(1),.7);letter(i+j,x+Math.cos(u)*len,y+Math.sin(u)*len,.15,tint(1))}}}}break;
 case 775:{let nuclei=2+Math.floor(a*7),growth=.18+.82*(.5+.5*Math.sin(t*(.3+b*1.5)));for(let j=0;j<nuclei;j++){let x=W*(.15+.7*rand(j*91+1)),y=H*(.18+.64*rand(j*97+9)),R=r*(.25+.25*rand(j+5))*growth;for(let i=0;i<32;i++){let u=i/32*TAU,rr=R*(.72+.2*rand(i+j*41));stroke(x,y,x+rr*Math.cos(u),y+rr*Math.sin(u),tint(j%3),.72);letter(i+j,x+rr*Math.cos(u),y+rr*Math.sin(u),.14,tint(j%3))}}}break;
 case 776:{let n=12+Math.floor(a*28),R=r*1.03;for(let i=0;i<n;i++){let u=i/n*TAU,rr=R*(.9+.1*rand(i+8)),len=R*(.12+b*.52)*(.65+.35*rand(i*33)),p=[CX+Math.cos(u)*rr,CY+Math.sin(u)*rr],q=[CX+Math.cos(u)*(rr-len),CY+Math.sin(u)*(rr-len)],w=R*.85/n,dx=-Math.sin(u)*w,dy=Math.cos(u)*w,shape=[[p[0]+dx,p[1]+dy],[p[0]-dx,p[1]-dy],[q[0]-dx*.7,q[1]-dy*.7],q,[q[0]+dx*.7,q[1]+dy*.7]];polygon(shape,tint(i%3),.25,true);polygon(shape,tint(i%3),.8);letter(i,(p[0]+q[0])/2,(p[1]+q[1])/2,.22,tint(i%3))}}break;
 case 777:{let n=4+Math.floor(a*20);for(let j=n;j>=1;j--){let p=range(6).map(i=>{let u=i*TAU/6+.18,rr=r*j/n*(1+.09*Math.sin(i*2+j*.35));return [CX+rr*Math.cos(u),CY+rr*Math.sin(u)]});polygon(p,tint(j%3),.12+b*.6,true);polygon(p,tint(j%3),.8);if(j%2===0)p.forEach(([x,y],i)=>letter(i+j,x,y,.22,tint(j%3)))}}break;
 case 778:{let turns=2+Math.floor(a*10),phase=t*(.3+b*1.8),prev=null;for(let i=0;i<280;i++){let u=i/279,theta=u*turns*TAU+phase,rr=r*u,x=CX+rr*Math.cos(theta),y=CY+rr*Math.sin(theta)*.62;if(prev)stroke(...prev,x,y,tint(Math.floor(u*3)),.8,1.3);if(i%7===0)letter(i,x,y,.18,tint(Math.floor(u*3)));prev=[x,y]}}break;
 case 779:{let n=3+Math.floor(a*30),rr=r*(.045+b*.19),holes=range(n).map(i=>[W*(.12+.76*rand(i*51+1)),H*(.32+.36*rand(i*51+2)),rr*(.5+.5*rand(i*51+3))]);ctx.save();for(let i=0;i<pts.length;i++){let p=pts[i],inside=holes.some(([x,y,r])=>{let dx=(p.x-x)/r,dy=(p.y-y)/r;return dy>-.8&&Math.sqrt(3)*Math.abs(dx)+dy<.8});if(!inside){ctx.globalAlpha=.87;ctx.fillRect(p.x,p.y,step*.84,step*.84)}}ctx.restore();holes.forEach(([x,y,r],i)=>{let p=[[x,y+r*.8],[x-r*.92,y-r*.8],[x+r*.92,y-r*.8]];polygon(p,tint(1),.3);letter(i,x,y,.14,tint(1),.5)})}break;
 }
});
})();
