'use strict';
// Runs in the app before the page of the Theater, which stays as it is on the
// web. What the page asks of the bridge at 127.0.0.1 goes to the app instead:
// there is no port, no second program and no connection.
(()=>{
 const bridge='http://127.0.0.1:8765/v1/',site='https://yamaguchiyoshito.github.io/typography-lab/';
 const home=new URL('.',location.href).href,first=!location.hash,plain=window.fetch.bind(window);

 // The app is for the wall: the whole screen, no figures, one way of going on, no
 // Art Direction, and a jacket which stays a picture. The page reads all of this
 // from its address.
 const kept=new URLSearchParams(location.hash.slice(1)),never=['format','silhouette','silLayout','silInteraction'];
 const changing=(kept.get('axes')??'tech,font,typography,layout,palette,background,params').split(',').filter(k=>k&&!never.includes(k));
 for(const k of [...kept.keys()])if(/^(mode|artMode|artDirection|format|matMargin|silhouette|sil[A-Z].*|jacketInk)$/.test(k))kept.delete(k);
 kept.set('format','screen');kept.set('axes',changing.join(',')||'tech');history.replaceState(null,'','#'+kept);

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
  // Only what the app holds: the page, Apple Music and Spotify.
  const style=document.createElement('style');
  style.textContent='#musicPanel .panel-tabs,#sourceManual,#sourceYoutube,#sourceShelf,#musicArtOptions,#musicTimeOptions,[data-music-preset=time],[data-music-preset=fusion],#musicSetup,#youtubeSetup,#musicRetry,#getLocalFonts,.font-pool,.settings-section:has(>#modeChoices),#theaterArtDirection,.axis-heading>:not(h2),.axis-group:has([data-axis=format]),.axis-group:has([data-axis=silhouette]){display:none!important}';
  document.head.append(style);
  // The song that plays is on the wall at once, from the player of last time. A
  // choice made later is in the address, which the app keeps.
  const wait=setInterval(()=>{
   if(typeof current==='undefined'||!current)return;clearInterval(wait);
   const [text,rest]=['tech','params'].map(k=>document.querySelector('[data-axis='+k+']').closest('label'));text.parentNode.append(rest);
   document.querySelector('#musicArtFile').disabled=true;
   document.querySelector('.music-source-heading h2').textContent='再生アプリ';
   const players=['#sourceMusic','#sourceSpotify'].map(id=>document.querySelector(id)),last=localStorage.getItem('theater-player');
   for(const b of players)b.addEventListener('click',()=>localStorage.setItem('theater-player',b.id));
   (players.find(b=>b.id===last)??players[0]).click();document.querySelector('[data-music-preset=album]').click();
   if(first)document.querySelector('[data-album-bg=image]').click();
  },50);
 });
})();
