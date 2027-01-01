// Writes the script tags of every page and the version behind each ?v=. A version
// is made from the content of the file, so it changes when the file does and a
// browser never mixes old files with new ones. With --check it only compares.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pages} from './pages.mjs';
const docs=new URL('../docs/',import.meta.url),files=new Map();
const read=f=>files.get(f)??(files.set(f,readFileSync(new URL(f,docs),'utf8')),files.get(f));
const hash=text=>createHash('sha256').update(text).digest('hex').slice(0,8);
const version=/([?&]v=)[\w-]*/g,asset=/((?:src|href)="\.\/((?:js|css)\/[\w./-]+\.(?:js|css)))(?:\?v=[\w-]*)?"/g;
const begin='<!-- BEGIN SCRIPTS (npm run sync) -->\n',end='\n<!-- END SCRIPTS -->';
const before=new Map();
for(const [page,list] of Object.entries(pages)){
 const html=read(page),tags=[...html.matchAll(/<script defer src="[^"]+"><\/script>/g)];
 let from=html.indexOf(begin),to=html.indexOf(end);
 before.set(page,html);
 if(from<0||to<0)throw Error(page+' needs the two comments '+begin.trim()+' and '+end.trim());
 if(tags.some(m=>m.index<from||m.index>to))throw Error(page+' has a deferred script outside the generated block: list it in scripts/pages.mjs');
 files.set(page,html.slice(0,from)+begin+list.map(f=>'<script defer src="./'+f+'"></script>').join('\n')+html.slice(to));
}
// Some scripts open the Lab in a hidden frame, and the Lab loads one of them
// itself. So its version is made from everything it loads, without the versions.
const bare=f=>read(f).replace(version,'$1');
const lab=hash(bare('lab.html').replace(asset,(_,tag,f)=>tag+hash(bare(f))+'"'));
const frame=/(\?thumbnail=1(?:&theater=1)?&v=)[\w-]*/g;
for(const f of new Set(Object.values(pages).flat())){
 const text=read(f),next=text.replace(frame,'$1'+lab);
 if(text.search(frame)>=0){before.set(f,text);files.set(f,next)}
}
for(const page of Object.keys(pages))files.set(page,read(page).replace(asset,(_,tag,f)=>tag+'?v='+hash(read(f))+'"'));
// The library of pictures and films stands by itself, with its own few files.
for(const page of ['art-direction/index.html','art-direction/timeline.html']){
 const html=read(page);before.set(page,html);
 files.set(page,html.replace(/((?:src|href)="(?:\.\/)?([\w-]+\.(?:js|css)))(?:\?v=[\w-]*)?"/g,(_,tag,f)=>tag+'?v='+hash(read('art-direction/'+f))+'"'));
}
const stale=[...before].filter(([f,text])=>text!==read(f)).map(([f])=>'docs/'+f);
if(process.argv.includes('--check')){
 if(stale.length){console.error('Out of date: '+stale.join(', ')+'\nRun: npm run sync');process.exit(1)}
 console.log('Script tags and versions valid:',before.size,'files');
}else{for(const [f,text] of before)if(text!==read(f))writeFileSync(new URL(f,docs),read(f));console.log('Script tags and versions:',stale.length,'files written')}
