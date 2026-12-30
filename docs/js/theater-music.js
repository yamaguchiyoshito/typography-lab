'use strict';
// Local Apple Music metadata only. A shared URL keeps the rendered text, but
// cannot initiate a connection on another person's computer.
(()=>{
 const endpoint='http://127.0.0.1:8765/v1/now-playing';
 const pollInterval=1000;
 const byId=id=>document.getElementById(id);
 const manual=byId('sourceManual'),music=byId('sourceMusic'),info=byId('musicInfo');
 const status=byId('musicStatus'),trackLabel=byId('musicTrack'),setup=byId('musicSetup');
 let selected=false,session=0,timer=0,controller=null,trackKey=null,updateVersion=0;
 const setStatus=(message,connected=false)=>{
   if(status.textContent!==message)status.textContent=message;
   status.dataset.connected=String(connected);
 };
 function cancelUpdate(){
   updateVersion++;
   if(musicTextPending){musicTextPending=false;resetClock();prefetch()}
 }
 function stopPolling(){
   session++;clearTimeout(timer);controller?.abort();controller=null;cancelUpdate();
 }
 const truncate=(value,length)=>Array.from(value.replace(/[\r\n\u0000-\u001f]+/g,' ').trim()).slice(0,length).join('');
 async function applyTrack(data,token){
   if(!current||exporting||!selected||token!==session)return;
   const title=truncate(data.title,32),artist=truncate(data.artist,64);
   if(!title)return;
   const key=JSON.stringify([data.id??'',data.title,data.artist]);
   if(key===trackKey&&current.state.text===title&&current.state.subtitle===artist)return;
   if(current.state.text===title&&current.state.subtitle===artist&&trackKey===null){
     trackKey=key;return;
   }
   const version=++updateVersion;
   musicTextPending=true;clearTimeout(textTimer);discardPrefetch();
   const state={...current.state,text:title,subtitle:artist};
   try{
     const bitmap=await requestRender(state,0,true);
     if(!selected||session!==token||version!==updateVersion){bitmap.close();return}
     // A track change starts a fresh artwork history, preserving the exact
     // visual settings and the user's play/pause state. Old-song favorites remain.
     const previous=new Set(history);
     if(transition?.from)previous.add(transition.from);
     byId('word').value=title;byId('subtitle').value=artist;
     const entry={state,bitmap};
     history=[entry];cursor=0;anchor={...state};sequence=0;
     display(entry,false);
     previous.forEach(e=>{if(e!==entry)e.bitmap?.close()});
     trackKey=key;
   }catch{
     if(selected&&session===token&&version===updateVersion)setStatus('文字の更新を再試行します',true);
   }finally{
     if(version===updateVersion){musicTextPending=false;resetClock();prefetch()}
   }
 }
 async function poll(token){
   if(!selected||token!==session)return;
   const abort=new AbortController();controller=abort;
   const timeout=setTimeout(()=>abort.abort(),8000);
   try{
     const response=await fetch(endpoint,{method:'GET',mode:'cors',cache:'no-store',credentials:'omit',redirect:'error',signal:abort.signal});
     if(!response.ok)throw Error('bridge HTTP '+response.status);
     const data=await response.json();
     if(!selected||token!==session)return;
     if(data.version!==1||!['playing','paused','stopped','not-running','error'].includes(data.state))throw Error('bridge response');
     if(data.state==='playing'||data.state==='paused'){
       if(typeof data.title!=='string'||typeof data.artist!=='string')throw Error('track metadata');
       setStatus(data.state==='playing'?'接続済み · 再生中':'接続済み · 一時停止中',true);
       const label=[data.title,data.artist].filter(Boolean).join(' — ');
       if(trackLabel.textContent!==label)trackLabel.textContent=label;
       trackLabel.hidden=!label;
       if(data.title)await applyTrack(data,token);
     }else{
       const message=data.state==='not-running'?'Musicアプリの起動を待っています':data.state==='stopped'?'接続済み · 曲の再生を待っています':data.reason==='permission'?'MacのMusic操作許可を確認してください':'Musicの再生情報を取得できません';
       setStatus(message,data.state!=='error');
     }
   }catch{
     if(selected&&token===session)setStatus('未接続 · Macの連携プログラムを確認');
   }finally{
     clearTimeout(timeout);
     if(controller===abort)controller=null;
     if(selected&&token===session)timer=setTimeout(()=>poll(token),pollInterval);
   }
 }
 function selectMusic(enabled){
   stopPolling();selected=enabled;trackKey=null;
   manual.setAttribute('aria-pressed',String(!enabled));
   music.setAttribute('aria-pressed',String(enabled));
   info.hidden=!enabled;
   byId('word').readOnly=enabled;byId('subtitle').readOnly=enabled;
   if(enabled){
     setStatus('接続中…');trackLabel.hidden=true;poll(session);
   }else{
     setStatus('未接続');trackLabel.hidden=true;
   }
 }
 manual.addEventListener('click',()=>{if(selected)selectMusic(false)});
 music.addEventListener('click',()=>{if(!selected)selectMusic(true)});
 byId('musicRetry').addEventListener('click',()=>{if(selected)selectMusic(true)});
 window.addEventListener('pagehide',stopPolling);
 window.addEventListener('pageshow',event=>{if(event.persisted&&selected)selectMusic(true)});
})();
