// Films and books from a shelf in the browser: what is sent and when, portrait
// pictures kept whole, turning over, and the shelf after a reload.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const context=await browser.newContext({viewport:{width:1100,height:1150}}),p=await context.newPage(),errors=[],asked=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',docs=path.resolve(__dirname,'../../docs'),headers={'access-control-allow-origin':site,'access-control-allow-headers':'authorization'};
 await context.route('**',route=>{const url=route.request().url();if(!/^(data|blob):/.test(url)&&!url.startsWith(prefix))asked.push('elsewhere '+url);return route.fallback()});
 await p.route(prefix+'**',route=>{const file=path.resolve(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return file.startsWith(docs+path.sep)&&fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404})});
 const note=route=>{const r=route.request(),u=new URL(r.url());asked.push(u.host+u.pathname+decodeURIComponent(u.search));assert(!r.headers().referer&&!r.headers().cookie);return [u,r.headers().authorization]};
 const book=(title,...people)=>[{summary:{title},onix:{DescriptiveDetail:{Contributor:people.map(([name,role])=>({PersonName:{content:name},...(role?{ContributorRole:[role]}:{})}))}}}];
 const books={'9784101010014':book('架空の猫 = An Imaginary Cat',['架空, 漱石, 1867-1916'],['翻訳, 太郎']),'9784000000017':book('海の本',['青木 一郎','A01'],['Smith, Jane','A01'],['絵 花子','A12'])};
 await p.route('https://api.openbd.jp/**',route=>{const [u]=note(route);return route.fulfill({json:books[u.searchParams.get('isbn')]||[null],headers})});
 let poster,key='';await p.route('https://api.themoviedb.org/**',route=>{
  if(route.request().method()==='OPTIONS'){return route.fulfill({status:204,headers})}const [u,auth]=note(route);if((auth||u.searchParams.get('api_key'))!==key)return route.fulfill({status:401,json:{},headers});
  if(u.pathname==='/3/search/movie')return route.fulfill({json:{results:[{id:7,title:'夜を渡る風',release_date:'2019-04-01',poster_path:'/a.jpg',original_language:'ja'},{id:8,title:'夜の続き',release_date:'',poster_path:null,original_language:'fr'}]},headers});
  return route.fulfill({json:{crew:[{job:'Director',name:'Kaku Kantoku',original_name:'架空監督'},{job:'Writer',name:'X'}]},headers})});
 await p.route('https://image.tmdb.org/**',route=>{note(route);return route.fulfill({contentType:'image/png',body:poster,headers})});
 const start=async()=>{await p.goto(prefix+'theater.html?tech=1285#text=秘密の下書き&axes=font&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);await p.click('#musicSettings')};await start();
 const draw=(w,h,a,b)=>p.evaluate(([w,h,a,b])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;x.fillRect(w*.25,h*.3,w*.5,h*.3);return c.toDataURL().split(',')[1]},[w,h,a,b]).then(s=>Buffer.from(s,'base64'));
 poster=await draw(780,1170,'#f2c500','#b3261e');const cover=await draw(520,740,'#16324f','#e0a030');
 const says=text=>p.waitForFunction(text=>document.querySelector('#shelfStatus').textContent.includes(text),text),shown=text=>p.waitForFunction(text=>current.state.text===text&&!musicTextPending,text,{timeout:20000});
 const rules=await p.evaluate(()=>[['夏目, 漱石, 1867-1916','夏目漱石'],['ワン, チャイ','ワン・チャイ'],['Rubin, Jay, 1941-','Jay Rubin'],['村上 春樹','村上春樹'],['劉, 慈欣, 1963-','劉慈欣'],['Plato','Plato']].filter(([a,b])=>TheaterShelf.personName(a)!==b).concat([['978-4-10-101001-4','9784101010014'],['4101010013','9784101010014'],['９７８４１０１０１００１４','9784101010014'],['2001年宇宙の旅',null],['1917',null]].filter(([a,b])=>TheaterShelf.isbn(a)!==b)));assert.deepEqual(rules,[]);

 // An empty shelf waits; nothing has been sent, and there is no music connection.
 await p.click('#sourceShelf');await p.waitForFunction(()=>document.querySelector('#musicStatus').textContent.includes('棚に映画か本を'));assert(await p.locator('#musicSetup').isHidden());
 // By hand, with a picture from the clipboard.
 await p.fill('#shelfTitle','手で置いた本');await p.fill('#shelfCreator','ある著者');
 await p.evaluate(data=>{const t=new DataTransfer();t.items.add(new File([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],'x.png',{type:'image/png'}));document.dispatchEvent(new ClipboardEvent('paste',{clipboardData:t,bubbles:true,cancelable:true}))},cover.toString('base64'));
 await p.waitForSelector('#shelfPreview:visible');await p.click('#shelfForm [type=submit]');await shown('手で置いた本');
 const state=()=>p.evaluate(()=>({...current.state}));let s=await state();assert.equal(s.subtitle,'ある著者');assert(/^[a-z]+\.\d+\.520x740$/.test(s.jacketLayout),'the picture comes with its work: '+s.jacketLayout);assert(s.jacketBack>0);assert.deepEqual(asked,[]);

 // A book by its number. The cover stays the user's own.
 await p.fill('#shelfQuery','978-4-10-101001-4');await p.press('#shelfQuery','Enter');await says('題名と著者を入れました');assert.deepEqual([await p.inputValue('#shelfTitle'),await p.inputValue('#shelfCreator')],['架空の猫','架空漱石']);
 await p.fill('#shelfQuery','9784000000017');await p.click('#shelfFind');await p.waitForFunction(()=>document.querySelector('#shelfCreator').value==='青木一郎、Jane Smith');
 await p.fill('#shelfQuery','9784000000000');await p.click('#shelfFind');await says('見つかりません');assert.deepEqual(asked,['9784101010014','9784000000017','9784000000000'].map(n=>'api.openbd.jp/v1/get?isbn='+n));
 await p.click('#shelfForm [type=submit]');await shown('海の本');s=await state();assert(!s.jacketBack&&!s.jacketLayout,'a work without a picture is type alone');

 // A film: no key, a wrong one, and both kinds of key.
 asked.length=0;await p.fill('#shelfQuery','夜');await p.click('#shelfFind');await says('無料キーが必要');assert.deepEqual(asked,[]);
 const give=async k=>{await p.fill('#shelfKey',k);await p.press('#shelfKey','Tab')};key='0123456789abcdef0123456789abcdef';await give('wrong');await p.click('#shelfFind');await says('キーを確認');
 await give(key);await p.click('#shelfFind');await p.waitForSelector('#shelfFound button');asked.length=0;key='Bearer token.of.reading';await give('token.of.reading');await p.click('#shelfFind');await says('作品を選んで');
 assert.deepEqual(await p.locator('#shelfFound button').evaluateAll(b=>b.map(v=>v.textContent)),['夜を渡る風2019','夜の続き']);
 await p.locator('#shelfFound button').first().click();await says('確かめて');assert.deepEqual([await p.inputValue('#shelfTitle'),await p.inputValue('#shelfCreator')],['夜を渡る風','架空監督']);
 assert(asked.some(a=>a==='api.themoviedb.org/3/search/movie?language=ja-JP&query=夜')&&asked.some(a=>a==='image.tmdb.org/t/p/w780/a.jpg')&&!asked.some(a=>/elsewhere|token|秘密/.test(a)),asked.join());
 await p.click('#shelfForm [type=submit]');await shown('夜を渡る風');asked.length=0;
 // Whole and undistorted. Type is measured with another ink.
 await p.click('[data-album-bg=image-plate]');await p.waitForFunction(()=>/^plate\.\d+\.780x1170$/.test(current.state.jacketLayout)&&!musicTextPending);assert(await p.locator('[data-album-bg=image-sleeve]').isHidden());
 const size=await p.evaluate(async()=>{const b=await requestRender({...current.state,ink:'#ffffff',bg:'#101522',spots:undefined},0,true),c=imageCanvas(b),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;b.close();let l=1e9,r=0,t=1e9,e=0;for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-242)<9&&Math.abs(d[i+1]-197)<9&&d[i+2]<22){const x=i/4%c.width,y=Math.floor(i/4/c.width);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);e=Math.max(e,y)}return (r-l+1)/(e-t+1)});
 assert(Math.abs(size-2/3)<.02,'whole picture '+size);
 if(process.env.SHOW){await p.evaluate(()=>document.querySelector('#musicPanel .panel-content').scrollTo(0,0));await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOW})}

 // The same buttons as for a player; a row of the shelf shows its work.
 const toggle=p.locator('#musicPlayPause');assert.equal(await toggle.getAttribute('aria-label'),'作品の棚 一時停止');await p.click('#musicNext');await shown('手で置いた本');await p.click('#musicPrev');await shown('夜を渡る風');
 await p.locator('#shelfList button').nth(2).click();await shown('海の本');
 // It turns by itself, not while it is paused.
 await p.evaluate(()=>{document.querySelector('#shelfTurn').options[0].value='4'});await toggle.click();await p.waitForFunction(()=>document.querySelector('#musicPlayPause').ariaLabel==='作品の棚 再生');await p.selectOption('#shelfTurn','4');await p.waitForTimeout(5500);assert.equal((await state()).text,'海の本');
 await toggle.click();await shown('夜を渡る風');await shown('手で置いた本');await p.selectOption('#shelfTurn','600');

 // No picture, key or address in the link. The shelf is there again next time.
 const link=decodeURIComponent(await p.evaluate(()=>theaterUrl()));assert(!/tmdb|token|blob|a\.jpg|data:/.test(link));
 await p.click('#sourceManual');assert(await p.locator('#shelf').isHidden());await start();await p.click('#sourceShelf');await shown('手で置いた本');assert.equal(await p.locator('#shelfList .shelf-row').count(),3);assert.equal(await p.inputValue('#shelfTurn'),'600');assert.deepEqual(asked,[]);
 // Taken off, and gone from the store as well. Back in music the choice is its own.
 await p.locator('#shelfList .text-button').first().click();await shown('海の本');await p.waitForFunction(()=>document.querySelector('#shelfCount').textContent==='2点');
 assert.equal(await p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('theater-shelf');q.onsuccess=()=>{const g=q.result.transaction('works').objectStore('works').getAll();g.onsuccess=()=>r(g.result.map(w=>w.title).join())}})),'海の本,夜を渡る風');
 await p.click('#sourceManual');assert.equal(await p.locator('[data-album-bg=off]').getAttribute('aria-pressed'),'true');
 // A poster half a year old is fetched anew, without a word of the user's.
 await p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('theater-shelf');q.onsuccess=()=>{const t=q.result.transaction('works','readwrite'),o=t.objectStore('works'),g=o.getAll();g.onsuccess=()=>{const w=g.result.find(w=>w.poster);w.kept-=200*864e5;o.put(w)};t.oncomplete=r}}));
 await start();await p.click('#sourceShelf');await shown('海の本');await p.click('#musicNext');await shown('夜を渡る風');assert.deepEqual(asked,['image.tmdb.org/t/p/w780/a.jpg']);assert((await state()).jacketBack>0);
 await p.setViewportSize({width:360,height:740});assert.equal(await p.evaluate(()=>{const c=document.querySelector('#musicPanel .panel-content');return c.scrollWidth>c.clientWidth}),false);
 if(process.env.SHOW){await p.evaluate(()=>document.querySelector('#musicPanel .panel-content').scrollTo(0,0));await p.screenshot({path:process.env.SHOW.replace('.png','-m.png')})}
 assert.deepEqual(errors,[]);console.log('Shelf: by hand, ISBN, film search with both keys, portrait pictures whole, turning, transport, reload, removal, renewal and privacy passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
