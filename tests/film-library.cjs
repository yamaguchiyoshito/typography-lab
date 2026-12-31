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
  const cards=n=>page.waitForFunction(count=>document.querySelectorAll('#grid a.card').length===count,n);
  await page.goto(home);
  await page.locator('a[href="./art-direction/"]').first().waitFor();
  await page.goto(library);
  await cards(36);await fits();
  assert.match(await page.innerText('.stats'),/36 方向.*73 作品.*96 図版/);
  await page.click('[data-edition="1"]');await cards(12);
  assert.equal(new URL(page.url()).hash,'#71-82');
  await page.click('[data-mode="works"]');await cards(25);
  assert.equal(new URL(page.url()).hash,'#works-71-82');
  await page.click('[data-mode="directions"]');
  await page.click('[data-group=""]');await cards(36);
  const additions=page.locator('button[data-edition="2"]');
  const latest=page.locator('button[data-edition="3"]');
  const directionLinks=()=>page.locator('#grid a.card').evaluateAll(list=>list.map(a=>a.hash).sort());
  const latestLinks=Array.from({length:12},(_,i)=>'#'+(95+i));
  await page.selectOption('#theme',{label:'時間の見せ方'});await cards(3);
  assert.deepEqual(await directionLinks(),['#101','#102','#103']);
  await latest.click();await cards(12);
  assert.equal(await page.inputValue('#theme'),'');
  assert.equal(await latest.getAttribute('aria-pressed'),'true');
  assert.equal(new URL(page.url()).hash,'#95-106');
  assert.deepEqual(await directionLinks(),latestLinks.slice().sort());
  await page.click('[data-mode="works"]');await cards(24);
  assert.equal(new URL(page.url()).hash,'#works-95-106');
  await page.reload();await cards(24);
  const latestWorks=await page.locator('#grid a.card').evaluateAll(list=>Object.fromEntries(
   list.map(a=>[a.hash,{title:a.querySelector('h2').textContent,image:a.querySelector('img').src}])
  ));
  assert.deepEqual(Object.keys(latestWorks).sort(),latestLinks.flatMap(hash=>[hash+'/1',hash+'/2']).sort());
  await page.click('#grid .card[href="#103/2"]');
  await page.waitForSelector('#work-2.selected');
  assert.equal(await page.innerText('#work-2 h2'),'One Time');
  await page.click('#compare');
  const compared=page.locator('#comparison-images img');
  assert.deepEqual(await compared.evaluateAll(list=>list.map(i=>i.src)),['#103/1','#103/2'].map(k=>latestWorks[k].image));
  assert.equal(await page.innerText('#comparison-note'),await page.innerText('.reading div:last-child p'));
  await page.keyboard.press('Escape');
  await page.click('#detail .back');await cards(24);
  assert.equal(new URL(page.url()).hash,'#works-95-106');
  await page.click('[data-mode="directions"]');await cards(12);
  await latest.click();await cards(36);
  assert.equal(await latest.getAttribute('aria-pressed'),'false');

  // Older edition links should still point to the same collection after a new release.
  await additions.click();await cards(12);
  assert.equal(await additions.getAttribute('aria-pressed'),'true');
  assert.equal(new URL(page.url()).hash,'#new');
  assert.deepEqual(await directionLinks(),Array.from({length:12},(_,i)=>'#'+(83+i)));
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
  await additions.click();await cards(36);
  assert.equal(await additions.getAttribute('aria-pressed'),'false');
  await page.selectOption('#theme',{label:'記録とフィクション'});await cards(3);
  assert.deepEqual(await directionLinks(),['#92','#93','#94']);
  await page.fill('#search','Creepy Nuts');await cards(1);
  assert.deepEqual(await directionLinks(),['#93']);
  await page.click('#reset');await cards(36);
  await page.selectOption('#theme',{label:'人の集まり方'});await cards(3);
  await page.fill('#search','zzz-none');await cards(0);assert(await page.isVisible('#none'));
  await page.click('#reset');await cards(36);
  await page.selectOption('#director',{label:'Hiro Murai'});
  await cards(1);
  assert.equal(await page.locator('#grid .card').getAttribute('href'),'#71');
  await page.click('#reset');await cards(36);
  await page.click('[data-mode="works"]');await cards(73);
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
  assert.deepEqual(await directionLinks(),latestLinks.slice().sort());
  await page.click('[data-group=""]');await cards(36);
  await page.selectOption('#theme',{label:'身体の輪郭'});await cards(3);
  assert.deepEqual(await directionLinks(),['#95','#96','#97']);
  await page.goto('about:blank');
  await page.goto(library+'#103/2');await page.waitForSelector('#work-2.selected');
  assert.equal(await page.innerText('#work-2 h2'),'One Time');
  assert.equal(await page.getAttribute('#work-2 a.mv','href'),'https://www.youtube.com/watch?v=RrI-3vt5VnE');
  await fits();

  const images=new Set(),videos=new Set();
  const imageRoot=new URL('images/',library).href;
  for(let id=71;id<=106;id++){
   // Force a fresh document, exercising bookmarked URLs independently of hash changes.
   await page.goto('about:blank');
   await page.goto(library+'#'+id);
   await page.waitForSelector('#detail .work');
   const works=page.locator('#detail .work');
   assert.equal(await works.count(),id===82?3:2);
   if(id===82 || id===95){
    await page.click('#compare');
    assert.equal(await compared.count(),await works.count());
    await fits();
    await page.click('#comparison form button');
   }
   if(id>=83){
    const related=await page.locator('#detail .related a').first().getAttribute('href');
    assert.match(related,id<95?/^#(?:7[1-9]|8[0-2])$/:/^#(?:7[1-9]|8\d|9[0-4])$/);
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
     assert.deepEqual(latestWorks[hash],{title:await work.locator('h2').textContent(),image:urls[0]});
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
  assert.equal(images.size,96);
  assert.equal(videos.size,73);
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  console.log('film library: 36 directions, 73 works, 96 images, edition filters, offline search, deep links and viewer passed');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
