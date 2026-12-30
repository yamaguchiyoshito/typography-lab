// 形態 — register stable zero-based IDs.
registerTechniques([
[0,"文字の粒子化","形態","文字を離散的な点へ還元する。","粒径","密度","点群を文字マスクからサンプリング。"],
[1,"文字の輪郭変形","形態","輪郭を周期的な変位で歪ませる。","振幅","周波数","文字画像を水平ストリップに分割して移動。"],
[2,"文字の骨格抽出","形態","文字の線の中心へ収束する。","線幅","抽出強度","距離変換の局所ピークによる近似骨格。"],
[3,"文字の液状化","形態","文字が粘性を持つ液体のように流れる。","粘性","流速","行ごとの波形変位と垂れを合成。"],
[4,"文字の侵食","形態","表面が徐々に削れ、空白が侵入する。","侵食量","粗さ","マスクの疑似ランダム欠損。"],
[5,"文字の結晶化","形態","文字の輪郭から結晶が成長する。","成長量","結晶方向","点群から幾何学的な枝を生成。"],
[30,"輪郭線の抽出","形態","塗りを除去して文字の輪郭線を描く。","線幅","線の密度","文字マスクの境界点から輪郭を描画。"],
[31,"輪郭の多重化","形態","輪郭を何層にも重ね、文字の外形を増殖させる。","輪郭層数","層間隔","境界点を外側にずらして累積描画。"],
[33,"文字モザイク","形態","文字を矩形タイルで再構成する。","タイルサイズ","隙間","画素マスクをブロック平均化。"],
[51,"ASCIIタイポグラフィ","形態","文字を記号の密度で置換する。","記号サイズ","記号密度","距離場の値に応じて記号を割り当てる。"],
[60,"ステンシル文字","形態","橋で分断された文字を作る。","橋の幅","橋の本数","文字マスクから規則的な帯を差し引く。"],
[61,"文字の膨張・収縮","形態","輪郭の太さを増減させる。","膨張・収縮","変化速度","距離場と複数オフセットによる形態学的近似。"],
[64,"筆致の再構成","形態","文字を方向性のある短い筆致で描き直す。","筆の長さ","方向の乱れ","輪郭と内部の点に短いブラシストロークを描く。"],
[65,"文字の穴あけ","形態","文字の面に丸い穴を反復配置する。","穴の径","穴の間隔","格子状の円形領域を文字から除去。"],
[154,"アフィンせん断","形態","文字を斜めに押しずらして平行線の関係を保つ。","横せん断","縦せん断","二次元アフィン行列を適用。"],
[170,"文字の折線フィルタ","形態","文字断面の濃淡を折線の連なりにする。","線間隔","振幅","横方向の占有情報から波形を生成。"],
[180,"モルフォロジー開演算","形態","細い突起を取り除きながら輪郭を整える。","構造要素半径","原形の残像","二値マスクに収縮・膨張を順に適用する。"],
[181,"モルフォロジー閉演算","形態","細い隙間を閉じて離れた字形を結ぶ。","構造要素半径","原形の残像","二値マスクに膨張・収縮を順に適用する。"],
[182,"方向性膨張","形態","特定の方向に筆画を引き伸ばす。","膨張長","膨張角度","線状の構造要素による二値形態変換。"],
[185,"文字の穴埋め","形態","閉じた空白を埋めて塊へ変える。","穴の充填量","境界の強調","外部に連結しない空白を抽出して着色。"],
[189,"文字の双方向反転","形態","横と縦の方向に文字の写像を重ねる。","水平反転距離","垂直反転距離","四象限で鏡像を合成。"],
[319,"字形の点線連続体","形態","点から短線、連続線へと変化する。","線分長","方向角","画素点を方向性のある線分へ置換。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 0:for(let i=0;i<pts.length;i++){const p=pts[i];if(rand(i)<mix(.05,1,b))dot(p.x+Math.sin(t*1.4+i*.09)*a*step,p.y+Math.cos(t+i*.13)*a*step,mix(.45,step*.9,a))}break;

case 1:maskEffect(()=>strips(90,(i,y)=>[Math.sin(y/H*TAU*(1+b*9)+t*2)*a*W*.12,0,1]));break;

case 2:for(const p of pts){if(p.d>1&&a>.15){ctx.globalAlpha=.08+.1*(1-b);dot(p.x,p.y,step*.55)}}ctx.globalAlpha=1;for(const p of skeleton){if(p.d>=1+b*2)dot(p.x,p.y,.5+a*step*1.3)}break;

case 3:maskEffect(()=>strips(110,(i,y)=>[Math.sin(y*.034+t*(.3+b*3))*W*.1*(1-a),Math.sin(y*.025-t*b*3)*a*H*.08,1+Math.sin(y*.035+t)*b*.13]));break;

case 4:for(let i=0;i<pts.length;i++){let p=pts[i],q=(Math.sin(p.x/(3+b*26)+p.y/(4+b*22)+t*.6)+1)/2;if(q> a*.72&&rand(i)>a*.25)dot(p.x,p.y,step*.67)}break;

case 5:for(let i=0;i<edges.length;i+=2){let p=edges[i],ang=Math.floor(rand(i)*6)*TAU/6+b*TAU,sz=2+a*22*(.3+.7*Math.sin(t*.7+i*.03)**2);ctx.globalAlpha=.15+.6*rand(i+3);line(p.x,p.y,p.x+Math.cos(ang)*sz,p.y+Math.sin(ang)*sz);if(i%4===0){line(p.x+Math.cos(ang)*sz*.5,p.y+Math.sin(ang)*sz*.5,p.x+Math.cos(ang+.8)*sz,p.y+Math.sin(ang+.8)*sz)}}ctx.globalAlpha=.6;for(let i=0;i<pts.length;i+=3)dot(pts[i].x,pts[i].y,step*.45);break;

case 30:for(let i=0;i<edges.length;i++){if(rand(i)<.12+b*.88){let p=edges[i];dot(p.x,p.y,.35+a*step*1.05)}}break;

case 31:{let n=2+Math.floor(a*9),spacing=.5+b*6;for(let k=n;k>=0;k--){ctx.globalAlpha=.12+.75*(1-k/(n+1));for(let p of edges){let gx=grid[Math.floor(p.y/step)*gw+Math.floor(p.x/step)+1]-grid[Math.floor(p.y/step)*gw+Math.floor(p.x/step)-1],gy=grid[(Math.floor(p.y/step)+1)*gw+Math.floor(p.x/step)]-grid[(Math.floor(p.y/step)-1)*gw+Math.floor(p.x/step)];let mag=Math.max(.01,Math.hypot(gx,gy));dot(p.x-gx/mag*k*spacing,p.y-gy/mag*k*spacing,.65)}}}break;

case 33:{let size=4+Math.floor(a*24),gap=b*size*.65;for(let y=0;y<H;y+=size)for(let x=0;x<W;x+=size){let total=0,num=0;for(let yy=y;yy<Math.min(H,y+size);yy+=step)for(let xx=x;xx<Math.min(W,x+size);xx+=step){total+=grid[Math.floor(yy/step)*gw+Math.floor(xx/step)]>0?1:0;num++}if(total){ctx.globalAlpha=Math.max(.15,total/num);ctx.fillRect(x+gap/2,y+gap/2,size-gap,size-gap)}}}break;

case 51:{let sz=5+a*14,symbols='·:+*#@';ctx.font=font(sz);ctx.textAlign='center';ctx.textBaseline='middle';for(let y=sz/2;y<H;y+=sz)for(let x=sz/2;x<W;x+=sz*.7){let d=grid[Math.floor(y/step)*gw+Math.floor(x/step)]||0;if(d>0&&rand(x+y)<.28+b*.72)ctx.fillText(symbols[Math.min(symbols.length-1,Math.floor(d))],x,y)}}break;

case 60:{let gap=10+b*45,ww=1+a*gap*.48;for(let p of pts){if(((p.x+p.y*.22)%gap+gap)%gap>ww)dot(p.x,p.y,step*.65)}}break;

case 61:{let f=clamp(a+Math.sin(t*b*2)*b*.1),radius=(f-.5)*step*5;if(radius<0){for(let p of pts)if(p.d>-radius/step*.5)dot(p.x,p.y,step*.68)}else{for(let p of pts)dot(p.x,p.y,step*.72+radius*.7)}}break;

case 64:for(let i=0;i<pts.length;i+=2){let p=pts[i],q=-.6+(rand(i)-.5)*b*3,len=2+a*step*4;ctx.globalAlpha=.3+rand(i+4)*.65;ctx.lineWidth=.7+rand(i+2)*1.5;line(p.x-Math.cos(q)*len*.5,p.y-Math.sin(q)*len*.5,p.x+Math.cos(q)*len*.5,p.y+Math.sin(q)*len*.5)}break;

case 65:{let gap=7+b*21,r=gap*a*.45;for(let p of pts){let x=p.x%gap-gap/2,y=p.y%gap-gap/2;if(Math.hypot(x,y)>r)dot(p.x,p.y,step*.63)}}break;

case 154:{ctx.save();ctx.translate(CX,CY);ctx.transform(1,(b-.5)*.9,(a-.5)*2,1,0,0);glyph(word(),0,0);ctx.restore()}break;

case 170:{let stride=2+Math.floor(a*7);for(let y=0;y<gh;y+=stride){let py=y*step,active=false;ctx.beginPath();for(let x=0;x<gw;x++){let d=grid[y*gw+x],yy=py-(d>0?Math.min(5,d)*b*6:0);if(d>0||active){if(!active)ctx.moveTo(x*step,yy);else ctx.lineTo(x*step,yy)}active=d>0}ctx.globalAlpha=.8;ctx.stroke()}}break;

case 180:case 181:{let r=1+Math.floor(a*6),key='morph'+mode+'-'+r;if(!analysisCache[key])analysisCache[key]=morphGrid(morphGrid(grid,r,mode===181),r,mode===180);let out=analysisCache[key];for(let j=0;j<out.length;j++){if(out[j]||grid[j]){ctx.globalAlpha=out[j]?1:.05+b*.45;dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.7)}}}break;

case 182:{let n=Math.floor(a*9),q=b*TAU;for(let p of pts){ctx.globalAlpha=.5;for(let i=0;i<=n;i++){let k=i-n/2;dot(p.x+Math.cos(q)*k*step,p.y+Math.sin(q)*k*step,step*.62)}}}break;

case 185:{let holes=holesInfo();for(let j=0;j<grid.length;j++){if(grid[j]||!holes[j]){ctx.globalAlpha=grid[j]?.35+b*.65:a;ctx.fillStyle=grid[j]?ink():'#d6a75d';if(ctx.globalAlpha>.01)ctx.fillRect(j%gw*step,Math.floor(j/gw)*step,step,step)}}}break;

case 189:{for(let sx of [-1,1])for(let sy of [-1,1]){ctx.save();ctx.translate(CX+sx*a*W*.24,CY+sy*b*H*.25);ctx.scale(sx,sy);glyph(word(),0,0,.66,0,.7);ctx.restore()}}break;

case 319:{let q=b*TAU,len=1+a*step*5;for(let i=0;i<pts.length;i+=2){let p=pts[i];ctx.globalAlpha=.75;line(p.x-Math.cos(q)*len*.5,p.y-Math.sin(q)*len*.5,p.x+Math.cos(q)*len*.5,p.y+Math.sin(q)*len*.5)}}break;

 }
});
