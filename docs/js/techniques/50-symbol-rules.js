// 1230–1239: explicit deterministic symbolic transformation rules.
(()=>{
const specs=[
 ['置換環の組版','一定の置換規則で文字を環状に並び替える。','置換幅','円の半径'],
 ['偶奇の分離符号','文字位置の偶奇を別の経路へ分ける。','経路の傾き','経路間隔'],
 ['位置の剰余分割','字形点の位置を剰余クラスに分けて整列する。','剰余数','分離幅'],
 ['ブロックの反転規則','文字列を区間ごとに逆順にして配置する。','区間サイズ','行の距離'],
 ['添字による階段','文字位置を整数の剰余によって階段配置する。','周期数','階段高さ'],
 ['二進階層の展開','文字位置の二進区画を縦横に展開する。','階層深度','格子間隔'],
 ['記号の交互交換','隣接する文字を交互に交換する過程を重ねる。','交換位相','移動量'],
 ['置換の周期標本','異なる巡回順の文字列を層別表示する。','周期幅','層間隔'],
 ['区画の並列復号','文字を複数群に分け、別々に復号するように配置する。','群数','群間隔'],
 ['反転と循環の合成','文字位置を鏡映と循環で再配置する。','循環量','反転距離']
];
registerTechniques(specs.map((s,i)=>[1230+i,'文字の'+s[0],'離散・記号規則',s[1],s[2],s[3],'入力位置を離散的な規則で変換する。意味解析は行わない。']),function(a,b,CX,CY){
 const i=mode-1230,n=glyphs.length,k=1+Math.floor(a*6),D=fs*(.15+b*.8),r=Math.min(W,H)*(.15+b*.24);
 const at=j=>glyphs[((j%n)+n)%n].ch,G=(ch,x,y,s=.8,o=1)=>glyph(ch,x,y,s,0,o);
 ctx.save();
 switch(i){
 case 0:for(let j=0;j<n;j++){let q=j*TAU/n;G(at(j+k),CX+r*Math.cos(q),CY+r*Math.sin(q),.65)}break;
 case 1:for(let j=0;j<n;j++){let g=glyphs[j];G(g.ch,g.x,CY+(j%2?1:-1)*D+Math.sin(j*.7+a*Math.PI)*fs*.22,.8)}break;
 case 2:for(let p of pts){let k0=Math.floor(p.x/step)%Math.max(2,k+1);dot(p.x+(k0-k/2)*D*.12,p.y+(k0%2?1:-1)*D*.4,step*.43)}break;
 case 3:for(let j=0;j<n;j++){let start=Math.floor(j/k)*k,end=Math.min(n,start+k),q=end-1-(j-start);G(at(q),glyphs[j].x,CY+(Math.floor(j/k)%2?1:-1)*D*.5,.82)}break;
 case 4:for(let j=0;j<n;j++)G(at(j),glyphs[j].x,CY+(j%(k+1)-k/2)*D*.34,.84);break;
 case 5:{let cols=2+Math.floor(a*5),d=Math.min(W/(cols+1),fs*(.65+b));for(let j=0;j<n;j++){let row=Math.floor(j/cols),x=CX+(j%cols-(Math.min(n,cols)-1)/2)*d,y=CY+(row-(Math.ceil(n/cols)-1)/2)*d;G(at(j),x,y,.7)}}break;
 case 6:for(let j=0;j<n;j++){let q=Math.min(n-1,Math.max(0,j+(j%2?-1:1))),f=.1+a*.8;G(at(j),mix(glyphs[j].x,glyphs[q].x,f),CY+(j%2?1:-1)*D*.7,.78)}break;
 case 7:for(let j=0;j<n;j++){let x=glyphs[j].x;G(at(j),x,CY-D*.6,.65,.75);G(at(j+k),x,CY+D*.6,.65,.9)}break;
 case 8:{let groups=2+Math.floor(a*4);for(let j=0;j<n;j++)G(at(j),CX+(glyphs[j].x-CX)*(.65+b*.3),CY+(j%groups-(groups-1)/2)*D*.52,.68)}break;
 case 9:for(let j=0;j<n;j++){G(at(j+k),glyphs[j].x,CY-D*.5,.7,.85);G(at(n-1-j+k),glyphs[j].x,CY+D*.5,.7,.55)}break;
 }
 ctx.restore()
});
})();
