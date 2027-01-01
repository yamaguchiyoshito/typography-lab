// Electric displays, correspondence and glass tubing. Keep a single set of
// display tiles or one sign in memory. The clock changes only their placement
// and illumination, not their shapes.
const {paintLight,paintMail,paintNeon}=(()=>{
 const tau=Math.PI*2,mono='"Courier New",monospace';
 const zoom=d=>.66+.34*d.size;
 const ratio=c=>Math.hypot(c.getTransform().a,c.getTransform().b)||1;
 const mod=(x,n)=>((x%n)+n)%n;
 function layer(w,h){
  const el=document.createElement('canvas');el.width=Math.max(1,Math.ceil(w));el.height=Math.max(1,Math.ceil(h));
  return el.getContext('2d');
 }
 function rect(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function segment(c,color,width,path){c.lineWidth=width;c.strokeStyle=color;c.stroke(path)}
 function trace(c,color,width,x,y,r){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,tau);c.stroke();
 }
 let cachedKey,cache;
 function cached(d,kind,make){
  const k=JSON.stringify([kind,d.title,d.sub,d.font,d.weight,d.size,d.w,d.h,ratio(d.ctx),
   d.ink,d.bg,d.accent,d.accent2,d.index,typeof maskRevision==='number'?maskRevision:0]);
  if(cachedKey!==k){cache=make();cachedKey=k}
  return cache;
 }

 // Lay out type on a 36-cell strip. Only the alpha of this small grid is
 // sampled. Each actual diode is painted separately at the target pitch.
 function matrix(d,str,vertical){
  const chars=d.chars(str),height=Math.min(31,27*zoom(d)),len=vertical?chars.length*32+9:
   Math.min(2600,Math.ceil(d.fit(str,0,0,1e5,height,{measure:true}).w)+11);
  const g=layer(vertical?36:len,vertical?len:36);
  if(vertical)chars.forEach((ch,i)=>{
   if(ch.trim())d.fit(ch,18-height/2,i*32+17-height/2,height,height,{ctx:g,color:'#fff'});
  });
  else d.fit(str,0,18-height/2,len-11,height,{ctx:g,color:'#fff',align:'left'});
  return {len,mask:g.canvas};
 }
 function ledStrip(data,color,pitch,vertical){
  const {len,mask}=data,step=Math.max(2,Math.min(12,Math.ceil(pitch),Math.floor(8192/len)));
  const g=layer(mask.width*step,mask.height*step),w=g.canvas.width,h=g.canvas.height;
  g.imageSmoothingEnabled=false;g.drawImage(mask,0,0,w,h);
  g.globalCompositeOperation='source-in';rect(g,color,0,0,w,h);
  g.globalCompositeOperation='source-over';g.globalAlpha=.075;
  const border=2*step;
  rect(g,color,vertical?border:0,vertical?0:border,vertical?w-2*border:w,vertical?h:h-2*border);
  // Composite a single lamp pattern, rather than drawing tens of thousands
  // of small rectangles whenever a new sentence enters Theater.
  const bulb=layer(step,step);
  rect(bulb,'#0002',0,0,step,step);rect(bulb,'#000',step*.105,step*.105,step*.79,step*.79);
  g.globalAlpha=1;g.globalCompositeOperation='destination-in';
  rect(g,g.createPattern(bulb.canvas,'repeat'),0,0,w,h);return g.canvas;
 }
 function ledRing(d,data,color,radius,depth){
  const center=radius-depth/2,unit=depth/36;
  const turns=Math.max(1,Math.round(tau*center/(unit*data.len)));
  const res=Math.min(1350,Math.ceil(ratio(d.ctx)*radius)),g=layer(2*res,2*res);
  const strip=ledStrip(data,color,res*unit/radius,false);
  // Use the same display strip for circular and straight layouts. One
  // column per tangent keeps the visible breaks between lamps intact.
  const lamp=strip.width/data.len,step=tau/(data.len*turns);
  g.translate(res,res);g.scale(res/radius,res/radius);
  for(let i=0;i<data.len*turns;i++){
   g.drawImage(strip,(i%data.len)*lamp,0,lamp,strip.height,-center*step/2,-radius,center*step,depth);
   g.rotate(step);
  }
  return {tile:g.canvas,radius};
 }
 // Light which leaves the lamps: the trail of the moving text, then a soft
 // spread. Everything is added from shifted copies, so no canvas filter is
 // needed. move places the copy made k steps ago, turns are the offsets at
 // which an endless strip repeats.
 function halo(width,height,source,cell,move,turns=[[0,0]]){
  const trail=layer(width,height);trail.globalCompositeOperation='lighter';
  for(let k=0;k<16;k++){trail.save();trail.globalAlpha=.15*.87**k;move(trail,k);source(trail);trail.restore()}
  const g=layer(width,height);g.globalCompositeOperation='lighter';
  g.globalAlpha=.16;g.drawImage(trail.canvas,0,0);
  for(const [r,n,alpha] of [[1.6,8,.065],[3.8,10,.034],[7,12,.014]]){
   g.globalAlpha=alpha;
   for(let q=0;q<n;q++)for(const [x,y] of turns)g.drawImage(trail.canvas,x+cell*r*Math.cos(tau*q/n),y+cell*r*Math.sin(tau*q/n));
  }
  return g.canvas;
 }
 const spread=14; // cells of light beyond either edge of a 36-cell strip
 function tinted(tile,color){
  const g=layer(tile.width,tile.height);g.drawImage(tile,0,0);
  g.globalCompositeOperation='source-in';rect(g,color,0,0,tile.width,tile.height);return g.canvas;
 }
 function stripHalo({len,mask},color,vertical){
  const q=Math.min(2,8192/len),run=len*q,w=vertical?36*q+2*spread*q:run,h=vertical?run:36*q+2*spread*q;
  const lit=tinted(mask,color);
  return halo(w,h,g=>{
   // The text leaves one end and enters at the other, and so does its light.
   for(const turn of [-run,0])g.drawImage(lit,vertical?spread*q:turn,vertical?turn:spread*q,mask.width*q,mask.height*q);
  },q,(g,k)=>g.translate(vertical?0:k*2*q,vertical?k*2*q:0),[-run,0,run].map(v=>vertical?[0,v]:[v,0]));
 }
 const bloom=1.14;
 function ringHalo({tile,radius},depth,direction){
  const size=420,r=size/2/bloom,unit=depth/36,angle=2*unit/(radius-depth/2);
  return halo(size,size,g=>g.drawImage(tile,-r,-r,2*r,2*r),unit*r/radius,(g,k)=>{g.translate(size/2,size/2);g.rotate(-direction*k*angle)});
 }
 // One crest of light after another moves in the direction of reading.
 const crest=phase=>.1+.9*(.5+.5*Math.cos(tau*phase))**2;
 const shine=(gradient,at)=>{for(let i=0;i<=24;i++)gradient.addColorStop(i/24,'rgba(0,0,0,'+crest(at(i/24)).toFixed(3)+')');return gradient};
 // The crest around a ring keeps its shape, so it is drawn once and turned.
 function crestRing(){
  const g=layer(256,256);if(!g.createConicGradient)return null;
  g.fillStyle=shine(g.createConicGradient(0,128,128),v=>v);g.fillRect(0,0,256,256);return g.canvas;
 }
 function darkGround(d){
  const [red,green,blue]=[1,3,5].map(i=>parseInt(d.bg.slice(i,i+2),16));
  return .2126*red+.7152*green+.0722*blue<128;
 }
 // Draw on a sheet of its own, keep the part which the moving light reaches,
 // and add it to the page.
 function expose(c,g,dark,x,y,width,height,draw,keep){
  const scale=Math.min(2,ratio(c)),pw=Math.ceil(width*scale),ph=Math.ceil(height*scale);
  if(g.canvas.width<pw||g.canvas.height<ph){g.canvas.width=Math.max(pw,g.canvas.width);g.canvas.height=Math.max(ph,g.canvas.height)}
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,pw,ph);
  g.setTransform(pw/width,0,0,ph/height,0,0);draw(g);
  g.globalAlpha=1;g.globalCompositeOperation='destination-in';keep(g);
  c.save();if(dark)c.globalCompositeOperation='lighter';
  c.drawImage(g.canvas,0,0,pw,ph,x,y,width,height);c.restore();
 }
 function paintLight(d){
  const {ctx:c,w,h,u,ink,accent,title,sub,index,t,a,b}=d;
  const vertical=index===1,span=vertical?w:h,run=vertical?h:w;
  const lanes=Math.min(9,Math.max(3,Math.round(4*span/(zoom(d)*u))));
  const pitch=span/lanes,mid=Math.floor(lanes/2);
  const dark=darkGround(d);
  const {tiles,work,mask}=cached(d,'led',()=>{
   // An exposed lamp turns paler, never white. On paper it turns deeper.
   const hot=color=>'#'+[1,3,5].map(i=>Math.round(parseInt(color.slice(i,i+2),16)*.5+(dark?127:0)).toString(16).padStart(2,'0')).join('');
   const run1=matrix(d,title,vertical),run2=sub?matrix(d,sub,vertical):run1,work=layer(1,1);
   if(index===2){
    const depth=zoom(d)*u*.147;
    return {work,mask:crestRing(),tiles:[[run1,ink,.478*u,1],[run2,accent,.478*u-depth,-1]].map(([data,color,radius,direction])=>{
     const ring=ledRing(d,data,color,radius,depth);
     return {tile:ring.tile,radius,direction,hot:tinted(ring.tile,hot(color)),halo:ringHalo(ring,depth,direction)};
    })};
   }
   const size=pitch*ratio(c)/36;
   return {work,tiles:[[run1,ink],[run2,accent]].map(([data,color])=>{
    const tile=ledStrip(data,color,size,vertical);
    return {tile,hot:tinted(tile,hot(color)),halo:stripHalo(data,color,vertical)};
   })};
  });
  // Exposure first lifts the lamps, then their cores, then the spilled light.
  const lamp=.5+.4*a,core=.2+.75*a,spill=.06+.94*a**1.3;
  const exposed=(...args)=>expose(c,work,dark,...args);
  if(index===2){
   c.save();c.translate(w/2,h/2);
   tiles.forEach(({tile,hot,halo,radius},i)=>{
    const angle=tau*(.12-b*i*.27+t*(i?-.039:.03)),r=radius*bloom;
    c.save();c.globalAlpha*=lamp;c.rotate(angle);c.drawImage(tile,-radius,-radius,radius*2,radius*2);c.restore();
    exposed(-r,-r,2*r,2*r,g=>{
     g.translate(r,r);g.rotate(angle);
     g.globalAlpha=spill;g.drawImage(halo,-r,-r,2*r,2*r);
     g.globalAlpha=core;g.drawImage(hot,-radius,-radius,2*radius,2*radius);
     g.rotate(-angle);g.translate(-r,-r);
    },g=>{
     const turn=t/7+b*i*.5;
     if(!mask){g.globalAlpha=crest(turn);g.fillRect(0,0,2*r,2*r);return}
     // Larger than the sheet, as its corners leave the turned square.
     g.translate(r,r);g.rotate(tau*turn);g.drawImage(mask,-1.5*r,-1.5*r,3*r,3*r);
    });
   });
   const center=u*(.478-.294*zoom(d));
   d.fit(title,-center*.9,-center*.39,center*1.8,center*.78,{tracking:.02});c.restore();return;
  }
  const edge=pitch*spread/36,lanesAt=Array.from({length:lanes},(_,j)=>{
   const light=tiles[j===mid?1:0],period=pitch*(vertical?light.tile.height/light.tile.width:light.tile.width/light.tile.height);
   return {light,period,start:-mod(pitch*(.57-j*b*1.9+t*.65),period)};
  });
  const along=({period,start},draw)=>{for(let pos=start;pos<run;pos+=period)draw(pos,period)};
  const place=(g,tile,pos,period,across,size)=>vertical?g.drawImage(tile,across,pos,size,period):g.drawImage(tile,pos,across,period,size);
  c.save();c.globalAlpha*=lamp;
  lanesAt.forEach((lane,j)=>along(lane,(pos,period)=>place(c,lane.light.tile,pos,period,pitch*j,pitch)));c.restore();
  lanesAt.forEach((lane,j)=>{
   const size=pitch+2*edge,at=v=>v*.9-t/6-b*j*.45;
   exposed(vertical?pitch*j-edge:0,vertical?0:pitch*j-edge,vertical?size:run,vertical?run:size,g=>along(lane,(pos,period)=>{
    g.globalAlpha=spill;place(g,lane.light.halo,pos,period,0,size);
    g.globalAlpha=core;place(g,lane.light.hot,pos,period,edge,pitch);
   }),g=>{g.fillStyle=shine(vertical?g.createLinearGradient(0,0,0,run):g.createLinearGradient(0,0,run,0),at);g.fillRect(0,0,vertical?size:run,vertical?run:size)});
  });
 }

 function paintMail(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b,index,fit}=d;
  const z=zoom(d),letters=d.chars(title).filter(g=>g.trim());
  const tag=(s,x,y,w,h,col=ink)=>fit(s,x,y,w,h,{font:mono,weight:'700',color:col});
  const count=1+Math.round(b*4);
  function edge(y,th){
   c.save();c.translate(0,y);c.transform(1,0,-.68,1,0,0);
   for(let i=-1;i<Math.ceil(w/th*.68)+1;i++)rect(c,i%2?ink:accent,i*th*1.55,0,.62*th,th);
   c.restore();
  }
  function seal(x,y,r,angle,i){
   c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=.85-.075*i;
   trace(c,accent,r*.044,0,0,r);trace(c,accent,r*.017,0,0,r*.915);
   for(const sign of [-1,1])rect(c,accent,-.94*r,sign*r*.265,1.88*r,.025*r);
   tag('26.12.'+(27+i),-.83*r,-.16*r,1.66*r,.32*r,accent);
   fit('発　信',-.56*r,-.7*r,1.12*r,.29*r,{color:accent,weight:'700'});
   fit('印　影',-.56*r,.42*r,1.12*r,.29*r,{color:accent,weight:'700'});
   const wave=new Path2D();
   for(let j=-2;j<=2;j++){
    const y=j*r*.145;wave.moveTo(r*1.04,y);
    for(let k=0;k<4;k++)wave.quadraticCurveTo(r*(1.31+.54*k),y+(k%2?1:-1)*.11*r,r*(1.58+.54*k),y);
   }
   segment(c,accent,.023*r,wave);c.restore();
  }
  function stamp(x,y,s,i){
   rect(c,[ink,accent2,accent][i%3],x,y,s,s*1.22);
   fit(letters[i%letters.length],x+.1*s,y+.13*s,.8*s,.72*s,{color:bg});
   tag('0'+(i+1),x+.17*s,y+.94*s,.66*s,.16*s,bg);
  }
  function address(s,x,y,width,height,align='left',col=ink){
   const aspect=fit(s,0,0,1e5,1,{measure:true}).w;
   const lines=d.wrap(s,Math.min(4,Math.max(1,Math.round(Math.sqrt(aspect*height/width)))));
   const em=Math.min(u*.16*z,...lines.map(line=>fit(line,0,0,width,height*.79/lines.length,{measure:true}).em));
   const lh=Math.min(height/lines.length,em*1.2),top=y+(height-lines.length*lh)*.5;
   lines.forEach((v,i)=>fit(v,x,top+lh*i,width,lh*.84,{align,color:col,maxEm:em}));
  }
  const th=u*.032;
  if(index===0){
   edge(0,th);edge(h-th,th);
   const portrait=w<h*.96,sep=portrait?w*.28:w*.39,left=sep+u*.068,right=w-u*.072,span=right-left;
   const y=h*.57,step=u*.118;
   rect(c,ink,sep,h*.105,.002*u,h*.77);
   tag('POST CARD',u*.052,h*.092,sep-u*.1,u*.056);
   fit('私信　第一便',u*.052,h*.18,sep-u*.11,u*.032,{weight:'500'});
   const s=Math.min(u*.138,span*.245);
   for(let i=0;i<3;i++)stamp(right-(3-i)*s*1.12,h*.096,s,i);
   if(/[㐀-鿿ぁ-ヿ]/u.test(title)){
    const cols=Math.min(portrait?2:3,Math.ceil(letters.length/6));
    const n=Math.ceil(letters.length/cols),row=Math.min(u*.068,h*.48/n),cell=Math.min(row*.77,sep/(cols+2));
    letters.forEach((ch,i)=>fit(ch,sep*(1-(Math.floor(i/n)+1)/(cols+1))-cell/2,h*.34+i%n*row,cell,row*.78,{weight:'400'}));
   }else{
    c.save();c.translate(sep*.58,h*.33);c.rotate(Math.PI/2);
    fit(title,0,0,h*.51,u*.053,{align:'left',tracking:.05,weight:'400'});c.restore();
   }
   for(let i=0;i<3;i++)rect(c,ink,left,y+i*step,span,u*.002);
   address(title,left,h*.32,span,h*.24);
   if(sub)fit(sub,left,y+step*.22,span,step*.56,{align:'left',weight:'400'});
   for(let i=0;i<count;i++)seal(w*(.17+.59*a)+u*.095*i*(a>.48?-1:1),h*(.276+.143*i),u*.148,-.15+i*.24,i);
  }else if(index===1){
   const n=w>h*1.65?3:4,dy=h/n;
   for(let j=0;j<n;j++){
    const y=j*dy,side=Math.min(dy*.5,w*.16);
    if(j)rect(c,ink,0,y,w,.0015*u);
    tag('0'+(j+1),w*.035,y+.1*dy,w*.07,dy*.15);
    stamp(w*.954-side,y+.13*dy,side,j);
    address(title,w*.145,y+dy*.15,w*.57,dy*.5,'left');
    if(sub)fit(sub,w*.145,y+dy*.69,w*.51,dy*.15,{align:'left',weight:'400'});
    const x=w*(.19+.56*a)+u*.07*Math.sin(j*2);
    for(let i=0;i<count;i++)seal(x+u*.118*i*(a>.5?-1:1),y+dy*(.60-.044*i),Math.min(u*.118,dy*.345),-.25+j*.12+i*.15,(j+i)%5);
   }
  }else{
   const offset=w*(.015+.115*b),area=h*.245;
   edge(0,th);tag('RETURN',0,h*.1,w,u*.045);
   address(title,w*.1,h*.445-area,w*.8,area,'center');
   rect(c,ink,.066*w,h*.5,.868*w,u*.002);
   c.save();c.translate(w+offset,0);c.scale(-1,1);c.globalAlpha=.28+b*.38;
   address(title,w*.1,h*.555,w*.8,area,'center',accent2);c.restore();
   if(sub)fit(sub,.085*w,h*.85,.83*w,h*.076,{tracking:.04,weight:'400'});
   for(let i=0;i<count;i++)seal(w*(.2+a*.6)+(a>.5?-1:1)*u*.07*i,h*(.43+i*.038),u*.155,-.24+i*.18,i);
   edge(h-th,th);
  }
 }
 // Centreline drawings for the four cursive joins in the study. The
 // surrounding text uses actual glyph outlines, including local fonts.
 const bends={
  'の':'M55 14 C48 68 -3 142 8 61 C22 -14 103 6 89 61 Q84 94 49 100',
  'か':'M2 42 C30 28 47 25 62 25 C91 25 64 111 35 97 M46 2 Q25 75 6 98 M77 14 Q100 32 94 55',
  'た':'M2 34 Q40 34 63 22 M42 4 Q25 71 8 98 M42 57 Q77 41 96 48 M41 69 C22 107 90 98 98 79',
  'ち':'M1 32 Q33 36 91 22 M46 1 Q37 42 12 76 C73 38 104 61 86 85 C64 115 20 96 30 96'
 };
 const kana=Object.fromEntries(Object.entries(bends).map(([k,p])=>[k,new Path2D(p)]));
 function neonPlate(d){
  const {title,sub,ink,accent,accent2,w,h,u,index}=d,scale=ratio(d.ctx),z=zoom(d);
  // Build the entire glowing sign only when its typography changes. The pale
  // core belongs to the glass; only the coloured gas lights the surroundings.
  // The fourth is a ring of tube. Its lines keep to the chord of the circle.
  const angle=index===0?-.077:index===1?-.025:0,ring=index===3&&Math.min(w*.47,h*(sub?.385:.45))*Math.min(1.04,.6+.4*z+.06);
  const sheet=scale=>{
   const g=layer(w*scale,h*scale);
   g.scale(scale,scale);g.translate(w*.5,h*(sub?.455:.49));g.rotate(angle);
   g.lineJoin='round';g.lineCap='round';g.textAlign='left';g.textBaseline='alphabetic';return g;
  };
  const lines=d.wrap(title,ring?(d.chars(title).length>16?4:d.chars(title).length>8?3:2):index===1?2:Math.min(3,Math.ceil(d.chars(title).length*u*.105/w)));
  const tracks=index===1&&lines.length===1?[title,title]:lines;
  const height=ring?ring*[0,1.05,1.6,1.72,1.72][tracks.length]:Math.min((sub?.67:.8)*h,u*.295*z*(tracks.length+.35));
  const row=height/(tracks.length+.35),span=row*tracks.length;
  const available=Math.min(w*.87*z,w*.925-2*Math.abs(Math.sin(angle))*height);
  function script(g,core,str,y,otherSide=false){
   const chars=d.chars(str);g.font=d.weight+' 192px '+d.font;
   const widths=chars.map(ch=>kana[ch]?168:Math.max(12,g.measureText(ch).width));
   const full=widths.reduce((sum,v)=>sum+v,0);
   const room=ring?2*Math.sqrt(Math.max(0,(ring*.84)**2-(Math.abs(y)+row*.36)**2)):available;
   const em=Math.min(room*192/full,row*.85);
   const advance=em/192,base=y+.33*em;
   g.save();g.translate(-full*advance/2,base);g.scale(advance,advance);
   const neon=otherSide?accent2:accent;
   for(let j=0;j<chars.length;j++){
    const ch=chars[j],l=widths[j];
    g.save();
    if(index===2){g.translate(l,0);g.scale(-1,1)}
    const path=kana[ch];
    if(path){g.translate(0,-156);g.scale(1.66,1.66)}
    g.strokeStyle=neon;g.lineWidth=path?5.6:4.6;
    if(path)g.stroke(path);else g.strokeText(ch,0,0);
    if(core){
     g.strokeStyle=ink;g.lineWidth=path?2.25:1.9;
     if(path)g.stroke(path);else g.strokeText(ch,0,0);
    }
    g.restore();g.translate(l,0);
   }
   g.restore();return full*advance;
  }
  function sign(g,core){
   const spans=tracks.map((line,j)=>script(g,core,line,-span/2+row*(j+.5),index===1&&j%2===1));
   const rail=new Path2D(),left=-Math.max(...spans)/2,right=-left;
   const bottom=span*.5+row*.075;
   if(index===0){
    rail.moveTo(right,bottom-.04*row);rail.quadraticCurveTo(right+.13*row,bottom+.1*row,right-.25*row,bottom+.09*row);
    rail.bezierCurveTo(-right*.07,bottom+.07*row,left-.28*row,bottom+.32*row,left,bottom+.15*row);
    rail.quadraticCurveTo(left+.15*row,bottom+.08*row,right*.84,bottom+.14*row);
   }else if(index===1){
    const edge=right+.075*row;
    rail.moveTo(-edge,-.93*row);rail.lineTo(-edge,-.29*row);rail.quadraticCurveTo(-edge,0,-edge+.29*row,0);
    rail.lineTo(edge-.29*row,0);rail.quadraticCurveTo(edge,0,edge,.29*row);rail.lineTo(edge,.93*row);
   }else if(ring){
    // Glass is bent from one end to the other, so a ring never closes.
    rail.arc(0,0,ring,-1.47,Math.PI*2-1.67);
    const inner=new Path2D();inner.arc(0,0,ring*.9,-1.44,Math.PI*2-1.7);
    segment(g,accent,.011*ring,inner);if(core)segment(g,ink,.004*ring,inner);
    segment(g,accent2,.034*ring,rail);if(core)segment(g,ink,.011*ring,rail);
    return ring;
   }else{
    rail.moveTo(left,bottom);rail.lineTo(right,bottom);
    if(core)d.fit(title,left,bottom+.096*row,right-left,.18*row,{ctx:g,color:ink,weight:'500',tracking:.13});
   }
   segment(g,accent2,.036*row,rail);if(core)segment(g,ink,.010*row,rail);
   return right;
  }
  // Low-resolution copies supply only scattered light, close to the glass and
  // on the wall behind it, each tube in its own colour. The tube itself
  // remains at the full resolution of the destination canvas.
  const glass=sheet(scale),half=sign(glass,true),gas=sheet(scale/3);sign(gas,false);
  const gw=gas.canvas.width,gh=gas.canvas.height,still=()=>{};
  const near=halo(gw,gh,g=>g.drawImage(gas.canvas,0,0),u*scale*.0011,still);
  const wall=halo(gw,gh,g=>g.drawImage(near,0,0),u*scale*.0036,still);
  return {tube:glass.canvas,near,wall,half,work:layer(1,1)};
 }
 // The gas lights up at once and fades slowly. phase counts the passages.
 const afterglow=phase=>{const f=mod(phase,1);return f<.08?f/.08:Math.exp(-3.1*(f-.08))};
 // A wall for the ring to hang on, close to the ground of the page.
 function bricks({ctx:c,w,h,u,ink,bg},dark){
  const bw=u*.14,bh=bw*.47,joint=u*.005;c.save();c.fillStyle=ink;
  for(let j=0;j*bh<h;j++)for(let i=-1;i*bw<w;i++){c.globalAlpha=(dark?.03:.035)+.022*((i*7+j*3)%5===0)+.01*((i*5+j*11)%3);c.fillRect(i*bw+(j%2)*bw/2+joint/2,j*bh+joint/2,bw-joint,bh-joint)}
  c.restore();
 }
 function paintNeon(d){
  const {ctx:c,sub,w,h,u,ink,a,b,t}=d,dark=darkGround(d);
  const {tube,near,wall,half,work}=cached(d,'neon',()=>neonPlate(d));
  const head=w/2+(2*a-1)*Math.min(w/2,half+.055*u),start=Math.max(0,w/2-half),soft=.012*w;
  const lit=x=>Math.max(0,Math.min(1,(head-x)/soft+.5));
  const mask=level=>g=>{
   const fade=g.createLinearGradient(0,0,w,0);
   // Closer stops at the end of the lit tubes than along them.
   for(const x of [...Array(49).keys()].map(i=>i*w/48).concat(head-soft/2,head+soft/2).filter(x=>x>=0&&x<=w).sort((p,q)=>p-q))
    fade.addColorStop(x/w,'rgba(0,0,0,'+(lit(x)*level(x)).toFixed(3)+')');
   g.fillStyle=fade;g.fillRect(0,0,w,h);
  };
  const light=(glass,close,far)=>g=>{
   for(const [plate,alpha] of [[wall,far],[near,close],[tube,glass]]){g.globalAlpha=alpha;g.drawImage(plate,0,0,w,h)}
  };
  // In a field beside a jacket a wall would end where the field does.
  if(d.index===3&&!wholeWords)bricks(d,dark);
  // Keep a faint outline of the unlit side so a partial sign still reads.
  c.save();c.globalAlpha*=.29;c.drawImage(tube,0,0,w,h);c.restore();
  // Exposure first lifts the glass, then the light around it, then the wall.
  const far=b**1.3;
  expose(c,work,dark,0,0,w,h,light(.34+.2*b,.08+.34*b,.25*far),mask(()=>1));
  expose(c,work,dark,0,0,w,h,light(.14+.26*b,.16+.72*b,.95*far),mask(x=>afterglow(t/5.5-(x-start)/(2.5*half)+.9)));
  if(sub)d.fit(sub,w*.085,h*.864,w*.83,h*.065,{tracking:.044,maxEm:u*.055,color:ink,weight:'400'});
 }
 return {paintLight,paintMail,paintNeon};
})();
