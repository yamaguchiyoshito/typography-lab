validateRegistry();
const $=id=>document.getElementById(id),all=modes.map((m,i)=>({id:i+1,name:m[0],category:m[1]})),cats=[...new Set(all.map(x=>x.category))],palettes=paletteGroups.flatMap(([group,rows])=>rows.map(([name,ink,bg])=>({group,name,ink,bg})));
const featured=[1317,1318,1319,1311,1312,1313,1314,1315,1316,1285,1286,1290,1299,1305,1308,1,74,299,418,732,854,871,901,926,951,976,1000,1201,1211,1221,1231,1241,1251,1261,1264,1269,1273,1277,1284].filter(id=>id<=all.length),batchSize=24;
fillPresetSelect($('typographyPreset'),typographyPresets);fillPresetSelect($('layoutPreset'),layoutPresets);
for(const [id,name,,label] of formatRows)$('formatPreset').add(new Option(name+' · '+label,id));
$('formatPreset').onchange=()=>{$('layoutPreset').value=$('formatPreset').value==='screen'?'original':'format-auto';render();syncGalleryUrl()};
for(const id of ['typographyPreset','layoutPreset'])$(id).onchange=()=>{render();syncGalleryUrl()};
let gallerySilhouette={...silhouetteDefault};
const figureSelect=$('silMaterial');
figureSelect.add(new Option('なし','none'));
for(const [layout,label,,,id] of silhouetteLayouts){
 const name=silhouetteActiveAssets.find(a=>a.id===id).name;
 figureSelect.add(new Option(name+' ／ '+label,layout));
}
figureSelect.onchange=()=>{
 const row=silhouetteLayouts.find(r=>r[0]===figureSelect.value);
 gallerySilhouette=row?silhouetteState({id:row[4],layout:row[0],opacity:100}):{...silhouetteDefault};
 figureSelect.querySelector('[value=legacy]')?.remove();
 render();syncGalleryUrl();
};
let palette=palettes[0],shown=0,order=[],debounce,shareFeedbackTimer,restoringShare=false;
const backgroundPicker=mountBackgroundPicker($('backgroundPicker'),{getColors:()=>[palette.ink,palette.bg],onChange:()=>{render();syncGalleryUrl()}});
const colorKey=p=>p.ink+'|'+p.bg;
function appendOption(select,value,name){let o=document.createElement('option');o.value=value;o.textContent=name;select.append(o)}
for(let c of cats)appendOption($('category'),c,c+'（'+all.filter(e=>e.category===c).length+'）');
const quick=[0,8,16,24,27,40].map(i=>palettes[i]),more=document.querySelector('.more-colors'),summary=more.querySelector('summary');
const defaultGalleryText=$('textInput').defaultValue;
const displayText=()=>$('textInput').value.trim()||defaultGalleryText;
const displaySubtitle=()=>Array.from($('subtitleInput').value).slice(0,64).join('').trim();
for(let p of quick){let btn=document.createElement('button');btn.type='button';btn.className='swatch';btn.style.backgroundColor=p.bg;btn.style.color=p.ink;btn.textContent='Aa';btn.dataset.color=colorKey(p);btn.title=p.name;btn.setAttribute('aria-label',p.name);btn.onclick=()=>setPalette(p);$('swatches').append(btn)}
for(let [group,rows] of paletteGroups){
 const section=document.createElement('section');section.className='palette-group';
 const title=document.createElement('h2');title.textContent=group;const grid=document.createElement('div');grid.className='palette-cards';
 for(let [name,ink,bg] of rows){let p={name,ink,bg},btn=document.createElement('button');btn.type='button';btn.className='palette-card';btn.dataset.color=colorKey(p);btn.title=name;btn.setAttribute('aria-label',name);const sample=document.createElement('span');sample.className='palette-sample';sample.style.color=ink;sample.style.backgroundColor=bg;sample.textContent=displayText();const caption=document.createElement('span');caption.className='palette-name';caption.textContent=name;btn.append(sample,caption);btn.onclick=()=>setPalette(p);grid.append(btn)}
 section.append(title,grid);$('paletteGrid').append(section);
}
function syncPaletteText(){for(let el of document.querySelectorAll('.palette-sample'))el.textContent=displayText();$('customPreview').textContent=displayText()}
function setPalette(p){
 palette=p;backgroundPicker.refresh();$('customInk').value=p.ink;$('customBg').value=p.bg;
 for(let btn of document.querySelectorAll('.swatch,.palette-card'))btn.setAttribute('aria-pressed',String(btn.dataset.color===colorKey(p)));
 $('activePalette').textContent=p.name;$('customPreview').style.backgroundColor=p.bg;$('customPreview').style.color=p.ink;
 let extended=!quick.some(x=>colorKey(x)===colorKey(p));summary.classList.toggle('has-custom',extended);summary.style.backgroundColor=extended?p.bg:'';summary.style.color=extended?p.ink:'';summary.title='その他の配色 · '+p.name;
 syncPaletteText();render();syncGalleryUrl()
}
function positionPanel(){if(!more.open)return;let top=Math.min(innerHeight-130,summary.getBoundingClientRect().bottom+8);more.style.setProperty('--panel-top',Math.max(8,top)+'px')}
function closeColors(){if(more.open){more.open=false;summary.focus()}}
more.addEventListener('toggle',positionPanel);window.addEventListener('resize',positionPanel);window.addEventListener('scroll',positionPanel,{passive:true});
$('closeColors').onclick=closeColors;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){e.preventDefault();closeColors()}});
document.addEventListener('pointerdown',e=>{if(more.open&&!more.contains(e.target))more.open=false});
function resetOrder(shuffle=false){let c=$('category').value;order=c?all.filter(e=>e.category===c).map(e=>e.id):[...featured,...all.map(e=>e.id).filter(i=>!featured.includes(i))];order=order.filter(i=>!retiredTechniques.has(i-1));if(shuffle)for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}shown=Math.min(batchSize,order.length);render()}
$('category').onchange=()=>resetOrder();$('sample').onclick=()=>resetOrder(true);
$('subtitleInput').oninput=()=>{syncGalleryUrl();clearTimeout(debounce);debounce=setTimeout(render,180)};
$('textInput').oninput=()=>{syncPaletteText();syncGalleryUrl();clearTimeout(debounce);debounce=setTimeout(render,180)};
for(let id of ['customInk','customBg'])$(id).oninput=()=>setPalette({name:'任意色',ink:$('customInk').value,bg:$('customBg').value});
const cache=new Map(),queue=new Map();let frame=null,ready=false,busy=null,timer=null,requestId=0;
const origin=location.protocol==='file:'?'*':location.origin;
function createFrame(){if(frame)return;frame=document.createElement('iframe');frame.className='preview-frame';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.title='組合せ描画';frame.src='./lab.html?thumbnail=1&v=72de5e49';document.body.append(frame)}
function setImage(el,src){if(!el||!src)return;let node=el.querySelector('.preview');if(node?.tagName==='IMG')return;let im=document.createElement('img');im.className='preview';im.alt=el.getAttribute('aria-label')+'のプレビュー';im.src=src;node.replaceWith(im)}
function pump(){if(!ready||busy)return;for(let [key,job] of queue){queue.delete(key);if(cache.has(key))continue;busy={key,id:++requestId};frame.contentWindow.postMessage({type:'typography-preview',id:job.id,text:job.text,subtitle:job.subtitle,ink:job.ink,bg:job.bg,previewWidth:640,typography:job.typography,layout:job.layout,background:job.background,format:job.format,silhouette:job.silhouette,requestId:busy.id},origin);timer=setTimeout(()=>{busy=null;pump()},10000);return}}
const jobs=new Map();
const observer=new IntersectionObserver(rows=>{for(let r of rows){if(!r.isIntersecting)continue;observer.unobserve(r.target);let key=r.target.dataset.key;if(cache.has(key))setImage(r.target,cache.get(key));else if(jobs.has(key))queue.set(key,jobs.get(key))}if(queue.size){createFrame();pump()}},{rootMargin:'300px'});
window.addEventListener('message',e=>{if(!frame||e.source!==frame.contentWindow||(location.protocol!=='file:'&&e.origin!==location.origin))return;if(e.data?.type==='typography-preview-ready'){ready=true;pump();return}if(e.data?.type!=='typography-preview-result'||!busy||e.data.requestId!==busy.id)return;clearTimeout(timer);let key=busy.key;busy=null;if(typeof e.data.image==='string'&&/^data:image\/(webp|png);base64,/.test(e.data.image)){cache.set(key,e.data.image);if(cache.size>120)cache.delete(cache.keys().next().value);for(let el of document.querySelectorAll('.combination'))if(el.dataset.key===key)setImage(el,e.data.image)}pump()});
function tile(id,text,p){let typography=$('typographyPreset').value,layout=$('layoutPreset').value,job={id,text,subtitle:displaySubtitle(),ink:p.ink,bg:p.bg,typography,layout,background:backgroundPicker.get(),silhouette:gallerySilhouette,format:{...formatDefault,id:$('formatPreset').value}},key=JSON.stringify(job),a=document.createElement('a');a.className='combination';a.dataset.key=key;a.setAttribute('aria-label',all[id-1].name+' / '+text+' / '+p.name);a.href='./lab.html?tech='+id+'#'+new URLSearchParams({text,...(job.subtitle?{subtitle:job.subtitle}:{}),ink:p.ink,bg:p.bg,typography,layout,...backgroundParams(job.background),...formatParams(job.format),...silhouetteParams(job.silhouette)}).toString();a.target='typography-lab-preview';const preview=document.createElement('div');preview.className='preview';preview.style.backgroundColor=p.bg;preview.style.color=p.ink;preview.textContent=text;let cap=document.createElement('div');cap.className='tile-caption';let strong=document.createElement('strong');strong.textContent=all[id-1].name.replace(/^文字の/,'');let number=document.createElement('span');number.textContent=String(id).padStart(3,'0');cap.append(strong,number);a.append(preview,cap);jobs.set(key,job);if(cache.has(key))setImage(a,cache.get(key));return a}
function updateCount(){$('resultCount').textContent=shown+' / '+order.length;$('loadMore').hidden=shown>=order.length}
function appendTiles(ids){const root=$('gallery'),text=displayText(),cards=ids.map(id=>tile(id,text,palette));root.append(...cards);for(let card of cards)if(!cache.has(card.dataset.key))observer.observe(card)}
function render(){observer.disconnect();queue.clear();jobs.clear();$('gallery').replaceChildren();appendTiles(order.slice(0,shown));updateCount();scheduleMore()}
let fillPending=false;
function scheduleMore(){if(fillPending)return;fillPending=true;requestAnimationFrame(()=>{fillPending=false;const button=$('loadMore');if(!button.hidden&&button.getBoundingClientRect().top<innerHeight+200)showMore()})}
function showMore(){if(shown>=order.length)return;let start=shown;shown=Math.min(order.length,shown+batchSize);appendTiles(order.slice(start,shown));updateCount();scheduleMore()}
$('loadMore').onclick=showMore;
const moreObserver=new IntersectionObserver(rows=>{if(rows.some(r=>r.isIntersecting))showMore()},{rootMargin:'200px'});moreObserver.observe($('loadMore'));
$('backTop').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
window.addEventListener('scroll',()=>{$('backTop').hidden=scrollY<500},{passive:true});
// Change only layout, preserving text, palette, page and loaded previews.
const columnCount=$('columnCount');
try{const saved=localStorage.getItem('typography-gallery-columns');if(saved&&/^[1-8]$/.test(saved))columnCount.value=saved}catch{}
function updateColumns(){const n=Number(columnCount.value),width=$('gallery').clientWidth,fit=Math.max(1,Math.floor((width+9)/119));$('gallery').style.setProperty('--columns',Math.min(n,fit));scheduleMore()}
columnCount.onchange=()=>{updateColumns();try{localStorage.setItem('typography-gallery-columns',columnCount.value)}catch{}};
window.addEventListener('resize',updateColumns);
resetOrder();restoreGalleryUrl();updateColumns();
window.addEventListener('hashchange',restoreGalleryUrl);
$('shareUrl').onclick=copyGalleryUrl;

// Use the same text/ink/bg fragment schema as lab.html. Query parameters
// are also accepted, and the fragment wins if both are present.
function restoreGalleryUrl(){
 clearTimeout(debounce);restoringShare=true;
 const p=new URLSearchParams(location.search);
 for(const [k,v] of new URLSearchParams(location.hash.slice(1)))p.set(k,v);
 gallerySilhouette=silhouetteFromParams(p);
 figureSelect.querySelector('[value=legacy]')?.remove();
 const row=silhouetteLayouts.find(r=>r[0]===gallerySilhouette.layout&&r[4]===gallerySilhouette.id);
 if(gallerySilhouette.id!=='none'&&!row)figureSelect.add(new Option('共有された人物設定','legacy'));
 figureSelect.value=gallerySilhouette.id==='none'?'none':row?.[0]||'legacy';
 backgroundPicker.set(backgroundFromParams(p));$('formatPreset').value=formatFromParams(p).id;$('typographyPreset').value=validPreset(typographyPresets,p.get('typography'));$('layoutPreset').value=validPreset(layoutPresets,p.get('layout'));
 $('textInput').value=Array.from(p.get('text')??defaultGalleryText).slice(0,32).join('');
 $('subtitleInput').value=Array.from(p.get('subtitle')??'').slice(0,64).join('');
 const color=(key,fallback)=>/^#[0-9a-f]{6}$/i.test(p.get(key)??'')?p.get(key).toLowerCase():fallback;
 const ink=color('ink',palettes[0].ink),bg=color('bg',palettes[0].bg);
 setPalette(palettes.find(c=>c.ink===ink&&c.bg===bg)||{name:'任意色',ink,bg});
 restoringShare=false;
}
function syncGalleryUrl(){
 const url=new URL(location.href);
 for(const key of ['text','subtitle','ink','bg','typography','layout','background','bgStrength','bgScale','bgMotion','bgSignal'])url.searchParams.delete(key);
 url.hash=new URLSearchParams({text:displayText(),...(displaySubtitle()?{subtitle:displaySubtitle()}:{}),ink:palette.ink,bg:palette.bg,typography:$('typographyPreset').value,layout:$('layoutPreset').value,...backgroundParams(backgroundPicker.get()),...formatParams({...formatDefault,id:$('formatPreset').value}),...silhouetteParams(gallerySilhouette)}).toString();
 if(!restoringShare)try{if(url.href!==location.href)history.replaceState(history.state,'',url.href)}catch{}
 return url.href;
}
function showShareFeedback(){
 const el=$('shareFeedback');el.textContent='URLをコピーしました';el.classList.add('visible');clearTimeout(shareFeedbackTimer);shareFeedbackTimer=setTimeout(()=>el.classList.remove('visible'),1400);
}
async function copyGalleryUrl(){
 const url=syncGalleryUrl();
 try{if(!navigator.clipboard?.writeText)throw new Error('clipboard unavailable');await navigator.clipboard.writeText(url);showShareFeedback()}
 catch{const field=document.createElement('textarea');field.value=url;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();let copied=false;try{copied=document.execCommand('copy')}catch{}field.remove();if(copied)showShareFeedback();else window.prompt('共有URLをコピーしてください',url)}
}



