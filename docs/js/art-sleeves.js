// All folds, cutouts and baselines are in output space. Even the largest
// fragments are printed directly from the chosen typeface at export time.
const sleeveScale=d=>1+.18*Math.tanh((d.size-1)*2);
function sleeveClip(c,x,y,w,h,draw){
 c.save();
 c.beginPath();c.rect(x,y,w,h);c.clip();
 draw();
 c.restore();
}
function sleeveLetter(d,letter,x,y,w,h,color){
 const c=d.ctx;
 const m=d.fit(letter,0,0,512,512,{measure:true});
 c.save();
 c.translate(x,y);c.scale(w/m.w,h/m.h);
 d.fit(letter,0,0,512,512,{align:'left',valign:'top',color});
 c.restore();
}

function paintJazz(d){
 const {ctx:c,w,h,u,title,sub,ink,bg,accent,a,b,index,fit}=d;
 const letters=d.chars(title).filter(ch=>ch.trim()),initial=d.lead||letters[0],z=sleeveScale(d);
 const ratio=.25+.60*a, margin=.044*u;
 if(index===0){
  // The first letter is the portrait. The same type is set in reverse
  // only where it crosses onto the dark plate.
  const seam=w*(1-ratio);
  const bleed=Math.min(.26*w,2*u*.21)*b;
  const x=margin+Math.max(0,(seam-margin)*.07);
  const span=seam-x+Math.min(bleed,w-seam-margin),width=Math.min(span*z,w-margin-x);
  const lines=d.wrap(title,Math.min(4,Math.ceil(.86*h/span)));
  const widest=Math.max(...lines.map(s=>fit(s,0,0,1e4,1,{measure:true}).w));
  const step=Math.min(h*.69/lines.length,u*.265,1.21*width/widest)*z;
  const start=x+Math.max(0,width-widest*step*.89);
  const y=(h-step*lines.length)*.46;
  function label(color){
   for(const [i,line] of lines.entries()){
    fit(line,start,y+step*i,x+width-start,step*.89,{tracking:-.035,color,align:'left',valign:'bottom'});
   }
   if(sub)fit(sub,x,h-margin-u*.057,w-margin-x,u*.057,{align:'left',tracking:.018,color,weight:'500'});
  }
  label(ink);
  sleeveClip(c,seam,0,w-seam,h,()=>{
   c.fillStyle=ink;c.fillRect(seam,0,w-seam,h);
   const field=w-seam;
   sleeveLetter(d,initial,seam-field*.082,-.116*h,field*1.29,h*1.40,accent);
   label(bg);
  });
 }else if(index===1){
  // Read the name across the ends of the keys. A single longer key
  // drops behind the name and changes the colour of the overprint.
  const n=Math.max(5,Math.min(15,Math.round(w/u*7))),pitch=(w-2*margin)/n;
  const key=Math.floor(n*.57),reach=h*ratio*.77;
  const edge=margin+reach,dy=Math.min(u*.21,(h-edge-u*(sub?.15:.06))/z),x=margin+pitch*key;
  const thumb=margin+pitch*.08;
  const drawTitle=(color)=>{
   fit(title,margin,edge+u*.02-b*dy*.89,w-2*margin,dy*z,{align:'right',valign:'top',tracking:-.035,color});
  };
  for(let i=0;i<n;i++){
   const left=margin+i*pitch,tall=i===key,peak=tall?edge+dy*.68:edge;
   sleeveClip(c,left,margin,pitch*.88,peak-margin,()=>{
    c.fillStyle=tall?accent:ink;c.fillRect(0,0,w,h);
    c.globalAlpha=tall?1:.84;
    sleeveLetter(d,initial,thumb,-h*.046,w-2*thumb,reach*1.51,tall?ink:accent);
   });
  }
  drawTitle(ink);
  for(let i=0;i<n;i++){
   const left=margin+i*pitch;
   sleeveClip(c,left,margin,pitch*.88,reach+(i===key?dy*.68:0),()=>drawTitle(bg));
  }
  if(sub)fit(sub,margin,h-margin-u*.046,x-margin-pitch*.1,u*.046,{align:'right',color:accent,weight:'700'});
 }else{
  // An ostinato stamped from the last actual character of the title.
  const split=h*ratio,overlap=Math.min(u*.125,(h-split-margin)*.39)*b;
  const copies=Math.max(4,Math.min(22,Math.round(w/u*10))),pitch=(w-2*margin)/copies;
  const count=Math.max(1,Math.min(19,Math.round((h-split-overlap)/pitch*.86)));
  const step=(h-split-overlap-margin)/count,cell=Math.min(pitch*.84,step*.81)*z;
  const stamp=letters.at(-1);
  for(let j=0;j<count;j++)for(let i=0;i<copies;i++){
   fit(stamp,margin+(i+.5)*pitch-cell*.5,split+overlap+(j+.5)*step-cell*.5,cell,cell,
    {color:j===0&&i===0?accent:ink});
  }
  const right=w*.67,top=margin,edge=split+overlap;
  sleeveClip(c,right,top,w-right-margin,edge-top,()=>{
   c.fillStyle=accent;c.fillRect(0,0,w,h);
   sleeveLetter(d,initial,right-.05*w,top-.1*split,.42*w,split*1.35,ink);
  });
  const lines=d.wrap(title,Math.max(1,Math.min(3,Math.round(2*split/w))));
  const foot=sub?.10*u:0;
  const block=Math.min((edge-top-foot)*.94,u*.205*z*lines.length),line=block/lines.length;
  const label=(color)=>{
   lines.forEach((s,j)=>fit(s,margin,edge-block+line*j,right-margin+.23*w*b,line*.93,
    {color,align:'left',valign:'bottom',tracking:-.03}));
  };
  label(ink);
  sleeveClip(c,right,top,w-right-margin,edge-top,()=>label(bg));
  if(sub)fit(sub,margin,margin,right-2*margin,.06*u,{color:accent,align:'left',weight:'500'});
 }
}

// Set a measured run on y = y0 + curvature * t². Preserve glyph advances
// and punctuation spacing, and rotate each letter by the local tangent.
function sleeveArc(d,text,x,y,width,height,curvature,color,spacing=.08,wobble=0){
 const c=d.ctx;
 if(!text)return;
 c.save();
 c.font=d.weight+' 128px '+d.font;
 const glyphs=d.chars(text),advance=glyphs.map(ch=>Math.max(12,c.measureText(ch).width)/128);
 const length=advance.reduce((s,v)=>s+v,0)+spacing*(glyphs.length-1);
 const em=Math.min(width/length,height),r=Math.max(1,width/2);
 let pen=-em*length/2;
 c.font=d.weight+' '+em+'px '+d.font;
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;
 glyphs.forEach((ch,i)=>{
  const offset=pen+em*advance[i]/2,delta=offset/r;
  c.save();c.translate(x+offset,y+curvature*delta*delta+wobble*em*Math.cos(23*i));
  c.rotate(Math.atan(2*curvature*delta/r)+wobble*Math.sin(37*i));
  c.fillText(ch,0,0);c.restore();
  pen+=em*(advance[i]+spacing);
 });
 c.restore();
}
function paintNouveau(d){
 const {ctx:c,w,h,u,title,sub,index,ink,bg,accent,accent2,a,b,fit}=d;
 const z=sleeveScale(d),depth=(.017+.11*a)*u,space=(.016+.069*b)*u;
 const frame=u*.036,curve=a*.045;
 const maskH=sub?h-u*.099:h;
 const band=maskH-2*frame;
 // Outlined colour separations like the margins of a lithograph.
 function shape(path,fill,stroke=ink,weight=.0031){
  const p=new Path2D(path);
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=weight*810;c.strokeStyle=stroke;c.stroke(p)}
 }
 function panel(x,y,W,H,fn){
  c.save();c.translate(x,y);c.scale(W/1000,H/1000);
  c.lineCap='round';c.lineJoin='round';fn();c.restore();
 }
 // A tapered stem that curls back across its own outline. The blossom
 // shares a tangent with the stem, and is cut out of its printed colour.
 function lily(x,y,r,turn,fill){
  c.save();c.translate(x,y);c.rotate(turn);c.scale(r,r);
  shape('M0 0 C-23 -25 -86 -36 -88 -121 Q-64 -107 -50 -111 Q-40 -149 0 -192 Q34 -156 47 -123 Q79 -124 101 -149 C98 -68 48 -12 0 0Z',fill);
  shape('M-50 -111 Q-50 -55 0 0 Q39 -66 47 -123 M0 0 Q-12 -104 0 -153',null,ink,.0023);
  shape('M-20 -102 Q-21 -38 0 0 Q11 -37 17 -98 M-72 -92 Q-57 -33 0 0 Q65 -43 79 -112',null,ink,.0015);
  c.restore();
 }
 function vine(){
  shape('M-5 998 C214 820 13 603 101 423 C149 324 307 355 289 497 C273 611 134 557 168 470 C184 435 226 449 216 484 C194 457 170 495 199 510 C256 537 282 412 194 415 C100 418 126 560 169 664 C223 793 204 928 143 1004Z',accent);
  shape('M49 1000 C221 787 3 509 154 400 C193 372 239 380 259 429 M89 1000 C214 750 68 670 118 530 M66 1000 C209 830 39 615 126 458',null,ink,.0019);
  shape('M30 1000 C213 841 14 523 133 399 C168 359 246 364 265 422 M120 1000 C216 786 105 692 117 566',null,ink,.0027);
  shape('M101 832 C61 721 18 743 -12 676 C45 680 76 660 101 832Z M126 959 C201 886 270 930 330 854 C290 950 183 938 126 959Z',accent2);
  shape('M21 833 C-34 401 119 260 230 225 C329 191 321 76 305 27 Q381 210 246 247 C54 296 2 601 21 833Z',accent);
  lily(234,232,.85,.63,accent2);lily(105,330,.64,-.18,bg);
 }
 c.fillStyle=accent2;c.fillRect(frame,frame,w-2*frame,band);
 c.save();c.beginPath();c.rect(frame,frame,w-2*frame,band);c.clip();
 const x=frame,W=w-2*frame,H=band;
 if(index===0){
  panel(x,frame,W,H,()=>{
   shape('M-5 608 C132 564 64 312 313 125 C466 8 670 55 806 231 C944 411 862 510 1006 608 L1002 1020 L-3 1020Z',accent);
   const top=53+69*a;
   shape('M500 '+top+' C680 '+top+' 902 337 792 656 Q862 889 500 991 Q138 889 208 656 C98 337 320 '+top+' 500 '+top+'Z',bg);
   for(let i=0;i<2;i++){c.save();if(i){c.translate(1000,0);c.scale(-1,1)}c.scale(.79,1);vine();c.restore()}
  });
  const parts=d.split(title);
  sleeveArc(d,parts[0],w*.5,frame+H*(parts[1]?.262:.422)+space*.39,.527*W-space*.32,.144*u*z,depth,ink);
  if(parts[1])sleeveArc(d,parts[1],w*.5,frame+.762*H-space*.42,.57*W-space*.3,.15*u*z,-depth,ink);
 }else if(index===1){
  panel(x,frame,W,H,()=>{
   shape('M-10 -20 H1020 V1010 H-10Z',accent);
   shape('M110 0 L1000 0 V1000 H212 C389 794 89 612 198 470 Q334 301 110 0Z',bg);
   shape('M205 994 C413 770 78 572 203 452 C380 286 206 156 150 -20 C409 272 378 333 257 471 C153 589 465 802 205 994Z',accent2);
   c.save();c.translate(9,1000);c.scale(1.21,-.98);vine();c.restore();
   shape('M197 992 C334 721 33 623 183 406 M214 1005 C418 775 135 641 254 449 M207 996 C384 775 106 633 225 453 C324 301 206 157 150 -20',null,ink,.0019);
   shape('M991 -4 L940 -4 C751 60 1041 288 775 310 Q1043 359 961 95 C950 56 950 42 991 -4Z',accent);
   lily(818,298,.95,-1.68,accent2);
  });
  const lines=d.wrap(title,w<h?3:2),step=Math.min(.153*u*z,H*.37/lines.length);
  const ypos=frame+H*(.565+curve)-(lines.length-1)*step*.5;
  lines.forEach((s,i)=>sleeveArc(d,s,.675*w-space*.18,ypos+i*step,.53*W-space*.63,.91*step,depth*.46,ink,.03));
 }else{
  panel(x,frame,W,H,()=>{
   shape('M-5 -2 H1005 V1005 H-5Z',bg);
   for(let j=0;j<2;j++){
    c.save();if(j){c.translate(1000,1000);c.rotate(Math.PI)}
    shape('M-1 -2 H1000 C813 257 382 -76 204 279 C84 521 92 640 -1 702Z',accent);
    shape('M-5 5 H873 C804 108 299 -7 164 205 C80 343 139 535 -5 626Z',accent2);
    shape('M47 571 C57 221 369 303 604 125 Q285 187 153 193 C27 196 28 385 47 571Z',accent);
    shape('M47 571 C62 229 306 234 604 125 M97 302 Q171 214 262 212',null,ink,.0028);
    lily(388,137,.71,1.63,bg);lily(230,176,.62,.16,bg);lily(96,315,.68,-.24,accent2);
    c.restore();
   }
  });
  const lines=d.split(title);
  lines.forEach((s,i)=>sleeveArc(d,s,w*.5+(i?-1:1)*space*.49,frame+H*(lines.length===1?.475+curve:i?.603+curve*.36:.406-curve*.36),.66*W-space,.153*u*z,depth*(i?-.53:.53),ink));
 }
 c.restore();
 c.strokeStyle=ink;c.lineWidth=.006*u;c.strokeRect(frame,frame,W,H);
 if(sub)fit(sub,frame,maskH-.012*u,W,u*.07,{tracking:.15,weight:'400'});
}

// Find the largest enclosed white area in the first few glyphs. Only the
// sampled boundary survives: the poster itself is drawn as smooth paths.
const sleeveCounter=(()=>{
 const side=112,area=side*side,steps=44;
 let mask,last;
 function outline(d,ch){
  if(!mask){
   const layer=document.createElement('canvas');
   layer.width=layer.height=side;
   mask=layer.getContext('2d',{willReadFrequently:true});
  }
  mask.clearRect(0,0,side,side);
  d.fit(ch,4,4,side-8,side-8,{ctx:mask,color:'#000'});
  const pixels=mask.getImageData(0,0,side,side).data;
  const state=new Uint8Array(area),black=[];
  for(let i=0;i<area;i++)if(pixels[i*4+3]>90){state[i]=1;black.push(i)}
  let hole=[];
  for(let i=0;i<area;i++)if(!state[i]){
   const run=[i];state[i]=1;
   for(let j=0;j<run.length;j++){
    const p=run[j];
    for(const q of [p+1,p-1,p+side,p-side]){
     if(q>=0&&q<area&&!state[q]){state[q]=1;run.push(q)}
    }
   }
   if(i!==0&&run.length>hole.length)hole=run;
  }
  return {ch,hole,black};
 }
 return d=>{
  const chars=d.chars(d.title).filter(s=>s.trim()).slice(0,5);
  const key=JSON.stringify([d.font,d.weight,chars]);
  if(last?.key===key)return last;
  let choice=outline(d,chars[0]);
  for(const ch of chars.slice(1)){
   if(choice.hole.length>220)break;
   const other=outline(d,ch);
   if(other.hole.length>choice.hole.length)choice=other;
  }
  // Open letters use their outer outline, so an 'L' or 'し' is valid too.
  const points=choice.hole.length>8?choice.hole:choice.black;
  let xmin=side,xmax=0,ymin=side,ymax=0;
  for(const p of points){
   const x=p%side,y=Math.floor(p/side);
   xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);
   ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);
  }
  const radii=new Float32Array(steps),step=2*Math.PI/steps;
  for(const p of points){
   const x=(2*(p%side)-xmin-xmax)/Math.max(1,xmax-xmin);
   const y=(2*Math.floor(p/side)-ymin-ymax)/Math.max(1,ymax-ymin);
   const k=(steps+Math.round(Math.atan2(y,x)/step))%steps;
   radii[k]=Math.max(radii[k],Math.hypot(x,y));
  }
  const path=new Path2D();
  const edge=Array.from(radii,(r,i)=>{
   const s=Math.max(.75,Math.min(1.21,(r||.88)*.53+(radii[(i+1)%steps]||.88)*.26+(radii[(i+steps-1)%steps]||.88)*.21));
   return [s*Math.cos(i*step),s*Math.sin(i*step)];
  });
  const midpoint=i=>edge[i].map((v,j)=>(v+edge[(i+1)%steps][j])/2);
  path.moveTo(...midpoint(steps-1));
  edge.forEach(([x,y],i)=>path.quadraticCurveTo(x,y,...midpoint(i)));
  path.closePath();
  const result={path,ch:choice.ch,key};
  // Avoid caching a temporary fallback during the first font load.
  if(document.fonts?.status==='loaded')last=result;
  return result;
 };
})();
function paintPolish(d){
 const {ctx:c,w,h,u,ink,bg,accent,title,sub,index,a,b,fit}=d;
 const z=sleeveScale(d),span=(.35+.45*a)*u,angle=(b-.5)*Math.PI/7.5;
 const letter=d.lead||d.chars(title)[0];
 function caption(x,y,width,depth,curve){
  c.save();c.translate(x,y);c.rotate(angle);
  sleeveArc(d,title,0,0,width,depth*z,curve,ink,.024,.067);
  c.restore();
 }
 function cut(color,...p){
  c.beginPath();c.moveTo(...p[0]);
  for(const point of p.slice(1))c.lineTo(...point);
  c.closePath();c.fillStyle=color;c.fill();
 }
 if(index===0){
  const {path,ch}=sleeveCounter(d);
  const size=span*.5;
  c.save();c.translate(w*.5,h*.368);
  for(const [i,color] of [ink,accent,ink,accent,ink,bg].entries()){
   const scale=[1,.969,.733,.704,.393,.351][i];
   c.save();c.rotate(.095*Math.sin(i*1.57)-.08);
   c.scale(scale*size,scale*size*.705);
   c.fillStyle=color;c.fill(path);c.restore();
  }
  fit(ch,-size*.179,-size*.145,size*.358,size*.29,{color:ink});
  c.restore();
  caption(.50*w,.47*h+size*.86,Math.min(.81*w,u*.945),.102*u,-.043*u);
  if(sub)fit(sub,.08*w,.895*h,.84*w,.05*u,{tracking:.085});
 }else if(index===1){
  // The back of the letter stays upright. Its lower strokes hinge around
  // the seat into a dangling leg without needing any anatomy illustration.
  const cx=.56*w,cy=.66*h;
  c.save();c.translate(cx,cy);c.scale(span,span);
  cut(ink,[-.09,-.045],[.30,-.053],[.37,-.494],[.405,-.48],[.364,.018],[-.10,.036]);
  cut(ink,[.302,0],[.354,.004],[.39,.315],[.364,.317]);
  cut(ink,[-.07,.03],[-.027,.02],[-.065,.335],[-.098,.338]);
  const word=()=>sleeveLetter(d,letter,-.268,-.35,.48,.59,accent);
  c.save();c.transform(1,0,-.21,1,0,0);
  sleeveClip(c,-.38,-.42,.76,.42,word);c.restore();
  c.save();c.transform(1,0,-.88,1,0,0);
  sleeveClip(c,-.38,0,.76,.39,word);c.restore();
  c.restore();
  caption(.36*w,.143*h,Math.min(w*.55,.83*u),.083*u,.007*u);
  if(sub)fit(sub,.072*w,.282*h,.43*w,.04*u,{align:'left',weight:'400'});
 }else{
  // A dark opening is torn out of a single scarlet shape. The ink of the
  // initial changes sides at the fold and the whole title sits below it.
  c.save();c.translate(.5*w,.393*h);c.scale(span,span);
  cut(accent,[-.45,-.36],[-.283,-.395],[-.09,-.38],[.41,-.39],[.38,.36],[.078,.40],[-.43,.348]);
  cut(ink,[-.258,-.235],[.205,-.31],[.203,.401],[-.248,.393]);
  cut(bg,[.205,-.31],[.339,-.21],[.32,.33],[.195,.404]);
  sleeveClip(c,-.253,-.298,.454,.69,()=>sleeveLetter(d,letter,-.174,-.145,.446,.396,bg));
  c.save();c.transform(.56,.4,0,.87,.09,-.037);
  sleeveClip(c,.204,-.298,.24,.69,()=>sleeveLetter(d,letter,-.174,-.145,.446,.396,accent));
  c.restore();c.restore();
  caption(w*.503,h*.81,Math.min(.71*w,.88*u),.099*u,-.01*u);
  if(sub)fit(sub,w*.18,.935*h,.64*w,.036*u,{tracking:.12});
 }
}

function paintFluxus(d){
 const {ctx:c,w,h,u,title,sub,ink,index,a,b,fit}=d;
 const em=.063*u*sleeveScale(d),indent=5*em*b;
 const step=Math.min(h*.51,(1+8*a)*em);
 const lines=d.wrap(title,index===1?4:2);
 const left=.5*w-.31*u;
 function dot(x,y){
  c.beginPath();c.arc(x,y,.22*em,0,2*Math.PI);c.fillStyle=ink;c.fill();
 }
 function write(s,x,y,span,size=em,align='left'){
  if(!s)return;
  fit(s,x,y-size*.5,span,size,{maxEm:size,align,tracking:.018});
 }
 if(index===0){
  const y=h*.405-step*.5;
  write(lines[0],left,y,.65*u);
  const x=left+.65*em+indent;
  dot(x,y+step);
  write(lines[1],x+em*.86,y+step,.9*w-x-em*.86);
  write(sub,left,.844*h,.59*u,.59*em);
 }else if(index===1){
  const gap=(step+.125*u)/Math.max(lines.length-1,1);
  const y=.44*h-(lines.length-1)*gap/2;
  for(const [i,line] of lines.entries()){
   const x=left+(lines.length===1?indent:indent*i/(lines.length-1));
   write(line,x,y+gap*i,.91*w-x,em*(i===0?1:.81));
  }
  if(lines.length===1)dot(left,y+em+.43*step);
  write(sub,left+indent*.5,.875*h,.58*u,.60*em);
 }else{
  const width=.36*u,jump=.4*em+indent*.66,half=(step+em)*.5;
  write(lines[0],.5*w-jump-width*.53,.473*h-half,width,em,'right');
  dot(w*.5,.473*h);
  write(lines[1],.5*w+jump-width*.47,.473*h+half,width,em);
  write(sub,.5*w-.30*u,.855*h,.60*u,.60*em,'center');
 }
}
