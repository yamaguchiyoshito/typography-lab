'use strict';
(()=>{
 const access=$('getLocalFonts'),status=$('fontAccessStatus'),list=$('localFontList'),picker=$('localFontPicker'),search=$('localFontSearch');
 const selections=new Set();let families=[],pool='standard',busy=false;
 theaterFontPool=(directed=false)=>{
   const standard=(registry?.fonts??[]).map(r=>r[0]).filter(value=>!pairedOnlyFonts.has(value)&&(directed||!directionOnlyFonts.has(value)&&!handOnlyFonts.has(value)));
   const local=[...selections].map(localFontToken).filter(Boolean);
   return pool==='standard'||!local.length?standard:pool==='local'?local:[...new Set([...standard,...local])];
 };
 function updatePool(){
   for(const button of document.querySelectorAll('[data-font-pool]'))button.setAttribute('aria-pressed',String(button.dataset.fontPool===pool));
   $('fontPoolCount').textContent=selections.size+' / '+families.length;
   discardPrefetch();prefetch();
 }
 async function applyFont(family){
   const token=localFontToken(family);
   if(!token||!current||exporting||artDirectionUpdating||musicTextPending||lyricsUpdating||busy)return;
   busy=true;fontUpdating=true;discardPrefetch();
   const rawState={...((musicTimeDriven||audioBgModeActive||lyricsActive)?(current.rawState??current.state):current.state),font:token};
   const state=musicTransform(rawState),g=epoch,previous=current;
   try{
     const bitmap=await requestRender(state,0,true,g);
     if(g!==epoch||current!==previous){bitmap.close();return}
     history.splice(cursor+1).forEach(e=>e.bitmap?.close());
     const entry={state,rawState,bitmap};history.push(entry);cursor=history.length-1;display(entry,false);trim();
   }catch{notify('フォントを適用できませんでした')}
   finally{busy=false;fontUpdating=false;prefetch()}
 }
 function renderList(){
   const query=search.value.trim().toLocaleLowerCase();
   const matches=families.filter(f=>f.toLocaleLowerCase().includes(query));
   list.replaceChildren();
   for(const family of matches.slice(0,120)){
     const row=document.createElement('div'),check=document.createElement('input'),button=document.createElement('button');
     row.className='local-font-row';check.type='checkbox';check.checked=selections.has(family);check.setAttribute('aria-label',family+'をランダム対象にする');
     check.onchange=()=>{check.checked?selections.add(family):selections.delete(family);updatePool()};
     button.type='button';button.textContent=family;button.style.fontFamily=localFontCSS(family);button.title=family+'を適用';button.onclick=()=>applyFont(family);
     row.append(check,button);list.append(row);
   }
   if(matches.length>120){const note=document.createElement('p');note.className='detail';note.textContent='先頭120件を表示。検索で絞り込めます。';list.append(note)}
   if(!matches.length){const note=document.createElement('p');note.className='detail';note.textContent='該当するフォントはありません。';list.append(note)}
   $('fontPoolCount').textContent=selections.size+' / '+families.length;
 }
 async function obtain(){
   if(typeof window.queryLocalFonts!=='function'){status.textContent='このブラウザでは一覧取得に非対応です。フォント名を直接指定できます。';return}
   access.disabled=true;status.textContent='フォントの利用許可を確認中…';
   try{
     const records=await window.queryLocalFonts();
     const names=[...new Set(records.map(r=>r.family).filter(n=>localFontToken(n)))].sort((a,b)=>a.localeCompare(b,'ja'));
     if(!names.length){status.textContent='フォントが見つかりません。名前指定もできます。';return}
     const first=families.length===0;families=names;
     for(const f of [...selections])if(!names.includes(f))selections.delete(f);
     if(first)for(const f of names)selections.add(f);
     if(pool==='standard')pool='local';
     picker.hidden=false;status.textContent=names.length+'書体を取得しました。フォントデータは送信しません。';
     renderList();updatePool();
   }catch{status.textContent='フォント一覧を取得できません。ブラウザの許可を確認するか、名前を直接指定してください。'}
   finally{access.disabled=false}
 }
 access.onclick=obtain;search.oninput=renderList;
 $('fontSelectAll').onclick=()=>{families.forEach(f=>selections.add(f));renderList();updatePool()};
 $('fontSelectNone').onclick=()=>{selections.clear();renderList();updatePool()};
 for(const b of document.querySelectorAll('[data-font-pool]'))b.onclick=()=>{pool=b.dataset.fontPool;updatePool();if(pool!=='standard'&&!families.length)obtain()};
 $('localFontApply').onclick=()=>{
   const family=$('localFontManual').value.trim();if(!localFontToken(family))return;
   if(!families.includes(family)){families.push(family);families.sort((a,b)=>a.localeCompare(b,'ja'))}
   selections.add(family);pool='local';picker.hidden=false;renderList();updatePool();applyFont(family);
   status.textContent='指定した書体を使用します。未インストールの環境では標準書体になります。';
 };
})();
