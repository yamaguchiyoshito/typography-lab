// 地質・地殻 — register stable zero-based IDs.
registerTechniques([
[630,"文字の斜交層理","地質・地殻","堆積面を横切る斜めの層で字形を構成する。","層の厚さ","傾斜角","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[631,"文字の級化層理","地質・地殻","一つの層の上下で粒径が変化する。","粒径勾配","層の高さ","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[632,"文字の背斜","地質・地殻","地層が上向きに曲がる形に字形を変形する。","隆起量","褶曲幅","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[633,"文字の向斜","地質・地殻","地層が下向きに曲がる形に字形を変形する。","沈降量","褶曲幅","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[634,"文字の正断層","地質・地殻","斜めの断層面の片側を落下させる。","落差","断層の傾斜","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[635,"文字の逆断層","地質・地殻","斜めの断層面に沿い片側を持ち上げる。","隆起量","断層の傾斜","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[637,"文字の衝上断層","地質・地殻","低角の断層で文字層が重なり合う。","移動距離","断層の傾斜","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[636,"文字の横ずれ断層","地質・地殻","境界の両側を水平にずらす。","横ずれ量","境界位置","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[638,"文字の不整合面","地質・地殻","異なる傾斜を持つ新旧地層が接する。","侵食深さ","上層の角度","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[639,"文字の地塁と地溝","地質・地殻","複数の断層で文字を帯状の隆起・陥没部へ分ける。","落差","断層間隔","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[640,"文字の岩塩ドーム","地質・地殻","下方の層が押し上がって字形を曲げる。","上昇量","ドーム幅","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[641,"文字の岩脈","地質・地殻","地層を横断するマグマの板状貫入を模す。","貫入幅","傾斜角","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[642,"文字の岩床","地質・地殻","地層に沿う板状の貫入を色で表す。","貫入厚","貫入位置","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[643,"文字のラコリス風","地質・地殻","レンズ状の貫入で上の地層が持ち上がる。","隆起量","貫入幅","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[644,"文字のバソリス風","地質・地殻","地下の大規模な不規則岩体を文字面に描く。","岩体の大きさ","境界の複雑さ","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[645,"文字の柱状節理","地質・地殻","冷却収縮で生じる柱状の割れ目を模した文字。","柱の幅","節理の傾き","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[646,"文字のスレート劈開","地質・地殻","地層とは異なる方向に発達した面を文字に刻む。","劈開間隔","劈開角","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[647,"文字のカルスト溶食","地質・地殻","石灰岩の局所溶食を模して字形から空洞を作る。","溶食密度","空洞の大きさ","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[648,"文字の鍾乳石・石筍","地質・地殻","上下から成長する鉱物の形で文字を描く。","成長量","形成密度","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[649,"文字のタービダイト","地質・地殻","濁流による反復的な堆積層を粒子で示す。","堆積層数","層の厚さ比","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[650,"文字の漣痕断面","地質・地殻","堆積物表面の波形を文字に刻む。","波形周期","波形の高さ","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[651,"文字の乾裂","地質・地殻","乾燥収縮による多角形の割れ目を文字に作る。","割れ目間隔","割れ目の幅","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[652,"文字のコンクリーション","地質・地殻","鉱物が局所的に凝集した団塊を文字に配置する。","団塊サイズ","形成密度","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[653,"文字の生痕化石","地質・地殻","堆積物中に残された生物の移動痕を模す。","痕跡の長さ","痕跡密度","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[654,"文字の地震反射断面","地質・地殻","地下の反射面を波形の反復として可視化する。","層間隔","反射強度","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[655,"文字の地震波走時","地質・地殻","異なる速度の層を通る波の到達時間を図示する。","速度比","震源位置","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[656,"文字の地震波トモグラフィ風","地質・地殻","地下の速度異常を模した断面色分布。","異常域サイズ","速度コントラスト","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[657,"文字の沈み込み帯","地質・地殻","一方のプレートが他方の下へ入り込む断面を描く。","沈み込み角","深さ","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[658,"文字の海嶺拡大","地質・地殻","中央から新しい地殻が左右に生成される。","拡大速度","海嶺の高さ","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"],
[659,"文字のトランスフォーム断層","地質・地殻","ずれた二つの境界を結ぶ横ずれ運動を描く。","移動速度","境界の段差","地質構造を字形と断面模様に応用した概念的な可視化。実測・地質解析ではない。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 630:{let h=step*(2+a*7),slope=(b-.5)*1.8;for(let p of pts){let bed=Math.floor((p.y-CY)/h),u=(p.y+slope*(p.x% (h*5)))/h;ctx.globalAlpha=.23+.75*(.5+.5*Math.cos(u*TAU));if(bed%2===0)ctx.globalAlpha*=.8;dot(p.x,p.y,step*.72)}}break;

case 631:{let h=step*(3+a*8);for(let p of pts){let u=((p.y/h)%1+1)%1,r=step*(.22+(1-u)*(.2+b*.75));ctx.globalAlpha=.5+.45*(1-u);dot(p.x,p.y,r)}}break;

case 632:case 633:{let sign=mode===632?-1:1,width=W*(.12+b*.33),amp=a*H*.33;function fold(x){return sign*amp*Math.exp(-(((x-CX)/width)**2))}for(let p of pts)dot(p.x,p.y+fold(p.x),step*.64);for(let j=-2;j<=2;j++){ctx.globalAlpha=.18;ctx.beginPath();for(let x=W*.06;x<W*.94;x+=4){let y=CY+j*fs*.28+fold(x);x===W*.06?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}}break;

case 634:case 635:case 637:{let slope=mode===637?.23+b*.62:.45+b*1.8,sign=mode===634?1:-1,d=a*H*.29;for(let p of pts){let side=(p.y-CY)>slope*(p.x-CX);dot(p.x+(side?sign*d/slope*.36:0),p.y+(side?sign*d:0),step*.67)}ctx.globalAlpha=.6;line(CX-H*.42/slope,CY-H*.42,CX+H*.42/slope,CY+H*.42)}break;

case 636:{let boundary=CY+(b-.5)*fs*.9;for(let p of pts)dot(p.x+(p.y>boundary?a:-a)*W*.14,p.y,step*.66);ctx.globalAlpha=.55;line(W*.08,boundary,W*.92,boundary)}break;

case 638:{let wave=x=>CY+Math.sin(x*.027)*fs*.12-a*fs*.35;for(let p of pts){let y=wave(p.x),u=p.y>y?(p.y+(p.x-CX)*.25)/step:(p.y+(p.x-CX)*(b-.5)*.66)/step;ctx.globalAlpha=.24+.75*(.5+.5*Math.cos(u*.8));dot(p.x,p.y,step*.72)}ctx.globalAlpha=.8;ctx.beginPath();for(let x=W*.08;x<=W*.92;x+=3){let y=wave(x);x===W*.08?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}break;

case 639:{let w=W*(.055+b*.23),d=a*H*.26;for(let p of pts){let u=Math.abs(p.x-CX),off=u<w?d:u<w*2?-d*.45:0;dot(p.x,p.y+off,step*.68)}ctx.globalAlpha=.38;for(let x of [CX-w,CX+w,CX-w*2,CX+w*2])line(x,H*.12,x,H*.88)}break;

case 640:{let w=W*(.07+b*.17),h=a*H*.35;for(let p of pts){let d=Math.exp(-(((p.x-CX)/w)**2)),q=clamp((p.y-CY+fs*.6)/(fs*1.2));dot(p.x,p.y-d*h*(.3+.7*q),step*.65)}ctx.globalAlpha=.38;ctx.beginPath();ctx.moveTo(CX-w,CY+H*.28);ctx.bezierCurveTo(CX-w*.7,CY+H*.18-h,CX+w*.7,CY+H*.18-h,CX+w,CY+H*.28);ctx.stroke()}break;

case 641:case 642:{let slope=mode===641?(b-.5)*2.6:0,center=mode===641?0:(b-.5)*fs*.95,width=step*(1+a*9);for(let p of pts){let d=mode===641?p.x-CX-slope*(p.y-CY):p.y-CY-center;ctx.fillStyle=Math.abs(d)<width?'#dfaa66':ink();ctx.globalAlpha=Math.abs(d)<width?.94:.48;dot(p.x,p.y,step*.72)}ctx.strokeStyle='#dfaa66';ctx.globalAlpha=.4;if(mode===641)line(CX-slope*H*.35,H*.15,CX+slope*H*.35,H*.85);else line(W*.09,CY+center,W*.91,CY+center)}break;

case 643:{let w=W*(.09+b*.28),h=H*.26*a;for(let p of pts){let q=Math.max(0,1-((p.x-CX)/w)**2);if(p.y<CY)dot(p.x,p.y-h*q,step*.68);else{ctx.fillStyle=p.y-CY<h*q*.32?'#dfaa66':ink();dot(p.x,p.y,step*.68)}}}break;

case 644:{let r=W*(.08+a*.27);for(let p of pts){let dx=(p.x-CX)/r,dy=(p.y-CY-fs*.2)/(r*.65),u=Math.atan2(dy,dx),d=Math.hypot(dx,dy),inside=d<1+b*.24*Math.sin(u*7);ctx.fillStyle=inside?'#c28d77':ink();ctx.globalAlpha=inside?.95:.43;dot(p.x,p.y,step*.75)}}break;

case 645:{let gap=step*(2+a*7),slope=(b-.5)*1.25;for(let p of pts){let u=(p.x+slope*(p.y-CY))/gap,phase=(u%1+1)%1;ctx.globalAlpha=phase<.11?.15:.9;dot(p.x,p.y,step*.73)}}break;

case 646:{let gap=step*(1.4+a*6),angle=b*Math.PI;for(let p of pts){let u=(p.x*Math.cos(angle)+p.y*Math.sin(angle))/gap,v=p.y/(step*3.5);ctx.globalAlpha=.12+.8*(.5+.5*Math.cos(u*TAU))*(.68+.32*Math.cos(v));dot(p.x,p.y,step*.7)}}break;

case 647:{let cell=step*(5+b*9);for(let p of pts){let x=Math.floor(p.x/cell),y=Math.floor(p.y/cell),id=x*931+y*157,r=cell*(.16+b*.24),dx=p.x-(x+.25+rand(id)*.5)*cell,dy=p.y-(y+.25+rand(id+5)*.5)*cell;if(rand(id+9)>a||Math.hypot(dx,dy)>r)dot(p.x,p.y,step*.65)}}break;

case 648:{let n=5+Math.floor(b*28);whole(CX,CY,1,0,.25);for(let i=0;i<n;i++){let x=W*(.1+rand(i+4)*.8),len=H*(.035+a*.3)*(.4+rand(i+21)*.6),w=step*(.7+rand(i+9)*1.6);for(let sign of [-1,1]){let y=CY+sign*H*.29;ctx.globalAlpha=.75;ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x+w,y);ctx.lineTo(x,y-sign*len);ctx.closePath();ctx.fill()}}}break;

case 649:{let n=3+Math.floor(a*12),h=H*.66/n;for(let p of pts){let u=((p.y-H*.17)/h%1+1)%1,ratio=.2+b*.65,grain=u<ratio?1-u:.22;ctx.globalAlpha=.28+.68*(1-u);dot(p.x,p.y,step*(.25+grain*.55))}}break;

case 650:{let wave=step*(5+a*13),amp=step*(1+b*5);for(let p of pts){let y=p.y+Math.sin(p.x/wave*TAU)*amp;dot(p.x,y,step*.69)}}break;

case 651:{let cell=step*(5+a*12);for(let p of pts){let ix=Math.floor(p.x/cell),iy=Math.floor(p.y/cell),best=1e20,next=1e20;for(let j=iy-1;j<=iy+1;j++)for(let i=ix-1;i<=ix+1;i++){let id=i*937+j*179,x=(i+.25+rand(id)*.5)*cell,y=(j+.25+rand(id+7)*.5)*cell,d=Math.hypot(p.x-x,p.y-y);if(d<best){next=best;best=d}else if(d<next)next=d}if(next-best>step*(.35+b*2.1))dot(p.x,p.y,step*.67)}}break;

case 652:{whole(CX,CY,1,0,.22);for(let i=0;i<5+Math.floor(b*60);i++){let p=pts[Math.floor(rand(i+39)*pts.length)];if(!p)continue;let r=step*(1+a*5)*(.4+rand(i+2)*.6);ctx.globalAlpha=.45;dot(p.x,p.y,r);astroCircle(p.x,p.y,r*.77,.72)}}break;

case 653:{whole(CX,CY,1,0,.2);for(let i=0;i<4+Math.floor(b*20);i++){let p=pts[Math.floor(rand(i+32)*pts.length)];if(!p)continue;ctx.globalAlpha=.65;ctx.beginPath();for(let j=0;j<24;j++){let u=j/23,x=p.x+u*W*(.02+a*.15),y=p.y+Math.sin(u*5+i)*fs*.22;j?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}break;

case 654:{let gap=step*(3+a*8);for(let j=-5;j<=5;j++){let y=CY+j*gap;ctx.globalAlpha=.18+b*.64;ctx.beginPath();for(let x=W*.08;x<W*.92;x+=3){let u=(x-CX)/W,delta=Math.sin(u*TAU*3+j*.2)*gap*.33+Math.sin(u*TAU*7)*gap*.15;let v=rectCount(Math.min(gw-1,Math.max(0,Math.floor(x/step))),0,1,gh)/Math.max(1,gh);let Y=y+delta+v*gap*.75;x===W*.08?ctx.moveTo(x,Y):ctx.lineTo(x,Y)}ctx.stroke()}whole(CX,CY,.78,0,.19+b*.3)}break;

case 655:{let sx=W*(.17+b*.66),sy=CY-H*.31,ratio=.6+a*1.6;dot(sx,sy,5);ctx.globalAlpha=.35;line(W*.07,CY,W*.93,CY);for(let i=0;i<glyphs.length;i++){let x=glyphs[i].x,y=CY+H*.31,mid=sx+(x-sx)/(1+ratio);ctx.globalAlpha=.65;line(sx,sy,mid,CY);line(mid,CY,x,y);glyph(glyphs[i].ch,x,y,.35);glyph((Math.hypot(mid-sx,CY-sy)+Math.hypot(x-mid,y-CY)/ratio).toFixed(0),x,y+fs*.3,.18)}}break;

case 656:{let r=W*(.1+a*.3);for(let p of pts){let d=((p.x-CX)/r)**2+((p.y-CY)/(r*.6))**2,q=Math.exp(-d);ctx.fillStyle=astroHue(clamp(.5+(q-.5)*b*2));ctx.globalAlpha=.85;dot(p.x,p.y,step*.75)}}break;

case 657:{let angle=.15+a*.62,deep=H*(.12+b*.34);ctx.globalAlpha=.48;line(W*.07,CY-H*.08,CX,CY);line(CX,CY,W*.93,CY+deep);line(CX,CY,W*.79,CY+Math.tan(angle)*H*.62);for(let i=0;i<glyphs.length;i++){let g=glyphs[i],u=(g.x-CX)/W;glyph(g.ch,g.x,CY+(u>0?u*deep*1.6:0),.75,u>0?angle*.6:0)}}break;

case 658:{let height=H*(.05+b*.24),n=glyphs.length,u=t*(.05+a*.4);for(let i=0;i<n;i++){let v=((i/n+u)%1),x=CX+Math.sign(i%2-.5)*v*W*.42,y=CY-height*Math.exp(-v*7);glyph(glyphs[i].ch,x,y,.54,0,1-v*.6)}ctx.globalAlpha=.5;ctx.beginPath();for(let j=0;j<=100;j++){let x=W*.08+j/100*W*.84,y=CY-height*Math.exp(-Math.abs(x-CX)/W*15);j?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}break;

case 659:{let shift=H*(.05+b*.26),dx=Math.sin(t*(.5+a*3))*W*.13;for(let p of pts){let boundary=CY+(p.x<CX?-shift:shift);dot(p.x+(p.y<boundary?dx:-dx),p.y,step*.65)}ctx.globalAlpha=.7;line(W*.08,CY-shift,CX,CY-shift);line(CX,CY-shift,CX,CY+shift);line(CX,CY+shift,W*.92,CY+shift)}break;


 }
});

// 1541 and 1544 redraw 635 and 633 with whole letters in place of dots.
registerTechniques([[1540,'ずれた断層','地質・地殻','斜めの断層に沿って、題字の片側が滑り落ちる。','落差','断層の傾き','題字を平行な断層で分け、断層の向きにだけ滑らせる。地質解析ではない。']],function(a,b,CX,CY){
 const dip=.75+.6*b,ux=Math.cos(dip),uy=Math.sin(dip),far=Math.hypot(W,H),slide=fs*(.08+.5*a)*(.86+.14*Math.sin(t*.6));
 const span=Math.min(W*.9,glyphs.length*fs*.9),faults=(glyphs.length>6?[-.26,.03,.3]:[.04]).map(v=>CX+v*span),share=faults.length>1?[.5,1,.4]:[1];
 const total=share.reduce((n,v)=>n+v,0);let moved=-slide*total/2;
 // Every block slides along the fault only, so no gap opens between them.
 const edge=x=>[[x-ux*far,CY-uy*far],[x+ux*far,CY+uy*far]];
 for(let i=0;i<=faults.length;i++){
  const l=i?edge(faults[i-1]):[[-far*2,-far],[-far*2,far*2]],r=i<faults.length?edge(faults[i]):[[far*3,-far],[far*3,far*2]];
  ctx.save();ctx.beginPath();ctx.moveTo(...l[0]);ctx.lineTo(...r[0]);ctx.lineTo(...r[1]);ctx.lineTo(...l[1]);ctx.closePath();ctx.clip();
  whole(CX+ux*moved,CY+uy*moved);ctx.restore();moved+=slide*(share[i]||0);
 }
 ctx.save();ctx.globalAlpha=.55;ctx.lineWidth=Math.max(.7,fs*.008);
 faults.forEach((x,i)=>{const k=fs*(.62+.25*share[i])/uy;line(x-ux*k,CY-uy*k,x+ux*k,CY+uy*k)});ctx.restore();
});
registerTechniques([[1543,'持ち上がる地層','地質・地殻','地層のたわみに合わせて、題字が一続きに持ち上がる。','隆起量','たわみの幅','題字の輪郭と上下の地層線を、同じ曲線で持ち上げる。地質解析ではない。']],function(a,b,CX,CY){
 const wide=W*(.12+.2*b),up=Math.min(H*.3,fs*(.25+1.1*a))*(.88+.12*Math.sin(t*.5)),crest=CX+W*.05*Math.sin(t*.23),fold=x=>-up*Math.exp(-(((x-crest)/wide)**2))+up*.42;
 ctx.fillStyle=ink();bentWord((x,y)=>[CX+x,CY+y+fold(CX+x)]);
 ctx.save();ctx.lineWidth=Math.max(.7,fs*.009);
 for(const side of [-1,1])for(let j=0;j<4;j++){
  ctx.globalAlpha=.6-.13*j;ctx.beginPath();
  for(let x=W*.05;x<=W*.95;x+=3){const y=CY+side*fs*(.66+.13*j*(1+.25*j))+fold(x)*(1-.06*j);x===W*.05?ctx.moveTo(x,y):ctx.lineTo(x,y)}
  ctx.stroke();
 }
 ctx.restore();
});
