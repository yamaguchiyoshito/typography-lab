// Build the type and the optical field at the destination pixel density.
// Keep one reusable transparent surface for masks, shared by all three painters.
const opticalArt=(()=>{
 const tau=2*Math.PI;
 let layer;
 function surface(d){
  const ratio=Math.hypot(d.ctx.getTransform().a,d.ctx.getTransform().b)||1;
  const w=Math.ceil(d.w*ratio),h=Math.ceil(d.h*ratio);
  if(!layer)layer=document.createElement('canvas');
  if(layer.width!==w||layer.height!==h){layer.width=w;layer.height=h}
  const c=layer.getContext('2d');
  c.setTransform(w/d.w,0,0,h/d.h,0,0);
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  c.clearRect(0,0,d.w,d.h);
  return c;
 }
 function mixColor(l,r,f){
  const a=parseInt(l.slice(1),16),b=parseInt(r.slice(1),16);
  let value=0;
  for(const n of [0,8,16])value+=Math.round(((a>>n)&255)*(1-f)+((b>>n)&255)*f)<<n;
  return '#'+value.toString(16).padStart(6,'0');
 }
 // Direct layout by visible ink. Limit the zoom so that the whole title
 // stays in frame, including when a small phone is turned sideways.
 function block(d,c,opts){
  const {w,h,title}=d,{x=.5,y=.5,width=.85,height=.58,tracking=0,align='center',weight=d.weight,rows=1,color=d.ink,maxEm=Infinity}=opts;
  const zoom=d.size<1?Math.pow(d.size,.66):1+.085*(1-Math.exp(-3*(d.size-1)));
  const bw=width*w*zoom,bh=height*h*zoom;
  const left=x*w-bw*({left:0,center:.5,right:1})[align];
  const pair=rows>1?d.split(title):[title];
  const lines=(rows<=2||/[、，,。.!?]$/u.test(pair[0])?pair:d.wrap(title,rows)).filter(Boolean);
  if(!lines.length)lines.push(title);
  const base={ctx:c,tracking,align,weight,color};
  const em=Math.min(maxEm,...lines.map(s=>d.fit(s,left,0,bw,bh/lines.length,{...base,measure:true}).em));
  const measures=lines.map(s=>d.fit(s,left,0,bw,bh,{...base,measure:true,maxEm:em}));
  const inkHeight=measures.reduce((n,r)=>n+r.h,0);
  const gap=Math.min(em*(opts.gap??.10),bh*.065),heightSum=inkHeight+gap*(lines.length-1);
  let py=y*h-heightSum/2;
  const runs=lines.map((s,i)=>{
   const r=d.fit(s,left,py,bw,measures[i].h,{...base,maxEm:em});py+=r.h+gap;return r;
  });
  const l=Math.min(...runs.map(r=>r.x)),r=Math.max(...runs.map(r=>r.x+r.w));
  return {x:l,y:y*h-heightSum/2,w:r-l,h:heightSum,runs,em};
 }
 function sub(d,y,tracking=.08,opts={}){
  if(!d.sub)return;
  const {w,h,u}=d;
  return d.fit(d.sub,(opts.x??.11)*w,y*h-u*.032,(opts.width??.78)*w,u*.064,
   {tracking,weight:'500',maxEm:u*.043,color:d.ink,...opts});
 }
 function random(seed,n){
  const z=Math.sin(seed*.019+37.719*n+3.13)*43758.5453;
  return z-Math.floor(z);
 }
 // Both sides of the outline share the same stripe coordinates. Density and
 // phase change at the ink boundary to preserve legibility at a distance.
 function op(d){
  const {ctx:c,w,h,u,index:k,a,b,t,ink,bg}=d,mask=surface(d);
  const n=d.chars(d.title).length;
  const rows=n>15&&w/h<1.1?3:n>13||w<h&&n>3||k===1&&n>=6&&w/h<1.65?2:1;
  const r=block(d,mask,{rows,y:d.sub?.456:.5,width:.865,height:d.sub?.61:.72,tracking:.002,weight:d.weight,gap:.08});
  const spacing=Math.max(3.6,u/(20+38*a)),phase=.22*Math.sin(t*.63),cx=w*.5,cy=d.sub?h*.456:h*.5;
  function field(g,inside){
   g.save();
   if(inside)g.globalCompositeOperation='source-atop';
   g.strokeStyle=inside?bg:ink;
   const pitch=spacing,offset=pitch*(phase+(inside?.46:0));
   const strength=.58+.42*b;
   g.globalAlpha=inside?.68:.76;
   g.lineWidth=pitch*(inside?.24:.22);
   if(k===0){
    // A continuous sheaf of ribbons: one wave is pinched near the axis
    // and opens out again below the type.
    const bend=u*(inside?.12:.076)*strength;
    const points=80,steps=Math.ceil((w+4*bend)/pitch);
    g.beginPath();
    for(let i=0;i<steps;i++){
     const x=(i-steps*.5)*pitch+cx+offset;
     for(let j=0;j<=points;j++){
      const y=(j/points)*h,v=(y-cy)/u;
      const wave=Math.sin(6.15*v+(x-cx)*2.1/u+t*.39)*Math.cos(v*1.67);
      const dx=bend*(wave+Math.sin(12*v+.42+t*.25)*.26);
      if(j)g.lineTo(x+dx,y);else g.moveTo(x+dx,y);
     }
    }
    g.stroke();
   }else if(k===1){
    const radius=u*(.385+.072*b),x=cx+u*.06*Math.sin(.47*t);
    g.fillStyle=inside?bg:ink;
    for(let y=offset-pitch;y<h+pitch;y+=pitch){
     const span=Math.sqrt(Math.max(0,radius*radius-(y-cy)**2));
     const thin=pitch*(inside?.275:.15),thick=pitch*(inside?.095:.58)*strength;
     const bar=(l,len,size)=>{if(len>0)g.fillRect(l,y-size*.5,len,size)};
     bar(0,x-span,thin);bar(x-span,2*span,thick);bar(x+span,w-x-span,thin);
    }
   }else if(k===2){
    const len=Math.hypot(w,h);
    g.translate(cx,cy);
    g.lineWidth=pitch*(inside?.16:.17);g.globalAlpha=inside?.66:.79;
    for(let i=0;i<2;i++){
     g.save();g.rotate(-.64+i*(.102+.125*b+.035*Math.sin(.48*t))+(inside?.34:0));
     g.beginPath();
     for(let x=-len+offset;x<=len;x+=pitch){
      const bow=i?u*.14*strength*Math.sin((x/u)*3.2+t*.21):0;
      g.moveTo(x,-len);g.quadraticCurveTo(x+bow,0,x,len);
     }
     g.stroke();g.restore();
    }
   }else{
    // Off-centre foci create a moving band of closely spaced ellipses.
    const max=Math.hypot(w,h)*1.5;
    const focus=cx+u*.12*Math.sin(.38*t),q=.24+.32*b;
    g.lineWidth=pitch*(inside?.18:.205);g.globalAlpha=inside?.77:.92;
    g.beginPath();
    for(let rad=pitch+offset;rad<max;rad+=pitch){
     const x=focus+q*u*.19*Math.sin(rad*5/u+.5*t);
     g.moveTo(x+rad,cy);g.ellipse(x,cy,rad,rad*.85,0,0,tau);
    }
    g.stroke();
   }
   g.restore();
  }
  c.save();field(c,false);field(mask,true);c.drawImage(layer,0,0,w,h);
  if(d.sub){
   const y=Math.max(.825,(r.y+r.h)/h+.075),mark=sub(d,y,.055,{measure:true,weight:'700'});
   c.fillStyle=bg;
   c.fillRect(mark.x-u*.026,mark.y-u*.015,mark.w+u*.052,mark.h+u*.03);
   sub(d,y,.055,{weight:'700'});
  }
  c.restore();
 }
 function light(c,x,y,rx,ry,color,alpha){
  c.save();c.translate(x,y);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');
  c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 function cinema(d){
  const {ctx:c,w,h,u,index:k,a,b,t,bg,ink,accent=ink,seed}=d;
  const power=.32+.68*a,phase=Math.sin(.45*t+seed*.002);
  const focus=w*(.23+.54*b+.08*phase),middle=d.sub?.443:.5;
  const rows=d.chars(d.title).length>(w<h?5:14)?2:1;
  const paint=surface(d);
  c.save();
  if(k===0){
   const r=block(d,paint,{rows,y:middle,width:.77,height:.44,tracking:.21,maxEm:u*.20*Math.pow(d.size,.55)});
   const center=r.y+r.h*.62;
   light(c,focus,center,w*.71,u*.5,accent,power*.36);
   light(c,focus,center,w*.55,u*.086,ink,power*.25);
   light(c,focus,center,w*.47,u*.009,ink,power*.79);
   // The soft point and its reflection frame the brightest part of the line.
   light(c,focus,center,u*.025,u*.018,ink,.6*power);
   light(c,w-focus,center,u*.082,u*.03,accent,.19*power);
   const gleam=paint.createLinearGradient(0,0,w,0);
   gleam.addColorStop(0,mixColor(ink,bg,.25));
   gleam.addColorStop(focus/w,ink);gleam.addColorStop(1,mixColor(ink,bg,.23));
   paint.globalCompositeOperation='source-atop';paint.fillStyle=gleam;paint.fillRect(0,0,w,h);
   c.drawImage(layer,0,0,w,h);
   sub(d,Math.max(.67,(r.y+r.h)/h+.077),.16);
  }else if(k===1){
   const count=d.chars(d.title).length;
   const r=block(d,paint,{rows:count>14&&w<h?3:count>=5?2:1,y:middle,width:.86,height:.65,weight:'900',tracking:.005,gap:.064});
   paint.globalCompositeOperation='source-atop';
   // Each tier moves at a different speed, with all contours continuing
   // across the counters and spaces of the word.
   const horizon=r.y+r.h*(.23+.27*b);
   const sky=paint.createLinearGradient(0,r.y,0,r.y+r.h);
   sky.addColorStop(0,mixColor(ink,accent,.32));
   sky.addColorStop(.41,ink);sky.addColorStop(1,mixColor(ink,bg,.18));
   paint.fillStyle=sky;paint.fillRect(0,0,w,h);
   for(let i=0;i<4;i++){
    paint.beginPath();paint.moveTo(0,h);
    for(let j=0;j<=180;j++){
     const x=j*w/180,z=j/180*(10+i)+i*15+t*(.045+.032*i);
     const noise=Math.sin(z)+.39*Math.cos(3.21*z)+.21*Math.sin(8.4*z)+.12*Math.cos(21*z)+.05*Math.sin(39*z);
     paint.lineTo(x,horizon+r.h*(i*.128+.068*noise));
    }
    paint.lineTo(w,h);paint.closePath();
    paint.fillStyle=mixColor(mixColor(ink,accent,.18),bg,(.1+i*.145)*(.75+.32*power));paint.fill();
   }
   light(c,focus,horizon,.53*w,.4*u,accent,.13*power);
   c.drawImage(layer,0,0,w,h);
   sub(d,(r.y+r.h)/h+u*.075/h,.14);
  }else{
   const r=block(d,paint,{rows,y:middle,width:.80,height:.55,tracking:.007,weight:'700'});
   const scale=Math.hypot(c.getTransform().a,c.getTransform().b);
   const edge=Math.max(.85,Math.min(r.em*.027,u*.0055));
   light(c,focus,middle*h,w*.67,u*.57,accent,.28*power);
   // Draw a thin annulus around the actual vector ink, keeping counters dark.
   paint.globalCompositeOperation='source-in';
   const glow=paint.createLinearGradient(0,0,w,0);
   glow.addColorStop(0,mixColor(ink,accent,.66));glow.addColorStop(focus/w,ink);glow.addColorStop(1,mixColor(ink,accent,.66));
   paint.fillStyle=glow;paint.fillRect(0,0,w,h);
   c.shadowBlur=scale*Math.max(3,u*(.017+.027*a));c.shadowColor=accent;
   c.drawImage(layer,0,0,w,h);c.shadowBlur=0;
   for(let i=0;i<8;i++)c.drawImage(layer,Math.cos(i*tau/8)*edge,Math.sin(i*tau/8)*edge,w,h);
   paint.fillStyle=mixColor(bg,accent,.075);paint.fillRect(0,0,w,h);
   c.drawImage(layer,0,0,w,h);
   sub(d,Math.max(.72,(r.y+r.h)/h+.083),.19);
  }
  c.restore();
 }
 function glitch(d){
  const {ctx:c,w,h,u,index:k,ink,bg,accent=ink,accent2=ink,t,a,b,seed}=d;
  const src=surface(d),n=d.chars(d.title).length;
  const rows=w<h&&n>14?3:n>(k===1?4:w<h?5:14)?2:1;
  const r=block(d,src,{rows,y:d.sub?.455:.5,width:k===1?.745:.816,height:.59,
   x:k===1?.079:.5,align:k===1?'left':'center',tracking:.003,weight:d.weight,gap:.11});
  const sx=layer.width/w,sy=layer.height/h;
  const strip=(x,y,width,height,dx=0,dy=0)=>{
   if(width>0&&height>0)c.drawImage(layer,x*sx,y*sy,width*sx,height*sy,x+dx,y+dy,width,height);
  };
  const hash=i=>random(seed,i);
  // Fixed positions for this seed. Only the displacement breathes; the title
  // is never regenerated as a new random scatter at the frame rate.
  const beat=Math.sin(t*2.6+hash(4)*tau),q=.69+.31*beat,span=.28+.72*a;
  const line=r.runs[Math.floor(hash(13)*r.runs.length)];
  const shift=Math.min(line.em*.55,w*.088)*(.25+.75*b);
  c.save();c.drawImage(layer,0,0,w,h);
  if(k===0){
   const cy=line.y+line.h*(.39+.18*hash(53));
   for(let i=0;i<6+18*a;i++){
    const dh=Math.max(.8,line.h*(i===0?.083:.008+.02*hash(i+10)));
    const y=cy+(i===0?0:hash(i+8)-.5)*line.h*.72*span;
    const x=line.x+line.w*.45*hash(i+7),width=line.w*(.42+.23*hash(i+23));
    const step=shift*(i===0?1:hash(i+55)-.48)*q;
    c.fillStyle=bg;c.fillRect(x,y,width,dh);strip(x,y,width,dh,step);
   }
   src.globalCompositeOperation='source-in';src.fillStyle=accent;src.fillRect(0,0,w,h);
   strip(line.x,cy,line.w,line.h*.026,-shift*q*.83);
   sub(d,(r.y+r.h)/h+u*.083/h,.095,{x:Math.max(.06,(r.x+r.w)/w-.78),width:Math.min(.78,(r.x+r.w)/w-.06),align:'right'});
  }else if(k===1){
   const x0=line.x+line.w*(.59+.22*hash(71)),y0=line.y+line.h*.5;
   const unit=Math.max(1.6,Math.min(line.w*.022,line.h*.046));
   for(let j=0;j<2;j++){
    for(let i=0;i<38+64*a;i++){
     const key=i*17+j*87;
     const x=x0+Math.round((hash(key)-.5)*line.w*.47*span/unit)*unit;
     const y=y0+Math.round((hash(key+1)-.5)*line.h*1.08/unit)*unit;
     const width=unit*(1+Math.floor(4*hash(key+2)));
     const dx=shift*(hash(key+4)*1.83-.38)*(.54+q),dy=(hash(key+3)-.5)*shift*1.38;
     if(!j){c.globalAlpha=.73;c.fillStyle=bg;c.fillRect(x,y,width,unit)}
     c.globalAlpha=j?.58:.98;strip(x,y,width,unit,dx,dy);
    }
    src.globalCompositeOperation='source-in';src.fillStyle=accent;src.fillRect(0,0,w,h);
   }
   c.globalAlpha=1;sub(d,(r.y+r.h)/h+u*.087/h,.035,{x:.079,width:.78,align:'left'});
  }else{
   const ax=line.x+line.w*(.37+.25*hash(91)),width=line.w*(.22+.38*a);
   const y=line.y-line.em*.075,height=line.h+line.em*.15;
   c.fillStyle=bg;c.fillRect(ax-width/2,y,width,height);
   for(const [sign,color] of [[-1,accent],[1,accent2],[0,ink]]){
    src.globalCompositeOperation='source-in';src.fillStyle=color;src.fillRect(0,0,w,h);
    const dx=sign*shift*(.25+.32*q);
    c.globalAlpha=sign?.84:1;
    strip(ax-width/2,y,width,height,dx,sign*shift*.08);
    if(sign){
     c.globalAlpha=.58;strip(ax-width/2,y+height*.39,width,height*.09,dx*2.15,sign*shift*.11);
    }
   }
   sub(d,(r.y+r.h)/h+u*.102/h,.16);
  }
  c.restore();
 }
 return {op,cinema,glitch,surface,block,sub,random};
})();
function paintOp(d){opticalArt.op(d)}
function paintCinematic(d){opticalArt.cinema(d)}
function paintGlitch(d){d.index<3?opticalArt.glitch(d):paintGlitchFaults(d,d.index-3)}
