// Draws the same works as they were and as they are now and compares every pixel.
// Shared links must keep their look, whatever is chosen from now on.
//   npm run compare              with the main branch
//   npm run compare -- v1 30     with another commit, every 30th technique
// What differs is shown in dist/compare.jpg, before above after. Above 120 works
// it shows 120 from the whole list, and the last line says how many are left out.
import {execFileSync} from 'node:child_process';
import {mkdirSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {launch,openTheater,root,save} from './browser.mjs';
const shownAtMost=120,[ref='origin/main',step='9']=process.argv.slice(2),old=mkdtempSync(join(tmpdir(),'typography-')),browser=await launch();
try{
 execFileSync('tar',['-x','-C',old],{input:execFileSync('git',['archive',ref,'docs/js','docs/css','docs/lab.html','docs/theater.html','docs/assets/fonts'],{cwd:root,maxBuffer:1e9})});
 const before=await openTheater(browser,undefined,join(old,'docs')),now=await openTheater(browser);
 // The list comes from before: only what could be shared then has to stay.
 const works=await before.evaluate(step=>{
  const tone='a2.5d37.2b4a7c55817070.e8d9b020957656.c8553d120b785f',base={...current.state,text:'月光の街',subtitle:'作者名',font:'"Noto Sans JP", sans-serif',weight:'700',size:100,a:50,b:50,seed:7,typography:'original',layout:'original',format:'screen',background:'plain',time:1.5,ink:'#15202b',bg:'#f6efe2'},all={};
  for(let tech=1;tech<=registry.effects.length;tech+=step)all['technique '+tech]={...base,tech};
  // 1317 places its letters itself. 504 is drawn as a whole and then cut into letters
  // by layout-engine.js, so it needs both: even letters, and Latin ones that are kerned.
  for(const [tech,text,note] of [[1317,'月光の街',''],[504,'月光の街',' cut 月光の街'],[504,'LAYOUT WAVE',' cut LAYOUT WAVE']])
   for(const [kind,rows] of [['layout',registry.layouts],['typography',registry.typography]])for(const [id] of rows)all[kind+' '+id+note]={...base,tech,text,[kind]:id};
  for(const {id} of registry.backgrounds)all['background '+id]={...base,tech:1317,background:id,bgTone:tone,bgStrength:100};
  for(const [n,jacketLayout] of [...[...jacketLayoutIds].map(id=>id+'.7.600'),...[...jacketGroundIds].map(id=>'plate.3.600~'+id),...[...jacketVeilIds].map(id=>'veil.4.600~'+id),...[...jacketDropIds].flatMap(id=>['veil.4.600~'+id,'plate.5.600~'+id])].entries())all['jacket '+jacketLayout]={...base,tech:1317,background:'album-field',bgStrength:100,bgTone:tone,jacketLayout,...n%2&&{ink:'#f3ece0',bg:'#1b1016'}};
  for(const tech of [11,146,374,1083,1453,1513])all['beside a jacket '+tech]={...base,tech,background:'album-field',bgStrength:100,bgTone:tone,jacketLayout:'plate.7.600'};
  if(typeof jacketOrnaments!=='undefined')for(const [kind,{techs,letters}] of Object.entries(jacketOrnaments))for(const tech of Object.keys(techs))all['ornament '+kind+' '+tech]={...base,tech:letters?+tech:504,background:'album-field',bgStrength:100,bgTone:tone,jacketLayout:(kind==='orbit'?'center':'plate')+'.7.600~'+kind+'.'+tech};
  return all;
 },+step);
 const draw=page=>page.evaluate(async works=>{const out={};for(const [name,s] of Object.entries(works))try{const b=await requestRender(s,360,true),c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);b.close();out[name]=c.toDataURL()}catch(e){out[name]='failed: '+e.message}return out},works);
 const [a,b]=await Promise.all([draw(before),draw(now)]),names=Object.keys(a),changed=names.filter(n=>a[n]!==b[n]);
 console.log(names.length+' works compared with '+ref+', '+(changed.length?changed.length+' differ:\n'+changed.join('\n'):'all the same'));
 const failed=names.filter(n=>b[n].startsWith('failed'));if(failed.length)console.log('Not drawn: '+failed.join(', '));
 if(changed.length){
  // Evenly from the whole list, so that no kind of work is missing from the picture.
  const shown=changed.length>shownAtMost?Array.from({length:shownAtMost},(_,i)=>changed[Math.floor(i*changed.length/shownAtMost)]):changed;
  const image=await now.evaluate(async pairs=>{const c=document.createElement('canvas'),x=c.getContext('2d'),n=Math.min(pairs.length,6);c.width=n*364;c.height=Math.ceil(pairs.length/6)*490;x.fillStyle='#777';x.fillRect(0,0,c.width,c.height);for(const [i,[name,...two]] of pairs.entries()){const X=i%6*364,Y=Math.floor(i/6)*490;x.fillStyle='#000';x.font='13px sans-serif';x.fillText(name,X+3,Y+13);for(const [k,u] of two.entries())if(u.startsWith('data')){const im=new Image();im.src=u;await im.decode();x.drawImage(im,X,Y+18+k*234,360,360*im.height/im.width)}}return c.toDataURL('image/jpeg',.9)},shown.map(n=>[n,a[n],b[n]]));
  mkdirSync(join(root,'dist'),{recursive:true});writeFileSync(join(root,'dist/compare.jpg'),save(image));console.log('\n'+join(root,'dist/compare.jpg')+' shows '+(shown.length<changed.length?shown.length+' of the '+changed.length+', '+(changed.length-shown.length)+' are left out':'all '+changed.length));process.exitCode=1;
 }
}finally{await browser.close();rmSync(old,{recursive:true})}
