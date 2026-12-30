// 1250–1259: atmospheric and optical layering, original procedural compositions.
(()=>{
const specs=[
 ['透過層のずれ','半透明な層を異なる位置で重ねて字形を作る。','層数','層のずれ'],
 ['光帯の幕','文字を柔らかい光帯によって部分的に開示する。','光帯数','光帯幅'],
 ['斜光の長い影','斜めの光で字形の長い投影を描く。','光の角度','影の長さ'],
 ['霧の密度勾配','霧の濃度が異なる帯の中から文字を浮かべる。','霧の位置','密度差'],
 ['反射の断続面','複数の反射面でずれた文字の断片を描く。','反射面数','反射差'],
 ['色の透過窓','色を持つ二つの透過窓から文字を重ねる。','窓位置','色相差'],
 ['光源間の陰影','二つの光源間を移動する陰影として文字を描く。','光源位置','陰影差'],
 ['地平に沈む文字','遠景から近景へ異なる深さで文字を沈める。','地平位置','沈み量'],
 ['層景のパララックス','異なる距離の層が視差とともに移動する。','層数','視差幅'],
 ['光膜の濃淡積層','微細な光膜の重なりで字形を描く。','膜周期','膜の濃淡']
];
registerTechniques(specs.map((s,i)=>[1250+i,'文字の'+s[0],'光景・層景',s[1],s[2],s[3],'光・透過・空気遠近をCanvas上で描く近似表現。']),function(a,b,CX,CY){
 const i=mode-1250,n=2+Math.round(a*9),D=fs*(.08+b*.65),M=(x,y,op=1,sz=step*.45)=>{ctx.globalAlpha=op;dot(x,y,sz)};
 ctx.save();
 switch(i){
 case 0:for(let j=0;j<n;j++){let f=j/(n-1)-.5;whole(CX+f*D*2,CY+Math.sin(j)*D*.45,1,0,.25+.45/n)}break;
 case 1:for(let p of pts){let f=.5+.5*Math.cos(p.x/W*n*TAU+t),v=Math.pow(f,1+(1-b)*8);M(p.x,p.y,.13+.87*v)}break;
 case 2:{let ang=a*TAU;for(let j=0;j<10;j++)whole(CX+Math.cos(ang)*D*j*.2,CY+Math.sin(ang)*D*j*.2,1,0,.14*(1-j/11));whole(CX,CY);break}
 case 3:{let center=W*(.1+a*.8);for(let p of pts){let f=Math.exp(-Math.abs(p.x-center)/(fs*(.2+b*2)));M(p.x,p.y,1-f*.82)}break}
 case 4:whole(CX,CY-fs*.2,.85);for(let p of pts){let j=Math.floor(p.x/(W/n));M(p.x+Math.sin(j*1.7)*D*.4,CY+fs*.65+(CY-p.y)*.42+Math.cos(j)*D*.18,.4)}break;
 case 5:{let x=W*(.15+a*.7);for(let p of pts){ctx.fillStyle=p.x<x?'hsl('+Math.round(30+b*210)+',62%,66%)':'hsl('+Math.round(210-b*130)+',60%,66%)';M(p.x,p.y,.9)}break}
 case 6:{let x=W*(.1+a*.8);for(let p of pts){let f=(Math.cos((p.x-x)/fs)+1)*.5;M(p.x,p.y,.17+(1-b)*.35+b*f*.8)}break}
 case 7:{let y=CY+(a-.5)*H*.32-(b-.5)*fs*.5;for(let p of pts){let f=Math.max(.05,1-Math.max(0,p.y-y)/(fs*(.18+b*1.6)));M(p.x,p.y,f)}ctx.globalAlpha=.24;line(W*.08,y,W*.92,y)}break;
 case 8:for(let j=0;j<pts.length;j++){let p=pts[j],z=Math.floor(rand(j)*n)/n;M(p.x+Math.sin(t+z*3)*D*z,p.y+z*D*.6,.44+z*.5)}break;
 case 9:for(let p of pts){let f=(Math.sin((p.x+p.y)/fs*n*2+t)+1)*.5;M(p.x,p.y,.22+b*f*.75,step*(.3+.4*f))}break;
 }
 ctx.restore()
});
})();
