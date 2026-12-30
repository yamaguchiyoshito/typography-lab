// 物理 — register stable zero-based IDs.
registerTechniques([
[6,"文字の落下","物理","重力によって文字が落下・跳ね返る。","重力","反発係数","床との反射を持つ粒子運動。"],
[7,"文字の堆積","物理","落下を繰り返した文字が層をつくる。","摩擦","供給量","積層位置を使った近似堆積。"],
[8,"文字の崩壊","物理","文字が破片となり外側へ飛散する。","衝撃力","破片密度","文字マスクの断片を弾道で移動。"],
[9,"文字の自己組織化","物理","散在する粒子が文字へ収束する。","引力","斥力","目標点へのバネ的収束を近似。"],
[10,"文字間の引力場","物理","文字が互いに引き寄せられる。","場の強度","作用距離","近接文字を中心方向へ変位させる。"],
[11,"文字の群れ行動","物理","文字の粒子が群れとして流動する。","整列","分離","共通速度場と位相差による群れの近似。"],
[115,"文字の磁力線","物理","文字を磁場の源として曲線を描く。","場の強度","線の本数","文字位置周辺に流線状の曲線を生成する近似。"],
[134,"文字の渦度場","物理","点群が複数の渦のまわりを流れる。","渦の強さ","渦の数","局所回転場による座標の変換。"],
[135,"文字のブラウン運動","物理","微細な粒子が不規則な運動をする。","揺らぎ量","変動速度","連続補間した疑似乱数による軌跡。物理的な厳密解ではない。"],
[136,"文字のビリヤード","物理","文字が領域内で反射を繰り返す。","移動速度","反射角の差","矩形壁で座標を折り返す反射運動。"],
[139,"弾性格子変形","物理","文字を布のような弾性格子で変形させる。","変形量","格子の細かさ","滑らかな格子変位場による視覚的な近似。"],
[171,"文字の波紋レイヤー","物理","文字を中心とする等距離の波面を重ねる。","波面数","波面間隔","文字の輪郭からの距離を周期的な帯に変換。"],
[172,"文字のスプリング網","物理","文字の近接点を伸縮するばね状の線で結ぶ。","伸縮量","ばねの密度","近接する標本点間の振動曲線。"],
[173,"文字の粒子渦巻き収束","物理","粒子が旋回しながら文字の位置に近づく。","旋回数","収束速度","点ごとに初期角と収束軌道を計算。"],
[235,"文字の熱膨張","物理","位置ごとの熱量に応じて文字が変形する。","膨張率","熱源幅","温度場の局所変位による近似。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 6:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],r=Math.max(0,t-i*.11),floor=H-fs*.7,start=CY-fs*.8,grav=100+750*a,impact=Math.sqrt(2*(floor-start)/grav),y,vel=Math.sqrt(2*grav*(floor-start))*b,remaining=r-impact;if(r<impact)y=start+.5*grav*r*r;else{y=floor;for(let bounce=0;bounce<12&&vel>1;bounce++){let duration=2*vel/grav;if(remaining<duration){y=floor-vel*remaining+.5*grav*remaining*remaining;break}remaining-=duration;vel*=b*.88}}glyph(g.ch,g.x,y,1,Math.sin(r*3+i)*.14*(y<floor?1:0))}break;

case 7:{let n=8+Math.floor(b*60),k=Math.min(n,Math.floor(t*(2+b*15))+1);for(let i=0;i<k;i++){let g=glyphs[i%glyphs.length];if(!g)continue;let cols=Math.max(3,Math.floor(W/(fs*.72))),row=Math.floor(i/cols),col=i%cols,X=(col+.5)*W/cols+(rand(i)-.5)*fs*(1-a),Y=H-fs*.38-row*fs*.5,age=t-i/(2+b*15);glyph(g.ch,X,Math.min(Y,H*.16+age*age*400),.72,(rand(i+2)-.5)*(1-a)*1.6,.8)}}break;

case 8:{let u=(t%4)/4;for(let i=0;i<pts.length;i++){if(rand(i+4)>mix(.12,1,b))continue;let p=pts[i],vx=(p.x-CX)*.8+(rand(i)-.5)*220,vy=(p.y-CY)*.8+(rand(i+3)-.5)*280;ctx.globalAlpha=1-u*.5;let s=1+step*b;ctx.fillRect(p.x+vx*u*a*4,p.y+vy*u*a*3+u*u*H*.3,s,s)}}break;

case 9:{let u=1-Math.exp(-((t%9)*(.15+a*1.6)));for(let i=0;i<pts.length;i++){let p=pts[i],x=mix(rand(i)*W,p.x,u)+(rand(i+6)-.5)*b*step*3,y=mix(rand(i+11)*H,p.y,u)+(rand(i+7)-.5)*b*step*3;dot(x,y,step*.55)}}break;

case 10:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],x=mix(g.x,CX,a*(.3+.7*Math.sin(t*.65)**2)),y=CY+Math.sin(t+i)*b*H*.21;glyph(g.ch,x,y,1-a*.22,Math.sin(t+i)*b*.3,.85);for(let j=i+1;j<glyphs.length;j++){let h=glyphs[j],d=Math.abs(h.x-g.x);if(d<W*(.05+.45*b)){ctx.globalAlpha=.13;line(x,y,mix(h.x,CX,a*(.3+.7*Math.sin(t*.65)**2)),CY+Math.sin(t+j)*b*H*.21);ctx.globalAlpha=1}}}break;

case 11:for(let i=0;i<pts.length;i++){let p=pts[i],q=t*(.4+a*2)+p.x*.012+b*rand(i)*TAU,x=p.x+Math.sin(q)*W*.12*b,y=p.y+Math.cos(q+p.y*.014)*H*.22*b;dot(x,y,step*.65)}break;

case 115:{whole(CX,CY,1,0,.22);let n=8+Math.floor(b*38);for(let i=0;i<n;i++){let g=glyphs[i%glyphs.length];if(!g)continue;let q=rand(i+2)*TAU,r=fs*(.2+rand(i)*1.2);ctx.globalAlpha=.2+.35*rand(i+6);ctx.beginPath();ctx.moveTo(g.x,CY);ctx.bezierCurveTo(g.x+Math.cos(q)*r,CY+Math.sin(q)*r,g.x+Math.cos(q+1.4)*r*2*a,CY+Math.sin(q+1.4)*r*2*a,g.x+Math.cos(q+2)*r*1.2,CY+Math.sin(q+2)*r*1.2);ctx.stroke()}}break;

case 134:{let n=1+Math.floor(b*7);for(let p of pts){let i=Math.floor(p.x/W*n),center=(i+.5)*W/n,dx=p.x-center,dy=p.y-CY,r=Math.hypot(dx,dy),q=Math.atan2(dy,dx)+a*(1-r/(W/n))*Math.sin(t*.8+i)*2.4;dot(center+Math.cos(q)*r,CY+Math.sin(q)*r,step*.67)}}break;

case 135:{let f=t*(.5+b*6),k=Math.floor(f),u=f-k;u=u*u*(3-2*u);for(let i=0;i<pts.length;i++){let p=pts[i],x=mix(rand(i+k*1301),rand(i+(k+1)*1301),u)-.5,y=mix(rand(i+k*791+400),rand(i+(k+1)*791+400),u)-.5;dot(p.x+x*a*45,p.y+y*a*45,step*.62)}}break;

case 136:for(let i=0;i<glyphs.length;i++){let g=glyphs[i],vx=(.1+rand(i)*.9)*(30+a*150),vy=(.2+rand(i+71)*b)*(30+a*150),r=fs*.35,x=r+reflectCoord(g.x-r+t*vx,Math.max(1,W-2*r)),y=r+reflectCoord(CY-r+t*vy,Math.max(1,H-2*r));glyph(g.ch,x,y,.62)}break;

case 139:for(let p of pts){let k=.008+b*.06,dx=Math.sin(p.y*k+t)*Math.sin(p.x*k*.45)*a*W*.055,dy=Math.cos(p.x*k+t*.8)*Math.cos(p.y*k*.45)*a*H*.085;dot(p.x+dx,p.y+dy,step*.66)}break;

case 171:{let d=exteriorInfo(),gap=2+b*8,max=(2+a*12)*gap;for(let j=0;j<grid.length;j++){if(grid[j]){ctx.globalAlpha=.45;dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.55)}else if(d[j]<max&&(d[j]+t*3)%gap<.95){ctx.globalAlpha=.35*(1-d[j]/max);dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.59)}}}break;

case 172:{let n=Math.min(pts.length,30+Math.floor(b*180));for(let i=0;i<n-1;i++){let p=pts[Math.floor(i*pts.length/n)],q=pts[Math.floor((i+1)*pts.length/n)],dx=q.x-p.x,dy=q.y-p.y,d=Math.max(1,Math.hypot(dx,dy));if(d>fs*.9)continue;ctx.globalAlpha=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);for(let j=1;j<=12;j++){let u=j/12,v=Math.sin(u*Math.PI*6)*Math.sin(t*2+i)*a*5;ctx.lineTo(p.x+dx*u-dy/d*v,p.y+dy*u+dx/d*v)}ctx.stroke();dot(p.x,p.y,1)}}break;

case 173:{let age=(t*(.1+b*.8))%5,u=1-Math.exp(-age*1.3);for(let i=0;i<pts.length;i++){let p=pts[i],r=(1-u)*Math.min(W,H)*(.1+rand(i)*.29),q=rand(i+4)*TAU+u*a*TAU*4;dot(p.x+Math.cos(q)*r,p.y+Math.sin(q)*r,step*.62)}}break;

case 235:{let m=pointer||{x:CX+Math.sin(t*.5)*W*.2,y:CY},r=25+b*W*.35;for(let p of pts){let dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy),f=1+a*.9*Math.exp(-d*d/(r*r));dot(m.x+dx*f,m.y+dy*f,step*.7)}}break;

 }
});
