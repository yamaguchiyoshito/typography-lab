// Movable type. Measure the visible ink first, then set width and height
// independently within a limited range. All units are in the output canvas.
function verseType(d,text,x,y,w,h,angle=0,o={}){
 if(!text||!text.trim())return;
 const c=d.ctx,box=d.fit(text,0,0,w,h,{...o,measure:true});
 const sx=Math.min(w/box.w,o.expand||1.28),sy=Math.min(h/box.h,o.condense||1.64);
 const W=box.w*sx,H=box.h*sy;
 c.save();c.translate(x,y);c.rotate(angle);
 if(o.paper){
  const pad=o.pad??Math.min(W,H)*.095;
  c.fillStyle=o.paper;c.fillRect(-W/2-pad,-H/2-pad,W+2*pad,H+2*pad);
 }
 c.scale(sx,sy);
 d.fit(text,-w/2,-h/2,w,h,o);
 c.restore();
}
function verseZoom(d){return 1+.21*Math.tanh((d.size-1)*2)}
function paintDada(d){
 const {ctx:c,w,h,u,ink,bg,accent,title,sub,index,a,b,t}=d;
 const words=d.split(title),one=words[0],two=words[1]||one,serif='Georgia,"Yu Mincho",serif';
 const z=verseZoom(d),theta=(.13+b*.48)*Math.min(1.1,1.38*h/w);
 const turn=theta*(1+.042*Math.sin(t*2.1)),shift=.011*Math.sin(t*1.3);
 const elastic=1.18-.57*a;
 const run=(text,x,y,width,height,angle,o)=>verseType(d,text,x*w,y*h,width*w*z,height*h*z,angle,o);
 if(!index){
  // One unequivocal reading through the middle of the crossed voices.
  run(one,.255,.145,.42,.116*elastic,-turn*.32,{font:serif,tracking:.015});
  run(two,.755,.85,.38,.127*elastic,-turn*.52,{tracking:.07});
  run(two,.055,.49,.45*h/w,.062*u/h,-Math.PI/2,{font:serif,tracking:.14});
  run(one,.945,.51,.45*h/w,.058*u/h,Math.PI/2,{tracking:.14});
  run(one,.322,.765+shift,.32,.127*elastic,turn*.79,{weight:'500',font:serif});
  run(two,.678,.235-shift,.32,.127*elastic,turn*.96);
  const width=Math.min(w*.855/Math.cos(turn),h*.62/Math.sin(turn));
  verseType(d,title,w*.5,h*.5,width*z,h*(.235+.16*a)*z,-turn,
   {color:accent,tracking:-.035,condense:1.94});
  if(sub)run(sub,.524,.66,.47,.058,turn*.55,{paper:ink,color:bg,tracking:.04,pad:u*.013});
  run(title,.72,.067,.42,.028,0,{font:'monospace',tracking:.16});
  run(title,.28,.933,.42,.028,0,{font:'monospace',tracking:.16});
 }else if(index===1){
  const pieces=words.length>1?words:[title,title];
  // A masthead sits outside the two pieces cut from its type.
  run(title,.5,.114,.78,.057*elastic,0,{font:serif,tracking:.18,weight:'400'});
  const line=Math.max(1,u*.004);
  c.fillStyle=ink;c.fillRect(.09*w,.177*h,.82*w,line);
  run(pieces[0],.42,.357+shift,.615,.19+.09*a,-turn*.57,
   {color:bg,paper:ink,pad:u*.025,tracking:-.028});
  run(pieces[1],.584,.645-shift,.606-.14*a,.237*elastic,turn*.52,
   {color:bg,paper:accent,pad:u*.025,font:serif,weight:'700'});
  run(one,.163,.68,.195,.058,turn*.81,{tracking:.05});
  run(two,.836,.317,.164,.054,-turn*.89,{tracking:.05,font:serif});
  run(sub||title,.494,.89,.68,.065,-turn*.18,{font:'monospace',tracking:.08});
 }else{
  const edge=.338+.052*a,cut=.335-.12*a;
  c.fillStyle=ink;c.fillRect(edge*w-u*.022,.105*h,u*.006,.79*h);
  run(one,(1+edge)/2-.028,.23,.916-edge,.205+.04*a,0,{tracking:-.03});
  run(two,(1+edge)/2-.028,.478,.916-edge,.216*elastic,0,{font:serif});
  // Short replies alternate against a compact, justified column.
  const repeat=Array.from({length:Math.min(5,Math.ceil(26/d.chars(title).length))},()=>title).join('  ');
  for(let j=0;j<6;j++){
   const alt=j%2;
   run(alt?two:one,(alt?.207:.117)+shift,.147+j*.133,cut*.69,.088*(alt?elastic:1),turn*(alt?.9:-.56),
    {color:accent,font:alt?serif:d.font});
   run(repeat,(1+edge)/2-.028,.63+j*.029,.916-edge,.021,0,{font:serif,weight:'400',expand:3,tracking:.05});
  }
  run(sub||title,(1+edge)/2-.028,.855,.916-edge,.072,0,{tracking:.10,paper:ink,color:bg,pad:u*.011});
 }
}

function paintFuturism(d){
 const {ctx:c,w,h,u,title,sub,accent,ink,index,a,b,t}=d;
 const z=verseZoom(d),wave=Math.sin(t*1.8),fall=.835-.33*b;
 const space=.026+.304*a;
 if(!index){
  // Compress the same sound and increase its letter spacing down the page.
  if(sub)d.fit(sub,w*.063,h*.054,w*.78,u*.053,{align:'left',tracking:.123});
  for(let j=0;j<6;j++){
   const f=j/5,scale=fall**j;
   const x=w*(.404+.496*f**(.69+.31*a)+.011*f*wave),y=h*(.294+.611*(1-(1-f)**1.58));
   const turn=(.40*f-.115)*Math.min(1,1.55*h/w);
   const width=w*Math.min(.70*scale*(1+a*.64*f),1.85*(1-x/w));
   verseType(d,title,x,y,width*z,h*.201*scale*z,turn,
    {color:j===1?accent:ink,tracking:-.025+space*f*1.7,condense:2.05});
  }
 }else if(index===1){
  // The first letters share a vanishing point outside their radii.
  const x=-w*.36,y=h*.664;
  const slant=angle=>Math.atan2(h*Math.sin(angle),w*Math.cos(angle));
  for(let j=0;j<6;j++){
   const f=j/5,scale=fall**(j*.55);
   const angle=slant(-.413+.576*(1-(1-f)**1.59)+wave*.008);
   const path=Math.min((w*.937-x)/Math.cos(angle),Math.abs((angle<0?y-h*.05:h*.915-y)/Math.sin(angle)));
   const start=path*(.356+.139*f+.081*a*f);
   const length=(path-start)*(.32+.68*scale)*z;
   const depth=Math.min(h*.104,u*.127)*scale*z;
   c.save();c.translate(x,y);c.rotate(angle);
   verseType(d,title,start+length*.5,0,length,depth,0,
    {color:j===0?accent:ink,tracking:space*f*1.34-.018,expand:1.9,condense:2.25});
   c.restore();
  }
  if(sub)d.fit(sub,w*.057,h*.86,w*.66,u*.056,{align:'left',tracking:.075});
 }else{
  // Lay the glyphs on three related parabolas. Tangents use actual canvas
  // dimensions so narrow formats retain the same reading direction.
  const list=d.chars(title);
  if(list.length===1)list.push(title,title,title);
  for(let j=0;j<3;j++){
   const scale=fall**j;
   const from=.086+.058*j,to=.919-.034*j;
   const power=1+.41*a,step=(to-from)*w/list.length;
   for(let i=0;i<list.length;i++){
    const f=(i+.5)/list.length,p=f**power;
    const x=w*(from+(to-from)*p),bow=.274+.013*wave;
    const y=h*(.155+j*.19+bow*(1-p)**2+.105*p);
    const tilt=Math.atan2(h*(.105-2*bow*(1-p)),(to-from)*w);
    const width=step*power*f**(power-1)*.838*z;
    const height=u*(.207-.068*f)*scale*z;
    verseType(d,list[i],x,y,width*scale,height,tilt,{color:j===1?accent:ink,condense:1.96});
   }
  }
  if(sub)d.fit(sub,w*.064,h*.883,w*.61,u*.056,{align:'left',tracking:.104});
 }
}

function paintPoetry(d){
 const {w,h,u,sub,ink,accent,title,a,b,t,index}=d;
 const letters=d.chars(title);
 if(letters.length<4)letters.push(...d.chars(title.repeat(letters.length===1?3:1)));
 const n=letters.length;
 // A split moves between two neighbouring letters. Whitespace remains a
 // cell, so punctuation, existing spaces and small kana keep their order.
 const cursor=a*(n-2)*.96,split=1+Math.floor(cursor),next=split+1;
 const wave=Math.sin(.94*t),center=h*(sub?.453:.5),zoom=verseZoom(d);
 const marker=1+cursor;
 const markedIndex=letters[split].trim()?split:letters.findIndex((ch,i)=>i>split&&ch.trim());
 const cell=(i,x,y,em,marked=false)=>verseType(d,letters[i],x,y,em*.91,em,0,
  {color:marked?accent:ink,expand:1,condense:1});
 if(!index){
  const em=Math.min(w*.81/(n+.55+b*3.15),h*.176)*zoom;
  const gap=em*(.55+b*3.15),step=Math.min(h*.252,em*1.38);
  for(let row=0;row<3;row++){
   const f=row===1?.5+.32*wave:row*.5;
   for(let i=0;i<n;i++){
    const shift=(i>=split?1-f:0)+(i>=next?f:0);
    const x=w*.5+em*(i-(n-1)/2)+gap*(shift-.5);
    cell(i,x,center+(row-1)*step,em*.97,i===markedIndex&&row===1);
   }
  }
 }else if(index===1){
  // Read a single column downwards, or a whole horizontal band as a pulse.
  const pitch=Math.min(.71*h/n,.137*u);
  const cols=Math.min(9,Math.max(3,2*Math.floor(.174*w/pitch)+1));
  const dx=Math.min(w*.85/cols,pitch*2.52);
  const em=Math.min(dx*.59,pitch*.86)*zoom;
  for(let col=0;col<cols;col++)for(let i=0;i<n;i++){
   const sign=(col+i)%2?1:-1,space=i<marker?-1:1;
   const x=w/2+(col-(cols-1)/2)*dx+sign*dx*(.09+.19*b);
   const y=center+pitch*(i-(n-1)/2)+space*pitch*(.06+b*.32+.045*wave);
   cell(i,x,y,em,i===markedIndex&&col%2===0);
  }
 }else{
  // Each line is still the complete title. The central cut opens first,
  // followed by two smaller ones either side, without duplicating letters.
  const rows=7,em=Math.min(w*.65/n,h*.091)*zoom;
  const spread=(w-n*em)*(.24+.58*b+.039*wave);
  for(let row=0;row<rows;row++){
   const f=row/(rows-1),k=f**1.66;
   for(let i=0;i<n;i++){
    const branch=(i<split?-.5:.5);
    const twig=(i<split*.5||i>=split&&i<(n+split)*.5?-.5:.5);
    const shift=spread*(branch*k*.72+twig*Math.max(0,k-.24)*.36);
    const x=w/2+(i-(n-1)*.5)*em+shift;
    const y=center+(3-row)*Math.min(h*.114,em*1.43);
    cell(i,x,y,em*(1-.24*f),i===markedIndex);
   }
  }
 }
 if(sub)d.fit(sub,.106*w,.879*h,.788*w,u*.044,{tracking:.077,weight:'400'});
}

function paintDeStijl(d){
 const {ctx:c,w,h,u,title,sub,index,ink,bg,accent,a,b,t}=d;
 const z=verseZoom(d),parts=3+Math.round(7*a);
 const rule=u/(22+17*a),gap=rule*.14;
 const colorWidth=.105+.224*b+.007*Math.sin(t*.81);
 function rect(x,y,width,height,color=ink){
  c.fillStyle=color;c.fillRect(x,y,width,height);
 }
 // The cut and the extended stroke share a centreline. Every mark starts
 // or stops at a title edge, including in a narrow portrait frame.
 function cut(x,y,width,height,n){
  rect(x,y+height*.5-gap*.5,width,gap,bg);
  for(let j=1;j<n;j++)rect(x+width*j/n-gap*.5,y,gap,height,bg);
 }
 if(!index){
  const left=.068*w,right=.932*w,top=.188*h,bottom=.63*h;
  const bw=(right-left)*z,bh=(bottom-top)*z;
  const rows=w<h&&d.chars(title).length>3?d.split(title):[title];
  const line=bh/rows.length;
  rows.forEach((row,j)=>{
   verseType(d,row,w*.5,(top+bottom)*.5+(j-(rows.length-1)*.5)*line,bw,line*.947,0,
    {tracking:-.03,condense:2.24,expand:1.5});
  });
  cut(w*.5-bw/2,(top+bottom-bh)*.5,bw,bh,parts);
  const x=w*.5-bw/2+bw*Math.floor(parts*.68)/parts;
  rect(left,.694*h,x-left,rule);
  rect(x-rule/2,.694*h,rule,.224*h);
  rect(x+rule*.5,.694*h,Math.min(colorWidth*w,right-x-rule*.5),.154*h,accent);
  rect(x-rule/2,.068*h,rule,.101*h);
  rect(x-rule/2,.068*h,right-x,rule);
  if(sub)d.fit(sub,left,.746*h,x-left-rule,.089*h,{align:'left',tracking:.058});
 }else if(index===1){
  const x=w*(.191+colorWidth*.5),y=.444*h;
  const mark=d.split(title)[0];
  verseType(d,mark,x,.49*h,.84*h,colorWidth*w,-Math.PI/2,
   {color:accent,tracking:-.04,condense:2.4,expand:2.2});
  const height=u*.196*z;
  rect(.056*w,y-height*.5,.88*w,height,bg);
  verseType(d,title,.494*w,y,.85*w*z,height*.884,0,{tracking:-.021,expand:1.64});
  cut(.065*w,y-height*.5,.86*w,height,parts);
  rect(.609*w,.682*h,rule,.215*h);
  rect(.609*w,.682*h,.304*w,rule);
  if(sub)d.fit(sub,.609*w+rule*1.62,.695*h+rule,.29*w,.151*h,{align:'left',valign:'top'});
 }else{
  const x=w*(.112+colorWidth*.29),width=Math.min(w*.196,h*.365)*z;
  verseType(d,title,x,h*.5,.841*h*z,width,-Math.PI/2,{tracking:-.033,condense:2.22});
  const left=x+width*.5+rule*.6,foot=h*.672;
  rect(left,h*.091,rule,foot-h*.091);
  rect(left,foot,.924*w-left,rule);
  const boundary=left+rule+colorWidth*w;
  rect(left+rule,foot+rule,colorWidth*w,h*.173,accent);
  for(let j=1;j<parts;j++){
   const y=.5*h+.841*h*z*(j/parts-.5);
   rect(x-width*.5,y-gap*.5,width,gap,bg);
  }
  const jump=(foot-.091*h)/parts;
  rect(left,foot-jump,Math.min(boundary-left,.208*w),rule);
  if(sub)d.fit(sub,left+rule*1.82,foot-jump-u*.095,w*.89-left,u*.073,
   {align:'left',weight:'700',tracking:.031});
 }
}
