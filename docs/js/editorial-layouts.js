// Art-directed arrangements. All coordinates are relative to the artboard.
// A run keeps natural advance widths and a common axis; arbitrary text stays intact.
const isEditorialLayout=id=>id.startsWith('editorial-');
let editorialSegmenter=null,editorialText=null,editorialBoundaries=new Set();
try{editorialSegmenter=new Intl.Segmenter('ja',{granularity:'word'})}catch{}
function editorialBreaks(text){
 if(text!==editorialText){editorialText=text;editorialBoundaries=new Set();if(editorialSegmenter){let count=0;for(const part of editorialSegmenter.segment(text)){count+=Array.from(part.segment).length;editorialBoundaries.add(count)}}}
 return editorialBoundaries
}
function editorialPlan(id){
 let runSerial=0;const result=[],n=glyphs.length,all=Array.from({length:n},(_,i)=>i);
 // Prefer word boundaries when available, but always preserve all input glyphs.
 const boundaries=editorialBreaks(glyphs.map(g=>g.ch).join(''));
 function splitAt(ids,count){
  const parts=[];let start=0;count=Math.min(ids.length,count);
  for(let j=0;j<count-1;j++){const target=start+(ids.length-start)/(count-j),limit=ids.length-(count-j-1);let best=-1,score=Infinity;
   for(let k=start+1;k<=limit;k++){const scoreNow=Math.abs(k-target)+(boundaries.has(ids[k-1]+1)?0:1.05);if(scoreNow<score){best=k;score=scoreNow}}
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
 switch(id){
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
 }
 return result;
}
