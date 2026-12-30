// 時間 — register stable zero-based IDs.
registerTechniques([
[12,"文字の呼吸","時間","文字が周期的に膨張・収縮する。","膨張率","周期速度","グリフ単位の周期的拡縮。"],
[13,"文字の波動伝播","時間","変位が文字列を波として伝わる。","振幅","波長","位置ごとに位相を変える。"],
[14,"文字の残像","時間","運動の過去が空間に残る。","減衰","残像数","複数の過去時刻の文字を重畳。"],
[15,"文字の経年変化","時間","文字が時間とともに風化する。","風化量","風化速度","粒子の脱落・色の減衰。"],
[16,"文字のモーフィング","時間","文字点群が別の文字点群に移行する。","補間量","揺らぎ","二つの文字マスクの点を補間。"],
[48,"斜めスキャン","時間","走査線が文字を斜めに読み取っていく。","走査速度","帯幅","移動する斜め帯と文字マスクの交差。"],
[52,"マスクの段階的開示","時間","容器から文字の形が徐々に現れる。","開示速度","境界の柔らかさ","円形の開示マスクを拡大する。"],
[53,"タイプライター","時間","一文字ずつ時間差で入力される。","入力速度","点滅速度","文字順に表示するタイムライン。"],
[54,"注意の移動","時間","文中の焦点が一文字ずつ移動する。","焦点移動速度","強調幅","焦点との距離でサイズと濃度を変える。"],
[75,"スリットスキャン","時間","異なる時刻の字形を一枚の画像に積層する。","時間差","スリット幅","位置ごとに異なる時間位相の画像を描く。"],
[76,"時間の逆流","時間","崩れた文字の運動が逆方向に再生される。","飛散距離","往復速度","放射移動を往復する時間関数で制御。"],
[77,"文字の記憶軌跡","時間","文字の移動経路を線として残す。","軌跡長","曲がり","各点の過去位置を曲線で接続。"],
[78,"ストロボ文字","時間","断続的な露光で同じ文字の運動を刻む。","露光数","位相速度","離散的な時間サンプルを重ねて描く。点滅ではなく残像の重ね合わせ。"],
[79,"文字の消失と復元","時間","文字の欠片が順次消え、再構成される。","消失率","復元速度","粒子順序を固定して段階的に可視化。"],
[196,"文字の振り子配列","時間","各文字が異なる周期で振り子運動をする。","振幅","位相差","支点を持つ周期運動をグリフに適用。"],
[197,"文字のドミノ連鎖","時間","隣の文字へ倒れる運動が順次伝わる。","傾斜角","伝播速度","文字ごとの遅延回転。"],
[198,"文字の波形包絡","時間","文字の濃度を信号の包絡波形で制御する。","包絡幅","移動速度","ガウス包絡を時系列で移動。"],
[199,"文字の螺旋落下","時間","文字が回転しながら沈んでいく。","旋回半径","落下速度","グリフごとに位相をずらした周期下降。"],
[261,"文字の時系列パネル","時間","過去・現在・未来の変形状態を並べる。","パネル数","時間間隔","同一の周期変形を異なる時刻で評価。"],
[280,"エッジの時間遅延","時間","輪郭だけが内部とは異なる時刻の動きをする。","時間差","振幅","字形境界と内部の位相差を操作。"],
[281,"文字の伸縮時間","時間","文字ごとに時間の進み方が異なる運動を描く。","時間倍率差","変位量","グリフに異なる局所時間を配分。"],
[282,"文字の時空間キューブ","時間","同一文字像の過去を斜めの奥行き方向に積層する。","時間層数","時間差","各時刻の字形を擬似的な奥行き上に配置。"],
[283,"連続運動ブラー","時間","文字が連続露光によって方向性のあるぼけを持つ。","露光時間","運動速度","複数のサブタイムサンプルの合成。"],
[284,"文字の時刻モザイク","時間","文字の領域ごとに時計が進む速度を変える。","分割密度","時刻ずれ","位置に対応する異なる局所時間の変形。"],
[285,"文字のジャンプカット","時間","文字列が離散的な姿勢間を移り変わる。","切替周期","姿勢の差","離散時刻ごとに決定的な位置と回転を更新。"],
[328,"文字の走査方向反転","時間","走査が行ごとに互い違いの方向へ進む。","走査速度","行間隔","ラスタの蛇行順序に沿って濃さを変える。"],
[329,"文字の繰り返し手書き","時間","同じ字形を少し異なる筆跡で反復描画する。","反復数","筆跡の差","複数のずれた点群を重ねた手描き風表現。"],
[345,"ターゲット文字の交差遷移","時間","異なる文字列の像が空間的にすれ違う。","移動距離","遷移速度","二つの字形を異なる位相で移動と濃度制御。"],
[346,"文字の時間凍結領域","時間","選んだ領域だけ時間が停止したように描く。","凍結範囲","周囲の速度","局所時間をゼロと現在時刻の間で補間。"],
[347,"文字の時間湾曲","時間","文字座標ごとの時間軸を非線形に変える。","時間勾配","変位量","位置の二次関数を局所時間へ加算。"],
[348,"文字の時間階段","時間","各領域が離散的な別時刻で描画される。","時間段数","段差","座標で離散化された位相を与える。"],
[349,"文字の時間転写","時間","過去の動きを順次別の領域へ転写する。","転写間隔","移動距離","字形を時間差をつけて斜めに重畳。"],
[350,"文字の時計回り開示","時間","中心から見た角度の順序で文字を表示する。","開示速度","境界幅","偏角を時間と比較して濃淡を調整。"],
[351,"文字の遅延応答","時間","文字ごとに応答開始位置と遅延を配分する。","遅延時間","応答量","位置に応じた指数関数的な追従。"],
[358,"文字の空間モザイク時間差","時間","格子セルごとに異なる過去の形を見せる。","セルサイズ","時間差","各セルの位相を決定的に分配。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 12:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],s=1+Math.sin(t*(.25+b*3)+i*.25)*a*.55;glyph(g.ch,g.x,CY,s)}break;

case 13:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],q=t*2+i*(.3+b*2.9);glyph(g.ch,g.x,CY+Math.sin(q)*H*.27*a,1,Math.cos(q)*a*.35)}break;

case 14:{let n=3+Math.floor(b*28);for(let i=n;i>=0;i--){let q=t-i*.06;whole(CX+Math.sin(q*1.3)*W*.13,CY+Math.cos(q*1.5)*H*.14,1,Math.sin(q)*.08,Math.pow(1-i/(n+1),.5+a*5)*(.12+(.88*(i===0))))}}break;

case 15:for(let i=0;i<pts.length;i++){let p=pts[i],age=clamp(a*.8+(t%18)/18*b*.8),r=rand(i);if(r>age){ctx.globalAlpha=1-age*.45;dot(p.x,p.y,step*.6)}else if(r>age-.1){ctx.globalAlpha=.25;dot(p.x+Math.sin(i)*age*30,p.y+age*H*.24,step*.4)}}break;

case 16:{let u=clamp(a+Math.sin(t*.9)*b*.3);for(let i=0;i<Math.max(pts.length,targetPts.length);i++){let p=pts[Math.floor(i/Math.max(1,Math.max(pts.length,targetPts.length))*pts.length)]||{x:CX,y:CY},q=targetPts[Math.floor(i/Math.max(1,Math.max(pts.length,targetPts.length))*targetPts.length)]||p;dot(mix(p.x,q.x,u)+Math.sin(i+t)*b*step,mix(p.y,q.y,u)+Math.cos(i+t)*b*step,step*.66)}}break;

case 48:{let q=((t*(.08+a*.45)+.3)%1)*2-1,gap=8+b*90;for(let p of pts){let v=(p.x-CX)*.7+(p.y-CY)*.75-q*W*.6;ctx.globalAlpha=Math.abs(v)<gap?.95:.08;dot(p.x,p.y,step*.62)}ctx.globalAlpha=.6;ctx.save();ctx.translate(CX+q*W*.6/.7,CY);ctx.rotate(-.75);line(0,-H,0,H);ctx.restore()}break;

case 52:{let r=(.16+((t*(.06+a*.3))%1))*Math.max(W,H)*.65;for(let p of pts){let d=Math.hypot(p.x-CX,p.y-CY);ctx.globalAlpha=clamp((r-d)/(1+b*65));if(ctx.globalAlpha>.01)dot(p.x,p.y,step*.68)}}break;

case 53:{let n=Math.max(1,glyphs.length),k=Math.floor(t*(1+a*10))%(n+3);for(let i=0;i<Math.min(n,k+1);i++)glyph(glyphs[i].ch,glyphs[i].x,CY);if(Math.sin(t*(2+b*14))>0){let x=k<n?glyphs[k].x+glyphs[k].w/2:glyphs[n-1].x+glyphs[n-1].w/2;ctx.fillRect(x+3,CY-fs*.46,2,fs*.92)}}break;

case 54:{let n=glyphs.length,q=(t*(.3+a*3))%Math.max(1,n);for(let i=0;i<n;i++){let g=glyphs[i],d=Math.min(Math.abs(i-q),n-Math.abs(i-q)),f=Math.exp(-d*d/(.18+b*4));glyph(g.ch,g.x,CY,1+f*.25,0,.12+f*.88)}}break;

case 75:maskEffect(()=>strips(8+Math.floor((1-b)*100),(i,y)=>[Math.sin(t*2-y/H*a*TAU*3)*W*.1,Math.cos(t-y/H*a*TAU)*a*18,1]));break;

case 76:{let u=(1-Math.cos(t*(.3+b*2.5)))/2;for(let i=0;i<pts.length;i++){let p=pts[i],q=rand(i+4)*TAU,dist=rand(i+8)*a*Math.min(W,H)*.55*u;dot(p.x+Math.cos(q)*dist,p.y+Math.sin(q)*dist,step*.62)}}break;

case 77:{let len=4+Math.floor(a*22);for(let i=0;i<pts.length;i+=3){let p=pts[i],phase=i*.07;ctx.globalAlpha=.28;ctx.beginPath();for(let k=0;k<len;k++){let q=t-k*.06,x=p.x+Math.sin(q*1.5+phase)*b*W*.11,y=p.y+Math.cos(q*2+phase)*b*H*.14;k?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.globalAlpha=.9;dot(p.x+Math.sin(t*1.5+phase)*b*W*.11,p.y+Math.cos(t*2+phase)*b*H*.14,step*.45)}}break;

case 78:{let n=2+Math.floor(a*12);for(let i=n-1;i>=0;i--){let q=t*(.3+b*2)-i*.17;whole(CX+Math.sin(q)*W*.16,CY+Math.cos(q*1.3)*H*.1,1,Math.sin(q)*.12,.12+(1-i/n)*.35)}}break;

case 79:{let u=(1+Math.sin(t*(.15+b*2)))/2;for(let i=0;i<pts.length;i++){let p=pts[i];if(rand(i)>u*a){ctx.globalAlpha=.6+rand(i+2)*.4;dot(p.x,p.y,step*.62)}}}break;

case 196:{for(let i=0;i<glyphs.length;i++){let g=glyphs[i],r=Math.min(H*.3,fs*1.3),theta=Math.sin(t*2+i*b*2)*a*.9,x=g.x+Math.sin(theta)*r,y=CY-r+Math.cos(theta)*r;ctx.globalAlpha=.25;line(g.x,CY-r,x,y);ctx.globalAlpha=1;glyph(g.ch,x,y,.8,theta)}}break;

case 197:{let phase=(t*(.2+b*2.2))%(glyphs.length+3);for(let i=0;i<glyphs.length;i++){let g=glyphs[i],u=clamp(phase-i),angle=u*a*Math.PI*.48;ctx.save();ctx.translate(g.x,CY+fs*.4);ctx.rotate(angle);glyph(g.ch,0,-fs*.4,.9);ctx.restore()}}break;

case 198:{let x=CX+Math.sin(t*(.3+b*2))*W*.42,r=8+a*W*.3;for(let g of glyphs){let u=Math.exp(-Math.pow((g.x-x)/r,2));glyph(g.ch,g.x,CY,1,0,.08+.92*u)}}break;

case 199:{let r=a*Math.min(W,H)*.16;for(let i=0;i<glyphs.length;i++){let g=glyphs[i],u=(t*(.08+b*.4)+i/Math.max(1,glyphs.length))%1,q=u*TAU*2;glyph(g.ch,g.x+Math.cos(q)*r,CY+(u-.5)*H*.66,1-u*.3,q*.27,1-u*.45)}}break;

case 261:{let n=2+Math.floor(a*5),w=W/n;for(let i=0;i<n;i++){let time=t+(i-(n-1)/2)*b*3,x=(i+.5)*w;ctx.save();ctx.beginPath();ctx.rect(i*w,0,w,H);ctx.clip();glyph(word(),x,CY+Math.sin(time)*H*.14,Math.min(.9,.9/n),Math.cos(time)*.2);ctx.restore();ctx.globalAlpha=.25;line(i*w,H*.15,i*w,H*.85)}}break;

case 280:{for(let p of pts){let lag=p.d<1.5?a*2:0,q=t-lag+p.x*.009;ctx.globalAlpha=p.d<1.5?.95:.65;dot(p.x+Math.sin(q*2)*b*W*.055,p.y+Math.cos(q*1.8)*b*H*.085,step*.68)}}break;

case 281:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],q=t*(.6+i/Math.max(1,glyphs.length-1)*a*3);glyph(g.ch,g.x,CY+Math.sin(q)*b*H*.23,1,Math.cos(q)*b*.36)}break;

case 282:{let n=3+Math.floor(a*17);for(let i=n-1;i>=0;i--){let q=t-i*b*.2;whole(CX-i*W*.007,CY-i*H*.009+Math.sin(q*2)*H*.065,1-i/n*.35,0,.11+(1-i/n)*.5)}}break;

case 283:{let n=22;for(let i=0;i<n;i++){let q=t-i/n*a*1.4;whole(CX+Math.sin(q*(.5+b*3))*W*.15,CY+Math.cos(q*(.5+b*3))*H*.13,1,0,.04+i/n*.035)}whole(CX+Math.sin(t*(.5+b*3))*W*.15,CY+Math.cos(t*(.5+b*3))*H*.13,1,0,.38)}break;

case 284:{let n=2+Math.floor(a*7),w=W/n,h=H/n;for(let p of pts){let id=Math.floor(p.x/w)+Math.floor(p.y/h)*n,q=t+rand(id)*b*TAU;dot(p.x+Math.sin(q)*W*.055,p.y+Math.cos(q*1.3)*H*.07,step*.67)}}break;

case 285:{let q=Math.floor(t*(.3+a*4));for(let i=0;i<glyphs.length;i++){let g=glyphs[i],dx=(rand(i+q*131)-.5)*b*W*.23,dy=(rand(i+q*219)-.5)*b*H*.3;glyph(g.ch,g.x+dx,CY+dy,1,(rand(i+q*97)-.5)*b*.7)}}break;

case 328:{let stride=1+Math.floor(b*6),key='scanidx'+stride,m=analysisCache[key];if(!m){let ids=pts.map(p=>{let row=Math.floor(p.y/step/stride),x=Math.floor(p.x/step);return row*gw+(row%2?gw-x-1:x)});m=analysisCache[key]={ids,min:ids.length?Math.min(...ids):0,max:ids.length?Math.max(...ids):1}}let scan=m.min+((t*(.15+a*.65))%1)*(m.max-m.min);for(let i=0;i<pts.length;i++){let p=pts[i];ctx.globalAlpha=m.ids[i]<scan?1:.16;dot(p.x,p.y,step*.65)}}break;

case 329:{let n=2+Math.floor(a*8);for(let k=0;k<n;k++){ctx.globalAlpha=.22;for(let i=k;i<pts.length;i+=2){let p=pts[i],dx=(rand(i+k*75)-.5)*b*step*4,dy=(rand(i+k*93)-.5)*b*step*3;dot(p.x+dx,p.y+dy,step*.6)}}}break;


case 345:{let q=(t*(.1+b*.7))%1,d=Math.sin(q*TAU)*a*W*.2;whole(CX-d,CY+Math.sin(q*TAU)*a*H*.08,1,0,.55+.35*Math.cos(q*TAU));glyph(targetWord,CX+d,CY-Math.sin(q*TAU)*a*H*.08,1,0,.55-.35*Math.cos(q*TAU),'#78c5cf')}break;

case 346:{let m=pointer||{x:CX,y:CY},r=15+a*Math.min(W,H)*.42;for(let p of pts){let d=Math.hypot(p.x-m.x,p.y-m.y),u=clamp((d-r)/(r*.3+1)),q=t*(.4+b*3)*u;dot(p.x+Math.sin(q+p.y*.02)*u*W*.065,p.y+Math.cos(q+p.x*.018)*u*H*.08,step*.68)}}break;

case 347:for(let p of pts){let d=(p.x-CX)/W,q=t+a*d*d*TAU*6;dot(p.x+Math.sin(q*1.4)*b*step*3,p.y+Math.cos(q*1.7)*b*H*.1,step*.68)}break;

case 348:{let n=2+Math.floor(a*12);for(let p of pts){let i=Math.floor(p.x/W*n),q=t+i*b*.6;dot(p.x+Math.sin(q)*W*.07,p.y+Math.cos(q*1.3)*H*.07,step*.67)}}break;

case 349:{let n=4+Math.floor(a*14);for(let i=n-1;i>=0;i--){let q=t-i*.14,x=CX-i/n*b*W*.24,y=CY+Math.sin(q*1.6)*H*.12+i/n*b*H*.2;whole(x,y,1-i/n*.32,Math.cos(q)*.06,.12+i/n*.025)}whole(CX,CY+Math.sin(t*1.6)*H*.12,1,0,.88)}break;

case 350:{let q=((t*(.1+a*.7))%1)*TAU;for(let p of pts){let u=(Math.atan2(p.y-CY,p.x-CX)+TAU)%TAU;ctx.globalAlpha=.1+.9*clamp((q-u)/(.12+b*1.2));dot(p.x,p.y,step*.69)}}break;

case 351:{let phase=t%5;for(let i=0;i<glyphs.length;i++){let g=glyphs[i],u=1-Math.exp(-Math.max(0,phase-i*a*.35)*2);glyph(g.ch,g.x+Math.sin(i)*fs*b*(1-u),CY+b*H*.24*(1-u),.82+.18*u,0,.3+.7*u)}}break;

case 358:{let gap=15+a*65;for(let p of pts){let id=Math.floor(p.x/gap)+Math.floor(p.y/gap)*197,q=t-rand(id)*b*4;dot(p.x+Math.sin(q*2)*step*2,p.y+Math.cos(q*2)*step*3,step*.67)}}break;

 }
});
