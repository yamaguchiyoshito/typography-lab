// Layouts for the manuscript, woodblock and display-lettering studies.
// Measure at a common size, then project the ink into the design's own grid.
// All lettering is drawn at the destination resolution, including crops.
const {paintChirashi,paintCartouche,paintZuan,paintSecession}=(()=>{
 const jp=s=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(s);
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
 const scale=d=>clamp(.72+.28*d.size,.76,1.12);
 function rect(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function shape(c,color,draw){
  c.beginPath();draw();c.closePath();c.fillStyle=color;c.fill();
 }
 function stroke(c,color,width,draw){
  c.beginPath();draw();c.strokeStyle=color;c.lineWidth=width;c.stroke();
 }
 function block(d,s,x,y,w,h,opts={}){
  if(!s||w<=0||h<=0)return;
  const c=opts.ctx||d.ctx,sz=d.fit(s,0,0,32768,256,{...opts,measure:true});
  c.save();c.translate(x,y);c.scale(w/sz.w,h/sz.h);
  d.fit(s,0,0,32768,256,{...opts,align:'left',valign:'top'});
  c.restore();
 }
 // Western runs turn as units, keeping word spaces and ligatures together.
 function vertical(d,s,x,y,w,h,opts={}){
  const c=d.ctx;
  if(!s||h<=0||w<=0)return;
  if(!jp(s)){
   c.save();c.translate(x+w,y);c.rotate(Math.PI/2);
   d.fit(s,0,0,h,w,opts);c.restore();return;
  }
  const glyphs=d.chars(s),step=h/glyphs.length;
  glyphs.forEach((g,j)=>{
   if(g.trim())d.fit(g,x,y+step*(j+.04),w,step*.92,opts);
  });
 }

 function paintChirashi(d){
  const {ctx:c,ink,w,h,u,title,sub,a,b,index}=d;
  const verticalText=jp(title),parts=d.wrap(title,index===0?2:index===1?3:4);
  const n=parts.length;
  const drop=h*.45*a,field=h*.81-drop,limit=w*(sub?.72:.85);
  const advance=1.5+2.5*b;
  const cell=Math.min(u*.185*scale(d),field/Math.max(...parts.map(s=>d.chars(s).length)),
   limit/(1+(n-1)*advance));
  const step=Math.min(cell*advance,limit/Math.max(1,n-1));
  const gap=step*(n-1);
  // A small number of almost transparent metal leaf fragments follow a
  // diagonal. Their location is tied to the sheet, never to frame time.
  c.save();
  for(let i=1;i<=85;i++){
   const t=(i*.61803)%1;
   const x=w*t,y=h*(.9-.86*t+.11*Math.sin(i*2)+.18*Math.cos(i*1.4));
   const l=u*(.002+.006*Math.sin(i)**4);
   c.globalAlpha=.14+.26*Math.sin(i*13)**2;
   rect(c,d.accent,x,y,l,l*(.5+.8*Math.cos(i)**2));
  }
  c.restore();
  if(verticalText){
   const x0=w*(sub?.565:.5)+gap*.5+(n===1?(b-.5)*w*.26:0);
   parts.forEach((part,i)=>{
    const run=d.chars(part);
    const t=n===1?[.25,.84,.52][index]:i/(n-1);
    const offset=index===2?Math.sin(Math.PI*(.025+t*.84)):t;
    const x=x0-i*step+(index===2&&i===n-1?-.15*cell:0);
    const y=.095*h+drop*offset+(field-cell*run.length)*(index===0&&n>1?t*(.2+.8*a):.16);
    let pen=y;
    for(const [j,g] of run.entries()){
     const m=/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(g)?.83:1;
     const drift=.07*Math.sin(i*1.9+j*1.7)+.04*Math.cos(j);
     if(g.trim())d.fit(g,x+cell*(drift-m*.5),pen,cell*m,cell*m,{color:ink});
     pen+=cell*(m+.025);
    }
   });
   if(sub)vertical(d,sub,w*.09-u*.025,h*.51,u*.05,h*.38,{weight:'400'});
  }else{
   const rowH=Math.min(.18*u*scale(d),field/n*.82);
   parts.forEach((part,i)=>{
    const t=n===1?[.25,.78,.41][index]:i/(n-1);
    const x=index===2?Math.sin(Math.PI*t):t;
    const dx=w*(.1+.32*b);
    d.fit(part,w*.5+dx*(x-.5)-(w*.84-dx)*.5,.085*h+drop*t+field*(i+.5)/n-rowH/2,
     w*.84-dx,rowH,{tracking:.025});
   });
   if(sub)d.fit(sub,.1*w,h*.92,.8*w,.044*u,{align:'right'});
  }
 }

 // Three landscapes are drawn behind movable title slips. Keep the dominant
 // diagonal in the opposite corner to the title; never frame the whole print.
 function rainBridge(d){
  const {ctx:c,w,h,u,ink,bg,accent2}=d;
  const sky=c.createLinearGradient(0,0,0,h*.65);
  sky.addColorStop(0,ink);sky.addColorStop(.45,accent2);sky.addColorStop(1,bg);
  c.save();
  c.globalAlpha=.75;rect(c,sky,0,0,w,h*.66);
  c.globalAlpha=.26;rect(c,accent2,0,h*.66,w,h*.34);
  c.globalAlpha=.48;
  shape(c,ink,()=>{
   c.moveTo(0,h*.5);c.bezierCurveTo(.3*w,.49*h,.32*w,.6*h,.78*w,.55*h);
   c.lineTo(w,.57*h);c.lineTo(w,.64*h);c.lineTo(0,.68*h);
  });
  c.globalAlpha=.33;
  stroke(c,accent2,u*.0025,()=>{
   for(let i=0;i<50;i++){
    const x=w*(i*.737%1),y=h*(.67+i*.239%1*.33);
    c.moveTo(x,y);c.lineTo(x+u*(.05+.12*Math.sin(i)**2),y-u*.004);
   }
  });
  const line=x=>h*(.885-.355*x+.048*(2*x-1)**2);
  c.globalAlpha=1;
  for(let i=0;i<26;i++){
   const x=(i-.5)/25,y=line(x);
   if(i%4===1){
    rect(c,ink,w*x-u*.014,y,u*.028,h-y);
    stroke(c,ink,u*.011,()=>{c.moveTo(w*x,y+.12*h);c.lineTo(w*(x+.09),line(x+.09))});
   }
   rect(c,ink,w*x,y-u*.057,u*.006,u*.065);
  }
  function deck(y,thick,col){
   stroke(c,col,thick,()=>{
    for(let i=-1;i<=41;i++)c.lineTo(i*w/40,line(i/40)+y);
   });
  }
  deck(0,u*.042,ink);deck(-u*.01,u*.013,bg);deck(-u*.054,u*.007,ink);
  for(let k=0;k<2;k++){
   c.globalAlpha=k?.27:.54;
   stroke(c,k?bg:ink,.00125*u,()=>{
    for(let j=0;j<125;j++){
     const x=w*(j*.381966%1-.21),y=h*(Math.cos(j*3.7+k)*.59+.26);
     c.moveTo(x,y);c.lineTo(x+h*.23,y+h*(.47+.23*Math.cos(j)**2));
    }
   });
  }
  c.restore();
 }
 function waveField(d){
  const {ctx:c,w,h,u,ink,bg,accent2}=d;
  c.save();
  // A hooked crest with tapering fingers cut from the opposing paper.
  for(let j=0;j<3;j++){
   c.save();c.translate(-u*.08+j*u*.075,h*(.97+j*.037));c.scale(w,h*(1-j*.235));
   const color=[accent2,ink,accent2][j];
   shape(c,color,()=>{
    c.moveTo(-.25,.22);c.lineTo(-.25,-.25);c.lineTo(0,-.41);
    c.bezierCurveTo(.17,-.46,.14,-.83,.39,-.81);
    c.bezierCurveTo(.5,-.8,.52,-.68,.53,-.6);
    c.bezierCurveTo(.41,-.75,.3,-.47,.44,-.35);
    c.bezierCurveTo(.65,-.12,.83,-.51,1.24,-.35);
    c.lineTo(1.24,.22);
   });
   for(let i=0;i<10;i++){
    const v=i/10;
    stroke(c,bg,i%3===0?.005:.0016,()=>{
     c.moveTo(-.24,-.20+v*.12);c.lineTo(0,-.355+v*.205);
     c.bezierCurveTo(.19,-.43+v*.2,.15+v*.13,-.79+v*.18,.396,-.79+v*.03);
     c.quadraticCurveTo(.45,-.79+v*.025,.48+v*.045,-.68+v*.073);
     const q=.419-.12*v;
     c.moveTo(q+.01,-.364+v*.07);c.bezierCurveTo(.635,-.106+v*.225,.82,-.488+v*.26,1.24,-.335+v*.21);
    });
   }
   c.restore();
  }
  c.restore();
 }
 function mountain(d){
  const {ctx:c,w,h,ink,bg,accent2}=d;
  c.save();c.scale(w,h);
  const sky=c.createLinearGradient(0,0,0,.65);
  sky.addColorStop(0,accent2);sky.addColorStop(.93,bg);
  c.globalAlpha=.52;rect(c,sky,0,0,1,.7);
  c.globalAlpha=1;
  c.save();
  shape(c,accent2,()=>{
   c.moveTo(-.1,.89);c.quadraticCurveTo(.46,.66,.676,.237);c.lineTo(.71,.243);
   c.lineTo(.76,.23);c.lineTo(.8,.24);c.quadraticCurveTo(.89,.43,1.1,.53);
   c.lineTo(1.05,1);c.lineTo(-.1,1);
  });
  c.clip();
  shape(c,bg,()=>{
   c.moveTo(.544,.434);c.quadraticCurveTo(.645,.306,.676,.237);
   c.lineTo(.71,.243);c.lineTo(.76,.23);c.lineTo(.8,.24);
   c.quadraticCurveTo(.844,.324,.927,.406);
   for(let i=0;i<12;i++){
    const x=.822-i*.016,y=.302+.052*Math.sin(14*i)**2;
    c.lineTo(x,y);c.lineTo(x+(x-.73)*(.17+.55*Math.cos(4*i)**2),y+.072+.045*Math.cos(i*7));
   }
  });
  c.restore();
  shape(c,ink,()=>{
   c.moveTo(0,.73);c.quadraticCurveTo(.21,.73,.34,.823);
   c.bezierCurveTo(.57,.91,.81,.557,1,.57);c.lineTo(1,1);c.lineTo(0,1);
  });
  for(let i=0;i<11;i++){
   const x=(i*.61803)%1,y=.465+.036*i;
   c.globalAlpha=.73;
   rect(c,bg,x-.2,y,.29,.005+.018*Math.cos(i)**2);
  }
  c.restore();
 }
 // A full moon in a graded night, with pampas grass in front of it. Only the ears
 // sway; stems keep their foot. The moon stands clear of the slips on the left.
 function moonGrass(d){
  const {ctx:c,w,h,u,accent2,t}=d,roll=i=>opticalArt.random(d.seed%97,i);
  // The moon is the lighter of the two colours, on a dark page as well.
  const shade=v=>[1,3,5].reduce((n,k,i)=>n+parseInt(v.slice(k,k+2),16)*[.2126,.7152,.0722][i],0),night=shade(d.bg)<shade(d.ink),[dark,pale]=night?[d.bg,d.ink]:[d.ink,d.bg],stem=night?mixed(pale,accent2,.45):dark;
  c.save();
  const sky=c.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,dark);sky.addColorStop(.42,accent2);sky.addColorStop(1,night?mixed(accent2,pale,.18):mixed(pale,accent2,.14));
  c.globalAlpha=.9;rect(c,sky,0,0,w,h);c.globalAlpha=1;
  const r=Math.min(h*.33,w*.27),mx=w*.64,my=h*.47;
  const halo=c.createRadialGradient(mx,my,r*.96,mx,my,r*1.5);halo.addColorStop(0,pale);halo.addColorStop(1,'transparent');
  c.globalAlpha=.3;rect(c,halo,0,0,w,h);c.globalAlpha=1;
  c.fillStyle=pale;c.beginPath();c.arc(mx,my,r,0,Math.PI*2);c.fill();
  c.globalAlpha=.55;rect(c,pale,w*.3,my+r*.42,w*.5,u*.009);rect(c,accent2,w*.5,my+r*.56,w*.38,u*.006);c.globalAlpha=1;
  c.lineCap='round';
  const n=Math.round(Math.max(14,34*w/h/1.6));
  for(let i=0;i<n;i++){
   const x=w*(.04+1.02*(i+roll(i)*.8)/n),tall=h*(.2+.4*roll(i+100)*(.55+.45*Math.sin(Math.PI*Math.min(1,x/w)))),wind=Math.sin(t*.8+x/u*1.7)*.018+Math.sin(t*.33+i)*.008;
   const lean=-u*(.1+.16*roll(i+200)+wind*(1+tall/h*2)),tx=x+lean,ty=h-tall;
   stroke(c,i%3?stem:accent2,u*.0048,()=>{c.moveTo(x,h+4);c.quadraticCurveTo(x,h-tall*.68,tx,ty)});
   if(i%2)continue;
   // The ear hangs from the bent end of its stem.
   const edge=i%4?pale:mixed(pale,dark,.2);
   stroke(c,edge,u*.003,()=>{for(let k=0;k<24;k++){const q=k/24,px=tx-lean*.3*q*q,py=ty+tall*.27*q,l=u*(.016+.03*Math.sin(Math.PI*(.12+q*.86)))*(.8+.4*roll(i*31+k));c.moveTo(px,py);c.quadraticCurveTo(px-l*.6,py+l*.12,px-l,py+l*.75)}});
  }
  c.restore();
 }
 const mixed=(a,b,t)=>'#'+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-t)+parseInt(b.slice(k,k+2),16)*t).toString(16).padStart(2,'0')).join('');
 function paintCartouche(d){
  const {ctx:c,w,h,u,title,sub,index,a,b,bg,accent,ink}=d;
  [rainBridge,waveField,mountain,moonGrass][index](d);
  const groups=d.wrap(title,2),left=index>1;
  // The short edge keeps the slider responsive even on ultrawide canvases.
  const width=u*(.08+.16*a)*scale(d);
  const x=left?.07*w:.93*w-width,y=.056*h+(groups.length<2?b*u*.12:0);
  const length=s=>d.chars(s).length*(jp(s)?1:.56);
  const mainH=clamp((length(groups[0])+.68)*width*.73,.205*h,.455*h);
  function slip(s,x,y,width,height,ground,color){
   const m=.135*width;
   rect(c,ink,x,y,width,height);rect(c,ground,x+width*.026,y+width*.026,width*.948,height-width*.052);
   c.strokeStyle=color;c.lineWidth=.011*width;c.strokeRect(x+.078*width,y+.078*width,width*.844,height-.156*width);
   vertical(d,s,x+m,y+m,width-2*m,height-2*m,{color});
  }
  slip(groups[0],x,y,width,mainH,accent,bg);
  if(groups.length>1){
   const small=width*.63;
   const offset=b*Math.min(small*2.4,.24*h);
   const right=left?x+width+u*.011:x-small-u*.011;
   slip(groups[1],right,y+offset,small,clamp((length(groups[1])+.7)*small*.76,.165*h,.355*h),bg,ink);
  }
  if(sub){
   const sw=.054*u,sh=clamp(sw*.7*(length(sub)+.6),.115*h,.305*h);
   slip(sub,left?w*.94-sw:w*.06,h*.94-sh,sw,sh,bg,ink);
  }
 }

 // Preserve the linking particle where one exists. For Latin runs look for
 // a short conjunction; the two large groups remain whole words.
 function hinge(d){
  const ch=d.chars(d.title),words=d.title.trim().split(/\s+/);
  const split=jp(d.title)||words.length===1?ch:words;
  if(split.length===1)return [split[0],'',''];
  if(split.length===2)return [split[0],'',split[1]];
  const join=split===ch?'':' ',mid=Math.floor(split.length/2);
  const candidates=split.map((s,i)=>i>0&&i<split.length-1&&/^(の|に|と|を|は|が|で|も|へ|and|for|a|of|in|at|the|to|&|on)$/i.test(s)?i:0).filter(Boolean);
  const k=candidates.sort((x,y)=>Math.abs(x-split.length/2+.5)-Math.abs(y-split.length/2+.5))[0]||mid;
  return [split.slice(0,k).join(join).trim(),split[k].trim(),split.slice(k+1).join(join).trim()];
 }
 function paintZuan(d){
  const {ctx:c,w,h,u,index,ink,bg,accent,accent2,sub,a,b}=d;
  const [first,middle,last]=hinge(d);
  const W=Math.min(.85*w,1.32*u)*scale(d),H=Math.min((sub?.71:.84)*h,1.21*u)*scale(d);
  const x=(w-W)/2,y=(h-H)/2-(sub?.045*h:0);
  const f=.3+.5*a,drift=(b-.5)*.28;
  const cross=(cx,cy,l)=>{
   if(middle) d.fit(middle,cx-l/2,cy-l/2,l,l,{color:bg});
  };
  if(!last){
   // Even a single glyph gets a principal axis. Cut the stamp through its
   // own counterform rather than leaving the second half of the page empty.
   const vertical=index!==1,breadth=(vertical?W:H)*(.06+.25*f);
   const x1=vertical?x+W*([.27,.5,.72][index]+drift)-breadth/2:x;
   const y1=vertical?y:y+H*(.5+drift)-breadth/2;
   block(d,d.title,x,y,W,H);
   c.save();c.beginPath();c.rect(x1,y1,vertical?breadth:W,vertical?H:breadth);c.clip();
   rect(c,accent,x,y,W,H);block(d,d.title,x,y,W,H,{color:bg});c.restore();
  }else if(index===0){
   const edge=(.13+.12*f)*H,mid=y+.5*H,cx=x+W*(.5+drift);
   // Let the spine show through the counters of both large runs.
   rect(c,accent,cx-.44*edge,y-.035*H,.88*edge,H*1.07);
   block(d,first,x,y,W,H*.5-edge*.5);
   block(d,last,x,mid+edge*.5,W,H*.5-edge*.5,{color:accent2});
   cross(cx,mid,edge*f);
  }else if(index===1){
   const bar=(.18+.1*f)*H,cy=y+H*(.5+drift),gap=.012*W;
   for(const [i,word] of (jp(d.title)?[first,last]:[last,first]).entries()){
    const column=x+(1-i)*(W*.5+gap);
    const glyphs=jp(word)?d.chars(word):d.wrap(word,2);
    const above=Math.ceil(glyphs.length*.5),below=glyphs.length-above;
    const cap=cy-bar*.5-y,foot=H-cap-bar;
    if(!below){
     // A single uninterrupted word or glyph is split by its own negative
     // impression below the beam. No extra words are inserted.
     block(d,word,column,y,W*.5-gap,cap*.97);
     rect(c,accent2,column,cy+bar*.5,W*.5-gap,foot);
     block(d,word,column+gap,cy+bar*.5+.05*foot,W*.5-3*gap,foot*.9,{color:bg});
     continue;
    }
    glyphs.forEach((s,j)=>{
     const height=j<above?cap/above:foot/below;
     const sy=j<above?y+j*height:cy+bar*.5+(j-above)*height;
     block(d,s,column,sy+.018*height,W*.5-gap,.964*height,{color:i?ink:accent2});
    });
   }
   rect(c,accent,x-.03*W,cy-bar/2,1.06*W,bar);
   cross(x+W*.5,cy,bar*f);
  }else{
   const bar=(.12+.1*f)*W,cx=x+W*(.5+drift);
   const col=(s,x,y,r,col)=>{
    if(!jp(s)){
     c.save();c.translate(x+r,y);c.rotate(Math.PI/2);
     block(d,s,0,0,H,r,{color:col});c.restore();return;
    }
    const chars=d.chars(s),height=H/chars.length;
    chars.forEach((g,j)=>block(d,g,x,y+j*height+.012*height,r,.976*height,{color:col}));
   };
   const right=cx+bar*.58;
   col(jp(d.title)?first:last,right,y,x+W-right,ink);
   col(jp(d.title)?last:first,x,y,cx-x-bar*.58,ink);
   rect(c,accent,cx-bar*.5,y,bar,H);
   cross(cx,y+.5*H,Math.min(bar*f,H*.78));
  }
  if(sub)d.fit(sub,x,y+H+.04*h,W,.047*u,{align:'right',tracking:.05});
 }

 // Find a stem which meets an outside edge. This tiny measuring buffer
 // supplies coordinates only; no pixels from it appear in the finished image.
 const junctions=new Map();
 function joint(d,s,side){
  const key=[s,d.font,d.weight,side].join('|');
  if(junctions.has(key))return junctions.get(key);
  const cv=document.createElement('canvas');cv.width=256;cv.height=96;
  const c=cv.getContext('2d',{willReadFrequently:true});
  block(d,s,0,0,256,96,{ctx:c,color:'#000'});
  const mask=c.getImageData(0,0,256,96).data,L=side===2?96:256;
  let best=-Infinity,v=.5,depth=0;
  for(let i=1;i<L-1;i++){
   let score=0,start=-1;
   for(let j=0;j<28;j++){
    const x=side===2?255-j:i,y=side===2?i:side===1?95-j:j;
    if(mask[(x+256*y)*4+3]>125){
     if(start<0)start=j;
     score+=1;
    }else if(start>=0)break;
   }
   score-=Math.abs(i/L-[.68,.28,.48][side])*18+4*Math.max(0,start);
   if(start>=0&&score>best){v=(i+.5)/L;depth=(start+1.5)/(side===2?256:96);best=score}
  }
  if(junctions.size>64)junctions.clear();
  const info={v,depth};junctions.set(key,info);return info;
 }
 function paintSecession(d){
  const {ctx:c,w,h,u,a,b,sub,title,index,ink,bg,accent}=d;
  const edge=u*(sub?.8:.874)*Math.min(1.075,scale(d)),x=.5*(w-edge),y=.5*(h-edge)-(sub?.043*u:0);
  const axis=.3+.45*a;
  const side=index===2,rows=d.wrap(title,side?3:2);
  const height=side?edge:edge*axis,width=side?edge*axis:edge;
  const start=index===0?y+edge-height:y;
  const gap=.6*b,step=height/(rows.length+gap*(rows.length-1));
  const marks=(x,y,l)=>{
   rect(c,accent,x-l*.5,y-l*.5,l,l);
   rect(c,bg,x-l*.28,y-l*.28,l*.56,l*.56);
   rect(c,ink,x-l*.14,y-l*.14,l*.28,l*.28);
  };
  // One gilded joint interrupts the solitary projecting stroke.
  const line=edge*.012,reach=edge*(.059+.045*b);
  const row=index===0?0:index===1?rows.length-1:Math.floor(rows.length/2);
  const stem=joint(d,rows[row],index);
  if(side){
   const cy=start+row*step*(1+gap)+step*stem.v;
   rect(c,ink,x+width*(1-stem.depth),cy-line/2,edge-width*(1-stem.depth)-reach,line);
   marks(x+edge-reach,cy,.092*edge);
  }else{
   const cx=x+width*stem.v;
   const from=index===0?y+reach:start+height-step*stem.depth;
   rect(c,ink,cx-line/2,from,line,(index===0?start+step*stem.depth:y+edge-reach)-from);
   marks(cx,index===0?y+reach:y+edge-reach,.086*edge);
  }
  for(const [i,s] of rows.entries())block(d,s,x,start+i*step*(1+gap),width,step);
  c.strokeStyle=ink;c.lineWidth=.004*edge;
  c.strokeRect(x-edge*.018,y-edge*.018,edge*1.036,edge*1.036);
  if(sub)d.fit(sub,x,y+edge+.045*u,edge,.05*u,{tracking:.1,weight:'400',align:side?'left':'center'});
 }
 return {paintChirashi,paintCartouche,paintZuan,paintSecession};
})();
