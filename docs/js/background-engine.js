// Existing effects often paint opaque canvases, so composite the independent
// background after layout from the palette background's contribution to pixels.
// Exact ink and non-palette effect colors are retained; anti-aliasing is blended.
let currentBackground={...backgroundDefault},backgroundCacheKey='',backgroundCacheWork='',backgroundLayerData=null;
const backgroundLayer=document.createElement('canvas'),backgroundCtx=backgroundLayer.getContext('2d',{willReadFrequently:true});
const backgroundShape=document.createElement('canvas'),backgroundShapeCtx=backgroundShape.getContext('2d',{willReadFrequently:true});
function backgroundCoverage(r,g,b,R,F,den){
 const dr=r-R[0],dg=g-R[1],db=b-R[2];if(!dr&&!dg&&!db)return 0;if(den<1)return 1;
 let a=Math.max(0,Math.min(1,(dr*(F[0]-R[0])+dg*(F[1]-R[1])+db*(F[2]-R[2]))/den));
 const residual=Math.abs(dr-a*(F[0]-R[0]))+Math.abs(dg-a*(F[1]-R[1]))+Math.abs(db-a*(F[2]-R[2]));
 return residual>7?1:a;
}
// Over a picture, coloured glows and edges have to fade into it. Take the least
// opacity that explains the pixel, raised so that solid accents stay solid.
function pictureCoverage(r,g,b,R,F,den){
 const a=backgroundCoverage(r,g,b,R,F,den);if(a<1)return a;
 return Math.min(1,3*Math.max(...[r,g,b].map((v,k)=>v>R[k]?(v-R[k])/(255-R[k]):v<R[k]?(R[k]-v)/R[k]:0)));
}
// The colours of a jacket lie far from the paper on all sides of it. There even
// the step between the two measures shows as a torn rim of a glow, so one passes
// slowly into the other.
function toneCoverage(r,g,b,R,F,den){
 const dr=r-R[0],dg=g-R[1],db=b-R[2];if(!dr&&!dg&&!db)return 0;if(den<1)return 1;
 const a=Math.max(0,Math.min(1,(dr*(F[0]-R[0])+dg*(F[1]-R[1])+db*(F[2]-R[2]))/den));
 const other=Math.abs(dr-a*(F[0]-R[0]))+Math.abs(dg-a*(F[1]-R[1]))+Math.abs(db-a*(F[2]-R[2])),q=Math.min(1,Math.max(0,(other-7)/50));
 if(!q)return a;
 const least=Math.max(...[r,g,b].map((v,k)=>v>R[k]?(v-R[k])/(255-R[k]):v<R[k]?(R[k]-v)/R[k]:0));
 return Math.max(least,Math.min(1,a+(least*(1+2*q)-a)*q));
}
// Theater moves some backgrounds by itself, under lettering which stays. For it
// the letters are also kept alone, with their coverage as opacity. While that
// runs, backgroundTime is its own clock and held leaves the background as it is: only the letters are drawn anew.
let backgroundType=null,backgroundTypeWanted=false,backgroundHeld=false,backgroundTime=null;
// cover: known ink coverage in the red channel, when the ink is a picture.
function applyBackground(cover){
 const state=currentBackground;if(state.id==='plain'||state.strength===0)return;
 const w=canvas.width,h=canvas.height,R=bgRGB(bg()),F=bgRGB(ink()),den=R.reduce((sum,x,i)=>sum+(F[i]-x)**2,0);
 const frame=ctx.getImageData(0,0,w,h),d=frame.data,respond=backgroundResponsive.has(state.id),quiet=expandedBackgroundIds.has(state.id),picture=typeof jacketBack!=='undefined'&&!!jacketBack,coverage=picture?pictureCoverage:albumBackgroundIds.has(state.id)?toneCoverage:backgroundCoverage;
 let shape=null;
 if(respond||quiet||picture){
  // Actual laid-out silhouette, including effects, rather than a proxy font.
  const sw=240,sh=Math.max(1,Math.round(sw*h/w));backgroundShape.width=sw;backgroundShape.height=sh;
  const mainH=quiet||picture?h:Math.min(h,Math.round(H*DPR));backgroundShapeCtx.drawImage(canvas,0,0,w,mainH,0,0,sw,sh*mainH/h);const pixels=backgroundShapeCtx.getImageData(0,0,sw,sh);let x0=sw,y0=sh,x1=0,y1=0;
  for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){let i=(y*sw+x)*4,a=pixels.data[i+3]?backgroundCoverage(pixels.data[i],pixels.data[i+1],pixels.data[i+2],R,F,den)*pixels.data[i+3]/255:0;if(a>.25){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}pixels.data[i]=F[0];pixels.data[i+1]=F[1];pixels.data[i+2]=F[2];pixels.data[i+3]=Math.round(a*255)}
  backgroundShapeCtx.putImageData(pixels,0,0);shape={canvas:backgroundShape,bounds:x1>x0?{x:x0,y:y0/sh*150,w:x1-x0,h:(y1-y0)/sh*150}:null};if(quiet)shape.field=makeBackgroundField(pixels.data,sw,sh);
 }
 const phase=backgroundAnimated.has(state.id)&&state.motion?backgroundTime??t:0,work=JSON.stringify([w,h,state,ink(),bg(),seed]),key=work+phase;
 if(respond||picture||key!==backgroundCacheKey&&!(backgroundHeld&&work===backgroundCacheWork)){
  if(backgroundLayer.width!==w||backgroundLayer.height!==h){backgroundLayer.width=w;backgroundLayer.height=h}
  if(picture)paintJacketBack(backgroundCtx,w,h,shape);else paintBackground(backgroundCtx,w,h,state,ink(),bg(),phase,seed,shape);
  backgroundLayerData=backgroundCtx.getImageData(0,0,w,h).data;backgroundCacheKey=picture?'':key;backgroundCacheWork=picture?'':work;
 }
 const layer=backgroundLayerData,q=shape?.field,type=backgroundTypeWanted?ctx.createImageData(w,h):null,o=type?.data;
 const qx=q?Int32Array.from({length:w},(_,x)=>Math.min(q.w-1,Math.floor(x*q.w/w))):null,qy=q?Int32Array.from({length:h},(_,y)=>Math.min(q.h-1,Math.floor(y*q.h/h))*q.w):null,levels=q?Float32Array.from(q.distance,d=>.48+.52*Math.min(1,d/14)):null;
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
  const f=q?levels[qy[y]+qx[x]]:1;
  if(!cover&&d[i]===R[0]&&d[i+1]===R[1]&&d[i+2]===R[2]){for(let k=0;k<3;k++)d[i+k]=R[k]+(layer[i+k]-R[k])*f;continue}
  const a=cover?cover[i]/255:coverage(d[i],d[i+1],d[i+2],R,F,den);if(o){const k=i+3;o[k]=Math.round(a*255);if(o[k])for(let n=0;n<3;n++)o[i+n]=R[n]+(d[i+n]-R[n])/a}
  if(a>=1)continue;
  for(let k=0;k<3;k++)d[i+k]+=(layer[i+k]-R[k])*(1-a)*f;
 }
 ctx.putImageData(frame,0,0);backgroundType=type;
}
