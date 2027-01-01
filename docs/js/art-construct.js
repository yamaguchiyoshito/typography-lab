// Shared lettering for two families of posters. Use the measured ink box
// throughout, including shapes painted in a local rotated coordinate system.
function constructLettering(d, tracking) {
 const {ctx,wrap,fit,font,weight,ink,u,sub}=d;
 const measure=new Map();
 function aspect(text) {
  if(!measure.has(text)){
   const m=fit(text,0,0,16384,256,{font,weight,tracking,measure:true});
   measure.set(text,Math.max(.08,m.w/Math.max(.01,m.h)));
  }
  return measure.get(text);
 }
 // Choose whole lines from competing word wraps. A short word stays whole.
 function plan(text,w,h,max=5,preferStack=false) {
  let best;
  for(let n=1;n<=max;n++){
   const lines=n===1?[text]:wrap(text,n);
   if(lines.length!==n||lines.some(s=>!s.trim()))continue;
   const ratios=lines.map(aspect);
   const height=Math.min(w/Math.max(...ratios),h/(n+(n-1)*.12));
   const orphan=n>1&&lines.some(s=>d.chars(s).length===1);
   const clause=n===2&&/[,，、:：]$/.test(lines[0]);
   const score=height*(preferStack&&n===1?.65:1)*(orphan?.61:1)*(clause?1.35:1)/(1+.045*(n-1));
   if(!best||best.score<score)best={lines,ratios,height,score};
  }
  return best;
 }
 function block(x,y,w,h,opts={}){
  const {align='left',valign='bottom',color=ink}=opts;
  const p=plan(d.title,w,h),lineH=p.height,step=lineH*1.12;
  const offset=h-lineH-(p.lines.length-1)*step;
  const top=y+offset*(valign==='center'?.5:valign==='bottom'?1:0);
  p.lines.forEach((s,i)=>fit(s,x,top+i*step,w,lineH,{align,color,tracking}));
 }
 function caption(x,y,w,h,opts={}) {
  if(!sub)return;
  const p=w/aspect(sub)>u*.035?{lines:[sub]}:plan(sub,w,h,3);
  const height=Math.min(h/(p.lines.length*1.24-.24),u*.044),step=height*1.24;
  const top=y+Math.max(0,h-height-step*(p.lines.length-1))*(opts.valign==='bottom'?1:opts.valign==='top'?0:.5);
  p.lines.forEach((s,i)=>fit(s,x,top+step*i,w,height,{weight:'700',align:'left',...opts}));
 }
 // Nonuniform type scaling is reserved for the compressed display faces.
 // Both outline and counters are transformed, never rasterized and enlarged.
 function press(text,x,y,w,h,color) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(w/(h*aspect(text)),1);
  fit(text,0,0,h*aspect(text),h,{color,tracking});
  ctx.restore();
 }
 function rect(x,y,w,h,color=ink){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 return {aspect,plan,block,caption,press,rect};
}

function paintBauhaus(d){
 const {ctx,w,h,u,ink,bg,accent,accent2,sub,title,index,a,b,size}=d;
 if(!title){if(sub)d.fit(sub,.08*w,.1*h,.84*w,.8*h);return}
 const {block,caption,rect,plan,press}=constructLettering(d,-.024);
 const scale=Math.min(1,.83+size*.115),margin=u*.065;
 const circle=(x,y,r,color)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
 };
 ctx.save();
 if(index===0){
  // The tangent to the vermilion disk is also the type axis. On narrow
  // covers the axis continues beneath the disk instead of to its right.
  if(h>w*1.12){
   const r=w*(.28+a*.116),axis=w*(.135+.15*b),cy=Math.max(h*.27,r+.038*u);
   circle(axis+r,cy,r,accent);
   rect(axis+r*.84,cy,w,r*.22,accent2);
   rect(axis-.015*u,margin,.015*u,h-2*margin);
   const y=cy+r+u*.075;
   block(axis,y,(w-margin-axis)*scale,(h-y-margin)*scale,{valign:'top'});
   ctx.save();ctx.translate(axis-u*.045,cy+r);ctx.rotate(-Math.PI/2);
   caption(0,-u*.085,cy+r-margin,u*.085,{valign:'bottom'});ctx.restore();
  }else{
   const r=Math.min(h*(.265+.07*a),w*(.127+.085*a)),cy=h*(.57+.11*b);
   const cx=margin+r,axis=cx+r;
   circle(cx,cy,r,accent);
   rect(cx-r*.23,margin,r*.23,cy-margin,accent2);
   rect(cx,cy,w-margin-cx,u*.014);
   const wide=w-axis-margin;
   block(axis,margin,wide*scale,(cy-2*margin)*scale);
   caption(axis,cy+u*.058,wide,h-cy-2*margin,{valign:'top'});
  }
 }else if(index===1){
  // Fit the projected corners in the page first, then extend the strip
  // itself to bleed. The short normal leg cuts through the upper disk.
  const angle=Math.atan2(h,w)*(.60+b*.32);
  const c=Math.cos(angle),s=Math.sin(angle),band=u*(.225+.21*a);
  const foot=sub?u*.13:0,depth=band+foot;
  const span=Math.min((w-2*margin-depth*s)/c,(h-2*margin-depth*c)/s);
  const leg=-span*.255;
  ctx.translate(w*.5,h*.5);ctx.rotate(-angle);ctx.translate(0,-foot*.5);
  circle(leg,-band*.50-u*.112,u*.245,accent);
  rect(leg-.038*u,-band*.5-u*.307,.076*u,u*.31,accent2);
  rect(span*.34,band*.5-.01*u,u*.119,h,accent);
  rect(-w-h,-band*.5,2*(w+h),band);
  block(-span*.5*scale,-band*.392,span*scale,band*.784,{color:bg,align:'center',valign:'center'});
  caption(-span*.5,band*.5+u*.02,span*.78,foot*.83,{valign:'top'});
 }else{
  // At each row's outermost horizontal edge the chord is shortest. It
  // bounds the entire line, even the corners of a wide square ideograph.
  const r=u*(.36+(sub?.065:.10)*a),cx=w*.5+(w-u)*(.21-.41*b);
  const cy=h*.5+(h-u)*(.20-.37*b)-(sub?u*.049:0);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-.58-b*.32);
  rect(-r*.60,-w-h,r*.41,2*(w+h),accent);
  rect(r*.50,-w-h,r*.055,w+h,accent2);ctx.restore();
  circle(cx,cy,r,ink);
  const p=plan(title,r*1.60,r*1.47,5);
  const n=p.lines.length,lh=Math.min(p.height*1.13,r*1.54/(n*1.14-.14),r*1.32)*scale;
  const top=-(n*1.14-.14)*lh/2;
  p.lines.forEach((text,i)=>{
   const y=top+lh*1.14*i,edge=Math.max(Math.abs(y),Math.abs(y+lh));
   const chord=2*Math.sqrt((r*.92)**2-edge**2);
   const width=Math.min(chord,p.ratios[i]*lh*1.13);
   press(text,cx-width*.5,cy+y,width,lh,bg);
  });
  if(sub){
   const bottom=cy+r+.019*u;
   rect(cx-r,bottom,2*r,u*.102,bg);
   caption(cx-r,bottom,2*r,u*.09,{align:'center'});
  }
 }
 ctx.restore();
}

function paintBrutalism(d){
 const {ctx,w,h,u,title,sub,bg,ink,index,a,b,size}=d;
 if(!title){if(sub)d.fit(sub,.04*w,.1*h,.92*w,.8*h);return}
 const {aspect,plan,press,caption,block,rect}=constructLettering(d,-.041);
 const scale=Math.min(1,.76+.19*size),gap=u*(.008+.018*b);
 const m=u*(.022+.04*(1-a));
 ctx.save();
 if(index===1){
  // A fragment is the image. Keep a second, complete reading in the
  // adjoining panel; never force a phone cover into two thin columns.
  const stacked=h>w*1.12;
  const cut=.44+.20*b,cw=stacked?w:w*cut,ch=stacked?h*cut:h;
  const glyph=d.lead||d.chars(title).find(c=>/[\p{L}\p{N}]/u.test(c))||d.chars(title)[0]||' ';
  ctx.save();ctx.beginPath();ctx.rect(0,0,cw,ch);ctx.clip();
  const reach=1.075+.28*a;
  let across=cw*reach,down=ch*reach;
  // Beside a jacket a kanji is cut by the edge rather than drawn out of shape.
  if(wholeWords&&/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(glyph)){const k=across/down/aspect(glyph);if(k>1.25)down*=k/1.25;else if(k<.8)across*=.8/k}
  press(glyph,-cw*.074-(across-cw*reach)/2,-ch*.063-(down-ch*reach)/2,across,down,ink);ctx.restore();
  const x=stacked?m:cw+m,y=stacked?ch+m:m;
  const span=w-m-x,depth=h-m-y;
  const foot=sub?Math.min(u*.14,depth*.23):0;
  if(stacked)rect(0,ch,w,u*.008);else rect(cw,0,u*.008,h);
  caption(x,y,span,foot,{valign:'top',align:'right'});
  block(x,y+depth-(depth-foot)*scale,span*scale,(depth-foot)*scale);
 }else{
  const reverse=index===2;
  const foot=sub?Math.min(.16*h,.135*u):0,wide=(w-2*m)*scale;
  const room=(h-2*m-foot)*scale;
  const p=plan(title,wide*(reverse?.76:1),room,6,true);
  const n=p.lines.length;
  const heights=p.ratios.map(r=>wide/r);
  // Preserve differences in word lengths without forcing a one-letter
  // word to consume the entire page. Equal-width or stepped black masses.
  const power=reverse?.3:.52+.23*b;
  const ratios=heights.map(v=>Math.pow(v,power));
  const factor=Math.min((room-(n-1)*gap)/ratios.reduce((s,v)=>s+v,0),...heights.map((v,i)=>v*(1.65+a*.8)/ratios[i]));
  const widthMax=Math.max(...p.ratios),total=factor*ratios.reduce((s,v)=>s+v,0)+(n-1)*gap;
  const left=(w-wide)*.5;
  let y=m+(h-2*m-foot-total)*(.17+.66*b);
  p.lines.forEach((text,i)=>{
   const high=factor*ratios[i];
   if(reverse){
    const norm=p.ratios[i]/widthMax;
    const span=wide*(.43+.57*Math.sqrt(norm))*(i%2?.94-.14*a:1);
    const x=left+(i%2?wide-span:0);
    const inset=Math.min(high*.10,span*.046);
    rect(x,y,span,high);
    press(text,x+inset,y+inset,span-2*inset,high-2*inset,bg);
   }else press(text,left,y,wide,high,ink);
   y+=high+gap;
  });
  if(sub){
   const top=h-m-foot;
   rect(left,top+gap*.3,wide,u*.007);
   caption(left,top+gap,wide,foot-gap,{align:reverse?'left':'right',valign:'bottom'});
  }
 }
 ctx.restore();
}
