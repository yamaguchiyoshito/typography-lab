// Local, permission-gated audio analysis. Never route, record or upload samples.
(()=>{
 const ids=[...musicBackgroundIds],defaultMode=musicBackgroundIds.has(base.background)?base.background:'normal';
 let mode=initial.get('audioBgMode')==='random'?'random':defaultMode,stream=null,audio=null,analyser=null,source=null,token=0,timer=0;
 let signal=musicSignalDecode(base.bgSignal)?base.bgSignal:musicPreviewSignal,previous=Array(8).fill(0),memory=0,smooth=0,phaseStart=0,lastPaint=0;
 const detail=$('audioBgDetail'),status=$('audioBgStatus'),buttons=$('audioPatterns'),meter=$('audioMeter');
 function updateUI(){audioBgModeActive=mode!=='normal';buttons.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.audioPattern===mode)));$('audioStop').disabled=!stream&&!audio}
 function setStatus(label,message){status.textContent=label;detail.textContent=message}
 function choosePattern(from){return other(ids,from)}
 audioBgPrepare=s=>({...s,...(mode==='random'?{audioPattern:choosePattern(current?.state.background)}:{})});
 audioBgTransform=s=>{
   const result={...s};delete result.audioPattern;
   if(mode==='normal'){if(musicBackgroundIds.has(result.background)){result.background='plain'}delete result.bgSignal;return result}
   result.background=mode==='random'?(musicBackgroundIds.has(s.audioPattern)?s.audioPattern:musicBackgroundIds.has(current?.state.background)?current.state.background:ids[0]):mode;
   delete result.bgTone;result.bgSignal=signal;return result;
 };
 // Background mode is a playback preference; the visible snapshot remains in artwork state.
 const originalUrl=theaterUrl;
 theaterUrl=function(state=current?.state??base){const url=new URL(originalUrl(state)),p=new URLSearchParams(url.hash.slice(1));if(mode!=='normal')p.set('audioBgMode',mode);url.hash=p.toString();return url.href};
 async function refresh(){
   if(!current||exporting||artDirectionUpdating||musicTextPending||artDirectionUpdating||fontUpdating||lyricsUpdating||audioBgUpdating)return;
   audioBgUpdating=true;discardPrefetch();const g=epoch,entry=current,raw=audioBgPrepare({...entry.rawState??entry.state});
   try{
     const state=musicTransform(raw);if(!musicTimeDriven)state.time=entry.state.time;const bitmap=await requestRender(state,0,true,g);
     if(g!==epoch||current!==entry){bitmap.close();return}
     const replacement={state,rawState:raw,bitmap},abandoned=transition?.from&&!history.includes(transition.from)?transition.from:null;
     history[cursor]=replacement;display(replacement,false);entry.bitmap.close();abandoned?.bitmap?.close();
   }catch{}finally{audioBgUpdating=false;prefetch()}
 }
 for(const [id,name,description] of [['normal','通常','通常の背景設定'],['random','ランダム','作品ごとに音響背景を切替'],...musicBackgroundRows]){
   const b=document.createElement('button');b.type='button';b.dataset.audioPattern=id;b.textContent=name;b.title=description;
   b.onclick=()=>{if(audioBgUpdating||exporting)return;mode=id;updateUI();refresh()};buttons.append(b);
 }
 function release(){clearInterval(timer);timer=0;const old=stream;stream=null;old?.getTracks().forEach(t=>t.stop());source?.disconnect();source=null;analyser=null;const c=audio;audio=null;c?.close().catch(()=>{});meter.style.width='0%';previous.fill(0);memory=0;smooth=0;updateUI()}
 function stop(message='接続解除。最後の音響状態を保持しています。'){token++;release();setStatus('未接続',message)}
 function sample(){
   if(!analyser||!audio)return;
   const bins=new Uint8Array(analyser.frequencyBinCount),wave=new Float32Array(analyser.fftSize);analyser.getByteFrequencyData(bins);analyser.getFloatTimeDomainData(wave);
   let rms=0;for(const x of wave)rms+=x*x;rms=Math.sqrt(rms/wave.length);
   const energy=musicClamp(rms*4.5);smooth=smooth*.55+energy*.45;
   const bands=[],cuts=[30,70,150,320,700,1500,3200,6500,14000],binHz=audio.sampleRate/analyser.fftSize;
   for(let i=0;i<8;i++){let sum=0,n=0;for(let k=Math.max(1,Math.floor(cuts[i]/binHz));k<Math.min(bins.length,Math.ceil(cuts[i+1]/binHz));k++){sum+=bins[k]/255;n++}bands.push(n?sum/n:0)}
   const total=bands.reduce((a,b)=>a+b,0),centroid=total?bands.reduce((a,b,i)=>a+b*i/7,0)/total:0;
   const onset=musicClamp(bands.reduce((a,b,i)=>a+Math.max(0,b-previous[i]),0)*1.2);
   memory=memory*.92+smooth*.08;previous=bands;
   signal=musicSignalEncode({energy:smooth,centroid,onset,memory,bands,phase:Math.floor((performance.now()-phaseStart)/100)%10000});
   meter.style.width=(smooth*100).toFixed(0)+'%';
 }
 async function connect(kind){
   const id=++token;release();setStatus('許可待ち','ブラウザのダイアログで音声入力を許可してください。');
   let shared=null,context=null;
   try{
     const media=navigator.mediaDevices,Audio=window.AudioContext||window.webkitAudioContext;
     if(!Audio||!media||(kind==='system'?!media.getDisplayMedia:!media.getUserMedia))throw Error('unsupported');
     const constraints={echoCancellation:false,noiseSuppression:false,autoGainControl:false};
     context=new Audio();audio=context;updateUI();const resumed=context.resume();resumed.catch(()=>{});
     shared=kind==='system'?await media.getDisplayMedia({video:true,audio:constraints,systemAudio:'include',windowAudio:'system',selfBrowserSurface:'exclude'}):await media.getUserMedia({audio:constraints});
     if(id!==token){shared.getTracks().forEach(t=>t.stop());context.close().catch(()=>{});return}
     if(!shared.getAudioTracks().length)throw Error('noaudio');
     await resumed;if(id!==token){shared.getTracks().forEach(t=>t.stop());return}
     stream=shared;analyser=context.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.65;
     source=context.createMediaStreamSource(stream);source.connect(analyser);
     for(const track of stream.getTracks())track.addEventListener('ended',()=>{if(id===token)stop('共有が終了しました。必要な場合は再接続してください。')},{once:true});
     signal=musicSilentSignal;phaseStart=performance.now();sample();timer=setInterval(sample,80);
     if(mode==='normal')mode=ids[0];updateUI();
     setStatus(kind==='system'?'システム音声':'マイク','音に反応します。メーターが動かない場合は共有元の音声設定を確認してください。');refresh();
   }catch(err){
     shared?.getTracks().forEach(t=>t.stop());if(id!==token)return;release();
     setStatus('未接続',err.message==='noaudio'?'音声トラックがありません。共有ダイアログでシステム音声を有効にしてください。':err.message==='unsupported'?'このブラウザでは選択した入力を利用できません。':'音声入力を開始できませんでした。権限・共有設定を確認してください。');
   }
 }
 $('audioSystem').onclick=()=>connect('system');$('audioMic').onclick=()=>connect('mic');$('audioStop').onclick=()=>stop();
 addEventListener('pagehide',()=>{token++;release()});
 audioBgTick=now=>{
   if(lyricsUpdating||!stream||mode==='normal'||!settings.motion||!current||motionBusy||advanceBusy||transition||workerBusy||queue.length||now-lastPaint<120||(playing&&deadline-now<150)||current.state.bgSignal===signal)return false;
   lastPaint=now;motionBusy=true;const e=current,g=epoch,state={...e.state,bgSignal:signal};
   requestRender(state,0,false,g).then(bitmap=>{
     if(!settings.motion||current!==e||g!==epoch||exporting){bitmap.close();return}
     if(playing&&settings.duration<=.75&&Math.abs(averageLuma(bitmap)-averageLuma(e.bitmap))>=46){bitmap.close();return}
     e.bitmap.close();e.bitmap=bitmap;e.state=state;paint(performance.now());syncState();
   }).catch(()=>{}).finally(()=>motionBusy=false);return true;
 };
 updateUI();
})();
