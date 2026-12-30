const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});try{
 const p=await browser.newPage({viewport:{width:960,height:720},acceptDownloads:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const base='file://'+path.resolve(__dirname,'../docs/lab.html');await p.goto(base+'?tech=1311#play=0&text=認識のかたち');await p.waitForFunction(()=>labUIReady);
 const proof=await p.evaluate(()=>{
  playing=false;const profile=ArtDirection.byId.get('pop-art'),reg=labArtRegistry(),bad=[],all=[];
  const snap=(s)=>{setArrangement(s.typography,s.layout);setBackground({id:s.background,strength:s.bgStrength,scale:s.bgScale,motion:0});applyPalette(s.ink,s.bg);$('font').value=s.font||'sans-serif';$('weight').value='900';$('size').value=s.size||108;selectMode(s.tech-1);values[mode]=[s.a,s.b];t=.8;seed=s.seed||321;dirty=true;render();return canvas.toDataURL('image/webp',.85)};
  for(let i=0;i<profile.rule.recipes.length;i++){
   const state=ArtDirection.generate({text:'認識のかたち',ink:'#171716',bg:'#ffdb28'},reg,'pop-art',{random:()=>.42,recipeIndex:i});
   if(!profile.rule.recipes.some(r=>r[0]===state.tech&&r[1]===state.layout&&r[2]===state.typography&&r[3]===state.background))bad.push('recipe '+i);
   if(ArtDirection.contrast(state.ink,state.bg)<3)bad.push('contrast '+i);
   all.push({name:modes[state.tech-1][0],image:snap(state),state});
  }
  const axes=[];
  for(const [name,ids,field] of [['effect',popEffectIds,'tech'],['typography',popTypographyRows.map(r=>r[0]),'typography'],['layout',popLayoutRows.map(r=>r[0]),'layout'],['background',popBackgroundRows.map(r=>r[0]),'background']]){
   const images=new Set();
   for(const id of ids){const s={tech:1311,typography:'original',layout:'original',background:'plain',bgStrength:60,bgScale:100,ink:'#fff0d0',bg:'#c91f42',a:40,b:55,size:110,font:'sans-serif',[field]:id};
    const a=snap(s);images.add(a);if(name==='effect'){const b=snap({...s,a:78});const c=snap({...s,a:78,b:85});if(a===b||b===c)bad.push('parameter '+id)}}
   axes.push([name,ids.length,images.size]);
  }
  for(const [name,f,b] of popPalettes){if(ArtDirection.contrast(f,b)<3)bad.push('palette '+name)}
  return {count:modes.length,axes,bad,all,palettes:popPalettes.length}
 });
 console.log({count:proof.count,axes:proof.axes,bad:proof.bad,palettes:proof.palettes});assert.equal(proof.count,1320);assert.deepEqual(proof.bad,[]);assert.deepEqual(proof.axes,[['effect',10,10],['typography',8,8],['layout',8,8],['background',8,8]]);assert.equal(new Set(proof.all.map(x=>x.image)).size,10);
 const m=await browser.newPage({viewport:{width:1280,height:1050}});await m.setContent('<body style="margin:12px;background:#eee;font:14px sans-serif"><main style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+proof.all.map(x=>'<div><img style="width:100%;aspect-ratio:1.65;object-fit:contain" src="'+x.image+'"><div>'+x.name+'</div></div>').join('')+'</main></body>');await m.screenshot({path:'/tmp/pop-art-recipes.png',fullPage:true});await m.close();
 const state=proof.all[0].state;await p.goto(base+'?tech='+state.tech+'#'+new URLSearchParams({...state,artMode:'pop-art',play:0}));await p.waitForFunction(()=>labUIReady&&labArtCurrent==='pop-art');const image=await p.evaluate(()=>{render();return canvas.toDataURL()});await p.reload();await p.waitForFunction(()=>labUIReady);assert.equal(await p.evaluate(()=>{render();return canvas.toDataURL()}),image);
 await p.locator('[data-lab-panel=effect]').first().click();assert.equal(await p.locator('#labEffectChoices button').count(),10);await p.locator('#labAllTech summary').click();await p.locator('#search').fill('Pop Art');assert.equal(await p.locator('#list .tech').count(),10);
 const cat=base.replace('lab.html','catalog.html');for(const [axis,count] of [['effect',10],['typography',8],['layout',8],['background',8],['palette',12]]){
  await p.goto(cat+'#axis='+axis);await p.waitForFunction(a=>document.querySelector('[data-axis="'+a+'"]').getAttribute('aria-pressed')==='true',axis);await p.selectOption('#category','Pop Art');assert.equal(await p.locator('.entry').count(),count);await p.waitForSelector('.entry img.entry-thumb',{timeout:30000});const href=await p.locator('.entry').first().getAttribute('href');assert(href.includes('tech=13'));const u=new URL(href,p.url());assert(new URLSearchParams(u.hash.slice(1)).has('ink'));
 }
 await p.goto(cat+'#axis=artDirection');await p.fill('#query','ポップアート');await p.waitForFunction(()=>document.querySelectorAll('.entry').length===1);await p.waitForSelector('.entry img');const artHref=await p.locator('.entry').getAttribute('href');assert(artHref.includes('tech=1311')&&artHref.includes('artMode=pop-art'));
 assert.deepEqual(errors,[]);console.log('Pop Art: ten distinct recipes, 34 independent techniques, 12 palettes, parameter sensitivity, URL and catalog passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
