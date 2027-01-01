'use strict';
// Twelve ways in which a picture or a text breaks on its way: sorting, motion
// without its picture, a lost frame pulse, a worn tape, a damaged file, a held
// buffer, a window which is not cleared, a wrong character code, too few bits,
// two fields, a scrambled channel and a wrong line width. Each is drawn by its
// own mechanism. Damage keeps to one part, and the title stays to be read.
function paintGlitchFaults(d,k){
 const {ctx:c,w,h,u,ink,bg,accent=ink,accent2=ink,t,a,b,seed,title}=d,G=opticalArt,tau=Math.PI*2;
 const hash=i=>G.random(seed,i+k*401),clamp=(v,l=0,m=1)=>Math.max(l,Math.min(m,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
 // Mostly a slow drift; now and then it slips, without a flash.
 const slow=.5+.5*Math.sin(t*.7+hash(1)*tau),slip=Math.max(0,Math.sin(t*1.9+hash(2)*tau))**6,q=.62+.26*slow+.3*slip;
 const src=G.surface(d),sheet=src.canvas,sx=sheet.width/w,sy=sheet.height/h,n=d.chars(title).length;
 const own=(rows,opts={})=>G.block(d,src,{rows,x:.5,y:d.sub?.455:.5,width:.84,height:.6,weight:d.weight,gap:.12,tracking:.004,...opts});
 const rows=w<h?(n>16?3:n>5?2:1):n>14?2:1;
 // A copy of the lettering in another colour or state.
 const copies=paintGlitchFaults.sheets??=[];
 const copy=(i,paint)=>{
  const s=copies[i]??=document.createElement('canvas');if(s.width!==sheet.width||s.height!==sheet.height){s.width=sheet.width;s.height=sheet.height}
  const g=s.getContext('2d');g.setTransform(sx,0,0,sy,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);paint(g);return s;
 };
 const dyed=(i,color)=>copy(i,g=>{g.drawImage(sheet,0,0,w,h);g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,w,h)});
 const part=(img,x,y,ww,hh,X=x,Y=y,W=ww,H=hh,g=c)=>{
  const l=Math.max(0,x),o=Math.max(0,y),r=Math.min(w,x+ww),e=Math.min(h,y+hh);if(r<=l||e<=o)return;
  const fx=W/ww,fy=H/hh;g.drawImage(img,l*sx,o*sy,(r-l)*sx,(e-o)*sy,X+(l-x)*fx,Y+(o-y)*fy,(r-l)*fx,(e-o)*fy);
 };
 const whole=(img=sheet,dx=0,dy=0)=>c.drawImage(img,dx,dy,w,h);
 const caption=(r,gap=.1,opts={})=>G.sub(d,Math.min(.94,(r.y+r.h)/h+u*gap/h),.1,opts);
 c.save();
 if(k===0){
  // Pixel sorting: below a threshold a column takes the value it met there.
  const r=own(rows,{y:d.sub?.37:.42,height:.5}),col=Math.max(1/sx,u*.0032),left=r.x+r.w*(.05+.3*hash(5)),right=Math.min(r.x+r.w,left+r.w*(.3+.65*a));
  const reach=Math.min(h*.9-r.y-r.h,r.em*(.3+1.1*b))*(.75+.25*slow);
  const run=copy(0,g=>{
   for(let x=left,i=0;x<right;x+=col,i++){
    const drift=Math.sin(x/u*17+hash(6)*tau+t*.25)*.5+Math.sin(x/u*43+hash(7)*tau)*.3+(hash(i+20)-.5)*.5,at=r.y+r.h*clamp(.52+.34*drift,.06,.97);
    part(sheet,x,at,col+.5/sx,1.2/sy,x,at,col+.5/sx,(r.y+r.h-at)+reach*(.25+.75*hash(i+900))*(.55+.45*Math.sin(x/u*23+hash(8)*tau)),g);
   }
   const fade=g.createLinearGradient(0,r.y,0,r.y+r.h+reach);fade.addColorStop(0,ink);fade.addColorStop(r.h/(r.h+reach)*.7,accent);fade.addColorStop(.82,accent2);fade.addColorStop(1,bg);
   g.globalCompositeOperation='source-in';g.fillStyle=fade;g.fillRect(0,0,w,h);
  });
  whole(run);whole();G.sub(d,.915,.1,{x:.08,width:.84,align:'left'});
 }else if(k===1){
  // Motion vectors without their picture: blocks go on along their old path.
  const r=own(rows,{width:.7,x:.44}),s=Math.max(3,r.em*.105),from=r.x+r.w*(.34+.25*hash(5)),angle=(hash(6)-.5)*1.1,steps=3+Math.round(5*b);
  whole();const old=dyed(0,accent),older=dyed(1,accent2);
  const cells=[];for(let y=r.y;y<r.y+r.h;y+=s)for(let x=from;x<r.x+r.w;x+=s)cells.push([x,y]);
  const flow=(x,y)=>{const e=clamp((x-from)/(r.x+r.w-from)),f=Math.sin(y/r.h*5+hash(7)*tau)*.6;return [Math.cos(angle+f*.5)*e,Math.sin(angle+f)*e]};
  cells.forEach(([x,y],i)=>{
   const e=clamp((x-from)/(r.x+r.w-from));if(hash(i+50)>.25+.65*a*(.35+.65*e))return;
   const [vx,vy]=flow(x,y),stride=s*(.5+.75*b)*q;
   for(let j=steps;j>=0;j--){
    const X=x+Math.round(vx*stride*j/s*2)*s/2,Y=y+Math.round(vy*stride*j/s*2)*s/2;
    c.fillStyle=bg;c.globalAlpha=1;c.fillRect(X,Y,s+.5,s+.5);part(j>steps*.6?older:j?old:sheet,x,y,s+.5,s+.5,X,Y);
   }
  });
  c.globalAlpha=1;caption(r,.13,{x:r.x/w,width:.8,align:'left'});
 }else if(k===2){
  // No vertical hold: the picture rolls past its own edge, with the bar between.
  const r=own(rows,{height:.5}),bar=r.em*.13,period=r.h+bar*2.6,top=r.y-bar*1.3,roll=period*((.16+.3*a+.07*Math.sin(t*.8+hash(5)*tau))/r.runs.length**1.6),strips=Math.round(54+40*b);
  c.beginPath();c.rect(0,top,w,period);c.clip();
  for(let i=0;i<strips;i++){
   const hh=period/strips,y=top+i*hh,from=(y-top+roll)%period+top,near=Math.exp(-(((i/strips-(1-roll/period))*9)**2)),lean=(near*r.em*.5*b+Math.sin(i*.19+t*.9)*r.em*.012)*q;
   part(sheet,0,from,w,hh+.6,lean,y,w,hh+.6);
  }
  const y=top+period-roll;c.fillStyle=accent;c.fillRect(0,y-bar*.5,w,bar);c.fillStyle=accent2;
  for(let i=0;i<22;i++)c.fillRect(w*hash(i+30),y-bar*.5+bar*Math.floor(hash(i+70)*5)/5,w*.05*hash(i+90),bar/5);
  c.restore();c.save();caption({...r,h:r.h+bar*1.4},.11);
 }else if(k===3){
  // A worn tape: colour comes late, lines swing, and the head change tears the foot.
  const r=own(rows),line=Math.max(1,Math.round(u*.0042*sy))/sy,late=r.em*(.03+.09*b),foot=r.y+r.h*(1-.16-.26*a);
  const late1=dyed(0,accent2),near=dyed(2,accent),wide=Math.max(8,Math.ceil(late*2.6*sx/1.5)),late2=copy(1,g=>{for(let i=wide;i>=0;i--){g.globalAlpha=.045+.1*(1-i/wide);g.drawImage(near,late*2.6*i/wide,0,w,h)}});
  const swing=y=>Math.sin(y/u*9+t*1.1)*r.em*.008+(y>foot?((y-foot)/(r.y+r.h-foot))**1.6*r.em*.75*b*q*(.7+.3*Math.sin(y/u*60+t*2)):0);
  for(const [img,dx,alpha] of [[late1,-late*.7,.5],[late2,late*.3,.8],[sheet,0,1]])for(let y=Math.floor((r.y-u*.01)*sy)/sy;y<r.y+r.h+u*.02;y+=line){
   c.globalAlpha=alpha;part(img,0,y,w,line,swing(y)+dx,y);
  }
  c.globalAlpha=1;
  for(let i=0;i<34;i++){const y=foot+(r.y+r.h+u*.03-foot)*hash(i+30),x=w*((hash(i+60)+t*.04*(hash(i+5)-.5))%1+1)%w;c.fillStyle=i%3?ink:accent;c.globalAlpha=.35+.6*hash(i+80);c.fillRect(x,Math.round(y/line)*line,u*(.01+.12*hash(i+120)**2),line*.8)}
  c.globalAlpha=1;caption(r,.12);
 }else if(k===4){
  // A damaged file: after the lost bytes every block lands elsewhere, in the wrong tone.
  const r=own(rows,{width:.7}),s=Math.max(4,r.em*.09),rowsN=Math.ceil(r.h*1.12/s),start=Math.round(rowsN*(.72-.5*a)),inks=[ink,accent,accent2].map((v,i)=>i?dyed(i-1,v):sheet);
  let dx=0,tone=0;const y0=r.y-r.h*.06;
  for(let i=0;i<rowsN;i++){
   const y=y0+i*s;if(i>=start&&(i===start||hash(i+40)<.22)){dx+=Math.round((hash(i+80)-.5)*(2+9*b))*s;dx=clamp(dx,Math.max(w*.02-r.x,-r.em*.9*b-s),Math.min(w*.98-r.x-r.w,r.em*.9*b+s));tone=(tone+1+Math.floor(hash(i+120)*2))%3}
   if(i>=start&&tone){c.fillStyle=tone===1?accent:accent2;c.globalAlpha=.16;c.fillRect(0,y,w,s+.4)}
   c.globalAlpha=1;part(i<start?sheet:inks[tone],0,y,w,s+.4,i<start?0:dx*(.85+.15*slow),y);
   if(i===start){c.fillStyle=accent;const x=r.x+r.w*hash(9);c.fillRect(x,y,w-x,s*.22)}
  }
  caption({...r,h:r.h*1.06},.1,{align:'left',x:r.x/w,width:.8});
 }else if(k===5){
  // A held buffer: the last column which came is given out again and again.
  const r=own(rows,{x:.44,width:.74}),bands=Math.round(7+9*b),edge=w*.985;whole();const warm=dyed(0,accent),cool=dyed(1,accent2);
  for(let i=0;i<bands;i++){
   if(hash(i+30)>.22+.45*a)continue;const hh=r.h/bands,y=r.y+i*hh,x=r.x+r.w*clamp(.42+.52*hash(i+60)+.03*Math.sin(t*1.3+i));
   c.fillStyle=bg;c.fillRect(x,y,w-x,hh+.5);const img=i%3===1?warm:i%3===2?cool:sheet,step=Math.max(.8/sx,u*.0015);
   part(img,x-step,y,step,hh+.3,x,y,(edge-x)*(.55+.45*hash(i+90)),hh+.3);
  }
  caption(r,.12,{x:r.x/w,width:.8,align:'left'});
 }else if(k===6){
  // A window which is dragged while nothing clears the place it left.
  const wide=w>h*1.15?.56:.68,r=own(w<h&&n>5?2:n>18?2:1,{width:wide,height:.3,y:.5}),p=Math.min(r.em*.34,u*.07),head=Math.max(u*.03,p*.62),W=r.w+p*2,H=r.h+p*2+head,times=5+Math.round(13*a);
  const X0=(w-W)*(.12+.1*hash(5)),Y0=(h-H)*.1,X1=w-W-(w-W)*.12,Y1=h-H-(h-H)*(d.sub?.26:.12),bend=(.15+.75*b)*(hash(6)<.5?-1:1),go=.97+.03*Math.sin(t*.9);
  for(let i=0;i<=times;i++){
   const s=i/times*go,x=X0+(X1-X0)*clamp(s+bend*.34*Math.sin(s*Math.PI)),y=Y0+(Y1-Y0)*s,last=i===times;
   c.fillStyle=bg;c.fillRect(x,y,W,H);c.strokeStyle=last?ink:i%2?accent:accent2;c.lineWidth=Math.max(1/sx,u*.0028);c.strokeRect(x,y,W,H);
   c.fillStyle=last?accent:c.strokeStyle;c.fillRect(x,y,W,head);c.fillStyle=bg;for(let j=0;j<3;j++)c.fillRect(x+W-head*(.8+j*.85),y+head*.28,head*.44,head*.44);
   if(last)part(sheet,r.x-p,r.y-p,W,r.h+p*2,x,y+head);
  }
  if(d.sub)G.sub(d,.915,.1,{x:.08,width:.84,align:'left'});
 }else if(k===7){
  // The same bytes, read with a wrong character code. No letter is made up.
  const r=own(n>9&&w<h*1.3?2:1,{y:.25,height:.27,width:.86}),bytes=new TextEncoder().encode(title),clean=s=>Array.from(s.replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'·')).join('');
  const read=code=>{try{return clean(new TextDecoder(code).decode(bytes))}catch{return ''}},list=[read('windows-1252'),read('shift_jis'),read('utf-16le'),[...bytes].map(v=>v.toString(16).padStart(2,'0')).join(' ')].filter(s=>s&&s!==title);
  whole();const top=.46*h,foot=(d.sub?.84:.93)*h,lh=(foot-top)/5,mono='ui-monospace, Menlo, "MS Gothic", monospace',shift=b*u*.05;
  for(let i=0;i<5;i++){
   const text=list[i%list.length],long=Array.from((text+' ').repeat(Math.ceil(44/(text.length+1))+1)),from=Math.floor(t*.8*(i%2?1:.6)+hash(i+5)*9)%(text.length+1),y=top+i*lh,on=i===Math.floor(hash(9)*list.length);
   const s=long.slice(from,from+(i<4||list.length<4?Math.round(13+20*a):Math.round(20+18*a))).join('').trim(),f=d.fit(s,w*.07+(hash(i+30)-.3)*shift,y+lh*.16,w*.86,lh*.66,{align:'left',font:mono,weight:'700',color:on?bg:i%2?accent:accent2,maxEm:lh*.66,measure:true});
   if(on){c.fillStyle=accent;c.fillRect(f.x-u*.012,y+lh*.05,f.w+u*.024,lh*.86)}
   d.fit(s,f.x,y+lh*.16,w*.86,lh*.66,{align:'left',font:mono,weight:'700',color:on?bg:i%2?accent:accent2,maxEm:lh*.66});
  }
  if(d.sub)G.sub(d,.935,.1,{x:.07,width:.86,align:'left'});
 }else if(k===8){
  // Fewer and fewer samples: every step to the side has pixels twice as large.
  const r=own(rows),parts=6,least=r.em*.012,small=copies[2]??=document.createElement('canvas'),back=hash(5)<.5,wave=.06*Math.sin(t*.8);
  for(let i=0;i<parts;i++){
   const size=i?least*2**(i*(.4+.3*b)):0,cut=j=>clamp(j<=0?0:j>=parts?1:(1-a*.75)*.5+(j-1)/(parts-1)*(1-(1-a*.75)*.5)+wave*Math.sin(j)),[f,e]=back?[1-cut(i+1),1-cut(i)]:[cut(i),cut(i+1)],x=r.x-u*.01+(r.w+u*.02)*f,ww=(r.w+u*.02)*(e-f)+.6;
   c.save();c.beginPath();c.rect(x,r.y-u*.05,ww,r.h+u*.1);c.clip();
   if(!size)whole();else{
    const nx=Math.max(1,Math.round(w/size)),ny=Math.max(1,Math.round(h/size));if(small.width!==nx||small.height!==ny){small.width=nx;small.height=ny}
    const g=small.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,nx,ny);g.imageSmoothingQuality='high';g.drawImage(sheet,0,0,nx,ny);
    // One bit: a pixel is on or off.
    const m=g.getImageData(0,0,nx,ny),p=m.data,tone=[1,3,5].map(v=>parseInt((i>3?accent:i>2?accent2:ink).slice(v,v+2),16));for(let j=0;j<p.length;j+=4){const on=p[j+3]>110;p[j]=tone[0];p[j+1]=tone[1];p[j+2]=tone[2];p[j+3]=on?255:0}g.putImageData(m,0,0);
    c.imageSmoothingEnabled=false;c.drawImage(small,0,0,w,h);
   }
   c.restore();
  }
  caption(r,.12);
 }else if(k===9){
  // Two fields of one picture, taken at two moments: a comb where it moved.
  const r=own(rows),line=Math.max(2/sy,r.em*(.018+.022*a)),move=r.em*(.05+.3*b)*q*(hash(5)<.5?-1:1),late=dyed(0,accent),centre=.3+.4*hash(6);
  for(let y=r.y-r.em*.05,i=0;y<r.y+r.h+r.em*.05;y+=line,i++){const e=Math.exp(-((((y-r.y)/r.h-centre)/(.16+.3*a))**2));part(i%2?late:sheet,0,y,w,line+.2/sy,i%2?move*e:-move*e*.3,y)}
  caption(r,.12);
 }else if(k===10){
  // A scrambled channel: every line is cut at a secret place and turned about.
  // The key fits in the middle, and there the title stands.
  const r=own(rows,{width:.86,height:.5}),line=Math.max(2/sy,r.em*.022),wide=r.w*1.03,x0=r.x-r.w*.015,reach=Math.min(r.h*(.18+.36*a),r.em*.7),top=r.y-reach,foot=r.y+r.h+reach,warm=dyed(0,accent),cool=dyed(1,accent2),open=.45+.08*(1-a);
  for(let y=top,i=0;y<foot;y+=line,i++){
   const v=Math.abs((y-r.y-r.h/2)/r.h),out=smooth((v-open)/.12),from=y<r.y||y>r.y+r.h?r.y+((y-r.y)%r.h+r.h)%r.h:y,cut=out?(hash(i+50)+t*.02*(i%2?1:-1)+1)%1*wide*out*(.25+.75*b):0;
   const img=out<.05?sheet:i%2?warm:cool;c.globalAlpha=out<.05?1:.8;
   part(img,x0+cut,from,wide-cut,line*.84,x0,y);if(cut)part(img,x0,from,cut,line*.84,x0+wide-cut,y);
  }
  c.globalAlpha=1;if(d.sub)G.sub(d,Math.min(.94,foot/h+.07),.1);
 }else{
  // A picture read with a wrong line width: every row starts a little late.
  const r=own(1,{height:.24,y:.5,width:n>12?.9:.8}),pitch=r.h*1.24,wide=Math.min(w*1.2,r.w*1.12),slope=(.12+.95*b)*(hash(5)<.5?-1:1),faint=dyed(0,accent),line=Math.max(1/sy,u*.0035),rowsN=Math.ceil(h/pitch/2)+1;
  const foot=d.sub?h*.86:h*.97;c.save();c.beginPath();c.rect(0,h*.03,w,foot-h*.03);c.clip();
  for(let j=-rowsN;j<=rowsN;j++){
   if(!j)continue;c.globalAlpha=(.2+.55*a)*(1-.1*Math.abs(j));
   for(let y=0;y<r.h;y+=line){
    const Y=r.y+j*pitch+y,late=((slope*(Y-r.y-(j>0?r.h:0))+t*u*.008*Math.sign(slope)*(j>0?1:-1))%wide+wide)%wide;
    for(let X=late-wide*2;X<w;X+=wide)if(X+wide>-r.x)part(faint,r.x,r.y+y,r.w,line+.3/sy,r.x+X,Y);
   }
  }
  c.restore();c.globalAlpha=1;whole();if(d.sub)G.sub(d,.935,.1);
 }
 c.restore();
}
