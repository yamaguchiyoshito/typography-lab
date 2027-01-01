'use strict';
// Where the jacket stands on the page, and where that leaves the type. Every
// plan is one decision: picture, type and caption share edges and margins.
// Used by the renderer and by the choices in Theater; knows nothing of either.
const jacketLayoutRows=[
 ['full','全面','ジャケットを紙面いっぱいに敷き、字を重ねる。'],
 ['half','半面','ジャケットが片側を占め、残りを文字に渡す。'],
 ['plate','図版','一枚の図版と文字が、上下の端を揃えて並ぶ。'],
 ['stamp','小片','大きな文字の隅に、小さなジャケットを置く。'],
 ['band','帯','横長に切り出した一筋が、紙面を横切る。'],
 ['cross','重なり','文字がジャケットの縁をまたぐ。'],
 ['detail','拡大と原寸','引き伸ばした細部と、小さな全体を見比べる。'],
 ['strips','短冊','縦に裂いた一枚を、段をつけて並べ直す。'],
 ['zoom','寄り','全体から細部へ、四つの枠で近づく。'],
 ['disc','円盤','溝の中心に、丸く抜いたジャケット。'],
 ['slip','題簽','ジャケットの角に、題名の札を貼る。']
];
const jacketLayoutIds=jacketLayoutRows.map(r=>r[0]);
// Two of them set type on the picture. Only solid lettering carries that, so
// hairlines, tables and veils are kept for the plans with a ground of their own.
const jacketOverLayouts=new Set(['full','cross']);
const jacketOverTechs=new Set([82,155,192,1144,1166,1186,1208,1311,1312,1316,1317,1318,1320,1322,1327,1329,1330,1333,1334,1335,1342,1345,1346,1347,1353,1355,1357,1358,1359,1363,1364,1365,1369,1370,1371,1374,1381,1383,1394,1395,1400,1401,1411,1426,1427,1428,1447,1450,1452,1454,1466,1472,1473,1475,1486,1489,1491,1493,1494,1496,1500]);
// Left out: colours of their own, which no jacket has chosen, and three which
// print a note when the title has no reading in kana.
const jacketLeftOut=new Set([1313,1314,1315,1432,1433,1434,1435,1436,1437,1516,1517,1518]);
const jacketSuits=(id,tech)=>!id||!jacketLeftOut.has(tech)&&(!jacketOverLayouts.has(id)||jacketOverTechs.has(tech));
// 'plate.137': the plan and the number from which its variation is drawn.
function jacketLayoutParse(token){
 const [,id,n]=/^([a-z]+)\.(\d{1,3})$/.exec(token||'')||[];
 return jacketLayoutIds.includes(id)?{id,seed:+n}:null;
}
// Coordinates are in pixels of a page w × h. zoom and fx, fy crop the picture;
// the rest of a picture's box is its window. over: type may touch a picture,
// and types are the places it can take; the calmest part of the picture wins.
function jacketPlan(id,seed,w,h){
 const r=k=>{const x=Math.sin(seed*12.9898+k*78.233+1)*43758.5453;return x-Math.floor(x)};
 const pick=(k,...list)=>list[Math.floor(r(k)*list.length)];
 const wide=w>h*1.12,tall=h>w*1.12,u=Math.min(w,h),m=u*.075,cap=Math.max(u*.03,Math.sqrt(w*h)*.021),flip=r(1)<.5;
 const box=(x,y,bw,bh)=>({x,y,w:bw,h:bh}),pic=(x,y,pw,ph,o={})=>({x,y,w:pw,h:ph,zoom:1,...o});
 const mirror=b=>({...b,x:w-b.x-b.w}),side=b=>flip?mirror(b):b;
 const note=(x,y,o={})=>({x,y,size:cap,align:'left',max:w*.4,...o});
 // A caption on the picture's near edge follows it to the other side.
 const sideNote=n=>flip?{...n,x:w-n.x,align:n.align==='left'?'right':'left'}:n;
 let plan;
 switch(id){
 case 'full':{
  const low=h-cap*2-m*.3,part=h*(tall?pick(2,.34,.42):pick(2,.46,.54));
  plan={over:true,pictures:[pic(0,0,w,h,{focus:true})],caption:note(m*.9,h-m*.7,{max:w*.45}),
   types:tall?[box(0,m*.3,w,part),box(0,low-part,w,part),box(0,(low-part)/2,w,part)]:
    [box(0,m*.2,w,part),box(0,low-part,w,part),box(0,0,w*.54,low),box(w*.46,0,w*.54,low)]};
  break}
 case 'half':
  if(!tall){
   const pw=wide?Math.min(h,w*pick(2,.5,.56,.6)):w*.5;
   plan={pictures:[side(pic(0,0,pw,h))],type:side(box(pw,0,w-pw,h-m-cap*1.6)),caption:sideNote(note(w-m*.8,h-m*.8,{align:'right',max:w-pw-m*1.6}))};
  }else{
   const ph=Math.min(w,h*pick(2,.5,.56,.6)),top=flip;
   plan={pictures:[pic(0,top?0:h-ph,w,ph)],type:box(0,top?ph:m*.3+cap*2,w,h-ph-cap*2-m*.5),caption:note(m*.8,top?h-m*.7:m*.7+cap,{max:w*.84})};
  }
  break;
 case 'plate':
  if(!tall){
   const s=Math.min(h*pick(2,.52,.6,.68),w*.42),x=m*1.3,y=pick(3,(h-s)/2-cap,(h-s)/2-cap,h-s-m*1.3-cap*1.8);
   plan={pictures:[side(pic(x,y,s,s))],type:side(box(x+s+m*.5,y-m*.4,w-x-s-m*1.1,s+m*.8)),caption:sideNote(note(x,y+s+cap*1.9,{max:s}))};
  }else{
   const s=w*pick(2,.5,.6,.7),x=pick(3,m*1.1,w-s-m*1.1,(w-s)/2),y=m*1.3;
   plan={pictures:[pic(x,y,s,s)],type:box(m*.5,y+s+cap*3,w-m,h-y-s-cap*3-m*.8),caption:note(x,y+s+cap*1.9,{max:s})};
  }
  break;
 case 'stamp':{
  const s=u*pick(2,.17,.21,.25),low=r(3)<.7,x=m,y=low?h-m-s:m;
  plan={pictures:[side(pic(x,y,s,s))],type:box(m*.3,low?m*.4:y+s+m*.3,w-m*.6,h-s-m*1.9),caption:sideNote(note(x+s+m*.45,low?h-m:y+cap*.8,{max:w*.5}))};
  break}
 case 'band':{
  const bh=h*(tall?pick(2,.26,.34):pick(2,.3,.36,.42)),place=pick(3,0,1,2),y=[0,h-bh,h*.5-bh*.1][place];
  const type=place===0?box(0,bh,w,h-bh-cap*2-m*.5):place===1?box(0,cap*2+m*.3,w,h-bh-cap*2-m*.3):box(0,0,w,y);
  plan={pictures:[pic(0,y,w,bh,{focus:true})],type,caption:note(m*.9,place===1?m*.6+cap*.7:h-m*.7,{max:w*.6})};
  break}
 case 'cross':
  if(!tall){
   const s=h*pick(2,.66,.74,.8),x=w*pick(3,.3,.5,.68)-s/2,y=(h-s)*.36;
   plan={over:true,pictures:[pic(Math.max(m,Math.min(w-m-s,x)),y,s,s)],types:[.06,.22,.38].map(at=>box(m*.3,h*at,w-m*.6,h*.5)),caption:note(m,h-m*.6,{max:w*.5})};
  }else{
   const s=w*pick(2,.74,.82),x=pick(3,(w-s)/2,w-s,0),y=h*.1;
   plan={over:true,pictures:[pic(x,y,s,s)],types:[-.14,.5,.68].map(at=>box(0,Math.max(0,y+s*at),w,h*.36)),caption:note(m,h-m,{max:w*.84})};
  }
  break;
 case 'detail':
  if(!tall){
   const pw=w*(wide?pick(2,.54,.6):.5),s=wide?h*.24:u*.155,x=pw+m*.8;
   plan={pictures:[side(pic(0,0,pw,h,{zoom:pick(3,2.4,3.2),focus:true})),side(pic(x,h-m-s,s,s))],
    type:side(box(pw,m*.3,w-pw,h-s-m*2)),caption:sideNote(note(x+s+m*.35,h-m,{max:w-x-s-m*1.1}))};
  }else{
   const ph=h*.5,s=w*.24,x=m;
   plan={pictures:[pic(0,0,w,ph,{zoom:pick(3,2.2,3),focus:true}),pic(x,h-m-s,s,s)],type:box(0,ph+m*.1,w,h-ph-s-m*1.5),caption:note(x+s+m*.45,h-m,{max:w*.55})};
  }
  break;
 case 'strips':{
  const n=pick(2,4,5,6),aw=tall?w-m*2:w*.5,ah=tall?h*.5:h*.66,gap=aw*pick(3,.018,.03,.045),sw=(aw-gap*(n-1))/n,step=pick(4,-1,1)*ah*.045;
  // Slits cut one picture: each strip keeps its own place in the image.
  const x=m*(tall?1:1.2),y=tall?m*1.2:(h-ah)/2-cap*1.6,lift=i=>step*(pick(5,0,1)?(i%2?1:-1)*.8:(i-(n-1)/2)*.9);
  const strips=Array.from({length:n},(_,i)=>{const p=pic(x+i*(sw+gap),y+lift(i),sw,ah,{part:[i/n,1/n,aw/ah]});return tall?p:side(p)});
  if(flip&&!tall)strips.reverse().forEach((p,i)=>p.part=[i/n,1/n,aw/ah]);
  const foot=Math.max(...strips.map(p=>p.y+p.h))+m*.4;
  plan={pictures:strips,type:tall?box(m*.3,foot,w-m*.6,h-foot-m*1.2-cap):side(box(x+aw+m*.5,y-m*.2,w-x-aw-m,ah)),caption:tall?note(m,h-m*.8,{max:w*.8}):sideNote(note(x,h-m*.7,{max:aw}))};
  break}
 case 'zoom':{
  const n=tall?3:4,gap=m*pick(2,.2,.45),s=(w-m*2-gap*(n-1))/n,low=r(3)<.5,y=low?h-m-cap*2.1-s:m;
  const steps=r(4)<.75?[1,1.7,3,5.4]:[5.4,3,1.7,1];
  plan={pictures:Array.from({length:n},(_,i)=>pic(m+i*(s+gap),y,s,s,{zoom:steps[i+(tall&&steps[0]>1?1:0)],focus:true})),
   type:low?box(m*.3,m*.2,w-m*.6,y-m*.5):box(m*.3,y+s+cap*2.6,w-m*.6,h-y-s-cap*2.6-m*.3),caption:note(m,y+s+cap*1.9,{max:w*.6})};
  break}
 case 'disc':{
  const big=r(2)<.5,R=tall?w*(big?.44:.36):Math.min(h*(big?.52:.42),w*(big?.35:.25)),cx=tall?(big?w*.5:w*.62):big?R*.65:m+R,cy=tall?(big?h*.27:m*1.2+R):big?h*.5:h*.5-cap*.4;
  const right=cx+R,edge=tall?cy+R:right;
  plan={pictures:[tall?pic(cx-R*.56,cy-R*.56,R*1.12,R*1.12,{round:true}):side(pic(cx-R*.56,cy-R*.56,R*1.12,R*1.12,{round:true}))],
   disc:{x:tall||!flip?cx:w-cx,y:cy,r:R},
   type:tall?box(m*.3,edge+m*.4,w-m*.6,h-edge-m*1.5-cap):side(box(edge+m*.2,m*.6,w-edge-m*.5,h-m*2-cap)),caption:tall?note(m,h-m*.8,{max:w*.8}):sideNote(note(w-m,h-m*.8,{align:'right',max:w*.36}))};
  break}
 case 'slip':
  if(!tall){
   const s=h*pick(2,.74,.82),x=m*pick(3,1.2,2.4),y=(h-s)/2,pw=w*.5,ph=h*pick(4,.34,.42),px=Math.min(w-m-pw,x+s*.66),py=pick(5,y+s-ph-m*.5,y+m*.6);
   plan={pictures:[side(pic(x,y,s,s))],slip:side(box(px,py,pw,ph)),type:side(box(px,py,pw,ph-cap*2)),caption:{...sideNote(note(px+m*.5,py+ph-cap*1.1,{max:pw-m}))}};
  }else{
   const s=w*.84,x=pick(3,0,w-s),y=m*1.4,pw=w*.78,ph=h*.3,px=x?m:w-m-pw,py=y+s*.72;
   plan={pictures:[pic(x,y,s,s)],slip:box(px,py,pw,ph),type:box(px,py,pw,ph-cap*2),caption:note(px+m*.5,py+ph-cap*1.1,{max:pw-m})};
  }
  break;
 }
 // The caption keeps a line of its own, whatever the format: it ends before the
 // next picture, and the type gives way to it.
 const c=plan.caption,right=c.align==='right',air=c.size*.5;c.max=Math.min(c.max,right?c.x-m*.3:w-c.x-m*.3);
 if(!plan.over){
  const top=c.y-c.size-air,low=c.y+c.size*.2+air,level=b=>b.y<low&&b.y+b.h>top;
  for(const p of plan.slip?[]:plan.pictures)if(level(p)){
   if(!right&&p.x>=c.x)c.max=Math.min(c.max,p.x-c.x-air);if(right&&p.x+p.w<=c.x)c.max=Math.min(c.max,c.x-p.x-p.w-air);
  }
  const t=plan.type,from=right?c.x-c.max:c.x;
  if(level(t)&&t.x<from+c.max&&t.x+t.w>from){if(c.y>t.y+t.h/2)t.h=top-t.y;else{t.h-=low-t.y;t.y=low}}
 }
 return plan;
}
// Measured by the renderer in the type's own area: share of ink, and how far it
// reaches. Too faint, too small or a closed mass is passed over in Theater.
function jacketPageHolds(q){
 return !q||q.mass>=.035&&q.mass<=.6&&q.width*q.height>=.12&&(q.width>=.42&&q.height>=.16||q.width>=.18&&q.height>=.6);
}
// Where a crop finds something to show: contrast between neighbours, on a small
// grid, summed over every possible window. The middle wins a tie.
function jacketSaliency(image){
 const n=40,c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.canvas.width=c.canvas.height=n;
 c.imageSmoothingQuality='high';c.drawImage(image,0,0,n,n);const d=c.getImageData(0,0,n,n).data,sum=new Float64Array((n+1)*(n+1));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let e=.4;for(const [i,j] of [[1,0],[0,1]])if(x+i<n&&y+j<n)for(let k=0;k<3;k++)e+=Math.abs(d[(y*n+x)*4+k]-d[((y+j)*n+x+i)*4+k])/255;
  sum[(y+1)*(n+1)+x+1]=Math.min(1.6,e)+sum[y*(n+1)+x+1]+sum[(y+1)*(n+1)+x]-sum[y*(n+1)+x];
 }
 const mass=(x,y,x1,y1)=>sum[y1*(n+1)+x1]-sum[y*(n+1)+x1]-sum[y1*(n+1)+x]+sum[y*(n+1)+x],at=v=>Math.max(0,Math.min(n,Math.round(v*n)));
 // All in shares of the image. focus: the centre of the richest window.
 // unrest: how much goes on, on average, inside a box.
 return {unrest(x,y,w,h){const a=at(x),b=at(y),c=Math.max(a+1,at(x+w)),d=Math.max(b+1,at(y+h));return mass(Math.min(a,n-1),Math.min(b,n-1),Math.min(c,n),Math.min(d,n))/((c-a)*(d-b))},
 focus(w,h){
  const ww=Math.max(1,Math.round(w*n)),hh=Math.max(1,Math.round(h*n));let best=-1,found=[.5,.5];
  for(let y=0;y+hh<=n;y++)for(let x=0;x+ww<=n;x++){
   const cx=(x+ww/2)/n,cy=(y+hh/2)/n,v=mass(x,y,x+ww,y+hh)*(1-.35*Math.hypot(cx-.5,cy-.5));
   if(v>best){best=v;found=[cx,cy]}
  }
  return found;
 }};
}
// image: any canvas source, or null for a plain block. Crops never stretch.
function drawJacketPictures(c,plan,image,salient=null,colour='#777'){
 if(plan.disc){
  const {x,y,r}=plan.disc;c.save();c.strokeStyle=colour;
  for(let i=0;i<15;i++){c.globalAlpha=i%5===4?.5:.2;c.lineWidth=Math.max(.6,r*.0035);c.beginPath();c.arc(x,y,r*(.6+.4*(i+1)/15),0,Math.PI*2);c.stroke()}
  c.restore();
 }
 // Frames which approach one point share it: the tightest decides.
 let focus=[.5,.5];
 const size=p=>{const ratio=p.w/p.h,sw=Math.min(image.width,image.height*ratio)/p.zoom;return [sw/image.width,sw/ratio/image.height]};
 const tight=plan.pictures.filter(p=>p.focus).sort((a,b)=>b.zoom-a.zoom)[0];
 if(image&&salient&&tight)focus=salient.focus(...size(tight));
 for(const p of plan.pictures){
  c.save();c.beginPath();
  if(p.round)c.arc(p.x+p.w/2,p.y+p.h/2,p.w/2,0,Math.PI*2);else c.rect(p.x,p.y,p.w,p.h);
  c.clip();
  if(image){
   const iw=image.width,ih=image.height;
   let ratio=p.w/p.h,left=0,part=1;
   if(p.part)[left,part,ratio]=p.part;
   const sw=Math.min(iw,ih*ratio)/p.zoom,sh=sw/ratio;
   const [fx,fy]=p.focus?focus:[.5,.5],sx=Math.max(0,Math.min(iw-sw,iw*fx-sw/2)),sy=Math.max(0,Math.min(ih-sh,ih*fy-sh/2));
   c.imageSmoothingQuality='high';c.drawImage(image,sx+left*sw,sy,sw*part,sh,p.x,p.y,p.w,p.h);
  }else{c.fillStyle=colour;c.fillRect(p.x,p.y,p.w,p.h)}
  c.restore();
 }
}
