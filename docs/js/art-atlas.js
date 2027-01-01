// These four studies derive their marks from the title. The sampling canvas
// is for choosing positions only. All letterforms print at the destination DPI.
const atlasStudies=(()=>{
 const tau=2*Math.PI;
 const scale=d=>Math.min(1.35,.62+.38*d.size);
 function sample(d,letter,n){
  const cv=document.createElement('canvas');cv.width=cv.height=n;
  const c=cv.getContext('2d',{willReadFrequently:true});
  d.fit(letter,0,0,n,n,{ctx:c,color:'#000'});
  const data=c.getImageData(0,0,n,n).data;
  return (x,y)=>x>=0&&x<1&&y>=0&&y<1?data[4*(Math.floor(x*n)+n*Math.floor(y*n))+3]/255:0;
 }

 function map(d){
  const {ctx:c,w,h,u,title,sub,index,a,b,ink,bg,accent,accent2,fit}=d;
  const em=u*.036*scale(d), highway=em*(2+a*4),gap=em*(1+4*b);
  const chars=d.chars(title+' '),diag=Math.hypot(w,h);
  // Repeated street names form blocks. A few transverse streets interrupt
  // the runs and meet the cleared river bank at the edge of each district.
  function district(polygon,cx,cy,angle,color){
   c.save();c.beginPath();for(const p of polygon)c.lineTo(...p);c.closePath();c.clip();
   c.translate(cx,cy);c.rotate(angle);
   c.textAlign='left';c.textBaseline='middle';
   c.font=d.weight+' '+em+'px '+d.font;
   const phrase=title+'  ',width=c.measureText(phrase).width;
   const text=phrase.repeat(Math.ceil(diag*2/Math.max(1,width))+2);
   for(let j=-Math.ceil(diag/em/1.26);j<diag/em/1.26;j++){
    const y=j*em*1.26;
    if(j%8===0)continue;
    c.fillStyle=j%5===1?accent2:color;
    c.fillText(text,-diag-width*((j*13%11+11)%11/11),y);
   }
   c.rotate(Math.PI/2);
   for(let j=-2;j<=2;j++){
    const y=j*em*11.5;
    c.fillStyle=bg;c.fillRect(-diag,y-em*.86,diag*2,em*1.72);
    c.fillStyle=accent2;c.fillText(text,-diag,y);
   }
   c.restore();
  }
  function avenue(x,y,angle,len){
   c.save();c.translate(x,y);c.rotate(angle);
   c.fillStyle=bg;c.fillRect(-diag,-highway*.68,diag*2,highway*1.36);
   const box=fit(title,-len/2,-highway/2,len,highway,{color:accent,tracking:.02});
   for(const sign of [-1,1]){
    const start=sign*(box.w*.5+em*.68);
    fit((title+'  ').repeat(3),start-(sign<0?diag:0),-em*.6,diag,em*1.2,{color:ink,align:sign<0?'right':'left'});
   }
   c.restore();
  }
  if(index===0){
   const bank=(side)=>Array.from({length:61},(_,i)=>{
    const p=i/60;
    return [w*(.5+.115*Math.sin(tau*(p-.14))-.16*(p-.5)+.034*Math.sin(2*tau*p))+side*gap/2,h*p];
   });
   district([[0,0],...bank(-1),[0,h]],w*.23,h*.5,-.31,ink);
   district([[w,0],...bank(1),[w,h]],w*.78,h*.52,.46,ink);
   avenue(w*.5,h*.48,-Math.atan(h*.50/w),Math.hypot(.91*w,.455*h));
  }else if(index===1){
   c.save();c.translate(w/2,h/2);c.scale(w/u,h/u);
   c.font=d.weight+' '+em+'px '+d.font;c.textAlign='center';c.textBaseline='middle';
   const radius=.19*u+gap*.29+highway*.16;
   const step=em*1.24,unit=Math.max(em*.58,c.measureText(title).width/(chars.length-1));
   for(let r=radius+em*.6,row=0;r<.72*u;r+=step,row++){
    const count=Math.floor(tau*r/(unit*1.06));
    c.fillStyle=row%4===0?accent2:ink;
    for(let j=0;j<count;j++){
     const angle=j/count*tau+.24;
     if(Math.abs(Math.sin(3*(angle-.24)))<.61*gap/r)continue;
     c.save();c.rotate(angle);c.fillText(chars[(j+row)%chars.length],0,-r);c.restore();
    }
   }
   c.restore();
   const span=1.68*radius*w/u;
   const lines=d.wrap(title,2),lh=Math.min(highway,1.14*radius*h/u/lines.length);
   lines.forEach((t,i)=>fit(t,(w-span)/2,h*.5+lh*(i-lines.length/2),span,lh*.88,{color:accent}));
  }else{
   const y=h*.39;
   district([[0,0],[w,0],[w,y*.29-gap],[w*.52,y-gap],[0,y*1.6-gap]],w*.36,h*.22,.25,ink);
   district([[0,y*1.6],[w*.52,y],[w*.2,h],[0,h]],w*.22,h*.72,-.60,accent2);
   district([[w*.2+gap,h],[w*.52+gap*.68,y],[w,y*.29],[w,h]],w*.75,h*.65,.82,ink);
   avenue(w*.5,h*.62,Math.atan(h*.44/w),Math.hypot(.9*w,.396*h));
  }
  if(sub){
   const len=Math.min(.48*w,u*.66);
   c.fillStyle=bg;c.fillRect(0,h-u*.114,len+u*.065,u*.114);
   fit(sub,u*.032,h-u*.081,len,u*.048,{align:'left'});
  }
 }

 function typewriter(d){
  const {ctx:c,w,h,u,title,sub,ink,accent,accent2,index,fit,a,b}=d;
  const s=scale(d),letters=d.chars(title).filter(ch=>ch.trim());
  const overlap=1+Math.round(a*3),feed=.25+.75*b;
  const line=u*.033*s,advance=line*(.86+.20*feed),cell=line*(/[\u3040-\u9fff]/u.test(title)?1:.68);
  const width=w-.14*u,height=h*.70,nx=Math.max(1,Math.floor(width/cell)),ny=Math.max(1,Math.floor(height/advance));
  const left=(w-cell*(nx-1))/2,top=h*.41-(ny-1)*advance*.5;
  const extent=Math.min(height,width);
  const glyph=index===0?sample(d,d.lead||letters[0],Math.max(24,Math.round(extent/line))):null;
  c.save();
  c.font=d.weight+' '+line*.92+'px '+d.font;c.textAlign='center';c.textBaseline='middle';
  // The carriage never shifts in x between impressions. Each impression
  // advances the platen by a fraction of a line.
  for(let j=0;j<ny;j++){
   const p=(j+.5)/ny,cy=top+j*advance;
   const peak=.5-.22*Math.sin(tau*p)-.12*Math.sin(2*tau*p);
   for(let i=0;i<nx;i++){
    const q=(i+.5)/nx,cx=left+i*cell;
    let dark=0,color=ink,order=i;
    if(index===0){
     dark=glyph(.5+(cx-w*.5)/extent,.5+(cy-h*.41)/extent);
     if(dark<.12&&j%4===0)continue;
    }else if(index===1){
     const dist=q-peak;
     if(Math.abs(dist)>.19)continue;
     dark=1-Math.abs(dist)/.19;color=dist<-.024?ink:accent;
     order=i-Math.floor(peak*nx);
    }else{
     const f=q+p-1;
     if(Math.abs(f)>.55||Math.abs(f)<.013)continue;
     color=f<0?accent2:accent;dark=1-Math.abs(f)*1.78;
     if(f>0)order=nx-1-i;
    }
    c.fillStyle=color;
    const n=Math.max(1,Math.round(overlap*dark));
    for(let k=0;k<n;k++){
     c.globalAlpha=Math.min(1,.11+.84*dark);
     c.fillText(letters[(order+j+k+nx*letters.length)%letters.length],cx,cy+line*feed*(k-(n-1)*.5));
    }
   }
  }
  c.restore();
  fit(title,left-cell*.5,h*.826,width*(sub?.59:1),h*.104,{align:'left',tracking:.04,color:index===0?accent:ink});
  if(sub)fit(sub,w*.5+width*.15,h*.84,width*.35,h*.073,{align:'right',tracking:.03});
 }

 function isotype(d){
  const {ctx:c,w,h,u,ink,accent,accent2,fit,title,sub,index,a,b}=d;
  const tokens=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('ja',{granularity:'word'}).segment(title)].map(t=>t.segment):title.split(/\s+/);
  const words=tokens.filter(t=>t.trim()).map((text,i)=>({text,count:d.chars(text).length,color:[accent,ink,accent2][i%3]}));
  const perLine=3+Math.round(a*9),longest=Math.max(...words.map(t=>t.count));
  const pad=.065*u,usable=w-2*pad,height=h*.60,s=scale(d);
  const gap=.1+b*.9;
  // Reflow whole units, then adjust the pitch to the longest printed line.
  const grid=limit=>limit*(1-.14*a);
  const mark=step=>step*(.65*s+.34)/(1+gap);
  // One folded leaf for each non-space grapheme. Each copy is identical,
  // regardless of the word it belongs to. The footer shows a reduced key.
  function leaf(x,y,color,size){
   c.save();c.translate(x,y);c.scale(size,size);
   c.fillStyle=color;c.beginPath();c.moveTo(-.39,-.5);c.lineTo(.09,-.5);
   c.lineTo(.09,-.17);c.lineTo(.39,-.17);c.lineTo(.39,.5);c.lineTo(-.39,.5);c.fill();
   c.beginPath();c.moveTo(.16,-.5);c.lineTo(.39,-.24);c.lineTo(.16,-.24);c.fill();
   c.restore();
  }
  const top=h*.23;
  fit(title,pad,h*.048,usable,.117*h,{align:'left',maxEm:.17*u*s});
  c.fillStyle=ink;c.fillRect(pad,h*.198,usable,u*.004);

  if(index===0){
   const rows=words.map(t=>Math.ceil(t.count/perLine));
   const rowH=height/rows.reduce((x,y)=>x+y,0);
   const step=grid(Math.min(rowH,usable*.63/Math.min(longest,perLine)));
   const icon=mark(step);
   let y=top;
   words.forEach(({count,text,color},i)=>{
    const cy=y+rowH*rows[i]*.5;
    fit(text,pad,cy-rowH*.28,usable*.28,rowH*.56,{align:'left',maxEm:u*.1*s});
    for(let j=0;j<count;j++)leaf(pad+usable*.34+step*(j%perLine+.5),cy+(Math.floor(j/perLine)-(rows[i]-1)*.5)*step,color,icon);
    y+=rowH*rows[i];
   });
  }else if(index===1){
   const sum=words.reduce((n,t)=>n+Math.ceil(t.count/perLine),0);
   const step=grid(Math.min(height*.78/Math.min(longest,perLine),usable/sum));
   const icon=mark(step);
   const slot=usable/sum;
   let x=pad;
   words.forEach(({count,text,color})=>{
    const n=Math.ceil(count/perLine),cx=x+n*slot*.5;
    for(let j=0;j<count;j++)leaf(cx+(Math.floor(j/perLine)-(n-1)*.5)*step,top+height*.78-(j%perLine+.5)*step,color,icon);
    fit(text,x+slot*.10,top+height*.82,slot*(n-.20),height*.15,{maxEm:u*.09*s});
    x+=slot*n;
   });
  }else{
   const count=words.reduce((n,t)=>n+t.count,0),rows=Math.ceil(count/perLine);
   const step=grid(Math.min(usable/Math.min(count,perLine),height/rows)),x0=(w-Math.min(count,perLine)*step)/2;
   const icon=mark(step);
   let pos=0;
   for(const word of words)for(let k=0;k<word.count;k++,pos++)
    leaf(x0+(pos%perLine+.5)*step,top+height*.5+(Math.floor(pos/perLine)-(rows-1)*.5)*step,word.color,icon);
  }
  c.fillStyle=ink;c.fillRect(pad,h*.855,usable,u*.0025);
  const key=.052*u;
  leaf(pad+key*.39,h*.923,ink,key);
  fit(/[\u3040-\u9fff]/u.test(title)?'= 1 文字':'= 1 CHARACTER',pad+key+u*.018,h*.90,usable*.39-key-u*.018,.046*h,{align:'left',maxEm:.046*u});
  if(sub)fit(sub,pad+usable*.43,h*.89,usable*.57,.066*h,{align:'right',maxEm:.069*u});
 }

 // Locate edges of the original letter, then pick well separated specimens.
 // The same normalized point indexes both the number and the enlarged crop.
 function landmarks(d,letter,count){
  const at=sample(d,letter,96),edges=[];
  for(let i=1;i<48;i++)for(let j=1;j<48;j++){
   const x=i/48,y=j/48;
   if(at(x,y)>.5&&[at(x-1/48,y),at(x+1/48,y),at(x,y-1/48),at(x,y+1/48)].some(a=>a<.4))edges.push({x,y});
  }
  if(!edges.length)edges.push({x:.5,y:.5});
  const pts=[];
  for(let i=0;i<count;i++){
   let best=-Infinity,point;
   for(const p of edges){
    const score=pts.length?Math.min(...pts.map(t=>(p.x-t.x)**2+(p.y-t.y)**2)):1-p.y-Math.abs(p.x-.4);
    if(score>best){best=score;point=p}
   }
   pts.push(point);
  }
  return pts;
 }
 function plate(d){
  const {ctx:c,w,h,u,title,sub,index,fit,ink,bg,accent,accent2,a,b}=d;
  const count=2+Math.round(a*4),zoom=1.5+2.5*b,s=scale(d);
  const letter=d.lead||d.chars(title)[0],pts=landmarks(d,letter,count);
  let cx,cy,side,r;
  const loc=[];
  if(index===0){
   cx=w*.327;cy=h*.437;side=Math.min(w*.48,h*.68);
   const cols=count>=4?2:1,rows=Math.ceil(count/cols),dy=h*.74/rows,dx=w*.34/cols;
   r=Math.min(dx*.41,dy*.35);
   pts.sort((p,q)=>p.y-q.y);
   for(let i=0;i<count;i++)loc.push([w*.61+dx*(.5+i%cols),h*.057+dy*(Math.floor(i/cols)+.47)]);
  }else if(index===1){
   cx=w*.5;cy=h*.432;side=u*.32;r=u*.081;
   const clock=p=>(Math.atan2(p.y-.5,p.x-.5)+tau*1.25)%tau;
   pts.sort((p,q)=>clock(p)-clock(q));
   for(let i=0;i<count;i++){
    const t=tau*(i/count+(count===2?.25:0));
    loc.push([cx+(w*.449-r)*Math.sin(t),cy-(h*.373-r)*Math.cos(t)]);
   }
  }else{
   cx=w*.5;cy=h*.275;side=u*.43;r=Math.min(w*.35/count,h*.108);
   pts.sort((p,q)=>p.x-q.x);
   for(let i=0;i<count;i++)loc.push([w*(.065+.87*(i+.5)/count),h*.675]);
  }
  side*=Math.min(1.08,s);
  const X=cx-side/2,Y=cy-side/2;
  fit(letter,X,Y,side,side);
  const numSize=Math.min(.027*u,.08*side);
  function number(i,x,y){
   c.beginPath();c.arc(x,y,numSize*.88,0,tau);c.fillStyle=bg;c.fill();
   fit(String(i+1),x-numSize/2,y-numSize/2,numSize,numSize,{color:accent,weight:700});
  }
  for(const [i,p] of pts.entries()){
   const [x,y]=loc[i],x0=X+side*p.x,y0=Y+side*p.y;
   const mag=side*zoom;
   c.save();
   c.beginPath();c.arc(x,y,r,0,tau);c.clip();
   fit(letter,x-mag*p.x,y-mag*p.y,mag,mag,{color:accent2});
   c.restore();c.strokeStyle=accent2;c.lineWidth=u*.0021;c.stroke();
   number(i,x,y+r);number(i,x0,y0);
  }
  c.fillStyle=ink;c.fillRect(u*.069,h*.855,w-.138*u,u*.0015);
  fit(title,.07*u,h*.885,w-.14*u,(sub?.049:.073)*h,{tracking:.07,maxEm:u*.087*s});
  if(sub)fit(sub,.07*u,h*.951,w-.14*u,h*.025,{tracking:.05,color:accent2});
 }
 return {map,typewriter,isotype,plate};
})();
function paintMap(d){atlasStudies.map(d)}
function paintTypewriter(d){atlasStudies.typewriter(d)}
function paintIsotype(d){atlasStudies.isotype(d)}
function paintPlate(d){atlasStudies.plate(d)}
