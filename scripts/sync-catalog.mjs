import {readFileSync,writeFileSync} from 'node:fs';
const source=new URL('../docs/lab.html',import.meta.url);
const html=readFileSync(source,'utf8'),tags=[...html.matchAll(/<script defer src="\.\/(js\/(?:registry\.js|techniques\/[^"]+))"><\/script>/g)].map(m=>m[0]);
for(const name of ['index.html','catalog.html','explore.html','composition.html','composition-gallery.html']){const target=new URL('../docs/'+name,import.meta.url),catalog=readFileSync(target,'utf8');const updated=catalog.replace(/<!-- BEGIN TECHNIQUE SCRIPTS \(generated\) -->[\s\S]*?<!-- END TECHNIQUE SCRIPTS -->/,'<!-- BEGIN TECHNIQUE SCRIPTS (generated) -->\n'+tags.join('\n')+'\n<!-- END TECHNIQUE SCRIPTS -->');
writeFileSync(target,updated)}console.log('Catalog scripts synced:',tags.length);
