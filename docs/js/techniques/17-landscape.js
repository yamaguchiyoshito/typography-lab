// 地図・自然 — register stable zero-based IDs.
registerTechniques([
[372,"文字の群島地図","地図・自然","独立した字形領域を島に見立て周辺に浅瀬を描く。","浅瀬幅","海岸強調","内外距離場と連結成分を用いた海岸線風表現。"],
[373,"文字の海底地形","地図・自然","字形の周囲に深度に応じた色彩を与える。","深度範囲","等深線間隔","外部距離場を海底色と等深線に変換。"],
[374,"文字の流域分割","地図・自然","文字の内部を水の集まる領域へ分割する。","流域数","境界幅","距離に基づく疑似流域の割り当て。高低の実地形ではない。"],
[375,"文字の河川デルタ","地図・自然","文字から河川のような分岐線が広がる。","分岐深さ","流路の角度","文字の下面から分岐する樹状線。"],
[376,"文字の蛇行河川","地図・自然","字形を横切る蛇行した水路を切り抜く。","蛇行量","河川幅","正弦軌道付近の字形点を別色で表示。"],
[377,"文字の棚田","地図・自然","文字を階段状の地形区画として描く。","棚田間隔","段差","距離場の段階的な帯をずらして表示。"],
[378,"文字の森林冠","地図・自然","文字を上空から見た樹冠の集合で形成する。","樹冠径","樹冠密度","ばらつく円形の緑色クラスタで字形を構成。"],
[379,"文字の葉脈","地図・自然","文字内部を葉の主脈と細い支脈で構成する。","支脈角度","支脈密度","字形内の枝状の方向パターンを生成。"],
[380,"文字の菌糸網","地図・自然","文字から菌糸のような細い枝を伸ばす。","伸長距離","菌糸密度","近接標本点と境界からの微細分岐を組み合わせる。"],
[381,"文字の珊瑚礁","地図・自然","文字の境界から珊瑚状のクラスターを生成する。","枝の長さ","群体密度","境界点に細かい枝と円を配置。"],
[382,"文字の積雪","地図・自然","文字の上側に雪が積もったような層を作る。","積雪量","雪粒密度","列ごとの最上部点に白い粒を配置。"],
[383,"文字の火山地形","地図・自然","文字から噴火口と火山斜面の放射状模様を描く。","火口範囲","斜面の色差","中心周辺の距離を地形色に変換する近似。"],
[384,"文字の降水レーダー","地図・自然","文字内の局所的な密度を雨雲の反射強度のように描く。","集計範囲","強度色","近傍占有率の色分け。気象予測ではない。"],
[385,"文字の雲の層","地図・自然","字形を高度ごとに濃淡の異なる雲に分解する。","雲量","高度差","文字点から半透明の円形粒子を生成。"],
[386,"文字の海流線","地図・自然","文字を曲がりながら流れる海流の線で構成する。","流れの曲率","流線密度","字形点から正弦速度場の短い流線を生成。"],
[387,"文字の緯度経度格子","地図・自然","球状の地図投影と経緯線で字形を捉える。","経緯線数","投影曲率","緯度経度の正面投影と字形の近似写像。"],
[388,"文字の等時間到達圏","地図・自然","起点から字形内部を移動したときの到達時間を描く。","時間帯数","到達上限","字形内部の最短経路距離を色帯へ変換。"],
[389,"文字の地図記号化","地図・自然","文字面を地図記号の集合として表現する。","記号間隔","記号サイズ","文字マスク内に点・三角形・十字を割り当てる。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 372:{let ext=exteriorInfo(),range=1+a*10;for(let j=0;j<grid.length;j++){let d=ext[j];if(grid[j]||d<range){ctx.fillStyle=grid[j]?'#b0be7a':d<1.5?'#ded7a5':'#65b1be';ctx.globalAlpha=grid[j]?1:(1-d/range)*(.25+b*.7);dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.69)}}}break;

case 373:{let ext=exteriorInfo(),range=3+a*25,gap=1+b*5;for(let j=0;j<grid.length;j++){let d=ext[j];if(d<range){ctx.fillStyle=grid[j]?'#d6d4a2':'hsl('+Math.round(178+d/range*45)+',65%,'+Math.round(61-d/range*38)+'%)';ctx.globalAlpha=grid[j]?1:d%gap<.9?.82:.32;dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.71)}}}break;

case 374:{let n=3+Math.floor(a*14),nodes=Array.from({length:n},(_,i)=>pts[Math.floor(rand(i+14)*pts.length)]).filter(Boolean);for(let p of pts){let best=1e9,second=1e9,id=0;for(let i=0;i<nodes.length;i++){let q=nodes[i],d=Math.hypot((p.x-q.x)*.65,p.y-q.y);if(d<best){second=best;best=d;id=i}else if(d<second)second=d}ctx.fillStyle='hsl('+Math.round(130+id*21%130)+',53%,57%)';ctx.globalAlpha=second-best<1+b*8?.13:.9;dot(p.x,p.y,step*.7)}}break;

case 375:{whole(CX,CY,1,0,.22);let n=3+Math.floor(a*4);function branch(x,y,len,q,d){let X=x+Math.cos(q)*len,Y=y+Math.sin(q)*len;ctx.globalAlpha=.3+d*.1;line(x,y,X,Y);if(d>0){branch(X,Y,len*.67,q-b*.8,d-1);branch(X,Y,len*.67,q+b*.8,d-1)}}for(let i=0;i<n;i++){let g=glyphs[Math.floor(i*glyphs.length/n)];if(g)branch(g.x,CY+fs*.4,fs*.14,Math.PI/2,Math.min(4,n-2))}}break;

case 376:for(let p of pts){let y=CY+Math.sin(p.x*.025+t*.35)*a*fs*.7,d=Math.abs(p.y-y);ctx.fillStyle=d<1+b*fs*.14?'#68c3d4':ink();ctx.globalAlpha=d<1+b*fs*.14?.9:.65;dot(p.x,p.y,step*.72)}break;

case 377:{let gap=1+Math.floor(a*5);for(let p of pts){let k=Math.floor(p.d/gap),d=k*b*step*2;ctx.fillStyle='hsl('+Math.round(75+k*13)+',45%,'+Math.round(35+k*12)+'%)';dot(p.x+d*.65,p.y-d,step*.73)}}break;

case 378:{let stride=1+Math.floor((1-b)*12),r=1+a*step*2.8;for(let i=0;i<pts.length;i+=stride){let p=pts[i],sz=r*(.35+rand(i)*.65);ctx.fillStyle='hsl('+Math.round(85+rand(i+4)*62)+',42%,'+Math.round(28+rand(i+7)*35)+'%)';ctx.globalAlpha=.9;dot(p.x,p.y,sz)}}break;

case 379:{let gap=3+b*14,q=.4+a*1.3;for(let p of pts){let u=p.x+(p.y-CY)*q,v=p.x-(p.y-CY)*q;ctx.globalAlpha=Math.min(((u%gap)+gap)%gap,((v%gap)+gap)%gap)<step*.6?.95:.2;dot(p.x,p.y,step*.67)}}break;

case 380:{ctx.globalAlpha=.27;whole(CX,CY,1,0,.27);for(let i=0;i<edges.length;i+=Math.max(1,Math.floor(10-b*9))){let p=edges[i],q=rand(i)*TAU,r=3+a*17;ctx.globalAlpha=.65;let x=p.x+Math.cos(q)*r,y=p.y+Math.sin(q)*r;line(p.x,p.y,x,y);line(x,y,x+Math.cos(q+.8)*r*.5,y+Math.sin(q+.8)*r*.5)}}break;

case 381:{for(let i=0;i<edges.length;i+=Math.max(1,Math.floor(12-b*11))){let p=edges[i],q=rand(i)*TAU,r=2+a*14,x=p.x+Math.cos(q)*r,y=p.y+Math.sin(q)*r;ctx.fillStyle='hsl('+Math.round(8+rand(i+5)*47)+',75%,64%)';ctx.strokeStyle=ctx.fillStyle;ctx.globalAlpha=.8;line(p.x,p.y,x,y);dot(x,y,1+b*2);for(let ang of [-.65,.65]){let X=x+Math.cos(q+ang)*r*.6,Y=y+Math.sin(q+ang)*r*.6;line(x,y,X,Y);dot(X,Y,1.1)}}}break;

case 382:{whole(CX,CY,1,0,.45);let top=new Map();for(let p of pts){let x=Math.floor(p.x/step);if(!top.has(x)||top.get(x).y>p.y)top.set(x,p)}ctx.fillStyle='#f5f6ed';for(let [x,p] of top)if(rand(x)<.25+b*.75){let r=1+a*step*2;dot(p.x,p.y-r*.5,r)}}break;

case 383:{let r=Math.min(W,H)*(.15+a*.26);for(let p of pts){let d=Math.hypot(p.x-CX,p.y-CY),v=clamp(1-d/r);ctx.fillStyle='hsl('+Math.round(10+v*42)+','+Math.round(40+b*55)+'%,'+Math.round(30+v*47)+'%)';dot(p.x,p.y+v*fs*.2,step*.74)}}break;

case 384:{let r=1+Math.floor(a*8);for(let p of pts){let x=Math.floor(p.x/step),y=Math.floor(p.y/step),x0=Math.max(0,x-r),y0=Math.max(0,y-r),w=Math.min(gw,x+r+1)-x0,h=Math.min(gh,y+r+1)-y0,v=rectCount(x0,y0,w,h)/(w*h);ctx.fillStyle='hsl('+Math.round(220-v*b*215)+',80%,'+Math.round(32+v*38)+'%)';dot(p.x,p.y,step*.75)}}break;

case 385:{for(let i=0;i<pts.length;i+=2){let p=pts[i],r=step*(.55+a*2.6*rand(i)),h=(rand(i+8)-.5)*b*H*.07;ctx.globalAlpha=.09+a*.26;dot(p.x,p.y+h,r)}}break;

case 386:{let n=Math.max(1,Math.floor((1-b)*10));for(let i=0;i<pts.length;i+=n){let p=pts[i],r=10+a*24;ctx.globalAlpha=.4;ctx.beginPath();ctx.moveTo(p.x,p.y);for(let j=1;j<=8;j++){let x=p.x+j/8*r,y=p.y+Math.sin(x*.045+t*.2)*a*r*.4*j/8;ctx.lineTo(x,y)}ctx.stroke()}}break;

case 387:{let r=Math.min(W,H)*.4,n=3+Math.floor(a*9);ctx.globalAlpha=.22;for(let i=1;i<n;i++){let y=CY-r+i*2*r/n,rx=Math.sqrt(Math.max(0,r*r-(y-CY)**2));ctx.beginPath();ctx.ellipse(CX,y,rx,Math.max(1,rx*b*.12),0,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(CX,CY,r*Math.sin(i*Math.PI/n),r,0,0,TAU);ctx.stroke()}ctx.globalAlpha=.95;for(let p of pts){let lon=(p.x-CX)/W*Math.PI*(.6+b),lat=(p.y-CY)/H*Math.PI;dot(CX+r*Math.sin(lon)*Math.cos(lat),CY+r*Math.sin(lat),step*.7)}}break;

case 388:{let {lab,sizes}=compInfo(),id=sizes.indexOf(Math.max(...sizes)),m=geoDist(lab.indexOf(id)),max=Math.max(1,m.dist[m.far]),n=3+Math.floor(a*10),cap=max*(.2+b*.8);for(let p of pts){let d=m.dist[Math.floor(p.y/step)*gw+Math.floor(p.x/step)];if(d<0||d>cap){ctx.globalAlpha=.17;ctx.fillStyle=ink()}else{let k=Math.floor(d/cap*n);ctx.fillStyle='hsl('+Math.round(195-k*160/n)+',70%,62%)';ctx.globalAlpha=1}dot(p.x,p.y,step*.71)}}break;

case 389:{let gap=5+a*17,r=gap*(.13+b*.3);for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;let k=Math.floor(rand(x*17+y)*3);ctx.globalAlpha=.84;if(k===0)dot(x,y,r*.48);else if(k===1){line(x-r,y,x+r,y);line(x,y-r,x,y+r)}else{ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x-r,y+r);ctx.lineTo(x+r,y+r);ctx.closePath();ctx.stroke()}}}break;


 }
});
