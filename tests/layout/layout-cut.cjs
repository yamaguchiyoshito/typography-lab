// A layout takes the drawn line apart, letter by letter. The cuts lie between the
// letters: no side of a wide letter stays with the narrow space next to it.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:760}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL(path.join(process.env.DOCS||path.resolve(__dirname,'../../docs'),'theater.html')).href+'?play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const lab=p.frames().find(f=>f.url().includes('lab.html'));
 for(const text of ['Paper Moon Station','iMi WiW lMl','夜とiPhoneの灯り'])for(const weight of ['400','700']){
  // The letters are then drawn plainly, each in its own place.
  await p.evaluate(async([text,weight])=>{const m=await requestRender({...current.state,tech:1,text,weight,subtitle:'',ink:'#111111',bg:'#ffffff',font:'Arial, sans-serif',typography:'original',layout:'original',background:'plain',format:'social-landscape',silhouette:'none',jacketLayout:'',jacketBack:0},1000,true);m.close()},[text,weight]);
  const rows=await lab.evaluate(([text,weight])=>{$('word').value=text;$('weight').value=weight;rebuild();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);for(const g of glyphs)glyph(g.ch,g.x,H/2,1,0,1,'#000000');
   const {image,parts,rx,ry}=extractArrangement(canvas,{x:0,y:0,w:W,h:H}),d=image.data;ctx.save();ctx.font=font(fs);const out=parts.map(({g,left,right})=>{
   let min=Infinity,max=-Infinity;const top=Math.round((H/2-fs*.42)*ry),bottom=Math.round((H/2+fs*.42)*ry);
   for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){const j=(y*image.width+x)*4;if(d[j+3]&&d[j]<128){min=Math.min(min,x);max=Math.max(max,x)}}
   const m=ctx.measureText(g.ch);return {ch:g.ch,ink:max<min?0:(max-min+1)/rx,full:m.actualBoundingBoxLeft+m.actualBoundingBoxRight,size:fs}});ctx.restore();return out},[text,weight]);
  assert.equal(rows.map(r=>r.ch).join(''),text);
  for(const r of rows)if(r.ch===' ')assert.equal(r.ink,0,`${text}: a space holds no part of a letter`);else assert(Math.abs(r.ink-r.full)<r.size*.06,`${text} ${weight}: ${JSON.stringify(r)}`);
 }
 assert.deepEqual(errors,[]);console.log('Layout cuts lie between the letters');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
