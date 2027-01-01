// Front and back, contributors, found lettering and fixed-advance type.
// The studies use the visitor's words, not a facsimile of anyone's handwriting.
const {paintVerso,paintSignatures,paintVernacular,paintDuplex}=(()=>{
 const tau=Math.PI*2;
 function line(c,color,weight,x,y,xx,yy){
  c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);
  c.strokeStyle=color;c.lineWidth=weight;c.stroke();
 }
 function disc(c,color,x,y,r){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
 }
 function caption(d){
  if(d.sub)d.fit(d.sub,d.w*.055,d.h*.892,d.w*.89,d.h*.063,{tracking:.08,maxEm:d.u*.043});
 }
 function paintVerso(d){
  const {ctx:c,ink,bg,accent,accent2,title,sub,w,h,u,a,b,index}=d;
  const fold=.31+.38*b;
  const leaves=index===2?[0,fold*.58,fold,fold+(1-fold)*.42,1]:[0,fold,1];
  const horizontal=index===1;
  // Print the verso on one plane, then reverse its orientation at every fold.
  // Increased paper thickness attenuates only the reverse impression.
  const back=sub||title;
  const width=horizontal?h:w,height=horizontal?w:h;
  const rows=d.wrap(back,Math.min(3,Math.max(1,Math.round(d.chars(back).length*width/(height*leaves.length*1.9)))));
  c.save();
  if(horizontal){c.translate(0,h);c.rotate(-Math.PI/2)}
  for(let i=1;i<leaves.length;i++){
   const x=leaves[i-1]*width,span=(leaves[i]-leaves[i-1])*width;
   c.save();
   c.beginPath();c.rect(x,0,span,height);c.clip();
   c.globalAlpha*=.5*(1-a);
   const reverse=i%2===1;
   c.translate(x+span*.5,height*.5);
   if(reverse)c.scale(-1,1);
   c.rotate(horizontal?Math.PI/2:-Math.PI/2);
   const unit=span/rows.length;
   for(const [j,row] of rows.entries()){
    d.fit(row,-height*.48,-span*.5+unit*(j+.06),height*.96,unit*.88,{weight:'900',color:accent});
   }
   c.restore();
   const shade=c.createLinearGradient(x,0,x+span,0);
   shade.addColorStop(0,reverse?bg:ink);
   shade.addColorStop(.48,bg);
   shade.addColorStop(1,reverse?ink:bg);
   c.save();c.globalAlpha*=reverse?.105:.065;c.fillStyle=shade;c.fillRect(x,0,span,height);c.restore();
   if(i===leaves.length)continue;
   const axis=x+span;
   const edge=c.createLinearGradient(axis-u*.022,0,axis+u*.022,0);
   edge.addColorStop(0,bg);edge.addColorStop(.48,reverse?ink:bg);
   edge.addColorStop(.52,reverse?bg:ink);edge.addColorStop(1,bg);
   c.save();c.globalAlpha*=.16;c.fillStyle=edge;c.fillRect(axis-u*.022,0,u*.044,height);c.restore();
   for(const p of [0,1])line(c,accent2,u*.003,axis,height*p,axis,height*p+(p?-1:1)*u*.036);
  }
  c.restore();
  const cols=d.wrap(title,Math.min(4,Math.max(1,Math.ceil(d.chars(title).length*h/(w*8)))));
  const box=h*.63/cols.length,cy=horizontal?h*(1-fold):h*(index===2?.66:.5);
  const em=Math.min(...cols.map(row=>d.fit(row,0,0,w*.86,box*.91,{measure:true,tracking:.045,maxEm:u*.29}).em));
  const leading=Math.min(box,em*1.15),top=Math.max(.06*h,Math.min(h*.94-leading*cols.length,cy-leading*cols.length*.5));
  for(const [j,row] of cols.entries()){
   d.fit(row,w*.07,top+j*leading,w*.86,leading,{maxEm:em*(.65+.25*d.size),tracking:.045});
  }
 }

 // The contributor key is stable across title changes. If supplied, use the
 // subtitle as the byline, with a separate key for each half of a duet.
 function contributor(name,i,named){
  let code=17+(named?0:i*7);
  for(const ch of name)code=(code*31+ch.codePointAt(0))>>>0;
  const style=named?code%3:i;
  return {style,slant:(style%2?-1:1)*(.7+(code%7)*.08),lobes:2+code%5,phase:(code%13)*.3};
 }
 function mark(c,person,x,y,w,h,color){
  c.save();c.translate(x,y);c.transform(1,0,-.26*person.slant,1,0,0);
  c.beginPath();
  for(let i=0;i<=100;i++){
   const z=i/100;
   c.lineTo(w*(z-.5+.072*Math.sin(z*tau*person.lobes)),h*(.39*Math.sin(z*tau*person.lobes+person.phase)-.2*z));
  }
  c.lineCap='round';c.strokeStyle=color;c.lineWidth=h*.083;c.stroke();c.restore();
 }
 function paintSignatures(d){
  const {ctx:c,w,h,u,ink,accent,accent2,title,sub,a,b,index}=d;
  const names=sub.split(/\s*(?:&|×|・|,|、)\s*/u).filter(Boolean);
  const people=[0,1,2].map(i=>contributor(names[i]||sub,i,!!names[i]));
  // Keep an explicitly named contributor's treatment on reordered duets.
  // Give unnamed variations the remaining cuts of the same palette.
  const spare=[0,1,2].filter(style=>!people.slice(0,names.length).some(p=>p.style===style));
  for(let j=names.length;j<3;j++)people[j].style=spare.shift();
  const voices=people.map(p=>[ink,accent,accent2][p.style]);
  const weight=people.map(p=>[d.weight,'400','900'][p.style]);
  const bottom=sub?.85:.95;
  const chars=d.chars(title);
  const voicesPerPage=index+1;
  const lines=d.wrap(title,Math.min(5,Math.max(1,Math.round(Math.sqrt(chars.length*h/(w*voicesPerPage*2.3))))));
  const span=h*(bottom-.05)/voicesPerPage,step=span/lines.length;
  let offset=0;
  for(let j=0;j<voicesPerPage;j++){
   const center=h*.05+span*(j+.5);
   if(index===2){
    const stamp=Math.min(w*.112,span*.58);
    mark(c,people[j],w*.116,center,stamp,.46*stamp,voices[j]);
    if(j>0)line(c,ink,u*.0015,w*.05,center-span*.5,w*.95,center-span*.5);
   }
   if(index===1){
    const width=Math.min(u*.36,w*.39);
    mark(c,people[j],w*(j?.22:.78),center+span*.4,width,span*.14,voices[j]);
   }
   for(const [k,row] of lines.entries()){
    const y=center+(k+.5-lines.length*.5)*step*(index===1?.82:1)-(index===1?span*.07:0);
    drawLine(row,y,j);
   }
  }
  function drawLine(row,y,j){
   const items=d.chars(row);
   const stub=index===2?w*.17:0;
   const area=w*.9-stub;
   const pitch=area/(items.length+.75*b);
   const em=Math.min(pitch*.93,step*[.56,.65,.77][index])*(1-.34*b)*(.63+.27*d.size);
   const x=w*.05+stub+area*.5;
   for(const [k,ch] of items.entries()){
    if(!ch.trim())continue;
    const role=index===0?offset++%2:j;
    const person=people[role],color=voices[role];
    const axis=x+(k-(items.length-1)/2)*pitch;
    const shift=(index===0?.11*person.slant:index===1?.22*person.slant*(.5-(k+.5)/items.length):0);
    c.save();
    c.translate(axis,y+em*shift);c.transform(1,0,-a*.33*person.slant,1,0,0);
    d.fit(ch,-em*.5,-em*.5,em,em,{color,weight:weight[role]});
    c.restore();
    if(index===0)mark(c,person,axis,y+em*(shift+.72),em*.74,em*.22,color);
   }
  }
  caption(d);
 }

 // Signs are typeset specimens. No acquisition date, author or location
 // is invented: the caption comes exclusively from the subtitle field.
 function paintVernacular(d){
  const {ctx:c,w,h,u,ink,bg,accent,accent2,title,sub,a,b,index}=d;
  const chars=d.chars(title);
  const n=chars.length,top=h*.05,space=h*(sub?.80:.9);
  const target=index===1?Math.min(n,Math.max(2,Math.round(Math.sqrt(n*w/space)*.80))):
   Math.min(n,Math.max(1,Math.round(Math.sqrt(n*w/space)*(index===0?1.7:.94))));
  const rows=Math.ceil(n/target),cols=index===1?Math.ceil(n/rows):target;
  const step=w*.9/cols,rise=space/rows;
  const colors=[ink,accent,accent2,bg];
  function plate(ch,x,y,width,height,i){
   const kind=(i+Math.floor(i/5))%5;
   const ground=colors[kind%4],fg=ground===bg?ink:bg;
   const v=Math.min(width,height),round=v*[.07,.48,.03,0,.22][kind];
   c.save();c.translate(x,y);
   c.beginPath();c.roundRect(-width*.5,-height*.5,width,height,round);
   c.fillStyle=ground;c.fill();c.strokeStyle=ground===bg?ink:ground;c.lineWidth=v*.02;c.stroke();
   if(kind!==2){
    c.strokeStyle=fg;c.lineWidth=v*.014;
    c.beginPath();c.roundRect(-width*.5+v*.052,-height*.5+v*.052,width-v*.104,height-v*.104,round*.86);c.stroke();
   }
   if(kind===2||kind===3){
    for(const p of [-1,1])for(const q of [-1,1])disc(c,fg,p*(width*.5-v*.086),q*(height*.5-v*.086),v*.017);
   }
   const em=Math.min(v*.77,v*(.45+.22*d.size));
   c.transform(1,0,kind===1?-.10:0,1,0,0);
   const opts={color:fg,weight:kind===1?'400':kind===2?'900':d.weight};
   d.fit(ch,-em*.5,-em*.5,em,em,opts);
   c.restore();
  }
  if(index===0)for(let j=0;j<rows;j++){
   const rail=top+rise*j;
   line(c,ink,u*.005,w*.037,rail,w*.963,rail);
  }
  if(index===1)for(let j=0;j<cols;j++){
   const pole=w*.05+step*(j+(j%2?.97:.03));
   line(c,ink,u*.007,pole,top,pole,top+space);
  }
  for(const [i,ch] of chars.entries()){
   if(!ch.trim())continue;
   const col=index===1?Math.floor(i/rows):i%cols,row=index===1?i%rows:Math.floor(i/cols);
   const quantity=index===1?cols:Math.min(cols,n-row*cols);
   const x=w*.5+step*(col-(quantity-1)*.5),baseline=top+rise*row;
   const lift=a*.22*Math.sin(2.34*i+.55);
   const width=Math.min(step,rise*(index===1?1.97:1.02))*(.57+.36*b);
   const height=Math.min(rise*(index===0?.49:index===1?.67:.76),width*(index===0?1.61:1.22));
   const y=baseline+rise*(index===0?.54+lift:.5+lift*.45);
   if(index===0)for(const k of [-1,1]){
    const at=x+k*width*.22;
    line(c,ink,u*.0028,at,baseline,at,y-height*.41);
   }
   if(index===1){
    const pole=w*.05+step*(col+(col%2?.97:.03));
    for(const k of [-1,1])line(c,ink,u*.005,pole,y+k*height*.27,x,y+k*height*.27);
   }
   plate(ch,x,y,width,height,i);
  }
  caption(d);
 }

 const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'word'}):null;
 function paintDuplex(d){
  const {ctx:c,w,h,u,ink,title,sub,a,b,t,index}=d;
  // Measure advances with a single cut before painting. Neither the phase
  // nor the pressure can affect the baseline, the breaks or punctuation.
  c.save();
  c.font=d.weight+' 128px '+d.font;
  c.textAlign='left';c.textBaseline='alphabetic';c.lineJoin='round';
  const cols=Math.max(5,Math.round([9,15,6][index]*Math.sqrt(w/h)));
  const words=d.wrap(title,Math.min(5,Math.ceil(d.chars(title).length/cols)));
  const lines=words.map(word=>{
   let x=0;
   const cells=[];
   const groups=index===2&&segmenter?[...segmenter.segment(word)].map(p=>p.segment):d.chars(word);
   for(const group of groups){
    const start=x,first=cells.length;
    for(const ch of d.chars(group)){
     cells.push({ch,x});
     x+=c.measureText(ch).width/128+.062;
    }
    for(let i=first;i<cells.length;i++)cells[i].center=(start+x)*.5;
   }
   return {cells,width:x};
  });
  const widest=Math.max(...lines.map(l=>l.width));
  const count=Math.max(1,Math.min(32,Math.ceil(cols/(widest*1.35))));
  const live=h*(sub?.81:.905),measure=w*.89,run=(widest+.38)*count-.38;
  const em=Math.min(measure/run,live/(1.11*lines.length))*(.65+.24*d.size);
  const repeats=Math.min(20,Math.max(1,Math.floor(live/(em*1.09*lines.length))));
  const rows=repeats*lines.length,leading=live/rows;
  const wave=.075+.31*b;
  c.fillStyle=ink;c.strokeStyle=ink;
  for(let j=0;j<rows;j++){
   const y=j*leading+h*.045+leading*.5;
   const row=lines[j%lines.length];
   const pad=(w-((row.width+.38)*count-.38)*em)*.5;
   for(let column=0;column<count;column++)for(const cell of row.cells){
    if(!cell.ch.trim())continue;
    const start=pad+em*column*(row.width+.38),x=start+cell.x*em;
    const px=(start+cell.center*em)/w,py=(j+.5)/rows;
    let dist;
    if(!index)dist=px-py*.53-.32*t;
    else if(index===1)dist=1.48*Math.hypot((px-.5)*w/u,(py-.5)*live/u)-.38*t;
    else dist=((j+(j%2?1-px:px))-(t*1.2+.5))/rows;
    const z=Math.abs(dist-Math.round(dist))/(index===2?(wave+.12)/Math.min(4,rows):wave);
    const pressure=Math.exp(-2*z*z);
    c.save();
    c.translate(x,y+em*.365);c.scale(em/128,em/128);
    c.globalAlpha*=.92-.78*a*(1-pressure);
    c.lineWidth=.3+8.5*a*pressure;
    c.strokeText(cell.ch,0,0);c.fillText(cell.ch,0,0);c.restore();
   }
  }
  c.restore();
  caption(d);
 }
 return {paintVerso,paintSignatures,paintVernacular,paintDuplex};
})();
