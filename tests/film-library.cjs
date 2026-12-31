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
  await cards(12);await fits();
  await page.locator('[data-group="人の集まり方"]').click();await cards(3);
  await page.fill('#search','zzz-none');await cards(0);assert(await page.isVisible('#none'));
  await page.click('#reset');await cards(12);
  await page.selectOption('#director',{label:'Hiro Murai'});
  await cards(1);
  assert.equal(await page.locator('#grid .card').getAttribute('href'),'#71');
  await page.click('#reset');await cards(12);
  await page.click('[data-mode="works"]');await cards(25);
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

  const images=new Set();
  for(let id=71;id<=82;id++){
   // Force a fresh document, exercising bookmarked URLs independently of hash changes.
   await page.goto('about:blank');
   await page.goto(library+'#'+id);
   await page.waitForSelector('#detail .work');
   const works=page.locator('#detail .work');
   assert.equal(await works.count(),id===82?3:2);
   for(const work of await works.all()){
    const urls=await work.locator('button.shot img').evaluateAll(async list=>{
     await Promise.all(list.map(img=>{img.loading='eager';return img.decode()}));
     return list.map(img=>img.src);
    });
    assert(urls.length>0,'Missing image in #'+id);
    for(const url of urls){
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
   assert.equal(await page.locator('#detail .work .mv[href^="https://www.youtube.com/watch?v="]').count(),await works.count());
   await fits();
  }
  assert.equal(images.size,48);
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  console.log('film library: 12 directions, 25 works, 48 images, offline search, deep links and viewer passed');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
