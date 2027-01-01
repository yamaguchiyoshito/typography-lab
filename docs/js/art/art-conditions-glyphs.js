// Four ways of defining the ink inside a letter. Intermediate rasters are
// bounded independently of the device, preview and export pixel ratios.
const {paintAspect,paintPhototone,paintCoverage,paintInlay}=(()=>{
 const tau=2*Math.PI,mono='Menlo, Consolas, monospace';
 function rect(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function paper(w,h){
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  return canvas.getContext('2d',{willReadFrequently:true});
 }
 function colophon(d){
  if(d.sub)d.fit(d.sub,d.w*.07,d.h*.886,d.w*.86,d.h*.06,{maxEm:d.u*.054,tracking:.09,weight:400});
 }
 // Keep the requested aspect even if this face has no width axis. Ask
 // for a native cut first, then correct only the remaining difference.
 function aspectLine(d,text,x,y,w,h,ratio,color,align=.5){
  const c=d.ctx;
  c.save();
  c.textAlign='left';c.textBaseline='alphabetic';c.lineJoin='round';
  c.font=d.weight+' 256px '+d.font;
  const normal=c.measureText(text).width;
  if('fontStretch' in c)c.fontStretch=ratio<.72?'condensed':ratio<.93?'semi-condensed':ratio<1.07?'normal':ratio<1.35?'semi-expanded':'expanded';
  const m=c.measureText(text),left=m.actualBoundingBoxLeft||0,ascent=m.actualBoundingBoxAscent||0;
  const rx=Math.max(.2,normal/Math.max(1,m.width))*ratio;
  const width=Math.max(1,left+m.actualBoundingBoxRight)*rx,height=Math.max(1,ascent+m.actualBoundingBoxDescent);
  const s=Math.min(w/width,h/height)*Math.min(1,.76+.22*d.size);
  c.translate(x+(w-width*s)*align,y+(h-height*s)/2+ascent*s);c.scale(rx*s,s);
  c.fillStyle=c.strokeStyle=color;
  // Reinforce the narrow dimension of the fallback so that hairlines
  // survive compression without widening heavy strokes in both directions.
  const dx=rx<1?4*(1/rx-1):0,dy=rx>1?4*(rx-1):0;
  if(dx||dy)c.fillText(text,left-dx, -dy);
  c.fillText(text,left+dx,dy);
  if(d.b){c.lineWidth=256*.024*d.b;c.strokeText(text,left,0)}
  c.restore();
 }
 function paintAspect(d){
  const {ctx:c,w,h,u,ink,bg,title,sub,accent,accent2,index,a}=d;
  const ratio=2**(1.6*(a-.5)),chars=d.chars(title);
  if(index===0){
   const spine=Math.min(w*.255,.138*u*Math.sqrt(ratio)),band=h*.235;
   const pad=.045*u,x=spine+pad,bw=w-spine-2*pad;
   rect(c,ink,0,0,spine,h);
   const step=Math.min(.87*h/chars.length,spine*1.6/ratio);
   chars.forEach((ch,i)=>aspectLine(d,ch,spine*.14,(h-step*chars.length)*.5+i*step,spine*.72,step*.88,ratio,bg));
   const rows=d.wrap(title,Math.min(4,Math.max(1,Math.round(Math.sqrt(chars.length*h*ratio/(1.65*bw))))));
   const top=sub?.175*h:pad,bottom=h-band-pad,dy=(bottom-top)/rows.length;
   rows.forEach((s,i)=>aspectLine(d,s,x,top+i*dy,bw,dy*.92,ratio,ink));
   if(sub){
    d.fit(sub,x,h*.053,bw,h*.063,{align:'left',maxEm:u*.045,tracking:.1,weight:400});
    rect(c,accent2,x,h*.139,bw,u*.002);
   }
   rect(c,accent,spine,h-band,w-spine,band);
   aspectLine(d,title,x,h-band*.87,bw,band*.74,1/ratio,bg);
  }else if(index===1){
   const step=h*(sub?.26:.30);
   for(let i=0;i<3;i++){
    const r=ratio*2**((i-1)*.7),top=h*.049+i*step;
    rect(c,i===1?accent:accent2,w*.052,top,w*.896,u*.002);
    aspectLine(d,title,w*.054,top+step*.09,w*.716,step*.82,r,i===1?accent:ink,0);
    d.fit(Math.round(100*r)+'%',w*.785,top+step*.1,w*.157,.105*step,{align:'right',font:mono,weight:500});
    const edge=.071*u;
    rect(c,i===1?accent:ink,w*.942-edge*Math.sqrt(r),top+.84*step-edge/Math.sqrt(r),edge*Math.sqrt(r),edge/Math.sqrt(r));
   }
   colophon(d);
  }else{
   const count=Math.min(chars.length,Math.ceil(Math.sqrt(chars.length*w/h*1.28)));
   const whole=wholeWords?d.wrap(title,Math.ceil(chars.length/count)).map(s=>d.chars(s)):null;
   const rows=whole?.length??Math.ceil(chars.length/count),dy=(sub?.79:.91)*h/rows;
   for(let j=0;j<rows;j++){
    const part=whole?.[j]??chars.slice(j*count,(j+1)*count);
    const rates=part.map((_,i)=>ratio*2**(.9*Math.cos(Math.PI*(2*i+1)/part.length+2.5*a+j)));
    const scale=w*.9/rates.reduce((p,r)=>p+r,0);
    let x=w*.05;
    part.forEach((ch,i)=>{
     const width=rates[i]*scale,cy=.046*h+(j+.5)*dy;
     const height=dy*Math.min(.97,.52+.41/(.48+rates[i]));
     const alt=(i+j)%2;
     rect(c,alt?ink:accent,x,cy-height/2,width,height);
     aspectLine(d,ch,x+width*.055,cy-height*.425,width*.89,height*.85,rates[i],bg);
     x+=width;
    });
   }
   colophon(d);
  }
 }

 // Set a block of type at a common em, using predictable line breaks and
 // the actual ink extents. Cache its alpha across frames, never the photo.
 let previousMask;
 function stencil(d,width,height){
  const key=JSON.stringify([d.title,d.font,d.weight,d.size,width,height,typeof maskRevision==='number'?maskRevision:0]);
  if(previousMask?.key===key)return previousMask;
  const z=Math.min(1,.7+d.size*.27);
  const aspect=d.fit(d.title,0,0,1e6,1,{measure:true}).w;
  const lines=d.wrap(d.title,Math.min(5,Math.max(1,Math.round(Math.sqrt(aspect*height/width*.85)))));
  const em=Math.min(...lines.map(s=>d.fit(s,0,0,width*z,height*z/lines.length/1.09,{measure:true}).em));
  const blocks=lines.map(t=>d.fit(t,0,0,width,height,{measure:true,maxEm:em}));
  const bw=Math.max(1,...blocks.map(b=>b.w)),gap=em*.094;
  const bh=Math.max(1,blocks.reduce((p,row)=>p+row.h,0)+gap*(lines.length-1));
  const scale=Math.min(1120/bw,740/bh,490/Math.max(1,em));
  const w=Math.ceil(bw*scale)+4,h=Math.ceil(bh*scale)+4;
  const m=paper(w,h);m.save();m.translate(2,2);m.scale(scale,scale);
  let y=0;
  lines.forEach((s,i)=>{
   d.fit(s,0,y,bw,blocks[i].h,{maxEm:em,ctx:m,color:'#fff'});
   y+=blocks[i].h+gap;
  });
  m.restore();
  const pixels=m.getImageData(0,0,w,h).data,alpha=new Uint8Array(w*h);
  for(let i=0;i<alpha.length;i++)alpha[i]=pixels[i*4+3];
  previousMask={key,w,h,em:em*scale,scale,canvas:m.canvas,alpha,paint:paper(w,h)};
  return previousMask;
 }
 function print(c,mask,x,y,w,h){
  const scale=Math.min(w/mask.w,h/mask.h,1/mask.scale),bw=mask.w*scale,bh=mask.h*scale;
  c.drawImage(mask.paint.canvas,x+(w-bw)*.5,y+(h-bh)*.5,bw,bh);
 }

 // A small luminance map is enough. If no photograph was selected, sample
 // a sun over three overlapping ridges. No network image is needed.
 let samples;
 function sampleLight(photo,w,h,shift){
  if(!samples||samples.canvas.width!==w||samples.canvas.height!==h)samples=paper(w,h);
  const sw=photo?.naturalWidth||photo?.videoWidth||photo?.width;
  const sh=photo?.naturalHeight||photo?.videoHeight||photo?.height;
  if(sw&&sh){
   const z=1.35*Math.max(w/sw,h/sh);
   rect(samples,'white',0,0,w,h);
   samples.drawImage(photo,(w-sw*z)*shift,(h-sh*z)*.5,sw*z,sh*z);
  }else{
   const c=samples,x=w*(1.03-1.06*shift),r=Math.min(w*.27,h*.52);
   const sky=c.createLinearGradient(0,0,0,h);
   sky.addColorStop(0,'#656565');sky.addColorStop(.62,'#fcfcfc');sky.addColorStop(1,'#aaa');
   rect(c,sky,0,0,w,h);
   c.beginPath();c.arc(x,.39*h,r,0,tau);c.fillStyle='#222';c.fill();
   for(let i=0;i<3;i++){
    c.beginPath();c.moveTo(0,h);
    for(let j=0;j<=w;j++){
     const q=(j-x)/w+i*.42;
     c.lineTo(j,h*(.42+i*.19+.16*Math.sin(7*q)+.07*Math.cos(17*q)));
    }
    c.lineTo(w,h);c.closePath();c.fillStyle=['#c5c5c5','#666','#151515'][i];c.fill();
   }
  }
  return samples.getImageData(0,0,w,h).data;
 }
 function paintPhototone(d){
  const {w,h,ctx:c,ink,bg,accent,accent2,a,b,t,index}=d;
  const ht=(d.sub?.76:.86)*h,m=stencil(d,w*.92,ht),g=m.paint;
  // Interpolate between two bounded resolutions. Clamping a single pitch
  // would make the slider flat for long titles that already hit the grid cap.
  const fine=Math.max(3,m.em/79,m.w/232,m.h/142);
  const coarse=Math.max(fine*1.8,m.em/24,m.w/82,m.h/50);
  const pitch=coarse+(fine-coarse)*b;
  const nx=Math.ceil(m.w/pitch),ny=Math.ceil(m.h/pitch),dx=m.w/nx,dy=m.h/ny;
  const shift=.1+.8*a+.095*Math.sin(t*1.25);
  const p=sampleLight(d.photo,nx,ny,shift);
  g.clearRect(0,0,m.w,m.h);
  g.fillStyle=ink;
  const paths=[new Path2D(),new Path2D(),new Path2D()];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
   const at=(i+j*nx)*4,light=(p[at]*.2126+p[at+1]*.7152+p[at+2]*.0722)/255;
   const tone=light<.35?0:light<.69?1:2;
   const x=dx*(i+.5),y=dy*(j+.5),path=paths[tone];
   if(index===1){
    const thickness=dy*(.18+.87*(1-light));
    path.rect(i*dx-.42,y-thickness/2,dx+.84,thickness);
   }else{
    const r=index===0?pitch*[.653,.456,.248][tone]:pitch*(.25+.43*Math.abs(light-.5));
    path.moveTo(x+r,y);path.arc(x,y,r,0,tau);
   }
  }
  const colors=index===2?[bg,accent2,accent]:[ink,ink,ink];
  if(index===2)rect(g,ink,0,0,m.w,m.h);
  paths.forEach((path,i)=>{
   g.fillStyle=colors[i];g.fill(path);
  });
  g.globalCompositeOperation='destination-in';g.drawImage(m.canvas,0,0);g.globalCompositeOperation='source-over';
  print(c,m,0,.066*h,w,ht);
  // The mark and the moving field share one position, including when the
  // selected image is flat and yields a single tone everywhere.
  rect(c,accent2,w*.054,h*.039,w*.892,.002*d.u);
  rect(c,accent,w*(.054+.852*shift),h*.032,w*.04,.016*h);
  colophon(d);
 }

 // Signed distance to the nearest edge by two chamfer passes. Distance is
 // measured separately in ink and paper so both kinds of area can be ranked.
 function distances(m){
  if(m.distance)return m.distance;
  const {w,h,alpha}=m,D=new Float32Array(w*h);
  // Exclude the transparent guard pixels and line-fitting slack from
  // the area denominator. Use the tight bounds of the same binary mask.
  let left=w,right=-1,top=h,bottom=-1;
  for(let i=0;i<D.length;i++){
   const inside=alpha[i]>=128;
   if(inside){
    const x=i%w,y=Math.floor(i/w);
    left=Math.min(left,x);right=Math.max(right,x);
    top=Math.min(top,y);bottom=y;
   }
   const edge=inside!==(alpha[i-1]>=128)||inside!==(alpha[i+1]>=128)||
    inside!==(alpha[i-w]>=128)||inside!==(alpha[i+w]>=128);
   D[i]=edge?.5:w+h;
  }
  for(const step of [1,-1]){
   let i=step>0?w+1:D.length-w-2;
   for(let n=0;n<D.length-2*w-2;n++,i+=step){
    const row=i-step*w;
    D[i]=Math.min(D[i],D[i-step]+1,D[row]+1,D[row-step]+1.4142,D[row+step]+1.4142);
   }
  }
  m.bounds={left,right,top,bottom};m.distance=D;return D;
 }
 function rankedInk(m,b,groove){
  const name=groove?'grooved':'spread';
  if(m[name]?.b===b)return m[name];
  const {w,h,em,alpha}=m,dist=distances(m);
  const rank=new Uint16Array(w*h),hist=new Uint32Array(65536);
  const pitch=Math.max(4,em/(9+27*b)),hair=Math.max(.9,.014*em);
  const wave=Array.from({length:w},(_,x)=>groove?.55*Math.sin(x*tau/(pitch*3.8)):1+.2*Math.cos(tau*x/pitch));
  let total=0;
  const {left,right,top,bottom}=m.bounds;
  for(let y=top;y<=bottom;y++)for(let x=left,i=y*w+left;x<=right;x++,i++){
   const inside=alpha[i]>=128;
   if(groove&&!inside)continue;
   // Thin contours survive the grooving. For coverage over the full
   // bounding box the ranked front expands outward in a series of bays.
   // Reserve a white hairline as the growing fronts approach one
   // another. Even a dense field keeps the original counters visible.
   const z=groove?
    Math.min(1,dist[i]/(.23*pitch))*Math.abs(Math.sin(Math.PI*(y/pitch+wave[x]))):
    !inside&&dist[i]<hair?.96+.04*dist[i]/hair:
    .5+(inside?-1:1)*Math.atan(dist[i]/pitch*wave[x])*.90/Math.PI;
   const order=Math.floor(65534*z)+1;
   rank[i]=order;hist[order]++;total++;
  }
  return m[name]={rank,hist,total,b};
 }
 function cover(d,m,groove,x,y,w,h){
  const {rank,hist,total}=rankedInk(m,d.b,groove);
  const target=Math.round(total*(.2+.6*d.a));
  let k=1,before=0;
  while(k<hist.length-1&&before+hist[k]<target)before+=hist[k++];
  // A partially covered tied bin keeps the percentage exact, without a
  // sweep across identical stems. Display ink is applied after ranking.
  const g=m.paint,cells=g.createImageData(m.w,m.h),atCut=Math.round(255*(target-before)/(hist[k]||1));
  for(let i=0;i<rank.length;i++)if(rank[i])cells.data[i*4+3]=rank[i]<k?255:rank[i]===k?atCut:0;
  g.putImageData(cells,0,0);
  g.globalCompositeOperation='source-in';rect(g,d.ink,0,0,m.w,m.h);g.globalCompositeOperation='source-over';
  print(d.ctx,m,x,y,w,h);
 }
 function paintCoverage(d){
  const {ctx:c,w,h,u,a,index,accent,ink,sub}=d;
  const split=index===2,area=(sub?.74:.84)*h,top=h*.052,percentage=Math.round(20+a*60);
  const row=split?area*.48:area;
  const m=stencil(d,w*.89,row*.78);
  for(let i=0;i<(split?2:1);i++){
   const groove=split?!i:index===0,y=top+i*.52*area;
   cover(d,m,groove,w*.05,y+.17*row,w*.9,.81*row);
   const label=groove?'INK':'AREA';
   d.fit(label,w*.055,y,w*.16,row*.09,{align:'left',font:mono,weight:600,maxEm:.049*u});
   d.fit(percentage+'%',w*.775,y,w*.17,row*.09,{align:'right',font:mono,weight:600,maxEm:.058*u,color:accent});
   const dy=y+row*.043;
   rect(c,ink,w*.24,dy,w*.50,.0035*u);
   rect(c,accent,w*.24,dy-u*.007,w*.50*percentage/100,u*.0175);
  }
  colophon(d);
 }

 // Follow the outside contour in the direction that keeps ink to the
 // right. Measure how far each normal may travel inside the letter.
 function contours(m){
  if(m.curves)return m.curves;
  const {w,h,alpha,em}=m,step=Math.max(1,Math.floor(em/135));
  // Diagonally adjacent cells meet at one vertex with two exits. Keep
  // both so that a thin diagonal never truncates the next contour.
  const nx=Math.ceil(w/step)+1,edge=new Map(),fork=new Map();
  function add(p,q){
   if(edge.has(p))fork.set(p,q);
   else edge.set(p,q);
  }
  const solid=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&alpha[Math.floor(x)+w*Math.floor(y)]>=128;
  for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step)if(solid(x,y)){
   const p=x/step+nx*(y/step);
   if(!solid(x,y-step))add(p,p+1);
   if(!solid(x+step,y))add(p+1,p+1+nx);
   if(!solid(x,y+step))add(p+1+nx,p+nx);
   if(!solid(x-step,y))add(p+nx,p);
  }
  const curves=[];
  while(edge.size){
   const start=edge.keys().next().value,points=[];
   let p=start,area=0;
   while(edge.has(p)){
    const q=edge.get(p);
    area+=(p%nx)*Math.floor(q/nx)-(q%nx)*Math.floor(p/nx);
    points.push({x:(p%nx-.5)*step,y:(Math.floor(p/nx)-.5)*step});
    if(fork.has(p)){edge.set(p,fork.get(p));fork.delete(p)}
    else edge.delete(p);
    p=q;if(p===start)break;
   }
   const n=points.length;
   if(area<=0||n<16)continue;
   const frame=points.map(({x,y},i)=>{
    const left=points[(i+n-4)%n],right=points[(i+4)%n];
    const dx=right.x-left.x,dy=right.y-left.y,len=Math.hypot(dx,dy)||1;
    const ux=dx/len,uy=dy/len;
    let reach=step;
    while(reach<em*.20&&solid(x-uy*reach,y+ux*reach))reach+=step;
    return {x,y,ux,uy,reach};
   });
   // Average the pen reach around the tip, where the two sides meet.
   const path=[];
   let length=0;
   frame.forEach((_,i)=>{
    let reach=0,sx=0,sy=0,tx=0,ty=0;
    for(let j=-3;j<=3;j++){
     const pt=frame[(i+j+n)%n];
     reach+=pt.reach/7;sx+=pt.x/7;sy+=pt.y/7;tx+=pt.ux/7;ty+=pt.uy/7;
    }
    const size=Math.min(em*.084,.43*reach),norm=Math.hypot(tx,ty)||1;
    if(i)length+=Math.hypot(sx-path[i-1].x,sy-path[i-1].y);
    path.push({x:sx,y:sy,ux:tx/norm,uy:ty/norm,size,length});
   });
   length+=Math.hypot(path[0].x-path[n-1].x,path[0].y-path[n-1].y);
   if(length>0)curves.push({path,length});
  }
  m.curves=curves;return curves;
 }
 function loops(d,m,factor){
  const g=m.paint,ink=d.ink,em=m.em;
  rect(g,ink,0,0,m.w,m.h);
  const width=Math.max(.8,em*(.0023+d.b*.011));
  g.lineCap='round';g.lineJoin='round';
  for(const {path,length} of contours(m)){
   const cycles=Math.max(1,Math.round(length/em*(5+12*d.a)*factor));
   const pitch=length/cycles;
   g.beginPath();
   let px=0,py=0;
   for(let i=0;i<path.length+2;i++){
    const {x,y,ux,uy,size,length:at}=path[i%path.length];
    const phi=at/pitch*tau-d.t*2.2;
    const along=pitch*.33*Math.sin(phi),normal=size*(1+.81*Math.cos(phi));
    const xx=x+ux*along-uy*normal,yy=y+uy*along+ux*normal;
    if(i===1)g.moveTo((px+xx)*.5,(py+yy)*.5);
    if(i>1)g.quadraticCurveTo(px,py,(px+xx)*.5,(py+yy)*.5);
    px=xx;py=yy;
   }
   g.closePath();
   g.lineWidth=width*1.55;g.strokeStyle=d.bg;g.stroke();
   g.lineWidth=width*.48;g.strokeStyle=d.accent;g.stroke();
  }
 }
 function facets(d,m){
  const g=m.paint,s=Math.max(7,m.em/(4+d.a*10)),cx=m.w/s,cy=m.h/s;
  rect(g,d.ink,0,0,m.w,m.h);
  function vertex(i,j){
   const q=2.7*i+1.3*j+d.t*1.2;
   return [s*(i+.3*Math.sin(q)),s*(j+.29*Math.cos(1.7*i+3.5*j+d.t*.91))];
  }
  g.lineWidth=s*(.012+.09*d.b);
  g.lineJoin='round';g.strokeStyle=d.bg;
  for(let j=-1;j<=cy;j++)for(let i=-1;i<=cx;i++){
   const p=vertex(i,j),q=vertex(i+1,j+1);
   for(const [k,r] of [vertex(i,j+1),vertex(i+1,j)].entries()){
    const light=Math.sin(i*1.47+j*2.736+k*1.38+d.t*1.3);
    g.fillStyle=light>.47?d.ink:light>-.24?d.accent2:d.accent;
    g.beginPath();g.moveTo(...p);g.lineTo(...r);g.lineTo(...q);g.closePath();
    g.fill();g.stroke();
   }
  }
 }
 function paintInlay(d){
  const {w,h,index}=d,triptych=index===2,stacked=triptych&&(w<h||d.chars(d.title).length>2);
  const width=triptych&&!stacked?w*.301:w*.90;
  const height=(d.sub?.79:.89)*h/(stacked?3:1);
  const m=stencil(d,width*.97,height*(stacked?.89:.96)),g=m.paint;
  for(let i=0;i<(triptych?3:1);i++){
   if(index===1)facets(d,m);
   else loops(d,m,triptych?[.56,1,1.72][i]:1);
   g.globalCompositeOperation='destination-in';g.drawImage(m.canvas,0,0);g.globalCompositeOperation='source-over';
   const cx=triptych&&!stacked?w*(.5+(i-1)*.31):w*.5;
   print(d.ctx,m,cx-width*.5,h*.055+height*(stacked?i:0),width,height);
  }
  colophon(d);
 }
 return {paintAspect,paintPhototone,paintCoverage,paintInlay};
})();
