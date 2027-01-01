// Four material studies. Sample at a fixed pitch relative to the type, then
// draw in page units. A GIF and a high-DPI print use the same paths.
const {paintSuspended,paintToolpath,paintCoalesce,paintLenticular}=(()=>{
 const tau=Math.PI*2;
 const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 function noise(i){const x=Math.sin(78.233*i+7.02)*43758.5453;return x-Math.floor(x)}
 function bead(path,x,y,r){
  path.moveTo(x+r,y);path.arc(x,y,r,0,tau);
 }
 function stroke(c,path,color,width,alpha=1){
  c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=width;c.stroke(path);c.globalAlpha=1;
 }
 function fill(c,path,color,alpha=1){
  c.globalAlpha=alpha;c.fillStyle=color;c.fill(path);c.globalAlpha=1;
 }
 function credit(d){
  if(d.sub)d.fit(d.sub,d.w*.065,d.h*.885,d.w*.87,d.h*.055,{maxEm:d.u*.052,tracking:.075,weight:'400'});
 }
 let lastKey,lastValue;
 function cache(d,kind,make){
  const key=JSON.stringify([kind,d.index,d.w,d.h,d.title,d.sub,d.font,d.weight,d.size,
   typeof maskRevision==='number'?maskRevision:0]);
  if(lastKey!==key){lastValue=make();lastKey=key}
  return lastValue;
 }

 // Keep a line intact for shaping and measure the actual outlines before
 // choosing the grid. One empty cell all around simplifies tracing.
 function layout(d,text,w,h){
  const z=.69+.31*d.size,desired=d.fit(text,0,0,1e5,1,{measure:true}).w;
  const lines=d.wrap(text,Math.min(5,Math.max(1,Math.round(Math.sqrt(.85*desired*h/w)))));
  const em=Math.min(...lines.map(line=>d.fit(line,0,0,w*z,h*z/(lines.length*1.14),{measure:true}).em));
  const boxes=lines.map(s=>d.fit(s,0,0,w*z,h*z,{maxEm:em,measure:true}));
  const width=Math.max(...boxes.map(box=>box.w));
  const gap=Math.min(.17*em,h*.1);
  const height=boxes.reduce((v,box)=>v+box.h,0)+gap*(boxes.length-1);
  let y=0;
  const runs=boxes.map((box,i)=>{
   const run={text:lines[i],y,h:box.h,w:box.w};
   y+=box.h+gap;return run;
  });
  return {width,height,runs,em};
 }
 function typeset(d,g,box,color,ox=0,oy=0){
  const {runs,width,em}=box;
  for(const row of runs)d.fit(row.text,ox,oy+row.y,width,row.h,{ctx:g,color,maxEm:em});
 }
 function sample(d,box,step,limit=16000){
  const {width,height}=box;
  const pitch=Math.max(step,width/560,height/390,Math.sqrt(width*height/limit));
  const nx=Math.ceil(width/pitch)+2,ny=Math.ceil(height/pitch)+2;
  const oversample=limit>30000?2:4;
  const canvas=document.createElement('canvas');
  canvas.width=nx*oversample;canvas.height=ny*oversample;
  const g=canvas.getContext('2d',{willReadFrequently:true});
  const dx=(nx*pitch-width)/2,dy=(ny*pitch-height)/2;
  g.scale(oversample/pitch,oversample/pitch);
  typeset(d,g,box,'#fff',dx,dy);
  const pixels=g.getImageData(0,0,canvas.width,canvas.height).data;
  const cells=new Uint8Array(nx*ny);
  for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){
   let sum=0;
   for(let j=0;j<oversample;j++){
    let k=((y*oversample+j)*canvas.width+x*oversample)*4+3;
    for(let i=0;i<oversample;i++,k+=4)sum+=pixels[k];
   }
   cells[y*nx+x]=Math.round(sum/(oversample*oversample));
  }
  return {nx,ny,pitch,cells,dx,dy};
 }
 function field(d,w,h,resolution){
  const box=layout(d,d.title,w,h);
  const grid=sample(d,box,box.em/resolution);
  const {nx,ny,cells,pitch}=grid,points=[],columns=[];
  for(let x=1;x<nx-1;x++){
   const beads=[];
   for(let y=1;y<ny-1;y++){
    const i=x+nx*y;
    if(cells[i]<49)continue;
    const point={x:(x+.5-nx/2)*pitch,y:(y+.5-ny/2)*pitch,i,
     coverage:Math.sqrt(cells[i]/255),r:noise(i),phi:noise(23*i)*tau};
    points.push(point);beads.push(point);
   }
   if(beads.length)columns.push({x:beads[0].x,beads,end:beads.at(-1).y});
  }
  return {...grid,...box,points,columns};
 }

 function paintSuspended(d){
  const {ctx:c,w,h,u,index,t,a,b,ink,accent,accent2}=d;
  const crystal=index===1,twin=index===2;
  const data=cache(d,'beads',()=>field(d,w*.81,h*(d.sub?.49:.59),crystal?28:32));
  const {columns,width,pitch}=data,cy=h*(d.sub?.495:.545),top=h*.06;
  const radius=pitch*(.26+.29*b),period=7.4,seconds=(t+1.15)%period;
  const gust=Math.sin(Math.PI*seconds/period)**2;
  c.translate(w/2,0);
  for(let layer=twin?1:0;layer>=0;layer--){
   const threads=new Path2D(),pins=new Path2D(),beads=new Path2D(),edges=new Path2D(),drops=new Path2D();
   for(const {x,beads:column,end} of columns){
    const phase=x/width,arc=1-4*phase*phase;
    const pivot=top+(crystal?.104*h*arc:0);
    const tail=crystal?h*(.105*arc+.015):.7*pitch;
    const length=cy+end+tail-pivot;
    const frequency=2.9*Math.sqrt(.56*h/length);
    // Pendulums share a gust but not a period. Keep the pivot fixed and
    // conserve string length, including the terminal weight.
    const angle=(layer?-1:1)*a*Math.min(.26,.105*w/h,.45*(w-width)/h)*gust*
      Math.sin(frequency*seconds+phase*3.8+layer*.69);
    const sx=Math.sin(angle),sy=Math.cos(angle),x0=x+(layer?.67*pitch:0);
    const xe=x0+length*sx,ye=pivot+length*sy;
    threads.moveTo(x0,pivot);threads.lineTo(xe,ye);
    bead(pins,x0,pivot,pitch*.205);
    for(const p of column){
     const dist=cy+p.y-pivot;
     const X=x0+dist*sx,Y=pivot+dist*sy,R=radius*(.63+.37*p.coverage);
     if(crystal){
      beads.moveTo(X,Y-R*1.32);beads.lineTo(X+R,Y);beads.lineTo(X,Y+R*1.32);beads.lineTo(X-R,Y);beads.closePath();
      edges.moveTo(X,Y-R*1.32);edges.lineTo(X+R,Y);edges.lineTo(X,Y+R*1.32);edges.closePath();
     }else bead(beads,X,Y,R);
    }
    if(crystal||column.length>3)bead(drops,xe,ye,radius*(crystal?1.18:.76));
   }
   stroke(c,threads,ink,Math.max(.00065*u,pitch*.085),layer?.12:.22);
   fill(c,pins,ink,.68);
   fill(c,beads,layer?accent:ink,layer?.79:twin?.9:1);
   if(crystal)fill(c,edges,accent2,.76);
   fill(c,drops,layer?accent2:accent);
  }
  c.translate(-w/2,0);
  credit(d);
 }

 // Thin the mask in alternating sub-passes. A point can be removed only
 // if its neighbours will remain connected and it is not a line end.
 function centerLines({nx,ny,cells}){
  const mask=cells.map(v=>v>100?1:0),remove=[];
  const step=[-nx,1-nx,1,1+nx,nx,nx-1,-1,-1-nx];
  let changed=true;
  while(changed){
   changed=false;
   for(const pass of [0,1]){
    for(let i=nx+1;i<mask.length-nx-1;i++)if(mask[i]){
     const n=mask[i-nx],s=mask[i+nx],e=mask[i+1],w=mask[i-1];
     if(pass?n*w*(e+s):e*s*(n+w))continue;
     let count=0,rises=0,prev=mask[i-1-nx];
     for(const offset of step){
      const next=mask[i+offset];count+=next;rises+=next&&!prev?1:0;prev=next;
     }
     if(count>1&&count<7&&rises===1)remove.push(i);
    }
    if(remove.length)changed=true;
    for(const i of remove)mask[i]=0;
    remove.length=0;
   }
  }
  // A period, colon or dot on an i can collapse to a single point (or
  // vanish in a 2×2 pass). Give those punches their own circular cut.
  const paths=[],seen=new Uint8Array(mask.length);
  for(let i=nx+1;i<mask.length-nx-1;i++)if(cells[i]>100&&!seen[i]){
   const component=[i];seen[i]=1;
   let left=nx,right=0,top=ny,bottom=0,spine=0;
   for(let n=0;n<component.length;n++){
    const j=component[n],x=j%nx,y=Math.floor(j/nx);
    left=Math.min(x,left);right=Math.max(x,right);top=Math.min(y,top);bottom=Math.max(y,bottom);
    spine+=mask[j];
    for(const k of step)if(!seen[j+k]&&cells[j+k]>100){
     seen[j+k]=1;component.push(j+k);
    }
   }
   if(spine>2)continue;
   for(const j of component)mask[j]=0;
   const cx=(left+right+1-nx)/2,cy=(top+bottom+1-ny)/2;
   const r=Math.max(.48,.34*Math.min(right-left+1,bottom-top+1));
   paths.push(Array.from({length:r>1.6?19:4},(_,k)=>{
    const theta=tau*k/(r>1.6?18:3),dx=Math.cos(theta),dy=Math.sin(theta);
    return {x:cx+r*dx,y:cy+r*dy,dx,dy};
   }));
  }
  // Trace each undirected edge once. A branch starts a fresh tool pass.
  const nodes=new Map();
  for(let i=nx+1;i<mask.length-nx-1;i++)if(mask[i]){
   const links=step.flatMap((offset,k)=>{
    if(!mask[i+offset])return [];
    if(k%2&&(mask[i+step[k-1]]||mask[i+step[(k+1)%8]]))return [];
    return [i+offset];
   });
   // Measure clearance on the uncut mask. Parallel passes converge
   // to a single track where the original stem becomes too narrow.
   let clearance=5;
   for(let k=0;k<8;k++){
    for(let j=1;j<=clearance;j++)if(cells[i+j*step[k]]<=100){
     clearance=Math.min(clearance,(j-.5)*(k%2?Math.SQRT2:1));break;
    }
   }
   nodes.set(i,{links:new Set(links),branch:links.length!==2,clearance,x:i%nx+.5-nx/2,y:Math.floor(i/nx)+.5-ny/2});
  }
  for(const branch of [true,false])for(const [root,node] of nodes){
   if(node.branch!==branch)continue;
   while(node.links.size){
    let prev=root,next;const path=[node];
    do{
     const current=nodes.get(prev);
     next=current.links.values().next().value;
     current.links.delete(next);nodes.get(next).links.delete(prev);
     path.push(nodes.get(next));prev=next;
    }while(nodes.get(next).links.size&&!nodes.get(next).branch);
    // Average normals over several cells so diagonal cuts stay smooth.
    const curve=path.map(({x,y,clearance},i)=>{
     const p=path[Math.max(0,i-2)],q=path[Math.min(path.length-1,i+2)];
     const dist=Math.hypot(q.x-p.x,q.y-p.y)||1;
     if(i>0&&i<path.length-1){x=(x*2+p.x+q.x)/4;y=(y*2+p.y+q.y)/4}
     const gain=Math.min(1,(p.clearance+clearance*2+q.clearance)/12);
     return {x,y,dx:(p.y-q.y)*gain/dist,dy:(q.x-p.x)*gain/dist};
    });
    paths.push(curve);
   }
  }
  return paths;
 }
 function mill(d,data,cy,count,color){
  const {ctx:c,w,b,accent}=d,{pitch,paths}=data;
  const radius=.42+1.03*b,spacing=1.24+1.05*b;
  const cuts=new Path2D(),starts=new Path2D();
  c.save();c.translate(w/2,cy);c.scale(pitch,pitch);
  for(const path of paths){
   const passes=path.length<5?1:count,first=path[0];
   const from=-(passes-1)*.5*spacing;
   cuts.moveTo(first.x+first.dx*from,first.y+first.dy*from);
   if(path.length>10)bead(starts,first.x+first.dx*from,first.y+first.dy*from,radius*1.47);
   for(let j=0;j<passes;j++){
    const side=from+spacing*j,dir=j%2?-1:1;
    let i=dir>0?0:path.length-1;
    const p=path[i];
    if(j){
     const mid=side-.5*spacing;
     cuts.quadraticCurveTo(p.x+p.dx*mid-dir*p.dy*spacing,p.y+p.dy*mid+dir*p.dx*spacing,
       p.x+p.dx*side,p.y+p.dy*side);
    }
    for(i+=dir;i>=0&&i<path.length;i+=dir){
     const q=path[i];
     cuts.lineTo(q.x+side*q.dx,q.y+side*q.dy);
    }
   }
  }
  c.lineJoin='round';c.lineCap='round';
  stroke(c,cuts,color,1.58*radius);
  fill(c,starts,accent);
  c.restore();
 }
 function weave(d,data,cy){
  const {ctx:c,w,a,b,ink,accent}=d,{nx,ny,pitch,cells}=data;
  const step=5.8-3.9*a,thread=new Path2D(),knots=new Path2D();
  let previous=[];
  c.save();c.translate(w/2,cy);c.scale(pitch,pitch);
  for(let row=0;row*step<ny-1;row++){
   const y=row*step+.5-ny/2,k=Math.floor(row*step)*nx,rowSpans=[];
   for(let x=1;x<nx-1;x++){
    if(cells[k+x]<50)continue;
    const left=x-nx/2;
    while(cells[k+x]>49)x++;
    const right=x-nx/2;
    const [start,end]=row%2?[right,left]:[left,right];
    thread.moveTo(start,y);thread.lineTo(end,y);
    const prev=previous.find(p=>!p.used&&p.right>left&&p.left<right&&Math.abs(p.end-start)<step*1.6);
    if(prev){
     const out=(row%2?1:-1)*step*.77;
     thread.moveTo(prev.end,y-step);
     thread.bezierCurveTo(prev.end+out,y-step,start+out,y,start,y);
     prev.used=true;
    }else bead(knots,start,y,1+b);
    rowSpans.push({left,right,end});
   }
   previous=rowSpans;
  }
  c.lineCap='round';stroke(c,thread,ink,.73+b*1.57);fill(c,knots,accent);
  c.restore();
 }
 function paintToolpath(d){
  const {w,h,sub,a,index,ink,accent2}=d;
  const cy=h*(sub?.455:.5),pair=index===2;
  const data=cache(d,'cut',()=>{
   const box=layout(d,d.title,w*.83,h*(pair?.306:.61));
   const grid=sample(d,box,box.em/74,115000);
   if(index!==1)grid.paths=centerLines(grid);
   return grid;
  });
  const passes=1+Math.round(3*a);
  if(index===1)weave(d,data,cy);
  else if(pair){
   mill(d,data,cy-h*.198,1,accent2);
   mill(d,data,cy+h*.198,passes,ink);
  }else mill(d,data,cy,passes,ink);
  credit(d);
 }

 function assemble(d){
  const grid=field(d,d.w*.8,d.h*(d.sub?.58:.67),28);
  const {points,nx,ny,pitch,width,height,em,runs}=grid;
  const cells=new Array(nx*ny);
  // Approximate each letter's split by its advance, keeping the mask
  // itself shaped by the browser (including combining marks).
  const c=d.ctx;
  c.save();c.font=d.weight+' 100px '+d.font;
  const spans=runs.map(row=>{
   let left=-row.w/2;
   const letters=d.chars(row.text).map(letter=>c.measureText(letter).width);
   const factor=row.w/(letters.reduce((sum,v)=>sum+v,0)||1);
   return letters.map(value=>{
    const w=value*factor;left+=w;return {end:left,mid:left-w/2};
   });
  });
  c.restore();
  for(const p of points){
   const row=Math.max(0,runs.findIndex(r=>r.y+r.h+pitch>=p.y+height/2));
   const span=spans[row].find(glyph=>glyph.end>=p.x)??spans[row].at(-1);
   p.side=p.x<span.mid?-1:1;
   p.order=(row+.5+p.x/width)/runs.length;
   p.close=Math.abs(p.x-span.mid)<.04*em;
   cells[p.i]=p;
  }
  for(const p of points)p.neighbours=[cells[p.i-1],cells[p.i-nx]].filter(Boolean);
  return grid;
 }
 function paintCoalesce(d){
  const {ctx:c,w,h,u,index,t,a,b,ink,accent,accent2}=d;
  const {points,pitch,em}=cache(d,'join',()=>assemble(d));
  const links=new Path2D(),solid=new Path2D(),loose=new Path2D(),join=new Path2D();
  const phase=.5+.5*Math.cos((t-1.52)*1.08);
  const progress=.70*a+1.10*phase**2.9-.29;
  const travel=(.13+.83*b)*Math.min(em,u*.29);
  const cy=h*(d.sub?.447:.5);
  for(const p of points){
   const rank=index===2?.69*p.order+.31*p.r:index===1?.25*p.r+.44*p.order+.13:.76*p.r;
   const amount=smooth((progress-rank+.03)/.29);
   const wave=Math.sin(t+p.phi)*.12,drift=travel*(1-amount);
   const dx=index===1?p.side*(.43+.08*p.r):Math.cos(p.phi)*(.21+p.r)+wave;
   const dy=index===1?wave*.39:Math.sin(p.phi)*(.2+p.r)+wave;
   p.X=w*.5+p.x+dx*drift;p.Y=cy+p.y+dy*drift;
   const r=pitch*(.16+.24*amount)*(.67+.33*p.coverage);
   bead(amount<.24?loose:amount<.83||(index===1&&p.close)?join:solid,p.X,p.Y,r);
  }
  for(const p of points)for(const q of p.neighbours){
   if((p.X-q.X)**2+(p.Y-q.Y)**2>pitch*pitch*2.45)continue;
   links.moveTo(p.X,p.Y);links.lineTo(q.X,q.Y);
  }
  c.lineCap='round';
  stroke(c,links,ink,pitch*.57);
  fill(c,solid,ink);fill(c,loose,accent2,.86);fill(c,join,accent);
  credit(d);
 }

 // Left and right faces share a hinge. In the middle only the pinheads
 // are visible. The third study keeps both readings available at all times.
 function paintLenticular(d){
  const {ctx:c,w,h,u,index,a,b,title,sub,ink,accent,accent2}=d;
  const eye=2*a-1,pair=index===2,needles=index===1;
  const pitch=u*(.008+.016*b);
  function panel(y,height,side,text,color){
   const amount=pair?.71+.26*eye*side:smooth(Math.abs(eye)*1.2);
   const box=layout(d,text,w*.83,height*.69);
   const dx=(w-box.width)/2,dy=y-box.height/2;
   const guides=new Path2D(),front=new Path2D(),glints=new Path2D();
   const step=needles?Math.max(pitch*.76,Math.sqrt(w*height/18000)):pitch;
   const length=step*(.11+amount*.89);
   const rise=needles?step*.75:height*.816;
   const cols=Math.ceil(w*.472/step),rows=needles?Math.floor(height*.401/step):0;
   for(let ix=-cols;ix<=cols;ix++){
    const x=w*.5+ix*step;
    const start=x-side*length;
    if(!needles){
     guides.moveTo(x,y-rise/2);guides.lineTo(x,y+rise/2);
     front.rect(start,y-rise/2,side*length*.91,rise);
     glints.rect(start,y-rise/2,side*length*.16,rise);
     continue;
    }
    for(let j=-rows;j<=rows;j++){
     const yy=y+j*step;
     bead(guides,x,yy,.13*step);
     front.rect(start,yy-rise*.5,side*length,rise);
     glints.rect(x-side*length*.22,yy-rise*.5,side*length*.22,rise);
    }
   }
   if(needles)fill(c,guides,accent2,.39);
   else stroke(c,guides,accent2,step*.052,.28*amount);
   if(amount>0){
    c.save();c.clip(front);c.globalAlpha=amount**.45;
    typeset(d,c,box,color,dx,dy);
    c.clip(glints);c.globalAlpha=.29;typeset(d,c,box,accent2,dx,dy);
    c.restore();
   }
   if(!needles&&amount<.85){
    const pinheads=new Path2D();
    for(let ix=-cols;ix<=cols;ix++){
     const x=w*.5+ix*step;
     for(let j=-3;j<=3;j++)bead(pinheads,x,y+j*step,.21*step);
    }
    fill(c,pinheads,accent2,(.85-amount)*.86);
   }
  }
  if(pair){
   panel(.277*h,.467*h,-1,title,ink);
   panel(.723*h,.467*h,1,sub||title,accent);
  }else if(eye<=0)panel(h*.5,h,-1,title,ink);
  else panel(h*.5,h,1,sub||title,accent);
 }
 return {paintSuspended,paintToolpath,paintCoalesce,paintLenticular};
})();
