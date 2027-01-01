'use strict';
// Runs on Theater. It hands questions of the page to the extension, and back.
window.addEventListener('message',async e=>{
 if(e.source!==window||e.origin!==location.origin||e.data?.type!=='theater-youtube-ask')return;
 const {id,ask,command,tab,images}=e.data;
 let data;try{data=await chrome.runtime.sendMessage({ask,command,tab,images})}catch{return}
 window.postMessage({type:'theater-youtube-answer',id,data},location.origin);
});
