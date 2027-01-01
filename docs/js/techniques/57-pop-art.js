// Pop Art is a system of flat graphic design, not an overlay of comic ornaments.
// The six styles each define a visual rule and a corresponding native composition.
const popPalettes=[
 ['朱色と活字黒','#20201e','#ef805d','#2445bd','#f6efdf','#20201e'],
 ['コバルトと生成り','#2340ac','#f5edda','#dc5a3e','#f5edda','#222326'],
 ['深紅とバター','#a22d35','#fae5aa','#233b91','#fff3d7','#292725'],
 ['群青と淡桃','#203485','#edb8c8','#c33543','#fff0dc','#202133'],
 ['アイボリーと深緑','#fff0d8','#205941','#e2ad54','#fff0d8','#1b2924'],
 ['黒とシトロン','#222126','#dce75b','#2440bd','#fcf2da','#222126'],
 ['紙白とプラム','#fff1dc','#523b82','#e69c58','#fff1dc','#29243c'],
 ['濃紺と水色','#182f59','#b9dcdf','#c54937','#f7eee0','#182f59']
];
const popTypographyRows=[
 ['pop-type-optical','光学的な密着','Pop Art','字間を詰め、文字の自然な輪郭を一つの塊にまとめる。'],
 ['pop-type-expanded','水平の活字面','Pop Art','字面を緩く横に広げ、共通基線を保持する。'],
 ['pop-type-tall','垂直の活字面','Pop Art','均一に幅を絞り、高さの強いシルエットを形成する。'],
 ['pop-type-air','均質な余白','Pop Art','一字ずつの間隔を一定に開け、文字群を静かな列にする。']
];
const popLayoutRows=[
 ['pop-graphic-monumental','巨大活字面','Pop Art','全文を大きく均整の取れた行に組む。'],
 ['pop-graphic-serial','連続する四版','Pop Art','同一の文字列を四つの等しい領域に反復する。'],
 ['pop-graphic-field','色面の余白','Pop Art','非対称の余白に対し、大きな文字面を一方に寄せる。'],
 ['pop-graphic-print','印刷の余白','Pop Art','周囲に紙面の余白を残した活字のまとまり。'],
 ['pop-graphic-crop','字形の断面','Pop Art','巨視的な字形と読める全文の二つの尺度を対置。'],
 ['pop-graphic-negative','境界を横断する文字','Pop Art','一つの活字面が画面内部の色境界を横断する。']
];
const popBackgroundRows=[
 ['pop-field-edge','片側の色面','一定の辺から非対称の色面を立ち上げる。'],
 ['pop-field-paper','印刷紙の微細粒子','紙面に目立たない細粒の印刷密度を与える。'],
 ['pop-field-register','余白の二版','紙面の一辺にだけ重なる特色の細い面。']
];
const popEffectSpecs=[
 ['Monumental Pop','巨大な活字の面積と余白で強度を作る。縁取りなし。','占有率','行間・字間'],
 ['Serial Pop','同じ字面を四回刷り、一面だけ紙とインクを反転する。','各版の占有率','反転する版'],
 ['Color Field Pop','非対称の平面色を文字が横断し、面と文字の境界を共有する。','色面の面積','分割の重心'],
 ['Screenprint Pop','平たい特色インクを微細に重ねる。輪郭線ではなく印刷の重なり。','版の移動量','印刷密度'],
 ['Cropped Pop','巨大な字形の部分と読める全文を二尺度で対置する。','断面の拡大','断面の焦点'],
 ['Negative Pop','色面と文字を同じ境界で正負反転する。','境界の位置','活字面の密度']
];
const popEffectStart=1310,popEffectIds=popEffectSpecs.map((_,i)=>popEffectStart+i+1);
const isPopEffect=id=>id>=popEffectStart&&id<popEffectStart+popEffectSpecs.length;
registerTechniques(popEffectSpecs.map((r,i)=>[popEffectStart+i,r[0],'Pop Art',r[1],r[2],r[3],'平面色、原形を残す活字、意図された余白によるグラフィック構成。']),function(a,b){drawPopEffect(mode-popEffectStart,a,b)});
const popNativeLayouts=popLayoutRows.map(r=>r[0]);
function popLuminance(h){return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0)}
function popContrast(a,b){const x=popLuminance(a),y=popLuminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function popColors(f,g){
 const row=popPalettes.find(r=>r[1]===f&&r[2]===g);
 if(row)return {ink:f,bg:g,accent:row[3],paper:row[4],key:row[5]};
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),dist=(a,b)=>rgb(a).reduce((n,v,i)=>n+(v-rgb(b)[i])**2,0);
 const accents=['#dc5a3e','#2445bd','#e1ac51','#a62d44','#205941'];const accent=accents.sort((a,b)=>Math.min(dist(b,f),dist(b,g))-Math.min(dist(a,f),dist(a,g)))[0];
 return {ink:f,bg:g,accent,paper:'#f6efdf',key:'#222126'};
}
function popReadable(ground,colors,preferred=colors.ink){
 return [preferred,colors.paper,colors.key,colors.bg,'#171717','#fff9ee'].find(v=>popContrast(v,ground)>=3.6)||'#171717';
}
// Fit entire text as shaped runs rather than individual raster slices. Balanced
// lines prefer spaces / locale word boundaries; both CJK and Latin use actual
// ink bounds. Keep the local fallback for standalone technique previews.
function popLines(text,count){
 const chars=Array.from(text.trim()),n=chars.length;if(!n)return [' '];count=Math.min(count,n);
 if(typeof artWrap==='function')return artWrap(text,count);
 const breaks=new Set();const source=chars.join('');
 try{let k=0;for(const part of new Intl.Segmenter('ja',{granularity:'word'}).segment(source)){k+=Array.from(part.segment).length;breaks.add(k)}}catch{}
 const lines=[];let start=0;
 for(let i=0;i<count-1;i++){
  const aim=start+(n-start)/(count-i);let best=start+1,score=Infinity;
  for(let j=start+1;j<=n-(count-i-1);j++){
    const boundary=/\s/u.test(chars[j-1])||/\s/u.test(chars[j])||breaks.has(j),price=Math.abs(j-aim)+(boundary?0:/[A-Za-z0-9]/.test(chars[j-1])&&/[A-Za-z0-9]/.test(chars[j]||'')?3:1);
    if(price<score){best=j;score=price}
  }
  lines.push(chars.slice(start,best).join('').trim());start=best
 }
 lines.push(chars.slice(start).join('').trim());return lines.filter(Boolean)
}
function popTypeOptions(id,b){
 return {ratio:id==='pop-type-expanded'?1.16:id==='pop-type-tall'?.72:1,tracking:(id==='pop-type-optical'?-.035:id==='pop-type-air'?.085:id==='pop-type-expanded'?.015:0)+(b-.5)*.065,leading:1.06+(b-.5)*.20};
}
function popFitRuns(text,rect,options={}){
 const {ratio=1,tracking=0,leading=1.07,align='center',scale=1,maxLines=4,minLines=1}=options,{x,y,w,h}=rect;
 const family=$('font').value,weight=$('weight').value;
 ctx.save();ctx.font=weight+' 100px '+family;ctx.textAlign='left';ctx.textBaseline='alphabetic';
 if('letterSpacing' in ctx)ctx.letterSpacing=tracking*100+'px';
 const measure=line=>{const m=ctx.measureText(line);return {line,left:m.actualBoundingBoxLeft||0,right:m.actualBoundingBoxRight||m.width,top:Math.max(1,m.actualBoundingBoxAscent||80),bottom:Math.max(0,m.actualBoundingBoxDescent||0),width:m.width}};
 let best=null;
 for(let n=minLines;n<=Math.min(maxLines,Math.max(1,Array.from(text.trim()).length));n++){
  const lines=popLines(text,n);if(!lines.length)continue;
  const metrics=lines.map(measure),width=Math.max(...metrics.map(m=>Math.max(m.width,m.left+m.right)))*ratio;
  const first=metrics[0],last=metrics.at(-1),height=first.top+last.bottom+100*leading*(lines.length-1);
  const px=Math.min(w/Math.max(1,width),h/Math.max(1,height))*100;
  const orphan=lines.length>1&&lines.some(line=>/^[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]$/u.test(line));
  const clause=lines.length===2&&/[,，、:：]$/u.test(lines[0]);
  const score=px*(1-.035*(lines.length-1))*(orphan?.60:1)*(clause?1.3:1);
  if(!best||score>best.score)best={metrics,px,score,height};
 }
 ctx.restore();if(!best)return [];
 const em=best.px*Math.min(1,Math.max(.30,scale)),u=em/100,baseline=y+(h-best.height*u)/2+best.metrics[0].top*u;
 return best.metrics.map((m,i)=>{
  const actual=(m.left+m.right)*u*ratio;
  const left=align==='left'?x:align==='right'?x+w-actual:x+(w-actual)/2;
  return {text:m.line,x:left+m.left*u*ratio,y:baseline+i*em*leading,em,ratio,tracking,weight,family}
 });
}
function popDrawRuns(runs,color,dx=0,dy=0){
 ctx.save();ctx.fillStyle=color;ctx.textAlign='left';ctx.textBaseline='alphabetic';
 for(const r of runs){ctx.save();ctx.translate(r.x+dx,r.y+dy);ctx.scale(r.ratio,1);ctx.font=r.weight+' '+r.em+'px '+r.family;if('letterSpacing'in ctx)ctx.letterSpacing=r.tracking*r.em+'px';ctx.fillText(r.text,0,0);ctx.restore()}
 ctx.restore()
}
function popRect(x,y,w,h){return {x:x*W,y:y*H,w:w*W,h:h*H}}
function popPlan(layout,a,b){
 const text=word(),type=typeof typographyMode==='undefined'?'original':typographyMode;
 const opts={...popTypeOptions(type,b),scale:Math.min(.99,(.76+a*.23)*Number($('size').value)/100)};
 const fit=(r,o={})=>popFitRuns(text,r,{...opts,...o});
 if(layout==='pop-graphic-serial'){
  const master=fit(popRect(.037,.038,.426,.424),{maxLines:4,scale:Math.min(.96,opts.scale)});
  return [0,1,2,3].flatMap(i=>master.map(r=>({...r,x:r.x+W*.5*(i%2),y:r.y+H*.5*Math.floor(i/2)})));
 }
 if(layout==='pop-graphic-field')return fit(popRect(.075,.14,.84,.69),{align:'left',maxLines:4});
 if(layout==='pop-graphic-print')return fit(popRect(.10,.12,.80,.76),{align:'left'});
 if(layout==='pop-graphic-crop'){
  const first=(typeof artLead==='number'&&artLeadGlyph(text,artLead))||(typeof swissBreakData==='function'?swissBreakData(text.trim()).chars:Array.from(text.trim()))[0]||' ';
  // crop graphic intentionally extends outside the top-left region; intact
  // text is separately drawn in the bottom strip.
  const em=Math.max(W*.69,H*1.16)*(1.03+a*.62),family=$('font').value,weight=$('weight').value;
  ctx.save();ctx.font=weight+' '+em+'px '+family;ctx.textAlign='left';ctx.textBaseline='alphabetic';const m=ctx.measureText(first);ctx.restore();
  const giant={text:first,x:W*(-.08-b*.18)+(m.actualBoundingBoxLeft||0),y:H*(.63+b*.18),em,ratio:1,tracking:0,family,weight,crop:true};
  return [giant,...fit(popRect(.07,.74,.86,.19),{align:'left',maxLines:2,scale:Math.min(.9,opts.scale)})]
 }
 if(layout==='pop-graphic-negative')return fit(popRect(.055,.10,.89,.80),{maxLines:3});
 return fit(popRect(.065,.08,.87,.84),{align:'left',maxLines:4})
}
// Other layout presets retain the existing vector placement contract.
function popPlaced(a,b){
 if(typeof currentPlacements!=='function')return null;
 const placed=currentPlacements().filter(({p})=>!p.skipNeutral),sz=.74+a*.26;
 let l=Infinity,r=-Infinity,top=Infinity,bottom=-Infinity;ctx.save();ctx.font=font(fs);ctx.textAlign='center';ctx.textBaseline='middle';
 for(const {g,p} of placed){const m=ctx.measureText(p.renderText??g.ch),hw=Math.max(m.width,g.w)*p.sx*sz/2,hh=fs*p.sy*sz*.58,c=Math.abs(Math.cos(p.angle||0)),s=Math.abs(Math.sin(p.angle||0));l=Math.min(l,p.x-hw*c-hh*s);r=Math.max(r,p.x+hw*c+hh*s);top=Math.min(top,p.y-hw*s-hh*c);bottom=Math.max(bottom,p.y+hw*s+hh*c)}
 ctx.restore();
 const f=Math.min(1,W*.93/Math.max(1,r-l),H*.93/Math.max(1,bottom-top)),dx=Number.isFinite(l)?Math.max(W*.035-l*f,Math.min(0,W*.965-r*f)):0,dy=Number.isFinite(top)?Math.max(H*.035-top*f,Math.min(0,H*.965-bottom*f)):0;
 return (color,ox=0,oy=0)=>{ctx.save();ctx.translate(dx+ox,dy+oy);ctx.scale(f,f);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';for(const {g,p} of placed){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle||0);ctx.scale(p.sx*sz*(.94+.12*b),p.sy*sz);ctx.globalAlpha=p.alpha??1;ctx.font=(p.fontWeight||$('weight').value)+' '+fs+'px '+$('font').value;ctx.fillText(p.renderText??g.ch,0,0);ctx.restore()}ctx.restore()}
}
function drawPopEffect(index,a,b){
 const colors=popColors(ink(),bg()),{ink:main,bg:ground,accent,paper}=colors;
 const layout=typeof layoutMode==='undefined'?'original':layoutMode,native=layout==='original'?popNativeLayouts[index]:layout;
 const runs=popNativeLayouts.includes(native)?popPlan(native,a,b):null;
 const draw=runs?((color,dx=0,dy=0)=>popDrawRuns(runs,color,dx,dy)):popPlaced(a,b)??((color)=>popDrawRuns(popPlan(popNativeLayouts[index],a,b),color));
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
 const region=(x,y,w,h,color,fn=draw)=>{ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();rect(x,y,w,h,color);fn(popReadable(color,colors));ctx.restore()};
 ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';rect(0,0,W,H,ground);
 switch(index){
 case 0:draw(main);break;
 case 1:{
  // One changed impression against three stable impressions, including
  // pairs where the palette's paper and ground happen to be identical.
  const reverse=Math.min(3,Math.floor(b*4)),solid=popReadable(ground,colors);
  draw(solid);
  region(W*.5*(reverse%2),H*.5*Math.floor(reverse/2),W*.5,H*.5,solid,()=>draw(ground));
  break
 }
 case 2:{
  const split=W*(.26+a*.38),bottom=H*(.63+b*.19);
  region(0,0,split,H,ground);region(split,0,W-split,bottom,accent);region(split,bottom,W-split,H-bottom,paper);break
 }
 case 3:{
  const d=Math.min(W,H)*(.003+.016*a),ang=-.1+b*.9;
  ctx.save();ctx.globalAlpha=.60;draw(accent,Math.cos(ang)*d,Math.sin(ang)*d);ctx.restore();draw(main);
  // Localized micro-ink: no line around the glyph, no decorative explosion.
  const rr=Math.max(.24,Math.min(W,H)*.0009),step=Math.max(1.6,rr*(5.5-b*2));ctx.save();ctx.globalAlpha=.12+b*.13;
  const tile=document.createElement('canvas');tile.width=tile.height=48;const tc=tile.getContext('2d');tc.fillStyle=ground;for(let y=0;y<48;y+=12)for(let x=0;x<48;x+=12)if(Math.sin(x*11.71+y*8.31)>-.13)tc.fillRect(x,y,12*rr/step,12*rr/step);const pattern=ctx.createPattern(tile,'repeat');pattern.setTransform(new DOMMatrix().scale(step/12));ctx.fillStyle=pattern;ctx.fillRect(0,0,W,H);ctx.restore();break
 }
 case 4:{
  if(runs?.some(r=>r.crop)){
   const graphic=runs.filter(r=>r.crop),caption=runs.filter(r=>!r.crop);const cut=H*.70;
   rect(0,0,W,cut,accent);ctx.save();ctx.beginPath();ctx.rect(0,0,W,cut);ctx.clip();popDrawRuns(graphic,popReadable(accent,colors));ctx.restore();
   popDrawRuns(caption,main);
  }else{
   const split=W*(.15+a*.25);region(0,0,split,H,accent);region(split,0,W-split,H,ground)
  }break
 }
 case 5:{
  // The exact same glyph path crosses the split, with ink and ground exchanged.
  const vertical=W>=H,cut=(vertical?W:H)*(.30+a*.40);
  if(vertical){region(0,0,cut,H,ground,()=>draw(main));region(cut,0,W-cut,H,main,()=>draw(ground))}
  else{region(0,0,W,cut,ground,()=>draw(main));region(0,cut,W,H-cut,main,()=>draw(ground))}
  break
 }
 }
 ctx.restore()
}
// Independent background options, constrained to planes and subtle paper.
function paintPopBackground(id,c,a,s,fg,bg){
 const p=popColors(fg,bg);c.save();c.globalAlpha=a;
 if(id==='pop-field-edge'){c.fillStyle=p.accent;c.fillRect(240-Math.min(100,38*s),0,Math.min(100,38*s),150)}
 if(id==='pop-field-paper'){c.fillStyle=p.key;c.globalAlpha=a*.19;const step=Math.max(1.5,2.7*s);for(let y=0;y<150;y+=step)for(let x=0;x<240;x+=step)if(Math.sin(x*17.19+y*13.19)>.05)c.fillRect(x,y,.38*s,.38*s)}
 if(id==='pop-field-register'){c.fillStyle=p.accent;c.fillRect(0,0,240,9*s);c.globalAlpha=a*.56;c.fillStyle=p.key;c.fillRect(0,6*s,240,4*s)}
 c.restore()
}
