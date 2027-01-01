'use strict';
// UI only: renderer and state remain owned by app.js. Visual previews use the
// same thumbnail renderer as the catalogue, lazily and one request at a time.
let labUIReady=false,labPanel=null,labTrigger=null,labGridKey='',labPreviewFrame=null,labPreviewReady=false,labPreviewQueue=[],labPreviewJob=null,labPreviewTimer=null,labPreviewSeq=0;
const labPreviewCache=new Map();
const labPanelTitles={direction:'Art Direction',word:'文字',effect:'表現',structure:'構成',colors:'配色',background:'背景',format:'媒体',shuffle:'ランダム送りの対象'};
const labUnique=xs=>[...new Set(xs)];
const labProfile=()=>ArtDirection.byId.get(labArtMode==='random'?labArtCurrent:labArtMode);
function labSelect(id,value){const el=$(id);el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));dirty=true;if(!playing)render()}
function labChoice(root,label,value,active,visual,action,kind=''){
 const b=document.createElement('button');b.type='button';b.className='lab-choice '+(kind?'lab-choice-'+kind:'');b.dataset.value=value;b.setAttribute('aria-pressed',String(active));b.title=label;
 const v=document.createElement('span');v.className='lab-choice-visual';v.style.background=visual.bg||bg();v.style.color=visual.ink||ink();v.textContent=visual.text??word().slice(0,6);if(visual.font)v.style.fontFamily=visual.font;
 const l=document.createElement('span');l.className='lab-choice-label';l.textContent=label;b.append(v,l);b.onclick=()=>{if(!gifExporting)action()};root.append(b);return v;
}
function labPreview(el,opts){
 const state={type:'typography-preview',text:word(),subtitle:subtitleText(),font:$('font').value,weight:$('weight').value,ink:ink(),bg:bg(),spots:artSpots,size:Number($('size').value),time:.8,seed:321,typography:'original',layout:'original',background:{id:'plain'},...opts};
 const key=JSON.stringify(state),cached=labPreviewCache.get(key);
 if(cached){labPreviewImage(el,cached);return}
 labPreviewQueue.push({el,state,key});labPreviewPump()
}
function labPreviewImage(el,src){const img=new Image();img.alt='';img.src=src;el.replaceChildren(img)}
function labPreviewPump(){
 if(!labPreviewQueue.length||labPreviewJob)return;
 if(!labPreviewFrame){
  const frame=document.createElement('iframe');frame.title='技法プレビュー生成';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.style.cssText='position:fixed;left:-10000px;top:0;width:640px;height:400px;visibility:hidden;pointer-events:none';const src=new URL(location.href);src.search='?thumbnail=1&v=15435b2a';src.hash='';frame.src=src.href;labPreviewFrame=frame;document.body.append(frame);return
 }
 if(!labPreviewReady)return;
 let job;while(labPreviewQueue.length){job=labPreviewQueue.shift();if(job.el.isConnected)break;job=null}if(!job)return;
 job.requestId='lab-'+(++labPreviewSeq);labPreviewJob=job;
 labPreviewFrame.contentWindow.postMessage({...job.state,requestId:job.requestId},location.protocol==='file:'?'*':location.origin);
 labPreviewTimer=setTimeout(()=>{labPreviewJob=null;labPreviewPump()},3500)
}
function labPreviewReceive(e){
 if(e.source!==labPreviewFrame?.contentWindow||(location.protocol!=='file:'&&e.origin!==location.origin))return;
 if(e.data?.type==='typography-preview-ready'){labPreviewReady=true;labPreviewPump();return}
 const job=labPreviewJob;if(e.data?.type!=='typography-preview-result'||!job||e.data.requestId!==job.requestId)return;
 clearTimeout(labPreviewTimer);labPreviewJob=null;
 if(typeof e.data.image==='string'&&e.data.image.startsWith('data:image/')){labPreviewCache.set(job.key,e.data.image);if(labPreviewCache.size>100)labPreviewCache.delete(labPreviewCache.keys().next().value);if(job.el.isConnected)labPreviewImage(job.el,e.data.image)}
 labPreviewPump()
}
function labGrid(id){const el=$(id);el.replaceChildren();return el}
// The enlarged character, shown only for the compositions which have one.
function labRenderLeads(){
 const root=labGrid('labLeadChoices'),leads=artLeadTechs.has(mode+1)?artLeadOptions(word()):[];
 root.hidden=$('labLeadHeading').hidden=leads.length<2;if(root.hidden)return;
 const current=artLeadGlyph(word(),artLead)?artLead:1;
 for(const {n,glyph} of leads)labChoice(root,n+'字目',n,n===current,{text:glyph,font:$('font').value},()=>{
  artLead=n===1?0:n;dirty=true;if(!playing)render();syncShareUrl();
  root.querySelector('[data-value="'+n+'"]')?.focus();
 },'lead');
}
function labRenderChoices(){
 if(!labPanel)return;
 const profile=labProfile(),colors=artStudyColors[profile?.id],sample=word().slice(0,6)||'Aa';
 const key=JSON.stringify([labPanel,profile?.id,mode,typographyMode,layoutMode,$('font').value,$('weight').value,$('size').value,ink(),bg(),word(),subtitleText(),artLead]);
 if(labGridKey===key)return;labGridKey=key;labPreviewQueue=[];
 if(labPanel==='direction'){
  const root=labGrid('labDirectionChoices');const rule=$('labDirectionRule');rule.replaceChildren();if(profile?.rule){for(const [key,label] of [['intent','意図'],['composition','構成'],['type','文字'],['color','配色'],['surface','質感'],['avoid','避ける表現'],['input','入力と操作']]){if(!profile.rule[key])continue;const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=profile.rule[key];rule.append(dt,dd)}}
  for(const [id,gridId] of [['swiss','labSwissStyles'],['pop-art','labPopStyles'],[colors?profile.id:null,'labStudyStyles']]){
   const styles=labGrid(gridId);styles.hidden=!id||profile?.id!==id;$(gridId+'Heading').hidden=styles.hidden;
   if(styles.hidden)continue;
   if(colors)$(gridId+'Heading').textContent=profile.name+' の構図';
   const current=labArtState(shuffleSnapshot()),registry=labArtRegistry();
   profile.rule.recipes.forEach(([tech,layout],i)=>{
    const active=mode+1===tech&&layoutMode===layout;
    const axes=id==='swiss'||colors?['tech','typography','layout','params']:ArtDirection.allAxes;
    const s=active&&(id==='swiss'||colors)?current:ArtDirection.generate(current,registry,id,{axes,random:()=>.41,recipeIndex:i});
    const el=labChoice(styles,modes[tech-1][0],tech,active,{text:sample,ink:s.ink,bg:s.bg},()=>labArtApply(id,i));
    labPreview(el,{id:s.tech,font:s.font,weight:s.weight,size:s.size,ink:s.ink,bg:s.bg,spots:s.spots,lead:s.lead,typography:s.typography,layout:s.layout,background:{id:s.background,strength:s.bgStrength,scale:s.bgScale,motion:s.bgMotion},params:[s.a,s.b],seed:s.seed});
   });
  }
  const current=labArtState(shuffleSnapshot()),registry=labArtRegistry();
  for(const p of ArtDirection.activeProfiles){
   const recipeIndex=p.id==='swiss'?swissFormatIndex[currentFormat.id]??2:0;
   const s=ArtDirection.generate(current,registry,p.id,{recipeIndex,random:()=>.41});
   const el=labChoice(root,p.name,p.id,profile?.id===p.id,{text:sample,bg:s.bg,ink:s.ink},()=>labArtApply(p.id),'direction');
   labPreview(el,{id:s.tech,font:s.font,weight:s.weight,size:s.size,ink:s.ink,bg:s.bg,spots:s.spots,typography:s.typography,layout:s.layout,background:{id:s.background,strength:s.bgStrength,scale:s.bgScale,motion:s.bgMotion},params:[s.a,s.b],seed:s.seed});
  }
 }else if(labPanel==='word'){
  labRenderLeads();
  const root=labGrid('labFontChoices'),options=[...$('font').options].filter(o=>!o.disabled);
  const available=options.map(o=>o.value),recommended=ArtDirection.fontChoices(profile,word(),available);
  const ids=labUnique([$('font').value,...recommended,...japaneseDisplayFonts.map(row=>row[0]),...available]).filter(id=>available.includes(id)).slice(0,12);
  for(const id of ids){const o=options.find(o=>o.value===id);if(o)labChoice(root,o.textContent,id,id===$('font').value,{text:sample,font:id},()=>labSelect('font',id),'font')}
 }else if(labPanel==='effect'){
  const root=labGrid('labEffectChoices'),ids=colors||['pop-art','swiss'].includes(profile?.id)?labUnique([...profile.effects,mode+1]):labUnique([...(profile?.effects||[]),mode+1,1285,13,33,47,62,74,1290,1310]).filter(id=>modes[id-1]).slice(0,Math.max(9,profile?.effects.length||0));
  for(const id of ids){
   const swiss=ArtDirection.byId.get('swiss').rule.recipes.find(r=>r[0]===id);
   const layout=swiss&&layoutMode.startsWith('swiss-')?swiss[1]:layoutMode;
   // The one which draws the whole page takes no lettering of the other three.
   const type=swiss&&artPageTechs.has(id)&&typographyMode.startsWith('swiss-')?swiss[2]:typographyMode;
   const el=labChoice(root,modes[id-1][0],id,mode+1===id,{text:sample},()=>{
    if(layout!==layoutMode||type!==typographyMode)setArrangement(type,layout);
    selectMode(id-1)
   });
   labPreview(el,{id,typography:type,layout})
  }
 }else if(labPanel==='structure'){
  for(const [rootId,rows,ids,current,selectId,axis] of [['labTypographyChoices',typographyPresets,labUnique([...(profile?.typography||[]),typographyMode,...recommendedTypographyIds]),typographyMode,'typographyPreset','typography'],['labLayoutChoices',layoutPresets,labUnique([...(profile?.layouts||[]),layoutMode,...recommendedLayoutIds]),layoutMode,'layoutPreset','layout']]){
   const root=labGrid(rootId);
   // Keep every option visible, but only those the page composition accepts usable.
   for(const option of $(selectId).options)option.disabled=option.value!==current&&!arrangementFits(axis,option.value);
   $('labStructureNote').hidden=arrangementFits('layout','grid');
   for(const id of ids.slice(0,9)){const row=rows.find(r=>r[0]===id);if(!row)continue;const el=labChoice(root,row[1],id,id===current,{text:sample},()=>labSelect(selectId,id));
    el.parentElement.disabled=id!==current&&!arrangementFits(axis,id);
    if(id.startsWith('swiss-')){
     const swiss=ArtDirection.byId.get('swiss'),r=swiss.rule.recipes.find(r=>r[1]===(axis==='layout'?id:layoutMode))||swiss.rule.recipes[0];
     labPreview(el,{id:r[0],typography:typographyMode,layout:r[1],[axis]:id});
    }else labPreview(el,{id:id.startsWith('pop-')?1311:1285,[axis]:id})}
  }
 }else if(labPanel==='colors'){
  const root=labGrid('labPaletteChoices'),pairs=[...(profile?.palettes||[]).map(([f,b],i)=>[paletteRows.find(r=>r[1]===f&&r[2]===b)?.[0]||'方向性 '+(i+1),f,b]),['現在の配色',ink(),bg()],...paletteGroups.flatMap(([,r])=>r.slice(0,2))],seen=new Set();
  for(const [name,f,b] of pairs){const id=f+'|'+b;if(seen.has(id))continue;seen.add(id);const v=labChoice(root,name,id,f===ink()&&b===bg(),{text:'Aa',ink:f,bg:b},()=>{applyPalette(f,b);dirty=true;syncShareUrl()});const role=swissPalettes.find(r=>r[1]===f&&r[2]===b)??popPalettes.find(r=>r[1]===f&&r[2]===b)??(colors&&[name,...colors.find(r=>r[0]===f&&r[1]===b)]);if(role){const swatches=document.createElement('span');swatches.className='lab-pop-roles';swatches.title=colors?'主文字・地色・特色1・特色2':role.length===4?'主文字・地色・強調色':'主文字・地色・特色・紙白・濃色インク';for(const color of role.slice(1)){const chip=document.createElement('i');chip.style.background=color;swatches.append(chip)}v.after(swatches)}if(seen.size>=(profile?.id==='pop-art'?8:profile?.id==='swiss'?swissPalettes.length:colors?.length||12))break}
 }
}
function labUIRefresh(){
 if(!labUIReady)return;
 const p=labProfile();$('labDirectionSwatch').dataset.direction=p?.id||'';$('labDirectionLabel').textContent=p?.name||(labArtMode==='random'?'ランダム':'自由');$('labDirectionSwatch').style.background=p?.palettes[0][1]||'';$('labDirectionSwatch').style.color=p?.palettes[0][0]||'';
 const textOf=id=>$(id).selectedOptions[0]?.textContent||'';
 const summaries={word:word(),effect:modes[mode][0],structure:textOf('layoutPreset'),colors:textOf('palette')||'カスタム',background:backgroundRows.find(r=>r.id===currentBackground.id)?.name,format:formatById.get(currentFormat.id)?.[1]};
 for(const [id,label] of Object.entries(summaries))$('labSummary-'+id).textContent=label||'';
 labRenderChoices()
}
function labUISyncShuffle(){
 if(!labUIReady)return;
 $('labShuffle').setAttribute('aria-pressed',String(fullShuffle));for(const b of $('labShuffleTargets').children)b.setAttribute('aria-pressed',String(shuffleTargets.has(b.dataset.labShuffleAxis)))
}
function labCloseEditor(focus=false){
 if(!labPanel)return;labPanel=null;labGridKey='';labPreviewQueue=[];$('labEditor').hidden=true;backgroundPicker.close();
 document.querySelectorAll('[data-lab-panel]').forEach(b=>b.setAttribute('aria-expanded','false'));
 if(focus)labTrigger?.focus();labTrigger=null
}
function labOpenPanel(key,trigger){
 if(gifExporting)return;if(labPanel===key){labCloseEditor();return}labCloseEditor();labPanel=key;labTrigger=trigger;labGridKey='';
 $('labEditorTitle').textContent=labPanelTitles[key];$('labEditor').hidden=false;
 document.querySelectorAll('[data-lab-section]').forEach(s=>s.hidden=s.dataset.labSection!==key);
 document.querySelectorAll('[data-lab-panel]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.labPanel===key)));
 if(key==='background'){backgroundPicker.recommend(labProfile()?.backgrounds||[]);backgroundPicker.open();}if(key==='format')$('formatPicker').open=true;
 $('labEditor').querySelector('.lab-editor-body').scrollTop=0;labUIRefresh()
}
function initLabUI(){
 labUIReady=true;$('labAllTech').addEventListener('toggle',()=>{if($('labAllTech').open)buildList()});window.addEventListener('message',labPreviewReceive);
 document.querySelectorAll('[data-lab-panel]').forEach(b=>b.addEventListener('click',()=>labOpenPanel(b.dataset.labPanel,b)));
 $('labCloseEditor').onclick=()=>labCloseEditor(true);
 $('labShuffle').onclick=()=>$('fsShuffle').click();
 for(const [axis,label] of Object.entries(shuffleAxes)){const b=document.createElement('button');b.type='button';b.dataset.labShuffleAxis=axis;b.textContent=label;b.onclick=()=>$('fsShufflePanel').querySelector('[data-shuffle-axis="'+axis+'"]').click();$('labShuffleTargets').append(b)}
 $('labVariation').onclick=()=>{if(gifExporting)return;if(labArtMode!=='free'){labArtApply(labArtMode);return}if(!fullShuffle)$('fsShuffle').click();stepFullTechnique(1)};
 $('fullscreenToggle').addEventListener('click',()=>labCloseEditor(),true);
 document.addEventListener('pointerdown',e=>{if(labPanel&&!e.target.closest('#labEditor,[data-lab-panel],.lab-topline,.toolbar,.site-actions'))labCloseEditor();if($('labSaveMenu').open&&!gifExporting&&!e.target.closest('#labSaveMenu'))$('labSaveMenu').open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&labPanel&&!isStageFull()){e.preventDefault();labCloseEditor(true)}});
 $('labSaveMenu').querySelector('summary').addEventListener('click',e=>{if(gifExporting)e.preventDefault()});
 $('save').addEventListener('click',()=>{$('labSaveMenu').open=false});
 labUISyncShuffle();labUIRefresh()
}
