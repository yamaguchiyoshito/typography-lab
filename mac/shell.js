'use strict';
// Runs in the app before the page of the Theater, which stays as it is on the
// web. What the page asks of the bridge at 127.0.0.1 goes to the app instead:
// there is no port, no second program and no connection.
(()=>{
 const bridge='http://127.0.0.1:8765/v1/',site='https://yamaguchiyoshito.github.io/typography-lab/';
 const home=new URL('.',location.href).href,first=!location.hash,plain=window.fetch.bind(window);

 // The app is for the wall: the whole screen, no figures, one way of going on, and
 // a jacket which stays a picture. The page reads all of this from its address.
 const kept=new URLSearchParams(location.hash.slice(1)),never=['format','silhouette','silLayout','silInteraction'];
 const changing=(kept.get('axes')??'tech,font,typography,layout,palette,background,params').split(',').filter(k=>k&&!never.includes(k));
 for(const k of [...kept.keys()])if(/^(mode|format|matMargin|silhouette|sil[A-Z].*|jacketInk)$/.test(k))kept.delete(k);
 const {language='ja',words={}}=window.theaterWords??{},translated=language!=='ja';
 if(translated&&/^(世界のかたち)?$/.test(kept.get('target')??''))kept.set('target',words['世界のかたち']);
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
  if(translated)translate();
  // Only what the app holds: the page, Apple Music and Spotify.
  const style=document.createElement('style');
  style.textContent='#musicPanel .panel-tabs,#sourceManual,#sourceYoutube,#sourceShelf,#musicArtOptions,#musicTimeOptions,[data-music-preset=time],[data-music-preset=fusion],#musicSetup,#youtubeSetup,#musicRetry,#getLocalFonts,.font-pool,.settings-section:has(>#modeChoices),.axis-heading>:not(h2),.axis-group:has([data-axis=format]),.axis-group:has([data-axis=silhouette]){display:none!important}';
  // A favourite is told by its song. The name of its technique is in Japanese, and so
  // is what an Art Direction is about: its name is enough.
  if(translated)style.textContent+='#favoriteList small,.art-description{display:none}';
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

 // The page speaks Japanese. In the app its words are put into the language of
 // the Mac as they appear: words.json has them, with {0} for what may vary. Names
 // of songs and fonts stay as they are.
 function translate(){
  document.documentElement.lang=language;
  const japanese=/[\u3040-\u30ff\u4e00-\u9fff]/,own='#musicTrack,#musicMeta,#localFontList,#favoriteList button',names=['aria-label','title','placeholder','alt','aria-valuetext'];
  const plain=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),forms=Object.keys(words).filter(k=>k.includes('{0}')).map(k=>[RegExp('^'+plain(k).replace(/\\\{\d\\\}/g,'(.+?)')+'$'),words[k]]);
  const say=text=>{
   if(!japanese.test(text))return text;if(Object.hasOwn(words,text))return words[text];
   for(const [form,to] of forms){const m=form.exec(text);if(m){const parts=m.slice(1).map(say);if(parts.every((p,i)=>p!==m[i+1]||!japanese.test(p)))return to.replace(/\{(\d)\}/g,(_,i)=>parts[i])}}
   return text;
  };
  // What was written here comes back as a change. Chinese looks like Japanese, and
  // must not be taken for it and put into words again without end.
  const done=new Set();
  const text=n=>{const t=n.data.trim();if(!japanese.test(t)||done.has(t)||n.parentElement?.closest(own))return;const to=say(t);done.add(to);if(to!==t)n.data=n.data.replace(t,()=>to)};
  const marks=e=>{for(const a of names){const t=e.getAttribute(a);if(t&&japanese.test(t)&&!done.has(t)){const to=say(t);done.add(to);if(to!==t)e.setAttribute(a,to)}}};
  const all=root=>{if(root.nodeType===3)return text(root);if(root.nodeType!==1)return;marks(root);const walk=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);while(walk.nextNode())walk.currentNode.nodeType===3?text(walk.currentNode):marks(walk.currentNode)};
  all(document.body);
  new MutationObserver(list=>{for(const m of list)m.type==='childList'?m.addedNodes.forEach(all):m.type==='attributes'?marks(m.target):text(m.target)}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:names});
 }
})();
