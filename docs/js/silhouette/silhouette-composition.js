// A composition owns both the person and the title region. The selected effect is
// retained: non-neutral effects are re-framed from their existing rendered artwork.
const silCompositionSource=document.createElement('canvas'),silCompositionProbe=document.createElement('canvas'),silBodyProbe=document.createElement('canvas');
function silhouetteCompositionPlan(s,a,w,h,mainH=h){
 const p=silhouettePose[a.id]||{},r=a.w/a.h;
 const rect=(x,y,bw,bh)=>({x:x*w,y:y*mainH,w:Math.max(1,bw*w),h:Math.max(1,bh*mainH)});
 const side=(face,portrait=false)=>face<0?1:face>0?0:portrait?1:1; // 0 left, 1 right
 function person(cx,base,maxHeight,maxWidth){
  const ph=Math.min(maxHeight*mainH,maxWidth*w/r),pw=ph*r;
  const cy=base*mainH-ph/2;
  const pos=[cx,cy/h,ph/Math.min(h,w*1.3),0,1];
  const height=ph*s.scale/100,width=pw*s.scale/100;
  return {pos,rect:{x:(cx+(s.x-50)/100)*w-width/2,y:cy+(s.y-50)/100*h-height/2,w:width,h:height}};
 }
 function sideTitle(fig,figureRight,top,maxH){
  const margin=.065*w,gap=.045*w;
  const left=figureRight?margin:Math.min(.78*w,fig.rect.x+fig.rect.w+gap);
  const right=figureRight?Math.max(.22*w,fig.rect.x-gap):w-margin;
  return {x:left,y:top*mainH,w:Math.max(.12*w,right-left),h:maxH*mainH,align:figureRight?'left':'left'};
 }
 // Locate the heading from a landmark on the transformed pose. The same
 // relationship then holds after switching to a portrait or changing scale.
 function landmarkTitle(fig,anchor,maxHeight){
  const mid=fig.rect.y+fig.rect.h*anchor;
  const hh=Math.max(1,Math.min(mainH*maxHeight,2*(Math.min(mid,mainH-mid)-mainH*.035)));
  return sideTitle(fig,false,(mid-hh/2)/mainH,hh/mainH);
 }
 let f,title=null,special=null;
 switch(s.layout){
 case 'gaze':{
  const right=side(p.face),cx=right?.76:.24;
  f=person(cx,p.eye!=null?Math.min(.91,.585+.24*w/mainH):.91,.82,.39);
  if(p.eye!=null){
   title=landmarkTitle(f,p.eye,.39);break;
  }
  // The heading sits around the subject's head height, not their geometric center.
  const head=Math.max(.08,Math.min(.45,(f.rect.y+f.rect.h*.14)/mainH));
  title=sideTitle(f,right,head,.39);break;
 }
 case 'editorial-person':{
  const right=side(p.face,true),cx=right?.73:.27;
  f=person(cx,.95,.90,.48);
  title=sideTitle(f,right,.23,.54);break;
 }
 case 'body-motion':{
  const right=side(p.motion||p.face),cx=right?.69:.31;
  if(p.fingertip!=null){
   // Keep the extended arm and the heading as a single group on narrow pages.
   f=person(cx,Math.min(.91,.54+.26*w/mainH),.72,.56);
   title=landmarkTitle(f,p.fingertip,.41);break;
  }
  f=person(cx,.91,.72,.56);
  title=sideTitle(f,right,.11,.41);break;
 }
 case 'human-scale':{
  f=person(.76,.91,.21,.12);title=rect(.06,.09,.88,.62);break;
 }
 case 'body-contact':{
  f=person(.5,.63,.49,.53);title={...rect(.07,.63,.86,.30),align:'center',top:true};break;
 }
 case 'body-void':{
  f=person(.5,.93,.86,.89);const v=p.void||[.55,.46,.95,.83];
  const b=f.rect;title={x:b.x+v[0]*b.w,y:b.y+v[1]*b.h,w:(v[2]-v[0])*b.w,h:(v[3]-v[1])*b.h,align:'center',void:true};break;
 }
 case 'body-flow':case 'body-title':{
  f=person(.5,.95,.91,.86);special=s.layout;break;
 }
 default:return null;
 }
 // Preserve subtitle clearance and keep text boxes within the physical artwork.
 if(title){title.x=Math.max(0,Math.min(w-1,title.x));title.y=Math.max(0,Math.min(mainH-1,title.y));title.w=Math.max(1,Math.min(title.w,w-title.x));title.h=Math.max(1,Math.min(title.h,mainH-title.y));}
 return {positions:[f.pos],figure:f.rect,title,special};
}
function currentSilhouetteComposition(){
 const s=currentSilhouette,a=silhouetteAssets.find(a=>a.id===s.id);
 if(!a||silhouetteLegacyIds.includes(s.layout))return null;
 return silhouetteCompositionPlan(s,a,canvas.width,canvas.height,Math.min(canvas.height,Math.round(H*DPR)));
}
function silGraphemes(text){return typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(text)].map(v=>v.segment):Array.from(text)}
function silTitleDraw(c,box,text,color,opts={}){
 const source=text.trim()||' ',chars=silGraphemes(source),n=chars.length;
 const roman=/^[\p{Script=Latin}\p{M}\d\s\p{P}]+$/u.test(source);
 const words=roman?source.split(/\s+/):null;
 if(!source.trim()||box.w<3||box.h<3)return;
 const inset=opts.inset??.04,pad=Math.min(box.w,box.h)*inset,w=box.w-2*pad,h=box.h-2*pad;
 let best=null;
 // Maximize readable type size over plausible line breaks; no distortion.
 for(let lines=1;lines<=Math.min(words?.length??n,10);lines++){
  let rows=[];
  if(words){
   // Never break a word, even when a narrow side column would fit more lines.
   rows=artWrap(words.join(' '),lines);
   if(rows.join(' ')!==words.join(' '))continue;
  }else{
   const len=Math.ceil(n/lines);for(let i=0;i<n;i+=len)rows.push(chars.slice(i,i+len).join(''));
  }
  c.font=font(100);const measure=Math.max(1,...rows.map(row=>c.measureText(row).width));
  let fs=Math.min(w*100/measure,h/(rows.length*1.11));
  if(box.align==='left'&&rows.length>1)fs*=.99;
  if(!best||fs>best.fs)best={fs,rows};
 }
 const sizeFactor=Math.max(.45,Math.min(1,Number($('size').value)/100));
 const fs=Math.max(1,best.fs*sizeFactor),line=fs*1.10,used=best.rows.length*line;
 c.save();c.fillStyle=color;c.font=font(fs);c.textBaseline=box.top?'alphabetic':'middle';c.textAlign=box.align==='left'?'left':'center';
 const x=box.align==='left'?box.x+pad:box.x+box.w/2,y=box.top?box.y+(c.measureText(best.rows[0]).actualBoundingBoxAscent||fs*.8):box.y+(box.h-used)/2;
 for(let i=0;i<best.rows.length;i++)c.fillText(best.rows[i],x,y+line*(i+(box.top?0:.5)));
 c.restore();
}
function silArtworkBounds(source,w,h){
 const pw=Math.min(300,w),ph=Math.max(1,Math.round(h*pw/w));silCompositionProbe.width=pw;silCompositionProbe.height=ph;
 const c=silCompositionProbe.getContext('2d',{willReadFrequently:true});c.drawImage(source,0,0,w,h,0,0,pw,ph);
 const data=c.getImageData(0,0,pw,ph).data,B=[1,3,5].map(i=>parseInt(bg().slice(i,i+2),16));
 let l=pw,r=-1,t=ph,b=-1;
 for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const i=(y*pw+x)*4;
  if(Math.max(Math.abs(data[i]-B[0]),Math.abs(data[i+1]-B[1]),Math.abs(data[i+2]-B[2]))<10)continue;
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
 }
 if(r<l)return null;
 const x=Math.max(0,(l-2)*w/pw),y=Math.max(0,(t-2)*h/ph);
 return {x,y,w:Math.min(w-x,(r-l+5)*w/pw),h:Math.min(h-y,(b-t+5)*h/ph)};
}
function applySilhouetteComposition(){
 const plan=currentSilhouetteComposition();if(!plan)return;
 const w=canvas.width,h=Math.min(canvas.height,Math.round(H*DPR)),c=ctx;
 c.save();c.setTransform(1,0,0,1,0,0);
 // For bodily typography, the title is drawn within the mask later, after backgrounds.
 if(plan.special){c.fillStyle=bg();c.fillRect(0,0,w,h);c.restore();return}
 let box=plan.title;
 if(box.void){
  // Exclude the actual limbs from the negative-space text region.
  if(silMask.width!==canvas.width||silMask.height!==canvas.height){silMask.width=canvas.width;silMask.height=canvas.height}
  const m=silMask.getContext('2d'),a=silhouetteAssets.find(a=>a.id===currentSilhouette.id);m.clearRect(0,0,silMask.width,silMask.height);m.fillStyle='#fff';silDraw(m,a,plan.positions,silMask.width,silMask.height);
  const sample=silMaskSample(silMask,box);if(sample){for(let i=3;i<sample.data.length;i+=4)sample.data[i]=255-sample.data[i];const free=silInteriorBox(sample);if(free&&free.w>box.w*.25&&free.h>box.h*.25)box=free;}
 }
 // Neutral text is reflowed as live glyphs at the final resolution.
 // Non-neutral treatments keep their rendered effect and its arrangement.
 if(mode===1284&&typographyMode==='original'&&['original','format-auto'].includes(layoutMode)){
  c.fillStyle=bg();c.fillRect(0,0,w,h);silTitleDraw(c,box,word(),ink());
 }else{
  silCompositionSource.width=w;silCompositionSource.height=h;
  silCompositionSource.getContext('2d').drawImage(canvas,0,0,w,h,0,0,w,h);
  const b=silArtworkBounds(silCompositionSource,w,h);c.fillStyle=bg();c.fillRect(0,0,w,h);
  if(b){const k=Math.min(box.w/b.w,box.h/b.h),dw=b.w*k,dh=b.h*k,dx=box.align==='left'?box.x:box.x+(box.w-dw)/2,dy=box.top?box.y:box.y+(box.h-dh)/2;
   c.drawImage(silCompositionSource,b.x,b.y,b.w,b.h,dx,dy,dw,dh);}
 }
 c.restore();
}
// Obtain a bounded alpha sample of the exact transformed silhouette.
function silMaskSample(mask,figure){
 const w=mask.width,h=mask.height,x=Math.max(0,Math.floor(figure.x)),y=Math.max(0,Math.floor(figure.y));
 const rw=Math.min(w-x,Math.ceil(figure.x+figure.w)-x),rh=Math.min(h-y,Math.ceil(figure.y+figure.h)-y);
 if(rw<=0||rh<=0)return null;
 const ratio=Math.min(1,220/Math.max(rw,rh)),sw=Math.max(1,Math.round(rw*ratio)),sh=Math.max(1,Math.round(rh*ratio));
 silBodyProbe.width=sw;silBodyProbe.height=sh;
 const c=silBodyProbe.getContext('2d',{willReadFrequently:true});c.drawImage(mask,x,y,rw,rh,0,0,sw,sh);
 return {data:c.getImageData(0,0,sw,sh).data,sw,sh,x,y,rw,rh};
}
// Maximal fully interior rectangle, using the binary silhouette rather than a generic bounding box.
function silInteriorBox(sample){
 if(!sample)return null;
 const {data,sw,sh,x,y,rw,rh}=sample,heights=new Int32Array(sw);let best=null;
 // Horizontal spans that avoid the contour by a small margin.
 for(let j=0;j<sh;j++){
  for(let i=0;i<sw;i++)heights[i]=data[(j*sw+i)*4+3]>248?heights[i]+1:0;
  const stack=[];
  for(let i=0;i<=sw;i++){
   const height=i===sw?0:heights[i];let start=i;
   while(stack.length&&stack.at(-1).h>height){
    const e=stack.pop();start=e.x;const bw=i-e.x,bh=e.h;
    // Favor a readable rectangle, not the longest thin limb.
    const aspect=(bw*rw/sw)/(bh*rh/sh),score=bw*bh*Math.min(1,aspect*2.0,2.8/aspect);
    if(bw>=8&&bh>=8&&(!best||score>best.score))best={x:e.x,y:j-bh+1,w:bw,h:bh,score};
   }
   if(!stack.length||stack.at(-1).h<height)stack.push({x:start,h:height});
  }
 }
 if(!best)return null;
 return {x:x+(best.x+1)*rw/sw,y:y+(best.y+1)*rh/sh,w:Math.max(1,(best.w-2)*rw/sw),h:Math.max(1,(best.h-2)*rh/sh),align:'center'};
}
function paintSilhouetteTypography(o,mask,plan){
 const {figure,special}=plan, sample=silMaskSample(mask,figure);
 if(!sample)return;
 o.save();o.globalCompositeOperation='source-over';
 if(special==='body-title'){
  // Solid figure, with a true internal title framed by the actual torso shape.
  o.fillStyle=ink();o.fillRect(0,0,mask.width,mask.height);
  const box=silInteriorBox(sample);if(box)silTitleDraw(o,box,word(),bg(),{inset:.08});
 }else{
  // Flow characters row by row only through occupied intervals. No exterior text.
  const {data,sw,sh,x,y,rw,rh}=sample,phrase=silGraphemes(word()+'　'),fs=Math.max(4,figure.h/29*Math.max(.6,Math.min(1.4,Number($('size').value)/100)));
  const step=fs*1.07,dx=rw/sw,dy=rh/sh;
  o.fillStyle=ink();o.textBaseline='middle';o.textAlign='left';o.font=font(fs);
  let index=0;
  for(let yy=y+step*.53;yy<y+rh;yy+=step){
   const row=Math.round((yy-y)/dy),rad=Math.max(1,Math.floor(fs*.36/dy));if(row<rad||row>=sh-rad)continue;
   const valid=i=>{for(const q of [row-rad,row,row+rad])if(data[(q*sw+i)*4+3]<200)return false;return true};
   for(let i=0;i<sw;){while(i<sw&&!valid(i))i++;const start=i;while(i<sw&&valid(i))i++;if(i===start)continue;
    let left=x+start*dx,right=x+i*dx;
    while(left<right){const ch=phrase[index%phrase.length],cw=Math.max(fs*.28,o.measureText(ch).width);if(left+cw>right)break;o.fillText(ch,left,yy);left+=cw;index++}
   }
  }
 }
 o.globalCompositeOperation='destination-in';o.drawImage(mask,0,0);o.restore();
}
