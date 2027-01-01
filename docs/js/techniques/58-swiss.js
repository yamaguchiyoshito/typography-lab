// Swiss Modernism. The visible ink, not the side bearings of the em box,
// defines each axis. Text stays in whole runs for shaping and DPI independence.
const swissEffectSpecs=[
 ['左端揃え','主題の各行と副題の左端を揃え、余白と大きさで階層を作る。'],
 ['共通基線','主題と副題を同じ基線に置く。副題が空なら主題の後半を右欄に組み、単語一つなら右端に揃える。'],
 ['行末折り返し','上段の終端を下段の始点に変える。単語一つなら上部の段に寄せ、副題を行末から始める。']
];
const swissLayoutRows=[
 ['swiss-left','左端を共有','Swiss Modernism','二段の文字を字面の左端で揃える。'],
 ['swiss-baseline','左右の共通基線','Swiss Modernism','左右の異なる大きさの文字を一つの基線で結ぶ。'],
 ['swiss-step','行末から始まる段組み','Swiss Modernism','先行する行の右端に次の行の左端を合わせる。']
];
const swissTypographyRows=[
 ['swiss-type-close','見出しの密着','Swiss Modernism','わずかに詰めて見出しをひとまとまりにする。'],
 ['swiss-type-balanced','本文の呼吸','Swiss Modernism','少量の字間を均一に加えて読みやすくする。'],
 ['swiss-type-tight','凝縮した活字','Swiss Modernism','行の端を強調するために字間を深く詰める。']
];
const swissPalettes=[
 ['活字黒と生成り','#171816','#f0efe9','#bd2918'],
 ['黒と白','#161616','#ffffff','#161616'],
 ['濃紺と淡い青灰','#132943','#e9edf1','#234eba'],
 ['黒と朱','#171816','#ef4027','#171816'],
 ['紙白と炭','#f5f2e9','#20201f','#ff7558']
];
const swissFirst=1316;
const isSwissEffect=i=>i>=swissFirst&&i<swissFirst+swissEffectSpecs.length;
registerTechniques(swissEffectSpecs.map(([name,desc],i)=>[swissFirst+i,name,'Swiss Modernism',desc,'字面の大きさ','行間・重心','スイスモダニズム。文節と字面を測り、主題と副題の位置を同時に決める。']),drawSwiss);

// Keep graphemes intact, prefer punctuation / space / word boundaries, and
// strongly penalise hanging particles, opening brackets and orphan lines.
const swissBreakCache=new Map();
// Beside a jacket a title is read at a glance, so its words stay whole there:
// see beginJacketPage. Elsewhere a break within a word is only dear.
let wholeWords=false;
const wordInsideCache=new Map();
// The places, as offsets in the text, at which a line must not begin.
function wordInsides(text){
 if(wordInsideCache.has(text))return wordInsideCache.get(text);
 const inside=new Set(),whole=(at,part)=>{let i=at;for(const ch of part){if(i>at)inside.add(i);i+=ch.length}};
 if(typeof Intl.Segmenter==='function')for(const p of new Intl.Segmenter('ja',{granularity:'word'}).segment(text))if(p.isWordLike)whole(p.index,p.segment);
 // A dictionary divides loan words which it does not know. A very long one may
 // be divided where it says so.
 for(const m of text.matchAll(/[\p{Script=Latin}\d'’]+|[\p{Script=Katakana}ー]+/gu))if(Array.from(m[0]).length<=10)whole(m.index,m[0]);
 for(const m of text.matchAll(/(?<=[^\s、。,.!！?？・「『（(])(?:[のをはへがにともでや](?![\p{Script=Hiragana}])|[。、，,.!！?？：；…」』）)】〉》・ーゃゅょぁぃぅぇぉっャュョァィゥェォッ])/gu))inside.add(m.index);
 for(const m of text.matchAll(/[「『（(【〈《“]/gu))inside.add(m.index+1);
 if(wordInsideCache.size>=32)wordInsideCache.delete(wordInsideCache.keys().next().value);
 wordInsideCache.set(text,inside);return inside;
}
// Whether rows, in their order in the text, all begin at a word.
function wordsWhole(text,rows){
 const inside=wordInsides(text);let at=0;
 return rows.every(row=>{const i=text.indexOf(row,at);if(i<0)return true;at=i+row.length;return !inside.has(i)});
}
function swissBreakData(text){
 const key=(wholeWords?'1':'0')+text;if(swissBreakCache.has(key))return swissBreakCache.get(key);
 const chars=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(text)].map(p=>p.segment):Array.from(text);
 const boundaries=new Set();
 if(typeof Intl.Segmenter==='function')for(const p of new Intl.Segmenter('ja',{granularity:'word'}).segment(text))boundaries.add(p.index);
 let offset=0;const costs=chars.map((ch,i)=>{
  const prev=chars[i-1]||'',pos=offset;offset+=ch.length;
  if(!i)return 0;
  if(wholeWords&&wordInsides(text).has(pos))return 60;
  if(/[「『（【〈《(“]/u.test(prev)||/^[。、，,.!！?？；：…」』）】〉》ゃゅょぁぃぅぇぉっー]/u.test(ch))return 100;
  if(/\s/u.test(ch))return 20;
  if(/\s/u.test(prev)||/[、。,.!！?？:：／/]/u.test(prev))return 0;
  if(/^[のをはへがにともでや]/u.test(ch))return 9;
  if(/[a-zA-Z0-9]/.test(prev)&&/[a-zA-Z0-9]/.test(ch))return 16;
  return boundaries.has(pos)?.03:.48;
 });
 const info={chars,costs};
 if(swissBreakCache.size>=32)swissBreakCache.delete(swissBreakCache.keys().next().value);
 swissBreakCache.set(key,info);return info;
}
function swissLines(text,count,widthOf){
 const {chars,costs}=swissBreakData(text),n=chars.length;
 if(count<=1||n<2)return [text];
 if(count>n)return [];
 // Estimate candidate breaks from prefix advances; shape only the selected
 // lines in full. This avoids thousands of canvas measurements per GIF frame.
 const advances=[0];
 for(const ch of chars)advances.push(advances.at(-1)+widthOf(ch));
 const target=advances[n]/count;
 let states=new Map([[0,{cost:0,rows:[]}]]);
 for(let line=0;line<count;line++){
  const next=new Map(),remain=count-1-line;
  for(const [start,prior] of states){
   for(let end=remain?start+1:n;end<=n-remain;end++){
    const run=chars.slice(start,end).join('').trim();if(!run)continue;
    const diff=(advances[end]-advances[start]-target)/Math.max(.01,target);
    const cost=prior.cost+diff*diff+(costs[end]||0);
    if(cost<(next.get(end)?.cost??Infinity))next.set(end,{cost,rows:[...prior.rows,run]});
   }
  }
  states=next;
 }
 return states.get(n)?.rows||[];
}
function swissSplit(text){
 const source=text.trim();
 if(!source||/^[a-zA-Z0-9'-]+$/.test(source))return [source];
 const lines=swissLines(source,2,s=>Array.from(s).length);
 return lines.length&&!(wholeWords&&!wordsWhole(source,lines))?lines:[source];
}
function swissMeasure(family,weight,tracking){
 // Measure once at a large reference size for stable subpixel alignments.
 const cache=new Map(),em=256;
 return text=>{
  if(cache.has(text))return cache.get(text);
  ctx.font=weight+' '+em+'px '+family;ctx.textAlign='left';ctx.textBaseline='alphabetic';
  if('letterSpacing' in ctx)ctx.letterSpacing=(tracking*em)+'px';
  const m=ctx.measureText(text),left=m.actualBoundingBoxLeft||0;
  const unit={text,family,weight,tracking,left:left/em,
   width:Math.max(.01,(left+(m.actualBoundingBoxRight||m.width))/em),
   ascent:(m.actualBoundingBoxAscent||em*.75)/em,descent:(m.actualBoundingBoxDescent||0)/em};
  cache.set(text,unit);return unit;
 };
}
function swissBlock(runs,leading){
 let base=runs[0].ascent;
 const lines=runs.map((m,i)=>{
  if(i)base+=Math.max(leading,runs[i-1].descent+m.ascent+.06);
  return {...m,base};
 });
 return {lines,width:Math.max(...lines.map(m=>m.width)),height:base+lines.at(-1).descent};
}
function swissPlan({title,sub,width:w,height:h,family,weight,type,layout,style,a,b,size,format}){
 ctx.save();
 try{
  const index=swissLayoutRows.findIndex(r=>r[0]===layout);
  let kind=index<0?style:index;
  const phone=format==='phone'||h>w*1.67,book=format==='book'||format==='magazine';
  const pad=w*(phone?.081:book?.075:.058),area=w-2*pad;
  const top=h*(phone?.30:book?.085:.09),bottom=h*(phone?.83:.91),height=bottom-top;
  const tracking={'swiss-type-close':-.04,'swiss-type-balanced':.015,'swiss-type-tight':-.065,'wide':.11,'tight':-.05}[type]??[-.04,.015,-.065][style];
  const titleMetric=swissMeasure(family,weight,tracking),subMetric=swissMeasure(family,'700',-.022);
  const leading=.955+b*.20;
  const rawZoom=(.74+a*.36)*size/100;
  const zoom=(rawZoom<=.90?rawZoom:1-.10*Math.exp(-10*(rawZoom-.90)))*(index<0||style===index?1:[.99,.91,.84][style]);
  const source=title.trim()||' ',n=swissBreakData(source).chars.length;
  const glyphWidth=s=>titleMetric(s).width;
  // Keep a single Latin word whole. A long subtitle may wrap up to three
  // times before we give it a full column under the title.
  const single=/^[\p{Script=Latin}\d'’-]+$/u.test(source)||n<=1;
  let lines=single?[source]:swissLines(source,2,glyphWidth);
  if(!lines.length||lines.some(s=>/^[のをはへがにともでや。、]$/u.test(s)))lines=[source];
  const clauseBreak=lines.length===2&&/[,.!?、。！？:：]$/u.test(lines[0]);
  const accent=swissPalettes.find(r=>r[1]===ink()&&r[2]===bg())?.[3]||ink();
  const titleColor=ink(),secondary=accent;
  const placed=[];
  function place(block,x,y,em,color,role){
   for(const row of block.lines)placed.push({...row,x,y:y+row.base*em,em,color,role});
  }
  function fitSub(value,available,maxEm,cap,maxLines){
   let best;
   const target=Math.min(maxEm,Math.max(w*.027,Math.min(h*.065,w*.046)));
   const len=Array.from(value).length;
   for(let i=1;i<=Math.min(maxLines,len);i++){
    const strings=swissLines(value,i,v=>subMetric(v).width);if(!strings.length)continue;
    const block=swissBlock(strings.map(subMetric),1.18);
    const em=Math.min(target,available/block.width,cap/block.height);
    const score=em/(1+.10*(i-1));
    if(!best||score>best.score)best={block,em,score};
    if(em>=target*.84)break;
   }
   return best;
  }
  const rowBlock=rows=>swissBlock(rows.map(titleMetric),leading);
  // An indivisible title still has an edge and a baseline. Use a low,
  // right-aligned baseline or a raised inset on the twelve-column grid.
  // Never split a single word just to make a second line.
  if(lines.length===1&&((kind===1&&!sub)||kind===2)){
   const block=rowBlock(lines),step=kind===2;
   const indent=step?area*(sub?1:3)/12:0;
   const span=area-indent-(sub?area*.33:0);
   const em=Math.min(span/block.width,height*(step?.46:.60)/block.height)*zoom;
   const x=step?pad+indent:w-pad-block.width*em;
   const y=top+(height-block.height*em)*(step?.055+b*.13:.73+b*.24);
   place(block,x,y,em,titleColor,'title');
   if(sub){
    const axis=x+block.width*em;
    const caption=fitSub(sub,w-pad-axis,Math.max(em*.32,w*.034),height*.36,4);
    place(caption.block,axis,y+block.height*em+height*(.07+.08*b),caption.em,secondary,'subtitle');
   }
   return {kind,runs:placed};
  }
  const leftLimit=kind===1&&sub?.555:1;
  // Extra lines are admitted only when they materially improve legibility.
  if(!single&&!clauseBreak&&kind!==2&&(n>10||glyphWidth(source)>9)){
   let score=0;
   for(let i=2;i<=Math.min(5,Math.ceil(n/3));i++){
    const rows=swissLines(source,i,glyphWidth);if(!rows.length)continue;
    if(rows.some((s,j)=>j&&/^[、。,.!?のをはへがにともでや]/.test(s)))continue;
    if(rows.some((s,j)=>j&&/[A-Za-z0-9]$/.test(rows[j-1])&&/^[A-Za-z0-9]/.test(s)&&source.includes(rows[j-1]+s)))continue;
    const block=rowBlock(rows),q=Math.min(area*leftLimit/block.width,height*.86/block.height)/(1+.10*(i-2));
    if(q>score){score=q;lines=rows}
   }
  }
  // Each run's x measures the visible left edge, y is the baseline.
  if(kind===1&&(sub||lines.length>1)){
   const left=rowBlock(sub?lines:lines.slice(0,1));
   const longWord=sub&&single&&glyphWidth(source)>9;
   const column=area*((longWord?.69:.57)+(b-.5)*.10),gap=area*.055,available=area-column-gap;
   const em=Math.min(column/left.width,height*.82/left.height,h*.35)*Math.min(1.015,zoom);
   // Retain the balanced lines from the first pass. Concatenating all
   // remaining lines into a single run made the right column microscopic.
   const rest=sub?null:rowBlock(lines.slice(1));
   const right=sub?fitSub(sub,available,Math.max(em*.29,Math.min(w,h)*.035),height*.39,3):
    {block:rest,em:Math.min(available/rest.width,em*.53,height*.68/rest.height)};
   const baseline=left.lines[0].base*em;
   const topShift=Math.max(0,right.block.lines[0].base*right.em-baseline);
   const total=topShift+Math.max(left.height*em,baseline+(right.block.height-right.block.lines[0].base)*right.em);
   if(right.em>=Math.min(w,h)*.032&&total<=height){
    const y=top+topShift+(height-total)*(book?.10:phone?.43:.51+(b-.5)*.22);
    place(left,pad,y,em,titleColor,'title');
    place(right.block,pad+column+gap,y+baseline-right.block.lines[0].base*right.em,right.em,sub?secondary:titleColor,sub?'subtitle':'title');
    return {kind,runs:placed};
   }
   kind=0;
  }
  if(kind===2&&lines.length===2){
   const first=rowBlock([lines[0]]),second=rowBlock([lines[1]]);
   const available=area/(first.width+second.width);
   const stepGap=.13+.23*b;
   const em=Math.min(available,height*(sub?.76:.96)/(first.height+stepGap+second.height))*Math.min(1,zoom);
   const axis=pad+first.width*em;
   const caption=sub?fitSub(sub,w-pad-axis,em*.32,height*.24,3):null;
   const gap=em*stepGap,capGap=Math.min(em*.43,height*.12);
   const total=(first.height+second.height)*em+gap+(caption?caption.block.height*caption.em+capGap:0);
   if(em>=Math.min(w,h)*.078&&(!caption||caption.em>=Math.min(w,h)*.028)&&total<=height){
    const y=top+(height-total)*(book?.22:phone?.47:.46+(b-.5)*.18);
    place(first,pad,y,em,titleColor,'title');
    place(second,axis,y+first.height*em+gap,em,sub?titleColor:secondary,'title');
    if(caption)place(caption.block,axis,y+total-caption.em*caption.block.height,caption.em,secondary,'subtitle');
    return {kind,runs:placed};
   }
   kind=0;
  }
  const block=rowBlock(lines),caption=sub?fitSub(sub,area,w*.051,height*.26,4):null;
  const capH=caption?caption.em*caption.block.height:0;
  const room=height-(caption?capH+height*(book?.15:.105):0);
  const em=Math.min(area/block.width,room/block.height,w*.43,h*(phone?.43:.55))*Math.min(1,zoom)*[1,.92,.86][style];
  const remaining=room-block.height*em;
  const y=top+remaining*(book?.025:phone?.48:sub?.18+b*.15:.28+.36*b);
  place(block,pad,y,em,titleColor,'title');
  if(caption)place(caption.block,pad,bottom-capH,caption.em,secondary,'subtitle');
  return {kind:0,runs:placed};
 }finally{ctx.restore()}
}
let swissLastKey='',swissLastPlan=null;
function swissNative(){
 return typeof layoutMode==='undefined'||layoutMode==='original'||layoutMode==='format-auto'||swissLayoutRows.some(r=>r[0]===layoutMode);
}
function drawSwiss(a,b){
 const standalone=typeof layoutMode==='undefined',style=mode-swissFirst;
 if(!swissNative()){
  const placed=popPlaced(a,b);if(placed){placed(ink());return}
 }
 const opts={title:word(),sub:standalone?'':subtitleText(),width:W,height:standalone?H:fullH,family:$('font').value,weight:$('weight').value,type:standalone?'original':typographyMode,layout:standalone?'original':layoutMode,style,a,b,size:Number($('size').value),format:standalone?'screen':currentFormat.id};
 const key=JSON.stringify([opts,ink(),bg(),document.fonts.size]);
 if(key!==swissLastKey){swissLastPlan=swissPlan(opts);swissLastKey=key}
 ctx.save();
 ctx.fillStyle=bg();ctx.fillRect(0,0,W,opts.height);
 ctx.textAlign='left';ctx.textBaseline='alphabetic';
 for(const r of swissLastPlan.runs){
  ctx.font=r.weight+' 256px '+r.family;ctx.fillStyle=r.color;
  if('letterSpacing'in ctx)ctx.letterSpacing=r.tracking*256+'px';
  ctx.save();ctx.translate(r.x,r.y);ctx.scale(r.em/256,r.em/256);ctx.fillText(r.text,r.left*256,0);ctx.restore();
 }
 ctx.restore();
}
