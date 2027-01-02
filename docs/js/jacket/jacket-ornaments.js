'use strict';
// The title once more, as an ornament beside the title which is read: in a technique too
// wild to be read by itself, in a colour of the jacket, and always the weaker of the two.
// Which there are and where they may come is told in jacket-layouts.js (jacketOrnaments).
// Three belong to the letters: what wraps them, what lies under them as on water, and what
// they come apart into. There the title is set plain, and the technique of the work is the
// ornament. Three belong to the page, beside a title in any technique: the word as large as
// the page, around the jacket, or as a small crest in a free corner.
// None of them moves, and none lies on the jacket.
const jacketOrnamentSheets=Array.from({length:2},()=>document.createElement('canvas').getContext('2d'));
// Told from where it lies: a colour as strong as asked for, from the ground around it.
function jacketOrnamentInk(accent,ground,aim){
 const rgb=v=>bgRGB(v),under=rgb(ground),light=c=>jacketLight(jacketHex(...c.map(Math.round))),from=light(under);
 const clear=(c,a)=>{const v=light(c.map((n,i)=>under[i]+(n-under[i])*a));return (Math.max(v,from)+.05)/(Math.min(v,from)+.05)};
 const colour=clear(rgb(accent),1)>=aim*1.1?accent:ink(),c=rgb(colour);let low=.06,high=.95;
 for(let i=0;i<12;i++){const a=(low+high)/2;if(clear(c,a)<aim)low=a;else high=a}
 return {colour,alpha:high};
}
function jacketGroundAt(source,x,y,w,h){
 jacketProbe.canvas.width=jacketProbe.canvas.height=8;jacketProbe.drawImage(source,x,y,w,h,0,0,8,8);
 const d=jacketProbe.getImageData(0,0,8,8).data,sum=[0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)sum[k]+=d[i+k];
 return jacketHex(...sum.map(v=>Math.round(v/64)));
}
// White on black becomes coverage, and the coverage takes the colour. Gives the
// place of what was drawn.
function jacketOrnamentMap(g,colour){
 const {width:w,height:h}=g.canvas,frame=g.getImageData(0,0,w,h),d=frame.data;let left=w,right=0,top=h,bottom=0;
 for(let i=0;i<d.length;i+=4){
  const v=Math.max(d[i],d[i+1],d[i+2]);d[i+3]=v<6?0:v;d[i]=d[i+1]=d[i+2]=255;
  if(v>60){const x=i/4%w,y=i/4/w|0;if(x<left)left=x;if(x>right)right=x;if(y<top)top=y;if(y>bottom)bottom=y}
 }
 g.putImageData(frame,0,0);g.globalCompositeOperation='source-in';g.fillStyle=colour;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';
 return {x:left,y:top,w:Math.max(1,right-left),h:Math.max(1,bottom-top)};
}
// Draws one technique in white on black with g in place of the page.
function drawJacketOrnament(g,tech,a,b,bare){
 const k={ctx,mode,t,ink:$('ink').value,bg:$('bg').value,spots:artSpots,glyph};
 try{
  ctx=g;mode=tech-1;t=3;$('ink').value='#ffffff';$('bg').value='#000000';artSpots='';if(bare)glyph=()=>{};
  g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle=g.strokeStyle='#fff';g.lineWidth=1;
  renderers[mode](a,b,W/2,H/2);
 }finally{({ctx,mode,t,glyph}=k);artSpots=k.spots;$('ink').value=k.ink;$('bg').value=k.bg}
}

// The letters: the title set plain, with the technique of the work about it.
// It does not move, so while the work is shown it is drawn once.
let jacketLettersKey='';
function jacketOrnamentLetters(kind){return (a,b,CX,CY)=>{
 const main=ctx,m=main.getTransform(),[g,c]=jacketOrnamentSheets,w=main.canvas.width,h=main.canvas.height,unit=m.a;
 const key=JSON.stringify([kind,mode,a,b,seed,word(),font(fs),W,H,w,h,ink(),bg(),artSpots,jacketPageKey,step]);
 const lay=()=>{main.save();main.setTransform(1,0,0,1,0,0);main.globalAlpha=1;main.drawImage(c.canvas,0,0);main.drawImage(g.canvas,0,0);main.restore()};
 if(key===jacketLettersKey){lay();return}
 for(const s of [g,c]){s.canvas.width=w;s.canvas.height=h}
 g.setTransform(m);g.save();drawJacketOrnament(g,mode+1,a,b);g.restore();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 const ground=jacketBack&&jacketLight(bg())>0?jacketGroundAt(jacketPageSheet.canvas,jacketBack.area.x,jacketBack.area.y,jacketBack.area.w,jacketBack.area.h):bg();
 const tint=jacketOrnamentInk((artSpots||ink()).split(',')[0],ground,jacketOrnaments[kind].aim);jacketOrnamentMap(g,tint.colour);
 const fade=(s,x0,y0,x1,y1,...stops)=>{const f=s.createLinearGradient(x0,y0,x1,y1);for(const [at,v] of stops)f.addColorStop(at,'rgba(0,0,0,'+v+')');s.globalCompositeOperation='destination-in';s.fillStyle=f;s.fillRect(0,0,w,h);s.globalCompositeOperation='source-over'};
 const L=glyphs[0].x*unit,R=glyphs.at(-1).x*unit,from=L+(R-L)*.35,to=L+(R-L)*.95;
 if(kind==='mirror'){const y=(CY+fs*.46)*unit;c.setTransform(1,0,0,-1,0,2*y);c.drawImage(g.canvas,0,0);c.setTransform(1,0,0,1,0,0);fade(c,0,y-.5,0,y+fs*1.15*unit,[0,0],[.01,1],[1,0])}
 else{c.drawImage(g.canvas,0,0);if(kind==='turn')fade(c,from,0,to,0,[0,0],[1,1])}
 // Nothing ends at the edge of the place given to the type.
 const e=.07;fade(c,0,0,w,0,[0,0],[e,1],[1-e,1],[1,0]);fade(c,0,0,0,h,[0,0],[e,1],[1-e,1],[1,0]);
 c.globalCompositeOperation='destination-in';c.fillStyle='rgba(0,0,0,'+tint.alpha+')';c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';
 // The title over it. Where it comes apart, its own letters stay, faintly.
 g.clearRect(0,0,w,h);g.setTransform(m);g.font=font(fs);g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink();g.fillText(word(),CX,CY);g.setTransform(1,0,0,1,0,0);
 if(kind==='turn')fade(g,from,0,to,0,[0,1],[1,.4]);
 jacketLettersKey=key;lay();
}}

// The page: the word is drawn on a sheet of its own, always of one size, so that an
// export shows the same. It is laid down when the title is there, to keep clear of it.
let jacketOrnament=null;
function beginJacketOrnament({kind,tech,clear},plan,pw,ph){
 const o=jacketOrnaments[kind],[a,b]=o.techs[tech],k={W,H,fullH,DPR,w:canvas.width,h:canvas.height,fine:letterFineness,size:$('size').value};
 const sheet=document.createElement('canvas').getContext('2d',{willReadFrequently:true});sheet.canvas.width=1600;sheet.canvas.height=1000;
 const unit=Math.sqrt(1.6e6/(W*fullH));let box;
 try{
  W=1600/unit;H=fullH=1000/unit;DPR=unit;$('size').value=100;dirty=true;rebuild();
  sheet.setTransform(DPR,0,0,DPR,0,0);drawJacketOrnament(sheet,tech,a/100,b/100,o.bare);sheet.setTransform(1,0,0,1,0,0);sheet.globalAlpha=1;box=jacketOrnamentMap(sheet,'#fff');
 }finally{({W,H,fullH,DPR}=k);$('size').value=k.size;letterFineness=k.fine;dirty=true}
 // The caption is set apart from the type while that is drawn, so its length is told here.
 jacketOrnament={kind,sheet,box,plan,pw,ph,signs:clear?Array.from(subtitleText()).length:0};
}
function layJacketOrnament(page,area,shape,accent){
 const {kind,sheet,box:q,plan,pw,ph,signs}=jacketOrnament,u=Math.min(pw,ph),c=document.createElement('canvas').getContext('2d');jacketOrnament=null;
 c.canvas.width=pw;c.canvas.height=ph;c.imageSmoothingQuality='high';
 const taken=[...plan.pictures,...(plan.fields||[]),...(plan.chips||[]),...(plan.slip?[plan.slip]:[]),...(plan.disc?[{x:plan.disc.x-plan.disc.r,y:plan.disc.y-plan.disc.r,w:plan.disc.r*2,h:plan.disc.r*2}]:[])];
 const n=plan.caption,name=Math.min(n.max,n.size*signs),note={x:n.align==='right'?n.x-name:n.x,y:n.y-n.size,w:name,h:n.size*1.3};
 const put=(x,y,s)=>c.drawImage(sheet.canvas,q.x,q.y,q.w,q.h,x-q.w*s/2,y-q.h*s/2,q.w*s,q.h*s);let place={x:0,y:0,w:pw,h:ph};
 if(kind==='field')put(pw/2,ph/2,Math.max(pw/q.w,ph/q.h));
 else if(kind==='orbit'){const p=plan.pictures[0],x=p.x+p.w/2,y=p.y+p.h/2,s=p.w*1.58;put(x,y,s/Math.max(q.w,q.h));
  // Where the page is too low for all of it, it fades before the edge.
  const e=.05,fall=(x1,y1)=>{const f=c.createLinearGradient(0,0,x1,y1);f.addColorStop(0,'#0000');f.addColorStop(e,'#000');f.addColorStop(1-e,'#000');f.addColorStop(1,'#0000');c.globalCompositeOperation='destination-in';c.fillStyle=f;c.fillRect(0,0,pw,ph);c.globalCompositeOperation='source-over'};
  fall(pw,0);fall(0,ph);place={x:Math.max(0,p.x-p.w*.2),y:p.y,w:p.w*.2,h:p.h}}
 else{
  // A corner where nothing stands, away from the jacket and low, if there is one.
  const d=u*.17,at=u*.16,first=plan.pictures[0],gap=u*.03,hit=(b,o)=>o.w>0&&b.x-gap<o.x+o.w&&b.x+b.w+gap>o.x&&b.y-gap<o.y+o.h&&b.y+b.h+gap>o.y;
  const map=shape.getContext('2d').getImageData(0,0,shape.width,shape.height).data,inked=b=>{
   for(let y=0;y<shape.height;y++)for(let x=0;x<shape.width;x++)if(map[(y*shape.width+x)*4+3]>50&&hit(b,{x:area.x+x/shape.width*area.w,y:area.y+y/shape.height*area.h,w:1,h:1}))return true;return false};
  const left=first&&first.x+first.w/2>pw/2,xs=left?[at,pw-at]:[pw-at,at],free=[ph-at,at].flatMap(y=>xs.map(x=>({x:x-d/2,y:y-d/2,w:d,h:d}))).find(b=>!taken.some(o=>hit(b,o))&&!hit(b,note)&&!inked(b));
  if(!free)return;place=free;put(free.x+d/2,free.y+d/2,d/Math.max(q.w,q.h));
 }
 c.globalCompositeOperation='destination-out';
 if(kind!=='crest'){const soft=Math.max(1,Math.round(u*.03));c.filter='blur('+soft+'px)';for(let i=0;i<4;i++)c.drawImage(shape,area.x,area.y,area.w,area.h);c.filter='blur('+soft/2+'px)';for(let i=0;note.w&&i<3;i++)c.fillRect(note.x-soft*.7,note.y-soft*.7,note.w+soft*1.4,note.h+soft*1.4);c.filter='none'}
 for(const o of taken)if(!plan.disc||o!==taken.at(-1))c.fillRect(Math.round(o.x),Math.round(o.y),Math.round(o.w),Math.round(o.h));
 if(plan.disc){c.beginPath();c.arc(plan.disc.x,plan.disc.y,plan.disc.r,0,TAU);c.fill()}
 const tint=jacketOrnamentInk(accent,jacketGroundAt(page.canvas,place.x,place.y,place.w,place.h),jacketOrnaments[kind].aim);
 c.globalCompositeOperation='source-in';c.fillStyle=tint.colour;c.fillRect(0,0,pw,ph);
 page.save();page.globalAlpha=tint.alpha;page.drawImage(c.canvas,0,0);page.restore();
}
