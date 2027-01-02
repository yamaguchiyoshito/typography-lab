const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {openLabPanel,openLabSave}=require('../lib/lab-ui-helpers.cjs');

async function fromCatalog(page){
 const catalog='file://'+path.resolve(__dirname,'../../docs/catalog.html');
 await page.goto(catalog+'#axis=artDirection');
 await page.waitForSelector('.art-card .art-compositions');
 const links=await page.locator('.art-card').evaluateAll(cards=>cards.map(card=>({
  category:card.querySelector('.entry strong').textContent,href:card.querySelector('.art-compositions').href
 })));
 assert.equal(links.length,70);
 await page.selectOption('#refDirection','readings');
 const readings=await page.locator('.art-card .entry').evaluateAll(els=>els.map(el=>el.href));
 assert.equal(readings.length,12);
 for(const [i,href] of readings.entries()){
  const url=new URL(href),params=new URLSearchParams(url.hash.slice(1));
  assert.equal(+url.searchParams.get('tech'),1417+3*i);
  assert(params.get('text')&&params.get('artMode')===params.get('artDirection'));
 }
 await page.click('#showReferences');
 await page.reload();
 await page.waitForSelector('.ref-direction');
 assert.equal(await page.locator('#refDirection').inputValue(),'readings');
 assert.equal(await page.locator('#resultCount').innerText(),'12方向・36点');
 assert.deepEqual(await page.locator('.ref-direction').evaluateAll(els=>els.map(el=>el.querySelectorAll('.ref-image').length)),Array(12).fill(3));
 await page.fill('#query','新吉原はんじ物');
 await page.waitForFunction(()=>document.querySelectorAll('.ref-image').length===1);
 assert((await page.locator('.ref-image').getAttribute('src')).endsWith('rebus-1.webp'));
 assert.equal(await page.locator('.ref-direction li > a').getAttribute('href'),'https://adeac.jp/taito-lib/catalog/mp052590-100050');
 assert.equal(await page.locator('.ref-direction small a').getAttribute('href'),'https://creativecommons.org/licenses/by/4.0/');
 await page.fill('#query','');
 await page.waitForFunction(()=>document.querySelectorAll('.ref-image').length===36);
 await page.click('[data-view=grid]');
 await page.selectOption('#refDirection','folios');
 const folios=await page.locator('.art-card .entry').evaluateAll(els=>els.map(el=>el.href));
 assert.equal(folios.length,12);
 for(const [i,href] of folios.entries()){
  const url=new URL(href),params=new URLSearchParams(url.hash.slice(1));
  assert.equal(+url.searchParams.get('tech'),1381+3*i);
  assert(params.get('text')&&params.get('artMode')===params.get('artDirection'));
 }
 await page.click('#showReferences');
 await page.reload();
 await page.waitForSelector('.ref-direction');
 assert.equal(await page.locator('#refDirection').inputValue(),'folios');
 assert.equal(await page.locator('#resultCount').innerText(),'12方向・120点');
 assert.deepEqual(await page.locator('.ref-direction').evaluateAll(els=>els.map(el=>el.querySelectorAll('.ref-image').length)),Array(12).fill(10));
 await page.fill('#query','Rumproller');
 await page.waitForFunction(()=>document.querySelectorAll('.ref-image').length===1);
 assert((await page.locator('.ref-image').getAttribute('src')).endsWith('jazz-4.webp'));
 assert.equal(await page.locator('.ref-direction li a').getAttribute('href'),'https://www.moma.org/collection/works/185643');
 await page.fill('#query','杉浦非水');
 await page.waitForSelector('.ref-direction[data-direction="zuan"]');
 assert.equal(await page.locator('.ref-direction').count(),1);
 await page.fill('#query','');
 await page.waitForFunction(()=>document.querySelectorAll('.ref-image').length===120);
 await page.click('[data-view=grid]');
 await page.selectOption('#refDirection','editions');
 assert.equal(await page.locator('.art-card').count(),12);
 const added=await page.locator('.art-card .entry').evaluateAll(els=>els.map(el=>el.href));
 for(const [i,href] of added.entries()){
  const url=new URL(href),params=new URLSearchParams(url.hash.slice(1));
  assert.equal(+url.searchParams.get('tech'),1345+3*i);
  assert(params.get('text')&&params.get('artMode')===params.get('artDirection'));
  if(params.get('artMode')==='blackletter')assert.match(params.get('font'),/UnifrakturMaguntia/);
 }
 await page.click('#showReferences');
 assert.equal(await page.locator('.ref-image').count(),120);
 await page.reload();
 await page.waitForSelector('.ref-direction');
 assert.equal(await page.locator('#resultCount').innerText(),'12方向・120点');
 assert.equal(await page.locator('#refDirection').inputValue(),'editions');
 assert.deepEqual(await page.locator('.ref-direction').evaluateAll(els=>els.map(el=>el.querySelectorAll('.ref-image').length)),Array(12).fill(10));
 await page.fill('#query','Pik Bou');
 await page.waitForFunction(()=>document.querySelectorAll('.ref-image').length===1);
 assert((await page.locator('.ref-image').getAttribute('src')).endsWith('concrete-poetry-7.webp'));
 await page.fill('#query','');
 await page.waitForFunction(()=>document.querySelectorAll('.ref-image').length===120);
 await page.click('[data-view=grid]');
 assert.equal(await page.locator('.art-card').count(),12);
 await page.fill('#query','ここではきものをぬぐ');
 await page.waitForFunction(()=>document.querySelectorAll('.art-card').length===1);
 assert.equal(await page.locator('.art-card .entry strong').innerText(),'Concrete Poetry');
 await page.click('#clear');
 for(const {category,href} of links){
  const url=new URL(href),params=new URLSearchParams(url.hash.slice(1));
  assert(url.pathname.endsWith('/catalog.html'));
  assert.equal(params.get('axis'),'effect');
  assert.equal(params.get('category'),category);
 }
 await page.locator('.art-card').filter({has:page.locator('[data-id=artDirection-op-art]')}).locator('.art-compositions').click();
 await page.waitForSelector('[data-axis=effect][aria-pressed=true]');
 assert.equal(await page.locator('#category').inputValue(),'Op Art');
 const entries=await page.locator('.entry').evaluateAll(els=>els.map(el=>({id:+el.dataset.id,url:el.href})));
 assert.deepEqual(entries.map(e=>e.id).sort(),[1323,1324,1325,1326]);
 for(const {id,url} of entries){
  const u=new URL(url),params=new URLSearchParams(u.hash.slice(1));
  assert.equal(+u.searchParams.get('tech'),id);
  assert.equal(params.get('artMode'),'op-art');
  assert.equal(params.get('artDirection'),'op-art');
 }
 const [lab]=await Promise.all([page.waitForEvent('popup'),page.locator('.entry[data-id="1324"]').click()]);
 await lab.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady&&labArtCurrent==='op-art');
 assert.equal(await lab.evaluate(()=>mode+1),1324);
 return lab;
}

async function renderStudies(p){
 // Use the real Lab inputs, palette selection and render path. Freeze time so
 // movement cannot make a disconnected slider look like it is working.
 const proof=await p.evaluate(()=>{
  playing=false;
  $('word').value='認識のかたち';
  $('subtitle').value='Forms of Perception';
  resize();
  // General techniques shared with these directions are tested in art-parts.
  const ids=[],images=new Set(),issues=[],groups=[];
  const probe=document.createElement('canvas');
  probe.width=256;probe.height=144;
  const out=probe.getContext('2d',{willReadFrequently:true});
  const sample=(a,b)=>{
   for(const [i,v] of [a,b].entries()){
    const input=$('p'+i);input.value=v;input.dispatchEvent(new Event('input',{bubbles:true}));
   }
   t=.8;render();
   out.drawImage(canvas,0,0,probe.width,probe.height);
   return new Uint32Array(out.getImageData(0,0,probe.width,probe.height).data.buffer);
  };
  for(const profile of ArtDirection.activeProfiles){
   const recipes=profile.rule.recipes;
   const studies=!!artStudyColors[profile.id];
   if(studies)groups.push({id:profile.id,name:profile.name,ids:recipes.map(r=>r[0])});
   for(const [i,[tech]] of recipes.entries()){
    if(studies&&!artPageTechs.has(tech))continue;
    const label=profile.id+' #'+tech;
    ids.push(tech);
    const native=profile.id==='swiss'?i=>isSwissEffect(i)||[1544,1563].includes(i):profile.id==='pop-art'?isPopEffect:isArtStudy;
    if(!native(tech-1)||modes[tech-1][1]!==profile.name)issues.push(label+' wrong native ID');
    if(!studies)continue;
    labArtApply(profile.id,i);
    if(mode+1!==tech||!artStudyNative()||currentBackground.id!=='plain')issues.push(label+' wrong recipe');
    if(!artStudyColors[profile.id].some(([fg,paper])=>ink()===fg&&bg()===paper))issues.push(label+' wrong palette');
    const first=sample(25,32);
    if(!first.some(px=>px!==first[0]))issues.push(label+' blank');
    images.add(probe.toDataURL());
    const shiftA=sample(76,32),shiftB=sample(25,81);
    if(!first.some((px,j)=>px!==shiftA[j]))issues.push(label+' slider A');
    if(!first.some((px,j)=>px!==shiftB[j]))issues.push(label+' slider B');
   }
  }
  return {ids,groups,issues,unique:images.size};
 });
 assert.deepEqual(proof.issues,[]);
 assert.deepEqual(proof.ids.sort((a,b)=>a-b),[...Array.from({length:226},(_,i)=>1311+i),1538,1539,1540,...Array.from({length:23},(_,i)=>1545+i)]);
 assert.equal(proof.groups.length,68);
 assert.equal(proof.unique,241);
 return proof.groups;
}

// Inspect the text actually passed to the painters, independently of the
// local typeface, the time zone and any missing system glyphs.
async function readingContent(p){
 const result=await p.evaluate(()=>{
  function labels(direction,index,paint,title,sub){
   const d=artPainterData(direction,index,1,.55),out=[];
   d.ctx=document.createElement('canvas').getContext('2d');
   d.title=title;d.sub=sub;
   const fit=d.fit;
   d.fit=(text,x,y,w,h,opts={})=>{
    if(!opts.measure&&d.ctx.globalAlpha>0)out.push(text);
    return fit(text,x,y,w,h,opts);
   };
   paint(d);
   return out;
  }
  const day=month=>labels('calendar',1,paintCalendar,'月',month).slice(0,4);
  return {
   leap:day('2028-02'),common:day('2027-02'),
   plain:labels('calendar',0,paintCalendar,'月','普通の副題').includes('普通の副題'),
   clues:labels('rebus',2,paintRebus,'認識 For You Quartz 未知','').slice(1)
  };
 });
 assert.deepEqual(result.leap,['2','9','TUE','2028 / 02']);
 assert.deepEqual(result.common,['2','8','SUN','2027 / 02']);
 assert(result.plain);
 assert.deepEqual(result.clues,['二','ん','1+1=2','4','U','Quartz','未','知']);
}

async function styleGrids(p,groups){
 await openLabPanel(p,'direction');
 for(const {id,name,ids} of groups){
  await p.locator('#labDirectionChoices button[data-value="'+id+'"]').click();
  await p.waitForFunction(label=>document.getElementById('labStudyStylesHeading').textContent===label+' の構図',name);
  const styles=p.locator('#labStudyStyles');
  assert(await styles.isVisible());
  assert.deepEqual(await styles.locator('button').evaluateAll(els=>els.map(el=>+el.dataset.value)),ids);
  assert.equal(await styles.locator('button[aria-pressed=true]').count(),1);
  assert(await p.locator('#labSwissStyles').isHidden());
  assert(await p.locator('#labPopStyles').isHidden());
 }
 await p.waitForFunction(n=>document.querySelectorAll('#labStudyStyles img').length===n,groups.at(-1).ids.length);
 const last=groups.at(-1).ids.at(-1);
 await p.locator('#labStudyStyles button[data-value="'+last+'"]').click();
 await p.waitForFunction(id=>mode+1===id,last);
 assert.equal(await p.locator('#word').inputValue(),'認識のかたち');
 assert.equal(await p.locator('#subtitle').inputValue(),'Forms of Perception');
 await p.click('#labCloseEditor');
}

async function restore(p){
 const snapshot=()=>p.evaluate(()=>{
  render();
  return {url:makeShareUrl(),image:canvas.toDataURL()};
 });
 const before=await snapshot();
 await p.goto('about:blank');
 await p.goto(before.url);
 await p.waitForFunction(()=>labUIReady&&labArtCurrent==='rephrase'&&!playing);
 await p.evaluate(()=>document.fonts.ready);
 const after=await snapshot();
 assert.equal(after.url,before.url);
 assert(before.image===after.image,'restored Lab pixels differ');
}

async function exportsForStudy(p){
 const before=await p.evaluate(()=>makeShareUrl());
 await openLabSave(p);
 const [png]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);
 const still=fs.readFileSync(await png.path());
 assert.equal(still.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert(still.readUInt32BE(16)>0&&still.readUInt32BE(20)>0);
 await openLabSave(p);
 await p.locator('#gifSettings').evaluate(e=>e.open=true);
 await p.selectOption('#gifSeconds','2');
 await p.selectOption('#gifFps','12');
 await p.selectOption('#gifSize','360');
 const [gif]=await Promise.all([p.waitForEvent('download'),p.click('#saveGif')]);
 const loop=fs.readFileSync(await gif.path());
 assert.equal(loop.subarray(0,6).toString(),'GIF89a');
 assert.equal(Math.max(loop.readUInt16LE(6),loop.readUInt16LE(8)),360);
 assert(loop.includes(Buffer.from('NETSCAPE2.0')));
 assert.equal(await p.evaluate(()=>makeShareUrl()),before);
}

(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-accelerated-2d-canvas']});
 try{
  const context=await browser.newContext({viewport:{width:1000,height:700},acceptDownloads:true});
  const errors=[];
  context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
  const catalog=await context.newPage();
  const lab=await fromCatalog(catalog);
  await catalog.close();
  const groups=await renderStudies(lab);
  await readingContent(lab);
  await styleGrids(lab,groups);
  await restore(lab);
  await exportsForStudy(lab);
  assert.deepEqual(errors,[]);
  console.log('Art studies: 252 native IDs, 241 distinct renderings, both sliders, 68 style grids, gallery, URL, PNG and GIF passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
