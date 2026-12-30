// Nonlinear dynamics and chaos: normalized illustrations, stable IDs 840–869.
(()=>{
const specs=[
 ['ロジスティック分岐図','制御係数を掃引し、反復後の状態を縦方向に描く。','係数範囲','反復標本数'],
 ['ロジスティック・蛛の巣図','対角線と非線形関数を交互にたどる反復過程。','制御係数','初期値'],
 ['テント写像の反復','区分線形のテント写像で軌道を反復する。','傾き','初期値'],
 ['正弦写像の分岐','正弦写像の係数掃引による周期の変化を描く。','係数範囲','反復標本数'],
 ['エノンアトラクタ','二次非線形の二次元離散写像を軌道として描く。','非線形係数','標本点数'],
 ['ロジ写像','絶対値を含む区分線形写像の軌道。','折れ線係数','標本点数'],
 ['池田アトラクタ','位相回転が点の距離に依存する光学共振器型写像。','帰還係数','標本点数'],
 ['クリフォードアトラクタ','正弦・余弦の非線形反復による点群。','係数','標本点数'],
 ['デ・ヨングアトラクタ','正弦と余弦を組み合わせる二次元写像。','係数','標本点数'],
 ['標準写像の位相空間','周期的なキックを受ける回転系の位相空間。','キック強度','初期軌道数'],
 ['ベーカー写像','伸長・折り畳みで文字点を混合する。','反復回数','字形残像'],
 ['円写像の位相軌道','周期的な結合を受ける位相の反復軌道。','回転数','非線形結合'],
 ['結合写像格子','近傍との結合を持つロジスティック写像の時空間模様。','結合係数','局所制御係数'],
 ['ローレンツアトラクタ','三変数のローレンツ系の軌道を投影する。','レイリー数相当量','視点角'],
 ['レスラーアトラクタ','らせん状の流れと折り返しを持つ連続力学系。','帰還係数','視点角'],
 ['トーマスアトラクタ','循環対称な三変数の正弦結合系を描く。','減衰係数','視点角'],
 ['チェンアトラクタ','三変数の連続力学系の軌道を投影する。','パラメータ c','視点角'],
 ['アイザワアトラクタ','非線形の三次元軌道を投影する。','結合係数','視点角'],
 ['ハルヴォルセンアトラクタ','循環対称な二次非線形系を投影する。','減衰係数','視点角'],
 ['チュア回路のアトラクタ','区分線形の非線形抵抗を持つ回路モデルの軌道。','回路係数','視点角'],
 ['ダフィング振動子','二重井戸ポテンシャルを持つ強制振動の位相軌道。','外力振幅','減衰'],
 ['ファン・デル・ポール振動子','非線形減衰が作る自己励起振動の位相平面。','非線形減衰','軌道時間'],
 ['フィッツヒュー・南雲モデル','興奮性を持つ二変数系の位相軌道。','外部入力','回復時間係数'],
 ['スチュアート・ランダウ振動子','振幅が飽和する複素振動子の軌道。','成長率','周波数'],
 ['蔵本モデルの同期','異なる固有周波数を持つ振動子の平均場結合。','結合強度','周波数のばらつき'],
 ['強制振り子の位相図','周期外力を受ける振り子の角度と角速度。','外力振幅','減衰'],
 ['二重振り子の軌跡','二つの関節を持つ振り子の運動を数値積分する。','初期角度','第二の棒の長さ'],
 ['鞍点・節点分岐','一次元の正規形における平衡点の生成・消滅を描く。','制御係数','観測時間'],
 ['ピッチフォーク分岐','対称性を持つ正規形の安定状態の分岐を描く。','制御係数','初期値の幅'],
 ['リャプノフ分岐スペクトル','ロジスティック写像の局所伸長率の時間平均を描く。','係数範囲','反復回数']
];
const R=n=>Array.from({length:n},(_,i)=>i),T=Math.PI*2;
const X=x=>W*(.5+x*.40),Y=y=>H*(.5+y*.37);
const color=k=>k===1?'#77bed1':k===2?'#e8ac68':ink();
function g(i,x,y,s=.22,k=0,o=.85){glyph(glyphs[i%Math.max(1,glyphs.length)]?.ch||'・',X(x),Y(y),s,0,o,color(k))}
function seg(x,y,u,v,k=0,o=.45,w=1){ctx.save();ctx.strokeStyle=color(k);ctx.globalAlpha=o;ctx.lineWidth=w;line(X(x),Y(y),X(u),Y(v));ctx.restore()}
function pixel(x,y,k=0,o=.6,r=1.5){ctx.save();ctx.globalAlpha=o;ctx.fillStyle=color(k);ctx.fillRect(X(x)-r/2,Y(y)-r/2,r,r);ctx.restore()}
function path(p,k=0,o=.5){ctx.save();ctx.globalAlpha=o;ctx.strokeStyle=color(k);ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<p.length;i++){let [x,y]=p[i];i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y))}ctx.stroke();ctx.restore()}
function axes(){seg(-1,0,1,0,0,.2);seg(0,-1,0,1,0,.2)}
function fract(x){return x-Math.floor(x)}
function integrate(fn,start,dt,n,burn=0){let out=[],p=start.slice();for(let i=0;i<n+burn;i++){let q=fn(p,i*dt),r=fn(p.map((v,j)=>v+dt*q[j]/2),(i+.5)*dt),s=fn(p.map((v,j)=>v+dt*r[j]/2),(i+.5)*dt),u=fn(p.map((v,j)=>v+dt*s[j]),(i+1)*dt);p=p.map((v,j)=>v+dt*(q[j]+2*r[j]+2*s[j]+u[j])/6);if(p.some(v=>!Number.isFinite(v)||Math.abs(v)>1e5))break;if(i>=burn)out.push(p)}return out}
function orbit(fn,start,n,burn=50){let p=start.slice(),out=[];for(let i=0;i<n+burn;i++){p=fn(...p);if(p.some(v=>!Number.isFinite(v)||Math.abs(v)>1e4))break;if(i>=burn)out.push(p)}return out}
function fitted(p,theta=0){if(!p.length)return [];let projected=p.map(([x,y,z=0])=>[x*Math.cos(theta)+z*Math.sin(theta),y*.92+(z*Math.cos(theta)-x*Math.sin(theta))*.38]);let lo=[Infinity,Infinity],hi=[-Infinity,-Infinity];for(let v of projected)for(let j=0;j<2;j++){lo[j]=Math.min(lo[j],v[j]);hi[j]=Math.max(hi[j],v[j])}let mid=lo.map((v,j)=>(v+hi[j])/2),span=Math.max(.4,hi[0]-lo[0],hi[1]-lo[1]);return projected.map(([x,y])=>[(x-mid[0])*1.86/span,(y-mid[1])*1.86/span])}
function points(p,connected=false,animated=false){if(!p.length)return;let q=connected?p:p; if(connected)path(q,1,.55);else for(let i=0;i<q.length;i++)pixel(...q[i],i%11===0?2:0,.48,1.8);let jump=Math.max(1,Math.floor(q.length/60));for(let i=0;i<q.length;i+=jump)g(i,...q[i],.17,i%3?0:2,.7);if(animated)g(2,...q[Math.floor(((t*.14)%1)*Math.max(0,q.length-1))],.43,2,1)}
function cobweb(fn,start,n){let p=R(120).map(i=>{let x=i/119;return [2*x-1,1-2*fn(x)]});path(p,1,.9);seg(-1,1,1,-1,0,.4);let x=start;for(let i=0;i<n;i++){let y=fn(x);seg(2*x-1,1-2*x,2*x-1,1-2*y,2,.65);seg(2*x-1,1-2*y,2*y-1,1-2*y,2,.65);if(i%2===0)g(i,2*x-1,1-2*y,.2,0);x=y}}
registerTechniques(specs.map((v,i)=>[840+i,'文字の'+v[0],'非線形力学・カオス',v[1],v[2],v[3],'正規化した反復写像・数値積分・正規形の視覚実験。精密な数値解析やカオス判定用ではない。']),function(a,b,CX,CY){
switch(mode){
case 840:case 843:{let log=mode===840,n=20+Math.floor(b*80),min=log?2.6+a*.85:.45+a*.37,max=log?4:1;for(let i=0;i<151;i++){let r=min+(max-min)*i/150,x=.357;for(let j=0;j<140+n;j++){x=log?r*x*(1-x):r*Math.sin(Math.PI*x);if(j>=140){pixel(-1+2*i/150,1-2*x,0,.38,1.4);if(j%23===0&&i%9===0)g(i+j,-1+2*i/150,1-2*x,.13,1,.73)}}}break}
case 841:{let r=2.8+a*1.2;cobweb(x=>r*x*(1-x),.06+b*.83,35)}break;
case 842:{let r=.95+a;cobweb(x=>r*Math.min(x,1-x),.07+b*.83,32)}break;
case 844:{let aa=1.05+a*.34,n=700+Math.floor(b*2400);points(fitted(orbit((x,y)=>[1-aa*x*x+y,.3*x],[.1,.1],n)))}break;
case 845:{let aa=1.1+a*.59,n=700+Math.floor(b*2400);points(fitted(orbit((x,y)=>[1-aa*Math.abs(x)+y,.45*x],[.03,.03],n)))}break;
case 846:{let u=.7+a*.23,n=700+Math.floor(b*2400);points(fitted(orbit((x,y)=>{let th=.4-6/(1+x*x+y*y);return [1+u*(x*Math.cos(th)-y*Math.sin(th)),u*(x*Math.sin(th)+y*Math.cos(th))]},[.1,0],n)))}break;
case 847:{let aa=-1.8+a*.8,n=800+Math.floor(b*2500);points(fitted(orbit((x,y)=>[Math.sin(aa*y)+1.6*Math.cos(aa*x),Math.sin(1.6*x)+.7*Math.cos(1.6*y)],[.1,.2],n)))}break;
case 848:{let aa=1.1+a*1.6,n=800+Math.floor(b*2500);points(fitted(orbit((x,y)=>[Math.sin(aa*y)-Math.cos(-2.3*x),Math.sin(2.1*x)-Math.cos(-2*y)],[.1,.2],n)))}break;
case 849:{let K=.12+a*5,n=8+Math.floor(b*24);for(let i=0;i<n;i++){let p=.1+i*T/n,q=i*.73%T;for(let j=0;j<117;j++){p=(p+K*Math.sin(q)+T*2)%T;q=(q+p)%T;pixel(q/Math.PI-1,p/Math.PI-1,i%3,.8,1.6);if(j%23===0)g(i+j,q/Math.PI-1,p/Math.PI-1,.15,i%3,.65)}}}break;
case 850:{let iterations=1+Math.floor(a*9);whole(CX,CY,1,0,.06+b*.5);for(let i=0;i<pts.length;i++){let p=pts[i],x=clamp(p.x/W),y=clamp(p.y/H);for(let j=0;j<iterations;j++){y=(y+Math.floor(2*x))/2;x=fract(2*x)}pixel(2*x-1,2*y-1,0,.9,step*.85)}}break;
case 851:{let omega=.03+a*.6,k=b*1.65,x=.27,p=[];for(let i=0;i<150;i++){let old=x;x=fract(x+omega-k/T*Math.sin(T*x));p.push([2*old-1,1-2*x]);if(i%3===0)g(i,...p.at(-1),.2,i%3)}path(p,1,.28);seg(-1,1,1,-1,0,.2)}break;
case 852:{let eps=a*.9,r=2.8+b*1.2,n=70,h=55,v=R(n).map(i=>rand(i+89));for(let j=0;j<h;j++){for(let i=0;i<n;i++){let x=2*i/(n-1)-1,y=2*j/(h-1)-1;ctx.save();ctx.globalAlpha=.1+.9*v[i];ctx.fillStyle=color(v[i]>.65?1:0);ctx.fillRect(X(x),Y(y),W*.8/n*.88,H*.74/h*.88);ctx.restore();if(i%7===0&&j%7===0)g(i+j,x,y,.14,2,.55)}let f=v.map(x=>r*x*(1-x));v=f.map((x,i)=>(1-eps)*x+eps*(f[(i+n-1)%n]+f[(i+1)%n])/2)}}break;
case 853:case 854:case 855:case 856:case 857:case 858:case 859:{let fn,dt=.009,start=[.2,.1,.1],n=2900,burn=600;if(mode===853){let rho=24+a*16;fn=([x,y,z])=>[10*(y-x),x*(rho-z)-y,x*y-8/3*z]}
else if(mode===854){let c=4.7+a*2.2;fn=([x,y,z])=>[-y-z,x+.2*y,.2+z*(x-c)];dt=.025;burn=900}
else if(mode===855){let d=.16+a*.085;fn=([x,y,z])=>[Math.sin(y)-d*x,Math.sin(z)-d*y,Math.sin(x)-d*z];dt=.065;burn=500}
else if(mode===856){let c=25.5+a*3.4;fn=([x,y,z])=>[35*(y-x),(c-35)*x-x*z+c*y,x*y-3*z];dt=.005}
else if(mode===857){let d=2.8+a*.9;fn=([x,y,z])=>[(z-.7)*x-d*y,d*x+(z-.7)*y,.95+.25*z-z*z*z/3-(x*x+y*y)*(1+.25*z)+.1*z*x*x*x];dt=.025}
else if(mode===858){let d=1.18+a*.3;fn=([x,y,z])=>[-d*x-4*y-4*z-y*y,-d*y-4*z-4*x-z*z,-d*z-4*x-4*y-x*x];start=[-.8,-1.2,.1];dt=.009}
else{let alpha=8.3+a*2.2,hh=x=>-.714*x+(-1.143+.714)/2*(Math.abs(x+1)-Math.abs(x-1));fn=([x,y,z])=>[alpha*(y-x-hh(x)),x-y+z,-14.87*y];dt=.018;start=[.2,0,0]}
let p=integrate(fn,start,dt,n,burn);points(fitted(p,b*T),true,true);break}
case 860:{let force=.17+a*.48,damp=.08+b*.35,p=integrate(([x,v],time)=>[v,x-x*x*x-damp*v+force*Math.cos(1.2*time)],[.1,0],.035,2400,200);points(fitted(p),true,true)}break;
case 861:{let mu=.2+a*4,p=integrate(([x,v])=>[v,mu*(1-x*x)*v-x],[.12,0],.025,700+Math.floor(b*2100),0);points(fitted(p),true,true)}break;
case 862:{let I=.18+a*.8,eps=.04+b*.18,p=integrate(([v,w])=>[v-v*v*v/3-w+I,eps*(v+.7-.8*w)],[-1.4,-.4],.05,2100,0);points(fitted(p),true,true)}break;
case 863:{let mu=.05+a*1.4,w=.4+b*3,p=integrate(([x,y])=>[mu*x-w*y-(x*x+y*y)*x,w*x+mu*y-(x*x+y*y)*y],[.04,.02],.035,1000,0);points(fitted(p),true,true)}break;
case 864:{let n=36,K=a*3,w=R(n).map(i=>.8+(rand(i*37)-.5)*b*3),p=R(n).map(i=>rand(i*23+7)*T),steps=20+Math.floor((t*.8%1)*210);for(let k=0;k<steps;k++){let c=p.reduce((s,x)=>s+Math.cos(x),0)/n,si=p.reduce((s,x)=>s+Math.sin(x),0)/n;p=p.map((x,i)=>x+.035*(w[i]+K*(si*Math.cos(x)-c*Math.sin(x))))}let ring=R(97).map(i=>[.82*Math.cos(T*i/96),.82*Math.sin(T*i/96)]);path(ring,1,.45);let mx=0,my=0;p.forEach((u,i)=>{let x=.82*Math.cos(u),y=.82*Math.sin(u);g(i,x,y,.24,i%3,.9);mx+=x/n;my+=y/n;seg(0,0,x,y,0,.08)});seg(0,0,mx,my,2,.95,3)}break;
case 865:{let A=.4+a*1.3,d=.1+b*.65,p=integrate(([q,v],time)=>[v,-Math.sin(q)-d*v+A*Math.cos(2/3*time)],[.2,0],.035,2100,200);let q=p.map(([x,y])=>[fract((x+Math.PI)/T)*2-1,clamp(y/3,-1,1)]);points(q,false,true)}break;
case 866:{let l=.45+b*1.15,theta=1+a*1.9,fn=([q1,q2,w1,w2])=>{let d=q1-q2,c=Math.cos(d),s=Math.sin(d),den=2-c*c;return [w1,w2,(-2*Math.sin(q1)+c*Math.sin(q2)-s*(l*w2*w2+c*w1*w1))/den,(-2*Math.sin(q2)+2*c*Math.sin(q1)+2*s*w1*w1+c*s*l*w2*w2)/(l*den)]};let p=integrate(fn,[theta,1.1,0,0],.019,1550,0),q=p.map(([u,v])=>[(Math.sin(u)+l*Math.sin(v))/(1+l),-(Math.cos(u)+l*Math.cos(v))/(1+l)]);path(q,1,.55);for(let i=0;i<q.length;i+=22)g(i,...q[i],.16,0,.6);let i=Math.floor((t*.15%1)*(p.length-1)),[u,v]=p[i],x=Math.sin(u)/(1+l),y=-Math.cos(u)/(1+l);seg(0,0,x,y,2,.9,2);seg(x,y,...q[i],2,.9,2);g(i,...q[i],.35,2)}break;
case 867:case 868:{let mu=2*a-1,span=.15+b*.83;axes();let f=x=>mode===867?mu-x*x:mu*x-x*x*x;for(let i=0;i<17;i++){let x=-span+2*span*i/16,p=[];for(let j=0;j<100;j++){p.push([2*j/99-1,clamp(x,-1.1,1.1)]);x+=f(x)*.024;if(Math.abs(x)>1.3)break}path(p,i%3,.55);if(p.length)g(i,...p.at(-1),.24,i%3)}if(mu>=0){for(let q of [-Math.sqrt(mu),Math.sqrt(mu)])seg(-1,q,1,q,2,.6)}if(mode===868)seg(-1,0,1,0,1,.5)}break;
case 869:{let low=2.7+a*.9,n=80+Math.floor(b*700),p=[];for(let i=0;i<180;i++){let r=low+(4-low)*i/179,x=.347,s=0;for(let j=0;j<100+n;j++){x=r*x*(1-x);if(j>=100)s+=Math.log(Math.max(1e-8,Math.abs(r*(1-2*x))))}p.push([2*i/179-1,-clamp(s/n*.65,-.95,.95)])}axes();path(p,1,.8);for(let i=0;i<p.length;i+=3)g(i,...p[i],.18,p[i][1]<0?2:0,.85)}break;
}
});
})();
