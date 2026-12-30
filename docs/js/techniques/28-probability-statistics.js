// Probability and statistics (stable IDs 690–719).
(()=>{
const gold='#e6ab65',blue='#7eafc9';
const U=i=>Math.max(1e-8,Math.min(1-1e-8,rand(i)));
const N=i=>Math.sqrt(-2*Math.log(U(i*2+19)))*Math.cos(TAU*U(i*2+20));
const range=n=>Array.from({length:n},(_,i)=>i);
const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
const sorted=v=>v.slice().sort((x,y)=>x-y);
const q=(v,p)=>v[Math.floor(p*(v.length-1))];
const normal=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
const token=i=>glyphs[i%Math.max(1,glyphs.length)]?.ch||'・';
const X=x=>W*(.12+.76*x), Y=y=>H*(.82-.64*y);
function g(i,x,y,s=.24,alpha=.8,color=ink()){glyph(token(i),X(x),Y(y),s,0,alpha,color)}
function segment(x,y,u,v,alpha=.45,color=ink(),width=1){ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width;line(X(x),Y(y),X(u),Y(v));ctx.restore()}
function axes(){segment(0,0,1,0,.5);segment(0,0,0,1,.5);for(let i=1;i<=4;i++){segment(i/4,0,i/4,1,.08);segment(0,i/4,1,i/4,.08)}}
function curve(fn,color=ink(),alpha=.9){let last=null;for(let i=0;i<=100;i++){let x=i/100,y=fn(x);if(last&&Number.isFinite(y)&&Math.abs(y)<3&&Math.abs(last[1])<3)segment(...last,x,y,alpha,color,1.8);last=[x,y]}}
function hist(v,bins,lo,hi,color=ink()){let h=Array(bins).fill(0);v.forEach(x=>{let j=Math.floor((x-lo)/(hi-lo)*bins);if(j>=0&&j<bins)h[j]++});let max=Math.max(1,...h);for(let j=0;j<bins;j++){let height=h[j]/max*.88;ctx.save();ctx.globalAlpha=.28;ctx.fillStyle=color;ctx.fillRect(X(j/bins),Y(height),W*.76/bins*.9,Y(0)-Y(height));ctx.restore();if(h[j])g(j,(j+.45)/bins,height,.21,.95,color)}}
function points(v,lo,hi,s=.19){v.forEach((x,i)=>{let u=(x-lo)/(hi-lo);if(u>=0&&u<=1)g(i,u,.1+U(i+244)*.66,s,.6)})}
function mark(x,y,label,color=gold){segment(x,0,x,y,.7,color);glyph(label,X(x),Y(y)-fs*.21,.19,0,1,color)}
const density=(x,a,b)=>Math.pow(Math.max(1e-6,x),a-1)*Math.pow(Math.max(1e-6,1-x),b-1);
function pdfCurve(fn,color){let m=Math.max(1e-9,...range(501).map(i=>fn(i/500)));curve(x=>fn(x)/m*.88,color)}
const specs=[
["正規分布散布","平均の周囲に文字を正規分布で散布する。","標準偏差","文字数"],
["対数正規サイズ","文字の大きさを対数正規分布で割り当てる。","対数標準偏差","全体倍率"],
["ポアソン発生","時間窓ごとの発生回数をポアソン分布で生成する。","発生率","観測窓数"],
["二項分布","ベルヌーイ試行の成功回数を文字の頻度に変換する。","成功確率","試行数"],
["幾何分布待ち時間","最初の成功までの試行回数を文字で積み上げる。","成功確率","標本数"],
["指数分布間隔","指数分布に従う待ち時間を横方向の文字間隔で表す。","発生率","観測期間"],
["一様分布","一様乱数による文字配置の範囲を操作する。","横範囲","縦範囲"],
["べき乗順位","順位とともにべき乗則で減少する文字を描く。","べき指数","順位数"],
["混合分布","複数の正規分布の混合比と中心間距離を変える。","混合比","中心間距離"],
["二変量正規相関","二変量正規分布の相関と散布幅を変える。","相関係数","散布幅"],
["条件付き分布","相関する二変量から条件を満たす文字を選択する。","条件の中心","条件の幅"],
["回帰直線","合成データに最小二乗直線を当てはめる。","傾き","誤差分散"],
["回帰残差","回帰予測値と実測値との差を線分として表示する。","傾き","誤差分散"],
["分位点プロット（Q–Q）","正規標本と変形標本の対応する分位点を比較する。","裾の変形","標本数"],
["経験累積分布","標本の累積比率を階段関数で描く。","分布の広がり","標本数"],
["箱ひげ図","複数群の四分位範囲と1.5IQR以内のひげを描く。","群の差","散布幅"],
["バイオリン図","群の密度を左右対称の輪郭として描く。","峰の分離","帯域幅"],
["カーネル密度推定","標本にガウスカーネルを重ねて推定密度を描く。","帯域幅","標本数"],
["ブートストラップ平均","復元抽出した標本平均の分布を描く。","元標本の幅","再抽出標本数"],
["中心極限定理","一様乱数の標本平均の分布を描き、試行を比較する。","各標本の個数","反復回数"],
["置換検定","群ラベルをシャッフルした平均差の帰無分布を描く。","観測された群差","置換回数"],
["信頼区間","既知の標準偏差を用いた正規平均の区間推定を反復する。","標本数","信頼係数"],
["尤度曲面","正規分布の平均と標準偏差に対する相対尤度を描く。","観測平均","観測標準偏差"],
["ベイズ更新（ベータ分布）","ベータ事前分布とベルヌーイ観測後の事後分布を比較する。","成功回数","失敗回数"],
["事後予測","ベータ二項モデルの事後予測成功回数を描く。","観測成功数","観測失敗数"],
["モンテカルロ積分","長方形内の乱数点から曲線下の面積を推定する。","曲線の指数","点の数"],
["棄却サンプリング","一様提案点を目標密度に比例して採択する。","目標分布の幅","提案数"],
["重点サンプリング","正規提案分布と目標分布の密度比を文字の強さで表す。","提案平均","提案標準偏差"],
["メトロポリス連鎖","正規ランダムウォーク提案で目標分布を探索する。","提案幅","探索速度"],
["粒子フィルタ","移動する状態の事後分布を重み付き粒子で逐次追跡する。","観測ノイズ","粒子数"]
];
registerTechniques(specs.map((v,i)=>[690+i,'文字の'+v[0],'確率・統計',v[1],v[2],v[3],'合成データを使う視覚実験。統計的判断の実用保証ではない。']),function draw(a,b,CX,CY){
let n=24+Math.round(b*110);
switch(mode){
case 690:{axes();range(n).forEach(i=>g(i,.5+N(i)*(.035+a*.16),.5+N(i+400)*(.035+a*.16),.2,.68))}break;
case 691:{let cols=12;range(60).forEach(i=>g(i,(i%cols+.5)/cols,(Math.floor(i/cols)+.5)/5,Math.min(.86,Math.exp(N(i)*(.1+a*1.1))*(.12+b*.25)),.8))}break;
case 692:{axes();let windows=8+Math.floor(b*22),lambda=.5+a*8;for(let i=0;i<windows;i++){let p=1,k=0;do{p*=U(i*121+k+Math.floor(t*1.2)*831);k++}while(p>Math.exp(-lambda)&&k<35);for(let j=0;j<k-1;j++)g(i+j,(i+.5)/windows,.04+j/31,.18,.85)}}break;
case 693:{axes();let trials=4+Math.floor(b*20);let v=range(240).map(i=>range(trials).reduce((s,j)=>s+(U(i*71+j)<.03+a*.94),0));hist(v,trials+1,-.5,trials+.5)}break;
case 694:{axes();hist(range(n*3).map(i=>Math.ceil(Math.log(U(i))/Math.log(1-(.08+a*.86)))),22,.5,22.5)}break;
case 695:{axes();let time=0,limit=4+b*18;for(let i=0;i<200;i++){time+=-Math.log(U(i))/(.8+a*5);if(time>limit)break;g(i,time/limit,.18+(i%5)*.15,.22,.85);segment(time/limit,0,time/limit,.18+(i%5)*.15,.16)}}break;
case 696:{range(120).forEach(i=>g(i,.5+(U(i*2)-.5)*(.1+a*.9),.5+(U(i*2+1)-.5)*(.1+b*.9),.2,.7))}break;
case 697:{axes();let k=8+Math.floor(b*38);for(let i=0;i<k;i++){let h=Math.pow(i+1,-(.2+a*2.4));g(i,(i+.5)/k,h*.87,.24,.9);segment((i+.5)/k,0,(i+.5)/k,h*.87,.22)}}break;
case 698:{axes();let v=range(260).map(i=>N(i)*.37+(U(i+777)<a?1:-1)*(.1+b*1.7));hist(v,35,-3,3);points(v,-3,3,.12)}break;
case 699:{axes();let rho=a*1.9-.95,s=.06+b*.10;range(150).forEach(i=>{let x=N(i),z=N(i+555);g(i,.5+x*s,.5+(rho*x+Math.sqrt(1-rho*rho)*z)*s,.2,.7)})}break;
case 700:{axes();let center=.1+a*.8,width=.025+b*.24;segment(center-width,0,center-width,1,.8,gold);segment(center+width,0,center+width,1,.8,gold);range(170).forEach(i=>{let x=.5+N(i)*.16,y=.5+(N(i)*.72+N(i+700)*.69)*.16,on=Math.abs(x-center)<width;g(i,x,y,on?.27:.16,on?.95:.2,on?gold:ink())})}break;
case 701:case 702:{axes();let data=range(64).map(i=>{let x=.05+.9*U(i*17),y=.5+(x-.5)*(a*1.6-.8)+N(i)*(.025+b*.13);return [x,y]});let mx=mean(data.map(p=>p[0])),my=mean(data.map(p=>p[1])),s=data.reduce((v,[x,y])=>v+(x-mx)*(y-my),0)/data.reduce((v,[x])=>v+(x-mx)**2,0),f=x=>my+s*(x-mx);curve(f,gold);data.forEach(([x,y],i)=>{if(mode===702)segment(x,f(x),x,y,.75,blue);g(i,x,y,.21,.85)})}break;
case 703:{axes();segment(0,0,1,1,.6,gold);let x=sorted(range(n).map(N)),y=sorted(range(n).map(i=>{let z=N(i+500);return z*(1+a*z*z*.23)}));let scale=.11/(1+a*.5);x.forEach((z,i)=>g(i,.5+z*scale,.5+y[i]*scale,.19,.77))}break;
case 704:{axes();let v=sorted(range(n).map(i=>.5+N(i)*(.06+a*.13)));let last=0;v.forEach((x,i)=>{let u=clamp(x);segment(last,i/n,u,i/n,.75);segment(u,i/n,u,(i+1)/n,.75);if(i%5===0)g(i,u,(i+1)/n,.15,.9);last=u});segment(last,1,1,1,.75)}break;
case 705:{axes();for(let j=0;j<5;j++){let v=sorted(range(70).map(i=>.5+(j-2)*a*.11+N(i+j*90)*(.035+b*.085))),x=(j+.5)/5,l=q(v,.25),m=q(v,.5),h=q(v,.75),iq=h-l,inside=v.filter(y=>y>=l-1.5*iq&&y<=h+1.5*iq);segment(x,inside[0],x,l,.85);segment(x,h,x,inside.at(-1),.85);segment(x-.06,l,x+.06,l,.85);segment(x-.06,h,x+.06,h,.85);segment(x-.06,l,x-.06,h,.85);segment(x+.06,l,x+.06,h,.85);segment(x-.06,m,x+.06,m,1,gold,2);v.filter(y=>y<inside[0]||y>inside.at(-1)).forEach((y,i)=>g(i,x,y,.17,.8))}}break;
case 706:{axes();for(let j=0;j<5;j++){let c=(j+.5)/5,v=range(80).map(i=>.5+N(i+j*100)*.07+(i%2?1:-1)*a*(.04+j*.05)),h=.015+b*.1;let d=range(101).map(k=>mean(v.map(x=>normal((k/100-x)/h))));let peak=Math.max(...d);for(let k=1;k<d.length;k++)for(let sign of [-1,1])segment(c+sign*d[k-1]/peak*.08,(k-1)/100,c+sign*d[k]/peak*.08,k/100,.9);v.forEach((y,i)=>{if(i%5===0)g(i,c,y,.13,.4)})}}break;
case 707:{axes();let v=range(n).map(i=>.5+N(i)*.15+(i%2?-.13:.13)),h=.015+a*.18;v.forEach((x,i)=>g(i,x,.035,.16,.65));pdfCurve(x=>mean(v.map(z=>normal((x-z)/h)))/h,gold);for(let z of v.slice(0,12))curve(x=>normal((x-z)/h)*.27,blue,.32)}break;
case 708:{axes();let pool=range(45).map(i=>N(i)*(.2+a*1.5)+.3),k=4+Math.floor(b*45);let v=range(240).map(i=>mean(range(k).map(j=>pool[Math.floor(U(i*97+j)*pool.length)])));hist(v,30,-1.8,1.8);mark((mean(pool)+1.8)/3.6,.95,'mean')}break;
case 709:{axes();let k=1+Math.floor(a*30),r=70+Math.floor(b*430);hist(range(r).map(i=>mean(range(k).map(j=>U(i*97+j)))),32,0,1);mark(.5,.94,'μ')}break;
case 710:{axes();let k=16,one=range(k).map(i=>N(i)*.4+a*.7),two=range(k).map(i=>N(i+35)*.4),pool=[...one,...two],observed=mean(one)-mean(two);let v=range(50+Math.floor(b*250)).map(i=>{let p=pool.slice();for(let j=p.length-1;j>0;j--){let l=Math.floor(U(i*101+j)*(j+1));[p[j],p[l]]=[p[l],p[j]]}return mean(p.slice(0,k))-mean(p.slice(k))});hist(v,28,-1,1);mark((observed+1)/2,.94,'Δ')}break;
case 711:{axes();let count=8+Math.floor(a*100),z=1+b*1.75;segment(.5,0,.5,1,.8,gold);for(let i=0;i<18;i++){let mu=.5+N(i)*.52/Math.sqrt(count),r=z*.52/Math.sqrt(count),y=(i+.5)/18,col=Math.abs(mu-.5)<=r?blue:gold;segment(mu-r,y,mu+r,y,.9,col,2);g(i,mu,y,.18,1,col)}}break;
case 712:{axes();let mu=.25+a*.5,sigma=.06+b*.18,v=range(24).map(i=>mu+N(i)*sigma);let LL=(mu,s)=>-v.length*Math.log(s)-v.reduce((sum,x)=>sum+(x-mu)**2/(2*s*s),0),cells=[],max=-Infinity;for(let i=0;i<30;i++)for(let j=0;j<22;j++){let x=i/29,y=j/21,l=LL(x,.03+y*.4);cells.push([i,j,l]);max=Math.max(max,l)}cells.forEach(([i,j,l])=>{let p=Math.exp((l-max)/8);if(p>.025)g(i+j,(i+.5)/30,(j+.5)/22,.12+p*.2,.12+p*.88,p>.75?gold:blue)})}break;
case 713:{axes();let s=1+Math.floor(a*32),f=1+Math.floor(b*32);pdfCurve(x=>density(x,2,2),blue);pdfCurve(x=>density(x,2+s,2+f),gold);mark((2+s)/(4+s+f),.93,'posterior')}break;
case 714:{axes();let s=2+Math.floor(a*20),f=2+Math.floor(b*20),k=18,p=[1];for(let i=0;i<k;i++)p.push(p[i]*(k-i)/(i+1)*(s+i)/(f+k-i-1));let max=Math.max(...p);p.forEach((v,i)=>{let h=v/max*.9;segment((i+.5)/(k+1),0,(i+.5)/(k+1),h,.75,blue,3);g(i,(i+.5)/(k+1),h,.23,1,gold)})}break;
case 715:{axes();let pow=.3+a*4;curve(x=>Math.pow(x,pow),gold);range(n*2).forEach(i=>{let x=U(i*2),y=U(i*2+1),ok=y<Math.pow(x,pow);g(i,x,y,.14,ok?.85:.28,ok?gold:ink())})}break;
case 716:{axes();let h=.04+a*.23,f=x=>Math.exp(-.5*((x-.5)/h)**2);curve(f,gold);range(n*2).forEach(i=>{let x=U(i*2),y=U(i*2+1),ok=y<f(x);g(i,x,y,.17,ok?.9:.18,ok?gold:ink())})}break;
case 717:{axes();let mu=.24+a*.52,s=.08+b*.22;pdfCurve(x=>normal((x-.5)/.16)/.16,gold);pdfCurve(x=>normal((x-mu)/s)/s,blue);range(130).forEach(i=>{let x=mu+N(i)*s,weight=normal((x-.5)/.16)/.16/Math.max(1e-8,normal((x-mu)/s)/s);if(x>=0&&x<=1)g(i,x,.08+U(i+471)*.29,.1+Math.min(.38,weight*.16),Math.min(1,.25+weight*.4),gold)})}break;
case 718:{axes();let target=x=>normal((x-.32)/.086)+normal((x-.68)/.10)*.85;pdfCurve(target,blue);let x=.32,total=10+Math.floor((t*(2+b*25)+b*40)%110);for(let i=0;i<total;i++){let proposal=x+N(i)*(.014+a*.28);if(U(i+941)<target(proposal)/Math.max(1e-12,target(x))&&proposal>=0&&proposal<=1)x=proposal;g(i,x,.06+i/120*.53,.19,.3+.65*i/total,i===total-1?gold:ink())}}break;
case 719:{axes();let count=16+Math.floor(b*80),frames=1+Math.floor((t*3)%18),noise=.025+a*.15,particle=range(count).map(i=>.5+N(i)*.17);for(let k=0;k<frames;k++){let truth=.5+.26*Math.sin(k*.32),obs=truth+N(k+290)*noise;particle=particle.map((x,i)=>clamp(x+.055*N(k*321+i)));let w=particle.map(x=>Math.exp(-.5*((x-obs)/noise)**2)),sum=w.reduce((s,x)=>s+x,0),next=range(count).map(i=>{let goal=U(i+k*777)*sum,j=0;while(j<count-1&&goal>w[j])goal-=w[j++];return particle[j]});particle=next;g(k,clamp(obs),k/18,.22,.8,blue);g(k,truth,k/18,.22,.9,gold);if(k===frames-1)particle.forEach((x,i)=>g(i,x,(k+.18+U(i+8)*.65)/18,.14,.45))}}break;
}
});
})();
