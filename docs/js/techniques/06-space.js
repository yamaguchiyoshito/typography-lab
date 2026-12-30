// 空間 — register stable zero-based IDs.
registerTechniques([
[22,"文字の地形化","空間","文字の内部に等高線と高低差を生む。","標高","等高線密度","距離場から等高線を描画。"],
[24,"文字の軌道運動","空間","文字が異なる楕円軌道を周回する。","公転速度","離心率","文字ごとに位相の異なる楕円軌道。"],
[25,"文字の断層化","空間","文字が層に分かれて横方向にずれる。","層数","変位量","水平断層ごとに文字画像を変位。"],
[26,"文字の視点依存変形","空間","視点によって文字が圧縮・透視変形する。","視点角","遠近強度","透視投影の近似をストリップごとに適用。"],
[40,"極座標変換","空間","直交する文字画像を円環へ変換する。","円環半径","展開角","文字点の直交座標から極座標への写像。"],
[41,"螺旋配置","空間","文字列を螺旋の軌道上に配置する。","巻き数","半径","文字をアルキメデス螺旋上に並べる。"],
[59,"リボン文字","空間","文字列を捻れた帯の上に沿わせる。","ねじれ量","波の速度","文字ごとの水平方向圧縮と上下変位による擬似立体。"],
[67,"文字の浮彫り地形","空間","文字を高さ場として斜めから眺める。","高さ","視点角","文字マスクの距離場を高さに変換し投影。"],
[68,"文字の折り紙化","空間","文字を折れ曲がる紙面として投影する。","折り数","折り角度","交互の斜面をもつ帯状の投影。"],
[84,"文字の遠近配列","空間","文字を消失点へ向かって連続的に縮小する。","奥行き","消失点の高さ","透視投影の近似による文字列配置。"],
[85,"文字の球面投影","空間","文字が球体表面に貼り付いたように見える。","球面曲率","回転速度","球面座標の正面投影による点群変換。"],
[102,"文字の等値面","空間","文字の高さ場を段階的な等値領域に切る。","等値レベル","段差","距離場の量子化と段階的な立体投影。"],
[103,"アイソメトリック文字","空間","文字を斜めの平面に投影する。","投影角","高さ方向","点群をアフィン変換し立体的な底面を描画。"],
[104,"ボクセル文字","空間","字形を小さな立方体の集合に変換する。","立方体サイズ","奥行き","グリッド内の字形を擬似3D立方体で再構成。"],
[105,"文字の切断面","空間","文字を複数の垂直断面として観察する。","断面数","断面ずれ","垂直ストリップを傾けて奥行き方向に配置。"],
[106,"文字のトーラス投影","空間","文字点群を環状曲面の表面へ写像する。","環半径","管の太さ","トーラス座標を正面へ投影し奥行きで濃淡を付ける。"],
[107,"文字の円柱投影","空間","文字を回転する円柱表面に貼り付ける。","円柱半径","回転速度","横座標を角度へ変換する正面投影。"],
[155,"対数極座標","空間","中心からの距離を対数的に圧縮して展開する。","圧縮量","回転角","対数半径と極角による写像。"],
[156,"円反転変換","空間","円の内外を交換する幾何変換を文字に適用する。","反転半径","中心の位置","中心からの距離の逆数に基づく写像。"],
[157,"双曲面風の歪み","空間","中央と周辺で空間の尺度が異なる文字像を作る。","曲率","横縦比","双曲線関数を使う非線形座標変換。"],
[158,"メビウス帯文字","空間","文字を半回転する輪の帯に貼り付ける。","環の大きさ","ねじれ角","メビウス帯の三次元パラメータを平面に投影。"],
[159,"螺旋面文字","空間","文字を階段状に連なる螺旋面へ配置する。","回転数","高さ","文字点を螺旋の座標へ展開。"],
[222,"斜交座標文字","空間","直交する座標軸を斜交する軸に置き換える。","軸の角度","縦方向倍率","斜交基底への座標変換。"],
[223,"文字の扇面展開","空間","矩形の字形を扇形の面へ展開する。","開き角","半径幅","直交座標から円弧状の区間への写像。"],
[224,"文字の円筒断面スライス","空間","文字を回転方向に分割して断面を並べる。","分割数","断面の回転差","帯ごとに円筒正面投影の位相を変える。"],
[225,"文字の箱の展開図","空間","文字を折りたためる箱の面に配置する。","面の大きさ","展開間隔","正方形六面の展開配置。立体描画ではない。"],
[226,"文字の多視点投影","空間","同じ字形を異なる角度で同時に見せる。","視点数","回転差","複数のアフィン投影を並べる。"],
[227,"文字の影の断面","空間","字形の側面プロファイルを立体の側壁へ投影する。","側壁角度","奥行き","列ごとの占有数を奥行き方向に押し出す。"],
[256,"文字の視差層","空間","遠近の層の文字が視点移動に応じて異なる距離を動く。","層の深さ","視差強度","ポインターの位置に応じた多層平行移動。"],
[258,"二眼視差ペア","空間","左右の視点から見た文字を比較する。","視差距離","奥行きの差","二つの画面に視点差を描く。立体視の保証はない。"],
[259,"文字の遠近トンネル","空間","文字列を通過する門のように奥へ反復する。","遠近の強さ","移動速度","透視縮小された文字の反復。"],
[260,"文字の平行投影列","空間","同じ文字像を複数の斜め投影として并べる。","投影傾き","反復数","せん断の異なる文字を縦に配置。"],
[322,"文字の放射投影断面","空間","中心から見た角度ごとの文字密度を円弧で表す。","角度分割数","半径倍率","角度別の点数を集計。"],
[323,"文字の蛇腹スクリーン","空間","折れ曲がった連続面へ文字を投影する。","折れ面数","視点角","垂直帯ごとに伸縮と陰影を交互に変更。"],
[324,"文字の波板","空間","波打つ曲面に沿って文字が変形する。","波板周期","波の高さ","垂直方向に周期的な凹凸を投影。"],
[325,"文字の格子折り返し","空間","格子ごとに上下左右の反転を切り替える。","格子数","反転率","局所セル座標の反転。"],
[326,"文字のパネル分裂","空間","字形を四角いパネル群に分け空間を広げる。","パネルサイズ","分離距離","セル中心からの並進変換。"],
[352,"文字の輪切り回転","空間","字形の水平断面を互いに異なる角度で回転させる。","輪切り数","回転角度","各帯の中心を軸に独立変換。"],
[353,"文字の放射分割移動","空間","中心から見た扇形の領域ごとに文字を分離する。","扇形数","分離距離","極角による領域分割と放射方向の変位。"],
[354,"文字の円環断層","空間","円環の断片ごとに文字の位相を回転させる。","断層間隔","ずれ角","中心距離による分割と回転。"],
[355,"文字の層別拡大","空間","文字の距離場の深さごとに異なる尺度を与える。","層数","拡大差","内部距離場の量子化と層別相似変換。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 22:for(const p of pts){let interval=1+(1-b)*3,d=p.d;if((d-1)%interval<.82){let off=d*a*7;ctx.globalAlpha=.45+clamp(d/6)*.55;dot(p.x+off*.8,p.y-off,step*.68)}else{ctx.globalAlpha=.09;dot(p.x,p.y,step*.6)}}break;

case 24:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],r=(.18+i/glyphs.length*.25)*W,ry=Math.min(H*.38,r*(1-b*.8)),q=t*(.1+a*1.6)/(1+i*.09)+i*TAU/glyphs.length;ctx.globalAlpha=.14;ctx.beginPath();ctx.ellipse(CX,CY,r,ry,0,0,TAU);ctx.stroke();ctx.globalAlpha=1;glyph(g.ch,CX+Math.cos(q)*r,CY+Math.sin(q)*ry,.65+Math.sin(q)*.25,Math.cos(q)*.2)}break;

case 25:{let n=3+Math.floor(a*30);maskEffect(()=>strips(n,(i)=>[(rand(i)-.5)*W*.34*b+Math.sin(t+i)*b*9,0,1]));}break;

case 26:maskEffect(()=>strips(110,(i,y)=>{let z=(y-CY)/H,angle=(a-.5)*Math.PI*.92+Math.sin(t*.4)*.12,s=Math.max(.1,Math.cos(angle)*(1+z*b*1.6));return [z*Math.sin(angle)*W*.7,0,s]}));break;

case 40:for(let p of pts){let theta=(p.x-CX)/Math.max(1,W)*TAU*(.5+b*1.35)+t*.15,r=Math.min(W,H)*(.12+a*.23)+(p.y-CY)*.7;dot(CX+Math.cos(theta)*r,CY+Math.sin(theta)*r,step*.65)}break;

case 41:{let n=Math.max(1,glyphs.length);for(let i=0;i<n;i++){let u=(i+.5)/n,ang=u*TAU*(.6+a*2.5)+t*.18,r=u*Math.min(W,H)*(.12+b*.34);glyph(glyphs[i].ch,CX+Math.cos(ang)*r,CY+Math.sin(ang)*r,.55,ang+Math.PI/2)}}break;

case 59:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],q=t*(.3+b*3)+i*.72;ctx.save();ctx.translate(g.x,CY+Math.sin(q)*H*a*.19);ctx.scale(Math.max(.12,Math.abs(Math.cos(q*a*2))),1);glyph(g.ch,0,0,.92,Math.sin(q)*a*.22);ctx.restore()}break;


case 67:{let angle=b*1.1;for(let i=0;i<pts.length;i++){let p=pts[i],z=p.d*step*a*4,x=CX+(p.x-CX)*Math.cos(angle)+(p.y-CY)*Math.sin(angle)*.3,y=CY+(p.y-CY)*.65-z;ctx.globalAlpha=.32+clamp(p.d/7)*.68;dot(x,y,step*.65)}}break;

case 68:{let n=2+Math.floor(a*10),w=W/n;for(let p of pts){let col=Math.floor(p.x/w),u=(p.x%w)/w,offset=(col%2?1-u:u)*b*H*.16;ctx.globalAlpha=col%2?.45:1;dot(p.x,p.y+offset-H*b*.08,step*.75)}}break;

case 84:{let n=glyphs.length;for(let i=n-1;i>=0;i--){let u=i/Math.max(1,n-1),r=1/(1+u*a*5);glyph(glyphs[i].ch,CX+(u-.5)*W*.78,CY+(b-.5)*H*.55*u,r,0,.3+.7*r)}}break;

case 85:{let r=Math.min(W,H)*.38,ang=t*(.1+b*.7);for(let p of pts){let lon=(p.x-CX)/W*Math.PI*(.5+a*1.5)+ang,lat=(p.y-CY)/H*Math.PI*1.1,z=Math.cos(lon)*Math.cos(lat);if(z>0){ctx.globalAlpha=.25+z*.75;dot(CX+r*Math.sin(lon)*Math.cos(lat),CY+r*Math.sin(lat),step*.78)}}}break;

case 102:{let levels=2+Math.floor(a*8);for(let p of pts){let k=Math.floor(p.d/Math.max(1,8/levels)),z=k*b*6;ctx.globalAlpha=.25+clamp(k/levels)*.75;dot(p.x+z*.8,p.y-z,step*.7)}}break;

case 103:{let angle=.15+a*.8;for(let k=3;k>=0;k--){ctx.globalAlpha=k?.16:1;for(let i=0;i<pts.length;i++){let p=pts[i],x=p.x-CX,y=p.y-CY;dot(CX+x*Math.cos(angle)-y*Math.sin(angle),CY+x*Math.sin(angle)*.5+y*Math.cos(angle)*.5+k*b*5,step*.68)}}}break;

case 104:{let gap=6+Math.floor(a*15),r=gap*.48;for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;let d=1+b*r;ctx.globalAlpha=.55;ctx.beginPath();ctx.moveTo(x-r,y-r);ctx.lineTo(x,y-r-d);ctx.lineTo(x+r,y-r);ctx.lineTo(x,y);ctx.closePath();ctx.fill();ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x-r,y-r);ctx.lineTo(x,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath();ctx.fill();ctx.globalAlpha=.36;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+r,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.closePath();ctx.fill()}}break;

case 105:{let n=2+Math.floor(a*20),w=W/n;for(let p of pts){let i=Math.floor(p.x/w),u=p.x%w;ctx.globalAlpha=.35+(i%2)*.65;dot(i*w+u*(.35+b*.55),p.y+(i%2?b*H*.11:-b*H*.11)+u*b*.3,step*.7)}}break;

case 106:{let R=Math.min(W,H)*(.17+a*.17),r=Math.min(W,H)*(.035+b*.13);for(let p of pts){let u=(p.x-CX)/W*TAU*1.3+t*.15,v=(p.y-CY)/Math.max(1,fs)*TAU,z=r*Math.sin(v);ctx.globalAlpha=.35+.65*(.5+.5*z/r);dot(CX+(R+r*Math.cos(v))*Math.cos(u),CY+(R+r*Math.cos(v))*Math.sin(u)*.7-z*.45,step*.65)}}break;

case 107:{let r=Math.min(W,H)*(.18+a*.29);for(let p of pts){let q=(p.x-CX)/W*TAU*1.2+t*(.07+b*.65),z=Math.cos(q);if(z>0){ctx.globalAlpha=.25+.75*z;dot(CX+Math.sin(q)*r,p.y,step*.72)}}ctx.globalAlpha=.18;line(CX-r,H*.2,CX-r,H*.8);line(CX+r,H*.2,CX+r,H*.8)}break;

case 155:{let r=Math.min(W,H)*.42,k=1+a*9;for(let p of pts){let dx=p.x-CX,dy=p.y-CY,d=Math.hypot(dx,dy)/Math.max(1,W*.5),ang=Math.atan2(dy,dx)+b*TAU;let nr=r*Math.log1p(d*k)/Math.log1p(k);dot(CX+Math.cos(ang)*nr,CY+Math.sin(ang)*nr,step*.65)}}break;

case 156:{let x0=W*(.2+b*.6),r=Math.min(W,H)*(.12+a*.25);for(let p of pts){let dx=p.x-x0,dy=p.y-CY,d=Math.max(4,dx*dx+dy*dy),f=r*r/d,x=x0+dx*f,y=CY+dy*f;if(x>0&&x<W&&y>0&&y<H)dot(x,y,step*.65)}ctx.globalAlpha=.2;ctx.beginPath();ctx.arc(x0,CY,r,0,TAU);ctx.stroke()}break;

case 157:{let k=.3+a*2.9;for(let p of pts){let dx=(p.x-CX)/(W*.5),dy=(p.y-CY)/(H*.5),x=Math.sinh(dx*k)/Math.sinh(k),y=Math.tanh(dy*k)/Math.tanh(k);dot(CX+x*W*.45,CY+y*H*(.3+b*.2),step*.7)}}break;

case 158:{let r=Math.min(W,H)*(.16+a*.24);for(let p of pts){let u=(p.x-CX)/W*TAU*1.25+t*.15,v=(p.y-CY)/Math.max(1,fs)*r*.36,q=u*.5+b*TAU,rr=r+v*Math.cos(q),z=v*Math.sin(q);ctx.globalAlpha=.5+.5*Math.cos(u*.5)**2;dot(CX+rr*Math.cos(u),CY+rr*Math.sin(u)*.65-z,step*.68)}}break;

case 159:{let turns=.5+a*2.5;for(let p of pts){let u=(p.x-CX)/W*TAU*turns+t*.18,r=Math.min(W,H)*(.23+(p.y-CY)/H*.6),z=u/TAU*H*b*.23;dot(CX+Math.cos(u)*r,CY+Math.sin(u)*r*.5-z,step*.68)}}break;

case 222:{let q=(a-.5)*2.2;for(let p of pts){let x=p.x-CX,y=p.y-CY;dot(CX+x+Math.sin(q)*y,CY+y*Math.cos(q)*(.5+b),step*.69)}}break;

case 223:{let span=.5+a*4.7,r=Math.min(W,H)*(.16+b*.24);for(let p of pts){let q=(p.x-CX)/W*span-Math.PI/2,rr=r+(p.y-CY)*(.6+b*.6);dot(CX+Math.cos(q)*rr,CY+r*.48+Math.sin(q)*rr,step*.7)}}break;

case 224:{let n=2+Math.floor(a*10),w=W/n,r=W*.37;for(let p of pts){let k=Math.floor(p.x/w),q=(p.x-CX)/W*Math.PI*1.4+k*b*.15+t*.16,z=Math.cos(q);if(z>0){ctx.globalAlpha=.3+.7*z;dot(CX+Math.sin(q)*r,p.y+(k-n/2)*b*5,step*.7)}}}break;

case 225:{let size=Math.min(W/5,H/4)*(.55+a*.42),gap=b*size*.15;let faces=[[0,0],[1,0],[2,0],[3,0],[1,-1],[1,1]];for(let i=0;i<faces.length;i++){let [x,y]=faces[i],X=CX+(x-1.5)*(size+gap),Y=CY+y*(size+gap);ctx.globalAlpha=.25;ctx.strokeRect(X-size/2,Y-size/2,size,size);ctx.globalAlpha=1;glyph(word(),X,Y,Math.min(.7,size/(W*.85)),0,.9)}}break;

case 226:{let n=2+Math.floor(a*5),cols=Math.min(3,n),rows=Math.ceil(n/cols),w=W/cols,h=H/rows;for(let i=0;i<n;i++){let q=(i-(n-1)/2)*b*.6;ctx.save();ctx.translate((i%cols+.5)*w,(Math.floor(i/cols)+.5)*h);ctx.scale(Math.max(.2,Math.abs(Math.cos(q))),1);glyph(word(),0,0,.84/cols,Math.sin(q)*.24,.95);ctx.restore()}}break;

case 227:{let n=gw,q=a*Math.PI*.8;for(let x=0;x<n;x++){let count=rectCount(x,0,1,gh),h=count*step*.32*b,px=CX+(x/n-.5)*W*.75;ctx.globalAlpha=.35+.35*clamp(count/15);line(px,CY,px+Math.cos(q)*h,CY-Math.sin(q)*h);ctx.globalAlpha=.95;dot(px+Math.cos(q)*h,CY-Math.sin(q)*h,step*.63)}}break;

case 256:{let m=pointer||{x:CX+Math.sin(t*.5)*W*.25,y:CY},n=3+Math.floor(a*8);for(let i=0;i<n;i++){let z=i/(n-1),dx=(m.x-CX)*b*z*.5,dy=(m.y-CY)*b*z*.3;whole(CX+dx,CY+dy,.68+z*.35,0,.10+.55*z)}}break;

case 258:{let d=W*(.02+a*.09),half=W*.24;for(let side of [-1,1]){let cx=CX+side*half;ctx.save();ctx.translate(cx,CY);ctx.strokeStyle=ink();ctx.globalAlpha=.23;ctx.strokeRect(-W*.21,-H*.27,W*.42,H*.54);for(let i=0;i<glyphs.length;i++){let g=glyphs[i],z=(i+1)/glyphs.length;glyph(g.ch,(g.x-CX)*.42+side*d*(.2+b*.8*z),0,.44)}ctx.restore()}}break;

case 259:{let n=10,phase=(t*(.08+b*.6))%1;for(let i=n-1;i>=0;i--){let z=(i+phase)/n,r=1/(1+a*z*6);whole(CX,CY,r,0,.15+(1-z)*.6);ctx.globalAlpha=.18;ctx.strokeRect(CX-W*.45*r,CY-H*.36*r,W*.9*r,H*.72*r)}}break;

case 260:{let n=2+Math.floor(b*5);for(let i=0;i<n;i++){let q=(i-(n-1)/2)*a*.45;ctx.save();ctx.translate(CX,CY+(i-(n-1)/2)*H*.75/n);ctx.transform(1,0,q,1,0,0);glyph(word(),0,0,Math.min(.7,H*.7/n/fs),0,.85);ctx.restore()}}break;

case 322:{let n=12+Math.floor(a*64),freq=new Uint32Array(n);for(let p of pts){let q=(Math.atan2(p.y-CY,p.x-CX)+TAU)%TAU;freq[Math.floor(q/TAU*n)]++}let peak=Math.max(1,...freq),r0=Math.min(W,H)*.1;for(let i=0;i<n;i++){let q=(i+.5)*TAU/n,r=r0+freq[i]/peak*Math.min(W,H)*(.15+b*.3);ctx.globalAlpha=.3+.7*freq[i]/peak;line(CX+Math.cos(q)*r0,CY+Math.sin(q)*r0,CX+Math.cos(q)*r,CY+Math.sin(q)*r)}}break;

case 323:{let n=2+Math.floor(a*12),w=W/n;for(let p of pts){let i=Math.floor(p.x/w),u=p.x%w,f=i%2?.35+b*.65:1-b*.65;ctx.globalAlpha=i%2?.45:1;dot(i*w+u*f,p.y+(i%2?1:-1)*b*H*.07,step*.72)}}break;

case 324:for(let p of pts){let k=.015+a*.08,q=Math.sin(p.x*k+t*.45);ctx.globalAlpha=.5+.5*(q+1)/2;dot(p.x,p.y+q*b*H*.10,step*.72)}break;

case 325:{let n=3+Math.floor(a*10),w=W/n,h=H/n;for(let p of pts){let x=Math.floor(p.x/w),y=Math.floor(p.y/h),xx=p.x%w,yy=p.y%h;if(rand(x+y*n)<b){if((x+y)%2)xx=w-xx;else yy=h-yy}dot(x*w+xx,y*h+yy,step*.68)}}break;

case 326:{let gap=20+a*70;for(let p of pts){let x=Math.floor(p.x/gap),y=Math.floor(p.y/gap),cx=(x+.5)*gap,cy=(y+.5)*gap,dx=(cx-CX)*b*.28,dy=(cy-CY)*b*.42;dot(p.x+dx,p.y+dy,step*.72)}}break;

case 352:{let n=2+Math.floor(a*12),h=H/n;for(let p of pts){let i=Math.floor(p.y/h),q=(i-(n-1)/2)*b*.11,c=Math.cos(q),s=Math.sin(q),dx=p.x-CX,dy=p.y-(i+.5)*h;dot(CX+dx*c-dy*s,(i+.5)*h+dx*s+dy*c,step*.69)}}break;

case 353:{let n=3+Math.floor(a*12);for(let p of pts){let q=(Math.atan2(p.y-CY,p.x-CX)+TAU)%TAU,i=Math.floor(q/TAU*n),ang=(i+.5)*TAU/n,r=b*Math.min(W,H)*.14;dot(p.x+Math.cos(ang)*r,p.y+Math.sin(ang)*r,step*.67)}}break;

case 354:{let gap=8+a*55;for(let p of pts){let dx=p.x-CX,dy=p.y-CY,r=Math.hypot(dx,dy),q=Math.atan2(dy,dx)+Math.floor(r/gap)*b*.18;dot(CX+Math.cos(q)*r,CY+Math.sin(q)*r,step*.69)}}break;

case 355:{let n=2+Math.floor(a*10);for(let p of pts){let k=Math.min(n-1,Math.floor(p.d*n/8)),f=1+b*k/n*.55;ctx.globalAlpha=.45+.55*k/n;dot(CX+(p.x-CX)*f,CY+(p.y-CY)*f,step*.7)}}break;

 }
});
