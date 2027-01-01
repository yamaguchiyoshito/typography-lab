const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const url=name=>pathToFileURL(path.resolve(__dirname,'../../docs',name+'.html')).href;
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:1100,height:760},acceptDownloads:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url('lab')+'?tech=1285#play=0');
  await p.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady);
  const proof=await p.evaluate(async()=>{
   await artFontReady;
   const options=[...$('font').options].map(o=>o.value);
   const unloaded=japaneseDisplayFonts.filter(([value])=>displayFontPending(value)).length;
   const c=document.createElement('canvas');c.width=900;c.height=130;const ctx=c.getContext('2d');
   function pixels(font,text){ctx.clearRect(0,0,900,130);ctx.font='700 64px '+font;ctx.fillText(text,12,95);return c.toDataURL()}
   const faces=[];
   for(const [value,label,file,kanji] of japaneseDisplayFonts){
    const face=await loadDisplayFont(value);
    const text=kanji?'認識のかたち 日本語':'ひらがな カタカナ';
    const image=pixels(value,text),fallback=pixels(value.slice(value.indexOf(',')+1),text);
    faces.push({value,label,file,loaded:face?.status==='loaded',different:image!==fallback,kanjiPool:japaneseFonts.has(value),kanji,listed:options.filter(v=>v===value).length});
   }
   return {faces,unloaded,count:new Set(options).size};
  });
  assert.equal(proof.count,51);
  assert.equal(proof.faces.length,16);
  assert(proof.unloaded>0,'display faces should not all load with the default page');
  for(const f of proof.faces){
   assert(f.loaded&&f.different&&f.listed===1,JSON.stringify(f));
   assert.equal(f.kanjiPool,f.kanji,f.label);
  }
  const selected=proof.faces.find(f=>f.label==="ひな明朝").value;
  await p.goto(url('lab')+'?tech=1285#'+new URLSearchParams({font:selected,text:'認識のかたち',play:0}));
  await p.waitForFunction(value=>$('font').value===value&&!displayFontPending(value)&&!dirty,selected);
  assert.equal(await p.evaluate(()=>new URLSearchParams(new URL(makeShareUrl()).hash.slice(1)).get('font')),selected);
  const distinct=await p.evaluate(async()=>{
   const a=canvas.toDataURL();$('font').value='sans-serif';dirty=true;render();return a!==canvas.toDataURL()
  });
  assert(distinct,'shared URL should render the bundled face, not fallback');
  await p.goto(url('composition')+'?tech=1285&'+new URLSearchParams({font:selected,text:'認識のかたち'}));
  await p.waitForFunction(value=>typeof recipe!=='undefined'&&recipe.font===value&&!displayFontPending(value)&&frameIndex>=0,selected,{timeout:20000});
  assert.equal(await p.inputValue('#font'),selected);
  await p.goto(url('composition-gallery'));
  await p.waitForFunction(value=>[...document.querySelectorAll('#galleryFont option')].some(o=>o.value===value),selected);
  await p.goto(url('theater')+'?tech=1285#'+new URLSearchParams({font:selected,text:'認識のかたち',play:0}));
  await p.waitForFunction(value=>typeof registry!=='undefined'&&registry?.fonts.some(([v])=>v===value)&&current?.state.font===value,selected,{timeout:30000});
  assert.deepEqual(errors,[]);
  console.log('16 display faces loaded, 51 unique presets; 16 distinct real glyph renderings; populated Japanese-only pool, URL restore, composition, composition gallery and Theater passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
