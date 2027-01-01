'use strict';
// A single menu for Lab and both editors. The CSS stack itself is the URL value.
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
 ]]
];
const fontPresets=fontPresetGroups.flatMap(([,rows])=>rows);
// Only manual choices and matching Art Directions introduce these display faces.
const directionOnlyFonts=new Set(fontPresets.filter(([css])=>/^"(Dela Gothic One|Alfa Slab One)"/.test(css)).map(([css])=>css));
// Faces which hold the signs of a Japanese title. In the others the browser sets
// it in one and the same substitute, whichever was chosen. The two of Windows
// are missing elsewhere.
const japaneseFonts=new Set([...fontPresetGroups[1][1],...fontPresetGroups[2][1]].map(([css])=>css).filter(css=>!/^"MS /.test(css)).concat('sans-serif','serif'));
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
