// 編集・紙面 — register stable zero-based IDs.
registerTechniques([
[480,"文字の総ルビ組版","編集・紙面","副入力を本文全体に付くルビとして配置する。","ルビの大きさ","ルビと本文の距離","Canvasによる編集・紙面構造の視覚実験。"],
[481,"文字の割注組版","編集・紙面","副入力を二行の小さな注釈に分け本文の途中に挿入する。","割注の位置","割注の文字サイズ","Canvasによる編集・紙面構造の視覚実験。"],
[482,"文字の行間対訳","編集・紙面","原文の下に副入力を独立した訳文として配置する。","訳文サイズ","行間","Canvasによる編集・紙面構造の視覚実験。"],
[483,"文字の欄外注","編集・紙面","本文の特定位置と欄外の注釈を細線で結ぶ。","注釈位置","欄外の余白","Canvasによる編集・紙面構造の視覚実験。"],
[484,"文字の脚注参照","編集・紙面","参照番号を付けた本文とページ下部の脚注を描く。","参照位置","脚注の距離","Canvasによる編集・紙面構造の視覚実験。"],
[485,"文字の対照校訂","編集・紙面","原文と副入力を並べ、同じ位置で異なる文字を強調する。","対照幅","異同の強調","Canvasによる編集・紙面構造の視覚実験。"],
[486,"文字の挿入校正","編集・紙面","挿入符号と副入力で追記箇所を指示する。","挿入位置","挿入文字サイズ","Canvasによる編集・紙面構造の視覚実験。"],
[487,"文字の削除校正","編集・紙面","文字列の一部に校正用の取消線を付ける。","削除位置","削除範囲","Canvasによる編集・紙面構造の視覚実験。"],
[488,"文字の転置校正","編集・紙面","二つの文字の入れ替えを曲線で指示する。","交換位置","交換距離","Canvasによる編集・紙面構造の視覚実験。"],
[489,"文字の黒塗り編集","編集・紙面","文字の一部を不透明な長方形で覆う。","隠す位置","隠す幅","Canvasによる編集・紙面構造の視覚実験。"],
[490,"文字のパリンプセスト","編集・紙面","旧文を削って別の文字列を書き重ねたページ風の表現。","旧層の濃さ","削り跡の量","Canvasによる編集・紙面構造の視覚実験。"],
[491,"文字の手書き訂正","編集・紙面","斜線で消した文字のそばに副入力の訂正案を描く。","訂正箇所","訂正の高さ","Canvasによる編集・紙面構造の視覚実験。"],
[492,"文字の折込ページ","編集・紙面","折り込まれた紙面を展開し文字の一部を見せる。","展開角","折込幅","Canvasによる編集・紙面構造の視覚実験。"],
[493,"文字の観音開き","編集・紙面","左右の扉が外へ開く冊子を模した展示。","開き具合","中央の幅","Canvasによる編集・紙面構造の視覚実験。"],
[494,"文字の小口絵","編集・紙面","本の小口に文字の断片が現れる様子を模す。","めくり具合","紙の層数","Canvasによる編集・紙面構造の視覚実験。"],
[495,"文字のノド隠れ","編集・紙面","見開きの中央で文字が歪み一部が見えなくなる。","ノドの幅","湾曲の強さ","Canvasによる編集・紙面構造の視覚実験。"],
[496,"文字のページカール","編集・紙面","紙をめくる曲面を帯状の字形変形で表現する。","めくり位置","巻きの強さ","Canvasによる編集・紙面構造の視覚実験。"],
[497,"文字の束見本","編集・紙面","ページの縁を積み、最上面に本文を配置する。","紙の厚さ","積層数","Canvasによる編集・紙面構造の視覚実験。"],
[498,"文字の見出しタブ","編集・紙面","文字をページの小口に付く索引タブへ配置する。","タブ間隔","タブの幅","Canvasによる編集・紙面構造の視覚実験。"],
[499,"文字の版面設計","編集・紙面","版面と外側の紙面の比率を可視化する。","天・地の余白","左右の余白","Canvasによる編集・紙面構造の視覚実験。"],
[500,"文字のベースライングリッド","編集・紙面","文字の上下位置を共通の基準線で揃える。","基準線の間隔","罫線の強さ","Canvasによる編集・紙面構造の視覚実験。"],
[501,"文字のぶら下げ組版","編集・紙面","末尾の句読点を版面の外側へ出す組版を模す。","行末位置","ぶら下げ量","Canvasによる編集・紙面構造の視覚実験。"],
[502,"文字の光学的マージン","編集・紙面","小さな字形の視覚的な端を揃えるため位置をずらす。","補正量","基準線の濃さ","Canvasによる編集・紙面構造の視覚実験。"],
[503,"文字の傍点","編集・紙面","各文字の上に強調記号を置く。","傍点サイズ","傍点の距離","Canvasによる編集・紙面構造の視覚実験。"],
[504,"文字の括弧注釈","編集・紙面","文字列の選択範囲を連続する括弧で注釈する。","囲む範囲","括弧の距離","Canvasによる編集・紙面構造の視覚実験。"],
[505,"文字の原稿用紙","編集・紙面","一文字ずつ正方形の原稿用紙に配置する。","列数","罫線余白","Canvasによる編集・紙面構造の視覚実験。"],
[506,"文字の縦中横","編集・紙面","縦組みの中で副入力を横組みにする。","文字サイズ","行送り","Canvasによる編集・紙面構造の視覚実験。"],
[507,"文字の柱とノンブル","編集・紙面","冊子の本文と柱・ページ番号の関係を示す。","柱の位置","ノンブルサイズ","Canvasによる編集・紙面構造の視覚実験。"],
[508,"文字のコンコーダンス","編集・紙面","同じ文字の出現位置と前後の文脈を一覧表示する。","抽出位置","文脈幅","Canvasによる編集・紙面構造の視覚実験。"],
[509,"文字の相互参照","編集・紙面","本文中の二つの離れた位置を参照線で結ぶ。","参照位置","接続線の高さ","Canvasによる編集・紙面構造の視覚実験。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 480:{whole();pageText(targetWord,CX,CY-fs*(.48+b*.7),W*.77,.2+a*.45)}break;

case 481:{let n=glyphs.length,k=Math.min(n,Math.floor(a*(n+1))),x=W*.12,room=W*.76,small=Math.min(fs*(.25+b*.3),room*.32/Math.max(1,Math.ceil(Array.from(targetWord).length/2))),arr=Array.from(targetWord),half=Math.ceil(arr.length/2),gap=Math.max(fs*.55,Math.min(room*.34,half*small+fs*.4)),cell=(room-gap)/Math.max(1,n);for(let i=0;i<n;i++)glyph(glyphs[i].ch,x+(i+.5)*cell+(i>=k?gap:0),CY,Math.min(.78,cell/fs*.85));let xx=x+k*cell+gap/2;pageText(arr.slice(0,half).join(''),xx,CY-small*.49,gap*.88,small/fs);pageText(arr.slice(half).join(''),xx,CY+small*.49,gap*.88,small/fs)}break;

case 482:{whole(CX,CY-H*.1,.84);pageText(targetWord,CX,CY+H*(.05+b*.27),W*.8,.25+a*.65);ctx.globalAlpha=.22;line(W*.12,CY,W*.88,CY)}break;

case 483:{let x=W*(.61+b*.24),y=CY-H*.24,k=Math.min(glyphs.length-1,Math.floor(a*glyphs.length));pageText(word(),W*.38,CY,W*.55,.76);let gx=W*.105+(k+.5)*W*.55/glyphs.length;pageText(targetWord,x,y,W*.29,.4,1,'#79a9bb');ctx.globalAlpha=.65;line(gx,CY-fs*.35,gx,y+fs*.23);line(gx,y+fs*.23,x,y+fs*.23)}break;

case 484:{whole(CX,CY-H*.12,.78);let k=Math.min(glyphs.length-1,Math.floor(a*glyphs.length)),g=glyphs[k];glyph('1',CX+(g.x-CX)*.78+fs*.33,CY-H*.12-fs*.35,.25,0,1,'#dfaa66');let y=CY+H*(.12+b*.24);ctx.globalAlpha=.5;line(W*.12,y-fs*.45,W*.43,y-fs*.45);pageText('1. '+targetWord,CX,y,W*.76,.4)}break;

case 485:{let x=Array.from(word()),y=Array.from(targetWord),n=Math.max(x.length,y.length,1),sp=W*.78/n,dy=H*(.12+a*.23);for(let i=0;i<n;i++){let X=CX+(i-(n-1)/2)*sp,d=x[i]!==y[i];if(d){ctx.fillStyle='#d19763';ctx.globalAlpha=.08+b*.3;ctx.fillRect(X-sp*.47,CY-dy-fs*.43,sp*.94,dy*2+fs*.86)}glyph(x[i]||'·',X,CY-dy,Math.min(.68,sp/fs*.8),0,1,d?'#dfaa66':ink());glyph(y[i]||'·',X,CY+dy,Math.min(.68,sp/fs*.8),0,1,d?'#dfaa66':ink())}}break;

case 486:{whole();let n=glyphs.length,k=Math.min(n-1,Math.floor(a*n)),x=glyphs[k].x-fs*.4,y=CY+fs*.48;ctx.strokeStyle='#dfaa66';ctx.globalAlpha=.92;line(x-fs*.15,y+fs*.13,x,y);line(x,y,x+fs*.15,y+fs*.13);line(x,y+fs*.07,x,y+H*.13);pageText(targetWord,Math.max(W*.18,Math.min(W*.82,x)),CY+fs*.6+H*.13,W*.34,.23+b*.45,1,'#dfaa66')}break;

case 487:{whole();let n=glyphs.length,k=Math.min(n-1,Math.floor(a*n)),j=Math.min(n-1,k+Math.floor(b*n));ctx.strokeStyle='#dfaa66';ctx.lineWidth=2;line(glyphs[k].x-glyphs[k].w*.48,CY,glyphs[j].x+glyphs[j].w*.48,CY);line(glyphs[k].x-glyphs[k].w*.48,CY+fs*.09,glyphs[j].x+glyphs[j].w*.48,CY+fs*.09)}break;

case 488:{whole();let n=glyphs.length,i=Math.min(n-1,Math.floor(a*n)),j=Math.min(n-1,i+Math.max(1,Math.floor(b*n))),x=glyphs[i].x,y=glyphs[j].x;ctx.strokeStyle='#dfaa66';ctx.globalAlpha=.9;for(let sign of [-1,1]){ctx.beginPath();ctx.moveTo(x,CY+sign*fs*.49);ctx.quadraticCurveTo((x+y)/2,CY+sign*fs*(.8+b*1.5),y,CY+sign*fs*.49);ctx.stroke()}}break;

case 489:{whole();let n=glyphs.length,k=Math.min(n-1,Math.floor(a*n)),j=Math.min(n-1,k+Math.floor(b*n)),left=glyphs[k].x-glyphs[k].w*.46,right=glyphs[j].x+glyphs[j].w*.46;ctx.fillStyle=ink();ctx.globalAlpha=1;ctx.fillRect(left,CY-fs*.44,right-left,fs*.88)}break;

case 490:{whole(CX,CY,.99,.015,.1+a*.65);ctx.globalAlpha=.82;ctx.fillStyle=bg();for(let i=0;i<Math.floor(130*b);i++)ctx.fillRect(W*.1+rand(i+900)*W*.8,CY-fs*.5+rand(i+700)*fs,fs*(.1+rand(i+400)*.45),1+rand(i+200)*5);pageText(targetWord,CX,CY+fs*.14,W*.8,.92,1,'#79a9bb')}break;

case 491:{whole();let k=Math.min(glyphs.length-1,Math.floor(a*glyphs.length)),g=glyphs[k],y=CY-fs*(.65+b*1.1);ctx.strokeStyle='#dfaa66';line(g.x-g.w*.4,CY+fs*.37,g.x+g.w*.4,CY-fs*.37);line(g.x,CY-fs*.4,g.x,y+fs*.24);pageText(targetWord,Math.max(W*.2,Math.min(W*.8,g.x)),y,W*.35,.38,1,'#dfaa66')}break;

case 492:{let wid=W*(.14+b*.22),hinge=CX+W*.12,open=.08+a*.92,top=H*.18,ht=H*.64;pageRect(W*.10,top,hinge-W*.10,ht,.5);ctx.globalAlpha=.25;ctx.fillRect(hinge,top,wid*open,ht);ctx.globalAlpha=.65;line(hinge,top,hinge+wid*open,top+ht*(1-open)*.16);line(hinge,top+ht,hinge+wid*open,top+ht-ht*(1-open)*.16);line(hinge+wid*open,top+ht*(1-open)*.16,hinge+wid*open,top+ht-ht*(1-open)*.16);for(let g of glyphs){let x=g.x<=hinge?g.x:hinge+(g.x-hinge)*open;ctx.save();ctx.translate(x,CY);ctx.scale(g.x<=hinge?1:open,1);glyph(g.ch,0,0,.8);ctx.restore()}}break;

case 493:{let mid=W*(.16+b*.27),d=(W*.82-mid)/2,open=.10+a*.90,y=H*.19,h=H*.62;pageRect(CX-mid/2,y,mid,h,.5);for(let sign of [-1,1]){let x=CX+sign*mid/2,xx=x+sign*d*open;ctx.globalAlpha=.42;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,y+h*(1-open)*.18);ctx.lineTo(xx,y+h-h*(1-open)*.18);ctx.lineTo(x,y+h);ctx.closePath();ctx.stroke()}for(let g of glyphs){let dx=g.x-CX,lim=mid/2,x=CX+Math.sign(dx)*(Math.min(Math.abs(dx),lim)+Math.max(0,Math.abs(dx)-lim)*open);glyph(g.ch,x,CY,.76*(Math.abs(dx)<=lim?1:.55+open*.45))}}break;

case 494:{let n=7+Math.floor(b*35),w=W*.69,h=H*.51,shift=a*W*.15;for(let i=0;i<n;i++){let u=i/(n-1),x=CX-w/2+u*shift,y=CY-h/2+u*H*.1;ctx.globalAlpha=.26;line(x,y+h,x+w,y+h);line(x+w,y,x+w,y+h);if(i%2===0){let g=glyphs[i%glyphs.length];glyph(g.ch,x+w*.95,y+h+2,.18,0,.85)}}whole(CX+shift*.3,CY-H*.03,.72)}break;

case 495:{let width=W*(.018+a*.18);for(let g of glyphs){let dx=g.x-CX,fall=Math.exp(-Math.abs(dx)/Math.max(1,width*2));glyph(g.ch,g.x,CY+Math.sign(dx)*fall*b*fs*.43,.86*(1-fall*b*.55),fall*b*.12,.98-fall*.78)}ctx.globalAlpha=.24+b*.4;ctx.fillRect(CX-width*.16,H*.12,width*.32,H*.76)}break;

case 496:{let cut=W*(.12+a*.77),n=45,w=W/n;maskEffect(()=>{for(let i=0;i<n;i++){let x=i*w,dist=Math.max(0,x-cut),q=dist/Math.max(1,W-cut),xx=x-dist*q*b*.7,yy=H*.13*Math.sin(q*Math.PI)*b;ctx.globalAlpha=1-q*.28;ctx.drawImage(mask,x,0,w,H,xx,yy,w*(1-q*b*.8)+.5,H-yy*2)}ctx.globalAlpha=1});ctx.globalAlpha=.46;line(cut,H*.1,cut,H*.9)}break;

case 497:{let n=3+Math.floor(b*22),depth=H*(.03+a*.19);for(let i=n-1;i>=0;i--){let u=i/Math.max(1,n-1);pageRect(W*.14+u*depth*.18,H*.2+u*depth,W*.72,H*.48,.33)}whole(CX,CY-H*.06,.75)}break;

case 498:{let n=glyphs.length,width=W*(.055+b*.16),dy=H*(.27+a*.48)/Math.max(1,n),left=W*.24;pageRect(left,H*.11,W*.52,H*.78,.4);for(let i=0;i<n;i++){let y=CY+(i-(n-1)/2)*dy,x=left+W*.52;ctx.globalAlpha=.6;ctx.strokeRect(x,y-dy*.38,width,dy*.76);glyph(glyphs[i].ch,x+width/2,y,Math.min(.42,dy/fs*.58))}whole(CX,CY,.54)}break;

case 499:{let x=W*(.09+b*.23),y=H*(.10+a*.22),w=W-2*x,h=H-2*y;pageRect(W*.04,H*.06,W*.92,H*.88,.26);pageRect(x,y,w,h,.85);for(let j=0;j<3;j++)pageText(word(),CX,CY+(j-1)*h*.29,w*.88,.56,1-j*.2)}break;

case 500:{let spacing=fs*(.32+a*1.2),n=Math.floor(H*.8/spacing);ctx.globalAlpha=.1+b*.55;for(let i=0;i<n;i++){let y=H*.11+i*spacing;line(W*.08,y,W*.92,y)}for(let i=0;i<glyphs.length;i++){let g=glyphs[i],y=H*.11+Math.round((CY-H*.11)/spacing)*spacing;glyph(g.ch,g.x,y-fs*.28,.8)}}break;

case 501:{let end=W*(.52+a*.36),punct=fs*(.18+b*.65),str=word();ctx.font=font(fs);let width=ctx.measureText(str).width*.75,x=Math.max(W*.04,end-width);pageText(str,(x+end)/2,CY,end-x,.75);glyph('。',end+punct*.35,CY,.75);ctx.globalAlpha=.5;line(end,H*.16,end,H*.84)}break;

case 502:{let x=W*.22;ctx.globalAlpha=.15+b*.65;line(x,H*.13,x,H*.87);let arr=Array.from(word()),n=Math.min(6,arr.length);for(let i=0;i<n;i++){let prefix=['「','『','、','。','（','〈'][i],w=fs*.54,dx=-a*w*(i%2?.7:1);glyph(prefix,x+w*.2+dx,CY+(i-(n-1)/2)*H*.7/Math.max(1,n),.56);pageText(arr.slice(i,i+3).join(''),x+W*.26,CY+(i-(n-1)/2)*H*.7/Math.max(1,n),W*.46,.56)}}break;

case 503:{whole();for(let g of glyphs){ctx.globalAlpha=.94;dot(g.x,CY-fs*(.45+b*.4),Math.max(1,fs*(.023+a*.075)))}}break;

case 504:{whole();let n=glyphs.length,k=Math.max(1,Math.ceil(a*n)),i=Math.floor((n-k)/2),j=i+k-1,x=glyphs[i].x-glyphs[i].w*.5,y=glyphs[j].x+glyphs[j].w*.5,Y=CY+fs*(.52+b*.72);ctx.globalAlpha=.88;line(x,Y-fs*.14,x,Y);line(x,Y,y,Y);line(y,Y,y,Y-fs*.14)}break;

case 505:{let n=glyphs.length,cols=2+Math.floor(a*10),rows=Math.ceil(n/cols),sp=Math.min(W*.77/cols,H*.73/Math.max(1,rows)),m=sp*b*.15;for(let i=0;i<rows*cols;i++){let x=CX+(i%cols-(cols-1)/2)*sp,y=CY+(Math.floor(i/cols)-(rows-1)/2)*sp;pageRect(x-sp/2+m,y-sp/2+m,sp-2*m,sp-2*m,.5);if(i<n)glyph(glyphs[i].ch,x,y,Math.min(.8,sp/fs*.72))}}break;

case 506:{let n=glyphs.length,dy=Math.min(H*.76/(n+1),fs*(.4+b*.6)),k=Math.floor(n/2);for(let i=0;i<n;i++)glyph(glyphs[i].ch,CX,CY+(i-(n-1)/2+(i>=k?.5:-.5))*dy,Math.min(.75,dy/fs*.85));pageText(targetWord,CX,CY+(k-n/2)*dy,W*.65,.2+a*.53,1,'#79a9bb')}break;

case 507:{let x=W*.16,y=H*.12,w=W*.68,h=H*.76;pageRect(x,y,w,h,.6);whole(CX,CY,.65);pageText(word(),CX-W*.19+a*W*.38,y+h*.14,w*.6,.26,.8);glyph('12',CX,y+h*.9,.15+b*.42)}break;

case 508:{let arr=Array.from(word()),n=arr.length,k=Math.min(n-1,Math.floor(a*n)),ch=arr[k],r=1+Math.floor(b*6),hits=arr.map((c,i)=>c===ch?i:-1).filter(i=>i>=0);for(let j=0;j<hits.length;j++){let i=hits[j],y=CY+(j-(hits.length-1)/2)*H*.66/Math.max(1,hits.length);pageText(arr.slice(Math.max(0,i-r),i).join(''),CX-W*.22,y,W*.4,.58,.6);glyph(ch,CX,y,.7,0,1,'#dfaa66');pageText(arr.slice(i+1,i+1+r).join(''),CX+W*.22,y,W*.4,.58,.6);glyph(String(i+1),W*.08,y,.24)}}break;

case 509:{whole();let n=glyphs.length,i=Math.min(n-1,Math.floor(a*n)),j=(i+Math.max(1,Math.floor(n*.57)))%n,x=glyphs[i].x,y=glyphs[j].x,top=CY-fs*(.7+b*1.5);ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x,CY-fs*.4);ctx.quadraticCurveTo((x+y)/2,top,y,CY-fs*.4);ctx.stroke();glyph('↗',x,CY+fs*.62,.32,0,1,'#dfaa66');glyph('↙',y,CY+fs*.62,.32,0,1,'#dfaa66')}break;



 }
});
