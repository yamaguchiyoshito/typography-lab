// Cartographic projection studies on a spherical coordinate model; IDs 870–899.
(()=>{
const P=Math.PI, S=Math.sin,C=Math.cos,T=Math.tan,A=Math.atan2;
const specs=[
['正距円筒図法','経度・緯度を直交座標に写す。'],['メルカトル図法','高緯度を対数的に伸ばす。'],['ランベルト正積円筒図法','緯度の正弦で面積を保つ。'],['ガル・ピーターズ図法','標準緯線45度の正積円筒投影。'],['ミラー円筒図法','高緯度の伸長を抑えた円筒投影。'],['心射円筒図法','緯度の正接を円筒面に写す。'],
['サンソン図法','緯度の余弦で経線を曲げる。'],['モルワイデ図法','楕円形の輪郭に文字を投影する。'],['ハンメル図法','正積の楕円状投影。'],['エイトフ図法','角距離を利用した曲線経緯線。'],['ウィンケル第三図法','エイトフと正距円筒の平均。'],['エッケルト第四図法','丸い経線と平らな極を持つ正積投影。'],['エッケルト第六図法','正弦曲線型の経線を描く。'],
['ロビンソン図法風','緯度ごとの補間による世界図の形。'],['イコールアース図法','多項式を用いた正積投影。'],['ナチュラルアース図法','滑らかな世界図の多項式投影。'],['ボンヌ図法','扇形の経緯線に文字を配置する。'],['ウェルナー図法','心臓型の極中心投影。'],
['ランベルト正積方位図法','中心点から面積を保つ方位投影。'],['正距方位図法','中心からの角距離を半径に写す。'],['平射図法','球面から対蹠点を通じて投影する。'],['正射図法','球面を遠方から眺めた円盤。'],['心射図法','球の中心から接平面へ投影する。'],['垂直遠近方位図法','有限距離から球を見下ろす。'],['ランベルト正角円錐図法','円錐上に経緯線を展開する。'],['アルベルス正積円錐図法','面積を保つ円錐型投影。'],['正距円錐図法','経線方向を等間隔に展開する。'],['横メルカトル図法','円筒投影の軸を横向きにする。'],['横正積円筒図法','横軸円筒へ正積投影する。'],['分断サンソン図法','経度帯を切り分けた曲線投影。']
];
const clampUnit=x=>Math.max(-1,Math.min(1,x)),asin=x=>Math.asin(clampUnit(x)),ac=x=>Math.acos(clampUnit(x)),wrap=x=>((x+P)%(2*P)+2*P)%(2*P)-P;
function solve(p,fn,df,target){for(let i=0;i<12;i++){const d=df(p);if(Math.abs(d)<1e-8)break;p-= (fn(p)-target)/d;p=Math.max(-P/2,Math.min(P/2,p))}return p}
function aitoff(l,p){let z=ac(C(p)*C(l/2)),k=z<1e-7?1:z/S(z);return [2*k*C(p)*S(l/2),k*S(p)]}
function project(i,l,p,b){
 const c=C(p),s=S(p);
 switch(i){
 case 0:return [l,p];case 1:return [l,Math.log(T(P/4+p/2))];case 2:return [l,s];case 3:return [l/Math.SQRT2,Math.SQRT2*s];case 4:return [l,1.25*Math.log(T(P/4+.4*p))];case 5:return [l,T(p)];case 6:return [l*c,p];
 case 7:{let q=solve(p,x=>2*x+S(2*x),x=>2+2*C(2*x),P*s);return [2*Math.SQRT2/P*l*C(q),Math.SQRT2*S(q)]}
 case 8:{let d=Math.sqrt(1+c*C(l/2));return [2*Math.SQRT2*c*S(l/2)/d,Math.SQRT2*s/d]}
 case 9:return aitoff(l,p);
 case 10:{let [x,y]=aitoff(l,p);return [(x+2*l/P)/2,(y+p)/2]}
 case 11:{let q=solve(p,x=>x+S(x)*C(x)+2*S(x),x=>1+C(2*x)+2*C(x),(2+P/2)*s);return [2/Math.sqrt(P*(4+P))*l*(1+C(q)),2*Math.sqrt(P/(4+P))*S(q)]}
 case 12:{let q=solve(p,x=>x+S(x),x=>1+C(x),(1+P/2)*s);return [l*(1+C(q))/Math.sqrt(2+P),2*q/Math.sqrt(2+P)]}
 case 13:{let xs=[1,.9986,.9954,.99,.9822,.973,.96,.9427,.9216,.8962,.8679,.835,.7986,.7597,.7186,.6732,.6213,.5722,.5322],ys=[0,.062,.124,.186,.248,.31,.372,.434,.4958,.5571,.6176,.6769,.7346,.7903,.8435,.8936,.9394,.9761,1],u=Math.min(17.999,Math.abs(p)*36/P),j=Math.floor(u),f=u-j;return [.8487*l*(xs[j]+(xs[j+1]-xs[j])*f),1.3523*Math.sign(p)*(ys[j]+(ys[j+1]-ys[j])*f)]}
 case 14:{let q=asin(Math.sqrt(3)/2*s),q2=q*q,q6=q2*q2*q2,d=1.340264+3*(-.081106)*q2+7*.000893*q6+9*.003796*q6*q2;return [2*Math.sqrt(3)*l*C(q)/(3*d),q*(1.340264-.081106*q2+q6*(.000893+.003796*q2))]}
 case 15:{let q=p*p,q4=q*q;return [l*(.8707-.131979*q+q4*(-.013791+q4*(.003971*q-.001529*q4))),p*(1.007226+q*(.015085+q4*(-.044475+.028874*q-.005916*q*q)))]}
 case 16:case 17:{let p0=i===17?P/2:.35+b*.8,r=1/T(p0)+p0-p,e=l*c/r;return [r*S(e),1/T(p0)-r*C(e)]}
 case 18:case 19:case 20:case 21:case 22:case 23:{
 let p0=(b-.5)*1.6,z=S(p0)*s+C(p0)*c*C(l),u=c*S(l),v=C(p0)*s-S(p0)*c*C(l),d=ac(z),k;
 if(i===18)k=Math.sqrt(2/Math.max(.03,1+z));
 if(i===19)k=d<1e-7?1:d/Math.max(.02,S(d));
 if(i===20)k=2/Math.max(.16,1+z);
 if(i===21){if(z<0)return null;k=1}
 if(i===22){if(z<.24)return null;k=1/z}
 if(i===23){let h=2.5;if(z<1/h)return null;k=(h-1)/(h-z)}
 return [u*k,v*k]}
 case 24:case 25:case 26:{let p0=.55,n=i===24?S(p0):i===25?(S(.35)+S(.85))/2:S(p0),r,r0;
 if(i===24){let F=C(p0)*T(P/4+p0/2)**n/n;r=F/T(P/4+p/2)**n;r0=F}
 else if(i===25){let z=C(.35)**2+2*n*S(.35);r=Math.sqrt(Math.max(0,z-2*n*s))/n;r0=Math.sqrt(z)/n}
 else{r=C(p0)/n+p0-p;r0=C(p0)/n+p0}
 return [r*S(n*l),r0-r*C(n*l)]}
 case 27:{let z=c*S(l);if(Math.abs(z)>.965)return null;return [Math.atanh(z),A(T(p),C(l))]}
 case 28:return [c*S(l),A(T(p),C(l))];
 case 29:{let n=Math.min(2,Math.max(0,Math.floor((l+P)/(2*P/3)))),center=-2*P/3+n*2*P/3;return [center+(l-center)*c,p]}
 }
}
registerTechniques(specs.map((v,i)=>[870+i,'文字の'+v[0],'地図投影',v[1],'中心経度','緯度範囲・視点','球面の投影式を文字の点群と経緯線に適用する視覚実験。測量用の厳密な座標変換ではない。']),function(a,b,CX,CY){
 const i=mode-870,lim=.65+b*.79,shift=(a-.5)*P*1.5+(i===21?t*.12:0),gridLines=[];
 const proj=(l,p)=>project(i,l,p,b);
 for(let j=0;j<=12;j++){let l=-P+.001+j*(2*P-.002)/12;gridLines.push(Array.from({length:81},(_,k)=>proj(l,lim*(2*k/80-1))))}
 for(let j=0;j<=8;j++){let p=lim*(2*j/8-1);gridLines.push(Array.from({length:121},(_,k)=>proj(-P+.001+(2*P-.002)*k/120,p)))}
 let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;
 for(let row of gridLines)for(let q of row)if(q&&q.every(Number.isFinite)){xmin=Math.min(xmin,q[0]);xmax=Math.max(xmax,q[0]);ymin=Math.min(ymin,q[1]);ymax=Math.max(ymax,q[1])}
 if(!Number.isFinite(xmin))return;
 const sc=Math.min(W*.86/Math.max(.01,xmax-xmin),H*.82/Math.max(.01,ymax-ymin)),mx=(xmin+xmax)/2,my=(ymin+ymax)/2,xy=q=>[CX+(q[0]-mx)*sc,CY-(q[1]-my)*sc];
 ctx.save();ctx.strokeStyle=ink();ctx.globalAlpha=.28;ctx.lineWidth=.8;
 for(let row of gridLines){ctx.beginPath();let last=null;for(let q of row){if(!q||!q.every(Number.isFinite)){last=null;continue}let p=xy(q);if(!last||Math.hypot(p[0]-last[0],p[1]-last[1])>Math.min(W,H)*.16)ctx.moveTo(...p);else ctx.lineTo(...p);last=p}ctx.stroke()}
 ctx.fillStyle=ink();ctx.globalAlpha=.92;const r=Math.max(1.4,step*.62);
 for(let p of pts){let l=wrap((p.x-CX)/(W*.42)*P-shift),lat=(CY-p.y)/(H*.25)*lim*.85,q=proj(l,Math.max(-lim,Math.min(lim,lat)));if(!q||!q.every(Number.isFinite))continue;let [x,y]=xy(q);ctx.fillRect(x-r/2,y-r/2,r,r)}
 ctx.restore();
 for(let j=0;j<glyphs.length;j++){let g=glyphs[j],q=proj(wrap((g.x-CX)/(W*.42)*P-shift),-lim*.68);if(q&&q.every(Number.isFinite)){let [x,y]=xy(q);glyph(g.ch,x,y,.17,0,.64)}}
});
})();
