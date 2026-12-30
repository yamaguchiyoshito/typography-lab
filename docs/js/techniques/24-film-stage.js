// 映像・舞台 — register stable zero-based IDs.
registerTechniques([
[570,"文字のエスタブリッシングショット","映像・舞台","環境の中に小さく置かれた本文を広い画角で見せる。","引きの距離","周辺の密度","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[571,"文字のインサートショット","映像・舞台","本文の一文字を別の拡大画面に抜き出す。","注目位置","拡大率","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[572,"文字のマッチカット","映像・舞台","二つの文字列を同じ位置で切り替え形の連続性を作る。","切替位置","画面内の対応位置","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[573,"文字のグラフィックマッチ","映像・舞台","二つの文字列の輪郭を画面中心に重ねて比較する。","形の重なり","サイズ比","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[574,"文字の切り返し構図","映像・舞台","向かい合う文字列を二つの視点から見せる。","画面間隔","対向角","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[575,"文字の視線一致","映像・舞台","文字の視線方向とその先にある対象を別画面で示す。","視線角度","対象位置","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[576,"文字のクロスカッティング","映像・舞台","二つの別の文字列の出来事を交互に提示する。","切替頻度","画面の明暗差","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[577,"文字の並行モンタージュ","映像・舞台","独立した二つの文字の時間進行を並べる。","時間差","画面間隔","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[578,"文字のスプリット・ディオプター風","映像・舞台","前景と遠景の異なる焦点面を同時に見せる。","分割位置","焦点差","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[579,"文字のラックフォーカス","映像・舞台","前後の文字層の焦点を移動させる。","焦点位置","ぼけ量","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[580,"文字のドリーズーム風","映像・舞台","前景文字の大きさを保ったまま背景の遠近感を変える。","接近量","背景の遠近差","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[581,"文字のパン撮影","映像・舞台","横方向へのカメラ旋回を文字のフレーム内移動で模す。","水平移動幅","移動速度","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[582,"文字のティルト撮影","映像・舞台","縦方向のカメラ旋回を模す。","垂直移動幅","移動速度","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[583,"文字のトラッキングショット","映像・舞台","追尾対象の文字を固定し背景の文字を移動させる。","追尾距離","背景流速","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[584,"文字の手持ちカメラ風","映像・舞台","画面全体を小さな不規則な揺れで動かす。","揺れ幅","揺れ周期","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[585,"文字のクレーンショット","映像・舞台","視点の高さに応じた文字と床面の変化を描く。","上昇量","奥行き","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[586,"文字の主観ショット","映像・舞台","観測者の位置によって文字の遠近配置を変える。","視点移動","周辺の歪み","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[587,"文字のアナモフィックフレア風","映像・舞台","明るい文字から水平光条が伸びる。","光条の長さ","輝度","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[588,"文字のビネット","映像・舞台","画面中心から離れるほど暗くなる文字像。","周辺減光の範囲","減光量","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[589,"文字のアイリス開閉","映像・舞台","多角形の絞りで文字の可視領域を開閉する。","開口径","絞り羽根数","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[590,"文字のクロスディゾルブ","映像・舞台","二つの文字列が透過率を変えながら交差する。","交差比率","移動距離","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[591,"文字の斜めワイプ","映像・舞台","斜めの画面境界で二つの文字列を切り替える。","境界位置","境界角度","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[592,"文字のルミナンスキー風","映像・舞台","字形に割り当てた階調を基準に別の文字を露出する。","輝度閾値","境界の柔らかさ","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[593,"文字のマット画合成風","映像・舞台","背景を描いた遠景と前景文字を別々に合成する。","背景の高さ","前景の倍率","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[594,"文字の額縁構図","映像・舞台","手前の開口を通して文字を見る構図。","前景の幅","前景の濃さ","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[595,"文字の逆光シルエット","映像・舞台","明るい背景の前に暗い文字の輪郭を置く。","光源サイズ","光源位置","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[596,"文字の三点照明風","映像・舞台","主光・補助光・輪郭光を文字の濃淡として表す。","主光の角度","補助光比","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[597,"文字の舞台スポット","映像・舞台","円錐の照明が当たる箇所だけ文字が浮かび上がる。","スポット位置","照射範囲","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[598,"文字のゴボ照明","映像・舞台","照明に模様を挿入したようなパターンを文字に重ねる。","投影模様の周期","投影角度","映画・舞台の画面構成をCanvasで模した視覚実験。"],
[599,"文字のカーテン開幕","映像・舞台","左右の幕が開いて中央の文字が現れる。","開幕幅","幕のひだ","映画・舞台の画面構成をCanvasで模した視覚実験。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 570:{let size=.28+(1-a)*.45;for(let i=0;i<8+Math.floor(b*32);i++){let x=W*(.05+.9*rand(i+41)),y=H*(.09+.82*rand(i+103));glyph(glyphs[i%glyphs.length].ch,x,y,.12+rand(i+9)*.2,0,.12)}pageRect(W*.07,H*.09,W*.86,H*.82,.34);whole(CX,CY,size)}break;

case 571:{let n=glyphs.length,k=Math.min(n-1,Math.floor(a*n)),g=glyphs[k];whole(CX,CY+H*.22,.7);pageRect(W*.26,H*.08,W*.48,H*.49,.6);glyph(g.ch,CX,H*.33,1.05+b*1.2);ctx.globalAlpha=.4;line(CX,CY+H*.07,CX+(g.x-CX)*.7,CY+H*.13)}break;

case 572:{let x=CX+(b-.5)*W*.5,u=(t*.35)%1,cut=u<a?word():targetWord;pageText(cut,x,CY,W*.76,.95);pageRect(W*.07,H*.12,W*.86,H*.76,.28);ctx.globalAlpha=.52;line(x-fs*.1,CY-fs*.65,x+fs*.1,CY-fs*.65)}break;

case 573:{whole(CX,CY,1,0,.25+(1-a)*.65);pageText(targetWord,CX+(a-.5)*W*.13,CY,W*.85,.35+b*.8,.25+a*.65,'#79a9bb')}break;

case 574:{let d=W*(.15+a*.15),angle=b*.55;pageRect(CX-d-W*.19,H*.2,W*.38,H*.6,.35);pageRect(CX+d-W*.19,H*.2,W*.38,H*.6,.35);whole(CX-d,CY,.42,-angle);glyph(targetWord,CX+d,CY,.42,angle,1,'#79a9bb')}break;

case 575:{let x=W*.25,y=CY,angle=(a-.5)*1.25,tx=W*(.59+b*.27),ty=y+Math.tan(angle)*(tx-x)*.45;pageText(word(),x,y,W*.36,.5);pageText(targetWord,tx,Math.max(H*.12,Math.min(H*.88,ty)),W*.32,.48,1,'#79a9bb');ctx.globalAlpha=.55;line(x+W*.1,y,tx-W*.1,Math.max(H*.12,Math.min(H*.88,ty)));dot(tx-W*.1,Math.max(H*.12,Math.min(H*.88,ty)),3)}break;

case 576:{let phase=Math.floor(t*(.7+a*6))%2;pageText(phase?targetWord:word(),CX,CY,W*.83,.92,phase?.23+b*.76:1-b*.28);ctx.globalAlpha=.36;for(let i=0;i<2;i++){let x=CX+(i-.5)*W*.12;ctx.fillRect(x-W*.04,H*.82,W*.08,3+(i===phase?4:0))}}break;

case 577:{let gap=H*(.13+b*.22),u=(t*.28)%1,v=(u+a*.83)%1;for(let [str,p,y] of [[word(),u,CY-gap],[targetWord,v,CY+gap]]){pageText(str,W*.19+p*W*.62,y,W*.67,.66);ctx.globalAlpha=.35;line(W*.1,y+fs*.49,W*.9,y+fs*.49);dot(W*.1+p*W*.8,y+fs*.49,3)}}break;

case 578:{let cut=W*(.17+a*.66);for(let g of glyphs){let front=g.x<cut,scale=front?1:.42;let Y=CY+(front?H*.12:-H*.11);if(front||b<.05)glyph(g.ch,g.x,Y,scale,0,1);else for(let j=0;j<7;j++){let u=j*TAU/7;glyph(g.ch,g.x+Math.cos(u)*b*fs*.11,Y+Math.sin(u)*b*fs*.11,scale,0,.24)}}ctx.globalAlpha=.38;line(cut,H*.1,cut,H*.9)}break;

case 579:{let focus=a;for(let [x,y,scale,blur] of [[CX-W*.09,CY-H*.16,.52,focus*b],[CX+W*.09,CY+H*.13,.86,(1-focus)*b]]){let n=blur<.03?1:7;for(let j=0;j<n;j++){let theta=j*TAU/n,r=blur*fs*.16;whole(x+Math.cos(theta)*r,y+Math.sin(theta)*r,scale,0,n===1?1:.17)}}}break;

case 580:{for(let i=0;i<9;i++){let u=i/8,scale=.14+u*(.48+a*.46),y=CY+(u-.5)*H*(.3+b*.5);whole(CX+(u-.5)*W*.07,y,scale,0,.18+u*.25)}whole(CX,CY,.85)}break;

case 581:case 582:{let offset=Math.sin(t*(.5+b*3))*a*(mode===581?W*.43:H*.43);for(let i=0;i<glyphs.length;i++){let g=glyphs[i];glyph(g.ch,g.x+(mode===581?offset:0),CY+(mode===582?offset:0),.88)}pageRect(W*.09,H*.12,W*.82,H*.76,.4)}break;

case 583:{let n=12+Math.floor(a*12),v=t*(.3+b*3);for(let i=0;i<n;i++){let u=((i/n-v*.12)%1+1)%1;glyph(glyphs[i%glyphs.length].ch,W*.07+u*W*.86,CY-H*.24+Math.sin(i)*H*.1,.3,0,.32)}whole(CX+(a-.5)*W*.15,CY+H*.13,.8);ctx.globalAlpha=.25;line(W*.08,CY+H*.35,W*.92,CY+H*.35)}break;

case 584:{let u=t*(.7+b*6),x=CX+(Math.sin(u*1.7)+Math.cos(u*2.9)*.5)*W*a*.045,y=CY+Math.sin(u*2.3)*H*a*.1;whole(x,y,.94,Math.sin(u*.9)*a*.08)}break;

case 585:{let rise=a*H*.31,depth=.3+b*.5;for(let i=0;i<5;i++){let u=i/4,scale=.23+u*depth,y=CY+H*.24-u*H*.48-rise*(1-u);whole(CX,y,scale,0,.24+u*.55)}ctx.globalAlpha=.4;line(W*.1,CY+H*.3-rise,W*.9,CY+H*.3-rise)}break;

case 586:{let vx=(a-.5)*W*.35;for(let i=0;i<glyphs.length;i++){let g=glyphs[i],u=(g.x-CX-vx)/W,z=.5+Math.abs(u)*b*1.4;glyph(g.ch,CX+(g.x-CX-vx)/z,CY+u*u*b*H*.35,1/z,0,.88)}}break;

case 587:{whole();for(let i=0;i<glyphs.length;i++){let g=glyphs[i],len=W*(.05+a*.31),y=CY+Math.sin(i*.8)*fs*.18,gr=ctx.createLinearGradient(g.x-len,y,g.x+len,y);gr.addColorStop(0,'rgba(110,180,230,0)');gr.addColorStop(.5,'rgba(140,210,255,'+(.2+b*.7)+')');gr.addColorStop(1,'rgba(110,180,230,0)');ctx.fillStyle=gr;ctx.globalAlpha=1;ctx.fillRect(g.x-len,y,len*2,1+b*3)}}break;

case 588:{let radius=W*(.09+a*.4);for(let p of pts){let d=Math.hypot(p.x-CX,(p.y-CY)*1.5);ctx.globalAlpha=1-b*clamp(d/radius);dot(p.x,p.y,step*.72)}}break;

case 589:{let r=Math.min(W,H)*(.09+a*.43),n=3+Math.floor(b*10);ctx.save();ctx.beginPath();for(let i=0;i<n;i++){let u=i/n*TAU,x=CX+r*Math.cos(u),y=CY+r*Math.sin(u);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.clip();whole();ctx.restore();ctx.globalAlpha=.4;ctx.stroke()}break;

case 590:{let d=W*b*.08;whole(CX-d*a,CY,1,0,1-a);pageText(targetWord,CX+d*(1-a),CY,W*.83,.95,a)}break;

case 591:{let cut=W*a,slant=(b-.5)*W*.65;ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(cut-slant,0);ctx.lineTo(cut+slant,H);ctx.lineTo(0,H);ctx.closePath();ctx.clip();whole();ctx.restore();ctx.save();ctx.beginPath();ctx.moveTo(cut-slant,0);ctx.lineTo(W,0);ctx.lineTo(W,H);ctx.lineTo(cut+slant,H);ctx.closePath();ctx.clip();pageText(targetWord,CX,CY,W*.83,.95);ctx.restore();ctx.globalAlpha=.45;line(cut-slant,0,cut+slant,H)}break;

case 592:{for(let p of pts){let q=(.5+.5*Math.sin(p.x/W*TAU*1.4+p.y/H*TAU*.6)),v=clamp((q-a)/Math.max(.02,b*.4)+.5);ctx.globalAlpha=v;dot(p.x,p.y,step*.74)}for(let p of targetPts){let q=(.5+.5*Math.sin(p.x/W*TAU*1.4+p.y/H*TAU*.6)),v=clamp((a-q)/Math.max(.02,b*.4)+.5);ctx.globalAlpha=v;ctx.fillStyle='#79a9bb';dot(p.x,p.y,step*.74)}}break;

case 593:{let y=H*(.18+a*.42);for(let i=0;i<22;i++){let x=W*(.04+rand(i+2)*.92);glyph(glyphs[i%glyphs.length].ch,x,y-rand(i+50)*H*.18,.28,0,.23)}ctx.globalAlpha=.3;line(W*.08,y,W*.92,y);whole(CX,CY+H*.15,.5+b*.6)}break;

case 594:{whole();let edge=W*(.04+a*.31);ctx.fillStyle=bg();ctx.globalAlpha=.25+b*.75;ctx.fillRect(0,0,edge,H);ctx.fillRect(W-edge,0,edge,H);ctx.fillRect(0,0,W,H*(.04+a*.14));ctx.fillRect(0,H*(.96-a*.14),W,H*(.04+a*.14));pageRect(edge,H*(.04+a*.14),W-2*edge,H*(.92-a*.28),.4)}break;

case 595:{let x=W*(.15+b*.7),r=Math.min(W,H)*(.2+a*.49),gr=ctx.createRadialGradient(x,CY,0,x,CY,r);gr.addColorStop(0,'rgba(255,210,150,.85)');gr.addColorStop(1,'rgba(255,210,150,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);whole(CX,CY,.95,0,1,'#252429')}break;

case 596:{let angle=a*TAU;for(let p of pts){let u=Math.cos(angle)*(p.x-CX)/W+Math.sin(angle)*(p.y-CY)/H,v=clamp(.48+u*1.6);ctx.globalAlpha=.18+b*.35+v*.48;dot(p.x,p.y,step*.72)}for(let p of edges){ctx.fillStyle='#dfaa66';ctx.globalAlpha=(.12+b*.45)*(.5+.5*Math.sin(p.x/W*TAU+angle));dot(p.x,p.y,step*.45)}}break;

case 597:{let x=W*(.15+a*.7),r=W*(.08+b*.3);ctx.fillStyle='#d8bb82';ctx.globalAlpha=.065;ctx.beginPath();ctx.moveTo(x,H*.03);ctx.lineTo(x-r,CY+H*.21);ctx.ellipse(x,CY+H*.21,r,H*.07,0,Math.PI,0,true);ctx.closePath();ctx.fill();for(let p of pts){ctx.fillStyle=ink();ctx.globalAlpha=.13+.86*Math.exp(-(((p.x-x)/r)**2));dot(p.x,p.y,step*.71)}}break;

case 598:{let angle=b*Math.PI,gap=step*(1.4+a*6);for(let p of pts){let u=(p.x*Math.cos(angle)+p.y*Math.sin(angle))/gap,v=(-p.x*Math.sin(angle)+p.y*Math.cos(angle))/gap;let q=Math.sin(u*TAU)*Math.cos(v*TAU);ctx.globalAlpha=.18+.79*Math.max(0,q);dot(p.x,p.y,step*.73)}}break;

case 599:{whole();let edge=W*(.48*(1-a)),n=8+Math.floor(b*22);for(let sign of [-1,1]){let x0=sign<0?0:W-edge;for(let i=0;i<n;i++){let u=i/n,x=x0+u*edge;ctx.fillStyle=bg();ctx.globalAlpha=1;ctx.fillRect(x,0,edge/n+1,H);ctx.fillStyle='#88434e';ctx.globalAlpha=.25+.55*Math.sin(u*TAU*n*.37)**2;ctx.fillRect(x,0,edge/n+1,H)}}}break;



 }
});
