// The bundled Japanese faces come up by themselves only with the works they suit.
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1100,height:760}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://app.test/',root=path.resolve(__dirname,'../../docs'),fs=require('node:fs');
 await p.route(site+'**',r=>{const f=path.join(root,new URL(r.request().url()).pathname);return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404,body:''})});
 const song={version:1,bridge:4,state:'playing',id:'1',title:'月光の街',artist:'Band',album:'x',position:9,duration:200};let image='';
 await p.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().endsWith('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await p.goto(site+'theater.html');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#2b4a7c';x.fillRect(0,0,600,600);x.fillStyle='#e8d9b0';x.fillRect(100,100,200,200);return c.toDataURL().split(',')[1]});

 // The table itself: known faces and works, and the strong faces with few of them.
 const table=await p.evaluate(()=>({pairs:[...displayFontPairs].map(([css,r])=>[css.split('"')[1],r.techs.length]),known:[...displayFontPairs].every(([css,r])=>pairedOnlyFonts.has(css)&&r.techs.every(t=>registry.effects[t-1])),
  listed:japaneseDisplayFonts.every(([css])=>registry.fonts.some(r=>r[0]===css)),all:pairedOnlyFonts.size,pool:[false,true].map(d=>theaterFontPool(d).filter(f=>pairedOnlyFonts.has(f)).length)}));
 assert.deepEqual([table.known,table.listed,table.all,table.pool],[true,true,16,[0,0]],JSON.stringify(table));
 for(const [name,n] of table.pairs)assert(n<=(/Shippori|Zen Old/.test(name)?30:/Hina|Soukou/.test(name)?13:6),name+' '+n);
 const suits=await p.evaluate(()=>{const css=n=>[...pairedOnlyFonts].find(f=>f.startsWith('"'+n+'"')),s=(n,...a)=>displayFontSuits(css(n),...a);return [
  s('Zen Old Mincho',1136,'月光の街'),s('Zen Old Mincho',1136,'ネイティブダンサー'),s('Zen Old Mincho',1317,'ネイティブダンサー'),s('Zen Old Mincho',1317,'月光'),s('Zen Old Mincho',1317,'Moonlight'),
  s('Palette Mosaic',1322,'ネイティブ・ダンサー'),s('Palette Mosaic',1322,'月光の街へ'),s('Train One',1351,'月光の街','Band'),s('Train One',1351,'月光の街','君島大空'),s('ZeroGothic',1317,'月光の街'),s('Oradano-mincho-GSRR',1426,'月光の街'),s('Oradano-mincho-GSRR',1426,'ダンサー'),s('Train One',1351,'月光の街','Band',true),(document.documentElement.lang='zh-TW',s('Zen Old Mincho',1317,'月光')),(document.documentElement.lang='ja',s('Zen Old Mincho',1317,'밤의 月光'))]});
 assert.deepEqual(suits,[true,false,true,true,false,true,false,true,false,false,true,false,false,false,false]);

 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=image]');
 await p.waitForFunction(()=>current.state.text==='月光の街'&&current.state.jacketLayout&&!musicTextPending);
 const drawn=await p.evaluate(()=>{const from=current.rawState??current.state,run=(text,keep)=>{let s={...from,text},works=[];for(let i=0;i<1500;i++){s=musicArtworkPrepare({...generateRaw(s),text},true);works.push(s)}return works};
  const count=works=>{const made=works.filter(s=>pairedOnlyFonts.has(s.font)),loud=made.filter(s=>!/Shippori|Zen Old/.test(s.font));return {share:made.length/works.length,loud:loud.length/works.length,wrong:made.filter(s=>!displayFontSuits(s.font,s.tech,s.text,s.subtitle,/^(cross|veil)\./.test(s._albumBg))).length,most:Math.max(0,...[...pairedOnlyFonts].map(f=>loud.filter(s=>s.font===f).length))/works.length,faces:new Set(made.map(s=>s.font)).size}};
  const axes=settings.axes,out={ja:count(run('月光の街')),en:count(run('New Person, Same Old Mistakes'))};
  settings.axes=new Set([...axes].filter(a=>a!=='font'));const font=current.rawState?.font??current.state.font;out.held=run('月光の街').every(s=>s.font===font);settings.axes=axes;
  let s={...from};out.free=Array.from({length:600},()=>s=generateRaw(s)).filter(s=>pairedOnlyFonts.has(s.font)).length;return out});
 assert(drawn.ja.wrong===0&&drawn.ja.share>.04&&drawn.ja.share<.18&&drawn.ja.loud<.08&&drawn.ja.most<.04&&drawn.ja.faces>=5,JSON.stringify(drawn));
 assert.deepEqual([drawn.en.share,drawn.held],[0,true],JSON.stringify(drawn));

 // The shuffle of the Lab leaves them out as well; by hand each can be chosen.
 await p.goto(pathToFileURL(path.join(root,'lab.html')).href+'?tech=1317#play=0');await p.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady);
 assert.deepEqual(await p.evaluate(()=>{const o=[...$('font').options].map(o=>o.value);return [[...pairedOnlyFonts].every(f=>o.includes(f)),shuffleFonts().filter(f=>pairedOnlyFonts.has(f)).length,shuffleFonts().length>20]}),[true,0,true]);
 assert.deepEqual(errors,[]);console.log('Bundled faces come only with their works',JSON.stringify(drawn));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
