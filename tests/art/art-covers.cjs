// The four pages drawn as a record cover: each fills a page of any shape, answers to
// both sliders, size and caption, keeps its type inside the page, and takes its
// colours from the jacket. The mark goes once through the title while a song plays.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:700}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../../docs/lab.html')+'?tech=1556#play=0');await p.waitForFunction(()=>typeof labUIReady!=='undefined'&&labUIReady);
 const r=await p.evaluate(()=>{
  playing=false;const bad=[],ids=[...artCoverTechs],probe=document.createElement('canvas');probe.width=120;probe.height=120;const g=probe.getContext('2d',{willReadFrequently:true});
  const shot=(tech,title,sub,w,h,a=50,b=50,size=100,at=.8)=>{
   const study=artStudies[tech-1-artStudyFirst],page=document.createElement('canvas'),held={ctx,W,H,fullH,t,mode},runs=[];page.width=w;page.height=h;
   $('word').value=title;$('subtitle').value=sub;$('size').value=size;ctx=page.getContext('2d');W=w;H=fullH=h;t=at;mode=tech-1;
   // What is written straight on the page must stand within it.
   const own=CanvasRenderingContext2D.prototype,write=own.fillText;own.fillText=function(s,x,y){const m=this.measureText(s),k=this.getTransform();for(const X of [x-m.actualBoundingBoxLeft,x+m.actualBoundingBoxRight])for(const Y of [y-m.actualBoundingBoxAscent,y+m.actualBoundingBoxDescent]){const q=k.transformPoint(new DOMPoint(X,Y));if(q.x<-2||q.y<-2||q.x>this.canvas.width+2||q.y>this.canvas.height+2)runs.push(s)}return write.apply(this,arguments)};
   try{drawArtStudy(study,a/100,b/100)}finally{own.fillText=write;({ctx,W,H,fullH,t,mode}=held)}
   g.clearRect(0,0,120,120);g.drawImage(page,0,0,120,120);const px=new Uint32Array(g.getImageData(0,0,120,120).data.buffer);
   return {key:px.join(),out:runs,filled:new Set(px).size>2&&px.every(v=>v>>>24===255)};
  };
  for(const tech of ids){
   const study=artStudies[tech-1-artStudyFirst],look=ArtDirection.byId.get(study.direction).palettes[0];
   applyPalette(...look);selectMode(tech-1);
   const base=shot(tech,'月の裏の鏡','作者',480,300);
   for(const [name,...v] of [['A','月の裏の鏡','作者',480,300,90],['B','月の裏の鏡','作者',480,300,50,90],['size','月の裏の鏡','作者',480,300,50,50,60],['caption','月の裏の鏡','',480,300],['title','月の裏の鐘','作者',480,300]])if(shot(tech,...v).key===base.key)bad.push(tech+' '+name);
   if(shot(tech,'月の裏の鏡','作者',480,300).key!==base.key)bad.push(tech+' is not the same twice');
   if((shot(tech,'月の裏の鏡','作者',480,300,50,50,100,5).key!==base.key)!==(tech!==1558))bad.push(tech+' motion');
   for(const title of ['夜','月光','遠視のコントラルト','Sunflower','New Person, Same Old Mistakes','北へ帰る夜行列車の窓から見えた海','→','A B'])for(const [w,h] of [[480,300],[300,620],[700,200],[360,360]])for(const [a,b] of [[0,0],[100,100]]){const s=shot(tech,title,'The Made-Up Band',w,h,a,b,120);if(s.out.length)bad.push([tech,title,w+'x'+h,a,'outside: '+s.out[0]].join(' '));if(!s.filled)bad.push([tech,title,w+'x'+h,'empty'].join(' '))}
   // The tones of a jacket, told by a background which is not drawn itself.
   setBackground(backgroundState({id:'album-field',strength:0,tone:albumToneEncode([[20,60,140],[230,90,40],[240,220,180],[20,20,30]].map((color,i)=>({color,weight:.25,x:i/4,y:.5,spread:.2})),.5,.5)}));
   if(!currentBackground.tone)bad.push('no tone');if(shot(tech,'月の裏の鏡','作者',480,300).key===base.key)bad.push(tech+' colours');setBackground(backgroundState({}));
  }
  const walk=at=>{artClock=240;try{return shot(1559,'月の裏の鏡','作者',480,300,50,50,100,at).key}finally{artClock=0}},steps=new Set([1,49,97,145,193].map(walk)).size,held=walk(1)===walk(3);
  const suits=[...artCoverTechs].map(t=>['夜','月の裏の鏡','遠視のコントラルト','Sunflower','New Person, Same Old Mistakes'].map(v=>artCoverSuits(v,t)));
  return {bad,suits,steps,held};
 });
 assert.deepEqual(r.bad,[]);
 assert.deepEqual(r.suits,[[true,true,true,true,true],[true,true,false,true,false],[true,true,true,true,false],[false,true,true,true,true]]);
 assert.equal(r.steps,5,'the mark goes on with the song');assert(r.held,'and waits in between');
 assert.deepEqual(errors,[]);console.log('Art covers OK');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
