// 1210–1219: different observation/representation coordinates.
(()=>{
const specs=[
 ['偏心視点の湾曲','字形を偏心観測点から見たように湾曲させる。','偏心量','湾曲率'],
 ['逆遠近の投影','近側を縮小し遠側を拡大する逆遠近を作る。','遠近方向','遠近強度'],
 ['二視点の縫合','二つの観測面を境界で縫合する。','縫合位置','投影差'],
 ['斜方投影の摩擦','斜方座標へ投影し局所的にずらす。','投影角','滑り量'],
 ['遮蔽側の反転','観測方向に応じた後方断片を鏡映する。','観測角','反転幅'],
 ['走査線による観測','異なる位置からの走査線を順に束ねる。','走査密度','観測幅'],
 ['折れた視野の継ぎ目','折れた視野の境界で字形の倍率を変える。','領域数','倍率差'],
 ['斜視の平面群','文字を複数の傾いた画面へ分ける。','面数','傾き'],
 ['接近観測の拡大','一点の周辺だけを局所的に拡大する。','観測位置','拡大率'],
 ['遠景と近景の交差','遠近二層の文字を異なる尺度で交差させる。','交差位置','尺度差']
];
registerTechniques(specs.map((s,i)=>[1210+i,'文字の'+s[0],'視点・投影差',s[1],s[2],s[3],'異なる観測座標間の写像をCanvasで表現する。']),function(a,b,CX,CY){
 const i=mode-1210,r=Math.min(W,H)*.4,n=3+Math.round(a*13),D=fs*(.08+b*.75),M=(x,y,op=1)=>{ctx.globalAlpha=op;dot(x,y,step*.45)};
 ctx.save();
 switch(i){
 case 0:{let ox=(a-.5)*W;for(let p of pts){let x=p.x-CX-ox,y=p.y-CY,k=1+b*.55*(x*x+y*y)/(r*r+1);M(CX+ox+x/k,CY+y/k)}}break;
 case 1:{let ang=a*TAU;for(let p of pts){let x=p.x-CX,y=p.y-CY,k=1-b*.5*(x*Math.cos(ang)+y*Math.sin(ang))/r;M(CX+x/k,CY+y/k)}}break;
 case 2:{let x0=W*(.2+a*.6);for(let p of pts){let k=p.x<x0?-1:1;M(p.x+(p.y-CY)*b*k*.7,p.y+k*D*.2)}}break;
 case 3:for(let p of pts){let x=p.x-CX,y=p.y-CY;M(CX+x+Math.cos(a*TAU)*y*.7+Math.sin(y/step)*D*.2,CY+y*.75+Math.sin(a*TAU)*x*.23)}break;
 case 4:{let ang=a*TAU;for(let p of pts){let x=p.x-CX,y=p.y-CY,u=x*Math.cos(ang)+y*Math.sin(ang),k=u>0?b*.75:0;M(p.x-2*u*Math.cos(ang)*k,p.y-2*u*Math.sin(ang)*k)}}break;
 case 5:for(let p of pts){let k=Math.floor(p.y/(H/n));M(p.x+Math.sin(k*1.7)*D,p.y+Math.cos(k)*D*.14)}break;
 case 6:for(let p of pts){let w=W/n,k=Math.floor(p.x/w),c=(k+.5)*w;M(c+(p.x-c)*(1+Math.sin(k)*b*.8),CY+(p.y-CY)*(1+Math.cos(k)*b*.42))}break;
 case 7:for(let p of pts){let w=W/n,k=Math.floor(p.x/w),c=(k+.5)*w;M(c+(p.x-c)*Math.cos(k*b*.6),p.y+(p.x-c)*Math.sin(k*b*.6))}break;
 case 8:{let cx=W*(.15+a*.7);for(let p of pts){let x=p.x-cx,y=p.y-CY,k=1+b*Math.exp(-(x*x+y*y)/(fs*fs*2))*1.6;M(cx+x*k,CY+y*k)}}break;
 case 9:whole(CX+(a-.5)*fs,CY-D*.35,.7+b*.24,0,.42);whole(CX-(a-.5)*fs,CY+D*.35,1.18-b*.22,0,.9);break;
 }
 ctx.restore()
});
})();
