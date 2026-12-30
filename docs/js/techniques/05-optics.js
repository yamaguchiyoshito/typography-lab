// 光学 — register stable zero-based IDs.
registerTechniques([
[18,"文字の多重露光","光学","異なる位置の文字像が重なる。","重畳数","透明度","複数の変形像を半透明で描画。"],
[19,"文字の色収差","光学","色成分がずれて文字を分解する。","RGB分離距離","揺らぎ","RGB成分の加算合成。"],
[20,"文字の干渉縞","光学","二つの周期が重なり模様をつくる。","周波数","位相差","二つの周期関数で文字をマスク。"],
[32,"網点ハーフトーン","光学","文字を印刷のような規則的な網点に変換する。","網点間隔","網点径","マスクを規則格子でサンプリング。"],
[34,"ハッチング","光学","平行線の束で文字の内部を埋める。","線の角度","線間隔","斜線で文字のマスクを切り抜く。"],
[35,"ネガティブスペース","光学","塗りつぶした面から文字だけを抜く。","余白","抜きの透明度","色面と文字マスクの差分。"],
[38,"水面反射","光学","文字の反射像が波打つ水面に現れる。","波の振幅","反射濃度","反転した文字像に行単位の歪みを付加。"],
[39,"万華鏡","光学","文字の断片を鏡像で反復する。","分割数","回転速度","扇形領域を回転・反転して描く。"],
[49,"ブロックグリッチ","光学","文字画像の一部が矩形単位で瞬間移動する。","破損量","ブロック幅","文字画像から矩形領域を切り出し変位。"],
[50,"ピクセルソート風","光学","文字から水平・垂直に画素の帯を伸ばす。","引き伸ばし","方向混合","文字マスクから線状の画素帯を生成する近似表現。"],
[69,"アナモルフォーシス","光学","特定の視点に適するよう文字を非線形に歪める。","歪み量","中心位置","非線形射影による形状変換。"],
[70,"レンズ拡大","光学","局所的に文字を拡大し、周囲を歪める。","倍率","レンズ半径","ポインター周辺の放射状の拡大。未操作時は自動移動。"],
[71,"文字の光線放射","光学","文字の内部から放射状の光が伸びる。","光線長","光線密度","文字マスク点から中心の外側へ半透明の光線を描画。"],
[72,"プリズム分光","光学","文字光が異なる波長の帯に分離する。","分散量","角度","色別に投影方向を変化させる。"],
[73,"影絵の時間変化","光学","光源の移動によって文字の影が伸びる。","光源高さ","移動速度","文字の投影像の方向と長さを時間で変化。"],
[74,"文字のモアレ","光学","文字の上に二枚の格子を重ね干渉させる。","格子密度","回転差","角度の異なる格子を字形内に重畳。"],
[116,"文字の回折","光学","文字の境界から波の縞が広がる。","波長","広がり","輪郭の一部を波源とした同心波の重畳。"],
[117,"文字の陰影反転","光学","光と影の境界で文字の凹凸が反転する。","光源位置","コントラスト","距離場の勾配から疑似照明を計算。"],
[148,"二重字形の干渉","光学","異なる二つの文字列を重ね関係を探索する。","重なり量","色の分離","入力文字と逆順文字の加算重畳。"],
[177,"文字のバンドパス","光学","一定の大きさの粒子や境界だけを選択する。","距離中心","帯域幅","距離場の指定範囲のみを描画。"],
[178,"文字の色温度勾配","光学","文字の位置ごとに冷色と暖色が移り変わる。","色温度差","勾配角度","方向性のある連続色変換。"],
[204,"文字の断熱発光","光学","外側から熱色の光が文字に伝わる。","熱の深さ","発光強度","距離場と周期的な熱色の近似。"],
[205,"文字の光ファイバー","光学","文字の点を曲がった発光線で結ぶ。","曲率","線の本数","近接点をベジェ曲線で接続。"],
[236,"文字の波面干渉","光学","二つの波源の距離差を文字の濃淡へ変換する。","波長","波源の間隔","二点からの波の重ね合わせ。"],
[237,"文字のレンズアレイ","光学","小さなレンズの配列で局所的に画像を拡大する。","レンズ数","拡大率","格子中心ごとに放射状の座標変換。"],
[257,"レンチキュラー風文字","光学","視点の位置で異なる文字像を選択する。","スリット数","視点変化量","分割した縦帯で正順像と逆順像を切り替える近似。"],
[297,"文字の真珠層","光学","見る方向によって虹色を帯びる文字を描く。","色の周期","視点依存度","ポインター位置に応じた虹色の位相変化。"],
[298,"文字の液滴レンズ","光学","円形のレンズ内で文字像が歪む。","滴の半径","屈折量","複数の移動する円形変位場で近似。"],
[299,"文字のタイポグラフィ干渉板","光学","互いに異なる角度の格子が字形を形成する。","二枚の格子間隔","角度差","二つの二値格子の論理結合を字形内に描く。"],
[327,"文字の透過窓コラージュ","光学","小さな窓ごとに重なった文字像の異なる部分を見せる。","窓数","窓の透明度","矩形クリップ内に異なる字形位置を描く。"],
[356,"文字の重力レンズ風","光学","重力場の中心周辺で文字光の位置が歪む。","歪み強度","影響範囲","中心距離に反比例する放射変位の視覚的近似。"],
[357,"文字の屈折境界","光学","境界面の左右で文字の進む方向が変わる。","屈折量","境界位置","領域ごとの異なるアフィン変換。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 18:{let n=2+Math.floor(a*22);for(let i=0;i<n;i++){let q=i/n*TAU+t*.4;whole(CX+Math.sin(q)*W*.1,CY+Math.cos(q)*H*.13,1+Math.sin(q*2)*.1,Math.sin(q)*.08,(.03+b*.35));}}break;

case 19:{let d=a*W*.065+Math.sin(t*3)*b*12;ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++)whole(CX+(i-1)*d,CY+Math.cos(t+i)*b*6,1,0,.88,['#ff3040','#35ff70','#355dff'][i]);ctx.globalCompositeOperation='source-over'}break;

case 20:for(const p of pts){let q=Math.sin(p.x*(.04+a*.5)+p.y*.08+t)+Math.sin(p.x*(-.03-a*.4)+p.y*.13+b*TAU+t*.7);ctx.globalAlpha=clamp(.18+q*.38);dot(p.x,p.y,step*.7)}break;

case 32:{let gap=5+a*17;for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){let d=grid[Math.floor(y/step)*gw+Math.floor(x/step)]||0;if(d>0)dot(x,y,gap*(.10+b*.30)*Math.min(1,.45+d*.22))}}break;

case 34:{let gap=3+b*14,ang=a*Math.PI,co=Math.cos(ang),si=Math.sin(ang);for(let p of pts){let v=((p.x*co+p.y*si)%gap+gap)%gap;if(v<Math.max(1.2,step*.85))dot(p.x,p.y,step*.64)}}break;

case 35:{let margin=(1-a)*Math.min(W,H)*.18;ctx.fillStyle=ink();ctx.fillRect(margin,margin,W-margin*2,H-margin*2);ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=.15+b*.85;ctx.drawImage(mask,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H)}break;

case 38:{let base=CY-fs*.34;whole(CX,base);ctx.save();ctx.translate(0,2*CY+fs*.28);ctx.scale(1,-1);for(let y=Math.floor(CY-fs*.75);y<Math.min(H,CY+fs*.75);y+=3){let shift=Math.sin(y*.14+t*3)*a*20;ctx.globalAlpha=(.12+b*.7)*clamp((y-(CY-fs*.75))/(fs*1.5));ctx.drawImage(mask,0,y,W,3,shift,y,W,3)}ctx.restore();ctx.globalAlpha=.35;line(W*.08,CY+fs*.17,W*.92,CY+fs*.17)}break;

case 39:{let n=3+Math.floor(a*13),r=Math.min(W,H)*.45;for(let i=0;i<n;i++){ctx.save();ctx.translate(CX,CY);ctx.rotate(i*TAU/n+t*(.05+b*.6));ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,-Math.PI/n,Math.PI/n);ctx.closePath();ctx.clip();ctx.scale(i%2?-1:1,1);glyph(word(),r*.52,0,.75,Math.PI/2,.9);ctx.restore()}}break;

case 49:maskEffect(()=>{ctx.drawImage(mask,0,0);let frame=Math.floor(t*8),sz=8+b*65;for(let i=0;i<Math.floor(a*36);i++){let x=rand(i+frame*19)*W,y=CY-fs*.65+rand(i+frame*23)*fs*1.3,w=sz*(1+rand(i)*3),h=3+rand(i+18)*sz*.45;ctx.clearRect(x,y,w,h);ctx.drawImage(mask,x,y,w,h,x+(rand(i+frame*10)-.5)*a*W*.3,y+(rand(i+frame*11)-.5)*a*30,w,h)}});break;

case 50:{for(let i=0;i<pts.length;i+=2){let p=pts[i];dot(p.x,p.y,step*.55);if(rand(i)<a*.32){ctx.globalAlpha=.18+.4*rand(i+1);let l=rand(i+3)*a*Math.min(W,H)*.35,ang=b*Math.PI/2;line(p.x,p.y,p.x+Math.cos(ang)*l,p.y+Math.sin(ang)*l);ctx.globalAlpha=1}}}break;

case 69:{let center=(.15+b*.7)*W;for(let p of pts){let x=(p.x-center)/W,y=(p.y-CY)/H,d=1+a*(.4+2*x*x);dot(center+x*W*d,CY+y*H/(.7+d*.3)+x*x*a*H*.35,step*.67)}}break;

case 70:{let m=pointer||{x:CX+Math.sin(t*.65)*W*.27,y:CY},r=25+b*Math.min(H,W)*.45;for(let p of pts){let dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy),f=d<r?1+a*1.5*(1-d/r):1;dot(m.x+dx*f,m.y+dy*f,step*.65)}ctx.globalAlpha=.4;ctx.beginPath();ctx.arc(m.x,m.y,r,0,TAU);ctx.stroke()}break;

case 71:{for(let i=0;i<pts.length;i++){let p=pts[i];dot(p.x,p.y,step*.6);if(rand(i)<b*.25){let dx=p.x-CX,dy=p.y-CY,m=Math.max(1,Math.hypot(dx,dy)),l=(8+rand(i+5)*H*.28)*a;ctx.globalAlpha=.15;line(p.x,p.y,p.x+dx/m*l,p.y+dy/m*l);ctx.globalAlpha=1}}}break;

case 72:{let ang=b*TAU,d=a*W*.085;ctx.globalCompositeOperation='lighter';['#6839ff','#2b74ff','#26d6e7','#73ff61','#ffe34d','#ff8635','#ff4264'].forEach((c,i)=>{let off=(i-3)*d/3;whole(CX+Math.cos(ang)*off,CY+Math.sin(ang)*off,1,0,.34,c)});ctx.globalCompositeOperation='source-over'}break;

case 73:{let q=t*(.1+b*1.3),dx=Math.cos(q)*a*W*.2,dy=(1-a)*H*.05+Math.sin(q)*a*H*.18;for(let i=14;i>0;i--)whole(CX+dx*i/14,CY+dy*i/14,1,0,.045,ink());whole(CX,CY)}break;

case 74:{let k=.15+a*.9,ang=b*.45;for(let i=0;i<pts.length;i++){let p=pts[i],u=p.x*k,v=(p.x*Math.cos(ang)+p.y*Math.sin(ang))*k,q=(Math.sin(u)+Math.sin(v+t*.4))*.5;ctx.globalAlpha=clamp(.15+q*.8);dot(p.x,p.y,step*.7)}}break;

case 116:{whole(CX,CY,1,0,.24);let n=Math.min(60,edges.length),gap=4+a*16;for(let i=0;i<n;i++){let p=edges[Math.floor(i*edges.length/n)];for(let k=1;k<=3;k++){let r=gap*k+(t*8)%gap;ctx.globalAlpha=b*.12;ctx.beginPath();ctx.arc(p.x,p.y,r,0,TAU);ctx.stroke()}}}break;

case 117:{let ang=a*TAU;for(let p of pts){let j=Math.floor(p.y/step)*gw+Math.floor(p.x/step),dx=(grid[j+1]||0)-(grid[j-1]||0),dy=(grid[j+gw]||0)-(grid[j-gw]||0),d=Math.max(1,Math.hypot(dx,dy)),f=(dx*Math.cos(ang)+dy*Math.sin(ang))/d;ctx.globalAlpha=clamp(.5+f*b*.5,.12,1);dot(p.x,p.y,step*.7)}}break;

case 148:{let rev=Array.from(word()).reverse().join(''),d=(a-.5)*W*.34;ctx.globalCompositeOperation='lighter';whole(CX-d,CY,1,0,.72,'#59c5e5');glyph(rev,CX+d,CY,1,(b-.5)*.8,.72,'#e37c53');ctx.globalCompositeOperation='source-over'}break;

case 177:{let max=Math.max(1,...pts.map(p=>Math.min(p.d,30))),center=1+a*(max-1),width=.2+b*max;for(let p of pts){ctx.globalAlpha=Math.exp(-Math.pow((p.d-center)/width,2));if(ctx.globalAlpha>.03)dot(p.x,p.y,step*.68)}}break;

case 178:{let q=b*TAU;for(let p of pts){let u=clamp(.5+(Math.cos(q)*(p.x-CX)+Math.sin(q)*(p.y-CY))/Math.max(W,H));ctx.fillStyle='hsl('+Math.round(210-u*a*190)+', '+Math.round(20+a*70)+'%, '+Math.round(55+u*16)+'%)';dot(p.x,p.y,step*.72)}}break;

case 204:{let max=1+a*8;for(let p of pts){let v=clamp(1-p.d/max);ctx.fillStyle='hsl('+Math.round(8+v*45)+','+Math.round(60+b*35)+'%,'+Math.round(32+v*b*55)+'%)';dot(p.x,p.y,step*.76);if(v>.7&&b>.1){ctx.globalAlpha=b*.14;dot(p.x,p.y,step*(.8+b*1.8));ctx.globalAlpha=1}}}break;

case 205:{let n=Math.min(pts.length,30+Math.floor(b*250));for(let i=0;i<n-1;i++){let p=pts[Math.floor(i*pts.length/n)],q=pts[Math.floor((i+1)*pts.length/n)],dx=q.x-p.x,dy=q.y-p.y;if(Math.hypot(dx,dy)>fs)continue;ctx.globalAlpha=.65;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.bezierCurveTo(p.x-dy*a,p.y+dx*a,q.x+dy*a,q.y-dx*a,q.x,q.y);ctx.stroke();ctx.globalAlpha=1;dot(p.x,p.y,1.2)}}break;

case 236:{let s=W*(.08+b*.32),k=.02+a*.18;for(let p of pts){let d1=Math.hypot(p.x-CX+s,p.y-CY),d2=Math.hypot(p.x-CX-s,p.y-CY),q=(Math.sin(d1*k-t*2)+Math.sin(d2*k-t*2))/2;ctx.globalAlpha=.12+.88*Math.abs(q);dot(p.x,p.y,step*.7)}}break;

case 237:{let n=3+Math.floor(a*10),gap=W/n;for(let p of pts){let x=(Math.floor(p.x/gap)+.5)*gap,y=(Math.floor(p.y/gap)+.5)*gap,dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy),f=1+b*Math.max(0,1-d/(gap*.72));dot(x+dx*f,y+dy*f,step*.67)}}break;

case 257:{let n=4+Math.floor(a*36),w=W/n,m=pointer||{x:CX+Math.sin(t*.55)*W*.3,y:CY};for(let i=0;i<n;i++){ctx.save();ctx.beginPath();ctx.rect(i*w,0,Math.ceil(w),H);ctx.clip();let q=(i+Math.floor(m.x/W*n*b*2))%2;if(q)glyph(Array.from(word()).reverse().join(''),CX,CY,1,0,1,ink());else whole();ctx.restore()}}break;

case 297:{let m=pointer||{x:CX+Math.sin(t*.45)*W*.25,y:CY};for(let p of pts){let q=p.x*(.006+a*.04)+p.y*.019+m.x/W*b*TAU;ctx.fillStyle='hsl('+Math.round(190+Math.sin(q)*110)+',70%,'+Math.round(52+Math.cos(q)*14)+'%)';dot(p.x,p.y,step*.73)}}break;

case 298:{let r=15+a*Math.min(W,H)*.2,centers=[{x:CX-W*.19+Math.sin(t*.7)*r,y:CY-fs*.18},{x:CX+W*.18+Math.cos(t*.55)*r,y:CY+fs*.18}];for(let p of pts){let x=p.x,y=p.y;for(let m of centers){let dx=x-m.x,dy=y-m.y,d=Math.hypot(dx,dy);if(d<r){let f=1+b*(1-d/r);x=m.x+dx*f;y=m.y+dy*f}}dot(x,y,step*.68)}ctx.globalAlpha=.3;for(let m of centers){ctx.beginPath();ctx.arc(m.x,m.y,r,0,TAU);ctx.stroke()}}break;

case 299:{let gap=3+a*17,q=b*.8,co=Math.cos(q),si=Math.sin(q);for(let p of pts){let u=((p.x%gap)+gap)%gap<gap*.5,v=(((p.x*co+p.y*si)%gap)+gap)%gap<gap*.5;ctx.globalAlpha=u!==v?.95:.12;dot(p.x,p.y,step*.68)}}break;


case 327:{let n=3+Math.floor(a*12),w=W/n,h=H/Math.ceil(n*.7);whole(CX,CY,1,0,.15);for(let i=0;i<n;i++){let x=i*w,y=CY+(rand(i+8)-.5)*H*.26;ctx.save();ctx.beginPath();ctx.rect(x,y-h/2,w*.88,h);ctx.clip();whole(CX+(rand(i)-.5)*W*.14,CY+(rand(i+33)-.5)*H*.18,1,0,.25+b*.75);ctx.restore();ctx.globalAlpha=.3;ctx.strokeRect(x,y-h/2,w*.88,h)}}break;

case 356:{let m=pointer||{x:CX+Math.sin(t*.6)*W*.2,y:CY},r=25+b*Math.min(W,H)*.4;for(let p of pts){let dx=p.x-m.x,dy=p.y-m.y,d=Math.max(2,Math.hypot(dx,dy)),f=1+a*r*r/(d*d+r*r*.12);dot(m.x+dx*f,m.y+dy*f,step*.65)}}break;

case 357:{let x0=W*(.2+b*.6);for(let p of pts){let dx=p.x-x0,side=dx>0?1:-1;dot(x0+dx*(1+side*a*.5),p.y+side*a*dx*.23,step*.69)}ctx.globalAlpha=.3;line(x0,H*.15,x0,H*.85)}break;

 }
});
