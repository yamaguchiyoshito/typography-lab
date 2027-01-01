'use strict';
// The single choice offered on screen. Behind it, a direction (art-directions.js)
// refers to a look (art-looks.js) and to compositions (art-compositions.js), and
// art-select.js picks one artwork. Direction and technique IDs stay stable.
const ArtDirection=(()=>{
 const groups=artDirectionGroups;
 const unique=values=>[...new Set(values)];
 const activeProfiles=artDirections.map(({look:lookId,compositions:ids,...direction})=>{
  const look=artLooks[lookId],compositions=ids.map(id=>artCompositions.get(id));
  if(!look||compositions.includes(undefined))throw Error('Incomplete Art Direction '+direction.id);
  const {id,name,group,example,collection,...rule}=direction,weights=look.weights.map(Number),{ja,latin}=look.fonts;
  // The Lab and the catalog read the wording and the arrangement as one rule.
  rule.fontGuide='和文 '+ja.join(' / ')+'。欧文 '+latin.join(' / ')+'。';
  rule.recipes=compositions.map(c=>[c.tech,c.layout,c.typography,c.background]);
  return {id,name,group,example,collection,rule,description:rule.intent,compositions,
   fonts:look.fonts,weights:look.weights,palettes:look.colors.map(row=>row.slice(0,2)),
   effects:unique(compositions.map(c=>c.tech)),layouts:unique(compositions.map(c=>c.layout)),
   typography:unique(compositions.map(c=>c.typography)),backgrounds:unique(compositions.map(c=>c.background)),
   maxBg:Math.max(...compositions.map(c=>c.maxBg)),range:[Math.min(...weights),Math.max(...weights),...look.size]};
 });
 const profiles=[...activeProfiles,...retiredArtDirections.map(({look,...p})=>({...p,fonts:artLooks[look].fonts}))];
 const byId=new Map(profiles.map(p=>[p.id,p]));
 const validMode=v=>v==='random'||byId.has(v)?v:'free';
 const lookOfTech=new Map(artDirections.flatMap(d=>d.compositions.map(id=>[artCompositions.get(id).tech,d.look])).filter(([tech])=>artPageTechs.has(tech)));
 // A general technique belongs to no look by itself. It carries the accents of
 // the direction which uses it, so the next page composition still has them.
 const lookOf=(tech,direction)=>lookOfTech.get(tech)||artDirections.find(d=>d.id===direction&&artStudyColors[d.look]&&d.compositions.some(id=>artCompositions.get(id).tech===tech))?.look;
 const spotsOf=s=>validArtSpots(s.spots)||artLookSpots(lookOf(s.tech,s.artDirection),s.ink,s.bg);
 const withSpots=({spots,...s},value)=>value?{...s,spots:value}:s;
 // Two ways to change ink and ground: recolour keeps the accents in use,
 // copyColours takes over every colour of another state.
 const recolour=(s,ink,bg)=>withSpots({...s,ink,bg},holdArtSpots(lookOf(s.tech,s.artDirection),[s.ink,s.bg,s.spots],ink,bg));
 const copyColours=(s,from)=>withSpots({...s,ink:from.ink,bg:from.bg},from.spots);
 const {allAxes,contrast,fontChoices,suitsTitle}=ArtSelection;
 const generate=(state,reg,mode,options)=>ArtSelection.generate({activeProfiles,byId},state,reg,validMode(mode),options);
 // A compact common selector. The live artwork itself is the authoritative preview.
 function mount(root,initial,onChange,onGenerate){
   const select=root.querySelector('select'),modes=root.querySelectorAll('[data-art-mode]'),preview=root.querySelector('.art-swatch'),desc=root.querySelector('.art-description');
   for(const group of groups){const members=activeProfiles.filter(p=>p.group===group);if(!members.length)continue;const opt=document.createElement('optgroup');opt.label=group;for(const p of members){const o=document.createElement('option');o.value=p.id;o.textContent=p.name;opt.append(o)}select.append(opt)}
   let mode=validMode(initial),fixed=byId.has(mode)?mode:'pop-art',active=null;
   function addLegacy(id){if(!byId.has(id)||activeProfiles.some(p=>p.id===id)||[...select.options].some(o=>o.value===id))return;let o=document.createElement('option');o.value=id;o.textContent=byId.get(id).name+'（旧方向性）';select.append(o)}
   addLegacy(fixed);
   // While the direction changes with every work the list names the one on show, and
   // to fix it is to stay with that one.
   function sync(value=mode,actual=active){mode=validMode(value);active=actual;if(byId.has(mode)){fixed=mode;addLegacy(fixed)}select.value=mode==='random'&&activeProfiles.some(p=>p.id===active)?active:fixed;select.disabled=mode==='free'||mode==='random';modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.artMode===(mode==='free'||mode==='random'?mode:'fixed'))));const p=byId.get(mode==='random'?actual:mode);preview.style.background=p?.palettes[0][1]||'';preview.style.color=p?.palettes[0][0]||'';preview.style.fontWeight=p?.range[1]||700;desc.textContent=p?p.name+' · '+p.description:mode==='random'?'作品ごとに'+activeProfiles.length+'方向性を切り替え':'既存の技法と設定を自由に使用';root.querySelector('[data-art-generate]').disabled=mode==='free'}
   for(const b of modes)b.onclick=()=>{const m=b.dataset.artMode==='fixed'?select.value:b.dataset.artMode;sync(m);onChange(m)};
   select.onchange=()=>{sync(select.value);onChange(select.value)};
   root.querySelector('[data-art-generate]').onclick=()=>onGenerate(mode);
   sync();return {sync};
 }
 return {profiles,activeProfiles,groups,byId,validMode,generate,mount,allAxes,contrast,fontChoices,accepts:artAccepts,suitsTitle,lookOf,spotsOf,withSpots,recolour,copyColours};
})();
