// 1200–1209: glyph composition under geometric constraints.
(()=>{
const specs=[
 ['固定点の弾性変形','中央から離れるほど変位する字形を固定点で拘束する。','固定位置','弾性変位'],
 ['等距離の拘束','文字を複数の円周から等距離の帯へ寄せる。','円周数','拘束強度'],
 ['最小距離の配列','文字の中心を基準位置へ寄せながら間隔を確保する。','最小間隔','拘束の強さ'],
 ['両端の張力','文字列の両端を固定して内部を弧状にたわませる。','張力位置','たわみ'],
 ['格子の弾性境界','各文字が近傍の格子点へ引き寄せられる。','格子尺度','引き寄せ率'],
 ['垂直平衡の揺れ','各文字の位置を基準線の上下に平衡する。','平衡位置','揺れ幅'],
 ['縦横比の保存','局所の縦横スケールを逆比で変換する。','伸長係数','領域差'],
 ['空間予算の交換','隣接文字間で画幅の予算を交換する。','配分周期','交換量'],
 ['外枠への反発','枠に近い断片が境界から反発する。','影響範囲','反発量'],
 ['距離場の平衡点','二つの中心への距離差で字形を引き延ばす。','中心間隔','変位量']
];
registerTechniques(specs.map((s,i)=>[1200+i,'文字の'+s[0],'制約・平衡',s[1],s[2],s[3],'字形点群や文字位置に幾何的な拘束を適用する。']),function(a,b,CX,CY){
 const i=mode-1200,D=fs*(.08+b*.75),n=2+Math.round(a*12),s=Math.max(step*2,fs/(2+a*9)),M=(x,y,op=1)=>{ctx.globalAlpha=op;dot(x,y,step*.43)};
 ctx.save();
 switch(i){
 case 0:{let anchor=W*(.15+a*.7);for(let p of pts)M(p.x,p.y+Math.sin(t+p.x*.018)*D*Math.abs(p.x-anchor)/W*2);break}
 case 1:for(let p of pts){let x=p.x-CX,y=p.y-CY,r=Math.hypot(x,y),u=fs/n,q=Math.round(r/u)*u,k=mix(r,q,b)/(r||1);M(CX+x*k,CY+y*k)}break;
 case 2:{let d=Math.max(fs*.2,Math.min(W*.8/Math.max(1,glyphs.length),fs*(.3+a*1.2)));for(let j=0;j<glyphs.length;j++){let g=glyphs[j],x=CX+(j-(glyphs.length-1)/2)*d;glyph(g.ch,mix(g.x,x,b),CY,.85,0,.95)}break}
 case 3:for(let p of pts){let u=(p.x-CX)/(W*.44),k=Math.max(0,1-u*u);M(p.x,p.y+k*D*Math.sin(u*(.4+a*2.6)+a*2))}break;
 case 4:for(let p of pts)M(mix(p.x,Math.round(p.x/s)*s,b),mix(p.y,Math.round(p.y/s)*s,b));break;
 case 5:for(let j=0;j<glyphs.length;j++){let g=glyphs[j];glyph(g.ch,g.x,CY+(a-.5)*H*.22+Math.sin(t+j*1.5)*D,.9,0,.9)}break;
 case 6:for(let p of pts){let k=.65+a*1.15+Math.sin(p.x/s)*b*.4;M(CX+(p.x-CX)*k,CY+(p.y-CY)/k)}break;
 case 7:{let x=CX-glyphs.reduce((v,g)=>v+g.w,0)/2;for(let j=0;j<glyphs.length;j++){let g=glyphs[j],k=1+Math.sin(j*(.5+a*3))*b*.55;ctx.save();ctx.translate(x+g.w*k/2,CY);ctx.scale(k,1/k);glyph(g.ch,0,0,1,0,.9);ctx.restore();x+=g.w*k}}break;
 case 8:{let frame=W*(.18+a*.18);for(let p of pts){let u=(p.x-CX)/frame,d=Math.sign(u)*Math.max(0,Math.abs(u)-.5);M(p.x-d*D,p.y)}ctx.globalAlpha=.24;ctx.strokeRect(CX-frame,CY-fs*.75,frame*2,fs*1.5)}break;
 case 9:{let c=fs*(.2+a*1.8);for(let p of pts){let x=p.x-CX,y=p.y-CY,d=Math.hypot(x-c,y)-Math.hypot(x+c,y);M(p.x+d*D/(c+fs),p.y+Math.sin(d/fs)*D*.35)}}break;
 }
 ctx.restore()
});
})();
