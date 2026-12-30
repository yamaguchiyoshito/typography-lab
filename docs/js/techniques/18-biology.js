// 生物・自己組織化 — register stable zero-based IDs.
registerTechniques([
[390,"文字の葉序配置","生物・自己組織化","植物の葉序のように黄金角で字形の標本を並べる。","点数","拡散半径","黄金角を用いたフェルマー螺旋上に文字を配置。"],
[391,"文字の開花","生物・自己組織化","閉じた花弁が開くように文字を展開する。","花弁数","開花速度","入力グリフを放射状の花弁位置へ補間。"],
[392,"文字の種子散布","生物・自己組織化","文字から種が風に運ばれて散る。","散布距離","風の強さ","文字標本を放出点とする周期的な飛散。"],
[393,"文字の蔓植物","生物・自己組織化","文字の周囲に巻き付く蔓を成長させる。","巻き数","成長速度","字形の位置を支点とする螺旋風の曲線。"],
[394,"文字の根系","生物・自己組織化","文字の下側から根が枝分かれして伸びる。","根の深さ","分岐幅","字形の下端から反復分岐線を生成。"],
[395,"文字の成長年輪","生物・自己組織化","文字を時間ごとの成長層として輪郭の外に拡大する。","層数","成長幅","距離場の複数帯で成長環を近似。"],
[396,"文字の細胞膜","生物・自己組織化","文字を大小の細胞膜の集合として描く。","細胞の大きさ","膜の厚さ","字形の格子点を揺れる閉曲線へ変換。"],
[397,"文字の細胞核","生物・自己組織化","文字を細胞核と周囲の組織の集合にする。","細胞密度","核のサイズ","局所的な円形の細胞と核を描画。"],
[398,"文字の有糸分裂風","生物・自己組織化","文字を構成する細胞が二つへ分裂するように描く。","分裂距離","分裂速度","点を二点に分岐させる周期的な視覚表現。"],
[399,"文字の二重螺旋","生物・自己組織化","文字列を二本の螺旋状の経路に割り当てる。","螺旋半径","回転速度","二本の位相の異なる曲線と対応線。"],
[400,"文字の染色体風","生物・自己組織化","文字を対になったX字構造に並べ替える。","腕の長さ","組の間隔","文字を四つの分岐腕へ配置する造形近似。"],
[401,"文字の神経回路","生物・自己組織化","文字の局所的な点群を発火する神経回路にする。","接続密度","発火速度","近接点の接続と位相差のある発光。"],
[402,"文字のシナプス間隙","生物・自己組織化","隣接する文字の間を信号点が伝わる。","間隙の幅","伝達速度","グリフ間を進む点の周期的な運動。"],
[403,"文字の毛細血管","生物・自己組織化","文字内部に細い血管網のような曲線を描く。","血管密度","曲がり","標本点間を曲線で局所接続。"],
[404,"文字の肺胞風","生物・自己組織化","小さな袋状の形を重ねて文字を構成する。","袋の大きさ","重なり量","重複する球状の輪郭群。"],
[405,"文字の筋繊維","生物・自己組織化","字形を方向の揃った収縮する繊維で描く。","繊維長","収縮振幅","線方向と周期的な長さの変化。"],
[406,"文字の鱗片","生物・自己組織化","重なった鱗のパターンで文字面を覆う。","鱗サイズ","重なり","交互の円弧配置。"],
[407,"文字の羽毛","生物・自己組織化","文字から枝状の羽毛が伸びる。","羽根長","羽枝密度","境界標本から中央軸と対向枝を描く。"],
[408,"文字の昆虫翅","生物・自己組織化","薄い翅膜を区切る細い網目を文字に与える。","網目密度","膜の透明度","近傍点の多角形と境界線の近似。"],
[409,"文字の蝶の群れ","生物・自己組織化","文字が小さな羽ばたきの群れになる。","群れの広がり","羽ばたき速度","点群を二枚の羽状の形に変換し周期運動。"],
[410,"文字の魚群","生物・自己組織化","字形を向きを揃えて泳ぐ小さな魚の群れにする。","群れの密度","旋回強度","共通速度場を持つ三角形の群れ。厳密な群行動モデルではない。"],
[411,"文字の蜂の舞","生物・自己組織化","文字の周囲に八の字の運動軌跡を描く。","舞の半径","周期","リサージュ型の八の字軌道を局所的に重畳。"],
[412,"文字のアリの行列","生物・自己組織化","字形に沿った線上を粒子が次々と進む。","行列密度","移動速度","マスクの水平連続区間を周期的に移動。"],
[413,"文字の粘菌分岐風","生物・自己組織化","離散的な文字領域を細い経路で結合する。","分岐密度","経路の濃さ","連結成分の重心と追加標本間の近接網。"],
[414,"文字の拡散律速凝集風","生物・自己組織化","文字を核として周囲にランダムな粒子が付着する。","成長ステップ","拡散距離","距離場近傍でランダム歩行と隣接付着を反復する簡易DLA。"],
[415,"文字のEden成長","生物・自己組織化","文字の境界に空きセルを一つずつ付着させる。","成長量","輪郭の粗さ","隣接する空セルへのランダム付着を実装。"],
[416,"文字の生態遷移","生物・自己組織化","文字を構成する複数種類の粒子が時間とともに入れ替わる。","遷移速度","種類の数","局所の疑似乱数閾値に応じた種の切り替え。"],
[417,"文字の捕食被食波","生物・自己組織化","二種の状態が空間を波として伝播する。","波の速度","局所差","二色の位相を変化させる視覚モデル。生態シミュレーションではない。"],
[418,"文字の生物発光","生物・自己組織化","文字が局所的に発光する生物群のように点滅する。","発光範囲","同期度","局所発光位相を滑らかに制御。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 390:{let n=25+Math.floor(a*180),r=Math.min(W,H)*(.15+b*.31),chars=Array.from(word());for(let i=0;i<n;i++){let q=i*Math.PI*(3-Math.sqrt(5))+t*.08,rr=Math.sqrt(i/n)*r;glyph(chars[i%chars.length],CX+Math.cos(q)*rr,CY+Math.sin(q)*rr,.12+rr/r*.08,q*.11,.8)}}break;

case 391:{let n=3+Math.floor(a*9),u=(1+Math.sin(t*(.3+b*1.7)))/2,r=Math.min(W,H)*(.12+.26*u);for(let i=0;i<n;i++){let q=i*TAU/n;ctx.save();ctx.translate(CX+Math.cos(q)*r,CY+Math.sin(q)*r);ctx.rotate(q+Math.PI/2);glyph(word(),0,0,.28+u*.24,0,.7);ctx.restore()}}break;

case 392:{for(let i=0;i<pts.length;i+=2){let p=pts[i],u=(t*.44+rand(i+2))%1,dx=(rand(i+8)-.15)*b*W*.32,dy=(rand(i+4)-.5)*a*H*.35;ctx.globalAlpha=.25+.65*(1-u);dot(p.x+dx*u,p.y+dy*u,step*.55)}whole(CX,CY,1,0,.16)}break;

case 393:{whole(CX,CY,1,0,.22);for(let g of glyphs){let n=30+Math.floor(b*40),turns=.6+a*3;ctx.globalAlpha=.72;ctx.beginPath();let k=Math.floor(n*((t*(.1+b*.35))%1));for(let i=0;i<=Math.max(2,k);i++){let u=i/n,q=u*turns*TAU,r=fs*(.1+u*.35),x=g.x+Math.cos(q)*r,y=CY+Math.sin(q)*r-u*fs*.75;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}break;

case 394:{whole(CX,CY,1,0,.42);let last=new Map();for(let p of pts){let x=Math.floor(p.x/step);if(!last.has(x)||last.get(x).y<p.y)last.set(x,p)}function root(x,y,r,q,d){if(r<1)return;let X=x+Math.cos(q)*r,Y=y+Math.sin(q)*r;ctx.globalAlpha=.4;line(x,y,X,Y);if(d>0){root(X,Y,r*.66,q-b*.75,d-1);root(X,Y,r*.62,q+b*.63,d-1)}}for(let [x,p] of last)if(rand(x)<.11)root(p.x,p.y,6+a*fs*.34,Math.PI/2,2)}break;

case 395:{let ext=exteriorInfo(),gap=1+b*5,range=gap*(2+a*8);for(let j=0;j<grid.length;j++){let d=ext[j];if(grid[j]||d<range&&d%gap<.85){ctx.globalAlpha=grid[j]?.6:.5*(1-d/range);ctx.fillStyle=grid[j]?ink():'#c4b58a';dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.67)}}}break;

case 396:{let gap=8+a*20;ctx.lineWidth=.5+b*2;for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;let r=gap*.45;ctx.globalAlpha=.85;ctx.beginPath();for(let k=0;k<=16;k++){let q=k*TAU/16,rr=r*(.92+.1*Math.sin(q*3+t+x*.04)),X=x+Math.cos(q)*rr,Y=y+Math.sin(q)*rr;k?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke()}}break;

case 397:{let gap=5+(1-a)*17;for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(x,y,gap*.43,0,TAU);ctx.stroke();ctx.globalAlpha=.85;dot(x,y,gap*(.11+b*.25))}}break;

case 398:{let u=(1-Math.cos(t*(.5+b*3)))/2;for(let i=0;i<pts.length;i+=3){let p=pts[i],r=a*step*2*u;ctx.globalAlpha=.75;dot(p.x-r,p.y,step*.53);dot(p.x+r,p.y,step*.53)}}break;

case 399:{let n=glyphs.length,r=fs*(.3+a*.7);for(let i=0;i<n;i++){let g=glyphs[i],q=i*1.15+t*(.3+b*2),d=Math.sin(q)*r,y=CY+Math.cos(q)*r*.22;glyph(g.ch,g.x,y+d,.6,0,.95);glyph(g.ch,g.x,y-d,.6,0,.45);ctx.globalAlpha=.45;line(g.x,y-d,g.x,y+d)}}break;

case 400:{let n=glyphs.length,groups=Math.ceil(n/4),sp=W*.78/Math.max(1,groups);for(let i=0;i<n;i++){let k=Math.floor(i/4),arm=i%4,q=Math.PI/4+arm*Math.PI/2,d=fs*(.28+a*.58);glyph(glyphs[i].ch,CX+(k-(groups-1)/2)*sp+Math.cos(q)*d*b,CY+Math.sin(q)*d,.55,q*.18)}}break;

case 401:{let n=Math.min(pts.length,30+Math.floor(a*160)),nodes=Array.from({length:n},(_,i)=>pts[Math.floor(i*pts.length/n)]);for(let i=0;i<n;i++){let p=nodes[i],q=(.5+.5*Math.sin(t*(.6+b*5)+i*.31));ctx.globalAlpha=.2+q*.8;dot(p.x,p.y,1+q*2.5);if(i>0){let prev=nodes[i-1];ctx.globalAlpha=.15+q*.5;if(Math.hypot(p.x-prev.x,p.y-prev.y)<fs*.8)line(p.x,p.y,prev.x,prev.y)}}}break;

case 402:{for(let i=0;i<glyphs.length;i++){let g=glyphs[i],dx=(g.x-CX)*(1+a*.21);glyph(g.ch,CX+dx,CY,.8);if(i<glyphs.length-1){let h=glyphs[i+1],x2=CX+(h.x-CX)*(1+a*.21),u=(t*(.4+b*2.4)+i*.15)%1;ctx.globalAlpha=.23;line(CX+dx,CY,x2,CY);ctx.globalAlpha=1;dot(mix(CX+dx,x2,u),CY,2.5)}}}break;

case 403:{let n=Math.min(pts.length,35+Math.floor(a*150));for(let i=0;i<n-1;i++){let p=pts[Math.floor(i*pts.length/n)],q=pts[Math.floor((i+1)*pts.length/n)],dx=q.x-p.x,dy=q.y-p.y;if(Math.hypot(dx,dy)>fs*.8)continue;ctx.strokeStyle=i%2?'#c06c72':'#65a3cb';ctx.globalAlpha=.8;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.bezierCurveTo(p.x-dy*b,p.y+dx*b,q.x+dy*b,q.y-dx*b,q.x,q.y);ctx.stroke()}}break;

case 404:{let gap=6+a*16,r=gap*(.4+b*.42);for(let y=gap/2;y<H;y+=gap*.8)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;ctx.globalAlpha=.45;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();ctx.globalAlpha=.28;dot(x,y,r*.25)}}break;

case 405:{for(let i=0;i<pts.length;i+=2){let p=pts[i],len=(2+a*step*4)*(1-b*.5+b*.5*Math.sin(t*2+p.x*.04)),q=-.25;ctx.globalAlpha=.6+rand(i)*.3;line(p.x-Math.cos(q)*len,p.y-Math.sin(q)*len,p.x+Math.cos(q)*len,p.y+Math.sin(q)*len)}}break;

case 406:{let gap=5+a*18;for(let y=gap/2,j=0;y<H;y+=gap*(.4+b*.4),j++)for(let x=gap/2+(j%2)*gap*.5;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(x,y,gap*.47,0,Math.PI);ctx.stroke()}}break;

case 407:{whole(CX,CY,1,0,.16);for(let i=0;i<edges.length;i+=Math.max(2,Math.floor(13-b*10))){let p=edges[i],q=rand(i)*TAU,r=3+a*18,X=p.x+Math.cos(q)*r,Y=p.y+Math.sin(q)*r;ctx.globalAlpha=.6;line(p.x,p.y,X,Y);for(let j=1;j<=3;j++){let u=j/4,x=mix(p.x,X,u),y=mix(p.y,Y,u);for(let side of [-1,1])line(x,y,x+Math.cos(q+side*.85)*r*.33,y+Math.sin(q+side*.85)*r*.33)}}}break;

case 408:{let n=Math.min(pts.length,30+Math.floor(a*100)),nodes=Array.from({length:n},(_,i)=>pts[Math.floor(rand(i)*pts.length)]);for(let i=0;i<n;i++){let p=nodes[i],near=nodes.map((q,j)=>[j,Math.hypot(q.x-p.x,q.y-p.y)]).filter(([j])=>j!==i).sort((a,b)=>a[1]-b[1]);if(near.length<2)continue;let q=nodes[near[0][0]],r=nodes[near[1][0]];ctx.globalAlpha=.05+b*.35;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.lineTo(r.x,r.y);ctx.closePath();ctx.fill();ctx.globalAlpha=.5;ctx.stroke()}}break;

case 409:{let n=Math.min(pts.length,45+Math.floor(a*120));for(let i=0;i<n;i++){let p=pts[Math.floor(rand(i+7)*pts.length)],q=t*(.8+b*5)+i,r=2+Math.abs(Math.sin(q))*4,x=p.x+Math.sin(q*.5)*a*35,y=p.y+Math.cos(q*.5)*a*25;ctx.globalAlpha=.72;ctx.beginPath();ctx.ellipse(x-r*.45,y,r,r*.57,-.6,0,TAU);ctx.ellipse(x+r*.45,y,r,r*.57,.6,0,TAU);ctx.fill()}}break;

case 410:{let n=Math.min(pts.length,35+Math.floor(a*180));for(let i=0;i<n;i++){let p=pts[Math.floor(rand(i)*pts.length)],q=Math.sin(t*.65+p.x*.009)*b*2,x=p.x+Math.cos(q)*Math.sin(t)*14,y=p.y+Math.sin(q)*Math.sin(t)*14,r=2.5;ctx.save();ctx.translate(x,y);ctx.rotate(q);ctx.globalAlpha=.75;ctx.beginPath();ctx.moveTo(r,0);ctx.lineTo(-r,-r*.6);ctx.lineTo(-r,r*.6);ctx.closePath();ctx.fill();ctx.restore()}}break;

case 411:{whole(CX,CY,1,0,.26);for(let g of glyphs){let r=fs*(.15+a*.5);ctx.globalAlpha=.4;ctx.beginPath();for(let i=0;i<=42;i++){let q=i/42*TAU,x=g.x+Math.sin(q)*r,y=CY+Math.sin(q*2)*r*.5;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();let q=t*(.4+b*2.8);ctx.globalAlpha=.9;dot(g.x+Math.sin(q)*r,CY+Math.sin(q*2)*r*.5,2.5)}}break;

case 412:{let stride=1+Math.floor((1-a)*6);for(let y=0;y<gh;y+=stride){let start=-1;for(let x=0;x<=gw;x++){let occupied=x<gw&&grid[y*gw+x]>0;if(occupied&&start<0)start=x;if(!occupied&&start>=0){let n=Math.max(1,Math.ceil((x-start)*.3)),len=x-start;for(let i=0;i<n;i++){let u=(i/n+t*(.2+b*1.4))%1;dot((start+u*len)*step,y*step,step*.53)}start=-1}}}}break;

case 413:{let f=compStats(),n=Math.min(pts.length,15+Math.floor(a*70)),nodes=f.map(p=>({x:p.x,y:p.y}));for(let i=0;i<n;i++)nodes.push(pts[Math.floor(i*pts.length/n)]);for(let i=1;i<nodes.length;i++){let p=nodes[i],q=nodes[0],d=Infinity;if(!p)continue;for(let k=0;k<i;k++){let v=nodes[k];if(!v)continue;let dd=Math.hypot(v.x-p.x,v.y-p.y);if(dd<d){d=dd;q=v}}if(q){ctx.globalAlpha=.22+b*.65;line(p.x,p.y,q.x,q.y);dot(p.x,p.y,1.2)}}}break;

case 414:{let range=2+Math.floor(b*13),count=Math.floor(80+a*1600),key='dla'+range+'-'+count,out=analysisCache[key];if(!out){out=Uint8Array.from(grid,v=>v>0?1:0);let ext=exteriorInfo(),bounds=[];for(let j=0;j<out.length;j++)if(ext[j]>0&&ext[j]<=range)bounds.push(j);for(let i=0;i<count&&bounds.length;i++){let j=bounds[Math.floor(rand(i+55)*bounds.length)];for(let k=0;k<24;k++){let x=j%gw,y=Math.floor(j/gw),adj=[x?j-1:-1,x<gw-1?j+1:-1,y?j-gw:-1,y<gh-1?j+gw:-1].filter(z=>z>=0);if(!out[j]&&adj.some(z=>out[z])){out[j]=2;break}j=adj[Math.floor(rand(i*31+k)*adj.length)]??j}}analysisCache[key]=out}for(let j=0;j<out.length;j++)if(out[j]){ctx.globalAlpha=out[j]===1?.37:.85;dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.65)}}break;

case 415:{let count=Math.floor(a*2500*(.25+b*.75)),out=growEden(count,b);for(let j=0;j<out.length;j++)if(out[j]){ctx.fillStyle=out[j]===1?ink():'#7ac4ad';ctx.globalAlpha=out[j]===1?.55:.9;dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.7)}}break;

case 416:{let n=2+Math.floor(b*6);for(let i=0;i<pts.length;i++){let p=pts[i],k=Math.floor((rand(Math.floor(p.x/step)*19+Math.floor(p.y/step)*37)*n+t*(.12+a*.75))%n);ctx.fillStyle='hsl('+Math.round(k*360/n)+',50%,62%)';dot(p.x,p.y,step*.7)}}break;

case 417:{for(let p of pts){let q=t*(.3+a*2)+p.x*.027+p.y*.017*b,v=.5+.5*Math.sin(q);ctx.fillStyle=v>.5?'#6ac0c0':'#dca66f';ctx.globalAlpha=.4+Math.abs(v-.5)*1.2;dot(p.x,p.y,step*.72)}}break;

case 418:{for(let i=0;i<pts.length;i++){let p=pts[i],q=t*1.8+i*.04*(1-b),v=.5+.5*Math.sin(q),r=step*(.45+a*v);ctx.globalAlpha=.12+a*.7*v;ctx.fillStyle='hsl('+Math.round(175+v*35)+',80%,65%)';dot(p.x,p.y,r)}}break;

 }
});
