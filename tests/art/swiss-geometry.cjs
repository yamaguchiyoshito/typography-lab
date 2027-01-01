const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({viewport:{width:1240,height:860}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('file://'+path.resolve(__dirname,'../../docs/lab.html')+'?tech=1317#play=0&artMode=swiss&artDirection=swiss');
  await p.waitForFunction(()=>labUIReady&&labArtCurrent==='swiss');
  const proof=await p.evaluate(()=>{
   const bad=[],params=[],aligned=[],titles=['認識のかたち','More For Me, More For You','A','2027','認識とデザインの可能性を探究する','図と地。空白と文字の関係を考える。'];
   let count=0;
   for(let style=0;style<3;style++){
    const type=swissTypographyRows[style][0],layout=swissLayoutRows[style][0];
    const settings={family:'sans-serif',weight:'700',layout,style,type,size:100};
    for(const [format,width,height] of [['screen',1280,720],['book',600,900],['phone',360,780],['album',800,800],['banner',1440,480]]){
     for(const title of titles)for(const sub of ['','Forms of Perception','文字と図形の関係を観察するためのタイポグラフィ研究'])for(const [a,b] of [[0,0],[.5,.5],[1,1]]){
      const {runs,kind}=swissPlan({...settings,title,sub,width,height,format,a,b});
      count++;
      const content=role=>runs.filter(r=>r.role===role).map(r=>r.text).join('').replace(/\s/gu,'');
      if(content('title')!==title.replace(/\s/gu,'')||content('subtitle')!==sub.replace(/\s/gu,''))bad.push(['text',title,sub,style,format]);
      const boxes=runs.map(r=>[r.x,r.y-r.ascent*r.em,r.x+r.width*r.em,r.y+r.descent*r.em]);
      for(const [i,[l,t,r,d]] of boxes.entries()){
       if(!(l>=0&&r<=width+.001&&t>=0&&d<=height+.001&&r>l&&d>t))bad.push(['bounds',title,style,format]);
       if(boxes.slice(0,i).some(([x,y,z,w])=>l<z-.001&&r>x+.001&&t<w-.001&&d>y+.001))bad.push(['collision',title,style,format]);
      }
      if(format==='screen'&&title===titles[0]&&sub==='Forms of Perception'&&a===.5){
       const [one,two,caption]=runs;
       aligned.push(kind===style&&one.text==='認識の'&&two.text==='かたち'&&
        (kind===0?one.x===two.x&&one.x===caption.x:kind===1?Math.abs(one.y-caption.y)<1e-6:
          Math.abs(one.x+one.width*one.em-two.x)<1e-6&&two.x===caption.x));
      }
     }
    }
    $('word').value=titles[0];$('subtitle').value='Forms of Perception';
    setArrangement(type,layout);selectMode(swissFirst+style);
    const images=new Set();
    for(const pair of [[15,20],[85,20],[15,85]]){
     values[mode]=pair;dirty=true;render();images.add(canvas.toDataURL());
    }
    params.push(images.size);
   }
   const media=['book','album','phone'].map(id=>{setFormat({id},true);return [mode+1,layoutMode]});
   return {count,bad:bad.slice(0,10),aligned,params,media};
  });
  console.log(proof);
  assert.deepEqual(proof.bad,[]);assert.deepEqual(proof.aligned,[true,true,true]);assert.deepEqual(proof.params,[3,3,3]);
  assert.deepEqual(proof.media,[[1317,'swiss-left'],[1318,'swiss-baseline'],[1319,'swiss-step']]);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
