const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {openLabPanel,openLabSave}=require('../lib/lab-ui-helpers.cjs');
const cat='file://'+path.resolve(__dirname,'../../docs/catalog.html');
const desktop={width:1280,height:900}, mobile={width:390,height:844};
const fits=async p=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));

async function catalog(p){
 let href;
 for(const [axis,n] of [['effect',5],['layout',3],['typography',3],['palette',5],['artDirection',1]]){
  await p.goto(cat+'#axis='+axis);
  await p.waitForSelector('[data-axis="'+axis+'"][aria-pressed="true"]');
  await p.fill('#query','スイスモダニズム');
  await p.waitForFunction(n=>document.querySelectorAll('.entry').length===n,n);
  if(axis!=='artDirection'){
   await p.selectOption('#category','Swiss Modernism');
   assert.equal(await p.locator('.entry').count(),n);
  }
  await p.waitForFunction(n=>document.querySelectorAll('.entry img.entry-thumb').length===n,n);
  const {links,unique}=await p.locator('.entry').evaluateAll(els=>({
   links:els.map(el=>el.href),unique:new Set(els.map(el=>el.querySelector('img').src)).size
  }));
  assert.equal(unique,n,axis);
  for(const link of links){
   const url=new URL(link),params=new URLSearchParams(url.hash.slice(1)),tech=+url.searchParams.get('tech');
   assert.equal(params.get('artDirection'),'swiss');
   assert.equal(params.get('artMode'),'swiss');
   assert.equal(params.get('font'),'sans-serif');
   assert.equal(params.get('subtitle'),'Forms of Perception');
   assert([1317,1318,1319,1545,1564].includes(tech));
   if(axis==='effect'&&tech===1318)href=link;
  }
 }
 assert(href);
 return href;
}

async function lab(p,href){
 await p.goto(href);
 await p.waitForFunction(()=>labUIReady&&labArtCurrent==='swiss');
 assert.equal(await p.locator('#subtitle').inputValue(),'Forms of Perception');
 const url=await p.evaluate(()=>makeShareUrl());
 await p.goto('about:blank');
 await p.goto(url);
 await p.waitForFunction(()=>labUIReady&&labArtCurrent==='swiss');
 assert.equal(await p.evaluate(()=>makeShareUrl()),url);
 await openLabPanel(p,'direction');
 await p.waitForFunction(()=>document.querySelectorAll('#labSwissStyles img').length===5);
 assert.equal(await p.locator('#labPopStyles').isVisible(),false);
 await p.locator('#labSwissStyles button[data-value="1319"]').click();
 await p.waitForFunction(()=>mode===1318&&layoutMode==='swiss-step');
 await openLabPanel(p,'effect');
 await p.waitForFunction(()=>document.querySelectorAll('#labEffectChoices img').length===5);
 // The hanging line draws the whole page: it drops the spacing of the other three.
 await p.locator('#labEffectChoices button[data-value="1545"]').click();
 await p.waitForFunction(()=>mode===1544&&artStudyNative());
 await p.locator('#labEffectChoices button[data-value="1317"]').click();
 await p.waitForFunction(()=>mode===1316&&layoutMode==='swiss-left');
 await openLabPanel(p,'structure');
 await p.waitForFunction(()=>document.querySelectorAll('#labLayoutChoices img').length>=3);
 await p.locator('#labLayoutChoices button[data-value="swiss-baseline"]').click();
 await p.waitForFunction(()=>layoutMode==='swiss-baseline');
 await openLabPanel(p,'colors');
 assert.equal(await p.locator('#labPaletteChoices button').count(),5);
 assert.equal(await p.locator('#labPaletteChoices .lab-pop-roles i').count(),15);
 await openLabPanel(p,'word');
 await p.fill('#word','More For Me, More For You');
 await p.fill('#subtitle','');
 await openLabPanel(p,'direction');
 await p.locator('#labSwissStyles button[data-value="1318"]').click();
 assert.equal(await p.locator('#subtitle').inputValue(),'');
 assert.equal(await p.locator('#word').inputValue(),'More For Me, More For You');
 await p.setViewportSize(mobile);
 await fits(p);
 await p.setViewportSize(desktop);
 await p.click('#labCloseEditor');
}

async function downloads(p){
 await openLabSave(p);
 const [png]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);
 const image=fs.readFileSync(await png.path());
 assert.equal(image.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert(image.readUInt32BE(16)>0&&image.readUInt32BE(20)>0);
 await openLabSave(p);
 await p.locator('#gifSettings').evaluate(el=>el.open=true);
 await p.selectOption('#gifSeconds','2');
 await p.selectOption('#gifFps','12');
 await p.selectOption('#gifSize','360');
 const [gif]=await Promise.all([p.waitForEvent('download',{timeout:90000}),p.click('#saveGif')]);
 const loop=fs.readFileSync(await gif.path());
 assert.equal(loop.subarray(0,6).toString(),'GIF89a');
 assert.equal(Math.max(loop.readUInt16LE(6),loop.readUInt16LE(8)),360);
 assert(loop.includes(Buffer.from('NETSCAPE2.0')));
 assert(await p.evaluate(()=>mode===1317&&layoutMode==='swiss-baseline'));
}

async function theater(p,href){
 await p.goto(href.replace('lab.html','theater.html')+'&axes=tech,layout,typography,background&motion=0');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.evaluate(()=>current.state.tech),1318);
 await p.click('#next');
 await p.waitForFunction(()=>history.length===2);
 const s=await p.evaluate(()=>current.state);
 assert.equal(s.artDirection,'swiss');
 assert.notEqual(s.tech,1318);
 assert.equal(s.subtitle,'Forms of Perception');
 assert(await p.evaluate(()=>ArtDirection.byId.get('swiss').rule.recipes.some(([tech,layout,type,bg])=>
  current.state.tech===tech&&current.state.layout===layout&&current.state.typography===type&&current.state.background===bg)));
}

async function references(p){
 await p.goto(cat+'#axis=artDirection&refs=all');
 await p.waitForSelector('.art-refs');
 assert.equal(await p.locator('.art-refs[open]').count(),70);
 const links=await p.locator('.art-refs li > a').evaluateAll(els=>els.map(a=>a.href));
 assert.equal(links.length,424);
 assert.equal(new Set(links).size,424);
 assert(links.every(href=>new URL(href).protocol==='https:'));
 await p.setViewportSize(mobile);
 await fits(p);
 await p.fill('#query','Hofmann');
 await p.waitForFunction(()=>document.querySelectorAll('.entry').length===1);
 assert.equal(await p.locator('.entry strong').innerText(),'Swiss Modernism');
 assert.equal(await p.locator('.art-refs li > a').count(),10);
 await fits(p);
 await p.click('#clear');
 await p.click('#showReferences');
 assert.equal(await p.locator('.ref-direction').count(),70);
 assert.equal(await p.locator('.ref-image').count(),424);
 assert.equal(new URLSearchParams(new URL(p.url()).hash.slice(1)).get('refs'),'images');
 await p.reload();
 await p.waitForSelector('.ref-direction');
 const images=await p.locator('.ref-image').evaluateAll(async items=>{
  await Promise.all(items.map(img=>{img.loading='eager';return img.decode()}));
  return items.map(img=>[img.src,img.naturalWidth,img.naturalHeight,img.closest('li').querySelector(':scope > a').href,getComputedStyle(img).objectFit]);
 });
 assert.equal(new Set(images.map(i=>i[0])).size,424);
 assert(images.every(([src,w,h,href,fit])=>src.includes('/assets/references/')&&w>0&&h>0&&links.includes(href)&&fit==='contain'));
 assert(images.slice(0,376).every(([,w,h])=>Math.max(w,h)<=360));
 assert(images.slice(376).every(([,w,h])=>Math.max(w,h)<=760));
 await fits(p);
 assert.equal(await p.locator('#resultCount').innerText(),'70方向・424点');
 const sizes=await p.locator('.ref-direction').evaluateAll(els=>els.map(e=>e.querySelectorAll('.ref-image').length));
 assert.deepEqual(sizes,[...Array(34).fill(10),...Array(12).fill(3),...Array(24).fill(2)]);
 await p.fill('#query','Riley');
 await p.waitForFunction(()=>document.querySelectorAll('.ref-image').length===3);
 await p.fill('#query','Riley Cataract');
 await p.waitForFunction(()=>document.querySelectorAll('.ref-image').length===1);
 assert((await p.locator('.ref-image').getAttribute('src')).endsWith('op-art-5.webp'));
 await p.fill('#query','Riley Vasarely');
 await p.waitForSelector('#noResults');
 await p.click('#clear');
 await p.selectOption('#refDirection','bauhaus');
 assert.equal(await p.locator('.ref-image').count(),10);
 await p.reload();
 await p.waitForSelector('.ref-direction[data-direction=bauhaus]');
 assert.equal(await p.locator('#refDirection').inputValue(),'bauhaus');
 assert.equal(await p.locator('.ref-image').count(),10);
 await fits(p);
 await p.click('#clear');
 await p.selectOption('#category','構成・秩序');
 assert.equal(await p.locator('.ref-image').count(),115);
 await p.setViewportSize(desktop);
 await fits(p);
 await p.click('[data-view=grid]');
 assert.deepEqual(await p.locator('.art-card .entry strong').allTextContents(),['Swiss Modernism','Bauhaus','Wayfinding','Art Deco','De Stijl','Constructivism','近代図案文字','Vienna Secession','Isotype','Specimen Plates','番付','連作の背表紙','暦の文字組み','機械の記法で組む','和文の正方形をほどく','背を開くと、目次になる']);
 await p.click('[data-axis=effect]');
 assert(await p.locator('#showReferences').isHidden());
}

(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({viewport:desktop,acceptDownloads:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const href=await catalog(p);
  await lab(p,href);
  await downloads(p);
  await theater(p,href);
  await references(p);
  assert.deepEqual(errors,[]);
  console.log('Swiss Modernism: 15 previews, Lab styles, URL, exports, Theater, references and mobile passed');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
