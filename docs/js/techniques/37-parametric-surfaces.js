// Parametric surfaces: normalized visual models, IDs 950–974.
(()=>{
const specs=[
['カテノイド','懸垂線を回転した曲面。'],['ヘリコイド','らせんと直線から形成される曲面。'],['エネパー曲面','三次多項式で表す極小曲面。'],['シェルク曲面','対数余弦で表す交差状の極小曲面。'],['双曲放物面','二方向に逆向きの曲率を持つ鞍形面。'],['楕円放物面','楕円状に上昇する曲面。'],['一葉双曲面','くびれを持つ回転二次曲面。'],['二葉双曲面','分離した二つの曲面。'],['回転楕円体','長短軸の異なる閉曲面。'],['超楕円体','指数で丸みを変える曲面。'],['ボーイ曲面風','自己交差を持つ射影平面の曲面風モデル。'],['ローマ曲面','座標の積から得られる自己交差曲面。'],['ディニ曲面','ねじれた擬球面の一部。'],['擬球面','牽引線を回転した負曲率の曲面。'],['ブルブル曲面','三角関数で形成する交差曲面。'],['クーノイド','直線群による波打つ曲面。'],['線織鞍面','端点が反対方向に変化する線織面。'],['サドル波面','周期波が交差する曲面。'],['円錐面の螺旋','線形半径の円錐上の軌跡。'],['トーラス波紋','環状曲面に周期波を付加する。'],['シェル曲面','成長する回転半径を持つ貝殻状の面。'],['リボンの半回転面','連続回転する開いた帯状面。'],['スーパーシェイプ曲面','超公式で半径の周期形状を変える。'],['星型回転面','放射状に波打つ閉曲面。'],['波状円錐面','円錐の輪郭を周期的に揺らす面。']
];
const C=Math.cos,S=Math.sin,P=Math.PI,pow=(x,n)=>Math.sign(x)*Math.abs(x)**n;
function surface(i,u,v,b){let q=u*2*P,r=v*P,h=v*2-1,x=2*u-1,y=h,k=.35+b*.95;
 switch(i){
 case 0:return [.48*Math.cosh(h*k)*C(q),.48*Math.cosh(h*k)*S(q),h];
 case 1:return [h*C(q),h*S(q),q/P-1];
 case 2:{x*=k;y*=k;return [x-x*x*x/3+x*y*y,y-y*y*y/3+y*x*x,x*x-y*y]}
 case 3:{x*=1.1;y*=1.1;return [x,y,k*Math.log(C(y)/C(x))]}
 case 4:return [x,y,k*(x*x-y*y)];
 case 5:return [x,y,k*(x*x+y*y)*.75-.5];
 case 6:return [.55*Math.sqrt(1+h*h*k)*C(q),.55*Math.sqrt(1+h*h*k)*S(q),h];
 case 7:{let d=(v<.5?-1:1),w=Math.abs(h);return [w*.85*C(q),w*.85*S(q),d*(.32+k*Math.sqrt(1+w*w)*.58)]}
 case 8:return [S(r)*C(q),.6*S(r)*S(q),k*C(r)];
 case 9:return [pow(S(r)*C(q),k),pow(S(r)*S(q),k),pow(C(r),k)];
 case 10:return [S(2*r)*C(q)+.22*C(3*q)*S(r),S(2*r)*S(q)+.22*S(3*q)*S(r),C(2*r)*k*.65];
 case 11:return [2*S(r)*C(r)*C(q),2*S(r)*C(r)*S(q),2*k*S(r)**2*C(q)*S(q)];
 case 12:{let z=.14+v*1.37;return [S(z)*C(q),S(z)*S(q),k*.46*(C(z)+Math.log(Math.tan(z/2)))+.10*q]}
 case 13:{let z=.13+v*2.4;return [C(q)/Math.cosh(z),S(q)/Math.cosh(z),k*(z-Math.tanh(z))-.7]}
 case 14:return [S(q)*S(2*r),S(2*q)*S(r),k*C(q)*C(r)];
 case 15:return [x,y,k*x*S(P*y)];
 case 16:return [x,y,k*x*y];
 case 17:return [x,y,k*.65*S(x*P*1.5)*C(y*P*1.5)];
 case 18:return [v*C(q),v*S(q),k*h];
 case 19:{let z=.65+.24*C(r*2)*(1+.3*S(q*6));return [z*C(q),z*S(q),k*.3*S(r*2)]}
 case 20:{let z=.14+u*.63;return [z*(1+.22*C(r*2))*C(q*2),z*(1+.22*C(r*2))*S(q*2),k*(u-.5)+.21*S(r*2)]}
 case 21:return [x*C(q/2),x*S(q/2),k*h];
 case 22:{let z=1/(Math.abs(C(q*2.5))**(2+k)+Math.abs(S(q*2.5))**(2+k))**(.5/k);return [z*S(r)*C(q),z*S(r)*S(q),k*C(r)]}
 case 23:{let z=.66+.25*C(q*5);return [z*S(r)*C(q),z*S(r)*S(q),k*C(r)]}
 case 24:{let z=v*(.74+.2*S(q*8));return [z*C(q),z*S(q),k*h]}
 }
}
registerTechniques(specs.map((v,i)=>[950+i,'文字の'+v[0],'数理曲面',v[1],'視点角','曲面係数','数式で表す曲面上に文字を配置し、奥行き順に投影する視覚実験。一部は形状を優先した近似。']),function(a,b,CX,CY){
 let i=mode-950,angle=a*2*P,scale=Math.min(W*.31,H*.31),project=p=>{let [x,y,z]=p,xx=x*C(angle)-y*S(angle),zz=x*S(angle)+y*C(angle),yy=z*C(.38)-zz*S(.38),d=z*S(.38)+zz*C(.38);return [CX+xx*scale,CY+yy*scale,d]};
 let p=(u,v)=>project(surface(i,u,v,b)),rows=[],cols=[],nodes=[];
 for(let j=0;j<13;j++){let row=[];for(let k=0;k<25;k++){let q=p(k/24,j/12);row.push(q);if(k%2===0&&j%2===0)nodes.push({q,j,k})}rows.push(row)}
 for(let k=0;k<25;k+=2)cols.push(rows.map(r=>r[k]));
 ctx.save();ctx.strokeStyle=ink();ctx.globalAlpha=.32;ctx.lineWidth=.8;
 for(let row of [...rows,...cols]){ctx.beginPath();let last=null;for(let q of row){if(last&&Math.hypot(q[0]-last[0],q[1]-last[1])<scale*.9)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);last=q}ctx.stroke()}
 nodes.sort((a,b)=>a.q[2]-b.q[2]);for(let {q,j,k} of nodes)glyph(glyphs[(j+k)%glyphs.length].ch,q[0],q[1],.17+.04*b,0,.35+.5*clamp((q[2]+1)/2));ctx.restore();
});
})();
