const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
// Safari's canvas has no filter. Here it is taken away from this browser, so that
// its own blur is the measure for the one which is worked out.
const docs='file://'+path.resolve(__dirname,'../../docs')+'/';
const draw=()=>{
 const pack=d=>{let s='';for(let i=0;i<d.length;i+=8192)s+=String.fromCharCode(...d.subarray(i,i+8192));return btoa(s)},out={},W=420,H=260,make=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#f6efe2';x.fillRect(0,0,W,H);return x};
 const photo=document.createElement('canvas');photo.width=120;photo.height=80;{const g=photo.getContext('2d');['#c8202c','#2040c0','#2c8f5a','#f2c230'].forEach((v,i)=>{g.fillStyle=v;g.fillRect(i%2*60,Math.floor(i/2)*40,60,40)})}
 const path=(x,a=0)=>{x.beginPath();x.moveTo(120+a,-30);x.lineTo(240+a,-30);x.lineTo(160+a,290);x.lineTo(40+a,290);x.closePath()};
 const cases={};for(const s of [1,1.6,3,6,14])cases['picture '+s]=x=>{x.filter='blur('+s+'px)';x.drawImage(photo,90,60,240,140)};
 cases['full picture 9']=x=>{x.globalAlpha=.24;x.filter='blur(9px)';x.drawImage(photo,-40,-40,W+80,H+80)};
 cases['path 8']=x=>{x.fillStyle='#6b4a52';x.filter='blur(8px)';path(x);x.fill();path(x,130);x.globalAlpha=.5;x.fill()};
 cases['gradient path 5']=x=>{const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(20,20,60,1)');g.addColorStop(1,'rgba(20,20,60,0)');x.fillStyle=g;x.filter='blur(5px)';path(x);x.fill()};
 cases['rectangle 4']=x=>{x.fillStyle='#17403a';x.filter='blur(4px)';x.fillRect(100,70,130,90)};
 cases['letters 4']=x=>{x.font='bold 90px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#15202b';x.translate(210,130);x.rotate(.2);x.filter='blur(4px)';x.fillText('Type',0,0)};
 cases['scaled, clipped, joined 6']=x=>{x.beginPath();x.rect(60,40,260,170);x.clip();x.scale(1.5,1.5);x.globalCompositeOperation='multiply';x.filter='blur(6px)';x.drawImage(photo,60,40)};
 // After save, restore and none the next drawing is sharp again.
 cases['sharp again']=x=>{x.save();x.filter='blur(6px)';x.fillRect(-90,0,10,10);x.restore();x.fillStyle='#15202b';x.fillRect(50,50,60,60);x.filter='blur(6px)';x.filter='none';x.drawImage(photo,200,50)};
 for(const [k,f] of Object.entries(cases)){const x=make();f(x);out[k]=pack(x.getImageData(0,0,W,H).data)}
 return out};
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const errors=[],open=async(bare)=>{const c=await b.newContext({viewport:{width:1100,height:760}});if(bare)await c.addInitScript(()=>{delete CanvasRenderingContext2D.prototype.filter});const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(docs+'theater.html?tech=1317#text=夜を渡る風&subtitle=架空の楽団&play=0');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);return p};
 const [p,q]=await Promise.all([open(false),open(true)]);
 assert(await p.evaluate(()=>/native code/.test(CanvasRenderingContext2D.prototype.drawImage)),'nothing is touched where the browser can');
 assert(await q.evaluate(()=>!('filter'in CanvasRenderingContext2D.prototype)&&!/native code/.test(CanvasRenderingContext2D.prototype.drawImage)));
 const far=(a,b)=>{a=Buffer.from(a,'base64');b=Buffer.from(b,'base64');assert.equal(a.length,b.length);let sum=0,most=0;for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-b[i]);sum+=d;if(d>most)most=d}return [sum/a.length,most]};
 const [want,got]=await Promise.all([p.evaluate(draw),q.evaluate(draw)]),said=[];
 for(const k of Object.keys(want)){const [mean,most]=far(want[k],got[k]);said.push(k+' '+mean.toFixed(2)+'/'+most);assert(mean<1.2&&most<(k==='sharp again'?1:26),'as soft as the real one: '+said.at(-1))}
 // Real pages: soft grounds, the quiet under type on a picture, a technique.
 const works=async()=>{const pack=d=>{let s='';for(let i=0;i<d.length;i+=8192)s+=String.fromCharCode(...d.subarray(i,i+8192));return btoa(s)},s=document.createElement('canvas');s.width=s.height=300;const g=s.getContext('2d');for(let i=0;i<6;i++)for(let j=0;j<6;j++){g.fillStyle=['#c8202c','#2040c0','#fbfaf2','#2c8f5a'][(i*3+j)%4];g.fillRect(i*50,j*50,50,50)}
  const tone=albumToneEncode([{color:[200,32,44],weight:.3,x:.3,y:.3,spread:.3},{color:[32,64,192],weight:.3,x:.7,y:.4,spread:.3},{color:[251,250,242],weight:.4,x:.5,y:.7,spread:.3}],.3,60),out={};jacketBitmap={id:1,bitmap:await createImageBitmap(s)};
  for(const at of ['plate.137.900~ground-window','center.137.900~ground-cast','cross.137','veil.137',''])if(!at||jacketLayoutParse(at)){const a=await requestRender({...current.state,tech:at?1317:92,a:80,b:20,ink:'#250e0f',bg:'#fcefef',...(at?{background:'album-field',bgTone:tone,bgStrength:100,jacketBack:1,jacketLayout:at}:{})},480,true),d=imageCanvas(a).getContext('2d').getImageData(0,0,a.width,a.height);a.close();out[at||'technique 91']=pack(d.data)}return out};
 const [real,made]=await Promise.all([p.evaluate(works),q.evaluate(works)]);
 for(const k of Object.keys(real)){const [mean,most]=far(real[k],made[k]);said.push(k+' '+mean.toFixed(2)+'/'+most);assert(mean<1.2,'the page is the same: '+said.at(-1))}
 // The blurred transition keeps its pace on a large screen.
 const ms=await q.evaluate(()=>{const c=document.createElement('canvas');c.width=2560;c.height=1600;const x=c.getContext('2d'),s=document.createElement('canvas');s.width=1600;s.height=1000;s.getContext('2d').fillRect(300,200,900,500);const t=performance.now();for(let i=0;i<5;i++){x.filter='blur('+(3+i*2.5)+'px)';x.drawImage(s,0,0,2560,1600);x.getImageData(0,0,1,1)}return (performance.now()-t)/5});
 assert.deepEqual(errors,[]);console.log('canvas blur: '+said.join(', ')+'; full screen '+Math.round(ms)+' ms; untouched elsewhere passed');
}finally{await b.close()}})().catch(e=>{console.error(String(e.stack).slice(0,1500));process.exit(1)});
