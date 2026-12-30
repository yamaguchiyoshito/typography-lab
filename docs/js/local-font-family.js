'use strict';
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
