// 組版 — register stable zero-based IDs.
registerTechniques([
[42,"曲線上の組版","組版","文字を波打つベースラインに沿わせる。","曲率","波の数","曲線の接線方向へグリフを回転。"],
[43,"縦組み","組版","文字を縦方向に積み、複数列へ流す。","行間","列あたり文字数","日本語の縦方向配置。句読点の厳密な縦組み処理は省略。"],
[44,"円形組版","組版","文字を円周上に沿わせて並べる。","半径","文字間隔","文字を円弧上の接線方向に回転。"],
[45,"グリッド組版","組版","文字を規則的なセルに配置する。","列数","セル間隔","等間隔の文字セルによる組版。"],
[46,"文字間隔の変調","組版","文字間の空白を周期的に変化させる。","字間振幅","変調速度","グリフ間隔に周期関数を適用。"],
[80,"文字の編列シャッフル","組版","文字列の並び順が可逆的に入れ替わる。","交換範囲","交換速度","決定的な置換と元の位置の補間。"],
[81,"大小対比組版","組版","大小の強弱によって読む順序を変える。","対比量","強調周期","グリフごとのサイズを周期的に変化。"],
[82,"文字の均等割付","組版","文を一定幅に引き伸ばしたり詰めたりする。","割付幅","字形の伸縮","文字間隔とグリフの横幅を調整。"],
[83,"蛇行する文章","組版","読み進める経路が折り返す配置を作る。","折返し長","行間","文字列を交互方向の行へ配置。"],
[190,"多角形組版","組版","文字を多角形の辺に沿わせて配置する。","頂点数","多角形サイズ","正多角形の辺を補間して配置。"],
[191,"ベジェ曲線組版","組版","複数の制御点から作られた曲線に文字を並べる。","制御点の高さ","曲線の反転","三次ベジェ曲線の位置と接線方向を使用。"],
[192,"放射状組版","組版","文字列が中心から外側に伸びる放射状の構造をつくる。","放射本数","放射距離","複数の半径方向に文字を繰り返す。"],
[193,"段組みタイポグラフィ","組版","文章を複数の列に分割して紙面を構成する。","段数","段間余白","入力文字列を順に列へ流す。"],
[194,"交差する縦横組み","組版","同一の文字列を縦と横に配置して交差させる。","交点位置","字間","直交する二つの文字列。"],
[195,"文字の階段配置","組版","文字列を階段状の離散的な高さに配置する。","段差","段数","文字位置に段階的な高さを適用。"],
[228,"短冊コラージュ","組版","文字像の断片を短冊として並べ替える。","短冊数","入れ替え量","固定乱数で垂直スライスを置換する。"],
[229,"文字の改行位相","組版","行ごとの開始位置の違いを見比べる。","一行の文字数","行の開始ずれ","文字列を折り返して行ごとに位相を調整。"],
[230,"文字の格子階層","組版","大きな文字と小さな文字を複数段で並べる。","階層深さ","縮小比","段ごとに縮小する文字反復。"],
[231,"文字の中心線整列","組版","文字ごとに中心線を合わせて配置する。","整列量","字形の強弱","異なる字形サイズを中心位置に補間。"],
[255,"文字の交互対称配列","組版","奇数位置と偶数位置を独立した行に配置する。","行間","行のずれ","位置の偶奇でグループ化。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 42:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],q=(g.x-CX)/W*TAU*(.6+b*4)+t*.8;glyph(g.ch,g.x,CY+Math.sin(q)*H*a*.25,.9,Math.atan(Math.cos(q)*a*(.5+b*3)))}break;

case 43:{let n=Math.max(1,Math.min(glyphs.length,2+Math.floor(b*10))),cols=Math.ceil(glyphs.length/n),sp=Math.min(W/(cols+1),H/(n+1),fs*(.65+a*.65));for(let i=0;i<glyphs.length;i++){let col=Math.floor(i/n),row=i%n;glyph(glyphs[i].ch,CX+((cols-1)/2-col)*sp,CY+(row-(Math.min(n,glyphs.length)-1)/2)*sp,Math.min(.9,sp/fs*.9))}}break;

case 44:{let r=Math.min(W,H)*(.17+a*.25),n=glyphs.length;for(let i=0;i<n;i++){let q=t*.2-Math.PI/2+i*TAU/Math.max(1,n)*(.45+b*.75);glyph(glyphs[i].ch,CX+Math.cos(q)*r,CY+Math.sin(q)*r,Math.min(.75,r*TAU/Math.max(1,n)/fs*.72),q+Math.PI/2)}}break;

case 45:{let cols=Math.max(1,Math.min(glyphs.length,1+Math.floor(a*10))),rows=Math.ceil(glyphs.length/cols),sp=Math.min(W/(cols+1),H/(rows+1),fs*(.7+b*.85));for(let i=0;i<glyphs.length;i++){let x=CX+(i%cols-(cols-1)/2)*sp,y=CY+(Math.floor(i/cols)-(rows-1)/2)*sp;ctx.globalAlpha=.2;ctx.strokeRect(x-sp/2,y-sp/2,sp,sp);ctx.globalAlpha=1;glyph(glyphs[i].ch,x,y,Math.min(.85,sp/fs*.7))}}break;

case 46:{let gaps=glyphs.map((g,i)=>g.w*(1+a*Math.sin(t*(.2+b*4)+i*.8)*.75)),tot=gaps.reduce((x,y)=>x+y,0),scale=Math.min(1,W*.9/Math.max(1,tot)),x=CX-tot*scale/2;for(let i=0;i<glyphs.length;i++){glyph(glyphs[i].ch,x+gaps[i]*scale/2,CY,scale*.88);x+=gaps[i]*scale}}break;

case 80:{let n=glyphs.length,phase=t*(.2+b*1.7),k=Math.floor(phase),u=(1-Math.cos((phase%1)*Math.PI))/2,ids=Array.from({length:n},(_,i)=>i);for(let i=0;i<n;i++){let j=Math.max(0,Math.min(n-1,i+Math.round((rand(i+k*73)-.5)*a*n)));[ids[i],ids[j]]=[ids[j],ids[i]]}for(let i=0;i<n;i++){let g=glyphs[i],dest=glyphs[ids[i]];glyph(g.ch,mix(g.x,dest.x,u),CY+Math.sin(u*Math.PI)*(i%2?1:-1)*a*fs*.6,.85)}}break;

case 81:{let n=glyphs.length,sc=glyphs.map((g,i)=>1+a*.8*Math.cos(i*(.4+b*2)+t*.6)),widths=glyphs.map((g,i)=>g.w*sc[i]),total=widths.reduce((x,y)=>x+y,0),fit=Math.min(1,W*.87/Math.max(1,total)),x=CX-total*fit/2;for(let i=0;i<n;i++){glyph(glyphs[i].ch,x+widths[i]*fit/2,CY,sc[i]*fit);x+=widths[i]*fit}}break;

case 82:{let n=glyphs.length,width=W*(.28+a*.64);for(let i=0;i<n;i++){let g=glyphs[i],x=CX-width/2+(i+.5)*width/Math.max(1,n);ctx.save();ctx.translate(x,CY);ctx.scale(.5+b*.85,1);glyph(g.ch,0,0,Math.min(1,width/Math.max(1,n)/fs));ctx.restore()}}break;

case 83:{let n=glyphs.length,cols=Math.max(1,Math.min(n,2+Math.floor(a*9))),rows=Math.ceil(n/cols),sp=Math.min(W/(cols+1),H/(rows+1),fs*.95);for(let i=0;i<n;i++){let r=Math.floor(i/cols),c=r%2?cols-1-i%cols:i%cols,x=CX+(c-(cols-1)/2)*sp,y=CY+(r-(rows-1)/2)*sp*(.6+b*.9);glyph(glyphs[i].ch,x,y,Math.min(.85,sp/fs*.8));if(i<n-1){let nr=Math.floor((i+1)/cols),nc=nr%2?cols-1-(i+1)%cols:(i+1)%cols;ctx.globalAlpha=.2;line(x,y+sp*.46,CX+(nc-(cols-1)/2)*sp,CY+(nr-(rows-1)/2)*sp*(.6+b*.9)+sp*.46);ctx.globalAlpha=1}}}break;

case 190:{let n=3+Math.floor(a*8),r=Math.min(W,H)*(.12+b*.32),len=glyphs.length;for(let i=0;i<len;i++){let u=i/Math.max(1,len)*n,e=Math.floor(u),f=u-e,q=e*TAU/n-Math.PI/2,v=q+TAU/n,x=mix(Math.cos(q),Math.cos(v),f),y=mix(Math.sin(q),Math.sin(v),f);glyph(glyphs[i].ch,CX+r*x,CY+r*y,Math.min(.8,r*TAU/Math.max(1,len)/fs*.7),q+Math.PI/n+Math.PI/2)}}break;

case 191:{let p0=[W*.12,CY],p1=[W*.32,CY-a*H*.6],p2=[W*.68,CY+(b-.5)*H*.95],p3=[W*.88,CY];function at(u){let v=1-u;return [v**3*p0[0]+3*v*v*u*p1[0]+3*v*u*u*p2[0]+u**3*p3[0],v**3*p0[1]+3*v*v*u*p1[1]+3*v*u*u*p2[1]+u**3*p3[1]]}for(let i=0;i<glyphs.length;i++){let u=(i+.5)/glyphs.length,[x,y]=at(u),[xx,yy]=at(u+.001);glyph(glyphs[i].ch,x,y,.9,Math.atan2(yy-y,xx-x))}ctx.globalAlpha=.2;ctx.beginPath();ctx.moveTo(...p0);ctx.bezierCurveTo(...p1,...p2,...p3);ctx.stroke()}break;

case 192:{let n=3+Math.floor(a*9),r=Math.min(W,H)*(.15+b*.25);for(let i=0;i<n;i++){let q=i*TAU/n+t*.12;for(let j=0;j<glyphs.length;j++){let d=(.15+.85*(j+1)/glyphs.length)*r;glyph(glyphs[j].ch,CX+Math.cos(q)*d,CY+Math.sin(q)*d,Math.min(.44,r/Math.max(1,glyphs.length)/fs*.7),q,.75)}}}break;

case 193:{let n=Math.max(1,Math.min(glyphs.length,1+Math.floor(a*7))),rows=Math.ceil(glyphs.length/n),w=W*.85/n,dy=Math.min(fs*.8,H*.76/Math.max(1,rows));for(let i=0;i<glyphs.length;i++){let col=Math.floor(i/rows),r=i%rows;glyph(glyphs[i].ch,CX+(col-(n-1)/2)*w,CY+(r-(rows-1)/2)*dy,Math.min(.8,w/fs*(.85-b*.45),dy/fs*.8))}ctx.globalAlpha=.2;for(let c=1;c<n;c++)line(CX+(c-n/2)*w,H*.17,CX+(c-n/2)*w,H*.83)}break;

case 194:{let cx=W*(.25+a*.5),sp=Math.min(fs*(.45+b*.5),H*.75/Math.max(1,glyphs.length));for(let i=0;i<glyphs.length;i++){let g=glyphs[i],u=i-(glyphs.length-1)/2;glyph(g.ch,cx+u*sp,CY,.7,0,.8);glyph(g.ch,cx,CY+u*sp,.7,0,.7)}}break;

case 195:{let n=2+Math.floor(b*8);for(let i=0;i<glyphs.length;i++){let g=glyphs[i],y=(Math.floor(i/glyphs.length*n)-(n-1)/2)*a*H*.055;glyph(g.ch,g.x,CY+y,.85)}}break;

case 228:{let n=3+Math.floor(a*20),width=W/n;maskEffect(()=>{for(let i=0;i<n;i++){let x=Math.floor(i*width),w=Math.min(W-x,Math.ceil(width));let shift=(rand(i+57)-.5)*b*W*.4;ctx.drawImage(mask,x,0,w,H,x+shift,0,w,H)}})}break;

case 229:{let n=Math.max(1,Math.min(glyphs.length,2+Math.floor(a*10))),rows=Math.ceil(glyphs.length/n),sp=Math.min(W/(n+2),H/(rows+1),fs*.95);for(let i=0;i<glyphs.length;i++){let r=Math.floor(i/n),c=i%n;glyph(glyphs[i].ch,CX+(c-(n-1)/2)*sp+Math.sin(r*1.8)*b*sp*2,CY+(r-(rows-1)/2)*sp,Math.min(.9,sp/fs*.8))}}break;

case 230:{let n=2+Math.floor(a*6),scale=.48+b*.39,total=0;for(let i=0;i<n;i++)total+=fs*Math.pow(scale,i);let y=CY-total/2;for(let i=0;i<n;i++){let r=Math.pow(scale,i);whole(CX,y+fs*r*.5,r,0,.9);y+=fs*r}}break;

case 231:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],q=.7+b*.5*Math.sin(i*2+t*.3),y=CY+Math.sin(i*1.7)*fs*.42*(1-a);glyph(g.ch,g.x,y,q+.25);ctx.globalAlpha=.25;line(g.x-g.w/2,y,g.x+g.w/2,y);ctx.globalAlpha=1}break;

case 255:{let n=glyphs.length,cols=Math.ceil(n/2),sp=Math.min(W*.8/Math.max(1,cols),fs*1.1),d=H*(.08+a*.22);for(let i=0;i<n;i++){let row=i%2,x=CX+(Math.floor(i/2)-(cols-1)/2)*sp+(row?b*sp*.7:0);glyph(glyphs[i].ch,x,CY+(row?d:-d),.85)}}break;

 }
});
