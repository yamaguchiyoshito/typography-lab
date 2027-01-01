// Time belongs to the sampled frame. Exposure is the sum of two passes
// at fixed positions so that a still, a share link and a GIF agree.
const {paintSignal,paintDecline,paintExposure,paintFootnote}=(()=>{
 const tau=Math.PI*2,mono='Menlo, Consolas, "DejaVu Sans Mono", monospace';
 function band(c,col,x,y,w,h,alpha=1){
  c.save();c.globalAlpha*=alpha;c.fillStyle=col;c.fillRect(x,y,w,h);c.restore();
 }
 function disc(c,col,x,y,r){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill();
 }
 function rule(c,col,width,points,alpha=1){
  c.save();c.globalAlpha*=alpha;c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  c.lineWidth=width;c.lineJoin='round';c.strokeStyle=col;c.stroke();c.restore();
 }
 function credit(d){
  if(d.sub)d.fit(d.sub,.052*d.w,.877*d.h,.896*d.w,.065*d.h,{maxEm:.05*d.u,weight:500,tracking:.085});
 }
 function specimen(d,text,x,y,w,h,color=d.ink,align='center',ctx=d.ctx){
  const aspect=d.fit(text,0,0,1e5,1,{measure:true}).w;
  const n=Math.max(1,Math.min(5,Math.round(Math.sqrt(aspect*.8*h/w))));
  const rows=d.wrap(text,n),size=.65+.25*d.size;
  const em=Math.min(...rows.map(row=>d.fit(row,0,0,w,h/rows.length,{measure:true}).em))*size;
  const step=Math.min(h/rows.length,em*1.13);
  rows.forEach((row,i)=>d.fit(row,x,y+(h-step*rows.length)/2+step*i,w,step,{maxEm:em,color,align,ctx}));
 }

 function paintSignal(d){
  const {ctx:c,title,w,h,u,ink,accent,accent2,a,b,t,index}=d;
  // The three channels are numerical signals, never captured sound.
  function signal(channel,seconds){
   const rate=.34+1.3*a+channel*.26;
   const phase=tau*(rate*seconds+channel*.32+.08+a*.16);
   const swell=.58*Math.sin(phase)+.27*Math.sin(phase*2+.7)+.15*Math.cos(phase*3);
   return {rate,swell,power:(.45+.48*swell)*(.12+.88*b),tilt:.18*Math.sin(phase+1.6)};
  }
  function word(s,x,y,width,height,col){
   const ratio=.60+.32*(s.rate-.3)/2.2;
   const stretch=ratio+.07*s.power,slant=s.tilt;
   const box=d.fit(title,0,0,width*.89,height*.85,{measure:true});
   const em=box.em*(.65+.25*d.size);
   c.save();c.translate(x,y);c.transform(stretch,0,slant,1,0,0);
   const result=d.fit(title,-box.w/2,-box.h/2,box.w,box.h,{maxEm:em,color:col});
   // Outline the same shaped run for a continuous change in weight,
   // including browsers and fonts that only offer one static weight.
   c.font=d.weight+' 256px '+d.font;c.textBaseline='alphabetic';c.textAlign='left';
   c.lineWidth=.25+6*s.power;c.lineJoin='round';c.strokeStyle=col;
   c.translate(result.x,result.baseline);c.scale(result.em/256,result.em/256);
   c.strokeText(title,c.measureText(title).actualBoundingBoxLeft||0,0);c.restore();
   return result.w*stretch+Math.abs(slant)*result.h;
  }
  const cy=h*(d.sub?.45:.5);
  if(index===0){
   const across=w>h*.86&&d.fit(title,0,0,1e5,1,{measure:true}).w<3.1*w/h;
   const cw=w*(across?.3:.9),ch=h*(d.sub?.77:.89)/(across?1:3);
   for(let i=0;i<3;i++){
    const s=signal(i,t),color=[ink,accent,accent2][i];
    const x=w*.5+(across?cw*(i-1):0),y=cy+(across?0:ch*(i-1));
    const left=x-.45*cw,edge=y-.44*ch;
    rule(c,color,.002*u,[[left,edge],[x+.45*cw,edge]],.7);
    const label={font:mono,weight:500,color,maxEm:.035*u};
    d.fit('0'+(i+1),left,edge+.025*ch,.24*cw,.076*ch,{...label,align:'left'});
    d.fit(s.rate.toFixed(2)+' Hz',x,.025*ch+edge,.45*cw,.076*ch,{...label,align:'right'});
    word(s,x,y-.035*ch,cw*.97,ch*.66,color);
    const points=Array.from({length:91},(_,k)=>{
     const v=signal(i,t+(k-90)/55);
     return [left+cw*.01*k,y+ch*(.36-(v.power-.22)*.2)];
    });
    rule(c,color,.0035*u,points);disc(c,color,...points.at(-1),.009*u);
   }
  }else if(index===1){
   const s=signal(1,t),cx=.5*w,r=Math.min(w*.44,h*(d.sub?.37:.415));
   for(let j=0;j<6;j++){
    const points=[];
    for(let i=0;i<=240;i++){
     const theta=tau*i/240;
     const v=signal(1,t+(i-240)/(240*s.rate/5)+(5-j)*.027);
     const radius=r*(.72+j*.041+.17*v.power);
     points.push([cx+Math.sin(theta)*radius,cy-Math.cos(theta)*radius]);
    }
    rule(c,j===5?accent:accent2,u*(j===5?.005:.002),points,.4+.1*j);
    if(j===5)disc(c,ink,...points.at(-1),.012*u);
   }
   word(s,cx,cy,r*1.51,r*1.29,ink);
  }else{
   const rows=7,dy=h*(d.sub?.79:.91)/rows;
   for(let j=0;j<rows;j++){
    const y=cy+(j-3)*dy,s=signal(1,t-(6-j)*.103),x=w*(.5+.21*s.swell);
    const col=j===6?ink:j%2?accent:accent2;
    const span=Math.min(x-w*.08,w*.92-x)*1.82;
    const gap=word(s,x,y,span,dy,col)/2+.03*w;
    rule(c,col,.002*u,[[.052*w,y],[x-gap,y]]);
    rule(c,col,.002*u,[[x+gap,y],[.948*w,y]]);
    disc(c,col,.052*w,y,(.003+s.power*.009)*u);
   }
  }
  credit(d);
 }

 // Sample an ink mask in stable, page-relative units. Each group has an
 // immutable order of loss; the percentage is a fraction of occupied cells.
 function grain(i){
  const n=43758.5453*Math.sin(i*17.783+8.461);
  return n-Math.floor(n);
 }
 function grains(d,w,h,bands){
  // The finest grain follows the slider as well. Long, low lines reach it.
  const pitch=Math.max(Math.max(w/245,h/192)*(.85+.6*d.b),Math.min(w,h)*(.012+.032*d.b));
  const nx=Math.ceil(w/pitch),ny=Math.ceil(h/pitch);
  const mask=document.createElement('canvas');
  mask.width=nx*3;mask.height=ny*3;
  const m=mask.getContext('2d',{willReadFrequently:true});
  m.scale(3/pitch,3/pitch);
  specimen(d,d.title,0,0,w,h,'#fff','center',m);
  const bytes=m.getImageData(0,0,nx*3,ny*3).data;
  const cells=[];
  for(let i=0;i<ny;i++)for(let j=0;j<nx;j++){
   let opacity=0;
   for(let y=0;y<3;y++)for(let x=0;x<3;x++)opacity+=bytes[4*((i*3+y)*3*nx+j*3+x)+3];
   if(opacity<9*27)continue;
   const r=grain(i*nx+j);
   const rank=d.index===1?1-i/ny+.19*r+.08*Math.sin(6*j/nx):r;
   cells.push({x:(j+.5)*pitch,y:(i+.5)*pitch,size:Math.sqrt(opacity/2295)*pitch,rank});
  }
  const rows=Array.from({length:bands},()=>[]);
  // Split the occupied extent, not the whole sheet. Wide lines would
  // otherwise leave the first and last levels completely empty.
  if(cells.length){
   const top=cells[0].y,span=cells.at(-1).y-top+pitch;
   for(const cell of cells)rows[Math.floor((cell.y-top)*bands/span)].push(cell);
  }
  for(const row of rows)row.sort((p,q)=>p.rank-q.rank);
  return rows;
 }
 function paintDecline(d){
  const {ctx:c,w,h,u,ink,accent,accent2,a,index}=d;
  const height=h*(d.sub?.78:.88),cy=h*(d.sub?.45:.5);
  const percent=value=>Math.round(100*value)+'%';
  function label(text,x,y,ww,hh,color=ink,align='left'){
   d.fit(text,x,y,ww,hh,{font:mono,color,align,weight:500,maxEm:.06*u});
  }
  function impression(row,cx,cy,remaining,col,shape=0){
   const n=Math.round(row.length*remaining);
   c.beginPath();
   for(let i=0;i<n;i++){
    const cell=row[i],x=cx+cell.x,y=cy+cell.y,r=.48*cell.size;
    if(shape===0){c.moveTo(x+r,y);c.arc(x,y,r,0,tau)}
    else if(shape===1)c.rect(x-r,y-r,2*r,2*r);
    else c.rect(x-r,y-r*.75,2*r,1.5*r);
   }
   c.fillStyle=col;c.fill();
  }
  const start=cy-height/2;
  if(index===0){
   const across=w>1.1*h&&d.fit(d.title,0,0,1e5,1,{measure:true}).w<2.1;
   const span=.92*w/(across?4:1),step=height/(across?1:4);
   const ww=span*(across?.89:.68),hh=step*(across?.72:.89);
   const [row]=grains(d,ww,hh,1);
   for(let j=0;j<4;j++){
    const k=1-(1-a)*j/3,x=w*.04+(across?j*span:0),y=start+(across?0:j*step);
    const col=j===3?accent:ink;
    if(across){
     impression(row,x+(span-ww)/2,cy-hh*.57,k,col);
     label(percent(k),x+span*.08,start+step*.83,.84*span,step*.115,col,'center');
     band(c,col,x+span*.08,start+step*.77,.84*span*k,.007*u);
     band(c,ink,x+span*.08,start+step*.77,.84*span,.002*u,.48);
    }else{
     impression(row,x+.05*span,y+.05*step,k,col);
     label(percent(k),x+span*.74,y+step*.34,span*.225,step*.27,col,'right');
     band(c,ink,x+span*.77,y+step*.74,span*.195,.002*u,.48);
     band(c,col,x+span*(.965-.195*k),y+step*.74,span*.195*k,.007*u);
     band(c,col,x,y+step*.5,.016*w,u*.002);
    }
   }
  }else if(index===1){
   const ww=w*.69,hh=height*.95,cx=.04*w,top=cy-hh/2;
   const [row]=grains(d,ww,hh,1);
   c.save();c.globalAlpha*=.16;
   impression(row,cx,top,1,ink,1);c.restore();
   impression(row,cx,top,a,ink,1);
   const limit=Math.round(row.length*a);
   const edge=row.slice(Math.max(0,limit-Math.ceil(.045*row.length)),limit);
   impression(edge,cx,top,1,accent,1);
   const mark=edge.length?top+edge.reduce((sum,p)=>sum+p.y,0)/edge.length:top+hh;
   label(percent(a),.747*w,cy-height*.165,.212*w,.33*height,accent,'center');
   for(let i=0;i<=20;i++)band(c,ink,w*.746,start+i*height/20,-w*(i%5?.009:.022),.002*u,.5);
   band(c,accent2,.703*w,mark,.059*w,.006*u);
   band(c,accent2,.703*w,mark-.011*u,.005*u,.027*u);
  }else{
   const count=6,ww=w*.73,step=height/count;
   const rows=grains(d,ww,height,count);
   for(const [j,row] of rows.entries()){
    const k=1-(1-a)*j/(count-1),y=start+j*step;
    impression(row,.052*w,start,k,j>=count-2?accent:ink,2);
    label(percent(k),.808*w,y+.15*step,.14*w,step*.41,j>=count-2?accent:ink,'right');
    band(c,ink,.805*w,y+.73*step,.143*w,.002*u,.25);
    band(c,accent,.805*w,y+.73*step,.143*w*k,.005*u);
   }
  }
  credit(d);
 }

 function paintExposure(d){
  const {ctx:c,w,h,u,ink,bg,accent,accent2,title,sub,a,b,index}=d;
  const edge=.048*u,x=edge,y=edge,ww=w-2*edge,hh=h-2*edge;
  // The first and second exposures have different durations. The
  // transmittance of two successive washes multiplies in the overlap.
  c.save();c.translate(x,y);
  c.beginPath();c.rect(0,0,ww,hh);c.clip();
  if(index===0){
   band(c,accent,0,0,ww,hh);
   band(c,ink,0,0,ww,.108*hh);
   band(c,ink,0,hh*.92,ww,.08*hh);
   specimen(d,title,.026*ww,.14*hh,.948*ww,.75*hh,bg);
   if(sub)d.fit(sub,.04*ww,.025*hh,.92*ww,.06*hh,{color:bg,tracking:.12,align:'left'});
   for(let i=0;i<24;i++)band(c,accent2,ww*(.04+i*.04),hh*.947,.002*u,hh*(i%4?.017:.035));
  }else if(index===1){
   band(c,accent2,0,0,ww,hh,.8);
   band(c,accent,0,0,ww*.32,hh);
   specimen(d,title,.024*ww,.08*hh,.952*ww,.74*hh,ink);
   band(c,ink,.053*ww,.839*hh,.89*ww,.002*u);
   if(sub)d.fit(sub,.05*ww,.855*hh,.89*ww,.086*hh,{color:ink,align:'right',maxEm:.06*u});
  }else{
   band(c,ink,0,0,ww,hh);
   const r=Math.max(ww,hh)*.6;
   for(let j=0;j<25;j++){
    c.beginPath();c.arc(.5*ww,.5*hh,r*(j+1)/25,0,tau);
    c.lineWidth=.0022*u;c.strokeStyle=accent;c.stroke();
   }
   specimen(d,title,.025*ww,.13*hh,.95*ww,.71*hh,bg);
   if(sub)d.fit(sub,.04*ww,.87*hh,.92*ww,.08*hh,{color:accent2,tracking:.16,maxEm:u*.05});
  }
  for(const [pass,pos] of [.36,.15+.7*b].entries()){
   c.save();c.beginPath();
   if(index===0){
    // An opaque diagonal band. The exposed regions lie outside it.
    const center=hh*pos,half=.142*hh,rise=hh*(pass?-.08:.12);
    c.rect(0,0,ww,hh);
    c.moveTo(0,center-half-rise);c.lineTo(ww,center-half+rise);
    c.lineTo(ww,center+half+rise);c.lineTo(0,center+half-rise);c.closePath();
   }else if(index===1){
    // Two translated window projections. Only the panes receive light.
    const dx=ww*.37,dy=hh*.44;
    for(let i=-2;i<4;i++)for(let j=-2;j<4;j++){
     const left=ww*pos+dx*i,top=hh*(.3+.35*pos)+dy*j;
     const skew=.17*hh;
     const windowY=top-skew*left/ww;
     c.moveTo(left,windowY);c.lineTo(left+dx*.84,windowY-skew*.84*dx/ww);
     c.lineTo(left+dx*.84,windowY-skew*.84*dx/ww+dy*.9);c.lineTo(left,windowY+dy*.9);c.closePath();
    }
   }else{
    c.rect(0,0,ww,hh);
    const radius=Math.max(.31*ww,.21*hh);
    c.moveTo(ww*pos+radius,.5*hh);c.arc(ww*pos,.5*hh,radius,0,tau);
   }
   c.clip('evenodd');
   c.globalAlpha*=1-Math.exp(-(pass?.62:1.04)*a);
   c.fillStyle=bg;c.fillRect(0,0,ww,hh);
   c.restore();
  }
  // Small fibres vary the density without changing from frame to frame.
  c.globalAlpha*=.15;c.beginPath();
  for(let i=0;i<1250;i++)c.rect(ww*grain(i),hh*grain(i+6862),u*(.001+.003*grain(i+2120)),.001*u);
  c.fillStyle=bg;c.fill();c.restore();
  for(const [i,pos] of [.36,.15+.7*b].entries()){
   const col=i?accent:ink;
   if(index===0){
    const py=y+hh*(pos+(i?-.08:-.12));
    band(c,col,i?w-edge*.95:edge*.25,py,edge*.7,.004*u);
   }else band(c,col,x+ww*pos,i?h-edge*.94:edge*.25,.004*u,edge*.7);
  }
 }

 function paintFootnote(d){
  const {ctx:c,w,h,u,ink,accent,bg,title,sub,a,b,index}=d;
  const letters=d.chars(title),visible=letters.map((ch,i)=>ch.trim()?i:-1).filter(i=>i>=0);
  const selected=visible[Math.round(a*(visible.length-1))];
  const number=String(selected+1).padStart(2,'0'),note=sub||letters[selected];
  const scale=.53+.47*b;
  // Measure the same intact shaped line as artFit. The centre of the
  // marked advance is the end point of the rule in every composition.
  function original(left,top,width,height){
   const box=d.fit(title,left,top,width,height,{maxEm:(.62+.38*d.size)*u*.093});
   c.save();c.font=d.weight+' 256px '+d.font;c.textAlign='left';
   const full=c.measureText(title);
   const before=c.measureText(letters.slice(0,selected).join('')).width;
   const after=c.measureText(letters.slice(0,selected+1).join('')).width;
   const rtl=/^[\u0590-\u08ff]/u.test(title);
   const cx=box.x+((full.actualBoundingBoxLeft||0)+(rtl?full.width-(before+after)/2:(before+after)/2))*box.em/256;
   const half=Math.max(.004*u,(after-before)*box.em/256*.45);
   const base=box.y+box.h+.014*u;
   band(c,accent,cx-half,base,2*half,.009*u);
   c.restore();
   return {cx,base};
  }
  function ref(x,y,r,fill=accent){
   disc(c,fill,x,y,r);
   d.fit(number,x-r*.73,y-r*.54,r*1.46,r*1.08,{font:mono,color:bg,weight:700});
  }
  if(index===0){
   const {cx,base}=original(.08*w,.062*h,.84*w,.14*h);
   const x=w*(.087+.035*a),y=.313*h;
   rule(c,accent,.003*u,[[cx,base],[cx,y],[x,y]]);
   disc(c,accent,cx,y,.007*u);ref(x,y,.045*u);
   specimen(d,note,.063*w,.655*h-.289*h*scale,.874*w*scale,.578*h*scale,ink,'left');
   band(c,ink,.066*w,.955*h,.868*w,.002*u);
  }else if(index===1){
   const fold=w*(.527-.22*b);
   const {cx,base}=original(.027*w,.12*h,fold-.054*w,.14*h);
   const x=fold*.5;
   rule(c,accent,.002*u,[[cx,base],[cx,h*.336],[x,h*.336],[x,h*.42]]);
   ref(x,.42*h,.039*u);
   d.fit(letters[selected],fold*.1,.535*h,.8*fold,.29*h,{color:ink});
   band(c,accent,fold,0,w-fold,h);
   const numberX=fold+.053*w,numberY=h*(.11+.034*a);
   ref(numberX,numberY,.034*u,ink);
   const area=(w-fold)*.90;
   specimen(d,note,fold+(w-fold-area)/2,h*(.555-.37*scale),area,.74*h*scale,bg);
   const shadow=c.createLinearGradient(fold-.03*u,0,fold+.03*u,0);
   shadow.addColorStop(0,bg);shadow.addColorStop(.53,ink);shadow.addColorStop(1,accent);
   band(c,shadow,fold-.03*u,0,.06*u,h,.21);
  }else{
   const split=h*(.56+.17*b);
   band(c,ink,0,0,w,split);
   const margin=w*(.18+.12*(1-b));
   d.fit(number,.018*w,.031*h,margin-.041*w,split-.062*h,{font:mono,color:accent,weight:700});
   band(c,bg,margin,.044*h,.002*u,split-.088*h,.65);
   specimen(d,note,margin+.02*w,(1-scale)*split*.5,.95*w-margin,split*scale,bg);
   const {cx,base}=original(.075*w,split+.035*h,.85*w,.91*h-split-.045*h);
   const x=w*(.084+.05*a),y=Math.min(.956*h,base+.05*h);
   rule(c,accent,.0025*u,[[cx,base],[cx,y],[x,y]]);
   ref(x,y,.029*u);
  }
 }

 return {paintSignal,paintDecline,paintExposure,paintFootnote};
})();
