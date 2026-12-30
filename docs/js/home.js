validateRegistry();
document.getElementById('techCount').textContent=modes.length.toLocaleString('ja-JP');
document.getElementById('categoryCount').textContent=new Set(modes.map(m=>m[1])).size;
const colors=[['#efe8c9','#161b19'],['#e5e5c6','#182f2c'],['#d9b36a','#182947'],['#ece6d4','#29262f'],['#75d5d2','#14292b'],['#efe8c9','#161b19'],['#2d302a','#f7e8b5'],['#68f5ff','#142a3c'],['#eeb4e5','#3b1d36']];
const jobs=[...document.querySelectorAll('[data-art]')].map((el,i)=>({el,id:Number(el.dataset.art),text:el.textContent.trim(),ink:colors[i][0],bg:colors[i][1],requestId:i+1})).filter(j=>j.id<=modes.length);
const frame=document.createElement('iframe');frame.className='preview-frame';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.title='文字表現の描画';
const origin=location.protocol==='file:'?'*':location.origin;
let current=null,timer;
function next(){clearTimeout(timer);current=jobs.shift();if(!current){frame.remove();return}const {id,text,ink,bg,requestId}=current;frame.contentWindow.postMessage({type:'typography-preview',id,text,ink,bg,requestId,previewWidth:640},origin);timer=setTimeout(next,10000)}
window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||(location.protocol!=='file:'&&e.origin!==location.origin))return;if(e.data?.type==='typography-preview-ready'){if(!current)next();return}if(e.data?.type!=='typography-preview-result'||e.data.requestId!==current?.requestId)return;if(typeof e.data.image==='string'&&/^data:image\/(webp|png);base64,/.test(e.data.image)){const im=document.createElement('img');im.alt='';im.src=e.data.image;current.el.replaceChildren(im)}next()});
frame.src='./lab.html?thumbnail=1&v='+modes.length+'d';document.body.append(frame);
