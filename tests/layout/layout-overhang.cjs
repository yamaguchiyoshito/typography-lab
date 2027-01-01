// The ink of a letter may reach beyond its box: a bold made by the browser, a kerned
// pair, an italic, a letter drawn a little larger. A layout which takes the line apart
// then leaves no piece of a letter with its neighbour and takes none from it.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:760}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL(path.join(process.env.DOCS||path.resolve(__dirname,'../../docs'),'theater.html')).href+'?play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const lab=p.frames().find(f=>f.url().includes('lab.html'));
 const rows=await lab.evaluate(()=>{
  const out=[],c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),places=currentPlacements,refine=refineArrangement,use=(id,value)=>{$(id).append(new Option(value,value));$(id).value=value};
  $('ink').value='#111111';$('bg').value='#ffffff';$('size').value=100;
  for(const [text,family] of [['夜に駆ける','"WenQuanYi Zen Hei", IPAGothic, sans-serif'],['遠視のコントラルト','"WenQuanYi Zen Hei", IPAGothic, sans-serif'],['LAYOUT WAVE','Arial, sans-serif'],['AVATAR Type','Arial, sans-serif'],['Waltz for Debby','"Times New Roman", serif']])
   for(const weight of ['700',...text.charCodeAt()<128?['italic 400']:[]])for(const larger of [1,1.06])for(const whole of [false,true]){
    if(whole&&larger>1)continue;
    use('font',family);use('weight',weight);$('word').value=text;rebuild();c.width=canvas.width;c.height=canvas.height;
    const width=s=>{x.font=font(fs);return x.measureText(s).width},letters=glyphs.map(g=>g.ch),start=W/2-width(text)/2;
    // As one word the letters are kerned, so they stand beside their boxes.
    const at=glyphs.map((g,i)=>whole?start+width(letters.slice(0,i+1).join(''))-g.w/2:g.x);
    const draw=(to,i)=>{to.save();to.setTransform(DPR,0,0,DPR,0,0);to.font=font(fs);to.textAlign='center';to.textBaseline='middle';to.fillStyle='#111111';to.translate(at[i],H/2);to.scale(larger,larger);to.fillText(letters[i],0,0);to.restore()};
    const alone=letters.map((_,i)=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);draw(x,i);return x.getImageData(0,0,c.width,c.height).data});
    ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,fullH);letters.forEach((_,i)=>draw(ctx,i));
    const before=ctx.getImageData(0,0,canvas.width,Math.round(H*DPR)).data,{image,parts,rx}=extractArrangement(canvas,{x:0,y:0,w:W,h:H}),em=(fs*DPR)**2;let foreign=0,which='',paper=0;
    // Between the letters and above and below them the paper is gone, on every row.
    for(let j=0;j<image.data.length;j+=4)if(image.data[j+3]&&image.data[j]===255)paper++;
    parts.forEach((part,i)=>{const shift=Math.round((part.ox??0)*rx);for(const k of [i-1,i+1])if(alone[k]){let n=0;
     for(let y=0;y<image.height;y++)for(let X=part.left;X<part.right;X++){const j=(y*c.width+X+shift)*4+3;if(image.data[(y*image.width+X)*4+3]&&alone[k][j]>200&&alone[i][j]<40)n++}
     if(n/em>foreign){foreign=n/em;which=`${letters[i]} has a piece of ${letters[k]}`}}});
    // Every letter put back to its place gives the same picture: nothing is lost.
    mode=0;typographyMode='original';layoutMode='editorial-cut';refineArrangement=()=>null;currentPlacements=()=>glyphs.map((g,i)=>({i,g,p:{x:g.x,y:H/2,sx:1,sy:1,angle:0}}));
    try{applyTypographyLayout()}finally{currentPlacements=places;refineArrangement=refine;layoutMode='original'}
    const after=ctx.getImageData(0,0,canvas.width,Math.round(H*DPR)).data;let lost=0;for(let j=0;j<before.length;j+=4)if(Math.abs(before[j]-after[j])>90)lost++;
    out.push({text,weight,larger,whole,foreign,which,lost:lost/em,paper});
   }
  dirty=true;return out;
 });
 assert.equal(rows.length,24);
 for(const r of rows){assert(r.foreign<.0003,JSON.stringify(r));assert(r.lost<.001,JSON.stringify(r));assert.equal(r.paper,0,JSON.stringify(r))}
 assert.deepEqual(errors,[]);console.log('No letter keeps a piece of its neighbour');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
