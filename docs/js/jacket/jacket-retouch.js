'use strict';
// Techniques of the Lab which had stayed away from the jackets, not for want of being
// read but for how they are made: on a grid too coarse for large letters, or in colours
// which no jacket has chosen. Which they are is told in jacket-layouts.js (jacketCoarse,
// jacketTinted). The technique itself is not touched: it draws white on black, and what
// it drew is laid on the page, its light as ink and its hues as those of the jacket.
// Columns moved by part of a pixel leave seams: there each row lends its light to the next.
const jacketSeamed=new Set([641]);
function jacketRetouch(state){
 const about=jacketOrnamentOf(state);
 frameLetters=about&&jacketOrnaments[about.kind].letters?jacketOrnamentLetters(about.kind):null;
 if(frameLetters){letterFineness=jacketCoarse.has(state.tech)?3:1;frameColours=null;return}
 const on=!!state.fine&&jacketFine.has(state.tech),seamed=on&&jacketSeamed.has(state.tech);
 letterFineness=on&&jacketCoarse.has(state.tech)?3:1;
 frameColours=seamed||on&&jacketTinted.has(state.tech)?()=>jacketColours(seamed):null;
}
function jacketColours(seamed){
 const page={ink:ink(),bg:bg()},ground=bgRGB(page.bg),plain=bgRGB(page.ink);
 const [warm,cool]=(validArtSpots(artSpots)||page.ink+','+page.ink).split(',').map(v=>bgRGB(v));
 $('ink').value='#ffffff';$('bg').value='#000000';
 return {
  restore(){$('ink').value=page.ink;$('bg').value=page.bg},
  paint(c){
   if(seamed){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='lighten';c.drawImage(c.canvas,0,1);c.restore()}
   const frame=c.getImageData(0,0,c.canvas.width,c.canvas.height),d=frame.data,full=seamed?180:204;
   for(let i=0;i<d.length;i+=4){
    const r=d[i],g=d[i+1],b=d[i+2],most=Math.max(r,g,b),span=most-Math.min(r,g,b);
    d[i+3]=255;
    if(most<6){d[i]=ground[0];d[i+1]=ground[1];d[i+2]=ground[2];continue}
    // Where the hue stands between the warm end, red and orange, and the cool one.
    const hue=!span?0:most===r?(g-b)/span:most===g?(b-r)/span+2:(r-g)/span+4;
    const turn=Math.cos((hue-.5)*Math.PI/3)*.5+.5,hold=Math.min(1,span/most*1.4)*.85,cover=Math.min(1,most/full);
    for(let k=0;k<3;k++){const own=warm[k]*turn+cool[k]*(1-turn);d[i+k]=ground[k]+(plain[k]+(own-plain[k])*hold-ground[k])*cover}
   }
   c.putImageData(frame,0,0);
  }
 };
}
