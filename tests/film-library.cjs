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
  await cards(24);await fits();
  const additions=page.locator('button[data-edition="2"]');
  await additions.click();await cards(12);
  assert.equal(await additions.getAttribute('aria-pressed'),'true');
  assert.equal(new URL(page.url()).hash,'#new');
  const directionLinks=()=>page.locator('#grid a.card').evaluateAll(list=>list.map(a=>a.hash).sort());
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
  await additions.click();await cards(24);
  assert.equal(await additions.getAttribute('aria-pressed'),'false');
  await page.click('[data-group="記録とフィクション"]');await cards(3);
  assert.deepEqual(await directionLinks(),['#92','#93','#94']);
  await page.fill('#search','Creepy Nuts');await cards(1);
  assert.deepEqual(await directionLinks(),['#93']);
  await page.click('#reset');await cards(24);
  await page.locator('[data-group="人の集まり方"]').click();await cards(3);
  await page.fill('#search','zzz-none');await cards(0);assert(await page.isVisible('#none'));
  await page.click('#reset');await cards(24);
  await page.selectOption('#director',{label:'Hiro Murai'});
  await cards(1);
  assert.equal(await page.locator('#grid .card').getAttribute('href'),'#71');
  await page.click('#reset');await cards(24);
  await page.click('[data-mode="works"]');await cards(49);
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

  const images=new Set(),videos=new Set();
  const imageRoot=new URL('images/',library).href;
  for(let id=71;id<=94;id++){
   // Force a fresh document, exercising bookmarked URLs independently of hash changes.
   await page.goto('about:blank');
   await page.goto(library+'#'+id);
   await page.waitForSelector('#detail .work');
   const works=page.locator('#detail .work');
   assert.equal(await works.count(),id===82?3:2);
   if(id>=83)assert.match(await page.locator('#detail .related a').first().getAttribute('href'),/^#(?:7[1-9]|8[0-2])$/);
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
  assert.equal(images.size,72);
  assert.equal(videos.size,49);
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  console.log('film library: 24 directions, 49 works, 72 images, new releases, offline search, deep links and viewer passed');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
