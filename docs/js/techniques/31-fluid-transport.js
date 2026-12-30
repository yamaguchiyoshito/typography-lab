// Normalized 2D flow fields and illustrative transport models; IDs 780–809.
(()=>{
const specs=[
 ['クエット流','平行平板間で片側の壁が動くとき、速度勾配に沿って文字が移動する。','壁の速度','板間距離'],
 ['ポアズイユ流','圧力勾配による放物線状の速度分布を文字の流れで描く。','中心流速','流路幅'],
 ['クエット・ポアズイユ合成','壁の移動と圧力勾配を重ねた非対称な速度分布。','壁の速度','圧力勾配'],
 ['円管の速度分布','円管断面の放物面を文字の高さと色で表す。','中心流速','管半径'],
 ['よどみ点流れ','一方向に収束し、直交方向に伸長する速度場を描く。','伸長率','流線密度'],
 ['ランキン渦','中心の剛体回転と外側の自由渦を組み合わせる。','循環強度','渦核半径'],
 ['ランブ・オーゼーン渦','粘性で広がる渦核の速度分布を文字で描く。','循環強度','粘性相当量'],
 ['渦対の移動','互いに逆向きに回転する二つの渦の移動を描く。','渦間距離','循環強度'],
 ['円柱まわりのポテンシャル流','非粘性・非圧縮流の円柱まわりの流線を描く。','一様流速','円柱半径'],
 ['湧き出しと吸い込み','源から広がり、吸い込みへ集まる文字粒子の経路。','源の強度','源と吸い込みの間隔'],
 ['二重湧き出しの流れ','双極子型の速度場を文字の流線で表す。','双極子の強さ','方位角'],
 ['カルマン渦列風','障害物の後方で交互に並ぶ渦の列を描く。','渦の間隔','渦の振幅'],
 ['ケルビン・ヘルムホルツ不安定風','速度差のある境界が波打ち、巻き上がる界面を描く。','速度差','波数'],
 ['レイリー・テイラー不安定風','密度の異なる層の境界が指状に変形する。','密度差相当量','波数'],
 ['レイリー・ベナール対流セル','上下の温度差による循環を理想化した文字の対流セル。','循環速度','セル数'],
 ['マランゴニ流風','表面張力の差により表面から内部へ循環する様子を描く。','表面の勾配','浸透深さ'],
 ['毛管波の分散','表面張力と重力を含む分散関係で波形が変化する。','波数','表面張力相当量'],
 ['跳水の境界風','浅く速い流れが深く遅い流れへ変わる断面を描く。','流入フルード数','跳水位置'],
 ['ダム崩壊波風','水深差から広がる波の概念的な断面を描く。','初期水深','経過速度'],
 ['孤立波','sech二乗形の単独の波が文字を運ぶ。','波高','波幅'],
 ['重力密度流風','密度の大きい流体が底面に沿って進む頭部と層を描く。','密度差相当量','前線速度'],
 ['移流拡散','文字起点の粒子群が一様速度で運ばれながら拡散する。','移流速度','拡散係数'],
 ['異方性拡散','方向ごとに異なる拡散係数で文字粒子群が伸びる。','横拡散係数','縦拡散係数'],
 ['テイラー分散風','管内速度分布と横拡散による溶質の長手方向の広がり。','中心流速','横拡散係数'],
 ['流線と流跡線','時間変化する速度場で瞬間の流線と粒子の経路を比較する。','速度変動','時間変化率'],
 ['ストークス沈降風','粒子半径に応じた沈降速度と横流れの概念モデル。','粒子サイズ','粘性相当量'],
 ['慣性粒子の追従','流れに対する粒子の速度応答時間の違いを描く。','応答時間','回転流速'],
 ['ダルシー流風','透水性の異なる領域を移動する粒子で圧力流を表す。','圧力勾配','透水性の差'],
 ['粘性フィンガリング風','流体界面が細い指状に伸びる不安定な形を描く。','粘性比相当量','指の数'],
 ['ビンガムプラグ流','降伏応力による中央の平坦な速度部分を文字の流れで表す。','降伏応力比','圧力勾配']
];
const range=n=>Array.from({length:n},(_,i)=>i);
const TA=Math.PI*2, S=x=>Math.sin(x), C=x=>Math.cos(x);
const X=x=>W*(.5+x*.41),Y=y=>H*(.5+y*.37);
const col=(k)=>k===0?ink():k===1?'#78bacc':'#e3ad68';
const unit=(i)=>glyphs[((i%Math.max(1,glyphs.length))+Math.max(1,glyphs.length))%Math.max(1,glyphs.length)]?.ch||'・';
const wrap=x=>((x+1)%2+2)%2-1;
const ar=(i)=>Math.max(1e-8,rand(i));
const norm=i=>Math.sqrt(-2*Math.log(ar(i*2+1)))*C(TA*ar(i*2+2));
function g(i,x,y,s=.25,k=0,o=.85,angle=0){glyph(unit(i),X(x),Y(y),s,angle,o,col(k))}
function seg(x,y,u,v,k=0,o=.5,w=1){ctx.save();ctx.strokeStyle=col(k);ctx.globalAlpha=o;ctx.lineWidth=w;line(X(x),Y(y),X(u),Y(v));ctx.restore()}
function circle(x,y,r,k=0,o=.65){ctx.save();ctx.strokeStyle=col(k);ctx.globalAlpha=o;ctx.beginPath();ctx.ellipse(X(x),Y(y),W*.41*r,H*.37*r,0,0,TA);ctx.stroke();ctx.restore()}
function path(points,k=0,o=.6,w=1){for(let i=1;i<points.length;i++)seg(...points[i-1],...points[i],k,o,w)}
function trace(fn,x,y,time=0,n=100,dt=.035,variable=false){let p=[[x,y]];for(let i=0;i<n;i++){let q=fn(x,y,time),v=fn(x+q[0]*dt/2,y+q[1]*dt/2,time+(variable?dt/2:0));x+=v[0]*dt;y+=v[1]*dt;if(variable)time+=dt;if(!Number.isFinite(x+y)||Math.abs(x)>1.05||Math.abs(y)>1.05)break;p.push([x,y])}return p}
function flow(fn,seeds,shift=0,steps=105){seeds.forEach(([x,y],i)=>{let p=trace(fn,x,y,t,steps,.035);if(p.length>1){path(p,0,.23);let j=Math.floor(((shift+i*.213)%1+1)%1*(p.length-1));g(i,...p[j],.28,i%4===0?1:0,.92)}})}
function channel(h,velocity){seg(-1,-h,1,-h,0,.73,2);seg(-1,h,1,h,0,.73,2);for(let i=0;i<13;i++){let y=-h+2*h*(i+.5)/13,v=velocity(y/h);seg(-.95,y,.9,y,0,.08);for(let j=0;j<8;j++){let x=wrap(-1+j*.25+.08*rand(i*29+j)+t*v*.28);g(i+j,x,y,.21,i%4===0?1:0,.4+.55*Math.min(1,Math.abs(v)),v<0?Math.PI:0)}seg(-.8,y,-.8+v*.16,y,2,.7,1.3)}}
function vortex(x,y,cx,cy,gamma,core,kind){let dx=x-cx,dy=y-cy,r2=dx*dx+dy*dy,c2=core*core,fac=kind===0?gamma/Math.max(c2,r2):gamma*(1-Math.exp(-r2/c2))/Math.max(1e-8,r2);return [-dy*fac,dx*fac]}
function outline(fn,k=0,o=.8){let p=range(130).map(i=>{let x=-1+2*i/129;return [x,fn(x)]});path(p,k,o,1.5);return p}
function field(fn,k=0){ctx.save();for(let i=0;i<pts.length;i++){let p=pts[i],x=(p.x-W/2)/(W*.41),y=(p.y-H/2)/(H*.37),v=fn(x,y,i);if(!Number.isFinite(v)||v<=0)continue;ctx.globalAlpha=.09+.91*clamp(v);ctx.fillStyle=col(k);ctx.fillRect(p.x,p.y,step*.88,step*.88)}ctx.restore()}
registerTechniques(specs.map((v,i)=>[780+i,'文字の'+v[0],'流体・輸送',v[1],v[2],v[3],'正規化した流体力学の解析的速度場、粒子追跡、または模式的な界面表現。定量的なCFD計算ではない。']),function draw(a,b,CX,CY){
switch(mode){
case 780:{let h=.22+b*.71;channel(h,y=>(.08+a*2.2)*(y+1)/2)}break;
case 781:{let h=.22+b*.71;channel(h,y=>(.1+a*2.4)*(1-y*y))}break;
case 782:{channel(.83,y=>(2*a-1)*(y+1)+(.12+b*1.5)*(1-y*y))}break;
case 783:{let r=.2+b*.64,v=.1+a*2.3,n=9;for(let i=0;i<14;i++){let y=(i-6.5)/7*r;for(let j=0;j<16;j++){let z=(j-7.5)/8*r,rr=(y*y+z*z)/r/r;if(rr>1)continue;let x=-.55+z*.55+v*(1-rr)*.56;g(i+j,x,y*.8+z*.28,.21+v*(1-rr)*.06,rr<.25?2:0,.45+(.45*(1-rr)));seg(-.55+z*.55,y*.8+z*.28,x,y*.8+z*.28,1,.18)}}circle(-.55,0,r*.65,1,.4)}break;
case 784:{let rate=.15+a*1.5,n=5+Math.floor(b*15),fn=(x,y)=>[rate*x,-rate*y];flow(fn,range(n).flatMap(i=>[[-.95+i*1.9/n,-.98],[-.95+i*1.9/n,.98]]),t*.18,145)}break;
case 785:case 786:{let strength=.08+a*.35,core=.12+b*.58,kind=mode===785?0:1,fn=(x,y)=>vortex(x,y,0,0,strength,core,kind);let seeds=range(15).map(i=>[(.13+i*.058),0]);flow(fn,seeds,t*.23,190);circle(0,0,core,1,.64);for(let i=0;i<9;i++){let r=.12+i*.095,u=t*strength/Math.max(core*core,r*r)+i*.55;g(i,r*C(u),r*S(u),.3,2,.9,u)}}break;
case 787:{let d=.13+a*.49,gamma=.08+b*.28,off=.28*S(t*.45),fn=(x,y)=>{let v=vortex(x,y,off,-d,gamma,.15,1),w=vortex(x,y,off,d,-gamma,.15,1);return [v[0]+w[0],v[1]+w[1]]};flow(fn,range(24).map(i=>[.82*C(i/24*TA),.82*S(i/24*TA)]),t*.2,180);circle(off,-d,.09,1);circle(off,d,.09,2);g(0,off,-d,.45,1);g(1,off,d,.45,2)}break;
case 788:{let r=.15+b*.43,u=.25+a*1.7,fn=(x,y)=>{let r2=x*x+y*y;if(r2<r*r)return [0,0];let q=r*r/(r2*r2);return [u*(1-q*(x*x-y*y)),-2*u*q*x*y]};flow(fn,range(25).map(i=>[-1,-.96+i*.08]),t*.23,160);circle(0,0,r,2,.9)}break;
case 789:{let d=.16+b*.60,str=.12+a*.5,fn=(x,y)=>{let f=(cx,sign)=>{let dx=x-cx,dd=dx*dx+y*y+.025;return [sign*str*dx/dd,sign*str*y/dd]};let l=f(-d,1),r=f(d,-1);return [l[0]+r[0],l[1]+r[1]]};flow(fn,range(28).map(i=>[-d+.08*C(i/28*TA),.08*S(i/28*TA)]),t*.21,170);g(0,-d,0,.45,1);g(1,d,0,.45,2)}break;
case 790:{let ang=b*TA,k=.12+a*.48,fn=(x,y)=>{let r2=x*x+y*y+.035,dot=x*C(ang)+y*S(ang);return [k*(2*x*dot/(r2*r2)-C(ang)/r2),k*(2*y*dot/(r2*r2)-S(ang)/r2)]};flow(fn,range(30).map(i=>[.88*C(i/30*TA),.88*S(i/30*TA)]),t*.23,180);seg(-.16*C(ang),-.16*S(ang),.16*C(ang),.16*S(ang),2,.8,2)}break;
case 791:{let gap=.13+a*.31,amp=.07+b*.34;circle(-.73,0,.14,2,.8);for(let i=0;i<11;i++){let x=wrap(-.58+i*gap+t*.18);if(x<-.56)continue;let y=(i%2?1:-1)*amp;for(let j=0;j<24;j++){let u=j/24*TA+t*(i%2?1:-1),r=.025+j/24*gap*.35;g(i+j,x+r*C(u),y+r*S(u),.18,i%2?1:2,.8)}}for(let i=0;i<10;i++)seg(-1,-.9+i*.2,-.73,-.9+i*.2,0,.18)}break;
case 792:{let k=2+Math.floor(b*8),amp=.05+a*.31;let p=outline(x=>amp*S(k*x*Math.PI-t),1);for(let j=0;j<k*2;j++){let cx=-1+(j+.5)/k;for(let i=0;i<18;i++){let u=i/18*TA,rr=amp*(.2+.7*i/18);g(i+j,cx+rr*C(u)*.65,amp*S(k*cx*Math.PI-t)+rr*S(u),.19,j%2?1:2,.74)}}p.filter((_,i)=>i%5===0).forEach(([x,y],i)=>g(i,x,y,.22))}break;
case 793:{let k=2+Math.round(b*6),amp=.08+a*.52,phase=.4+.6*(.5+.5*S(t*.75)),f=x=>amp*phase*(S(k*Math.PI*x)+.35*S(3*k*Math.PI*x))/1.1;outline(f,2);for(let i=0;i<140;i++){let x=rand(i*7)*2-1,y=rand(i*7+5)*2-1;g(i,x,y,.17,y<f(x)?1:2,.64)}}break;
case 794:{let count=2+Math.floor(b*6),speed=.2+a*1.8,k=count*Math.PI/2,fn=(x,y)=>[speed*Math.PI/2*S(k*(x+1))*C(Math.PI*(y+1)/2),-speed*k*C(k*(x+1))*S(Math.PI*(y+1)/2)];flow(fn,range(count*6).map(i=>[-1+(i+.5)*2/(count*6),i%2?-.73:.73]),t*.2,135);seg(-1,-1,1,-1,1,.8,2);seg(-1,1,1,1,2,.8,2)}break;
case 795:{let strength=.1+a*1.3,depth=.18+b*.76,fn=(x,y)=>{let z=Math.max(0,(y+1)/depth),f=z*Math.exp(-z);return [strength*C(Math.PI*x/2)*(1-z)*Math.exp(-z),strength*Math.PI*depth/2*S(Math.PI*x/2)*f]};flow(fn,range(28).map(i=>[-.95+i*.07,-.96+(i%4)*depth*.18]),t*.21,160);seg(-1,-1,1,-1,2,.8,2)}break;
case 796:{let k=3+a*24,sigma=.05+b*1.6,omega=Math.sqrt(k+sigma*k*k*k*.015);let f=x=>.22*S(x*k-omega*t*.7)+.07*S(1.7*x*k-Math.sqrt(1.7*k+sigma*(1.7*k)**3*.015)*t*.7);outline(f,1);for(let i=0;i<80;i++){let x=-1+2*i/79;g(i,x,f(x),.19,0,.86)}field((x,y)=>.5+.5*C(k*x-omega*t*.7+y*6))}break;
case 797:{let fr=1.1+a*3.0,ratio=(Math.sqrt(1+8*fr*fr)-1)/2,loc=-.65+b*1.3,h1=.20,h2=Math.min(.99,h1*ratio);let f=x=>.85-(h1+(h2-h1)/(1+Math.exp(-(x-loc)*32)));outline(f,1);seg(-1,.85,1,.85,0,.8);for(let i=0;i<100;i++){let x=wrap(i*.11+t*.09*fr),h=.85-f(x),y=.85-rand(i*71)*h;g(i,x,y,.19,x<loc?1:2,.9)}}break;
case 798:{let initial=.2+a*.71,front=-.68+1.45*((t*(.12+b*.3)+.25)%1),f=x=>.85-initial*clamp((front-x)*1.6);outline(f,1);seg(-1,.85,1,.85,0,.65);for(let i=0;i<100;i++){let x=-1+rand(i*31)*2,y=.85-rand(i*31+1)*initial;if(y>f(x))g(i,x,y,.2,1,.83)}}break;
case 799:{let amp=.13+a*.63,width=.08+b*.48,center=.72*S(t*.75),f=x=>.48-amp/(Math.cosh((x-center)/width)**2);outline(f,1);for(let i=0;i<60;i++){let x=-1+2*i/59,y=f(x);g(i,x,y,.24,0,.88)}field((x,y)=>Math.exp(-8*Math.abs(y-f(x))),2)}break;
case 800:{let height=.13+a*.54,front=-.7+1.48*((.2+t*(.12+b*.32))%1),f=x=>.86-height*(x<front?(.72+.28*Math.exp(-((x-front+.18)**2)/.04)):Math.exp(-(x-front)*20));outline(f,2);for(let i=0;i<110;i++){let x=rand(i*61)*2-1,y=.86-height*rand(i*61+1);if(y>=f(x))g(i,x,y,.19,2,.85)}seg(-1,.86,1,.86,0,.8)}break;
case 801:case 802:{let clock=.35+1.3*(.5+.5*S(t*.7)),n=Math.min(1000,pts.length);for(let i=0;i<n;i++){let p=pts[Math.floor(i*pts.length/n)],x=(p.x-W/2)/(W*.41),y=(p.y-H/2)/(H*.37),dx=mode===801?(.02+a*.47)*clock:0,sx=mode===801?(.02+b*.16):(.015+a*.21),sy=.015+b*.21;let u=x+dx+norm(i+81)*sx*Math.sqrt(clock),v=y+norm(i+2991)*sy*Math.sqrt(clock);g(i,u,v,.10,i%5===0?1:0,.48)}}break;
case 803:{let speed=.2+a*1.3,diff=.018+b*.23,time=.4+1.4*(.5+.5*S(t*.6));seg(-1,-.85,1,-.85,0,.6,2);seg(-1,.85,1,.85,0,.6,2);for(let i=0;i<300;i++){let y=(rand(i*3)*2-1)*.84,x=-.7;for(let k=0;k<14;k++){y+=norm(i*17+k)*diff*Math.sqrt(time/14);if(y>.83)y=1.66-y;if(y<-.83)y=-1.66-y;y=clamp(y,-.83,.83);x+=speed*(1-y*y/.85**2)*time/14*.7}g(i,x,y,.16,i%4===0?1:0,.68)}}break;
case 804:{let rate=.25+b*2,amp=.1+a*.85,fn=(x,y,tt)=>[.7+.18*C(y*2),amp*S(3*x-tt*rate)];for(let i=0;i<12;i++){let y=-.85+i*.145;let s=trace(fn,-.98,y,t,72,.04,false),p=trace(fn,-.98,y,t-2.8,72,.04,true);path(s,1,.68);path(p,2,.65);g(i,...p.at(-1),.24,2)}}break;
case 805:{let radius=.1+a*.9,vis=.15+b*1.4;for(let i=0;i<110;i++){let size=.14+radius*(.09+rand(i*21)*.22),speed=size*size/vis*2,x=wrap(rand(i*21+1)*2-1+t*.1),y=wrap(rand(i*21+2)*2-1+t*speed);g(i,x,y,size,i%4===0?1:0,.9);seg(x,y-speed*.13,x,y,1,.24)}}break;
case 806:{let tau=.03+a*.75,omega=.35+b*2.1;for(let i=0;i<46;i++){let u=i/46*TA,rad=.1+.68*rand(i*13),x=rad*C(u),y=rad*S(u),vx=0,vy=0,p=[[x,y]];for(let j=0;j<78;j++){let dt=.022,coef=1-Math.exp(-dt/tau);vx+=(-omega*y-vx)*coef;vy+=(omega*x-vy)*coef;x+=vx*dt;y+=vy*dt;if(Math.abs(x)>1.05||Math.abs(y)>1.05)break;p.push([x,y])}path(p,0,.16);g(i,...p[Math.floor((t*.2+i*.31)%1*(p.length-1))],.23,i%3===0?1:0)}}break;
case 807:{let pressure=.15+a*1.6,contrast=.12+b*.83,perm=(x,y)=>.2+.8*(1-contrast*(.5+.5*S(7*x+2*y)*C(6*y)));let fn=(x,y)=>[pressure*perm(x,y),pressure*.18*contrast*C(6*y)*S(7*x)];for(let i=0;i<12;i++)for(let j=0;j<8;j++){let x=-.93+i*.17,y=-.91+j*.26;g(i+j,x,y,.14,2,.14+.38*(1-perm(x,y)))}flow(fn,range(22).map(i=>[-.98,-.95+i*.09]),t*.23,160)}break;
case 808:{let k=3+Math.floor(b*13),amp=.12+a*.56,phase=.65+.35*S(t*.7),f=y=>-.2+amp*phase*(Math.pow(.5+.5*C(k*y*Math.PI),3)-.34);let p=range(160).map(i=>{let y=-1+2*i/159;return [f(y),y]});path(p,2,.9,2);for(let i=0;i<240;i++){let x=rand(i*37)*2-1,y=rand(i*37+1)*2-1;g(i,x,y,.16,x<f(y)?1:2,.7)}}break;
case 809:{let yieldRatio=.05+a*.88,force=.25+b*2.1;channel(.83,y=>{let q=Math.max(0,Math.abs(y)-yieldRatio);return force*((1-yieldRatio)**2-q*q)})}break;
}
});
})();
