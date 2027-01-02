// The same local face is available to Canvas, the thumbnail frame and exports.
// Resolve even on unsupported systems so the fallback font can take over.
const artFontReady=(()=>{
 if(typeof FontFace==='undefined'||!document.fonts)return Promise.resolve();
 const bundled=[
  ['UnifrakturMaguntia','./assets/fonts/UnifrakturMaguntia.ttf'],
  ['Dela Gothic One','./assets/fonts/DelaGothicOne-Regular.woff2'],
  ['Alfa Slab One','./assets/fonts/AlfaSlabOne-Regular.ttf']
 ];
 // Single display cuts already have heavy stems. Don't synthesize another
 // bold face when a direction requests a 700 or 900 weight.
 return windowsFontReady.then(()=>Promise.all(bundled.map(async ([name,file])=>{
  try{
   const face=new FontFace(name,'url("'+file+'")',name==='UnifrakturMaguntia'?{}:{weight:'400 900'});
   document.fonts.add(face);
   return await face.load();
  }catch{return null}
 })));
})();
// New display faces are registered once and loaded only when selected or previewed.
const displayFontFaces=new Map(),displayFontLoads=new Map();
if(typeof FontFace!=='undefined'&&document.fonts){
 for(const [value,,file] of japaneseDisplayFonts){
  try{
   const name=value.split(',')[0].replace(/^"|"$/g,'');
   const face=new FontFace(name,'url("./assets/fonts/'+file+'")',{weight:'400 900'});
   document.fonts.add(face);displayFontFaces.set(value,face);
  }catch{}
 }
}
function displayFontPending(value){
 const face=displayFontFaces.get(value);return !!face&&face.status!=='loaded'&&face.status!=='error';
}
function loadDisplayFont(value){
 const face=displayFontFaces.get(value);
 if(!face)return Promise.resolve(null);
 if(!displayFontLoads.has(value))displayFontLoads.set(value,face.load().catch(()=>null));
 return displayFontLoads.get(value);
}
// Measure actual ink at a stable reference size. Every poster uses the export
// context's existing pixel ratio, including when it draws through a mask.
const artBreaks=new Map();
function artWrap(text,count){
 const source=text.trim(),key=(wholeWords?'1':'0')+count+'|'+source;
 if(artBreaks.has(key))return artBreaks.get(key).slice();
 const latin=/^[\p{Script=Latin}\d\s'’.,!?&:‑–—-]+$/u.test(source);
 const limit=latin?source.split(/\s+/).length:swissBreakData(source).chars.length;
 let rows=[];
 for(let n=Math.min(count,limit);n>1;n--){
  const lines=swissLines(source,n,s=>/^[\x00-\x7f]+$/.test(s)?.56:1);
  if(!lines.length||lines.some((s,i)=>i>0&&(/^[のをはへがにともでや。、]$/u.test(s)||/^[。、，.!?]/.test(s))))continue;
  if(latin&&lines.join(' ').replace(/\s+/g,' ')!==source.replace(/\s+/g,' '))continue;
  if(wholeWords&&!wordsWhole(source,lines))continue;
  rows=lines;break;
 }
 if(!rows.length)rows=[source];
 if(artBreaks.size>96)artBreaks.clear();
 artBreaks.set(key,rows);return rows.slice();
}
function artFit(d,text,x,y,w,h,o={}){
 const c=o.ctx||d.ctx,tracking=o.tracking||0;
 c.save();
 c.textBaseline='alphabetic';c.textAlign='left';c.font=(o.weight||d.weight)+' 256px '+(o.font||d.font);
 if('letterSpacing' in c)c.letterSpacing=tracking*256+'px';
 const m=c.measureText(text),left=m.actualBoundingBoxLeft||0,top=m.actualBoundingBoxAscent||0;
 const width=Math.max(1,left+(m.actualBoundingBoxRight||m.width)),height=Math.max(1,top+(m.actualBoundingBoxDescent||0));
 const f=Math.max(0,Math.min(w/width,h/height,(o.maxEm??Infinity)/256));
 const box={x:x+(w-width*f)*(o.align==='left'?0:o.align==='right'?1:.5),y:y+(h-height*f)*(o.valign==='top'?0:o.valign==='bottom'?1:.5),w:width*f,h:height*f,em:f*256};
 box.baseline=box.y+top*f;
 if(!o.measure&&f>0){
  c.translate(box.x,box.baseline);c.scale(f,f);c.fillStyle=o.color||d.ink;c.fillText(text,left,0);
 }
 c.restore();return box;
}
// Set while the accents no longer follow from ink and ground. See art-looks.js.
let artSpots='';
// The character a composition enlarges, or 0 for its own choice. See art-compositions.js.
let artLead=0;
// The length of the song in seconds while t is where it stands, or 0.
let artClock=0;
// The words of the last lines which were sung, while the lyrics follow a song.
let artLyrics=[];
const artSung=l=>l?[...new Set([...(Array.isArray(l.previous)?l.previous.slice(-5):[]),l.line||''].flatMap(s=>TheaterLyrics.words(s)).filter(s=>Array.from(s).length>1||/\p{Script=Han}/u.test(s)))].slice(-40):[];
function artPainterData(direction,index,a,b){
 const h=typeof typographyMode==='undefined'?H:fullH;
 const d={ctx,w:W,h,u:Math.min(W,h),title:word().trim(),sub:typeof typographyMode==='undefined'?'':subtitleText(),
  ink:ink(),bg:bg(),font:$('font').value,weight:$('weight').value,size:Number($('size').value)/100,
  a,b,t,seed,index,format:typeof currentFormat==='undefined'?'screen':currentFormat.id,
  split:text=>artWrap(text,2),wrap:artWrap,chars:text=>swissBreakData(text).chars.slice()};
 if(direction==='phototone'&&typeof labPhoto!=='undefined')d.photo=labPhoto;
 [d.accent,d.accent2]=(artSpots||artLookSpots(direction,d.ink,d.bg)).split(',');
 d.fit=(...args)=>artFit(d,...args);
 d.lead=artLeadGlyph(d.title,artLead);
 return d;
}

function artStudyNative(){
 return typeof typographyMode==='undefined'||(typographyMode==='original'&&(layoutMode==='original'||layoutMode==='format-auto'));
}
function drawArtStudy({direction,index,covers},a,b){
 const d=artPainterData(direction,index,a,b);
 if(!artStudyNative()){d.h=H;d.u=Math.min(W,H);d.sub=''}
 const painters={bauhaus:paintBauhaus,'op-art':paintOp,'japanese-minimalism':paintJapanese,'riso-print':paintRiso,brutalism:paintBrutalism,cinematic:paintCinematic,organic:paintOrganic,glitch:paintGlitch,
  'wayfinding':paintWayfinding,
  'concrete-poetry':paintPoetry,
  'art-deco':paintDeco,
  'edo-lettering':paintEdo,
  'blackletter':paintBlackletter,
  'dada':paintDada,
  'de-stijl':paintDeStijl,
  'new-wave':paintNewWave,
  'letterpress':paintLetterpress,
  'constructivism':paintConstructivism,
  'futurism':paintFuturism,
  'psychedelic':paintPsychedelic,
  chirashi:paintChirashi,
  jazz:paintJazz,
  map:paintMap,
  cartouche:paintCartouche,
  zuan:paintZuan,
  nouveau:paintNouveau,
  secession:paintSecession,
  polish:paintPolish,
  typewriter:paintTypewriter,
  isotype:paintIsotype,
  plate:paintPlate,
  fluxus:paintFluxus,
  erasure:paintErasure,
  perspective:paintPerspective,
  micro:paintMicro,
  seal:paintSeal,
  banzuke:paintBanzuke,
  spine:paintSpine,
  woven:paintWoven,
  calendar:paintCalendar,
  light:paintLight,
  mail:paintMail,
  neon:paintNeon,
  rebus:paintRebus,
  tempo:paintTempo,
  suspended:paintSuspended,
  verso:paintVerso,
  captions:paintCaptions,
  gesture:paintGesture,
  signatures:paintSignatures,
  vernacular:paintVernacular,
  syntax:paintSyntax,
  toolpath:paintToolpath,
  duplex:paintDuplex,
  coalesce:paintCoalesce,
  lenticular:paintLenticular,
  aspect:paintAspect,
  phototone:paintPhototone,
  coverage:paintCoverage,
  inlay:paintInlay,
  signal:paintSignal,
  decline:paintDecline,
  exposure:paintExposure,
  footnote:paintFootnote,
  binding:paintBinding,
  emboss:paintEmboss,
  ligature:paintLigature,
  rephrase:paintRephrase
 };
 ctx.save();
 try{
  ctx.fillStyle=d.bg;ctx.fillRect(0,0,d.w,d.h);
  // The fourth composition of a direction may be drawn apart from its first three.
  if(d.title)(covers?artCovers[direction]:index===3&&artFigures[direction]||painters[direction])(d);
  else if(d.sub)d.fit(d.sub,W*.08,d.h*.15,W*.84,d.h*.7);
 }finally{ctx.restore()}
}
