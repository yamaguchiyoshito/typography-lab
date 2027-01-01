'use strict';
// A single menu for Lab and both editors. The CSS stack itself is the URL value.
// Bundled OFL display faces: stable CSS stack, visible label, local file, Kanji coverage.
const japaneseDecorativeFonts=[
 ['"SoukouMincho", "Hiragino Mincho ProN", "Yu Mincho", serif','装甲明朝（ステンシル）','SoukouMincho-Regular.woff2',true],
 ['"ZeroGothic", "Hiragino Sans", "Yu Gothic", sans-serif','零ゴシック（亀裂）','ZeroGothic-Regular.woff2',true],
 ['"Rampart One", "Hiragino Sans", "Yu Gothic", sans-serif','Rampart One（立体）','RampartOne-Regular.woff2',true],
 ['"Train One", "Hiragino Sans", "Yu Gothic", sans-serif','Train One（二重線）','TrainOne-Regular.woff2',true],
 ['"Stick", "Hiragino Sans", "Yu Gothic", sans-serif','Stick（棒状）','Stick-Regular.woff2',true],
 ['"Reggae One", "Hiragino Sans", "Yu Gothic", sans-serif','Reggae One（力強い造形）','ReggaeOne-Regular.woff2',true],
 ['"RocknRoll One", "Hiragino Sans", "Yu Gothic", sans-serif','RocknRoll One（躍動）','RocknRollOne-Regular.woff2',true],
 ['"DotGothic16", "Hiragino Sans", "Yu Gothic", sans-serif','DotGothic16（ピクセル）','DotGothic16-Regular.woff2',true],
 ['"Palette Mosaic", "Hiragino Sans", "Yu Gothic", sans-serif','Palette Mosaic（かな限定・漢字は代替）','PaletteMosaic-Regular.woff2',false]
];
// Independent Mincho category: the original Japanese display faces retain their order and values.
const japaneseMinchoFonts=[
 ['"Sawarabi Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif','さわらび明朝','SawarabiMincho-Regular.woff2',true],
 ['"GenYoMin2 JP R", "Hiragino Mincho ProN", "Yu Mincho", serif','源様明朝','GenYoMin2JP-Regular.woff2',true],
 ['"Zen Old Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif','ZENオールド明朝','ZenOldMincho-Regular.woff2',true],
 ['"Shippori Mincho B1", "Hiragino Mincho ProN", "Yu Mincho", serif','しっぽり明朝 B1','ShipporiMinchoB1-Regular.woff2',true],
 ['"Oradano-mincho-GSRR", "Hiragino Mincho ProN", "Yu Mincho", serif','Oradano明朝（GSRR）','OradanoGSRR-Regular.woff2',true],
 ['"GenRyuMin2 JP R", "Hiragino Mincho ProN", "Yu Mincho", serif','源流明朝','GenRyuMin2JP-Regular.woff2',true],
 ['"Hina Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif','ひな明朝','HinaMincho-Regular.woff2',true]
];
const japaneseDisplayFonts=[...japaneseDecorativeFonts,...japaneseMinchoFonts];
// A bundled face is no general choice. By itself it comes up only in the works it was
// seen to suit, for a title of such a length, and only so often. The plain Mincho are
// thin and go with much that is quiet; the stronger the character, the shorter the list.
// Those which are not here are for a choice by hand: four too loud to share a page with
// an effect, and three which are hardly told from the two plain ones, one of 10 MB.
// A title which one of the first stretches over a single line, or into a small frame, is
// too thin there beyond six signs.
const quietLines=[13,192,232,438,1126,1133,1136,1137,1154,1180,1206,1208,1235,1396,1397,1398];
const quietWorks=[...quietLines,1186,1317,1318,1319,1327,1328,1329,1381,1382,1383,1462,1464,1510];
const displayFontPairs=new Map([
 ['Shippori Mincho B1',{techs:quietWorks,length:[2,14],share:.3}],
 ['Zen Old Mincho',{techs:quietWorks,length:[2,14],share:.3}],
 ['Hina Mincho',{techs:[1186,1327,1328,1329,1351,1352,1353,1381,1382,1383,1396,1397,1398],length:[2,12],share:.5}],
 ['SoukouMincho',{techs:[1317,1318,1319,1327,1328,1329,1351,1352,1353],length:[2,12],share:.5}],
 ['Oradano-mincho-GSRR',{techs:[1369,1370,1371,1426,1427],length:[2,9],share:.4,noDash:true}],
 ['Reggae One',{techs:[1333,1334,1372,1375],length:[4,9],share:.3}],
 ['Train One',{techs:[1345,1346,1347,1351,1352,1353],length:[2,5],share:.3,plainArtist:true,outline:true}],
 ['DotGothic16',{techs:[1343,1474,1476,1526,1531,1533],length:[2,9],share:.2}],
 ['Palette Mosaic',{techs:[1322,1330],length:[4,10],share:.4,kana:true,plainArtist:true}]
].map(([name,pair])=>[japaneseDisplayFonts.find(([css])=>css.startsWith('"'+name+'"'))[0],pair]));
// `over` says that the type may lie on a picture, where a mere outline is lost.
function displayFontSuits(css,tech,text,artist='',over=false){
 const pair=displayFontPairs.get(css),title=(text||'').replace(/\s/g,''),length=Array.from(title).length;
 if(!pair||!pair.techs.includes(tech)||length<pair.length[0]||length>(quietLines.includes(tech)?6:pair.length[1]))return false;
 // One in kanji alone is read by the language of the page: a Chinese one may lack signs here.
 const kana=/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(title),kanji=/\p{Script=Han}/u.test(title)&&!/^zh/i.test(document.documentElement.lang);
 if(!kana&&!kanji||/\p{Script=Hangul}/u.test(title+artist))return false;
 // Drawn to the height of a sign, a worn dash is a block.
 if(pair.noDash&&title.includes('ー')||pair.outline&&over)return false;
 return !(pair.kana&&/[^\p{Script=Hiragana}\p{Script=Katakana}ー・]/u.test(title))&&!(pair.plainArtist&&/\p{Script=Han}/u.test(artist));
}
function displayFontFor(tech,text,artist,over){
 const fit=[...displayFontPairs.keys()].filter(css=>displayFontSuits(css,tech,text,artist,over)),css=fit[Math.floor(Math.random()*fit.length)];
 return css&&Math.random()<displayFontPairs.get(css).share?css:'';
}
const fontPresetGroups=[
 ["基本書体",[
  ["sans-serif", "ゴシック（標準）"],
  ["serif", "明朝（標準）"],
  ["monospace", "等幅（標準）"],
  ["system-ui, sans-serif", "システムUI"],
  ["ui-rounded, \"Hiragino Maru Gothic ProN\", \"Arial Rounded MT Bold\", sans-serif", "丸みのあるUI"],
 ]],
 ["和文・ゴシック",[
  ["\"Hiragino Sans\", \"Hiragino Kaku Gothic ProN\", sans-serif", "ヒラギノ角ゴ"],
  ["\"Yu Gothic\", \"YuGothic\", sans-serif", "游ゴシック"],
  ["\"Noto Sans JP\", \"Noto Sans CJK JP\", sans-serif", "Noto Sans JP"],
  ["\"MS Gothic\", monospace", "MS ゴシック"],
  ["\"Hiragino Maru Gothic ProN\", \"Hiragino Maru Gothic Pro\", \"M PLUS Rounded 1c\", sans-serif", "ヒラギノ丸ゴ"],
 ]],
 ["和文・明朝／手書き",[
  ["\"Hiragino Mincho ProN\", \"Hiragino Mincho Pro\", serif", "ヒラギノ明朝"],
  ["\"Yu Mincho\", \"YuMincho\", serif", "游明朝"],
  ["\"Noto Serif JP\", \"Noto Serif CJK JP\", serif", "Noto Serif JP"],
  ["\"MS Mincho\", serif", "MS 明朝"],
  ["\"YuKyokasho\", \"Yu Kyokasho\", \"UD Digi Kyokasho N-R\", serif", "教科書体"],
  ["\"Klee\", \"Klee One\", cursive", "クレー（手書き）"],
  ["\"HGP行書体\", \"HG行書体\", \"YuKyokasho\", cursive", "行書体"],
 ]],
 ["欧文・サンセリフ",[
  ["\"Helvetica Neue\", Helvetica, Arial, sans-serif", "Helvetica Neue"],
  ["Arial, sans-serif", "Arial"],
  ["\"Avenir Next\", Avenir, sans-serif", "Avenir Next"],
  ["Futura, \"Century Gothic\", sans-serif", "Futura"],
  ["\"Gill Sans\", \"Gill Sans MT\", sans-serif", "Gill Sans"],
 ]],
 ["欧文・セリフ",[
  ["Georgia, serif", "Georgia"],
  ["\"Times New Roman\", Times, serif", "Times New Roman"],
  ["Baskerville, \"Baskerville Old Face\", serif", "Baskerville"],
  ["Garamond, \"Cormorant Garamond\", serif", "Garamond"],
  ["Palatino, \"Palatino Linotype\", serif", "Palatino"],
 ]],
 ["欧文・装飾／等幅",[
  ["Impact, \"Arial Black\", sans-serif", "Impact（極太）"],
  ["\"Arial Black\", Impact, sans-serif", "Arial Black"],
  ["\"Courier New\", Courier, monospace", "Courier New"],
  ["Menlo, Consolas, \"DejaVu Sans Mono\", monospace", "Menlo / Consolas"],
  ["\"OCR A Extended\", \"OCR A Std\", monospace", "OCR風等幅"],
 ]],
 ['同梱書体',[
  ["\"UnifrakturMaguntia\", \"Hiragino Mincho ProN\", \"Yu Mincho\", serif", "UnifrakturMaguntia（ブラックレター）"],
  ['"Dela Gothic One", "Hiragino Sans", "Yu Gothic", sans-serif','Dela Gothic One（極太ゴシック）'],
  ['"Alfa Slab One", Georgia, "Yu Mincho", serif','Alfa Slab One（スラブセリフ）']
 ]],
 ['和文・デザイン書体（同梱）',japaneseDecorativeFonts.map(([value,label])=>[value,label])],
 ['和文・明朝系（同梱）',japaneseMinchoFonts.map(([value,label])=>[value,label])]
];
const fontPresets=fontPresetGroups.flatMap(([,rows])=>rows);
// Only manual choices and matching Art Directions introduce these display faces.
const directionOnlyFonts=new Set(fontPresets.filter(([css])=>/^"(Dela Gothic One|Alfa Slab One)"/.test(css)).map(([css])=>css));
// Rounded Gothic is never taken by itself: only a choice by hand sets it. Of the
// two, ui-rounded draws Japanese in the very same face.
const handOnlyFonts=new Set(fontPresets.filter(([css])=>/^("Hiragino Maru Gothic ProN"|ui-rounded)/.test(css)).map(([css])=>css));
// What a random choice leaves out.
const pairedOnlyFonts=new Set(japaneseDisplayFonts.map(([css])=>css));
// Faces which hold the signs of a Japanese title. In the others the browser sets
// it in one and the same substitute, whichever was chosen. The two of Windows
// are missing elsewhere.
const japaneseFonts=new Set([...fontPresetGroups[1][1],...fontPresetGroups[2][1]].map(([css])=>css).filter(css=>!/^"MS /.test(css)&&!handOnlyFonts.has(css)).concat('sans-serif','serif',japaneseDisplayFonts.filter(row=>row[3]).map(row=>row[0])));
const legacyFontLabels=new Map([
 ["Meiryo, sans-serif", "メイリオ"],
 ["Verdana, sans-serif", "Verdana"],
 ["Copperplate, \"Copperplate Gothic Light\", fantasy", "Copperplate"],
 ["\"Brush Script MT\", \"Segoe Script\", cursive", "Brush Script（筆記体）"],
 ["\"Comic Sans MS\", cursive", "Comic Sans（手書き）"],
]);
if(typeof document!=='undefined'){
 for(const select of document.querySelectorAll('#font, #galleryFont')){
  for(const [label,rows] of fontPresetGroups){
   const group=document.createElement('optgroup');group.label=label;
   for(const [value,name] of rows)group.append(new Option(name,value));
   select.append(group);
  }
 }
}
// Only an explicit legacy URL, recipe or history entry may select an archived
// font. Exclude its temporary option from the menu, suggestions and shuffling.
function ensureLegacyFont(select,value){
 if(!legacyFontLabels.has(value))return false;
 let option=select.querySelector('[data-legacy-font]');
 if(!option){
  option=new Option();option.dataset.legacyFont='';option.hidden=true;option.disabled=true;
  select.append(option);
 }
 option.value=value;option.textContent=legacyFontLabels.get(value)+'（旧設定）';
 return true;
}
// Public URLs carry a family name, never a font file or the installed inventory.
function localFontName(token){
 const value=typeof token==='string'&&token.startsWith('local:')?token.slice(6):'';
 return value&&value.length<=128&&!/[\u0000-\u001f\u007f]/.test(value)?value:null;
}
function localFontToken(name){
 const token='local:'+String(name??'').trim();return localFontName(token)?token:null;
}
function localFontCSS(name){return '"'+name.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'", sans-serif'}
function applyInstalledFont(select,token){
 const family=localFontName(token);if(!family)return false;
 let option=select.querySelector('#installedFontOption');
 if(!option){option=document.createElement('option');option.id='installedFontOption';select.append(option)}
 option.value=localFontCSS(family);option.textContent=family+'（ローカル）';option.dataset.localFontToken=token;option.selected=true;
 return true;
}
