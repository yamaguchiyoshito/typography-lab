'use strict';
const ge=id=>document.getElementById(id), galleryFontValues=[...ge('font').options].map(o=>o.value),galleryPalettes=paletteGroups.flatMap(([,rows])=>rows);
const galleryNormalize=r=>normalizeRecipe(r,galleryFontValues);
const goptions=(node,rows)=>node.replaceChildren(...rows.map(([v,n])=>{let o=document.createElement('option');o.value=v;o.textContent=n;return o}));
const gnotice=message=>{ge('galleryNotice').textContent=message;clearTimeout(gnoticeTimer);gnoticeTimer=setTimeout(()=>ge('galleryNotice').textContent='',3500)};
let evoPicking=false,evolutionMode=false,evoStates=[],evoCursor=-1,evoSeed=321,evoRoots=[],previousGeneration=null,gnoticeTimer=0,group='all',generated=[],basis=copy(presets[0]),customBasis=null,activeGeneration=null,gpuGallery=null,rendering=false,epoch=0,renderQueue=[],galleryObserver=null;
const previewCache=new Map(), MAX_GENERATED=240, gwait=()=>new Promise(r=>setTimeout(r,0));
const recipeSignature=compositionRecipeSignature;
function savedRecipes(){return getFavorites().flatMap(raw=>{try{return [galleryNormalize(raw)]}catch{return []}})}
function recipeHref(r){return './composition.html#'+new URLSearchParams({recipe:JSON.stringify(r)})}
function updateTemplates(preferred){
 const selected=preferred??ge('template').value;const rows=presets.map((p,i)=>['p'+i,p.name]);if(customBasis)rows.unshift(['custom','現在の基準：'+customBasis.name]);
 savedRecipes().forEach((p,i)=>rows.push(['f'+i,'★ '+p.name]));goptions(ge('template'),rows);
 ge('template').value=rows.some(([v])=>v===selected)?selected:rows[0][0];
}
function getTemplate(){const v=ge('template').value;if(v==='custom'&&customBasis)return copy(customBasis);if(v.startsWith('f'))return copy(savedRecipes()[Number(v.slice(1))]||presets[0]);return copy(presets[Number(v.slice(1))]||presets[0])}
function setTemplate(r){customBasis=copy(r);updateTemplates('custom');ge('galleryText').value=r.text;ge('galleryFont').value='';ge('galleryPalette').value='template';invalidateGeneration();syncBasisCards();gnotice('基準レシピを変更しました')}
try{const raw=new URLSearchParams(location.hash.slice(1)).get('recipe');if(raw)customBasis=galleryNormalize(JSON.parse(raw))}catch{gnotice('共有レシピを読み込めませんでした')}
goptions(ge('family'),[['','全30演算'],...[...new Set(compositionOperators.map(o=>o[2]))].map(c=>[c,c])]);
goptions(ge('galleryPalette'),[['template','基準レシピの配色'],['random','ランダム配色'],...galleryPalettes.map(([n,f,b])=>[f+'|'+b,n])]);
updateTemplates(customBasis?'custom':'p0');if(customBasis)ge('galleryText').value=customBasis.text;else ge('galleryText').value=presets[0].text;

function syncGeneratorUI(){
 const kind=ge('variation').value,pal=ge('galleryPalette').value;
 for(const b of document.querySelectorAll('[data-variation]'))b.setAttribute('aria-pressed',String(b.dataset.variation===kind));
 for(const b of ge('gallerySwatches').children){b.setAttribute('aria-pressed',String(b.dataset.palette===pal));b.disabled=b.dataset.palette==='random'&&kind!=='all'}
 ge('generate').textContent=ge('batch').value+'件生成';
}
function syncBasisCards(){
 const key=recipeSignature(getTemplate());
 for(const {card,r} of currentCards.values()){const selected=recipeSignature(r)===key;card.classList.toggle('is-basis',selected);const b=card.querySelector('[data-basis]');if(!b)continue;b.setAttribute('aria-pressed',String(selected));b.textContent=selected?'✓ 基準':'基準にする'}
}
for(const b of document.querySelectorAll('[data-variation]'))b.onclick=()=>{ge('variation').value=b.dataset.variation;invalidateGeneration()};
for(const [value,name,fg,bg] of [['template','基準色'],['random','ランダム色'],...[0,1,8,16,18,24,26,32,40].map(i=>{const [n,f,b]=galleryPalettes[i];return [f+'|'+b,n,f,b]})]){
 const b=document.createElement('button');b.type='button';b.dataset.palette=value;b.title=name;b.setAttribute('aria-label',name);b.textContent=fg?'字':name;if(fg){b.className='swatch';b.style.setProperty('--swatch-ink',fg);b.style.setProperty('--swatch-bg',bg)}b.onclick=()=>{ge('galleryPalette').value=value;invalidateGeneration()};ge('gallerySwatches').append(b)
}

function configSnapshot(){
 const ref=getTemplate(),kind=ge('variation').value,pal=ge('galleryPalette').value;
 ref.text=Array.from(ge('galleryText').value).slice(0,32).join('');
 if(ge('galleryFont').value)ref.font=ge('galleryFont').value;
 if(pal.includes('|'))[ref.ink,ref.bg]=pal.split('|');
 return {ref,config:{kind,count:Number(ge('operatorCount').value),family:ge('family').value,base:ge('basePolicy').value,colors:pal,palettes:galleryPalettes},seed:Math.max(0,Math.min(999999,Math.round(Number(ge('gallerySeed').value)||0)))};
}
function invalidateGeneration(){
 activeGeneration=null;ge('appendGenerated').disabled=true;
 ge('generationHint').textContent='条件を変更しました。「生成」で新しい結果を作成します。';
 const kind=ge('variation').value;
 ge('operatorCount').disabled=kind!=='all';ge('family').disabled=!['all','operators'].includes(kind);
 ge('basePolicy').disabled=kind!=='all';
 // Palette randomization is meaningful only for all; explicit palette still applies to reference.
 const randomOption=ge('galleryPalette').querySelector('option[value="random"]');
 randomOption.disabled=kind!=='all';if(kind!=='all'&&ge('galleryPalette').value==='random')ge('galleryPalette').value='template';
 syncGeneratorUI();
}
function generateBatch(append=false){
 previousGeneration={rows:generated.slice(),group};ge('undoGenerated').disabled=false;
 if(!append||!activeGeneration){generated=[];const c=configSnapshot();activeGeneration={...c,index:0,keys:new Set(),permutations:c.config.kind==='order'?compositionOrderPermutations(c.ref,compositionRng(c.seed)):null,exhausted:false}}
 const s=activeGeneration,goal=Math.min(MAX_GENERATED,generated.length+Number(ge('batch').value));
 let tries=0;
 while(generated.length<goal&&!s.exhausted&&tries++<1000){
  const id=s.index++;let r;
  if(s.permutations){if(id>=s.permutations.length){s.exhausted=true;break}r=copy(s.ref);r.stages=[r.stages[0],...copy(s.permutations[id])]}
  else r=randomizeComposition(s.ref,s.config,s.seed,id);
  const signature=recipeSignature(r);if(s.keys.has(signature))continue;s.keys.add(signature);
  r.name='探索 '+String(generated.length+1).padStart(3,'0')+' · '+stageName(r.stages[0]).replace(/^文字の/,'');
  generated.push(r);
 }
 ge('appendGenerated').disabled=s.exhausted||generated.length>=MAX_GENERATED||(s.permutations&&s.index>=s.permutations.length);
 ge('generationHint').textContent='シード '+s.seed+' · '+generated.length+'件生成'+(s.permutations?'（元の順序を除く異なる順序 '+s.permutations.length+'件）':generated.length===MAX_GENERATED?'（上限240件）':'')+(generated.length===0?' — 基準に2つ以上の異なる演算が必要です。':'');
 setGroup('generated');
}
function setGroup(key){group=key;for(const b of ge('galleryTabs').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.group===key));renderGallery()}
function allRows(){
 const rows=presets.map((r,i)=>({r,kind:'sample',key:'p'+i}));if(customBasis)rows.unshift({r:customBasis,kind:'sample',key:'custom'});
 const gen=generated.map((r,i)=>({r,kind:'generated',key:'g'+i})),favs=savedRecipes().map((r,i)=>({r,kind:'favorite',key:'f'+i}));
 if(group==='sample')return rows;if(group==='generated')return gen;if(group==='favorite')return favs;
 const used=new Set([...rows,...gen].map(x=>recipeSignature(x.r)));
 return [...rows,...gen,...favs.filter(x=>!used.has(recipeSignature(x.r)))];
}
function favoriteAction(r,remove=false){
 try{let fav=getFavorites(),key=recipeSignature(r),idx=fav.findIndex(x=>{try{return recipeSignature(galleryNormalize(x))===key}catch{return false}});
  if(remove){if(idx>=0)fav.splice(idx,1);else return}
  else {if(idx>=0){gnotice('すでにお気に入りにあります');return}if(fav.length>=40){gnotice('お気に入りは最大40件です。先に不要なレシピを削除してください');return}fav.push(copy(r))}
  localStorage.setItem(favoriteKey,JSON.stringify(fav));updateTemplates();renderGallery();gnotice(remove?'お気に入りを削除しました':'お気に入りに保存しました')
 }catch{gnotice('ブラウザの保存領域を利用できません')}
}
const currentCards=new Map();
function buildCard(row,favoriteKeys,time){
 const r=row.r,card=document.createElement('article');card.className='recipe-card';card.dataset.key=row.key;
 const art=document.createElement('a');art.className='recipe-art';art.href=recipeHref(r);art.target='_blank';art.rel='noopener';art.setAttribute('aria-label',r.name+'を合成実験室で開く');art.style.background=r.bg;art.style.color=r.ink;
 const loading=document.createElement('span');loading.className='pending';loading.textContent='画像を作成中…';art.append(loading);
 const content=document.createElement('div');content.className='recipe-content';const head=document.createElement('div');head.className='recipe-title';const name=document.createElement('h3');name.textContent=r.name;const badge=document.createElement('small');badge.textContent=(row.kind==='sample'?'サンプル':row.kind==='favorite'?'お気に入り':'生成')+' · '+r.stages.length+'段';head.append(name,badge);
 const pipeline=document.createElement('div');pipeline.className='pipeline';r.stages.forEach((s,i)=>{if(i){let arrow=document.createElement('i');arrow.textContent='→';pipeline.append(arrow)}let label=document.createElement('span');label.className=(i===0?'base':'')+(!s.enabled?' off':'');label.textContent=stageName(s)+(s.op==='layer'?'（レイヤー）':'');label.title='a '+s.a+' / b '+s.b+' / 強度 '+s.strength;pipeline.append(label)});
 const actions=document.createElement('div');actions.className='card-actions';const edit=document.createElement('a');edit.textContent='編集';edit.href=art.href;edit.target='_blank';edit.rel='noopener';
 const fav=document.createElement('button');const saved=favoriteKeys.has(recipeSignature(r));fav.textContent=saved?'★ 保存済み':'☆ 保存';fav.className=saved?'saved':'';fav.setAttribute('aria-label',(saved?'お気に入り削除：':'お気に入り保存：')+r.name);fav.onclick=()=>favoriteAction(r,saved);
 const ref=document.createElement('button');ref.textContent='基準にする';ref.dataset.basis='';ref.onclick=()=>setTemplate(r);
 const derive=document.createElement('button');derive.className='derive';derive.textContent='派生生成';derive.title='この表現を基準に新しい結果を生成';derive.onclick=()=>{setTemplate(r);generateBatch(false)};
 const explore=document.createElement('button');explore.textContent='探索';explore.title='この表現から進化的探索';explore.onclick=()=>switchEvolution(true,r);
 actions.append(derive,ref,fav,edit,explore);content.append(head,pipeline,actions);card.append(art,content);
 const cacheKey=recipeSignature(r)+'@'+time;currentCards.set(row.key,{card,art,r,cacheKey,done:false,error:false});
 return card;
}
// Only one preview is animated at a time; all other cards retain their comparison still.
let liveGPU=null,liveJob=null,liveRequest=0,liveFrame=-1,liveLast=0,liveWanted=null;
const LIVE_FPS=12,liveMotion=matchMedia('(prefers-reduced-motion: reduce)');
function liveButtonState(job,playing){
 const b=job.card.querySelector('.evo-play');if(!b)return;
 b.textContent=playing?'Ⅱ 停止':'▶ 動きを見る';b.setAttribute('aria-pressed',String(playing));
 const status=job.card.querySelector('.evo-motion-status');if(status)status.textContent=playing?'再生中 · 0.0秒':'静止プレビュー';
}
function stopLive(){
 cancelAnimationFrame(liveRequest);liveRequest=0;
 if(liveJob){liveJob.art.querySelector('.evo-live-canvas')?.remove();liveJob.card.classList.remove('is-playing');liveButtonState(liveJob,false)}
 liveJob=null;liveFrame=-1;
}
function drawLiveFrame(){
 if(!liveJob)return;
 const r=liveJob.r,n=liveFrame+1,max=r.duration*LIVE_FPS;
 if(n>=max||n===0){liveGPU.reset();liveFrame=0}else liveFrame=n;
 const clock=liveFrame/LIVE_FPS,source=s=>renderCompositionSource(r,s,compositionMapped(r,s,clock),720,450);
 liveGPU.draw(source(r.stages[0]),r.stages.slice(1),source,r.bg,s=>compositionMapped(r,s,clock));
 const canvas=liveJob.art.querySelector('.evo-live-canvas');if(canvas)canvas.getContext('2d').drawImage(liveGPU.canvas,0,0,canvas.width,canvas.height);
 const status=liveJob.card.querySelector('.evo-motion-status');if(status)status.textContent='再生中 · '+clock.toFixed(1)+' / '+r.duration+'秒';
}
function liveTick(now){
 if(!liveJob||!liveJob.card.isConnected){stopLive();return}
 try{if(now-liveLast>=1000/LIVE_FPS){liveLast=now;drawLiveFrame()}liveRequest=requestAnimationFrame(liveTick)}
 catch(e){stopLive();gnotice('動きのプレビューを表示できませんでした。編集画面で確認してください。')}
}
function startLive(job){
 if(!job?.done||job.error||!job.card.isConnected)return;
 stopLive();liveWanted=null;
 try{
  if(!liveGPU)liveGPU=new CompositionGPU(720,450);
  const c=document.createElement('canvas');c.className='evo-live-canvas';c.width=360;c.height=225;c.setAttribute('aria-hidden','true');job.art.append(c);
  liveJob=job;liveFrame=-1;liveLast=performance.now();job.card.classList.add('is-playing');liveButtonState(job,true);drawLiveFrame();liveRequest=requestAnimationFrame(liveTick);
 }catch(e){stopLive();gnotice('動きのプレビューを表示できませんでした。編集画面で確認してください。')}
}
function toggleLive(key){const job=currentCards.get(key);liveWanted=null;if(liveJob===job)stopLive();else startLive(job)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){liveWanted=null;stopLive()}});
function applyPreview(job,data){
 const img=document.createElement('img');img.alt=job.r.name+'の合成描画';img.src=data;job.art.replaceChildren(img);if(job.art.tagName==='BUTTON')job.art.disabled=false;const choose=job.card.querySelector('.evo-select');if(choose)choose.disabled=false;job.card.dataset.rendered='true';job.done=true;const play=job.card.querySelector('.evo-play');if(play)play.disabled=false;if(liveWanted===job.card.dataset.key&&!document.hidden)startLive(job);
}
function progress(){const cards=[...currentCards.values()];if(evolutionMode&&!evoPicking){const next=cards.filter(c=>c.card.dataset.key.startsWith('evo-')&&!['evo-parent','evo-previous'].includes(c.card.dataset.key)),ready=next.filter(c=>c.done&&!c.error).length,failed=next.filter(c=>c.error).length;ge('evoGenerationMessage').textContent=ready+failed===next.length?'新しい表現が'+ready+'種類できました。'+(failed?'（'+failed+'枚は描画エラー）':'静止プレビューまたは動きを確認し、次の表現を選べます。'):'新しい表現を作成中：'+ready+' / '+next.length+'種類'+(failed?'（'+failed+'枚は描画エラー）':'');}ge('renderCount').textContent=cards.length?'描画 '+cards.filter(x=>x.done&&!x.error).length+' / '+cards.length+(cards.some(x=>x.error)?' · エラー '+cards.filter(x=>x.error).length:''):''}
function evoCurrent(){return evoStates[evoCursor]}
function evoBuild(parent,distance='medium',colors=false,seed=++evoSeed){
 const candidates=compositionEvolutionCandidates(parent,{distance,colors,palettes:galleryPalettes},seed);candidates.forEach((v,i)=>{v.recipe.name='候補 '+(i+1)+' · '+v.label+' · '+stageName(v.recipe.stages[0]).replace(/^文字の/,'')});return {parent:copy(parent),distance,colors,seed,candidates}
}
function evoRootsRefresh(){
 evoRoots=[...presets,...savedRecipes()];
 const current=evoCurrent()?.parent;if(current&&!evoRoots.some(r=>recipeSignature(r)===recipeSignature(current)))evoRoots.unshift(current);
 goptions(ge('evoStart'),evoRoots.map((r,i)=>[i,r.name]));
 const at=evoRoots.findIndex(r=>current&&recipeSignature(r)===recipeSignature(current));ge('evoStart').value=String(Math.max(at,0));
}
function evoStartFrom(parent){
 evoPicking=false;evoStates=[evoBuild(parent)];evoCursor=0;evoRootsRefresh();renderGallery();focusEvoAction();
}
function evoChoose(i){
 const state=evoCurrent(),candidate=state?.candidates[i];if(!candidate)return;
 const next=copy(candidate.recipe);next.name='探索 '+String(evoCursor+2).padStart(2,'0')+' · '+stageName(next.stages[0]).replace(/^文字の/,'');
 evoStates.splice(evoCursor+1);evoStates.push({...evoBuild(next,state.distance,state.colors),fromCandidate:i+1});evoCursor++;
 // Keep recent history bounded without losing the current branch.
 if(evoStates.length>40){evoStates.shift();evoCursor--}
 evoRootsRefresh();renderGallery();focusEvoAction();
}
function focusEvoAction(){const h=ge('evoActionTitle');h.focus({preventScroll:true});if(h.getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:'instant'})}
function evoUpdate(distance,colors,parent=evoCurrent().parent){
 evoStates.splice(evoCursor+1);evoStates[evoCursor]={...evoBuild(parent,distance,colors),fromCandidate:evoCurrent().fromCandidate};renderGallery();
}
function switchEvolution(on,parent=null){
 evolutionMode=on;document.body.classList.toggle('evolution-mode',on);
 ge('modeEvolution').setAttribute('aria-pressed',String(on));ge('modeGallery').setAttribute('aria-pressed',String(!on));
 document.querySelector('.generator').hidden=on;document.querySelector('.gallery-toolbar').hidden=on;ge('evoLayoutControls').hidden=!on;ge('evolutionControls').hidden=!on;ge('evoParent').hidden=!on;ge('evoCandidateHeading').hidden=!on;
 const url=new URL(location.href);if(on)url.searchParams.set('mode','evolve');else url.searchParams.delete('mode');try{history.replaceState(null,'',url.href)}catch{}
 if(on&&parent)evoStartFrom(parent);else {if(on&&!evoCurrent())evoPicking=true;renderGallery()}
}
function syncEvoUI(){
 const state=evoCurrent();if(!state)return;
 for(const b of document.querySelectorAll('[data-distance]'))b.setAttribute('aria-pressed',String(b.dataset.distance===state.distance));
 ge('evoTime').value=ge('previewTime').value;ge('evoColors').checked=state.colors;ge('evoText').value=state.parent.text;
 ge('evoBack').disabled=evoCursor===0;ge('evoForward').disabled=evoCursor>=evoStates.length-1;
 ge('evoActionTitle').textContent='選んだ表現から、新しい6種類を作ります。';ge('evoStatus').textContent='作ったものは動く文字表現です。基準と、新しく生成した作品を比較できます。「動きを見る」で再生できます。';
 const trail=ge('evoTrail');trail.replaceChildren();
 evoStates.forEach((v,i)=>{if(i){const arrow=document.createElement('span');arrow.textContent='›';trail.append(arrow)}const b=document.createElement('button');b.textContent=String(i+1);b.title=v.parent.name;b.setAttribute('aria-label','世代 '+(i+1)+'：'+v.parent.name);b.setAttribute('aria-pressed',String(i===evoCursor));b.onclick=()=>{evoCursor=i;evoRootsRefresh();renderGallery()};trail.append(b)});
}
function buildEvoCard(r,key,label,isParent,favKeys,time,index,isStarter=false,changes=[]){
 const card=document.createElement('article');card.className='recipe-card evo-card'+(isParent?' evo-parent-card':'');card.dataset.key=key;
 const art=document.createElement(isParent?'a':'button');art.className='recipe-art';art.style.background=r.bg;art.style.color=r.ink;art.style.setProperty('--art-bg',r.bg);
 if(isParent){art.href=recipeHref(r);art.target='_blank';art.rel='noopener';art.setAttribute('aria-label','現在の表現を編集')}
 else{art.type='button';art.disabled=true;art.setAttribute('aria-label','候補 '+(index+1)+' を選ぶ：'+label);art.onclick=()=>isStarter?evoStartFrom(r):evoChoose(index)}
 const loading=document.createElement('span');loading.className='pending';loading.textContent='画像を作成中…';art.append(loading);
 const content=document.createElement('div');content.className='recipe-content';
 const playback=document.createElement('div');playback.className='evo-playback';const play=document.createElement('button');play.type='button';play.className='evo-play';play.textContent='▶ 動きを見る';play.setAttribute('aria-pressed','false');play.disabled=true;play.onclick=()=>toggleLive(key);const motion=document.createElement('span');motion.className='evo-motion-status';motion.textContent='静止プレビュー';playback.append(play,motion);content.append(playback);
 const title=document.createElement('div');title.className='recipe-title';const h=document.createElement('h3');h.textContent=isParent?r.name:label;title.append(h);
 const small=document.createElement('small');small.textContent=isParent?'選んだ画像':String(index+1).padStart(2,'0');title.append(small);content.append(title);
 if(isParent){const p=document.createElement('div');p.className='pipeline';for(const s of r.stages){const text=document.createElement('span');text.textContent=stageName(s);p.append(text)}content.append(p)}
 if(!isParent&&!isStarter){content.append(buildChangeList(changes,'この候補で変えたこと',1))}
 if(!isParent){const select=document.createElement('button');select.type='button';select.className='evo-select';select.textContent=isStarter?'この表現から始める →':'この表現を次の基準にする →';select.disabled=true;select.onclick=()=>isStarter?evoStartFrom(r):evoChoose(index);select.setAttribute('aria-label',(isStarter?'この表現から始める：':'この表現を次の基準にする：')+label+' '+(index+1));content.append(select)}
 const actions=document.createElement('div');actions.className='card-actions';const fav=document.createElement('button');const saved=favKeys.has(recipeSignature(r));fav.textContent=saved?'★ 保存済み':'☆ 保存';fav.className=saved?'saved':'';fav.setAttribute('aria-label',(saved?'お気に入り削除：':'お気に入り保存：')+(isParent?'現在の表現':'候補 '+(index+1)));fav.onclick=()=>favoriteAction(r,saved);
 const edit=document.createElement('a');edit.href=recipeHref(r);edit.target='_blank';edit.rel='noopener';edit.textContent='PNG・GIF保存／編集';fav.textContent=saved?'★ レシピ保存済み':'☆ レシピ保存';actions.append(fav,edit);if(!isStarter)content.append(actions);card.append(art,content);
 const cacheKey=recipeSignature(r)+'@'+time;currentCards.set(key,{card,art,r,cacheKey,done:false,error:false});return card;
}
function buildChangeList(changes,heading,limit=2){
 const block=document.createElement('div');block.className='evo-changes';const title=document.createElement('strong');title.textContent=heading;block.append(title);
 const list=document.createElement('ul');for(const change of changes.slice(0,limit)){const li=document.createElement('li');li.textContent=change;list.append(li)}if(!changes.length){const li=document.createElement('li');li.textContent='変更なし';list.append(li)}block.append(list);
 if(changes.length>limit){const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='ほか '+(changes.length-limit)+'件';details.append(summary);const more=document.createElement('ul');for(const change of changes.slice(limit)){const li=document.createElement('li');li.textContent=change;more.append(li)}details.append(more);block.append(details)}
 return block;
}
function buildPreviousCard(previous,time){
 const card=document.createElement('div');card.className='evo-previous';card.dataset.key='evo-previous';
 const art=document.createElement('div');art.className='evo-previous-art';art.style.background=previous.bg;art.textContent='前回の画像';card.append(art);
 const info=document.createElement('div');const label=document.createElement('strong');label.textContent='前回の基準';const name=document.createElement('small');name.textContent=previous.name;info.append(label,name);card.append(info);
 currentCards.set('evo-previous',{card,art,r:previous,cacheKey:recipeSignature(previous)+'@'+time,done:false,error:false});return card;
}
function renderEvolution(time,favKeys){
 document.body.classList.toggle('evo-picking',evoPicking);
 ge('evoWelcome').hidden=!evoPicking;ge('evoResume').hidden=!evoCurrent();ge('evoRestartWarning').hidden=!evoCurrent();
 ge('evolutionControls').hidden=evoPicking;ge('evoParent').hidden=evoPicking;ge('evoCandidateHeading').hidden=evoPicking;
 if(evoPicking){
  ge('evoParent').replaceChildren();
  ge('recipeGrid').replaceChildren(...presets.slice(0,6).map((r,i)=>buildEvoCard(r,'starter-'+i,r.name,false,favKeys,time,i,true)));
  ge('galleryCount').textContent='6種類から選ぶ';ge('galleryEmpty').hidden=true;return;
 }
 const state=evoCurrent();syncEvoUI();
 const heading=document.createElement('div');heading.className='evo-parent-head';const h=document.createElement('h2');h.textContent='あなたが選んだ文字表現';const n=document.createElement('span');n.textContent='選択 '+(evoCursor+1)+'回目';heading.append(h,n);
 const parentCard=buildEvoCard(state.parent,'evo-parent','',true,favKeys,time,-1);
 const previous=evoStates[evoCursor-1]?.parent;
 ge('evoParent').replaceChildren(heading);
 if(previous){const path=document.createElement('div');path.className='evo-path';path.append(buildPreviousCard(previous,time));const arrow=document.createElement('p');arrow.textContent='↓ 候補 '+(state.fromCandidate??'')+' を選択し、新しい基準にしました';path.append(arrow);ge('evoParent').append(path)}
 ge('evoParent').append(parentCard);
 if(previous)ge('evoParent').append(buildChangeList(compositionDescribeChanges(previous,state.parent),'前回の基準から変わったこと'));
 else{const note=document.createElement('p');note.className='evo-parent-note';note.textContent='この表現を出発点にします。候補の作品を選ぶと、その表現が次の基準になります。';ge('evoParent').append(note)}
 ge('recipeGrid').replaceChildren(...state.candidates.map((v,i)=>buildEvoCard(v.recipe,'evo-'+i,v.label,false,favKeys,time,i,false,compositionDescribeChanges(state.parent,v.recipe))));
 ge('galleryCount').textContent=state.candidates.length+' 候補';ge('galleryEmpty').hidden=true;
}
function renderGallery(){
 stopLive();liveWanted=evolutionMode&&!liveMotion.matches?(evoPicking?'starter-0':'evo-parent'):null;epoch++;renderQueue=[];if(galleryObserver)galleryObserver.disconnect();currentCards.clear();const q=ge('gallerySearch').value.trim().toLowerCase(),time=Number(ge('previewTime').value);
 const rows=allRows().filter(x=>!q||[x.r.name,x.r.text,...x.r.stages.map(stageName)].join(' ').toLowerCase().includes(q)),favKeys=new Set(savedRecipes().map(recipeSignature));
 if(evolutionMode){renderEvolution(time,favKeys)}else{document.body.classList.remove('evo-picking');ge('evoWelcome').hidden=true;ge('recipeGrid').replaceChildren(...rows.map(row=>buildCard(row,favKeys,time)));ge('galleryCount').textContent=rows.length.toLocaleString()+' レシピ';ge('galleryEmpty').hidden=rows.length!==0;syncBasisCards();}
 const token=epoch;
 galleryObserver=new IntersectionObserver(entries=>{if(token!==epoch)return;for(const entry of entries){if(!entry.isIntersecting)continue;galleryObserver.unobserve(entry.target);let job=currentCards.get(entry.target.dataset.key);if(!job||job.done)continue;renderQueue.push({...job,ref:job,token,time})}pumpGallery()},{rootMargin:'220px'});
 for(const job of currentCards.values()){let data=previewCache.get(job.cacheKey);if(data)applyPreview(job,data);else galleryObserver.observe(job.card)}progress();
}
const sampleCanvas=document.createElement('canvas');sampleCanvas.width=720;sampleCanvas.height=450;const sampleContext=sampleCanvas.getContext('2d');
async function renderRecipe(r,time,token){
 await loadDisplayFont(r.font);if(epoch!==token)return null;
 if(!gpuGallery)gpuGallery=new CompositionGPU(720,450);
 const last=Math.min(r.duration*12-1,Math.max(0,Math.round(time*12))),hasHistory=r.stages.some(s=>s.enabled&&compositionOperators.findIndex(o=>o[0]===s.op)>=24);
 gpuGallery.reset();
 for(let i=hasHistory?0:last;i<=last;i++){
  if(epoch!==token)return null;const clock=i/12, source=s=>renderCompositionSource(r,s,compositionMapped(r,s,clock),720,450);
  const base=source(r.stages[0]);gpuGallery.draw(base,r.stages.slice(1),source,r.bg,s=>compositionMapped(r,s,clock));
  if(i%4===3)await gwait();
 }
 sampleContext.drawImage(gpuGallery.canvas,0,0,720,450);return sampleCanvas.toDataURL('image/webp',.88)
}
async function pumpGallery(){
 if(rendering)return;rendering=true;
 try{while(renderQueue.length){const job=renderQueue.shift();if(job.token!==epoch||!job.card.isConnected)continue;
  try{const data=previewCache.get(job.cacheKey)||await renderRecipe(job.r,job.time,job.token);if(job.token!==epoch||!data||!job.card.isConnected)continue;previewCache.set(job.cacheKey,data);if(previewCache.size>150)previewCache.delete(previewCache.keys().next().value);applyPreview(job.ref,data)}
  catch(e){if(job.token!==epoch)continue;job.art.replaceChildren(document.createTextNode('描画できません'));job.art.title=e.message;job.ref.done=true;job.ref.error=true;job.card.dataset.rendered='error'}
  progress();await gwait()
 }}finally{rendering=false;if(renderQueue.length)pumpGallery()}
}
ge('undoGenerated').onclick=()=>{if(!previousGeneration)return;generated=previousGeneration.rows;const oldGroup=previousGeneration.group;previousGeneration=null;ge('undoGenerated').disabled=true;invalidateGeneration();setGroup(oldGroup);gnotice('直前の生成結果に戻しました')};
ge('batch').onchange=syncGeneratorUI;
ge('generate').onclick=()=>generateBatch(false);ge('appendGenerated').onclick=()=>generateBatch(true);
ge('newSeed').onclick=()=>{ge('gallerySeed').value=Math.floor(Math.random()*1000000);invalidateGeneration()};
for(const id of ['variation','gallerySeed','operatorCount','family','basePolicy','galleryPalette','galleryText','galleryFont'])ge(id).addEventListener('input',invalidateGeneration);
ge('template').onchange=()=>{basis=getTemplate();ge('galleryText').value=basis.text;invalidateGeneration();syncBasisCards()};
ge('galleryTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-group]');if(b)setGroup(b.dataset.group)});
let debounceGallery=0;ge('gallerySearch').oninput=()=>{clearTimeout(debounceGallery);debounceGallery=setTimeout(renderGallery,150)};
ge('previewTime').onchange=renderGallery;function syncGalleryColumns(){const max=innerWidth<=520?1:innerWidth<=850?2:innerWidth<=1200?4:6;ge('recipeGrid').style.setProperty('--columns',Math.min(max,Number(ge('galleryColumns').value)))}
ge('galleryColumns').onchange=syncGalleryColumns;window.addEventListener('resize',syncGalleryColumns);syncGalleryColumns();
// Preview layout is independent of generation: changing columns never rerolls a recipe.
const evoColumnKey='typographyLab.evolutionColumns';
let evoColumns=2;
try {const saved=Number(localStorage.getItem(evoColumnKey));if([1,2,3,4].includes(saved))evoColumns=saved}catch{}
function syncEvoColumns(){
 const max=innerWidth<=680?1:innerWidth<=1100?2:innerWidth<=1450?3:4;
 const visible=Math.min(max,evoColumns);
 ge('recipeGrid').style.setProperty('--evo-columns',visible);
 for(const b of ge('evoLayoutControls').querySelectorAll('[data-evo-columns]')){
  const n=Number(b.dataset.evoColumns);b.disabled=n>max;b.setAttribute('aria-pressed',String(n===visible));
 }
}
for(const b of ge('evoLayoutControls').querySelectorAll('[data-evo-columns]'))b.onclick=()=>{
 evoColumns=Number(b.dataset.evoColumns);try{localStorage.setItem(evoColumnKey,String(evoColumns))}catch{}syncEvoColumns();
};
window.addEventListener('resize',syncEvoColumns);syncEvoColumns();

window.addEventListener('storage',e=>{if(e.key===favoriteKey){updateTemplates();renderGallery()}});
ge('evoRestart').onclick=()=>{evoPicking=true;renderGallery()};ge('evoResume').onclick=()=>{if(evoCurrent()){evoPicking=false;renderGallery()}};
ge('modeEvolution').onclick=()=>switchEvolution(true);ge('modeGallery').onclick=()=>switchEvolution(false);
ge('evoStart').onchange=()=>{const r=evoRoots[Number(ge('evoStart').value)];if(r)evoStartFrom(r)};
ge('evoBack').onclick=()=>{if(evoCursor>0){evoCursor--;evoRootsRefresh();renderGallery()}};
ge('evoForward').onclick=()=>{if(evoCursor<evoStates.length-1){evoCursor++;evoRootsRefresh();renderGallery()}};
ge('evoTime').onchange=()=>{ge('previewTime').value=ge('evoTime').value;renderGallery()};
ge('evoReroll').onclick=()=>evoUpdate(evoCurrent().distance,evoCurrent().colors);
ge('evoColors').onchange=()=>evoUpdate(evoCurrent().distance,ge('evoColors').checked);
for(const b of document.querySelectorAll('[data-distance]'))b.onclick=()=>{if(evoCurrent().distance!==b.dataset.distance)evoUpdate(b.dataset.distance,evoCurrent().colors)};
ge('evoText').onchange=()=>{const r=copy(evoCurrent().parent);r.text=Array.from(ge('evoText').value).slice(0,32).join('');evoUpdate(evoCurrent().distance,evoCurrent().colors,r);evoRootsRefresh()};
document.addEventListener('keydown',e=>{if(!evolutionMode||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName))return;const n=Number(e.key);if(n>=1&&n<=6){const b=ge('recipeGrid').querySelectorAll('button.recipe-art')[n-1];if(b&&!b.disabled){e.preventDefault();b.click()}}});
invalidateGeneration();artFontReady.then(()=>switchEvolution(new URLSearchParams(location.search).get('mode')==='evolve',new URLSearchParams(location.search).get('mode')==='evolve'?customBasis:null));
