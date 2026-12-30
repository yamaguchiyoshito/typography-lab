// Measured ink profiles at a fixed sampling resolution: cached by font/weight,
// not per animation frame. All positions are expressed in original em units.
const profileCanvas=document.createElement('canvas'),profileCtx=profileCanvas.getContext('2d',{willReadFrequently:true});
profileCanvas.width=profileCanvas.height=112;
let profileKey='',profileCache=new Map();
function glyphProfile(g){
 const key=font(64);
 if(key!==profileKey){profileKey=key;profileCache.clear()}
 if(profileCache.has(g.ch))return profileCache.get(g.ch);
 profileCtx.clearRect(0,0,112,112);profileCtx.font=key;profileCtx.fillStyle='#000';profileCtx.textAlign='center';profileCtx.textBaseline='middle';profileCtx.fillText(g.ch,56,56);
 const a=profileCtx.getImageData(0,0,112,112).data,rows=[];let area=0;
 for(let y=0;y<112;y++){let l=112,r=-1;for(let x=0;x<112;x++){const alpha=a[(y*112+x)*4+3];area+=alpha/255;if(alpha>96){l=Math.min(l,x);r=Math.max(r,x)}}rows.push(r<0?null:[(l-56)/64,(r-55)/64])}
 const m=inkMetrics(g),density=area/Math.max(1,(m.right-m.left)*(m.bottom-m.top)*4096/(fs*fs)),out={rows,area:area/4096,density};profileCache.set(g.ch,out);return out;
}
const typeJapanese=ch=>typeHan(ch)||typeKana(ch);
const median=arr=>{const a=arr.slice().sort((a,b)=>a-b);return a.length?a[Math.floor(a.length/2)]:0};
function applyAdvancedTypography(placed,id){
 const text=glyphs.map(g=>g.ch).join('');
 if(!typographyApplicable(id,text,layoutMode))return placed;
 const profileNeeded=['contour-kerning','ink-balance','area-balance'].includes(id);
 for(const {items,vertical,align} of typographyRuns(placed)){
  if(!items.length)continue;
  const ax=vertical?'y':'x',sc=vertical?'sy':'sx',base=items.map(({p})=>({...p})),metrics=items.map(({g})=>inkMetrics(g)),em=fs*base.reduce((a,p)=>a+p[sc],0)/items.length;
  const profiles=profileNeeded?items.map(({g})=>glyphProfile(g)):[],areaMid=median(profiles.map(p=>p.area).filter(a=>a>.015)),denseMid=median(profiles.map(p=>p.density).filter(a=>a>.015));
  const japaneseBottom=median(items.map(({g},i)=>typeJapanese(g.ch)?metrics[i].bottom:NaN).filter(Number.isFinite));
  let bracketDepth=0;
  const offsets=[0],special=new Set();
  for(let k=0;k<items.length;k++){
   const {g,p}=items[k],m=metrics[k],ch=g.ch;
   if(id==='ink-balance'&&profiles[k].area>.015){const diff=clamp((denseMid-profiles[k].density)*1.4,-.3,.3),w=Number($('weight').value);p.fontWeight=Math.round(clamp(w+diff*650,300,900)/100)*100;if(diff>.045)p.weight=diff*.035}
   if(id==='area-balance'&&profiles[k].area>.015&&!typePunct(ch)){const s=clamp(Math.sqrt(areaMid/profiles[k].area),.83,1.16);p.sx*=s;p.sy*=s}
   if(id==='ink-top'&&!vertical&&!typePunct(ch))p.y+=clamp(-fs*.46-m.top,-fs*.20,fs*.20)*p.sy;
   if(id==='mixed-baseline'&&!vertical&&typeLatin(ch))p.y+=clamp(japaneseBottom-m.bottom,-fs*.18,fs*.18)*p.sy;
   if(id==='bracket-hierarchy'){
    if(/[（(「『【]/.test(ch))bracketDepth++;
    if(bracketDepth){p.sx*=.83;p.sy*=.83;p.alpha=(p.alpha??1)*.83}
    if(/[）)」』】]/.test(ch))bracketDepth=Math.max(0,bracketDepth-1);
   }
   if(id==='vertical-punctuation'&&vertical){
    if(/[、。]/.test(ch)){p.x+=fs*p.sx*.29;p.y-=fs*p.sy*.26}
    if(/[「」『』（）ー]/.test(ch))p.angle+=Math.PI/2;
   }
   if(id==='hanging-punctuation'&&k===items.length-1&&/[、。！？,.!?]/.test(ch))p[ax]+=em*.30;
  }
  // Local advances; use the measured shapes, not a global scaling of the layout.
  for(let k=1;k<items.length;k++){
   const a=items[k-1],b=items[k],ba=base[k-1],bb=base[k];let d=0;
   const unit=i=>vertical?fs:items[i].g.w;
   if(['area-balance','bracket-hierarchy'].includes(id))d=(unit(k-1)*(a.p[sc]-ba[sc])+unit(k)*(b.p[sc]-bb[sc]))/2;
   if(id==='contour-kerning'&&!vertical&&!/\s/.test(a.g.ch+b.g.ch)){
    let edge=-Infinity;for(let y=0;y<112;y++){const x=profiles[k-1].rows[y],z=profiles[k].rows[y];if(x&&z)edge=Math.max(edge,(x[1]*ba.sx-z[0]*bb.sx)*fs)}
    if(Number.isFinite(edge))d=clamp(edge+em*.055-(bb.x-ba.x),-em*.25,em*.13);
   }
   if(id==='script-boundary'&&!vertical&&((typeJapanese(a.g.ch)&&typeLatin(b.g.ch))||(typeLatin(a.g.ch)&&typeJapanese(b.g.ch))))d=em*.17;
   if(id==='proportional-kana'&&!vertical){const excess=i=>typeKana(items[i].g.ch)?Math.max(0,items[i].g.w-(metrics[i].right-metrics[i].left)-fs*.08)*base[i].sx:0;d=-(excess(k-1)+excess(k))/2}
   offsets.push(offsets[k-1]+d);
  }
  if(id==='tate-chu-yoko'&&vertical){
   for(let k=0;k<items.length;){let j=k;while(j<items.length&&typeLatin(items[j].g.ch))j++;
    if(j-k>=2&&j-k<=3){
     const count=j-k,center=base[k].y+offsets[k],extent=base[j-1].y-base[k].y;
     for(let r=k;r<j;r++){const p=items[r].p;p.sx*=1.6/count;p.sy*=.72;p.x+=em*.85/count*(r-k-(count-1)/2);p.y=center;special.add(r)}
     for(let r=j;r<items.length;r++)offsets[r]-=extent;
    }k=j>k?j:k+1;
   }
  }
  const shift=align==='left'?0:align==='right'?offsets.at(-1):offsets.at(-1)/2;
  for(let k=0;k<items.length;k++){items[k].p[ax]+=(special.has(k)?0:offsets[k])-shift}
  if(id==='latin-shaping'&&!vertical){
   for(let k=0;k<items.length;){let j=k;while(j<items.length&&/[A-Za-z]/.test(items[j].g.ch))j++;
    if(j-k>=2){
     const group=items.slice(k,j),str=group.map(x=>x.g.ch).join(''),p=group[0].p,last=group.at(-1).p;
     ctx.save();ctx.font=font(fs);const total=ctx.measureText(str).width;ctx.restore();
     const advance=group.reduce((s,x)=>s+x.g.w,0),delta=(total-advance)*p.sx;
     if(mode===1284){const center=(p.x-group[0].g.w*p.sx/2+last.x+group.at(-1).g.w*last.sx/2)/2;p.x=center;p.renderText=str;p.shapedWidth=total;group.slice(1).forEach(x=>x.p.skipNeutral=true)}
     else for(let r=k;r<j;r++)items[r].p.x+=delta*(r-k-(j-k-1)/2)/Math.max(1,j-k-1);
    }k=j>k?j:k+1;
   }
  }
 }
 return placed;
}
