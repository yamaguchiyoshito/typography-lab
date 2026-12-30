// 数学変換 — register stable zero-based IDs.
registerTechniques([
[270,"複素二乗写像","数学変換","文字の座標を複素数として二乗し二重の曲面へ写す。","写像の混合","回転角","z→z²の複素数演算を正規化して描画。"],
[271,"ジュコフスキー写像風文字","数学変換","円の周辺にある文字を曲面に引き伸ばす。","逆数成分","原点の位置","z+c/zの写像。ただし原点近傍の発散を制限。"],
[272,"双曲回転文字","数学変換","通常の回転でなく双曲線を保つ変換を適用する。","双曲角","横縦比","coshとsinhを用いた線形変換。"],
[273,"アーノルドの猫写像","数学変換","文字点を周期境界のある格子上で混合する。","反復回数","原形の残像","整数格子上で行列を反復適用し剰余を取る。"],
[274,"ロジスティック写像文字","数学変換","非線形写像の反復で文字の秩序が変化する。","制御係数","反復数","x→rx(1−x)を正規化座標に反復適用。"],
[275,"正弦せん断の反復","数学変換","交互の波形せん断で文字座標を混合する。","変位振幅","反復数","横方向と縦方向の非線形変換を反復。"],
[276,"座標の量子化","数学変換","文字点の位置を離散的な格子に丸める。","量子化間隔","元位置の混合","座標を近傍格子へ丸める。"],
[277,"文字の段階的階調化","数学変換","連続する距離濃度を少数の階調に変換する。","階調数","濃淡の強調","距離場の均等量子化。"],
[278,"ベイヤーディザ文字","数学変換","文字の濃度を周期的な二値点パターンへ変換する。","基準濃度","マスク階調差","4×4 Bayer閾値行列を実際に適用。"],
[279,"誤差拡散文字","数学変換","濃淡を二値化し誤差を隣接点へ分配する。","基準濃度","距離階調差","Floyd–Steinbergの重みで量子化誤差を伝播。"],
[338,"字形の局所圧縮","数学変換","密集した文字点だけを局所的に集約する。","圧縮量","集約範囲","各セルの重心へ文字座標を補間。"],
[339,"文字の曲線射影","数学変換","文字点群を滑らかな曲線へ射影する。","射影量","曲線の曲率","曲線上の対応位置との連続補間。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 270:{let scale=Math.max(1,W*.45),r=b*TAU;for(let p of pts){let x=(p.x-CX)/scale,y=(p.y-CY)/scale,u=x*x-y*y,v=2*x*y,X=mix(x,u,a),Y=mix(y,v,a);dot(CX+(X*Math.cos(r)-Y*Math.sin(r))*scale,CY+(X*Math.sin(r)+Y*Math.cos(r))*scale,step*.68)}}break;

case 271:{let scale=W*.6,ox=(b-.5)*1.4;for(let p of pts){let x=(p.x-CX)/scale-ox,y=(p.y-CY)/scale,d=Math.max(.055,x*x+y*y),u=x+a*.23*x/d,v=y-a*.23*y/d;dot(CX+(u+ox)*scale*.65,CY+v*scale*.65,step*.68)}}break;

case 272:{let q=(a-.5)*1.75,c=Math.cosh(q),s=Math.sinh(q),fit=1/c;for(let p of pts){let x=p.x-CX,y=p.y-CY;dot(CX+(x*c+y*s)*fit,CY+(x*s+y*c)*fit*(.32+b*.65),step*.67)}}break;

case 273:{let n=Math.min(gw,gh),iter=1+Math.floor(a*10),size=Math.min(W,H)*.85,gap=size/n;ctx.globalAlpha=.04+b*.38;whole(CX,CY,1,0,.04+b*.38);ctx.globalAlpha=.91;for(let p of pts){let x=Math.floor((p.x/W)*n),y=Math.floor((p.y/H)*n);for(let k=0;k<iter;k++){let u=(x+y)%n;y=(x+2*y)%n;x=u}dot(CX-size/2+x*gap,CY-size/2+y*gap,Math.max(.4,gap*.38))}}break;

case 274:{let r=2.5+a*1.49,n=1+Math.floor(b*7);for(let p of pts){let x=p.x/W;for(let i=0;i<n;i++)x=r*x*(1-x);dot(W*.08+x*W*.84,p.y,step*.64)}}break;

case 275:{let n=1+Math.floor(b*9),amp=a*W*.025;for(let p of pts){let x=p.x,y=p.y;for(let i=0;i<n;i++){x+=Math.sin(y*.038+t*.22)*amp;y+=Math.sin(x*.041+i*.45)*amp*.65}dot(x,y,step*.66)}}break;

case 276:{let gap=step*(1+a*8);for(let p of pts){let x=Math.round(p.x/gap)*gap,y=Math.round(p.y/gap)*gap;dot(mix(x,p.x,b*.8),mix(y,p.y,b*.8),step*.7)}}break;

case 277:{let n=2+Math.floor(a*10);for(let p of pts){let v=clamp(p.d/(2+b*7)),q=Math.floor(v*n)/n;ctx.fillStyle='hsl(48,15%,'+Math.round(25+q*70)+'%)';dot(p.x,p.y,step*.73)}}break;

case 278:{let mat=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];for(let p of pts){let x=Math.floor(p.x/step),y=Math.floor(p.y/step),v=clamp(.1+a*.75+(p.d-1)*b*.09);if(v>(mat[y%4][x%4]+.5)/16)dot(p.x,p.y,step*.68)}}break;

case 279:{let key='dither'+Math.round(a*100)+'-'+Math.round(b*100),out=analysisCache[key];if(!out){let err=new Float32Array(grid.length),res=new Uint8Array(grid.length);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let j=y*gw+x;if(!grid[j])continue;let v=clamp(.12+a*.76+(grid[j]-1)*b*.085+err[j]),q=v>=.5?1:0,e=v-q;res[j]=q;for(let [dx,dy,w] of [[1,0,7],[-1,1,3],[0,1,5],[1,1,1]]){let xx=x+dx,yy=y+dy;if(xx>=0&&xx<gw&&yy<gh&&grid[yy*gw+xx])err[yy*gw+xx]+=e*w/16}}out=analysisCache[key]=res}for(let j=0;j<out.length;j++)if(out[j])dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.68)}break;

case 338:{let gap=10+b*60,key='cent'+Math.round(gap),arr=analysisCache[key];if(!arr){arr=new Map();for(let p of pts){let k=Math.floor(p.x/gap)+':'+Math.floor(p.y/gap),v=arr.get(k)||{x:0,y:0,n:0};v.x+=p.x;v.y+=p.y;v.n++;arr.set(k,v)}analysisCache[key]=arr}for(let p of pts){let v=arr.get(Math.floor(p.x/gap)+':'+Math.floor(p.y/gap));dot(mix(p.x,v.x/v.n,a),mix(p.y,v.y/v.n,a),step*.68)}}break;

case 339:for(let p of pts){let y=CY+Math.sin((p.x-CX)/W*TAU*1.6)*b*H*.25;dot(p.x,mix(p.y,y,a),step*.66)}break;

 }
});
