// The title printed with the jacket: the picture is seen in the letters and nowhere else,
// and a link, which carries no picture, prints them with its tones.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const docs=path.resolve(__dirname,'../../docs'),site='https://app.test/',errors=[],p=await(await browser.newContext({viewport:{width:1000,height:700}})).newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.route(site+'**',r=>{const f=path.join(docs,decodeURIComponent(new URL(r.request().url()).pathname));return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:204,body:''})});
 await p.goto(site+'theater.html#play=0&duration=60&text=Moonlight');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null,null,{timeout:60000});
 const seen=await p.evaluate(async()=>{
  const tone='a2.5d37.c8402a80807070.f0e6d070807060.1f5d9630807050',out=[];
  const data=async s=>{const b=await requestRender(s,420,true),x=new OffscreenCanvas(b.width,b.height).getContext('2d');x.drawImage(b,0,0);b.close();return x.getImageData(0,0,x.canvas.width,x.canvas.height)};
  // How much of the page is paper, and how much of the lettering has taken another colour.
  const look=(d,bg)=>{const want=[1,3,5].map(i=>parseInt(bg.slice(i,i+2),16));let paper=0;for(let i=0;i<d.data.length;i+=4)if(want.every((n,k)=>Math.abs(n-d.data[i+k])<4))paper++;return paper/(d.data.length/4)};
  const moved=(a,b,bg)=>{const want=[1,3,5].map(i=>parseInt(bg.slice(i,i+2),16));let all=0,off=0;for(let i=0;i<a.data.length;i+=4)if(want.some((n,k)=>Math.abs(n-b.data[i+k])>90)){all++;if([0,1,2].some(k=>Math.abs(a.data[i+k]-b.data[i+k])>20))off++}return off/all};
  for(const tech of jacketPrints)for(const [ink,bg] of [['#17120e','#f6efe2'],['#f3ece0','#14181f']]){
   const s={...current.state,tech,text:tech%2?'Moonlight':'月光',typography:'original',layout:'original',weight:'900',format:'screen',background:'album-field',bgTone:tone,bgStrength:100,ink,bg,spots:undefined,jacket:undefined,jacketBack:undefined};
   const printed=await data({...s,jacketLayout:'type.7.600~print'}),again=await data({...s,jacketLayout:'type.7.600~print'}),plain=await data({...s,jacketLayout:'type.7.600'});
   out.push({at:tech+' '+bg,paper:look(printed,bg),plain:look(plain,bg),moved:moved(printed,plain,bg),same:printed.data.every((v,i)=>v===again.data[i])});
  }
  // The same page on paper with light, where no picture stands.
  const grounds=[];for(const g of jacketGroundsOf('type')){const d=await data({...current.state,tech:1317,ink:'#17120e',bg:'#f6efe2',bgTone:tone,background:'album-field',jacketLayout:'type.3.600~'+g});grounds.push(d.data.some((v,i)=>i%4<3&&v>40))}
  return {out,grounds,drops:jacketDropsOf('type',1317),round:[1320,1322,1330].some(t=>jacketPrints.has(t)),kinds:['type','veil','stamp','plate'].map(id=>jacketPresence(id,1))};
 });
 for(const s of seen.out){assert(s.same,'steady '+s.at);assert(s.paper>.2&&Math.abs(s.paper-s.plain)<.06,'the paper stays plain '+JSON.stringify(s));assert(s.moved>.5,'colours of the jacket '+JSON.stringify(s))}
 assert.equal(seen.out.length,36);assert(seen.grounds.length===5&&seen.grounds.every(Boolean));assert.deepEqual(seen.drops,[]);assert.equal(seen.round,false);assert.equal(seen.kinds[0],'none');assert.deepEqual(seen.kinds.slice(2),['small','front']);assert.deepEqual(errors,[]);
 console.log('Printed titles: eighteen techniques hold the colours of the jacket in their letters, on plain paper, also without the picture');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
