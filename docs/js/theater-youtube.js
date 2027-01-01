'use strict';
// YouTube in another tab of the same browser. The page cannot look there; a small
// extension of its own (docs/tools/youtube-bridge) answers, and only when asked.
// What is particular to YouTube ends here: to Theater it is one more player.
const TheaterYoutube=(()=>{
 let serial=0,last=null;const waiting=new Map();
 window.addEventListener('message',e=>{
  if(e.source!==window||e.data?.type!=='theater-youtube-answer')return;
  waiting.get(e.data.id)?.(e.data.data);waiting.delete(e.data.id);
 });
 function ask(message,signal,ms){
  return new Promise((resolve,reject)=>{
   const id=++serial,end=()=>{clearTimeout(timer);waiting.delete(id);reject(Error('no extension'))},timer=setTimeout(end,ms);
   signal?.addEventListener('abort',end,{once:true});
   waiting.set(id,data=>{clearTimeout(timer);data?resolve(data):reject(Error('no answer'))});
   window.postMessage({type:'theater-youtube-ask',id,...message},location.protocol==='file:'?'*':location.origin);
  });
 }

 // The name of a video carries more than the song: '【MV】歌手 - 曲名 (Official Video)'.
 const label=/official|オフィシャル|公式|music\s*(?:video|clip)|ミュージック|\bm\/?v\b|\bpv\b|lyrics?\b|歌詞|visuali[sz]er|\baudio\b|full\s*(?:ver|size)|フル|\b(?:4k|8k|hd|hq)\b|teaser|予告/i;
 const tail=/[\s\-–—|｜／/]*(?:official\s+(?:music\s+|lyrics?\s+)?(?:video|audio|visuali[sz]er)|(?:music|lyrics?)\s+video|公式(?:ミュージックビデオ|mv|pv)?|ミュージックビデオ|(?<=[\s」』])(?:m\/?v|pv))\s*$/i;
 const plain=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 const channelName=s=>s.replace(/\s+-\s+(?:topic|トピック)$/i,'').replace(/vevo$/i,'').replace(/\s*(?:official|公式|オフィシャル)?\s*(?:youtube)?\s*(?:channel|チャンネル)$/i,'').replace(/[\s【(（\[]*(?:official|公式|オフィシャル)[\s】)）\]]*$/i,'').trim()||s;
 const same=(a,b)=>{const [x,y]=[plain(a),plain(b)];return x.length>1&&y.length>1&&(x.includes(y)||y.includes(x))};
 // Names are taken apart only on evidence: the channel is one of the two parts,
 // or a label says that it is a song. A talk called 'A - B' keeps its name.
 function song({title,artist,music}){
  title=String(title??'').trim();artist=String(artist??'').trim();
  if(music||/\s-\s(?:topic|トピック)$/i.test(artist))return {title,artist:channelName(artist)};
  const channel=channelName(artist);let name=title.replace(/[【\[(（][^【】\[\]()（）]{1,40}[】\])）]/g,part=>label.test(part)?' ':part),cut;
  do{cut=name;name=name.replace(tail,'')}while(cut!==name);
  name=name.replace(/\s+/g,' ').trim();if(!name)return {title,artist:channel};
  const labelled=name!==title.replace(/\s+/g,' ').trim(),quoted=/^(.{1,40}?)\s*[「『]([^「」『』]+)[」』]$/.exec(name);
  if(quoted&&(labelled||same(quoted[1],channel)))return {title:quoted[2],artist:quoted[1].replace(/[\s\-–—]+$/,'')};
  const parts=/^(.+?)\s+([-–—／/])\s+(.+)$/.exec(name)||/^(.+?)(／)(.+)$/.exec(name);
  if(parts){
   const [,a,mark,b]=parts;
   if(same(a,channel)&&!same(b,channel))return {title:b,artist:a};
   if(same(b,channel))return {title:a,artist:b};
   // By custom 'artist - song' with a dash, and 'song / artist' with a slash.
   if(labelled)return /[／/]/.test(mark)?{title:a,artist:b}:{title:b,artist:a};
  }
  return {title:name,artist:channel};
 }
 async function now(signal){
  const data=await ask({ask:'now-playing'},signal,3000);
  // An advertisement is not the song. What was there before it stays.
  if(data.ad)return last?.tab===data.tab?last:{version:1,bridge:3,state:'stopped'};
  if(data.state==='stopped'||data.state==='unanswered')last=null;
  if(data.state!=='playing'&&data.state!=='paused')return {version:1,bridge:3,state:data.state==='unanswered'?'error':data.state,reason:data.state};
  return last={...data,...song(data),topic:/\s-\s(?:topic|トピック)$/i.test(data.artist||''),version:1,bridge:3};
 }
 // The largest still of the video first; not every video has each of them.
 function images(data){
  const own=[...(data.artwork||[])].sort((a,b)=>b.size-a.size).map(a=>a.src);
  return data.id&&!data.music?[...['maxresdefault','hq720','sddefault'].map(n=>'https://i.ytimg.com/vi/'+data.id+'/'+n+'.jpg'),...own]:own;
 }
 // Only what was added round the picture is taken away: black bars above and
 // below, or, on the videos made from an album, the margins beside its jacket.
 async function bare(blob,topic){
  const image=await createImageBitmap(blob);
  try{
   let {width:w,height:h}=image,W=w,H=h;
   if(topic&&w>h*1.2)W=h;
   else if(Math.abs(w/h-4/3)<.02){
    const c=document.createElement('canvas');c.width=32;c.height=48;const x=c.getContext('2d');x.drawImage(image,0,0,32,48);
    const dark=y=>x.getImageData(0,y,32,5).data.every((v,i)=>i%4===3||v<26);if(dark(0)&&dark(43))H=Math.round(w*9/16);
   }
   if(W===w&&H===h)return blob;
   const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(image,(W-w)/2,(H-h)/2);
   return await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('image')),'image/png'));
  }finally{image.close()}
 }
 async function artwork(signal){
  const data=last;if(!data)throw Error('nothing playing');
  const result=await ask({ask:'artwork',images:images(data)},signal,8000);if(!result.available)throw Error('artwork unavailable');
  const bytes=Uint8Array.from(atob(result.image),c=>c.charCodeAt(0));
  return {...data,available:true,mime:result.mime,blob:await bare(new Blob([bytes],{type:result.mime}),data.topic)};
 }
 const control=(command,signal)=>last?ask({ask:'control',command,tab:last.tab},signal,3000):Promise.reject(Error('nothing playing'));
 return {now,artwork,control,song};
})();
