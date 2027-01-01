'use strict';
// Runs in the app before the page of the Theater, which stays as it is on the
// web. What the page asks of the bridge at 127.0.0.1 goes to the app instead:
// there is no port, no second program and no connection.
(()=>{
 const bridge='http://127.0.0.1:8765/v1/',site='https://yamaguchiyoshito.github.io/typography-lab/';
 const home=new URL('.',location.href).href,first=!location.hash,plain=window.fetch.bind(window);
 const ask=message=>webkit.messageHandlers.theater.postMessage(message);
 window.fetch=(input,options={})=>{
  const url=String(input?.url??input);if(!url.startsWith(bridge))return plain(input,options);
  const {signal,body}=options,message={ask:url.slice(bridge.length)};if(body)message.command=JSON.parse(body).command;
  return new Promise((done,fail)=>{
   const stop=()=>fail(new DOMException('Aborted','AbortError'));if(signal?.aborted)return stop();signal?.addEventListener('abort',stop,{once:true});
   ask(message).then(([status,json])=>done(new Response(json,{status,headers:{'Content-Type':'application/json'}})),fail);
  });
 };
 // A link copied here opens the same work on the web.
 Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:text=>ask({copy:String(text).split(home).join(site)})}});
 addEventListener('error',e=>{if(e.message)ask({fault:e.message+' '+String(e.filename).split('/').pop()+':'+e.lineno})});
 addEventListener('unhandledrejection',e=>ask({fault:'rejection '+(e.reason?.message??e.reason)}));
 addEventListener('DOMContentLoaded',()=>{
  // Only what this trial holds: the page, and Apple Music.
  const style=document.createElement('style');
  style.textContent='#sourceSpotify,#sourceYoutube,#sourceShelf,#musicSetup,#youtubeSetup,#musicRetry,#getLocalFonts,.font-pool,[data-music-tab=lyrics],[data-music-tab=audio]{display:none!important}';
  document.head.append(style);
  // The song that plays is on the wall at once. A choice made later is in the
  // address, which the app keeps.
  const wait=setInterval(()=>{
   if(typeof current==='undefined'||!current)return;clearInterval(wait);
   document.querySelector('#sourceMusic').click();document.querySelector('[data-music-preset=album]').click();
   if(first)document.querySelector('[data-album-bg=image]').click();
  },50);
 });
})();
