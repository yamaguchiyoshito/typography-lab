'use strict';
// The jacket cut for the page, beside type on plain paper: two plans which show no
// square. A curtain is one line of the picture, drawn out to the edge of the page: its
// colours in their order and their widths, without its figures and its lettering. An
// initial is one sign of the title, as high as the page, and the picture is seen in it.
// Where they stand is told in jacket-layouts.js. Nothing else is put on such a page.
const jacketWindowSheets=Array.from({length:3},()=>document.createElement('canvas').getContext('2d',{willReadFrequently:true}));
// Which line to draw out, level or upright in the picture: one which passes many
// colours, none of them for long. The border of a cover, or its empty ground, has one.
function jacketLine(image,r){
 const n=40,g=jacketProbe;g.canvas.width=g.canvas.height=n;g.imageSmoothingQuality='high';g.drawImage(image,0,0,n,n);const d=g.getImageData(0,0,n,n).data,found=[];
 for(const along of [true,false])for(let j=3;j<n-3;j++){
  const kinds=new Map();let full=0;
  for(let i=2;i<n-2;i++){const k=(along?j*n+i:i*n+j)*4,v=jacketLab([d[k],d[k+1],d[k+2]]),name=[v[0]/.09,v[1]/.045,v[2]/.045].map(Math.round).join();kinds.set(name,(kinds.get(name)||0)+1/(n-4));full+=Math.hypot(v[1],v[2])/(n-4)}
  found.push([[...kinds.values()].reduce((s,q)=>s-q*Math.log(q),0)+full*6,along,(j+.5)/n]);
 }
 return found.sort((a,b)=>b[0]-a[0])[Math.floor(r*9)].slice(1);
}
function paintJacketCurtain(page,plan,image,{seed,ground,ink:fore}){
 const b=plan.curtain,x=Math.sin(seed*7.31+3)*9341.7,[along,at]=jacketLine(image,x-Math.floor(x)),n=640,thick=14,[g]=jacketWindowSheets;
 // A little within the picture, for many covers have a border.
 const edge=.03,iw=image.width,ih=image.height;g.canvas.width=along?n:thick;g.canvas.height=along?thick:n;g.imageSmoothingQuality='high';
 if(along)g.drawImage(image,iw*edge,ih*at-ih*.01,iw*(1-edge*2),ih*.02,0,0,n,thick);
 else g.drawImage(image,iw*at-iw*.01,ih*edge,iw*.02,ih*(1-edge*2),0,0,thick,n);
 const d=g.getImageData(0,0,g.canvas.width,g.canvas.height).data,line=Array.from({length:n},(_,i)=>{const sum=[0,0,0];for(let j=0;j<thick;j++){const k=(along?j*n+i:i*thick+j)*4,v=jacketLab([d[k],d[k+1],d[k+2]]);for(let c=0;c<3;c++)sum[c]+=v[c]/thick}return sum});
 const soft=line.map((_,i)=>[0,1,2].map(c=>[-2,-1,0,1,2].reduce((s,o)=>s+line[Math.max(0,Math.min(n-1,i+o))][c],0)/5));
 // Against the paper the curtain has an edge: where the two are of one lightness it gives way.
 const paper=jacketLab(bgRGB(ground)),near=soft.filter(v=>Math.hypot(v[0]-paper[0],v[1]-paper[1],v[2]-paper[2])<.09).length/n,away=(jacketLight(fore)>jacketLight(ground)?1:-1)*.11*Math.max(0,near-.25)/.75;
 const row=g.createImageData(b.falls?n:1,b.falls?1:n);soft.forEach((v,i)=>{const c=jacketUnlab([Math.max(.1,Math.min(.96,v[0]+away)),v[1]*1.06,v[2]*1.06]);row.data.set([c[0],c[1],c[2],255],i*4)});
 g.canvas.width=row.width;g.canvas.height=row.height;g.putImageData(row,0,0);
 page.save();page.beginPath();page.rect(b.x,b.y,b.w,b.h);page.clip();page.imageSmoothingEnabled=true;page.imageSmoothingQuality='high';page.drawImage(g.canvas,b.x,b.y,b.w,b.h);jacketGrain(page,page.canvas.width,page.canvas.height,.05,true);page.restore();
}
function paintJacketInitial(page,plan,image,{seed,ground,ink:fore,text,family}){
 const b=plan.initial,sign=jacketInitialOf(text,seed),[shape,plate,tone]=jacketWindowSheets,w=Math.ceil(b.w),h=Math.ceil(b.h);
 const set=(g,face,px)=>{g.font='900 '+px+'px '+face;g.textAlign='left';g.textBaseline='alphabetic';const m=g.measureText(sign);return {l:-m.actualBoundingBoxLeft,w:m.actualBoundingBoxLeft+m.actualBoundingBoxRight,a:m.actualBoundingBoxAscent,h:m.actualBoundingBoxAscent+m.actualBoundingBoxDescent}};
 // A thin face leaves too little of the picture to be seen.
 const full=face=>{jacketProbe.canvas.width=jacketProbe.canvas.height=60;const m=set(jacketProbe,face,50),q=Math.min(56/m.w,56/m.h)*50,k=set(jacketProbe,face,q);jacketProbe.fillText(sign,-k.l,k.a);const d=jacketProbe.getImageData(0,0,60,60).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i]/255;return n/(k.w*k.h)};
 const face=full(family)>=.34?family:'"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Noto Sans KR",sans-serif';
 for(const g of [shape,plate,tone]){g.canvas.width=w;g.canvas.height=h}
 const m=set(shape,face,200),px=200*Math.min(w/m.w,h/m.h),k=set(shape,face,px),x=plan.initial.far?w-k.w:0,y=(h-k.h)/2;shape.fillText(sign,x-k.l,y+k.a);
 // The whole width or the whole height of the picture, as the sign needs it.
 const q=Math.max(k.w/image.width,k.h/image.height),iw=image.width*q,ih=image.height*q;plate.fillStyle=ground;plate.fillRect(0,0,w,h);plate.imageSmoothingQuality='high';plate.drawImage(image,x+(k.w-iw)/2,y+(k.h-ih)/2,iw,ih);
 // So large, the sign stands out with less than small letters need, and the picture keeps its light.
 const paper=jacketLight(ground);jacketTone(plate,tone,paper,jacketLight(fore)>paper,true,1.7);
 shape.globalCompositeOperation='source-in';shape.drawImage(plate.canvas,0,0);shape.globalCompositeOperation='source-atop';jacketGrain(shape,w,h,.05,true);shape.globalCompositeOperation='source-over';
 page.drawImage(shape.canvas,b.x,b.y);
}
