// Pop Art: screen-print vocabulary, sharp vector edges, controlled spot inks.
// Each palette has explicit foreground, ground, accent, paper and keyline roles.
const popPalettes=[
 ['新聞の黄と黒','#171716','#ffdb28','#e53745','#fff3d9','#171716'],
 ['コミックの赤とクリーム','#fff0d0','#c91f42','#ffcf24','#fff8e5','#211a28'],
 ['電気青と紙白','#fff1d4','#1748b8','#ffcc24','#fff8e5','#121e44'],
 ['キャンディの黒と桃','#251c2b','#f8a7d5','#178ad3','#fff4d5','#251c2b'],
 ['シアンと朱','#ad1638','#95ebf2','#ffd43a','#fff5d9','#261b2b'],
 ['チェリーと黄紙','#9a1433','#ffeba1','#185ac4','#fff7de','#251b28'],
 ['ビルボードの白と緑','#fff6da','#176d48','#f9bc24','#fff9e6','#192d29'],
 ['バイオレットとライム','#472283','#d8f33c','#ff6da5','#fff5df','#281c38'],
 ['マゼンタと青紙','#871653','#b8e7ff','#ffbe23','#fff7e9','#25223c'],
 ['広告の黒と橙','#211722','#ff9438','#2763d6','#fff4da','#211722'],
 ['ソーダの白と紫','#fff4d8','#6734a4','#73e3de','#fff9e8','#282038'],
 ['コバルトと桃紙','#153f9f','#ffc3d9','#f7cf24','#fff7e8','#22243c']
];
const popTypographyRows=[
 ['pop-packed','密着ブロック','Pop Art','字間を詰めて見出しを一つの強いインク面にする。'],
 ['pop-poster-wide','幅広の見出し','Pop Art','横に広い字面を共通ベースラインに揃える。'],
 ['pop-condensed','縦長の強調文字','Pop Art','幅を絞り高さを増し、広告の縦長見出しにする。'],
 ['pop-impact','主役の一字','Pop Art','先頭の有意味文字を大きく、残りを引き締めて階層を作る。'],
 ['pop-step','跳ねるベースライン','Pop Art','文字の基線を交互に変え、明快なリズムを作る。'],
 ['pop-punch','強弱のリズム','Pop Art','交互に字面の大小を変えて、漫画の擬音の勢いを作る。'],
 ['pop-caps','均一活字面','Pop Art','文字の視覚的な高さをそろえ、矩形の広告活字面に近づける。'],
 ['pop-punctuation','感嘆のアクセント','Pop Art','句読点や感嘆符を強調し、ない場合は末尾にアクセントを置く。']
];
const popLayoutRows=[
 ['pop-stacked','全面二段見出し','Pop Art','主題を二段の太い活字面に収め、画面を占有する。'],
 ['pop-hero','ヒーロー見出し','Pop Art','大きな先頭の文字群と小さな結びの明確な階層。'],
 ['pop-diagonal','斜めの広告見出し','Pop Art','共通の斜め軸に沿って一つの見出しを置く。'],
 ['pop-serial','四面の反復印刷','Pop Art','同じ主題を四つのセルに反復して商品記号化する。'],
 ['pop-banner','ワイドバナー','Pop Art','中央の幅広い文字帯に視線を集約する。'],
 ['pop-duo','左右の二面構成','Pop Art','文字列を左右の二群に分けて対置する。'],
 ['pop-stagger','段違いの広告面','Pop Art','左右にずれた二段の文字面を互いにかみ合わせる。'],
 ['pop-cover','表紙の三段構成','Pop Art','大・中・小の文字群を上から順に並べて強い階層を作る。']
];
const popBackgroundRows=[
 ['pop-ben-day','ベンデイ網点','均一な丸点を斜めの版で印刷。判読領域を薄く保つ。'],
 ['pop-dot-ramp','階調の網点','点の半径を一方向に変え、濃淡を印刷の面積で表す。'],
 ['pop-sunburst','放射状の色面','中央を空けた太い放射線で見出しへ視線を導く。'],
 ['pop-comic-panels','コミックの二面','異なる特色の二面を太い斜め罫で分ける。'],
 ['pop-screen-tiles','四面のスクリーン印刷','四つの色面を異なる特色で並べる。'],
 ['pop-speed-lines','集中する速度線','左右の太い速度線を中央の空白へ集約する。'],
 ['pop-zigzag','鋸歯状の色面','鋭いジグザグの境界で二つの印刷面を分ける。'],
 ['pop-registration','二版のオーバープリント','ずれた二つの色版と重なりの交差面を作る。']
];
const popEffectSpecs=[
 ['縁取り活字','太いキーラインで字形を一つの記号にする。','輪郭幅','文字サイズ'],
 ['二重縁取りラベル','濃い輪郭と紙色の外縁で切り抜き活字を形成する。','外縁幅','輪郭比'],
 ['平面押し出し','同じ字形を連続して斜めに重ね、平面的な印刷影を作る。','影の長さ','影の角度'],
 ['特色二版ずれ','シアン・朱などの特色版のずれを字形の周囲に残す。','版ずれ','版の角度'],
 ['字面ベンデイ網点','丸点を字形内部に限定して印刷の階調を作る。','網点の間隔','網点の面積'],
 ['斜線インク充填','字面だけを斜めの印刷線で埋め、輪郭によって形を保持する。','線の間隔','線の角度'],
 ['二色の断面活字','上下二つの特色を一つの字形の内部で切り替える。','色面の境界','境界の傾き'],
 ['中空キーライン','太い輪郭と別色の内側で抜き文字の印刷面を作る。','輪郭幅','内側の色量'],
 ['交互の特色活字','字ごとに二つの特色を切り替え、輪郭の色で統一する。','輪郭幅','反復の周期'],
 ['反復する印刷影','独立した太い輪郭の残像を重ね、主字面を手前に残す。','反復の間隔','反復枚数']
];
const popEffectStart=1310,popEffectIds=popEffectSpecs.map((_,i)=>popEffectStart+i+1);
const isPopEffect=modeId=>modeId>=popEffectStart&&modeId<popEffectStart+popEffectSpecs.length;
registerTechniques(popEffectSpecs.map((r,i)=>[popEffectStart+i,r[0],'Pop Art',r[1],r[2],r[3],'Pop Art専用の特色印刷。文字の原形と判読性を維持し、色役割・輪郭・反復の規則に従う。']),function(a,b){drawPopEffect(mode-popEffectStart,a,b)});

function popColors(f,g){
 const row=popPalettes.find(r=>r[1]===f&&r[2]===g);
 if(row)return {ink:f,bg:g,accent:row[3],paper:row[4],key:row[5]};
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),distance=(a,b)=>rgb(a).reduce((s,v,i)=>s+(v-rgb(b)[i])**2,0);
 const l=h=>rgb(h).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),key=l(f)<65&&l(g)<90?'#fff5dc':'#201b27';
 const accents=['#e93b48','#ffd52d','#168bd1','#f279bd','#99d93e'];const accent=accents.sort((a,b)=>Math.min(distance(b,f),distance(b,g))-Math.min(distance(a,f),distance(a,g)))[0];
 return {ink:f,bg:g,accent,paper:'#fff4db',key};
}
// Native vector glyphs in the target placement: no raster slicing of outlines.
function drawPopEffect(index,a,b){
 const colors=popColors(ink(),bg()),hasLayout=typeof currentPlacements==='function';
 const placed=hasLayout?currentPlacements():glyphs.map((g,i)=>({g,i,p:{x:g.x,y:g.y,sx:1,sy:1,angle:0}}));
 ctx.save();ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineCap='round';ctx.font=font(fs);
 const size=index===0?.88+b*.24:1,px=fs*(.035+a*.10),shift=fs*(.025+a*.14),outline=fs*(.035+a*.035);
 // Reserve a margin for the ink traps, shadows and outer keylines.
 let l=Infinity,r=-Infinity,top=Infinity,bottom=-Infinity;
 for(const {g,p} of placed){if(p.skipNeutral)continue;const m=ctx.measureText(p.renderText??g.ch),pad=index===9?(2+Math.floor(b*4))*shift*.6+outline:index===2?shift*1.5+outline:index===3?shift+outline:index===1?px*(2.6+b)*.5:index===7?px*1.2:Math.max(px,outline),hw=(Math.max(m.width,g.w)*.5+pad)*p.sx*size,hh=(fs*.55+pad)*p.sy*size,c=Math.abs(Math.cos(p.angle||0)),s=Math.abs(Math.sin(p.angle||0));l=Math.min(l,p.x-hw*c-hh*s);r=Math.max(r,p.x+hw*c+hh*s);top=Math.min(top,p.y-hw*s-hh*c);bottom=Math.max(bottom,p.y+hw*s+hh*c)}
 if(!Number.isFinite(l)){ctx.restore();return}
 const margin=Math.min(W,H)*.045,f=Math.min(1,(W-2*margin)/Math.max(1,r-l),(H-2*margin)/Math.max(1,bottom-top)),dx=Math.max(margin-l*f,Math.min(W*(1-f)/2,W-margin-r*f)),dy=Math.max(margin-top*f,Math.min(H*(1-f)/2,H-margin-bottom*f));
 ctx.translate(dx,dy);ctx.scale(f,f);
 const draw=(style,stroke=0,dx=0,dy=0,choose=null)=>{
  for(const {g,p,i} of placed){if(p.skipNeutral)continue;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle||0);ctx.scale(p.sx*size,p.sy*size);ctx.font=(p.fontWeight||$('weight').value)+' '+fs+'px '+$('font').value;const text=p.renderText??g.ch;const col=choose?choose(i):style;if(stroke){ctx.strokeStyle=col;ctx.lineWidth=stroke;ctx.strokeText(text,dx,dy)}else{ctx.fillStyle=col;ctx.fillText(text,dx,dy)}ctx.restore()}
 };
 const key=colors.key,accent=colors.accent,paper=colors.paper,main=colors.ink;
 const base=()=>{draw(key,outline*2);draw(main)};
 // Create repeatable CanvasPattern ink inside each glyph, independent of DPR.
 function inkPattern(stripes){
  const cv=document.createElement('canvas'),c=cv.getContext('2d'),cell=Math.max(4,Math.round(fs*(.045+.12*a))),n=stripes?cell*2:cell;cv.width=cv.height=n;
  c.fillStyle=main;c.fillRect(0,0,n,n);c.fillStyle=accent;
  if(stripes){c.fillRect(0,0,n,n*.36)}
  else{c.beginPath();c.arc(n/2,n/2,Math.max(.6,cell*(.14+.33*b)),0,Math.PI*2);c.fill()}
  const pattern=ctx.createPattern(cv,'repeat');if(stripes&&pattern.setTransform)pattern.setTransform(new DOMMatrix().rotate(-18-b*46));return pattern;
 }
 switch(index){
 case 0:draw(key,px*2);draw(main);break;
 case 1:draw(key,px*(2.6+b));draw(paper,px*(2.1+b*.35));draw(key,px*.9);draw(main);break;
 case 2:{const angle=.25+b*1.0,dist=shift*1.5;for(let j=10;j>=1;j--){const d=j/10*dist;draw(key,outline*1.5,Math.cos(angle)*d,Math.sin(angle)*d);draw(accent,0,Math.cos(angle)*d,Math.sin(angle)*d)}base();break}
 case 3:{const ang=b*Math.PI*2,x=Math.cos(ang)*shift,y=Math.sin(ang)*shift;draw(accent,outline,-x,-y);draw(paper,outline,x,y);draw(key,outline*.7);draw(main);break}
 case 4:draw(key,outline*2);draw(inkPattern(false));break;
 case 5:draw(key,outline*2);draw(inkPattern(true));break;
 case 6:{draw(key,outline*2);const dx=fs*(b-.5)*.85,stop=.5+(a-.5)*.62;draw(main,0,0,0,()=>{const split=ctx.createLinearGradient(-dx,-fs*.45,dx,fs*.45);split.addColorStop(0,main);split.addColorStop(stop,main);split.addColorStop(stop,accent);split.addColorStop(1,accent);return split});break}
 case 7:draw(key,px*2.4);draw(main,px*1.15);draw(paper,0,0,0);if(b>.0){ctx.save();ctx.globalAlpha=b*.7;draw(accent);ctx.restore()}break;
 case 8:draw(key,px*1.3);draw(main,0,0,0,i=>Math.floor(i/(1+Math.floor(b*3)))%2?accent:main);break;
 case 9:{const n=2+Math.floor(b*4);for(let j=n;j>=1;j--){const d=j*shift*.6;draw(j%2?accent:key,outline*.70,-d,d*.48)}base();break}
 }
 ctx.restore();
}
// The background renderer calls this in its logical 240 × 150 coordinate space.
function paintPopBackground(id,c,a,s,fg,bg){
 const p=popColors(fg,bg),W=240,H=150,CX=120,CY=75,step=Math.max(3,7*s);
 const alpha=x=>{c.globalAlpha=Math.min(1,a*x)},fill=(color,path)=>{c.fillStyle=color;c.beginPath();path();c.fill()},rect=(x,y,w,h,color,k=1)=>{alpha(k);c.fillStyle=color;c.fillRect(x,y,w,h)};
 c.save();
 switch(id){
 case 'pop-ben-day':case 'pop-dot-ramp':
  alpha(id==='pop-ben-day'?.9:1.15);c.fillStyle=p.key;for(let y=-step;y<H+step;y+=step)for(let x=-step;x<W+step;x+=step){let q=id==='pop-ben-day'?.23:.09+.34*(x/W);q=Math.max(.06,q);c.beginPath();c.arc(x+((Math.round(y/step)%2)?step*.5:0),y,step*q,0,Math.PI*2);c.fill()}break;
 case 'pop-sunburst':{const n=Math.max(7,Math.round(18/s));alpha(1.1);for(let i=0;i<n;i++){const q=i/n*Math.PI*2,r=q+Math.PI/n;fill(i%2?p.accent:p.paper,()=>{c.moveTo(CX,CY);c.lineTo(CX+220*Math.cos(q),CY+220*Math.sin(q));c.lineTo(CX+220*Math.cos(r),CY+220*Math.sin(r));c.closePath()})}break}
 case 'pop-comic-panels':alpha(1.25);fill(p.accent,()=>{c.moveTo(W*.59,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(W*.41,H);c.closePath()});alpha(1);c.strokeStyle=p.key;c.lineWidth=2.5*s;c.beginPath();c.moveTo(W*.59,0);c.lineTo(W*.41,H);c.stroke();break;
 case 'pop-screen-tiles':rect(0,0,CX,CY,p.accent,1.25);rect(CX,0,CX,CY,p.paper,.75);rect(0,CY,CX,CY,p.ink,.35);rect(CX,CY,CX,CY,p.key,.55);rect(CX-1,0,2,H,p.key,.8);rect(0,CY-1,W,2,p.key,.8);break;
 case 'pop-speed-lines':{const n=Math.max(7,Math.round(20/s));alpha(1.1);for(let i=0;i<n;i++){const q=i/n*Math.PI*2,r=q+.028*s,dist=46+18*Math.cos(i*2.7);fill(i%3?p.key:p.accent,()=>{c.moveTo(CX+dist*Math.cos(q),CY+dist*.68*Math.sin(q));c.lineTo(CX+230*Math.cos(q),CY+230*Math.sin(q));c.lineTo(CX+230*Math.cos(r),CY+230*Math.sin(r));c.closePath()})}break}
 case 'pop-zigzag':alpha(1.15);fill(p.accent,()=>{c.moveTo(0,H*.66);for(let x=0,i=0;x<=W+step*3;x+=step*2.4,i++)c.lineTo(x,H*.63+(i%2?step:-step));c.lineTo(W,H);c.lineTo(0,H);c.closePath()});break;
 case 'pop-registration':c.translate(CX,CY);c.rotate(-.20);rect(-W*.36,-H*.6,W*.35,H*1.2,p.accent,1.05);rect(-W*.29+step,-H*.6,W*.35,H*1.2,p.key,.70);rect(-W*.25+step,-H*.6,W*.22,H*1.2,p.paper,.65);break;
 }
 c.restore();
}
