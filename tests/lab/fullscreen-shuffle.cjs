const {chromium}=require('playwright');const assert=require('node:assert/strict');const path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try{
 const p=await browser.newPage({viewport:{width:900,height:650}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../../docs/lab.html')+'?tech=1261#play=0&text=認識のかたち');
 await p.waitForFunction(()=>document.querySelector('#count').textContent==='1261 / 1555');const current=()=>p.evaluate(()=>mode);
 await p.click('#fullscreenToggle');await p.waitForFunction(()=>isStageFull());
 await p.keyboard.press('ArrowRight');assert.equal(await current(),1261);
 await p.click('#fsShuffle');assert.equal(await p.locator('#fsShuffle').getAttribute('aria-pressed'),'true');
 assert.deepEqual(await p.evaluate(()=>{const b=shuffledTechniques(mode);return [b.length,new Set(b).size,b.includes(mode)]}),[1549,1549,false]);
 const start=await current(),ids=[start];
 for(let i=0;i<8;i++){await p.keyboard.press('ArrowRight');ids.push(await current())}
 assert.equal(new Set(ids).size,ids.length);assert.equal(await p.locator('#word').inputValue(),'認識のかたち');
 await p.keyboard.press('ArrowLeft');assert.equal(await current(),ids.at(-2));
 await p.locator('#fsNext').click();assert.equal(await current(),ids.at(-1));
 await p.click('#fsRandom');assert.equal(await current(),ids.at(-1));assert.equal(await p.locator('#fsShuffle').getAttribute('aria-pressed'),'true');
 await p.waitForFunction(()=>stage.classList.contains('controls-faded'));await p.keyboard.press('ArrowLeft');assert.equal(await current(),ids.at(-2));assert(await p.evaluate(()=>stage.classList.contains('controls-faded')));
 await p.mouse.move(120,180);await p.click('#fsShuffle');const now=await current();await p.keyboard.press('ArrowRight');assert.equal(await current(),(now+1)%1555);
 // Multi-axis selection, pinned axes, history replay and URL state.
 await p.click('#fsShuffleOptions');assert.equal(await p.locator('#fsShuffleOptions').getAttribute('aria-expanded'),'true');
 await p.waitForTimeout(1800);assert.equal(await p.evaluate(()=>stage.classList.contains('controls-faded')),false);
 for(const axis of ['typography','layout','font','palette'])await p.locator('[data-shuffle-axis='+axis+']').click();
 await p.click('#fsShuffleOptions');await p.click('#fsShuffle');
 const state=()=>p.evaluate(()=>({mode,typography:typographyMode,layout:layoutMode,font:$('font').value,ink:ink(),bg:bg(),params:values[mode].slice(),seed,time:t}));
 const first=await state();await p.keyboard.press('ArrowRight');const second=await state();
 for(const axis of ['mode','typography','layout','font'])assert.notEqual(second[axis],first[axis],axis);
 assert.notEqual(second.ink+'|'+second.bg,first.ink+'|'+first.bg);assert(await p.evaluate(()=>paletteRows.some(([,f,b])=>f===ink()&&b===bg())));
 assert(await p.evaluate(()=>isRecommendedTypography(typographyMode)&&isRecommendedLayout(layoutMode)));
 await p.keyboard.press('ArrowLeft');assert.deepEqual(await state(),first);
 await p.keyboard.press('ArrowRight');assert.deepEqual(await state(),second);
 const hash=new URLSearchParams(new URL(p.url()).hash.slice(1));assert.equal(hash.get('font'),second.font);assert.equal(hash.get('typography'),second.typography);assert.equal(hash.get('layout'),second.layout);assert.equal(hash.get('ink'),second.ink);assert.equal(hash.get('bg'),second.bg);
 await p.click('#fsShuffleOptions');for(const axis of ['effect','typography','layout','palette'])await p.locator('[data-shuffle-axis='+axis+']').click();
 await p.locator('[data-shuffle-axis=font]').click();assert.equal(await p.locator('[data-shuffle-axis=font]').getAttribute('aria-pressed'),'true'); // At least one axis stays selected.
 await p.click('#fsShuffleOptions');const pinned=await state();
 await p.keyboard.press('ArrowRight');const changed=await state();assert.notEqual(changed.font,pinned.font);for(const k of ['mode','typography','layout','ink','bg','params','seed','time'])assert.deepEqual(changed[k],pinned[k],k);
 await p.keyboard.press('ArrowLeft');assert.deepEqual(await state(),pinned);
 await p.keyboard.press('ArrowRight');assert.deepEqual(await state(),changed);
 // Random forward/back never displays font names, even when a manual notice
 // was visible just before the traversal. Manual F/toolbar still display it.
 const notice=()=>p.evaluate(()=>({visible:$('fontNotice').classList.contains('visible'),text:$('fontNotice').textContent}));
 assert.deepEqual(await notice(),{visible:false,text:''});
 await p.keyboard.press('f');assert((await notice()).visible);assert.equal((await notice()).text,await p.locator('#font option:checked').textContent());
 await p.keyboard.press('ArrowRight');assert.deepEqual(await notice(),{visible:false,text:''});
 await p.keyboard.press('ArrowLeft');assert.deepEqual(await notice(),{visible:false,text:''});
 await p.click('#fsFont');assert((await notice()).visible);
 await p.keyboard.press('ArrowRight');assert.deepEqual(await notice(),{visible:false,text:''});
 
 await p.keyboard.press('t');const manual=await state();await p.keyboard.press('ArrowRight');const afterManual=await state();assert.equal(afterManual.typography,manual.typography);await p.keyboard.press('ArrowLeft');assert.deepEqual(await state(),manual);
 // Palette-only changes, exact user-defined color restoration and URL sync.
 await p.click('#fsShuffleOptions');await p.locator('[data-shuffle-axis=palette]').click();await p.locator('[data-shuffle-axis=font]').click();await p.click('#fsShuffleOptions');
 await p.evaluate(()=>{applyPalette('#123456','#fedcba');render();syncShareUrl()});const custom=await state();
 await p.keyboard.press('ArrowRight');const colorOnly=await state();assert.notEqual(colorOnly.ink+'|'+colorOnly.bg,custom.ink+'|'+custom.bg);
 for(const k of ['mode','typography','layout','font','params','seed','time'])assert.deepEqual(colorOnly[k],custom[k],k);
 await p.keyboard.press('ArrowLeft');assert.deepEqual(await state(),custom);assert.equal(await p.locator('#palette').inputValue(),'custom');
 await p.keyboard.press('ArrowRight');assert.deepEqual(await state(),colorOnly);assert.equal(await p.locator('#palette').inputValue(),colorOnly.ink+'|'+colorOnly.bg);
 const colors=new URLSearchParams(new URL(p.url()).hash.slice(1));assert.equal(colors.get('ink'),colorOnly.ink);assert.equal(colors.get('bg'),colorOnly.bg);
 // Parameter-only randomization, exact history and URL serialization.
 await p.click('#fsShuffleOptions');await p.locator('[data-shuffle-axis=params]').click();await p.locator('[data-shuffle-axis=palette]').click();await p.click('#fsShuffleOptions');
 const paramStart=await state(),bgStart=await p.evaluate(()=>({...currentBackground}));
 await p.keyboard.press('ArrowRight');const paramNext=await state();
 assert.notDeepEqual(paramNext.params,paramStart.params);assert.notEqual(paramNext.seed,paramStart.seed);
 assert(paramNext.params.every((v,i)=>v>=10&&v<=94&&v!==paramStart.params[i]));
 for(const k of ['mode','typography','layout','font','ink','bg','time'])assert.deepEqual(paramNext[k],paramStart[k],k);
 assert.deepEqual(await p.evaluate(()=>({...currentBackground})),bgStart);
 const paramUrl=new URLSearchParams(new URL(p.url()).hash.slice(1));assert.equal(Number(paramUrl.get('a')),paramNext.params[0]);assert.equal(Number(paramUrl.get('b')),paramNext.params[1]);assert.equal(Number(paramUrl.get('seed')),paramNext.seed);
 await p.keyboard.press('ArrowLeft');assert.deepEqual(await state(),paramStart);
 await p.keyboard.press('ArrowRight');assert.deepEqual(await state(),paramNext);
 // Combining effect and parameters randomizes the newly selected effect.
 await p.click('#fsShuffleOptions');await p.locator('[data-shuffle-axis=effect]').click();await p.click('#fsShuffleOptions');
 const stored=await p.evaluate(()=>values.map(v=>v.slice()));const comboStart=await state();await p.keyboard.press('ArrowRight');const comboNext=await state();
 assert.notEqual(comboNext.mode,comboStart.mode);assert(comboNext.params.every((v,i)=>v>=10&&v<=94&&v!==stored[comboNext.mode][i]));
 await p.keyboard.press('ArrowLeft');assert.deepEqual(await state(),comboStart);await p.keyboard.press('ArrowRight');assert.deepEqual(await state(),comboNext);
 // Restore palette-only scope for existing tests.
 await p.click('#fsShuffleOptions');await p.locator('[data-shuffle-axis=palette]').click();await p.locator('[data-shuffle-axis=effect]').click();await p.locator('[data-shuffle-axis=params]').click();await p.click('#fsShuffleOptions');
 // Conditional typography and standard must participate deterministically.
 const eligibility=await p.evaluate(()=>{const before=shuffleSnapshot(),targets=new Set(shuffleTargets),random=Math.random;try{Math.random=()=>0;setArrangement('wide','editorial-asym');shuffleTargets=new Set(['typography','layout']);resetFullShuffle();stepFullTechnique(1);return {type:typographyMode,layout:layoutMode,verticalOnly:typographyApplicable('tate-chu-yoko','認識12','vertical'),horizontal:typographyApplicable('tate-chu-yoko','認識12','original')}}finally{Math.random=random;shuffleTargets=targets;applyShuffleSnapshot(before);resetFullShuffle();syncFullShuffle()}});assert.deepEqual(eligibility,{type:'original',layout:'original',verticalOnly:true,horizontal:false});
 // Restore the original effect-only scope for older traversal checks.
 await p.click('#fsShuffleOptions');await p.locator('[data-shuffle-axis=effect]').click();await p.locator('[data-shuffle-axis=palette]').click();await p.click('#fsShuffleOptions');await p.click('#fsShuffle');
 await p.click('#fsExit');await p.waitForFunction(()=>!isStageFull());await p.setViewportSize({width:320,height:640});await p.click('#fullscreenToggle');await p.waitForFunction(()=>isStageFull());await p.mouse.move(100,100);const bounds=await p.locator('#fullscreenTools').boundingBox();assert(bounds.x>=0&&bounds.x+bounds.width<=321);await p.click('#fsShuffleOptions');const panel=await p.locator('#fsShufflePanel').boundingBox();assert(panel.x>=0&&panel.x+panel.width<=321);const last=await p.locator('[data-shuffle-axis=params]').boundingBox();assert(last.x+last.width<=panel.x+panel.width);await p.click('#fsShuffleOptions');
 // Fallback branch with the same random traversal.
 await p.click('#fsExit');await p.waitForFunction(()=>!isStageFull());await p.evaluate(()=>stage.requestFullscreen=()=>Promise.reject(new Error('test fallback')));
 await p.click('#fullscreenToggle');await p.waitForFunction(()=>fullFallback);await p.click('#fsShuffle');const before=await current();await p.keyboard.press('ArrowRight');assert.notEqual(await current(),before);await p.keyboard.press('ArrowLeft');assert.equal(await current(),before);await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>isStageFull()),false);assert.deepEqual(errors,[]);
 console.log('Fullscreen: sequential, shuffle cycle, multi-axis scope, exact history, locked axes, URL, parameter dice, fade, narrow layout, CSS fallback passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
