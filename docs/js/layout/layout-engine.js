// Layout composition is deliberately a separate raster stage. Existing renderers
// are unchanged; source columns are moved as alpha-preserving visual fragments.
let typographyMode='original',layoutMode='original';
const arrangementCanvas=document.createElement('canvas'),arrangementCtx=arrangementCanvas.getContext('2d',{willReadFrequently:true});
const partsCanvas=document.createElement('canvas'),partsCtx=partsCanvas.getContext('2d',{willReadFrequently:true});
function arrangedGlyph(g,i,n,type,layout){
 const u=n>1?i/(n-1):.5,mid=u-.5,cols=Math.ceil(Math.sqrt(n*W/H)),rows=Math.ceil(n/cols),CX=W/2,CY=H/2;
 let x=g.x,y=CY,s=1,sx=1,sy=1,angle=0;
 const row=(c,r,C,R)=>[(c+.5)*W*.78/C+W*.11,(r+.5)*H*.76/R+H*.12];
 const fit=(w,h)=>Math.min(1.15,w/Math.max(fs,1),h/Math.max(fs,1));
 const vertical=layout==='vertical'||layout==='columns';
 switch(layout){
 case 'vertical':x=CX;y=H*(.12+.76*u);s=fit(W*.5,H*.74/n);break;
 case 'rows':{let c=Math.ceil(n/2),r=Math.floor(i/c),k=i%c;[x,y]=row(k,r,c,2);s=fit(W*.7/c,H*.32);break}
 case 'snake':{let c=Math.min(n,Math.max(2,Math.ceil(Math.sqrt(n*1.6)))),r=Math.floor(i/c),k=i%c,R=Math.ceil(n/c);[x,y]=row(r%2?c-1-k:k,r,c,R);s=fit(W*.72/c,H*.68/R);break}
 case 'diagonal':x=W*(.15+.7*u);y=H*(.18+.64*u);s=fit(W*.8/n*1.25,H*.65/n*1.5);break;
 case 'arc':{let a=Math.PI+Math.PI*u;x=CX+W*.35*Math.cos(a);y=H*.69+H*.48*Math.sin(a);s=fit(W*.95/n,H*.3);break}
 case 'circle':{let a=-Math.PI/2+TAU*i/n,r=Math.min(W,H)*.34;x=CX+r*Math.cos(a);y=CY+r*Math.sin(a);s=fit(TAU*r/n*.72,r*.58);angle=a+Math.PI/2;break}
 case 'spiral':{let a=i*2.399963,r=Math.min(W,H)*(.04+.34*Math.sqrt(u));x=CX+r*Math.cos(a);y=CY+r*Math.sin(a);s=fit(Math.min(W,H)*.45/Math.sqrt(n),H*.25);angle=a*.22;break}
 case 'sine':x=W*(.11+.78*u);y=CY+H*.19*Math.sin(TAU*u);s=fit(W*.75/n,H*.25);break;
 case 'grid':{let c=Math.max(1,Math.floor(Math.sqrt(n))),r=Math.ceil(n/c);[x,y]=row(i%c,Math.floor(i/c),c,r);s=fit(W*.64/c,H*.64/r);break}
 case 'columns':{let R=Math.ceil(n/2);[x,y]=row(Math.floor(i/R),i%R,2,R);s=fit(W*.32,H*.65/R);break}
 case 'split':{let first=Math.max(1,Math.ceil(n/3));if(i<first){x=W*.20;y=H*(.19+.62*(i+.5)/first);s=fit(W*.30,H*.58/first)}else{let count=n-first,c=Math.max(1,Math.ceil(Math.sqrt(count*1.8))),r=Math.ceil(count/c),k=i-first;x=W*(.40+.53*(k%c+.5)/c);y=H*(.16+.68*(Math.floor(k/c)+.5)/r);s=fit(W*.45/c,H*.58/r)}break}
 case 'corners':{let k=i%4,j=Math.floor(i/4),c=Math.ceil(n/4);x=W*(k%2?.78:.22)+(k%2?-1:1)*j*W*.07;y=H*(k<2?.20:.80)+(k<2?1:-1)*j*H*.04;s=fit(W*.22/Math.sqrt(c),H*.23);break}
 case 'offset':x=W*.28+(g.x-CX)*.53;y=H*.27;s=.66;break;
 case 'focus':x=CX+(g.x-CX)*(.48+.22*Math.abs(mid));y=CY;s=.45+.68*(1-2*Math.abs(mid));break;
 case 'constellation':{let k=i+1;x=W*(.12+.76*((k*.61803398875)%1));y=H*(.14+.72*((k*.41421356237)%1));s=fit(W*.38/Math.sqrt(n),H*.35/Math.sqrt(n));break}
 case 'orbit':{let inner=i%2===0,k=Math.floor(i/2),m=inner?Math.ceil(n/2):Math.floor(n/2),a=k/Math.max(1,m)*TAU+(inner?0:.5),r=Math.min(W,H)*(inner?.18:.36);x=CX+r*Math.cos(a);y=CY+r*Math.sin(a);s=fit(TAU*r/Math.max(m,1)*.65,r*.68);break}
 }
 let dx=x-CX,dy=y-CY,shift=0;
 switch(type){
 case 'wide':dx*=1.24;dy*=1.24;s*=.91;break;
 case 'tight':dx*=.69;dy*=.69;break;
 case 'gradient':shift=fs*.65*(u*u-u+.12);break;
 case 'alternating':shift=fs*.23*(i%2?1:-1);break;
 case 'ascending':s*=.48+u*.87;break;
 case 'descending':s*=1.35-u*.87;break;
 case 'initial':s*=i===0?1.72:.76;break;
 case 'rhythm':s*=i%2?.62:1.19;break;
 case 'stair':dy+=fs*.95*mid;break;
 case 'wave':dy+=fs*.34*Math.sin(TAU*u+Math.PI/4);break;
 case 'stretch':sx=.74;sy=1.31;break;
 case 'condense':sx=1.27;sy=.72;break;
 }
 return {x:CX+dx+(vertical?0:shift),y:CY+dy+(vertical?shift:0),sx:s*sx,sy:s*sy,angle};
}
// Apply typography to each editorial placement around its own run anchor.
function editorialTypography(p,i,n,type){
 const u=n>1?i/(n-1):.5,mid=u-.5,CX=p.anchorX,CY=p.anchorY;
 let dx=p.x-CX,dy=p.y-CY,sx=p.sx,sy=p.sy,s=1,shift=0;
 switch(type){
 case 'wide':dx*=1.24;dy*=1.24;s*=.91;break;
 case 'tight':dx*=.69;dy*=.69;break;
 case 'gradient':shift=fs*p.sx*.65*(u*u-u+.12);break;
 case 'alternating':shift=fs*p.sx*.23*(i%2?1:-1);break;
 case 'ascending':s*=.48+u*.87;break;
 case 'descending':s*=1.35-u*.87;break;
 case 'initial':s*=i===0?1.72:.76;break;
 case 'rhythm':s*=i%2?.62:1.19;break;
 case 'stair':dy+=fs*p.sy*.95*mid;break;
 case 'wave':dy+=fs*p.sy*.34*Math.sin(TAU*u+Math.PI/4);break;
 case 'stretch':sx*=.74;sy*=1.31;break;
 case 'condense':sx*=1.27;sy*=.72;break;
 }
 return {...p,x:CX+dx+shift,y:CY+dy,sx:s*sx,sy:s*sy};
}
function currentPlacements(){
 const pop=typographyMode.startsWith('pop-'),modern=isEditorialTypography(typographyMode),type=modern||pop?'original':typographyMode;
 const placed=isEditorialLayout(layoutMode)?editorialPlan(layoutMode).map(({i,p})=>({i,g:glyphs[i],p:editorialTypography(p,i,glyphs.length,type)})):glyphs.map((g,i)=>({i,g,p:arrangedGlyph(g,i,glyphs.length,type,layoutMode)}));
 const result=pop?applyPopTypography(placed,typographyMode):isAdvancedTypography(typographyMode)?applyAdvancedTypography(placed,typographyMode):modern?applyEditorialTypography(placed,typographyMode):placed;
 if(layoutMode.startsWith('swiss-'))alignSwissEdges(result);
 return result;
}
// Align the actual ink after the independent typography pass has changed the
// advances. An indent based on unadjusted glyph widths would break the step.
function alignSwissEdges(placed){
 let end=null;
 for(const {items} of typographyRuns(placed)){
  let left=Infinity,right=-Infinity;
  for(const {g,p} of items){
   if(p.skipNeutral||!g.ch.trim())continue;
   const m=inkMetrics(g),scale=p.sx*(mode===1284?.5+values[mode][0]/100:1);
   left=Math.min(left,p.x+(p.shapedWidth?-p.shapedWidth/2:m.left)*scale);
   right=Math.max(right,p.x+(p.shapedWidth?p.shapedWidth/2:m.right)*scale);
  }
  if(!Number.isFinite(left))continue;
  const anchor=items[0].p.anchorX;
  const start=end===null?anchor:layoutMode==='swiss-step'?end:layoutMode==='swiss-baseline'?Math.max(anchor,end+W*.04):anchor;
  for(const {p} of items)p.x+=start-left;
  end=start+right-left;
 }
}
function placementFit(l,r,top,bottom){
 if(['editorial-cut','editorial-fullbleed','editorial-section'].includes(layoutMode))return {f:1,dx:0,dy:0}; // crop is intentional, not an overflow bug
 const f=Math.min(1,W*.94/Math.max(1,r-l),H*.94/Math.max(1,bottom-top));
 return {f,dx:Math.max(W*.03-l*f,Math.min(0,W*.97-r*f)),dy:Math.max(H*.03-top*f,Math.min(0,H*.97-bottom*f))};
}
// The neutral glyph source can be drawn directly, without slicing. This keeps
// punctuation, overhangs and anti-aliased glyph edges intact in layout studies.
function drawNeutralArrangement(a=values[mode][0]/100,b=values[mode][1]/100){
 const n=glyphs.length;
 const placed=currentPlacements();
 let l=Infinity,r=-Infinity,top=Infinity,bottom=-Infinity;ctx.font=font(fs);
 for(const {g,p} of placed){if(p.skipNeutral)continue;const m=ctx.measureText(p.renderText??g.ch),w=Math.max(p.shapedWidth??g.w,m.width,fs*.25)*(.5+a)*p.sx/2,h=fs*(.5+a)*p.sy*.62,c=Math.abs(Math.cos(p.angle)),s=Math.abs(Math.sin(p.angle));l=Math.min(l,p.x-w*c-h*s);r=Math.max(r,p.x+w*c+h*s);top=Math.min(top,p.y-w*s-h*c);bottom=Math.max(bottom,p.y+w*s+h*c)}
 const {f,dx,dy}=placementFit(l,r,top,bottom);
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.translate(dx,dy);ctx.scale(f,f);ctx.fillStyle=ink();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(fs);ctx.globalAlpha=.2+.8*b;
 for(const {g,p} of placed){if(p.skipNeutral)continue;ctx.save();ctx.globalAlpha=(.2+.8*b)*(p.alpha??1);ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.scale(p.sx*(.5+a),p.sy*(.5+a));if(p.fontWeight)ctx.font=p.fontWeight+' '+fs+'px '+$('font').value;ctx.fillText(p.renderText??g.ch,0,0);if(p.weight){ctx.lineJoin="round";ctx.strokeStyle=ink();ctx.lineWidth=fs*p.weight;ctx.strokeText(p.renderText??g.ch,0,0)}ctx.restore()}ctx.restore()
}
// Full-surface rendering plus a content-region refinement pass. The latter
// spends the pixel budget on the actual ink, not the surrounding empty canvas.
const highResSource=document.createElement('canvas'),highResCtx=highResSource.getContext('2d');
const refinedSource=document.createElement('canvas'),refinedCtx=refinedSource.getContext('2d');
let arrangementResolution=null;
const maxLayoutPixels=8000000,maxLayoutSide=8192;
function resolutionBudget(w,h,desired){
 return Math.min(desired,12,maxLayoutSide/Math.max(w,h),Math.sqrt((playing?6000000:maxLayoutPixels)/(w*h)));
}
function arrangementRenderTarget(){
 if(mode===1284||typographyMode==='original'&&layoutMode==='original'||!glyphs.length)return null;
 const enlargement=Math.max(1,...currentPlacements().map(({p})=>Math.max(p.sx,p.sy)));
 // Even without enlargement, do not downsample retina/fullscreen source.
 const ratio=resolutionBudget(W,H,DPR*enlargement);
 if(ratio<=DPR*1.05&&mode<1000)return null;
 if(ratio<=1.08)return null;
 const width=Math.max(1,Math.round(W*ratio)),height=Math.max(1,Math.round(H*ratio));
 if(highResSource.width!==width||highResSource.height!==height){highResSource.width=width;highResSource.height=height}
 highResCtx.setTransform(width/W,0,0,height/H,0,0);
 return {canvas:highResSource,ctx:highResCtx,ratio:Math.min(width/W,height/H),enlargement};
}
// Where the cuts between the letters belong, and how far each may move: as far as the
// ink of the one letter reaches over to the other. A technique may set every letter in
// its box, or draw the word in one piece; then it is kerned and they stand elsewhere.
// Many draw a letter a little larger.
const larger=1.1;
function letterCuts(){
 return analysisCache.letterCuts??=(()=>{
  ctx.save();ctx.font=font(fs);const text=glyphs.map(g=>g.ch),width=s=>ctx.measureText(s).width,start=(W-width(text.join('')))/2;
  const kerned=glyphs.map((g,i)=>start+width(text.slice(0,i+1).join(''))-g.w/2-g.x);
  const ways=[glyphs.map(()=>0),...kerned.some(d=>Math.abs(d)>.2)?[kerned]:[]].map(moved=>glyphs.slice(1).map((g,i)=>{
   // Half way into a letter at most, but all the way over a space.
   const a=glyphs[i],end=a.x+a.w/2+moved[i],begin=g.x-g.w/2+moved[i+1],into=({ch,w})=>ch.trim()?w/2:w;
   return {at:(end+begin)/2,left:g.ch.trim()?Math.max(end-into(a),begin+g.w/2+inkMetrics(g).left*larger):Infinity,right:a.ch.trim()?Math.min(begin+into(g),end-a.w/2+inkMetrics(a).right*larger):-Infinity};
  }));
  ctx.restore();return ways;
 })();
}
// The way down between two letters which cuts the least ink, for each row the first
// column of the right letter. It stays at the column `at` unless ink is in the way.
function inkSeam({data,width,height},paper,at,lo,hi){
 const n=hi-lo+1,from=new Int16Array(n*height),path=new Int32Array(height),near=Float64Array.from({length:n},(_,k)=>Math.abs(lo+k-at)/(n*height)); // all the way down less than one pixel of ink
 let cost=new Float64Array(n),next=new Float64Array(n),above=new Float64Array(n+1),ink=new Float64Array(n+1);
 for(let y=0;y<height;y++){
  // ink[k] is the pixel left of the cut k, ink[k+1] the one right of it.
  const row=y*n;let empty=true;
  for(let k=0,x=lo-1,j=(y*width+x)*4;k<=n;k++,x++,j+=4){
   const R=data[j]-paper[0],G=data[j+1]-paper[1],B=data[j+2]-paper[2];
   if(x<0||x>=width||!R&&!G&&!B||!data[j+3])ink[k]=0;else{ink[k]=Math.max(Math.abs(R),Math.abs(G),Math.abs(B))*data[j+3]/65025;empty=false}
  }
  // Nothing to cut here, and nothing to go around before the next ink.
  if(empty){for(let k=0;k<n;k++)from[row+k]=k;[above,ink]=[ink,above];continue}
  const step=k=>Math.min(above[k],ink[k])+.001;
  for(let k=0;k<n;k++){next[k]=cost[k];from[row+k]=k;if(k&&next[k-1]+step(k)<next[k]){next[k]=next[k-1]+step(k);from[row+k]=from[row+k-1]}}
  for(let k=n-2;k>=0;k--)if(next[k+1]+step(k+1)<next[k]){next[k]=next[k+1]+step(k+1);from[row+k]=from[row+k+1]}
  for(let k=0;k<n;k++)next[k]+=Math.min(ink[k],ink[k+1])+near[k];
  [cost,next]=[next,cost];[above,ink]=[ink,above];
 }
 const least=Math.min(...cost);let k=cost.indexOf(least);
 for(let y=height-1;y>=0;y--){path[y]=lo+k;k=from[y*n+k]}
 return {path,cost:least};
}
// Returns the letters side by side in `image`. `ox` of a part is where the first
// column of the image would lie on the page, seen from that part.
function extractArrangement(source,region){
 const {x:ox,y:oy,w:logicalW,h:logicalH}=region,sw=source.width,sh=source===canvas?Math.min(source.height,Math.round(logicalH*DPR)):source.height,rx=sw/logicalW,ry=sh/logicalH;
 if(arrangementCanvas.width!==sw||arrangementCanvas.height!==sh){arrangementCanvas.width=sw;arrangementCanvas.height=sh}
 arrangementCtx.clearRect(0,0,sw,sh);arrangementCtx.drawImage(source,0,0,sw,sh,0,0,sw,sh);
 let image=arrangementCtx.getImageData(0,0,sw,sh),data=image.data;const hex=Number.parseInt(bg().slice(1),16),R=hex>>16,G=hex>>8&255,B=hex&255;
 const n=glyphs.length,cut=x=>Math.max(0,Math.min(sw,Math.round((x-ox)*rx))),parts=glyphs.map((g,i)=>({g,left:i?cut(g.x-g.w/2):0,right:i<n-1?cut(glyphs[i+1].x-glyphs[i+1].w/2):sw,minX:sw,minY:sh,maxX:-1,maxY:-1,ox}));
 // Glyphs touch edge to edge. Halfway between two centres would lie inside a wide
 // letter next to a narrow space, and cut its side off. Where ink reaches over the
 // edge, the cut goes around it.
 // Only the rows with ink are looked at; the empty ones above and below become transparent at once.
 const pixels=new Uint32Array(data.buffer),blank=(255<<24|B<<16|G<<8|R)>>>0,inked=y=>{for(let j=y*sw,end=j+sw;j<end;j++)if(pixels[j]!==blank)return true;return false};
 let top=0,bottom=sh;while(top<bottom&&!inked(top))top++;while(bottom>top&&!inked(bottom-1))bottom--;
 pixels.fill(0,0,top*sw);pixels.fill(0,bottom*sw);
 const rows={data:data.subarray(top*sw*4),width:sw,height:bottom-top},paper=[R,G,B],ways=letterCuts(),cuts=ways.map(way=>{let past=0;return way.map(({at,left,right})=>{
  const c=Math.max(past,cut(at)),lo=Math.max(past,Math.min(c,Math.floor((left-ox)*rx-1))),hi=Math.min(sw,Math.max(c,Math.ceil((right-ox)*rx+1)));past=hi;
  return lo<hi||ways.length>1?inkSeam(rows,paper,c,lo,hi):null;
 })});
 // The right way is the one which cuts less ink. Where it still cuts about as much as
 // a straight cut, there is no gap to go through (a pattern, a picture): cut straight.
 const total=c=>c.reduce((n,s)=>n+(s?.cost??0),0),seams=cuts.reduce((a,b)=>total(b)<total(a)?b:a).map((s,i)=>{
  const x=parts[i].right;if(!s?.path.some(v=>v!==x))return null;
  return s.cost<inkSeam(rows,paper,x,x,x).cost*(s.cost<fs*ry*.12?.8:.5)?s.path:null;
 });
 if(seams.some(Boolean))({image,data}=separateParts(image,parts,seams,rx,top,bottom));
 // Scan contiguous rows within each source column, preserving antialiasing.
 for(const part of parts)for(let y=top;y<bottom;y++)for(let x=part.left,j=(y*image.width+x)*4;x<part.right;x++,j+=4){
  if(data[j]===R&&data[j+1]===G&&data[j+2]===B){data[j+3]=0;continue}
  if(data[j+3]===0)continue;part.minX=Math.min(part.minX,x);part.maxX=Math.max(part.maxX,x);part.minY=Math.min(part.minY,y);part.maxY=Math.max(part.maxY,y);
 }
 return {image,parts,rx,ry,oy};
}
// A letter and the part of its neighbour above or below it share columns. Each part
// gets columns of its own.
function separateParts(image,parts,seams,rx,top,bottom){
 const {width,height}=image,edges=[new Int32Array(bottom-top)];
 parts.forEach(({right},i)=>{const before=edges[i],seam=seams[i];edges.push(before.map((x,y)=>Math.max(x,seam?seam[y]:right)))});
 const spans=parts.map((_,i)=>[edges[i].reduce((m,x)=>Math.min(m,x)),edges[i+1].reduce((m,x)=>Math.max(m,x))]);
 const out=new ImageData(spans.reduce((n,[l,r])=>n+r-l,0),height),from=new Uint32Array(image.data.buffer),to=new Uint32Array(out.data.buffer);let place=0;
 parts.forEach((part,i)=>{
  const [l,r]=spans[i],shift=place-l,start=edges[i],end=edges[i+1];
  for(let y=top;y<bottom;y++){const s=start[y-top];to.set(from.subarray(y*width+s,y*width+end[y-top]),y*out.width+s+shift)}
  part.left=place;part.right=place+=r-l;part.ox-=shift/rx;
 });
 return {image:out,data:out.data};
}
function refineArrangement(extracted,enlargement){
 // WebGL owns its own bounded render surface including the history buffers.
 // Replaying it for a cropped area would change the shader frame.
 if(mode>=1000&&mode<1096)return null;
 const active=extracted.parts.filter(p=>p.maxX>=p.minX);if(!active.length)return null;
 const {rx,ry,oy}=extracted,pad=4;
 const x=Math.max(0,Math.floor(Math.min(...active.map(p=>p.ox+p.minX/rx))-pad)),y=Math.max(0,Math.floor(oy+Math.min(...active.map(p=>p.minY))/ry-pad));
 const r=Math.min(W,Math.ceil(Math.max(...active.map(p=>p.ox+(p.maxX+1)/rx))+pad)),b=Math.min(H,Math.ceil(oy+(Math.max(...active.map(p=>p.maxY))+1)/ry+pad));
 const w=Math.max(1,r-x),h=Math.max(1,b-y),ratio=resolutionBudget(w,h,DPR*enlargement*1.15);
 if(ratio<=Math.min(rx,ry)*1.25)return null;
 const width=Math.max(1,Math.floor(w*ratio)),height=Math.max(1,Math.floor(h*ratio));
 if(refinedSource.width!==width||refinedSource.height!==height){refinedSource.width=width;refinedSource.height=height}
 refinedCtx.setTransform(width/w,0,0,height/h,-x*width/w,-y*height/h);
 paintRenderFrame({canvas:refinedSource,ctx:refinedCtx,ratio:Math.min(width/w,height/h)});
 return extractArrangement(refinedSource,{x,y,w,h});
}
function applyTypographyLayout(source=canvas,target=null){
 arrangementResolution=null;
 if(typographyMode==='original'&&layoutMode==='original'||!glyphs.length)return;
 if(mode===1284){drawNeutralArrangement();return}
 const placed=currentPlacements(),enlargement=target?.enlargement??Math.max(1,...placed.map(({p})=>Math.max(p.sx,p.sy)));
 let extracted=extractArrangement(source,{x:0,y:0,w:W,h:H}),baseRatio=Math.min(extracted.rx,extracted.ry);
 const refined=refineArrangement(extracted,enlargement);if(refined)extracted=refined;
 const {image,parts,rx,ry,oy}=extracted,sheet=image.width===arrangementCanvas.width?arrangementCanvas:partsCanvas;
 arrangementResolution={baseRatio,ratio:Math.min(rx,ry),refined:!!refined,width:arrangementCanvas.width,height:image.height,enlargement};
 if(sheet===partsCanvas&&(sheet.width!==image.width||sheet.height!==image.height)){sheet.width=image.width;sheet.height=image.height}
 (sheet===partsCanvas?partsCtx:arrangementCtx).putImageData(image,0,0);
 const active=placed.map(({i,p})=>({...parts[i],p})).filter(p=>p.maxX>=p.minX);
 if(!active.length){if(source!==canvas){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.drawImage(source,0,0,W,H);ctx.restore()}return}
 let l=Infinity,r=-Infinity,top=Infinity,bottom=-Infinity;
 for(const part of active){const {g,p,ox,minX,minY,maxX,maxY}=part,c=Math.cos(p.angle),s=Math.sin(p.angle);for(const X of [minX,maxX+1])for(const Y of [minY,maxY+1]){const x=(ox+X/rx-g.x)*p.sx,y=(oy+Y/ry-H/2)*p.sy,ax=p.x+x*c-y*s,ay=p.y+x*s+y*c;l=Math.min(l,ax);r=Math.max(r,ax);top=Math.min(top,ay);bottom=Math.max(bottom,ay)}}
 const {f,dx,dy}=placementFit(l,r,top,bottom);
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.translate(dx,dy);ctx.scale(f,f);
 for(const part of active){const {g,p,ox,minX,minY,maxX,maxY}=part,w=maxX-minX+1,h=maxY-minY+1;ctx.save();ctx.globalAlpha=p.alpha??1;ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.scale(p.sx,p.sy);ctx.imageSmoothingQuality='high';
 const draw=(dx=0,dy=0)=>ctx.drawImage(sheet,minX,minY,w,h,ox+minX/rx-g.x+dx,oy+minY/ry-H/2+dy,w/rx,h/ry);
 if(p.weight){const d=fs*p.weight*.35;for(const [x,y] of [[-d,0],[d,0],[0,-d],[0,d]])draw(x,y)}draw();ctx.restore()}
 ctx.restore();
}
