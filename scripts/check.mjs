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
assert.deepEqual(catalogFiles,["js/registry.js",...techniques,"js/catalog.js"],"Run npm run catalog:sync after adding techniques");
const explorer=readFileSync(resolve(docs,"explore.html"),"utf8");
const explorerFiles=[...explorer.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(explorerFiles,["js/registry.js",...techniques,"js/palettes.js","js/explore.js"],"Run npm run catalog:sync after adding techniques");
const home=readFileSync(resolve(docs,"index.html"),"utf8");
const homeFiles=[...home.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(homeFiles,["js/registry.js",...techniques,"js/home.js"],"Run npm run catalog:sync after adding techniques");
const scope=vm.createContext({});
for(const f of files){const source=readFileSync(resolve(docs,f),'utf8');const script=new vm.Script(source,{filename:f});if(f==='js/registry.js'||f.startsWith('js/techniques/'))script.runInContext(scope)}
const count=vm.runInContext('validateRegistry(); modes.length',scope);
assert(count===1096);
console.log('Registry valid:',count,'techniques in',techniques.length,'files');

const composition=readFileSync(resolve(docs,'composition.html'),'utf8');
const compositionFiles=[...composition.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(compositionFiles,["js/registry.js",...techniques,"js/palettes.js","js/gif.js","js/renderer.js","js/composition-engine.js","js/composition-recipes.js","js/composition-source.js","js/composition.js"]);
assert(files.includes('js/renderer.js'));
// Classic scripts share a single global lexical scope in the browser.
const gallery=readFileSync(resolve(docs,"composition-gallery.html"),"utf8");
const galleryFiles=[...gallery.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1].split("?")[0]);
assert.deepEqual(galleryFiles,["js/registry.js",...techniques,"js/palettes.js","js/renderer.js","js/composition-engine.js","js/composition-recipes.js","js/composition-source.js","js/composition-gallery.js"]);
for(const group of [files,compositionFiles,galleryFiles])new vm.Script(group.map(f=>readFileSync(resolve(docs,f),'utf8')).join('\n;\n'));
