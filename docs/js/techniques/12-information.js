// 情報構造 — register stable zero-based IDs.
registerTechniques([
[120,"四分木タイポグラフィ","情報構造","文字画像を密度に応じて再帰的に分割する。","分割深度","境界の余白","領域の占有率に基づく四分木分割。"],
[121,"ランレングス文字","情報構造","同じ色が続く区間を水平線に置換する。","行間","区間の厚さ","文字マスクの連続占有区間を抽出。"],
[122,"点字セル風文字","情報構造","六点セルの点灯パターンとして字形を表現する。","セルサイズ","点の大きさ","字形の標本化。言語の点字翻訳ではない。"],
[123,"文字のコード帯","情報構造","文字コードを幅の異なる縦帯に変換する。","帯の幅","帯の高さ","Unicodeコードポイントを二進数の帯に変換。"],
[124,"文字頻度ヒストグラム","情報構造","入力中の文字の出現回数を面積に変換する。","棒の幅","高さ倍率","実際の文字頻度を集計し棒グラフ化。"],
[125,"文字頻度ツリーマップ","情報構造","文字の頻度をタイルの面積で表現する。","面積倍率","タイル余白","頻度に比例する領域へ入力中の文字を描く。"],
[126,"文字遷移アーク","情報構造","文字列の隣接関係を円弧でつなぐ。","円弧の高さ","線幅","出現順の文字を隣接する一対として弧で接続。"],
[129,"文字の水平断面積","情報構造","高さごとの文字占有量を横帯に変換する。","断面密度","幅の倍率","各行の非背景点数を集計。"],
[130,"距離場ヒートマップ","情報構造","輪郭からの距離を色に変換する。","色の対比","色相範囲","文字内部の近似距離場を利用。"],
[147,"文字頻度の円形配分","情報構造","文字頻度を円周上の角度に変換する。","環の半径","ラベルサイズ","入力の文字頻度に比例して扇形を割り当てる。"],
[149,"二重字形の論理積","情報構造","二つの字形が重なる領域だけを残す。","相対位置","角度変化","入力文字と逆順文字のマスクを交差させる。"],
[150,"二重字形の排他的論理和","情報構造","二つの字形で重ならない場所だけを残す。","相対位置","角度","CanvasのXOR合成による字形の対称差。"],
[151,"二重字形の和集合","情報構造","二つの文字像を一つのシルエットにまとめる。","相対位置","回転角","二つの文字マスクを同色で重ねる。"],
[152,"二重字形の差集合","情報構造","元の文字からもう一つの文字像を取り除く。","相対位置","回転角","destination-outによる輪郭の差分。"],
[153,"輪郭の符号付き距離","情報構造","文字の内部と外部の距離を異なる濃淡で表示する。","距離範囲","境界幅","内外の近似距離場と境界強調。"],
[163,"モートン順序走査","情報構造","Z字順序によって二次元の点を一次元化する。","分割次数","線の濃さ","Z-orderに並べた字形標本を線で結ぶ。"],
[164,"文字の穴領域マップ","情報構造","文字内部の閉じた空白を色分けする。","穴の強調","輪郭の濃さ","外部からの flood fill により閉領域を抽出。"],
[165,"字形の対称度マップ","情報構造","左右反転して一致する部分と異なる部分を示す。","対称軸位置","色分離","左右反転したマスクとの画素比較。"],
[166,"グリフ境界ボックス","情報構造","各文字の占有範囲と基準位置を表示する。","余白","ガイド濃度","各グリフの描画範囲の近似を可視化。"],
[167,"文字隣接行列","情報構造","文字の遷移を正方行列で表す。","セル間隔","対比","入力の実際の隣接頻度を数え、行列を描く。"],
[168,"字形の輪郭方向分布","情報構造","輪郭の方向を矢印と色で表現する。","矢印の長さ","方向色","距離場の勾配を用いた法線方向の近似。"],
[169,"文字の走査周波数","情報構造","字形の行方向の周期成分を可視化する。","周波数範囲","高さ倍率","列ごとの占有数に離散フーリエ変換を適用。"],
[183,"輪郭のチェーンコード","情報構造","輪郭を格子の方向線分として表す。","線分の太さ","方向色","マスク境界の格子辺を描く。閉曲線の符号列そのものではない。"],
[184,"小成分除去","情報構造","独立した字形断片の大きさで選別する。","面積閾値","除去部分の残像","4近傍連結成分を集計して小領域を選別。"],
[186,"方向別ストローク抽出","情報構造","指定方向に長い画素列を目立たせる。","抽出方向","最小長","方向ごとの局所連続長を評価。"],
[187,"局所曲率の可視化","情報構造","輪郭の鋭い部分と滑らかな部分を色分けする。","近傍範囲","対比","境界近傍の占有率による近似曲率。"],
[206,"文字の等間隔抽出","情報構造","文字像を規則的な間引き線分として描画する。","標本間隔","標本角度","格子投影に基づく標本化。"],
[210,"字形の凸包","情報構造","文字を包む最小の凸多角形を求める。","内部の濃さ","包絡線幅","輪郭点に単調連鎖法を適用。"],
[211,"凸包の層状剥離","情報構造","外側の凸包を取り除いて内部の層を見つける。","剥離層数","層の色差","標本点から凸包を反復抽出する。"],
[212,"字形の主成分軸","情報構造","文字点群の広がりを代表する二つの軸を描く。","軸長","点の透明度","分散共分散行列から主成分方向を算出。"],
[213,"字形の重心星図","情報構造","各連結成分の重心を点と質量に変換する。","点サイズ","接続線の濃さ","連結成分ごとの実際の重心と面積。"],
[214,"字形の測地距離","情報構造","文字の内部だけを通る距離を色で示す。","距離の上限","色の対比","4近傍BFSによる連結成分内の距離。"],
[215,"文字の内部経路","情報構造","字形を横断する実際の連結経路を表示する。","経路の起点","線幅","最大連結成分内でBFSの遠点までの最短経路を求める。"],
[216,"字形の格子境界面","情報構造","内外が切り替わる格子辺を可視化する。","格子間隔","交差点サイズ","粗い格子でマスクの境界交差を検出。"],
[217,"字形の投影プロファイル","情報構造","上方向と左方向から見た占有数を表示する。","プロファイル倍率","原形濃度","各行列の実際の占有数。"],
[218,"フーリエ断面再構成","情報構造","文字の投影波形を少数の周波数から再構成する。","使用周波数数","波形倍率","列方向占有数のDFTと逆変換。"],
[219,"文字の周長対面積","情報構造","各連結成分の面積と輪郭長を対比する。","点サイズ倍率","ラベル濃度","面積と4近傍境界辺数による散布図。"],
[248,"文字の二連接パターン","情報構造","二文字の連接を頻度の高いものから配置する。","表示数","頻度倍率","実際の隣接二文字を集計。"],
[249,"文字の三連接パターン","情報構造","三文字のまとまりを出現順の重なりで示す。","表示範囲","重なり量","入力の連続三文字をスライド抽出。"],
[250,"文字のユニーク率","情報構造","初出文字と再出現文字を異なる濃さで描く。","再出現の濃さ","初出強調","入力順に既出文字を判定。"],
[251,"前半後半の文字集合","情報構造","前後二つの領域に含まれる文字の共通性を示す。","分割位置","共通文字の強調","文字集合の共通部分を計算。"],
[252,"文字列の接頭辞階層","情報構造","先頭から文字を順次加えた文字列を階層表示する。","階層数","段間隔","入力の接頭辞を列挙。"],
[253,"文字列の区間木","情報構造","文字列を区間ごとに二分した木を描く。","分割深度","枝線の濃さ","入力文字列の二分再帰。"],
[330,"ブロックDCT文字","情報構造","文字画像を小さな周波数ブロックに分けて再構成する。","保持係数数","ブロックの強調","8×8離散コサイン変換から低周波成分を再構成。"],
[331,"ハール変換文字","情報構造","文字を粗い平均成分と細部の差分に分解する。","階層サイズ","細部成分の濃さ","2次元Haar型の平均・差分成分を色分け。"],
[332,"局所エントロピー文字","情報構造","文字の境界付近にある情報の複雑さを色で示す。","集計範囲","対比","二値占有率のShannonエントロピーを計算。"],
[333,"積分画像文字","情報構造","原点から各点までの字形面積を累積量として描く。","表示階調","色の対比","二次元累積和の等値領域を描画。"],
[334,"輪郭方向のローズ図","情報構造","文字の境界に含まれる方向の分布を放射状に描く。","方向分割数","棒の長さ","近似法線方向の頻度を円周上に集計。"],
[335,"文字の局所密度断層","情報構造","一定方向の位置ごとに文字の密度の変化を観察する。","断層の角度","集計幅","方向ベクトルへの射影を区間集計。"],
[336,"字形のサイズ別分布","情報構造","独立した部品の面積を階級別の棒として表す。","階級数","高さ倍率","実際の連結成分面積の頻度分布。"],
[337,"文字の方向別周長","情報構造","水平・垂直の境界辺の長さの違いを可視化する。","比率倍率","文字の残像","二値格子上の水平方向と垂直方向の境界辺数。"],
[340,"ターゲット字形の差分図","情報構造","任意の比較文字との一致・不一致を可視化する。","比較位置","差異の濃さ","入力と比較文字の二値マスクを比較。"],
[341,"ターゲット字形の共通部","情報構造","任意の二つの文字列の共通領域を抽出する。","比較位置","共通部の濃さ","二値マスクの論理積を描画。"],
[446,"文字の整列過程","情報構造","文字が比較交換を繰り返し並び替わる。","交換速度","移動距離","コードポイントによるバブルソートの状態列を描画。"],
[447,"文字の逆転数","情報構造","順序が逆転している文字の対を弧で結ぶ。","表示上限","弧の高さ","入力のコードポイント順の逆転対を列挙。"],
[448,"文字列の最長共通部分列","情報構造","二つの文字列で順序を保つ共通文字を結ぶ。","行間隔","共通部分の強調","動的計画法でLCSを算出して対応位置を表示。"],
[449,"文字列の編集距離行列","情報構造","二つの文字列の挿入・削除・置換のコストを地図にする。","セル間隔","コスト対比","Levenshtein距離の動的計画法行列。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 120:{let depth=2+Math.floor(a*6);function subdiv(x,y,w,h,d){if(w<=0||h<=0)return;let count=rectCount(x,y,w,h);if(!count)return;let dens=count/(w*h);if(d<depth&&w>2&&h>2&&dens<.91){let u=Math.floor(w/2),v=Math.floor(h/2);subdiv(x,y,u,v,d+1);subdiv(x+u,y,w-u,v,d+1);subdiv(x,y+v,u,h-v,d+1);subdiv(x+u,y+v,w-u,h-v,d+1)}else{let gap=Math.min(w,h)*step*b*.18;ctx.globalAlpha=.18+.82*dens;ctx.fillRect(x*step+gap,y*step+gap,Math.max(1,w*step-2*gap),Math.max(1,h*step-2*gap))}}subdiv(0,0,gw,gh,0)}break;

case 121:{let gap=1+Math.floor(a*5);ctx.lineWidth=.8+b*step;for(let y=0;y<gh;y+=gap){let start=-1;for(let x=0;x<=gw;x++){let occupied=x<gw&&grid[y*gw+x]>0;if(occupied&&start<0)start=x;if(!occupied&&start>=0){line(start*step,y*step,x*step,y*step);start=-1}}}}break;

case 122:{let gap=5+Math.floor(a*10);for(let y=0;y<H;y+=gap*3.6)for(let x=0;x<W;x+=gap*2.6){for(let dy=0;dy<3;dy++)for(let dx=0;dx<2;dx++){let px=x+dx*gap,py=y+dy*gap;if(px>=W||py>=H)continue;let active=grid[Math.floor(py/step)*gw+Math.floor(px/step)]>0;if(active){ctx.globalAlpha=1;dot(px,py,gap*(.13+b*.29))}}}}break;

case 123:{let codes=Array.from(word()).map(x=>x.codePointAt(0).toString(2).padStart(21,'0')),n=Math.max(1,codes.length),total=n*22,unit=W*(.35+a*.58)/total,x=CX-total*unit/2,h=H*(.2+b*.48);for(let i=0;i<n;i++){let code=codes[i];for(let j=0;j<21;j++){ctx.globalAlpha=code[j]==='1'?1:.12;ctx.fillRect(x+(i*22+j)*unit,CY-h/2,Math.max(.5,unit*.73),h)}glyph(Array.from(word())[i],x+(i*22+10)*unit,CY+h/2+fs*.25,Math.min(.42,22*unit/fs*.8))}}break;

case 124:{let f=freqItems(),m=Math.max(1,...f.map(x=>x[1])),unit=W*.78/Math.max(1,f.length),base=H*.73;for(let i=0;i<f.length;i++){let [ch,n]=f[i],w=unit*(.24+a*.65),h=(.12+b*.45)*H*n/m,x=CX+(i-(f.length-1)/2)*unit;ctx.globalAlpha=.78;ctx.fillRect(x-w/2,base-h,w,h);glyph(ch,x,base+fs*.24,Math.min(.5,unit/fs*.6));glyph(String(n),x,base-h-fs*.18,.24)}}break;

case 125:{let f=freqItems(),total=f.reduce((q,v)=>q+v[1],0),width=W*(.4+a*.48),height=H*.48,x=CX-width/2;for(let i=0;i<f.length;i++){let [ch,n]=f[i],w=width*n/Math.max(1,total),gap=b*Math.min(w,height)*.14;ctx.fillStyle='hsl('+Math.round(135+i*37%190)+',40%,45%)';ctx.globalAlpha=.8;ctx.fillRect(x+gap,CY-height/2+gap,w-gap*2,height-gap*2);glyph(ch,x+w/2,CY,Math.min(.7,w/fs*.65),0,1,ink());x+=w}}break;

case 126:{for(let i=0;i<glyphs.length;i++){let g=glyphs[i];glyph(g.ch,g.x,CY+H*.21,.56);if(i<glyphs.length-1){let h=glyphs[i+1],amp=(.1+a*.35)*H*(.55+.45*rand(i+3));ctx.lineWidth=.6+b*3;ctx.globalAlpha=.75;ctx.beginPath();ctx.moveTo(g.x,CY+H*.12);ctx.bezierCurveTo(g.x,CY-amp,h.x,CY-amp,h.x,CY+H*.12);ctx.stroke()}}}break;

case 129:{let stride=1+Math.floor((1-a)*5),max=1;let list=[];for(let y=0;y<gh;y+=stride){let n=rectCount(0,y,gw,1);max=Math.max(max,n);list.push([y,n])}for(let [y,n] of list){let w=n/max*W*(.2+b*.7);ctx.globalAlpha=.25+.75*n/max;ctx.fillRect(CX-w/2,y*step,w,Math.max(1,stride*step*.8))}}break;

case 130:for(let p of pts){let v=clamp(p.d/(1+8*(1-a)));ctx.fillStyle='hsl('+Math.round(220-v*(60+b*170))+','+Math.round(30+b*65)+'%,'+Math.round(34+v*42)+'%)';dot(p.x,p.y,step*.75)}break;

case 147:{let f=freqItems(),total=f.reduce((x,y)=>x+y[1],0),r=Math.min(W,H)*(.16+a*.26),q=-Math.PI/2;for(let i=0;i<f.length;i++){let [ch,n]=f[i],end=q+n/Math.max(1,total)*TAU;ctx.fillStyle='hsl('+Math.round((130+i*47)%360)+',48%,48%)';ctx.beginPath();ctx.arc(CX,CY,r,q,end);ctx.arc(CX,CY,r*.57,end,q,true);ctx.closePath();ctx.fill();let mid=(q+end)/2;glyph(ch,CX+Math.cos(mid)*r*.78,CY+Math.sin(mid)*r*.78,.2+b*.3,0,1,ink());q=end}}break;

case 149:{let rev=Array.from(word()).reverse().join(''),d=(a-.5)*W*.18;ctx.clearRect(0,0,W,H);whole(CX-d,CY,1,0,1,ink());ctx.globalCompositeOperation='destination-in';glyph(rev,CX+d,CY,1,(b-.5)*.6,1,'#fff');ctx.globalCompositeOperation='destination-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}break;


case 150:case 151:case 152:{let rev=Array.from(word()).reverse().join(''),d=(a-.5)*W*.27;ctx.clearRect(0,0,W,H);whole(CX-d,CY,1,0,1,ink());ctx.globalCompositeOperation=mode===150?'xor':mode===152?'destination-out':'source-over';glyph(rev,CX+d,CY,1,(b-.5)*.9,1,ink());ctx.globalCompositeOperation='destination-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}break;

case 153:{let d=exteriorInfo(),range=2+a*14;for(let j=0;j<grid.length;j++){let q=grid[j]?grid[j]:-d[j];if(Math.abs(q)>range)continue;let u=clamp(Math.abs(q)/range);ctx.fillStyle=q>0?'#e8b96c':'#5ba6b5';ctx.globalAlpha=clamp((1-u)*.72+b*.25+(Math.abs(q)<1+b*2?.22:0));dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.68)}}break;

case 163:{let stride=2+Math.floor((1-a)*6),nodes=[];for(let p of pts){let x=Math.floor(p.x/step),y=Math.floor(p.y/step);if(x%stride||y%stride)continue;let k=0;for(let bit=0;bit<10;bit++)k|=((x>>bit)&1)<<(bit*2)|((y>>bit)&1)<<(bit*2+1);nodes.push({p,k})}nodes.sort((a,b)=>a.k-b.k);ctx.globalAlpha=.15+b*.65;for(let i=1;i<nodes.length;i++)line(nodes[i-1].p.x,nodes[i-1].p.y,nodes[i].p.x,nodes[i].p.y);ctx.globalAlpha=1;for(let n of nodes)dot(n.p.x,n.p.y,1.5)}break;

case 164:{let visited=holesInfo();ctx.globalAlpha=.12+b*.75;for(let p of pts)dot(p.x,p.y,step*.64);ctx.fillStyle='#e6a651';for(let j=0;j<grid.length;j++)if(!grid[j]&&!visited[j]){ctx.globalAlpha=.2+a*.8;ctx.fillRect(j%gw*step,Math.floor(j/gw)*step,step,step)}}break;

case 165:{let axis=Math.floor(gw*(.3+a*.4));for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let refl=axis*2-x,g=grid[y*gw+x]>0,h=refl>=0&&refl<gw&&grid[y*gw+refl]>0;if(g||h){ctx.fillStyle=g&&h?ink():g?'#e9aa66':'#5bacbb';ctx.globalAlpha=g&&h?1:.25+b*.75;dot((x+.5)*step,(y+.5)*step,step*.68)}}ctx.globalAlpha=.4;line(axis*step,H*.15,axis*step,H*.85)}break;

case 166:for(let g of glyphs){glyph(g.ch,g.x,CY,.9);ctx.globalAlpha=.2+b*.65;let gap=a*fs*.22;ctx.strokeRect(g.x-g.w*.5-gap,CY-fs*.52-gap,g.w+gap*2,fs*1.04+gap*2);line(g.x-g.w*.5-gap,CY,g.x+g.w*.5+gap,CY);ctx.globalAlpha=1}break;

case 167:{let chars=[...new Set(Array.from(word()))],n=chars.length,table=new Map(),seq=Array.from(word());for(let i=0;i<seq.length-1;i++){let k=seq[i]+'\u0000'+seq[i+1];table.set(k,(table.get(k)||0)+1)}let size=Math.min(W,H)*.68/Math.max(1,n),ox=CX-size*n/2,oy=CY-size*n/2,peak=Math.max(1,...table.values());for(let y=0;y<n;y++){glyph(chars[y],ox-size*.45,oy+(y+.5)*size,Math.min(.36,size/fs*.65));glyph(chars[y],ox+(y+.5)*size,oy-size*.4,Math.min(.36,size/fs*.65));for(let x=0;x<n;x++){let count=table.get(chars[y]+'\u0000'+chars[x])||0,margin=size*a*.25;ctx.globalAlpha=count?.25+b*.75*count/peak:.07;ctx.fillRect(ox+x*size+margin,oy+y*size+margin,size-margin*2,size-margin*2)}}}break;

case 168:for(let i=0;i<edges.length;i+=2){let p=edges[i],j=Math.floor(p.y/step)*gw+Math.floor(p.x/step),dx=(grid[j+1]||0)-(grid[j-1]||0),dy=(grid[j+gw]||0)-(grid[j-gw]||0),mag=Math.max(1,Math.hypot(dx,dy)),q=Math.atan2(dy,dx);ctx.strokeStyle=b>.01?'hsl('+Math.round((q+Math.PI)/TAU*360)+','+Math.round(b*85)+'%,65%)':ink();ctx.globalAlpha=.75;line(p.x,p.y,p.x-dx/mag*(2+a*12),p.y-dy/mag*(2+a*12))}break;

case 169:{let f=[];for(let x=0;x<gw;x++)f.push(rectCount(x,0,1,gh));let n=8+Math.floor(a*72),amps=[];for(let k=1;k<=n;k++){let re=0,im=0;for(let x=0;x<f.length;x++){let q=TAU*k*x/f.length;re+=f[x]*Math.cos(q);im+=f[x]*Math.sin(q)}amps.push(Math.hypot(re,im))}let peak=Math.max(1,...amps),w=W*.82/n;for(let i=0;i<n;i++){let v=amps[i]/peak,h=v*H*(.2+b*.5);ctx.globalAlpha=.3+v*.7;ctx.fillRect(CX-W*.41+i*w,CY+H*.19-h,w*.75,h)}}break;

case 183:{ctx.lineWidth=.35+a*2;for(let j=0;j<grid.length;j++){if(!grid[j])continue;let x=j%gw,y=Math.floor(j/gw),X=x*step,Y=y*step;ctx.globalAlpha=.65+b*.35;ctx.strokeStyle=b>.15?'hsl('+Math.round(30+b*220)+',70%,65%)':ink();if(y===0||!grid[j-gw])line(X,Y,X+step,Y);if(y===gh-1||!grid[j+gw])line(X,Y+step,X+step,Y+step);ctx.strokeStyle=b>.15?'hsl('+Math.round(220-b*120)+',70%,65%)':ink();if(x===0||!grid[j-1])line(X,Y,X,Y+step);if(x===gw-1||!grid[j+1])line(X+step,Y,X+step,Y+step)}}break;

case 184:{let {lab,sizes}=compInfo(),threshold=1+a*a*Math.max(1,...sizes)*.8;for(let p of pts){let id=lab[Math.floor(p.y/step)*gw+Math.floor(p.x/step)];ctx.globalAlpha=sizes[id]>=threshold?1:.07+b*.5;dot(p.x,p.y,step*.68)}}break;

case 186:{let angle=a*TAU,dx=Math.cos(angle),dy=Math.sin(angle),n=1+Math.floor(b*8);for(let p of pts){let x=Math.floor(p.x/step),y=Math.floor(p.y/step),q=0;for(let k=-n;k<=n;k++){let xx=x+Math.round(k*dx),yy=y+Math.round(k*dy);if(xx>=0&&xx<gw&&yy>=0&&yy<gh&&grid[yy*gw+xx])q++}ctx.globalAlpha=.16+.84*q/(n*2+1);dot(p.x,p.y,step*.67)}}break;

case 187:{let r=1+Math.floor(a*7);for(let p of edges){let x=Math.floor(p.x/step),y=Math.floor(p.y/step),x0=Math.max(0,x-r),y0=Math.max(0,y-r),x1=Math.min(gw,x+r+1),y1=Math.min(gh,y+r+1),v=rectCount(x0,y0,x1-x0,y1-y0)/((x1-x0)*(y1-y0));ctx.fillStyle='hsl('+Math.round((1-v)*220)+','+Math.round(25+b*70)+'%,60%)';dot(p.x,p.y,step*.8)}}break;

case 206:{let gap=3+a*18,q=b*Math.PI,co=Math.cos(q),si=Math.sin(q);for(let p of pts){let u=p.x*co+p.y*si;if(((u%gap)+gap)%gap<step*.8)dot(p.x,p.y,step*.8)}}break;

case 210:{if(!analysisCache.hull)analysisCache.hull=pointHull(edges);ctx.globalAlpha=.07+a*.52;for(let p of pts)dot(p.x,p.y,step*.6);ctx.globalAlpha=1;ctx.lineWidth=.7+b*4;strokePoly(analysisCache.hull)}break;

case 211:{if(!analysisCache.hulls){let nodes=edges.filter((_,i)=>i%2===0),layers=[];for(let k=0;k<24&&nodes.length>2;k++){let h=pointHull(nodes),used=new Set(h);layers.push(h);nodes=nodes.filter(p=>!used.has(p))}analysisCache.hulls=layers}let n=2+Math.floor(a*22);for(let i=0;i<Math.min(n,analysisCache.hulls.length);i++){ctx.strokeStyle='hsl('+Math.round(30+i*b*16)+',65%,65%)';ctx.globalAlpha=.75;strokePoly(analysisCache.hulls[i])}}break;

case 212:{if(!analysisCache.pca){let n=Math.max(1,pts.length),x=pts.reduce((s,p)=>s+p.x,0)/n,y=pts.reduce((s,p)=>s+p.y,0)/n,xx=0,yy=0,xy=0;for(let p of pts){xx+=(p.x-x)**2/n;yy+=(p.y-y)**2/n;xy+=(p.x-x)*(p.y-y)/n}let q=.5*Math.atan2(2*xy,xx-yy),d=Math.hypot(xx-yy,2*xy);analysisCache.pca={x,y,q,l1:Math.sqrt(Math.max(0,(xx+yy+d)/2)),l2:Math.sqrt(Math.max(0,(xx+yy-d)/2))}}let {x,y,q,l1,l2}=analysisCache.pca;ctx.globalAlpha=.1+b*.6;for(let p of pts)dot(p.x,p.y,step*.55);ctx.globalAlpha=1;for(let [ang,len,c] of [[q,l1,'#eab95e'],[q+Math.PI/2,l2,'#62c5cb']]){ctx.strokeStyle=c;line(x-Math.cos(ang)*len*(.7+a*2),y-Math.sin(ang)*len*(.7+a*2),x+Math.cos(ang)*len*(.7+a*2),y+Math.sin(ang)*len*(.7+a*2))}dot(x,y,3)}break;

case 213:{let nodes=compStats();ctx.globalAlpha=.1+b*.4;for(let p of pts)dot(p.x,p.y,step*.5);for(let i=0;i<nodes.length;i++){let p=nodes[i];ctx.globalAlpha=.8;dot(p.x,p.y,1+Math.sqrt(p.n)*a*.5);if(i>0){ctx.globalAlpha=b*.6;line(nodes[i-1].x,nodes[i-1].y,p.x,p.y)}}}break;

case 214:{let {lab,sizes}=compInfo(),max=Math.max(...sizes),id=sizes.indexOf(max),start=lab.indexOf(id),m=geoDist(start),cap=5+a*70;for(let p of pts){let j=Math.floor(p.y/step)*gw+Math.floor(p.x/step),d=m.dist[j];ctx.globalAlpha=d<0?.14:1;ctx.fillStyle=d<0?ink():'hsl('+Math.round((210-clamp(d/cap)*b*180))+',75%,63%)';dot(p.x,p.y,step*.72)}}break;

case 215:{let {lab,sizes}=compInfo(),id=sizes.indexOf(Math.max(...sizes)),nodes=[];for(let j=0;j<lab.length;j++)if(lab[j]===id)nodes.push(j);let start=nodes[Math.floor(a*Math.max(0,nodes.length-1))]??-1,m=geoDist(start);ctx.globalAlpha=.16;for(let p of pts)dot(p.x,p.y,step*.56);ctx.globalAlpha=1;ctx.lineWidth=.6+b*4;let j=m.far;while(j>=0&&m.prev[j]>=0){let k=m.prev[j];line((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,(k%gw+.5)*step,(Math.floor(k/gw)+.5)*step);j=k}}break;

case 216:{let n=1+Math.floor(a*5);for(let y=0;y<gh-n;y+=n)for(let x=0;x<gw-n;x+=n){let j=y*gw+x,v=[grid[j]>0,grid[j+n]>0,grid[j+n*gw]>0,grid[j+n*gw+n]>0];if(v.some(z=>z!==v[0])){ctx.globalAlpha=.65;ctx.strokeRect(x*step,y*step,n*step,n*step);ctx.globalAlpha=1;dot((x+n*.5)*step,(y+n*.5)*step,.4+b*3)}}}break;

case 217:{let rows=[],cols=[];for(let y=0;y<gh;y++)rows.push(rectCount(0,y,gw,1));for(let x=0;x<gw;x++)cols.push(rectCount(x,0,1,gh));let rm=Math.max(1,...rows),cm=Math.max(1,...cols);ctx.globalAlpha=.1+b*.7;for(let p of pts)dot(p.x,p.y,step*.65);ctx.globalAlpha=.78;for(let y=0;y<gh;y++)ctx.fillRect(W*.06,y*step,rows[y]/rm*W*.16*a,step*.72);for(let x=0;x<gw;x++){let h=cols[x]/cm*H*.18*a;ctx.fillRect(x*step,H*.83-h,step*.75,h)}}break;

case 218:{let n=gw,limit=1+Math.floor(a*35);if(!analysisCache.fft){let f=Array.from({length:n},(_,x)=>rectCount(x,0,1,gh)),coef=[];for(let k=0;k<=36;k++){let re=0,im=0;for(let x=0;x<n;x++){let q=TAU*k*x/n;re+=f[x]*Math.cos(q)/n;im-=f[x]*Math.sin(q)/n}coef.push([re,im])}analysisCache.fft={coef,f,max:Math.max(1,...f)}}let {coef,f,max}=analysisCache.fft;let h=H*(.15+b*.4);ctx.globalAlpha=.35;ctx.beginPath();for(let x=0;x<n;x++){let X=x/n*W,y=CY-f[x]/max*h;x?ctx.lineTo(X,y):ctx.moveTo(X,y)}ctx.stroke();ctx.globalAlpha=1;ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<n;x++){let val=coef[0][0];for(let k=1;k<=limit;k++){let q=TAU*k*x/n;val+=2*(coef[k][0]*Math.cos(q)-coef[k][1]*Math.sin(q))}let y=CY-val/max*h;x?ctx.lineTo(x/n*W,y):ctx.moveTo(0,y)}ctx.stroke()}break;

case 219:{let nodes=compStats(),mx=Math.max(1,...nodes.map(p=>p.n)),my=Math.max(1,...nodes.map(p=>p.per));ctx.globalAlpha=.3;line(W*.15,H*.78,W*.86,H*.78);line(W*.15,H*.78,W*.15,H*.2);for(let p of nodes){let x=W*(.15+.69*p.n/mx),y=H*(.78-.55*p.per/my);ctx.globalAlpha=.55+b*.45;dot(x,y,2+a*Math.sqrt(p.n)*.35);ctx.globalAlpha=.15+b*.75;line(x,y,x,H*.78)}}break;

case 248:{let seq=Array.from(word()),map=new Map();for(let i=0;i<seq.length-1;i++){let k=seq[i]+seq[i+1];map.set(k,(map.get(k)||0)+1)}let f=[...map].sort((x,y)=>y[1]-x[1]);if(!f.length)f=[[word(),1]];let n=Math.max(1,Math.ceil(f.length*(.2+a*.8))),unit=Math.min(H*.72/n,fs*.65),peak=Math.max(1,...f.map(x=>x[1]));for(let i=0;i<n;i++){let [ch,num]=f[i],y=CY+(i-(n-1)/2)*unit;glyph(ch,W*.28,y,Math.min(.6,unit/fs*.7));ctx.globalAlpha=.65;ctx.fillRect(W*.4,y-unit*.17,W*.44*num/peak*(.25+b*.75),unit*.34)}}break;

case 249:{let seq=Array.from(word()),n=Math.max(1,Math.min(Math.max(1,seq.length-2),1+Math.floor(a*20))),sp=Math.min(W*.72/Math.max(1,n),fs*.9);for(let i=0;i<n;i++){let x=CX+(i-(n-1)/2)*sp,q=seq.slice(i,i+3).join('');glyph(q,x,CY+(i%2?1:-1)*b*fs*.52,Math.min(.42,sp/fs*.8),0,.8);ctx.globalAlpha=.24;line(x,CY+(i%2?1:-1)*b*fs*.52,x,CY)}}break;

case 250:{let seen=new Set();for(let g of glyphs){let fresh=!seen.has(g.ch);seen.add(g.ch);glyph(g.ch,g.x,CY,fresh?1+b*.22:1,0,fresh?1:a*.75+.1)}}break;

case 251:{let seq=Array.from(word()),k=Math.max(1,Math.min(seq.length-1,Math.round(a*seq.length))),left=new Set(seq.slice(0,k)),right=new Set(seq.slice(k));for(let i=0;i<glyphs.length;i++){let g=glyphs[i],common=left.has(g.ch)&&right.has(g.ch);glyph(g.ch,g.x,CY,1,0,common?.45+b*.55:1,common?'#c7dc79':i<k?'#79c8da':'#e6a068')}if(glyphs[k]){ctx.globalAlpha=.5;line(glyphs[k].x-glyphs[k].w/2,CY-fs*.78,glyphs[k].x-glyphs[k].w/2,CY+fs*.78)}}break;

case 252:{let chars=Array.from(word()),n=Math.max(1,Math.ceil(chars.length*(.15+.85*a))),h=Math.min(H*.76/n,fs*.68)*(.65+b*.35);for(let i=1;i<=n;i++){let str=chars.slice(0,i).join('');glyph(str,CX,CY+(i-(n+1)/2)*h,Math.min(.75,h/fs*.8),0,.3+.7*i/n)}}break;

case 253:{let seq=Array.from(word()),depth=1+Math.floor(a*5),top=H*.12,dy=H*.75/(depth+1);function node(l,r,d,x0,x1,parent){if(l>=r)return;let x=(x0+x1)/2,y=top+d*dy;if(parent){ctx.globalAlpha=.15+b*.8;line(parent.x,parent.y+dy*.13,x,y-dy*.13)}let str=seq.slice(l,r).join('');glyph(str,x,y,Math.min(.42,(x1-x0)/(fs*Math.max(1,str.length))*.78,dy/fs*.6));if(d<depth&&r-l>1){let m=Math.floor((l+r)/2),cx=(x0+x1)/2;node(l,m,d+1,x0,cx,{x,y});node(m,r,d+1,cx,x1,{x,y})}}node(0,seq.length,0,W*.08,W*.92,null)}break;

case 330:{let n=1+Math.floor(a*7),key='dct'+n,m=analysisCache[key];if(!m){let {cos,blocks}=dctBlocks();m=new Float32Array(grid.length);for(let {x,y,c} of blocks)for(let yy=0;yy<8&&y+yy<gh;yy++)for(let xx=0;xx<8&&x+xx<gw;xx++){let sum=0;for(let v=0;v<n;v++)for(let u=0;u<n;u++)sum+=c[v*8+u]*cos[u][xx]*cos[v][yy];m[(y+yy)*gw+x+xx]=clamp(sum)}analysisCache[key]=m}for(let j=0;j<m.length;j++)if(m[j]>.025){ctx.globalAlpha=clamp(m[j]*(.7+b*.6));dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.69)}if(b>.6){ctx.globalAlpha=.18;for(let {x,y} of dctBlocks().blocks)ctx.strokeRect(x*step,y*step,8*step,8*step)}}break;

case 331:{let n=2**(1+Math.floor(a*3));for(let y=0;y<gh;y+=n)for(let x=0;x<gw;x+=n){let w=Math.min(n,gw-x),h=Math.min(n,gh-y),d=rectCount(x,y,w,h)/(w*h);if(!d)continue;let ww=Math.max(1,Math.floor(w/2)),hh=Math.max(1,Math.floor(h/2)),q=rectCount(x,y,ww,hh)/(ww*hh)-d;ctx.globalAlpha=clamp(d*.9+.12);ctx.fillStyle='hsl('+Math.round(190+q*b*140)+',70%,60%)';ctx.fillRect(x*step,y*step,w*step,h*step);ctx.globalAlpha=Math.abs(q)*b;ctx.fillStyle=ink();ctx.fillRect(x*step,y*step,ww*step,hh*step)}}break;

case 332:{let r=1+Math.floor(a*9);for(let p of pts){let x=Math.floor(p.x/step),y=Math.floor(p.y/step),x0=Math.max(0,x-r),y0=Math.max(0,y-r),w=Math.min(gw,x+r+1)-x0,h=Math.min(gh,y+r+1)-y0,v=rectCount(x0,y0,w,h)/(w*h),H0=v===0||v===1?0:-v*Math.log2(v)-(1-v)*Math.log2(1-v);ctx.fillStyle='hsl('+Math.round(210-H0*b*180)+',75%,'+Math.round(30+H0*40)+'%)';dot(p.x,p.y,step*.72)}}break;

case 333:{let v=sumGrid(),peak=Math.max(1,v.at(-1)),n=2+Math.floor(a*10);for(let y=0;y<gh;y+=3)for(let x=0;x<gw;x+=3){let q=v[(y+1)*(gw+1)+x+1]/peak;if(q<.01||q>.995)continue;let f=Math.floor(q*n)/n;ctx.globalAlpha=.15+b*.55;ctx.fillStyle='hsl('+Math.round(210-f*180)+',60%,55%)';ctx.fillRect(x*step,y*step,step*2.6,step*2.6)}ctx.globalAlpha=.6;whole(CX,CY,1,0,.5,ink())}break;

case 334:{let n=8+Math.floor(a*40),f=new Uint32Array(n);for(let p of edges){let j=Math.floor(p.y/step)*gw+Math.floor(p.x/step),dx=(grid[j+1]||0)-(grid[j-1]||0),dy=(grid[j+gw]||0)-(grid[j-gw]||0);if(!dx&&!dy)continue;let q=(Math.atan2(dy,dx)+TAU)%TAU;f[Math.min(n-1,Math.floor(q/TAU*n))]++}let peak=Math.max(1,...f),r=Math.min(W,H)*(.12+b*.3);for(let i=0;i<n;i++){let q=i*TAU/n,d=f[i]/peak*r;ctx.lineWidth=2;ctx.globalAlpha=.3+.7*f[i]/peak;line(CX,CY,CX+Math.cos(q)*d,CY+Math.sin(q)*d)}}break;

case 335:{let q=a*TAU,c=Math.cos(q),s=Math.sin(q),gap=3+b*25,list=new Map();for(let p of pts){let u=Math.floor(((p.x-CX)*c+(p.y-CY)*s)/gap);list.set(u,(list.get(u)||0)+1)}let peak=Math.max(1,...list.values());for(let [u,n] of list){let d=n/peak*H*.36,x=CX+c*u*gap,y=CY+s*u*gap;ctx.globalAlpha=.4+.6*n/peak;line(x-s*d,y+c*d,x+s*d,y-c*d)}}break;

case 336:{let data=compStats(),max=Math.max(1,...data.map(p=>p.n)),n=3+Math.floor(a*16),f=new Uint32Array(n);for(let p of data)f[Math.min(n-1,Math.floor(p.n/max*n))]++;let peak=Math.max(1,...f),w=W*.78/n;for(let i=0;i<n;i++){let h=f[i]/peak*H*(.2+b*.48);ctx.globalAlpha=.6;ctx.fillRect(CX-W*.39+i*w,CY+H*.25-h,w*.7,h);}}break;

case 337:{let horiz=0,vert=0;for(let j=0;j<grid.length;j++){if(!grid[j])continue;let x=j%gw,y=Math.floor(j/gw);if(y===0||!grid[j-gw])horiz++;if(y===gh-1||!grid[j+gw])horiz++;if(x===0||!grid[j-1])vert++;if(x===gw-1||!grid[j+1])vert++}let peak=Math.max(1,horiz,vert);whole(CX,CY,1,0,.05+b*.38);ctx.globalAlpha=.8;ctx.fillStyle='#72bace';ctx.fillRect(W*.12,H*.78,W*.76*horiz/peak*(.25+a*.75),H*.035);ctx.fillStyle='#eab26b';ctx.fillRect(W*.12,H*.85,W*.76*vert/peak*(.25+a*.75),H*.035)}break;

case 340:case 341:{let tg=targetGrid(),off=Math.round((a-.5)*gw*.35);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let j=y*gw+x,xx=x-off,g=grid[j]>0,h=xx>=0&&xx<gw&&tg[y*gw+xx]>0;if(mode===341){if(g&&h){ctx.globalAlpha=.25+b*.75;ctx.fillStyle=ink();dot((x+.5)*step,(y+.5)*step,step*.74)}else if(g||h){ctx.globalAlpha=.045;dot((x+.5)*step,(y+.5)*step,step*.58)}}else if(g||h){ctx.fillStyle=g&&h?'#e7e0bb':g?'#e2936c':'#65c0d0';ctx.globalAlpha=g&&h?.7:.25+b*.75;dot((x+.5)*step,(y+.5)*step,step*.7)}}}break;

case 446:{let key='bubble',steps=analysisCache[key];if(!steps){let seq=Array.from(word()).map((ch,id)=>({ch,id}));steps=[seq.slice()];for(let i=0;i<seq.length;i++)for(let j=0;j<seq.length-1-i;j++)if(seq[j].ch.codePointAt(0)>seq[j+1].ch.codePointAt(0)){[seq[j],seq[j+1]]=[seq[j+1],seq[j]];steps.push(seq.slice())}analysisCache[key]=steps}let frame=t*(.5+a*8),idx=Math.floor(frame)%steps.length,u=frame%1,cur=steps[idx],next=steps[(idx+1)%steps.length];for(let i=0;i<cur.length;i++){let g=cur[i],j=next.findIndex(v=>v.id===g.id);glyph(g.ch,mix(glyphs[i].x,glyphs[j].x,u),CY+Math.sin(u*Math.PI)*Math.sign(j-i)*b*fs*.6,.85)}}break;

case 447:{whole(CX,CY,1,0,.9);let pairs=[];for(let i=0;i<glyphs.length;i++)for(let j=i+1;j<glyphs.length;j++)if(glyphs[i].ch.codePointAt(0)>glyphs[j].ch.codePointAt(0))pairs.push([i,j]);let n=Math.ceil(pairs.length*a);for(let [i,j] of pairs.slice(0,n)){let p=glyphs[i],q=glyphs[j];ctx.globalAlpha=.32;ctx.beginPath();ctx.moveTo(p.x,CY-fs*.5);ctx.quadraticCurveTo((p.x+q.x)/2,CY-fs*.5-(q.x-p.x)*b*.65,q.x,CY-fs*.5);ctx.stroke()}}break;

case 448:{let x=Array.from(word()),y=Array.from(targetWord),dp=dpAlign(x,y),i=x.length,j=y.length,links=[];while(i&&j){if(x[i-1]===y[j-1]){links.push([i-1,j-1]);i--;j--}else if(dp[i-1][j]>=dp[i][j-1])i--;else j--}let d=H*(.1+a*.3),p=(i,n)=>CX+(i-(n-1)/2)*W*.8/Math.max(1,n);for(let i=0;i<x.length;i++)glyph(x[i],p(i,x.length),CY-d,Math.min(.75,W*.76/(Math.max(1,x.length)*fs)),0,links.some(l=>l[0]===i)?1:.25);for(let j=0;j<y.length;j++)glyph(y[j],p(j,y.length),CY+d,Math.min(.75,W*.76/(Math.max(1,y.length)*fs)),0,links.some(l=>l[1]===j)?1:.25);for(let [i,j] of links){ctx.globalAlpha=.1+b*.8;line(p(i,x.length),CY-d+fs*.35,p(j,y.length),CY+d-fs*.35)}}break;

case 449:{let x=Array.from(word()),y=Array.from(targetWord),dp=dpAlign(x,y,true),rows=x.length+1,cols=y.length+1,sp=Math.min(W*.77/(cols+1),H*.73/(rows+1)),max=Math.max(1,x.length,y.length);for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){let X=CX+(j-(cols-1)/2)*sp,Y=CY+(i-(rows-1)/2)*sp,v=dp[i][j]/max,margin=sp*a*.25;ctx.fillStyle='hsl('+Math.round(190-v*b*180)+',65%,'+Math.round(32+v*38)+'%)';ctx.globalAlpha=.85;ctx.fillRect(X-sp/2+margin,Y-sp/2+margin,sp-margin*2,sp-margin*2);if(rows<16&&cols<16)glyph(String(dp[i][j]),X,Y,Math.min(.28,sp/fs*.42),0,1,ink())}for(let i=1;i<rows;i++)glyph(x[i-1],CX-cols*sp/2-sp*.45,CY+(i-(rows-1)/2)*sp,Math.min(.3,sp/fs*.6));for(let j=1;j<cols;j++)glyph(y[j-1],CX+(j-(cols-1)/2)*sp,CY-rows*sp/2-sp*.45,Math.min(.3,sp/fs*.6))}break;



 }
});
