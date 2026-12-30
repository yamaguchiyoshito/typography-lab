// Complex analysis mappings: independent complex functions, IDs 975–999.
(()=>{
const P=Math.PI,C=Math.cos,S=Math.sin,add=([x,y],[u,v])=>[x+u,y+v],mul=([x,y],[u,v])=>[x*u-y*v,x*v+y*u],sc=([x,y],s)=>[x*s,y*s],div=([x,y],[u,v])=>{let d=Math.max(.015,u*u+v*v);return [(x*u+y*v)/d,(y*u-x*v)/d]},exp=([x,y])=>[Math.exp(x)*C(y),Math.exp(x)*S(y)],log=([x,y])=>[Math.log(Math.max(.06,Math.hypot(x,y))),Math.atan2(y,x)],pow=(z,p)=>exp(sc(log(z),p)),sin=([x,y])=>[S(x)*Math.cosh(y),C(x)*Math.sinh(y)],cos=([x,y])=>[C(x)*Math.cosh(y),-S(x)*Math.sinh(y)],sinh=z=>sc(add(exp(z),sc(exp(sc(z,-1)),-1)),.5),cosh=z=>sc(add(exp(z),exp(sc(z,-1))),.5);
const specs=[
['複素二乗写像','複素平面を二乗して二重の角度へ拡張する。'],['複素三乗写像','三乗による三方向への折り重なり。'],['複素指数写像','直線格子を同心円と放射線に変える。'],['複素対数写像','放射方向と角度を直交座標へ写す。'],['複素平方根写像','角度を半分に縮小して分枝を作る。'],['複素正弦写像','直交線を楕円状・双曲線状に写す。'],['複素余弦写像','余弦による周期的な曲線変換。'],['複素正接写像','比としての三角関数で格子を変形する。'],['複素双曲正弦','指数関数の差で文字を歪める。'],['複素双曲余弦','指数関数の和で文字を変形する。'],['複素双曲正接','双曲関数の比による圧縮写像。'],['ジュコーフスキー写像','逆数との和で円を翼形状に変形する。'],['逆ジュコーフスキー風','平方根を組み合わせた分枝写像。'],['ケイリー変換','半平面と円板を対応させる変換。'],['メビウス分数変換','一次式の比で格子を曲げる。'],['複素逆数写像','原点への距離と偏角を反転する。'],['複素べき乗の分枝','可変指数による扇形の変換。'],['複素共役積','共役との積を偏角変調と結合する。'],['ブラスケ積','円板内で零点を持つ分数写像の積。'],['複素多項式の根','根を持つ多項式で字形の点を移す。'],['複素有理写像','分子と分母に多項式を置く。'],['ガウス複素写像','二乗の負指数で中心への圧縮を表す。'],['変形シグモイド','指数関数の逆数で格子を圧縮する。'],['複素ニュートン写像','多項式の根を求める一回の反復変換。'],['複素折り畳み写像','象限ごとの絶対値と二乗を組み合わせる。']
];
function map(i,z,b){let k=.3+b*.9,w=mul(z,z),z3=mul(w,z),c=[k*.55,.19];
 switch(i){
 case 0:return w;case 1:return z3;case 2:return exp(z);case 3:return log(z);case 4:return pow(z,.5);case 5:return sin(z);case 6:return cos(z);case 7:return div(sin(z),cos(z));case 8:return sinh(z);case 9:return cosh(z);case 10:return div(sinh(z),cosh(z));case 11:return add(z,div([k,0],z));case 12:return sc(add(z,pow(add(w,[-4*k,0]),.5)),.5);case 13:return div(add(z,[0,-1]),add(z,[0,1]));case 14:return div(add(z,c),add([1,0],mul(z,[k*.35,.25])));case 15:return div([1,0],z);case 16:return pow(z,.35+b*2.6);case 17:return [w[0],Math.hypot(...z)*Math.atan2(z[1],z[0])*k];case 18:return mul(div(add(z,sc(c,-1)),add([1,0],sc(mul(z,[c[0],-c[1]]),-1))),div(add(z,[.2,-.25]),add([1,0],mul(z,[.2,.25]))));case 19:return mul(add(z,c),mul(add(z,[-k,.35]),add(z,[0,-.6])));case 20:return div(add(w,[k,0]),add(z,c));case 21:return exp(sc(w,-k));case 22:return div([1,0],add([1,0],exp(sc(z,-1))));case 23:return add(z,sc(div(add(z3,[-1,0]),sc(w,3)),-1));case 24:return mul([Math.abs(z[0]),Math.abs(z[1])],[Math.abs(z[0]),Math.abs(z[1])]);
 }
}
registerTechniques(specs.map((v,i)=>[975+i,'文字の'+v[0],'複素解析',v[1],'入力平面の回転','写像尺度・係数','複素関数で字形の点群と直交格子を変換する。特異点は可視化のため制限する。']),function(a,b,CX,CY){
 let i=mode-975,theta=(a-.5)*P*1.8,scale=.63+b*.65,rot=z=>mul(z,[C(theta),S(theta)]),lim=4,grid=[];
 let f=(x,y)=>map(i,sc(rot([x+.26,y*(.58+b*.92)]),scale),b),safe=q=>q&&q.every(Number.isFinite)&&Math.hypot(...q)<lim;
 for(let j=0;j<=12;j++){let x=-1+j/6;grid.push(Array.from({length:101},(_,k)=>f(x,-.85+1.7*k/100)),Array.from({length:101},(_,k)=>f(-1+2*k/100,x*.85)))}
 let all=grid.flat().filter(safe),xmin=Math.min(...all.map(q=>q[0])),xmax=Math.max(...all.map(q=>q[0])),ymin=Math.min(...all.map(q=>q[1])),ymax=Math.max(...all.map(q=>q[1]));
 if(!all.length)return;let d=Math.min(W*.87/Math.max(.2,xmax-xmin),H*.83/Math.max(.2,ymax-ymin)),mx=(xmin+xmax)/2,my=(ymin+ymax)/2,xy=q=>[CX+(q[0]-mx)*d,CY-(q[1]-my)*d];
 ctx.save();ctx.strokeStyle=ink();ctx.globalAlpha=.3;ctx.lineWidth=.8;for(let row of grid){ctx.beginPath();let last=null;for(let q of row){if(!safe(q)){last=null;continue}let p=xy(q);if(last&&Math.hypot(p[0]-last[0],p[1]-last[1])<H*.11)ctx.lineTo(...p);else ctx.moveTo(...p);last=p}ctx.stroke()}
 ctx.fillStyle=ink();ctx.globalAlpha=.88;for(let p of pts){let q=f((p.x-CX)/(W*.46),(CY-p.y)/(H*.38));if(!safe(q))continue;let [x,y]=xy(q);ctx.fillRect(x-step*.36,y-step*.36,step*.72,step*.72)}
 ctx.restore();glyph(glyphs[0].ch,CX,CY,.12,0,.17);
});
})();
