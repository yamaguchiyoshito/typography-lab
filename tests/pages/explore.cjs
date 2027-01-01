const {chromium}=require('playwright');const assert=require('node:assert/strict');const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));const url='file://'+path.resolve(__dirname,'../../docs/explore.html');
 await page.goto(url);await page.waitForSelector('.combination');assert.equal(await page.locator('.combination').count(),24);assert.equal(await page.locator('#resultCount').innerText(),'24 / 1536');
 await page.waitForFunction(()=>document.querySelectorAll('.combination img.preview').length>=3);assert.equal(await page.locator('.combination img.preview').first().evaluate(el=>el.naturalWidth),640);
 assert(new Set(await page.locator('.combination img.preview').evaluateAll(els=>els.map(x=>x.src))).size>=3);
 const initialText='I told you 響くbeats K to da M';
 assert.equal(await page.locator('#textInput').inputValue(),initialText);
 assert.deepEqual(await page.locator('.combination').evaluateAll(cards=>[...new Set(cards.map(a=>new URLSearchParams(a.hash.slice(1)).get('text')))]),[initialText]);
 for(let n of ['6','1','4']){await page.locator('#columnCount').selectOption(n);assert.equal(await page.locator('#gallery').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),Number(n))}
 await page.locator('#textInput').fill('新しい文字');await page.waitForFunction(()=>decodeURIComponent(document.querySelector('.combination').href).includes('新しい文字'));
 await page.locator('#swatches button').nth(1).click();assert.equal(await page.locator('#swatches button').nth(1).getAttribute('aria-pressed'),'true');
 await page.locator('.more-colors summary').click();assert.equal(await page.locator('.palette-card').count(),61);assert.equal(await page.locator('.palette-group').count(),8);assert.equal(await page.locator('.palette-sample').first().innerText(),'新しい文字');
 await page.locator('.palette-card').filter({hasText:'シアンと深藍'}).click();assert.equal(await page.locator('#activePalette').innerText(),'シアンと深藍');assert(await page.locator('.more-colors').evaluate(el=>el.open));assert.equal(await page.locator('.palette-card[aria-pressed=true]').count(),1);assert((await page.locator('.combination').first().getAttribute('href')).includes('ink=%2368f5ff'));
 await page.locator('#customInk').fill('#10aaef');await page.locator('#customBg').fill('#211125');assert.equal(await page.locator('#activePalette').innerText(),'任意色');await page.keyboard.press('Escape');assert.equal(await page.locator('.more-colors').evaluate(el=>el.open),false);
 // Infinite scroll: previous first card is retained rather than replaced.
 const first=await page.locator('.combination').first().elementHandle();await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await page.waitForFunction(()=>document.querySelectorAll('.combination').length>=48);assert(await first.evaluate(el=>el===document.querySelector('.combination')));assert((await page.locator('.combination').last().getAttribute('href')).includes('ink=%2310aaef'));
 await page.locator('#backTop').click();await page.waitForFunction(()=>scrollY<10);
 await page.locator('#category').selectOption('地図投影');await page.waitForFunction(()=>document.querySelectorAll('.combination').length>=24);
 await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await page.waitForFunction(()=>document.querySelectorAll('.combination').length===30);assert(await page.locator('#loadMore').isHidden());assert.equal(await page.locator('#resultCount').innerText(),'30 / 30');
 let target=page.locator('.combination').last(),href=await target.getAttribute('href');assert(href.includes('tech=900'));assert(href.includes('ink=%2310aaef')&&href.includes('bg=%23211125'));await target.locator('img').waitFor({timeout:30000});
 await page.evaluate(()=>window.scrollTo(0,0));await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.locator('.more-colors summary').click();let bounds=await page.locator('.color-panel').boundingBox();assert(bounds.x>=0&&bounds.x+bounds.width<=391&&bounds.y+bounds.height<=845);await page.locator('#closeColors').click();
 await page.goto(new URL(href,url).href);await page.waitForFunction(()=>document.getElementById('count').textContent==='900 / 1536');
 let actual=await page.evaluate(()=>({text:word(),ink:ink(),bg:bg()})),expected=new URLSearchParams(new URL(href,url).hash.slice(1));assert.deepEqual(actual,{text:expected.get('text'),ink:expected.get('ink'),bg:expected.get('bg')});assert.deepEqual(errors,[]);
 console.log('explore: visual palette 61 colors, custom colors, infinite scroll, retained tiles, category end, deep link and mobile passed');await browser.close()
})().catch(e=>{console.error(e);process.exit(1)});

