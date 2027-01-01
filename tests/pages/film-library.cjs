const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const home=pathToFileURL(path.resolve(__dirname,'../../docs/index.html')).href;
const library=new URL('./art-direction/index.html',home).href;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:860},offline:true});
  const errors=[],requests=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
  const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url());
  const cards=n=>page.waitForFunction(count=>!document.querySelector('#browse').hidden && document.querySelectorAll('#grid a.card').length===count,n);
  await page.goto(home);
  await page.locator('a[href="./art-direction/"]').first().waitFor();
  await page.goto(library);
  await cards(748);await fits();
  assert.match(await page.innerText('.stats'),/748 方向.*797 作品.*820 図版/);
  assert.equal(await page.locator('.bar a[href="./timeline.html"]').count(),1);
  await page.click('[data-edition="1"]');await cards(12);
  assert.equal(new URL(page.url()).hash,'#71-82');
  await page.click('[data-mode="works"]');await cards(25);
  assert.equal(new URL(page.url()).hash,'#works-71-82');
  await page.click('[data-mode="directions"]');
  await page.click('[data-group=""]');await cards(748);
  const additions=page.locator('button[data-edition="2"]');
  const directionLinks=()=>page.locator('#grid a.card').evaluateAll(list=>list.map(a=>a.hash).sort());
  const directionRange=(first,n=12)=>Array.from({length:n},(_,i)=>'#'+(first+i)).sort();
  const editionWorks={};
  const compared=page.locator('#comparison-images img');
  const workEntries=()=>page.locator('#grid a.card').evaluateAll(list=>list.map(a=>[
   a.hash,{title:a.querySelector('h2').textContent,image:a.querySelector('img').src}
  ]));
  for(const [edition,start,selected,title,theme] of [
   [3,95,103,'One Time','時間の見せ方'],
   [4,107,114,'need help','視点と放送']
  ]){
   const range=start+'-'+(start+11);
   const button=page.locator('button[data-edition="'+edition+'"]');
   const links=directionRange(start);
   await page.selectOption('#theme',{label:theme});await cards(3);
   assert.deepEqual(await directionLinks(),directionRange(start+6,3));
   await button.click();await cards(12);
   assert.equal(await page.inputValue('#theme'),'');
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   assert.equal(new URL(page.url()).hash,'#'+range);
   assert.deepEqual(await directionLinks(),links);
   await page.click('[data-mode="works"]');await cards(24);
   assert.equal(new URL(page.url()).hash,'#works-'+range);
   await page.reload();await cards(24);
   const entries=await workEntries();
   assert.deepEqual(entries.map(([key])=>key).sort(),links.flatMap(hash=>[hash+'/1',hash+'/2']).sort());
   Object.assign(editionWorks,Object.fromEntries(entries));
   const key='#'+selected;
   await page.click('#grid .card[href="'+key+'/2"]');
   await page.waitForSelector('#work-2.selected');
   assert.equal(await page.innerText('#work-2 h2'),title);
   await page.click('#compare');
   assert.deepEqual(await compared.evaluateAll(list=>list.map(i=>i.src)),[1,2].map(n=>editionWorks[key+'/'+n].image));
   assert.equal(await page.innerText('#comparison-note'),await page.innerText('.reading div:last-child p'));
   await page.keyboard.press('Escape');
   await page.click('#detail .back');await cards(24);
   assert.equal(new URL(page.url()).hash,'#works-'+range);
   await page.click('[data-mode="directions"]');await cards(12);
   await button.click();await cards(748);
   assert.equal(await button.getAttribute('aria-pressed'),'false');
  }
  // Editions 5 and 6 compare different directions. Each work still has exactly one owner.
  const partners=new Map();
  for(const [theme,pairs] of [
   ['街と群れ',[[119,216],[153,213],[169,157],[194,205],[144,183]]],
   ['移動と足場',[[122,195],[151,203],[165,199],[197,201],[145,190]]],
   ['視線と距離',[[127,154],[150,196],[152,200],[156,187],[185,189]]],
   ['色と表面',[[121,158],[132,176],[191,159],[142,188],[123,147]]],
   ['時間と記憶',[[172,214],[167,138],[155,204],[174,186],[130,134]]],
   ['役割と権力',[[124,162],[126,141],[171,182],[179,208],[136,218]]],
   ['身体の分け方',[[128,178],[139,202],[140,192],[125,215],[164,217]]],
   ['放送と舞台裏',[[120,168],[129,161],[135,209],[163,212],[177,207]]],
   ['物語を置く場所',[[133,149],[137,181],[143,206],[170,184],[166,211]]],
   ['見立てと接続',[[131,198],[173,180],[160,210],[148,175],[193,146]]],
   ['群れの動き',[[229,230],[268,286],[235,272],[306,316],[315,299]]],
   ['乗り物と重力',[[219,308],[236,307],[233,258],[275,318],[261,309]]],
   ['顔の境界',[[241,278],[242,281],[243,294],[234,285],[231,252]]],
   ['役を交換する',[[226,280],[271,297],[262,232],[264,296],[298,220]]],
   ['距離の測り方',[[221,293],[257,282],[302,225],[305,292],[270,317]]],
   ['画面の向こう',[[223,239],[227,288],[303,254],[311,313],[312,295]]],
   ['家族と記憶',[[224,276],[249,301],[251,240],[247,290],[253,260]]],
   ['街と色',[[246,277],[263,300],[267,269],[238,279],[255,248]]],
   ['価値と見立て',[[250,259],[265,287],[289,222],[283,245],[237,304]]],
   ['見せ場を待つ',[[228,256],[244,284],[273,274],[266,314],[291,310]]]
  ]){
   await page.selectOption('#theme',{label:theme});await cards(10);
   assert.deepEqual(await directionLinks(),pairs.flat().map(id=>'#'+id).sort());
   for(const [a,b] of pairs){partners.set(a,b);partners.set(b,a)}
  }
  assert.equal(partners.size,200);
  const fifth=page.locator('button[data-edition="5"]');
  await fifth.click();await cards(100);
  assert.equal(new URL(page.url()).hash,'#119-218');
  await page.reload();await cards(100);
  assert.equal(await fifth.getAttribute('aria-pressed'),'true');
  assert.deepEqual(await directionLinks(),directionRange(119,100));
  await page.click('[data-mode="works"]');await cards(100);
  assert.equal(new URL(page.url()).hash,'#works-119-218');
  await page.reload();await cards(100);
  const entries=await workEntries();
  assert.deepEqual(entries.map(([key])=>key).sort(),directionRange(119,100).map(hash=>hash+'/1'));
  Object.assign(editionWorks,Object.fromEntries(entries));
  await page.fill('#search','Jeshi 3210');await cards(1);
  await page.click('#grid .card[href="#214/1"]');
  await page.waitForSelector('#work-1.selected');
  assert.equal(await page.innerText('#work-1 h2'),'3210');
  assert.equal(await page.getAttribute('#work-1 a.mv','href'),'https://www.youtube.com/watch?v=zesWPYv-wbE');
  await page.click('#compare');
  assert.deepEqual(await compared.evaluateAll(list=>list.map(i=>i.src)),[214,172].map(n=>editionWorks['#'+n+'/1'].image));
  await page.keyboard.press('Escape');
  await page.click('#detail .back');await cards(1);
  assert.equal(new URL(page.url()).hash,'#works-119-218');
  assert.equal(await page.inputValue('#search'),'Jeshi 3210');
  await page.click('#reset');await cards(797);
  await page.fill('#search','１５０');await cards(1);
  assert.deepEqual(await directionLinks(),['#150/1']);
  await page.fill('#search','#212');await cards(1);
  assert.deepEqual(await directionLinks(),['#212/1']);
  await page.click('#reset');
  await page.click('[data-mode="pairs"]');
  assert.equal(new URL(page.url()).hash,'#pairs');
  await page.reload();
  const pairs=page.locator('#grid .pair');
  assert.equal(await pairs.count(),600);
  const pairIds=()=>pairs.evaluateAll(list=>list.map(p=>[...p.querySelectorAll('a')].map(a=>Number(a.hash.slice(1)))));
  const grouped=await pairIds();
  const originalPairs=grouped.filter(([a])=>a<319);
  assert.equal(originalPairs.length,100);
  assert.equal(new Set(originalPairs.flat()).size,200);
  for(const [a,b] of originalPairs)assert.equal(partners.get(a),b);

  // Each new direction compares its own work to one older direction. Older
  // partners can appear multiple times but keep their original comparisons.
  const seventh=page.locator('button[data-edition="7"]');
  await seventh.click();
  assert.equal(new URL(page.url()).hash,'#pairs-319-818');
  await page.reload();
  assert.equal(await pairs.count(),500);
  const crossPairs=await pairIds();
  assert.deepEqual(crossPairs.map(([id])=>'#'+id).sort(),directionRange(319,500));
  assert.deepEqual(crossPairs,grouped.filter(([a])=>a>=319));
  const earlierPartner=new Map(crossPairs);
  assert.equal(earlierPartner.get(325),132);
  for(const [id,near] of crossPairs)assert(near>=71&&near<=318,'Unexpected comparison #'+id);
  const topics=await page.locator('#theme optgroup[data-edition="7"] option').allTextContents();
  assert.equal(new Set(topics).size,16);
  await page.selectOption('#theme',{label:'家族・記憶'});
  assert.equal(await pairs.count(),32);
  await page.selectOption('#theme',{label:'舞台・振付'});
  assert.equal(await pairs.count(),23);
  await page.fill('#search','XG Depends');
  assert.deepEqual(await pairIds(),[[325,132]]);
  await pairs.locator('button').click();
  assert.deepEqual(await compared.evaluateAll(list=>list.map(i=>i.getAttribute('src'))),
   ['images/325-0-0.webp','images/132-0-0.webp']);
  await page.keyboard.press('Escape');
  await page.click('#reset');
  await page.click('[data-mode="directions"]');
  await seventh.click();await cards(500);await fits();
  assert.equal(new URL(page.url()).hash,'#319-818');
  await page.reload();await cards(500);
  assert.deepEqual(await directionLinks(),directionRange(319,500));
  await page.click('[data-mode="works"]');await cards(500);
  assert.equal(new URL(page.url()).hash,'#works-319-818');
  await page.reload();await cards(500);
  const latest=await workEntries();
  assert.deepEqual(latest.map(([hash])=>hash).sort(),directionRange(319,500).map(hash=>hash+'/1'));
  Object.assign(editionWorks,Object.fromEntries(latest));
  await page.fill('#search','#325');await cards(1);
  await page.click('#grid .card[href="#325/1"]');
  await page.waitForSelector('#work-1.selected');
  assert.equal(await page.innerText('#work-1 h2'),'Depends');
  assert.equal(await page.getAttribute('#work-1 a.mv','href'),'https://www.youtube.com/watch?v=ftDNJhhJ22k');
  assert.equal(await page.locator('#work-1 a[href="./timeline.html#325"]').count(),1);
  await page.click('#detail .back');await cards(1);
  assert.equal(new URL(page.url()).hash,'#works-319-818');
  await page.click('#reset');
  await page.click('[data-mode="pairs"]');
  assert.equal(await pairs.count(),600);
  // Range links retain the comparison scope across tabs, refresh and detail pages.
  for(const [edition,range] of [[5,'119-218'],[6,'219-318']]){
   await page.click('button[data-edition="'+edition+'"]');
   assert.equal(new URL(page.url()).hash,'#pairs-'+range);
   await page.reload();
   assert.equal(await pairs.count(),50);
   assert.equal(await page.isVisible('button[data-edition="4"]'),false);
  }
  await page.click('[data-mode="directions"]');await cards(100);
  assert.deepEqual(await directionLinks(),directionRange(219,100));
  assert.equal(new URL(page.url()).hash,'#219-318');
  await page.click('[data-mode="works"]');await cards(100);
  assert.equal(new URL(page.url()).hash,'#works-219-318');
  await page.reload();await cards(100);
  const newest=await workEntries();
  assert.deepEqual(newest.map(([key])=>key).sort(),directionRange(219,100).map(hash=>hash+'/1'));
  Object.assign(editionWorks,Object.fromEntries(newest));
  await page.click('[data-mode="pairs"]');
  assert.equal(new URL(page.url()).hash,'#pairs-219-318');
  await page.selectOption('#theme',{label:'乗り物と重力'});
  assert.equal(await pairs.count(),5);
  await page.fill('#search','Protein');
  assert.equal(await pairs.count(),1);
  await page.click('[data-pair="59"]');
  assert.deepEqual(await compared.evaluateAll(list=>list.map(i=>i.src)),[275,318].map(n=>editionWorks['#'+n+'/1'].image));
  await page.click('#comparison a[href="#318"]');
  await page.waitForSelector('#work-1 h2 a[href="#318/1"]');
  assert.equal(await page.getAttribute('.related a','href'),'#210');
  await page.click('#detail .back');await pairs.first().waitFor();
  assert.equal(new URL(page.url()).hash,'#pairs-219-318');
  assert.equal(await pairs.count(),1);
  assert.equal(await page.inputValue('#theme'),'乗り物と重力');
  await page.click('#reset');
  await page.selectOption('#theme',{label:'時間と記憶'});
  assert.equal(await pairs.count(),5);
  await page.fill('#search','Francois Jeshi');
  assert.equal(await pairs.count(),1);
  await page.click('[data-pair="21"]');
  assert.deepEqual(await compared.evaluateAll(list=>list.map(i=>i.src)),[172,214].map(n=>editionWorks['#'+n+'/1'].image));
  await page.click('#comparison a[href="#214"]');
  await page.waitForSelector('#work-1 h2 a[href="#214/1"]');
  await page.click('#detail .back');await pairs.first().waitFor();
  assert.equal(await pairs.count(),1);
  assert.equal(await page.inputValue('#theme'),'時間と記憶');
  await page.click('#reset');
  await page.click('[data-mode="directions"]');await cards(748);
  await page.click('[data-edition="4"]');
  await page.click('[data-mode="works"]');await cards(24);
  await page.fill('#search','After The Storm');await cards(1);
  assert.deepEqual(await directionLinks(),['#108/2']);
  await page.click('#grid .card[href="#108/2"]');
  await page.click('#work-2.selected .credits a.name');
  await cards(2);
  assert.equal(await page.inputValue('#director'),'Nadia Lee Cohen');
  assert.equal(await page.inputValue('#search'),'');
  assert.deepEqual(await directionLinks(),['#108/2','#179/1']);
  await page.click('#reset');await cards(797);
  await page.click('[data-mode="directions"]');await cards(748);

  // Older edition links should still point to the same collection after a new release.
  await additions.click();await cards(12);
  assert.equal(await additions.getAttribute('aria-pressed'),'true');
  assert.equal(new URL(page.url()).hash,'#new');
  assert.deepEqual(await directionLinks(),directionRange(83));
  await page.click('[data-mode="works"]');await cards(24);
  assert.equal(new URL(page.url()).hash,'#works-new');
  await page.reload();await cards(24);
  assert.equal(await additions.getAttribute('aria-pressed'),'true');
  await page.fill('#search','堀田英仁');await cards(2);
  assert.deepEqual(await directionLinks(),['#89/1','#89/2']);
  await page.click('[data-mode="directions"]');await cards(1);
  await page.click('#grid .card[href="#89"]');
  await page.click('#detail .related a[href="#72"]');
  await page.waitForSelector('#detail .work');
  assert.equal(new URL(page.url()).hash,'#72');

  await page.goto('about:blank');
  await page.goto(library+'#new');await cards(12);
  await additions.click();await cards(748);
  assert.equal(await additions.getAttribute('aria-pressed'),'false');
  await page.selectOption('#theme',{label:'記録とフィクション'});await cards(3);
  assert.deepEqual(await directionLinks(),['#92','#93','#94']);
  await page.fill('#search','Creepy Nuts');await cards(1);
  assert.deepEqual(await directionLinks(),['#93']);
  await page.click('#reset');await cards(748);
  await page.selectOption('#theme',{label:'人の集まり方'});await cards(3);
  await page.fill('#search','zzz-none');await cards(0);assert(await page.isVisible('#none'));
  await page.click('#reset');await cards(748);
  await page.selectOption('#director',{label:'Hiro Murai'});
  await cards(9);
  assert.deepEqual(await directionLinks(),['#156','#252','#254','#273','#487','#497','#503','#510','#71']);
  await page.click('#reset');await cards(748);
  await page.click('[data-mode="works"]');await cards(797);
  await page.fill('#search','Doechii');await cards(5);
  assert.deepEqual(await directionLinks(),['#343/1','#776/1','#785/1','#81/1','#81/2']);
  await page.click('[data-mode="directions"]');await cards(4);
  await page.locator('#grid .card[href="#81"]').click();
  await page.waitForSelector('#detail .work');
  assert.equal(await page.locator('#detail .work').count(),2);
  const shots=page.locator('#detail button.shot');
  assert.equal(await shots.count(),6);
  await fits();
  await page.setViewportSize({width:375,height:790});
  await fits();
  await shots.first().click();
  const viewer=page.locator('dialog#viewer');
  await viewer.waitFor();
  const current=()=>viewer.locator('img').first().evaluate(async img=>{await img.decode();return img.src});
  const first=await current();
  await page.keyboard.press('ArrowRight');
  assert.notEqual(await current(),first);
  await page.keyboard.press('ArrowLeft');
  assert.equal(await current(),first);
  await fits();
  await page.keyboard.press('Escape');
  await viewer.waitFor({state:'hidden'});
  await page.locator('#detail .back').first().click();
  await cards(4);
  assert.equal(await page.inputValue('#search'),'Doechii');
  await fits();

  await page.goto('about:blank');
  await page.goto(library+'#95-106');await cards(12);await fits();
  assert.deepEqual(await directionLinks(),directionRange(95));
  await page.click('[data-group=""]');await cards(748);
  await page.selectOption('#theme',{label:'身体の輪郭'});await cards(3);
  assert.deepEqual(await directionLinks(),['#95','#96','#97']);
  await page.goto('about:blank');
  await page.goto(library+'#103/2');await page.waitForSelector('#work-2.selected');
  assert.equal(await page.innerText('#work-2 h2'),'One Time');
  assert.equal(await page.getAttribute('#work-2 a.mv','href'),'https://www.youtube.com/watch?v=RrI-3vt5VnE');
  await fits();

  await page.goto('about:blank');
  await page.goto(library+'#107-118');await cards(12);await fits();
  assert.deepEqual(await directionLinks(),directionRange(107));
  for(const [offset,theme] of ['人と自然','席と役割','視点と放送','手で作る映像'].entries()){
   await page.selectOption('#theme',{label:theme});await cards(3);
   assert.deepEqual(await directionLinks(),directionRange(107+3*offset,3));
  }

  const images=new Set(),videos=new Set(),firstFrames=new Map();
  const imageRoot=new URL('images/',library).href;
  await page.goto('about:blank');
  await page.goto(library+'#119-218');await cards(100);await fits();
  await page.goto(library+'#219-318');await cards(100);await fits();
  for(let id=71;id<=318;id++){
   // Exercise fresh bookmarks and also navigate between studies without a reload.
   if(id<=119 || id===218 || id===219 || id===318)await page.goto('about:blank');
   await page.goto(library+'#'+id);
   await page.waitForSelector('#work-1 h2 a[href="#'+id+'/1"]');
   const works=page.locator('#detail .work');
   assert.equal(await works.count(),id>=119?1:id===82?3:2);
   if(id>=119){
    const comparison=await page.evaluate(async()=>{
     document.querySelector('#compare').click();
     const dialog=document.querySelector('#comparison[open]');
     const imgs=[...dialog.querySelectorAll('#comparison-images img')];
     await Promise.all(imgs.map(img=>img.decode()));
     const note=dialog.querySelector('#comparison-note').textContent;
     const reading=document.querySelector('.reading div:last-child p').textContent;
     dialog.close();
     return {urls:imgs.map(img=>img.src),note,reading};
    });
    assert.deepEqual(comparison.urls,[id,partners.get(id)].map(n=>editionWorks['#'+n+'/1'].image));
    assert(comparison.note.trim().length>0);
    assert.equal(comparison.note,comparison.reading);
   }
   if(id===82 || id===95 || id===118){
    await page.click('#compare');
    assert.equal(await compared.count(),await works.count());
    await fits();
    await page.click('#comparison form button');
   }
   if(id>=83){
    const related=await page.locator('#detail .related a').first().getAttribute('href');
    const firstInEdition=id>=219?219:id>=119?119:71+12*Math.floor((id-71)/12);
    assert(directionRange(71,firstInEdition-71).includes(related),'Invalid related direction in #'+id);
   }
   for(const [index,work] of (await works.all()).entries()){
    const uid=id+(index?'.'+(index+1):'');
    assert.equal(await work.locator('a[href="./timeline.html#'+uid+'"]').count(),1);
    const video=await work.locator('a.mv').getAttribute('href');
    if(id===87&&index===1)assert.equal(video,'https://vimeo.com/1113239221');
    else assert.match(video,/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    videos.add(video);
    const urls=await work.locator('button.shot img').evaluateAll(async list=>{
     await Promise.all(list.map(img=>{img.loading='eager';return img.decode()}));
     return list.map(img=>img.src);
    });
    assert(urls.length>0,'Missing image in #'+id);
    if(index===0)firstFrames.set(id,urls[0]);
    if(id>=83)assert.equal(urls.length,1);
    if(id>=95){
     const hash='#'+id+'/'+(index+1);
     assert.equal(await work.locator('h2 a').getAttribute('href'),hash);
     assert.deepEqual(editionWorks[hash],{title:await work.locator('h2').textContent(),image:urls[0]});
     assert.equal(urls[0],imageRoot+id+'-'+index+'-0.webp');
     if(id===300)assert.match(await work.locator('.proof').textContent(),/公式MVの説明欄/);
     else assert.match(await work.locator('.proof a').getAttribute('href'),/^https:\/\//);
     assert.match(await work.locator('.links span a').getAttribute('href'),/^https:\/\//);
    }
    for(const url of urls){
     assert(url.startsWith(imageRoot),'Non-local image in #'+id);
     assert(!images.has(url),'Duplicate image in #'+id);
     images.add(url);
    }
   }
   const urls=await page.locator('#detail .shot img').evaluateAll(list=>list.map(img=>img.src));
   await page.locator('#detail .shot').first().click();
   assert.equal(await viewer.locator('#left').isVisible(),urls.length>1);
   assert.equal(await viewer.locator('#right').isVisible(),urls.length>1);
   for(const url of urls){
    assert.equal(await current(),url);
    assert.match(await viewer.locator('#original').getAttribute('href'),/^https:\/\//);
    await page.keyboard.press('ArrowRight');
   }
   assert.equal(await current(),urls[0]);
   await page.keyboard.press('Escape');
   await fits();
  }
  assert.equal(images.size,320);
  assert.equal(videos.size,297);

  // Run all 500 routes inside Chromium to avoid a browser round trip per
  // assertion. Dispatch hashchange explicitly so no history entries are left.
  await page.goto('about:blank');
  await page.goto(library+'#319-818');await cards(500);await fits();
  const batch=await page.evaluate(async()=>{
   const results=[];
   for(let id=319;id<=818;id++){
    history.replaceState(null,'','#'+id+'/1');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    const detail=document.querySelector('#detail');
    const work=detail.querySelector('.work.selected');
    const rows=detail.querySelectorAll('.work');
    const shots=work.querySelectorAll('button.shot img');
    if(rows.length!==1||shots.length!==1)throw Error('Expected one film and image at #'+id);
    const image=shots[0];
    image.loading='eager';
    await image.decode();
    detail.querySelector('#compare').click();
    const dialog=document.querySelector('#comparison[open]');
    const comparisonImages=[...dialog.querySelectorAll('#comparison-images img')];
    await Promise.all(comparisonImages.map(el=>el.decode()));
    const note=dialog.querySelector('#comparison-note').textContent.trim();
    dialog.close();
    work.querySelector('button.shot').click();
    const viewer=document.querySelector('#viewer[open]');
    await viewer.querySelector('img').decode();
    const heading=work.querySelector('h2 a');
    const source=work.querySelector('.links span a').href;
    const movie=work.querySelector('a.mv');
    const reference=detail.querySelector('.reading.paired a');
    const olderText=detail.querySelector('.reading.paired p').textContent;
    const principle=detail.querySelector('.title-block > p').textContent;
    if(!note.includes(principle)||!note.includes(olderText)||!olderText.trim()||!principle.trim()||
      !heading.textContent.trim()||!movie.textContent.trim()||
      viewer.querySelector('#original').href!==source||viewer.querySelector('img').src!==image.src||
      !work.querySelector('a[href="./timeline.html#'+id+'"]')||
      !work.querySelector('.proof a[href^="https://"]')||!source.startsWith('https://')||
      !movie.href.startsWith('https://')||heading.hash!=='#'+id+'/1'){
     throw Error('Missing/invalid work metadata or comparison at #'+id);
    }
    viewer.close();
    results.push({id,title:heading.textContent,image:image.src,video:movie.href,near:reference.hash,
     comparison:comparisonImages.map(el=>el.src)});
   }
   return results;
  });
  assert.equal(batch.length,500);
  for(const {id,title,image,video,near,comparison} of batch){
   assert.equal(near,'#'+earlierPartner.get(id));
   assert.equal(image,imageRoot+id+'-0-0.webp');
   assert.deepEqual(editionWorks['#'+id+'/1'],{title,image});
   assert.deepEqual(comparison,[image,firstFrames.get(earlierPartner.get(id))]);
   images.add(image);
   videos.add(video);
  }
  await fits();
  assert.equal(images.size,820);
  assert.equal(videos.size,797);
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  console.log('film library: 748 directions, 797 works, 820 images, 600 cross-direction pairs, timeline links, edition filters, offline search, deep links and viewer passed');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
