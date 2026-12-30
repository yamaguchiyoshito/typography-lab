// 信号・伝達 — register stable zero-based IDs.
registerTechniques([
[420,"UTF-8バイト地図","信号・伝達","文字列を実際のUTF-8バイト列に変換して表示する。","セルサイズ","ビット強調","TextEncoderで符号化したバイトと8ビットを可視化。"],
[421,"文字のパリティビット","信号・伝達","各バイトに偶数パリティを付加する。","セル間隔","パリティの強調","各バイトの1の個数から偶数パリティを算出。"],
[422,"ハミング符号（7,4）","信号・伝達","4ビットを7ビットへ冗長化し検査ビットを表示する。","セルサイズ","検査ビット強調","Hamming(7,4)の偶数パリティ符号を生成。"],
[423,"文字のハフマン木","信号・伝達","文字頻度から短い符号と長い符号を生成する。","木の高さ","枝の強調","実際の文字頻度に対するHuffman木。"],
[424,"BWT回転行列","信号・伝達","文字列の循環シフトを辞書順に並べる。","表示範囲","最終列の強調","Burrows–Wheeler変換の回転行列と末尾列。"],
[425,"文字のLZ78辞書","信号・伝達","過去に現れた文字のまとまりを辞書として記録する。","表示数","参照線の強調","LZ78型の貪欲辞書構築を実装。"],
[426,"字形のビットプレーン","信号・伝達","字形の濃度を8ビット化し、一つのビット層を取り出す。","ビット位置","他層の残像","近似距離階調からビットを抽出。"],
[427,"文字のマトリクス符号風","信号・伝達","入力のビット列を二次元の格子へ配置する。","格子サイズ","ビットの間隔","独自の可視化格子。読み取り可能なQRコードではない。"],
[428,"文字の単一ビット誤り訂正","信号・伝達","ハミング符号の一ビットを反転して訂正位置を示す。","誤り位置","訂正強調","Hamming(7,4)のシンドロームで誤り位置を検出。"],
[429,"文字の振幅変調","信号・伝達","文字密度の変化を信号の振幅に変換する。","搬送波周波数","変調深度","列方向の字形密度を振幅包絡に使用。"],
[430,"文字の周波数変調","信号・伝達","文字密度が波の周期を変化させる。","基準周波数","周波数偏移","密度に比例した瞬時位相の累積。"],
[431,"文字の位相変調","信号・伝達","文字密度を搬送波の位相差に変換する。","搬送波周波数","位相偏移","列方向密度による位相変調。"],
[432,"文字のパルス幅変調","信号・伝達","ビット列の値に応じて矩形パルスの幅を変える。","パルス間隔","幅の差","UTF-8ビットを二種類のパルス幅へ変換。"],
[433,"文字のパルス位置変調","信号・伝達","情報に応じてパルスが区間の左右へ移動する。","区間幅","位置の偏り","ビット値によってパルスの時間位置を変える。"],
[434,"文字のマンチェスタ符号","信号・伝達","各ビットを時間内の立ち上がり・立ち下がりで表す。","時間幅","信号高さ","各ビットを01または10の二つの半ビットへ変換。"],
[435,"文字の伝送遅延","信号・伝達","文字が通信路の異なる距離を通って遅れて到着する。","遅延量","経路の長さ","文字ごとの遅延を持つ移動を描く。"],
[436,"文字のパケット分割","信号・伝達","入力文字列を小さな通信パケットに分割する。","パケット長","区間の余白","UTF-8バイト単位の区分をグリッド表示。"],
[437,"文字のフレームドロップ","信号・伝達","時間の一部のフレームだけ欠落するように描く。","欠落率","更新速度","時間を離散化し保持フレームを選択。"],
[438,"文字のバッファリング","信号・伝達","文字が待機列から順に受け渡される。","保持数","処理速度","待機列と処理済み文字を別の行に表示。"],
[439,"文字の反響信号","信号・伝達","文字像が遅延の異なる反響として重なる。","反響距離","減衰率","離散的な遅延像を段階的に重畳。"],
[440,"文字のフィルタリング","信号・伝達","字形密度の信号をローパス処理して滑らかにする。","フィルタ幅","元信号の濃さ","列密度に移動平均を適用。"],
[441,"文字のエイリアシング","信号・伝達","粗い標本化で輪郭の異なるパターンが生じる。","標本間隔","標本の位相","ずらした格子で文字点をサンプリング。"],
[442,"文字の線形補間復元","信号・伝達","少数のサンプルを線形補間して信号へ復元する。","サンプル数","比較信号濃さ","列密度の間引きと線形補間。"],
[443,"文字の通信路ノイズ","信号・伝達","送信された文字像にノイズを加え受信像を示す。","ノイズ強度","伝達の残像","字形点をノイズで部分反転・変位。"],
[444,"文字のハッシュ指紋","信号・伝達","文字列を固定の短いビットパターンに変換する。","パターンサイズ","ビットの色差","FNV-1aの32ビットハッシュを図示。暗号学的ハッシュではない。"],
[445,"文字のBloomフィルタ","信号・伝達","文字集合を複数のハッシュ位置に記録する。","フィルタ長","ハッシュ数","簡易Bloomフィルタのビット配列を実際に生成。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 420:case 421:case 422:{let bits=byteBits(),n=mode===422?7:mode===421?9:8,rows=[];if(mode===422){for(let j=0;j<bits.length;j+=4)rows.push(ham74(bits.slice(j,j+4)).join(''))}else{for(let j=0;j<bits.length;j+=8){let v=bits.slice(j,j+8);rows.push(mode===421?v+(v.split('1').length-1)%2:v)}}let cols=Math.max(1,Math.ceil(rows.length/12)),r=Math.ceil(rows.length/cols),unit=Math.min(W*.82/(cols*(n+1)),H*.72/Math.max(1,r))*(.47+a*.5);for(let i=0;i<rows.length;i++){let x=CX-cols*(n+1)*unit/2+Math.floor(i/r)*(n+1)*unit,y=CY-r*unit/2+i%r*unit;for(let j=0;j<n;j++){let v=rows[i][j]==='1',special=mode===421&&j===8||mode===422&&[0,1,3].includes(j);ctx.fillStyle=special?'#e3ae63':ink();ctx.globalAlpha=special?.2+b*.8:v?.35+b*.65:.08;ctx.fillRect(x+j*unit,y,unit*.81,unit*.81)}}}break;

case 423:{let key='huff',tree=analysisCache[key];if(!tree){let nodes=freqItems().map(([ch,n])=>({ch,n}));while(nodes.length>1){nodes.sort((a,b)=>a.n-b.n);let l=nodes.shift(),r=nodes.shift();nodes.push({n:l.n+r.n,l,r})}tree=analysisCache[key]=nodes[0]}function depth(node){return node&&!node.ch?1+Math.max(depth(node.l),depth(node.r)):0}let d=depth(tree),dy=H*(.3+a*.42)/Math.max(1,d);function visit(node,x0,x1,y,parent){if(!node)return;let x=(x0+x1)/2;if(parent){ctx.globalAlpha=.15+b*.8;line(parent.x,parent.y,x,y)}glyph(node.ch||String(node.n),x,y,Math.min(.38,(x1-x0)/fs*.6),0,.95);if(node.l){visit(node.l,x0,x,y+dy,{x,y});visit(node.r,x,x1,y+dy,{x,y})}}visit(tree,W*.08,W*.92,CY-d*dy/2,null)}break;

case 424:{let seq=Array.from(word()),n=seq.length,rows=Array.from({length:n},(_,i)=>seq.slice(i).concat(seq.slice(0,i))).sort((a,b)=>a.join('').localeCompare(b.join(''))),r=Math.max(1,Math.ceil(n*(.15+a*.85))),sp=Math.min(W*.78/Math.max(1,n),H*.72/r);for(let y=0;y<r;y++)for(let x=0;x<n;x++){let X=CX+(x-(n-1)/2)*sp,Y=CY+(y-(r-1)/2)*sp;if(x===n-1){ctx.globalAlpha=.1+b*.4;ctx.fillRect(X-sp*.47,Y-sp*.47,sp*.94,sp*.94)}glyph(rows[y][x],X,Y,Math.min(.45,sp/fs*.65),0,x===n-1?1:.35+b*.25)}}break;

case 425:{let chars=Array.from(word()),dict=new Map(),list=[],temp='';for(let ch of chars){let q=temp+ch;if(dict.has(q)){temp=q;continue}let id=dict.size+1,parent=dict.get(temp)||0;dict.set(q,id);list.push({q,id,parent});temp=''}if(temp)list.push({q:temp,id:dict.get(temp),parent:0});let n=Math.max(1,Math.ceil(list.length*(.2+a*.8))),sp=Math.min(H*.76/n,fs*.6);for(let i=0;i<n;i++){let v=list[i];if(!v)continue;let y=CY+(i-(n-1)/2)*sp;glyph(String(v.id),W*.23,y,.28);glyph(v.q,W*.49,y,Math.min(.6,sp/fs*.65));ctx.globalAlpha=.2+b*.65;line(W*.28,y,W*.36,y);if(v.parent)glyph('←'+v.parent,W*.75,y,.25,0,b)}}break;

case 426:{let bit=Math.min(7,Math.floor(a*8));for(let p of pts){let val=Math.min(255,Math.round(p.d*36)),on=(val>>bit)&1;ctx.globalAlpha=on?1:.06+b*.4;dot(p.x,p.y,step*.72)}}break;

case 427:{let bits=byteBits(),n=8+Math.floor(a*24),rows=Math.ceil(bits.length/n),sp=Math.min(W*.8/n,H*.75/Math.max(1,rows));for(let i=0;i<bits.length;i++){let x=CX+(i%n-(n-1)/2)*sp,y=CY+(Math.floor(i/n)-(rows-1)/2)*sp;ctx.globalAlpha=bits[i]==='1'?1:.1;ctx.fillRect(x-sp*(.46-b*.25),y-sp*(.46-b*.25),sp*(.92-b*.5),sp*(.92-b*.5))}}break;

case 428:{let code=ham74(byteBits().slice(0,4)),i=Math.min(6,Math.floor(a*7)),bad=code.slice();bad[i]^=1;let syndrome=(bad[0]^bad[2]^bad[4]^bad[6])+2*(bad[1]^bad[2]^bad[5]^bad[6])+4*(bad[3]^bad[4]^bad[5]^bad[6]),sp=W*.105,d=H*.18;for(let j=0;j<7;j++){let x=CX+(j-3)*sp;glyph(String(code[j]),x,CY-d,.57);glyph(String(bad[j]),x,CY,.57,0,1,j+1===syndrome?'#e58c6a':ink());glyph(String(code[j]),x,CY+d,.57);if(j+1===syndrome){ctx.globalAlpha=.25+b*.7;ctx.strokeRect(x-sp*.4,CY-fs*.35,sp*.8,fs*.7);line(x,CY+fs*.4,x,CY+d-fs*.4)}}}break;

case 429:case 430:case 431:{let f=signalProfile(),n=f.length,amp=H*.23,phase=0;ctx.globalAlpha=.32;whole(CX,CY,1,0,.25);ctx.globalAlpha=.92;ctx.beginPath();for(let i=0;i<n;i++){let u=i/n,x=W*.08+u*W*.84,v=f[i],q;if(mode===429)q=Math.sin(u*TAU*(4+a*25)+t*.6)*(.2+b*v*.8);else if(mode===430){phase+=TAU*(3+a*18+b*v*26)/n;q=Math.sin(phase+t)}else q=Math.sin(u*TAU*(4+a*25)+v*b*TAU+t*.5);let y=CY+q*amp;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}break;

case 432:case 433:case 434:{let bits=byteBits().slice(0,16+Math.floor(a*64)),n=bits.length,w=W*.84/Math.max(1,n),x0=CX-W*.42,y0=CY+H*.15,h=H*(.1+b*.25);ctx.globalAlpha=.83;for(let i=0;i<n;i++){let x=x0+i*w,v=Number(bits[i]);if(mode===432){let len=w*(v?.4+b*.55:.13+b*.2);line(x,y0,x,y0-h);line(x,y0-h,x+len,y0-h);line(x+len,y0-h,x+len,y0);line(x+len,y0,x+w,y0)}else if(mode===433){let start=x+w*(v?.15+b*.55:.08),len=w*.16;line(start,y0,start,y0-h);line(start,y0-h,start+len,y0-h);line(start+len,y0-h,start+len,y0)}else{let first=v?y0:y0-h,second=v?y0-h:y0;line(x,first,x+w/2,first);line(x+w/2,first,x+w/2,second);line(x+w/2,second,x+w,second)}}}break;

case 435:{let n=glyphs.length,d=W*(.18+a*.25);for(let i=0;i<n;i++){let g=glyphs[i],u=clamp(((t*(.5+b*2))%2.5)-i*a*.35);glyph(g.ch,g.x-d*(1-u),CY+Math.sin(i)*fs*.14*(1-u),.8,0,.25+.75*u)}}break;

case 436:{let data=Array.from(new TextEncoder().encode(word())),n=1+Math.floor(a*8),count=Math.ceil(data.length/n),cols=Math.min(5,count),rows=Math.ceil(count/cols),sp=Math.min(W*.8/Math.max(1,cols),H*.75/Math.max(1,rows));for(let i=0;i<count;i++){let x=CX+(i%cols-(cols-1)/2)*sp,y=CY+(Math.floor(i/cols)-(rows-1)/2)*sp,r=sp*(.48-b*.2);ctx.globalAlpha=.55;ctx.strokeRect(x-r,y-r,r*2,r*2);let label=data.slice(i*n,(i+1)*n).map(v=>v.toString(16).padStart(2,'0')).join(' ');glyph(label,x,y,Math.min(.28,sp/(fs*Math.max(1,label.length))*.85))}}break;

case 437:{let frames=Math.floor(t*(.5+b*11)),q=frames;while(q>0&&rand(q)<a*.86)q--;let u=q/(.5+b*11);for(let i=0;i<glyphs.length;i++){let g=glyphs[i];glyph(g.ch,g.x+Math.sin(u*2+i*.4)*fs*.4,CY+Math.sin(u*1.5+i)*H*.20,1,Math.cos(u+i)*.18)}}break;

case 438:{let n=glyphs.length,max=1+Math.floor(a*Math.max(1,n)),k=Math.floor(t*(.3+b*3))%Math.max(1,n+max);for(let i=0;i<n;i++){let g=glyphs[i],ready=i<k,wait=i>=k&&i<k+max;glyph(g.ch,g.x,ready?CY+H*.17:CY-H*.17,.8,0,ready?1:wait?.8:.14)}}break;

case 439:{let n=7;for(let i=n-1;i>=0;i--){let q=t-i*.1,alpha=Math.pow(1-b*.8,i)*.8;whole(CX+i*a*W*.035,CY+Math.sin(q*1.4)*H*.10,1,0,alpha*.45)}whole(CX,CY+Math.sin(t*1.4)*H*.1)}break;

case 440:{let f=signalProfile(),n=f.length,r=1+Math.floor(a*18),max=H*.48;ctx.globalAlpha=.05+b*.6;ctx.beginPath();for(let i=0;i<n;i++){let x=i/n*W,y=CY-f[i]*max;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.globalAlpha=1;ctx.beginPath();for(let i=0;i<n;i++){let sum=0,num=0;for(let j=Math.max(0,i-r);j<=Math.min(n-1,i+r);j++){sum+=f[j];num++}let y=CY-sum/num*max;i?ctx.lineTo(i/n*W,y):ctx.moveTo(0,y)}ctx.stroke()}break;

case 441:{let gap=step*(1+a*7),phase=b*gap;for(let y=phase;y<H;y+=gap)for(let x=phase*.7;x<W;x+=gap){if(y<0||x<0)continue;if(grid[Math.floor(y/step)*gw+Math.floor(x/step)])dot(x,y,Math.max(.7,step*.82))}}break;

case 442:{let f=signalProfile(),n=f.length,samples=3+Math.floor(a*40),v=Array.from({length:samples},(_,i)=>f[Math.floor(i/(samples-1)*(n-1))]);ctx.globalAlpha=b*.65;ctx.beginPath();for(let i=0;i<n;i++){let x=i/(n-1)*W,y=CY-f[i]*H*.38;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.globalAlpha=1;ctx.beginPath();for(let i=0;i<samples;i++){let x=i/(samples-1)*W,y=CY-v[i]*H*.38;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();for(let i=0;i<samples;i++)dot(i/(samples-1)*W,CY-v[i]*H*.38,1.4)}break;

case 443:{whole(CX,CY,1,0,.06+b*.32);for(let i=0;i<pts.length;i++){let p=pts[i];if(rand(i)>a*.38){ctx.globalAlpha=.85;dot(p.x+(rand(i+7)-.5)*a*step*4,p.y+(rand(i+9)-.5)*a*step*4,step*.65)}}for(let i=0;i<Math.floor(a*750);i++){ctx.globalAlpha=.2;dot(rand(i+200)*W,rand(i+400)*H,1)}}break;

case 444:{let h=fnv32(word()),bits=h.toString(2).padStart(32,'0'),sp=Math.min(W/10,H/6)*(.45+a*.5);for(let i=0;i<32;i++){let x=CX+(i%8-3.5)*sp,y=CY+(Math.floor(i/8)-1.5)*sp;ctx.fillStyle=bits[i]==='1'?ink():'#77a9b6';ctx.globalAlpha=bits[i]==='1'?1:.12+b*.55;ctx.fillRect(x-sp*.43,y-sp*.43,sp*.86,sp*.86)}}break;

case 445:{let n=24+Math.floor(a*120),k=1+Math.floor(b*5),bits=new Uint8Array(n);for(let ch of new Set(Array.from(word())))for(let i=0;i<k;i++)bits[fnv32(ch,2166136261+i*313)%n]=1;let cols=Math.ceil(Math.sqrt(n*1.6)),rows=Math.ceil(n/cols),sp=Math.min(W*.76/cols,H*.73/rows);for(let i=0;i<n;i++){let x=CX+(i%cols-(cols-1)/2)*sp,y=CY+(Math.floor(i/cols)-(rows-1)/2)*sp;ctx.globalAlpha=bits[i]?1:.09;ctx.fillRect(x-sp*.38,y-sp*.38,sp*.76,sp*.76)}}break;

 }
});
