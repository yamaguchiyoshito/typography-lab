const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const url=name=>pathToFileURL(path.resolve(__dirname,'../../docs',name+'.html')).href;
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:920,height:690}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url('lab')+'?tech=1285#play=0');
  await page.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady);
  const proof=await page.evaluate(async()=>{
   const faces=await artFontReady;
   const reg=labArtRegistry(), directions={},families=reg.fonts.map(([v])=>v);
   const active=ArtDirection.activeProfiles;
   const c=document.createElement('canvas');c.width=600;c.height=100;
   const ctx=c.getContext('2d');
   function pixels(f,t){
    ctx.clearRect(0,0,600,100);ctx.font='700 66px '+f;ctx.fillText(t,0,75);return c.toDataURL();
   }
   for(const p of active){
    for(const [lang,text] of [['ja','認識のかたち'],['latin','Night Shift']]){
     const choices=ArtDirection.fontChoices(p,text,families);
     const first=ArtDirection.generate({text},reg,p.id,{axes:['font']}).font;
     const locked=ArtDirection.generate({text,font:'serif'},reg,p.id,{axes:['params']}).font;
     const local=ArtDirection.generate({text},reg,p.id,{axes:['font'],fonts:['local:User Face']}).font;
     if(!choices.length||first!==choices[0]||locked!=='serif'||local!=='local:User Face')throw Error(p.id+' '+lang);
     directions[p.id+'/'+lang]=choices;
    }
   }
   const diff=[['Dela Gothic One','認識のかたち'],['Alfa Slab One','Night Shift']].map(([name,text])=>{
    const value=families.find(f=>f.includes(name));
    return !!value&&pixels(value,text)!==pixels(value.slice(value.indexOf(',')+1),text);
   });
   return {directions,diff,faces:faces.map(f=>f?.status),families,legacy:[...legacyFontLabels.keys()]};
  });
  assert.deepEqual(proof.faces,['loaded','loaded','loaded']);
  assert.deepEqual(proof.diff,[true,true]);
  assert.equal(new Set(proof.families).size,51);
  assert.equal(Object.keys(proof.directions).length,140);
  for(const [font,expected] of [['Dela Gothic One',['pop-art/ja','brutalism/ja','constructivism/ja','zuan/ja','psychedelic/ja','phototone/ja','coverage/ja','inlay/ja']],['Alfa Slab One',['letterpress/latin']]]){
   const assigned=Object.entries(proof.directions).filter(([,v])=>v.some(f=>f.includes(font)));
   assert.deepEqual(assigned.map(([id])=>id).sort(),expected.sort());
   assert(assigned.every(([,v])=>v[0].includes(font)));
  }
  assert.equal(proof.legacy.length,5);
  for(const font of proof.legacy){
   assert(!proof.families.includes(font));
   await page.goto(url('lab')+'?tech=1285#'+new URLSearchParams({font,play:0}));
   await page.waitForFunction(font=>document.getElementById('font')?.value===font,font,{timeout:5000});
   assert.equal(await page.evaluate(()=>new URLSearchParams(new URL(makeShareUrl()).hash.slice(1)).get('font')),font);
   await page.evaluate(()=>nextFont());
   assert.equal(await page.inputValue('#font'),proof.families[0]);
  }
  assert.deepEqual(errors,[]);
  console.log('51 presets, 3 eager bundled faces, distinct glyphs, 140 assignments, font locks, local-only pool and 5 legacy URLs passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
