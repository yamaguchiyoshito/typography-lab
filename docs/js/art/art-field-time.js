// These studies use the rendered frame's time, so a paused URL, a poster
// and an exported frame have the same clock. No media or network input.
const {paintTempo,paintCaptions,paintGesture,paintSyntax}=(()=>{
 const mono='Menlo, Consolas, "DejaVu Sans Mono", monospace';
 function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function digits(value){return String(Math.floor(value)).padStart(2,'0')}
 function stamp(s){return digits(s/60)+':'+digits(s%60)}
 function paintTempo(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,index,a,b,t}=d;
  const letters=d.chars(sub.trim()||title).filter(ch=>ch.trim());
  const time=t*(.45+b*2.75),step=Math.floor(time),beat=time-step;
  // With a song the time told is that of the song; the letters keep their own pace.
  const told=stamp(artClock?Math.min(artClock,t):time);
  const active=letters[step%letters.length],next=letters[(step+1)%letters.length];
  const k=.17+.2*a, side=index===0,foot=index===1;
  const left=w*.052,top=h*.053,ww=side?w*(.89-k):w*.896;
  const zone=side?h*.88:foot?h*(.88-k):h*.47;
  const rows=d.wrap(title,ww/h<.95?3:ww/h<1.65?2:1),line=zone*(sub?.70:.85)/rows.length;
  const y=side||foot?top:h*.27;
  rect(c,ink,left,y,ww,.003*u);
  rows.forEach((s,j)=>d.fit(s,left,y+zone*.08+j*line,ww,line*.87,{align:'left',maxEm:u*.45*d.size}));
  if(sub)d.fit(sub,left,y+zone*.83,ww,zone*.11,{weight:400,maxEm:u*.075,align:'left',tracking:.1});
  rect(c,ink,left,y+zone,ww,.003*u);
  const box=(x,y,w,h,txt,fnt)=>{
   rect(c,accent,x,y,w,h);
   d.fit(txt,x+w*.07,y+h*.12,w*.86,h*.76,{color:bg,font:fnt||'sans-serif',weight:700});
  };
  if(side){
   const col=w*k,x=w-col;
   rect(c,accent,x,0,col,h);
   d.fit(told,x+col*.09,h*.055,col*.82,h*.093,{font:mono,color:bg});
   d.fit(active,x+col*.08,h*.205,col*.84,h*.48,{font:'sans-serif',color:bg,weight:700});
   rect(c,bg,x+col*.08,h*.743,col*.84,u*.004);
   rect(c,bg,x+col*.08,h*.743,col*.84*beat,u*.011);
   d.fit(next,x+col*.08,h*.79,col*.84,h*.14,{align:'right',font:'sans-serif',color:bg});
  }else if(foot){
   const y=h*(1-k);
   box(0,y,w*.28,h*k,told,mono);
   const n=Math.min(10,letters.length),dx=w*.64/n;
   for(let i=0;i<n;i++){
    const x=w*.31+i*dx,on=i===step%n;
    const start=Math.floor(step/n)*n;
    d.fit(letters[(start+i)%letters.length],x,y+.15*h*k,dx*.85,h*k*.55,{color:on?accent:ink});
    if(on)rect(c,accent,x,y+.8*h*k,dx*(.3+.55*beat),u*.016);
   }
  }else{
   const width=w*(k+.04),rise=.015*h*Math.sin(beat*Math.PI);
   const pos=(step%4)/3;
   box(left+(.896*w-width)*pos,h*.036+rise,width,.18*h,active);
   box(left+(.896*w-width)*(1-pos),h*.79-rise,width,.17*h,told,mono);
  }
 }
 function paintCaptions(d){
  const {ctx:c,w,h,u,title,sub,accent,accent2,index,a,b,t}=d;
  const lines=sub?[title,sub]:d.split(title);
  const cycle=t/2.8,speaker=Math.floor(cycle)%lines.length;
  const progress=(cycle%1+.08)/1.08;
  const separation=(.11+.18*a)*h;
  const colors=[accent,accent2];
  function say(s,i,x,y,width,height,align){
   const active=i===speaker;
   const box=d.fit(s,x,y-height/2,width,height,{color:colors[i],align,maxEm:u*.215*d.size});
   const length=box.w*(.18+.82*b)*(active?progress:.12);
   rect(c,colors[i],box.x+(i?box.w-length:0),box.y+box.h+u*.038,length,u*(active?.016:.005));
  }
  if(!index){
   lines.forEach((s,i)=>say(s,i,w*.067,h*.46+(lines.length>1?(i?1:-1)*separation:h*.26*(a-.5)),w*(.77+.09*a),h*.145,i?'right':'left'));
  }else if(index===1){
   const radius=u*(.22+.095*a);
   c.save();c.translate(w*.5,h*.5);
   lines.forEach((s,i)=>{
    const chars=d.chars(s),span=Math.min(Math.PI*.87,chars.length*.42),incr=span/chars.length;
    const sign=i?-1:1,em=Math.min(u*.115,radius*incr*.88)*Math.min(1.08,d.size);
    for(const [j,ch] of chars.entries()){
     const angle=sign*((j+.5)*incr-span*.5);
     c.save();c.rotate(angle);
     d.fit(ch,-em/2,-sign*radius-em*.5,em,em,{color:colors[i]});
     c.restore();
    }
    const start=-sign*Math.PI/2-sign*span/2;
    c.beginPath();c.strokeStyle=colors[i];c.lineWidth=u*(i===speaker?.014:.004);
    c.arc(0,0,radius-em*.7,start,start+sign*span*(.18+.82*b)*(i===speaker?progress:.2),sign<0);c.stroke();
   });
   c.restore();
  }else{
   say(lines[speaker],speaker,w*.06,h*(.36+a*.39),w*.88,h*.235,'center');
   lines.forEach((_,i)=>rect(c,colors[i],w*.06+i*.052*u,h*.09,u*.034,u*(i===speaker?.034:.008)));
  }
 }
 function paintGesture(d){
  const {ctx:c,w,h,u,title,sub,accent,ink,index,a,b,t}=d;
  const tandem=index===2;
  const center=tandem?.32:sub?.465:.5;
  const signal=typeof labGestureSignal==='function'?labGestureSignal(d):null;
  function row(text,y,reverse){
   const chars=d.chars(text),n=chars.length;
   const cell=Math.min(.84*w/n,h*(tandem?.215:.39),u*.43*d.size);
   const spread=cell*n,arc=index===1?Math.min(.24*h,.23*spread):0;
   chars.forEach((ch,i)=>{
    if(!ch.trim())return;
    const k=n===1?.5:i/(n-1),delay=(k+(reverse?.65:0))*(.15+1.15*b);
    const amount=signal?signal(delay):Math.sin((t-delay)*2.6);
    const tilt=amount*(.13+.68*a)*(reverse?-1:1);
    const x=w*.5+(i+.5-n*.5)*cell;
    const yy=h*y+arc*(4*(k-.5)**2-.45);
    c.save();c.translate(x,yy+cell*.34);c.rotate(tilt*.55);c.transform(1,0,-tilt*.46,1,0,0);
    d.fit(ch,-.43*cell,-.75*cell,.86*cell,.82*cell,{color:i?ink:accent});
    if(i===0)rect(c,accent,-cell*.09,cell*.18,cell*.18,cell*.035);
    c.restore();
   });
  }
  row(title,center,false);
  if(tandem)row(sub||title,.695,true);
  else if(sub)d.fit(sub,w*.07,h*.875,w*.86,h*.067,{maxEm:u*.05,tracking:.1});
 }
 function paintSyntax(d){
  const {ctx:c,w,h,u,title,sub,ink,accent,accent2,index,a,b,t}=d;
  // With a song the numbers run up to its length; otherwise down from a time of their own.
  const song=artClock,period=song||10+Math.round(170*a),at=song?Math.min(song,t):t%period,remain=period-at,fraction=remain/period,part=song?1-fraction:fraction;
  const digitsNow=stamp(song?Math.floor(at):Math.ceil(remain));
  d.fit(title,w*.06,h*.065,w*.88,h*.145,{maxEm:u*.14*d.size,align:'left'});
  rect(c,ink,w*.06,h*.25,w*.88,u*.002);
  function bounded(s,cx,cy,span,height){
   const inset=span*(.06+.16*b)*fraction;
   const width=span*.48;
   const box=d.fit(s,cx-width/2,cy-height/2,width,height,{font:mono,color:ink,weight:700});
   const gap=box.w/2+span*.04+inset,bh=Math.max(box.h*1.25,height*.48);
   const line=Math.min(span*.014,bh*.12);
   for(const sign of [-1,1]){
    const x=cx+sign*gap;
    rect(c,accent,x,cy-bh/2,sign*line,bh);
    for(const end of [-1,1])rect(c,accent,x,cy+end*bh/2,-sign*span*.035,-end*line);
   }
  }
  if(index===0)bounded(digitsNow,w*.5,h*.535,w*.93,h*.32);
  else if(index===1){
   const ticks=Math.floor(remain*100);
   const parts=[digits(ticks/6000),digits(ticks/100%60),digits(ticks%100)];
   parts.forEach((v,j)=>{
    const x=w*(.205+.295*j);
    bounded(v,x,h*.495,w*.29,h*.27);
    d.fit(['MIN','SEC','1/100'][j],x-.108*w,h*.70,.216*w,.046*h,{font:mono,color:accent2,tracking:.08});
   });
  }else{
   const cols=20,rows=5,dx=.88*w/cols,dy=.275*h/rows;
   for(let i=0;i<cols*rows;i++){
    const x=w*.06+i%cols*dx,y=h*.31+Math.floor(i/cols)*dy;
    c.save();c.globalAlpha=i<Math.ceil(part*100)?1:.18;
    rect(c,accent2,x,y,dx*(.52+.44*b),dy*.75);c.restore();
   }
   bounded(digitsNow,w*.5,h*.697,w*.7,h*.126);
  }
  rect(c,accent2,w*.06,h*.84,w*.88,u*.003);
  rect(c,accent,w*.06,h*.84,w*.88*part,u*.012);
  if(song&&sub)d.fit(sub,w*.06,h*.882,w*.66,h*.063,{font:mono,color:ink,align:'left',tracking:.06});
  d.fit(song?stamp(period):sub||stamp(period),w*.06,h*.882,w*.88,h*.063,{font:mono,color:ink,align:'right',tracking:.06});
 }
 return {paintTempo,paintCaptions,paintGesture,paintSyntax};
})();
