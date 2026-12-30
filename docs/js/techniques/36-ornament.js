// Ornamental geometries, independent pattern rules, IDs 925–949.
(()=>{
const specs=[
['麻の葉文様','六角形と放射線からなる麻の葉風の網。'],['青海波','同心円弧が波の鱗のように重なる。'],['七宝つなぎ','重なり合う円の連鎖。'],['亀甲格子','六角形の連続文様。'],['矢絣','交互方向の矢羽根を刻む。'],['立涌','曲線が膨らみと収縮を反復する。'],['紗綾形風','直角に曲がる連続した幾何文様。'],['籠目','三角格子が六芒形に交差する。'],['鱗文','三角形を上下に交互配置する。'],['菱文','斜交する菱形格子。'],['市松の反転格子','明暗と字形方向を交互に配置する。'],['斜め畝織り','対角方向に糸の畝を連続させる。'],['ヘリンボーン格子','折れ曲がる斜線を隣列と組み合わせる。'],['千鳥格子風','角形の突起の反復で文様を構成する。'],['バスケット織り','縦横の複数本の帯を交互に交差させる。'],['サテン織り','離散した交差点が滑らかな畝を作る。'],['綾織りの斜紋','交差点を一段ずつ位相移動させる。'],['ギョーシェ曲線','複数の周期を重ねた細密な波形。'],['組紐文様','交差する正弦波で組紐の流れを表す。'],['アラベスク風','鏡映された曲線を反復する。'],['ロゼット文様','中心から花弁状の曲線を展開する。'],['星形寄木','星の頂点と谷を交互に並べる。'],['ビザンチン風モザイク','角度が交互に変わる小片を並べる。'],['タッセル縁飾り','端に向かって細い垂線を連ねる。'],['レース透かし文様','円と結節の空隙を連続させる。']
];
const C=Math.cos,S=Math.sin,P=Math.PI;
function rule(i,u,v,X,Y,b){
 let x=u-.5,y=v-.5,r=Math.hypot(x,y),q=Math.atan2(y,x),k=.06+b*.17,abs=Math.abs;
 switch(i){
 case 0:return abs(S(q*6))*r<k||abs(r-.42)<k;
 case 1:return abs(Math.sin(Math.hypot(x,y+.5)*P*5))<k*3&&y<.42;
 case 2:return Math.min(...[[-.5,0],[.5,0],[0,-.5],[0,.5]].map(([a,b])=>abs(Math.hypot(x-a,y-b)-.5)))<k;
 case 3:return abs(Math.max(abs(x),abs(.5*x+.866*y),abs(.5*x-.866*y))-.44)<k;
 case 4:return abs(abs(x)*.8+y)<k||abs(abs(x)*.8+y-.28)<k;
 case 5:return abs(x-.23*S(v*2*P))<k||abs(x+.23*S(v*2*P))<k;
 case 6:return abs(x)<k&&y>-.18||abs(y+.18)<k&&x>0||abs(x-.34)<k&&y<-.18;
 case 7:return Math.min(abs(y),abs(.866*x+.5*y),abs(.866*x-.5*y))<k;
 case 8:return y>-.4+abs(x)*1.6&&y<.43-k;
 case 9:return abs(abs(x)+abs(y)-.45)<k;
 case 10:return (X+Y)%2===0?abs(x)<.31+b*.16&&abs(y)<.31+b*.16:abs(x)>.42-b*.19||abs(y)>.42-b*.19;
 case 11:return abs(S(P*4*(u+v)))<k*2;
 case 12:return abs(S(P*3*(v+(X%2?u:1-u))))<k*2;
 case 13:return ((u<.5)===(v<.5))||abs(x-y)<k&&x>0;
 case 14:return (X+Y)%2===0?abs(S(u*P*4))<k*2:abs(S(v*P*4))<k*2;
 case 15:return ((Math.floor(u*7)+Math.floor(v*7)*3)%7===0)||abs(x)<k*.6;
 case 16:return ((Math.floor(u*5)-Math.floor(v*5)+10)%5)<(1.2+b*3);
 case 17:return abs(y-.14*S(2*P*u)-.12*S(6*P*u+b))<k*.6||abs(y+.14*S(2*P*u)+.12*S(6*P*u+b))<k*.6;
 case 18:return abs(y-.3*S(2*P*u))<k||abs(y+.3*S(2*P*u))<k;
 case 19:return abs(r-(.24+.16*C(q*4)))<k;
 case 20:return abs(r-(.24+.18*C(q*6)))<k;
 case 21:return abs(r-(.31+.12*C(q*8)))<k;
 case 22:return abs(x+y*(X%2?1:-1))<.17+b*.12;
 case 23:return abs(x)<k&&v>.12||r<.08+b*.08&&v<.3;
 case 24:return abs(r-.32)<k*.7||abs(Math.hypot(x-.5,y)-.25)<k*.6||abs(Math.hypot(x,y-.5)-.25)<k*.6;
 }
}
registerTechniques(specs.map((v,i)=>[925+i,'文字の'+v[0],'装飾・文様',v[1],'文様の尺度','線幅・充填率','装飾文様の幾何学的特徴を字形マスクへ適用。伝統的文様の厳密な製作図ではない。']),function(a,b,CX,CY){
 let i=mode-925,cell=24+a*67;ctx.save();ctx.fillStyle=ink();
 for(let p of pts){let xx=p.x/cell,yy=p.y/cell,X=Math.floor(xx),Y=Math.floor(yy),u=xx-X,v=yy-Y;if(rule(i,u,v,X,Y,b)){ctx.globalAlpha=.94;ctx.fillRect(p.x-step/2,p.y-step/2,step,step)}else{ctx.globalAlpha=.075;ctx.fillRect(p.x-step/2,p.y-step/2,step,step)}}
 let n=Math.floor(W*.8/cell);ctx.globalAlpha=.23;for(let j=0;j<n;j++){let x=CX+(j-(n-1)/2)*cell;glyph(glyphs[j%glyphs.length].ch,x,CY+H*.24,.22,0,.35)}
 ctx.restore();
});
})();
