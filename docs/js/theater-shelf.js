'use strict';
// Films and books say nothing of what is on. The user puts them on a shelf, and
// Theater turns them over one by one: a fourth player beside the three for music.
// The shelf stays in this browser. What is typed leaves it only on 「探す」: an
// ISBN goes to openBD, a film title to TMDB with the user's own free key.
const TheaterShelf=(()=>{
 const byId=id=>document.getElementById(id),tmdb='https://api.themoviedb.org/3/',posters='https://image.tmdb.org/t/p/';
 const keyName='theater-tmdb-key',turnName='theater-shelf-turn',halfYear=180*864e5;
 const say=text=>{byId('shelfStatus').textContent=text};
 const stored=(name,value)=>{try{if(value===undefined)return localStorage.getItem(name)||'';value?localStorage.setItem(name,value):localStorage.removeItem(name)}catch{}return value||''};
 const json=async(url,options)=>{const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000),...options});if(!res.ok)throw Object.assign(Error('HTTP'),{status:res.status});return res.json()};
 const image=async path=>{const res=await fetch(posters+'w780'+path,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error('poster');return res.blob()};

 // --- What is on the shelf ---
 let works=[],at=0,playing=true,since=0,held=0,base=null,opened=null;
 const seconds=()=>+byId('shelfTurn').value||60,now=()=>performance.now()/1000;
 const database=()=>new Promise((done,fail)=>{const r=indexedDB.open('theater-shelf',1);r.onupgradeneeded=()=>r.result.createObjectStore('works',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>done(r.result);r.onerror=()=>fail(r.error)});
 const store=(mode,act)=>new Promise((done,fail)=>{const t=base.transaction('works',mode),r=act(t.objectStore('works'));t.oncomplete=()=>done(r.result);t.onerror=t.onabort=()=>fail(t.error)});
 const open=()=>opened??=(async()=>{try{base=await database();works=await store('readonly',s=>s.getAll())}catch{base=null;say('このブラウザでは棚を保存できません。タブを閉じるまで使えます。')}since=now();list()})();
 const show=i=>{at=works.length?(i+works.length)%works.length:0;since=now();held=0;mark()};
 const thumbs=new Map(),thumb=work=>{if(work.picture&&!thumbs.has(work.id))thumbs.set(work.id,URL.createObjectURL(work.picture));return thumbs.get(work.id)};
 const forget=id=>{if(thumbs.has(id))URL.revokeObjectURL(thumbs.get(id));thumbs.delete(id)};
 const element=(name,options={},...children)=>{const e=Object.assign(document.createElement(name),options);e.append(...children);return e};
 // The address comes last: a browser may ask for the picture as soon as it has one.
 const figure=src=>src?element('img',{referrerPolicy:'no-referrer',loading:'lazy',alt:'',src}):element('i');
 function mark(){[...byId('shelfList').children].forEach((row,i)=>row.firstChild.setAttribute('aria-pressed',String(i===at)))}
 function list(){
   byId('shelfList').replaceChildren(...works.map((work,i)=>element('div',{className:'shelf-row'},
     element('button',{type:'button',onclick:()=>show(i)},figure(thumb(work)),element('span',{},work.title,element('small',{textContent:work.creator}))),
     element('button',{type:'button',className:'text-button',textContent:'外す',ariaLabel:work.title+'を棚から外す',onclick:()=>remove(work)}))));
   byId('shelfCount').textContent=works.length+'点';mark();
 }
 async function remove(work){
   const i=works.indexOf(work);if(i<0)return;works.splice(i,1);forget(work.id);if(i<at)at--;else if(i===at)show(at<works.length?at:0);list();
   if(base)await store('readwrite',s=>s.delete(work.id)).catch(()=>say('棚の変更を保存できませんでした。'));
 }

 // --- The player, as theater-music knows it ---
 const player={
   async now(){
     await open();
     if(!works.length)return {version:1,bridge:4,state:'stopped'};
     // A single work has nothing to make way for.
     while(playing&&now()-since>=seconds()){since+=seconds();if(now()-since>=seconds())since=now();at=(at+1)%works.length;mark()}
     const work=works[at];if(!playing)since=now()-held;
     return {version:1,bridge:4,state:playing?'playing':'paused',id:'shelf:'+work.id,title:work.title,artist:work.creator,position:now()-since,duration:seconds()};
   },
   async artwork(){
     const work=works[at];if(!work?.picture)return {available:false};
     // TMDB lets its pictures be kept for half a year. Then it is asked again.
     if(work.poster&&Date.now()-work.kept>halfYear){work.picture=await image(work.poster);work.kept=Date.now();if(base)await store('readwrite',s=>s.put(work))}
     return {available:true,id:'shelf:'+work.id,title:work.title,artist:work.creator,blob:work.picture};
   },
   async control(command){
     if(command==='pause'){held=now()-since;playing=false}
     else if(command==='play'){since=now()-held;playing=true}
     else show(at+(command==='previous'?-1:1));
     return {ok:true,state:playing?'playing':'paused'};
   }
 };

 // --- Putting a work on it ---
 let draft={},draftUrl=null;
 function picture(blob,more={}){
   if(draftUrl)URL.revokeObjectURL(draftUrl);draft=blob?{picture:blob,...more}:{};draftUrl=blob?URL.createObjectURL(blob):null;
   byId('shelfPreview').hidden=!blob;if(blob)byId('shelfPreview').src=draftUrl;else byId('shelfPreview').removeAttribute('src');byId('shelfFile').value='';
 }
 async function choose(file){
   if(!file||!/^image\/(png|jpeg|webp|gif)$/.test(file.type)||file.size>8*1024*1024){say('PNG・JPEG・WebP・GIF（8MB以下）の画像を選んでください。');return}
   try{(await createImageBitmap(file)).close();picture(file);say('画像を受け取りました。')}catch{say('画像を読み込めません。')}
 }
 async function put(event){
   event.preventDefault();const title=byId('shelfTitle').value.trim(),creator=byId('shelfCreator').value.trim();if(!title)return;
   await open();const work={title,creator,...draft};
   try{work.id=base?await store('readwrite',s=>s.add(work)):Date.now()}catch{say('棚に保存できませんでした。空き容量を確認してください。');return}
   works.push(work);byId('shelfForm').reset();picture(null);byId('shelfFound').replaceChildren();list();show(works.length-1);say('「'+title+'」を棚に置きました。');
 }

 // --- Looking a work up ---
 const isbn=text=>{
   const s=text.normalize('NFKC').replace(/[\s\-‐-―−]/g,'').toUpperCase();if(/^97[89]\d{10}$/.test(s))return s;if(!/^\d{9}[\dX]$/.test(s))return null;
   const head='978'+s.slice(0,9);return head+(10-[...head].reduce((n,d,i)=>n+d*(i%2?3:1),0)%10)%10;
 };
 // 「夏目, 漱石, 1867-1916」 is how a library writes it, not how a cover does.
 const personName=text=>{
   const [family,given]=text.split(',').map(s=>s.trim()).filter(s=>s&&!/^\d{3,4}\??-/.test(s));if(!given)return (family||'').replace(/([^\x00-\x7f])\s+(?=[^\x00-\x7f])/g,'$1');
   return /^[\x00-\u024f]+$/.test(family+given)?given+' '+family:family+(/^[ァ-ヿ]+$/.test(family+given)?'・':'')+given;
 };
 async function findBook(code){
   const book=(await json('https://api.openbd.jp/v1/get?isbn='+code))[0];if(!book?.summary?.title)return null;
   const people=book.onix?.DescriptiveDetail?.Contributor||[],authors=people.filter(p=>p.ContributorRole?.includes('A01'));
   return {title:book.summary.title.split(' = ')[0].trim(),creator:(authors.length?authors:people.slice(0,1)).map(p=>personName(p.PersonName?.content||'')).filter(Boolean).join('、')};
 }
 const ask=(path,query={})=>{const key=stored(keyName),short=/^[0-9a-f]{32}$/i.test(key);return json(tmdb+path+'?'+new URLSearchParams({language:'ja-JP',...query,...(short?{api_key:key}:{})}),short?{}:{headers:{Authorization:'Bearer '+key}})};
 async function takeFilm(film){
   say('監督名とポスターを取得しています…');byId('shelfTitle').value=film.title;byId('shelfCreator').value='';picture(null);
   const [crew,poster]=await Promise.allSettled([ask('movie/'+film.id+'/credits'),film.poster_path?image(film.poster_path):Promise.reject()]);
   if(byId('shelfTitle').value!==film.title)return;
   if(crew.value)byId('shelfCreator').value=crew.value.crew.filter(p=>p.job==='Director').map(p=>film.original_language==='ja'&&p.original_name||p.name).join('、');
   if(poster.value)picture(poster.value,{poster:film.poster_path,kept:Date.now()});
   say(poster.value?'確かめて「棚に置く」を押してください。':'ポスターがありません。画像を指定できます。');
 }
 let search=0;
 async function find(){
   const text=byId('shelfQuery').value.trim(),turn=++search,found=byId('shelfFound');if(!text)return;found.replaceChildren();
   const code=isbn(text);if(!code&&!stored(keyName)){byId('shelfKeyBox').open=true;say('映画を探すには、TMDBの無料キーが必要です。本はISBNで探せます。');return}
   say('探しています…');
   try{
     if(code){const book=await findBook(code);if(turn!==search)return;if(!book){say('このISBNの本が見つかりません。題名を入力してください。');return}byId('shelfTitle').value=book.title;byId('shelfCreator').value=book.creator;picture(null);say('題名と著者を入れました。書影は、表紙の写真か画像を指定してください。');return}
     const films=(await ask('search/movie',{query:text})).results.slice(0,6);if(turn!==search)return;
     found.replaceChildren(...films.map(film=>element('button',{type:'button',onclick:()=>takeFilm(film)},figure(film.poster_path&&posters+'w92'+film.poster_path),element('span',{},film.title,element('small',{textContent:(film.release_date||'').slice(0,4)})))));
     say(films.length?'作品を選んでください。':'見つかりません。別の題名で探してください。');
   }catch(error){if(turn===search)say(error.status===401?'TMDBのキーを確認してください。':'接続できません。時間をおいて試してください。')}
 }

 byId('shelfForm').onsubmit=put;byId('shelfFind').onclick=find;
 byId('shelfQuery').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();find()}};
 byId('shelfFile').onchange=e=>{if(e.target.files[0])choose(e.target.files[0])};
 byId('shelfKey').value=stored(keyName);byId('shelfKey').onchange=e=>{stored(keyName,e.target.value.trim());say(e.target.value.trim()?'キーをこのブラウザに保存しました。':'キーを消しました。')};
 if([...byId('shelfTurn').options].some(o=>o.value===stored(turnName)))byId('shelfTurn').value=stored(turnName);
 byId('shelfTurn').onchange=e=>{stored(turnName,e.target.value);since=now();held=0};
 const shelf=byId('shelf'),visible=()=>shelf.getClientRects().length>0,imageOf=data=>[...(data?.files||[])].find(f=>f.type.startsWith('image/'));
 document.addEventListener('paste',e=>{const file=visible()&&imageOf(e.clipboardData);if(file){e.preventDefault();choose(file)}});
 shelf.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault()});
 shelf.addEventListener('drop',e=>{if(!e.dataTransfer.files.length)return;e.preventDefault();choose(imageOf(e.dataTransfer))});
 return {...player,isbn,personName,open};
})();
