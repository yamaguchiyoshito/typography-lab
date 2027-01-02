let shareReady=false,shareTimer=null,shareFeedbackTimer=null;
let pausedFrameKey='';
function frame(now){
 if(gifExporting){last=now;requestAnimationFrame(frame);return}
 const dt=Math.min(.06,(now-last)/1000);last=now;
 if(playing)t+=dt*Number($('speed').value)/100;
 const plain=typographyMode==='original'&&layoutMode==='original'&&currentBackground.id==='plain'&&currentSilhouette.id==='none';
 // A printed study can contain thousands of glyphs. Keep its finished frame
 // until an input changes. Timed layers and explicit export renders stay live.
 let key='';
 if(plain&&artStudies[mode-artStudyFirst]?.still&&currentFormat.id==='screen'){
  key=JSON.stringify([mode,values[mode],seed,word(),subtitleText(),$('font').value,$('weight').value,$('size').value,ink(),bg(),W,fullH,DPR]);
 }else if(!playing&&!plain){
  key=JSON.stringify([mode,t,seed,values[mode],typographyMode,layoutMode,currentBackground,currentSilhouette,ink(),bg(),subtitleText(),pointer,ripple,pointerTrail.at(-1)]);
 }
 if(!key||dirty||key!==pausedFrameKey)render();
 pausedFrameKey=key;
 requestAnimationFrame(frame);
}
function buildList(){if(thumbMode||!$('labAllTech').open)return;let el=$('list');el.innerHTML='';const query=$('search').value.trim().toLowerCase();for(const group of [...new Set(modes.map(m=>m[1]))]){let ids=modes.map((m,i)=>[m,i]).filter(([m,i])=>!retiredTechniques.has(i)&&m[1]===group&&(m.join(' ').toLowerCase().includes(query)));if(!ids.length)continue;let label=document.createElement('div');label.className='group';label.textContent=group;el.append(label);for(const [m,i] of ids){let btn=document.createElement('button');btn.className='tech'+(mode===i?' active':'');btn.setAttribute('aria-pressed',mode===i);btn.innerHTML='<span class="num">'+String(i+1).padStart(2,'0')+'</span>'+m[0];btn.onclick=()=>selectMode(i);el.append(btn)}}}
function disconnectMic(){if(micStream)micStream.getTracks().forEach(x=>x.stop());if(micCtx)micCtx.close().catch(()=>{});mic=micStream=micCtx=audioData=null}
// Local light source for Phototone. Keep only a downsampled bitmap in the Lab.
// Never include file data or its name in shared URLs, previews or stored settings.
let labPhoto=null;
function initPhotoSource(){
 const picker=$('photoFile'),choose=$('choosePhoto'),remove=$('clearPhoto'),hint=$('photoHint');
 const initial=hint.textContent;
 let revision=0;
 function use(photo){
  labPhoto=photo;
  choose.textContent=photo?'写真を変更':'写真を選ぶ';
  remove.hidden=!photo;
  hint.textContent=photo?'このタブのみ。写真は共有URLに含まれません。':initial;
  dirty=true;
 }
 choose.onclick=()=>{if(!gifExporting)picker.click()};
 remove.onclick=()=>{if(!gifExporting){revision++;use(null);choose.focus()}};
 picker.onchange=async()=>{
  const file=picker.files[0];
  picker.value='';
  if(!file||gifExporting)return;
  const request=++revision;
  if(!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)){
   hint.textContent='JPEG・PNG・WebP・AVIFを選んでください。';return;
  }
  const src=URL.createObjectURL(file);
  try{
   const img=new Image();img.src=src;await img.decode();
   if(request!==revision)return;
   if(gifExporting){hint.textContent='GIFの保存後にもう一度選んでください。';return}
   const scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
   const photo=document.createElement('canvas');
   photo.width=Math.max(1,Math.round(img.naturalWidth*scale));
   photo.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const c=photo.getContext('2d');
   c.fillStyle='#fff';c.fillRect(0,0,photo.width,photo.height);c.drawImage(img,0,0,photo.width,photo.height);
   use(photo);
  }catch{
   if(request===revision)hint.textContent='読み込めません。別の画像を選んでください。';
  }finally{URL.revokeObjectURL(src)}
 };
}

// Dragging updates the regular first slider so still frames, downloads and
// shared links use precisely the same parameter as the interactive canvas.
let fieldPointer=null;
function fieldInteraction(){
 const study=artStudies[mode-artStudyFirst];
 if(!study)return '';
 if(study.direction==='lenticular')return study.index<2?'view':'';
 if(study.direction==='binding')return study.index===2?'across':'down';
 if(study.direction==='gesture')return 'gesture';
 return ArtDirection.byId.get(study.direction)?.collection==='conditions'?'parameter':'';
}
function setFieldInteraction(){
 fieldPointer=null;
 const kind=fieldInteraction(),study=artStudies[mode-artStudyFirst];
 $('photoBar').hidden=thumbMode||study?.direction!=='phototone';
 canvas.style.touchAction=kind==='down'?'pan-x':kind?'pan-y':'';
 canvas.style.cursor=kind==='down'?'ns-resize':kind?'ew-resize':'';
 if(kind&&kind!=='gesture'){
  canvas.tabIndex=0;
  const hint=kind==='view'?'見る位置を左右キーで変更。左は主題、右は副題。':
    kind==='down'?'上下キーで目次を選択。':kind==='across'?'左右キーで目次を選択。':
    study.p1+'を横ドラッグか左右キーで調整。';
  canvas.setAttribute('aria-label',hint);
  canvas.title=hint;
 }else{
  canvas.removeAttribute('tabindex');
  canvas.removeAttribute('aria-label');
  canvas.removeAttribute('title');
 }
}
function setFieldView(value){
 const input=$('p0');
 input.value=Math.round(clamp(value,0,100));
 input.dispatchEvent(new Event('input',{bubbles:true}));
}
function labGestureSignal(d){
 const drag=fieldPointer;
 if(!drag||drag.kind!=='gesture'||drag.index!==d.index||gifExporting)return null;
 const now=performance.now();
 const fade=drag.end==null?0:clamp((now-drag.end-1750)/400);
 if(fade===1){fieldPointer=null;return null}
 return delay=>{
  const at=now-delay*1000;
  let value=0;
  for(let i=drag.samples.length-1;i>=0;i--){
   const point=drag.samples[i];
   if(point.time<=at){value=point.x;break}
  }
  if(drag.end!=null&&at>=drag.end)value*=Math.max(0,1-(at-drag.end)/300);
  return value*(1-fade)+Math.sin((d.t-delay)*2.6)*fade;
 };
}
function moveFieldPointer(e){
 const drag=fieldPointer;
 if(!drag||drag.id!==e.pointerId||drag.end!=null||gifExporting)return;
 const r=canvas.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width);
 if(drag.kind==='down'){
  const y=(e.clientY-r.top)/r.height;
  setFieldView(100*(y-.07)/.86);
 }else if(drag.kind!=='gesture')setFieldView(100*x);
 else{
  const time=performance.now();
  drag.samples.push({x:2*x-1,time});
  while(drag.samples.length>2&&drag.samples[1].time<time-2500)drag.samples.shift();
 }
}
canvas.addEventListener('pointerdown',e=>{
 const kind=fieldInteraction();
 if(!kind||!e.isPrimary||e.button!==0||gifExporting)return;
 fieldPointer={id:e.pointerId,kind,index:artStudies[mode-artStudyFirst].index,samples:[]};
 canvas.setPointerCapture(e.pointerId);moveFieldPointer(e);
});
canvas.addEventListener('pointermove',moveFieldPointer);
canvas.addEventListener('lostpointercapture',e=>{
 if(fieldPointer?.id===e.pointerId)fieldPointer.end=performance.now();
});
canvas.addEventListener('keydown',e=>{
 const kind=fieldInteraction();
 if(!kind||kind==='gesture'||gifExporting||isStageFull())return;
 const keys=kind==='down'?['ArrowUp','ArrowDown']:['ArrowLeft','ArrowRight'];
 if(!keys.includes(e.key))return;
 e.preventDefault();
 const value=values[mode][0],step=e.key===keys[0]?-1:1;
 if(kind==='across'||kind==='down'){
  const n=bindingItems(word(),s=>swissBreakData(s).chars).length;
  if(!n)return;
  const at=Math.min(n-1,Math.floor(value*n/100));
  setFieldView(100*(clamp(at+step,0,n-1)+.5)/n);
 }else setFieldView(value+5*step);
});

const artLook=i=>ArtDirection.lookOf(i+1,typeof labArtCurrent==='undefined'?null:labArtCurrent);
function selectMode(i){if(mode===27&&i!==27)disconnectMic();const look=artLook(mode);mode=((i%modes.length)+modes.length)%modes.length;if(artLook(mode)!==look)artSpots='';artLead=validArtLead(mode+1,artLead);t=0;ripple=null;pointerTrail=[];setFieldInteraction();const m=modes[mode];$('name').textContent=m[0];$('desc').textContent=m[2];$('count').textContent=String(mode+1).padStart(2,'0')+' / '+modes.length;$('detail').textContent=m[5];$('mobileTech').value=mode;buildList();$('params').innerHTML='';m.slice(3,5).forEach((label,j)=>{const d=document.createElement('div');d.className='field';d.innerHTML='<label for="p'+j+'">'+label+' <span class="value" id="val'+j+'">'+values[mode][j]+'</span></label><input id="p'+j+'" type="range" min="0" max="100" value="'+values[mode][j]+'">';$('params').append(d);$('p'+j).oninput=e=>{$('val'+j).textContent=e.target.value;values[mode][j]=Number(e.target.value)}});$('extra').innerHTML='';if(mode===16||(mode>=340&&mode<=345)||mode===448||mode===449||mode===468||mode===478||[480,481,482,483,484,485,486,490,491,506,572,573,574,575,576,577,590,591,592].includes(mode)){$('extra').innerHTML='<div class="field"><label for="target">変換先</label><input id="target" type="text" value="世界のかたち" maxlength="32"></div>';$('target').value=targetWord;$('target').oninput=()=>{targetWord=$('target').value;dirty=true}}if(mode===27){$('extra').innerHTML='<button class="mic" id="mic">マイクを使用（任意）</button><div class="note" id="micNote">現在：擬似信号</div>';$('mic').onclick=async()=>{if(mic){disconnectMic();$('mic').textContent='マイクを使用（任意）';$('micNote').textContent='現在：擬似信号';return}try{if(!navigator.mediaDevices?.getUserMedia)throw Error('マイクAPI非対応');let stream=await navigator.mediaDevices.getUserMedia({audio:true});if(mode!==27){stream.getTracks().forEach(track=>track.stop());return}micStream=stream;micCtx=new AudioContext();await micCtx.resume();mic=micCtx.createAnalyser();mic.fftSize=1024;micCtx.createMediaStreamSource(micStream).connect(mic);audioData=new Uint8Array(mic.frequencyBinCount);$('mic').textContent='マイクを停止';$('micNote').textContent='現在：実測信号（録音・送信なし）'}catch(e){disconnectMic();if($('micNote'))$('micNote').textContent='マイクを利用できません。擬似信号で継続。'}}}dirty=true;scheduleShareUrl()}
$('mobileTech').innerHTML=modes.map((m,i)=>'<option value="'+i+'"'+(retiredTechniques.has(i)?' hidden':'')+'>'+String(i+1).padStart(2,'0')+' '+m[0]+'</option>').join('');$('mobileTech').onchange=e=>selectMode(Number(e.target.value));$('search').oninput=buildList;$('prev').onclick=()=>stepFullTechnique(-1);$('next').onclick=()=>stepFullTechnique(1);$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'一時停止':'再生';$('status').textContent=playing?'実行中':'一時停止中';$('tag').textContent=playing?'LIVE CANVAS':'PAUSED CANVAS';syncShareUrl()};$('restart').onclick=()=>{t=0;ripple=null;syncShareUrl()};$('random').onclick=()=>{seed=Math.floor(Math.random()*1000000);values[mode]=[Math.floor(rand(1)*85+10),Math.floor(rand(2)*85+10)];selectMode(mode)};$('reset').onclick=()=>{values[mode]=defaults[mode].slice();$('speed').value=100;$('size').value=100;updateVals();selectMode(mode)};
function updateVals(){$('sizeVal').textContent=$('size').value+'%';$('speedVal').textContent=(Number($('speed').value)/100).toFixed(2)+'×'}
// Global foreground/background presets preserve manual color editing.
const paletteRows=paletteGroups.flatMap(([,rows])=>rows);
for(const [group,rows] of paletteGroups){const optgroup=document.createElement('optgroup');optgroup.label=group;for(const [name,fg,bg] of rows){const option=document.createElement('option');option.value=fg+'|'+bg;option.textContent=name;optgroup.append(option)}$('palette').append(optgroup)}
let artPair=null;
function updatePalette(){const pair=[ink(),bg()];if(artPair)artSpots=holdArtSpots(artLook(mode),[...artPair,artSpots],...pair);artPair=pair;let val=ink()+'|'+bg();$('palette').value=paletteRows.some(([,f,b])=>f+'|'+b===val)?val:'custom';$('paletteInk').style.backgroundColor=ink();$('paletteBg').style.backgroundColor=bg()}
function applyPalette(f,b){$('ink').value=f;$('bg').value=b;updatePalette();if(typeof backgroundPicker!=='undefined')backgroundPicker.refresh();scheduleShareUrl()}
$('palette').onchange=()=>{if($('palette').value!=='custom')applyPalette(...$('palette').value.split('|'))};
$('paletteRandom').onclick=()=>{let rows=paletteRows.filter(([,f,b])=>f!==ink()||b!==bg());let [,f,b]=rows[Math.floor(Math.random()*rows.length)];applyPalette(f,b)};
$('paletteSwap').onclick=()=>{let f=ink(),b=bg();applyPalette(b,f)};
for(let id of ['ink','bg'])$(id).addEventListener('input',()=>{updatePalette();backgroundPicker.refresh()});updatePalette();
// Local font files stay in browser memory; a new successful load replaces the previous custom face.
let customFace=null,fontLoadId=0;
$('customFont').addEventListener('change',async e=>{
 const file=e.target.files?.[0];if(!file)return;
 const id=++fontLoadId,status=$('customFontStatus');
 if(file.size>40*1024*1024){status.textContent='40MB以下のフォントを選択してください。';return}
 status.textContent='読み込み中…';
 try{
  const family='TypographyLocal'+id,face=new FontFace(family,await file.arrayBuffer());
  await face.load();if(id!==fontLoadId)return;
  document.fonts.add(face);if(customFace)document.fonts.delete(customFace);customFace=face;
  let option=$('customFontOption');if(!option){option=document.createElement('option');option.id='customFontOption';$('font').append(option)}
  option.value='"'+family+'", sans-serif';option.textContent='追加：'+file.name;$('font').value=option.value;dirty=true;
  status.textContent='適用済み：'+file.name+'（このページを開いている間のみ）';scheduleShareUrl();
 }catch(err){if(id===fontLoadId)status.textContent='読み込めませんでした。対応するフォントファイルを選択してください。'}
});
$('subtitle').addEventListener('input',()=>{const has=!!subtitleText(),reserved=H!==fullH;if(has!==reserved)resize();dirty=true;updateVals()});
for(const id of ['word','font','weight','size'])$(id).addEventListener('input',()=>{dirty=true;updateVals()});$('speed').oninput=updateVals;
function usesBundledFont(){
 const value=$('font').value;
 return directionOnlyFonts.has(value)||value.includes('UnifrakturMaguntia')||artStudies[mode-artStudyFirst]?.direction==='blackletter';
}
$('save').onclick=async()=>{if(usesBundledFont())await artFontReady;await loadDisplayFont($('font').value);if(currentFormat.id!=='screen'){saveFormatPNG();return}render();canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Typography-'+String(mode+1).padStart(2,'0')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)},'image/png')};
const backgroundPicker=mountBackgroundPicker($('backgroundPicker'),{inline:!thumbMode,getColors:()=>[ink(),bg()],onChange:s=>{setBackground(s);syncShareUrl();if(!playing)render()}});
function setBackground(s){currentBackground=backgroundState(s);backgroundPicker.set(currentBackground)}
function nextBackground(){if(gifExporting)return;const i=backgroundIds.indexOf(currentBackground.id);setBackground({...currentBackground,id:backgroundIds[(i+1)%backgroundIds.length]});if(!playing)render();syncShareUrl();showShareFeedback('背景：'+backgroundRows.find(r=>r.id===currentBackground.id).name)}
// Independent layout axes; changing either never changes the chosen effect.
fillPresetSelect($('typographyPreset'),typographyPresets);fillPresetSelect($('layoutPreset'),layoutPresets);
function setArrangement(type,layout){typographyMode=validPreset(typographyPresets,type);layoutMode=validPreset(layoutPresets,layout);$('typographyPreset').value=typographyMode;$('layoutPreset').value=layoutMode}
initFormat();initSilhouette();
// A page composition under an Art Direction keeps its own arrangement. Free mode
// leaves every combination open.
const arrangementFits=(key,value)=>labArtMode==='free'||ArtDirection.accepts(mode+1,key,value);
function changeArrangement(){for(const [id,key,now] of [['typographyPreset','typography',typographyMode],['layoutPreset','layout',layoutMode]])if($(id).value!==now&&!arrangementFits(key,$(id).value))$(id).value=now;setArrangement($('typographyPreset').value,$('layoutPreset').value);if(!playing)render();syncShareUrl()}
for(const id of ['typographyPreset','layoutPreset'])$(id).onchange=changeArrangement;
function nextArrangement(id){if(gifExporting)return;const el=$(id),[rows,key]=id==='layoutPreset'?[layoutPresets,'layout']:[typographyPresets,'typography'],start=el.value;let next=start;do next=nextPresetId(rows,next);while(next!==start&&!arrangementFits(key,next));el.value=next;changeArrangement();showShareFeedback((id==='typographyPreset'?'文字組み：':'レイアウト：')+el.selectedOptions[0].textContent)}
// Native fullscreen where supported; CSS viewport fallback for restricted browsers.
const fullBtn=$('fullscreenToggle');let fullFallback=false,fullTimer=null,fontNoticeTimer=null;
const isStageFull=()=>document.fullscreenElement===stage||fullFallback;
initializeFullShuffle();
for(const [id,direction] of [['fsPrev',-1],['fsNext',1]]){const btn=$(id);btn.onclick=()=>{stepFullTechnique(direction);revealFullControl()};btn.addEventListener('focus',revealFullControl)}
function revealFullControl(){if(!isStageFull())return;stage.classList.remove('controls-faded');clearTimeout(fullTimer);if($('fsShufflePanel').hidden)fullTimer=setTimeout(()=>stage.classList.add('controls-faded'),1600)}
function hideFontNotice(){clearTimeout(fontNoticeTimer);$('fontNotice').classList.remove('visible')}
function nextFont(){const f=$('font'),items=[...f.options].filter(o=>!o.disabled&&!o.hidden);
 const index=items.indexOf(f.selectedOptions[0]);f.value=items[(index+1)%items.length].value;f.dispatchEvent(new Event('input'));if(!playing)render();syncShareUrl();if(isStageFull()){const notice=$('fontNotice');$('fsShareFeedback').classList.remove('visible');notice.textContent=f.options[f.selectedIndex].textContent;notice.classList.add('visible');clearTimeout(fontNoticeTimer);fontNoticeTimer=setTimeout(hideFontNotice,1400)}}
function syncFullscreen(){const active=isStageFull();stage.classList.toggle('is-fullscreen',active);document.body.classList.toggle('canvas-fullscreen',active);fullBtn.setAttribute('aria-label',active?'全画面表示を終了':'全画面表示');fullBtn.title=active?'全画面表示を終了':'全画面表示';fullBtn.setAttribute('aria-pressed',String(active));clearTimeout(fullTimer);stage.classList.remove('controls-faded');if(active)revealFullControl();else{closeShufflePanel(false);hideFontNotice();$('fsShareFeedback').classList.remove('visible')}requestAnimationFrame(resize)}
fullBtn.onclick=async()=>{if(isStageFull()){if(document.fullscreenElement===stage){try{await document.exitFullscreen()}catch(err){return}}else fullFallback=false;syncFullscreen();return}try{if(!stage.requestFullscreen)throw Error('unsupported');await stage.requestFullscreen()}catch(err){fullFallback=true}syncFullscreen()};
document.addEventListener('fullscreenchange',syncFullscreen);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('fsShufflePanel').hidden){e.preventDefault();closeShufflePanel(true);return}
 if(e.key==='Escape'&&fullFallback){fullFallback=false;syncFullscreen();return}
 if(!isStageFull()||e.defaultPrevented)return;
 if(!$('fsShufflePanel').hidden&&e.target?.closest?.('#fsShufflePanel')){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const buttons=[...$('fsShufflePanel').querySelectorAll('button')],index=buttons.indexOf(e.target);buttons[(index+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length].focus();return}}
 if((e.key==='ArrowLeft'||e.key==='ArrowRight'||['f','t','l','b','m','s'].includes(e.key.toLowerCase()))&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.target?.matches?.('input, textarea, select, [contenteditable="true"]')){
  e.preventDefault();
  if(e.key.toLowerCase()==='f')nextFont();else if(e.key.toLowerCase()==='t')nextArrangement('typographyPreset');else if(e.key.toLowerCase()==='l')nextArrangement('layoutPreset');else if(e.key.toLowerCase()==='b')nextBackground();else if(e.key.toLowerCase()==='m')nextFormat();else if(e.key.toLowerCase()==='s')nextSilhouette();else stepFullTechnique(e.key==='ArrowLeft'?-1:1);
  // Keep an already-hidden toolbar hidden so keyboard browsing is screenshot-ready.
  if(!stage.classList.contains('controls-faded'))revealFullControl();return;
 }
 revealFullControl();
});
for(const event of ['pointermove','pointerdown','touchstart']) stage.addEventListener(event,revealFullControl,{passive:true});
fullBtn.addEventListener('focus',revealFullControl);
$('fsFont').onclick=()=>{nextFont();revealFullControl()};$('fsFont').addEventListener('focus',revealFullControl);
for(const [id,select] of [['fsTypography','typographyPreset'],['fsLayout','layoutPreset']]){$(id).onclick=()=>{nextArrangement(select);revealFullControl()};$(id).addEventListener('focus',revealFullControl)}
$('fsBackground').onclick=()=>{nextBackground();revealFullControl()};$('fsBackground').addEventListener('focus',revealFullControl);
const fullActions={fsShare:'shareUrl',fsRandom:'random',fsPlay:'play',fsRestart:'restart',fsExit:'fullscreenToggle'};
function syncFullPlay(){const btn=$('fsPlay'),label=playing?'一時停止':'再生';btn.setAttribute('aria-label',label);btn.title=label;btn.querySelector('path').setAttribute('d',playing?'M9 5v14M15 5v14':'M8 5l12 7-12 7z')}
for(const [id,targetId] of Object.entries(fullActions)){const btn=$(id);btn.onclick=()=>{$(targetId).click();syncFullPlay();revealFullControl()};btn.addEventListener('focus',revealFullControl)}
$('play').addEventListener('click',syncFullPlay);syncFullPlay();
initializeGifExport();
window.addEventListener('pagehide',disconnectMic);
if(thumbMode){
 document.body.classList.add('thumbnail-mode');$('word').value='文字表現';playing=false;resize();const previewCanvas=document.createElement('canvas');previewCanvas.width=320;previewCanvas.height=200;const previewContext=previewCanvas.getContext('2d');const origin=location.protocol==='file:'?'*':location.origin;
 window.addEventListener('message',async e=>{
  if(e.source!==parent||(location.protocol!=='file:'&&e.origin!==location.origin)||e.data?.type!=='typography-preview'||!Number.isInteger(e.data.id)||e.data.id<1||e.data.id>modes.length)return;
  const id=e.data.id,requestId=e.data.requestId;try{
  await loadDisplayFont(e.data.font);
  const validColor=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
  $('word').value=typeof e.data.text==='string'?e.data.text.slice(0,32):'文字表現';
 $('subtitle').value=typeof e.data.subtitle==='string'?Array.from(e.data.subtitle).slice(0,64).join(''):'';if(!!subtitleText()!==(H!==fullH))resize();
  $('ink').value=validColor(e.data.ink)?e.data.ink:'#efe8c9';$('bg').value=validColor(e.data.bg)?e.data.bg:'#161b19';
  setFormat(e.data.format??formatDefault);setArrangement(e.data.typography,e.data.layout??(currentFormat.id!=='screen'?'format-auto':'original'));setBackground(e.data.background??backgroundDefault);setSilhouette(e.data.silhouette??silhouetteDefault);mode=id-1;artSpots=validArtSpots(e.data.spots);artLead=validArtLead(id,e.data.lead);t=Number.isFinite(e.data.time)?e.data.time:.8;seed=Number.isInteger(e.data.seed)?e.data.seed:321;values[mode]=Array.isArray(e.data.params)&&e.data.params.length===2?e.data.params.map(n=>Math.max(0,Math.min(100,Number(n)||0))):defaults[mode].slice();if(e.data.font&&(ensureLegacyFont($('font'),e.data.font)||[...$('font').options].some(o=>o.value===e.data.font)))$('font').value=e.data.font;else $('font').value='sans-serif';$('weight').value=['300','400','500','600','700','800','900'].includes(e.data.weight)?e.data.weight:'700';$('size').value=Number.isFinite(e.data.size)?Math.max(40,Math.min(140,e.data.size)):100;targetWord=typeof e.data.target==='string'?e.data.target.slice(0,32):'世界のかたち';dirty=true;render();const width=e.data.previewWidth===640?640:320;if(previewCanvas.width!==width){previewCanvas.width=width;previewCanvas.height=width*5/8}const source=currentFormat.id==='screen'?canvas:composeFormat(formatExportCanvas,currentFormat.mockup);if(currentFormat.id==='screen')previewContext.drawImage(source,0,0,previewCanvas.width,previewCanvas.height);else{previewContext.fillStyle='#e4e2dc';previewContext.fillRect(0,0,previewCanvas.width,previewCanvas.height);const scale=Math.min(previewCanvas.width/source.width,previewCanvas.height/source.height)*.93;previewContext.drawImage(source,(previewCanvas.width-source.width*scale)/2,(previewCanvas.height-source.height*scale)/2,source.width*scale,source.height*scale);}parent.postMessage({type:'typography-preview-result',id,requestId,image:previewCanvas.toDataURL('image/webp',.82)},origin)}catch(err){parent.postMessage({type:'typography-preview-result',id,requestId,error:true},origin)}
 });
 artFontReady.then(()=>{
  if(new URLSearchParams(location.search).get('theater')==='1')initializeTheaterBridge(origin);
  parent.postMessage({type:'typography-preview-ready'},origin);
 });
}else{
 initPhotoSource();
 restoreShareUrl();
 artFontReady.then(()=>{
  if(!gifExporting&&(onWindows||usesBundledFont())){dirty=true;render()}
 });
 shareReady=true;initLabArtDirection();if(labArtMode!=='free'&&!labArtCurrent)labArtApply(labArtMode);initLabUI();if(ShareCode.broken)showShareFeedback('リンクが途中で切れているため、作品を復元できませんでした');
 for(const link of document.querySelectorAll('a[href="./formats.html"],a[href="./theater.html"]'))link.addEventListener('click',()=>{const source=new URL(makeShareUrl()),dest=new URL(link.getAttribute('href').includes('theater.html')?'./theater.html':'./formats.html',location.href);dest.search=source.search;dest.hash=source.hash;link.href=dest.href});
 // Keep the address bar current without navigation or an entry per slider movement.
 const shareFields=new Set(['word','subtitle','target','font','weight','size','speed','p0','p1','ink','bg','palette']);
 document.addEventListener('input',e=>{if(shareFields.has(e.target.id))scheduleShareUrl()});
 document.addEventListener('change',e=>{if(shareFields.has(e.target.id))syncShareUrl()});
 window.addEventListener('hashchange',()=>{clearTimeout(shareTimer);shareReady=false;restoreShareUrl();shareReady=true;if(labArtMode!=='free'&&!labArtCurrent)labArtApply(labArtMode);labUIRefresh()});
 $('shareUrl').onclick=copyShareUrl;
 requestAnimationFrame(frame);
}

// URL state v1. Keep text and settings in the fragment so only the technique ID
// is sent in the initial HTTP request. Read query parameters too for hand-written
// links; fragments take precedence and remain compatible with the galleries.
function shareParams(){
 const params=new URLSearchParams(location.search);
 for(const [key,value] of new URLSearchParams(location.hash.slice(1)))params.set(key,value);
 return params;
}
function shareNumber(params,key,min,max,fallback,integer=true){
 const raw=params.get(key);
 if(raw===null||!raw.trim())return fallback;
 const n=Number(raw);
 if(!Number.isFinite(n))return fallback;
 return Math.min(max,Math.max(min,integer?Math.round(n):n));
}
function restoreShareUrl(){
 const p=shareParams();labArtRestore(p);setFormat(formatFromParams(p));setBackground(backgroundFromParams(p));setSilhouette(silhouetteFromParams(p));setArrangement(p.get('typography'),p.get('layout')??(currentFormat.id==='screen'?'original':'format-auto'));const rawId=p.get('tech'),id=Number(rawId);
 const chosen=Number.isInteger(id)&&id>=1&&id<=modes.length?id-1:0;
 const limit=s=>Array.from(s).slice(0,32).join('');
 const select=(key,fallback)=>{const el=$(key),wanted=p.get(key);if(key==='font'){if(applyInstalledFont(el,wanted))return;ensureLegacyFont(el,wanted)}el.value=[...el.options].some(o=>o.id!=='customFontOption'&&o.value===wanted)?wanted:fallback};
 $('word').value=limit(p.get('text')??'認識のかたち');
 $('subtitle').value=Array.from(p.get('subtitle')??'').slice(0,64).join('');
 targetWord=limit(p.get('target')??'世界のかたち');
 select('font','sans-serif');select('weight','700');
 $('size').value=shareNumber(p,'size',40,140,100);
 $('speed').value=shareNumber(p,'speed',0,200,100);
 const validColor=(value,fallback)=>/^#[0-9a-f]{6}$/i.test(value??'')?value:fallback;
 applyPalette(validColor(p.get('ink'),'#efe8c9'),validColor(p.get('bg'),'#161b19'));
 seed=shareNumber(p,'seed',0,999999,321);
 values[chosen]=[shareNumber(p,'a',0,100,defaults[chosen][0]),shareNumber(p,'b',0,100,defaults[chosen][1])];
 disconnectMic();selectMode(chosen);artSpots=artLook(mode)?validArtSpots(p.get('spots')):'';artLead=validArtLead(mode+1,p.get('lead'));t=shareNumber(p,'time',0,10000000,0,false);
 playing=p.get('play')!=='0';
 $('play').textContent=playing?'一時停止':'再生';$('status').textContent=playing?'実行中':'一時停止中';$('tag').textContent=playing?'LIVE CANVAS':'PAUSED CANVAS';syncFullPlay();
 resize();updateVals();dirty=true;last=performance.now();render();
}
function makeShareUrl(){
 const url=new URL(location.href),fontOption=$('font').selectedOptions[0];
 url.search='';url.searchParams.set('tech',mode+1);
 url.hash=new URLSearchParams({
  v:'1',text:$('word').value,...(subtitleText()?{subtitle:subtitleText()}:{}),a:values[mode][0],b:values[mode][1],
  ink:ink(),bg:bg(),...(artSpots?{spots:artSpots}:{}),...(artLead?{lead:artLead}:{}),font:fontOption?.dataset.localFontToken??(fontOption?.id==='customFontOption'?'sans-serif':$('font').value),
  weight:$('weight').value,size:$('size').value,speed:$('speed').value,
  seed,target:targetWord,...labArtParams(),...backgroundParams(currentBackground),typography:typographyMode,layout:layoutMode,...formatParams(currentFormat),...silhouetteParams(currentSilhouette),play:playing?'1':'0',time:Number(t.toFixed(6))
 }).toString();
 return url.href;
}
function syncShareUrl(){
 clearTimeout(shareTimer);
 if(!shareReady||thumbMode||gifExporting)return null;
 labUIRefresh();
 const url=makeShareUrl();
 try{if(url!==location.href)history.replaceState(history.state,'',url)}catch{}
 return url;
}
function scheduleShareUrl(){if(!shareReady||thumbMode||gifExporting)return;clearTimeout(shareTimer);shareTimer=setTimeout(syncShareUrl,120)}
function showShareFeedback(message){
 const el=isStageFull()?$('fsShareFeedback'):$('shareFeedback');
 for(const id of ['shareFeedback','fsShareFeedback'])$(id).classList.remove('visible');
 if(isStageFull())hideFontNotice();el.textContent=message;el.classList.add('visible');clearTimeout(shareFeedbackTimer);shareFeedbackTimer=setTimeout(()=>el.classList.remove('visible'),isStageFull()?1400:3200);
}
async function copyShareUrl(){
 const full=syncShareUrl();if(!full)return;const url=ShareCode.shorten(full);
 const warning=$('font').selectedOptions[0]?.id==='customFontOption'?'（ローカルフォントは共有先で標準書体になります）':mic?'（マイク入力は共有されません）':'';
 try{if(!navigator.clipboard?.writeText)throw new Error('clipboard unavailable');await navigator.clipboard.writeText(url);showShareFeedback('URLをコピーしました'+warning)}
 catch{const field=document.createElement('textarea');field.value=url;field.style.position='fixed';field.style.opacity='0';(isStageFull()?stage:document.body).append(field);field.select();let copied=false;try{copied=document.execCommand('copy')}catch{}field.remove();if(copied)showShareFeedback('URLをコピーしました'+warning);else window.prompt('共有URLをコピーしてください'+warning,url)}
}


