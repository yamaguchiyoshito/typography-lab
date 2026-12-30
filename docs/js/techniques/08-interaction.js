// 相互作用 — register stable zero-based IDs.
registerTechniques([
[27,"文字の音響反応","相互作用","音量の変化を文字の形態に変換する。","感度","周波数帯","初期状態は擬似信号。マイク許可後は実測周波数を使用。"],
[29,"文字の可読性の相転移","相互作用","秩序が崩れ、文字が図形になる境界を探る。","ノイズ","秩序度","位置・回転・欠損を連続的に変える。"],
[55,"カーソル斥力","相互作用","ポインターから文字の粒子が逃げる。","反発強度","作用半径","ポインター周辺の点を放射状に移動。未操作時は点が自動移動。"],
[56,"カーソル吸引","相互作用","ポインターの周囲へ文字の粒子が集まる。","吸引強度","作用半径","ポインターへ近傍の点を引き寄せる。未操作時は自動移動。"],
[86,"文字の引き裂き","相互作用","ポインターの位置を境に文字が二つに分かれる。","裂け幅","境界の粗さ","動的な境界を挟んで点群を左右に移動。"],
[87,"文字のクリック波紋","相互作用","クリックした位置から文字に波紋が広がる。","波の高さ","伝播速度","クリック位置から距離に応じた変位。未操作時は中心から発生。"],
[118,"文字の注視順序","相互作用","注視位置から近い文字順に焦点を移す。","焦点幅","周辺の濃さ","ポインターとの距離で文字の強調を制御。"],
[119,"文字の連鎖伝播","相互作用","クリックした点を起点に文字の強調が伝わる。","伝播速度","伝播幅","クリックを起点とした距離と経過時間で強調域を移動。"],
[179,"文字の二点間ワープ","相互作用","ポインターの位置へ字形の一部を伸ばし周辺を連動変形する。","変形量","作用範囲","中心からポインターへの局所変位場。"],
[208,"文字の方向場ドローイング","相互作用","ポインターを中心に放射方向の線へ置換する。","線長","作用範囲","位置に応じた方向ベクトルを描く。"],
[209,"文字の追従グリッド","相互作用","ポインターの周囲で文字標本の格子が変形する。","追従量","格子間隔","ポインターへ近い点だけを変位させる。"],
[238,"文字の触覚彫刻","相互作用","ポインターを動かして文字の表面に局所的な凹みを作る。","彫刻深さ","作用半径","ポインター周辺の距離場を変位させる。"],
[239,"文字のクリック着色","相互作用","クリックした位置から色が連続領域へ広がる。","伝播速度","色の範囲","近傍位置からの距離と時間に応じて局所着色。"],
[262,"文字の視点切替","相互作用","ポインターの位置に応じて見る方向を切り替える。","切替段階","回転幅","位置を段階化しグリフの向きを変更。"],
[263,"文字のフォーカス遷移","相互作用","マウスに最も近い文字を選び形状を拡大する。","拡大量","周辺の抑制","最近接文字を選択して強調する。"],
[264,"文字の探索地図","相互作用","移動履歴を文字の位置と結び付けて可視化する。","履歴の長さ","軌跡の濃さ","ポインターの移動点を直近履歴として描画。"],
[359,"文字のクリック時間波","相互作用","クリック位置から時間の流れが波紋として広がる。","波の速度","局所時間差","クリック起点の距離で変形位相を制御。"],
[419,"文字の刺激応答群","相互作用","ポインターへの近さで文字粒子の向きと発光が変わる。","反応半径","応答強度","距離と方向に基づいて局所的に応答。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 27:{let amp=.5+.5*Math.sin(t*(2+b*12));if(mic&&audioData){mic.getByteFrequencyData(audioData);let i=Math.floor(b*(audioData.length*.55-1)),sum=0,count=0;for(let j=Math.max(0,i-4);j<Math.min(audioData.length,i+5);j++){sum+=audioData[j];count++}amp=sum/Math.max(1,count)/255}for(let i=0;i<glyphs.length;i++){let g=glyphs[i],z=amp*a;glyph(g.ch,g.x,CY+Math.sin(t*4+i)*z*H*.25,1+z*.8,Math.sin(i+t)*z*.2)}}break;

case 29:{let disorder=a*(1-b*.75);for(let i=0;i<glyphs.length;i++){let g=glyphs[i],x=g.x+(rand(i)-.5)*W*disorder*.65,y=CY+(rand(i+7)-.5)*H*disorder;glyph(g.ch,x,y,1+(rand(i+2)-.5)*disorder,(rand(i+5)-.5)*disorder*3,1-disorder*.45)}ctx.globalAlpha=disorder*.55;for(let i=0;i<Math.floor(disorder*180);i++)dot(rand(i+101)*W,rand(i+300)*H,1+rand(i+240)*3)}break;

case 55:case 56:{let m=pointer||{x:CX+Math.sin(t*.8)*W*.24,y:CY+Math.cos(t*.6)*H*.18},radius=22+b*Math.min(W,H)*.45;ctx.globalAlpha=.2;ctx.beginPath();ctx.arc(m.x,m.y,radius,0,TAU);ctx.stroke();ctx.globalAlpha=1;for(let p of pts){let dx=p.x-m.x,dy=p.y-m.y,d=Math.max(.1,Math.hypot(dx,dy)),f=clamp(1-d/radius)*a*(mode===55?radius*.65:-d*.8);dot(p.x+dx/d*f,p.y+dy/d*f,step*.55)}}break;

case 86:{let m=pointer||{x:CX+Math.sin(t*.5)*W*.22,y:CY};for(let p of pts){let boundary=m.x+Math.sin(p.y*.11)*b*22,dir=p.x>boundary?1:-1;dot(p.x+dir*a*W*.12,p.y+dir*b*8,step*.65)}}break;

case 87:{let m=ripple||{x:CX,y:CY,start:0},radius=((t-m.start)*(.2+b*1.8)*120)%Math.max(W,H);for(let p of pts){let dx=p.x-m.x,dy=p.y-m.y,d=Math.max(1,Math.hypot(dx,dy)),f=Math.sin((d-radius)*.15)*Math.exp(-Math.abs(d-radius)/36)*a*22;dot(p.x+dx/d*f,p.y+dy/d*f,step*.68)}}break;

case 118:{let m=pointer||{x:CX+Math.sin(t*.65)*W*.35,y:CY},r=10+a*W*.4;for(let g of glyphs){let u=Math.exp(-Math.abs(g.x-m.x)/r);glyph(g.ch,g.x,CY,1+u*.17,0,.1+b*.45+u*.45)}}break;

case 119:{let m=ripple||{x:CX,y:CY,start:0},d0=((t-m.start)*(30+a*190))%Math.max(W,H),r=8+b*80;for(let p of pts){let d=Math.hypot(p.x-m.x,p.y-m.y),f=Math.exp(-Math.pow((d-d0)/r,2));ctx.globalAlpha=.17+f*.83;dot(p.x,p.y,step*(.48+f*.65))}}break;


case 179:{let m=pointer||{x:CX+Math.sin(t*.6)*W*.28,y:CY+Math.cos(t*.5)*H*.17},r=20+b*Math.min(W,H)*.65;for(let p of pts){let d=Math.hypot(p.x-CX,p.y-CY),f=Math.exp(-d*d/(r*r))*a;dot(p.x+(m.x-CX)*f,p.y+(m.y-CY)*f,step*.68)}ctx.globalAlpha=.35;line(CX,CY,m.x,m.y);dot(m.x,m.y,3)}break;


case 208:{let m=pointer||{x:CX+Math.sin(t*.7)*W*.25,y:CY},r=20+b*Math.min(W,H)*.5;for(let i=0;i<pts.length;i+=2){let p=pts[i],dx=p.x-m.x,dy=p.y-m.y,d=Math.max(1,Math.hypot(dx,dy)),l=(2+a*18)*Math.exp(-d*d/(r*r));ctx.globalAlpha=.35+.65*clamp(l/10);line(p.x,p.y,p.x+dx/d*l,p.y+dy/d*l)}}break;

case 209:{let m=pointer||{x:CX+Math.sin(t*.65)*W*.27,y:CY+Math.cos(t*.4)*H*.14},gap=step*(1+Math.floor(b*4));for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;let dx=m.x-x,dy=m.y-y,d=Math.hypot(dx,dy),f=a*.45*Math.exp(-d*d/(Math.min(W,H)*.3)**2);dot(x+dx*f,y+dy*f,gap*.30)}}break;


case 238:{let m=pointer||{x:CX+Math.sin(t*.55)*W*.25,y:CY},r=20+b*Math.min(W,H)*.4;for(let p of pts){let d=Math.hypot(p.x-m.x,p.y-m.y),f=Math.exp(-d*d/(r*r))*a;ctx.globalAlpha=.12+.88*(1-f);dot(p.x,p.y+f*fs*.4,step*.66)}}break;

case 239:{let m=ripple||{x:CX,y:CY,start:0},r=((t-m.start)*(40+a*210))%Math.max(W,H),w=10+b*100;for(let p of pts){let d=Math.hypot(p.x-m.x,p.y-m.y),u=clamp((r-d)/w);ctx.fillStyle=u>.02?'hsl('+Math.round(180+u*120)+',78%,65%)':ink();ctx.globalAlpha=.55+.45*u;dot(p.x,p.y,step*.69)}}break;


case 262:{let m=pointer||{x:CX+Math.sin(t*.5)*W*.3,y:CY},n=2+Math.floor(a*10),s=Math.floor(clamp(m.x/W)*n)/(n-1),angle=(s-.5)*b*Math.PI;ctx.save();ctx.translate(CX,CY);ctx.scale(Math.max(.18,Math.abs(Math.cos(angle))),1);glyph(word(),0,0,1,angle*.25);ctx.restore()}break;

case 263:{let m=pointer||{x:CX+Math.sin(t*.67)*W*.35,y:CY},best=-1,d=Infinity;for(let i=0;i<glyphs.length;i++){let z=Math.abs(glyphs[i].x-m.x);if(z<d){best=i;d=z}}for(let i=0;i<glyphs.length;i++){let g=glyphs[i];glyph(g.ch,g.x,CY,i===best?1+a*.75:1,0,i===best?1:1-b*.7)}}break;

case 264:{let trail=pointerTrail.slice(-Math.floor(8+a*190));if(trail.length<2){trail=Array.from({length:30},(_,i)=>({x:CX+Math.sin(t-i*.06)*W*.32,y:CY+Math.cos(t-i*.06)*H*.13}))}for(let g of glyphs){let d=Math.min(...trail.map(p=>Math.hypot(p.x-g.x,p.y-CY)));glyph(g.ch,g.x,CY,1,0,.25+.75*clamp(1-d/(fs*1.3)))}for(let i=1;i<trail.length;i++){let p=trail[i-1],q=trail[i];ctx.globalAlpha=(i/trail.length)*b*.75;line(p.x,p.y,q.x,q.y)}}break;

case 359:{let m=ripple||{x:CX,y:CY,start:0},age=t-m.start,r=age*(25+a*140);for(let p of pts){let d=Math.hypot(p.x-m.x,p.y-m.y),u=Math.exp(-Math.pow((d-r)/55,2)),q=t-u*b*3;dot(p.x+Math.sin(q*2)*u*b*step*5,p.y+Math.cos(q*2)*u*b*step*5,step*.68)}}break;


case 419:{let m=pointer||{x:CX+Math.sin(t*.55)*W*.23,y:CY},r=20+a*Math.min(W,H)*.46;for(let i=0;i<pts.length;i+=2){let p=pts[i],dx=m.x-p.x,dy=m.y-p.y,d=Math.max(1,Math.hypot(dx,dy)),v=clamp(1-d/r),l=2+v*b*16;ctx.globalAlpha=.22+v*.75;line(p.x,p.y,p.x+dx/d*l,p.y+dy/d*l);dot(p.x,p.y,step*.55)}}break;


 }
});
