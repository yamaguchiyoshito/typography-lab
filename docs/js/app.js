function frame(now){if(gifExporting){last=now;requestAnimationFrame(frame);return;}const dt=Math.min(.06,(now-last)/1000);last=now;if(playing)t+=dt*Number($('speed').value)/100;render();requestAnimationFrame(frame)}
function buildList(){if(thumbMode)return;let el=$('list');el.innerHTML='';const query=$('search').value.trim().toLowerCase();for(const group of [...new Set(modes.map(m=>m[1]))]){let ids=modes.map((m,i)=>[m,i]).filter(([m])=>m[1]===group&&(m.join(' ').toLowerCase().includes(query)));if(!ids.length)continue;let label=document.createElement('div');label.className='group';label.textContent=group;el.append(label);for(const [m,i] of ids){let btn=document.createElement('button');btn.className='tech'+(mode===i?' active':'');btn.setAttribute('aria-pressed',mode===i);btn.innerHTML='<span class="num">'+String(i+1).padStart(2,'0')+'</span>'+m[0];btn.onclick=()=>selectMode(i);el.append(btn)}}}
function disconnectMic(){if(micStream)micStream.getTracks().forEach(x=>x.stop());if(micCtx)micCtx.close().catch(()=>{});mic=micStream=micCtx=audioData=null}
function selectMode(i){if(mode===27&&i!==27)disconnectMic();mode=((i%modes.length)+modes.length)%modes.length;t=0;ripple=null;pointerTrail=[];const m=modes[mode];$('name').textContent=m[0];$('desc').textContent=m[2];$('count').textContent=String(mode+1).padStart(2,'0')+' / '+modes.length;$('detail').textContent=m[5];$('mobileTech').value=mode;buildList();$('params').innerHTML='';m.slice(3,5).forEach((label,j)=>{const d=document.createElement('div');d.className='field';d.innerHTML='<label for="p'+j+'">'+label+' <span class="value" id="val'+j+'">'+values[mode][j]+'</span></label><input id="p'+j+'" type="range" min="0" max="100" value="'+values[mode][j]+'">';$('params').append(d);$('p'+j).oninput=e=>{$('val'+j).textContent=e.target.value;values[mode][j]=Number(e.target.value)}});$('extra').innerHTML='';if(mode===16||(mode>=340&&mode<=345)||mode===448||mode===449||mode===468||mode===478||[480,481,482,483,484,485,486,490,491,506,572,573,574,575,576,577,590,591,592].includes(mode)){$('extra').innerHTML='<div class="field"><label for="target">変換先</label><input id="target" type="text" value="世界のかたち" maxlength="32"></div>';$('target').value=targetWord;$('target').oninput=()=>{targetWord=$('target').value;dirty=true}}if(mode===27){$('extra').innerHTML='<button class="mic" id="mic">マイクを使用（任意）</button><div class="note" id="micNote">現在：擬似信号</div>';$('mic').onclick=async()=>{if(mic){disconnectMic();$('mic').textContent='マイクを使用（任意）';$('micNote').textContent='現在：擬似信号';return}try{if(!navigator.mediaDevices?.getUserMedia)throw Error('マイクAPI非対応');let stream=await navigator.mediaDevices.getUserMedia({audio:true});if(mode!==27){stream.getTracks().forEach(track=>track.stop());return}micStream=stream;micCtx=new AudioContext();await micCtx.resume();mic=micCtx.createAnalyser();mic.fftSize=1024;micCtx.createMediaStreamSource(micStream).connect(mic);audioData=new Uint8Array(mic.frequencyBinCount);$('mic').textContent='マイクを停止';$('micNote').textContent='現在：実測信号（録音・送信なし）'}catch(e){disconnectMic();if($('micNote'))$('micNote').textContent='マイクを利用できません。擬似信号で継続。'}}}dirty=true}
$('mobileTech').innerHTML=modes.map((m,i)=>'<option value="'+i+'">'+String(i+1).padStart(2,'0')+' '+m[0]+'</option>').join('');$('mobileTech').onchange=e=>selectMode(Number(e.target.value));$('search').oninput=buildList;$('prev').onclick=()=>selectMode(mode-1);$('next').onclick=()=>selectMode(mode+1);$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'一時停止':'再生';$('status').textContent=playing?'実行中':'一時停止中';$('tag').textContent=playing?'LIVE CANVAS':'PAUSED CANVAS'};$('restart').onclick=()=>{t=0;ripple=null};$('random').onclick=()=>{seed=Math.floor(Math.random()*1000000);values[mode]=[Math.floor(rand(1)*85+10),Math.floor(rand(2)*85+10)];selectMode(mode)};$('reset').onclick=()=>{values[mode]=defaults[mode].slice();$('speed').value=100;$('size').value=100;updateVals();selectMode(mode)};
function updateVals(){$('sizeVal').textContent=$('size').value+'%';$('speedVal').textContent=(Number($('speed').value)/100).toFixed(2)+'×'}
// Global foreground/background presets preserve manual color editing.
const paletteRows=paletteGroups.flatMap(([,rows])=>rows);
for(const [group,rows] of paletteGroups){const optgroup=document.createElement('optgroup');optgroup.label=group;for(const [name,fg,bg] of rows){const option=document.createElement('option');option.value=fg+'|'+bg;option.textContent=name;optgroup.append(option)}$('palette').append(optgroup)}
function updatePalette(){let val=ink()+'|'+bg();$('palette').value=paletteRows.some(([,f,b])=>f+'|'+b===val)?val:'custom';$('paletteInk').style.backgroundColor=ink();$('paletteBg').style.backgroundColor=bg()}
function applyPalette(f,b){$('ink').value=f;$('bg').value=b;updatePalette()}
$('palette').onchange=()=>{if($('palette').value!=='custom')applyPalette(...$('palette').value.split('|'))};
$('paletteRandom').onclick=()=>{let rows=paletteRows.filter(([,f,b])=>f!==ink()||b!==bg());let [,f,b]=rows[Math.floor(Math.random()*rows.length)];applyPalette(f,b)};
$('paletteSwap').onclick=()=>{let f=ink(),b=bg();applyPalette(b,f)};
for(let id of ['ink','bg'])$(id).addEventListener('input',updatePalette);updatePalette();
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
  status.textContent='適用済み：'+file.name+'（このページを開いている間のみ）';
 }catch(err){if(id===fontLoadId)status.textContent='読み込めませんでした。対応するフォントファイルを選択してください。'}
});
for(const id of ['word','font','weight','size'])$(id).addEventListener('input',()=>{dirty=true;updateVals()});$('speed').oninput=updateVals;
$('save').onclick=()=>{render();canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Typography-'+String(mode+1).padStart(2,'0')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)},'image/png')};
// Native fullscreen where supported; CSS viewport fallback for restricted browsers.
const fullBtn=$('fullscreenToggle');let fullFallback=false,fullTimer=null,fontNoticeTimer=null;
const isStageFull=()=>document.fullscreenElement===stage||fullFallback;
function revealFullControl(){if(!isStageFull())return;stage.classList.remove('controls-faded');clearTimeout(fullTimer);fullTimer=setTimeout(()=>stage.classList.add('controls-faded'),1600)}
function hideFontNotice(){clearTimeout(fontNoticeTimer);$('fontNotice').classList.remove('visible')}
function nextFont(){const f=$('font');f.selectedIndex=(f.selectedIndex+1)%f.options.length;f.dispatchEvent(new Event('input'));if(!playing)render();if(isStageFull()){const notice=$('fontNotice');notice.textContent=f.options[f.selectedIndex].textContent;notice.classList.add('visible');clearTimeout(fontNoticeTimer);fontNoticeTimer=setTimeout(hideFontNotice,1400)}}
function syncFullscreen(){const active=isStageFull();stage.classList.toggle('is-fullscreen',active);document.body.classList.toggle('canvas-fullscreen',active);fullBtn.setAttribute('aria-label',active?'全画面表示を終了':'全画面表示');fullBtn.title=active?'全画面表示を終了':'全画面表示';fullBtn.setAttribute('aria-pressed',String(active));clearTimeout(fullTimer);stage.classList.remove('controls-faded');if(active)revealFullControl();else hideFontNotice();requestAnimationFrame(resize)}
fullBtn.onclick=async()=>{if(isStageFull()){if(document.fullscreenElement===stage){try{await document.exitFullscreen()}catch(err){return}}else fullFallback=false;syncFullscreen();return}try{if(!stage.requestFullscreen)throw Error('unsupported');await stage.requestFullscreen()}catch(err){fullFallback=true}syncFullscreen()};
document.addEventListener('fullscreenchange',syncFullscreen);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&fullFallback){fullFallback=false;syncFullscreen();return}
 if(!isStageFull()||e.defaultPrevented)return;
 if((e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key.toLowerCase()==='f')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.target?.matches?.('input, textarea, select, [contenteditable="true"]')){
  e.preventDefault();
  if(e.key.toLowerCase()==='f')nextFont();else selectMode(mode+(e.key==='ArrowLeft'?-1:1));
  // Keep an already-hidden toolbar hidden so keyboard browsing is screenshot-ready.
  if(!stage.classList.contains('controls-faded'))revealFullControl();return;
 }
 revealFullControl();
});
for(const event of ['pointermove','pointerdown','touchstart']) stage.addEventListener(event,revealFullControl,{passive:true});
fullBtn.addEventListener('focus',revealFullControl);
$('fsFont').onclick=()=>{nextFont();revealFullControl()};$('fsFont').addEventListener('focus',revealFullControl);
const fullActions={fsPrev:'prev',fsNext:'next',fsRandom:'random',fsPlay:'play',fsRestart:'restart',fsExit:'fullscreenToggle'};
function syncFullPlay(){const btn=$('fsPlay'),label=playing?'一時停止':'再生';btn.setAttribute('aria-label',label);btn.title=label;btn.querySelector('path').setAttribute('d',playing?'M9 5v14M15 5v14':'M8 5l12 7-12 7z')}
for(const [id,targetId] of Object.entries(fullActions)){const btn=$(id);btn.onclick=()=>{$(targetId).click();syncFullPlay();revealFullControl()};btn.addEventListener('focus',revealFullControl)}
$('play').addEventListener('click',syncFullPlay);syncFullPlay();
initializeGifExport();
window.addEventListener('pagehide',disconnectMic);
if(thumbMode){
 document.body.classList.add('thumbnail-mode');$('word').value='文字表現';playing=false;resize();const previewCanvas=document.createElement('canvas');previewCanvas.width=320;previewCanvas.height=200;const previewContext=previewCanvas.getContext('2d');const origin=location.protocol==='file:'?'*':location.origin;
 window.addEventListener('message',e=>{
  if(e.source!==parent||(location.protocol!=='file:'&&e.origin!==location.origin)||e.data?.type!=='typography-preview'||!Number.isInteger(e.data.id)||e.data.id<1||e.data.id>modes.length)return;
  const id=e.data.id,requestId=e.data.requestId;try{
  const validColor=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
  $('word').value=typeof e.data.text==='string'?e.data.text.slice(0,32):'文字表現';
  $('ink').value=validColor(e.data.ink)?e.data.ink:'#efe8c9';$('bg').value=validColor(e.data.bg)?e.data.bg:'#161b19';
  mode=id-1;t=.8;seed=321;values[mode]=defaults[mode].slice();dirty=true;render();const width=e.data.previewWidth===640?640:320;if(previewCanvas.width!==width){previewCanvas.width=width;previewCanvas.height=width*5/8}previewContext.drawImage(canvas,0,0,previewCanvas.width,previewCanvas.height);parent.postMessage({type:'typography-preview-result',id,requestId,image:previewCanvas.toDataURL('image/webp',.82)},origin)}catch(err){parent.postMessage({type:'typography-preview-result',id,requestId,error:true},origin)}
 });
 parent.postMessage({type:'typography-preview-ready'},origin);
}else{
 const fragment=new URLSearchParams(location.hash.slice(1));const sharedText=fragment.get('text');if(sharedText!==null)$('word').value=sharedText.slice(0,32);
 const sharedInk=fragment.get('ink'),sharedBg=fragment.get('bg');if(sharedInk&&sharedBg&&/^#[0-9a-f]{6}$/i.test(sharedInk)&&/^#[0-9a-f]{6}$/i.test(sharedBg))applyPalette(sharedInk,sharedBg);
 resize();updateVals();const initialTech=Number(new URLSearchParams(location.search).get("tech"));selectMode(Number.isInteger(initialTech)&&initialTech>=1&&initialTech<=modes.length?initialTech-1:0);requestAnimationFrame(frame);
}

const compositionLink=$('compositionLink');
compositionLink?.addEventListener('click',()=>{compositionLink.href='./composition.html?'+new URLSearchParams({tech:mode+1,text:word(),ink:ink(),bg:bg(),font:$('font').value,weight:$('weight').value,size:$('size').value,a:values[mode][0],b:values[mode][1]})});
