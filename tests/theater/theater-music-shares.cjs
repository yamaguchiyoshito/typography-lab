// How often each kind of work comes up is what theater-music-shares.js says, whatever
// the conditions leave out, and one number is enough to change it. What was made and
// thrown away before it was seen does not count, and type which is only too small is
// drawn once more, larger.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[],p=await(await browser.newContext({viewport:{width:1000,height:700}})).newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:204,body:''})});
 await p.goto(site+'theater.html#play=0&duration=60');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null,null,{timeout:60000});
 const image=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#1d3a5f';x.fillRect(0,0,600,600);x.fillStyle='#d8472b';x.fillRect(60,60,260,300);x.fillStyle='#f0e6d0';x.fillRect(380,300,160,240);return c.toDataURL().split(',')[1]});
 const title='月の裏の鏡',song={version:1,bridge:3,state:'paused',id:'1',title,artist:'作者名',album:'',position:97,duration:251};
 await p.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().includes('/artwork')?{...song,available:true,mime:'image/png',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.click('[data-music-preset=album]');await p.click('[data-album-bg=random]');
 await p.waitForFunction(t=>current.state.text===t&&(current.state.jacketLayout||current.state.bgTone)&&!musicTextPending,title);
 const found=await p.evaluate(()=>{
  const works=1200,seen={},run={front:0,small:0,most:0,pairs:0};let s=current.rawState??current.state;
  for(let i=0;i<works;i++){s=musicArtworkPrepare(generateRaw(s),true);const kinds=musicWorkKinds(s);for(const [name,kind] of Object.entries(kinds))if(kind)(seen[name]??={})[kind]=(seen[name][kind]||0)+100/works;
   run.front=['front','several'].includes(kinds.page)?run.front+1:0;run.most=Math.max(run.most,run.front);if(kinds.page==='small'&&run.small)run.pairs++;run.small=kinds.page==='small'}
  // One kind asked for more often, and one which is possible in every other work only.
  const goals=musicShareGoals({page:{...musicShares.page,small:12},paper:musicShares.paper,ornament:musicShares.ornament,letters:musicShares.letters}),draw=musicShareDraw(goals),again={};
  for(let i=0;i<4000;i++){const k=draw.pick('page',Object.keys(goals.page).filter(k=>k!=='small'||i%2));draw.count({page:k});again[k]=(again[k]||0)+1/40}
  // Every second Lab line is thrown away, as the check of the finished page may do.
  const made={},kept=900;let n=0,tries=0;
  while(n<kept&&tries++<6000){const next=musicArtworkPrepare(generateRaw(s),true),kind=musicWorkKinds(next).letters;if(kind==='lab'&&tries%2){musicArtworkTakeBack();continue}s=next;n++;if(kind)made[kind]=(made[kind]||0)+100/kept}
  return {made,goals:musicShareGoals(),seen,run,small:again.small,type:goals.page.type};
 });
 for(const [name,table] of Object.entries(found.goals))for(const [kind,goal] of Object.entries(table)){assert(goal>=0,'the shares of '+name+' are more than 100');const came=found.seen[name]?.[kind]||0;assert(Math.abs(came-goal)<=4,name+' '+kind+': '+goal+' asked, '+came.toFixed(1)+' came up')}
 const all=found.goals.page,of=Object.values(all).reduce((a,b)=>a+b,0);assert.equal(of,100);assert(all.front+all.several<=35,'the square in front');
 assert(found.run.most<=2,'three times in front');assert.equal(found.run.pairs,0,'small twice');
 assert(Math.abs(found.small-12)<=3,'asked for 12, when possible in half: '+found.small);assert.equal(found.type,all.type-5);
 for(const [kind,goal] of Object.entries(found.goals.letters))assert(Math.abs((found.made[kind]||0)-goal)<=4,'thrown away, yet counted: '+kind+' '+goal+' asked, '+(found.made[kind]||0).toFixed(1)+' shown');
 const larger=await p.evaluate(async()=>{
  const raw={...(current.rawState??current.state),tech:1,layout:'original',typography:'original',text:'月の裏の鏡',format:'screen',size:80,_albumBg:'type.3'},state=musicTransform(raw),bitmap=await requestRender(state,0,true),q={...bitmap.quality},growth=jacketPageGrowth(q);
  const out=await largerType({rawState:raw,state,bitmap},true),after=out.bitmap.quality,next=musicArtworkPrepare(generateRaw(out.rawState),true);
  return {q,growth,holds:jacketPageHolds(q),after:jacketPageHolds(after),size:[state.size,out.state.size],rest:'_larger' in out.state,next:'_larger' in next};
 });
 assert(!larger.holds&&larger.growth>1&&larger.after,'small type is made to hold: '+JSON.stringify(larger));assert(larger.size[1]>larger.size[0]);assert(!larger.rest&&!larger.next,'for one work only');
 assert.deepEqual(errors,[]);
 console.log('Shares of the works: every kind comes up as often as it is asked for');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
