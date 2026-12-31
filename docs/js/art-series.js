// A series is read both across the whole field and inside one physical unit.
// Keep all glyphs on the destination canvas, including stamps on narrow spines.
const {paintSpine,paintWoven,paintCalendar}=(()=>{
 const size=d=>Math.min(1.05,.64+.36*d.size);
 const two=n=>String(n).padStart(2,'0');
 const serif='Georgia,"Times New Roman",serif';
 const digits='"Helvetica Neue",Arial,sans-serif';
 function fill(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function channels(hex){return [1,3,5].map(k=>parseInt(hex.slice(k,k+2),16))}
 function mix(a,b,t){
  const right=channels(b);
  return '#'+channels(a).map((v,i)=>Math.round(v+(right[i]-v)*t).toString(16).padStart(2,'0')).join('');
 }
 function light(hex){
  const [r,g,b]=channels(hex);
  return .2126*r+.7152*g+.0722*b;
 }
 function letterColor(d,paper){
  return Math.abs(light(d.ink)-light(paper))>72?d.ink:
   light(paper)>144?'#181713':'#f9f6e9';
 }
 // Some print processes force a complete slug into a fixed rectangle. Bound
 // the distortion so narrow letters and punctuation keep their identity.
 function press(d,s,x,y,w,h,col,stretch=1.5){
  if(!s.trim())return;
  const c=d.ctx,box=d.fit(s,0,0,w,h,{measure:true});
  const sx=Math.min(stretch,w/box.w),sy=Math.min(stretch,h/box.h);
  c.save();c.translate(x+w/2,y+h/2);c.scale(sx,sy);
  d.fit(s,-w/2,-h/2,w,h,{color:col});c.restore();
 }
 function runs(letters,max){
  const chunk=Math.ceil(letters.length/max),out=[];
  for(let i=0;i<letters.length;i+=chunk)out.push(letters.slice(i,i+chunk).join(''));
  return out;
 }
 function paintSpine(d){
  const {ctx:c,w,h,u,ink,bg,accent,accent2,title,sub,fit,a,b,index}=d;
  const colors=[accent,mix(accent,'#ffdb4a',.64),mix(bg,'#ffd45a',.70),
   mix(bg,accent2,.42),mix(accent2,bg,.22),mix(accent2,'#b89ad8',.55)];
  const stack=index===1,pull=index===2;
  const glyphs=d.chars(title).filter(s=>s.trim());
  const max=stack?10:14,words=title.split(/\s+/);
  const parts=words.length>1&&words.length<=max?words:runs(glyphs,max);
  // A one-letter title becomes a short numbered edition of the same letter.
  if(parts.length===1)parts.push(parts[0],parts[0]);
  const n=parts.length,pick=Math.floor(n/2);
  const weights=parts.map((s,i)=>1+a*[-.24,.51,-.31,.17,-.30,.19][i%6]);
  const total=weights.reduce((v,k)=>v+k,0);
  const scale=size(d),gutter=u*.004;
  const amount=(stack?h:w)*.93/total;
  const length=stack?w*.78:h*(pull?.69:.85);
  const shelf=mix(ink,bg,.04);
  fill(c,shelf,0,0,w,h);
  let at=(stack?h:w)*.035;
  const volumes=weights.map(f=>{
   const start=at;at+=f*amount;
   return {start,span:amount*f-gutter};
  });
  function volume(i){
   const {start,span}=volumes[i],isPick=i===pick;
   const paper=colors[Math.round(5*i/(n-1))],color=letterColor(d,paper);
   const number=two(i+1),titleLine=sub||title;
   c.save();
   if(stack){
    c.translate(w*(.08+(isPick?.11*b:0)),start);
    fill(c,paper,0,0,length,span);
    fill(c,'#0002',0,span*.935,length,span*.045);
    fill(c,'#fff4',0,span*.035,length,span*.03);
    for(const r of [.12,.36,.86])fill(c,color,length*r,0,u*.0017,span);
    fit(number,length*.02,span*.35,length*.08,span*.30,{font:serif,color});
    press(d,parts[i],length*(.24-.096*scale),span*(.50-.39*scale),length*.192*scale,span*.78*scale,color);
    fit(titleLine,length*.405,span*.29,length*.41,span*.42,{color,tracking:.03,align:'left'});
    fit('VOL. '+number,length*.88,span*.40,length*.10,span*.20,{font:serif,color});
   }else{
    let top=pull?h*.26:h*(.115-(isPick?.10*b:0));
    if(isPick&&pull)top-=h*(.08+.16*b);
    c.translate(start,top);
    if(isPick&&pull){
     c.translate(span/2,length);c.rotate(Math.min(.06+.13*b,span*.56/length));c.translate(-span/2,-length);
     fill(c,'#0005',u*.016,u*.013,span,length);
    }
    fill(c,paper,0,0,span,length);
    fill(c,'#fff4',span*.035,0,span*.018,length);
    fill(c,'#0002',span*.936,0,span*.029,length);
    for(const r of [.117,.78])fill(c,color,0,length*r,span,u*.0024);
    fit(number,span*.16,length*.038,span*.68,length*.04,{font:serif,color});
    // The small running title belongs to the book; the large glyph to the set.
    const short=d.chars(titleLine);
    if(short.length<=8&&/[\u3040-\u9fff]/u.test(titleLine)){
     const step=length*.206/short.length;
     short.forEach((ch,j)=>fit(ch,span*.23,length*.157+j*step,span*.54,step*.86,{color}));
    }else{
     c.save();c.translate(span*.5,length*.16);c.rotate(Math.PI/2);
     fit(titleLine,0,-span*.16,length*.214,span*.32,{color,tracking:.04});c.restore();
    }
    press(d,parts[i],span*(.5-.424*scale),length*(.568-.144*scale),span*.848*scale,length*.288*scale,color,2.25);
    fit('VOL. '+number,span*.16,length*.867,span*.68,length*.029,{color,font:serif});
   }
   c.restore();
  }
  for(let i=0;i<n;i++)if(i!==pick)volume(i);
  volume(pick);
 }

 function paintWoven(d){
  const {ctx:c,w,h,u,ink,bg,accent,accent2,title,sub,fit,a,b,index}=d;
  const pal=[mix(ink,'#b51d35',.72),accent,bg,ink,accent2,mix(accent,'#dc3523',.8)];
  const letters=d.chars(title),phase=Math.round(a*11),padding=Math.max(.008,1-(.56+.425*b)*size(d));
  const foot=sub?.108*u:0,field=h-foot;
  // Alternate the direction of fine threads where two blocks meet.
  function grain(x,y,dx,dy,col){
   c.save();c.translate(x,y);if(col%2){c.rotate(Math.PI/2);c.translate(0,-dx);[dx,dy]=[dy,dx]}
   const count=Math.max(7,Math.min(48,Math.ceil(dx/2.8)));
   for(let k=0;k<count;k++){
    const tx=dx*(k+.15*Math.sin(k*2))/count;
    fill(c,(k+col)%3?'#130f181c':'#fff6dc36',tx,0,dx*.53/count,dy);
   }
   c.restore();
  }
  function cloth(x,y,width,height,nx,ny,piece){
   const dx=width/nx,dy=height/ny;
   let color=(piece+phase)%6;
   for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
    const p=i*ny+j;
    // A thread from the previous glyph becomes the ground of the next.
    const ground=index===1?(phase+piece)%6:(i+j)%3===0?color:(phase+piece+i*2+j*j+Math.floor(p/3))%6;
    color=(ground+1+(p*3+phase+piece)%5)%6;
    if(Math.abs(light(pal[ground])-light(pal[color]))<60){
     const base=light(pal[ground]);
     color=Math.abs(light(ink)-base)>Math.abs(light(bg)-base)?3:2;
    }
    const X=x+i*dx,Y=y+j*dy;
    fill(c,pal[ground],X,Y,dx+.3,dy+.3);
    press(d,letters[(p+piece*nx*ny)%letters.length],X+dx*padding/2,Y+dy*padding/2,
     dx*(1-padding),dy*(1-padding),pal[color],2.1);
    grain(X,Y,dx,dy,index===1?0:i+j+piece);
   }
  }
  if(index===2){
   const g=u*.025,dx=(w-4*g)/3,dy=(field-4*g)/3;
   const ny=Math.max(3,Math.min(8,Math.round(4*Math.sqrt(dy/dx))));
   const nx=Math.max(3,Math.min(8,Math.round(4*Math.sqrt(dx/dy))));
   for(let i=0;i<9;i++)cloth(g+(i%3)*(dx+g),g+Math.floor(i/3)*(dy+g),dx,dy,nx,ny,i);
  }else{
   const unit=Math.min(u/5,Math.sqrt(w*field/letters.length));
   const nx=Math.ceil(w/unit),ny=Math.ceil(field/unit);
   if(index===0)cloth(0,0,w,field,nx,ny,0);
   else{
    const pitch=w/nx,run=field*.80;
    for(let i=0;i<nx;i++){
     const top=.10*field*(1+.78*Math.sin(1.4*i+.6));
     cloth(pitch*(i+.052),top,pitch*.896,run,1,ny,i);
    }
   }
  }
  if(sub)fit(sub,w*.05,field+foot*.23,w*.90,foot*.54,{tracking:.08});
 }

 // A YYYY-MM subtitle is an optional calendar anchor. Avoid wall-clock time
 // and local time zones so the same shared URL keeps its day/weekday mapping.
 function paintCalendar(d){
  const {ctx:c,w,h,u,ink,bg,accent,title,sub,fit,a,b,index}=d;
  const date=/^([1-9]\d{3})-(0[1-9]|1[0-2])$/.exec(sub);
  const year=date?+date[1]:2026,month=date?+date[2]:12;
  const caption=date?'':sub;
  const dow=m=>(new Date(Date.UTC(year,m-1,1)).getUTCDay()+6)%7;
  const days=m=>new Date(Date.UTC(year,m,0)).getUTCDate();
  const end=days(month),letters=d.chars(title).filter(ch=>ch.trim());
  const parts=runs(letters,end-1),start=1+Math.round((end-parts.length)*a);
  const s=size(d),strength=.15+.85*b;
  const mark=Math.abs(light(bg)-light(accent))>76?bg:letterColor(d,accent);
  const left=.06*u,span=w-2*left;
  if(index===1){
   const gap=u*.015,half=(span-gap)/2,top=.065*h,hh=.56*h;
   for(let i=0;i<2;i++){
    let x=left+i*(half+gap);
    fill(c,ink,x,top,half,hh);
    c.save();c.globalAlpha=strength;
    fit(two(start)[i],x+.07*half,top+.12*hh,.86*half,.76*hh,{color:bg,font:digits,weight:700});
    c.restore();
    fill(c,bg,x+.42*half,top+.036*hh,.16*half,.014*hh);
   }
   const tag=h*.94-top-hh-gap,ty=top+hh+gap;
   fill(c,accent,left,ty,span*.23,tag);
   const weekday=['MON','TUE','WED','THU','FRI','SAT','SUN'][(dow(month)+start-1)%7];
   fit(weekday,left+span*.017,ty+tag*.20,span*.196,tag*.34,{color:mark,weight:700,font:digits});
   fit(year+' / '+two(month),left+span*.03,ty+tag*.66,span*.17,tag*.13,{color:mark,font:digits});
   fit(title,left+span*.26,ty+tag*.06,span*.74,tag*(caption?.52:.88),{align:'left',maxEm:tag*s});
   if(caption)fit(caption,left+span*.26,ty+tag*.70,span*.74,tag*.20,{align:'left',tracking:.05});
   return;
  }
  const annual=index===2;
  fit(annual?String(year):two(month),left,h*.038,span*.24,h*.086,{align:'left',font:digits,weight:700});
  if(!annual)fit(String(year),left+span*.76,h*.048,span*.24,h*.067,{align:'right',font:digits,weight:700});
  if(annual||caption)fit(annual?title:caption,left+span*.27,h*.045,span*(annual?.73:.46),h*.075,{align:annual?'right':'center'});
  fill(c,ink,left,.15*h,span,u*.004);
  if(annual){
   const width=span/12,endY=h-(caption?.105:.045)*u;
   const step=(endY-.246*h)/37;
   for(let m=1;m<=12;m++){
    const x=left+(m-1)*width;
    fit(two(m),x+.07*width,.18*h,width*.86,.042*u,{font:digits,weight:700,color:m===month?accent:ink});
    for(let n=1;n<=days(m);n++){
     const y=.246*h+(n-1+dow(m))*step,p=n-start;
     if(m===month&&p>=0&&p<parts.length){
      fill(c,accent,x,y,width,step+.25);
      fit(parts[p],x,y+step*(.5-.43*s),width,.86*step*s,{color:mark});
     }else{
      c.save();c.globalAlpha=strength;
      fit(String(n),x,y+.11*step,width,.78*step,{font:digits,weight:700});c.restore();
     }
    }
   }
   if(caption)fit(caption,left,h-.084*u,span,u*.052,{align:'right'});
   return;
  }
  const dx=span/7,dy=h*.71/Math.ceil((end+dow(month))/7);
  for(let j=0;j<7;j++)fit('MTWTFSS'[j],left+j*dx,.188*h,dx,.03*u,{font:digits,weight:700});
  for(let n=1;n<=end;n++){
   const slot=n-1+dow(month),x=left+dx*(slot%7),y=.25*h+dy*Math.floor(slot/7),p=n-start;
   if(p>=0&&p<parts.length){
    fill(c,accent,x,y,dx+.25,dy+.25);
    press(d,parts[p],x+dx*(.5-.37*s),y+dy*(.5-.38*s),dx*.74*s,dy*.76*s,mark,1.16);
   }else{
    c.save();c.globalAlpha=strength;
    fit(String(n),x+.07*dx,y+.12*dy,.86*dx,.76*dy,{font:digits,weight:700,maxEm:dx*.76});c.restore();
   }
  }
 }
 return {paintSpine,paintWoven,paintCalendar};
})();
