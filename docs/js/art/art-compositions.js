'use strict';
// A composition is one technique together with the arrangement and the slider
// range in which it holds up. Directions refer to compositions by ID; two
// compositions may use the same technique with different ranges.
// params: ranges for the two sliders. preview: curated starting values.
// palettes: indices into the look's colours when only some of them fit.
// minGlyphs, script: titles for which the technique has something to show.
// maxParts: how many signs, or words of a Latin phrase, it can house one by one.
const artCompositions=new Map();
function addArtComposition(composition){
 if(artCompositions.has(composition.id))throw Error('Duplicate Art Direction composition '+composition.id);
 artCompositions.set(composition.id,{layout:'original',typography:'original',background:'plain',maxBg:0,...composition});
}
// Techniques which draw the whole page place their own type. Another layout or
// lettering treatment would cut the finished page apart. The metaglyph presets
// are the exception: they redraw the page as a whole.
const artPageTechs=new Set();
function artAccepts(tech,key,value){
 return !artPageTechs.has(tech)||value==='original'||String(value).startsWith('meta-')||(key==='layout'&&value==='format-auto');
}
// Consecutive page techniques which share their ranges.
// IDs are numbered from 1: bauhaus-1, bauhaus-2, bauhaus-3.
// first: how many compositions the direction has already.
function addArtPageSeries(name,tech,count,params,preview,first=0){
 for(let i=0;i<count;i++){
  artPageTechs.add(tech+i);
  addArtComposition({id:name+'-'+(first+i+1),tech:tech+i,params,...(preview?{preview}:{})});
 }
}
addArtComposition({id:"swiss-1",tech:1317,layout:"swiss-left",typography:"swiss-type-close",
 params:[[42,66],[38,65]],palettes:[1,0,2]});
addArtComposition({id:"swiss-2",tech:1318,layout:"swiss-baseline",typography:"swiss-type-balanced",
 params:[[42,66],[38,65]],palettes:[2,0,3]});
addArtComposition({id:"swiss-3",tech:1319,layout:"swiss-step",typography:"swiss-type-tight",
 params:[[42,66],[38,65]],palettes:[1,0,4]});
addArtPageSeries("bauhaus",1320,3,[[33,73],[25,68]]);
addArtComposition({id:"pop-art-1",tech:1311,layout:"pop-graphic-monumental",typography:"pop-type-optical",
 params:[[32,63],[38,72]],palettes:[0,1,5]});
addArtComposition({id:"pop-art-2",tech:1312,layout:"pop-graphic-serial",typography:"pop-type-tall",
 params:[[32,63],[38,72]],palettes:[1,3,5]});
addArtComposition({id:"pop-art-3",tech:1313,layout:"pop-graphic-field",typography:"pop-type-expanded",
 params:[[32,63],[38,72]],palettes:[0,3,7]});
addArtComposition({id:"pop-art-4",tech:1314,layout:"pop-graphic-print",typography:"pop-type-optical",background:"pop-field-paper",maxBg:18,
 params:[[32,63],[38,72]],palettes:[1,2,7]});
addArtComposition({id:"pop-art-5",tech:1315,layout:"pop-graphic-crop",typography:"pop-type-air",
 params:[[32,63],[38,72]],palettes:[2,4,6]});
addArtComposition({id:"pop-art-6",tech:1316,layout:"pop-graphic-negative",typography:"pop-type-tall",
 params:[[32,63],[38,72]],palettes:[3,4,6]});
addArtPageSeries("op-art",1323,4,[[30,69],[35,76]]);
addArtPageSeries("japanese-minimalism",1327,3,[[36,70],[29,70]]);
addArtPageSeries("riso-print",1330,3,[[48,81],[20,61]]);
addArtPageSeries("brutalism",1333,3,[[29,74],[30,66]]);
addArtPageSeries("cinematic",1336,3,[[41,79],[25,69]]);
addArtPageSeries("organic",1339,3,[[35,71],[31,66]]);
addArtPageSeries("glitch",1342,3,[[24,57],[24,64]]);
addArtPageSeries("glitch",1525,12,[[28,78],[26,80]],[58,55],3);
addArtPageSeries("glitch",1538,3,[[30,76],[30,78]],[58,55],15);
addArtPageSeries("wayfinding",1345,3,[[25,65],[32,68]]);
addArtPageSeries("concrete-poetry",1348,3,[[26,58],[35,72]]);
addArtPageSeries("art-deco",1351,3,[[26,73],[36,80]]);
addArtPageSeries("edo-lettering",1354,3,[[52,84],[32,72]]);
addArtPageSeries("blackletter",1357,3,[[32,74],[18,60]]);
addArtPageSeries("dada",1360,3,[[35,78],[28,65]]);
addArtPageSeries("de-stijl",1363,3,[[31,71],[29,64]]);
addArtPageSeries("new-wave",1366,3,[[27,70],[30,76]]);
addArtPageSeries("letterpress",1369,3,[[42,78],[22,66]]);
addArtPageSeries("constructivism",1372,3,[[34,79],[30,78]]);
addArtPageSeries("futurism",1375,3,[[34,69],[33,70]]);
addArtPageSeries("psychedelic",1378,3,[[32,77],[15,59]]);
addArtPageSeries("chirashi",1381,3,[[35,84],[21,63]]);
addArtPageSeries("jazz",1384,3,[[34,78],[16,64]]);
addArtPageSeries("map",1387,3,[[28,76],[24,77]]);
addArtPageSeries("cartouche",1390,3,[[28,70],[23,65]]);
addArtPageSeries("zuan",1393,3,[[24,72],[12,57]]);
addArtPageSeries("nouveau",1396,3,[[25,76],[15,62]]);
addArtPageSeries("secession",1399,3,[[28,72],[7,49]]);
addArtPageSeries("polish",1402,3,[[33,79],[14,76]]);
addArtPageSeries("typewriter",1405,3,[[26,86],[18,68]]);
addArtPageSeries("isotype",1408,3,[[15,68],[12,65]]);
addArtPageSeries("plate",1411,3,[[20,82],[23,69]]);
addArtPageSeries("fluxus",1414,3,[[29,85],[11,71]]);
addArtPageSeries("erasure",1417,3,[[55,100],[8,85]],[100,54]);
addArtPageSeries("perspective",1420,3,[[28,72],[24,86]],[50,72]);
addArtPageSeries("micro",1423,3,[[20,77],[24,88]],[44,72]);
addArtPageSeries("seal",1426,3,[[9,57],[17,78]],[24,44]);
addArtPageSeries("banzuke",1429,3,[[16,76],[21,78]],[38,67]);
addArtPageSeries("spine",1432,3,[[26,82],[8,81]],[62,15]);
addArtPageSeries("woven",1435,3,[[12,94],[50,96]],[35,82]);
addArtPageSeries("calendar",1438,3,[[0,97],[46,99]],[41,87]);
addArtPageSeries("light",1441,3,[[32,82],[11,77]],[58,26]);
addArtPageSeries("mail",1444,3,[[13,84],[0,89]],[53,25]);
addArtPageSeries("neon",1447,3,[[42,100],[21,81]],[100,65]);
addArtPageSeries("rebus",1450,3,[[0,100],[22,78]],[20,53]);
addArtPageSeries("tempo",1453,3,[[15,85],[18,82]],[42,53]);
addArtPageSeries("suspended",1456,3,[[15,85],[42,82]],[37,70]);
addArtPageSeries("verso",1459,3,[[15,58],[18,82]],[32,55]);
addArtPageSeries("captions",1462,3,[[15,85],[18,82]],[48,66]);
addArtPageSeries("gesture",1465,3,[[15,85],[18,82]],[74,62]);
addArtPageSeries("signatures",1468,3,[[15,85],[18,82]],[62,33]);
addArtPageSeries("vernacular",1471,3,[[15,85],[18,82]],[65,52]);
addArtPageSeries("syntax",1474,3,[[15,85],[18,82]],[49,64]);
addArtPageSeries("toolpath",1477,3,[[28,80],[30,68]],[71,54]);
addArtPageSeries("duplex",1480,3,[[55,92],[18,82]],[88,42]);
addArtPageSeries("coalesce",1483,3,[[34,76],[18,82]],[64,50]);
// Seen from the front, the first two dissolve into dots. Start from the side.
addArtPageSeries("lenticular",1486,2,[[8,24],[18,82]],[14,49]);
addArtComposition({id:"lenticular-3",tech:1488,params:[[10,85],[18,82]],preview:[14,49]});artPageTechs.add(1488);
addArtPageSeries("aspect",1489,3,[[15,85],[18,82]],[32,55]);
addArtPageSeries("phototone",1492,3,[[15,85],[18,66]],[46,55]);
addArtPageSeries("coverage",1495,3,[[15,85],[18,82]],[67,47]);
addArtPageSeries("inlay",1498,3,[[15,85],[18,82]],[45,53]);
addArtPageSeries("signal",1501,3,[[15,85],[36,82]],[48,64]);
addArtPageSeries("decline",1504,3,[[10,50],[18,82]],[20,47]);
addArtPageSeries("exposure",1507,3,[[38,85],[18,82]],[76,64]);
addArtPageSeries("footnote",1510,3,[[15,85],[18,82]],[22,65]);
addArtPageSeries("binding",1513,3,[[15,85],[18,82]],[65,45]);
addArtPageSeries("emboss",1516,3,[[15,85],[36,82]],[65,65]);
addArtPageSeries("ligature",1519,3,[[15,85],[18,82]],[56,52]);
addArtPageSeries("rephrase",1522,3,[[15,85],[18,82]],[85,55]);
// One more each, drawn as a single thing: see art-figures.js.
function addArtFigure(name,tech,params,preview,more={}){
 artPageTechs.add(tech);addArtComposition({id:name+"-4",tech,params,preview,...more});
}
addArtFigure("swiss",1545,[[20,80],[20,80]],[50,45],{palettes:[3,0,1,2,4]});
addArtFigure("riso-print",1546,[[48,81],[20,75]],[62,45]);
addArtFigure("art-deco",1547,[[35,90],[30,85]],[62,60],{maxParts:9});
addArtFigure("de-stijl",1548,[[30,75],[20,70]],[52,42],{maxParts:10});
addArtFigure("psychedelic",1549,[[25,75],[25,80]],[50,50]);
addArtFigure("cartouche",1550,[[45,90],[20,65]],[72,42]);
addArtFigure("polish",1551,[[30,80],[20,80]],[55,50]);
addArtFigure("neon",1552,[[70,100],[30,81]],[100,65]);
addArtFigure("wayfinding",1553,[[15,60],[25,80]],[32,50]);
addArtFigure("secession",1554,[[15,75],[25,75]],[45,45]);
addArtFigure("edo-lettering",1555,[[40,85],[35,85]],[62,62],{maxParts:14});
// The whole page drawn as a cover: see art-covers.js. None leaves room for a picture.
// The last one has the jacket in its own ground.
const artCoverTechs=new Set([1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567]),artCoverPictures=new Set([1563]),artCoverNights=new Set([1559,1562,1563]);
// The last four are type alone, and each has a share of its own in theater-music-shares.js.
const artTypePages=new Map([[1564,'names'],[1565,'trimmed'],[1566,'pillar'],[1567,'still']]);
for(const [id,tech,params,preview,more] of [
 ["riso-print-5",1556,[[25,85],[10,80]],[55,40]],
 ["woven-4",1557,[[15,80],[20,85]],[42,55],{maxParts:10}],
 ["spine-4",1558,[[15,80],[10,75]],[45,35]],
 ["concrete-poetry-5",1559,[[25,85],[10,85]],[55,40],{minGlyphs:2}],
 ["map-4",1560,[[15,80],[20,85]],[45,55],{minGlyphs:2}],
 ["new-wave-5",1561,[[20,85],[15,85]],[55,50]],
 ["signal-5",1562,[[20,85],[25,85]],[55,55],{maxParts:8}],
 ["letterpress-4",1563,[[10,70],[15,85]],[38,50],{minGlyphs:2}],
 ["swiss-5",1564,[[55,100],[65,100]],[90,100],{palettes:[1,0,2,3,4]}],
 ["brutalism-5",1565,[[10,75],[15,85]],[45,50]],
 ["zuan-5",1566,[[30,90],[0,60]],[65,15]],
 ["japanese-minimalism-5",1567,[[10,80],[10,90]],[35,50]]
]){artPageTechs.add(tech);addArtComposition({id,tech,params,preview,...more})}
// Strips need broad strokes, so a long title is not for them; a mark needs something to part.
// sub: the artist. The same name twice says nothing, and a page for two needs both.
const artCoverSuits=(text,tech,sub)=>{
 const n=Array.from(String(text).replace(/\s/g,'')).length,wide=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(text);
 return tech===1557?n<=(wide?5:10):tech===1558?n<=(wide?12:20):[1559,1560].includes(tech)?n>=2:
  tech===1561?n<=(wide?16:24):tech===1562?n<=(wide?5:10):tech===1563?n>=2&&n<=(wide?14:30):
  tech===1564?n<=(wide?16:30)&&(sub===undefined||artOneLine(sub)&&sub.trim().toLowerCase()!==String(text).trim().toLowerCase()):
  tech===1565?!!artTrimmed(text):tech===1566?n<=(wide?16:24)&&!(wide&&/[A-Za-z0-9]{3}/.test(text)):tech===1567?n<=(wide?24:44):n>0;
};
const artOneLine=s=>{const n=Array.from(s.trim()).length;return n>0&&n<=(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(s)?14:26)};
// What of a title can stand larger than the page and still be read: a short one whole,
// or else its first word in kanji or of three to six letters.
function artTrimmed(text){
 const s=String(text).trim(),signs=Array.from(s);
 if(!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(s)){
  if(!/\s/.test(s)&&signs.length>0&&signs.length<7)return s;
  return s.split(/\s+/).find(v=>/^[\p{L}\p{N}]{3,6}$/u.test(v)&&!/^(the|and|for|with|from|feat)$/i.test(v))||'';
 }
 if(signs.length<5&&!/\s/.test(s))return s;
 return s.match(/(?<!\p{Script=Han})\p{Script=Han}{1,4}(?!\p{Script=Han})/gu)?.sort((a,b)=>(b.length>1)-(a.length>1))[0]||
  s.match(/(?<![\p{Script=Katakana}ー])[\p{Script=Katakana}ー]{2,4}(?![\p{Script=Katakana}ー])/u)?.[0]||s.split(/\s+/).find(v=>/^\p{Script=Hangul}{2,4}$/u.test(v))||'';
}
// General techniques, each within the range that keeps the rule of its
// direction. They draw the title in ink and ground, without accents, and accept
// another layout or lettering. They come after the page compositions of a direction.
addArtComposition({id:"seal-4",tech:95,params:[[30,65],[15,85]],preview:[48,72]});
addArtComposition({id:"japanese-minimalism-4",tech:1186,params:[[15,85],[55,90]],preview:[62,75]});
addArtComposition({id:"new-wave-4",tech:1220,params:[[10,85],[70,90]],preview:[20,85]});
addArtComposition({id:"constructivism-4",tech:155,params:[[45,70],[10,25]],preview:[55,14]});
addArtComposition({id:"futurism-4",tech:85,params:[[30,60],[10,35]],preview:[42,18]});
addArtComposition({id:"zuan-4",tech:1144,params:[[20,80],[35,75]],preview:[50,60],minGlyphs:3});
addArtComposition({id:"brutalism-4",tech:1208,params:[[25,55],[55,80]],preview:[40,72]});
addArtComposition({id:"jazz-4",tech:82,params:[[60,85],[40,80]],preview:[78,62]});
addArtComposition({id:"concrete-poetry-4",tech:230,params:[[5,20],[30,88]],preview:[12,70],script:"ja"});
addArtComposition({id:"binding-4",tech:493,params:[[45,85],[55,88]],preview:[62,75]});
addArtComposition({id:"light-4",tech:1155,params:[[45,85],[60,88]],preview:[62,78]});
addArtComposition({id:"perspective-4",tech:1166,params:[[15,55],[40,62]],preview:[35,52]});
addArtComposition({id:"syntax-4",tech:254,params:[[28,42],[70,90]],preview:[35,85],minGlyphs:2});
addArtComposition({id:"toolpath-4",tech:1193,params:[[35,72],[55,88]],preview:[52,75],minGlyphs:2});
addArtComposition({id:"footnote-4",tech:1188,params:[[12,85],[60,88]],preview:[45,80],minGlyphs:2});
addArtComposition({id:"nouveau-4",tech:192,params:[[40,80],[10,40]],preview:[62,20]});
addArtComposition({id:"bauhaus-4",tech:45,params:[[45,72],[55,68]],preview:[60,62],minGlyphs:2});
addArtComposition({id:"signal-4",tech:199,params:[[72,92],[35,85]],preview:[85,78],minGlyphs:2});

// Compositions which enlarge a single character of the title. Any letter can
// take that place; the reading order never depends on it. A state keeps the
// position among the visible characters, counted from 1. Without one the
// composition uses its own first character, as it always did.
const artLeadTechs=new Set(['pop-art-5','brutalism-2','jazz-1','jazz-2','polish-2','polish-3','typewriter-1','plate-1','plate-2','plate-3'].map(id=>artCompositions.get(id).tech));
function validArtLead(tech,value){
 const n=Number(value);
 return artLeadTechs.has(Number(tech))&&Number.isInteger(n)&&n>0&&n<=32?n:0;
}
function artGlyphs(text){
 return typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(text)].map(p=>p.segment):Array.from(text);
}
const artLeadGlyph=(text,n)=>n?artGlyphs(text).filter(g=>g.trim())[n-1]||'':'';
// Every letter and number can be chosen by hand. A variation only draws those
// which stand well alone: no small kana, and the initials of Latin words.
function artLeadOptions(text){
 const rows=[];let n=0,prev='';
 for(const glyph of artGlyphs(text)){
  if(glyph.trim()){
   n++;
   if(/^[\p{L}\p{N}]/u.test(glyph))rows.push({n,glyph,strong:!/^[ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮー々]/u.test(glyph)&&!(/^\p{Script=Latin}/u.test(glyph)&&/^[\p{Script=Latin}'’]/u.test(prev))});
  }
  prev=glyph;
 }
 return rows;
}
