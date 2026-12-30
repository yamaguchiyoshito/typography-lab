// 1240–1249: fields derived from point position and deterministic sources.
(()=>{
const specs=[
 ['多中心の干渉節','複数中心の距離波が字形内部で交差する。','中心数','波長'],
 ['双極の流れ線','相反する中心からの方向場を線として描く。','中心間隔','線の長さ'],
 ['渦の境界面','左右に反対方向の渦を与える。','渦中心','渦強度'],
 ['曲率勾配の移流','縦横の曲率が変わる場に沿って点を移動する。','勾配周期','流動幅'],
 ['格子源の重ね合わせ','複数の格子源からの波を移動量へ変換する。','格子密度','波の強さ'],
 ['環状流の分岐','中心からの距離で流れの方向を分ける。','分岐半径','回転量'],
 ['方向場の反転島','複数の島状領域の内外で方向場を反転する。','島の数','変位幅'],
 ['波束の交差','角度が異なる二つの波束を字形に重ねる。','交差角','振幅'],
 ['局所共鳴点','特定の距離の領域を共鳴として強調する。','共鳴距離','共鳴幅'],
 ['圧力の二領域','圧力差で左右の領域を伸縮させる。','境界位置','圧力差']
];
registerTechniques(specs.map((s,i)=>[1240+i,'文字の'+s[0],'場・干渉構造',s[1],s[2],s[3],'点ごとに場の関数を評価する視覚的シミュレーション。']),function(a,b,CX,CY){
 const i=mode-1240,n=2+Math.round(a*9),D=fs*(.08+b*.75),r=Math.min(W,H)*.3,M=(x,y,op=1,sz=step*.45)=>{ctx.globalAlpha=op;dot(x,y,sz)};
 ctx.save();
 switch(i){
 case 0:{let sources=Array.from({length:n},(_,j)=>[CX+Math.cos(j*TAU/n)*r*.5,CY+Math.sin(j*TAU/n)*r*.5]);for(let p of pts){let v=0;for(let [x,y] of sources)v+=Math.sin(Math.hypot(p.x-x,p.y-y)/(fs*(.035+b*.18))-t);M(p.x,p.y,.22+.78*Math.abs(v/n),step*(.25+.65*Math.abs(v/n)))}}break;
 case 1:{let c=fs*(.3+a*2);ctx.lineWidth=step*.35;for(let j=0;j<pts.length;j+=4){let p=pts[j],x=p.x-CX,y=p.y-CY,r1=Math.hypot(x-c,y)+1,r2=Math.hypot(x+c,y)+1,u=(x-c)/r1-(x+c)/r2,v=y/r1-y/r2;line(p.x,p.y,p.x+u*D*.5,p.y+v*D*.5)}}break;
 case 2:{let x0=CX+(a-.5)*W*.55;for(let p of pts){let x=p.x-x0,y=p.y-CY,ang=Math.sign(x)*b*Math.exp(-Math.hypot(x,y)/(r+1))*2;M(x0+x*Math.cos(ang)-y*Math.sin(ang),CY+x*Math.sin(ang)+y*Math.cos(ang))}}break;
 case 3:for(let p of pts){let f=p.x/W*TAU*n;M(p.x+Math.cos(f+p.y/H*3+t)*D*.45,p.y+Math.sin(f-p.y/H*3+t)*D*.45)}break;
 case 4:for(let p of pts){let x=p.x/W*n*TAU,y=p.y/H*n*TAU;M(p.x+D*Math.sin(x)*Math.cos(y+t),p.y+D*Math.sin(y)*Math.cos(x-t))}break;
 case 5:{let k=r*(.3+a);for(let p of pts){let x=p.x-CX,y=p.y-CY,z=Math.hypot(x,y),ang=(z<k?1:-1)*b*.9/(1+z/r);M(CX+x*Math.cos(ang)-y*Math.sin(ang),CY+x*Math.sin(ang)+y*Math.cos(ang))}}break;
 case 6:for(let p of pts){let x=(p.x/W*n)%1,y=(p.y/H*n)%1,k=Math.hypot(x-.5,y-.5)<.34?1:-1;M(p.x+k*D*.4,p.y+k*Math.sin(t+p.x*.02)*D*.3)}break;
 case 7:{let ang=a*Math.PI;for(let p of pts){let x=(p.x-CX)/fs,y=(p.y-CY)/fs,w=Math.sin(x*8+t)+Math.sin((x*Math.cos(ang)+y*Math.sin(ang))*8-t);M(p.x+w*D*.35,p.y+Math.cos(w)*D*.22)}}break;
 case 8:{let d=r*(.2+a);for(let p of pts){let f=Math.exp(-Math.abs(Math.hypot(p.x-CX,p.y-CY)-d)/(fs*(.05+b*.4)));M(p.x,p.y,.15+.85*f,step*(.24+f*.6))}}break;
 case 9:{let x0=W*(.2+a*.6);for(let p of pts){let d=p.x-x0,k=d<0?1-b*.5:1+b*.55;M(x0+d*k,CY+(p.y-CY)/k)}}break;
 }
 ctx.restore()
});
})();
