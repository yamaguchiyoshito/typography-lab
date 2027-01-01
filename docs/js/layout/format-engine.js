// The source canvas remains the actual artwork; a second canvas presents matting
// and optional contextual illustrations. Both exports use the same composition.
let currentFormat={...formatDefault};
const formatView=$('formatView'),formatExportCanvas=document.createElement('canvas');
function formatGeometry(w,h,state=currentFormat){
 const row=formatById.get(state.id),ratio=row[2]||w/h,mat=row[4]==='mat',mock=state.mockup&&state.id!=='screen',outerRatio=mock?(row[4]==='phone'?1:1.35):ratio;
 const ow=Math.max(1,Math.min(w,h*outerRatio)),oh=ow/outerRatio;
 const fit=mock ? .78 : 1,aw=Math.min(ow*fit,oh*fit*ratio),ah=aw/ratio,inner=mat?1-state.margin/50:1;
 return {ow,oh,aw,ah,iw:aw*inner,ih:ah*inner,mat,mock,kind:row[4]};
}
function formatResize(r){
 const g=formatGeometry(r.width,r.height);stage.classList.toggle('formatted',currentFormat.id!=='screen'&&!thumbMode);stage.classList.toggle('format-composite',g.mat||g.mock);
 canvas.style.width=g.iw+'px';canvas.style.height=g.ih+'px';
 if(formatView){formatView.style.width=g.ow+'px';formatView.style.height=g.oh+'px';formatView.hidden=!(g.mat||g.mock)}
 const up=Math.max(1,100/Math.min(g.iw,g.ih));return {width:g.iw*up,height:g.ih*up};
}
function composeFormat(dest,withMockup=false){
 const state={...currentFormat,mockup:withMockup},row=formatById.get(state.id),ratio=row[2]||canvas.width/canvas.height,mat=row[4]==='mat',mock=state.mockup&&state.id!=='screen';
 if(!mat&&!mock)return canvas;
 const inner=mat?1-state.margin/50:1,aw=canvas.width/inner,ah=canvas.height/inner,outerRatio=mock?(row[4]==='phone'?1:1.35):ratio;
 const w=mock?Math.max(aw/.78,ah/.78*outerRatio):aw,h=mock?w/outerRatio:ah;
 dest.width=Math.max(1,Math.round(w));dest.height=Math.max(1,Math.round(h));const c=dest.getContext('2d'),x=(dest.width-aw)/2,y=(dest.height-ah)/2,k=Math.min(aw,ah);
 c.fillStyle=mock?'#e4e2dc':'#ffffff';c.fillRect(0,0,dest.width,dest.height);
 if(mock){
  c.save();c.shadowColor='#0004';c.shadowBlur=k*.055;c.shadowOffsetY=k*.025;
  if(row[4]==='album'){c.fillStyle='#262728';c.beginPath();c.arc(x+aw*.79,y+ah*.5,ah*.46,0,Math.PI*2);c.fill();c.shadowColor='transparent';c.strokeStyle='#494949';c.lineWidth=Math.max(1,k*.0015);for(let r=.13;r<.45;r+=.035){c.beginPath();c.arc(x+aw*.79,y+ah*.5,ah*r,0,Math.PI*2);c.stroke()}}
  c.fillStyle=['phone','display','cassette'].includes(row[4])?'#242424':row[4]==='frame'?'#514c44':'#fff';
  const pad=k*(['phone','display','cassette','frame'].includes(row[4])?.025:.012);c.fillRect(x-pad,y-pad,aw+2*pad,ah+2*pad);c.restore();
 }
 if(mat){c.fillStyle='#fff';c.fillRect(x,y,aw,ah)}
 c.drawImage(canvas,x+(aw-canvas.width)/2,y+(ah-canvas.height)/2);
 if(mock&&row[4]==='book'){c.fillStyle='#0003';c.fillRect(x,y,aw*.023,ah)}
 if(mock&&row[4]==='phone'){c.fillStyle='#1c1c1c';c.beginPath();c.roundRect(x+aw*.35,y+ah*.012,aw*.30,ah*.025,aw*.025);c.fill();c.fillStyle='#ffffffb0';c.fillRect(x+aw*.32,y+ah*.975,aw*.36,Math.max(1,ah*.004))}
 if(mock&&row[4]==='display'){c.fillStyle='#3a3a38';c.fillRect(x+aw*.45,y+ah+k*.025,aw*.10,k*.065);c.fillRect(x+aw*.34,y+ah+k*.08,aw*.32,k*.025)}
 if(mock&&row[4]==='ticket'){c.save();c.strokeStyle='#ffffff99';c.setLineDash([k*.028,k*.025]);c.beginPath();c.moveTo(x+aw*.73,y);c.lineTo(x+aw*.73,y+ah);c.stroke();c.restore()}
 if(mock&&row[4]==='cassette'){c.fillStyle='#1114';c.fillRect(x+aw*.79,y,aw*.014,ah)}
 if(mock&&row[4]==='label'){c.strokeStyle='#8886';c.lineWidth=Math.max(1,k*.005);c.strokeRect(x-k*.02,y-k*.02,aw+k*.04,ah+k*.04)}
 if(mock&&row[4]==='sign'){c.fillStyle='#c6c3bb';c.fillRect(x,y+ah+k*.012,aw,k*.018)}
 if(mock&&row[4]==='spread'){c.fillStyle='#0002';c.fillRect(x+aw*.497,y,aw*.006,ah)}
 return dest;
}
function paintFormatView(){if(formatView&&!formatView.hidden)composeFormat(formatView,currentFormat.mockup)}
function formattedOutput(){return composeFormat(formatExportCanvas,currentFormat.exportMockup)}
function setFormat(v,auto=false){
 currentFormat=formatState(v);if($('formatPreset')){$('formatPreset').value=currentFormat.id;$('formatMargin').value=currentFormat.margin;$('formatMarginField').hidden=formatById.get(currentFormat.id)[4]!=='mat';$('formatMockup').checked=currentFormat.mockup;$('formatExportMockup').checked=currentFormat.exportMockup;$('formatMockup').disabled=currentFormat.id==='screen';$('formatExportMockup').disabled=currentFormat.id==='screen';document.querySelectorAll('[data-format-id]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.formatId===currentFormat.id)))}
 if(auto&&labArtCurrent==='swiss'&&isSwissEffect(mode)&&swissNative()){
  // Preserve manual colours and font while the medium selects a fitting structure.
  const index=swissFormatIndex[currentFormat.id];
  if(index!==undefined){
   const type=swissTypographyRows.some(r=>r[0]===typographyMode)?swissTypographyRows[index][0]:typographyMode;
   setArrangement(type,swissLayoutRows[index][0]);if(mode!==swissFirst+index)selectMode(swissFirst+index);
  }
 }else if(auto)setArrangement(typographyMode,currentFormat.id==='screen'?'original':'format-auto');
 resize();dirty=true;
}
function initFormat(){
 const select=$('formatPreset'),options=$('formatOptions');
 for(const [id,name,ratio,label] of formatRows){const opt=new Option(name+' · '+label,id);select.add(opt);const b=document.createElement('button');b.type='button';b.dataset.formatId=id;b.setAttribute('aria-pressed','false');const preview=document.createElement('span');preview.className='format-thumb';const art=document.createElement('i');art.style.aspectRatio=ratio||1.6;art.textContent='Aa';if(formatById.get(id)[4]==='mat')art.classList.add('mat-icon');preview.append(art);b.append(preview,document.createTextNode(name));b.onclick=()=>{setFormat({...currentFormat,id},true);render();syncShareUrl();if(!document.body.classList.contains('lab-page'))$('formatPicker').open=false};options.append(b)}
 select.onchange=()=>{setFormat({...currentFormat,id:select.value},true);render();syncShareUrl()};
 for(const [id,key] of [['formatMargin','margin'],['formatMockup','mockup'],['formatExportMockup','exportMockup']])$(id).oninput=()=>{setFormat({...currentFormat,[key]:id==='formatMargin'?Number($(id).value):$(id).checked});render();syncShareUrl()};
 $('fsFormat').onclick=()=>{nextFormat();revealFullControl()};$('fsFormat').addEventListener('focus',revealFullControl);
 setFormat(currentFormat);
}
function nextFormat(){if(gifExporting)return;setFormat({...currentFormat,id:formatIds[(formatIds.indexOf(currentFormat.id)+1)%formatIds.length]},true);render();syncShareUrl()}
function saveFormatPNG(){
 const original={DPR,w:canvas.width,h:canvas.height};try{if(currentFormat.id!=='screen'){DPR=Math.max(DPR,Math.min(8,2400/Math.max(W,fullH)));canvas.width=Math.round(W*DPR);canvas.height=Math.round(fullH*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);dirty=true}render();formattedOutput().toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Typography-'+(mode+1)+'-'+currentFormat.id+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)},'image/png')}finally{if(DPR!==original.DPR){DPR=original.DPR;canvas.width=original.w;canvas.height=original.h;ctx.setTransform(DPR,0,0,DPR,0,0);dirty=true;render()}}
}
