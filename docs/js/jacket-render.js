'use strict';
// Theater only: let the jacket of the current track be the ink of the type.
// The lettering is drawn in white on black, which makes the canvas a map of
// ink coverage, and the picture is printed through it. The picture stays in
// memory: states carry only the number of the picture, URLs not even that.
// The same picture can also be the background, with or without this.
const jacketImages=new Map(),jacketBoxes=new Map();
let jacketPass=null,jacketPicture=null,jacketBack=null,jacketBackKey='';
const jacketSheets=Array.from({length:3},()=>document.createElement('canvas').getContext('2d'));
const jacketProbe=document.createElement('canvas').getContext('2d',{willReadFrequently:true});

function storeJacket(id,bitmap){
 jacketImages.get(id)?.close();jacketImages.set(id,bitmap);
 // An export or a transition may still use the previous one.
 for(const old of [...jacketImages.keys()].slice(0,-2)){jacketImages.get(old).close();jacketImages.delete(old)}
}
function beginJacket(state){
 const behind=jacketImages.get(state.jacketBack);
 // Audio and other backgrounds chosen on top of it take its place.
 if(behind&&albumBackgroundIds.has(currentBackground.id))jacketBack={image:behind,id:state.jacketBack,printed:jacketImages.has(state.jacket)};
 const image=jacketImages.get(state.jacket);if(!image)return;
 // These compositions already build their strokes from a photograph.
 if(isArtStudy(mode)&&artStudies[mode-artStudyFirst].direction==='phototone'){labPhoto=image;jacketPass={photo:true};return}
 jacketPass={image,id:state.jacket,ink:ink(),bg:bg(),spots:artSpots,
  // The place of the type, not its motion, decides the crop.
  key:JSON.stringify(['tech','text','subtitle','font','weight','typography','layout','format','matMargin'].map(k=>state[k]))};
 $('ink').value='#ffffff';$('bg').value='#000000';artSpots='#a6a6a6,#cccccc';
}
function endJacket(){
 restoreJacketInk();jacketBack=null;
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
const jacketLimit=(light,up)=>Math.max(.012,Math.min(.86,up?3.2*(light+.05)-.05:(light+.05)/3.2-.05));
// Compress only the lightness, up or down from one tone. Hue remains.
function jacketTone(c,tone,light,up){
 const limit=jacketLimit(light,up),{width:w,height:h}=c.canvas;
 const level=Math.round(255*(limit<=.0031308?limit*12.92:1.055*limit**(1/2.4)-.055));
 tone.globalCompositeOperation='source-over';tone.drawImage(c.canvas,0,0);
 tone.globalCompositeOperation='saturation';tone.fillStyle='#808080';tone.fillRect(0,0,w,h);
 tone.globalCompositeOperation=up?'screen':'multiply';tone.fillStyle='rgb('+level+','+level+','+level+')';tone.fillRect(0,0,w,h);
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

// The jacket itself as the background. Away from the type it is untouched.
// Around the letters only its lightness gives way, as far as reading needs.
const jacketBackSheets=Array.from({length:4},()=>document.createElement('canvas').getContext('2d'));
function paintJacketBack(target,w,h,shape){
 const [raw,quiet,tone,veil]=jacketBackSheets,{image,id,printed}=jacketBack;
 const ground=jacketLight(bg()),type=jacketLight(ink()),light=type>ground;
 const key=JSON.stringify([id,w,h,ink(),bg(),printed]);
 if(key!==jacketBackKey){
  for(const g of [raw,quiet,tone]){g.canvas.width=w;g.canvas.height=h}
  const scale=Math.max(w/image.width,h/image.height),pw=image.width*scale,ph=image.height*scale;
  raw.fillStyle=bg();raw.fillRect(0,0,w,h);raw.drawImage(image,(w-pw)/2,(h-ph)/2,pw,ph);
  quiet.drawImage(raw.canvas,0,0);
  // With the picture in the type too, its tone nearest to the ground counts.
  jacketTone(quiet,tone,printed?jacketLimit(ground,light):type,!light);
  jacketBackKey=key;
 }
 target.globalCompositeOperation='source-over';target.globalAlpha=1;target.drawImage(raw.canvas,0,0);
 const {width:sw,height:sh}=shape.canvas;veil.canvas.width=sw;veil.canvas.height=sh;
 for(const [blur,times] of [[1.6,3],[6,2]]){veil.filter='blur('+blur+'px)';for(let i=0;i<times;i++)veil.drawImage(shape.canvas,0,0)}
 tone.globalCompositeOperation='copy';tone.imageSmoothingQuality='high';tone.drawImage(veil.canvas,0,0,w,h);
 tone.globalCompositeOperation='source-in';tone.drawImage(quiet.canvas,0,0);
 target.drawImage(tone.canvas,0,0);
}
