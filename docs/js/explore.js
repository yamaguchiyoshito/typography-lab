validateRegistry();
const $=id=>document.getElementById(id),all=modes.map((m,i)=>({id:i+1,name:m[0],category:m[1]})),cats=[...new Set(all.map(x=>x.category))],palettes=paletteGroups.flatMap(([group,rows])=>rows.map(([name,ink,bg])=>({group,name,ink,bg})));
const featured=[1,74,299,418,732,854,871,901,926,951,976,1000].filter(id=>id<=all.length),pageSize=12;
let palette=palettes[0],page=0,order=[],debounce;
const colorKey=p=>p.ink+'|'+p.bg;
function appendOption(select,value,name){let o=document.createElement('option');o.value=value;o.textContent=name;select.append(o)}
for(let c of cats)appendOption($('category'),c,c+'（'+all.filter(e=>e.category===c).length+'）');
appendOption($('palette'),'custom','任意色');
for(let [group,rows] of paletteGroups){let g=document.createElement('optgroup');g.label=group;for(let [name,ink,bg] of rows)appendOption(g,ink+'|'+bg,name);$('palette').append(g)}
const quick=[0,8,16,24,27,40].map(i=>palettes[i]);
for(let p of quick){let btn=document.createElement('button');btn.type='button';btn.className='swatch';btn.style.backgroundColor=p.bg;btn.style.color=p.ink;btn.textContent='Aa';btn.dataset.color=colorKey(p);btn.title=p.name;btn.setAttribute('aria-label',p.name);btn.onclick=()=>setPalette(p);$('swatches').append(btn)}
function setPalette(p){palette=p;$('palette').value=palettes.some(x=>colorKey(x)===colorKey(p))?colorKey(p):'custom';$('customInk').value=p.ink;$('customBg').value=p.bg;for(let btn of $('swatches').children)btn.setAttribute('aria-pressed',String(btn.dataset.color===colorKey(p)));render()}
function resetOrder(shuffle=false){let c=$('category').value;order=c?all.filter(e=>e.category===c).map(e=>e.id):[...featured,...all.map(e=>e.id).filter(i=>!featured.includes(i))];if(shuffle)for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}page=0;render()}
$('category').onchange=()=>resetOrder();$('sample').onclick=()=>resetOrder(true);$('prevPage').onclick=()=>{if(page>0){page--;render()}};$('nextPage').onclick=()=>{if((page+1)*pageSize<order.length){page++;render()}};
$('textInput').oninput=()=>{clearTimeout(debounce);debounce=setTimeout(render,180)};
$('palette').onchange=()=>{let p=palettes.find(x=>colorKey(x)===$('palette').value);if(p){setPalette(p);document.querySelector('.more-colors').open=false}};
for(let id of ['customInk','customBg'])$(id).oninput=()=>setPalette({name:'任意色',ink:$('customInk').value,bg:$('customBg').value});
const cache=new Map(),queue=new Map();let frame=null,ready=false,busy=null,timer=null,requestId=0;
const origin=location.protocol==='file:'?'*':location.origin;
function createFrame(){if(frame)return;frame=document.createElement('iframe');frame.className='preview-frame';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.title='組合せ描画';frame.src='./index.html?thumbnail=1&v='+modes.length+'b';document.body.append(frame)}
function setImage(el,src){if(!el||!src)return;let node=el.querySelector('.preview');if(node?.tagName==='IMG')return;let im=document.createElement('img');im.className='preview';im.alt=el.getAttribute('aria-label')+'のプレビュー';im.src=src;node.replaceWith(im)}
function pump(){if(!ready||busy)return;for(let [key,job] of queue){queue.delete(key);if(cache.has(key))continue;busy={key,id:++requestId};frame.contentWindow.postMessage({type:'typography-preview',id:job.id,text:job.text,ink:job.ink,bg:job.bg,previewWidth:640,requestId:busy.id},origin);timer=setTimeout(()=>{busy=null;pump()},10000);return}}
const jobs=new Map();
const observer=new IntersectionObserver(rows=>{for(let r of rows){if(!r.isIntersecting)continue;observer.unobserve(r.target);let key=r.target.dataset.key;if(cache.has(key))setImage(r.target,cache.get(key));else if(jobs.has(key))queue.set(key,jobs.get(key))}if(queue.size){createFrame();pump()}},{rootMargin:'300px'});
window.addEventListener('message',e=>{if(!frame||e.source!==frame.contentWindow||(location.protocol!=='file:'&&e.origin!==location.origin))return;if(e.data?.type==='typography-preview-ready'){ready=true;pump();return}if(e.data?.type!=='typography-preview-result'||!busy||e.data.requestId!==busy.id)return;clearTimeout(timer);let key=busy.key;busy=null;if(typeof e.data.image==='string'&&/^data:image\/(webp|png);base64,/.test(e.data.image)){cache.set(key,e.data.image);if(cache.size>120)cache.delete(cache.keys().next().value);for(let el of document.querySelectorAll('.combination'))if(el.dataset.key===key)setImage(el,e.data.image)}pump()});
function tile(id,text,p){let job={id,text,ink:p.ink,bg:p.bg},key=JSON.stringify(job),a=document.createElement('a');a.className='combination';a.dataset.key=key;a.setAttribute('aria-label',all[id-1].name+' / '+text+' / '+p.name);a.href='./index.html?tech='+id+'#'+new URLSearchParams({text,ink:p.ink,bg:p.bg}).toString();a.target='typography-lab-preview';const preview=document.createElement('div');preview.className='preview';preview.style.backgroundColor=p.bg;preview.style.color=p.ink;preview.textContent=text;let cap=document.createElement('div');cap.className='tile-caption';let strong=document.createElement('strong');strong.textContent=all[id-1].name.replace(/^文字の/,'');let number=document.createElement('span');number.textContent=String(id).padStart(3,'0');cap.append(strong,number);a.append(preview,cap);jobs.set(key,job);if(cache.has(key))setImage(a,cache.get(key));return a}
function render(){observer.disconnect();queue.clear();jobs.clear();let text=$('textInput').value.trim()||'認識のかたち',root=$('gallery'),start=page*pageSize,ids=order.slice(start,start+pageSize);root.replaceChildren(...ids.map(id=>tile(id,text,palette)));for(let card of root.querySelectorAll('.combination'))if(!cache.has(card.dataset.key))observer.observe(card);$('resultCount').textContent=(start+1)+'–'+(start+ids.length)+' / '+order.length;$('prevPage').disabled=page===0;$('nextPage').disabled=start+pageSize>=order.length}
// Change only layout, preserving text, palette, page and loaded previews.
const columnCount=$('columnCount');
try{const saved=localStorage.getItem('typography-gallery-columns');if(saved&&/^[1-8]$/.test(saved))columnCount.value=saved}catch{}
function updateColumns(){const n=Number(columnCount.value),width=$('gallery').clientWidth,fit=Math.max(1,Math.floor((width+9)/119));$('gallery').style.setProperty('--columns',Math.min(n,fit))}
columnCount.onchange=()=>{updateColumns();try{localStorage.setItem('typography-gallery-columns',columnCount.value)}catch{}};
window.addEventListener('resize',updateColumns);
resetOrder();setPalette(palette);updateColumns();
