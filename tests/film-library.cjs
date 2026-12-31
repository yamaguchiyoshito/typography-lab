const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const home=pathToFileURL(path.resolve(__dirname,'../docs/index.html')).href;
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
  await cards(48);await fits();
  assert.match(await page.innerText('.stats'),/48 方向.*97 作品.*120 図版/);
  await page.click('[data-edition="1"]');await cards(12);
  assert.equal(new URL(page.url()).hash,'#71-82');
  await page.click('[data-mode="works"]');await cards(25);
  assert.equal(new URL(page.url()).hash,'#works-71-82');
  await page.click('[data-mode="directions"]');
  await page.click('[data-group=""]');await cards(48);
  const additions=page.locator('button[data-edition="2"]');
  const directionLinks=()=>page.locator('#grid a.card').evaluateAll(list=>list.map(a=>a.hash).sort());
  const directionRange=(first,n=12)=>Array.from({length:n},(_,i)=>'#'+(first+i)).sort();
  const editionWorks={};
  const compared=page.locator('#comparison-images img');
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
   const entries=await page.locator('#grid a.card').evaluateAll(list=>list.map(a=>[
    a.hash,{title:a.querySelector('h2').textContent,image:a.querySelector('img').src}
   ]));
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
   await button.click();await cards(48);
   assert.equal(await button.getAttribute('aria-pressed'),'false');
  }
  await page.click('[data-edition="4"]');
  await page.click('[data-mode="works"]');await cards(24);
  await page.fill('#search','After The Storm');await cards(1);
  assert.deepEqual(await directionLinks(),['#108/2']);
  await page.click('#grid .card[href="#108/2"]');
  await page.click('#work-2.selected .credits a.name');
  await cards(1);
  assert.equal(await page.inputValue('#director'),'Nadia Lee Cohen');
  assert.equal(await page.inputValue('#search'),'');
  assert.deepEqual(await directionLinks(),['#108/2']);
  await page.click('#reset');await cards(97);
  await page.click('[data-mode="directions"]');await cards(48);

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
  await additions.click();await cards(48);
  assert.equal(await additions.getAttribute('aria-pressed'),'false');
  await page.selectOption('#theme',{label:'記録とフィクション'});await cards(3);
  assert.deepEqual(await directionLinks(),['#92','#93','#94']);
  await page.fill('#search','Creepy Nuts');await cards(1);
  assert.deepEqual(await directionLinks(),['#93']);
  await page.click('#reset');await cards(48);
  await page.selectOption('#theme',{label:'人の集まり方'});await cards(3);
  await page.fill('#search','zzz-none');await cards(0);assert(await page.isVisible('#none'));
  await page.click('#reset');await cards(48);
  await page.selectOption('#director',{label:'Hiro Murai'});
  await cards(1);
  assert.equal(await page.locator('#grid .card').getAttribute('href'),'#71');
  await page.click('#reset');await cards(48);
  await page.click('[data-mode="works"]');await cards(97);
  await page.fill('#search','Doechii');await cards(2);
  await page.click('[data-mode="directions"]');await cards(1);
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
  await cards(1);
  assert.equal(await page.inputValue('#search'),'Doechii');
  await fits();

  await page.goto('about:blank');
  await page.goto(library+'#95-106');await cards(12);await fits();
  assert.deepEqual(await directionLinks(),directionRange(95));
  await page.click('[data-group=""]');await cards(48);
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

  const images=new Set(),videos=new Set();
  const imageRoot=new URL('images/',library).href;
  for(let id=71;id<=118;id++){
   // Force a fresh document, exercising bookmarked URLs independently of hash changes.
   await page.goto('about:blank');
   await page.goto(library+'#'+id);
   await page.waitForSelector('#detail .work');
   const works=page.locator('#detail .work');
   assert.equal(await works.count(),id===82?3:2);
   if(id===82 || id===95 || id===118){
    await page.click('#compare');
    assert.equal(await compared.count(),await works.count());
    await fits();
    await page.click('#comparison form button');
   }
   if(id>=83){
    const related=await page.locator('#detail .related a').first().getAttribute('href');
    const firstInEdition=71+12*Math.floor((id-71)/12);
    assert(directionRange(71,firstInEdition-71).includes(related),'Invalid related direction in #'+id);
   }
   for(const [index,work] of (await works.all()).entries()){
    const video=await work.locator('a.mv').getAttribute('href');
    if(id===87&&index===1)assert.equal(video,'https://vimeo.com/1113239221');
    else assert.match(video,/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    videos.add(video);
    const urls=await work.locator('button.shot img').evaluateAll(async list=>{
     await Promise.all(list.map(img=>{img.loading='eager';return img.decode()}));
     return list.map(img=>img.src);
    });
    assert(urls.length>0,'Missing image in #'+id);
    if(id>=83)assert.equal(urls.length,1);
    if(id>=95){
     const hash='#'+id+'/'+(index+1);
     assert.equal(await work.locator('h2 a').getAttribute('href'),hash);
     assert.deepEqual(editionWorks[hash],{title:await work.locator('h2').textContent(),image:urls[0]});
     assert.equal(urls[0],imageRoot+id+'-'+index+'-0.webp');
     assert.match(await work.locator('.proof a').getAttribute('href'),/^https:\/\//);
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
   for(const url of urls){
    assert.equal(await current(),url);
    assert.match(await viewer.locator('#original').getAttribute('href'),/^https:\/\//);
    await page.keyboard.press('ArrowRight');
   }
   assert.equal(await current(),urls[0]);
   await page.keyboard.press('Escape');
   await fits();
  }
  assert.equal(images.size,120);
  assert.equal(videos.size,97);
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  console.log('film library: 48 directions, 97 works, 120 images, edition filters, offline search, deep links and viewer passed');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
