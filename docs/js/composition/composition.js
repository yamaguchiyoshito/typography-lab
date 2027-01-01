'use strict';
const el=id=>document.getElementById(id), out=el('preview'), outCtx=out.getContext('2d'), FPS=12, WIDTH=720, HEIGHT=450;
const timeLabels=['通常','逆行','往復','凍結','離散','緩急'],blendLabels=['通常（被写体）','スクリーン','加算','乗算','差の絶対値','マスク'];
const options=(node,rows)=>{node.replaceChildren(...rows.map(([v,n])=>{const o=document.createElement('option');o.value=v;o.textContent=n;return o}));};
const optsTime=node=>options(node,compositionTimeModes.map((x,i)=>[x,timeLabels[i]]));
const fontValues=[...el('font').options].map(o=>o.value);
const normalize=raw=>normalizeRecipe(raw,fontValues);
let recipe=copy(presets[0]),selected=0,view=-1,tab='source',compPlaying=!matchMedia('(prefers-reduced-motion: reduce)').matches,exporting=false,cancelGif=false,frameIndex=-1,gpu=null,timer=0,seekToken=0,seeking=false,noticeTimer=0,lastFrame=0,dragIndex=-1;
function notify(text){el('notice').textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el('notice').textContent='',3500)}
function initRecipe(){
 try{
  const hash=new URLSearchParams(location.hash.slice(1)),raw=hash.get('recipe');if(raw){recipe=normalize(JSON.parse(raw));return}
  const q=new URLSearchParams(location.search),id=Number(q.get('tech'));if(id>=1&&id<=modes.length&&Number.isInteger(id)){
   recipe=normalize({...recipe,name:modes[id-1][0]+'の合成',text:q.get('text')??recipe.text,font:q.get('font')??recipe.font,weight:q.get('weight')??recipe.weight,size:q.has('size')?Number(q.get('size')):100,ink:q.get('ink')??recipe.ink,bg:q.get('bg')??recipe.bg,stages:[baseStage(id-1,q.has('a')?Number(q.get('a')):50,q.has('b')?Number(q.get('b')):50)]});
  }
 }catch(e){notify('レシピを読み込めません：'+e.message)}
}
initRecipe();
const paletteRows=paletteGroups.flatMap(([,rows])=>rows);
options(el('palette'),[['custom','任意色'],...paletteRows.map(([n,f,b])=>[f+'|'+b,n])]);
for(const i of [0,1,8,16,18,24,26,32,40]){
 const [name,fg,bg]=paletteRows[i],b=document.createElement('button');b.type='button';b.className='swatch';b.dataset.palette=fg+'|'+bg;b.textContent='字';b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--swatch-ink',fg);b.style.setProperty('--swatch-bg',bg);b.onclick=()=>{el('palette').value=b.dataset.palette;el('palette').dispatchEvent(new Event('change'))};el('editorSwatches').append(b)
}
optsTime(el('globalTime'));options(el('presets'),presets.map((p,i)=>[i,p.name]));
function syncFields(){
 ensureLegacyFont(el('font'),recipe.font);
 for(const [id,k] of [['recipeName','name'],['word','text'],['font','font'],['weight','weight'],['size','size'],['ink','ink'],['bg','bg'],['duration','duration'],['globalTime','time']])el(id).value=recipe[k];
 el('recipeTitle').textContent=recipe.name||'無題のレシピ';syncPalette();el('scrub').max=recipe.duration*FPS-1;el('previewLabel').textContent='加工後 · 合成結果';
}
function syncPalette(){const v=recipe.ink+'|'+recipe.bg;el('palette').value=paletteRows.some(([,f,b])=>f+'|'+b===v)?v:'custom';for(const b of el('editorSwatches').children)b.setAttribute('aria-pressed',String(b.dataset.palette===v))}
function setPlaying(p){compPlaying=p;el('playPause').textContent=p?'Ⅱ 一時停止':'▶ 再生';lastFrame=performance.now()}
function sourceDraw(s,clock){return renderCompositionSource(recipe,s,clock,WIDTH,HEIGHT)}
function mapped(s,clock){return compositionMapped(recipe,s,clock)}
function drawFrame(i,show=true){
 const clock=i/FPS,base=recipe.stages[0];const source=sourceDraw(base,mapped(base,clock));
 gpu.draw(source,recipe.stages.slice(1),s=>sourceDraw(s,mapped(s,clock)),recipe.bg,s=>mapped(s,clock),show?view:-1);
 frameIndex=i;if(show)present();
}
function present(){gpu.present(view);outCtx.drawImage(gpu.canvas,0,0,out.width,out.height);el('scrub').value=Math.max(0,frameIndex);el('timeLabel').textContent=(Math.max(0,frameIndex)/FPS).toFixed(2)+' / '+recipe.duration.toFixed(2)+'s';el('renderStatus').textContent=compPlaying?'● 再生中':'Ⅱ 一時停止'}
const nextTask=()=>new Promise(r=>setTimeout(r,0));
function fail(e){setPlaying(false);el('renderStatus').textContent='描画エラー';notify(e.message);console.error(e)}
async function seek(i){
 if(!gpu||exporting)return;
 const token=++seekToken;seeking=true;const target=Math.max(0,Math.min(recipe.duration*FPS-1,i|0));el('renderStatus').textContent='時間を再構成中…';
 try{await loadDisplayFont(recipe.font);if(token!==seekToken||exporting)return;gpu.reset();frameIndex=-1;for(let j=0;j<=target;j++){if(token!==seekToken||exporting)return;drawFrame(j,false);if(j%4===3)await nextTask()}if(token===seekToken)present()}
 catch(e){fail(e)}finally{if(token===seekToken)seeking=false}
}
function invalidate(reset=false){clearTimeout(timer);seekToken++;seeking=true;const i=reset?0:Math.max(0,frameIndex);timer=setTimeout(()=>seek(i),55)}
function tick(now){requestAnimationFrame(tick);if(!gpu||seeking||exporting||!compPlaying||now-lastFrame<1000/FPS)return;lastFrame=now;try{let n=frameIndex+1;if(n>=recipe.duration*FPS||n===0){gpu.reset();n=0}drawFrame(n)}catch(e){fail(e)}}
const effectDescriptions={
 wave:'波のようにゆがめる',curl:'渦を巻くように流す',shear:'環状にずらす',lens:'一部分を拡大・屈折させる',fold:'鏡像を繰り返す',drift:'方向を持って流す',
 blur:'斜めにぼかす',sharp:'輪郭をくっきりさせる',edge:'方向を持つ輪郭を抽出する',mosaic:'格子状に分割する',threshold:'明るさを二つの境界で分ける',grain:'粒状に欠けさせる',
 hue:'色相を変える',sat:'色の鮮やかさを調整する',tone:'明暗の幅を圧縮する',split:'明るい部分と暗い部分の色を変える',levels:'明暗のコントラストを変える',duo:'二色で透過させる',
 aniso:'方向性のある光沢を加える',chromatic:'色を分離してずらす',bloom:'光をにじませる',fresnel:'輪郭に反射光を加える',thinfilm:'膜のような干渉色を加える',absorb:'色ごとの光を吸収する',
 decay:'残像を徐々に消す',trail:'前のフレームを流して残す',spectral:'色を分離した残像を流す',diffuse:'残像を広げる',rotate:'残像を回転させる',memory:'明るさに応じて履歴を残す'
};
let pickerIntent='base',pickerTarget=0;
function renderLibrary(){
 const isSource=tab==='source',cat=el('category').value,q=el('searchTech').value.trim().toLowerCase();
 let rows=isSource?modes.map((m,i)=>({id:i,name:m[0],category:m[1],text:[i+1,...m].join(' '),desc:m[2]})).filter(x=>!retiredTechniques.has(x.id)):compositionOperators.map(o=>({id:o[0],name:o[1],category:o[2],text:[...o,effectDescriptions[o[0]]].join(' '),desc:effectDescriptions[o[0]]}));
 if(isSource&&!cat&&!q){const curated=new Set(compositionCuratedBases);rows=[...rows.filter(r=>curated.has(r.id)),...rows.filter(r=>!curated.has(r.id))]}
 const filtered=rows.filter(x=>(!cat||x.category===cat)&&x.text.toLowerCase().includes(q));el('resultCount').textContent=filtered.length.toLocaleString()+' 件'+(isSource&&!cat&&!q?' · おすすめ技法から表示':'');
 const frag=document.createDocumentFragment();for(const r of filtered){
  let b=document.createElement('button');b.className='tech';b.dataset.tech=String(r.id);
  let n=document.createElement('span'),label=document.createElement('b'),desc=document.createElement('small');n.textContent=isSource?'#'+(r.id+1):'＋';label.textContent=r.name;desc.textContent=isSource?r.category:r.desc;b.append(n,label,desc);
  b.onclick=()=>{
   if(exporting)return;
   const intent=pickerIntent;el('techPicker').close();
   if(intent==='addEffect'){addStage(stageEffect(r.id))}
   else if(intent==='addLayer'){addStage({...baseStage(r.id),op:'layer',blend:'screen',strength:60})}
   else {selected=pickerTarget;const s=recipe.stages[selected];if(intent==='replaceEffect')s.op=r.id;else s.tech=r.id;view=-1;renderStack();invalidate()}
   notify('「'+r.name+'」を'+(intent.startsWith('add')?'追加':'適用')+'しました');
  };frag.append(b)
 }
 if(!filtered.length){const empty=document.createElement('p');empty.className='subtle picker-empty';empty.textContent='該当する技法がありません。絞り込みを解除して選び直してください。';frag.append(empty)}
 el('techList').replaceChildren(frag);
}
function switchTab(v){tab=v;el('sourceTab').setAttribute('aria-pressed',String(tab==='source'));el('effectTab').setAttribute('aria-pressed',String(tab==='effect'));const cats=[...new Set(tab==='source'?modes.map(m=>m[1]):compositionOperators.map(o=>o[2]))];options(el('category'),[['','全カテゴリ'],...cats.map(c=>[c,c])]);el('searchTech').value='';renderLibrary()}
function openPicker(intent,target=selected){
 if(exporting)return;if(intent.startsWith('add')&&recipe.stages.length>=8){notify('最大8段までです');return}
 pickerIntent=intent;pickerTarget=target;
 const titles={base:'元になる文字表現を選ぶ',addLayer:'重ねる文字表現を選ぶ',addEffect:'追加する加工を選ぶ',replaceEffect:'加工を入れ替える',replaceSource:'文字表現を入れ替える'};
 el('pickerTitle').textContent=titles[intent];el('pickerHint').textContent=intent.startsWith('add')?'選んだ技法を最後に追加して、合成結果を更新します。':'選んだ技法で現在の段を置き換えます。';
 switchTab(intent.endsWith('Effect')?'effect':'source');
 el('techPicker').showModal();el('searchTech').focus();
}
function addStage(s){if(recipe.stages.length>=8){notify('最大8段までです');return}recipe.stages.push(s);selected=recipe.stages.length-1;view=-1;renderStack();invalidate()}
function moveStage(i,j){if(i<1||j<1||i>=recipe.stages.length||j>=recipe.stages.length||i===j)return;let s=recipe.stages.splice(i,1)[0];recipe.stages.splice(j,0,s);selected=j;view=-1;renderStack();invalidate()}
function renderStack(){
 const root=el('stackList');root.replaceChildren();el('stackCount').textContent=recipe.stages.length+' / 8';
 recipe.stages.forEach((s,i)=>{
  const item=document.createElement('div');item.className='stack-item'+(i===selected?' active':'')+(!s.enabled?' off':'');item.draggable=i>0;item.dataset.index=i;
  const header=document.createElement('div');header.className='stage-row';
  const pick=document.createElement('button');pick.className='stage-pick';pick.setAttribute('aria-pressed',String(selected===i));pick.setAttribute('aria-label','段'+(i+1)+'を編集');const num=document.createElement('span');num.className='stage-number';num.textContent=i===0?'元':String(i);
  const text=document.createElement('span');text.className='stage-text';const kind=document.createElement('small');kind.textContent=i===0?'元の文字表現':s.op==='layer'?'重ねる文字':effectDescriptions[s.op]||opInfo(s.op)[2];const name=document.createElement('b');name.textContent=stageName(s);text.append(name,kind);pick.append(num,text);pick.onclick=()=>{selected=i;view=-1;renderStack();if(gpu&&!seeking&&frameIndex>=0)present()};
  const toggle=document.createElement('button');toggle.className='stage-toggle';toggle.textContent=s.enabled?'ON':'OFF';toggle.setAttribute('aria-pressed',String(s.enabled));toggle.setAttribute('aria-label','段'+(i+1)+'の有効切替');toggle.disabled=i===0;toggle.onclick=()=>{s.enabled=!s.enabled;view=-1;renderStack();invalidate()};
  header.append(pick,toggle);item.append(header);
  if(i===selected){
   const actions=document.createElement('div');actions.className='item-actions selected-actions';
   function button(name,label,fn,disabled=false){const e=document.createElement('button');e.textContent=name;e.title=label;e.setAttribute('aria-label',label);e.disabled=disabled;e.onclick=fn;actions.append(e);return e}
   button('技法を変更','段'+(i+1)+'の技法を変更',()=>openPicker(i===0?'base':s.op==='layer'?'replaceSource':'replaceEffect',i)).className='pick';
   const until=button('ここまで見る','段'+(i+1)+'まで表示',()=>setView(i));until.className='until';until.setAttribute('aria-pressed',String(view===i));
   button('↑','段'+(i+1)+'を上へ',()=>moveStage(i,i-1),i<2);
   button('↓','段'+(i+1)+'を下へ',()=>moveStage(i,i+1),i===0||i===recipe.stages.length-1);
   button('複製','段'+(i+1)+'を複製',()=>addStage(i===0?{...copy(s),op:'layer'}:copy(s)),recipe.stages.length===8);
   button('削除','段'+(i+1)+'を削除',()=>{recipe.stages.splice(i,1);selected=Math.min(selected,recipe.stages.length-1);view=-1;renderStack();invalidate()},i===0);
   item.append(actions);
  }
  item.ondragstart=e=>{dragIndex=i;e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='move'};item.ondragover=e=>{if(i>0)e.preventDefault()};item.ondrop=e=>{e.preventDefault();moveStage(dragIndex,i);dragIndex=-1};root.append(item)
 });
 el('addEffect').disabled=el('addLayer').disabled=recipe.stages.length===8;
 options(el('viewStage'),[[-1,'すべての加工'],...recipe.stages.map((s,i)=>[i,(i+1)+' '+stageName(s)])]);el('viewStage').value=String(view);
 el('previewLabel').textContent=view<0?'加工後 · 合成結果':view===0?'加工前 · 元の文字表現':(view+1)+'段目までの加工結果';
 el('showFinal').setAttribute('aria-pressed',String(view<0));el('showBase').setAttribute('aria-pressed',String(view===0));
 renderInspector();
}
function renderInspector(){
 const s=recipe.stages[selected],root=el('inspector');root.replaceChildren();let title=document.createElement('h2');title.className='inspector-title';title.textContent='調整：'+stageName(s);root.append(title);
 let fields=root;
 function selectField(label,key,rows,callback){let l=document.createElement('label');l.textContent=label;let input=document.createElement('select');options(input,rows);input.value=s[key];input.onchange=()=>{s[key]=callback?callback(input.value):input.value;renderStack();invalidate()};l.append(input);fields.append(l)}
 function range(label,key,min,max,step=1){let l=document.createElement('label');l.className='inspector-field';let text=document.createElement('div'),v=document.createElement('span');text.textContent=label;v.textContent=s[key];text.append(v);let input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=s[key];input.setAttribute('aria-label',label);input.oninput=()=>{s[key]=Number(input.value);v.textContent=input.value;invalidate()};l.append(text,input);fields.append(l)}
 if(selected>0)range('加工の強さ', 'strength',0,100);
 if(s.op==='base'||s.op==='layer'){range(modes[s.tech][3],'a',0,100);range(modes[s.tech][4],'b',0,100);if(s.op==='layer')selectField('重ね方','blend',blends.map((b,i)=>[b,blendLabels[i]]))}
 else{let info=opInfo(s.op);range(info[3],'a',0,100);range(info[4],'b',0,100)}
 const advanced=document.createElement('details');advanced.className='stage-more';const summary=document.createElement('summary');summary.textContent='動き・時間の詳細';advanced.append(summary);root.append(advanced);fields=advanced;
 if(s.op==='base'||s.op==='layer')range('パラメータの時間変調','mod',0,100);
 selectField('時間の進み方','time',compositionTimeModes.map((m,i)=>[m,timeLabels[i]]));range('時間速度','speed',0,2,.1);range('時間オフセット','offset',-2,2,.1);
}
for(const [id,key] of [['word','text'],['font','font'],['weight','weight'],['size','size'],['ink','ink'],['bg','bg'],['recipeName','name'],['duration','duration'],['globalTime','time']]){
 el(id).addEventListener('input',()=>{recipe[key]=['size','duration'].includes(key)?Number(el(id).value):el(id).value;if(key==='name'){el('recipeTitle').textContent=recipe.name||'無題のレシピ';return}if(key==='ink'||key==='bg')syncPalette();if(key==='duration')el('scrub').max=recipe.duration*FPS-1;invalidate(key==='duration')});
}
el('palette').onchange=()=>{if(el('palette').value==='custom')return;[recipe.ink,recipe.bg]=el('palette').value.split('|');el('ink').value=recipe.ink;el('bg').value=recipe.bg;syncPalette();invalidate()};
el('sourceTab').onclick=()=>switchTab('source');el('effectTab').onclick=()=>switchTab('effect');el('category').onchange=renderLibrary;el('searchTech').oninput=renderLibrary;el('clearTech').onclick=()=>{el('category').value='';el('searchTech').value='';renderLibrary();el('searchTech').focus()};el('closePicker').onclick=()=>el('techPicker').close();
el('addEffect').onclick=()=>openPicker('addEffect');el('addLayer').onclick=()=>openPicker('addLayer');
function setView(i){view=i;renderStack();if(gpu&&!seeking&&frameIndex>=0)present()}
el('viewStage').onchange=()=>setView(Number(el('viewStage').value));el('showFinal').onclick=()=>setView(-1);el('showBase').onclick=()=>setView(0);
el('playPause').onclick=()=>{setPlaying(!compPlaying);if(!compPlaying&&!seeking)present()};el('rewind').onclick=()=>{setPlaying(false);seek(0)};el('scrub').oninput=()=>{setPlaying(false);seek(Number(el('scrub').value))};
el('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await el('previewBox').requestFullscreen()}catch(e){notify('全画面を利用できません')}};
function loadRecipe(r){recipe=normalize(r);selected=0;view=-1;syncFields();renderStack();invalidate(true)}
// Following a second shared composition in this tab changes only the hash.
// Apply the same recipe validation and frame reset as when opening a preset.
window.addEventListener('hashchange',()=>{
 const raw=new URLSearchParams(location.hash.slice(1)).get('recipe');
 if(!raw)return;
 if(exporting){notify('書き出し後にリンクを開き直してください');return}
 try{
  loadRecipe(JSON.parse(raw));
  beforeRandom=null;el('randomUndo').disabled=true;
 }catch{notify('共有レシピを読み込めませんでした')}
});
el('loadPreset').onclick=()=>loadRecipe(presets[Number(el('presets').value)]);
function saveBlob(blob,ext){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(recipe.name||'Composition').replace(/[\\/:*?"<>|]/g,'_')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}
el('saveRecipe').onclick=()=>saveBlob(new Blob([JSON.stringify(recipe,null,2)],{type:'application/json'}),'json');
el('share').onclick=async()=>{const url=new URL(location.href);url.search='';url.hash=new URLSearchParams({recipe:JSON.stringify(recipe)}).toString();try{await navigator.clipboard.writeText(url.href);notify('共有URLをコピーしました')}catch{window.prompt('共有URLをコピーしてください',url.href)}};
el('importButton').onclick=()=>el('importFile').click();el('importFile').onchange=async()=>{try{let f=el('importFile').files[0];if(!f)return;if(f.size>100000)throw Error('レシピが大きすぎます');loadRecipe(JSON.parse(await f.text()));notify('レシピを読み込みました')}catch(e){notify(e.message)}finally{el('importFile').value=''}};
function updateFavorites(){options(el('favorites'),[['','お気に入りを選択'],...getFavorites().map((r,i)=>[i,r.name])])}
el('saveLocal').onclick=()=>{try{let list=getFavorites();list.push(copy(recipe));localStorage.setItem(favoriteKey,JSON.stringify(list.slice(-40)));updateFavorites();notify('お気に入りに保存しました')}catch{notify('ブラウザの保存領域を利用できません')}};
el('loadLocal').onclick=()=>{if(el('favorites').value==='')return;try{loadRecipe(getFavorites()[Number(el('favorites').value)])}catch(e){notify(e.message)}};
el('deleteLocal').onclick=()=>{if(el('favorites').value==='')return;try{let list=getFavorites();list.splice(Number(el('favorites').value),1);localStorage.setItem(favoriteKey,JSON.stringify(list));updateFavorites();notify('お気に入りを削除しました')}catch{notify('削除できませんでした')}};
el('png').onclick=()=>{if(!gpu||seeking||frameIndex<0){notify('描画完了後に保存できます');return}out.toBlob(b=>{if(b)saveBlob(b,'png')},'image/png')};
el('gif').onclick=async()=>{
 if(exporting){cancelGif=true;return}if(!gpu||seeking||frameIndex<0){notify('描画完了後に保存できます');return}
 exporting=true;cancelGif=false;seekToken++;clearTimeout(timer);const wasPlaying=compPlaying,oldFrame=frameIndex,oldView=view;setPlaying(false);view=-1;
 const lock=[...document.querySelectorAll('button,input,select')].filter(e=>e!==el('gif')),states=lock.map(e=>e.disabled);lock.forEach(e=>e.disabled=true);el('gif').textContent='GIF 中止';
 try{let w=Number(el('gifSize').value),h=Math.round(w*HEIGHT/WIDTH),sample=document.createElement('canvas');sample.width=w;sample.height=h;let sc=sample.getContext('2d',{willReadFrequently:true}),encoder=new LoopGif(w,h,Math.round(100/FPS));gpu.reset();
  for(let i=0;i<recipe.duration*FPS;i++){if(cancelGif)throw Error('GIFを中止しました');drawFrame(i,false);gpu.present(-1);sc.drawImage(gpu.canvas,0,0,w,h);encoder.frame(sc.getImageData(0,0,w,h).data);el('renderStatus').textContent='GIF '+(i+1)+' / '+recipe.duration*FPS;outCtx.drawImage(gpu.canvas,0,0,WIDTH,HEIGHT);await nextTask()}
  saveBlob(encoder.finish(),'gif');notify('GIFを保存しました')
 }catch(e){notify(e.message)}finally{view=oldView;exporting=false;lock.forEach((e,i)=>e.disabled=states[i]);el('gif').textContent='GIF 動画';await seek(oldFrame);setPlaying(wasPlaying)}
};

let beforeRandom=null;
options(el('randomFamily'),[['','全30演算'],...[...new Set(compositionOperators.map(o=>o[2]))].map(c=>[c,c])]);
function editorSeed(){return Math.max(0,Math.min(999999,Math.round(Number(el('randomSeed').value)||0)))}
el('newRandomSeed').onclick=()=>{el('randomSeed').value=Math.floor(Math.random()*1000000)};
function randomEditor(kind){
 if(exporting)return;const next=randomizeComposition(recipe,{kind,count:Number(el('randomCount').value),family:el('randomFamily').value,base:el('randomBase').value},editorSeed());
 if(compositionRecipeSignature(next)===compositionRecipeSignature(recipe)){notify('この構成では変更可能な順序がありません');return}
 beforeRandom=copy(recipe);el('randomUndo').disabled=false;loadRecipe(next);notify('シード '+editorSeed()+' · '+({all:'一括生成',operators:'演算子変更',order:'順序変更',parameters:'パラメータ変更'}[kind]));
}
for(const [id,kind] of [['randomAll','all'],['randomOperators','operators'],['randomOrder','order'],['randomParams','parameters']])el(id).onclick=()=>{if(!document.querySelector('.random-details').open)el('randomSeed').value=Math.floor(Math.random()*1000000);randomEditor(kind)};
el('randomUndo').onclick=()=>{if(!beforeRandom)return;const previous=beforeRandom;beforeRandom=null;el('randomUndo').disabled=true;loadRecipe(previous);notify('ランダム生成前のレシピに戻しました')};
el('galleryLink').addEventListener('click',()=>{el('galleryLink').href='./composition-gallery.html?mode=evolve#'+new URLSearchParams({recipe:JSON.stringify(recipe)})});
syncFields();switchTab('source');renderStack();updateFavorites();setPlaying(compPlaying);
try{gpu=new CompositionGPU(WIDTH,HEIGHT);artFontReady.then(()=>seek(0));requestAnimationFrame(tick)}catch(e){fail(e);el('renderStatus').textContent='WebGL2非対応 — 対応ブラウザで開いてください'}
