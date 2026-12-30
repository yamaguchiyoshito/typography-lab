'use strict';
// User-provided lyric data only. The parser and presentation never access a lyrics service.
const TheaterLyrics=(()=>{
 const modes=[
 ['focus','Lyric Focus','現在の一行を主役に'],['timeline','Lyric Timeline','前後の歌詞を時間軸に'],['composition','Lyric Composition','単語を空間的に配置'],['echo','Lyric Echo','過去の行の残響'],['keyword','Keyword Focus','代表語を巨大化'],['texture','Lyric Texture','文字の反復による背景'],['fragment','Lyric Fragment','部分的な出現'],['accumulation','Lyric Accumulation','過去の歌詞の堆積'],['dissolve','Lyric Dissolve','前の行の粒子状の消失'],['contrast','Lyric Contrast','語と残りの文の対比'],['typography','Lyric Typography','文字技法による変奏'],['resonance','Lyric Resonance','音響特徴量への反応'],['silence','Lyric Silence','無歌詞区間の余白'],['memory','Lyric Spatial Memory','過去の行を空間に保持'],['random','Lyric Random','作品ごとに異なる歌詞演出']];
 const modeIds=modes.map(m=>m[0]), concrete=modeIds.filter(id=>id!=='random');
 const clean=s=>Array.from(String(s??'').replace(/[\u0000-\u001f]/g,' ').trim()).slice(0,240).join('');
 function parse(input,step=3){
   const text=String(input??'').replace(/^\uFEFF/,'');if(text.length>300000)throw Error('歌詞は30万文字以下にしてください');
   const lines=text.split(/\r?\n/),timed=[],plain=[],offsetLine=text.match(/^\[offset:([+-]?\d+)\]/im),offset=offsetLine?Math.max(-60,Math.min(60,Number(offsetLine[1])/1000)):0;
   for(const line of lines){
     const tags=[...line.matchAll(/\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g)];
     if(tags.length){const words=clean(line.replace(/\[\d{1,3}:\d{2}(?:[.:]\d{1,3})?\]/g,'').replace(/<\d{1,3}:\d{2}(?:[.:]\d{1,3})?>/g,''));for(const t of tags){if(+t[2]>=60)continue;timed.push({at:Math.max(0,+t[1]*60+Number(t[2])+Number('0.'+(t[3]||0))+offset),text:words})}}
     else if(!/^\[[a-z]+:/i.test(line)&&line.trim())plain.push(clean(line));
   }
   const gap=Math.max(.2,Math.min(30,Number(step)||3));let cues=timed.length?timed:plain.map((text,i)=>({at:i*gap,text}));
   cues=cues.sort((a,b)=>a.at-b.at).slice(0,2000);const merged=[];
   for(const cue of cues){const last=merged.at(-1);if(last&&last.at===cue.at)last.text=clean([last.text,cue.text].filter(Boolean).join(' / '));else merged.push(cue)}
   return {cues:merged,timed:timed.length>0};
 }
 function at(cues,seconds){let a=0,b=cues.length;while(a<b){const m=(a+b)>>1;if(cues[m].at<=seconds)a=m+1;else b=m}return a-1}
 function words(text){if(!text)return [];try{return [...new Intl.Segmenter(undefined,{granularity:'word'}).segment(text)].filter(x=>x.isWordLike).map(x=>x.segment)}catch{return text.split(/\s+/).filter(Boolean)}}
 function keyword(text){return words(text).sort((a,b)=>Array.from(b).length-Array.from(a).length)[0]||text}
 function project(state,mode,cues,index,options){
   const line=cues[index]?.text||'',key=keyword(line),actual=mode==='random'?(concrete.includes(options.choice)?options.choice:concrete[0]):mode;
   const part=options.subject==='word'?key:options.subject==='track'?state.text:line;
   const result={...state,text:part,subtitle:options.subtitle==='none'?'':options.subtitle==='track'?state.text:state.subtitle};
   // Keep all lyrics out of URL serialization; this state is local to the artwork.
   result.lyricVisual={mode:actual,index,line,word:key,previous:cues.slice(Math.max(0,index-5),Math.max(0,index)).map(x=>x.text),next:cues[index+1]?.text||'',empty:!line,subject:options.subject};
   if(!line&&options.subject!=='track'){result.text='';result.subtitle='';}
   if(actual==='keyword')result.text=key;
   if(actual==='composition'){result.typography='word-spaces';result.layout='editorial-asym'}
   if(actual==='contrast'){result.typography='keyword-weight'}
   if(actual==='silence'&&!line){result.background='plain';result.silhouette='none';}
   if(actual==='fragment'&&part)result.text=Array.from(part).slice(0,Math.max(1,Math.ceil(Array.from(part).length*.6))).join('');
   if(actual==='typography'){result.typography=['wide','gradient','initial','word-density','keyword-weight'][Math.abs(index)%5]}
   return result;
 }
 return {modes,modeIds,concrete,parse,at,words,keyword,project};
})();
