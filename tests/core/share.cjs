const {openLabPanel,openLabSave}=require('../lib/lab-ui-helpers.cjs');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const root=path.resolve(__dirname,'../../docs');
 const server=http.createServer((req,res)=>{
  const file=path.join(root,new URL(req.url,'http://localhost').pathname);
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'})[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file))
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port,base=origin+'/lab.html';
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
 const context=await b.newContext({viewport:{width:1440,height:900},permissions:['clipboard-read','clipboard-write']});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'?tech=17#text=旧リンク&ink=%23123456&bg=%23fefefe');
 await page.waitForFunction(()=>document.getElementById('count').textContent.startsWith('17 /'));
 assert.equal(await page.locator('#word').inputValue(),'旧リンク');assert.equal(await page.locator('#ink').inputValue(),'#123456');
 await openLabPanel(page,'word');await page.locator('#word').fill('認識 & 形 + 🌿 #?');
 await openLabPanel(page,'effect');await page.locator('#target').fill('世界 & + 🌙');
 await openLabPanel(page,'word');await page.locator('#font').selectOption('serif');await openLabPanel(page,'word');await page.locator('#weight').selectOption('900');
 const setRange=async(id,v)=>page.locator('#'+id).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))},v);
 await openLabPanel(page,'effect');await page.locator('#random').click();await setRange('p0',27);await setRange('p1',82);await setRange('size',112);await setRange('speed',75);
 await openLabPanel(page,'colors');await page.locator('#bg').fill('#132232');await openLabPanel(page,'colors');await page.locator('#ink').fill('#f0e1ce');
 await page.locator('#play').click();await page.waitForFunction(()=>new URLSearchParams(location.hash.slice(1)).get('play')==='0');
 await page.locator('#shareUrl').click();await page.waitForFunction(()=>document.getElementById('shareFeedback').textContent.includes('コピーしました'));
 const url=await page.evaluate(()=>navigator.clipboard.readText()),whole=page.url();
 assert.match(url,/\/lab\.html#z=[0-9A-Za-z]+$/);assert(url.length<whole.length/2,'short: '+url);assert.equal(await page.evaluate(u=>ShareCode.expand(u),url),whole);const p=new URLSearchParams(new URL(whole).hash.slice(1));assert.equal(new URL(whole).searchParams.get('tech'),'17');
 for(const [key,value] of Object.entries({text:'認識 & 形 + 🌿 #?',target:'世界 & + 🌙',a:'27',b:'82',font:'serif',weight:'900',size:'112',speed:'75',ink:'#f0e1ce',bg:'#132232',play:'0'}))assert.equal(p.get(key),value,key);
 const state=()=>({mode,seed,t,playing,targetWord,params:values[mode].slice(),text:$('word').value,ink:ink(),bg:bg(),font:$('font').value,weight:$('weight').value,size:$('size').value,speed:$('speed').value});
 const old=await page.evaluate(state),image=await page.evaluate(()=>{render();return canvas.toDataURL()});
 assert.equal(p.get('seed'),String(old.seed));
 const other=await context.newPage();other.on('pageerror',e=>errors.push(e.message));await other.goto(url);await other.waitForFunction(()=>document.getElementById('count').textContent.startsWith('17 /'));await other.waitForTimeout(200);
 const restored=await other.evaluate(state);assert(Math.abs(old.t-restored.t)<.000001);assert.deepEqual({...restored,t:0},{...old,t:0});assert.equal(await other.evaluate(()=>{render();return canvas.toDataURL()}),image);
 await other.locator('#next').click();await other.waitForFunction(()=>new URLSearchParams(location.search).get('tech')==='18');
 await other.locator('#fullscreenToggle').click();await other.waitForFunction(()=>document.getElementById('stage').classList.contains('is-fullscreen'));await other.keyboard.press('f');await other.waitForFunction(()=>new URLSearchParams(location.hash.slice(1)).get('font')===document.getElementById('font').value);
 await other.locator('#fsShare').click();
 await other.waitForFunction(()=>document.getElementById('fsShareFeedback').classList.contains('visible'));
 assert.equal(await other.evaluate(async()=>ShareCode.expand(await navigator.clipboard.readText())),other.url());
 assert(await other.locator('#fsShareFeedback').evaluate(el=>el.closest('#stage')!==null));
 await other.waitForFunction(()=>!document.getElementById('fsShareFeedback').classList.contains('visible'));
 await other.locator('#stage').dispatchEvent('pointermove');await other.locator('#fsExit').click();
 await other.goto(base+'?tech=1260&text=query&a=1000&b=-9&size=NaN&font=invalid&weight=invalid&ink=invalid&bg=%23ffffff&seed=NaN&play=0');
 await other.waitForFunction(()=>document.getElementById('count').textContent.startsWith('1260 /'));
 assert.equal(await other.locator('#p0').inputValue(),'100');assert.equal(await other.locator('#p1').inputValue(),'0');assert.equal(await other.locator('#size').inputValue(),'100');assert.equal(await other.locator('#font').inputValue(),'sans-serif');assert.equal(await other.locator('#word').inputValue(),'query');assert.equal(await other.locator('#bg').inputValue(),'#ffffff');
 await other.goto(base+'?thumbnail=1');await other.waitForTimeout(200);assert(other.url().endsWith('?thumbnail=1'));
 const gallery=await context.newPage();gallery.on('pageerror',e=>errors.push(e.message));
 const explore=origin+'/explore.html';
 await gallery.goto(explore+'?text=query&ink=%23000000#text=認識+%26+形&ink=%2368f5ff&bg=%23112039');
 await gallery.waitForFunction(()=>document.querySelector('.combination')?.getAttribute('href')?.includes('ink=%2368f5ff'));
 assert.equal(await gallery.locator('#textInput').inputValue(),'認識 & 形');
 assert.equal(await gallery.locator('#customBg').inputValue(),'#112039');
 assert.equal(await gallery.locator('#activePalette').textContent(),'シアンと深藍');
 await gallery.locator('#textInput').fill('共有 & + 🌿 #?');
 await gallery.locator('.more-colors summary').click();await gallery.locator('#customInk').fill('#12abcd');await gallery.locator('#customBg').fill('#213243');await gallery.keyboard.press('Escape');
 await gallery.waitForFunction(()=>new URLSearchParams(location.hash.slice(1)).get('ink')==='#12abcd');
 await gallery.locator('#shareUrl').click();await gallery.waitForFunction(()=>document.getElementById('shareFeedback').classList.contains('visible'));
 const galleryUrl=await gallery.evaluate(()=>navigator.clipboard.readText());assert.equal(galleryUrl,gallery.url());
 const copy=await context.newPage();copy.on('pageerror',e=>errors.push(e.message));await copy.goto(galleryUrl);
 await copy.waitForFunction(()=>document.querySelector('.combination img.preview'));
 assert.equal(await copy.locator('#textInput').inputValue(),'共有 & + 🌿 #?');assert.equal(await copy.locator('#customInk').inputValue(),'#12abcd');assert.equal(await copy.locator('#customBg').inputValue(),'#213243');
 const card=await copy.locator('.combination').first().getAttribute('href');assert.equal(new URLSearchParams(new URL(card,explore).hash.slice(1)).get('text'),'共有 & + 🌿 #?');
 await copy.setViewportSize({width:320,height:720});assert.equal(await copy.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await copy.goto(explore+'#text=invalid&ink=bad&bg=bad');assert.equal(await copy.locator('#customInk').inputValue(),'#efe8c9');assert.equal(await copy.locator('#customBg').inputValue(),'#161b19');
 assert.deepEqual(errors,[]);console.log('share: clipboard, fragment encoding, exact paused pixels, random seed, navigation, fullscreen, legacy, invalid input and thumbnail mode passed');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});


