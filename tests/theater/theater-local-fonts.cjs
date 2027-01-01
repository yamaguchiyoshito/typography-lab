const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1100,height:800}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/';
 await p.route(prefix+'**',async route=>{
   const relative=decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length));
   const local=path.resolve(__dirname,'../../docs',relative);
   if(!local.startsWith(path.resolve(__dirname,'../../docs')+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404,body:'not found'});
   return route.fulfill({path:local});
 });
 await p.addInitScript(()=>{window.fontAccessCalls=0;Object.defineProperty(window,'queryLocalFonts',{configurable:true,value:async()=>{window.fontAccessCalls++;return [{family:'Arial'},{family:'Arial'},{family:'Georgia'},{family:'Hiragino Sans'}]}})});
 await p.goto(prefix+'theater.html?tech=1285#text=Font+Test&axes=font');
 await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.evaluate(()=>fontAccessCalls),0);
 // Rounded Gothic comes only by hand: it stays in the list, and nothing picks it.
 const round=await p.evaluate(()=>{const hand=[...handOnlyFonts],made=ArtDirection.activeProfiles.flatMap(d=>Array.from({length:12},()=>ArtDirection.generate({...current.state,text:'ネイティブダンサー'},registry,d.id,{axes:['font']}).font));
  return {hand:hand.length,listed:hand.every(f=>registry.fonts.some(r=>r[0]===f)),pool:theaterFontPool().filter(f=>handOnlyFonts.has(f)),jacket:hand.filter(f=>japaneseFonts.has(f)),made:[...new Set(made)].filter(f=>handOnlyFonts.has(f))}});
 assert.deepEqual(round,{hand:2,listed:true,pool:[],jacket:[],made:[]});
 await p.click('#settings');await p.click('[data-general-tab=design]');await p.click('#getLocalFonts');await p.waitForFunction(()=>document.querySelectorAll('.local-font-row').length===3);
 assert.equal(await p.evaluate(()=>fontAccessCalls),1);
 assert.equal(await p.evaluate(()=>theaterFontPool().length),3);
 await p.locator('#localFontSearch').fill('Georgia');assert.equal(await p.locator('.local-font-row').count(),1);
 await p.click('#fontSelectNone');await p.locator('.local-font-row input').check();assert.deepEqual(await p.evaluate(()=>theaterFontPool()),['local:Georgia']);
 await p.locator('.local-font-row button').click();await p.waitForFunction(()=>current.state.font==='local:Georgia');
 assert.equal(await p.locator('#activeFont').textContent(),'Georgia');
 const frame=p.frameLocator('#renderer');assert.equal(await frame.locator('#font').inputValue(),'"Georgia", sans-serif');
 assert.equal(new URLSearchParams(new URL(p.url()).hash.slice(1)).get('font'),'local:Georgia');
 await p.click('[data-font-pool=both]');assert((await p.evaluate(()=>theaterFontPool())).includes('local:Georgia'));
 await p.click('[data-font-pool=local]');await p.click('#fontSelectAll');await p.locator('#localFontSearch').fill('');
 await p.click('#close');await p.click('#next');await p.waitForFunction(()=>current.state.font!=='local:Georgia');assert((await p.evaluate(()=>current.state.font)).startsWith('local:'));
 const url=await p.locator('#edit').getAttribute('href'),token=await p.evaluate(()=>current.state.font);
 await p.goto(url);await p.waitForFunction(()=>document.getElementById('font').selectedOptions[0]?.dataset.localFontToken===new URLSearchParams(location.hash.slice(1)).get('font'));assert.equal(await p.locator('#font').inputValue(),'"'+token.slice(6)+'", sans-serif');
 // Shared Theater snapshot does not require inventory permission.
 await p.goto(prefix+'theater.html?tech=1285#text=Font+Test&font=local%3AGeorgia');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert.equal(await p.evaluate(()=>fontAccessCalls),0);assert.equal(await p.frameLocator('#renderer').locator('#font').inputValue(),'"Georgia", sans-serif');
 await p.click('#settings');await p.click('[data-general-tab=design]');await p.locator('.font-manual summary').click();await p.locator('#localFontManual').fill('Arial');await p.click('#localFontApply');await p.waitForFunction(()=>current.state.font==='local:Arial');
 assert.deepEqual(errors,[]);console.log('Local fonts: explicit permission, family deduplication, search/pool/random/apply, renderer and URL restoration passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
