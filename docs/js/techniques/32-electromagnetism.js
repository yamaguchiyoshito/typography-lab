// Normalized electromagnetic fields and circuit response — stable IDs 810–839.
(()=>{
const specs=[
 ['点電荷の電場','点電荷の周囲に半径方向の電場を配置する。','電荷量','流線数'],
 ['電気双極子','正負の点電荷を結ぶ電場線を描く。','電荷間隔','電荷量'],
 ['電気四重極','交互に符号が異なる四点電荷の電場を描く。','電荷間隔','電荷量'],
 ['平行板コンデンサ','二枚の電極間の一様電場を文字列で表現する。','電圧相当量','極板間隔'],
 ['同軸コンデンサ','同心円電極間の半径方向の電場を描く。','内側電極半径','電位差'],
 ['等電位線','点電荷対の電位の等値線を字形点群に刻む。','電荷間隔','電位刻み幅'],
 ['ガウス面と電束','閉曲面を貫く電気力線の密度を示す。','面の半径','内部電荷量'],
 ['誘電体分極','外部電場で正負の文字対が局所的にずれる。','電場強度','分極率'],
 ['導体面の鏡像電荷','接地平面近くの点電荷を鏡像法で描く。','導体からの距離','電荷量'],
 ['ファラデー遮蔽風','導体殻外の電場線と内部の遮蔽領域を対比する。','外部電場','殻のサイズ'],
 ['電場中の荷電粒子','一定電場による加速度を持つ軌道を描く。','電場強度','初速度'],
 ['磁場中の円運動','一様磁場に垂直な円運動を描く。','磁場強度','粒子速度'],
 ['直交電磁場のドリフト','電場と磁場が直交する場合のサイクロイド状軌道。','電場強度','磁場強度'],
 ['荷電粒子のらせん運動','磁場方向の等速運動と垂直面の円運動を合成する。','磁場強度','軸方向速度'],
 ['サイクロトロン風','半円弧ごとにエネルギーが増える軌道の概念図。','加速量','磁場強度'],
 ['直線電流の磁場','直線電流を中心とした同心円状の磁場を示す。','電流','観測範囲'],
 ['平行電流の磁場','二本の導線の磁場を重ね合わせる。','導線間隔','電流比'],
 ['ソレノイド断面風','巻線に囲まれた領域で磁束が揃う様子を描く。','巻数','磁束密度'],
 ['トロイダルコイル風','環状コア内を循環する磁束と巻線を描く。','巻数','コアの太さ'],
 ['ヘルムホルツコイル','同軸の二つの円形電流が軸上につくる磁場を描く。','コイル間隔','電流'],
 ['ファラデー電磁誘導','時間変化する磁束と誘導起電力の位相差を描く。','磁束振幅','変化周波数'],
 ['渦電流風','変化する磁束に応じて導体板内に循環する電流を描く。','磁束変化率','導電率相当量'],
 ['ホール効果風','磁場による移動電荷の横方向の偏りを示す。','磁場強度','電流'],
 ['電磁平面波','直交する電場と磁場の周期波を重ねて投影する。','波長','振幅'],
 ['電磁定在波','逆向きの波の重ね合わせで節と腹を描く。','波数','振幅'],
 ['伝送線路の反射','負荷で反射する波と入射波を重ねる。','反射係数','波長'],
 ['表皮効果風','交流周波数に応じて導体表面付近に電流が集中する。','周波数','導体厚さ'],
 ['RC充放電','指数的な電圧の充放電を文字列で描く。','時定数','切替周期'],
 ['RL過渡応答','インダクタの電流が時定数に従い変化する。','時定数','印加電圧'],
 ['RLC減衰振動','直列RLCの不足減衰応答を減衰する文字波で表示する。','減衰率','固有角周波数']
];
const range=n=>Array.from({length:n},(_,i)=>i),T=Math.PI*2;
const X=x=>W*(.5+.41*x),Y=y=>H*(.5+.37*y);
const C=i=>i===1?'#73c6dd':i===2?'#f0aa65':ink();
const label=i=>glyphs[((i%Math.max(1,glyphs.length))+Math.max(1,glyphs.length))%Math.max(1,glyphs.length)]?.ch||'・';
function g(i,x,y,s=.25,k=0,a=.9){glyph(label(i),X(x),Y(y),s,0,a,C(k))}
function seg(x,y,u,v,k=0,a=.5,w=1){ctx.save();ctx.strokeStyle=C(k);ctx.globalAlpha=a;ctx.lineWidth=w;line(X(x),Y(y),X(u),Y(v));ctx.restore()}
function ring(x,y,r,k=0,a=.65){ctx.save();ctx.strokeStyle=C(k);ctx.globalAlpha=a;ctx.beginPath();ctx.ellipse(X(x),Y(y),W*.41*r,H*.37*r,0,0,T);ctx.stroke();ctx.restore()}
function path(points,k=0,a=.5,w=1){for(let i=1;i<points.length;i++)seg(...points[i-1],...points[i],k,a,w)}
function graph(fn,k=0,a=.9){let p=range(150).map(i=>{let x=-1+2*i/149;return [x,fn(x)]});path(p,k,a,1.6);for(let i=0;i<p.length;i+=6)g(i,...p[i],.21,k,.9)}
function field(charges){return (x,y)=>{let u=0,v=0;for(let [cx,cy,q] of charges){let dx=x-cx,dy=y-cy,r2=dx*dx+dy*dy+.0075,r=Math.pow(r2,1.5);u+=q*dx/r;v+=q*dy/r}return [u,v]}}
function stream(fn,seeds,k=0,steps=100,step=.025,phase=t){for(let i=0;i<seeds.length;i++){let [x,y]=seeds[i],p=[[x,y]];for(let j=0;j<steps;j++){let [u,v]=fn(x,y),m=Math.hypot(u,v);if(m<1e-5)break;let d=step*Math.min(1,m*.8);x+=u/m*d;y+=v/m*d;if(!Number.isFinite(x+y)||Math.abs(x)>1.03||Math.abs(y)>1.03)break;p.push([x,y])}path(p,k,.35);g(i,...p[Math.floor(((phase*.19+i*.21)%1)*(p.length-1))],.24,k,.95)}}
function charge(x,y,q,i=0){ring(x,y,.055,q>0?2:1,.9);g(i,x,y,.38,q>0?2:1)}
function around(x,y,n,r=.07){return range(n).map(i=>[x+r*Math.cos(T*i/n),y+r*Math.sin(T*i/n)])}
function vectorGrid(fn,n=14){for(let i=0;i<n;i++)for(let j=0;j<9;j++){let x=-.94+1.88*i/(n-1),y=-.92+j*.23,[u,v]=fn(x,y),m=Math.hypot(u,v),d=.09*(1-Math.exp(-m));if(m>1e-7){seg(x,y,x+u/m*d,y+v/m*d,1,.45,1.3);g(i+j,x,y,.15,0,.35+.6*Math.min(1,m))}}}
function axis(){seg(-1,0,1,0,0,.25);seg(-1,-1,-1,1,0,.25)}
function band(fn,k=0){ctx.save();for(let i=0;i<pts.length;i++){let p=pts[i],x=(p.x-W/2)/(W*.41),y=(p.y-H/2)/(H*.37),v=clamp(fn(x,y,i));ctx.globalAlpha=.08+.92*v;ctx.fillStyle=C(k);ctx.fillRect(p.x,p.y,step*.87,step*.87)}ctx.restore()}
registerTechniques(specs.map((v,i)=>[810+i,'文字の'+v[0],'電磁気・回路',v[1],v[2],v[3],'正規化された解析式や概念的な電磁場・回路応答を用いる視覚実験。実機設計・測定用のシミュレーションではない。']),function(a,b,CX,CY){
switch(mode){
case 810:{let q=.1+a*1.7,n=8+Math.floor(b*32);stream(field([[0,0,q]]),around(0,0,n),1,110,.025);charge(0,0,q)}break;
case 811:case 812:{let d=.13+a*.48,q=.15+b*1.3,charges=mode===811?[[-d,0,q],[d,0,-q]]:[[-d,-d,q],[d,-d,-q],[-d,d,-q],[d,d,q]],fn=field(charges);stream(fn,charges.filter(p=>p[2]>0).flatMap(([x,y])=>around(x,y,18)),0,150,.023);charges.forEach(([x,y,q],i)=>charge(x,y,q,i))}break;
case 813:{let d=.16+b*.68,speed=.15+a*2;seg(-.87,-d,.87,-d,2,.9,3);seg(-.87,d,.87,d,1,.9,3);for(let j=0;j<19;j++){let x=-.82+j*.09;seg(x,-d,x,d,1,.25);for(let i=0;i<5;i++)g(i+j,x,-d+2*d*((i/5+t*speed*.15)%1),.23,0,.7+.26*a)}}break;
case 814:{let r=.12+a*.4,q=.2+b*1.6;ring(0,0,r,2);ring(0,0,.88,1);for(let j=0;j<24;j++){let u=j*T/24;seg(r*Math.cos(u),r*Math.sin(u),.88*Math.cos(u),.88*Math.sin(u),0,.25+.25*b);for(let i=0;i<4;i++){let d=Math.sqrt(r*r+(.88*.88-r*r)*((i/4+t*q*.13)%1));g(i+j,d*Math.cos(u),d*Math.sin(u),.22,i%2?1:0)}}}break;
case 815:{let d=.12+a*.7,k=3+b*25;band((x,y)=>.5+.5*Math.cos(k*(1/Math.sqrt((x-d)**2+y*y+.02)-1/Math.sqrt((x+d)**2+y*y+.02))),1);charge(-d,0,1);charge(d,0,-1)}break;
case 816:{let r=.22+a*.66,q=.12+b*1.5;ring(0,0,r,2,.85);stream(field([[0,0,q]]),around(0,0,12+Math.floor(b*24)),1,110,.025);for(let i=0;i<14;i++){let u=i*T/14;g(i,r*Math.cos(u),r*Math.sin(u),.3,2)}charge(0,0,q)}break;
case 817:{let d=.012+a*b*.1;for(let i=0;i<15;i++)for(let j=0;j<9;j++){let x=-.92+i*.13,y=-.92+j*.23,offset=d*(.4+.6*rand(i*91+j));seg(x-offset,y,x+offset,y,0,.5);g(i+j,x-offset,y,.18,1);g(i+j+1,x+offset,y,.18,2)}seg(-.9,-1,.9,-1,2,.3+a*.6,2)}break;
case 818:{let d=.13+a*.66,q=.15+b*1.6,fn=field([[-d,0,q],[d,0,-q]]);seg(0,-1,0,1,1,.9,3);stream((x,y)=>x>=0?[0,0]:fn(x,y),around(-d,0,24),0,150,.025);charge(-d,0,q)}break;
case 819:{let r=.17+b*.6,u=.24+a*1.6,fn=(x,y)=>{let r2=x*x+y*y;if(r2<=r*r)return [0,0];let f=r*r/r2/r2;return [u*(1-f*(x*x-y*y)),-2*u*f*x*y]};ring(0,0,r,2,.9);stream(fn,range(24).map(i=>[-.99,-.96+i*.083]),1,130,.025);for(let i=0;i<12;i++)g(i,r*.74*Math.cos(i*T/12),r*.74*Math.sin(i*T/12),.18,0,.2)}break;
case 820:{let E=.1+a*1.7,v=.2+b*1.2;for(let j=0;j<7;j++){let p=range(90).map(i=>{let u=i/89;return [-.92+1.8*u*v,.62-j*.18-E*u*u*.52]});path(p,1,.42);g(j,...p[Math.floor((.1+t*.22+j*.14)%1*89)],.31,2)}}break;
case 821:{let B=.25+a*2.8,v=.15+b*1.2,r=Math.min(.83,.12+v/B*.36);for(let j=0;j<5;j++){let rr=r*(.55+j*.1);ring(0,0,rr,1,.4);let u=t*B+j*T/5;g(j,rr*Math.cos(u),rr*Math.sin(u),.36,2)}}break;
case 822:{let E=.12+a*1.3,B=.3+b*2.3;let p=range(180).map(i=>{let time=i/179*5;return [-.92+E/B*time*.52-E/(B*B)*Math.sin(B*time)*.31,.2-E/(B*B)*(1-Math.cos(B*time))*.42]});path(p,1,.8,2);for(let i=0;i<9;i++)g(i,...p[Math.floor((t*.2+i/9)%1*179)],.3,2)}break;
case 823:{let freq=.5+a*3.5,v=.3+b*1.6;let p=range(200).map(i=>{let u=i/199;return [-.95+1.65*u*v*.7+.13*Math.cos(u*freq*T),.55*Math.sin(u*freq*T)]});path(p,1,.65);seg(-1,0,1,0,0,.25);for(let i=0;i<14;i++)g(i,...p[Math.floor((t*.2+i/14)%1*199)],.27,i%3?0:2)}break;
case 824:{let gain=.08+a*.27,B=.4+b*1.8,prev=null;seg(0,-1,0,1,0,.24);for(let j=0;j<12;j++){let r=Math.min(.92,(.08+j*gain)/B),p=range(40).map(i=>{let u=i/39*Math.PI+j*Math.PI;return [r*Math.cos(u),r*Math.sin(u)]});if(prev)seg(...prev,...p[0],2,.25);path(p,1,.7);g(j,...p[Math.floor((t*.2+j*.1)%1*39)],.25,2);prev=p.at(-1)}}break;
case 825:{let q=.15+a*1.8,max=.3+b*.62;for(let j=1;j<=9;j++){let r=j*max/10;ring(0,0,r,1,.22+.55*Math.min(1,q/(r+.2)));for(let i=0;i<12;i++){let u=T*i/12+t*q/(r+.15)*.17;g(i+j,r*Math.cos(u),r*Math.sin(u),.22,1)}}charge(0,0,q)}break;
case 826:{let d=.16+a*.52,ratio=-1+2*b,fn=(x,y)=>{let dx=x+d,ex=x-d,r=dx*dx+y*y+.018,s=ex*ex+y*y+.018;return [-y/r-ratio*y/s,dx/r+ratio*ex/s]};stream(fn,range(28).flatMap(i=>[[-d+.12*Math.cos(i*T/28),.12*Math.sin(i*T/28)],[d+.12*Math.cos(i*T/28),.12*Math.sin(i*T/28)]]),1,110,.025);charge(-d,0,1);charge(d,0,ratio)}break;
case 827:{let n=6+Math.floor(a*22),density=.1+b*1.7,h=.37;for(let i=0;i<n;i++){let x=-.83+i*1.66/(n-1);seg(x,-h,x,h,2,.55);g(i,x,-h,.2,2);g(i,x,h,.2,2)}for(let i=0;i<9;i++){let y=-h+(i+.5)*2*h/9;seg(-.9,y,.9,y,1,.1+.58*b);for(let j=0;j<9;j++)g(i+j,-.9+1.8*((j/9+t*density*.12)%1),y,.23,1)}}break;
case 828:{let n=9+Math.floor(a*30),w=.1+b*.35;ring(0,0,.6-w/2,1);ring(0,0,.6+w/2,1);for(let i=0;i<n;i++){let u=i*T/n,r1=.6-w/2,r2=.6+w/2;seg(r1*Math.cos(u),r1*Math.sin(u),r2*Math.cos(u),r2*Math.sin(u),2,.75,1.6);g(i,r2*Math.cos(u),r2*Math.sin(u),.19,2)}for(let j=0;j<36;j++){let u=j*T/36+t*.8;g(j,.6*Math.cos(u),.6*Math.sin(u),.25,1)}}break;
case 829:{let d=.1+a*.68,q=.15+b*1.7,f=x=>q*.17*(1/Math.pow(.35+(x-d)**2,1.5)+1/Math.pow(.35+(x+d)**2,1.5));axis();graph(x=>.7-Math.min(1.5,f(x)),1);for(let x of [-d,d]){seg(x,-.9,x,.9,2,.55,2);for(let j=0;j<9;j++)g(j,x,-.8+j*.2,.19,2)}}break;
case 830:{let amp=.1+a*.75,freq=.5+b*3;axis();graph(x=>amp*Math.sin(x*T*freq-t*freq),1);graph(x=>-amp*Math.cos(x*T*freq-t*freq),2)}break;
case 831:{let rate=.13+a*1.7,cond=.1+b*1.4;for(let j=0;j<10;j++){let r=.07+j*.079;ring(0,0,r,1,.15+.5*b);for(let i=0;i<16;i++){let u=i*T/16+t*rate*cond/(r+.15);g(i+j,r*Math.cos(u),r*Math.sin(u),.19,1,.45+.5*b)}}band((x,y)=>.5+.5*Math.sin(Math.hypot(x,y)*14-t*rate),2)}break;
case 832:{let B=.1+a*1.5,v=.1+b*1.6;seg(-1,-.64,1,-.64,2,.8,2);seg(-1,.64,1,.64,1,.8,2);for(let i=0;i<10;i++)for(let j=0;j<12;j++){let x=-1+2*((j/12+t*v*.16)%1),y=-.5+i*.11+Math.min(.48,B*v*.24)*(x+1)/2;g(i+j,x,clamp(y,-.6,.6),.22,i%3?0:2)}}break;
case 833:{let k=2+a*17,amp=.08+b*.59;axis();graph(x=>amp*Math.sin(x*k-t*2),1);graph(x=>amp*.55*Math.sin(x*k-t*2+.3)*.8,2);for(let i=0;i<22;i++){let x=-1+2*i/21,h=amp*Math.sin(x*k-t*2);seg(x,0,x,h,1,.18);seg(x,0,x+.12*h,h*.45,2,.35)}}break;
case 834:{let n=1+Math.floor(a*8),amp=.1+b*.73;axis();graph(x=>amp*Math.sin(n*Math.PI*(x+1)/2)*Math.cos(t*1.5),1);for(let i=0;i<=n;i++)g(i,-1+i*2/n,0,.27,2)}break;
case 835:{let gamma=2*a-1,k=3+b*18;axis();graph(x=>.28*Math.sin(k*x-t*2),1,.5);graph(x=>gamma*.28*Math.sin(k*x+t*2),2,.65);graph(x=>.28*(Math.sin(k*x-t*2)+gamma*Math.sin(k*x+t*2)),0,.95)}break;
case 836:{let f=.5+a*32,h=.15+b*.8,d=.25/Math.sqrt(f);for(let i=0;i<18;i++)for(let j=0;j<14;j++){let x=-.9+i*.105,y=-h+2*h*j/13,v=Math.exp(-(h-Math.abs(y))/d);g(i+j,x,y,.2,0,.12+.88*v)}seg(-1,-h,1,-h,1,.8);seg(-1,h,1,h,1,.8)}break;
case 837:{let tau=.06+a*.7,period=.25+b*.8;axis();let f=x=>{let u=(x+1)/2,phase=u%period,half=period/2,decay=Math.exp(-half/tau),hi=1/(1+decay),lo=1-hi;return .9*(phase<half?1-(1-lo)*Math.exp(-phase/tau):hi*Math.exp(-(phase-half)/tau))-.45};graph(f,1);g(0,-1+2*((t*.2)%1),f(-1+2*((t*.2)%1)),.36,2)}break;
case 838:{let tau=.05+a*.76,V=.25+b*.65;axis();graph(x=>-.72+V*(1-Math.exp(-(x+1)/tau))*1.65,1);graph(x=>-.72+V*.8*Math.exp(-(x+1)/tau)*1.65,2)}break;
case 839:{let damp=.12+a*3.4,w=3+b*22;axis();graph(x=>.82*Math.exp(-damp*(x+1))*Math.cos(w*(x+1)),1);graph(x=>.82*Math.exp(-damp*(x+1)),2,.28);graph(x=>-.82*Math.exp(-damp*(x+1)),2,.28)}break;
}
});
})();
