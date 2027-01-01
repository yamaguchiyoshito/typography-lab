'use strict';
(()=>{
 const by=id=>document.getElementById(id),enabledInput=by('lyricsEnabled'),control=by('lyricsModes'),status=by('lyricsStatus');
 const select=(id,key,allowed,fallback)=>{const value=initial.get(key);by(id).value=allowed.includes(value)?value:fallback;return by(id).value};
 let enabled=initial.get('lyricsEnabled')==='1',mode=TheaterLyrics.modeIds.includes(initial.get('lyricsMode'))?initial.get('lyricsMode'):'focus',sync=['line','time','both'].includes(initial.get('lyricsSync'))?initial.get('lyricsSync'):'both';
 let subject=select('lyricsSubject','lyricsSubject',['lyric','word','track'],'lyric'),subtitle=select('lyricsSubtitle','lyricsSubtitle',['artist','track','none'],'artist');
 let offset=Number(select('lyricsOffset','lyricsOffset',[...by('lyricsOffset').options].map(x=>x.value),'0')),step=Number(select('lyricsStep','lyricsStep',['2','3','4','5','8'],'3'));
 let musicSelected=false,track=null,clock=null,manual=null,pending=null,manualPending=false,localTime=0,localStart=null,revision=0,active=null,dirty=false,choice='focus',lastStatus='',lastPositionLabel='';
 const library=new Map(),trackId=d=>JSON.stringify([d.id??'',d.title,d.artist]);
 const timestamp=()=>performance.now();
 // The search of LyricsFind: off until it is chosen in this tab, and never on
 // through a link. tried: what became of a song which has no lyrics here.
 const seekInput=by('lyricsSeek');let seek=false,seeking=null,seen=null,playingTrack=null;const tried=new Map();
 function stopSeeking(){seeking?.abort.abort();seeking=null}
 async function lookFor(d=playingTrack,now=false){
   if(!seek||!enabled||!musicSelected||!d||!(d.duration>0))return;
   const id=trackId(d),past=tried.get(id);if(library.has(id)||seeking?.id===id||past&&!(past.again<timestamp()))return;
   // A song which is only passed over is not asked for: it has to be there still
   // when the player is next heard.
   if(seeking)stopSeeking();
   if(!now&&!(seen?.id===id&&timestamp()-seen.at>1500)){if(seen?.id!==id)seen={id,at:timestamp()};return}
   const job=seeking={id,abort:new AbortController()},limit=setTimeout(()=>job.abort.abort(),15000);refreshUI();
   let result=null,failed=false;
   try{
     result=await LyricsFind.find(d,job.abort.signal);
     if(result?.text){const data=TheaterLyrics.parse(result.text,step);result=data.timed&&data.cues.length?{data:Object.assign(data,{source:result.text,found:true,gap:result.gap})}:null}
   }catch{failed=true}
   clearTimeout(limit);if(seeking!==job)return;seeking=null;
   if(!library.has(id)){if(result?.data)library.set(id,result.data);else tried.set(id,failed?{failed,again:timestamp()+60000}:{instrumental:!!result?.instrumental})}
   if(track!==id)return;
   if(result?.data&&library.get(id)===result.data){by('lyricsInput').value=result.data.source;mark()}else refreshUI();
 }
 function seekingLabel(){
   if(!enabled)return 'ONにすると、この曲の歌詞を探します。';const past=tried.get(track);if(seeking||!past&&playingTrack?.duration>0)return '歌詞を探しています…';
   return past?.failed?'歌詞を探せませんでした。通信を確認してください。':past?.instrumental?'歌のない曲です。':past?.removed?'この曲の歌詞を解除しました。':past?'時刻付きの歌詞が見つかりません。LRCを指定できます。':'曲の長さを待っています。';
 }
 function position(now=timestamp()){if(musicSelected){if(!clock)return 0;return Math.max(0,Math.min(clock.duration,clock.position+(clock.playing?Math.min(2.5,Math.max(0,(now-clock.received)/1000)):0)))}return localTime+(localStart===null?0:Math.max(0,(now-localStart)/1000))}
 function chosen(){return musicSelected?(track?library.get(track):pending):manual}
 function updateActive(){const value=chosen();if(active!==value){active=value;revision++;dirty=true}lyricsActive=!!(enabled&&active?.cues.length&&(!musicSelected||clock))}
 function indexAt(now=timestamp()){return active?TheaterLyrics.at(active.cues,position(now)+offset):-1}
 function refreshUI(){
   updateActive();enabledInput.checked=enabled;seekInput.checked=seek;
   for(const b of control.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lyricsMode===mode));
   for(const b of document.querySelectorAll('[data-lyrics-sync]'))b.setAttribute('aria-pressed',String(b.dataset.lyricsSync===sync));
   const value=active;const label=value?value.cues.length+'行 · '+(value.timed?'時間同期':'等間隔')+(musicSelected?(track?(clock?(value.found?' · LRCLIB'+(value.gap>3?' · 長さが'+Math.round(value.gap)+'秒違う版。ずれるときは同期補正':''):' · この曲に登録済み'):' · 再生位置なし'):' · 曲を待機'):' · ローカルプレビュー'):musicSelected&&track?seek?seekingLabel():'この曲の歌詞を指定してください。':'LRCまたは歌詞を指定してください。';
   if(label!==lastStatus){status.textContent=label;lastStatus=label}
 }
 function updatePosition(now){const seconds=position(now),i=indexAt(now),label=active?(Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')+' · '+(i<0?'—':i+1)+' / '+active.cues.length):'';
   if(label!==lastPositionLabel){by('lyricsPosition').textContent=label;lastPositionLabel=label}
 }
 function pickMode(){choice=other(TheaterLyrics.concrete,choice);return choice}
 lyricsPrepare=s=>lyricsActive?{...s,lyricsChoice:mode==='random'?pickMode():mode}:s;
 lyricsTransform=s=>{
   const clean={...s};delete clean.lyricVisual;delete clean.lyricsChoice;
   if(!lyricsActive)return clean;
   const result=TheaterLyrics.project(clean,mode,active.cues,indexAt(),{subject,subtitle,choice:s.lyricsChoice||choice});
   result.lyricVisual.revision=revision;return result;
 };
 lyricsPublicState=s=>{const copy={...s};if(copy.lyricVisual){copy.text=by('word').value;copy.subtitle=by('subtitle').value}delete copy.lyricVisual;delete copy.lyricsChoice;return copy};
 lyricsPublicUrl=value=>{const url=new URL(value),p=new URLSearchParams(url.hash.slice(1));if(enabled){for(const [k,v] of Object.entries({lyricsEnabled:'1',lyricsMode:mode,lyricsSync:sync,lyricsSubject:subject,lyricsSubtitle:subtitle,lyricsOffset:offset,lyricsStep:step}))p.set(k,String(v))}url.hash=p.toString();return url.href};
 lyricsDeadline=()=>!lyricsActive||sync!=='line';
 lyricsPlayback=v=>{if(v&&localStart===null)localStart=timestamp();else if(!v&&localStart!==null){localTime+=(timestamp()-localStart)/1000;localStart=null}};
 lyricsConnection=v=>{stopSeeking();musicSelected=v;playingTrack=null;track=null;clock=null;if(v&&manual&&manualPending&&!pending){pending=manual;manualPending=false;}if(!v){localTime=0;localStart=playing?timestamp():null}updateActive();dirty=true;refreshUI()};
 lyricsObserve=d=>{
   if(!d){if(clock){clock.position=position();clock.playing=false;clock.received=timestamp()}return}
   const id=trackId(d),changed=track!==id,previousClock=clock;
   if(changed){track=id;if(pending&&!library.has(id)){library.set(id,pending);pending=null}}
   clock=typeof d.position==='number'&&Number.isFinite(d.position)&&Number.isFinite(d.duration)&&d.duration>0?{position:Math.max(0,d.position),duration:d.duration,playing:d.state==='playing',received:timestamp()}:null;
   if(changed||!!previousClock!==!!clock){updateActive();dirty=true;if(changed)by('lyricsInput').value=active?.source||'';refreshUI()}
   playingTrack=d;lookFor();updatePosition(timestamp());
 };
 function mark(){revision++;dirty=true;refreshUI();syncTheaterUrl();if(current)discardPrefetch();if(!playing)refresh(false)}
 function accept(value){const data=TheaterLyrics.parse(value,step);if(!data.cues.length)throw Error('歌詞がありません');data.source=String(value);
   if(musicSelected){if(track)library.set(track,data);else pending=data}else{manual=data;manualPending=true;localTime=0;localStart=playing?timestamp():null}
   enabled=true;mark();
 }
 async function refresh(lineChange){
   if(!current||exporting||artDirectionUpdating||lyricsUpdating||musicTextPending||artDirectionUpdating||fontUpdating||audioBgUpdating||advanceBusy||motionBusy)return false;
   if(!dirty&&!lineChange)return false;
   const entry=current,old=entry.state,rawBefore=entry.rawState??lyricsPublicState(old),wasDirty=dirty;
   let raw={...rawBefore,text:by('word').value,subtitle:by('subtitle').value};delete raw.lyricVisual;
   const cut=lineChange&&playing&&sync!=='time'&&!wasDirty;
   if(cut)raw=musicArtworkPrepare(generateRaw(raw));
   if(cut||wasDirty||!raw.lyricsChoice)raw=lyricsPrepare(audioBgPrepare(raw));
   lyricsUpdating=true;dirty=false;discardPrefetch();const g=epoch,rev=revision,oldDeadline=deadline,oldStarted=started;let state=musicTransform(raw);
   try{
     let bitmap=await requestRender(state,0,true,g);
     if(g!==epoch||current!==entry||rev!==revision){bitmap.close();dirty=true;return false}
     if(cut&&settings.duration<=.75&&Math.abs(averageLuma(bitmap)-averageLuma(entry.bitmap))>=46){
       bitmap.close();raw=lyricsPrepare({...rawBefore,text:by('word').value,subtitle:by('subtitle').value});state=musicTransform(raw);bitmap=await requestRender(state,0,true,g);
       if(g!==epoch||current!==entry||rev!==revision){bitmap.close();dirty=true;return false}
     }
     const replacement={state,rawState:raw,bitmap};
     if(cut){history.splice(cursor+1).forEach(e=>e.bitmap?.close());history.push(replacement);cursor=history.length-1;display(replacement,true);trim()}
     else{const abandoned=transition?.from&&!history.includes(transition.from)?transition.from:null;history[cursor]=replacement;display(replacement,false);entry.bitmap.close();abandoned?.bitmap?.close();if(playing&&!wasDirty){deadline=oldDeadline;started=oldStarted}}
     return true;
   }catch{dirty=true;return false}finally{lyricsUpdating=false;prefetch()}
 }
 lyricsTick=now=>{
   updatePosition(now);
   const expected=lyricsActive?indexAt(now):null,l=current?.state.lyricVisual;
   const changed=lyricsActive?(!l||l.index!==expected||l.revision!==revision):!!l;
   if(!dirty&&!changed)return false;
   if(advanceBusy||motionBusy||workerBusy||queue.length||transition)return false;
   if(!lyricsActive&&!l){dirty=false;return false}
   refresh(changed);return true;
 };
 for(const [id,name,description] of TheaterLyrics.modes){const b=document.createElement('button');b.type='button';b.dataset.lyricsMode=id;b.textContent=name.replace(/^Lyric /,'');b.title=name+' · '+description;b.onclick=()=>{mode=id;mark()};control.append(b)}
 for(const b of document.querySelectorAll('[data-lyrics-sync]'))b.onclick=()=>{sync=b.dataset.lyricsSync;mark()};
 enabledInput.onchange=()=>{enabled=enabledInput.checked;if(!enabled)stopSeeking();mark();lookFor()};
 seekInput.onchange=()=>{seek=seekInput.checked;if(seek){enabled=true;tried.clear()}else stopSeeking();mark();lookFor(playingTrack,true)};
 by('lyricsSubject').onchange=()=>{subject=by('lyricsSubject').value;mark()};
 by('lyricsSubtitle').onchange=()=>{subtitle=by('lyricsSubtitle').value;mark()};
 by('lyricsOffset').onchange=()=>{offset=Number(by('lyricsOffset').value);mark()};
 by('lyricsStep').onchange=()=>{step=Number(by('lyricsStep').value);if(by('lyricsInput').value.trim())try{accept(by('lyricsInput').value)}catch(e){status.textContent=e.message}};
 by('lyricsApply').onclick=()=>{try{accept(by('lyricsInput').value)}catch(e){status.textContent=e.message}};
 by('lyricsFile').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{if(file.size>1024*1024)throw Error('ファイルは1MB以下にしてください');const text=await file.text();accept(text);by('lyricsInput').value=text;}catch(err){status.textContent=err.message}finally{e.target.value=''}};
 by('lyricsClear').onclick=()=>{if(musicSelected){if(track){library.delete(track);tried.set(track,{removed:true});if(seeking?.id===track)stopSeeking()}pending=null}else {manual=null;manualPending=false}by('lyricsInput').value='';mark()};
 // Explicit controls can update a paused preview; no autoplay.
 setInterval(()=>{if(!playing&&dirty&&current&&!lyricsUpdating){if(!lyricsActive&&!current.state.lyricVisual){dirty=false;return}refresh(false)}},120);
 refreshUI();
})();
