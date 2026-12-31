// The four studies work on the entered strings. All rearrangements are
// temporary display choices, so a poster can always be reproduced from a URL.
const {bindingItems,paintBinding,paintEmboss,paintLigature,paintRephrase}=(()=>{
 const mono='Menlo, Consolas, "DejaVu Sans Mono", monospace';
 const no=i=>String(i+1).padStart(2,'0');
 function rect(c,color,x,y,w,h,opacity=1){
  const alpha=c.globalAlpha;c.globalAlpha*=opacity;
  c.fillStyle=color;c.fillRect(x,y,w,h);c.globalAlpha=alpha;
 }
 function disc(c,color,x,y,r){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
 }
 function fold(c,color,x,y,w,h){
  const g=c.createLinearGradient(x,0,x+w,0);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');
  rect(c,g,x,y,w,h,.24);
 }
 function bindingItems(title,chars){
  const terms=title.split(/\s*[・\n]+\s*/).filter(Boolean);
  return terms.length>1?terms:chars(title).filter(ch=>ch.trim());
 }
 function paintBinding(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b,index}=d;
  const items=bindingItems(title,d.chars);
  const n=items.length,at=Math.min(n-1,Math.floor(a*n));
  const size=.65+.34*d.size;
  if(index===2){
   // The head binding stays in place as a leaf opens beneath its entry.
   const top=h*(.13+.22*b),step=w/n,slip=.52*step;
   const wide=w-(n-1)*slip;
   rect(c,ink,0,0,w,top);
   let x=0;
   for(const [i,s] of items.entries()){
    const active=i===at,span=active?wide:slip;
    if(active)rect(c,accent,i*step,0,step,top);
    d.fit(s,i*step+step*.08,top*.23,step*.84,top*.53,{color:bg,maxEm:u*.092});
    const y=top+h*.073;
    c.fillStyle=active?accent:i%2?accent2:ink;
    c.beginPath();c.moveTo(step*i,top);c.lineTo(step*(i+1),top);
    c.lineTo(x+span,y);c.lineTo(x,y);c.closePath();c.fill();
    if(!active)rect(c,i%2?accent2:ink,x,y,span,h-y,.095);
    fold(c,ink,x,y,Math.min(span*.38,u*.09),h-y);
    d.fit(no(i),x+span*.09,y+.026*h,span*.82,h*.035,{font:mono,color:active?accent:ink});
    if(active){
     d.fit(s,x+span*.09,y+.10*h,span*.82,h-y-.21*h,{maxEm:u*.47*size});
     if(sub)d.fit(sub,x+span*.09,h*.906,span*.82,h*.05,{maxEm:u*.04,weight:'400'});
    }
    x+=span;
   }
   rect(c,bg,w*.01+w*.98*a-u*.004,0,u*.008,top*.18);
   return;
  }
  const spine=w*(.12+.17*b),right=index===0?w*.03:(w-spine)*.5;
  const step=h*.86/n,top=h*.07,width=w-spine-right;
  if(index===0){
   for(let j=0;j<4;j++)rect(c,ink,w-(j+1)*u*.005,0,u*.002,h,.34);
   const tx=right+spine+width*.08;
   if(sub)d.fit(sub,tx,h*.06,width*.54,h*.06,{align:'left',maxEm:u*.041,tracking:.1,weight:'400'});
   d.fit(no(at),tx+width*.56,h*.058,width*.26,h*.07,{align:'right',font:mono,color:accent});
   rect(c,ink,tx,h*.16,width*.82,u*.002);
   d.fit(items[at],tx,h*.22,width*.82,h*.59,{maxEm:u*.61*size});
   rect(c,ink,tx,h*.88,width*.82,u*.002);
   for(let j=0;j<n;j++){
    rect(c,j===at?accent:ink,tx+j*width*.82/n,h*.88,width*.82/n*.38,j===at?h*.047:h*.014);
   }
   rect(c,accent,w-width*.055,top+step*at,width*.055,step);
  }else{
   for(const side of [0,1]){
    const x=side?right+spine:0,i=side?at:(at+n-1)%n;
    if(side)rect(c,accent,x,0,width,h);
    const col=side?bg:ink,align=side?'right':'left';
    d.fit(no(i),x+width*.1,h*.064,width*.8,h*.052,{color:col,font:mono,align});
    d.fit(items[i],x+width*.09,h*.19,width*.82,h*.58,{color:col,maxEm:u*.58*size});
    d.fit(sub||title,x+width*.1,h*.874,width*.8,h*.058,{color:col,maxEm:u*.04,align,weight:'400'});
    fold(c,ink,x+(side?0:width),0,width*(side?.22:-.22),h);
   }
  }
  rect(c,ink,right,0,spine,h);
  for(const [i,item] of items.entries()){
   const y=top+step*i,active=i===at;
   if(active)rect(c,index===1?bg:accent,right,y,spine,step);
   const color=active&&index===1?ink:bg;
   const joint=index===1?.05:.31;
   if(index===0)d.fit(no(i),right+spine*.056,y+step*.26,spine*.182,step*.48,{font:mono,color,maxEm:u*.03});
   d.fit(item,right+spine*joint,y+step*.19,spine*(.94-joint),step*.62,{color,maxEm:u*.091});
   if(i&&i!==at&&i!==at+1)rect(c,bg,right+spine*.09,y,spine*.82,u*.0016,.42);
  }
  fold(c,ink,right+spine,0,u*.057,h);
  rect(c,accent2,right-u*.008,top,u*.008,h*.86);
  rect(c,accent,right-u*.008,top,u*.008,h*.86*a);
  disc(c,bg,right-u*.004,top+h*.86*a,u*.0085);
 }

 // Japan Braille Library, 点字一覧表 (reading side, p. 1)
 // https://www.nittento.or.jp/images/pdf/information/braille_lists.pdf
 // Bit 0..2 = top to bottom in left column, 3..5 in right column.
 // These are isolated character specimens, not sentence transcription.
 const cells=new Map();
 for(const [row,mask] of [['あいうえお',0],['かきくけこ',32],['さしすせそ',48],
  ['たちつてと',20],['なにぬねの',4],['はひふへほ',36],['まみむめも',52],['らりるれろ',16]]){
  [...row].forEach((ch,i)=>cells.set(ch,[mask|[1,3,9,11,10][i]]));
 }
 [...'やゆよわをんっー'].forEach((ch,i)=>cells.set(ch,[[12,44,28,4,20,52,2,18][i]]));
 const abc=[1,3,9,25,17,11,27,19,10,26,5,7,13,29,21,15,31,23,14,30,37,39,58,45,61,53];
 abc.forEach((mask,i)=>{
  cells.set(String.fromCharCode(97+i),[mask]);
  cells.set(String.fromCharCode(65+i),[32,mask]);
  if(i<10)cells.set(String((i+1)%10),[60,mask]);
 });
 function specimen(ch){
  if(!ch.trim())return [0];
  const letters=[...ch.normalize('NFKC').normalize('NFD')];
  const first=letters[0];
  const key=/^[ァ-ヶ]$/u.test(first)?String.fromCodePoint(first.codePointAt(0)-96):first;
  const base=cells.get(key);
  if(letters.length===1)return base;
  if(letters.length===2&&base&&/^[か-とは-ほう]$/u.test(key)){
   if(letters[1]==='\u3099')return [16,...base];
   if(letters[1]==='\u309a')return [32,...base];
  }
  return undefined;
 }
 function paintEmboss(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b,index}=d;
  const original=d.chars(title);
  const reading=original.some(ch=>!specimen(ch))&&/^[ぁ-んァ-ンー\s]+$/u.test(sub);
  const chars=reading?d.chars(sub):original,caption=reading?title:sub;
  const symbols=chars.map(specimen);
  const hasBlank=symbols.includes(undefined);
  const n=chars.length,vertical=index===1,top=h*.052,area=h*(caption||hasBlank ? .802 : .895);
  const rows=vertical?Math.min(n,Math.max(1,Math.round(Math.sqrt(n*h/w*1.8)))):
   Math.min(n,Math.max(1,Math.round(Math.sqrt(n*h/w*.55))));
  const cols=Math.ceil(n/rows),width=w*.9/cols,height=area/rows;
  const unit=Math.min(width,height),em=unit*Math.min(1.12,.65+.31*d.size);
  if(vertical)rect(c,ink,0,0,w,h);
  if(index===0){
   // A transparent plate moves above fixed sorts. The marks keep the
   // relative positions of their six dots at every radius and displacement.
   for(let j=0;j<rows;j++){
    const y=top+height*(j+.12+.20*a);
    rect(c,accent,w*.032,y,w*.936,height*.6,.095);
    rect(c,accent,w*.032,y,w*.936,u*.0025);
    rect(c,ink,w*.032,y+.6*height,w*.936,u*.003,.58);
    for(const x of [w*.032,w*.968])disc(c,accent,x,y+height*.3,u*.009);
   }
  }
  for(const [i,ch] of chars.entries()){
   const row=vertical?i%rows:Math.floor(i/cols);
   const col=vertical?cols-1-Math.floor(i/rows):i%cols;
   const count=vertical?cols:Math.min(cols,n-row*cols);
   const x=w*.5+(col-count/2+.5)*width,y=top+(row+.5)*height;
   const reverse=vertical||(index===2&&(row+col)%2===0);
   const fore=reverse?bg:ink,ground=reverse?ink:bg;
   if(index===2)rect(c,ground,x-width*.5,y-height*.5,width,height);
   if(vertical){
    rect(c,bg,x-.5*width,y+.499*height,width,u*.0018,.24);
    if(col)rect(c,bg,x-.5*width,y-.5*height,u*.0015,height,.38);
   }
   const cx=vertical?x+width*.19:x,cy=index===2?y-height*.29:y;
   const size=vertical?em*.44:index===2?em*.26:em*.8;
   d.fit(ch,cx-size/2,cy-size/2,size,size,{color:fore});
   const masks=symbols[i];
   const gap=(vertical?.134:index===2?.148:.183)*unit;
   const px=vertical?x-width*(.105+.10*a):x;
   const py=vertical?y:index===2?y+height*(.05+.20*a):y+height*(-.08+.2*a);
   const r=gap*(.155+.30*b);
   if(!masks){
    d.fit('×',px-r*1.6,py-r*1.6,r*3.2,r*3.2,{color:reverse?bg:accent2,font:'sans-serif'});
    continue;
   }
   for(const [k,mask] of masks.entries()){
    if(!mask)continue;
    for(let p=0;p<6;p++){
     const dx=px+gap*((k-(masks.length-1)/2)*2.35+Math.floor(p/3)-.5);
     const dy=py+gap*(p%3-1);
     if(!(mask&(1<<p))){
      c.save();c.globalAlpha*=.42;disc(c,fore,dx,dy,gap*.045);c.restore();continue;
     }
     const g=c.createRadialGradient(dx-r*.35,dy-r*.47,0,dx,dy,r);
     g.addColorStop(0,ground);g.addColorStop(.42,reverse?bg:accent);g.addColorStop(1,reverse?accent:ink);
     c.save();c.globalAlpha*=.33;disc(c,fore,dx+r*.14,dy+r*.22,r);c.restore();
     disc(c,g,dx,dy,r);
     disc(c,ground,dx-r*.37,dy-r*.42,r*.115);
    }
   }
  }
  if(caption)d.fit(caption,w*.055,h*.88,w*.89,h*(hasBlank?.046:.069),{maxEm:u*.064,tracking:.13,color:vertical?bg:ink});
  if(hasBlank)d.fit('× 未対応'+(reading?'':'　副題にかなで読みを入力'),w*.055,h*(caption?.94:.89),w*.89,h*.04,{color:vertical?bg:accent2,maxEm:u*.033});
 }

 // Split at grapheme boundaries; the suffix cannot reuse any shared prefix.
 // If no second spelling was supplied, compare two weights of the same type.
 function branch(d){
  const x=d.chars(d.title),y=d.chars(d.sub||d.title);
  let head=0,tail=0;
  const n=Math.min(x.length,y.length);
  while(head<n&&x[head]===y[head])head++;
  if(head===x.length&&head===y.length)return {pre:'',post:'',first:d.title,second:d.title,same:true};
  while(tail<n-head&&x[x.length-tail-1]===y[y.length-tail-1])tail++;
  return {pre:x.slice(0,head).join(''),post:x.slice(x.length-tail).join(''),
   first:x.slice(head,x.length-tail).join('')||'∅',second:y.slice(head,y.length-tail).join('')||'∅'};
 }
 function paintLigature(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b,index}=d;
  const {pre,post,first,second,same}=branch(d);
  const words=[first,second],colors=[accent,accent2],weights=[d.weight,same?(Number(d.weight)>500?'400':'900'):d.weight];
  const width=s=>s?d.fit(s,0,0,1e6,1e6,{measure:true,maxEm:1}).w:0;
  const left=width(pre),right=width(post),middle=Math.max(width(first),width(second));
  const advance=w*.89/(left+right+middle+.82);
  const start=w*.055+advance*left,end=w*.945-advance*right;
  const dx=(b-.5)*advance*.58,em=Math.min(advance,h*.25)*(.72+d.size*.27);
  const length=end-start-advance*.30;
  function stem(y){
   if(pre)d.fit(pre,w*.045,y-em*.5,left*advance,em,{align:'right',maxEm:em});
   if(post)d.fit(post,end+w*.01,y-em*.5,right*advance,em,{align:'left',maxEm:em});
  }
  function word(k,y,tall,center,extent,color=colors[k]){
   d.fit(words[k],center-extent/2,y-tall/2,extent,tall,{color,weight:weights[k]});
  }
  if(index===0){
   stem(h*.5);
   for(const k of [0,1]){
    const sign=k?1:-1;
    const y=h*(.5+sign*(.092+.187*a));
    const center=(start+end)*.5+sign*dx;
    const high=Math.min(h*(.145+.138*a),em*1.4);
    word(k,y,high,center,length*.9);
    // The two paths depart from and return to the same points.
    const line=y+sign*high*.69;
    c.beginPath();c.moveTo(start,h*.5);
    c.bezierCurveTo(start,h*.5+(line-h*.5)*.7,center-length*.45,line,center-length*.26,line);
    c.lineTo(center+length*.26,line);
    c.bezierCurveTo(center+length*.45,line,end,h*.5+(line-h*.5)*.7,end,h*.5);
    c.strokeStyle=colors[k];c.lineWidth=u*.005;c.stroke();
   }
   for(const x of [start,end])disc(c,ink,x,h*.5,u*.011);
  }else if(index===1){
   // Interleaved strips leave both forms visible within the same footprint.
   for(const k of [0,1]){
    const band=k?h*.812:0;
    rect(c,colors[k],0,band,w,h*.188);
    d.fit(k?sub||title:title,w*.055,band+h*.04,w*.89,h*.11,{color:bg,align:k?'right':'left',weight:weights[k]});
    const count=13,pitch=w/count;
    c.save();c.beginPath();
    for(let i=0;i<count;i++)c.rect(i*pitch+pitch*.5*k,h*.19,pitch*.5,h*.62);
    c.clip();
    word(k,h*(.5+(k?1:-1)*a*.084),h*.42,w*(.5+(k?1:-1)*(b-.5)*.12),w*.78);
    c.restore();
   }
  }else{
   const gap=(.205+.146*a)*h,cy=h*.5;
   for(const k of [0,1]){
    const sign=k?1:-1,y=cy+sign*gap;
    const cx=(start+end)/2;
    stem(y);
    word(k,y,Math.min(gap*.67,em*1.3),cx,length);
    const lineY=cy+sign*gap*.51;
    rect(c,colors[k],start,lineY,end-start,u*.0035);
    disc(c,colors[k],cx+sign*dx,lineY,u*.009);
   }
   stem(cy);
   for(const k of [0,1]){
    const sign=k?1:-1;
    c.save();c.globalAlpha*=.83;
    word(k,cy+sign*gap*a*.094,Math.min(gap*.69,em*1.3),(start+end)/2+sign*dx,length);
    c.restore();
   }
  }
 }

 function wording(d){
  // Only literal matches, never a regular expression or a replacement pattern.
  const parts=d.sub.split(/(?:→|->)/u);
  const from=parts.length>1?parts[0].trim():d.sub?d.title:d.chars(d.title)[0];
  const to=parts.length>1?parts.slice(1).join('→').trim():d.sub||'＊';
  const match=!!from&&d.title.includes(from);
  return {from,to,after:match?d.title.split(from).join(to):d.title,match};
 }
 function paintRephrase(d){
  const {ctx:c,w,h,u,title,bg,ink,accent,accent2,a,b,index}=d;
  const {from,to,after,match}=wording(d);
  const size=Math.min(1.05,(.45+.55*b)*(.74+.25*d.size));
  function header(y){
   d.fit(title,w*.057,y,w*.886,h*.108,{align:'left',maxEm:u*.095});
   rect(c,ink,w*.057,y+h*.145,w*.886,u*.002);
  }
  function key(y){
   const ratio=(.5+b*.49);
   d.fit(from||'∅',w*.055,y,w*.34,h*.077,{align:'right',maxEm:u*.072*ratio});
   d.fit(match?'→':'≠',w*.419,y,w*.162,h*.077,{color:accent,weight:'400',maxEm:u*.079});
   d.fit(to||'∅',w*.605,y,w*.34,h*.077,{align:'left',color:accent2,maxEm:u*.072*ratio});
  }
  function reveal(y,area,level){
   const split=w*(.035+.93*level);
   rect(c,accent,0,y,split,area);
   for(const pass of [0,1]){
    c.save();c.beginPath();
    c.rect(pass?0:split,y,pass?split:w-split,area);c.clip();
    const span=area*.75*size;
    d.fit(pass?after||'∅':title,w*(.5-.434*size),y+(area-span)/2,w*.868*size,span,{color:pass?bg:ink});
    c.restore();
   }
  }
  if(index===0){
   header(h*.055);
   reveal(h*.252,h*.505,a);
   const tick=w*(.035+.93*a);
   rect(c,accent2,tick-u*.005,h*.222,u*.01,h*.567);
   key(h*.839);
  }else if(index===1){
   // Expand past the corners at the endpoint, including panoramic exports.
   const r=(w+h)*a*.48+Math.pow(a,15)*Math.hypot(w,h);
   const cx=w*.5,cy=h*.38;
   c.save();c.beginPath();c.rect(0,0,w,h*.765);c.clip();
   const span=w*.84*size;
   d.fit(title,cx-span*.5,cy-h*.17*size,span,h*.34*size);
   c.beginPath();
   for(let i=0;i<24;i++){
    const angle=(i+.5)*Math.PI/12;
    const radius=i%3===1?r*.36:r;
    c.lineTo(cx+radius*Math.cos(angle),cy+radius*Math.sin(angle));
   }
   c.closePath();c.fillStyle=accent;c.fill();c.clip();
   d.fit(after||'∅',cx-span*.5,cy-h*.17*size,span,h*.34*size,{color:bg});
   c.restore();
   rect(c,ink,0,h*.765,w,h*.235);
   d.fit(title,w*.055,h*.824,w*.89,h*.115,{color:bg,tracking:.05});
  }else{
   header(h*.036);
   for(let i=0;i<4;i++){
    const y=h*(.204+.152*i);
    reveal(y,h*.149,a+(i-1.5)*.64*a*(1-a));
    rect(c,ink,0,y,w,u*.0018);
   }
   rect(c,ink,0,h*.812,w,u*.002);
   key(h*.869);
  }
 }
 return {bindingItems,paintBinding,paintEmboss,paintLigature,paintRephrase};
})();
