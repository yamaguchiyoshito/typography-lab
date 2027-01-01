// 1180–1191: attention and reading order represented as spatial sequences.
(()=>{
const specs=[
['読解経路の分岐','入力順とは別の経路を選びながら文字をたどる。','分岐位置','経路の距離'],
['読み返しの痕跡','先に読んだ文字へ戻る弧を描く。','読み返し間隔','痕跡高さ'],
['注視による解像','注目位置から離れた文字ほど点標本を粗くする。','注目位置','解像度勾配'],
['部分から全体へ','部分の文字と全体の字形の強調度を反転する。','認識位置','全体化率'],
['読解の段階差','同じ行に異なる読解段階の文字を並べる。','段階数','段階間差'],
['余白による焦点移動','注目文字の周りに余白を拡大する。','注目位置','余白幅'],
['読解の二つの入口','両端から中心へ向かう経路を表示する。','進行位置','入口差'],
['注釈残響','注目文字から小さな同形参照を出す。','注釈位置','注釈距離'],
['読解の断続リズム','文字のまとまりを断続的に可視化する。','まとまり数','休止長'],
['読む速度の地形','文字の滞留時間を高さの違いで表す。','速度分布','高さ'],
['注目の競合','二つの注意中心が同じ行の強調を競う。','中心間隔','競合の幅'],
['認識順序の反復','既読の文字が別の順序で再出現する。','順序差','反復距離']
];
registerTechniques(specs.map((s,i)=>[1180+i,'文字の'+s[0],'読解・注意の誘導',s[1],s[2],s[3],'入力順序を操作する視覚的な読解表現。意味理解や視線計測は行わない。']),function(a,b,CX,CY){
 const i=mode-1180,n=glyphs.length,n1=Math.max(1,n-1),p=Math.min(n-1,Math.round(a*n1)),D=fs*(.25+b*.8);
 const G=(g,y=CY,s=1,o=1,x=g.x)=>glyph(g.ch,x,y,s,0,o);
 if(!n)return;
 ctx.save();
 switch(i){
 case 0:for(let j=0;j<n;j++){let g=glyphs[j],y=CY+(j>=p?(j%2?1:-1)*D*.5:0);G(g,y,.8);if(j){ctx.globalAlpha=.4;line(glyphs[j-1].x,CY,g.x,y)}}break;
 case 1:for(let j=0;j<n;j++){let g=glyphs[j];G(g,CY,.9);let k=Math.max(0,j-1-Math.round(a*3));if(j>0){ctx.globalAlpha=.4;ctx.beginPath();ctx.moveTo(g.x,CY-fs*.45);ctx.quadraticCurveTo((g.x+glyphs[k].x)/2,CY-D*1.4,glyphs[k].x,CY-fs*.45);ctx.stroke()}}break;
 case 2:{let x=W*(.15+a*.7);for(let q of pts){let d=Math.abs(q.x-x)/W,k=1+Math.floor(d*b*18),s=step*k;ctx.globalAlpha=.9;dot(Math.round(q.x/s)*s,Math.round(q.y/s)*s,Math.max(.7,step*.48))}}break;
 case 3:whole(CX,CY,.92,0,.1+b*.75);G(glyphs[p],CY-fs*(1-b)*.7,1.1,.95-b*.35);break;
 case 4:for(let j=0;j<n;j++){let k=Math.floor(j/(1+Math.round(a*4)));G(glyphs[j],CY,1,.25+.75*(1-b*(k%3)/2))}break;
 case 5:for(let j=0;j<n;j++){let g=glyphs[j],x=g.x+(j-p===0?0:Math.sign(j-p)*D*.6);G(g,CY,j===p?1.15:.85,j===p?1:.55,x)}break;
 case 6:for(let j=0;j<n;j++){let d=Math.min(j,n-1-j)/Math.max(1,n1/2);G(glyphs[j],CY+(j<n/2?-1:1)*b*fs*.35,.82,d<a?.95:.24)}break;
 case 7:for(let j=0;j<n;j++)G(glyphs[j],CY,.85,j===p?1:.65);for(let k=0;k<3;k++){let g=glyphs[p],y=CY-D*(.7+k*.27);G(g,y,.25,.85-k*.2,g.x+k*fs*.16);ctx.globalAlpha=.3;line(g.x,CY-fs*.45,g.x+k*fs*.16,y)}break;
 case 8:for(let j=0;j<n;j++){let phase=((t*.65+ j/(2+a*6))%1+1)%1;G(glyphs[j],CY,.87,phase>b*.82?1:.15)}break;
 case 9:for(let j=0;j<n;j++){let z=.5+.5*Math.sin(j*(.7+a*2));G(glyphs[j],CY-z*D*.6,.8);ctx.globalAlpha=.3;line(glyphs[j].x,CY+fs*.55,glyphs[j].x,CY-z*D*.6+fs*.45)}break;
 case 10:{let x1=CX-a*W*.36,x2=CX+a*W*.36;for(let g of glyphs){let f=Math.max(Math.exp(-Math.abs(g.x-x1)/(fs*(.2+b*1.5))),Math.exp(-Math.abs(g.x-x2)/(fs*(.2+b*1.5))));G(g,CY,.82,.16+.84*f)}}break;
 case 11:for(let j=0;j<n;j++){G(glyphs[j],CY-fs*.32,.67,.85);G(glyphs[(j+Math.round(a*n1))%n],CY+D*.65,.67,.65,glyphs[j].x)}break;
 }
 ctx.restore()
});
})();
