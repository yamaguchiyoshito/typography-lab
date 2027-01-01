// Windows in a text, projection onto staggered planes and outlines made
// entirely from type. Work in document coordinates to preserve export DPI.
const {paintErasure,paintPerspective,paintMicro}=(()=>{
 const tau=2*Math.PI;
 const words=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'word'}):null;
 function rect(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function polygon(c,color,coords){
  c.beginPath();
  for(const [x,y] of coords)c.lineTo(x,y);
  c.closePath();c.fillStyle=color;c.fill();
 }
 function footer(d,line,y,align='center'){
  if(line)d.fit(line,d.w*.055,y,d.w*.89,Math.min(d.h-y,d.u*.048),{align,maxEm:d.u*.042,tracking:.065});
 }
 function fragments(d){
  const units=words?[...words.segment(d.title)].map(s=>s.segment.trim()).filter(Boolean):[];
  if(units.length>=2&&units.length<=4)return units;
  if(units.length>4)return d.wrap(d.title,3);
  const chars=d.chars(d.title);
  // A short single word can stand as one window. Long words can also
  // cross the gutter without inserting any letters or losing diacritics.
  if(chars.length<5&&d.index!==2)return [d.title];
  const step=Math.ceil(chars.length/(d.index===2?2:3)),result=[];
  for(let i=0;i<chars.length;i+=step)result.push(chars.slice(i,i+step).join(''));
  return result;
 }
 function paintErasure(d){
  const {ctx:c,w,h,u,sub,a,b,index,ink}=d;
  const parts=fragments(d),spread=index===2,panels=spread?2:1;
  const bh=h*(sub?.82:.91),top=h*.045,margin=w*.046,gutter=spread?w*.05:0;
  const width=(w-2*margin-gutter)/panels,rows=Math.min(17,Math.max(8,Math.round(bh/(width*.079))));
  const step=bh/rows,bar=step*(.75+.13*d.size),gap=width*(.009+.043*b);
  const body=[d.title,sub].filter(Boolean).join('　');
  // Use only the visitor's text as underlying copy. Clip the two blocks
  // independently so opening up the paper never reveals half a neighbour.
  c.font='400 '+Math.min(bar*.57,u*.045)+'px '+d.font;c.textAlign='left';c.textBaseline='middle';
  const run=(body+'　').repeat(Math.min(90,2+Math.ceil(width/Math.max(1,c.measureText(body+'　').width))));
  function masked(x,y,length,j){
   if(length<.5)return;
   c.save();
   c.beginPath();c.rect(x,y,length,bar);c.clip();c.fillStyle=ink;
   c.fillText(run,x-(j%5)*.047*width,y+bar*.47);
   c.globalAlpha*=a;c.beginPath();
   const samples=1+Math.ceil(60*length/width);
   for(let k=0;k<=samples;k++)c.lineTo(x+k*length/samples,y+bar*.013*(1+Math.cos(j*25+k*7.32)));
   for(let k=samples;k>=0;k--)c.lineTo(x+k*length/samples,y+bar*(.985+.012*Math.sin(k*17.3+j*51)));
   c.closePath();c.fill();c.restore();
  }
  const slots=new Map();
  parts.forEach((s,i)=>{
   const slot=spread?Math.min(1,Math.floor(2*i/parts.length)):0;
   const pos=parts.length===1?.5:i/(parts.length-1);
   const line=Math.round((rows-1)*(.15+.7*pos));
   slots.set(line+slot*rows,{s,pos,i});
  });
  for(let p=0;p<panels;p++){
   const start=margin+p*(width+gutter);
   for(let j=0;j<rows;j++){
    const n=j+p*rows,entry=slots.get(n),y=top+step*j+(step-bar)/2;
    if(!entry){masked(start,y,width,n);continue}
    const box=d.fit(entry.s,0,0,width*.77,bar*Math.min(.84,.63*d.size),{measure:true});
    const at=spread?(p?.24:.76):index===1?entry.i%2:parts.length===1?.5:.13+entry.pos*.62;
    const x=start+gap+(width-2*gap-box.w)*at;
    masked(start,y,x-start-gap,n);
    d.fit(entry.s,x,y,box.w,bar);
    masked(x+box.w+gap,y,start+width-x-box.w-gap,n);
   }
  }
  if(spread)rect(c,ink,w*.4996,top,w*.0008,bh);
  footer(d,sub,h*.902,'right');
 }

 // Project the same word onto each facet, intersecting its ink with the
 // visible plane. At the central eye point every transform is the identity.
 function paintPerspective(d){
  const {ctx:c,w,h,u,ink,bg,accent,accent2,index,a,b,title,sub}=d;
  const eye=(a-.5)*2,depth=.28+.72*b,parallax=eye*depth*.22*w;
  const rows=d.wrap(title,w<h*.9?3:w<h*1.15?2:1);
  const height=Math.min(h*.64,h*.275*rows.length*(.6+.4*d.size)),cy=sub?h*.47:h*.50;
  function face(verts,color,x,y=0){
   c.save();
   polygon(c,color,verts.map(([l,t])=>[l*w,t*h]));c.clip();
   c.translate(x,y);
   const lh=height/rows.length,width=w*Math.min(.93,.61+.30*d.size);
   rows.forEach((s,i)=>d.fit(s,(w-width)/2,cy-height/2+i*lh,width,lh*.95,{color:ink}));
   c.restore();
  }
  const full=[[0,0],[1,0],[1,1],[0,1]];
  if(!index){
   const l=.18+depth*.18,r=1-l,k=.31*depth;
   const xs=[0,.125,l,r,.875,1],ys=[-.16,.04,k,k,.04,-.16];
   rect(c,accent2,0,0,w,h);
   c.save();c.globalAlpha=.33;polygon(c,ink,[[0,0],[w,0],[w*r,h*k],[w*l,h*k]]);c.restore();
   for(let j=0;j<5;j++){
    const x=xs[j],xx=xs[j+1],y=ys[j],yy=ys[j+1];
    face([[x,y],[xx,yy],[xx,1-yy],[x,1-y]],[accent,bg,accent,bg,accent][j],parallax*[0,.41,1,.41,0][j]);
   }
   rect(c,ink,w*.499,h*.026,w*.002,h*.12*depth);
  }else if(index===1){
   face(full,bg,parallax);
   for(let i=4;i>=0;i--){
    const x=.074+.75*(1-Math.pow(.69,i))+.023*i,span=(.072+.085*b)*Math.pow(.79,i);
    const rise=.16*depth*(i/4);
    face([[x,0],[x+span,0],[x+span,1],[x,1]],accent,parallax*i*.155);
    face([[x+span,0],[x+span+.045*depth,rise],[x+span+.045*depth,1-rise],[x+span,1]],accent2,parallax*(.15+i*.15));
   }
  }else{
   const y=.47+.07*(b-.5);
   face([[0,0],[1,0],[1,y],[0,y]],bg,parallax*.6);
   face([[0,y],[1,y],[1,1],[0,1]],accent,-parallax*.4);
   c.save();c.globalAlpha=.42;
   for(let i=-4;i<=4;i++){
    const x=w*(.5+i*.125),X=w*(.5+i*(.125+.19*depth)-eye*.1);
    polygon(c,accent2,[[x,y*h],[X,h],[X+.003*w,h]]);
   }c.restore();
  }
  if(sub)footer(d,sub,h*.884);
 }

 // Arc-length sampling keeps the same type pitch around sharp bends
 // and along nearly straight segments. Never draw a guide curve.
 function paintMicro(d){
  const {ctx:c,w,h,u,title,sub,index,a,b,ink,accent}=d;
  const chars=d.chars(title+'　'),cx=w*.5,cy=h*.462;
  const unit=u*(.74+.26*d.size);
  c.textAlign='center';c.textBaseline='middle';
  function path(fn,em,color,offset=0,steps=360){
   c.font=d.weight+' '+em+'px '+d.font;c.fillStyle=color;
   let [x,y]=fn(0),until=em*.5,i=offset;
   for(let j=1;j<=steps;j++){
    const [xx,yy]=fn(j/steps),dx=xx-x,dy=yy-y,len=Math.hypot(dx,dy);
    if(len>0)while(until<=len){
     const letter=chars[i++%chars.length];
     if(letter.trim()){
      c.save();c.translate(x+dx*until/len,y+dy*until/len);c.rotate(Math.atan2(dy,dx));c.fillText(letter,0,0);c.restore();
     }
     until+=em*1.08;
    }
    until-=len;x=xx;y=yy;
   }
  }
  if(!index){
   const width=Math.min(w*.446,h*.91),r=Math.min(width*.67,h*.349),n=2+Math.round(5*b);
   const em=Math.min(unit*.019,r*.38/n);
   for(const sign of [-1,1])for(let j=0;j<n;j++){
    const half=width-1.75*em*j;
    path(z=>[cx+(2*z-1)*half,cy+sign*(1.06*r-em*j)*Math.sin(Math.PI*z)**.92],em,ink,j);
   }
   const edge=1.06*r-em*(n+.85),pupil=edge*(.18+.36*a);
   const layers=4+Math.round(b*6),pitch=(edge-pupil)/layers;
   function ring(radius,size,col,off){path(z=>[cx+radius*Math.cos(z*tau),cy+radius*Math.sin(z*tau)],size,col,off)}
   for(let i=0;i<layers;i++)ring(pupil+pitch*(i+.4),pitch*.92,ink,i);
   for(let j=1;j<5;j++)ring(j*pupil/5,.20*pupil,accent,j);
  }else if(index===1){
   const n=5+Math.round(8*b),inner=.08+.4*a,pitch=(1-inner)/n;
   const rx=w*.422,ry=Math.min(w*.516,h*.393);
   path(z=>{
    const angle=z*n*tau,r=inner+z*(1-inner);
    return [cx+r*rx*Math.cos(angle),cy+r*ry*Math.sin(angle)];
   },Math.min(rx,ry)*pitch*(.54+.3*d.size),ink,0,1200);
   path(z=>[cx+rx*inner*.72*Math.cos(z*tau),cy+ry*inner*.72*Math.sin(z*tau)],Math.min(unit*.028,inner*ry*.33),accent);
  }else{
   const knots=[[0,0],[.23,.018],[.38,.068],[.45,.124],[.48,.20],[.46,.33],[.49,.372],[.47,.412],[.487,.44],[.59,.537],[.58,.56],[.50,.59],[.518,.637],[.476,.65],[.506,.672],[.472,.707],[.488,.79],[.43,.83],[.29,.84],[.254,.89],[.225,1]];
   const n=5+Math.round(b*10),half=w*(.25-.082*a),pitch=w*.165/n;
   for(const sign of [-1,1])for(let j=0;j<n;j++){
    path(z=>{
     const v=z*(knots.length-1),i=Math.min(knots.length-2,Math.floor(v));
     const [x,y]=knots[i],[xx,yy]=knots[i+1];
     return [cx+sign*(.42*w-half*(x+(xx-x)*(v-i))/.59-j*pitch),h*(.077+.763*(y+(yy-y)*(v-i)))];
    },Math.min(unit*.024,pitch*.9),j===n-1?accent:ink,j);
   }
  }
  footer(d,sub||title,h*.907);
 }
 return {paintErasure,paintPerspective,paintMicro};
})();
