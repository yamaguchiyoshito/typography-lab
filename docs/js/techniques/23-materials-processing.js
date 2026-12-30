// 材料・加工 — register stable zero-based IDs.
registerTechniques([
[540,"文字の結晶粒界","材料・加工","字形内部を異なる方位の結晶粒に分ける。","粒の大きさ","方位差","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[541,"文字の格子欠陥","材料・加工","原子格子風の点を欠落させて文字を構成する。","欠陥密度","格子間隔","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[542,"文字の刃状転位","材料・加工","格子の余分な半面と周囲の変位を描く。","転位位置","歪みの強さ","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[543,"文字のらせん転位","材料・加工","文字点群を螺旋状の変位でずらす。","転位中心","ねじれ量","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[544,"文字の双晶境界","材料・加工","境界をはさんで結晶方位が鏡映する模様。","境界位置","鏡映角度","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[545,"文字のすべり帯","材料・加工","平行な帯に沿って文字を段階的にずらす。","帯の間隔","ずれ幅","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[546,"文字の脆性破面","材料・加工","曲折した破断線に沿って字形を二分する。","破断位置","開口幅","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[547,"文字の延性くびれ","材料・加工","引張変形の途中で断面が局所的に細くなる。","くびれ位置","断面縮小率","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[548,"文字の疲労き裂","材料・加工","き裂の進展に伴う弧状の痕跡を字形に重ねる。","き裂長","進展痕間隔","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[549,"文字のクレージング","材料・加工","透明材料の微小な白化帯を文字点群で模す。","微細亀裂密度","亀裂長","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[550,"文字の光弾性縞","材料・加工","応力に対応する光学縞を模した色帯で字形を描く。","荷重位置","縞の密度","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[551,"文字の残留応力図","材料・加工","異なる符号の応力分布を模す色分け。","分布幅","圧縮・引張対比","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[552,"文字の引っかき試験","材料・加工","表面の引っかき傷が文字の一部を除去する。","傷位置","傷幅","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[553,"文字の多孔質構造","材料・加工","小さな円形空孔を字形から取り除く。","空孔率","空孔径","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[554,"文字の焼結粒子","材料・加工","粉末粒子が接合して字形を形成する様子。","粒子径","接合の強さ","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[555,"文字の発泡セル","材料・加工","発泡材料風の円形セルで字形を埋める。","セルサイズ","壁厚","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[556,"文字の繊維強化材","材料・加工","方向性を持つ繊維で文字を構成する。","繊維角度","繊維密度","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[557,"文字の積層複合材","材料・加工","層ごとに異なる繊維方向を与える。","積層数","層の方位差","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[558,"文字のハニカムコア","材料・加工","六角形の中空構造で文字を構成する。","セル径","壁厚","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[559,"文字の孔食","材料・加工","不均一に生じる局所腐食の穴を描く。","孔食密度","深さ風の濃淡","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[560,"文字の異種金属接触","材料・加工","接触境界の片側に損傷が偏る表現。","接触境界","腐食の偏り","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[561,"文字の陽極酸化皮膜風","材料・加工","酸化皮膜の干渉色を模した文字色変化。","干渉色周期","膜厚勾配","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[562,"文字の溶接ビード","材料・加工","連続した半円形の溶接痕で文字を縁取る。","ビード間隔","盛り上がり","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[563,"文字のスポット溶接","材料・加工","点状の接合痕を字形内に配置する。","接合点数","痕跡半径","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[564,"文字の熱影響部","材料・加工","熱源に近い領域ほど色が変わる字形。","熱源位置","影響域の幅","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[565,"文字のフライス加工痕","材料・加工","平行な弧状の工具痕を文字表面に刻む。","送り間隔","切削方向","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[566,"文字の旋盤加工痕","材料・加工","中心軸に沿った同心円状の加工痕で文字を描く。","送りピッチ","曲率","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[567,"文字のローレット加工","材料・加工","交差した規則的な溝を文字に刻む。","模様ピッチ","交差角","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[568,"文字のショットピーニング","材料・加工","微細な衝突痕を文字の表面に形成する。","打痕密度","打痕サイズ","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"],
[569,"文字の材料傾斜構造","材料・加工","材質の変化を連続的な密度と色の変化として描く。","傾斜方向","勾配の急さ","材料構造・加工痕を文字で表す視覚実験。物性や加工条件の数値モデルではない。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 540:{let cell=18+a*70;for(let p of pts){let ix=Math.floor(p.x/cell),iy=Math.floor(p.y/cell),best=1e9,id=0,cx=0,cy=0;for(let y=iy-1;y<=iy+1;y++)for(let x=ix-1;x<=ix+1;x++){let k=x*923+y*137,qx=(x+.2+rand(k)*.6)*cell,qy=(y+.2+rand(k+8)*.6)*cell,d=(p.x-qx)**2+(p.y-qy)**2;if(d<best){best=d;id=k;cx=qx;cy=qy}}let angle=rand(id+73)*Math.PI*b*2,u=(p.x-cx)*Math.cos(angle)+(p.y-cy)*Math.sin(angle);ctx.globalAlpha=.2+.75*(.5+.5*Math.cos(u/(step*.9)));dot(p.x,p.y,step*.68)}}break;

case 541:{let gap=step*(1.25+b*4);for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)]||rand(Math.floor(x)*31+Math.floor(y))<a*.66)continue;dot(x,y,gap*.29)}}break;

case 542:{let center=W*(.19+a*.62);for(let p of pts){let dx=p.x-center,dy=p.y-CY,len=Math.hypot(dx,dy),shift=b*step*5*Math.atan2(dy,dx)/Math.PI;dot(p.x+shift*Math.exp(-len/(W*.3)),p.y,step*.62)}ctx.globalAlpha=.5;line(center,CY,center,H*.12)}break;

case 543:{let x0=W*(.18+a*.64);for(let p of pts){let u=Math.atan2(p.y-CY,p.x-x0);dot(p.x,p.y+u*b*fs*.13,step*.67)}astroCircle(x0,CY,fs*.14,.5)}break;

case 544:{let x0=W*(.18+a*.64),theta=b*Math.PI*.48;for(let p of pts){let x=p.x-x0,y=p.y-CY,angle=x<0?theta:-theta,u=x*Math.cos(angle)+y*Math.sin(angle);ctx.globalAlpha=.16+.8*(.5+.5*Math.cos(u/(step*.64)));dot(p.x,p.y,step*.7)}ctx.globalAlpha=.45;line(x0,H*.1,x0,H*.9)}break;

case 545:{let gap=step*(2+a*7);for(let p of pts){let band=Math.floor((p.y+p.x*.31)/gap);dot(p.x+((band%5)-2)*b*step*3,p.y,step*.64)}}break;

case 546:{let x0=W*(.18+a*.64);function frac(y){return x0+Math.sin(y*.08)*step*2+Math.sin(y*.21)*step}for(let p of pts){let side=p.x>frac(p.y)?1:-1;dot(p.x+side*b*W*.065,p.y+side*b*step,step*.64)}ctx.globalAlpha=.3;ctx.beginPath();for(let y=H*.13;y<H*.87;y+=4){let x=frac(y);y===H*.13?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}break;

case 547:{let x0=W*(.16+a*.68);for(let p of pts){let neck=1-b*.86*Math.exp(-(((p.x-x0)/(W*.11))**2));dot(p.x,CY+(p.y-CY)*neck,step*.65)}}break;

case 548:{whole(CX,CY,1,0,.65);let x0=W*.18,y0=CY-fs*.3,len=W*(.08+a*.55),gap=5+b*22;ctx.strokeStyle='#dfaa66';ctx.lineWidth=1.5;ctx.globalAlpha=.9;line(x0,y0,x0+len,y0+fs*.2);for(let r=gap;r<len;r+=gap){ctx.globalAlpha=.45;ctx.beginPath();ctx.arc(x0,y0,r,-.38,.75);ctx.stroke()}}break;

case 549:{whole(CX,CY,1,0,.26);for(let i=0;i<Math.floor(20+a*140);i++){let p=pts[Math.floor(rand(i+84)*pts.length)];if(!p)continue;let len=step*(2+b*10);ctx.globalAlpha=.48;line(p.x-len*.5,p.y+len*.12,p.x+len*.5,p.y-len*.12)}}break;

case 550:{let cx=W*(.18+a*.64);for(let p of pts){let d=Math.hypot((p.x-cx)*.7,p.y-CY),u=(d/(8+28*(1-b)))%1;ctx.fillStyle=astroHue(u);ctx.globalAlpha=.85;dot(p.x,p.y,step*.8)}}break;

case 551:{let w=W*(.05+a*.31);for(let p of pts){let q=Math.sin((p.x-CX)/w)*Math.exp(-Math.abs(p.y-CY)/(fs*.6));ctx.fillStyle=q>0?'#df8c76':'#75a9d3';ctx.globalAlpha=.12+Math.abs(q)*(.25+b*.7);dot(p.x,p.y,step*.76)}}break;

case 552:{let y0=CY+(a-.5)*fs*1.25,width=step*(.5+b*5);for(let p of pts){let y=y0+(p.x-CX)*.23;if(Math.abs(p.y-y)>width)dot(p.x,p.y,step*.68)}ctx.globalAlpha=.36;line(W*.1,y0-W*.4*.23,W*.9,y0+W*.4*.23)}break;

case 553:{let size=step*(5+b*12);for(let p of pts){let x=Math.floor(p.x/size),y=Math.floor(p.y/size),id=x*137+y*923,cx=(x+.2+rand(id)*.6)*size,cy=(y+.2+rand(id+9)*.6)*size;let r=size*(.1+a*.4);if(Math.hypot(p.x-cx,p.y-cy)>r)dot(p.x,p.y,step*.67)}}break;

case 554:{let gap=step*(1.8+a*3.8),r=gap*(.28+b*.17);for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;ctx.globalAlpha=.64;dot(x,y,r);if(b>.03&&grid[Math.floor(y/step)*gw+Math.floor((x+gap)/step)]){ctx.lineWidth=Math.max(.5,r*b*1.3);line(x,y,x+gap,y)}}}break;

case 555:{let gap=step*(3+a*8),r=gap*.46;for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;ctx.globalAlpha=.75;ctx.lineWidth=.6+b*gap*.13;astroCircle(x,y,r,.8)}}break;

case 556:case 557:{let count=3+Math.floor(a*9),angle=a*Math.PI;for(let p of pts){let layer=Math.floor(p.y/H*count),theta=mode===556?angle:(layer%2?1:-1)*b*Math.PI*.5,gap=mode===556?step*(1.1+(1-b)*3):step*1.8,v=(p.x*Math.cos(theta)+p.y*Math.sin(theta))/gap;if((v%1+1)%1<.48){ctx.globalAlpha=.85;dot(p.x,p.y,step*.72)}else{ctx.globalAlpha=.13;dot(p.x,p.y,step*.52)}}}break;

case 558:{let r=step*(2+a*5),sx=r*1.5,sy=r*Math.sqrt(3);ctx.lineWidth=.45+b*r*.14;for(let i=0;i*sx<W;i++)for(let j=0;j*sy<H;j++){let x=i*sx,y=(j+(i%2)*.5)*sy;if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;ctx.globalAlpha=.8;ctx.beginPath();for(let k=0;k<=6;k++){let q=k*TAU/6,X=x+r*Math.cos(q),Y=y+r*Math.sin(q);k?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke()}}break;

case 559:{whole(CX,CY,1,0,.88);let n=Math.floor(5+a*120);for(let i=0;i<n;i++){let p=pts[Math.floor(rand(i+140)*pts.length)];if(!p)continue;let r=step*(.6+rand(i+90)*b*3.6);ctx.fillStyle=bg();ctx.globalAlpha=.95;dot(p.x,p.y,r);ctx.strokeStyle='#9b7760';astroCircle(p.x,p.y,r,.5+b*.4)}}break;

case 560:{let x0=W*(.16+a*.68);for(let i=0;i<pts.length;i++){let p=pts[i];if(p.x>x0&&rand(i+3)<b*.9*Math.exp(-(p.x-x0)/(W*.22)))continue;ctx.fillStyle=p.x<x0?'#86b5c1':'#d99b72';ctx.globalAlpha=.88;dot(p.x,p.y,step*.67)}ctx.globalAlpha=.4;line(x0,H*.12,x0,H*.88)}break;

case 561:{for(let p of pts){let v=((p.x/W*(1+a*8)+p.y/H*b*3)%1+1)%1;ctx.fillStyle=astroHue(v);ctx.globalAlpha=.93;dot(p.x,p.y,step*.8)}}break;

case 562:{let n=edges.length,gap=1+Math.floor((1-a)*10);for(let i=0;i<n;i+=gap){let p=edges[i];ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(p.x,p.y,step*(.6+b*1.7),Math.PI*.1,Math.PI*.95);ctx.stroke()}whole(CX,CY,1,0,.16)}break;

case 563:{whole(CX,CY,1,0,.3);for(let i=0;i<4+Math.floor(a*38);i++){let p=pts[Math.floor(rand(i+15)*pts.length)];if(!p)continue;let r=step*(1+b*4);astroCircle(p.x,p.y,r,.85);ctx.globalAlpha=.35;dot(p.x,p.y,r*.43)}}break;

case 564:{let x0=W*(.18+a*.64),sigma=W*(.025+b*.22);for(let p of pts){let q=Math.exp(-(((p.x-x0)/sigma)**2));ctx.fillStyle=q>.08?astroHue(.15+q*.82):ink();ctx.globalAlpha=.88;dot(p.x,p.y,step*.78)}}break;

case 565:{let gap=step*(1.2+a*5),angle=(b-.5)*Math.PI;for(let p of pts){let u=p.x*Math.cos(angle)+p.y*Math.sin(angle),v=-p.x*Math.sin(angle)+p.y*Math.cos(angle);ctx.globalAlpha=.23+.75*(.5+.5*Math.cos((u+Math.sin(v*.06)*gap*.35)/gap*TAU));dot(p.x,p.y,step*.72)}}break;

case 566:{let gap=step*(1.3+a*5),cx=CX+W*(b-.5)*.52;for(let p of pts){let d=Math.hypot(p.x-cx,p.y-CY+H*.13);ctx.globalAlpha=.18+.8*(.5+.5*Math.cos(d/gap*TAU));dot(p.x,p.y,step*.75)}}break;

case 567:{let gap=step*(2+a*5),angle=.2+b*1.25;for(let p of pts){let u=(p.x*Math.cos(angle)+p.y*Math.sin(angle))/gap,v=(p.x*Math.cos(angle)-p.y*Math.sin(angle))/gap;ctx.globalAlpha=.15+.82*Math.max(.5+.5*Math.cos(u*TAU),.5+.5*Math.cos(v*TAU));dot(p.x,p.y,step*.72)}}break;

case 568:{whole(CX,CY,1,0,.55);for(let i=0;i<15+Math.floor(a*210);i++){let p=pts[Math.floor(rand(i+62)*pts.length)];if(!p)continue;let r=step*(.35+b*2.2);ctx.globalAlpha=.65;ctx.fillStyle=bg();dot(p.x,p.y,r);ctx.strokeStyle=ink();astroCircle(p.x,p.y,r,.34)}}break;

case 569:{let theta=a*TAU;for(let i=0;i<pts.length;i++){let p=pts[i],u=(p.x-CX)/W*Math.cos(theta)+(p.y-CY)/H*Math.sin(theta),q=clamp(.5+u*(1+b*6));ctx.fillStyle=astroHue(q);ctx.globalAlpha=.35+q*.6;dot(p.x,p.y,step*(.42+q*.47))}}break;



 }
});
