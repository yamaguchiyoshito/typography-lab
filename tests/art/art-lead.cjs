// The enlarged character is a choice which travels with the work, and the
// sliders of every format keep responding over the whole range.
const {openLabPanel}=require('../lib/lab-ui-helpers.cjs');
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const TECHS=[1315,1334,1384,1385,1403,1404,1405,1411,1412,1413];
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1200,height:780}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const lab='file://'+path.resolve(__dirname,'../../docs/lab.html'),theater=lab.replace('lab.html','theater.html');
 const openLab=async url=>{await p.goto('about:blank');await p.goto(url);await p.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady)};
 const jazz='?tech=1384#'+new URLSearchParams({artMode:'jazz',artDirection:'jazz',text:'認識のかたち',play:'0',time:'.8'});
 const pixels=()=>p.evaluate(()=>{render();return canvas.toDataURL()});
 const param=(url,key)=>new URLSearchParams(new URL(url).hash.slice(1)).get(key);

 // Each composition draws the chosen character. Position 1 is its own choice.
 await openLab(lab+'?tech=1285#play=0');
 assert.deepEqual(await p.evaluate(()=>[...artLeadTechs].sort()),TECHS);
 const drawn=await p.evaluate(techs=>{playing=false;const out=[];
  for(const text of ['認識のかたち','Night Express'])for(const tech of techs){
   const c=[...artCompositions.values()].find(c=>c.tech===tech);$('word').value=text;setArrangement(c.typography,c.layout);selectMode(tech-1);t=.8;
   const shot=n=>{artLead=n;dirty=true;render();return canvas.toDataURL()},own=shot(0);
   out.push([tech,shot(1)===own,shot(4)!==own,shot(30)===own]);
  }return out},TECHS);
 for(const row of drawn)assert.deepEqual(row.slice(1),[true,true,true],'technique '+row[0]);
 // Any other technique drops it, including the third work of the same series.
 assert.deepEqual(await p.evaluate(()=>{selectMode(1383);artLead=4;selectMode(1384);const kept=artLead;selectMode(1385);return [kept,artLead]}),[4,0]);
 assert.deepEqual(await p.evaluate(()=>['4',4,'0','-1','2.5','33','x',null].map(v=>validArtLead(1384,v))),[4,4,0,0,0,0,0,0]);
 assert.deepEqual(await p.evaluate(()=>[artLeadOptions('「きっと」夜').map(r=>[r.n,r.glyph,r.strong]),artLeadOptions('Don’t Go').filter(r=>r.strong).map(r=>r.glyph)]),
  [[[2,'き',true],[3,'っ',false],[4,'と',true],[6,'夜',true]],['D','G']]);

 // Choosing by hand: listed for these compositions only, saved in the link.
 await openLab(lab+jazz);await openLabPanel(p,'word');
 const first=await pixels();
 assert.equal(param(await p.evaluate(()=>makeShareUrl()),'lead'),null,'the first character needs no parameter');
 assert.equal(await p.locator('#labLeadChoices .lab-choice').count(),6);
 assert.equal(await p.locator('#labLeadChoices [aria-pressed=true]').getAttribute('data-value'),'1');
 await p.locator('#labLeadChoices [data-value="4"]').click();
 assert.equal(await p.locator('#labLeadChoices [aria-pressed=true]').getAttribute('data-value'),'4');
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.value),'4','the keyboard focus stays on the choice');
 const chosen=await pixels(),url=await p.evaluate(()=>makeShareUrl());assert.notEqual(chosen,first);assert.equal(param(url,'lead'),'4');
 await p.locator('#labLeadChoices [data-value="1"]').click();assert.equal(await pixels(),first);
 await p.evaluate(()=>selectMode(1385));await p.locator('#labLeadChoices').waitFor({state:'hidden'});assert(await p.locator('#labLeadHeading').isHidden());
 await openLab(url);assert.equal(await pixels(),chosen);
 // A title which became too short falls back to its first character.
 await p.evaluate(()=>{$('word').value='夜';dirty=true});const short=await pixels();assert.equal(await p.evaluate(()=>{artLead=0;dirty=true;render();return canvas.toDataURL()}),short);

 // A variation draws another strong character, an explicit composition starts from
 // the first one, and locked parameters keep the choice.
 const made=await p.evaluate(()=>{const reg=labArtRegistry(),base={...labArtState(shuffleSnapshot()),text:'きっと夜',lead:4,artDirection:'plate'},seen=new Set();
  for(let i=0;i<80;i++)seen.add(ArtDirection.generate(base,reg,'plate').lead??1);
  const other=ArtDirection.generate({...base,artDirection:'bauhaus'},reg,'bauhaus');
  return {seen:[...seen].sort(),explicit:'lead' in ArtDirection.generate(base,reg,'plate',{recipeIndex:0}),locked:ArtDirection.generate({...base,tech:1411},reg,'plate',{axes:['palette']}).lead,other:'lead' in other}});
 assert.deepEqual(made,{seen:[1,3],explicit:false,locked:4,other:false});
 // The browsing history replays it.
 await openLab(url);
 const visits=await p.evaluate(()=>{fullShuffle=true;shuffleTargets=new Set(['effect']);resetFullShuffle();stepFullTechnique(1);stepFullTechnique(-1);fullShuffle=false;return [mode+1,artLead]});
 assert.deepEqual(visits,[1384,4]);

 // Theater draws it and passes it on.
 await p.goto('about:blank');await p.goto(url.replace('lab.html','theater.html')+'&motion=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const shared=await p.evaluate(async()=>{
  const draw=async s=>{const b=await requestRender(s),c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);return c.toDataURL()};
  const own={...current.state};delete own.lead;
  const differs=await draw(current.state)!==await draw(own);
  settings.mode='theme';settings.axes=new Set(['params']);anchor={...current.state,lead:5};sequence=3;const home=generateRaw(current.state).lead;
  return {lead:current.state.lead,theater:theaterUrl(),lab:labUrl(current.state),differs,home,morph:compatible(current.state,own)};
 });
 assert.equal(shared.lead,4);assert.equal(param(shared.theater,'lead'),'4');assert.equal(param(shared.lab,'lead'),'4');
 assert.deepEqual([shared.differs,shared.home,shared.morph],[true,5,false]);
 await p.goto('about:blank');await p.goto(theater+'?tech=1285#lead=4&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 assert(!('lead' in await p.evaluate(()=>current.state)));

 // These sliders once stopped where the page ran out of room.
 await openLab(lab+'?tech=1285#play=0&subtitle=Forms of Perception');
 const stuck=await p.evaluate(()=>{playing=false;const stuck=[];
  for(const format of ['screen','phone','album'])for(const text of ['認識のかたち','Night Express'])for(const [tech,k] of [[1320,0],[1327,0],[1328,1],[1339,1],[1381,0],[1504,1]]){
   const c=[...artCompositions.values()].find(c=>c.tech===tech),[low,high]=c.params[k];$('word').value=text;setFormat(formatState({id:format}));setArrangement('original','original');selectMode(tech-1);t=.8;
   let last;for(const f of [0,.25,.5,.75,1]){const v=c.params.map(([a,b])=>Math.round((a+b)/2));v[k]=Math.round(low+f*(high-low));values[tech-1]=v;dirty=true;render();const now=canvas.toDataURL();if(now===last)stuck.push([tech,format,text,v[k]].join(' '));last=now}
  }return stuck});
 assert.deepEqual(stuck,[]);
 // Electric display and neon: exposure adds light without washing it out,
 // one moment always looks the same, and the light moves with time.
 const light=await p.evaluate(()=>{const out=[];$('word').value='認識のかたち';setFormat(formatState({id:'screen'}));
  for(const [i,tech] of [1441,1442,1443,1447,1448,1449].entries()){
   const neon=i>2;applyPalette(...ArtDirection.byId.get(neon?'neon':'light').palettes[i%3]);selectMode(tech-1);
   const shot=(a,time)=>{values[tech-1]=neon?[100,a]:[a,26];t=time;dirty=true;render();const d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let sum=0,white=0;for(let k=0;k<d.length;k+=4){sum+=d[k]+d[k+1]+d[k+2];if(Math.min(d[k],d[k+1],d[k+2])>250)white++}return {sum,white:white/d.length*4,data:canvas.toDataURL()}};
   const rows=[0,35,70,100].map(a=>shot(a,1));
   out.push([tech,rows.every((r,k)=>!k||r.sum>rows[k-1].sum*1.03),rows[3].white<.02,shot(60,1).data===shot(60,1).data,shot(60,1).data!==shot(60,2).data]);
  }return out});
 for(const row of light)assert.deepEqual(row.slice(1),[true,true,true,true],'technique '+row[0]);
 assert.deepEqual(errors,[]);console.log('Art Direction lead: 10 compositions draw the chosen character in Lab, links, variations, history and Theater; six page sliders respond over their range in three formats; electric display and neon are exposed without washing out.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
