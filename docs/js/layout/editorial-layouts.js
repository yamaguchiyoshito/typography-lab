// Art-directed arrangements. All coordinates are relative to the artboard.
// A run keeps natural advance widths and a common axis; arbitrary text stays intact.
const isEditorialLayout=id=>id.startsWith('editorial-')||id.startsWith('pop-')||id.startsWith('swiss-');
let editorialSegmenter=null,editorialText=null,editorialBoundaries=new Set();
try{editorialSegmenter=new Intl.Segmenter('ja',{granularity:'word'})}catch{}
function editorialBreaks(text){
 if(text!==editorialText){editorialText=text;editorialBoundaries=new Set();if(editorialSegmenter){let count=0;for(const part of editorialSegmenter.segment(text)){count+=Array.from(part.segment).length;editorialBoundaries.add(count)}}}
 return editorialBoundaries
}
// Where ids may be divided so that every part begins with a word.
function editorialWhole(ids){
 const text=ids.map(i=>glyphs[i].ch).join(''),inside=wordInsides(text),places=[];let at=0;
 ids.forEach((i,k)=>{if(k&&!inside.has(at)&&glyphs[i].ch.trim())places.push(k);at+=glyphs[i].ch.length});
 return places;
}
function editorialPlan(id){
 let runSerial=0;const result=[],n=glyphs.length,all=Array.from({length:n},(_,i)=>i);
 // Prefer word boundaries when available, but always preserve all input glyphs.
 const boundaries=editorialBreaks(glyphs.map(g=>g.ch).join(''));
 function splitAt(ids,count){
  const parts=[];let start=0;count=Math.min(ids.length,count);
  // Words stay whole beside a jacket, even if that takes fewer lines.
  const whole=wholeWords?editorialWhole(ids):null;if(whole)count=Math.min(count,whole.length+1);
  for(let j=0;j<count-1;j++){const target=start+(ids.length-start)/(count-j),limit=ids.length-(count-j-1);let best=-1,score=Infinity;
   for(let k=start+1;k<=limit;k++){if(whole&&(!whole.includes(k)||whole.filter(v=>v>k).length<count-j-2))continue;const scoreNow=Math.abs(k-target)+(boundaries.has(ids[k-1]+1)?0:1.05);if(scoreNow<score){best=k;score=scoreNow}}
   parts.push(ids.slice(start,best));start=best}
  parts.push(ids.slice(start));return parts
 }
 const first=splitAt(all,3)[0],tail=all.slice(first.length);
 const [A,B=[]]=splitAt(all,2);
 const M=Math.min(W,H),sizeFactor=Number($('size').value)/100;
 const widths=glyphs.map(g=>Math.max(.15,g.w/fs)),identity={angle:0,alpha:1};
 // em is a target size before global text size modulation; w is the run budget.
 function run(ids,{x,y,w,em,align='left',gap=.015,alpha=1,vertical=false}){
  if(!ids.length)return;
  const units=ids.reduce((s,i)=>s+(vertical?1:widths[i]),0)+gap*Math.max(0,ids.length-1);
  const e=Math.max(1,Math.min(em,w/Math.max(.1,units))*sizeFactor),sum=units*e,runId=++runSerial;
  let start=(vertical?y:x)-(align==='center'?sum/2:align==='right'?sum:0);
  for(const i of ids){const advance=(vertical?1:widths[i])*e,c=start+advance/2;
   result.push({i,p:{...identity,x:vertical?x:c,y:vertical?c:y,sx:e/fs,sy:e/fs,alpha,anchorX:x,anchorY:y,runId,vertical,align}});start+=advance+gap*e}
 }
 function glyphAt(i,x,y,em,alpha=1,angle=0){
  const s=em*sizeFactor/fs;result.push({i,p:{x,y,sx:s,sy:s,alpha,angle,anchorX:x,anchorY:y}})
 }
 // A fixed-width run can use true expansion of inter-letter spaces (justify),
 // rather than stretching individual glyphs.
 function justified(ids,x,y,w,em){
  if(!ids.length)return;
  const sum=ids.reduce((a,i)=>a+widths[i],0),e=Math.min(em,w/Math.max(.1,sum)),gap=ids.length>1?(w/e-sum)/(ids.length-1):0;
  run(ids,{x:ids.length===1?x+w/2:x,y,w,em:e,align:ids.length===1?'center':'left',gap});
 }
 function lineWidth(ids){return ids.reduce((a,i)=>a+widths[i],0)}
 function rotateRun(ids,opts,angle){
  const start=result.length;run(ids,opts);
  for(let k=start;k<result.length;k++){const p=result[k].p,dx=p.x-opts.x,dy=p.y-opts.y;p.x=opts.x+dx*Math.cos(angle)-dy*Math.sin(angle);p.y=opts.y+dx*Math.sin(angle)+dy*Math.cos(angle);p.angle=angle;p.runId=undefined;}
 }
 if(typeof formatLayoutSpecs!=='undefined'&&formatLayoutSpecs.has(id)){
  const {id:medium,plan}=formatLayoutSpecs.get(id);
  if(plan.runs){
   const groups=splitAt(all,plan.runs.length);
   groups.forEach((ids,i)=>{const r=plan.runs[i],o={x:r.x*W,y:r.y*H,w:r.w*(r.vertical?H:W),em:r.em*M,align:r.align,vertical:!!r.vertical,gap:.025};
    if(r.justify)justified(ids,o.x,o.y,o.w,o.em);else if(r.angle)rotateRun(ids,o,r.angle);else run(ids,o)
   });return result
  }
  const [count,x,y,budget,em,align]=plan,lines=splitAt(all,count);
  lines.forEach((ids,j)=>{const yy=H*(y+(j-(lines.length-1)/2)*Math.min(.24,.78/count));let xx=x,aa=align;if(medium==='spread'&&count===2){xx=j===0?.10:.90;aa=j===0?'left':'right'}run(ids,{x:W*xx,y:yy,w:W*budget,em:M*em,align:aa,gap:.025})});return result
 }
 switch(id){
 case 'swiss-left':
 case 'swiss-baseline':
 case 'swiss-step':{
  // Match the native Swiss line break without losing source columns (including spaces).
  const text=glyphs.map(g=>g.ch).join(''),lines=swissSplit(text);
  const cut=lines.length>1?Array.from(text.slice(0,text.indexOf(lines[0])+lines[0].length)).length:n;
  const parts=[all.slice(0,cut),all.slice(cut)];
  const [a,b]=parts.map(ids=>{
   const visible=i=>glyphs[i].ch.trim().length>0;
   return lineWidth(ids.slice(ids.findIndex(visible),ids.findLastIndex(visible)+1));
  });
  const x=W*.065,budget=W-2*x;
  if(!b){
   run(parts[0],{x,y:H*(id==='swiss-left'?.37:id==='swiss-step'?.62:.5),w:budget,em:M*.52,gap:0});
  }else if(id==='swiss-baseline'){
   // Canvas draws glyphs through their middles. Convert the font baseline to
   // that coordinate system before placing two runs at different point sizes.
   ctx.save();ctx.font=font(fs);ctx.textBaseline='middle';
   const baseline=-(ctx.measureText('H').alphabeticBaseline??-fs*.35)/fs;
   ctx.restore();
   const large=Math.min(.43*H*sizeFactor,.55*W/Math.max(.1,a));
   const small=Math.min(large*.48,.265*W/b);
   const y=H*.5+large*baseline;
   parts.forEach((ids,j)=>{
    const em=j?small:large;
    run(ids,{x:j?W*.67:x,y:y-em*baseline,w:Infinity,em:em/sizeFactor,gap:0});
   });
  }else{
   const step=id==='swiss-step',units=step?a+b:Math.max(a,b);
   const em=Math.min(.36*H*sizeFactor,budget/Math.max(.1,units));
   const dy=em*(step?1.18:1.07);
   parts.forEach((ids,j)=>run(ids,{x:x+(step&&j?a*em:0),y:H*.5+(j-.5)*dy,w:Infinity,em:em/sizeFactor,gap:0}));
  }
  break;
 }
 case 'pop-graphic-monumental':{const lines=splitAt(all,Math.min(3,Math.max(1,Math.ceil(all.length/5))));lines.forEach((ids,i)=>run(ids,{x:W*.075,y:H*(.12+.76*(i+.5)/lines.length),w:W*.85,em:M*.68/lines.length,gap:.012}));break}
 case 'pop-graphic-serial':for(let j=0;j<4;j++){const lines=splitAt(all,Math.min(2,Math.max(1,Math.ceil(all.length/5))));lines.forEach((ids,i)=>run(ids,{x:W*(.25+.5*(j%2)),y:H*(.06+.5*Math.floor(j/2)+.38*(i+.5)/lines.length),w:W*.42,em:M*.36/lines.length,align:'center',gap:.025}))}break;
 case 'pop-graphic-field':{const lines=splitAt(all,Math.min(3,Math.max(1,Math.ceil(all.length/5))));lines.forEach((ids,i)=>run(ids,{x:W*.085,y:H*(.22+.58*(i+.5)/lines.length),w:W*.78,em:M*.62/lines.length,gap:.025}));break}
 case 'pop-graphic-print':{const lines=splitAt(all,2);lines.forEach((ids,i)=>run(ids,{x:W*.12,y:H*(.25+.5*(i+.5)/lines.length),w:W*.76,em:M*.52/lines.length,gap:.018}));break}
 case 'pop-graphic-crop':glyphAt(0,W*.18,H*.26,M*.92);run(all,{x:W*.08,y:H*.79,w:W*.84,em:M*.17,gap:.02});break;
 case 'pop-graphic-negative':{const lines=splitAt(all,2);lines.forEach((ids,i)=>run(ids,{x:W*.5,y:H*(.17+.66*(i+.5)/lines.length),w:W*.86,em:M*.64/lines.length,align:'center',gap:.008}));break}
 case 'editorial-margin':
  run(all,{x:W*.095,y:H*.84,w:W*.63,em:M*.065,gap:.1});break;
 case 'editorial-corner':
  run(all,{x:W*.9,y:H*.16,w:W*.54,em:M*.072,align:'right',gap:.025});break;
 case 'editorial-asym':
  run(first,{x:W*.095,y:H*.41,w:W*.76,em:M*.31,gap:-.035});
  run(tail,{x:W*.875,y:H*.70,w:W*.60,em:M*.105,align:'right',gap:.035});break;
 case 'editorial-stack':{
  const lines=splitAt(all,3);
  for(let j=0;j<lines.length;j++)run(lines[j],{x:W*.12,y:H*(.23+j*.25),w:W*(.76-j*.12),em:M*(.21-j*.045),gap:.015});break}
 case 'editorial-grid':{
  // Two independent columns with an intentionally large gutter and staggered baselines.
  const left=splitAt(A,Math.max(1,Math.ceil(A.length/5))),right=splitAt(B,Math.max(1,Math.ceil(B.length/5)));
  for(let j=0;j<left.length;j++)run(left[j],{x:W*.12,y:H*(.26+j*.50/left.length),w:W*.34,em:M*.15,gap:.045});
  for(let j=0;j<right.length;j++)run(right[j],{x:W*.59,y:H*(.48+j*.46/right.length),w:W*.29,em:M*.105,gap:.045});
  break}
 case 'editorial-cross':
  run(first,{x:W*.16,y:H*.12,w:H*.65,em:M*.18,vertical:true,gap:.03});
  run(tail,{x:W*.28,y:H*.72,w:W*.62,em:M*.105,gap:.04});break;
 case 'editorial-cut':
  glyphAt(0,W*.09,H*.51,M*1.28);
  run(all.slice(1),{x:W*.91,y:H*.82,w:W*.47,em:M*.075,align:'right',gap:.04});break;
 case 'editorial-scale':
  glyphAt(0,W*.30,H*.46,M*.64);
  run(all.slice(1),{x:W*.60,y:H*.75,w:W*.31,em:M*.08,gap:.025});break;
 case 'editorial-block':
  run(A,{x:W*.50,y:H*.30,w:W*.88,em:M*.39,align:'center',gap:-.045});
  run(B,{x:W*.50,y:H*.70,w:W*.88,em:M*.34,align:'center',gap:-.045});break;
 case 'editorial-islands':{
  const [islandA,islandB=[],islandC=[]]=splitAt(all,3);
  run(islandA,{x:W*.13,y:H*.23,w:W*.40,em:M*.105,gap:.035});
  run(islandB,{x:W*.83,y:H*.48,w:W*.38,em:M*.14,align:'right',gap:.035});
  run(islandC,{x:W*.42,y:H*.81,w:W*.43,em:M*.08,gap:.035});break}
 case 'editorial-echo':
  for(let j=0;j<5;j++)run(all,{x:W*.15,y:H*(.20+j*.15),w:W*.70,em:M*.115,alpha:j===2?1:[.10,.22,1,.22,.10][j],gap:.015});break;
 case 'editorial-overlay':
  run(first,{x:W*.10,y:H*.48,w:W*.80,em:M*.67,alpha:.19,gap:-.055});
  run(all,{x:W*.90,y:H*.68,w:W*.66,em:M*.135,align:'right',gap:.02});break;
 case 'editorial-arc':{
  // A broad upper arc. Keep glyph orientation close to horizontal.
  const e=Math.min(M*.15,W*.68/Math.max(1,widths.reduce((s,w)=>s+w,0)));
  for(const i of all){const u=n>1?i/(n-1):.5,a=(u-.5)*.98;glyphAt(i,W*.5+W*.72*Math.sin(a),H*.64-H*.25*Math.cos(a),e,1,a*.23)}
  break}
 case 'editorial-spiral':{
  // Two compact bands suggest an opening spiral without tumbling individual glyphs.
  const firstRun=A,second=B;
  run(firstRun,{x:W*.40,y:H*.37,w:W*.44,em:M*.085,gap:.07});
  run(second,{x:W*.15,y:H*.66,w:W*.70,em:M*.23,align:'left',gap:.01});break}
 case 'editorial-justify':{
  const lines=splitAt(all,Math.min(3,Math.max(2,Math.ceil(n/6))));
  lines.forEach((ids,j)=>justified(ids,W*.14,H*(.50+(j-(lines.length-1)/2)*.29),W*.72,M*.23));break}
 case 'editorial-center-stack':{
  const lines=splitAt(all,3);lines.forEach((ids,j)=>run(ids,{x:W*.5,y:H*(.5+(j-(lines.length-1)/2)*.25),w:W*.76,em:M*[.22,.09,.18][j],align:'center',gap:.025}));break}
 case 'editorial-right-stack':{
  const lines=splitAt(all,3);lines.forEach((ids,j)=>run(ids,{x:W*.86,y:H*(.50+(j-(lines.length-1)/2)*.22),w:W*.72,em:M*[.25,.14,.09][j],align:'right',gap:.035}));break}
 case 'editorial-baseline':{
  const e1=Math.min(M*.29,W*.48/Math.max(.1,lineWidth(A))),e2=Math.min(M*.115,W*.30/Math.max(.1,lineWidth(B)));
  run(A,{x:W*.10,y:H*.63-e1*.43,w:W*.48,em:e1,gap:.01});
  run(B,{x:W*.90,y:H*.63-e2*.43,w:W*.30,em:e2,align:'right',gap:.03});break}
 case 'editorial-marginalia':
  run(A,{x:W*.09,y:H*.52,w:W*.68,em:M*.27,gap:-.015});
  run(B,{x:W*.87,y:H*.20,w:H*.60,em:M*.075,vertical:true,gap:.14});break;
 case 'editorial-spread':
  run(A,{x:W*.08,y:H*.43,w:W*.35,em:M*.17,gap:.04});
  run(B,{x:W*.92,y:H*.58,w:W*.35,em:M*.17,align:'right',gap:.04});break;
 case 'editorial-upper':{
  const lines=splitAt(all,2);lines.forEach((ids,j)=>run(ids,{x:W*.12,y:H*(.17+j*.18),w:W*.74,em:M*(j?.11:.18),gap:.025}));break}
 case 'editorial-reading':
  run(A,{x:W*.13,y:H*.27,w:W*.48,em:M*.085,gap:.09});
  run(B,{x:W*.13,y:H*.59,w:W*.76,em:M*.30,gap:-.025});break;
 case 'editorial-void':
  run(A,{x:W*.075,y:H*.50,w:W*.25,em:M*.16,gap:.03});
  run(B,{x:W*.925,y:H*.50,w:W*.25,em:M*.16,align:'right',gap:.03});break;
 case 'editorial-diagonal-void':
  run(A,{x:W*.10,y:H*.18,w:W*.39,em:M*.10,gap:.07});
  run(B,{x:W*.90,y:H*.82,w:W*.39,em:M*.10,align:'right',gap:.07});break;
 case 'editorial-fullbleed':{
  const lines=splitAt(all,2);lines.forEach((ids,j)=>{const e=Math.max(M*.54, W*1.09/Math.max(.1,lineWidth(ids)));run(ids,{x:W*.5,y:H*(.25+j*.5),w:W*1.25,em:e,align:'center',gap:-.025})});break}
 case 'editorial-section':{
  const e=Math.max(M*.90,W*1.18/Math.max(.1,lineWidth(all)));
  run(all,{x:W*.50,y:H*.04,w:W*1.30,em:e,alpha:.75,align:'center',gap:-.04});
  run(all,{x:W*.12,y:H*.79,w:W*.76,em:M*.13,gap:.035});break}
 case 'editorial-dual-scale':
  run(all,{x:W*.5,y:H*.39,w:W*.86,em:M*.30,align:'center',gap:-.025});
  run(all,{x:W*.5,y:H*.78,w:W*.55,em:M*.075,align:'center',gap:.10});break;
 case 'editorial-symmetry':
  run(all,{x:W*.26,y:H*.50,w:W*.37,em:M*.12,align:'center',gap:.035});
  run(all,{x:W*.74,y:H*.50,w:W*.37,em:M*.12,align:'center',gap:.035});break;
 case 'editorial-depth':
  run(all,{x:W*.72,y:H*.23,w:W*.43,em:M*.075,align:'center',alpha:.27,gap:.055});
  run(all,{x:W*.45,y:H*.67,w:W*.78,em:M*.29,align:'center',gap:-.015});break;
 case 'editorial-oblique-cross':
  run(A,{x:W*.5,y:H*.42,w:W*.76,em:M*.23,align:'center',gap:.01});
  rotateRun(B,{x:W*.52,y:H*.58,w:W*.64,em:M*.14,align:'center',gap:.035},-.34);break;

 }
 return result;
}
