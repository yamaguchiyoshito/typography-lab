let currentSilhouette={...silhouetteDefault};
const silhouettePaths=new Map(),silMask=document.createElement('canvas'),silOverlay=document.createElement('canvas'),silText=document.createElement('canvas');
function silPath(a){if(!silhouettePaths.has(a.id))silhouettePaths.set(a.id,new Path2D(a.path));return silhouettePaths.get(a.id)}
function setSilhouette(s){currentSilhouette=silhouetteState(s);syncSilhouetteChoices();for(const [field,id] of Object.entries({id:'silMaterial',layout:'silLayout',interaction:'silInteraction',scale:'silScale',x:'silX',y:'silY',opacity:'silOpacity'})){const el=$(id);if(el)el.value=currentSilhouette[field]}const a=silhouetteAssets.find(a=>a.id===currentSilhouette.id),credit=$('silCredit');if(credit){credit.textContent=a?a.author+' · '+a.license+'（ベクター輪郭）':'人物なし';credit.href=a?.source||'./silhouettes.html'}for(const b of document.querySelectorAll('[data-silhouette]'))b.setAttribute('aria-pressed',String(b.dataset.silhouette===currentSilhouette.id));dirty=true}
function silDraw(c,a,positions,width,height,stroke=0){const s=currentSilhouette;for(const [x,y,k,angle=0,flip=1,alpha=1] of positions){c.save();c.globalAlpha=alpha;c.translate((x+(s.x-50)/100)*width,(y+(s.y-50)/100)*height);c.rotate(angle*Math.PI/180);const k2=Math.min(height,width*1.3)*k*s.scale/100/a.h;c.scale(k2*flip,k2);c.translate(-(a.x||0)-a.w/2,-(a.y||0)-a.h/2);if(stroke){c.lineWidth=stroke/k2;c.lineJoin='round';c.stroke(silPath(a))}else c.fill(silPath(a),'evenodd');c.restore()}}
function prepareSilhouette(){if(currentSilhouette.id==='none'||currentSilhouette.interaction!=='behind'||['body-flow','body-title'].includes(currentSilhouette.layout))return;const w=canvas.width,h=canvas.height;silText.width=w;silText.height=h;const c=silText.getContext('2d',{willReadFrequently:true});c.drawImage(canvas,0,0,w,h);const im=c.getImageData(0,0,w,h),bgv=bg(),fgv=ink(),rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),B=rgb(bgv),F=rgb(fgv),d=F.map((v,i)=>v-B[i]),den=d.reduce((v,x)=>v+x*x,0)||1;for(let i=0;i<im.data.length;i+=4){let a=0;for(let j=0;j<3;j++)a+=(im.data[i+j]-B[j])*d[j];im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=Math.round(Math.max(0,Math.min(1,a/den))*255)}c.putImageData(im,0,0)}
function paintSilhouette(){const s=currentSilhouette,a=silhouetteAssets.find(a=>a.id===s.id);if(!a||!s.opacity)return;const w=canvas.width,h=canvas.height;if(silMask.width!==w||silMask.height!==h){silMask.width=w;silMask.height=h}if(silOverlay.width!==w||silOverlay.height!==h){silOverlay.width=w;silOverlay.height=h}const m=silMask.getContext('2d'),o=silOverlay.getContext('2d'),plan=currentSilhouetteComposition(),positions=plan?.positions??silhouetteLegacyLayouts.find(r=>r[0]===s.layout)[3],unit=Math.max(1,Math.min(w,h)/220),kind=s.interaction;m.clearRect(0,0,w,h);o.clearRect(0,0,w,h);m.fillStyle='#fff';silDraw(m,a,positions,w,h);if(plan?.special){paintSilhouetteTypography(o,silMask,plan);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=s.opacity/100;ctx.drawImage(silOverlay,0,0);ctx.restore();return}o.save();o.fillStyle=o.strokeStyle=ink();
 if(['outline','double','contour'].includes(kind)){silDraw(o,a,positions,w,h,unit*(kind==='double'?5:2));if(kind==='double'){o.strokeStyle=bg();silDraw(o,a,positions,w,h,unit*2)}if(kind==='contour'){o.globalAlpha=.45;silDraw(o,a,positions.map(p=>[p[0],p[1],p[2]*.9,...p.slice(3)]),w,h,unit)}}
 else if(kind==='glow'||kind==='shadow'||kind==='echo'){o.save();o.shadowColor=kind==='shadow'?bg():ink();o.shadowBlur=kind==='echo'?0:unit*9;o.shadowOffsetX=kind==='shadow'?unit*7:0;o.shadowOffsetY=kind==='shadow'?unit*7:0;if(kind==='echo'){o.translate(unit*6,unit*3);o.globalAlpha=.45}silDraw(o,a,positions,w,h);o.restore();silDraw(o,a,positions,w,h)}
 else{if(kind==='cutout')o.fillStyle=bg();if(kind==='ink-invert')o.fillStyle='#'+[1,3,5].map(i=>(255-parseInt(ink().slice(i,i+2),16)).toString(16).padStart(2,'0')).join('');
 if(kind==='gradient'){const g=o.createLinearGradient(0,0,w,h);g.addColorStop(0,ink());g.addColorStop(1,bg());o.fillStyle=g;o.fillRect(0,0,w,h)}
 else if(kind==='inside-text'){o.font='700 '+Math.max(12,unit*8)+'px sans-serif';const phrase=word()+'　';const step=Math.max(unit*20,o.measureText(phrase).width);for(let y=unit*9;y<h;y+=unit*10)for(let x=0;x<w;x+=step)o.fillText(phrase,x,y)}
 else if(['hatch','vertical','horizontal','dots','checker','scan','noise'].includes(kind)){const step=unit*(kind==='scan'?5:8);for(let y=0;y<h;y+=step){if(kind==='horizontal'||kind==='scan'){o.fillRect(0,y,w,unit*(kind==='scan'?2:1));continue}for(let x=0;x<w;x+=step){if(kind==='vertical'){o.fillRect(x,y,unit,step)}else if(kind==='dots'||kind==='noise'){let r=kind==='noise'?unit*(.2+((Math.sin(x*17+y*31)*43758)%1+1)%1):unit*1.5;o.beginPath();o.arc(x,y,r,0,Math.PI*2);o.fill()}else if(kind==='checker'){if((Math.round(x/step)+Math.round(y/step))%2===0)o.fillRect(x,y,step,step)}else{o.beginPath();o.moveTo(x,y+step);o.lineTo(x+step,y);o.lineWidth=unit;o.stroke()}}}}
 else if(kind==='negative'){o.drawImage(canvas,0,0);o.globalCompositeOperation='difference';o.fillStyle='#fff';o.fillRect(0,0,w,h)}
 else{o.fillRect(0,0,w,h)}o.globalCompositeOperation='destination-in';o.drawImage(silMask,0,0);if(kind==='behind'){o.globalCompositeOperation='destination-out';o.drawImage(silText,0,0,w,h)}}
 o.restore();ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=s.opacity/100;ctx.drawImage(silOverlay,0,0);ctx.restore()}
function chooseSilhouette(id,layout=silhouetteDefaultLayout(id)){
 if(gifExporting||!silhouetteIds.includes(id)||!silhouetteCompatible(id,layout))return;
 setSilhouette({...currentSilhouette,id,layout});
 if(!playing)render();
 syncShareUrl();
}
function nextSilhouette(){
 const current=silhouetteIds.indexOf(currentSilhouette.id);
 chooseSilhouette(silhouetteIds[(Math.max(0,current)+1)%silhouetteIds.length]);
}
function syncSilhouetteChoices(){
 const select=$('silLayout'),material=$('silMaterial');if(!select||!material)return;
 const s=currentSilhouette,retired=!silhouetteIds.includes(s.id);
 // A linked legacy item is visible only while it is being displayed. Replacing
 // the selection removes the disabled option, including on browser navigation.
 const old=material.querySelector('option:disabled');
 if(old&&old.value!==s.id)old.remove();
 if(retired&&old?.value!==s.id){
  const a=silhouetteAssets.find(a=>a.id===s.id);
  const option=new Option('旧素材 · '+a.name,a.id);option.disabled=true;material.append(option);
 }
 const active=silhouetteLayouts.find(row=>row[0]===s.layout);
 const choices=s.id==='none'?silhouetteLayoutIds:silhouetteOptionsFor(s.id);
 const legacy=retired||!choices.includes(s.layout);
 select.replaceChildren();
 for(const [id,name,,,asset] of silhouetteLayouts)if(choices.includes(id)){
  const label=s.id==='none'?name+' · '+silhouetteActiveAssets.find(a=>a.id===asset).name:name;
  select.append(new Option(label,id));
 }
 if(!retired)select.append(new Option('手動配置','center'));
 select.disabled=retired;
 if(legacy){
  const name=active?.[1]||silhouetteLegacyLayouts.find(row=>row[0]===s.layout)?.[1]||'人物と余白';
  const option=new Option('旧構図 · '+name,s.layout);option.disabled=true;select.append(option);
 }
 select.value=s.layout;
 const desc=$('silLayoutDesc');
 if(desc)desc.textContent=retired?'共有リンクの旧素材を表示中。素材を選ぶと新しい構図に切り替わります。':legacy?'共有リンクの旧構図を表示中':s.id==='none'?'人物か構図を選ぶと、両方が切り替わります。':active?.[3]||'人物の位置と大きさを手動調整';
 const interaction=$('silInteraction');
 if(interaction){
  const inside=['body-flow','body-title'].includes(s.layout);
  interaction.disabled=inside;
  interaction.title=inside?'人物内部の文字組みを優先する構図':'文字との重なり方';
 }
}
function initSilhouette(){
 const assets=silhouetteActiveAssets,material=$('silMaterial'),layouts=$('silLayout');
 material.append(new Option('なし','none'));
 for(const a of assets)material.append(new Option(a.name,a.id));
 for(const [id,name] of silhouetteInteractions)$('silInteraction').append(new Option(name,id));
 material.addEventListener('input',()=>chooseSilhouette(material.value));
 layouts.addEventListener('input',()=>{
  const row=silhouetteLayouts.find(r=>r[0]===layouts.value);
  if(row)chooseSilhouette(row[4],row[0]);
  else if(layouts.value==='center'&&silhouetteIds.includes(currentSilhouette.id))chooseSilhouette(currentSilhouette.id,'center');
 });
 // Changing a slider must not replace an older linked composition with a new one.
 for(const [key,id] of Object.entries({interaction:'silInteraction',scale:'silScale',x:'silX',y:'silY',opacity:'silOpacity'})){
  $(id).addEventListener('input',e=>{
   if(gifExporting)return;
   setSilhouette({...currentSilhouette,[key]:e.target.value});
   if(!playing)render();syncShareUrl();
  });
 }
 for(const a of assets){
  const b=document.createElement('button');b.type='button';b.dataset.silhouette=a.id;
  b.title=a.name+' · '+silhouetteLayouts.filter(r=>r[4]===a.id).map(r=>r[1]).join(' / ');
  b.setAttribute('aria-label',a.name);
  const c=document.createElement('canvas');c.width=128;c.height=128;
  const g=c.getContext('2d'),q=108/Math.max(a.w,a.h);
  g.translate(64,64);g.scale(q,q);g.translate(-(a.x||0)-a.w/2,-(a.y||0)-a.h/2);
  g.fillStyle='#eee';g.fill(silPath(a),'evenodd');b.append(c);
  b.onclick=()=>chooseSilhouette(a.id);
  $('silThumbs').append(b);
 }
 $('fsSilhouette').onclick=()=>{nextSilhouette();revealFullControl()};
 setSilhouette(silhouetteDefault);
}
