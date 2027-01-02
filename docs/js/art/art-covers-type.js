'use strict';
// Four pages of type alone, see art-covers.js. What the other works never do: the name
// of the artist as large as the title, a title larger than the page, one which stands
// from the top of it to the foot, and a small one on a page of one colour. Nothing is
// drawn beside the letters; all of it lies in the size, the place and the colour.
Object.assign(artCovers,(()=>{
 const {jp,clamp,zoom,hex,css,chroma,toned,turned,tones,heavy,upright}=artCoverKit;
 const light=v=>{const [r,g,b]=css(v).match(/\d+/g).map(n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
 const contrast=(p,q)=>{const [x,y]=[light(p),light(q)];return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 // A tone made so much lighter or darker that it can be read on the ground.
 function against(v,ground,least=4.6){
  const up=contrast([1,0,0],ground)>contrast([0,0,0],ground);let own=v;
  for(let i=0;i<60&&contrast(own,ground)<least;i++)own=toned(v,clamp(own[0]+(up?.015:-.015),0,1),1,.16);
  return own;
 }
 // Without a jacket the two colours of the direction and its accent; with one, the page
 // may be pale or deep, or one full colour of it. Yellows and browns turn muddy when they
 // are dark, so they stay light under dark letters; a dull colour goes deep. A pale jacket
 // gets no dark page.
 function scheme(d,full=3){
  const bg=hex(d.bg),ink=hex(d.ink);
  if(!(typeof currentBackground!=='undefined'&&currentBackground.tone))return {ground:bg,ink,own:d.accent?against(hex(d.accent),bg):ink};
  // As a ground the colour itself counts more than how much there is of it.
  const all=tones(d),main=all.reduce((p,e)=>chroma(e.v)*Math.sqrt(Math.sqrt(e.weight))>chroma(p.v)*Math.sqrt(Math.sqrt(p.weight))?e:p).v,second=all.find(e=>chroma(e.v)>.045&&turned(e.v,main)>.6)?.v||main,kind=d.seed%full;
  if(kind===0)return {ground:bg,ink,own:against(toned(main,clamp(main[0],.3,.8),1.2,.17),bg)};
  const warm=main[2]>.045&&main[2]>Math.abs(main[1])*1.1,ground=toned(main,warm?clamp(main[0],.74,.86):chroma(main)>.11?clamp(main[0],.42,.54):bg[0]>.55?.4:.32,1.1,.17),paper=toned(main,.955,.25,.02),soot=toned(main,.16,.4,.03);
  if(kind===1||bg[0]>.55)return {ground,ink:warm?soot:against(paper,ground),own:against(warm?toned(second,.36,1,.12):toned(second,.86,.9,.11),ground)};
  return {ground:soot,ink:against(toned(main,.8,1.1,.14),soot),own:paper};
 }
 const signsOf=s=>Array.from(s).filter(v=>v.trim());
 // Broken between words only, as beside a jacket.
 function rowsOf(d,s,n){if(!jp(s))return d.wrap(s,n).filter(Boolean);const was=wholeWords;wholeWords=true;try{return d.wrap(s,n).filter(Boolean)}finally{wholeWords=was}}
 // A Japanese name needs a face which has its signs.
 const faceOf=d=>jp(d.sub)&&!jp(d.title)?heavy:d.font,stout=d=>String(Math.max(700,Number(d.weight)||700));
 const ruler=document.createElement('canvas').getContext('2d');
 function extent(s,font,weight){ruler.font=weight+' 200px '+font;const m=ruler.measureText(s);return {l:m.actualBoundingBoxLeft/200,r:m.actualBoundingBoxRight/200,a:m.actualBoundingBoxAscent/200,d:m.actualBoundingBoxDescent/200,w:(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)/200}}
 function fill(d,ground){d.ctx.fillStyle=css(ground);d.ctx.fillRect(0,0,d.w,d.h)}

 // Swiss Modernism. Title and artist in one size, each at an edge of the page.
 function names(d){
  const {ctx:c,w,h,u,a,b,seed}=d,{ground,ink,own}=scheme(d),font=faceOf(d),weight=stout(d),pad=.06*u,W=w-2*pad,H=h-2*pad;let best=null;
  for(let n=1;n<=4;n++)for(let m=1;m<=(d.sub?2:1);m++){
   const rows=[rowsOf(d,d.title,n),d.sub?rowsOf(d,d.sub,m):[]],sizes=rows.map(l=>l.map(s=>extent(s,font,weight))),all=sizes.flat(),lead=all.length&&rows.flat().some(jp)?1.14:1.02;
   const long=Math.max(...all.map(e=>e.w)),em=Math.min(W/long,H/((all.length-(d.sub?2:1))*lead+(d.sub?2*.9+.55:1)),.44*u);
   if(!best||em>best.em*1.12)best={em,rows,sizes,lead};
  }
  const em=best.em*zoom(d)*(.72+.28*a),{rows,sizes,lead}=best;
  const high=list=>list.length?(list.length-1)*lead*em+(list[0].a+list.at(-1).d)*em:0,free=Math.max(0,H-high(sizes[0])-high(sizes[1])-em*.5),near=d.sub?(1-b)*free*.5:0;
  const right=seed%3>0;
  fill(d,ground);c.font=weight+' '+em+'px '+font;c.textAlign='left';c.textBaseline='alphabetic';
  rows.forEach((list,who)=>{
   if(!list.length)return;c.fillStyle=css(who?own:ink);const top=who?h-pad-near-high(sizes[1]):pad+near;
   list.forEach((s,i)=>{const e=sizes[who][i];c.fillText(s,(who&&right?w-pad-e.w*em:pad)+e.l*em,top+sizes[who][0].a*em+i*lead*em)});
  });
 }

 // Brutalism. A few signs of the title larger than the page, which trims them. A plain
 // band beside them has the whole of it. The letters move a little behind the edge.
 function trimmed(d){
  const {ctx:c,w,h,u,a,b,t,seed}=d,{ground,ink}=scheme(d),weight='900',font=d.font,title=d.title,part=artTrimmed(title)||title.split(/\s+/).sort((p,q)=>q.length-p.length)[0];
  const wide=w>h*1.15,rows=d.sub&&w<h*.9?2:1,band=u*(rows>1?.17:.12),above=seed%4===3,top=above?band:0,A={w,h:h-band};
  // On an upright page Japanese stands, and a Latin word lies on its side.
  const signs=jp(part)?signsOf(part):[part],down=!wide&&signs.length>1,turn=!wide&&signs.length===1&&!jp(part)&&part.length>1,along=turn?A.h:A.w,across=turn?A.w:A.h;
  const line=extent(part,font,weight),high=line.a+line.d,over=(1.1+.24*a)*zoom(d),shift=Math.sin(t*.35+seed)*.012;
  const place=(size,room,at)=>(room-size)*at;
  fill(d,ground);c.save();c.beginPath();c.rect(0,top,A.w,A.h);c.clip();c.translate(0,top);c.fillStyle=css(ink);
  if(down){
   const em=Math.min(A.h*over/(signs.length*.98),A.w*1.3),x=place(em,A.w,.5)+em/2,y=place(em*signs.length*.98,A.h,.25+.5*b);c.font=weight+' '+em+'px '+font;
   signs.forEach((s,i)=>upright(c,s,x+shift*A.w,y+em*.98*(i+.5),em));
  }else{
   if(turn){c.translate(A.w,0);c.rotate(Math.PI/2)}
   const em=Math.min(along*over/line.w,across*over*.98/high);c.font=weight+' '+em+'px '+font;c.textAlign='left';c.textBaseline='alphabetic';
   c.fillText(part,place(line.w*em,along,[.3,.5,.7][seed%3])+line.l*em+shift*along,place(high*em,across,.25+.5*b)+line.a*em);
  }
  c.restore();
  const deep=toned(ground,.15,.4,.03),strip=contrast(deep,ground)>1.5?deep:ink,words=css(against(contrast(ground,strip)>7?ground:contrast(ink,strip)>4.5?ink:toned(ground,strip[0]>.55?.2:.955,.25,.02),strip,7)),y=above?0:h-band,pad=.05*u;
  c.fillStyle=css(strip);c.fillRect(0,y,w,band);
  const room=w-2*pad,row=band/rows;
  d.fit(title,pad,y,d.sub&&rows===1?room*.58:room,row,{align:'left',color:words,maxEm:.046*u,weight:'700'});
  if(d.sub)d.fit(d.sub,rows>1?pad:pad+room*.62,y+(rows-1)*row*.82,rows>1?room:room*.38,row,{align:rows>1?'left':'right',color:words,maxEm:.034*u,weight:'500',font:faceOf(d)});
 }

 // 近代図案文字. The title is a pillar at one side, from the top of the page to its foot; the
 // rest stays open, but for the name at the foot of the other side.
 function pillar(d){
  const {ctx:c,w,h,u,a,b,seed}=d,{ground,ink,own}=scheme(d),ja=jp(d.title),font=d.font,weight=stout(d),pad=.055*u,long=h-2*pad,left=!ja&&seed%2===0,inset=w*(.01+.13*b);let best=null;
  for(let n=1;n<=3;n++){
   const rows=rowsOf(d,d.title,n).map(s=>ja?signsOf(s):[s]),most=Math.max(...rows.map(r=>ja?r.length*1.04:extent(r[0],font,weight).w)),step=ja?1.2:.98,em=Math.min(long/most*(.86+.14*a),w*(.34+.2*a)/(rows.length*step),.5*u);
   if(!best||em>best.em*1.15)best={em,rows,step};
  }
  const em=best.em*zoom(d),{rows,step}=best,size=.044*u,broad=rows.length*step*em;
  fill(d,ground);c.fillStyle=css(ink);c.font=weight+' '+em+'px '+font;
  if(ja)rows.forEach((r,i)=>r.forEach((s,k)=>upright(c,s,w-pad-inset-em*(.5+i*step),pad+em*(.5+k*1.04),em)));
  else{
   // Read from the top down, the first line outermost.
   const x=left?pad+inset+broad:w-pad-inset;
   rows.forEach(([s],i)=>{const e=extent(s,font,weight);c.save();c.translate(x-em*(i*step+.74),pad);c.rotate(Math.PI/2);c.textAlign='left';c.textBaseline='alphabetic';c.fillText(s,e.l*em,0);c.restore()});
  }
  if(!d.sub)return;
  const room=w-broad-inset-pad*3;
  if(ja){
   const sub=jp(d.sub)?signsOf(d.sub):null;
   if(sub){const px=Math.min(size,long*.8/sub.length/1.06);c.fillStyle=css(own);c.font='600 '+px+'px '+font;sub.forEach((s,i)=>upright(c,s,pad+px/2,h-pad-px*1.06*(sub.length-i-.5),px));return}
   const e=extent(d.sub,font,'600'),px=Math.min(size,long*.8/e.w);c.save();c.translate(pad+px*.2,h-pad-e.w*px);c.rotate(Math.PI/2);c.fillStyle=css(own);c.font='600 '+px+'px '+font;c.textAlign='left';c.textBaseline='alphabetic';c.fillText(d.sub,e.l*px,0);c.restore();return;
  }
  d.fit(d.sub,left?w-pad-room:pad,h-pad-size*1.3,room,size*1.3,{align:left?'right':'left',valign:'bottom',color:css(own),maxEm:size,weight:'600',font:faceOf(d)});
 }

 // Japanese Minimalism. A page of one colour and a small title, off the middle.
 function still(d){
  const {ctx:c,w,h,u,a,b,seed}=d,{ground,ink}=scheme(d),font=faceOf(d),weight=stout(d),[at,to]=[[.09,.3],[.56,.3],[.09,.66],[.56,.62],[.34,.36]][seed%5],pad=.07*u,room=Math.min(w*.84,w-Math.max(pad,w*at)-pad);
  let em=u*(.056+.05*a)*zoom(d),rows=null;
  for(let n=1;n<=4;n++){rows=rowsOf(d,d.title,n);if(Math.max(...rows.map(s=>extent(s,font,weight).w))*em<=room)break}
  em=Math.min(em,room/Math.max(...rows.map(s=>extent(s,font,weight).w)));
  const small=Math.max(em*.46,.026*u),x=Math.max(pad,w*at),high=rows.length*em*1.34+(d.sub?small*1.5:0),y=clamp(h*to+(b-.5)*h*.2,pad,Math.max(pad,h-pad-high));
  fill(d,ground);c.fillStyle=css(ink);c.textAlign='left';c.textBaseline='alphabetic';c.font=weight+' '+em+'px '+font;
  rows.forEach((s,i)=>c.fillText(s,x+extent(s,font,weight).l*em,y+em*(.9+i*1.34)));
  if(d.sub)d.fit(d.sub,x,y+rows.length*em*1.34+small*.2,w-x-pad,small*1.4,{align:'left',valign:'top',color:css(ink),maxEm:small,weight:'500',font});
 }
 return {swiss:names,brutalism:trimmed,zuan:pillar,'japanese-minimalism':still};
})());
