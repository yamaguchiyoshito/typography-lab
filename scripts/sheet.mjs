// Shows what Theater comes up with, as one picture to look at: dist/sheet.jpg
// and beside it a list with a link to each work: dist/sheet.txt
//   npm run sheet -- --title 月光 --jacket cover.jpg
//   --artist NAME   --count 12   --direction pop-art   --out FILE
//   --jacket   a file, or a name in docs/assets/references; `none` for works without a song
//   --only     works whose jacket, background or technique has this: veil, plate, 1317
//   --shares   instead of a picture, how often each kind comes up in 1000 works
//   --link     one work from a shared link, large, and what it is made of
import {mkdirSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {parseArgs} from 'node:util';
import {launch,openTheater,playSong,root,save} from './browser.mjs';
const text={type:'string'},{values:o}=parseArgs({options:{title:{...text,default:'月光の街'},artist:{...text,default:'作者名'},jacket:{...text,default:'light-1'},count:{...text,default:'12'},direction:text,only:text,link:text,shares:{type:'boolean'},out:{...text,default:join(root,'dist/sheet.jpg')}}});
const browser=await launch();
try{
 const url=o.link&&new URL(o.link),mode=o.direction?'&artMode='+o.direction+'&artDirection='+o.direction:'';
 const page=await openTheater(browser,url?'theater.html'+url.search+url.hash:'theater.html#play=0&duration=60&text='+encodeURIComponent(o.title)+mode);
 if(!url&&o.jacket!=='none')await playSong(page,o);
 if(o.shares){
  const {goals,seen,more}=await page.evaluate(()=>{const seen={},more={},add=(o,k)=>o[k]=(o[k]||0)+1;let s=current.rawState??current.state;
   for(let i=0;i<1000;i++){s=musicArtworkPrepare(generateRaw(s),true);for(const [name,kind] of Object.entries(musicWorkKinds(s)))if(kind)add(seen[name]??={},kind);const place=jacketLayoutParse(s._albumBg);add(more,place?'plan '+place.id:'colours '+s._albumBg);if(place?.paper)add(more,'paper '+place.paper)}
   return {goals:musicShareGoals(),seen,more}});
  // What docs/js/theater/theater-music-shares.js asks for, beside what came up.
  for(const [name,table] of Object.entries(goals))console.log('\n'+name.padEnd(12)+' asked   came up\n'+Object.entries(table).map(([k,v])=>'  '+k.padEnd(10)+String(v).padStart(5)+'%'+((seen[name]?.[k]||0)/10).toFixed(1).padStart(8)+'%').join('\n'));
  console.log('\n'+Object.entries(more).sort((a,b)=>a[0].split(' ')[0].localeCompare(b[0].split(' ')[0])||b[1]-a[1]).map(([k,n])=>(n/10).toFixed(1).padStart(5)+'%  '+k).join('\n'));await browser.close();process.exit();
 }
 const {image,rows}=await page.evaluate(async({count,only,single})=>{
  const name=(list,id)=>{const r=registry[list]?.find(r=>(r.id??r[0])===id);return r?.name??r?.[1]??id},rows=[],works=[];
  const fits=s=>[s._albumBg||'',s.background,String(s.tech)].some(v=>v===only||v.split(/[.~-]/).includes(only)||v.includes(only)&&!/^\d+$/.test(only));
  if(only){const made=musicArtworkPrepare;musicArtworkPrepare=(s,renew)=>{let t=made(s,renew);for(let i=0;i<400&&renew&&!fits(t);i++)t=made(generateRaw(s),true);return t}}
  // The same way as on screen, so what Theater throws away is not shown here.
  for(let n=0;n<count;n++){
   if(!single){const last=current;for(let i=0;i<20&&current===last;i++){await advance(1,true);if(current===last)await new Promise(r=>setTimeout(r,100))}}
   const s=current.state,c=document.createElement('canvas'),b=single?await requestRender(s,1600,true):current.bitmap;c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);works.push(c);
   rows.push({n:n+1,tech:s.tech+' '+registry.effects[s.tech-1][0],from:s.jacketLayout||name('backgrounds',s.background),type:name('typography',s.typography),layout:name('layouts',s.layout),format:name('formats',s.format),font:String(s.font).split(',')[0].replace(/"/g,''),colours:s.ink+' on '+s.bg,link:theaterUrl()});
  }
  const columns=single?1:Math.min(4,count),W=single?works[0].width:600,H=single?works[0].height:375,bar=single?0:18,sheet=document.createElement('canvas');sheet.width=columns*W;sheet.height=Math.ceil(works.length/columns)*(H+bar);
  const x=sheet.getContext('2d');x.fillStyle='#777';x.fillRect(0,0,sheet.width,sheet.height);x.font='13px sans-serif';x.imageSmoothingQuality='high';
  works.forEach((c,i)=>{const X=i%columns*W,Y=Math.floor(i/columns)*(H+bar),k=Math.min((W-(bar&&4))/c.width,H/c.height);x.drawImage(c,X,Y+bar,c.width*k,c.height*k);x.fillStyle='#000';if(bar)x.fillText(rows[i].n+'  '+rows[i].tech+'  '+rows[i].from,X+3,Y+13)});
  return {image:sheet.toDataURL('image/jpeg',.9),rows};
 },{count:url?1:+o.count,only:o.only,single:!!url});
 mkdirSync(dirname(o.out),{recursive:true});writeFileSync(o.out,save(image));
 const list=rows.map(({n,link,...r})=>[n+'  '+Object.values(r).join(' | '),link.replace(/^.*?\/theater/,'https://yamaguchiyoshito.github.io/typography-lab/theater')]);
 writeFileSync(o.out.replace(/\.\w+$/,'')+'.txt',list.flat().join('\n')+'\n');
 console.log(list.map(l=>l[0]).join('\n')+'\n\n'+o.out);
}finally{await browser.close()}
