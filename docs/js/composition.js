'use strict';
const el=id=>document.getElementById(id), out=el('preview'), outCtx=out.getContext('2d'), FPS=12, WIDTH=720, HEIGHT=450;
const timeLabels=['通常','逆行','往復','凍結','離散','緩急'], blends=['normal','screen','add','multiply','difference','mask'],blendLabels=['通常（被写体）','スクリーン','加算','乗算','差の絶対値','マスク'];
const options=(node,rows)=>{node.replaceChildren(...rows.map(([v,n])=>{const o=document.createElement('option');o.value=v;o.textContent=n;return o}));};
const optsTime=node=>options(node,compositionTimeModes.map((x,i)=>[x,timeLabels[i]]));
const opInfo=key=>compositionOperators.find(x=>x[0]===key);
const baseStage=(tech=370,a=65,b=50)=>({op:'base',tech,a,b,strength:100,enabled:true,blend:'normal',time:'normal',speed:1,offset:0,mod:0});
const stageEffect=(op,a=50,b=50,strength=70)=>({...baseStage(370,a,b),op,strength});
const stageName=s=>s.op==='base'||s.op==='layer'?modes[s.tech][0]:opInfo(s.op)?.[1]||'演算';
const preset=(name,tech,steps,extra={})=>({version:1,name,text:'認識のかたち',font:'sans-serif',weight:'700',size:100,ink:'#e8d6b0',bg:'#101820',seed:321,duration:4,time:'normal',stages:[baseStage(tech),...steps],...extra});
const presets=[
 preset('都市の記憶',370,[stageEffect('decay',78,62,65),stageEffect('aniso',42,70,85)]),
 preset('認識的残響',30,[stageEffect('spectral',65,78,82),stageEffect('drift',40,60,50)]),
 preset('光の堆積',0,[stageEffect('trail',60,74,82),stageEffect('bloom',65,70,80)]),
 preset('流れる記号',3,[stageEffect('curl',65,58,80),stageEffect('chromatic',38,62,62)]),
 preset('時間の結晶',5,[stageEffect('thinfilm',64,70,85),stageEffect('memory',40,70,40)],{time:'discrete'}),
 preset('霧の中の認識',1010,[stageEffect('blur',50,42,50),stageEffect('absorb',45,60,75)]),
 preset('二重の都市',370,[{...baseStage(370,38,85),op:'layer',blend:'screen',strength:65,time:'reverse',mod:25},stageEffect('bloom',50,68,63)]),
 preset('光の窓',370,[{...baseStage(0,50,55),op:'layer',blend:'mask',strength:85,time:'pingpong'},stageEffect('fresnel',48,72,80)])
];
presets[0].stages[0].mod=24;
const copy=x=>JSON.parse(JSON.stringify(x)),num=(v,d,min,max)=>typeof v==='number'&&Number.isFinite(v)?Math.min(max,Math.max(min,v)):d;
const validHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const fontValues=[...el('font').options].map(o=>o.value);
function normalize(raw){
 if(!raw||raw.version!==1||!Array.isArray(raw.stages)||raw.stages.length<1||raw.stages.length>8)throw Error('対応するレシピ形式ではありません');
 const p=presets[0],r={version:1,name:typeof raw.name==='string'?raw.name.slice(0,80):p.name,text:typeof raw.text==='string'?Array.from(raw.text).slice(0,32).join(''):p.text,font:fontValues.includes(raw.font)?raw.font:p.font,weight:['400','700','900'].includes(raw.weight)?raw.weight:p.weight,size:num(raw.size,100,40,140),ink:validHex(raw.ink)?raw.ink:p.ink,bg:validHex(raw.bg)?raw.bg:p.bg,seed:Math.round(num(raw.seed,321,0,999999)),duration:[2,4,6,8].includes(raw.duration)?raw.duration:4,time:compositionTimeModes.includes(raw.time)?raw.time:'normal',stages:[]};
 r.stages=raw.stages.map((s,i)=>{
  if(!s||typeof s!=='object'||(i===0&&s.op!=='base')||(i>0&&s.op!=='layer'&&!opInfo(s.op)))throw Error('不明な演算です');
  return {op:s.op,tech:Math.round(num(s.tech,370,0,modes.length-1)),a:num(s.a,50,0,100),b:num(s.b,50,0,100),strength:i?num(s.strength,75,0,100):100,enabled:i?s.enabled!==false:true,blend:blends.includes(s.blend)?s.blend:'normal',time:compositionTimeModes.includes(s.time)?s.time:'normal',speed:num(s.speed,1,0,2),offset:num(s.offset,0,-2,2),mod:num(s.mod,0,0,100)};
 });return r;
}
let recipe=copy(presets[0]),selected=0,view=-1,tab='source',compPlaying=!matchMedia('(prefers-reduced-motion: reduce)').matches,exporting=false,cancelGif=false,frameIndex=-1,gpu=null,sourceKey='',timer=0,seekToken=0,seeking=false,noticeTimer=0,lastFrame=0,dragIndex=-1;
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
optsTime(el('globalTime'));options(el('presets'),presets.map((p,i)=>[i,p.name]));
function syncFields(){
 for(const [id,k] of [['recipeName','name'],['word','text'],['font','font'],['weight','weight'],['size','size'],['ink','ink'],['bg','bg'],['duration','duration'],['globalTime','time']])el(id).value=recipe[k];
 el('recipeTitle').textContent=recipe.name||'無題のレシピ';syncPalette();el('scrub').max=recipe.duration*FPS-1;el('previewLabel').textContent='合成結果';
}
function syncPalette(){const v=recipe.ink+'|'+recipe.bg;el('palette').value=paletteRows.some(([,f,b])=>f+'|'+b===v)?v:'custom'}
function setPlaying(p){compPlaying=p;el('playPause').textContent=p?'一時停止':'再生';lastFrame=performance.now()}
function sourceDraw(s,clock){
 const key=JSON.stringify([recipe.text,recipe.font,recipe.weight,recipe.size,WIDTH,HEIGHT]);
 if(key!==sourceKey){sourceKey=key;dirty=true}
 if(W!==WIDTH||H!==HEIGHT||DPR!==1||canvas.width!==WIDTH){W=WIDTH;H=HEIGHT;DPR=1;canvas.width=W;canvas.height=H;ctx.setTransform(1,0,0,1,0,0);dirty=true}
 mode=s.tech;t=clock;seed=recipe.seed;
 const modulation=s.mod*.35*Math.sin(clock*2.2);
 values[mode]=[clamp(s.a+modulation,0,100),s.b];
 ctx.save();try{ctx.setTransform(1,0,0,1,0,0);render()}finally{ctx.restore()}
 return canvas;
}
function mapped(s,clock){let global=mapCompositionTime(clock,recipe.duration,recipe.time);return mapCompositionTime(global,recipe.duration,s.time,s.speed,s.offset)}
function drawFrame(i,show=true){
 const clock=i/FPS,base=recipe.stages[0];const source=sourceDraw(base,mapped(base,clock));
 gpu.draw(source,recipe.stages.slice(1),s=>sourceDraw(s,mapped(s,clock)),recipe.bg,s=>mapped(s,clock),show?view:-1);
 frameIndex=i;if(show)present();
}
function present(){gpu.present(view);outCtx.drawImage(gpu.canvas,0,0,out.width,out.height);el('scrub').value=Math.max(0,frameIndex);el('timeLabel').textContent=(Math.max(0,frameIndex)/FPS).toFixed(2)+' / '+recipe.duration.toFixed(2)+'s';el('renderStatus').textContent=compPlaying?'LIVE':'PAUSED'}
const nextTask=()=>new Promise(r=>setTimeout(r,0));
function fail(e){setPlaying(false);el('renderStatus').textContent='描画エラー';notify(e.message);console.error(e)}
async function seek(i){
 if(!gpu||exporting)return;
 const token=++seekToken;seeking=true;const target=Math.max(0,Math.min(recipe.duration*FPS-1,i|0));el('renderStatus').textContent='時間を再構成中…';
 try{gpu.reset();frameIndex=-1;for(let j=0;j<=target;j++){if(token!==seekToken||exporting)return;drawFrame(j,false);if(j%4===3)await nextTask()}if(token===seekToken)present()}
 catch(e){fail(e)}finally{if(token===seekToken)seeking=false}
}
function invalidate(reset=false){clearTimeout(timer);seekToken++;seeking=true;const i=reset?0:Math.max(0,frameIndex);timer=setTimeout(()=>seek(i),55)}
function tick(now){requestAnimationFrame(tick);if(!gpu||seeking||exporting||!compPlaying||now-lastFrame<1000/FPS)return;lastFrame=now;try{let n=frameIndex+1;if(n>=recipe.duration*FPS||n===0){gpu.reset();n=0}drawFrame(n)}catch(e){fail(e)}}
function renderLibrary(){
 const isSource=tab==='source',cat=el('category').value,q=el('searchTech').value.trim().toLowerCase();
 const rows=isSource?modes.map((m,i)=>({id:i,name:m[0],category:m[1],text:[i+1,...m].join(' ')})):compositionOperators.map((o,i)=>({id:o[0],name:o[1],category:o[2],text:o.join(' ')}));
 const filtered=rows.filter(x=>(!cat||x.category===cat)&&x.text.toLowerCase().includes(q));el('resultCount').textContent=filtered.length.toLocaleString()+' 件';
 const frag=document.createDocumentFragment();for(const r of filtered){let b=document.createElement('button');b.className='tech';let n=document.createElement('span'),label=document.createElement('b');n.textContent=isSource?'#'+(r.id+1):'＋';label.textContent=r.name;b.append(n,label);b.title=r.category+' / '+r.name;b.onclick=()=>{if(isSource){if(recipe.stages[selected]?.op!=='layer')selected=0;recipe.stages[selected].tech=r.id;renderStack();invalidate()}else addStage(stageEffect(r.id))};frag.append(b)}el('techList').replaceChildren(frag)
}
function switchTab(v){tab=v;el('sourceTab').setAttribute('aria-pressed',String(tab==='source'));el('effectTab').setAttribute('aria-pressed',String(tab==='effect'));const cats=[...new Set(tab==='source'?modes.map(m=>m[1]):compositionOperators.map(o=>o[2]))];options(el('category'),[['','全カテゴリ'],...cats.map(c=>[c,c])]);el('searchTech').value='';renderLibrary()}
function addStage(s){if(recipe.stages.length>=8){notify('最大8段までです');return}recipe.stages.push(s);selected=recipe.stages.length-1;view=-1;renderStack();invalidate()}
function moveStage(i,j){if(i<1||j<1||i>=recipe.stages.length||j>=recipe.stages.length||i===j)return;let s=recipe.stages.splice(i,1)[0];recipe.stages.splice(j,0,s);selected=j;view=-1;renderStack();invalidate()}
function renderStack(){
 const root=el('stackList');root.replaceChildren();el('stackCount').textContent=recipe.stages.length+' / 8';
 recipe.stages.forEach((s,i)=>{const item=document.createElement('div');item.className='stack-item'+(i===selected?' active':'')+(!s.enabled?' off':'');item.draggable=i>0;item.dataset.index=i;
  const title=document.createElement('div');title.className='item-title';const n=document.createElement('span'),b=document.createElement('b');n.textContent=String(i+1).padStart(2,'0')+' · '+(i===0?'ベース':s.op==='layer'?'レイヤー':opInfo(s.op)[2]);b.textContent=stageName(s);title.append(n,b);
  const actions=document.createElement('div');actions.className='item-actions';
  function button(name,label,fn,disabled=false){const e=document.createElement('button');e.textContent=name;e.title=label;e.setAttribute('aria-label',label);e.disabled=disabled;e.onclick=event=>{event.stopPropagation();fn()};actions.append(e);return e}
  button('編集','段'+(i+1)+'を編集',()=>{selected=i;renderStack()}).className='pick';
  button(s.enabled?'表示':'非表示','段'+(i+1)+'の有効切替',()=>{s.enabled=!s.enabled;renderStack();invalidate()},i===0);
  button('↑','段'+(i+1)+'を上へ',()=>moveStage(i,i-1),i<2);
  button('↓','段'+(i+1)+'を下へ',()=>moveStage(i,i+1),i===0||i===recipe.stages.length-1);
  button('複製','段'+(i+1)+'を複製',()=>addStage(i===0?{...copy(s),op:'layer'}:copy(s)),recipe.stages.length===8);
  button('×','段'+(i+1)+'を削除',()=>{recipe.stages.splice(i,1);selected=Math.min(selected,recipe.stages.length-1);view=-1;renderStack();invalidate()},i===0);
  item.append(title,actions);item.onclick=()=>{selected=i;renderStack()};item.ondragstart=e=>{dragIndex=i;e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='move'};item.ondragover=e=>{if(i>0)e.preventDefault()};item.ondrop=e=>{e.preventDefault();moveStage(dragIndex,i);dragIndex=-1};root.append(item)
 });
 el('addEffect').disabled=el('addLayer').disabled=recipe.stages.length===8;
 options(el('viewStage'),[[-1,'最終合成'],...recipe.stages.map((s,i)=>[i,(i+1)+' '+stageName(s)])]);el('viewStage').value=String(view);el('previewLabel').textContent=view<0?'合成結果':(view+1)+'段目の中間結果';
 renderInspector();
}
function renderInspector(){
 const s=recipe.stages[selected],root=el('inspector');root.replaceChildren();let title=document.createElement('h2');title.className='inspector-title';title.textContent='調整 · '+stageName(s);root.append(title);
 function selectField(label,key,rows,callback){let l=document.createElement('label');l.textContent=label;let input=document.createElement('select');options(input,rows);input.value=s[key];input.onchange=()=>{s[key]=callback?callback(input.value):input.value;renderStack();invalidate()};l.append(input);root.append(l)}
 function range(label,key,min,max,step=1){let l=document.createElement('label');l.className='inspector-field';let text=document.createElement('div'),v=document.createElement('span');text.textContent=label;v.textContent=s[key];text.append(v);let input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=s[key];input.setAttribute('aria-label',label);input.oninput=()=>{s[key]=Number(input.value);v.textContent=input.value;invalidate()};l.append(text,input);root.append(l)}
 if(s.op==='base'||s.op==='layer'){selectField('技法','tech',modes.map((m,i)=>[i,'#'+(i+1)+' '+m[0]]),Number);range(modes[s.tech][3],'a',0,100);range(modes[s.tech][4],'b',0,100);range('パラメータの時間変調','mod',0,100);if(s.op==='layer')selectField('合成方式','blend',blends.map((b,i)=>[b,blendLabels[i]]))}
 else{selectField('演算','op',compositionOperators.map(o=>[o[0],o[1]]));let info=opInfo(s.op);range(info[3],'a',0,100);range(info[4],'b',0,100)}
 if(selected>0)range('合成強度','strength',0,100);
 selectField('時間写像','time',compositionTimeModes.map((m,i)=>[m,timeLabels[i]]));range('時間速度','speed',0,2,.1);range('時間オフセット','offset',-2,2,.1);
}
for(const [id,key] of [['word','text'],['font','font'],['weight','weight'],['size','size'],['ink','ink'],['bg','bg'],['recipeName','name'],['duration','duration'],['globalTime','time']]){
 el(id).addEventListener('input',()=>{recipe[key]=['size','duration'].includes(key)?Number(el(id).value):el(id).value;if(key==='name'){el('recipeTitle').textContent=recipe.name||'無題のレシピ';return}if(key==='ink'||key==='bg')syncPalette();if(key==='duration')el('scrub').max=recipe.duration*FPS-1;invalidate(key==='duration')});
}
el('palette').onchange=()=>{if(el('palette').value==='custom')return;[recipe.ink,recipe.bg]=el('palette').value.split('|');el('ink').value=recipe.ink;el('bg').value=recipe.bg;invalidate()};
el('sourceTab').onclick=()=>switchTab('source');el('effectTab').onclick=()=>switchTab('effect');el('category').onchange=renderLibrary;el('searchTech').oninput=renderLibrary;
el('addEffect').onclick=()=>{switchTab('effect');addStage(stageEffect('wave'))};el('addLayer').onclick=()=>{switchTab('source');addStage({...baseStage(370),op:'layer',blend:'screen',strength:60})};
el('viewStage').onchange=()=>{view=Number(el('viewStage').value);el('previewLabel').textContent=view<0?'合成結果':(view+1)+'段目の中間結果';if(gpu&&!seeking&&frameIndex>=0)present()};
el('playPause').onclick=()=>{setPlaying(!compPlaying);if(!compPlaying&&!seeking)present()};el('rewind').onclick=()=>{setPlaying(false);seek(0)};el('scrub').oninput=()=>{setPlaying(false);seek(Number(el('scrub').value))};
el('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await el('previewBox').requestFullscreen()}catch(e){notify('全画面を利用できません')}};
function loadRecipe(r){recipe=normalize(r);selected=0;view=-1;syncFields();renderStack();invalidate(true)}
el('loadPreset').onclick=()=>loadRecipe(presets[Number(el('presets').value)]);
function saveBlob(blob,ext){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(recipe.name||'Composition').replace(/[\\/:*?"<>|]/g,'_')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}
el('saveRecipe').onclick=()=>saveBlob(new Blob([JSON.stringify(recipe,null,2)],{type:'application/json'}),'json');
el('share').onclick=async()=>{const url=new URL(location.href);url.search='';url.hash=new URLSearchParams({recipe:JSON.stringify(recipe)}).toString();try{await navigator.clipboard.writeText(url.href);notify('共有URLをコピーしました')}catch{window.prompt('共有URLをコピーしてください',url.href)}};
el('importButton').onclick=()=>el('importFile').click();el('importFile').onchange=async()=>{try{let f=el('importFile').files[0];if(!f)return;if(f.size>100000)throw Error('レシピが大きすぎます');loadRecipe(JSON.parse(await f.text()));notify('レシピを読み込みました')}catch(e){notify(e.message)}finally{el('importFile').value=''}};
const favoriteKey='typography-composition-recipes-v1';function getFavorites(){try{const a=JSON.parse(localStorage.getItem(favoriteKey)||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.name==='string'):[]}catch{return []}}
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
 }catch(e){notify(e.message)}finally{view=oldView;exporting=false;lock.forEach((e,i)=>e.disabled=states[i]);el('gif').textContent='GIF 保存';await seek(oldFrame);setPlaying(wasPlaying)}
};
syncFields();switchTab('source');renderStack();updateFavorites();setPlaying(compPlaying);
try{gpu=new CompositionGPU(WIDTH,HEIGHT);seek(0);requestAnimationFrame(tick)}catch(e){fail(e);el('renderStatus').textContent='WebGL2非対応 — 対応ブラウザで開いてください'}
