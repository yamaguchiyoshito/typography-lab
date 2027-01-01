import {readFileSync,readdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const docs=resolve(dirname(fileURLToPath(import.meta.url)),'../docs');
const html=readFileSync(resolve(docs,'lab.html'),'utf8');
const files=[...html.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert(files[0]==='js/registry.js'&&files.at(-1)==='js/app.js');
const techniques=files.filter(f=>f.startsWith('js/techniques/'));
assert.deepEqual([...techniques].sort(),readdirSync(resolve(docs,'js/techniques')).filter(f=>f.endsWith('.js')).map(f=>'js/techniques/'+f).sort());
const catalog=readFileSync(resolve(docs,"catalog.html"),"utf8");
const catalogFiles=[...catalog.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(catalogFiles,["js/registry.js",...techniques,"js/palettes.js","js/format-presets.js","js/layout-presets.js","js/background-expansion.js","js/music-backgrounds.js","js/background-presets.js","js/silhouette-assets.js","js/silhouette-presets.js","js/local-font-family.js","js/art-looks.js","js/art-compositions.js","js/art-directions.js","js/art-select.js","js/art-direction.js","js/art-field-references.js","js/art-references.js","js/catalog.js"],"Run npm run catalog:sync after adding techniques");
const explorer=readFileSync(resolve(docs,"explore.html"),"utf8");
const explorerFiles=[...explorer.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(explorerFiles,["js/registry.js",...techniques,"js/palettes.js","js/format-presets.js","js/layout-presets.js","js/background-expansion.js","js/music-backgrounds.js","js/background-presets.js","js/silhouette-assets.js","js/silhouette-presets.js","js/explore.js"],"Run npm run catalog:sync after adding techniques");
const home=readFileSync(resolve(docs,"index.html"),"utf8");
const homeFiles=[...home.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(homeFiles,["js/registry.js",...techniques,"js/home.js"],"Run npm run catalog:sync after adding techniques");
const scope=vm.createContext({});
for(const f of files){const source=readFileSync(resolve(docs,f),'utf8');const script=new vm.Script(source,{filename:f});if(f==='js/registry.js'||f.startsWith('js/techniques/'))script.runInContext(scope)}
const count=vm.runInContext('validateRegistry(); modes.length',scope);
assert(count===1536);
const expectedNew=[20,16,16,16,16,12,8];
assert.deepEqual(JSON.parse(vm.runInContext("JSON.stringify(Object.values(modes.slice(1096,1200).reduce((a,m)=>(a[m[1]]=(a[m[1]]||0)+1,a),{})))",scope)),expectedNew);
assert.deepEqual(JSON.parse(vm.runInContext("JSON.stringify(Object.values(modes.slice(1200,1260).reduce((a,m)=>(a[m[1]]=(a[m[1]]||0)+1,a),{})))",scope)),[10,10,10,10,10,10]);
assert.deepEqual(JSON.parse(vm.runInContext("JSON.stringify(Object.values(modes.slice(1260,1284).reduce((a,m)=>(a[m[1]]=(a[m[1]]||0)+1,a),{})))",scope)),[8,8,8]);
console.log('Registry valid:',count,'techniques in',techniques.length,'files');

const fieldPainters=['js/art-field-time.js','js/art-field-material.js','js/art-field-print.js',
 'js/art-conditions-glyphs.js','js/art-conditions-paper.js','js/art-conditions-reading.js'];
const painterIndex=files.indexOf('js/art-painter.js');
assert(painterIndex>=fieldPainters.length);
assert.deepEqual(files.slice(painterIndex-fieldPainters.length,painterIndex),fieldPainters);
const composition=readFileSync(resolve(docs,'composition.html'),'utf8');
const compositionFiles=[...composition.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(compositionFiles,["js/registry.js",...techniques,"js/palettes.js","js/gif.js","js/local-font-family.js","js/art-looks.js","js/art-compositions.js","js/art-directions.js","js/art-select.js","js/art-direction.js","js/art-construct.js","js/art-optical.js","js/art-glitch.js","js/art-print-nature.js","js/art-letterforms.js","js/art-poster.js","js/art-poetry.js","js/art-manuscripts.js","js/art-sleeves.js","js/art-atlas.js","js/art-readings.js","js/art-impressions.js","js/art-series.js","js/art-signals.js",...fieldPainters,"js/art-painter.js","js/renderer.js","js/composition-engine.js","js/composition-recipes.js","js/composition-source.js","js/composition.js"]);
assert(files.includes('js/renderer.js'));assert(files.includes('js/layout-engine.js'));assert(files.includes('js/editorial-layouts.js'));assert(files.includes('js/editorial-typography.js'));assert(files.includes('js/advanced-typography.js'));assert(files.includes('js/layout-presets.js'));assert(files.indexOf('js/fullscreen-shuffle.js')>=0&&files.indexOf('js/fullscreen-shuffle.js')<files.indexOf('js/app.js'));
// Classic scripts share a single global lexical scope in the browser.
const gallery=readFileSync(resolve(docs,"composition-gallery.html"),"utf8");
const galleryFiles=[...gallery.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(galleryFiles,["js/registry.js",...techniques,"js/palettes.js","js/local-font-family.js","js/art-looks.js","js/art-compositions.js","js/art-directions.js","js/art-select.js","js/art-direction.js","js/art-construct.js","js/art-optical.js","js/art-glitch.js","js/art-print-nature.js","js/art-letterforms.js","js/art-poster.js","js/art-poetry.js","js/art-manuscripts.js","js/art-sleeves.js","js/art-atlas.js","js/art-readings.js","js/art-impressions.js","js/art-series.js","js/art-signals.js",...fieldPainters,"js/art-painter.js","js/renderer.js","js/composition-engine.js","js/composition-recipes.js","js/composition-source.js","js/composition-gallery.js"]);
for(const group of [files,catalogFiles,compositionFiles,galleryFiles])new vm.Script(group.map(f=>readFileSync(resolve(docs,f),'utf8')).join('\n;\n'));

// Every public page shares the brand and borderless navigation. Home exposes only the core three destinations.
const publicPages=['index.html','lab.html','catalog.html','explore.html','composition.html','composition-gallery.html'];
const navLabels=['実験室','技法索引','組合せギャラリー','表現合成実験室','合成表現ギャラリー'];
for(const [i,file] of publicPages.entries()){
 const page=readFileSync(resolve(docs,file),'utf8');
 const header=page.match(/<header class="site-header">([\s\S]*?)<\/header>/)?.[1];
 assert(header,file+' has shared header');
 assert(page.includes('href="./css/site-header.css?v=2"'));
 if(file==='catalog.html'){
  assert.equal(header,'<a class="site-brand" href="./index.html">Typography Lab.</a>','Catalog header should contain only the brand link to the homepage');
  continue;
 }
 assert(header.includes('>Typography Lab.</a>'),file+' has exact brand');
 const nav=header.match(/<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
 const links=[...nav.matchAll(/<a href="\.\/([^"?]+)(?:\?[^"]*)?"[^>]*>([^<]+)<\/a>/g)];
 const visibleCount=i<4?3:5;
 assert.deepEqual(links.map(x=>x[1]),[...publicPages.slice(1,1+visibleCount),...(i<4?['theater.html']:[])]);
 assert.deepEqual(links.map(x=>x[2]),[...navLabels.slice(0,visibleCount),...(i<4?['Theater']:[])]);
 assert.equal((header.match(/aria-current="page"/g)||[]).length,1);
 assert(!/[↗→]/.test(header));
}
assert.match(readFileSync(resolve(docs,'css/site-header.css'),'utf8'),/\.site-header\s*\{[^}]*justify-content:\s*flex-start;/,'Header must override page-specific navigation alignment');
assert(!/href="\.\/composition(?:-gallery)?\.html/.test(home),'Home must not link to either composition page');
assert.equal((home.match(/class="destination"/g)||[]).length,3);
console.log('Shared header valid: six public pages, three home destinations');

// Home previews must be in the initial document, never replaced by an iframe renderer.
const homeThumbnails=[...home.matchAll(/<img src="data:image\/webp;base64,([A-Za-z0-9+/=]+)" width="640" height="400" alt="" decoding="sync">/g)];
assert.equal(homeThumbnails.length,9,'Nine static home thumbnails required');
assert.equal(new Set(homeThumbnails.map(m=>m[1])).size,9);
for(const m of homeThumbnails){const bytes=Buffer.from(m[1],'base64');assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP')}
assert(!readFileSync(resolve(docs,'js/home.js'),'utf8').includes('createElement'));
console.log('Homepage thumbnail assets valid: nine inline WebP previews');


// Check the illustrated sources for each active direction.
const refData=['art-field-references.js','art-references.js'].map(f=>readFileSync(resolve(docs,'js',f),'utf8')).join('\n;\n');
const [refSet,selection]=vm.runInNewContext(refData+'\n;[artReferences,tokyoSelection]');
const artFiles=['js/art-looks.js','js/art-compositions.js','js/art-directions.js','js/art-select.js','js/art-direction.js'];
for(const page of ['lab.html','theater.html','catalog.html','composition.html','composition-gallery.html']){
 const scripts=[...readFileSync(resolve(docs,page),'utf8').matchAll(/<script defer src="\.\/([^"?]+)/g)].map(m=>m[1]),at=scripts.indexOf(artFiles[0]);
 assert.deepEqual(scripts.slice(at,at+artFiles.length),artFiles,page+' loads the Art Direction parts in order');
}
const [active,looks,compositions,directions]=vm.runInNewContext(artFiles.map(f=>readFileSync(resolve(docs,f),'utf8')).join('\n;\n')
 +'\n;[ArtDirection.activeProfiles,artLooks,[...artCompositions.values()],artDirections]',{window:{}});
const techniqueNames=JSON.parse(vm.runInContext('JSON.stringify(modes.map(m=>m[0]))',scope));
// Directions only refer to looks and compositions. Nothing may dangle or be orphaned.
assert.deepEqual([...new Set(Array.from(directions,d=>d.look))].sort(),Object.keys(looks).sort());
const referred=new Set(Array.from(directions,d=>[...d.compositions]).flat());
assert.deepEqual([...referred].sort(),Array.from(compositions,c=>c.id).sort());
for(const d of directions)assert.equal(new Set(Array.from(d.compositions,id=>compositions.find(c=>c.id===id).tech)).size,d.compositions.length,d.id+' uses each technique once');
for(const d of directions)for(const id of d.compositions){
 const c=compositions.find(c=>c.id===id);
 assert(Number.isInteger(c.tech)&&c.tech>=1&&c.tech<=count,id+' names a registered technique');
 assert(c.params.length===2&&c.params.every(([a,b])=>0<=a&&a<=b&&b<=100),id+' has two slider ranges');
 assert(!c.preview||c.preview.length===2&&c.preview.every((v,i)=>c.params[i][0]<=v&&v<=c.params[i][1]),id+' starts inside its ranges');
 assert(c.minGlyphs===undefined||Number.isInteger(c.minGlyphs)&&c.minGlyphs>1,id+'.minGlyphs');
 assert(c.script===undefined||c.script==='ja',id+'.script');
 if(c.minGlyphs||c.script)assert(d.input?.includes('「'+techniqueNames[c.tech-1]+'」'),d.id+' says which titles suit '+id);
 assert(!c.palettes||c.palettes.every(i=>looks[d.look].colors[i]),id+' names colours of '+d.look);
}
// The wording must agree with what is generated.
const kanjiNumber=n=>'零一二三四五六七八九'[n];
const ruleFields=['intent','composition','type','color','surface','avoid'],steering=/ドラッグ|キーで|つまみ|共有URL|副題が空|区切る(?:と|か)/;
for(const d of directions){
 for(const key of ruleFields)assert(/。$/.test(d[key]),d.id+'.'+key+' is a complete rule');
 assert(!d.input||/。$/.test(d.input),d.id+'.input');
 for(const id of d.compositions){
  const name=techniqueNames[compositions.find(c=>c.id===id).tech-1];
  assert(d.composition.includes('「'+name+'」'),d.id+' describes its composition '+name);
 }
 const sets=looks[d.look].colors;
 assert(d.color.startsWith(kanjiNumber(sets.length)+'組。'),d.id+' counts its colour sets');
 // Controls and disclaimers belong to input, not to the look of the page.
 for(const key of ['type','color','surface','avoid'])assert(!steering.test(d[key]),d.id+'.'+key+' explains a control');
 const works=refSet[d.id].map(r=>r.title).join('\n');
 for(const [,title] of d.composition.matchAll(/《(.+?)》/g))assert(works.includes(title),d.id+' cites '+title+' without a source');
}
console.log('Art Direction valid:',directions.length,'directions,',compositions.length,'compositions,',Object.keys(looks).length,'looks');
assert.equal(active.length,70);
assert.equal(active.filter(p=>p.collection==='readings').length,12);
assert.equal(active.filter(p=>p.collection==='emerging').length,12);
assert.equal(active.filter(p=>p.collection==='conditions').length,12);
assert.deepEqual(Object.keys(refSet).sort(),Array.from(active,p=>p.id).sort());
const images=new Set(),sources=new Set(),fieldImages=new Map(),fieldWorks=new Set();
function checkImage(file){
 assert.match(file,/^[a-z0-9-]+\.webp$/);
 const bytes=readFileSync(resolve(docs,'assets/references',file));
 assert.equal(bytes.toString('ascii',0,4),'RIFF',file);
 assert.equal(bytes.toString('ascii',8,12),'WEBP',file);
 images.add(file);
}
function checkFieldWork(ref){
 assert(ref.title&&ref.note&&ref.credit&&ref.images.length>0);
 const urls=[ref.url,...ref.sources];
 assert(urls.every(url=>new URL(url).protocol==='https:'),ref.title);
 assert.equal(ref.imageSources.length,ref.images.length,ref.title);
 assert.equal(ref.imageSources[0],ref.url,ref.title);
 assert.equal(new Set(ref.images).size,ref.images.length,ref.title);
 for(const [i,file] of ref.images.entries()){
  const source=ref.imageSources[i];
  assert(urls.includes(source),file);
  checkImage(file);
  // A repeated photograph in the Tokyo selection must keep its work and source.
  if(fieldImages.has(file))assert.deepEqual(fieldImages.get(file),[ref.title,source],file);
  fieldImages.set(file,[ref.title,source]);
 }
 fieldWorks.add(ref.title);
}
for(const {id:key,collection} of active){
 const refs=refSet[key];
 assert.equal(refs?.length,['emerging','conditions'].includes(collection)?2:collection==='readings'?3:10,'Unexpected reference count for '+key);
 for(const [i,ref] of refs.entries()){
  assert(ref.title&&ref.note&&ref.credit&&new URL(ref.url).protocol==='https:',key);
  const file=key+'-'+i+'.webp';
  if(['emerging','conditions'].includes(collection)){
   if(collection==='conditions'){
    assert.equal(ref.images.length,ref.captions.length);
    assert(ref.captions.every(c=>c.trim()));
   }
   assert.equal(ref.images[0],file);
   checkFieldWork(ref);
  }else checkImage(file);
  assert(!sources.has(ref.url),'Duplicate direction source: '+ref.url);
  sources.add(ref.url);
 }
}
assert.equal(sources.size,424);
assert.equal(fieldWorks.size,48);
assert.equal(fieldImages.size,122);
assert.equal(selection.length,11);
assert.equal(new Set(selection.map(ref=>ref.title)).size,11);
for(const ref of selection){
 assert.equal(ref.images.length,1);
 checkFieldWork(ref);
}
assert.equal(fieldWorks.size,56);
assert.equal(fieldImages.size,130);
assert.equal(images.size,506);
assert.deepEqual([...images].sort(),readdirSync(resolve(docs,'assets/references')).filter(name=>name.endsWith('.webp')).sort());
console.log('Art Direction references:',sources.size,'direction sources,',selection.length,'Tokyo selections,',images.size,'local images');
