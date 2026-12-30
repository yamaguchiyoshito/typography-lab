// Mechanisms and kinematics: independent normalized paths, IDs 900–924.
(()=>{
const specs=[
['スライダクランク','回転を往復直線運動へ変換する。'],['スコッチヨーク','回転ピンを溝の直線運動へ変換する。'],['四節リンク','二つの回転腕と連結棒の運動。'],['ワットリンク','中点がほぼ直線を描く連結機構。'],['チェビシェフリンク','三つの棒の近似直線運動。'],['ピュセリエ機構','菱形リンクによる反転と直線生成。'],['パンタグラフ','相似な拡大・縮小の連結軌跡。'],['ジェネバ機構','連続回転を間欠的な回転に変換する。'],['ラチェット','一方向へ段階的に進む歯車風の文字。'],['円板カム','偏心カムの輪郭と従動子の変位。'],['ハートカム','回転に対して直線的に変わる半径。'],['バレルカム','円筒を展開した溝の軌跡。'],['遊星歯車','中心歯車の周囲を公転する歯車の点。'],['サイクロイド歯形','転がる円の外周点が描く歯形。'],['インボリュート歯形','円から糸を解く点の軌跡。'],['ラック・ピニオン','回転歯車と直線ラックの連動。'],['ベルト伝動','二つのプーリーを巡る閉じたベルト。'],['チェーン伝動','節を持つチェーンが二輪を巡る。'],['ユニバーサルジョイント','交差軸の非等速回転を投影する。'],['差動歯車','二つの回転速度を合成した軌跡。'],['クランクシェーパー','送りと戻りの距離・速度が異なる軌跡。'],['ホイットワース早戻り','非対称な往復時間で移動する点。'],['直動ねじ','回転角を軸方向の変位に変える。'],['ドラム巻上げ','巻き取られる線の長さを回転角に対応させる。'],['クローラー軌跡','履帯上の点の周回と地面方向の変位。']
];
const S=Math.sin,C=Math.cos,P=Math.PI;
function path(i,q,a,b){
 let r=.25+.35*a,l=.75+.35*b;
 switch(i){
 case 0:return [r*C(q)+Math.sqrt(l*l-r*r*S(q)**2)-l,.13*S(q)];
 case 1:return [r*C(q),.31*S(q*2)];
 case 2:{let x=-.48+r*C(q),y=r*S(q),d=Math.hypot(.48-x,y),h=Math.sqrt(Math.max(0,l*l-d*d/4));return [(x+.48)/2-y/d*h,(y/2)+( .48-x)/d*h-.45]}
 case 3:return [.72*C(q),.18*S(q)*C(q)**2+.17*b*S(q)];
 case 4:return [.82*C(q),.24*S(q)+.16*C(2*q+a)];
 case 5:{let z=.52+r*C(q),y=r*S(q),d=z*z+y*y+.15;return [.28*z/d-.52,.59*y/d]}
 case 6:return [(1+r)*.62*C(q),(.42+b*.3)*S(q)+.13*S(3*q)];
 case 7:{let k=Math.floor(q/P*2),f=(q/P*2)%1,theta=(k+Math.max(0,(f-.35)/.65))*P/2;return [(r+.2)*C(theta), (r+.2)*S(theta)]}
 case 8:{let n=7+Math.round(a*13),u=Math.floor(q*n/(2*P))/n*2*P;return [(r+.25)*C(u),(.35+.25*b)*S(u)]}
 case 9:{let z=.55+r*.4*C(q)+b*.13*C(2*q);return [z*C(q),z*S(q)]}
 case 10:{let z=.23+r*Math.abs(Math.sin(q/2));return [z*C(q),z*S(q)]}
 case 11:return [q/P-1,(.25+b*.4)*S(q*(1+a*2))];
 case 12:return [.44*C(q)+r*.55*C(q*(2+b*3)),.44*S(q)+r*.55*S(q*(2+b*3))];
 case 13:{let k=3+Math.round(a*5);return [.58*C(q)-r/k*C(k*q),.58*S(q)-r/k*S(k*q)]}
 case 14:{let u=q/(2*P)*(.8+b*2.4),z=.21+.12*a;return [z*(C(u)+u*S(u))-.4,z*(S(u)-u*C(u))-.25]}
 case 15:return [q/P-1,.37*S(q*(3+a*3))*(.5+b)];
 case 16:case 17:{let x=.3+a*.33,rr=.22+b*.18;return [x*Math.sign(C(q))+rr*C(q),rr*S(q)]}
 case 18:{let u=Math.atan2((.3+.65*b)*S(q),C(q));return [r*C(q),.55*S(u)]}
 case 19:return [.44*C(q)+r*.55*C(q*(.7+b*2)),.44*S(q)-r*.55*S(q*(.7+b*2))];
 case 20:return [.8*C(q+(.2+a*.6)*S(q)),.3*S(q)*(b+.3)];
 case 21:{let u=q/P-1,k=.25+a*.5;return [u<k?-.8+1.6*(u+1)/(k+1):.8-1.6*(u-k)/(1-k),.25*S(q)*(b+.4)]}
 case 22:return [q/P-1,(.2+b*.5)*S(q*(2+a*4))];
 case 23:{let u=q/(2*P),z=.22+r*u;return [z*C(q*(1+b*3)),z*S(q*(1+b*3))]}
 case 24:return [.52*C(q)+.23*Math.sign(C(q)),(.24+b*.2)*S(q)+a*.1*q/P];
 }
}
registerTechniques(specs.map((v,i)=>[900+i,'文字の'+v[0],'機構・運動学',v[1],'機構比・振幅','連結比・周波数','機構の特徴を正規化された軌跡・文字列・リンク線で表す模式的な視覚実験。']),function(a,b,CX,CY){
 let i=mode-900,extent=Array.from({length:161},(_,j)=>path(i,j/160*2*P,a,b)),xs=extent.map(p=>p[0]),ys=extent.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys),scale=Math.min(W*.73/Math.max(.35,xmax-xmin),H*.66/Math.max(.35,ymax-ymin)),mx=(xmin+xmax)/2,my=(ymin+ymax)/2,x=p=>CX+(p[0]-mx)*scale,y=p=>CY+(p[1]-my)*scale;
 const point=q=>path(i,(q+2*P)%(2*P),a,b);
 ctx.save();ctx.strokeStyle=ink();ctx.lineWidth=1;ctx.globalAlpha=.23;
 ctx.beginPath();for(let j=0;j<=160;j++){let p=path(i,j/160*2*P,a,b);if(j===0)ctx.moveTo(x(p),y(p));else ctx.lineTo(x(p),y(p))}ctx.stroke();
 let n=20+Math.round(b*20);for(let j=0;j<n;j++){let q=j/n*2*P,p=point(q);if(j%3===0){ctx.globalAlpha=.18;line(CX,CY,x(p),y(p))}glyph(glyphs[j%glyphs.length].ch,x(p),y(p),.22+a*.1,q*.15,.76)}
 let q=t*(.35+b*.25),p=point(q),p2=point(q+.55);ctx.globalAlpha=.8;ctx.lineWidth=2;line(CX,CY,x(p),y(p));line(x(p),y(p),x(p2),y(p2));ctx.globalAlpha=1;glyph(glyphs[0].ch,x(p),y(p),.58,0,1);ctx.restore();
});
})();
