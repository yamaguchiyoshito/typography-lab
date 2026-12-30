// 時間・記憶 — register stable zero-based IDs.
registerTechniques([
[450,"文字の因果円錐","時間・記憶","文字を事象として、そこから到達できる時空領域を描く。","伝播速度","時間幅","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[451,"文字の世界線","時間・記憶","異なる速度で移動する文字の軌跡を時空図にする。","運動差","時間範囲","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[452,"文字の同時性断面","時間・記憶","傾いた観測時刻の断面が異なる事象を選び出す。","観測角度","断面幅","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[453,"文字の固有時間時計","時間・記憶","速度に応じて進み方が異なる時計を文字ごとに表示する。","速度差","時計の大きさ","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[454,"文字の時間地平線","時間・記憶","境界への接近につれて変化が遅く見える様子を描く。","境界位置","境界付近の伸長","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[455,"文字の非同期時計","時間・記憶","文字ごとに異なる周期の時計を並べる。","周波数差","位相差","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[456,"文字の位相同期","時間・記憶","独立した位相が共通位相に近づく過程を表す。","結合強度","初期ばらつき","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[457,"文字の位相すべり","時間・記憶","同期した文字時計が周期的に位相を飛び越える。","離調量","結合幅","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[458,"文字の時間ループ","時間・記憶","同じ文字の事象を閉じた時間軌道に配置する。","周期","反復の半径","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[459,"文字の分岐履歴","時間・記憶","同じ文字列から異なる履歴が枝分かれする。","分岐世代","分岐角","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[460,"文字の合流履歴","時間・記憶","異なる履歴が同じ結果へ合流する図を描く。","合流位置","経路の間隔","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[461,"文字の履歴改訂","時間・記憶","過去の文字列と一部が置き換わった版を並べる。","改訂位置","旧版の濃さ","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[462,"文字のチェックポイント","時間・記憶","途中状態を保存し任意の保存点まで復元する。","保存間隔","復元位置","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[463,"文字の巻き戻し分岐","時間・記憶","過去へ戻って別の文字履歴を生成する。","巻き戻し位置","新経路の距離","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[464,"文字の時間カプセル","時間・記憶","時間帯ごとの文字を封じ、選択範囲だけを開く。","封入時刻","開封範囲","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[465,"文字の時間重心","時間・記憶","新旧の事象に重みを付け時間上の重心を求める。","時間窓","重心の強調","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[466,"文字の記憶風化","時間・記憶","古い字形ほど細部が欠落する記憶像を表現する。","保持時間","風化の粒度","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[467,"文字の記憶層序","時間・記憶","異なる記録時点の文字像を地層として積む。","層数","層の圧縮","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[468,"文字の記憶干渉","時間・記憶","二つの文字列の記憶像が重なり合う。","混合率","干渉距離","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[469,"文字の検索手掛かり","時間・記憶","選択した文字と同じ文字を手掛かりとして再浮上させる。","手掛かり位置","類似の強調","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[470,"文字の文脈依存想起","時間・記憶","選んだ位置の近傍にある文字を文脈として強調する。","文脈範囲","周辺の強調","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[471,"文字の順序記憶","時間・記憶","文字の並びが変わっても元の位置との対応を残す。","交換率","順序線の濃さ","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[472,"文字の間隔反復","時間・記憶","同一の文字列を増大する時間間隔で再提示する図。","間隔倍率","反復数","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[473,"文字のリハーサル痕","時間・記憶","繰り返し現れる文字の痕跡が蓄積する表現。","反復回数","残留濃度","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[474,"文字の系列位置曲線","時間・記憶","系列の両端を異なる強さで表示する仮想重み曲線。","初頭の重み","末尾の重み","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[475,"文字の予期と事後補完","時間・記憶","現在の文字の前後に予期像と回顧像を描く。","予期範囲","事後補完範囲","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[476,"文字の未来予約","時間・記憶","未来に現れる文字を予約列として可視化する。","待機時間","予定の間隔","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[477,"文字のエピソード索引","時間・記憶","文字列を複数の出来事に分け、索引との関係を描く。","区間長","索引線の強さ","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[478,"文字の想起再構成","時間・記憶","断片と別の文字列の文字から近似的な復元像を作る。","保持率","補完の強調","時間・記憶の構造を可視化する概念的な表現。実測データではない。"],
[479,"文字の観測履歴差分","時間・記憶","異なる観測時刻での字形位置の差を重ねて表示する。","観測間隔","差分の強調","時間・記憶の構造を可視化する概念的な表現。実測データではない。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 450:{let n=glyphs.length,dy=H*(.19+b*.25),dx=dy*(.25+a*1.5);for(let i=0;i<n;i++){let g=glyphs[i],x=g.x;ctx.globalAlpha=.16;ctx.beginPath();ctx.moveTo(x,CY);ctx.lineTo(x-dx,CY-dy);ctx.lineTo(x+dx,CY-dy);ctx.closePath();ctx.fill();ctx.globalAlpha=.62;line(x,CY,x-dx,CY-dy);line(x,CY,x+dx,CY-dy);glyph(g.ch,x,CY,.62)}ctx.globalAlpha=.35;line(W*.06,CY,W*.94,CY)}break;

case 451:{let dy=H*(.35+b*.47);for(let i=0;i<glyphs.length;i++){let g=glyphs[i],v=(rand(i+30)-.5)*W*a*.55;ctx.globalAlpha=.55;line(g.x-v/2,CY+dy/2,g.x+v/2,CY-dy/2);for(let k=0;k<5;k++){let u=k/4;glyph(g.ch,g.x+v*(u-.5),CY+dy*(.5-u),.28,0,.25+u*.7)}}}break;

case 452:{let dy=H*.68,dx=(a-.5)*H*1.1,band=H*(.035+b*.2);for(let i=0;i<glyphs.length;i++)for(let j=0;j<7;j++){let g=glyphs[i],x=g.x,y=CY+(j-3)*dy/6,cut=CY+(x-CX)/W*dx*2;glyph(g.ch,x,y,.31,0,Math.abs(y-cut)<band?1:.16)}ctx.globalAlpha=.8;line(W*.05,CY-dx*.9,W*.95,CY+dx*.9)}break;

case 453:{let n=glyphs.length,r=Math.min(fs*.6,W*.36/Math.max(1,n),H*.2)*(.55+b*1.1);for(let i=0;i<n;i++){let g=glyphs[i],v=a*.94*i/Math.max(1,n-1),phase=(t+1)*Math.sqrt(1-v*v)*2;ctx.globalAlpha=.65;ctx.beginPath();ctx.arc(g.x,CY,r,0,TAU);ctx.stroke();line(g.x,CY,g.x+Math.sin(phase)*r*.85,CY-Math.cos(phase)*r*.85);glyph(g.ch,g.x,CY+r+fs*.32,.48)}}break;

case 454:{let wall=W*(.25+a*.5);ctx.globalAlpha=.5;line(wall,H*.08,wall,H*.92);for(let i=0;i<glyphs.length;i++){let g=glyphs[i],u=((t*.32+i*.12)%1),x=wall-(wall-W*.04)*Math.pow(1-u,1+b*5);glyph(g.ch,x,CY+(rand(i+7)-.5)*H*.58,.65,0,.2+.8*(1-u))}}break;

case 455:case 456:case 457:{let n=glyphs.length,r=Math.min(fs*.42,W*.32/Math.max(1,n),H*.18);for(let i=0;i<n;i++){let g=glyphs[i],phase=mode===455?t*(1+a*i*.7)+b*i*2:mode===456?t*2+(rand(i+8)-.5)*b*TAU*Math.exp(-a*t):t*2+Math.sin(t*(.5+a*5)+i)*b*2+Math.floor(t*(.4+a*2)+i*.3)*TAU*.17;ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(g.x,CY,r,0,TAU);ctx.stroke();let x=g.x+r*Math.cos(phase),y=CY+r*Math.sin(phase);ctx.globalAlpha=.9;line(g.x,CY,x,y);glyph(g.ch,x,y,.48)}}break;

case 458:{let rx=W*(.23+b*.19),ry=H*(.13+b*.23),n=glyphs.length;ctx.globalAlpha=.25;ctx.beginPath();ctx.ellipse(CX,CY,rx,ry,0,0,TAU);ctx.stroke();for(let i=0;i<n;i++){let u=i/n*TAU+t*(.3+a*4);glyph(glyphs[i].ch,CX+rx*Math.cos(u),CY+ry*Math.sin(u),.6,0,.4+.6*(Math.sin(u)+1)/2)}}break;

case 459:{let n=Math.min(4,1+Math.floor(a*4)),dx=W*.75/n,spread=H*(.12+b*.27);function branch(k,x,y,z){glyph(glyphs[(k+z)%glyphs.length].ch,x,y,.31,0,.85);if(k>=n)return;for(let sign of [-1,1]){let xx=x+dx,yy=y+sign*spread/Math.pow(2,k);ctx.globalAlpha=.4;line(x,y,xx,yy);branch(k+1,xx,yy,z+(sign===1?1:0))}}branch(0,W*.1,CY,0)}break;

case 460:{let n=glyphs.length,X=W*(.48+a*.36),spread=H*(.12+b*.3);for(let i=0;i<n;i++){let y=CY+(i-(n-1)/2)*spread/Math.max(1,n)*2;ctx.globalAlpha=.44;ctx.beginPath();ctx.moveTo(W*.1,y);ctx.bezierCurveTo(X*.5,y,X*.75,CY,X,CY);ctx.stroke();glyph(glyphs[i].ch,W*.1,y,.38);glyph(glyphs[i].ch,mix(W*.16,X,(t*.2+i*.12)%1),mix(y,CY,((t*.2+i*.12)%1)**2),.32)}glyph(word(),X,CY,.45)}break;

case 461:{let n=glyphs.length,k=Math.min(n-1,Math.floor(a*n)),dy=H*.19;for(let i=0;i<n;i++){let g=glyphs[i];glyph(g.ch,g.x,CY-dy,.75,0,.12+b*.7);glyph(i===k?glyphs[(i+1)%n].ch:g.ch,g.x,CY+dy,.75,0,1,i===k?'#dfaa66':ink());if(i===k){ctx.globalAlpha=.8;line(g.x,CY-dy+fs*.45,g.x,CY+dy-fs*.45)}}}break;

case 462:{let n=glyphs.length,gap=1+Math.floor(a*Math.max(1,n-1)),k=Math.min(n,Math.floor(b*(n+1))),saved=Math.floor(k/gap)*gap;for(let i=0;i<n;i++){let g=glyphs[i];glyph(g.ch,g.x,CY-H*.17,.65,0,i<k?1:.14);glyph(g.ch,g.x,CY+H*.17,.65,0,i<saved?1:.15);if((i+1)%gap===0){ctx.globalAlpha=.6;line(g.x,CY-H*.05,g.x,CY+H*.05)}}}break;

case 463:{let n=glyphs.length,k=Math.min(n-1,Math.floor(a*n)),dy=H*(.12+b*.3);for(let i=0;i<n;i++){let g=glyphs[i];glyph(g.ch,g.x,CY-dy,.53,0,.5);glyph(i<k?g.ch:glyphs[(n-i-1+n)%n].ch,g.x,CY+dy,.53);if(i>0){ctx.globalAlpha=.38;line(glyphs[i-1].x,CY-dy,g.x,CY-dy);line(glyphs[i-1].x,CY+dy,g.x,CY+dy)}}ctx.globalAlpha=.85;line(glyphs[k].x,CY-dy,glyphs[k].x,CY+dy)}break;

case 464:{let n=glyphs.length,center=a*(n-1),radius=.4+b*n*.45;for(let i=0;i<n;i++){let g=glyphs[i],open=Math.abs(i-center)<=radius,w=Math.min(fs*.85,W*.8/n),h=fs*.92;ctx.globalAlpha=open?.7:.22;ctx.strokeRect(g.x-w/2,CY-h/2,w,h);glyph(g.ch,g.x,CY,.62,0,open?1:.06);if(!open){ctx.globalAlpha=.28;line(g.x-w/2,CY-h/2,g.x+w/2,CY+h/2)}}}break;

case 465:{let n=glyphs.length,c=0,sum=0;for(let i=0;i<n;i++){let g=glyphs[i],w=Math.exp(-(n-1-i)/(1+a*n));sum+=w;c+=g.x*w;glyph(g.ch,g.x,CY,.7,0,.15+w*.85);ctx.globalAlpha=.4;line(g.x,CY+fs*.45,g.x,CY+fs*.45+w*H*.12)}let x=c/Math.max(.001,sum);ctx.globalAlpha=.25+b*.75;line(x,CY-H*.25,x,CY+H*.25);dot(x,CY-H*.25,3+b*7)}break;

case 466:{let n=pts.length,age=a;for(let i=0;i<n;i++){let p=pts[i],r=rand(Math.floor(p.x/(step*(1+b*6)))*523+Math.floor(p.y/(step*(1+b*6))));if(r>age*.83){ctx.globalAlpha=.3+.7*(1-age*r);dot(p.x,p.y,step*(.45+b*.34))}}}break;

case 467:{let n=3+Math.floor(a*12),dy=H*.72/n;for(let j=n-1;j>=0;j--){let u=j/(n-1);whole(CX+(rand(j+10)-.5)*W*.12,CY+(j-(n-1)/2)*dy*(1-b*.64),.62*(1-u*.28),0,.14+.6*(1-u))}}break;

case 468:{whole(CX-W*b*.12,CY-H*b*.12,1,0,.18+(1-a)*.65);glyph(targetWord,CX+W*b*.12,CY+H*b*.12,1,0,.18+a*.7,'#79a9bb')}break;

case 469:{let n=glyphs.length,k=Math.min(n-1,Math.floor(a*n)),ch=glyphs[k].ch;for(let i=0;i<n;i++){let g=glyphs[i],same=g.ch===ch;glyph(g.ch,g.x,CY,.84,0,same?1:.12+b*.48);if(same){ctx.globalAlpha=.45+b*.5;line(g.x,CY+fs*.47,glyphs[k].x,CY+fs*.76)}}}break;

case 470:{let n=glyphs.length,k=Math.min(n-1,Math.floor(t*.8)%n),r=.4+a*n;for(let i=0;i<n;i++){let g=glyphs[i],w=Math.exp(-Math.abs(i-k)/r);glyph(g.ch,g.x,CY,.72+.25*w,0,.1+w*(.5+b*.5));if(i===k){ctx.globalAlpha=.6;line(g.x-fs*.32,CY+fs*.57,g.x+fs*.32,CY+fs*.57)}}}break;

case 471:{let n=glyphs.length,order=Array.from({length:n},(_,i)=>i),k=Math.floor(a*n);for(let i=0;i<k;i++){let j=Math.floor(rand(i+90)*n);[order[i],order[j]]=[order[j],order[i]]}for(let i=0;i<n;i++){let g=glyphs[i],q=glyphs[order[i]];glyph(g.ch,g.x,CY-H*.19,.51);glyph(q.ch,g.x,CY+H*.19,.51);ctx.globalAlpha=.1+b*.75;line(q.x,CY-H*.13,g.x,CY+H*.13)}}break;

case 472:{let n=3+Math.floor(b*8),times=Array.from({length:n},(_,i)=>Math.pow(1+a*2,i)-1+i*.3),max=times[n-1];ctx.globalAlpha=.45;line(W*.08,CY+H*.16,W*.92,CY+H*.16);for(let i=0;i<n;i++){let x=W*.08+W*.84*times[i]/max;glyph(word(),x,CY-H*.03,Math.min(.4,W*.65/(fs*Math.max(1,glyphs.length)*n)),i%2?.13:-.13,.85);ctx.globalAlpha=.8;line(x,CY+H*.1,x,CY+H*.21)}}break;

case 473:{let n=2+Math.floor(a*18);for(let i=n-1;i>=0;i--){let u=i/n;whole(CX+(rand(i+3)-.5)*W*.09,CY+(rand(i+7)-.5)*H*.2,1+u*.22, (rand(i+11)-.5)*.12,.07+b*.75*(1-u))}}break;

case 474:{let n=glyphs.length;ctx.globalAlpha=.66;ctx.beginPath();for(let i=0;i<n;i++){let g=glyphs[i],u=i/Math.max(1,n-1),v=.15+a*.85*Math.exp(-u*5)+b*.85*Math.exp(-(1-u)*5),y=CY+H*.29-v*H*.32;i?ctx.lineTo(g.x,y):ctx.moveTo(g.x,y)}ctx.stroke();for(let i=0;i<n;i++){let u=i/Math.max(1,n-1),v=.15+a*.85*Math.exp(-u*5)+b*.85*Math.exp(-(1-u)*5);glyph(glyphs[i].ch,glyphs[i].x,CY-H*.16,.76,0,clamp(v))}}break;

case 475:{let n=glyphs.length,k=Math.floor(t*.8)%n;for(let i=0;i<n;i++){let g=glyphs[i],d=i-k,w=d===0?1:d>0?.12+a*.75*Math.exp(-d/Math.max(1,n*a)):.12+b*.75*Math.exp(d/Math.max(1,n*b));glyph(g.ch,g.x,CY+(d>0?-H*.12:d<0?H*.12:0),.75,0,w)}ctx.globalAlpha=.45;line(glyphs[k].x,CY-H*.31,glyphs[k].x,CY+H*.31)}break;

case 476:{let n=glyphs.length,pace=.45+a*2;for(let i=0;i<n;i++){let g=glyphs[i],due=(i+1)*pace,now=(t+.2)%((n+2)*pace),left=Math.max(0,due-now),y=CY-H*.22+Math.min(1,left/((n+1)*pace))*H*(.35+b*.25);glyph(g.ch,g.x,y,.65,0,left===0?.95:.36);if(left>0){ctx.globalAlpha=.32;line(g.x,y+fs*.36,g.x,CY+H*.34)}}}break;

case 477:{let n=glyphs.length,len=1+Math.floor(a*Math.max(1,n-1));for(let i=0;i<n;i++){let j=Math.floor(i/len),g=glyphs[i],y=CY+(j%2?.16:-.16)*H,begin=j*len,end=Math.min(n-1,begin+len-1),x=(glyphs[begin].x+glyphs[end].x)/2;glyph(g.ch,g.x,y,.7);ctx.globalAlpha=.08+b*.7;line(g.x,y,x,CY);if(i===begin)dot(x,CY,3+b*4)}}break;

case 478:{let n=glyphs.length,other=Array.from(targetWord);for(let i=0;i<n;i++){let g=glyphs[i],stay=rand(i+39)<a;glyph(g.ch,g.x,CY-H*.2,.68,0,stay?1:.14);glyph(stay?g.ch:(other[i%Math.max(1,other.length)]||g.ch),g.x,CY+H*.2,.68,0,stay?1:.15+b*.85,stay?ink():'#79a9bb')}}break;

case 479:{let lag=.1+a*1.7;for(let i=0;i<glyphs.length;i++){let g=glyphs[i],y0=CY+Math.sin(t-lag+i*.6)*H*.25,y1=CY+Math.sin(t+i*.6)*H*.25;glyph(g.ch,g.x,y0,.69,0,.16+b*.48);glyph(g.ch,g.x,y1,.69,0,.92);ctx.globalAlpha=.18+b*.75;line(g.x,y0,g.x,y1)}}break;



 }
});
