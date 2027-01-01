const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const site='https://yamaguchiyoshito.github.io/typography-lab/',docs=path.resolve(__dirname,'../../docs');
// Links which are out in the world. A change of the code must not break them.
const kept=JSON.parse(fs.readFileSync(path.join(__dirname,'share-code-links.json'),'utf8'));
const ShareCode=new Function(fs.readFileSync(path.join(docs,'js/core/share-code.js'),'utf8')+';return ShareCode')();
for(const [short,whole] of kept)assert.equal(ShareCode.expand(site+short),site+whole,'a link from before: '+short);
// The card of the site, the same for every page.
const size=fs.readFileSync(path.join(docs,'assets/card.png'));assert.deepEqual([size.readUInt32BE(16),size.readUInt32BE(20)],[1200,630]);
for(const f of fs.readdirSync(docs).filter(f=>f.endsWith('.html'))){const s=fs.readFileSync(path.join(docs,f),'utf8'),meta=k=>new RegExp('<meta (?:property|name)="'+k+'" content="([^"]+)"').exec(s)?.[1];
 assert.equal(meta('og:image'),site+'assets/card.png',f);assert.equal(meta('twitter:card'),'summary_large_image',f);assert.equal(meta('og:title'),/<title>([^<]*)/.exec(s)[1],f);assert(meta('og:description')&&meta('og:description')===meta('description'),f);assert(!meta('og:url'),f+': a fixed address would drop the work from the link')}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const c=await b.newContext({viewport:{width:900,height:700},permissions:['clipboard-read','clipboard-write']}),errors=[],asked=[];
 await c.route('**/*',r=>{const u=new URL(r.request().url());asked.push(u.href);const f=path.join(docs,decodeURIComponent(u.pathname.slice(16)));return u.href.startsWith(site)&&fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404})});
 const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
 const shown=q=>q.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 await p.goto(site+'theater.html?tech=1285#text=夜を渡る風&subtitle=架空の楽団&play=0');await shown(p);
 // Works of the Theater, strange settings, and settings nobody knows yet.
 const r=await p.evaluate(()=>{const sizes=[],wrong=[],ms=[];let s=current.state;const go=u=>{const t=performance.now(),short=ShareCode.shorten(u);ms.push(performance.now()-t);if(ShareCode.expand(short)!==new URL(u).href)wrong.push(u);return short};
  for(let i=0;i<40;i++){s=generateRaw(s);const u=theaterUrl(s);sizes.push([u.length-location.pathname.length-location.origin.length,go(u).split('#z=')[1].length])}
  const at=(o,tech='?tech=7')=>location.origin+location.pathname+tech+'#'+new URLSearchParams(o);
  const odd=[{text:''},{text:'a=b&c#d?%20+\n\t|~"\''},{text:'🌿👩‍👩‍👧 한국어 العربية'},{text:'x',someday:'1',empty:''},{text:'寿限無'.repeat(300)},{text:String.fromCharCode(...Array.from({length:255},(_,i)=>i+1))}].map(o=>at(o)).concat(at({text:'z'},''));odd.forEach(go);
  const long=at({text:'長'.repeat(3000)}),good=go(at({text:'夜'})),bent=[good.slice(0,-1),good.slice(0,-5),good+'A',good.slice(0,-3)+(good.at(-3)==='a'?'b':'a')+good.slice(-2),good.split('#')[0]+'#z=',good.split('#')[0]+'#z=%E3'];
  const med=a=>a.sort((x,y)=>x-y)[a.length>>1];return {whole:med(sizes.map(v=>v[0])),short:med(sizes.map(v=>v[1])),worst:Math.max(...sizes.map(v=>v[1])),wrong,ms:med(ms),long:ShareCode.shorten(long)===long,bent:bent.map(u=>ShareCode.expand(u))}});
 assert.deepEqual(r.wrong,[]);assert(r.long,'too long stays whole');assert(r.bent.every(v=>v===null),'a broken link is known as such');assert(r.short<150&&r.worst<220,JSON.stringify(r));
 // Copy, open: the same work and settings, without a word to any server.
 await p.evaluate(()=>advance(1,true));await p.waitForFunction(()=>!advanceBusy);await p.click('#share');await p.waitForFunction(()=>document.querySelector('#notice').textContent.includes('コピー'));
 const link=await p.evaluate(()=>navigator.clipboard.readText()),here=await p.evaluate(()=>({url:location.href,state:JSON.stringify(current.state)}));assert.match(link,/theater\.html#z=[0-9A-Za-z]+$/);
 asked.length=0;const q=await c.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(link);await shown(q);
 assert.equal(q.url(),here.url);const a=JSON.parse(here.state),d=JSON.parse(await q.evaluate(()=>JSON.stringify(current.state)));for(const k of ['tech','text','subtitle','font','layout','typography','ink','bg','background','format','a','b','seed'])assert.equal(String(d[k]),String(a[k]),k);
 assert(asked.every(u=>u.startsWith(site)&&!u.includes('z=')&&!u.includes(encodeURIComponent('夜'))),'nothing sent');
 // A link opened in the tab of the Lab, and one cut short by a mail program.
 const [lab]=kept.find(k=>k[0].startsWith('lab'));await q.goto(site+'lab.html?tech=1');await q.waitForFunction(()=>typeof shareReady!=='undefined'&&shareReady);await q.evaluate(h=>{location.hash=h},lab.split('#')[1]);
 await q.waitForFunction(()=>mode===16&&document.querySelector('#word').value==='旧リンク');assert(!q.url().includes('#z='));
 await q.goto('about:blank');await q.goto(link.slice(0,-4));await shown(q);await q.waitForFunction(()=>document.querySelector('#notice').textContent.includes('途中で切れている'));
 await q.goto(site+lab.slice(0,-4));await q.waitForFunction(()=>document.querySelector('#shareFeedback').textContent.includes('途中で切れている'));
 assert.deepEqual(errors,[]);console.log('share code: links from before, '+r.whole+' → '+r.short+' characters (most '+r.worst+', '+Math.round(r.ms)+' ms), any text, broken links, clipboard, both pages, the card passed');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
