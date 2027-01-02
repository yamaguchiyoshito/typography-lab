'use strict';
// Theater only: let the jacket of the current track be the ink of the type.
// The lettering is drawn in white on black, which makes the canvas a map of
// ink coverage, and the picture is printed through it. The picture stays in
// memory: states carry only the number of the picture, URLs not even that.
// The same picture can also stand on the page, with or without this.
const jacketImages=new Map(),jacketBoxes=new Map();
let jacketPass=null,jacketPicture=null,jacketBack=null,jacketBackKey='';
// The picture on the page, for a composition which fills a part of its letters with it.
let jacketMaterial=null;
const jacketSheets=Array.from({length:3},()=>document.createElement('canvas').getContext('2d'));
const jacketProbe=document.createElement('canvas').getContext('2d',{willReadFrequently:true});

function storeJacket(id,bitmap){
 jacketImages.get(id)?.close();jacketImages.set(id,bitmap);
 // An export or a transition may still use the previous one.
 for(const old of [...jacketImages.keys()].slice(0,-2)){jacketImages.get(old).close();jacketImages.delete(old)}
}
function beginJacket(state){
 // Printed letters keep the tones of the jacket in a link, which has no picture.
 const own=jacketImages.get(state.jacket),image=own||(jacketPrinted(state)?jacketToneField(state):null);if(!image)return;
 // These compositions already build their strokes from a photograph.
 if(isArtStudy(mode)&&artStudies[mode-artStudyFirst].direction==='phototone'){labPhoto=image;jacketPass={photo:true};return}
 jacketPass={image,id:own?state.jacket:state.bgTone,ink:ink(),bg:bg(),spots:artSpots,
  // The place of the type, not its motion, decides the crop.
  key:JSON.stringify(['tech','text','subtitle','font','weight','typography','layout','format','matMargin','jacketLayout'].map(k=>state[k]))};
 $('ink').value='#ffffff';$('bg').value='#000000';artSpots='#a6a6a6,#cccccc';
}
function restoreJacketInk(){
 const pass=jacketPass;jacketPass=null;if(!pass)return;
 if(pass.photo){labPhoto=null;return}
 $('ink').value=pass.ink;$('bg').value=pass.bg;artSpots=pass.spots;
}
function jacketBox(key){
 if(jacketBoxes.has(key))return jacketBoxes.get(key);
 const sw=120,sh=Math.max(1,Math.round(sw*canvas.height/canvas.width));jacketProbe.canvas.width=sw;jacketProbe.canvas.height=sh;
 jacketProbe.drawImage(canvas,0,0,sw,sh);const data=jacketProbe.getImageData(0,0,sw,sh).data;
 let left=sw,top=sh,right=0,bottom=0;
 for(let i=0;i<data.length;i+=4)if(data[i]+data[i+1]+data[i+2]>230){
  const x=i/4%sw,y=Math.floor(i/4/sw);left=Math.min(left,x);right=Math.max(right,x+1);top=Math.min(top,y);bottom=Math.max(bottom,y+1);
 }
 if(right<=left){left=top=0;right=sw;bottom=sh}
 const box={x:(left+right)/2/sw,y:(top+bottom)/2/sh,w:(right-left)/sw,h:(bottom-top)/sh};
 jacketBoxes.set(key,box);if(jacketBoxes.size>24)jacketBoxes.delete(jacketBoxes.keys().next().value);
 return box;
}
const jacketLight=hex=>[1,3,5].reduce((sum,at,i)=>{const v=parseInt(hex.slice(at,at+2),16)/255;return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0);
const jacketLimit=(light,up,far=3.2)=>Math.max(.012,Math.min(.86,up?far*(light+.05)-.05:(light+.05)/far-.05));
// Move only the lightness, up or down from one tone. Hue remains. Without
// compress, tones which are already on the right side stay as they are.
function jacketTone(c,tone,light,up,compress=true,far=3.2){
 const limit=jacketLimit(light,up,far),{width:w,height:h}=c.canvas;
 const level=Math.round(255*(limit<=.0031308?limit*12.92:1.055*limit**(1/2.4)-.055));
 tone.globalCompositeOperation='source-over';tone.drawImage(c.canvas,0,0);
 tone.globalCompositeOperation='saturation';tone.fillStyle='#808080';tone.fillRect(0,0,w,h);
 tone.globalCompositeOperation=compress?(up?'screen':'multiply'):up?'lighten':'darken';tone.fillStyle='rgb('+level+','+level+','+level+')';tone.fillRect(0,0,w,h);
 c.globalCompositeOperation='luminosity';c.drawImage(tone.canvas,0,0);c.globalCompositeOperation='source-over';
}
// The picture as it lies behind the page: cropped to the type, mirrored beyond
// its edges, and with every tone kept apart from the ground.
function jacketPlate(pass,w,h){
 const box=jacketBox(pass.key),key=JSON.stringify([pass.id,pass.ink,pass.bg,w,h,box]);
 if(jacketPicture===key)return jacketSheets[0].canvas;
 const [c,tone]=jacketSheets,{image}=pass,ground=jacketLight(pass.bg),up=jacketLight(pass.ink)>ground;
 for(const g of [c,tone]){g.canvas.width=w;g.canvas.height=h}
 const scale=Math.max(box.w*w/image.width,box.h*h/image.height),pw=image.width*scale,ph=image.height*scale;
 const x=box.x*w-pw/2,y=box.y*h-ph/2;
 for(let j=Math.floor(-y/ph);y+j*ph<h;j++)for(let i=Math.floor(-x/pw);x+i*pw<w;i++){
  const fx=i%2?-1:1,fy=j%2?-1:1;
  c.setTransform(fx,0,0,fy,x+(i+(fx<0?1:0))*pw,y+(j+(fy<0?1:0))*ph);c.drawImage(image,0,0,pw,ph);
 }
 c.setTransform(1,0,0,1,0,0);
 jacketTone(c,tone,ground,up);
 jacketPicture=key;return c.canvas;
}
// Called by render() between the lettering and the background, which needs to
// know where there is ink, since a tone of the picture may equal the ground.
function applyJacket(){
 const pass=jacketPass;if(!pass||pass.photo)return null;
 const w=canvas.width,h=canvas.height,plate=jacketPlate(pass,w,h),ground=jacketSheets[2];
 restoreJacketInk();
 ground.canvas.width=w;ground.canvas.height=h;
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
 // The last row can be translucent when the page height is fractional.
 ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='saturation';ctx.fillStyle='#808080';ctx.fillRect(0,0,w,h);
 const cover=currentBackground.id==='plain'||!currentBackground.strength?null:ctx.getImageData(0,0,w,h).data;
 ground.drawImage(canvas,0,0);ground.globalCompositeOperation='difference';ground.fillStyle='#fff';ground.fillRect(0,0,w,h);
 ground.globalCompositeOperation='multiply';ground.fillStyle=pass.bg;ground.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='multiply';ctx.drawImage(plate,0,0);
 ctx.globalCompositeOperation='lighter';ctx.drawImage(ground.canvas,0,0);
 ctx.restore();return cover;
}

// A page on which the jacket stands. The plan gives the type an area of its
// own; the technique is drawn for that area, as if it were a whole format.
const jacketBackSheets=Array.from({length:4},()=>document.createElement('canvas').getContext('2d'));
const jacketPageSheet=document.createElement('canvas').getContext('2d'),jacketTypeSheet=document.createElement('canvas').getContext('2d');
let jacketField=null,jacketFieldKey='';
// A link carries no picture, only its tones. They take its place on the page.
function jacketToneField(state,ratio=1){
 const key=[state.bgTone,state.ink,state.bg,ratio].join();if(jacketFieldKey===key)return jacketField;
 jacketField=document.createElement('canvas');jacketField.width=Math.round(600*ratio);jacketField.height=600;
 paintAlbumBackground('album-field',{c:jacketField.getContext('2d'),W:jacketField.width,H:600,a:1,s:1,seed:321,fg:'#ffffff',bg:bg()},state.bgTone);
 jacketFieldKey=key;return jacketField;
}
let jacketPageKey='',jacketPagePlan=null;
const jacketHex=(...c)=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
// The ground is built for this page. Links from before carry a wallpaper.
function paintJacketPaper(page,plan,ground,chosen,tone,accent,caption,pw,ph){
 if(jacketGroundIds.has(chosen.paper)){paintJacketGround(page,chosen.paper,plan,{seed:chosen.seed,tone,caption,ink:ink(),ground,w:pw,h:ph});return}
 const n=chosen.seed,album=albumBackgroundIds.has(chosen.paper),state=backgroundState({id:chosen.paper,strength:(album?32:[30,40,50][n%3])+(jacketLight(ground)<.18?14:0),scale:[70,100,140][n%7%3],motion:0,tone});
 paintBackground(page,pw,ph,state,!album&&n%5<2?accent[0]:ink(),ground,0,n+1);
}
function paintJacketPage(page,plan,image,caption,family,accent,pw,ph,chosen,tone){
 page.canvas.width=pw;page.canvas.height=ph;
 // A slip is a second sheet, so the page under it takes a shade of its own.
 const ground=plan.slip?jacketHex(...bgRGB(bg()).map((v,i)=>Math.round(v+(bgRGB(ink())[i]-v)*.13))):bg();page.fillStyle=ground;page.fillRect(0,0,pw,ph);
 // Links from before show the old veil, a faint picture past the edges of the page.
 const veil=jacketVeilIds.has(chosen.paper),drop=jacketDropIds.has(chosen.paper);
 if(drop)paintJacketDrop(page,chosen.paper,plan,image,{seed:chosen.seed,tone,ink:ink(),ground,w:pw,h:ph});
 else if(veil)paintJacketVeil(page,chosen.paper,plan=jacketVeilRoom(plan,image,pw,ph),image,{seed:chosen.seed,tone,ink:ink(),ground,w:pw,h:ph});
 else if(plan.curtain&&chosen.paper==='lines')paintJacketLines(page,plan,{seed:chosen.seed,ground,tone});
 else if(plan.curtain)paintJacketCurtain(page,plan,image,{seed:chosen.seed,ground,ink:ink()});
 else if(plan.initial)paintJacketInitial(page,plan,image,{seed:chosen.seed,ground,ink:ink(),text:$('word').value,family});
 else if(chosen.paper&&!plan.veil&&chosen.paper!=='print')paintJacketPaper(page,plan,ground,chosen,tone,accent,caption,pw,ph);
 // On a dark ground the record is a shade of it, on a light one it is ink.
 const dark=jacketLight(bg())<.18;
 drawJacketPictures(page,veil||drop?{...plan,veil:false}:plan,image,{ink:dark?bgTint(bgRGB(bg()),bgRGB(ink()),.17):ink(),bg:dark?ink():bg(),accent:accent[0],tones:[...accent,ink()],line:ink()});
 if(plan.types){
  const unrest=jacketUnrest(page.canvas),type=jacketLight(ink());
  // Neither busy nor of the same lightness as the letters.
  const calm=b=>{
   jacketProbe.canvas.width=12;jacketProbe.canvas.height=8;jacketProbe.drawImage(page.canvas,b.x,b.y,b.w,b.h,0,0,12,8);
   const d=jacketProbe.getImageData(0,0,12,8).data;let lost=0;
   for(let i=0;i<d.length;i+=4){const v=jacketLight(jacketHex(d[i],d[i+1],d[i+2]));if((Math.max(v,type)+.05)/(Math.min(v,type)+.05)<2.6)lost++}
   return unrest(b.x/pw,b.y/ph,b.w/pw,b.h/ph)+lost/96*.7;
  };
  plan.type=plan.types.map(b=>[calm(b),b]).sort((a,b)=>a[0]-b[0])[0][1];
  // The caption lies on the picture too: the calmer corner, the clearer tone.
  const n=plan.caption,strip={x:n.x,y:n.y-n.size*1.3,w:n.max*.7,h:n.size*2},other={...strip,x:pw-n.x-strip.w};
  if(!veil&&!drop&&calm(other)<calm(strip)-.02)plan.caption={...n,x:pw-n.x,align:'right'};
 }
 if(plan.slip){page.fillStyle=bg();page.fillRect(plan.slip.x,plan.slip.y,plan.slip.w,plan.slip.h)}
 if(caption){
  const {x,y,size,align,max}=plan.caption;page.textAlign=align;page.textBaseline='alphabetic';
  const set=px=>page.font='500 '+px+'px '+family;set(size);
  let text=caption,px=size*Math.max(.62,Math.min(1,max/page.measureText(text).width));set(px);
  while(text.length>1&&page.measureText(text).width>max)text=Array.from(text.replace(/…$/,'')).slice(0,-1).join('').trimEnd()+'…';
  page.fillStyle=ink();
  if(plan.over){
   const wide=page.measureText(text).width,at=align==='right'?x-wide:x;
   jacketProbe.canvas.width=8;jacketProbe.canvas.height=2;jacketProbe.drawImage(page.canvas,at,y-px,wide,px*1.2,0,0,8,2);
   const d=jacketProbe.getImageData(0,0,8,2).data,c=[0,1,2].map(k=>{let n=0;for(let i=k;i<d.length;i+=4)n+=d[i];return Math.round(n/16)});
   const under=jacketLight(jacketHex(...c)),clear=v=>(Math.max(v,under)+.05)/(Math.min(v,under)+.05);
   if(clear(jacketLight(bg()))>clear(jacketLight(ink())))page.fillStyle=bg();
  }
  page.fillText(text,x,y);
 }
 return plan;
}
function beginJacketPage(state){
 // A cover which has the picture in its own ground takes it from here, or its tones in a link.
 if(artCoverPictures.has(state.tech)){
  jacketMaterial=jacketImages.get(state.jacketBack)||(albumBackgroundIds.has(currentBackground.id)&&albumToneDecode(state.bgTone)?jacketToneField(state):null);
  return {finish(){},restore(){jacketMaterial=null}};
 }
 let chosen=jacketLayoutParse(state.jacketLayout);
 // Another title may have no sign for it.
 if(chosen?.id==='initial'&&!jacketInitialsOf($('word').value).length)chosen={...chosen,id:'type'};
 if(!chosen||!albumBackgroundIds.has(currentBackground.id))return null;
 const pw=canvas.width,ph=canvas.height,page=jacketPageSheet,caption=subtitleText(),family=$('font').value,accent=(validArtSpots(state.spots)||ink()).split(',');
 const image=jacketImages.get(state.jacketBack)||(albumToneDecode(state.bgTone)?jacketToneField(state,chosen.ratio):null);if(!image)return null;
 const found=jacketOrnamentOf(state),about=found&&!jacketOrnaments[found.kind].letters?found:null;
 const key=JSON.stringify([state.jacketLayout,state.jacketBack,state.bgTone,caption,family,document.fonts.check('500 20px '+family,caption||' '),pw,ph,ink(),bg(),accent,...chosen.id==='initial'?[$('word').value]:[],...about?['tech','text','weight','size','typography','layout','a','b','seed'].map(k=>state[k]):[]]);
 // While a work moves, only its type is drawn anew.
 if(key!==jacketPageKey){jacketPagePlan=paintJacketPage(page,jacketPlan(chosen.id,chosen.seed,pw,ph,chosen.side,chosen.ratio),image,caption,family,accent,pw,ph,chosen,state.bgTone);jacketPageKey=key;jacketOrnament=null;if(about&&!jacketPagePlan.slip)beginJacketOrnament(about,jacketPagePlan,pw,ph)}
 const plan=jacketPagePlan;
 const area=Object.fromEntries(Object.entries(plan.type).map(([k,v])=>[k,Math.round(v)]));
 const prior={W,H,fullH,DPR,caption:$('subtitle').value,background:currentBackground};
 // Keep the logical area of the page, so that grain and stroke keep their scale.
 const unit=Math.sqrt(area.w*area.h/(W*fullH));
 W=area.w/unit;H=fullH=area.h/unit;DPR=unit;$('subtitle').value='';
 canvas.width=area.w;canvas.height=area.h;ctx.setTransform(DPR,0,0,DPR,0,0);dirty=true;
 // Type on patterned paper lets it through, as type on a picture does.
 const over=!!plan.over||(!!chosen.paper||!!about)&&!plan.slip;
 wholeWords=true;jacketMaterial=jacketImages.has(state.jacket)?null:image;
 if(over)jacketBack={area,printed:jacketImages.has(state.jacket),key:key+state.jacket,paper:!plan.over,accent:accent[0]};
 else currentBackground={...currentBackground,id:'plain'};
 return {
  // How well the type holds its area; Theater passes over what fails.
  finish(){
   const quality=jacketQuality(plan,area);if(frameLetters)quality.plain=true;
   jacketTypeSheet.canvas.width=area.w;jacketTypeSheet.canvas.height=area.h;jacketTypeSheet.drawImage(canvas,0,0);
   this.restore();
   ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
   ctx.drawImage(page.canvas,0,0);ctx.drawImage(jacketTypeSheet.canvas,area.x,area.y);ctx.restore();
   return quality;
  },
  restore(){
   wholeWords=false;jacketBack=jacketMaterial=null;({W,H,fullH,DPR}=prior);$('subtitle').value=prior.caption;currentBackground=prior.background;
   if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;ctx.setTransform(DPR,0,0,DPR,0,0)}dirty=true;
  }
 };
}
// How light a picture is at a place, from 0 to 1, read from a small copy.
const jacketLightMaps=new WeakMap();
function jacketLights(image){
 if(!jacketLightMaps.has(image)){
  const n=24;jacketProbe.canvas.width=jacketProbe.canvas.height=n;jacketProbe.drawImage(image,0,0,n,n);
  const d=jacketProbe.getImageData(0,0,n,n).data,hex=i=>'#'+[0,1,2].map(k=>d[i*4+k].toString(16).padStart(2,'0')).join('');
  const map=Array.from({length:n*n},(_,i)=>Math.cbrt(jacketLight(hex(i))));
  jacketLightMaps.set(image,(x,y)=>map[Math.min(n-1,Math.floor(y*n))*n+Math.min(n-1,Math.floor(x*n))]);
 }
 return jacketLightMaps.get(image);
}
function jacketQuality(plan,area){
 const sw=96,sh=Math.max(1,Math.round(sw*area.h/area.w)),source=jacketBack?backgroundShape:canvas,ground=bgRGB(bg());
 jacketProbe.canvas.width=sw;jacketProbe.canvas.height=sh;jacketProbe.drawImage(source,0,0,sw,sh);
 const d=jacketProbe.getImageData(0,0,sw,sh).data;let mass=0,left=sw,right=0,top=sh,bottom=0;
 for(let i=0;i<d.length;i+=4){
  const a=jacketBack?d[i+3]/255:Math.min(1,(Math.abs(d[i]-ground[0])+Math.abs(d[i+1]-ground[1])+Math.abs(d[i+2]-ground[2]))/240);
  mass+=a;if(a<.3)continue;const x=i/4%sw,y=Math.floor(i/4/sw);left=Math.min(left,x);right=Math.max(right,x+1);top=Math.min(top,y);bottom=Math.max(bottom,y+1);
 }
 return {mass:mass/(sw*sh),width:Math.max(0,right-left)/sw,height:Math.max(0,bottom-top)/sh,over:!!plan.over};
}
// Type over a picture. Away from the letters it is untouched; around them only
// its lightness gives way, as far as reading needs.
function paintJacketBack(target,w,h,shape){
 const [raw,quiet,tone,veil]=jacketBackSheets,{area,key,printed,paper,accent}=jacketBack;
 if(jacketOrnament)layJacketOrnament(jacketPageSheet,area,shape.canvas,accent);
 if(paper){target.globalCompositeOperation='source-over';target.globalAlpha=1;target.drawImage(jacketPageSheet.canvas,-area.x,-area.y);return}
 const ground=jacketLight(bg()),type=jacketLight(ink()),light=type>ground;
 if(key!==jacketBackKey){
  for(const g of [raw,quiet,tone]){g.canvas.width=w;g.canvas.height=h}
  raw.drawImage(jacketPageSheet.canvas,-area.x,-area.y);quiet.drawImage(raw.canvas,0,0);
  // With the picture in the type too, its tone nearest to the ground counts.
  jacketTone(quiet,tone,printed?jacketLimit(ground,light):type,!light,false);
  jacketBackKey=key;
 }
 target.globalCompositeOperation='source-over';target.globalAlpha=1;target.drawImage(raw.canvas,0,0);
 const {width:sw,height:sh}=shape.canvas;veil.canvas.width=sw;veil.canvas.height=sh;
 for(const [blur,times] of [[1.6,3],[6,2]]){veil.filter='blur('+blur+'px)';for(let i=0;i<times;i++)veil.drawImage(shape.canvas,0,0)}
 tone.globalCompositeOperation='copy';tone.imageSmoothingQuality='high';tone.drawImage(veil.canvas,0,0,w,h);
 tone.globalCompositeOperation='source-in';tone.drawImage(quiet.canvas,0,0);
 target.drawImage(tone.canvas,0,0);
}
