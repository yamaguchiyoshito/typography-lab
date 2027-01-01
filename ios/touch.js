'use strict';
// Runs after mac/shell.js, for a page which is only looked at: no controls, no
// words but those of the work. The app has the hands on it.
(()=>{
 const tell=title=>webkit.messageHandlers.theater.postMessage({shown:title});
 addEventListener('DOMContentLoaded',()=>{
  const style=document.createElement('style');
  style.textContent='.theater-head,#notice,#controls,#musicDock,.panel{display:none!important}html,body{background:#000;-webkit-user-select:none;user-select:none}';
  document.head.append(style);
 });
 let told='',title='',since=0,turning=false;
 // A work is drawn for the screen as it is held. Turned, the same work is drawn anew.
 async function turn(){
  const work=current,stage=document.querySelector('#theater').getBoundingClientRect(),shape=stage.width/stage.height;
  if(!work.bitmap||Math.abs(work.bitmap.width/work.bitmap.height/shape-1)<.02)return;
  discardPrefetch();turning=true;
  try{
   const bitmap=await requestRender({...work.state,bgTime:work.flow},0,true);
   if(current!==work||Math.abs(bitmap.width/bitmap.height/shape-1)>=.02)return bitmap.close();
   disposeTransition();work.bitmap.close();work.bitmap=bitmap;paint(performance.now());prefetch();
  }finally{turning=false}
 }
 setInterval(()=>{
  if(typeof current==='undefined'||!current||turning||advanceBusy||exporting||musicTextPending)return;
  turn().catch(()=>{});
  // The song is there when its words are, with the cover or, without one, soon after.
  const track=document.querySelector('#musicTrack').textContent;
  if(!track||!track.startsWith(current.state.text))return;
  if(track!==title){title=track;since=performance.now()}
  if(track!==told&&(current.state.jacketBack>0||performance.now()-since>8000)){told=track;tell(track)}
 },250);
})();
