// Local typography: the layout defines runs and anchor positions. Only character
// placement, ink size and emphasis inside each run are changed.
let typeMetricKey='',typeMetrics=new Map();
function inkMetrics(g){
 const key=font(fs);
 if(key!==typeMetricKey){typeMetricKey=key;typeMetrics.clear()}
 if(typeMetrics.has(g.ch))return typeMetrics.get(g.ch);
 ctx.save();ctx.font=key;ctx.textAlign='center';ctx.textBaseline='middle';
 const m=ctx.measureText(g.ch);ctx.restore();
 const out={left:-(m.actualBoundingBoxLeft??g.w/2),right:m.actualBoundingBoxRight??g.w/2,top:-(m.actualBoundingBoxAscent??fs*.5),bottom:m.actualBoundingBoxDescent??fs*.5};
 if(out.right-out.left<1){out.left=-g.w/2;out.right=g.w/2}
 typeMetrics.set(g.ch,out);return out;
}
const typeHan=ch=>/\p{Script=Han}/u.test(ch),typeKana=ch=>/[ぁ-ゖァ-ヺー]/u.test(ch),typeLatin=ch=>/[A-Za-z0-9]/.test(ch),typePunct=ch=>/[、。！？「」『』（）・，．：；…]/.test(ch);
function typeGroups(){
 const breaks=editorialBreaks(glyphs.map(g=>g.ch).join('')),groups=[];let start=0;
 for(let i=0;i<glyphs.length;i++)if(breaks.has(i+1)||i===glyphs.length-1){groups.push({start,end:i+1,text:glyphs.slice(start,i+1).map(g=>g.ch).join('')});start=i+1}
 // Word segmentation is a heuristic, not a linguistic or semantic parser.
 const scored=groups.map((g,i)=>({i,score:Array.from(g.text).filter(typeHan).length*3+Array.from(g.text).filter(c=>typeLatin(c)||typeKana(c)).length})).sort((a,b)=>b.score-a.score||a.i-b.i);
 const keyword=groups[scored[0]?.i],particles=new Set(),ids=[];
 for(let j=0;j<groups.length;j++){const g=groups[j];for(let i=g.start;i<g.end;i++)ids[i]=j;if(/^[のはがをにへとでやもか]$/.test(g.text))particles.add(g.start)}
 return {breaks,ids,particles,keyword};
}
function typographyRuns(placed){
 const runs=new Map(),n=glyphs.length;
 for(const item of placed){
  const {p,i}=item;let key=p.runId===undefined?'single-'+i:'r'+p.runId,vertical=!!p.vertical,align=p.align||'center';
  if(!isEditorialLayout(layoutMode)){
   if(['original','offset','focus'].includes(layoutMode))key='horizontal';
   else if(layoutMode==='vertical'){key='vertical';vertical=true}
   else if(layoutMode==='rows')key='row'+Math.floor(i/Math.ceil(n/2));
   else if(layoutMode==='columns'){key='col'+Math.floor(i/Math.ceil(n/2));vertical=true}
  }
  if(!runs.has(key))runs.set(key,{items:[],vertical,align});runs.get(key).items.push(item);
 }
 return runs.values();
}
function applyEditorialTypography(placed,id){
 const {breaks,ids,particles,keyword}=typeGroups();
 const emphasis=i=>keyword&&i>=keyword.start&&i<keyword.end;
 for(const {items,vertical,align} of typographyRuns(placed)){
  const axis=vertical?'y':'x',cross=vertical?'x':'y',scale=vertical?'sy':'sx',crossScale=vertical?'sx':'sy';
  const original=items.map(({p})=>({...p})),metrics=items.map(({g})=>inkMetrics(g));
  for(let k=0;k<items.length;k++){
   const {g,i,p}=items[k],m=metrics[k],base=original[k],han=typeHan(g.ch),kana=typeKana(g.ch),main=emphasis(i);
   let factor=1;
   if(id==='kanji-kana')factor=han?1.04:kana?.76:1;
   if(id==='keyword-emphasis')factor=main?1.16:.82;
   if(id==='scale-junction')factor=ids[i]===0?1.11:.72;
   if(id==='particle-small'&&particles.has(i))factor=.66;
   if(id==='mixed-script'&&typeLatin(g.ch))factor=1.17;
   if(id==='keyword-weight'||id==='script-weight'){
    const strong=id==='keyword-weight'?main:han,weight=Number($('weight').value);
    p.fontWeight=strong?Math.min(900,weight+200):Math.max(400,weight-300);
    p.weight=strong?.009:0; // restrained fallback for single-weight faces / raster effects
   }
   p.sx*=factor;p.sy*=factor;
   if(id==='optical-baseline'&&!typePunct(g.ch))p[cross]-=clamp(vertical?(m.left+m.right)/2:(m.top+m.bottom)/2,-fs*.12,fs*.12)*base[crossScale];
   if(id==='ink-bottom'&&!vertical&&!typePunct(g.ch))p.y+=clamp(fs*.43-m.bottom,-fs*.18,fs*.18)*base.sy;
  }
  if(items.length<2)continue;
  // Advance adjustment preserves the run's original left, right or centre anchor.
  const offsets=[0],em=fs*original.reduce((s,p)=>s+p[scale],0)/items.length;
  const advance=(k,p)=>vertical?fs*p.sy:items[k].g.w*p.sx;
  const edge=(k,side)=>vertical?(side==='right'?metrics[k].bottom:metrics[k].top):metrics[k][side];
  for(let k=1;k<items.length;k++){
   const prev=items[k-1],cur=items[k],a=original[k-1],b=original[k],boundary=breaks.has(cur.i);
   let d=(advance(k-1,prev.p)+advance(k,cur.p)-advance(k-1,a)-advance(k,b))/2;
   if(id==='optical-spacing'||id==='compact-ink'){
    if(!typePunct(prev.g.ch)&&!typePunct(cur.g.ch)){
     const gap=b[axis]+edge(k,'left')*b[scale]-a[axis]-edge(k-1,'right')*a[scale];
     d+=clamp(em*(id==='optical-spacing'?.12:.035)-gap,-em*.28,em*.20);
    }
   }else if(id==='refined-air')d+=em*.20;
   else if(id==='word-spaces')d+=em*(boundary?.26:-.06);
   else if(id==='word-density')d+=em*(boundary?.20:emphasis(cur.i)?-.14:.055);
   else if(id==='asymmetric-space')d+=em*(.25*k/(items.length-1)-.07);
   else if(id==='punctuation-fit'&&(typePunct(prev.g.ch)||typePunct(cur.g.ch))){
    const gap=b[axis]+edge(k,'left')*b[scale]-a[axis]-edge(k-1,'right')*a[scale];d+=clamp(em*.05-gap,-em*.36,0);
   }
   offsets.push(offsets[k-1]+d);
  }
  const left=offsets[0]-(advance(0,items[0].p)-advance(0,original[0]))/2,last=items.length-1,right=offsets[last]+(advance(last,items[last].p)-advance(last,original[last]))/2;
  const shift=align==='left'?left:align==='right'?right:(left+right)/2;
  for(let k=0;k<items.length;k++)items[k].p[axis]+=offsets[k]-shift;
 }
 return placed;
}

// Pop Art modifies the physical advance of each glyph, then re-anchors the run.
// Keeping typography independent allows it to be combined with non-Pop effects.
function applyPopTypography(placed,id){
 for(const {items,vertical,align} of typographyRuns(placed)){
  const axis=vertical?'y':'x',cross=vertical?'x':'y',scale=vertical?'sy':'sx',original=items.map(({p})=>({...p}));
  const punctuation=items.some(({g})=>/[!?！？。・]/.test(g.ch));
  for(let k=0;k<items.length;k++){
   const {g,p,i}=items[k],base=original[k];let x=1,y=1,shift=0;
   if(id==='pop-packed'){x=1.04;y=1.12;p.weight=.016}
   if(id==='pop-poster-wide'){x=1.27;y=.92}
   if(id==='pop-condensed'){x=.73;y=1.28}
   if(id==='pop-impact'){x=y=i===0?1.38:.91}
   if(id==='pop-step'){shift=(k%2?1:-1)*fs*base.sy*.13}
   if(id==='pop-punch'){x=y=k%2?.78:1.16}
   if(id==='pop-caps'){const m=inkMetrics(g);y=clamp(fs*.82/Math.max(fs*.35,m.bottom-m.top),.82,1.45);shift=-(m.top+m.bottom)*base.sy*y*.5}
   if(id==='pop-punctuation'){x=y=(punctuation?/[!?！？。・]/.test(g.ch):k===items.length-1)?1.32:.94}
   p.sx*=x;p.sy*=y;p[cross]+=shift;
  }
  if(items.length<2)continue;
  const offsets=[0];let em=fs*original.reduce((s,p)=>s+p[scale],0)/items.length;
  const advance=(k,p)=>(vertical?fs:items[k].g.w)*p[scale];
  for(let k=1;k<items.length;k++){
   const gap=id==='pop-packed'?-.065:id==='pop-poster-wide'?.035:.018;
   const delta=(advance(k-1,items[k-1].p)+advance(k,items[k].p)-advance(k-1,original[k-1])-advance(k,original[k]))/2+em*gap;offsets.push(offsets[k-1]+delta)
  }
  const last=items.length-1,left=-(advance(0,items[0].p)-advance(0,original[0]))/2,right=offsets[last]+(advance(last,items[last].p)-advance(last,original[last]))/2,anchor=align==='left'?left:align==='right'?right:(left+right)/2;
  items.forEach(({p},k)=>{p[axis]+=offsets[k]-anchor})
 }
 return placed;
}
