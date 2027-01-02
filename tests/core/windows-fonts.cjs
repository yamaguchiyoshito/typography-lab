// On Windows a name from the Mac leads to a face which is there, and never to Comic
// Sans. On other systems the names stay as they are. On a real Windows the faces are
// asked for from the browser, and the log gets a picture of them.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const real=process.platform==='win32',lab=pathToFileURL(path.resolve(__dirname,'../../docs/lab.html')).href+'?tech=1285#play=0';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const open=async system=>{const c=await browser.newContext({viewport:{width:1500,height:1000},userAgent:'Mozilla/5.0 ('+system+') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));await p.goto(lab);await p.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady);await p.evaluate(()=>artFontReady);
  return {p,errors,lent:await p.evaluate(()=>{const names=new Set(windowsFaces.map(r=>r[0]));return [...document.fonts].map(f=>f.family.replace(/"/g,'')).filter(f=>names.has(f))})}};
 const mac=await open('Macintosh; Intel Mac OS X 10_15_7');assert.deepEqual([mac.lent,mac.errors],[[],[]]);
 const {p,errors,lent}=await open('Windows NT 10.0; Win64; x64');
 // Every name is one which the list of faces asks for first, so none is lent in vain.
 assert.deepEqual(await p.evaluate(()=>windowsFaces.map(r=>r[0]).filter(n=>!fontPresets.some(([css])=>css.split(',')[0].replace(/"/g,'')===n))),[]);
 assert.deepEqual(errors,[]);
 // From here on the page is only a sheet for the faces: what it was is taken away.
 if(real){
  const names=await p.evaluate(()=>{document.body.innerHTML='';document.body.style='background:#fff;color:#000;columns:2;margin:10px;overflow:visible;display:block;height:auto';
   const rows=windowsFaces.map(([n])=>fontPresets.find(([css])=>css.split(',')[0].replace(/"/g,'')===n)[0]);rows.push(fontPresets.find(([css])=>css.startsWith('"HGP'))[0]);
   rows.forEach((css,i)=>{const d=document.createElement('div');d.style='break-inside:avoid;white-space:nowrap;line-height:1.35';d.innerHTML='<small style="font:11px Arial;color:#888">'+css+'</small><br><span id="r'+i+'" style="font-size:34px">遠くの街の灯り Night</span> <b id="b'+i+'" style="font-size:34px;font-weight:800">月光のうた Blue</b>';for(const e of d.querySelectorAll('span,b'))e.style.fontFamily=css;document.body.append(d)});return rows});
  console.log('PICTURE fonts '+(await p.screenshot({type:'jpeg',quality:70})).toString('base64'));
  // What a name without a face falls to is one of these, or Comic Sans.
  const cdp=await p.context().newCDPSession(p);await cdp.send('DOM.enable');await cdp.send('CSS.enable');const {root}=await cdp.send('DOM.getDocument',{depth:-1}),seen=[];
  for(const [i,css] of names.entries())for(const k of 'rb'){const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#'+k+i}),{fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId}),own=fonts.map(f=>f.postScriptName).filter(n=>!/^(Meiryo|YuMincho|YuGothic|MS-)/.test(n));
   console.log(css.split(',')[0],k==='b'?'bold':'regular',fonts.map(f=>f.postScriptName+' '+f.glyphCount).join(', '));assert(own.length,css+' is not lent');assert(!fonts.some(f=>/Comic/.test(f.postScriptName)),css+' in Comic Sans');seen.push(k+own[0])}
  // The brush hand is the one which shares a face, with the school hand.
  assert.equal(new Set(seen).size,seen.length-2,'two names lead to one face');
 }
 console.log('Windows faces: '+(real?new Set(lent).size+' names lent':'nothing lent elsewhere, page whole without them'));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
