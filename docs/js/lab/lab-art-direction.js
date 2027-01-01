'use strict';
let labArtMode='free',labArtCurrent=null,labArtControl=null;
function labArtRegistry(){return {effects:modes,fonts:[...$('font').options].filter(o=>!o.disabled&&o.id!=='customFontOption').map(o=>[o.value,o.textContent]),layouts:layoutPresets,typography:typographyPresets,backgrounds:backgroundRows}}
function labArtParams(){return labArtMode==='free'?{}:{artMode:labArtMode,...(labArtCurrent?{artDirection:labArtCurrent}:{})}}
function labArtSync(){labArtControl?.sync(labArtMode,labArtCurrent)}
function labArtRestore(params){labArtMode=ArtDirection.validMode(params.get('artMode'));labArtCurrent=(labArtMode==='random'||labArtMode===params.get('artDirection'))&&ArtDirection.byId.has(params.get('artDirection'))?params.get('artDirection'):null;labArtSync()}
function labArtState(snapshot){
 return {tech:snapshot.mode+1,text:word(),font:snapshot.font,weight:String(snapshot.weight??$('weight').value),size:Number(snapshot.size??$('size').value),typography:snapshot.typography,layout:snapshot.layout,ink:snapshot.ink,bg:snapshot.bg,...(snapshot.spots?{spots:snapshot.spots}:{}),...(snapshot.lead?{lead:snapshot.lead}:{}),background:snapshot.background.id,bgStrength:snapshot.background.strength,bgScale:snapshot.background.scale,bgMotion:snapshot.background.motion,a:snapshot.params[0],b:snapshot.params[1],seed:snapshot.seed,artDirection:snapshot.artDirection??labArtCurrent};
}
function labArtConstrain(snapshot,axes,options={}){
 if(labArtMode==='free')return snapshot;
 const s=ArtDirection.generate(labArtState(snapshot),labArtRegistry(),labArtMode,{axes,...options});
 if(s.tech!==snapshot.mode+1&&labArtMode!=='random'&&!axes.includes('params'))[s.a,s.b]=values[s.tech-1];
 const background={...snapshot.background,id:s.background,strength:s.bgStrength,scale:s.bgScale,motion:s.bgMotion};if(!musicBackgroundIds.has(background.id))delete background.signal;if(!albumBackgroundIds.has(background.id))delete background.tone;
 const {lead,...rest}=snapshot;
 return {...ArtDirection.withSpots(rest,s.spots),...(s.lead?{lead:s.lead}:{}),mode:s.tech-1,typography:s.typography,layout:s.layout,font:s.font,weight:s.weight,size:s.size,ink:s.ink,bg:s.bg,background,params:[s.a,s.b],seed:s.seed,artDirection:s.artDirection};
}
function labArtApply(modeChoice,recipeIndex){
 if(gifExporting){labArtSync();return}
 labArtMode=ArtDirection.validMode(modeChoice);
 if(labArtMode==='free'){labArtCurrent=null;labArtSync();syncShareUrl();resetFullShuffle();return}
 if(labArtMode==='swiss'&&labArtCurrent!=='swiss'&&!Number.isInteger(recipeIndex)){
  recipeIndex=swissFormatIndex[currentFormat.id]??2;
 }
 const study=!!artStudyColors[labArtMode];
 if(study&&labArtCurrent!==labArtMode&&!Number.isInteger(recipeIndex))recipeIndex=0;
 const options=Number.isInteger(recipeIndex)?{recipeIndex,...(labArtMode==='swiss'||study?{random:()=>.41}:{})}:{};
 // Compare compositions using the current font and colours. Variation stays random.
 const axes=(labArtMode==='swiss'||study)&&labArtCurrent===labArtMode&&Number.isInteger(recipeIndex)?['tech','typography','layout','params']:ArtDirection.allAxes;
 const next=labArtConstrain(shuffleSnapshot(),axes,options);next.time=.8;
 applyShuffleSnapshot(next);resetFullShuffle();labArtSync();syncShareUrl();
}
function initLabArtDirection(){
 const el=$('labArtDirection');labArtControl=ArtDirection.mount(el,labArtMode,labArtApply,labArtApply);labArtSync();
}
