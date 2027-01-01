// Selected axes are independent. Keep the original effect-only traversal as the
// default, and a snapshot history so backward/forward visits replay combinations.
const shuffleAxes={effect:'文字表現',typography:'文字組み',layout:'レイアウト',font:'フォント',palette:'配色',background:'背景',params:'パラメータ',format:'フォーマット',silhouette:'人物シルエット'};
let fullShuffle=false,shuffleTargets=new Set(['effect']),shuffleBag=[],shuffleHistory=[],shuffleCursor=0;
function shuffledTechniques(exclude){
 const ids=Array.from({length:modes.length},(_,i)=>i).filter(i=>i!==exclude&&!retiredTechniques.has(i));
 for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 return ids;
}
function shuffleSnapshot(){
 return {mode,...(labArtMode!=='free'?{artDirection:labArtCurrent,weight:$('weight').value,size:Number($('size').value)}:{}),typography:typographyMode,layout:layoutMode,font:$('font').value,ink:ink(),bg:bg(),...(artSpots?{spots:artSpots}:{}),...(artLead?{lead:artLead}:{}),background:{...currentBackground},format:{...currentFormat},silhouette:{...currentSilhouette},params:values[mode].slice(),seed,time:t};
}
function sameShuffleAxes(a,b){return a&&a.mode===b.mode&&a.artDirection===b.artDirection&&JSON.stringify(a.silhouette)===JSON.stringify(b.silhouette)&&JSON.stringify(a.format)===JSON.stringify(b.format)&&a.typography===b.typography&&a.layout===b.layout&&a.font===b.font&&a.ink===b.ink&&a.bg===b.bg&&a.spots===b.spots&&a.lead===b.lead&&JSON.stringify(a.background)===JSON.stringify(b.background)}
function resetFullShuffle(){shuffleHistory=[shuffleSnapshot()];shuffleCursor=0;shuffleBag=shuffleTargets.has('effect')?shuffledTechniques(mode):[]}
function syncFullShuffle(){
 const names=Object.keys(shuffleAxes).filter(key=>shuffleTargets.has(key)).map(key=>shuffleAxes[key]).join('・');
 const btn=$('fsShuffle');btn.setAttribute('aria-pressed',String(fullShuffle));btn.title='ランダム送り：'+(fullShuffle?'オン（'+names+'）':'オフ');btn.setAttribute('aria-label','ランダム送り');
 $('fsPrev').title=fullShuffle?'閲覧履歴を戻る (←)':'前の技法 (←)';
 $('fsNext').title=fullShuffle?'ランダムに進む (→)':'次の技法 (→)';
 $('fsShuffleOptions').title='ランダム送りの対象：'+names;
 for(const button of $('fsShufflePanel').querySelectorAll('[data-shuffle-axis]')){const selected=shuffleTargets.has(button.dataset.shuffleAxis);button.setAttribute('aria-pressed',String(selected));button.title=shuffleAxes[button.dataset.shuffleAxis]+(selected&&shuffleTargets.size===1?'（対象は1つ以上必要）':'')}
 if(typeof labUISyncShuffle==='function')labUISyncShuffle();
}
function shuffleFonts(){return [...new Set([...$('font').options].filter(o=>!o.disabled&&o.id!=='customFontOption'&&!directionOnlyFonts.has(o.value)&&!handOnlyFonts.has(o.value)&&!pairedOnlyFonts.has(o.value)).map(o=>o.value))]}
function shuffleOther(list,current){const pool=list.filter(value=>value!==current);return pool.length?pool[Math.floor(Math.random()*pool.length)]:current}
function applyShuffleSnapshot(state){
 setFormat(state.format);setArrangement(state.typography,state.layout);setBackground(state.background);setSilhouette(state.silhouette);
 if(state.ink!==ink()||state.bg!==bg())applyPalette(state.ink,state.bg);
 // Local fonts are permitted only while the corresponding file is still loaded.
 if(ensureLegacyFont($('font'),state.font)||[...$('font').options].some(o=>o.value===state.font))$('font').value=state.font;
 if(state.weight!==undefined)$('weight').value=state.weight;if(state.size!==undefined)$('size').value=state.size;
 if(labArtMode!=='free'){labArtCurrent=state.artDirection??labArtCurrent;labArtSync();updateVals()}
 values[state.mode]=state.params.slice();seed=state.seed;
 if(mode!==state.mode)selectMode(state.mode);
 else for(let j=0;j<2;j++){$('p'+j).value=state.params[j];$('val'+j).textContent=state.params[j]}
 artSpots=state.spots??'';artLead=validArtLead(mode+1,state.lead);
 t=state.time;ripple=null;pointerTrail=[];dirty=true;
 if(!playing)render();
 syncShareUrl();
}
function stepFullTechnique(direction){
 if(gifExporting)return;
 if(!fullShuffle){selectMode(mode+direction*(retiredTechniques.has(mode+direction)?2:1));return}
 // Random traversal is a screenshot-ready preview, including history replay.
 // Clear a manual font label immediately rather than fading stale text.
 hideFontNotice();$('fontNotice').textContent='';
 const current=shuffleSnapshot();
 // Manual changes begin a new traversal at that composition. Parameter edits
 // update the current visit rather than discarding the browsing history.
 if(!sameShuffleAxes(shuffleHistory[shuffleCursor],current))resetFullShuffle();
 shuffleHistory[shuffleCursor]=current;
 if(direction<0){if(shuffleCursor>0)applyShuffleSnapshot(shuffleHistory[--shuffleCursor]);return}
 if(shuffleCursor+1<shuffleHistory.length){applyShuffleSnapshot(shuffleHistory[++shuffleCursor]);return}
 let next={...current,params:current.params.slice()};
 if(labArtMode==='free'&&shuffleTargets.has('effect')){
  if(!shuffleBag.length)shuffleBag=shuffledTechniques(mode);
  if(shuffleBag.length){next.mode=shuffleBag.pop();next.params=values[next.mode].slice();next.time=0}
 }
 const text=word();
 if(labArtMode==='free'&&shuffleTargets.has('layout'))next.layout=shuffleOther(recommendedLayoutIds.filter(id=>layoutApplicable(id,text)),current.layout);
 if(labArtMode==='free'&&shuffleTargets.has('typography'))next.typography=shuffleOther(recommendedTypographyIds.filter(id=>typographyApplicable(id,text,next.layout)),current.typography);
 if(labArtMode==='free'&&shuffleTargets.has('font'))next.font=shuffleOther(shuffleFonts(),current.font);
 if(labArtMode==='free'&&shuffleTargets.has('palette'))[next.ink,next.bg]=shuffleOther([...new Set(paletteRows.map(([,fg,bg])=>fg+'|'+bg))],current.ink+'|'+current.bg).split('|');
 if(labArtMode==='free'&&shuffleTargets.has('background'))next.background={...current.background,id:shuffleOther(backgroundIds,current.background.id)};
 if(shuffleTargets.has('format'))next.format={...current.format,id:shuffleOther(formatIds,current.format.id)};
 if(shuffleTargets.has('silhouette')){
  const choices=silhouetteLayouts.filter(row=>row[0]!==current.silhouette.layout);
  const [layout,,,,id]=choices[Math.floor(Math.random()*choices.length)];
  next.silhouette={...current.silhouette,id,layout,interaction:shuffleOther(silhouetteInteractionIds,current.silhouette.interaction)};
 }
 if(labArtMode==='free'&&shuffleTargets.has('params')){
  // Match the manual dice's range (10–94) and random seed, but do not
  // restart the current technique or modify any unselected composition axis.
  next.params=next.params.map(value=>{
   let n=10+Math.floor(Math.random()*85);
   if(n===value)n=10+(n-10+1)%85;
   return n;
  });
  next.seed=Math.floor(Math.random()*1000000);
  if(next.seed===current.seed)next.seed=(next.seed+1)%1000000;
 }
 if(labArtMode!=='free'){
  const axes=[...shuffleTargets].map(a=>a==='effect'?'tech':a);
  next=labArtConstrain(next,axes);if(next.mode!==current.mode)next.time=0;
 }
 else if(artLook(next.mode)!==artLook(current.mode)||shuffleTargets.has('palette'))delete next.spots;
 if(!artLeadTechs.has(next.mode+1))delete next.lead;
 // Parameter-only steps are valid even though no categorical axis changed.
 const parametersChanged=next.seed!==current.seed||next.params.some((v,i)=>v!==current.params[i]);
 if(sameShuffleAxes(current,next)&&!parametersChanged)return;
 shuffleHistory.push(next);shuffleCursor++;applyShuffleSnapshot(next);
}
function closeShufflePanel(restoreFocus=false){
 if($('fsShufflePanel').hidden)return;
 $('fsShufflePanel').hidden=true;$('fsShuffleOptions').setAttribute('aria-expanded','false');
 if(restoreFocus)$('fsShuffleOptions').focus();
 revealFullControl();
}
function initializeFullShuffle(){
 $('fsShuffle').onclick=()=>{if(gifExporting)return;fullShuffle=!fullShuffle;if(fullShuffle)resetFullShuffle();syncFullShuffle();showShareFeedback(fullShuffle?'ランダム送り':'順次送り');revealFullControl()};
 $('fsShuffle').addEventListener('focus',revealFullControl);
 $('fsShuffleOptions').onclick=()=>{
  if(gifExporting)return;
  if(!$('fsShufflePanel').hidden){closeShufflePanel();return}
  $('fsShufflePanel').hidden=false;$('fsShuffleOptions').setAttribute('aria-expanded','true');hideFontNotice();$('fsShareFeedback').classList.remove('visible');revealFullControl();
 };
 $('fsShuffleOptions').addEventListener('focus',revealFullControl);
 for(const button of $('fsShufflePanel').querySelectorAll('[data-shuffle-axis]')){
  button.addEventListener('focus',revealFullControl);
  button.onclick=()=>{
   if(gifExporting)return;
   const axis=button.dataset.shuffleAxis;
   if(shuffleTargets.has(axis)){
    if(shuffleTargets.size===1){button.animate?.([{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:180});return}
    shuffleTargets.delete(axis);
   }else shuffleTargets.add(axis);
   if(fullShuffle)resetFullShuffle();
   syncFullShuffle();revealFullControl();
  };
 }
 stage.addEventListener('pointerdown',e=>{if(!$('fsShufflePanel').hidden&&!e.target.closest('#fsShufflePanel,#fsShuffleOptions'))closeShufflePanel()});
 syncFullShuffle();
}
