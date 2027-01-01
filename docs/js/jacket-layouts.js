'use strict';
// Where the jacket stands on the page, and where that leaves the type. Every
// plan is one decision: picture, type and caption share edges and margins.
// Used by the renderer and by the choices in Theater; knows nothing of either.
// The jacket is always shown whole: never cropped, cut, enlarged or covered
// by another sheet. Only letters may cross it, in one plan. The exception is a
// veil: the same picture, faint, as the ground of a page.
const jacketLayoutRows=[
 ['half','角いっぱい','ジャケットを紙面の角まで広げ、残りを文字に渡す。'],
 ['plate','図版','一枚の図版と文字が、上下の端を揃えて並ぶ。'],
 ['center','中央','ジャケットを中央に据え、題字を上か下に通す。'],
 ['stamp','小片','大きな文字の隅に、小さなジャケットを置く。'],
 ['cross','重なり','ジャケット全体の上を、文字が横切る。'],
 ['slip','題簽','ジャケットの辺に、題名の札を継ぐ。'],
 ['sleeve','盤','ジャケットの後ろから、レコードが半分のぞく。'],
 ['row','連続','同じジャケットを、等しい大きさで並べる。'],
 ['steps','大中小','三つの大きさのジャケットが、下端を揃えて並ぶ。'],
 ['veil','透かし','ジャケットを紙に淡く透かし、その上に文字を組む。']
];
const jacketLayoutIds=jacketLayoutRows.map(r=>r[0]);
// Two set type on the picture or its veil. Only solid lettering carries that, so hairlines,
// tables and veils are kept for the plans with a ground of their own.
const jacketOverLayouts=new Set(['cross','veil']);
const jacketOverTechs=new Set([82,155,192,1144,1166,1186,1208,1311,1312,1316,1317,1318,1320,1322,1327,1329,1330,1333,1334,1335,1342,1345,1346,1347,1353,1355,1357,1358,1359,1363,1364,1365,1369,1370,1371,1374,1381,1383,1394,1395,1400,1401,1411,1426,1427,1428,1447,1450,1452,1454,1466,1472,1473,1475,1486,1489,1491,1493,1494,1496,1500]);
// Left out: colours of their own, which no jacket has chosen, and three which
// print a note when the title has no reading in kana.
const jacketLeftOut=new Set([1313,1314,1315,1432,1433,1434,1435,1436,1437,1516,1517,1518]);
const jacketSuits=(id,tech)=>!id||!jacketLeftOut.has(tech)&&(!jacketOverLayouts.has(id)||jacketOverTechs.has(tech));
// Jackets are often small files. These plans live from a large picture and come
// up by themselves only when the file, in pixels along its longer side, has it.
const jacketNeeds={half:850,cross:560,slip:400,plate:240,center:240,sleeve:240,steps:240};
// A still of 16:9 has plans of its own under the same names. It fills a page more
// readily, and no record has this shape.
const jacketWideNeeds={half:900,cross:900,slip:700,plate:480,center:480,steps:480};
const jacketFits=(id,side,ratio=1)=>!(ratio>1&&id==='sleeve')&&(!side||side>=((ratio>1?jacketWideNeeds:jacketNeeds)[id]||0));
const jacketRatioOf=(w,h)=>w/h>=1.25&&w/h<=2.6?w/h:1;
// 'plate.137.600': the plan, the number from which its variation is drawn, and
// the pixels of the file, 'plate.137.1280x720' when it is not a square. With
// them a link repeats the page without the picture.
function jacketLayoutParse(token){
 const [,id,n,side,short]=/^([a-z]+)\.(\d{1,3})(?:\.(\d{1,4})(?:x(\d{1,4}))?)?$/.exec(token||'')||[];
 return jacketLayoutIds.includes(id)?{id,seed:+n,side:+side||0,ratio:+short?jacketRatioOf(+side,+short):1}:null;
}
// Coordinates are in pixels of a page w × h; pictures have the given ratio of
// width to height, 1 or that of a wide still. over: type
// may touch a picture, and types are the places it can take; the calmest part
// of the picture wins. pixels: longer side of the file, 0 for any size.
function jacketPlan(id,seed,w,h,pixels=0,ratio=1){
 const r=k=>{const x=Math.sin(seed*12.9898+k*78.233+1)*43758.5453;return x-Math.floor(x)};
 const pick=(k,...list)=>list[Math.floor(r(k)*list.length)];
 const wide=w>h*1.12,tall=h>w*1.12,u=Math.min(w,h),m=u*.075,cap=Math.max(u*.03,Math.sqrt(w*h)*.021),flip=r(1)<.5;
 // No pixel of the file grows beyond one point of a 1600 × 1000 screen showing
 // the page. This is a share of the page, so an export keeps the arrangement.
 const limit=pixels?Math.max(u*.2,pixels*Math.max(w/1600,h/1000)):Infinity,fit=s=>Math.min(s,limit);
 const box=(x,y,bw,bh)=>({x,y,w:bw,h:bh}),pic=(x,y,size)=>({x,y,w:size,h:size/ratio});
 const mirror=b=>({...b,x:w-b.x-b.w}),side=b=>flip?mirror(b):b;
 const note=(x,y,o={})=>({x,y,size:cap,align:'left',max:w*.4,...o});
 // A caption on the picture's near edge follows it to the other side.
 const sideNote=n=>flip?{...n,x:w-n.x,align:n.align==='left'?'right':'left'}:n;
 // Type beside a small picture takes half the height of the page all the same.
 const beside=(y,s,air)=>{const size=Math.max(s+air*2,h*.5);return [Math.max(m*.4,Math.min(h-m*.4-size,y+s/2-size/2)),size]};
 const flat=w>h*1.12;
 let plan;
 switch(ratio>1?'wide-'+(id==='sleeve'?'plate':id):id){
 case 'half':
  if(w>h*1.25){
   const s=fit(w>h*1.5?h:w*.58),top=r(2)<.5;
   plan={pictures:[side(pic(0,top?0:h-s,s))],type:side(box(s,0,w-s,h-m-cap*1.6)),caption:sideNote(note(w-m*.8,h-m*.8,{align:'right',max:w-s-m*1.6}))};
  }else if(h>w*1.5){
   const s=fit(w),top=r(2)<.5;
   plan={pictures:[side(pic(0,top?0:h-s,s))],type:box(0,top?s:m*.3+cap*2,w,h-s-cap*2-m*.5),caption:note(m*.8,top?h-m*.7:m*.7+cap,{max:w*.84})};
  }else{
   // Near a square page: in a corner, with the type across the rest.
   const s=fit(Math.min(w*(tall?.76:.6),h*.6)),top=r(2)<.5;
   plan={pictures:[side(pic(0,top?0:h-s,s))],type:box(0,top?s:0,w,h-s),caption:tall?note(m*.8,top?h-m*.7:m*.7+cap,{max:w*.84}):sideNote(note(s+m*.4,top?s-m*.1:h-m*.6,{max:w-s-m}))};
  }
  break;
 case 'plate':
  if(!tall){
   const s=fit(Math.min(h*pick(2,.52,.6,.68),w*.42)),x=m*1.3,y=pick(3,(h-s)/2-cap,(h-s)/2-cap,h-s-m*1.3-cap*1.8),[ty,th]=beside(y,s,m*.4);
   plan={pictures:[side(pic(x,y,s))],type:side(box(x+s+m*.5,ty,w-x-s-m*1.1,th)),caption:sideNote(note(x,y+s+cap*1.9,{max:s}))};
  }else{
   const s=fit(w*pick(2,.5,.6,.7)),x=pick(3,m*1.1,w-s-m*1.1,(w-s)/2),y=m*1.3;
   plan={pictures:[pic(x,y,s)],type:box(m*.5,y+s+cap*3,w-m,h-y-s-cap*3-m*.8),caption:note(x,y+s+cap*1.9,{max:s})};
  }
  break;
 case 'stamp':{
  const s=fit(u*pick(2,.17,.21,.25)),low=r(3)<.7,x=m,y=low?h-m-s:m;
  plan={pictures:[side(pic(x,y,s))],type:box(m*.3,low?m*.4:y+s+m*.3,w-m*.6,h-s-m*1.9),caption:sideNote(note(x+s+m*.45,low?h-m:y+cap*.8,{max:w*.5}))};
  break}
 case 'center':{
  const s=fit(tall?Math.min(w*pick(2,.6,.7),h*.46):h*pick(2,.46,.54)),x=(w-s)/2,low=flip,y=low?h-m*1.1-cap*2-s:m;
  plan={pictures:[pic(x,y,s)],type:low?box(m*.5,m*.4,w-m,y-m*.8):box(m*.5,y+s+cap*3,w-m,h-y-s-cap*3-m*.5),caption:note(x,y+s+cap*1.9,{max:s})};
  break}
 case 'cross':{
  const share=pick(2,.7,.82,1),s=fit(u*(tall?Math.min(1,share+.06):share)),part=s<u*.99?Math.min(share,.82):1,room=(w-s)/2,x=pick(3,room,part<1?m:0,w-s-(part<1?m:0)),y=tall?(part<1?h*.1:pick(5,0,(h-s)*.4)):part<1?(h-s)*.36:0;
  plan={over:true,pictures:[pic(tall&&part<1?room:Math.max(0,Math.min(w-s,x)),y,s)],caption:note(m,h-m*(tall?1:.7),{max:w*.45}),
   types:tall?[0,.3,.62,.8].map(at=>box(0,Math.min(h*.6,Math.max(m*.3,y+s*at-m*.3)),w,h*.34)):[.03,.2,.38].map(at=>box(m*.3,h*at,w-m*.6,h*.5))};
  break}
 case 'slip':
  if(!tall){
   const s=fit(Math.min(h*pick(2,.7,.8),w*.52)),x=Math.max(m*pick(3,1.1,1.8),(w*.5-s)/2),y=(h-s)/2,px=x+s,pw=Math.min(w-m-px,w*.5),ph=h*pick(4,.34,.44),py=pick(5,y+s-ph,y);
   plan={pictures:[side(pic(x,y,s))],slip:side(box(px,py,pw,ph)),type:side(box(px,py,pw,ph-cap*2)),caption:sideNote(note(px+m*.5,py+ph-cap*1.1,{max:pw-m}))};
  }else{
   const s=fit(Math.min(w*pick(2,.76,.86),h*.56)),x=pick(3,m*.8,w-s-m*.8),y=m*1.2,pw=Math.max(w*.6,s*pick(4,.84,1)),ph=h*.28,px=x<w-s-x?x:x+s-pw,py=y+s;
   plan={pictures:[pic(x,y,s)],slip:box(px,py,pw,ph),type:box(px,py,pw,ph-cap*2),caption:note(px+m*.5,py+ph-cap*1.1,{max:pw-m})};
  }
  break;
 case 'sleeve':
  // The record stands half out of its sleeve, towards the type.
  if(!tall){
   const s=fit(Math.min(h*pick(2,.58,.68),w*.35)),x=m*1.2,y=(h-s)/2-cap,edge=x+s*1.47,[ty,th]=beside(y,s,m*.3);
   plan={pictures:[side(pic(x,y,s))],disc:{x:flip?w-x-s:x+s,y:y+s/2,r:s*.47},type:side(box(edge+m*.3,ty,w-edge-m*.8,th)),caption:sideNote(note(x,y+s+cap*1.9,{max:s}))};
  }else{
   const s=fit(Math.min(w*.56,h*.46)),x=m,y=m*1.2;
   plan={pictures:[side(pic(x,y,s))],disc:{x:flip?w-x-s:x+s,y:y+s/2,r:s*.47},type:box(m*.4,y+s+cap*3,w-m*.8,h-y-s-cap*3-m*.8),caption:sideNote(note(x,y+s+cap*1.9,{max:s}))};
  }
  break;
 case 'row':{
  const gap=m*pick(2,.3,.5,.8),n=Math.max(3,Math.min(8,Math.round(w/h*2.6)),Math.ceil((w-m*2+gap)/(limit+gap))),s=(w-m*2-gap*(n-1))/n,low=r(3)<.5,y=low?h-m-cap*2.1-s:m;
  plan={pictures:Array.from({length:n},(_,i)=>pic(m+i*(s+gap),y,s)),
   type:low?box(m*.3,m*.2,w-m*.6,y-m*.5):box(m*.3,y+s+cap*2.6,w-m*.6,h-y-s-cap*2.6-m*.3),caption:note(m,y+s+cap*1.9,{max:w*.6})};
  break}
 case 'veil':{
  // Alone, or with the whole jacket small in a corner.
  const s=fit(u*pick(2,0,.2,.24)),x=m,y=h-m-s;
  plan={over:true,veil:true,pictures:s?[side(pic(x,y,s))]:[],types:[box(m*.3,m*.4,w-m*.6,h-Math.max(s,cap*1.6)-m*1.9)],caption:s?sideNote(note(x+s+m*.45,h-m,{max:w*.5})):note(m,h-m*.8,{max:w*.6})};
  break}
 case 'steps':{
  const gap=m*.35,s=fit(Math.min((w-m*2-gap*2)/2,h*(tall?.5:.46))),sizes=[s,s*.618,s*.382],foot=h-m-cap*2.1;let x=m;
  plan={pictures:sizes.map(v=>{const p=pic(x,foot-v,v);x+=v+gap;return side(p)}),type:box(m*.3,m*.3,w-m*.6,foot-s-m*.7),caption:sideNote(note(m,foot+cap*1.9,{max:w*.6}))};
  break}
 // The same decisions for a wide still. On an upright page it runs from edge to
 // edge; on a wide one the type has the strip under or over it, or its side.
 case 'wide-half':{
  const s=fit(flat?Math.min(w*pick(2,.6,.68),h*.6*ratio):Math.min(w,h*.7*ratio)),p=s/ratio,top=r(3)<.5,picture=side(pic(0,top?0:h-p,s));
  if(flat&&w-s>w*.45)plan={pictures:[picture],type:side(box(s,0,w-s,h-m-cap*1.6)),caption:sideNote(note(w-m*.8,h-m*.8,{align:'right',max:w-s-m*1.6}))};
  else plan={pictures:[picture],type:box(0,top?p:0,w,h-p),caption:flat?sideNote(note(s+m*.4,top?p-m*.1:h-m*.6,{max:w-s-m})):note(m*.8,top?h-m*.7:m*.7+cap,{max:w*.84})};
  break}
 case 'wide-plate':
  if(flat){
   const s=fit(Math.min(w*pick(2,.46,.5,.54),h*.66*ratio)),p=s/ratio,x=m*1.3,y=pick(3,(h-p)/2-cap,(h-p)/2-cap,h-p-m*1.3-cap*1.8),[ty,th]=beside(y,p,m*.4);
   plan={pictures:[side(pic(x,y,s))],type:side(box(x+s+m*.5,ty,w-x-s-m*1.1,th)),caption:sideNote(note(x,y+p+cap*1.9,{max:s}))};
  }else{
   const s=fit(Math.min(w*pick(2,.7,.78,.84),h*.56*ratio)),p=s/ratio,x=pick(3,m*1.1,w-s-m*1.1,(w-s)/2),y=m*1.3;
   plan={pictures:[pic(x,y,s)],type:box(m*.5,y+p+cap*3,w-m,h-y-p-cap*3-m*.8),caption:note(x,y+p+cap*1.9,{max:s})};
  }
  break;
 case 'wide-center':{
  const s=fit(Math.min(w*(flat?pick(2,.5,.56):.8),h*pick(4,.44,.5)*ratio)),p=s/ratio,x=(w-s)/2,low=flip,y=low?h-m*1.1-cap*2-p:m;
  plan={pictures:[pic(x,y,s)],type:low?box(m*.5,m*.4,w-m,y-m*.8):box(m*.5,y+p+cap*3,w-m,h-y-p-cap*3-m*.5),caption:note(x,y+p+cap*1.9,{max:s})};
  break}
 case 'wide-stamp':{
  const s=fit(u*pick(2,.28,.34,.4)),p=s/ratio,low=r(3)<.7,x=m,y=low?h-m-p:m;
  plan={pictures:[side(pic(x,y,s))],type:box(m*.3,low?m*.4:y+p+m*.3,w-m*.6,h-p-m*1.9),caption:sideNote(note(x+s+m*.45,low?h-m:y+cap*.8,{max:w*.5}))};
  break}
 case 'wide-cross':{
  const share=pick(2,.74,.86,1),whole=Math.min(w,h*ratio),s=fit(whole*share),p=s/ratio,full=s>whole*.99,room=(w-s)/2,x=full?room:pick(3,room,Math.min(m,room),w-s-Math.min(m,room)),y=tall?(full?pick(5,0,(h-p)*.4):h*.12):(h-p)*(full?.5:.36);
  plan={over:true,pictures:[pic(x,y,s)],caption:note(m,h-m*(tall?1:.7),{max:w*.45}),
   types:tall?[-.2,.2,.55,.8].map(at=>box(0,Math.min(h*.6,Math.max(m*.3,y+p*at-m*.3)),w,h*.34)):[.03,.2,.38].map(at=>box(m*.3,h*at,w-m*.6,h*.5))};
  break}
 case 'wide-slip':
  if(flat){
   const s=fit(Math.min(w*pick(2,.54,.6),h*.76*ratio)),p=s/ratio,x=Math.max(m*1.1,(w*.5-s)/2),y=(h-p)/2,px=x+s,pw=Math.min(w-m-px,w*.5),ph=h*pick(4,.34,.44),py=pick(5,Math.max(m,y+p-ph),y);
   plan={pictures:[side(pic(x,y,s))],slip:side(box(px,py,pw,ph)),type:side(box(px,py,pw,ph-cap*2)),caption:sideNote(note(px+m*.5,py+ph-cap*1.1,{max:pw-m}))};
  }else{
   const s=fit(Math.min(w*pick(2,.8,.88),h*.54*ratio)),p=s/ratio,x=pick(3,m*.8,w-s-m*.8),pw=Math.max(w*.6,s*pick(4,.7,1)),ph=h*(tall?.34:.3),y=Math.max(m*1.2,(h-p-ph)*.42),px=x<w-s-x?x:x+s-pw,py=y+p;
   plan={pictures:[pic(x,y,s)],slip:box(px,py,pw,ph),type:box(px,py,pw,ph-cap*2),caption:note(px+m*.5,py+ph-cap*1.1,{max:pw-m})};
  }
  break;
 case 'wide-row':{
  const gap=m*pick(2,.2,.35,.5),n=Math.max(2,Math.min(6,Math.round(w/h*1.8)),Math.ceil((w-m*2+gap)/(limit+gap))),s=(w-m*2-gap*(n-1))/n,p=s/ratio,low=r(3)<.5,y=low?h-m-cap*2.1-p:m;
  plan={pictures:Array.from({length:n},(_,i)=>pic(m+i*(s+gap),y,s)),
   type:low?box(m*.3,m*.2,w-m*.6,y-m*.5):box(m*.3,y+p+cap*2.6,w-m*.6,h-y-p-cap*2.6-m*.3),caption:note(m,y+p+cap*1.9,{max:w*.6})};
  break}
 case 'wide-veil':{
  const s=fit(u*pick(2,0,.3,.38)),x=m,y=h-m-s/ratio;
  plan={over:true,veil:true,pictures:s?[side(pic(x,y,s))]:[],types:[box(m*.3,m*.4,w-m*.6,h-Math.max(s/ratio,cap*1.6)-m*1.9)],caption:s?sideNote(note(x+s+m*.45,h-m,{max:w*.5})):note(m,h-m*.8,{max:w*.6})};
  break}
 case 'wide-steps':{
  const gap=m*.35,s=fit(Math.min((w-m*2-gap*2)/2,h*.46*ratio)),sizes=[s,s*.618,s*.382],foot=h-m-cap*2.1;let x=m;
  plan={pictures:sizes.map(v=>{const p=pic(x,foot-v/ratio,v);x+=v+gap;return side(p)}),type:box(m*.3,m*.3,w-m*.6,foot-s/ratio-m*.7),caption:sideNote(note(m,foot+cap*1.9,{max:w*.6}))};
  break}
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
// How much goes on in a part of the page: contrast between neighbours, on a
// small grid. All measures are shares of the page.
function jacketUnrest(page){
 const n=40,c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.canvas.width=c.canvas.height=n;
 c.imageSmoothingQuality='high';c.drawImage(page,0,0,n,n);const d=c.getImageData(0,0,n,n).data,at=v=>Math.max(0,Math.min(n-1,Math.round(v*n)));
 return (x,y,w,h)=>{
  let sum=0,count=0;
  for(let j=at(y);j<=at(y+h);j++)for(let i=at(x);i<=at(x+w);i++){
   let e=.4;for(const [u,v] of [[1,0],[0,1]])if(i+u<n&&j+v<n)for(let k=0;k<3;k++)e+=Math.abs(d[(j*n+i)*4+k]-d[((j+v)*n+i+u)*4+k])/255;
   sum+=Math.min(1.6,e);count++;
  }
  return sum/count;
 };
}
// image: any canvas source, or null for a plain block. It is shown as a whole:
// one of another shape stands inside the place which the plan gives it.
function drawJacketPictures(c,plan,image,{ink='#777777',bg='#eeeeee',accent=ink}={}){
 if(plan.disc){
  const {x,y,r}=plan.disc,ring=(q,fill)=>{c.beginPath();c.arc(x,y,r*q,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}else c.stroke()};
  c.save();ring(1,ink);c.strokeStyle=bg;c.lineWidth=Math.max(.5,r*.004);
  for(let i=0;i<16;i++){c.globalAlpha=i%5===4?.5:.16;ring(.43+.53*i/15)}
  c.globalAlpha=1;ring(.34,accent);ring(.035,bg);c.restore();
 }
 if(plan.veil){
  const {width:pw,height:ph}=c.canvas;
  c.save();c.globalAlpha=.24;c.imageSmoothingQuality='high';
  if(image){
   // A small file, this much enlarged, turns into soft colour, not into pixels.
   let k=Math.max(pw/image.width,ph/image.height);
   if(k>Math.max(pw/1600,ph/1000)*1.2){const blur=k*.8;c.filter='blur('+blur+'px)';k*=1+blur*5/Math.min(pw,ph)}
   const iw=image.width*k,ih=image.height*k;c.drawImage(image,(pw-iw)/2,(ph-ih)/2,iw,ih)}else{c.fillStyle=ink;c.fillRect(0,0,pw,ph)}
  c.restore();
 }
 for(const p of plan.pictures){
  if(!image){c.fillStyle=ink;c.fillRect(p.x,p.y,p.w,p.h);continue}
  const scale=Math.min(p.w/image.width,p.h/image.height),w=image.width*scale,h=image.height*scale;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(image,p.x+(p.w-w)/2,p.y+(p.h-h)/2,w,h);
 }
}
