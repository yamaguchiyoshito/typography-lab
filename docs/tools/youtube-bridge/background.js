'use strict';
// Between the two pages. Nothing is stored and nothing is sent anywhere; the
// only request it makes is for the picture of the video, from YouTube itself.
const theater='https://yamaguchiyoshito.github.io/typography-lab/theater.html';
const commands=new Set(['previous','next','pause','play']);
const pictureHosts=new Set(['i.ytimg.com','lh3.googleusercontent.com','yt3.googleusercontent.com','yt3.ggpht.com']);
const limit=8*1024*1024;

// A tab which the browser has put to sleep never answers.
const ask=(tab,message)=>Promise.race([chrome.tabs.sendMessage(tab,message).catch(()=>null),new Promise(r=>setTimeout(r,900,null))]);

// Of several videos: one that plays, and then the one which was started last.
async function nowPlaying(){
 const tabs=await chrome.tabs.query({url:['https://www.youtube.com/*','https://music.youtube.com/*']});
 const all=await Promise.all(tabs.filter(t=>!t.discarded).map(async t=>({...await ask(t.id,{ask:'now-playing'}),tab:t.id})));
 const found=all.filter(d=>d.state==='playing'||d.state==='paused').sort((a,b)=>(b.state==='playing')-(a.state==='playing')||b.since-a.since);
 return found[0]||{state:tabs.length&&all.every(d=>!d.state)?'unanswered':'stopped'};
}
async function picture(images){
 for(const src of (Array.isArray(images)?images:[]).slice(0,8)){
  let url;try{url=new URL(src)}catch{continue}
  if(url.protocol!=='https:'||!pictureHosts.has(url.hostname))continue;
  try{
   const answer=await fetch(url,{credentials:'omit'});if(!answer.ok)continue;
   const blob=await answer.blob();if(!/^image\/(jpeg|png|webp|gif)$/.test(blob.type)||blob.size>limit)continue;
   const bytes=new Uint8Array(await blob.arrayBuffer());let text='';
   for(let i=0;i<bytes.length;i+=32768)text+=String.fromCharCode(...bytes.subarray(i,i+32768));
   return {available:true,mime:blob.type,image:btoa(text),src:url.href};
  }catch{}
 }
 return {available:false};
}
chrome.runtime.onMessage.addListener((message,sender,reply)=>{
 if(!sender.url?.startsWith(theater))return;
 const work=message?.ask==='now-playing'?nowPlaying():
  message?.ask==='artwork'?picture(message.images):
  message?.ask==='control'&&commands.has(message.command)&&Number.isInteger(message.tab)?ask(message.tab,{ask:'control',command:message.command}):null;
 if(!work)return;
 work.then(data=>reply(data||{ok:false}),()=>reply({state:'error',ok:false}));
 return true;
});
