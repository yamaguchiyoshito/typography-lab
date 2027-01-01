const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(__dirname,'../../docs/catalog.html')).href+'#axis=artDirection';
async function fits(p){
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
}
async function decode(p){
 return p.locator('.ref-views img').evaluateAll(async list=>{
  await Promise.all(list.map(img=>{img.loading='eager';return img.decode()}));
  return list.map(i=>i.src);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-accelerated-2d-canvas']});
 try{
  const p=await browser.newPage({viewport:{width:1200,height:820}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url+'&direction=emerging');
  await p.waitForSelector('.art-card');
  const links=await p.locator('.art-card .entry').evaluateAll(es=>es.map(e=>e.href));
  assert.equal(links.length,12);
  const motion=await p.locator('.study-play').evaluateAll(els=>els.map(a=>a.href));
  assert.equal(motion.length,7);
  assert(motion.every(link=>new URLSearchParams(new URL(link).hash.slice(1)).get('play')==='1'));
  for(const [i,link] of links.entries())assert.equal(+new URL(link).searchParams.get('tech'),1453+3*i);
  await p.click('#showReferences');
  await p.reload();await p.waitForSelector('.ref-pair');
  assert.equal(await p.innerText('#resultCount'),'12方向・24点');
  const photos=await decode(p);
  assert.equal(photos.length,62);
  await p.fill('#query','Swing Display');
  await p.waitForFunction(()=>document.querySelectorAll('.ref-image').length===1);
  assert.equal(await p.locator('.ref-direction').getAttribute('data-direction'),'suspended');
  await p.locator('.ref-cover').click();
  const viewer=p.locator('#studyViewer');
  await viewer.locator('img').evaluate(i=>i.decode());
  assert((await viewer.locator('img').getAttribute('src')).endsWith('suspended-1.webp'));
  await p.keyboard.press('ArrowRight');
  assert((await viewer.locator('img').getAttribute('src')).endsWith('suspended-1-2.webp'));
  assert.equal(new URL(await viewer.locator('a').getAttribute('href')).hostname,'www.elisava.net');
  await p.keyboard.press('ArrowLeft');await p.keyboard.press('ArrowLeft');
  assert.equal(await viewer.locator('output').innerText(),'3 / 3');
  await p.keyboard.press('Escape');
  assert(!await viewer.isVisible());
  await p.click('.field-links [href$="=tokyo"]');
  await p.waitForSelector('[data-direction=tokyo]');
  await p.reload();await p.waitForSelector('[data-direction=tokyo]');
  assert.equal(await p.innerText('#resultCount'),'11 / 11 作品');
  const tokyo=await decode(p);
  assert.equal(tokyo.length,11);
  assert.equal(new Set([...photos,...tokyo]).size,70);
  await p.setViewportSize({width:375,height:750});
  await fits(p);
  await p.fill('#query','岩井');
  await p.waitForFunction(()=>document.querySelectorAll('.ref-image').length===1);
  assert((await p.locator('.ref-direction li > a').innerText()).includes('うたかた'));
  await p.click('.field-links [href*="images"][href$="=emerging"]');
  await p.waitForSelector('.ref-pair');
  await fits(p);
  await p.locator('.ref-cover').first().click();
  await fits(p);
  assert(await viewer.evaluate(v=>v.scrollWidth<=v.clientWidth));
  await p.keyboard.press('Escape');
  await p.click('[data-view=grid]');await fits(p);
  await p.goto(links[11]);
  await p.waitForFunction(()=>labUIReady);
  const area=await p.locator('#canvas').boundingBox();
  const line=x=>[area.x+area.width*x,area.y+area.height*.5];
  await p.mouse.move(...line(.07));await p.mouse.down();await p.mouse.move(...line(.9));await p.mouse.up();
  assert.equal(Number(await p.inputValue('#p0')),90);
  await p.locator('#canvas').focus();await p.keyboard.press('ArrowLeft');
  assert.equal(await p.inputValue('#p0'),'85');
  await p.waitForFunction(()=>new URLSearchParams(location.hash.slice(1)).get('a')==='85');
  await p.goto(links[4]);await p.waitForFunction(()=>labUIReady);
  const frame=()=>p.evaluate(()=>{render();return canvas.toDataURL()});
  const initial=await frame();
  await p.mouse.move(...line(.03));await p.mouse.down();
  assert(await frame()!==initial,'lead glyph responds to dragging when paused');
  await p.mouse.up();
  await p.waitForFunction(()=>!fieldPointer,null,{timeout:6500});
  assert(await frame()===initial,'gesture returned to the paused frame');
  assert.deepEqual(errors,[]);
  console.log('Emerging directions: 36 registered compositions, 70 images, per-image sources, search, zoom, mobile, pointer and keyboard passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
