// Opens the site from the files on disk in a browser without a window. Nothing
// leaves the machine: only these files answer, and the song is made up here.
import {existsSync,readFileSync,statSync} from 'node:fs';
import {createRequire} from 'node:module';
import {extname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright');
export const root=fileURLToPath(new URL('..',import.meta.url)),site='https://app.test/';
export const launch=()=>chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
export async function openTheater(browser,address='theater.html#play=0&duration=60',docs=join(root,'docs')){
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 page.on('pageerror',e=>console.error('Error on the page: '+e.message));
 await page.route('**',r=>{
  const url=r.request().url(),file=url.startsWith(site)&&join(docs,decodeURIComponent(new URL(url).pathname));
  return file&&existsSync(file)&&statSync(file).isFile()?r.fulfill({path:file}):r.fulfill({status:404,body:''});
 });
 await page.goto(site+address);await page.waitForFunction(()=>typeof current!=='undefined'&&current!==null,null,{timeout:60000});
 return page;
}
// A song as the bridge of the Mac would tell it, with its jacket.
export async function playSong(page,{title,artist,jacket}){
 const file=[resolve(jacket),join(root,'docs/assets/references',jacket),join(root,'docs/assets/references',jacket+'.webp')].find(f=>existsSync(f)&&statSync(f).isFile());
 if(!file)throw Error('No such picture: '+jacket);
 // The bridge hands over JPEG or PNG, so a picture of another kind is made one. A
 // small reference stands in for a jacket: a square of it, in the size of a jacket.
 const from='data:image/'+extname(file).slice(1).toLowerCase().replace('jpg','jpeg')+';base64,'+readFileSync(file).toString('base64');
 const image=await page.evaluate(async([u,sample])=>{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas'),s=Math.min(i.width,i.height),k=Math.min(1,1200/Math.max(i.width,i.height));c.width=sample?600:Math.round(i.width*k);c.height=sample?600:Math.round(i.height*k);const x=c.getContext('2d');sample?x.drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,600,600):x.drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.94).split(',')[1]},[from,file.includes('assets/references')]);
 const song={version:1,bridge:3,state:'paused',id:'1',title,artist,album:'',position:97,duration:251};
 await page.route('http://127.0.0.1:8765/v1/**',r=>r.fulfill({json:r.request().url().includes('/artwork')?{...song,available:true,mime:'image/jpeg',image}:song,headers:{'access-control-allow-origin':'*'}}));
 await page.click('#musicSettings');await page.click('#sourceMusic');await page.click('[data-music-preset=album]');await page.click('[data-album-bg=random]');
 const ready=()=>page.waitForFunction(t=>current.state.text===t&&(current.state.bgTone||current.state.jacketLayout)&&!musicTextPending,title,{timeout:20000});
 await ready().catch(async()=>{throw Error('The song did not arrive: '+await page.evaluate(()=>[current.state.text,current.state.background,document.querySelector('#musicStatus')?.textContent].join(' / ')))});
}
export const save=dataUrl=>Buffer.from(dataUrl.split(',')[1],'base64');
