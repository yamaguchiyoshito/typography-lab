// 物質 — register stable zero-based IDs.
registerTechniques([
[36,"エンボス・デボス","物質","文字に凹凸と仮想的な光の方向を与える。","凹凸量","光の方向","文字マスクをずらした明暗の輪郭。"],
[37,"押し出し文字","物質","文字を奥行き方向に押し出して立体化する。","奥行き","押出方向","複数の文字像による擬似3D。"],
[58,"織物タイポグラフィ","物質","経糸と緯糸の交互の重なりで文字を編む。","織り目","糸の太さ","格子上のストライプを交互に描画。"],
[62,"インクのにじみ","物質","筆跡の周囲に液体の染みが広がる。","にじみ量","繊維の粗さ","輪郭の周囲に不規則な半透明の粒子を配置。"],
[63,"活版印刷のかすれ","物質","圧力のむらで印字の濃淡が生じる。","かすれ量","版の粗さ","局所的な濃度むらと欠損をシミュレート。"],
[66,"輪郭の縫合","物質","文字の輪郭を縫い目でつなぐ。","縫い目長","縫い目密度","境界の法線を利用した糸状表現。"],
[109,"指紋状タイポグラフィ","物質","文字を指紋のような湾曲した線で満たす。","線密度","うねり","距離と角度で変調した曲線のマスク。"],
[110,"木目タイポグラフィ","物質","年輪状の模様が文字の形をつくる。","年輪間隔","木目の乱れ","渦巻き状の周期曲線を文字内に描画。"],
[111,"金属研磨文字","物質","方向性のある光沢と微細な傷を合成する。","研磨方向","光沢量","線状ノイズと反射の近似を字形内に適用。"],
[112,"ステンドグラス","物質","文字を色面と細い接合部に分ける。","色面サイズ","接合部幅","三角格子の色面を字形に切り抜く。"],
[114,"文字の煙","物質","文字から煙状の粒子が上方に拡散する。","拡散量","上昇速度","文字点から上昇・拡散する透明粒子。"],
[140,"文字のX線像","物質","内部の重なりを透視したように描く。","透過率","重畳距離","半透明の複数字形を加算的に重畳。"],
[141,"箔押し文字","物質","金属箔の鏡面反射を字形に持たせる。","反射帯の幅","光源速度","位置に応じた金属色と細い反射帯。"],
[142,"チョーク文字","物質","粉体の擦れと粗さを表現する。","粉の量","表面粗さ","疎な粒子と周辺の微細な粉を生成。"],
[143,"切り絵文字","物質","紙を切り抜いて重ねたような文字をつくる。","切り片数","重ねのずれ","矩形領域を別々に描き影を付ける。"],
[144,"文字の剥離","物質","表面から文字片が剥がれていく。","剥がれ量","剥離速度","各点の剥離閾値と落下軌跡。"],
[145,"文字のインク垂れ","物質","重力に沿って黒や色のインクが滴る。","滴の長さ","滴の本数","字形底部の点から不規則な垂れを描く。"],
[146,"マーブリング文字","物質","液体の模様を文字内に封じ込める。","渦の強さ","色の変化","湾曲した周期模様と色相変換。"],
[174,"文字の流砂","物質","形を支える粒状部分が下方に沈下していく。","沈下量","粒度","文字の各粒子を柱ごとに順次下へ移動。"],
[175,"文字の霜結晶","物質","輪郭周辺に枝分かれする霜を生成する。","枝長","分岐密度","境界から二段の結晶枝を描く。"],
[176,"文字の鉱石断面","物質","字形の内部を不均一な地層模様に変える。","層密度","色幅","位置に応じた不規則な層状パターン。"],
[203,"文字の砂丘","物質","文字粒子が風向きに沿って層を形成する。","風速","砂粒密度","方向を持つ粒子の堆積風表現。"],
[232,"文字の打ち抜きカード","物質","カードの面に字形の開口部を作る。","カード幅","影の深さ","背景と字形の切り抜きをずらして重ねる。"],
[233,"文字のテクスチャ転写","物質","入力文字を繰り返し模様から切り抜く。","模様サイズ","模様の回転","回転格子模様を字形マスク内で描画。"],
[234,"文字の結露","物質","文字像の上に微小な水滴が成長する。","水滴密度","成長速度","マスク内の水滴を時間で拡大する。"],
[286,"陶器の釉薬文字","物質","文字表面に釉薬の濃淡とひび風の模様を作る。","釉薬の濃さ","ひびの密度","距離場の濃淡と不規則なセル境界。"],
[287,"文字の砂紋","物質","流れによって堆積した砂の筋で字形を構成する。","筋の間隔","風向き","方向性のある周期的な流線テクスチャ。"],
[288,"文字の毛羽立ち","物質","輪郭の周囲を短い繊維が覆う。","繊維長","繊維密度","境界から方向がばらつく細線を伸ばす。"],
[289,"文字の泡膜","物質","文字を大小の泡と透明な膜で表す。","泡サイズ","膜の透明度","マスク点から選んだ円を透過・反射風に描画。"],
[290,"文字の酸化皮膜","物質","文字に色のむらと酸化した微細な模様を加える。","色むら","酸化強度","低周波の濃度場と粒状ノイズ。"],
[291,"文字の漆塗り","物質","深い地色と鋭い表面反射を持つ文字を描く。","光沢幅","反射方向","二つの方向光帯による視覚的な近似。"],
[292,"文字の鉛筆デッサン","物質","文字を何本もの鉛筆の擦過線で描く。","筆圧","ストローク角度","濃度と方向の異なる線を字形内に配置。"],
[293,"文字の版ずれ印刷","物質","二色の印刷版がわずかにずれて重なる。","見当ずれ","色の重なり","二色のマスク像を乗算風に合成。"],
[294,"文字の火花飛散","物質","文字の輪郭から短い発光粒子が飛ぶ。","飛散強度","粒子量","輪郭起点の短寿命の弾道軌跡。"],
[295,"文字の彫刻工具痕","物質","一定方向の細い削り痕が文字面に刻まれる。","工具間隔","切削方向","回転した周期的な切削線を字形に限定。"],
[296,"文字のクロスステッチ","物質","文字を交差する糸の集合として描く。","縫い目サイズ","糸の太さ","字形の格子標本をX字の線へ変換。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 36:{let ang=b*TAU,dx=Math.cos(ang)*(1+a*13),dy=Math.sin(ang)*(1+a*13);whole(CX+dx,CY+dy,1,0,.68,'#050807');whole(CX-dx,CY-dy,1,0,.8,'#f6f1d5');whole(CX,CY,1,0,1,bg());whole(CX,CY,1,0,.14,ink())}break;

case 37:{let n=4+Math.floor(a*30),angle=b*TAU;for(let i=n;i>0;i--)whole(CX+Math.cos(angle)*i,CY+Math.sin(angle)*i,1,0,.12,ink());whole()}break;

case 58:{let gap=3+a*11;for(let p of pts){let ix=Math.floor(p.x/gap),iy=Math.floor(p.y/gap),fx=p.x%gap/gap,fy=p.y%gap/gap;if((ix+iy)%2===0?fx<b*.7+.15:fy<b*.7+.15){ctx.globalAlpha=.48+((ix+iy)%2)*.4;dot(p.x,p.y,step*.72)}}}break;

case 62:{for(let p of pts){ctx.globalAlpha=.72;dot(p.x,p.y,step*.65)}for(let i=0;i<edges.length;i++){let p=edges[i],r=rand(i+8)*a*20,q=rand(i+3)*TAU;ctx.globalAlpha=.04+b*.22;dot(p.x+Math.cos(q)*r,p.y+Math.sin(q)*r,1+a*rand(i+7)*4)}}break;

case 63:for(let i=0;i<pts.length;i++){let p=pts[i],noise=(Math.sin(p.x/(3+b*21))*Math.cos(p.y/(4+b*26))+1)/2;ctx.globalAlpha=clamp(1-a*(noise*.8+rand(i)*.65));if(rand(i+20)>a*noise*.45)dot(p.x,p.y,step*.76)}break;

case 66:for(let i=0;i<edges.length;i++){if(rand(i)>.1+b*.9)continue;let p=edges[i],j=Math.floor(p.y/step)*gw+Math.floor(p.x/step),dx=(grid[j+1]||0)-(grid[j-1]||0),dy=(grid[j+gw]||0)-(grid[j-gw]||0),n=Math.max(1,Math.hypot(dx,dy)),r=2+a*13;ctx.globalAlpha=.45+.5*rand(i);line(p.x-dx/n*r,p.y-dy/n*r,p.x+dx/n*r*.5,p.y+dy/n*r*.5)}break;

case 109:for(let p of pts){let dx=p.x-CX,dy=p.y-CY,q=Math.hypot(dx*.55,dy)+(Math.sin(dx*.034)*b*17);if(((q*(.15+a*.8))%TAU)<3.2)dot(p.x,p.y,step*.72)}break;

case 110:for(let p of pts){let dx=p.x-CX,dy=p.y-CY,r=Math.hypot(dx*.28+fs*.85,dy)+Math.sin(p.y*.05+p.x*.014)*b*11;ctx.globalAlpha=.24+.76*Math.pow(.5+.5*Math.cos(r*(.15+a*.6)),2);dot(p.x,p.y,step*.75)}break;

case 111:{let ang=a*Math.PI,co=Math.cos(ang),si=Math.sin(ang);for(let i=0;i<pts.length;i++){let p=pts[i],u=p.x*co+p.y*si,ref=.5+.5*Math.sin(u*.025+t*.45),noise=rand(Math.floor(u*2));ctx.globalAlpha=.22+.78*clamp(ref*b+noise*(1-b));dot(p.x,p.y,step*.75)}}break;

case 112:{let gap=8+a*30;for(let p of pts){let gx=p.x/gap,gy=p.y/gap,cx=Math.floor(gx),cy=Math.floor(gy),fx=gx-cx,fy=gy-cy,k=.045+b*.14;if(Math.min(fx,1-fx,fy,1-fy,Math.abs(fx-fy)*.7)>k){ctx.fillStyle='hsl('+Math.round(rand(cx*131+cy*377+(fx>fy?1:0))*360)+',62%,'+Math.round(45+rand(cx+cy)*23)+'%)';dot(p.x,p.y,step*.75)}}}break;

case 114:{for(let i=0;i<pts.length;i+=2){let p=pts[i],q=(t*(.18+b*.9)+rand(i+73))%1,x=p.x+Math.sin(i+t)*q*a*W*.14,y=p.y-q*H*.35;ctx.globalAlpha=.1+(1-q)*.22;dot(x,y,step*.65+q*a*9)}ctx.globalAlpha=.7;for(let i=0;i<pts.length;i+=4)dot(pts[i].x,pts[i].y,step*.5)}break;

case 140:{let n=9;for(let i=0;i<n;i++){let u=i/(n-1)-.5;whole(CX+u*b*W*.15,CY+u*b*H*.08,1,0,.07+a*.13,'#78cfe1')}whole(CX,CY,1,0,.2+a*.3,'#c9e8e8')}break;

case 141:{let q=(t*(.05+b*.48))%1;for(let p of pts){let light=Math.exp(-Math.pow((p.x/W+p.y/H*.32-q*1.32)/(.03+a*.22),2));ctx.fillStyle='hsl('+Math.round(38+light*14)+', '+Math.round(43+light*47)+'%, '+Math.round(26+p.d*2+light*54)+'%)';dot(p.x,p.y,step*.76)}}break;

case 142:{for(let i=0;i<pts.length;i++){let p=pts[i];if(rand(i)>b*.58){ctx.globalAlpha=.28+a*.7*rand(i+2);dot(p.x+(rand(i+10)-.5)*b*step,p.y+(rand(i+11)-.5)*b*step,step*.65)}}for(let i=0;i<edges.length;i+=3){let p=edges[i];ctx.globalAlpha=.16;dot(p.x+(rand(i+8)-.5)*a*15,p.y+(rand(i+5)-.5)*a*15,.6)}}break;

case 143:{let n=3+Math.floor(a*16),w=W/n;for(let p of pts){let i=Math.floor(p.x/w),dx=(rand(i)-.5)*b*32,dy=(rand(i+4)-.5)*b*60;ctx.globalAlpha=.3;dot(p.x+dx+3,p.y+dy+4,step*.76);ctx.globalAlpha=.8+rand(i+8)*.2;dot(p.x+dx,p.y+dy,step*.67)}}break;

case 144:{let u=clamp(a*(.45+.55*Math.sin(t*(.1+b*2))**2));for(let i=0;i<pts.length;i++){let p=pts[i],r=rand(i);if(r<u){ctx.globalAlpha=1-u*.65;dot(p.x+Math.sin(i)*u*35,p.y+u*u*H*.38*(.4+rand(i+5)),step*.54)}else{ctx.globalAlpha=1;dot(p.x,p.y,step*.7)}}}break;

case 145:{for(let p of pts)dot(p.x,p.y,step*.72);let last=new Map();for(let p of pts){let x=Math.floor(p.x/step);if(!last.has(x)||last.get(x).y<p.y)last.set(x,p)}for(let [x,p] of last){if(rand(x)<b*.26){let len=a*H*.31*(.25+rand(x+8)),width=1+b*3;ctx.globalAlpha=.7;ctx.lineWidth=width;line(p.x,p.y,p.x+Math.sin(x)*2,p.y+len);dot(p.x+Math.sin(x)*2,p.y+len,width*.8)}}}break;

case 146:{for(let p of pts){let q=Math.sin(p.x*.057+Math.sin(p.y*.041+t*.3)*a*5)+Math.cos(p.y*.043+Math.sin(p.x*.026)*a*5),u=(q+2)/4;ctx.fillStyle='hsl('+Math.round((170+u*b*240)%360)+',70%,'+Math.round(28+u*49)+'%)';dot(p.x,p.y,step*.73)}}break;

case 174:{let q=(t*.25)%1;for(let i=0;i<pts.length;i++){let p=pts[i],u=clamp(a*(q+.3)*rand(Math.floor(p.x/step))),x=p.x+(rand(i)-.5)*b*step*3,y=mix(p.y,H-step*(1+rand(i)*18),u);ctx.globalAlpha=.5+rand(i+2)*.5;dot(x,y,Math.max(.5,step*(.35+b*.65)))}}break;

case 175:{whole(CX,CY,1,0,.18);for(let i=0;i<edges.length;i+=Math.max(1,Math.floor(7-b*6))){let p=edges[i],q=rand(i)*TAU,r=2+a*18,x=p.x+Math.cos(q)*r,y=p.y+Math.sin(q)*r;ctx.globalAlpha=.55;line(p.x,p.y,x,y);for(let ang of [-.7,.7])line(x,y,x+Math.cos(q+ang)*r*.55,y+Math.sin(q+ang)*r*.55)}}break;

case 176:for(let p of pts){let q=Math.sin(p.y*(.05+a*.4)+Math.sin(p.x*.03)*3+Math.cos(p.x*.09)*.5),u=(q+1)/2;ctx.fillStyle='hsl('+Math.round(20+u*b*190)+', '+Math.round(24+b*56)+'%, '+Math.round(26+u*49)+'%)';dot(p.x,p.y,step*.72)}break;

case 203:for(let i=0;i<pts.length;i++){let p=pts[i];if(rand(i)<.25+b*.75){let u=rand(i+9)*a,shift=u*W*.11*(.6+.4*Math.sin(t*.5+i*.01));ctx.globalAlpha=.55;dot(p.x+shift,p.y+u*H*.13,step*.65)}}break;

case 232:{let w=W*(.75+a*.2),h=Math.max(fs*1.5,H*.4);ctx.fillStyle='#101413';ctx.fillRect(CX-w/2+b*15,CY-h/2+b*18,w,h);ctx.fillStyle=ink();ctx.fillRect(CX-w/2,CY-h/2,w,h);whole(CX,CY,1,0,1,bg());ctx.globalAlpha=.22;ctx.strokeStyle=bg();ctx.strokeRect(CX-w/2+6,CY-h/2+6,w-12,h-12)}break;

case 233:{let size=4+a*22,q=b*TAU,co=Math.cos(q),si=Math.sin(q);for(let p of pts){let x=p.x*co+p.y*si,y=-p.x*si+p.y*co,u=((x%size)+size)%size,v=((y%size)+size)%size;if((u<size*.42)!==(v<size*.42)){ctx.globalAlpha=.95;dot(p.x,p.y,step*.73)}else{ctx.globalAlpha=.12;dot(p.x,p.y,step*.45)}}}break;

case 234:for(let i=0;i<pts.length;i++){let p=pts[i];if(rand(i)<.12+a*.5){let r=.6+((t*(.12+b*.55)+rand(i+1))%1)*step*1.7;ctx.globalAlpha=.45+.45*rand(i+5);dot(p.x,p.y,r);ctx.globalAlpha=.65;ctx.fillStyle='#ffffff';dot(p.x-r*.25,p.y-r*.3,.5);ctx.fillStyle=ink()}}break;

case 286:{let gap=8+(1-b)*33;for(let p of pts){let cx=Math.floor(p.x/gap),cy=Math.floor(p.y/gap),u=p.x/gap-cx,v=p.y/gap-cy,crack=Math.min(u,1-u,v,1-v)<.06+b*.06;ctx.fillStyle=crack?'#32494c':'hsl('+Math.round(175+rand(cx*39+cy*23)*30)+', '+Math.round(24+a*60)+'%, '+Math.round(40+Math.min(12,p.d)*2+rand(cx+cy)*18)+'%)';dot(p.x,p.y,step*.75)}}break;

case 287:{let q=b*TAU,co=Math.cos(q),si=Math.sin(q);for(let p of pts){let x=p.x*co+p.y*si,y=-p.x*si+p.y*co,v=Math.sin(x*(.15+a*.65)+Math.sin(y*.045)*2.1);ctx.fillStyle='hsl(36,45%,'+Math.round(42+v*20)+'%)';dot(p.x,p.y,step*.72)}}break;

case 288:{ctx.globalAlpha=.55;for(let p of pts)dot(p.x,p.y,step*.63);for(let i=0;i<edges.length;i++){if(rand(i)>.15+b*.85)continue;let p=edges[i],q=rand(i+5)*TAU,r=1+a*15;ctx.globalAlpha=.25+.6*rand(i+7);line(p.x,p.y,p.x+Math.cos(q)*r,p.y+Math.sin(q)*r)}}break;

case 289:{let stride=2+Math.floor(a*9),r=step*(1+a*1.6);for(let i=0;i<pts.length;i+=stride){let p=pts[i],sz=r*(.3+rand(i)*.7);ctx.globalAlpha=.15+b*.5;ctx.beginPath();ctx.arc(p.x,p.y,sz,0,TAU);ctx.stroke();ctx.globalAlpha=.5;dot(p.x-sz*.3,p.y-sz*.35,Math.max(.3,sz*.15))}}break;

case 290:for(let i=0;i<pts.length;i++){let p=pts[i],v=(Math.sin(p.x*.04+Math.cos(p.y*.06)*3)+1)/2,u=clamp(v*a+rand(i)*b*.65);ctx.fillStyle='hsl('+Math.round(25+u*156)+','+Math.round(35+u*35)+'%,'+Math.round(27+u*35)+'%)';dot(p.x,p.y,step*.73)}break;

case 291:{let angle=b*TAU;for(let p of pts){let u=(p.x-CX)*Math.cos(angle)+(p.y-CY)*Math.sin(angle),v=Math.exp(-Math.pow(u/(7+a*70),2)),w=Math.exp(-Math.pow((u-fs*.25)/(3+a*16),2));ctx.fillStyle='hsl(8,65%,'+Math.round(20+v*32+w*32)+'%)';dot(p.x,p.y,step*.73)}}break;

case 292:{let q=b*Math.PI;for(let i=0;i<pts.length;i+=2){let p=pts[i],r=(2+a*7)*(.4+rand(i)),theta=q+(rand(i+6)-.5)*.35;ctx.globalAlpha=.12+a*.72*rand(i+4);ctx.lineWidth=.5+rand(i)*.7;line(p.x-Math.cos(theta)*r,p.y-Math.sin(theta)*r,p.x+Math.cos(theta)*r,p.y+Math.sin(theta)*r)}}break;

case 293:{let d=a*W*.065,angle=b*TAU;whole(CX+Math.cos(angle)*d,CY+Math.sin(angle)*d,1,0,.75,'#dc8761');ctx.globalCompositeOperation='multiply';whole(CX-Math.cos(angle)*d,CY-Math.sin(angle)*d,1,0,.85,'#53bdd0');ctx.globalCompositeOperation='source-over';whole(CX,CY,1,0,.22,ink())}break;

case 294:{whole(CX,CY,1,0,.55);for(let i=0;i<edges.length;i++){if(rand(i)>b*.28)continue;let p=edges[i],q=(t*(.4+rand(i+4))+rand(i+5))%1,vx=(rand(i+6)-.5)*a*W*.3,vy=-rand(i+8)*a*H*.35,x=p.x+vx*q,y=p.y+vy*q+q*q*a*H*.15;ctx.globalAlpha=(1-q)*.9;ctx.strokeStyle='#ffbb56';line(x,y,x-vx*.045,y-vy*.045);dot(x,y,1)}}break;

case 295:{let gap=3+a*14,q=b*TAU,co=Math.cos(q),si=Math.sin(q);for(let p of pts){let x=p.x*co+p.y*si,v=((x%gap)+gap)%gap;ctx.globalAlpha=v<gap*.12?.22:.92;dot(p.x,p.y,step*.75)}}break;

case 296:{let gap=5+Math.floor(a*18);ctx.lineWidth=.5+b*2;for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;let r=gap*.4;ctx.globalAlpha=.85;line(x-r,y-r,x+r,y+r);ctx.globalAlpha=.5;line(x-r,y+r,x+r,y-r)}}break;

 }
});

// 1542 redraws 144: paper has an edge, and a sheet under it.
registerTechniques([[1541,'ずらした切り紙','物質','斜めに切り分けた題字の紙片が、下の紙から少しずつずれる。','切り片数','重ねのずれ','題字を斜めの線で切り、下の紙を薄い色で、上の紙片を文字色で描く。']],function(a,b,CX,CY){
 const n=3+Math.round(a*6),wide=Math.min(W*.96,mc.measureText(word()).width+fs*.3),far=fs*1.6,off=fs*(.03+.17*b);
 const cut=Array.from({length:n+1},(_,i)=>{const end=!i||i===n,x=CX-wide/2+wide*(i+(end?0:(rand(i+11)-.5)*.5))/n,lean=end?0:(rand(i+31)-.5)*fs*.7;return [x-lean-(i?0:far),x+lean+(i===n?far:0)]});
 whole(CX+off*.45,CY+off*.55,1,0,.34);
 for(let i=0;i<n;i++){
  const way=i%2?1:-1,swing=.82+.18*Math.sin(t*.7+rand(i+5)*TAU),dx=(rand(i+51)-.5)*off*.7*swing,dy=way*off*(.35+.65*rand(i+71))*swing,x=(cut[i][0]+cut[i+1][1])/2;
  ctx.save();ctx.translate(x+dx,CY+dy);ctx.rotate(way*.05*b*(.4+rand(i+91))*swing);ctx.translate(-x,-CY);
  ctx.beginPath();ctx.moveTo(cut[i][0],CY-far);ctx.lineTo(cut[i+1][0],CY-far);ctx.lineTo(cut[i+1][1],CY+far);ctx.lineTo(cut[i][1],CY+far);ctx.closePath();ctx.clip();whole();ctx.restore();
 }
});
