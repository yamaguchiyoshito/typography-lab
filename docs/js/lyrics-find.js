'use strict';
// Timed lyrics for the song which a player reports, from the open database
// LRCLIB. Asked only when the person has switched it on. What is sent is the
// title, the artist and the length; nothing typed into the page.
const LyricsFind=(()=>{
 const base='https://lrclib.net/api/';
 // 'Song - 2011 Remaster' and 'Song (feat. B)' are the same song as 'Song'.
 // A live take, a remix or a cover is not, and keeps its name.
 const extra=/\s*(?:[-–—]\s*(?:\d{4}\s*)?(?:digital(?:ly)?\s*)?(?:re-?master(?:ed)?|リマスター)(?:\s*(?:version|ver\.?|\d{4}))*|[(（\[]\s*(?:feat\.?|ft\.?|with|(?:\d{4}\s*)?(?:digital(?:ly)?\s*)?(?:re-?master(?:ed)?|リマスター))(?![\p{L}])[^)）\]]*[)）\]]|\s(?:feat\.?|ft\.?)\s.+)\s*$/iu;
 const clean=s=>{s=String(s??'').normalize('NFKC').trim();let cut;do{cut=s;s=s.replace(extra,'').trim()||cut}while(s!==cut);return s};
 const plain=s=>clean(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 const sameTitle=(a,b)=>!!plain(a)&&plain(a)===plain(b);
 const sameArtist=(a,b)=>{const x=plain(a),y=plain(b);return x===y&&!!x||x.length>1&&y.length>1&&(x.includes(y)||y.includes(x))};
 const timed=v=>typeof v?.syncedLyrics==='string'&&v.syncedLyrics.length<2e5&&/\[\d+:\d/.test(v.syncedLyrics);
 const near=15;
 async function ask(path,query,signal){
  const res=await fetch(base+path+'?'+new URLSearchParams(query),{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'default',signal});
  if(res.status===404)return null;if(!res.ok)throw Error('lyrics HTTP');return res.json();
 }
 // → {text,gap}: gap is how many seconds the two lengths differ; {instrumental}
 // or null. Wrong lyrics are worse than none, so all three have to agree.
 async function find({title,artist,duration},signal){
  title=String(title??'').trim();artist=String(artist??'').trim();
  if(!title||!artist||!(duration>=1&&duration<=3600))return null;
  const gap=v=>Number.isFinite(v?.duration)?Math.abs(v.duration-duration):Infinity;
  const right=v=>v&&sameTitle(v.trackName,title)&&sameArtist(v.artistName,artist)&&gap(v)<=near,one=v=>({text:v.syncedLyrics,gap:gap(v)});
  const exact=await ask('get',{track_name:title,artist_name:artist,duration:Math.round(duration)},signal);
  if(right(exact)&&timed(exact))return one(exact);
  const list=await ask('search',{track_name:clean(title),artist_name:clean(artist)},signal),all=(Array.isArray(list)?list:[]).filter(right).sort((a,b)=>gap(a)-gap(b));
  const best=all.find(timed);if(best)return one(best);
  return right(exact)&&exact.instrumental===true||all.some(v=>v.instrumental===true&&gap(v)<=3)?{instrumental:true}:null;
 }
 return {find,clean,sameTitle,sameArtist};
})();
