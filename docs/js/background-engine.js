// Existing effects often paint opaque canvases, so composite the independent
// background after layout from the palette background's contribution to pixels.
// Exact ink and non-palette effect colors are retained; anti-aliasing is blended.
let currentBackground={...backgroundDefault},backgroundCacheKey='',backgroundLayerData=null;
const backgroundLayer=document.createElement('canvas'),backgroundCtx=backgroundLayer.getContext('2d',{willReadFrequently:true});
const backgroundShape=document.createElement('canvas'),backgroundShapeCtx=backgroundShape.getContext('2d',{willReadFrequently:true});
function backgroundCoverage(r,g,b,R,F,den){
 const dr=r-R[0],dg=g-R[1],db=b-R[2];if(!dr&&!dg&&!db)return 0;if(den<1)return 1;
 let a=Math.max(0,Math.min(1,(dr*(F[0]-R[0])+dg*(F[1]-R[1])+db*(F[2]-R[2]))/den));
 const residual=Math.abs(dr-a*(F[0]-R[0]))+Math.abs(dg-a*(F[1]-R[1]))+Math.abs(db-a*(F[2]-R[2]));
 return residual>7?1:a;
}
function applyBackground(){
 const state=currentBackground;if(state.id==='plain'||state.strength===0)return;
 const w=canvas.width,h=canvas.height,R=bgRGB(bg()),F=bgRGB(ink()),den=R.reduce((sum,x,i)=>sum+(F[i]-x)**2,0);
 const frame=ctx.getImageData(0,0,w,h),d=frame.data,respond=backgroundResponsive.has(state.id);
 let shape=null;
 if(respond){
  // Actual laid-out silhouette, including effects, rather than a proxy font.
  const sw=240,sh=Math.max(1,Math.round(sw*h/w));backgroundShape.width=sw;backgroundShape.height=sh;
  const mainH=Math.min(h,Math.round(H*DPR));backgroundShapeCtx.drawImage(canvas,0,0,w,mainH,0,0,sw,sh*mainH/h);const pixels=backgroundShapeCtx.getImageData(0,0,sw,sh);let x0=sw,y0=sh,x1=0,y1=0;
  for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){let i=(y*sw+x)*4,a=backgroundCoverage(pixels.data[i],pixels.data[i+1],pixels.data[i+2],R,F,den);if(a>.25){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}pixels.data[i]=F[0];pixels.data[i+1]=F[1];pixels.data[i+2]=F[2];pixels.data[i+3]=Math.round(a*255)}
  backgroundShapeCtx.putImageData(pixels,0,0);shape={canvas:backgroundShape,bounds:x1>x0?{x:x0,y:y0/sh*150,w:x1-x0,h:(y1-y0)/sh*150}:null};
 }
 const phase=backgroundAnimated.has(state.id)&&state.motion?t:0,key=JSON.stringify([w,h,state,ink(),bg(),seed,phase]);
 if(respond||key!==backgroundCacheKey){
  if(backgroundLayer.width!==w||backgroundLayer.height!==h){backgroundLayer.width=w;backgroundLayer.height=h}
  paintBackground(backgroundCtx,w,h,state,ink(),bg(),phase,seed,shape);backgroundLayerData=backgroundCtx.getImageData(0,0,w,h).data;backgroundCacheKey=key;
 }
 const layer=backgroundLayerData;
 for(let i=0;i<d.length;i+=4){
  if(d[i]===R[0]&&d[i+1]===R[1]&&d[i+2]===R[2]){d[i]=layer[i];d[i+1]=layer[i+1];d[i+2]=layer[i+2];continue}
  const a=backgroundCoverage(d[i],d[i+1],d[i+2],R,F,den);if(a>=1)continue;
  for(let k=0;k<3;k++)d[i+k]+=(layer[i+k]-R[k])*(1-a);
 }
 ctx.putImageData(frame,0,0);
}
