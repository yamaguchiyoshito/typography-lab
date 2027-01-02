'use strict';
// Four ways in which a record cover holds its words, one for each of four directions.
// The black plate which turns light inside the letters, paper strips hung like
// shingles, such strips stopped by a few calm bands, and a mark which walks through
// the title. The colours are those of the jacket when the background tells them, or
// the four of the direction. Four more are in art-covers-words.js, made with the same tools.
const artCoverKit={},artCovers=(()=>{
 const tau=Math.PI*2,jp=s=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(s);
 const clamp=(v,l=0,m=1)=>Math.max(l,Math.min(m,v)),zoom=d=>clamp(.3+.7*d.size,.5,1);
 const random=s=>{s=(s*7919+17)>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
 // OKLab: a tone keeps its hue while its lightness is moved.
 const lab=([r,g,b])=>{
  [r,g,b]=[r,g,b].map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  const l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);
  return [.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s];
 };
 const css=([L,a,b])=>{
  const l=(L+.3963*a+.2158*b)**3,m=(L-.1056*a-.0639*b)**3,s=(L-.0895*a-1.2915*b)**3;
  return 'rgb('+[4.0767*l-3.3077*m+.231*s,-1.2685*l+2.6098*m-.3413*s,-.0042*l-.7034*m+1.7076*s].map(v=>Math.round(clamp(255*(v<=.0031308?12.92*Math.max(0,v):1.055*v**(1/2.4)-.055),0,255)))+')';
 };
 const hex=v=>lab([1,3,5].map(i=>parseInt(v.slice(i,i+2),16))),chroma=v=>Math.hypot(v[1],v[2]);
 // share: how much of its colour it keeps. A tone with hardly any gets none.
 const toned=(v,L,share=1,most=.14,least=0)=>{const C=chroma(v)||1e-6,k=Math.min(most,C>.025?Math.max(least,C*share):C*share)/C;return [L,v[1]*k,v[2]*k]};
 const apart=(p,q)=>Math.hypot(p[0]-q[0],(p[1]-q[1])*2,(p[2]-q[2])*2);
 const turned=(p,q)=>{const v=Math.atan2(p[2],p[1])-Math.atan2(q[2],q[1]);return Math.abs(Math.atan2(Math.sin(v),Math.cos(v)))};
 // The tones of the page, the strongest first.
 function tones(d){
  const told=typeof currentBackground!=='undefined'&&typeof albumToneDecode==='function'&&albumToneDecode(currentBackground.tone)?.entries;
  const all=told?told.map(e=>({v:lab(e.color),weight:e.weight,x:e.x??.5})):
   [d.accent,d.accent2,d.ink,d.bg].map((c,i)=>({v:hex(c),weight:[.3,.25,.2,.25][i],x:[.75,.3,.5,.1][i]}));
  return all.sort((p,q)=>(chroma(q.v)+.02)*Math.sqrt(q.weight)-(chroma(p.v)+.02)*Math.sqrt(p.weight));
 }
 const distinct=(list,least,most)=>{const out=[];for(const e of list)if(out.length<most&&out.every(f=>apart(e.v,f.v)>least))out.push(e);return out};

 // Drawing surfaces, kept between frames. ratio: pixels for one unit of the page.
 const sheets=new Map();
 const ratioOf=(d,most=2600)=>{const m=d.ctx.getTransform();return Math.min(Math.max(.05,Math.hypot(m.a,m.b)),most/Math.max(d.w,d.h))};
 function sheet(name,d,ratio){
  let g=sheets.get(name);if(!g)sheets.set(name,g=document.createElement('canvas').getContext('2d',{willReadFrequently:name==='probe'}));
  g.setTransform(1,0,0,1,0,0);g.canvas.width=Math.max(1,Math.round(d.w*ratio));g.canvas.height=Math.max(1,Math.round(d.h*ratio));g.setTransform(ratio,0,0,ratio,0,0);return g;
 }
 const lay=(c,g,d,mode='source-over')=>{c.globalCompositeOperation=mode;c.drawImage(g.canvas,0,0,d.w,d.h);c.globalCompositeOperation='source-over'};
 // A sheet which is drawn once, as long as nothing it is made of changes.
 const made=new Map();
 function once(name,d,ratio,values,draw){
  const key=JSON.stringify([d.w,d.h,ratio,values]);
  if(made.get(name)===key)return sheets.get(name);
  const g=sheet(name,d,ratio);draw(g);made.set(name,key);return g;
 }

 // Only heavy lettering can be filled. A thin or broken face gives way.
 const heavy='"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Noto Sans KR","Helvetica Neue",Arial,sans-serif',stout=new Map();
 function face(d,s){
  const own=d.font,key=own+'|'+s+'|'+(document.fonts?.size||0);
  if(!stout.has(key)){
   const g=sheet('probe',{w:200,h:60},1),c=jp(s)?'国':'H';g.font='900 50px '+own;const m=g.measureText(c);g.fillText(c,4,52);
   const p=g.getImageData(4,0,Math.max(1,Math.ceil(m.width)),60).data;let n=0;for(let i=3;i<p.length;i+=4)n+=p[i]/255;
   if(stout.size>60)stout.clear();
   stout.set(key,n/(m.width*50*(jp(s)?.9:.72))>=(jp(s)?.4:.44)&&!/fraktur/i.test(own)?own:heavy);
  }
  return stout.get(key);
 }
 const capital=s=>jp(s)?s:s.toUpperCase();
 // The runs follow one another without a space, as large as the page allows. Latin
 // breaks between words; Japanese where the whole site breaks it, in one to five parts.
 function packed(d,runs,box,font,on=false){
  const c=sheet('measure',{w:1,h:1},1),latin=!runs.some(jp),high=latin?.73:.95,rise=latin?.73:.87,lead=latin?.87:1.02;c.font='900 100px '+font;
  const wide=s=>c.measureText(s).width/100,space=wide(' ')*.9,parts=(s,n)=>jp(s)?d.wrap(s,n).filter(Boolean):s.split(/\s+/);
  const set=units=>{
   const list=units.flatMap((u,who)=>u.map((s,i)=>({s,who,gap:i>0&&!jp(runs[who]),w:wide(s)})));
   const rows=em=>{
    const out=[];let row=null,x=0;
    for(const p of list){
     const gap=p.gap&&row?space:0;if(p.w>box.w/em+1e-6)return null;
     if(!row||!on&&p.who!==row[0].who||x+gap+p.w>box.w/em+1e-6){out.push(row=[]);x=0;row.push({...p,x:0});x=p.w}else{x+=gap;row.push({...p,x});x+=p.w}
     row.long=x;
    }
    return out;
   };
   let low=0,top=box.h*1.2;for(let i=0;i<26;i++){const em=(low+top)/2,r=rows(em);if(r&&((r.length-1)*lead+high)*em<=box.h)low=em;else top=em}
   return {low,rows:rows(low)||[]};
  };
  // Another break has to be worth it.
  let best=null;for(let n=1;n<=(jp(runs[0])?5:1);n++)for(let m=1;m<=(runs[1]&&jp(runs[1])?2:1);m++){const one=set(runs.map((s,i)=>parts(s,i?m:n)));if(!best||one.low>best.low*1.08)best=one}
  const em=best.low*zoom(d),n=best.rows.length,step=n>1?Math.min(em*lead*1.3,(box.h-high*em)/(n-1)):0,y=box.y+(box.h-step*(n-1)-high*em)/2+rise*em;
  return {em,rows:best.rows.map((row,i)=>{const own=row.every(p=>p.who===1)&&n>1;return row.map(p=>({...p,x:box.x+(own?box.w-row.long*em:0)+p.x*em,y:y+i*step}))})};
 }
 function write(g,set,font,who,fill='#000'){
  g.font='900 '+set.em+'px '+font;g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=fill;
  for(const row of set.rows)for(const p of row)if(who===undefined||p.who===who)g.fillText(p.s,p.x,p.y);
 }

 // Riso Print. One black plate of dots and grooves over flat shapes. Inside the letters
 // the same plate carries a light ink, so nothing of it stops at their edge. Title and
 // caption follow without a space: only their ink tells them apart.
 function lift(d){
  const {ctx:c,w,h,u,a,b,t,seed}=d,ratio=ratioOf(d),all=tones(d),title=capital(d.title),font=face(d,title);
  const hues=distinct(all,.1,4),main=hues[0].v;while(hues.length<4)hues.push({v:toned(main,[.5,.66,.74,.58][hues.length],[.5,.25,.8,.4][hues.length])});
  const deepest=all.reduce((p,q)=>q.v[0]<p.v[0]?q:p).v,dark=css(toned(deepest,.15,.5,.03)),second=all.find(e=>chroma(e.v)>.045&&turned(e.v,main)>.7)?.v,other=second||main;
  const grounds=hues.map((e,i)=>toned(e.v,clamp(e.v[0],.5,[.74,.68,.64,.6][i]),1.1,.15)),colours=[grounds.map(css),hues.map(e=>css(toned(e.v,.94,.4,.04))),hues.map(e=>css(toned(e.v,.85,.7,.075))),[css(toned(other,.87,1.1,.13,.1)),css(toned(other,.965,.4,.03))]];
  const flip=seed%2?1:-1,X=x=>flip>0?x:w-x,pad=.045*u;
  // Large cut shapes, the same in every ink.
  const flat=(g,ink)=>{
   const q=random(seed+5),arc=(x,y,r,i)=>{g.fillStyle=ink[i];g.beginPath();g.arc(X(x),y,r,0,tau);g.fill()};
   g.fillStyle=ink[0];g.fillRect(0,0,w,h);g.fillStyle=ink[2];const l=w*(.12+.1*q()),m=w*(.3+.2*q());g.fillRect(Math.min(X(l),X(l+m)),h*(.12+.1*q()),m,h*(.5+.2*q()));
   arc(w*(.5+.12*q()),h*(.02+.1*q()),Math.min(w,h*1.3)*(.4+.1*q()),1);g.fillStyle=ink[3];const k=w*(.58+.1*q());g.fillRect(Math.min(X(k),X(w)),h*(.2+.15*q()),w-k,h);arc(w*.98,h*.03,u*(.34+.1*q()),0);
  };
  const [base,light,under]=[0,1,2].map(i=>once('lift'+i,d,ratio,[seed,colours[i]],g=>flat(g,colours[i])));
  // Where the plate is full: below a long slope, whose lines run along with it.
  const slope=x=>{const q=X(x)/w;return h*(1.02-.86*q*q*(3-2*q)+.05*Math.sin(q*7+seed))},cell=u/118;
  const dots=once('dots',d,ratio,[seed,a],g=>{
   const q=random(seed+9);g.fillStyle='#000';
   for(let y=0;y<h;y+=cell)for(let x=0;x<w;x+=cell){
    const px=x+q()*cell,py=y+q()*cell,k=q(),j=q();if(py>slope(px))continue;
    const crowd=.5+.5*Math.sin(px/u*3.4+py/u*6+seed)*Math.cos(py/u*4.4-px/u*2.3),s=cell*(.1+.14*a+crowd*(.16+.26*a));
    g.beginPath();g.ellipse(px,py,s,s*(.7+k*.5),j*3,0,tau);g.fill();
   }
  });
  const plate=sheet('plate',d,ratio);lay(plate,dots,d);
  plate.beginPath();plate.moveTo(0,h);for(let i=0;i<=40;i++)plate.lineTo(w*i/40,slope(w*i/40));plate.lineTo(w,h);plate.fill();
  plate.globalCompositeOperation='destination-out';plate.lineCap='butt';
  const q=random(seed+21),gap=u*(.0052+.008*b);
  for(let y=gap,i=0;y<h*1.05;i++){
   const bright=.16+.84*clamp(.5+.62*Math.sin(y/u*11+seed)+.25*Math.sin(y/u*37)),long=u*(.02+.09*q()),pause=u*(.006+.03*q())*(1.5-bright),from=q()*u,wave=q()*.5;
   plate.lineWidth=gap*(.16+.52*bright*(.5+.5*q()));plate.setLineDash([long,pause,long*.4,pause*1.6]);plate.lineDashOffset=from-flip*t*u*.018*(.6+wave);
   plate.beginPath();for(let k=0;k<=30;k++){const x=w*k/30;plate.lineTo(x,slope(x)+y*(1+.16*Math.sin(x/w*4+seed))+gap*.3*Math.sin(x/u*9+i))}plate.stroke();
   y+=gap*(.85+.5*q());
  }
  plate.setLineDash([]);plate.globalCompositeOperation='source-over';
  lay(c,base,d);
  const ink=sheet('ink',d,ratio);lay(ink,plate,d);ink.globalCompositeOperation='source-in';ink.fillStyle=dark;ink.fillRect(0,0,w,h);ink.globalCompositeOperation='source-over';lay(c,ink,d);
  // Without a second hue to tell them apart the caption begins a line of its own.
  // One too long to be set as large goes to the foot, in its own ink.
  const box={x:pad,y:pad,w:w-2*pad,h:h-2*pad},alone=packed(d,[title],{...box,h:box.h-(d.sub?.1*h:0)},font),both=d.sub?packed(d,[title,capital(d.sub)],box,font,!!second):null,joined=both&&both.em>Math.max(alone.em*.42,u*.13),set=joined?both:alone;
  const mask=(name,who)=>{const g=sheet(name,d,ratio);write(g,set,font,who);return g};
  const first=sheet('first',d,ratio);lay(first,under,d);lay(first,plate,d,'destination-in');lay(first,light,d,'destination-over');lay(first,mask('mask',0),d,'destination-in');lay(c,first,d);
  if(joined){
   const name=sheet('first',d,ratio);name.fillStyle=colours[3][0];lay(name,plate,d);name.globalCompositeOperation='source-in';name.fillRect(0,0,w,h);name.globalCompositeOperation='destination-over';name.fillStyle=colours[3][1];name.fillRect(0,0,w,h);name.globalCompositeOperation='source-over';
   // The full colour is the letter, what the grooves leave open is its light.
   lay(name,mask('mask',1),d,'destination-in');lay(c,name,d);
  }else if(d.sub)label(d,d.sub,w-pad,h-pad*.8,.05*u,css(toned(other,.87,1.1,.13,.1)),dark,font,'right');
 }
 // A line of type on a plain piece of paper.
 function label(d,s,x,y,size,paper,ink,font,align){
  const c=d.ctx;c.save();c.font='700 '+size+'px '+font;const m=c.measureText(s),k=Math.min(1,(d.w*.82)/m.width),W=m.width*k+size*1.1,H=size*1.7*Math.max(.7,k),left=align==='right'?x-W:x;
  c.fillStyle=paper;c.fillRect(left,y-H,W,H);c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.font='700 '+size*k+'px '+font;c.fillText(s,left+W/2,y-H*.47);c.restore();
 }

 // One strip of paper: flat, dotted, ruled or frayed, a little lighter or darker at the top.
 function strip(g,s,stir=0){
  const {x,y,w,v,kind,tilt}=s,h=s.h+stir,shade=(k,q=1)=>css([clamp(v[0]+k),v[1]*q,v[2]*q]);
  g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+w*.05,y,w,h+Math.min(3.2,w*.2));
  const fill=g.createLinearGradient(0,y,0,y+h);fill.addColorStop(0,shade(tilt));fill.addColorStop(1,shade(0));g.fillStyle=fill;g.fillRect(x,y,w,h);
  if(kind<.07&&w>5){const n=Math.max(3,Math.round(w/3));for(let i=0;i<n;i++)g.fillRect(x+w*(i+.15)/n,y+h-.5,w*.5/n,w*(.16+.3*((i*7+s.n)%5)/5))}
  else if(kind>.9&&w>4){g.fillStyle=shade(v[0]>.5?-.17:.16);const q=Math.max(2.6,w/6);for(let Y=y+q*.6,j=0;Y<y+h-q*.3;Y+=q*.8,j++)for(let X=x+q*(.4+j%2*.5);X<x+w-q*.2;X+=q)g.fillRect(X,Y,q*.36,q*.36)}
  else if(kind>.82&&w>4){g.fillStyle=shade(v[0]>.5?-.1:.12);const q=Math.max(2.2,w/6);for(let X=x+q*.5;X<x+w-.5;X+=q)g.fillRect(X,y,q*.24,h)}
 }
 // Hung row over row from the foot upwards, so that every lower end is seen.
 const hung=list=>list.sort((p,q)=>q.y+q.h-p.y-p.h);
 function wall(d,box,width,pick,seed){
  const q=random(seed),list=[];let n=0;
  for(let x=box.x-width*.4;x<box.x+box.w;){
   const w=width*(.55+1.1*q());
   for(let y=box.y-q()*width*5;y<box.y+box.h;){const h=width*(1.4+6.5*q()*q());list.push({x:x+(q()-.5)*width*.3,y,w:w+width*.14,h:h+width,v:pick(x/d.w,y/d.h,q),kind:q(),tilt:(q()-.5)*.09,n:n++});y+=h}
   x+=w*.86;
  }
  return hung(list);
 }
 // A colour from about the same place of the jacket; neighbours mix where two meet.
 const drift=(list,seed)=>{const row=list.slice().sort((p,q)=>p.x-q.x||p.v[1]-q.v[1]);return (x,y,q)=>row[Math.floor(clamp(x*.84+.08+.1*Math.sin(y*5+seed)+(q()-.5)*.52,0,.9999)*row.length)]};

 // 文字の刺繍格子. Letters of narrow strips in the strong tones, among wide ones in quiet tones.
 const plans=new Map();
 function shingle(d){
  const {ctx:c,w,h,u,a,b,t,seed}=d,ratio=ratioOf(d),all=tones(d),pale=hex(d.bg)[0]>.55,title=d.title,font=face(d,title),pad=.06*u;
  const box={x:pad,y:pad,w:w-2*pad,h:h-2*pad-(d.sub?.1*u:0)},set=packed(d,[capital(title)],box,font);
  const quiet=all.map((e,i)=>({...e,v:toned(e.v,pale?.8+.13*((i*5)%7)/6:.19+.13*((i*5)%7)/6,pale?.42:.6,pale?.045:.06)})),loud=all.map((e,i)=>({...e,v:toned(e.v,pale?.3+.16*((i*3)%5)/4:.79+.15*((i*3)%5)/4,1.15,pale?.15:.12,.05)}));
  // Where the letters are, column by column, each strip narrower than half a stroke.
  const key=JSON.stringify([w,h,title,font,set.em,a,b,seed,pale,all.map(e=>e.v),document.fonts?.size]);let own=plans.get('own');
  if(own?.key!==key){
   const k=900/Math.max(w,h),g=sheet('probe',d,k);write(g,set,font);const W=g.canvas.width,H=g.canvas.height,p=g.getImageData(0,0,W,H).data,on=(x,y)=>x>=0&&x<W&&p[(y*W+x)*4+3]>120;
   let area=0,edge=0;for(let y=0;y<H;y+=2)for(let x=1;x<W;x++){const v=on(x,y);if(v)area++;if(v!==on(x-1,y))edge++}
   const stroke=area/Math.max(1,edge)*2/k,width=clamp(stroke*(.24+.26*a),u*.007,u*.028),q=random(seed+3),pick=drift(loud,seed),list=[];let n=0;
   for(let x=0;x<w;){
    const s=width*(.75+.5*q()),X=Math.min(W-1,Math.round((x+s/2)*k));let y=0;
    while(y<H){
     while(y<H&&!on(X,y))y++;if(y>=H)break;const top=y;while(y<H&&on(X,y))y++;
     const end=y/k;let Y=top/k;if(end-Y<width*.3)continue;
     while(Y<end-.5){
      let long=Math.min(end-Y,width*(3+9*q()));if(end-Y-long<width*1.6)long=end-Y;const first=Y===top/k,last=Y+long>=end-.5;
      list.push({x:x-.3,y:Y-(first?0:width*.8),w:s+.6,h:long+(first?0:width*.8)+(last?q()*q()*width*(.25+1.5*b)*Math.min(1,stroke/width/2.4):0),v:pick(x/w,Y/h,q).v,kind:q(),tilt:(q()-.5)*.08,n:n++,last});Y+=long;
     }
    }
    x+=s;
   }
   plans.set('own',own={key,list:hung(list),width});
  }
  const back=once('wall',d,ratio,[seed,pale,quiet.map(e=>e.v)],g=>{g.fillStyle=css(quiet[0].v);g.fillRect(0,0,w,h);const pick=drift(quiet,seed);for(const s of wall(d,{x:0,y:0,w,h},u*.034,(x,y,q)=>pick(x,y,q).v,seed+1))strip(g,s)});
  lay(c,back,d);
  // The lower ends stir a little, as if someone had passed.
  for(const s of own.list)strip(c,s,s.last?own.width*.22*(.5+.5*Math.sin(t*1.1-s.x/u*5+s.y/u*2)):0);
  if(d.sub)label(d,d.sub,w-pad,h-pad*.7,.042*u,css(loud[0].v),css(quiet[0].v),font,'right');
 }

 // One sign of a column which is read downwards.
 function upright(c,s,x,y,size){
  c.save();c.translate(x,y);c.textAlign='center';c.textBaseline='middle';
  if(/^[ー―–—\-〜～…‥（）()「」『』【】=＝]$/.test(s)){c.rotate(Math.PI/2);if(/[ー〜～]/.test(s))c.scale(1,-1)}
  else if(/^[、。，．]$/.test(s))c.translate(size*.6,-size*.6);else if(/^[ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ]$/.test(s))c.translate(size*.1,-size*.1);
  c.fillText(s,0,0);c.restore();
 }
 // 連作の背表紙. A crowd of strips comes to rest in a few bands from edge to edge. The widest
 // of them is the spine with the title.
 function rest(d){
  const {ctx:c,w,h,u,a,b,seed}=d,ratio=ratioOf(d),all=tones(d),font=face(d,d.title),title=d.title.trim(),latin=!jp(title),signs=latin?[capital(title)]:d.chars(title).filter(s=>s.trim());
  const left=seed%3===0,m=sheet('measure',{w:1,h:1},1);m.font='900 100px '+font;
  const long=latin?m.measureText(signs[0]).width/100:signs.length*1.06,room=h*(d.sub?.7:.88),most=w*(w<h?.3:.22);
  const em=Math.min(room/long,most/1.3)*zoom(d),spine=Math.max(em*1.42,u*.12),mass=clamp(w*(.48+.3*a),w*.3,w-spine-u*.14),thin=(w-mass-spine)/3;
  const hues=distinct(all,.13,3),main=hues[0].v;while(hues.length<3)hues.push({v:toned(main,[.5,.3,.7][hues.length],.6)});
  const paper=toned(main,.93,.2,.02),dark=toned(main,.19,.4,.04),deep=toned(all.reduce((p,q)=>q.v[0]<p.v[0]?q:p).v,.25,.9,.07);
  const back=once('crowd',d,ratio,[seed,a,b,left,all.map(e=>e.v),em],g=>{
   const crowd=all.flatMap((e,i)=>[e,{...e,v:toned(e.v,clamp(e.v[0]+(i%2?.14:-.1),.2,.93),.8)}]),pick=drift(crowd,seed);
   g.fillStyle=css(crowd[0].v);g.fillRect(0,0,w,h);
   for(const s of wall(d,{x:left?w-mass:0,y:0,w:mass,h},u*(.02+.034*b),(x,y,q)=>pick(x,y,q).v,seed+1))strip(g,s);
  });
  lay(c,back,d);
  // From the crowd outwards: pale, deep, the spine, and one full colour.
  const lane=left?w-mass-thin*1.5:mass+thin*1.5,bands=[[thin,toned(hues[1].v,.84,.5,.05)],[thin,deep],[spine,paper],[thin+1,toned(hues[0].v,clamp(hues[0].v[0],.45,.66),1.15,.17)]];let x=mass,at=0;
  for(const [size,v] of bands){const X=left?w-x-size:x;c.fillStyle=css(v);c.fillRect(X,0,size+.6,h);if(v===paper)at=X+size/2;x+=size}
  c.fillStyle=css(dark);c.textAlign='center';c.textBaseline='middle';
  const top=h*.06,down=(list,y,size,weight,at)=>{
   c.font=weight+' '+size+'px '+font;
   if(list.length===1&&!jp(list[0])){c.save();c.translate(at,y);c.rotate(Math.PI/2);c.textAlign='left';c.fillText(list[0],0,size*.04);c.restore();return}
   list.forEach((s,i)=>upright(c,s,at,y+size*(.5+i*1.06),size));
  };
  down(signs,top,em,900,at);
  if(d.sub){
   const sub=jp(d.sub)?d.chars(d.sub).filter(s=>s.trim()):[d.sub],free=h*.94-top-long*em-u*.05;m.font='500 100px '+font;
   const own=sub.length>1?sub.length*1.06:m.measureText(d.sub).width/100,size=Math.min(em*.5,spine*.3,u*.05,free/own);
   // Where the title leaves too little, the name goes into the deep band beside it.
   if(size>=u*.03)down(sub,h*.94-own*size,size,500,at);
   else{const size=Math.min(thin*.5,u*.045,h*.88/own);c.fillStyle=css(paper);down(sub,h*.94-own*size,size,500,lane)}
  }
 }

 // Concrete Poetry. The same words in every line, from edge to edge. A mark stands in
 // each at another place and walks on: what it parts is read anew, and the letters make
 // room. With the length of a song it goes once through the title while that plays.
 function walk(d){
  const {ctx:c,w,h,u,a,b,t}=d,fraktur=/fraktur/i.test(d.font),form=s=>fraktur?s:capital(s),title=form(d.title.trim()),ground=hex(d.bg),up=ground[0]<.6,pad=.035*u,W=w-2*pad;
  c.font=d.weight+' 100px '+d.font;
  const latin=!jp(title)&&!fraktur,high=latin?.73:.9,wide=s=>/\s/.test(s)?.2:c.measureText(s).width/100,sizes=s=>{const list=d.chars(s).map(v=>({s:v,w:wide(v)}));return {list,sum:list.reduce((n,p)=>n+p.w,0)}};
  const main=sizes(title),mark=.34,loose=1.1+.5*b,best=W/((main.sum+mark)*loose),least=title.length<4?2:3;
  let n=clamp(Math.round(h*.95/(best*high*1.2)*(.72+.56*a)),least,10);
  const second=d.sub?sizes(form(d.sub)):null,own=second&&n>=4&&second.sum>main.sum*.45?(n>=6?2:1):0,foot=d.sub&&!own?.085*h:0,H=h-2*pad*.8-foot,step=H/n;
  // Every line has a colour of its own, clear of the ground.
  const clear=v=>{const C=chroma(v),L=up?clamp(v[0],.76,.92):clamp(v[0],.26,.46);return toned(v,L,1.5,up?.15:.16,C>.03?.09:0)},inks=distinct(tones(d).filter(e=>apart(e.v,ground)>.08).map(e=>({v:clear(e.v)})),.1,6).map(e=>css(e.v));
  inks.unshift(d.ink);if(inks.length<3)inks.push(css(clear(hex(d.accent))),css(clear(hex(d.accent2))));
  for(let i=0;i<n;i++){
   const row=i>=n-own?second:main,{list,sum}=row,stops=list.map((_,k)=>k+1).filter(k=>k===list.length||!/\s/.test(list[k-1].s)&&!/\s/.test(list[k].s));
   const em=Math.min(step*(1-.2*b)/(high*1.15),W/((sum+mark)*(1.02+.3*b)))*zoom(d),low=i%3===2||row===second,m=mark*em*(low?1.3:1);
   // It waits, then goes on by one. Each line is one sign ahead of the last.
   const song=artClock>0,at=(song?clamp(t/artClock)*(stops.length-1e-6):t/2.4)+i,k=Math.floor(at)%stops.length,part=at%1,go=clamp((part-.72)/.28),ease=go*go*(3-2*go);
   const here=new Map([[stops[k],1-ease]]),next=stops[(k+1)%stops.length];here.set(next,(here.get(next)||0)+ease);
   const extra=(W-sum*em-m)/list.length,y=pad*.8+step*i+(step+high*em)/2-(latin?0:em*.05);let x=pad;
   c.fillStyle=inks[i%inks.length];c.textAlign='left';c.textBaseline='alphabetic';c.font=d.weight+' '+em+'px '+d.font;
   list.forEach((p,j)=>{
    if(p.s.trim())c.fillText(p.s,x,y);x+=p.w*em;
    const q=here.get(j+1)||0;
    if(q>.002){
     x+=extra*q;const wd=m*q,H=high*em*(.3+.7*q),my=y-high*em/2+(latin?0:em*.05);c.globalAlpha=Math.min(1,q*1.6);
     if(low)c.fillRect(x,y+em*(latin?.02:.07),wd*.98,em*(latin?.065:.085));
     else{const s=em*.1*q,l=x+wd*.06,r=x+wd*.94;c.beginPath();c.moveTo(r-s,my-H*.56);c.lineTo(r,my-H*.56);c.lineTo(l+s,my+H*.6);c.lineTo(l,my+H*.6);c.fill()}
     c.globalAlpha=1;x+=wd;
    }
    x+=extra;
   });
  }
  if(foot)d.fit(d.sub,pad,h-pad-foot*.62,W,foot*.62,{align:'left',valign:'bottom',maxEm:.05*u,weight:'500'});
 }
 Object.assign(artCoverKit,{jp,clamp,zoom,random,css,hex,chroma,toned,apart,turned,tones,distinct,ratioOf,sheet,lay,once,heavy,face,capital,packed,write,label,upright});
 return {'riso-print':lift,woven:shingle,spine:rest,'concrete-poetry':walk};
})();
