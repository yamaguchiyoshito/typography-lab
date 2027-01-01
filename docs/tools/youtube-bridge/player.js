'use strict';
// Runs on YouTube. It answers when Theater asks, and otherwise does nothing.
let since=0;
document.addEventListener('playing',()=>{since=Date.now()},true);
const music=location.hostname==='music.youtube.com';
// The player of the page, not a preview which runs under the pointer.
const player=()=>['#movie_player video','#shorts-player video'].map(q=>document.querySelector(q)).find(v=>v&&v.readyState>0);

function nowPlaying(){
 const video=player();if(!video)return {state:'stopped'};
 const info=navigator.mediaSession?.metadata,frame=video.closest('#movie_player,#shorts-player');
 const art=[...(info?.artwork||[])].map(a=>({src:a.src,size:parseInt(a.sizes)||0}));
 const id=art.map(a=>/\/vi(?:_webp)?\/([\w-]{11})\//.exec(a.src)?.[1]).find(Boolean)||(music?'':new URL(location.href).searchParams.get('v')||'');
 return {
  state:video.paused?'paused':'playing',since,music,id,
  title:info?.title||document.title.replace(/^\(\d+\)\s*/,'').replace(/ - YouTube( Music)?$/,''),
  artist:info?.artist||'',album:info?.album||'',artwork:art,
  // A live stream has no end.
  ...(Number.isFinite(video.duration)?{position:video.currentTime,duration:video.duration}:{}),
  ad:!!frame?.matches('.ad-showing,.ad-interrupting')
 };
}
function control(command){
 const video=player();if(!video)return {ok:false};
 if(command==='pause')video.pause();
 else if(command==='play')video.play().catch(()=>{});
 else if(command==='next')document.querySelector(music?'ytmusic-player-bar .next-button':'.ytp-next-button')?.click();
 else if(command==='previous'){
  const button=document.querySelector(music?'ytmusic-player-bar .previous-button':'.ytp-prev-button');
  // Outside a playlist there is no previous one: begin again.
  if(button&&button.offsetParent)button.click();else video.currentTime=0;
 }else return {ok:false};
 return {ok:true,state:command==='pause'?'paused':'playing'};
}
chrome.runtime.onMessage.addListener((message,sender,reply)=>{
 if(message?.ask==='now-playing')reply(nowPlaying());
 else if(message?.ask==='control')reply(control(message.command));
});
