// Shared native renderer for Theater. No external assets, all state stays local.
function initializeTheaterBridge(origin){
 const send=(message,transfer=[])=>parent.postMessage(message,origin,transfer);
 const validColor=(v,d)=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:d;
 const n=(v,d,min,max)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):d;
 const fonts=[...$('font').options].filter(o=>!o.disabled&&o.id!=='customFontOption').map(o=>[o.value,o.textContent]);
 send({type:'theater-ready',registry:{effects:modes.map(m=>[m[0],m[1]]),retired:[...retiredTechniques].map(i=>i+1),fonts,typography:typographyPresets.map(r=>r.slice(0,3)),layouts:layoutPresets.map(r=>r.slice(0,3)),backgrounds:backgroundRows,formats:formatRows.map(r=>r.slice(0,5)),formatLayouts:[...formatLayoutSpecs].map(([id,s])=>[id,s.id]),palettes:paletteRows,silhouettePairs:silhouetteLayouts.map(([layout,,,,id])=>({silhouette:id,silLayout:layout})),silhouetteInteractions:silhouetteInteractionIds,defaults}});
 window.addEventListener('message',async e=>{
  if(e.source!==parent||(location.protocol!=='file:'&&e.origin!==location.origin))return;
  if(e.data?.type==='theater-jacket'){storeJacket(e.data.id,e.data.bitmap);return}
  if(e.data?.type!=='theater-render')return;
  const {requestId,state:s,longSide,layers,held,lang}=e.data;
  try{
   if(!s||!Number.isInteger(s.tech)||s.tech<1||s.tech>modes.length)throw Error('invalid state');
   await loadDisplayFont(s.font);
   if(lang&&document.documentElement.lang!==lang)document.documentElement.lang=lang;
   typeRegions.use(String(s.text??''),String(s.subtitle??''),lang);
   const id=s.tech-1,subtitleBefore=!!subtitleText();
   $('word').value=Array.from(String(s.text??'認識のかたち')).slice(0,32).join('');
   $('subtitle').value=Array.from(String(s.subtitle??'')).slice(0,64).join('');
   $('ink').value=validColor(s.ink,'#efe8c9');$('bg').value=validColor(s.bg,'#161b19');
   if(!applyInstalledFont($('font'),s.font))$('font').value=ensureLegacyFont($('font'),s.font)||fonts.some(([v])=>v===s.font)?s.font:'sans-serif';$('weight').value=[...$('weight').options].some(o=>o.value===String(s.weight))?String(s.weight):'700';$('size').value=n(s.size,100,40,140);
   targetWord=Array.from(String(s.target??'世界のかたち')).slice(0,32).join('');
   const f=formatState({id:s.format,margin:s.matMargin});
   if(JSON.stringify(f)!==JSON.stringify(currentFormat)||subtitleBefore!==!!subtitleText())setFormat(f);
   setArrangement(s.typography,s.layout);setBackground(backgroundState({id:s.background,strength:s.bgStrength,scale:s.bgScale,motion:s.bgMotion,signal:s.bgSignal,tone:s.bgTone}));
   setSilhouette({id:s.silhouette,layout:s.silLayout,interaction:s.silInteraction,scale:s.silScale,x:s.silX,y:s.silY,opacity:s.silOpacity});
   mode=id;artSpots=validArtSpots(s.spots);artLead=validArtLead(id+1,s.lead);artClock=n(s.clock,0,0,86400);artLyrics=artSung(s.lyricVisual);t=n(s.time,.8,0,10000000);seed=Math.round(n(s.seed,321,0,999999));values[mode]=[n(s.a,defaults[id][0],0,100),n(s.b,defaults[id][1],0,100)];dirty=true;
   const prior={DPR,w:canvas.width,h:canvas.height};
   if(longSide){DPR=Math.min(8,Math.max(DPR,n(longSide,960,200,2400)/Math.max(W,fullH)));canvas.width=Math.round(W*DPR);canvas.height=Math.round(fullH*DPR);ctx.setTransform(DPR,0,0,DPR,0,0)}
   try{
    backgroundType=null;backgroundTypeWanted=!!layers;backgroundHeld=!!held;backgroundTime=s.bgTime===undefined?null:n(s.bgTime,0,0,10000000);
    const page=beginJacketPage(s);let quality=null;jacketRetouch(page?s:{});
    try{beginJacket(s);try{render()}finally{restoreJacketInk()}quality=page?.finish()}finally{jacketRetouch({});page?.restore()}
    const source=formattedOutput(),bitmap=await createImageBitmap(renderLyricFrame(source,s)),letters=backgroundType&&await createImageBitmap(backgroundType);send({type:'theater-result',requestId,bitmap,quality,letters},letters?[bitmap,letters]:[bitmap]);
   }
   finally{backgroundType=null;backgroundTypeWanted=backgroundHeld=false;backgroundTime=null;if(longSide){DPR=prior.DPR;canvas.width=prior.w;canvas.height=prior.h;ctx.setTransform(DPR,0,0,DPR,0,0);dirty=true}}
  }catch(err){send({type:'theater-result',requestId,error:String(err?.message??err)})}
 });
}
