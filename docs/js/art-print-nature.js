// Three approaches to negative space, spot colour and organic contours.
function natureRows(d,text,count) {
 if(count<=1||!text)return [text];
 const rows=count===2?d.split(text):d.wrap(text,count);
 return rows?.length?rows:[text];
}
function natureCaption(d,align='center',y=.885,x=.072,width=.856) {
 if(!d.sub)return;
 const {w,h,u}=d;
 const rows=natureRows(d,d.sub,d.chars(d.sub).length*u*.043>w*width?2:1);
 const line=Math.min(u*.049,h*.095/rows.length);
 rows.forEach((row,i)=>d.fit(row,x*w,y*h+i*line,w*width,line*.87,
  {weight:'400',align,tracking:.065,maxEm:u*.041}));
}
function paintJapanese(d) {
 const {ctx:c,w,h,u,title,sub,ink,accent,size,a,b,index}=d;
 const zoom=Math.min(1.35,.62+size*.38),end=sub?.815:.91;
 const chars=d.chars(title),latin=/^[\p{Script=Latin}\s\p{P}\d]+$/u.test(title);
 if(!index){
  // One large form, followed by a quiet line on its optical baseline.
  // Keep an entire Roman word as the initial to preserve its shape.
  const lead=latin?title.split(/\s+/)[0]:chars[0]||'';
  const rest=title.slice(lead.length).trim(),large=rest?.47:.82;
  // The room left on the page scales with the slider too, so that a full
  // page still responds to it.
  const room=.76+.24*a,em=Math.min(u*(.34+a*.24)*zoom,h*(rest&&sub?.41:.56)*room);
  const center=(.50-b*.12)*h,rows=rest?natureRows(d,rest,rest.length>10?2:1):[];
  const lineH=Math.min(u*.085*zoom,w*.105);
  const vertical=w<h*1.08;
  const measure=d.fit(lead,0,0,w*(vertical?.8:large)*room,em,{measure:true});
  const gap=u*(.04+.05*b);
  const runWidth=Math.min(w*.38,Math.max(0,...rows.map(row=>d.fit(row,0,0,w*.38,lineH*.91,{measure:true,tracking:.09}).w)));
  const x=(w-measure.w-(rest&&!vertical?gap+runWidth:0))*.5;
  const y=center-measure.h*.5-(vertical&&rest?lineH*.52*rows.length:0);
  const mark=d.fit(lead,x,y,measure.w,measure.h,{align:'left'});
  rows.forEach((row,i)=>{
   const ry=vertical?y+mark.h+gap+i*lineH:y+mark.h-(rows.length-i)*lineH;
   d.fit(row,vertical?.09*w:x+mark.w+gap,ry,vertical?.82*w:runWidth,lineH*.91,
    {tracking:.09,align:vertical?'center':'left',weight:'400'});
  });
  natureCaption(d);
 }else if(index===1){
  // Staggered vertical columns read right to left. Latin runs turn as units.
  const rows=natureRows(d,title,chars.length>18&&!latin?3:2);
  const center=w*(rows.length>1?.59:.47+.12*b),span=Math.min(w*(.21+.11*b),u*(.24+.19*b));
  const top=h*.092,range=end*h-top;
  rows.forEach((row,j)=>{
   const f=rows.length===1?0:j/(rows.length-1);
   const x=center+(rows.length===1?0:(.5-f)*span);
   const hh=range*(rows.length===1?.77+.2*a:.49+.23*a),y=top+(range-hh)*(rows.length===1?.5:f);
   const list=d.chars(row),cap=Math.min(u*(.135+.09*a)*zoom,span*.73)*(1-f*.16);
   if(latin){
    c.save();c.translate(x,y);c.rotate(Math.PI/2);
    d.fit(row,0,-cap/2,hh,cap,{tracking:.038,maxEm:cap});c.restore();
   }else{
    const step=Math.min(hh/list.length,cap*1.23);
    const start=y+(hh-step*list.length)*(rows.length===1?.5:f);
    for(const [i,ch] of list.entries()){
     if(!ch.trim())continue;
     c.save();c.translate(x,start+step*(i+.5));
     if(/[ー〜―…（）「」]/.test(ch))c.rotate(Math.PI/2);
     d.fit(ch,-step*.397,-step*.397,step*.794,step*.794,{maxEm:step*.86});
     c.restore();
    }
   }
  });
  natureCaption(d,'left');
 }else{
  // The outside edge stays registered across media and across line lengths.
  const n=chars.length>16?3:2,rows=natureRows(d,title,chars.length>5?n:1);
  const width=w*Math.min(.83,(.49+a*.22)*zoom);
  const line=Math.min(u*(.17+.15*a)*zoom,h*.56/rows.length);
  const right=w*.931,foot=h*((sub?.71:.79)+b*.13);
  let y=foot;
  for(const row of rows.slice().reverse()){
   const r=d.fit(row,right-width,y-line,width,line,{valign:'bottom',align:'right',weight:'900',tracking:-.035,maxEm:line});
   y-=r.h+u*.031;
  }
  c.save();c.fillStyle=accent||ink;
  c.fillRect(right-u*.044,y-u*.062,u*.044,u*.009);c.restore();
  natureCaption(d,'right',.84,.12,.811);
 }
}

// A plate is one repeatable screen. Its angle, pinholes and position stay
// registered across the whole sheet; no per-frame noise is introduced.
const risoScreens=new Map();
function risoScreen(d,color,coverage,angle){
 const {ctx:c,u,seed}=d;
 const key=[color,coverage,angle,seed].join(':');
 let tile=risoScreens.get(key);
 if(!tile){
  tile=document.createElement('canvas');tile.width=tile.height=192;
  const tc=tile.getContext('2d'),im=tc.createImageData(192,192),p=im.data;
  tc.fillStyle=color;tc.fillRect(0,0,1,1);
  const rgb=tc.getImageData(0,0,1,1).data;
  let s=(seed|0)+47;
  const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
  for(let y=0;y<192;y++)for(let x=0;x<192;x++){
   const i=4*(192*y+x),grain=rnd()-.5;
   const mesh=.5+.25*(Math.cos(x*Math.PI/4)+Math.cos(y*Math.PI/4));
   const tint=Math.min(1,Math.max(.03,.52+(coverage-mesh+grain*.16)*7));
   for(let k=0;k<3;k++)p[i+k]=rgb[k]+grain*14;
   p[i+3]=(rnd()<.004?.24:.97+grain*.12)*tint*255;
  }
  tc.putImageData(im,0,0);
  if(risoScreens.size>=9)risoScreens.delete(risoScreens.keys().next().value);
  risoScreens.set(key,tile);
 }
 const p=c.createPattern(tile,'repeat');
 p.setTransform(new DOMMatrix().rotate(angle).scale(Math.max(.18,u*(.00068+.00049*d.b))));
 return p;
}
function paintRiso(d) {
 const {ctx:c,w,h,u,ink,bg,accent,title,sub,size,a,b,index}=d;
 const warm=accent||'#ff4538',light=parseInt(bg.slice(1,3),16)*.3+parseInt(bg.slice(3,5),16)*.59+parseInt(bg.slice(5),16)*.11>135;
 const zoom=Math.min(1,.74+.22*size),top=h*.067,area=h*(sub?.733:.866);
 const dry=risoScreen(d,ink,.985,15),spot=risoScreen(d,warm,.76+a*.13,-30);
 const chars=d.chars(title),shift=(.004+.019*b)*u;
 c.save();c.globalCompositeOperation=light?'multiply':'screen';
 if(index===0){
  const count=chars.length>12&&w<h?3:2;
  const rows=natureRows(d,title,count);
  const radius=Math.min(u*(.338+.132*a),area*.49,w*.456);
  c.fillStyle=spot;c.beginPath();c.arc(w*.949-radius+shift*.25,top+area*.5,radius,0,2*Math.PI);c.fill();
  const line=area/rows.length;
  for(const [i,row] of rows.entries()){
   const first=!i,available=w*(rows.length===1?.87:chars.length>8?.855:.698)*zoom;
   const x=first?w*.049:w*.951-available;
   const y=top+i*line;
   const opts={align:first?'left':'right',color:dry,weight:d.weight,tracking:-.04};
   const box=d.fit(row,x,y,available,line*.902,{...opts,measure:true});
   // A moderate vertical pull gives wide Roman words poster proportions.
   const pull=Math.min(1.4,line*.90/Math.max(1,box.h)),mid=y+line*.45;
   c.save();c.translate(0,mid*(1-pull));c.scale(1,pull);
   d.fit(row,x,y,available,line*.902,opts);c.restore();
  }
 }else if(index===1){
  const rows=natureRows(d,title,chars.length>12&&w<h?3:2),line=area/rows.length;
  for(let plate=0;plate<2;plate++){
   c.save();c.translate(w*.5+shift*(plate?1:-1),top+area*.5+shift*(plate?1:-1));
   const angle=(plate?-1:1)*(.07+.14*a)*Math.min(w/area,area/w,1);
   c.rotate(angle);
   for(let i=0;i<rows.length;i++){
    const cut=(i%2?-1:1)*(plate?1:-1)*.042*w;
    d.fit(rows[i],-.37*w*zoom+cut,(i-rows.length*.5)*line+line*.085,.74*w*zoom,line*.83,
     {weight:d.weight,color:plate?dry:spot,tracking:-.045});
   }
   c.restore();
  }
 }else{
  const n=chars.length;
  let cols=1,best=-Infinity;
  for(let j=1;j<=n;j++){
   const r=Math.ceil(n/j),ratio=w*.87*r/(j*area);
   const score=-Math.abs(Math.log(ratio))-1.23*(j*r-n)/n;
   if(score>best){best=score;cols=j}
  }
  const rows=Math.ceil(n/cols),gw=w*.884/cols,gh=area/rows;
  const pad=Math.min(gw,gh)*(.01+.035*b),cell=Math.min(gw,gh);
  for(const [i,ch] of chars.entries()){
   const row=Math.floor(i/cols),col=i%cols,x=w*.058+col*gw,y=top+row*gh;
   if(!ch.trim())continue;
   const positive=(row+col)%2===0;
   c.fillStyle=positive?spot:dry;c.fillRect(x+pad,y+pad,gw-2*pad,gh-2*pad);
   const q=cell*(.10+.065*a);
   c.save();c.globalCompositeOperation='source-over';
   const opts={weight:d.weight,maxEm:cell*zoom};
   d.fit(ch,x+q+shift*.28,y+q-shift*.22,gw-2*q,gh-2*q,{...opts,color:bg});
   c.globalAlpha=.88;
   d.fit(ch,x+q-cell*.034,y+q+cell*.032,gw-2*q,gh-2*q,{...opts,color:positive?dry:spot});
   c.restore();
  }
 }
 c.restore();natureCaption(d,'left',.86,.058,.885);
}

// Trace the actual ink silhouette, including enclosed counters. A two-pass
// chamfer field softens hard corners as the lines travel away from the text.
let natureFieldCache;
function natureContours(d,draw) {
 const {ctx:c,w,h,u,seed,title,sub,a,b,bg,ink,font,weight,size}=d;
 // Trace a small page at a finer scale than it is shown, or the finest lines
 // the grid can hold would decide their distance instead of the slider.
 const scale=Math.min(Math.max(Math.hypot(c.getTransform().a,c.getTransform().b)||1,420/u),2000/Math.max(w,h));
 const width=Math.max(1,Math.round(w*scale)),height=Math.max(1,Math.round(h*scale));
 const key=JSON.stringify([width,height,w,h,seed,title,sub,a,b,bg,ink,font,weight,size]);
 if(natureFieldCache?.key===key){c.drawImage(natureFieldCache.cv,0,0,w,h);return}
 const cv=document.createElement('canvas');cv.width=width;cv.height=height;
 const g=cv.getContext('2d',{willReadFrequently:true});g.scale(scale,scale);draw(g);
 const img=g.getImageData(0,0,width,height),p=img.data,n=width*height,dist=new Float32Array(n);
 for(let i=0;i<n;i++)dist[i]=p[i*4+3]>90?0:1e5;
 for(let pass=0;pass<2;pass++){
  const s=pass?-1:1,dy=s*width;
  for(let y=0;y<height;y++)for(let x=0,i=pass?n-1-y*width:y*width;x<width;x++,i+=s){
   let v=dist[i];if(!v)continue;
   if(x)v=Math.min(v,dist[i-s]+1);
   if(y){
    v=Math.min(v,dist[i-dy]+1);
    if(x)v=Math.min(v,dist[i-dy-s]+1.414);
    if(x<width-1)v=Math.min(v,dist[i-dy+s]+1.414);
   }
   dist[i]=v;
  }
 }
 const period=Math.max(4.2,u*scale*(.010+.009*b)),off=seed%113;
 // Smooth the eight directions of the chamfer grid before tracing the
 // outer folds. Preserve the original distance next to each stroke.
 const smooth=dist.slice(),radius=Math.max(1,Math.round(period*1.22));
 const line=new Float32Array(Math.max(width,height)+2*radius);
 function blur(length,lines,dx,dy){
  for(let j=0;j<lines;j++){
   const start=j*dy;
   for(let i=0;i<length;i++)line[radius+i]=smooth[start+i*dx];
   line.fill(line[radius],0,radius);line.fill(line[length+radius-1],length+radius);
   let sum=0;
   for(let i=0;i<2*radius;i++)sum+=line[i];
   for(let i=0;i<length;i++){
    sum+=line[i+2*radius];smooth[start+i*dx]=sum/(2*radius+1);sum-=line[i];
   }
  }
 }
 blur(width,height,1,width);blur(height,width,width,1);
 blur(width,height,1,width);blur(height,width,width,1);

 for(let y=0,i=0;y<height;y++){
  const sy=y/height;
  for(let x=0;x<width;x++,i++){
   const t=(dist[i]+(smooth[i]-dist[i])*Math.min(1,dist[i]/(2*period)))/period,sx=x/width;
   const q=t+Math.min(1,t*.112)*(Math.sin(sx*16+sy*4+off)*1.1+Math.sin(sy*15-sx*9)*.73);
   const wave=Math.sin(sx*11-sy*5+q*.144);
   const line=Math.max(0,Math.min(1,(.088+.043*wave-Math.abs(q-Math.round(q)))*period+.5));
   const fade=sub?Math.min(1,Math.max(0,(.86-sy)*13)):1;
   p[i*4]=p[i*4+1]=p[i*4+2]=0;
   p[i*4+3]=q<.56?0:line*(142+wave*52)*fade;
  }
 }
 g.putImageData(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=ink;g.fillRect(0,0,w,h);
 natureFieldCache={key,cv};c.drawImage(cv,0,0,w,h);
}
function natureStem(d,x,y,len,k) {
 const {ctx:c,accent,accent2,ink,b}=d;
 c.save();c.translate(x,y);c.scale(len,len);c.rotate((k%2?-.17:.09)+.18*(b-.5));
 const tone=accent||ink,bend=.055+.045*Math.sin(k*5);
 c.strokeStyle=tone;c.lineWidth=.005;
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.17,-.4,.22,-.68,bend,-1);c.stroke();
 for(let i=1;i<=6;i++){
  const t=i*.125,x=3*t*(1-t)*(-.17*(1-t)+.22*t)+bend*t*t*t;
  c.save();c.translate(x,-t);c.scale(i%2?-1:1,1);c.rotate(-.25+.3*Math.sin(i*7+k));
  c.fillStyle=tone;c.globalAlpha=.68+i*.04;
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.028,-.18,.152,-.139,.205,-.26);
  c.bezierCurveTo(.18,-.084,.121,-.026,0,0);c.fill();
  c.strokeStyle=d.bg;c.lineWidth=.002;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.11,-.095,.165,-.19);c.stroke();c.restore();
 }
 c.translate(bend,-1);
 for(let i=0;i<14;i++){
  c.rotate(Math.PI/7);const r=.089+.023*Math.cos(i*8+k);
  c.fillStyle=accent2||ink;c.globalAlpha=.72+.19*Math.sin(i);
  c.beginPath();c.ellipse(0,-r*.6,.026,r*.59,0,0,Math.PI*2);c.fill();
 }
 c.globalAlpha=1;c.fillStyle=ink;c.beginPath();c.arc(0,0,.028,0,Math.PI*2);c.fill();
 c.restore();
}
function paintOrganic(d) {
 const {ctx:c,w,h,u,title,sub,ink,accent,a,b,index,size,seed}=d;
 const chars=d.chars(title),zoom=Math.min(1,.67+.3*size);
 const cy=(sub?.448:.5)*h;
 if(!index){
  const rows=natureRows(d,title,chars.length>16||w<h*.95?2:1),line=Math.min(u*.31,h*.68/rows.length);
  const draw=g=>{
   for(let j=0;j<rows.length;j++){
    const row=rows[j],letters=d.chars(row);
    const widths=letters.map(ch=>ch.trim()?Math.max(.42,d.fit(ch,0,0,2,2,{ctx:g,measure:true,maxEm:1}).w+.12):.41);
    const unit=Math.min(.85*w/widths.reduce((p,q)=>p+q,0),line*.79)*zoom;
    let x=(w-unit*widths.reduce((p,q)=>p+q,0))*.5;
    for(const [i,ch] of letters.entries()){
     const advance=widths[i]*unit;x+=advance*.5;
     const phase=x/w*4.8-2.4,dy=Math.sin(phase)*line*(.09+.18*a);
     const yy=cy+(j-(rows.length-1)/2)*line-dy;
     g.save();g.translate(x,yy);g.rotate(-Math.cos(phase)*.145);
     g.scale(1,1+.095*Math.sin(phase+1.6));d.fit(ch,-advance*.457,-unit*.47,advance*.914,unit*.94,{ctx:g,maxEm:unit});g.restore();
     x+=advance*.5;
    }
   }
  };
  natureContours(d,draw);draw(c);
 }else if(index===1){
  const rows=natureRows(d,title,chars.length>10||w<h?3:2);
  const lead=Math.min(h*.56/rows.length,u*.265)*zoom;
  const top=cy-(rows.length*.5)*lead+u*.042;
  rows.forEach((row,i)=>{
   const box=d.fit(row,w*.08,top+i*lead,w*.84,lead*.78,{measure:true,tracking:.135,weight:'400',maxEm:lead*.79});
   const n=d.chars(row).length,slot=n>1?Math.max(1,Math.floor(n*(i%2?.7:.36)))/n:1;
   const x=box.x+box.w*slot+(n===1?u*.063:0);
   const len=Math.min(u*(.29+a*.135),box.y+box.h-h*.095);
   if(len>0)natureStem(d,x,box.y+box.h+u*.032,len,i+seed%9);
   d.fit(row,w*.08,top+i*lead,w*.84,lead*.78,{tracking:.135,weight:'400',maxEm:lead*.79});
  });
 }else{
  const cx=w*.5,r=Math.min(w*.34,h*(sub?.30:.329)),phase=(seed%50)*.126;
  c.save();c.translate(cx,cy);c.lineJoin='round';
  const count=16+Math.round(13*b),lobes=5+Math.round(a*4);
  for(let i=count;i>=0;i--){
   const v=i/count;
   c.strokeStyle=i%5?accent||ink:ink;c.lineWidth=r*(i%5?.004:.009);
   c.beginPath();
   for(let j=0;j<=360;j++){
    const q=j*Math.PI/180;
    const fold=Math.sin(q*lobes+phase+1.2*v+.8*Math.sin(q*3))+.36*Math.cos(q*13-v*3);
    const radius=r*(.92+.31*v+fold*(.027+.063*v));
    c.lineTo(radius*Math.cos(q),radius*Math.sin(q));
   }
   c.closePath();c.stroke();
  }
  const rows=natureRows(d,title,chars.length>5?2:1);
  rows.forEach((row,k)=>{
   const list=d.chars(row),n=list.length;
   const sgn=k?-1:1,span=Math.min(2.68,.53*(n-1));
   const diameter=Math.min(r*.32,1.56*r/Math.max(1,n))*zoom;
   for(const [i,ch] of list.entries()){
    const q=(n===1?0:i/(n-1)-.5)*span;
    c.save();c.rotate(q*sgn);c.translate(0,n===1&&rows.length===1?0:-sgn*r*.64);
    const em=n===1&&rows.length===1?r*zoom:diameter;
    d.fit(ch,-em*.5,-em*.5,em,em,{maxEm:em});c.restore();
   }
  });
  c.restore();
 }
 natureCaption(d);
}
