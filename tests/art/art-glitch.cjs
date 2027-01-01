// Every composition of Glitch breaks in a way of its own, answers both sliders,
// is the same for the same seed and moves without a flash.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:900,height:600}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../../docs/theater.html')+'#play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current);
 const r=await p.evaluate(async()=>{
  const profile=ArtDirection.activeProfiles.find(v=>v.id==='glitch'),techs=profile.compositions.map(v=>v.tech??artCompositions.get(v).tech);
  const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d',{willReadFrequently:true});
  const shot=async s=>{const m=await requestRender({...current.state,text:'月光 Station',subtitle:'Band',ink:'#f6f4e8',bg:'#12111b',spots:'#24e6dc,#fa4371',layout:'original',typography:'original',background:'plain',a:50,b:50,seed:77,time:2,...s},600,true);x.drawImage(m,0,0,300,200);m.close();return x.getImageData(0,0,300,200).data};
  const far=(l,r)=>{let n=0;for(let i=0;i<l.length;i+=4)n+=Math.abs(l[i]-r[i])+Math.abs(l[i+1]-r[i+1])+Math.abs(l[i+2]-r[i+2]);return n/(l.length*.75)};
  const mean=d=>{let n=0;for(let i=0;i<d.length;i+=4)n+=d[i]+d[i+1]+d[i+2];return n/(d.length*.75)};
  const out=[],base=[];for(const tech of techs){const o=await shot({tech});base.push(o);let flash=0,moved=0,last=mean(o);for(let i=1;i<=12;i++){const d=await shot({tech,time:2+i/8}),m=mean(d);flash=Math.max(flash,Math.abs(m-last));moved=Math.max(moved,far(o,d));last=m}
   out.push({tech,ink:far(o,new Uint8ClampedArray(o.length).map((_,i)=>[18,17,27,255][i%4])),same:far(o,await shot({tech})),a:far(await shot({tech,a:15}),await shot({tech,a:85})),b:far(await shot({tech,b:15}),await shot({tech,b:85})),seed:far(o,await shot({tech,seed:501})),flash,moved})}
  let near=99;for(let i=0;i<base.length;i++)for(let j=0;j<i;j++)near=Math.min(near,far(base[i],base[j]));
  const upright=[];for(const tech of techs)for(const [text,format] of [['A','vertical'],['あいうえおかきくけこさしすせそたちつてと','vertical'],['한글 제목','screen'],['🎵','screen']])try{upright.push(far(await shot({tech,text,format,subtitle:''}),new Uint8ClampedArray(240000).map((_,i)=>[18,17,27,255][i%4])))}catch(e){upright.push(tech+e.message)}
  return {techs,out,near,upright};
 });
 console.log(r.out.map(o=>Object.values(o).map(v=>+v.toFixed(2)).join(' ')).join('\n'),r.near);
 assert.deepEqual(r.techs,[1342,1343,1344,...Array.from({length:12},(_,i)=>1525+i),1538,1539,1540]);
 for(const o of r.out){assert(o.ink>1,JSON.stringify(o));assert.equal(o.same,0);for(const k of ['a','b','moved'])assert(o[k]>.05,k+JSON.stringify(o));assert(o.flash<4,JSON.stringify(o));if(o.tech>1524)assert(o.seed>.2,JSON.stringify(o))}
 assert(r.near>1,String(r.near));assert(r.upright.every(v=>v>.5),JSON.stringify(r.upright));assert.deepEqual(errors,[]);console.log('Eighteen glitches valid');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
