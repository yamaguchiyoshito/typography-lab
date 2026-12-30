// 読解 — register stable zero-based IDs.
registerTechniques([
[240,"一文字集中表示（RSVP）","読解","文字を一箇所に一文字ずつ表示して読解の空間移動を除く。","提示速度","文字サイズ倍率","順序を保持した単一位置への逐次提示。"],
[241,"双方向逐次読解","読解","先頭と末尾から同時に文字を提示する。","提示速度","提示位置の間隔","文字列の両端を走査する。"],
[242,"読解窓の累積","読解","通過した文字を読み進めるにつれて濃くする。","読解速度","履歴の濃さ","順序に沿って履歴と現在位置を強調。"],
[243,"読解順序の可視化","読解","文字と文字の間の移動経路を番号と線で表示する。","経路の湾曲","番号の濃さ","入力順に番号と接続線を描画。"],
[244,"読解の時間的重複","読解","前後の文字が異なる時間で重なる。","重複範囲","提示速度","現在位置の前後の字形を一箇所に積層。"],
[245,"文字の行間フォーカス","読解","行単位で情報の焦点を移動する。","一行の文字数","移動速度","入力を行に分割して順番に強調。"],
[246,"文字の検索ハイライト","読解","指定位置と同じ文字をすべて強調する。","探索位置","強調量","入力文字の完全一致を抽出。"],
[254,"文字の逆順対比","読解","正順と逆順を上下で対応させる。","段間隔","対応線の濃さ","入力と逆順の文字列を同位置関係で対応表示。"],
[269,"文字の情報開示段階","読解","輪郭・構成点・字形を段階的に切り替える。","開示段階","切替の柔らかさ","三種類の表現を段階的に補間する。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 240:{let n=glyphs.length,i=Math.floor(t*(.6+a*9))%Math.max(1,n);if(glyphs[i])glyph(glyphs[i].ch,CX,CY,.8+b*1.1);ctx.globalAlpha=.25;ctx.fillRect(W*.2,H*.78,W*.6,2);ctx.globalAlpha=.9;ctx.fillRect(W*.2,H*.78,W*.6*(i+1)/Math.max(1,n),2)}break;

case 241:{let n=glyphs.length,i=Math.floor(t*(.3+a*6))%Math.max(1,Math.ceil(n/2)),d=W*(.15+b*.23);if(glyphs[i])glyph(glyphs[i].ch,CX-d,CY,.95);if(glyphs[n-1-i])glyph(glyphs[n-1-i].ch,CX+d,CY,.95);ctx.globalAlpha=.3;line(CX-d,CY+fs*.55,CX+d,CY+fs*.55)}break;

case 242:{let n=glyphs.length,i=Math.floor(t*(.5+a*7))%Math.max(1,n);for(let j=0;j<n;j++){let g=glyphs[j],alpha=j===i?1:j<i?.12+b*.78:.08;glyph(g.ch,g.x,CY,j===i?1.1:1,0,alpha)}ctx.globalAlpha=.8;let g=glyphs[i];if(g)line(g.x-g.w/2,CY+fs*.6,g.x+g.w/2,CY+fs*.6)}break;

case 243:{let n=glyphs.length;for(let i=0;i<n;i++){let g=glyphs[i];glyph(g.ch,g.x,CY,.85);glyph(String(i+1),g.x,CY+fs*.65,.19,0,b*.9);if(i<n-1){let h=glyphs[i+1];ctx.globalAlpha=.4;ctx.beginPath();ctx.moveTo(g.x,CY-fs*.5);ctx.quadraticCurveTo((g.x+h.x)/2,CY-fs*(.6+a*1.05),h.x,CY-fs*.5);ctx.stroke()}}}break;

case 244:{let n=glyphs.length,i=Math.floor(t*(.25+b*4))%Math.max(1,n),range=1+Math.floor(a*5);for(let k=-range;k<=range;k++){let g=glyphs[(i+k+n*10)%n];if(g)glyph(g.ch,CX+k*a*fs*.11,CY+k*a*fs*.08,1-Math.abs(k)*.055,0,k===0?1:.12+.38*(1-Math.abs(k)/(range+1)))}}break;

case 245:{let n=glyphs.length,cols=Math.max(1,Math.min(n,2+Math.floor(a*12))),rows=Math.ceil(n/cols),r=Math.floor(t*(.3+b*2))%Math.max(1,rows),sp=Math.min(W*.78/cols,H*.7/rows,fs*.88);for(let i=0;i<n;i++){let row=Math.floor(i/cols),col=i%cols;glyph(glyphs[i].ch,CX+(col-(cols-1)/2)*sp,CY+(row-(rows-1)/2)*sp,.75,0,row===r?1:.17)}}break;

case 246:{let n=glyphs.length,id=Math.min(n-1,Math.floor(a*n)),ch=glyphs[id]?.ch;for(let i=0;i<n;i++){let g=glyphs[i],hit=g.ch===ch;glyph(g.ch,g.x,CY,hit?1+b*.25:1,0,hit?1:.15+.45*(1-b));if(hit){ctx.globalAlpha=.6;line(g.x-g.w*.45,CY+fs*.55,g.x+g.w*.45,CY+fs*.55)}}}break;

case 254:{let n=glyphs.length,d=H*(.1+a*.3);for(let i=0;i<n;i++){let g=glyphs[i],h=glyphs[n-1-i];glyph(g.ch,g.x,CY-d,.78);glyph(h.ch,g.x,CY+d,.78);ctx.globalAlpha=b*.75;line(g.x,CY-d+fs*.42,h.x,CY+d-fs*.42)}}break;

case 269:{let stage=a*2,outline=clamp(1-stage),dots=clamp(1-Math.abs(stage-1)),full=clamp(stage-1);ctx.globalAlpha=outline;for(let p of edges)dot(p.x,p.y,step*.8);ctx.globalAlpha=dots*(.35+b*.65);for(let i=0;i<pts.length;i++)if(rand(i)<.25+b*.75)dot(pts[i].x,pts[i].y,step*.65);whole(CX,CY,1,0,full*(.6+b*.4))}break;


 }
});
