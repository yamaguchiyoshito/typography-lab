// Runs the tests, four at a time. Each is a program of its own: it fails by itself
// and can be run alone with `node tests/<folder>/<name>.cjs`. The folders are those
// of docs/js, so tests/jacket is for docs/js/jacket.
//   node scripts/test.mjs                 all
//   node scripts/test.mjs jacket swiss    those with one of these words in folder or name
//   node scripts/test.mjs --changed       those which belong to what differs from main
//   --since=REF   compare with another commit    --list   only name them
//   --part=2/4    the second of four parts, for as many machines    --at-once=2
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {spawn,execFileSync} from 'node:child_process';
import {availableParallelism} from 'node:os';
import {fileURLToPath} from 'node:url';
import {pages} from './pages.mjs';
const root=fileURLToPath(new URL('..',import.meta.url));process.chdir(root);
const flags=process.argv.slice(2).filter(a=>a.startsWith('--')),words=process.argv.slice(2).filter(a=>!a.startsWith('--'));
const all=readdirSync('tests',{recursive:true}).filter(f=>/\.(cjs|py)$/.test(f)&&!f.startsWith('lib/')).sort(),source=new Map(all.map(f=>[f,readFileSync('tests/'+f,'utf8')]));
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',maxBuffer:1e9,stdio:['ignore','pipe','ignore']});

// A test belongs to a script when both are in the folder of the same name, or when it
// calls what the script declares. What everything stands on and no test calls by name
// is tried by all.
function belonging(file,text){
 const stem=file.replace(/.*\//,'').replace(/\.\w+$/,''),has=(...w)=>all.filter(t=>w.some(x=>t.includes(x))),folder=file.split('/')[2]+'/';
 if(file.startsWith('tests/'))return file.startsWith('tests/lib/')?all.filter(t=>source.get(t).includes(stem)):all.filter(t=>'tests/'+t===file);
 if(/\.md$|^scripts\/|^\.github\/|^package\.json$|^\.gitignore$/.test(file))return [];
 if(/^(mac|ios)\//.test(file))return has('mac-shell','touch-page','ios/install');
 if(file.startsWith('docs/tools/'))return file.includes('youtube')?has('theater-youtube'):has('music-bridge','theater-spotify');
 if(file.startsWith('docs/art-direction/'))return has('pages/film-');
 if(file.startsWith('docs/js/techniques/'))return has('techniques/','pages/catalog','pages/home',...text.includes('swiss')?['swiss']:[]);
 if(!file.startsWith('docs/js/'))return all.filter(t=>source.get(t).includes(stem+'.html')||t.includes(stem));
 const names=new Set([...text.matchAll(/^(?:async )?(?:const|let|var|function\*?|class) +([\w$]{6,})/gm),...text.matchAll(/(?<![\w$.'"])([a-z][\w$]{7,})=(?:async *)?(?:function|\(|[a-z]+=>)/g)].map(m=>m[1]));
 // Only where the test opens a page which loads the script.
 const on=Object.keys(pages).filter(p=>pages[p].includes(file.slice(5))),opens=t=>{const seen=Object.keys(pages).filter(p=>source.get(t).includes(p.replace('.html','')));return !on.length||!seen.length||seen.some(p=>on.includes(p))};
 const found=all.filter(t=>opens(t)&&[...source.get(t).matchAll(/[\w$]{6,}/g)].some(m=>names.has(m[0])));
 return !found.length&&folder==='core/'?all:all.filter(t=>t.startsWith(folder)||found.includes(t));
}
function changed(){
 const since=flags.find(f=>f.startsWith('--since='))?.slice(8)||git('merge-base','HEAD','origin/main').trim();
 const files=new Set([...git('diff','--name-only',since).split('\n'),...git('ls-files','--others','--exclude-standard').split('\n')].filter(Boolean)),picked=new Set();
 // What `npm run sync` writes is no change of its own.
 const plain=t=>t.replace(/([?&]v=)[\w-]*/g,'$1').replace(/<script defer[^>]*><\/script>|<!--.*?-->|\s/g,'');
 for(const file of files){
  const now=existsSync(file)?readFileSync(file,'utf8'):'';let old='';try{old=git('show',since+':'+file)}catch{}
  if(plain(now)===plain(old))continue;
  const tests=belonging(file,now||old);tests.forEach(t=>picked.add(t));
  console.log(file+' → '+(tests.length===all.length?'all':tests.length));
 }
 return all.filter(t=>picked.has(t));
}
const list=flags.includes('--changed')||flags.some(f=>f.startsWith('--since='))?changed():words.length?all.filter(t=>words.some(w=>t.includes(w))):all;
if(!list.length){console.log(words.length?'No test is named like that.':'No test belongs to these changes.');process.exit(words.length?1:0)}

const failed=[],start=Date.now(),seconds=t=>((Date.now()-t)/1000).toFixed(0)+'s';
// The longest first, so that none of them is left over at the end.
const long=['webgl2','smoke','composition-gallery','theater-jacket.','film-library','art-studies','lab-ui','mac-shell','composition.','catalog','theater-lyrics-find','theater-shelf'],rank=t=>{const i=long.findIndex(w=>t.includes('/'+w));return i<0?99:i};
const value=n=>flags.find(f=>f.startsWith('--'+n+'='))?.split('=')[1],[part,parts]=(value('part')||'1/1').split('/').map(Number);
if(!(part>=1&&part<=parts))throw Error('--part=1/4 to --part=4/4');
const queue=[...list].sort((a,b)=>rank(a)-rank(b)).filter((_,i)=>i%parts===part-1),total=queue.length;
if(flags.includes('--list')){console.log(queue.join('\n'));process.exit()}
const run=file=>new Promise(done=>{
 const from=Date.now(),child=spawn(file.endsWith('.py')?'python3':process.execPath,['tests/'+file],{env:{...process.env,PYTHONDONTWRITEBYTECODE:'1'}});let out='';
 const limit=setTimeout(()=>{out+='\nStopped after fifteen minutes.';child.kill('SIGKILL')},900000);
 for(const s of [child.stdout,child.stderr])s.on('data',d=>{out=(out+d).slice(-20000)});
 child.on('close',code=>{clearTimeout(limit);if(code){failed.push(file);console.log('FAIL '+file+' '+seconds(from)+'\n'+out.trim().slice(0,3000).replace(/^/gm,'     '))}else console.log('ok   '+file+' '+seconds(from));done()});
});
await Promise.all(Array.from({length:Math.min(Number(value('at-once'))||4,availableParallelism())},async()=>{while(queue.length)await run(queue.shift())}));
console.log(failed.length?'\n'+failed.length+' of '+total+' failed in '+seconds(start)+'. Alone:\n'+failed.map(f=>(f.endsWith('.py')?'python3':'node')+' tests/'+f).join('\n'):'\nAll '+total+' passed in '+seconds(start));
process.exit(failed.length?1:0);
