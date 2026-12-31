// Poster lettering is measured in the destination context. Only the warped
// and deliberately pixelated impressions need an intermediate print.
function posterTools(d){
 const {ctx:c,fit,u,ink,sub}=d;
 const zoom=Math.min(1.1,.66+.32*d.size);
 function polygon(fill,...points){
  c.beginPath();
  for(const [i,[x,y]] of points.entries())i?c.lineTo(x,y):c.moveTo(x,y);
  c.closePath();c.fillStyle=fill;c.fill();
 }
 function line(color,width,...points){
  c.beginPath();c.lineWidth=width;c.strokeStyle=color;
  for(const [i,[x,y]] of points.entries())i?c.lineTo(x,y):c.moveTo(x,y);
  c.stroke();
 }
 function disc(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
 function caption(x,y,w,h,opts={}){
  if(!sub)return;
  const n=d.chars(sub).length*u*.035>w*1.65?2:1;
  const rows=d.wrap(sub,n);
  rows.forEach((s,i)=>fit(s,x,y+h*i/rows.length,w,h*.80/rows.length,{maxEm:.043*u,weight:'400',tracking:.08,...opts}));
 }
 // Proportional advances, with the same scale factor used for the
 // physical positions of the rays and the lettering they connect.
 function cells(text,growth=0){
  const chars=d.chars(text);
  const parts=chars.map((ch,i)=>{
   const f=(i+.5)/chars.length,scale=1+growth*(f-.5);
   const latin=/^[\p{Script=Latin}\p{P}0-9]$/u.test(ch);
   const box=fit(ch,0,0,256,100,{measure:true});
   const advance=!ch.trim()?.41:latin?Math.min(1.36,Math.max(.35,box.w/100+.09)):1.07;
   return {ch,advance:advance*scale};
  });
  const total=parts.reduce((sum,p)=>sum+p.advance,0);
  let pos=0;
  return parts.map(p=>{
   const start=pos;pos+=p.advance/total;
   return {...p,left:start,center:(start+pos)/2,right:pos};
  });
 }
 function letter(ch,x,y,width,height,color){
  if(!ch.trim())return;
  if(/^[\p{Script=Latin}\p{P}\d]$/u.test(ch)){
   // Keep commas, lower-case x-heights and descenders at type scale.
   const box=fit(ch,0,0,256,256,{maxEm:100,measure:true});
   const em=Math.min(height*1.07,width*100/Math.max(1,box.w));
   const baseline=y+em*.34;
   fit(ch,x-width/2,baseline-(box.baseline-box.y)*em/100,width,height,
    {maxEm:em,color,valign:'top'});
  }else fit(ch,x-width/2,y-height/2,width,height,{color});
 }
 function stretch(text,x,y,w,h,opts={}){
  const m=fit(text,0,0,w,h,{...opts,measure:true});
  if(!m.w||!m.h)return;
  const target=opts.ctx||c;
  target.save();target.translate(x,y);target.scale(w/m.w,h/m.h);
  fit(text,0,0,m.w,m.h,opts);target.restore();
 }
 return {zoom,polygon,line,disc,caption,cells,letter,stretch};
}

function paintConstructivism(d){
 const {ctx:c,w,h,u,title,ink,bg,accent,accent2,index,a,b,fit}=d;
 const {zoom,polygon,line,caption,cells,letter}=posterTools(d);
 const cap=d.sub?.087*u:0;
 const space=w-cap,dir=index===2?1:-1;
 const angle=dir*Math.atan2(h,space)*(index===0?.77:index===1?.39:.57);
 const cos=Math.cos(angle),sin=Math.abs(Math.sin(angle));
 const end=u*(.27+a*.195),head=Math.min(u*.34,w*.29)*(.85+.19*b);
 const span=Math.min((space*.96-end*sin)/cos,(h*.94-end*cos)/sin);
 const lead=d.chars(title)[0],rest=title.slice(lead.length).trim();
 const offset=index===2?cap:0;
 c.save();c.translate(offset+space/2,h/2);c.rotate(angle);
 const l=-span*.5,r=span*.5,p=l+head*.95,start=p+(r-p)*.04;
 const edge=end*.49,tip=.051*u;
 const far=w+h,depth=tip+(edge-tip)*(far-p)/(r-p);
 const cone=()=>polygon(accent,[p,-tip],[far,-depth],[far,depth],[p,tip]);
 if(index===0){
  // A giant initial feeds a cone that exits the frame. The fine outer
  // rules are continuations of its two edges.
  cone();
  for(const k of [-1,1])line(ink,.008*u,[p,k*(tip+.028*u)],[far,k*(depth+.048*u)]);
  fit(lead,l,-head*.6,head*.89,head*1.2,{maxEm:u*.44*zoom});
 }else if(index===1){
  // Counterposed slices grow in opposite directions.
  for(let i=0;i<8;i++){
   const y=far*i*.064;
   polygon(i%2?accent2:accent,[r,0],[-far,y*.68-far*.45],[-far,(y+far*.04)*.68-far*.45]);
  }
  polygon(ink,[-far,-far*.24],[r,0],[-far,far*.22]);
  cone();
  fit(lead,l,-head*.44,head*.82,head*.88,{color:bg});
 }else{
  polygon(ink,[l-u*.02,-far],[p,-far],[p,far],[l-u*.02,far]);
  cone();
  line(ink,u*.024,[p,tip+.04*u],[far,depth+.08*u]);
  fit(lead,l+head*.03,-head*.57,head*.81,head*1.14,{color:bg});
 }
 if(rest){
  const parts=cells(rest,.19+(d.chars(rest).length>12?.58:1.02)*b),available=r-start;
  for(const z of parts){
   if(!z.ch.trim())continue;
   const x=start+z.center*available,slot=(z.right-z.left)*available;
   const ht=Math.min((tip+(edge-tip)*z.left)*1.74,slot*1.85)*zoom;
   letter(z.ch,x,0,slot*.94,ht,ink);
  }
 }else{
  // A one-letter message still has a direction: a larger impression
  // at the mouth of the cone, paired with its source.
  const side=Math.min(r-p,end)*(.45+.34*b)*zoom;
  fit(lead,r-side,-side/2,side,side,{color:ink});
 }
 c.restore();
 if(cap){
  c.save();c.translate(index===2?0:w-cap,h);c.rotate(-Math.PI/2);
  c.fillStyle=ink;c.fillRect(0,0,h,cap);
  caption(.06*h,.19*cap,.88*h,.78*cap,{color:bg});c.restore();
 }
}

function paintDeco(d){
 const {ctx:c,w,h,u,title,ink,bg,accent,accent2,index,a,b,sub,fit}=d;
 const {zoom,polygon,line,disc,cells,caption,letter}=posterTools(d);
 const rim=u*.052,foot=sub?.102*u:0,base=h-foot-rim;
 const titleW=Math.min(w-2*rim,w*(.72+.19*b)*zoom);
 const intro=cells(title),x0=(w-titleW)/2;
 const vanish=[w*(index===1?.78:.44+b*.12),index===1?h*(.57+.23*a):h*(.12+.24*a)];
 const [vx,vy]=vanish;
 const thickness=Math.min(h*.24,titleW/(intro.length*.85));
 const y=index===1?rim+thickness:base-thickness;
 const gradient=c.createLinearGradient(0,vy,0,y);
 gradient.addColorStop(0,accent2);gradient.addColorStop(1,bg);
 c.save();
 if(index<2){
  // The vanishing point, type advances and rail ends share paper space.
  const dir=index===0?1:-1;
  polygon(gradient,[0,vy],[w,vy],[w,y],[0,y]);
  const spread=.38+.60*b;
  const anchors=[0,...intro.map(p=>p.right)].map(f=>x0+f*titleW);
  for(let i=0;i<anchors.length;i++){
   const x=anchors[i],ext=dir*(i%2?.011:.023)*u*spread;
   polygon(i%3?ink:accent,vanish,[x-ext,y],[x+ext,y]);
  }
  if(index===0){
   // The horizon is cut by a low sun. Unequal sleeper spacing gives
   // the rails depth even when printed in one colour.
   const r=Math.min(vy*.74,u*.105);
   c.beginPath();c.arc(vx,vy,r,Math.PI,Math.PI*2);c.fillStyle=accent;c.fill();
   for(let i=1;i<12;i++){
    const f=(i/12)**2,cy=vy+(y-vy)*f;
    line(bg,.002*u+.009*u*f,[vx+(x0-vx)*f,cy],[vx+(w-x0-vx)*f,cy]);
   }
  }else{
   const corner=[w,vy+h*.08];
   polygon(accent2,[0,base],vanish,corner,[w,base]);
   for(let i=0;i<4;i++){
    const left=(i/4)**.78*w*.68;
    polygon(i%2?bg:accent,vanish,[left,base],[left+(.065+.22*b)*w/(i+1),base]);
   }
   disc(vx,vy,.035*u,ink);
  }
  const center=y+(index===0?1:-1)*thickness*.57;
  for(const z of intro){
   if(!z.ch.trim())continue;
   const x=x0+titleW*z.center,span=titleW*(z.right-z.left);
   letter(z.ch,x,center,span*.94,thickness*.86,index===1&&x>vx?accent:ink);
  }
 }else{
  // Fan leaves meet at the same pivot. Their outer contour determines
  // the changing height and tilt of each character on the stage.
  const arch=t=>y-4*t*(1-t)*Math.min((y-vy)*.60,h*(.06+.16*b));
  const g=c.createLinearGradient(0,vy,0,y);
  g.addColorStop(0,bg);g.addColorStop(1,accent2);
  const segments=Math.max(intro.length,7);
  for(let i=0;i<segments;i++){
   const t=i/segments,s=(i+1)/segments;
   const l=[x0+t*titleW,arch(t)],r=[x0+s*titleW,arch(s)];
   polygon(i%2?g:accent2,vanish,l,r);
   line(accent,u*.004,vanish,l,r);
  }
  disc(vx,vy,u*.031,accent);
  for(const z of intro){
   if(!z.ch.trim())continue;
   const x=x0+z.center*titleW,span=(z.right-z.left)*titleW;
   c.save();c.translate(x,arch(z.center)+thickness*.56);
   c.rotate((z.center-.5)*(.25+.42*b));
   letter(z.ch,0,0,span*.84,thickness*.86,ink);c.restore();
  }
 }
 if(sub){
  line(accent,.0025*u,[rim,base+.016*u],[w-rim,base+.016*u]);
  caption(rim,base+.035*u,w-2*rim,foot*.80,{tracking:.19});
 }
 c.restore();
}

// Two shaped runs share a continuous edge. Printing one backing-pixel
// column at a time preserves the original counters and script shaping.
function paintPsychedelic(d){
 const {ctx:c,w,h,u,title,sub,ink,accent,accent2,a,b,index}=d;
 const {stretch,polygon,caption,zoom}=posterTools(d);
 const split=d.split(title),rows=split.length===1?[title,title]:split;
 const scale=Math.min(1,zoom),wide=w*.87*scale;
 const cap=sub?u*.10:0,cy=(h-cap)*.5;
 const depth=Math.min((h-cap)*.40,w*.60)*scale;
 const x0=(w-wide)*.5,mid=t=>cy+depth*(.07+.29*a)*(
   index===0?Math.sin((t*2.6-.22)*Math.PI):
   index===1?Math.sin((t*2-.99)*Math.PI)*Math.sin(t*Math.PI)*1.4:
   Math.cos((t*2)*Math.PI));
 const outer=t=>depth*(index===0?.91+.085*Math.sin(Math.PI*(2.6*t-.22)):
    index===1?.79+.22*Math.sin(2*t*Math.PI)**2:
    .75+.29*Math.sin(Math.PI*t)**.61);
 const gap=depth*(.048+.20*b);
 // Embed a chromatic seam between the impressions and run displaced
 // contours along the outside. All three follow the same coordinate map.
 function band(lo,hi,color){
  const points=[];
  for(let i=0;i<=120;i++){const t=i/120;points.push([x0+t*wide,lo(t)])}
  for(let i=120;i>=0;i--){const t=i/120;points.push([x0+t*wide,hi(t)])}
  polygon(color,...points);
 }
 c.save();
 band(t=>mid(t)-gap*.54,t=>mid(t)+gap*.54,accent);
 for(const sign of [-1,1]){
  const rim=t=>cy+sign*outer(t);
  band(t=>rim(t)+sign*depth*.044,t=>rim(t)+sign*depth*.115,accent2);
  if(index!==1)band(t=>rim(t)+sign*depth*.138,t=>rim(t)+sign*depth*.158,accent);
 }
 const transform=c.getTransform(),ratio=Math.max(1,Math.hypot(transform.a,transform.b));
 const cols=Math.max(2,Math.round(wide*ratio)),dx=wide/cols;
 const buffer=document.createElement('canvas');
 buffer.width=Math.min(cols,4096);buffer.height=Math.min(2048,Math.max(4,Math.round(depth*ratio*1.4)));
 const print=buffer.getContext('2d');
 for(let k=0;k<2;k++){
  print.clearRect(0,0,buffer.width,buffer.height);
  stretch(rows[k],0,0,buffer.width,buffer.height,{ctx:print,color:ink,tracking:.025});
  for(let x=0;x<cols;x++){
   const t=(x+.5)/cols,y=mid(t),radius=outer(t);
   const top=k?y+gap:cy-radius,bottom=k?cy+radius:y-gap;
   c.drawImage(buffer,Math.floor(t*buffer.width),0,1,buffer.height,x0+x*dx,top,dx+.25/ratio,bottom-top);
  }
 }
 if(index===1){
  // Paired counter-rotating scrolls occupy the open ends of the seam.
  for(const sign of [-1,1]){
   const r=Math.min(x0*.8,depth*.15);
   c.beginPath();c.strokeStyle=accent;c.lineWidth=r*.18;
   for(let k=0;k<100;k++){
    const p=1-k/100,angle=(k/99)*3.6*Math.PI;
    c.lineTo(w*.5+sign*(wide*.5+r*.8-r*p*Math.cos(angle)),cy+sign*r*p*Math.sin(angle));
   }
   c.stroke();
  }
 }
 caption(.08*w,h-cap,.84*w,cap*.88);
 c.restore();
}

function paintNewWave(d){
 const {ctx:c,w,h,u,title,sub,ink,accent,accent2,a,b,index,fit}=d;
 const {caption,zoom,polygon,disc,cells,line,stretch}=posterTools(d);
 const step=u*(.009+.021*b),angle=.105+a*.46;
 const end=h-(sub?.115:.054)*u;
 const field=Math.min(1,zoom);
 const span=w*.87*field;
 // A screened wedge graduates from nearly continuous ink to isolated
 // dots. The second print keeps the same plate angle as the screen.
 function screen(width,height,color,reverse=false){
  c.save();c.beginPath();c.rect(-width/2,-height/2,width,height);c.clip();
  c.fillStyle=color;
  for(let j=0;j<Math.ceil(height/step)+1;j++){
   c.beginPath();
   for(let i=0;i<Math.ceil(width/step)+1;i++){
    const x=(i+.5*(j%2))*step-width/2,y=j*step-height/2;
    const f=reverse?.5-x/width:.5+x/width;
    const r=step*(.08+.58*Math.max(0,f));
    c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2);
   }
   c.fill();
  }
  c.restore();
 }
 c.save();
 if(index===0){
  const cx=w*.43,cy=end*.38,r=Math.min(w*.325,end*.285);
  c.save();c.translate(cx,cy);c.rotate(-angle);
  screen(2.12*r,r*1.54,accent);
  polygon(accent2,[-1.2*r,-.73*r],[-.32*r,-.73*r],[-.32*r,-.64*r],[-1.2*r,-.64*r]);c.restore();
  const parts=cells(title);
  c.beginPath();
  const path=t=>{
   const theta=angle*2+t*Math.PI*1.50;
   const radius=r*(.48+.55*t);
   return [cx+radius*Math.cos(theta),cy+radius*Math.sin(theta),theta];
  };
  for(let i=0;i<=200;i++){const [x,y]=path(i/200);c.lineTo(x,y)}
  c.strokeStyle=ink;c.lineWidth=u*.0015;c.stroke();
  disc(cx,cy,r*.073,accent2);
  for(const z of parts){
   if(!z.ch.trim())continue;
   const [x,y,theta]=path(z.center);
   const side=Math.min(r*.52,r*(z.right-z.left)*3.6*(.52+.52*z.center))*field;
   c.save();c.translate(x,y);c.rotate(theta+Math.PI/2);
   fit(z.ch,-side*.5,-side*.5,side,side);c.restore();
  }
  fit(title,w*.94-span,end*.747,span,end*.23,{align:'right',tracking:-.038});
 }else if(index===1){
  const origin=end*.335;
  polygon(accent2,[0,origin*.54],[w*.72,0],[w*.45,origin*.85],[0,origin*1.35]);
  c.save();c.translate(w*.5,origin);c.rotate(-angle);
  screen(w*1.16,end*.40,accent,true);
  const length=Math.min(span,(end*.57-u*.20)/Math.sin(angle));
  line(ink,.003*u,[-length*.5,u*.128],[length*.5,u*.128]);
  fit(title,-length*.49,-u*.105,length*.98,u*.21,{tracking:.15});c.restore();
  const rows=d.chars(title).length>10?d.split(title):[title];
  const rowH=end*(rows.length===1?.295:.17);
  rows.forEach((s,i)=>fit(s,w*.045,end-(rows.length-i)*rowH,span,rowH*.91,{align:'left',tracking:-.035}));
 }else{
  const cx=.5*w,cy=end*.362;
  c.save();c.translate(cx,cy);c.rotate(angle);
  const width=Math.min(span,(end*.61-u*.20)/Math.sin(angle));
  c.save();c.globalAlpha=.76;
  screen(width*1.21,.51*u,accent2);c.restore();
  const print=document.createElement('canvas');
  print.width=Math.max(26,d.chars(title).length*16,Math.round(width*3/step));print.height=Math.max(18,Math.round(.74*u/step));
  stretch(title,0,0,print.width,print.height,{ctx:print.getContext('2d'),tracking:.12,color:ink});
  c.imageSmoothingEnabled=false;
  c.drawImage(print,-width/2,-u*.119,width,u*.238);
  c.restore();
  c.save();c.globalAlpha=.57;
  for(let j=0;j<7;j++){
   const x=w*(.04+.085*j);
   polygon(accent,[x,0],[x+.04*w,0],[x+.37*w,end*.78],[x+.33*w,end*.78]);
  }
  c.restore();
  fit(title,w*.053,end*.67,span,end*.31,{align:'left',tracking:-.035});
 }
 if(sub)caption(.055*w,end+u*.019,.89*w,u*.087,{align:index===0?'right':'left'});
 c.restore();
}
