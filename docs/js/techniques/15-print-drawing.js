// 印刷・描画 — register stable zero-based IDs.
registerTechniques([
[300,"木版画風文字","印刷・描画","木の繊維の方向に沿った傷を印字へ転写する。","木目の強さ","彫り方向","方向性のある濃淡と欠損を字形内に作る。"],
[301,"銅版彫刻風文字","印刷・描画","細密な平行線の曲がりと密度で字形を描く。","線の細かさ","曲がり量","湾曲した線状テクスチャによる近似。"],
[302,"アクアチント風文字","印刷・描画","腐食した微粒子の面として濃淡を形成する。","粒子の粗さ","腐食の濃さ","セル単位のランダム濃度を字形内へ適用。"],
[303,"メゾチント風文字","印刷・描画","暗い面を削り光が現れるように表現する。","削りの深さ","光の方向","距離場に基づく濃度と細粒の近似。"],
[304,"青写真風文字","印刷・描画","青い感光紙に白い字形と微細な縁を残す。","感光濃度","縁のにじみ","青い色面と字形の明暗を合成。"],
[305,"銀塩写真風文字","印刷・描画","粒状感と周辺減光を持つモノクロの文字像。","粒状感","周辺減光","輝度ノイズと位置依存の減光。"],
[306,"リノカット風文字","印刷・描画","鋭い切り込みを持つ版画の字形に変える。","切り込み深さ","刃の幅","境界を短い三角切片で削る近似。"],
[307,"リソグラフ風ロゼット","印刷・描画","異なる角度の網点を重ねて印刷面を作る。","網点周期","回転差","二色の円形網点を異なる格子に配置。"],
[308,"モノタイプ風文字","印刷・描画","一回限りの転写による圧力のむらを表現する。","圧力むら","転写のずれ","低周波濃度分布による転写の近似。"],
[309,"ドライポイント風文字","印刷・描画","輪郭ににじみを伴う刻線を重ねる。","刻線の長さ","にじみ","輪郭近傍に細長い引っかき線を重ねる。"],
[310,"筆圧グラデーション","印刷・描画","文字の各位置に異なる筆圧を割り当てる。","筆圧差","筆圧の方向","方向性に沿った太さ・濃さの変化。"],
[311,"毛筆の割れ筆","印刷・描画","一本の筆跡が複数の細い筋に分かれる。","割れ本数","筋の乱れ","字形の内部に細い帯の欠損を作る。"],
[312,"ローラー転写文字","印刷・描画","ローラーの一回転ごとに濃度むらが残る。","周期","圧力差","周期的な濃淡帯を字形内へ適用。"],
[313,"スクリーン印刷風文字","印刷・描画","織り目を通ったインクの矩形網目を再現する。","メッシュ間隔","インク透過率","直交格子の開口率で字形を描く。"],
[314,"ポンチ穴文字","印刷・描画","規則的に穿孔された紙を文字型へ切り抜く。","穴間隔","紙の反射","六角格子の孔と周辺の細い縁を重ねる。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 300:{let q=b*TAU,co=Math.cos(q),si=Math.sin(q);for(let i=0;i<pts.length;i++){let p=pts[i],u=p.x*co+p.y*si,v=Math.sin(u*.17+Math.sin((p.y*co-p.x*si)*.035)*3);if(rand(i)>.06+a*.25*(v+1)){ctx.globalAlpha=.45+.55*(1-a*(v+1)/2);dot(p.x,p.y,step*.72)}}}break;

case 301:{let gap=3+a*13;for(let p of pts){let v=p.y+Math.sin(p.x*.016)*b*34+Math.sin(p.x*.032)*b*5;if(((v%gap)+gap)%gap<step*.82){ctx.globalAlpha=.83;dot(p.x,p.y,step*.65)}}}break;

case 302:{let gap=3+a*18;for(let p of pts){let id=Math.floor(p.x/gap)+Math.floor(p.y/gap)*191,q=rand(id);ctx.globalAlpha=clamp(.12+b*.8*q+(1-b)*.35);dot(p.x,p.y,step*(.45+q*.3))}}break;

case 303:{let angle=b*TAU;for(let i=0;i<pts.length;i++){let p=pts[i],q=(p.x-CX)*Math.cos(angle)+(p.y-CY)*Math.sin(angle),light=clamp(.5+q/W+a*.4),v=rand(i)*.3;ctx.fillStyle='rgb('+[1,1,1].map(()=>Math.round(25+light*190+v*35)).join(',')+')';dot(p.x,p.y,step*.72)}}break;

case 304:{ctx.fillStyle='rgb('+[12,Math.round(46+a*38),Math.round(85+a*82)].join(',')+')';ctx.fillRect(0,0,W,H);ctx.fillStyle='#e1edf1';for(let p of pts){ctx.globalAlpha=.85;dot(p.x,p.y,step*.73)}ctx.globalAlpha=.16+b*.27;for(let p of edges)dot(p.x,p.y,step*(.75+b*1.6))}break;

case 305:for(let i=0;i<pts.length;i++){let p=pts[i],v=clamp(1-b*Math.hypot((p.x-CX)/W,(p.y-CY)/H)*1.8),n=(rand(i)-.5)*a*.7,c=Math.round(clamp(v+n)*220);ctx.fillStyle='rgb('+[c,c,c].join(',')+')';dot(p.x,p.y,step*.71)}break;

case 306:{let gap=8+b*18;for(let p of pts){let u=((p.x+p.y*.4)%gap+gap)%gap/gap,cut=p.d<a*4*(1-u);if(!cut)dot(p.x,p.y,step*.72)}}break;

case 307:{let gap=5+a*17,q=b*.9;ctx.globalCompositeOperation='lighter';for(let p of pts){let x=p.x/gap,y=p.y/gap,u=Math.hypot(x-Math.round(x),y-Math.round(y)),xx=(p.x*Math.cos(q)+p.y*Math.sin(q))/gap,yy=(-p.x*Math.sin(q)+p.y*Math.cos(q))/gap,v=Math.hypot(xx-Math.round(xx),yy-Math.round(yy));if(u<.32){ctx.fillStyle='#d87553';dot(p.x,p.y,step*.7)}if(v<.32){ctx.fillStyle='#64b9ce';dot(p.x,p.y,step*.7)}}ctx.globalCompositeOperation='source-over'}break;

case 308:{for(let i=0;i<pts.length;i++){let p=pts[i],q=.5+.5*Math.sin(p.x*.025+Math.sin(p.y*.037)*2);ctx.globalAlpha=.2+.8*(1-a*q);dot(p.x+(rand(i)-.5)*b*step*2,p.y+(rand(i+4)-.5)*b*step*2,step*.73)}}break;

case 309:{whole(CX,CY,1,0,.2);for(let i=0;i<edges.length;i+=2){let p=edges[i],q=rand(i)*TAU,r=2+a*14;ctx.globalAlpha=.3+b*.5;ctx.lineWidth=.5+b*1.8;line(p.x,p.y,p.x+Math.cos(q)*r,p.y+Math.sin(q)*r)}}break;

case 310:{let q=b*TAU;for(let p of pts){let x=(p.x-CX)*Math.cos(q)+(p.y-CY)*Math.sin(q),v=.5+.5*Math.sin(x*.024);ctx.globalAlpha=.45+v*.55;dot(p.x,p.y,step*(.45+a*v*1.15))}}break;

case 311:{let gap=3+(1-a)*12;for(let p of pts){let u=p.x+Math.sin(p.y*.04)*b*6;if(((u%gap)+gap)%gap>gap*.27)dot(p.x,p.y,step*.68)}}break;

case 312:for(let p of pts){let q=.5+.5*Math.cos(p.x*(.025+a*.19)+t*.5);ctx.globalAlpha=1-b*q*.8;dot(p.x,p.y,step*.73)}break;

case 313:{let gap=3+a*14;for(let p of pts){let x=p.x%gap/gap,y=p.y%gap/gap;if(x<.2+b*.63&&y<.2+b*.63){ctx.globalAlpha=.5+b*.5;dot(p.x,p.y,step*.67)}}}break;

case 314:{let gap=6+a*20;for(let p of pts){let row=Math.floor(p.y/(gap*.87)),x=(p.x+row%2*gap*.5)%gap-gap*.5,y=p.y%(gap*.87)-gap*.435,d=Math.hypot(x,y);if(d>gap*.27){ctx.globalAlpha=.65+b*.3;dot(p.x,p.y,step*.75)}else if(d>gap*.22){ctx.globalAlpha=.3+b*.7;dot(p.x,p.y,step*.42)}}}break;

 }
});
