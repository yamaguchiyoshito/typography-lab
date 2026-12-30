// 1116–1131: simulated perceptual phenomena; not clinical tests.
(()=>{
const specs=[
['認識の臨界点','断片が密度の閾値を越えると文字が成立する。','断片密度','閾値'],
['焦点の二重競合','二つの位置に異なる鮮明度の文字を重ねる。','焦点間隔','焦点比'],
['欠損の推測線','離れた輪郭を仮説的な直線で補う。','接続閾値','推測強度'],
['観測距離の相転移','距離に応じて点模様と文字像が切り替わる。','観測距離','点群粗さ'],
['図地の境界争い','字形の内外を交互の帯で対立させる。','境界頻度','反転面積'],
['方向依存の読め方','観測角によって方向別輪郭が現れる。','観測角','方向幅'],
['曖昧な第二像','文字の断片から別の位置に第二像を作る。','第二像の距離','混合比'],
['予測された輪郭','欠けた文字の先に予測輪郭を置く。','欠損位置','予測長'],
['近接と離反の閾値','文字同士の間隔が群化の境界を越える。','近接度','グループ強調'],
['背景の誘導錯視','字形外の線の向きによって視線を誘導する。','誘導角','背景密度'],
['形と色の不一致','輪郭と内部を異なる色軸・位置で分離する。','色相差','位置差'],
['認識の競合窓','二つの観測窓で文字を別の尺度に見せる。','窓間隔','拡大率'],
['偽輪郭の形成','字形の周囲に途切れた輪郭候補を作る。','候補間隔','候補量'],
['文脈による判読','隣の文字の濃度によって中央の判読が変わる。','文脈強度','注目位置'],
['縦横の知覚交替','縦方向と横方向の標本を時間的に交替する。','交替速度','標本幅'],
['認識後の再構成','粗い断片と確定した文字像を混合する。','確定率','断片拡散']
];
registerTechniques(specs.map((s,i)=>[1116+i,'文字の'+s[0],'知覚・認識の変容',s[1],s[2],s[3],'認識の成立・競合・補完を視覚的に模擬する。心理測定ではない。']),function(a,b,CX,CY){
 const i=mode-1116,D=fs*(.12+b*.6),n=4+Math.round(a*22),phase=(1+Math.sin(t*.8))*.5;
 const mark=(x,y,r=step*.45,op=1)=>{ctx.globalAlpha=op;dot(x,y,r)};
 ctx.save();
 switch(i){
 case 0:for(let j=0;j<pts.length;j++){let p=pts[j];if(rand(j)<.1+a*.85)mark(p.x,p.y,step*(.18+b*.65),.45+b*.5)}break;
 case 1:whole(CX-fs*a*.7,CY,.95,0,.25+b*.7);whole(CX+fs*a*.7,CY,.95,0,.9-b*.65);break;
 case 2:for(let j=0;j<edges.length;j+=2+Math.round(a*9)){let p=edges[j],q=edges[Math.min(edges.length-1,j+2+Math.round(b*9))];if(Math.hypot(p.x-q.x,p.y-q.y)<fs*(.1+a*.35)){ctx.globalAlpha=.2+b*.7;line(p.x,p.y,q.x,q.y)}}break;
 case 3:for(let j=0;j<pts.length;j+=1+Math.round(b*10)){let p=pts[j],u=step*(1+a*4);mark(Math.round(p.x/u)*u,Math.round(p.y/u)*u,u*(.2+b*.25))}break;
 case 4:whole();ctx.save();ctx.globalCompositeOperation='source-over';ctx.fillStyle=bg();for(let j=0;j<n;j++){let x=W*j/n;ctx.fillRect(x,CY-fs,W/n*b*.85,fs*2)}ctx.restore();break;
 case 5:for(let j=0;j<edges.length;j++){let p=edges[j],q=edges[Math.min(edges.length-1,j+1)],u=Math.atan2(q.y-p.y,q.x-p.x);let f=Math.abs(Math.cos(u-a*TAU));mark(p.x,p.y,step*(.24+b*.29),.12+.85*Math.pow(f,1+(1-b)*7))}break;
 case 6:whole(CX,CY,1,0,.27+b*.48);for(let j=0;j<pts.length;j+=3){let p=pts[j];mark(p.x+fs*a*.6,p.y-D*.4,step*.5,(1-b)*.85)}break;
 case 7:{let x=W*(.2+a*.6);for(let p of pts)if(p.x<x)mark(p.x,p.y);for(let p of edges)if(p.x>=x&&p.x<x+fs*(.25+b*1.5))mark(p.x,p.y,step*.32,.28+b*.6)}break;
 case 8:{let m=glyphs.length;for(let j=0;j<m;j++){let g=glyphs[j],x=CX+(g.x-CX)*(1.35-a*.65);glyph(g.ch,x,CY,.85,0,j%2?.35+b*.6:1);if(j%2===0){ctx.globalAlpha=.18+b*.35;ctx.strokeRect(x-fs*.43,CY-fs*.55,fs*.85,fs*1.1)}}}break;
 case 9:whole();ctx.globalAlpha=.23;ctx.lineWidth=1;for(let j=0;j<8+b*35;j++){let x=W*j/(8+b*35),d=Math.tan((a-.5)*1.25)*H*.3;line(x-d,CY-H*.32,x+d,CY-fs*.6);line(x+d,CY+fs*.6,x-d,CY+H*.32)}break;
 case 10:whole(CX,CY,1,0,.5);ctx.fillStyle='hsl('+Math.round(a*300+25)+',70%,65%)';for(let p of edges)mark(p.x+D*.4,p.y-D*.2,step*.45,.85);break;
 case 11:{let x=fs*(.4+a*2.5);for(let k of [-1,1]){ctx.save();ctx.beginPath();ctx.arc(CX+k*x,CY,fs*(.72+b*.3),0,TAU);ctx.clip();whole(CX,CY,.8+b*.7,0,.95);ctx.restore();ctx.globalAlpha=.3;ctx.beginPath();ctx.arc(CX+k*x,CY,fs*(.72+b*.3),0,TAU);ctx.stroke()}}break;
 case 12:whole(CX,CY,1,0,.3);for(let j=0;j<edges.length;j+=3+Math.round(a*12)){let p=edges[j];mark(p.x+(p.x-CX)*b*.14,p.y+(p.y-CY)*b*.45,step*.54,.8)}break;
 case 13:{let target=Math.round(b*(glyphs.length-1));for(let j=0;j<glyphs.length;j++){let g=glyphs[j];glyph(g.ch,g.x,CY,j===target?1.13:1,0,j===target?1:.18+a*.7)}}break;
 case 14:for(let p of pts){let ang=(1+Math.sin(t*(.4+a*3)))*Math.PI/4,x=p.x*Math.cos(ang)+p.y*Math.sin(ang);if(Math.floor(x/(step*(1+b*4)))%2===0)mark(p.x,p.y)}break;
 case 15:whole(CX,CY,1,0,.1+a*.9);for(let j=0;j<pts.length;j+=3){let p=pts[j];mark(p.x+(rand(j)-.5)*D*(1-a)*2,p.y+(rand(j+9)-.5)*D*(1-a)*2,step*.4,1-a*.8)}break;
 }
 ctx.restore()
});
})();
