'use strict';
// A fourth composition for nine directions: the title becomes part of one thing
// which is seen at a glance. A line to hang from, three discs, a tower, rooms, a
// swelling ball, an eye, the way through a station, a gate and a lantern.
// Each has to hold in a wide page, an upright one and a narrow field beside a jacket.
const artFigures=(()=>{
 const tau=Math.PI*2,jp=s=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(s);
 const clamp=(v,l=0,m=1)=>Math.max(l,Math.min(m,v)),zoom=d=>clamp(.7+.3*d.size,.7,1.06);
 const rect=(c,color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const shape=(c,color,points)=>{c.fillStyle=color;c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fill()};
 const line=(c,color,width,...points)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.stroke()};
 const rgb=hex=>[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16));
 const mix=(a,b,t)=>{const other=rgb(b);return '#'+rgb(a).map((v,i)=>Math.round(v+(other[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 const light=hex=>{const [r,g,b]=rgb(hex).map(v=>v<=10?v/3294.6:((v/255+.055)/1.055)**2.4);return r*.2126+g*.7152+b*.0722};
 const contrast=(a,b)=>{const p=light(a),q=light(b);return (Math.max(p,q)+.05)/(Math.min(p,q)+.05)},lit=hex=>contrast(hex,'#000000');
 const clearest=(ground,...colors)=>colors.reduce((a,b)=>contrast(b,ground)>contrast(a,ground)?b:a);
 // Move a colour towards the ink until what is written on it can be read.
 const firm=(color,paper,ink,least)=>{for(let t=0;t<1;t+=.1){const v=mix(color,ink,t);if(contrast(v,paper)>=least)return v}return ink};
 // Ink of a run at one em, independent of the field.
 const metal=(d,s,o={})=>{const m=d.fit(s,0,0,1e7,1e7,{...o,maxEm:256,measure:true});return {w:m.w/256,h:m.h/256}};
 // Fill the field, but never pull a letter out of its proportions.
 function press(d,s,x,y,w,h,o={}){
  if(!s?.trim()||w<=0||h<=0)return;
  const c=o.ctx||d.ctx,limit=o.limit||1.4,m=metal(d,s,o),most=(jp(s)?1.24:1.46)*h*(o.limit?limit:1);
  const em=Math.min(w/m.w,h/m.h,most),sx=Math.min(limit,w/(m.w*em)),sy=Math.min(limit,h/(m.h*em));
  c.save();c.translate(x+w/2,y+h/2);c.scale(sx,sy);
  d.fit(s,-m.w*em/2-1,-m.h*em/2-1,m.w*em+2,m.h*em+2,{...o,maxEm:em});c.restore();
 }
 // One sign of Japanese, one word of a phrase, one letter of a single word.
 function units(d,most){
  const words=d.title.split(/\s+/),parts=jp(d.title)||words.length===1?d.chars(d.title).filter(s=>s.trim()):words;
  return parts.length>most?d.wrap(d.title,most):parts;
 }
 // Lettering on a round body is worked out once, pixel by pixel, and kept while
 // only the light moves. map: from the field (0–1) to the sheet (0–1), or null.
 const kept=new Map();
 function wrapped(d,kind,w,h,color,draw,map,values){
  const at=d.ctx.getTransform(),ratio=Math.min(2,Math.max(1,Math.hypot(at.a,at.b))),W=Math.max(8,Math.min(1500,Math.round(w*ratio))),H=Math.max(8,Math.min(1500,Math.round(h*ratio)));
  const key=JSON.stringify([d.title,d.font,d.weight,d.size,color,W,H,values,document.fonts?.size]),last=kept.get(kind);
  if(last?.key===key)return last.sheet;
  const flat=document.createElement('canvas');flat.width=W;flat.height=H;
  const g=flat.getContext('2d',{willReadFrequently:true});draw(g,W,H);
  const from=g.getImageData(0,0,W,H).data,to=g.createImageData(W,H),out=to.data,[R,G,B]=rgb(color);
  const ink=(x,y)=>x<0||y<0||x>=W||y>=H?0:from[(y*W+x)*4+3];
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
   const p=map((x+.5)/W,(y+.5)/H);if(!p)continue;
   const X=p[0]*W-.5,Y=p[1]*H-.5,l=Math.floor(X),t=Math.floor(Y),u=X-l,v=Y-t;
   out[i]=R;out[i+1]=G;out[i+2]=B;
   out[i+3]=(ink(l,t)*(1-u)+ink(l+1,t)*u)*(1-v)+(ink(l,t+1)*(1-u)+ink(l+1,t+1)*u)*v;
  }
  g.putImageData(to,0,0);
  if(document.fonts?.status!=='loading')kept.set(kind,{key,sheet:flat});
  return flat;
 }

 // Swiss Modernism. Two sizes share nothing but the line above them.
 function hang(d){
  const {ctx:c,w,h,u,title,sub,ink,a,b}=d,z=zoom(d),upright=w<h*.82;
  const accent=d.accent||swissPalettes.find(r=>r[1]===ink&&r[2]===d.bg)?.[3]||ink;
  const pad=.055*w+.012*u,W=w-2*pad,bar=.0125*u,drop=.04*u,top=h*(.07+.24*a)*(upright?.7:1),y=top+bar+drop;
  const small=.62-.28*b,tight={tracking:-.035},n=d.chars(title).length,caption=.05*u;
  // A short title is one run. A longer one parts where the first becomes largest.
  const pairs=n<4?[[title,'']]:[2,3].map(k=>d.wrap(title,k)).map(rows=>[rows[0],title.slice(title.indexOf(rows[0])+rows[0].length).trim()]);
  rect(c,ink,pad,top,W,bar);
  if(upright){
   // In an upright page the two hang as columns, read from the right. Latin is turned.
   const room=h*.93-y-(sub?.08*h:0),turned=!jp(title);let plan=null;
   for(const pair of pairs){
    const runs=pair.filter(Boolean).map((s,i)=>({signs:turned?[s]:d.chars(s).filter(v=>v.trim()),k:i?small:1}));
    const long=Math.max(...runs.map(p=>p.k*(turned?metal(d,p.signs[0],tight).w:p.signs.length*1.02))),wide=runs.reduce((v,p)=>v+p.k*(turned?.92:1.04),0)+(runs.length-1)*.14;
    const size=Math.min(room/long,W/wide)*z;if(!plan||size>plan.size*1.12)plan={runs,size};
   }
   let right=w-pad;
   for(const {signs,k} of plan.runs){
    const em=plan.size*k;
    if(turned){
     const m=metal(d,signs[0],tight);c.save();c.translate(right,y);c.rotate(Math.PI/2);
     d.fit(signs[0],0,0,m.w*em+2,m.h*em+2,{...tight,maxEm:em,align:'left',valign:'top'});c.restore();right-=em*1.04;
    }else{
     signs.forEach((g,j)=>{const m=metal(d,g);d.fit(g,right-em*.5-m.w*em/2-1,y+em*1.02*(j+.47)-m.h*em/2-1-(j?0:em*(.47-m.h/2)),m.w*em+2,m.h*em+2,{maxEm:em})});right-=em*1.14;
    }
   }
   if(sub)d.fit(sub,pad,h*.945-caption,W,caption,{align:'left',valign:'bottom',color:accent,weight:'700'});
   return;
  }
  const room=h*(sub?.83:.94)-y;let plan=null;
  for(const [first,rest] of pairs){
   const head=metal(d,first,tight);let best={first,head,rows:[],em:Math.min(W/head.w*.92,room/head.h)};
   if(rest){
    // Divide the second run until both are as large as the line allows.
    best.em=0;
    for(let k=1;k<=4;k++){
     const lines=d.wrap(rest,k);if(lines.length<k)break;
     const wide=Math.max(...lines.map(s=>metal(d,s,tight).w)),em=Math.min(W/(head.w+.16+wide*small),room/Math.max(head.h,lines.length*small*.98));
     if(em>best.em*1.3)best={first,head,rows:lines,em};
    }
   }
   if(!plan||best.em>plan.em*1.12)plan=best;
  }
  let {first,head,rows,em}=plan;const gap=rows.length?.16*em*z:0;
  em*=z;
  const x=pad+head.w*em+gap,second=em*small;
  d.fit(first,pad,y,head.w*em+2,head.h*em+2,{...tight,maxEm:em,align:'left',valign:'top'});
  let low=y;
  for(const row of rows){const m=metal(d,row,tight);d.fit(row,x,low,m.w*second+2,m.h*second+2,{...tight,maxEm:second,align:'left',valign:'top'});low+=m.h*second+second*.16}
  if(!sub)return;
  // The caption hangs under the smaller run, or stands at the foot.
  const under=rows.length&&low+.07*u<h*.92&&w-pad-x>.3*w;
  if(under)d.fit(sub,x,low+.02*u,w-pad-x,.045*u,{align:'left',valign:'top',maxEm:.052*u,color:accent,weight:'700'});
  else d.fit(sub,pad,h*.94-.045*u,W,.045*u,{align:'left',valign:'bottom',maxEm:.052*u,color:accent,weight:'700'});
 }

 // Riso Print. Three discs of ink; the title is the paper left free in them, and
 // where a letter leaves the discs it is printed instead.
 let risoSheet;
 function discs(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b}=d,pale=lit(bg)>5,z=zoom(d),upright=w<h*.9;
  const H=h*(sub?.87:1),long=Math.max(w,H),short=Math.min(w,H);
  const r=Math.min(short*.44,long*(.235-.03*b)),step=Math.min(r*(1.72-.66*b),(long*.94-2*r)/2),sway=Math.min((short-2*r)*.46,r*.42);
  const at=[-1,0,1].map((k,i)=>{const along=long/2+k*step,across=short/2+[-.7,1,-1][i]*sway;return upright?[w/2+[-1,1,-.6][i]*sway,along]:[along,across]});
  const inks=[accent,ink,accent2].map(v=>pale?firm(v,bg,ink,2.9):v),turn=[-30,15,45];
  c.save();c.globalCompositeOperation=pale?'multiply':'screen';
  at.forEach(([x,y],i)=>{c.fillStyle=risoScreen(d,inks[i],.74+a*.25,turn[i]);c.beginPath();c.arc(x,y,r,0,tau);c.fill()});
  c.restore();
  const parts=d.chars(title).length>3?d.wrap(title,3):upright&&jp(title)?d.chars(title).filter(s=>s.trim()):[title],n=parts.length,runs=[];
  if(n===3)parts.forEach((s,i)=>runs.push([s,at[i][0],at[i][1]+(upright?0:[-.22,.34,-.22][i]*r),upright?r*1.72:Math.min(r*1.66,step*1.36),upright?Math.min(r*1.1,step*.8):r*.94]));
  else if(n===2)parts.forEach((s,i)=>runs.push([s,w/2+(upright?0:(i?1:-1)*step*.3),H/2+(i?1:-1)*(upright?step*.5:r*.42),Math.min(w*.9,upright?w:step*1.5+r),r*.74]));
  else if(d.chars(title).length<2)runs.push([title,at[1][0],at[1][1],r*1.4,r*1.36]);
  else runs.push([title,w/2,H/2,upright?w*.88:Math.min(w*.9,2*step+1.7*r),r*1.3]);
  const sheet=risoSheet??=document.createElement('canvas'),t=c.getTransform(),W=Math.ceil(w*Math.hypot(t.a,t.b)),T=Math.ceil(h*Math.hypot(t.c,t.d));
  sheet.width=W;sheet.height=T;const g=sheet.getContext('2d');
  for(const [color,rule] of [[bg,'destination-in'],[ink,'destination-out']]){
   g.setTransform(W/w,0,0,T/h,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);
   for(const [s,x,y,ww,hh] of runs){const kx=Math.min(ww,(w*.47-Math.abs(x-w/2))*2)*z;d.fit(s,x-kx/2,y-hh*z/2,kx,hh*z,{ctx:g,color,tracking:-.02})}
   g.globalCompositeOperation=rule;g.fillStyle='#000';g.beginPath();for(const [x,y] of at){g.moveTo(x+r,y);g.arc(x,y,r,0,tau)}g.fill();
   c.drawImage(sheet,0,0,w,h);
  }
  if(sub)d.fit(sub,w*.05,h*.905,w*.9,.05*u,{align:'left',maxEm:.05*u,weight:'700'});
 }

 // Art Deco. One sign to a storey, so the length of the title is the height.
 function tower(d){
  const {ctx:c,w,h,u,sub,ink,bg,accent,accent2,a,b}=d,z=zoom(d),parts=units(d,10),words=parts.some(s=>s.length>2);
  const blanks=Math.max(0,3-parts.length),n=parts.length+blanks,foot=sub?.115*h:.045*h,top=h*.06,storey=(h-foot-top)/n;
  const widest=Math.min(w*.9,(h-foot-top)*(words?1.6:1.3)),narrow=words?.62:clamp(.36-.24*a,.1,.4),broad=(.62+.38*a)*(words?1:.92);
  const wide=i=>Math.max(i<blanks?0:storey*(words?1.8:1.08),widest*(narrow+(broad-narrow)*(n>1?i/(n-1):1)**1.12));
  // Rays leave the top of the tower and reach past the page.
  c.save();c.globalAlpha=.2+.55*b;
  for(let i=-12;i<=12;i++)line(c,accent,u*.0028,[w/2,top],[w/2+Math.tan(i/12.6*Math.PI/2)*(h-top),h]);
  c.restore();
  const faces=[mix(bg,accent2,.52),mix(bg,lit(bg)>5?'#ffffff':'#000000',.34)];
  for(let i=0;i<n;i++){
   const W=Math.min(wide(i),w*.94),x=(w-W)/2,y=top+i*storey,s=parts[i-blanks],face=faces[(n-1-i)%2];
   rect(c,face,x,y,W,storey+.5);
   c.strokeStyle=accent;c.lineWidth=u*.0048;c.strokeRect(x,y,W,storey);
   let letter=0;
   if(s){
    const W2=Math.min(W-storey*.34,storey*(words?8:.96)),H2=storey*.7*z,m=metal(d,s);
    press(d,s,(w-W2)/2,y+(storey-H2)/2,W2,H2,{limit:words?1.5:1.25,color:clearest(face,ink,bg)});
    letter=Math.min(W2,Math.max(m.w*H2/m.h,H2*.8));
   }
   // Flutes fill what the letter leaves, closer towards the edge.
   const free=(W-letter)/2-storey*.1;
   for(let j=1,p=storey*.085;p<free-storey*.04&&j<40;j++,p+=storey*(.07+.006*j))for(const k of [-1,1]){const X=w/2+k*(W/2-p);line(c,accent,u*.0022,[X,y+storey*.1],[X,y+storey*.9])}
  }
  if(sub)d.fit(sub,w*.06,h-foot*.68,w*.88,.05*u,{color:clearest(bg,accent,ink),tracking:.16,maxEm:.042*u,weight:'700'});
 }

 // De Stijl. The page is divided until each sign has a room of its own size. The
 // rows run across it, for a title which turns corners is no longer read.
 function rooms(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b}=d,parts=units(d,12),n=parts.length,z=zoom(d);
  const bar=u*(.012+.022*b),spread=.3+.9*a,words=!jp(title)&&parts.some(s=>s.length>2),kana=/^[\p{Script=Hiragana}\p{Script=Katakana}ー]$/u;
  const list=parts.map((s,i)=>({s,weight:Math.max(.34,(words?.45+s.length*.16:/^[ilIjtf.,'!]$/.test(s)?.55:1)+spread*((kana.test(s)?-.34:.12)+[.3,-.22,.1,.34,-.26][i%5]))}));
  const total=list.reduce((v,p)=>v+p.weight,0),caption={sub:true,weight:Math.max(sub?.8:.45,total*.17)};
  // Two rooms stay empty but for their colour, and the last one holds the caption.
  if(n>2||w>h*1.2)list.splice(n>2?Math.ceil(n*.55):1,0,{fill:accent,weight:Math.max(.42,total*.11)});else caption.fill=accent;
  list.push(caption);
  const all=list.reduce((v,p)=>v+p.weight,0),count=Math.max(1,Math.min(n>1?n:2,Math.round(Math.sqrt(all*h*(words?1.7:1.08)/w)))),rows=Array.from({length:count},()=>[]);
  let run=0;for(const p of list){rows[Math.min(count-1,Math.floor((run+p.weight/2)/all*count))].push(p);run+=p.weight}
  const used=rows.filter(r=>r.length),tall=used.map((r,i)=>1+spread*[.24,-.2,.16,-.12,.2][i%5]),sum=tall.reduce((v,p)=>v+p,0);
  const filled=Math.floor((n-1)/2),dark=clearest(accent2,bg,ink);let count2=0,y=0;
  const room=(face,x,y,W,H)=>{const l=x>1?bar/2:0,t=y>1?bar/2:0;const box=[x+l,y+t,W-l-(x+W<w-1?bar/2:0),H-t-(y+H<h-1?bar/2:0)];rect(c,face,...box);return box};
  rect(c,clearest(bg,ink,'#111111'),0,0,w,h);
  used.forEach((row,j)=>{
   const H=h*tall[j]/sum,all=row.reduce((v,p)=>v+p.weight,0);let x=0;
   for(const p of row){
    const W=w*p.weight/all;
    if(p.s){
     const face=count2++===filled?accent2:bg,[X,Y,RW,RH]=room(face,x,y,W,H),m=Math.min(RW,RH)*(.1+.36*(1-z));
     press(d,p.s,X+m,Y+m,RW-2*m,RH-2*m,{limit:1.42,color:face===accent2?dark:ink});
    }else if(p.sub){
     const over=p.fill?H*.5:W>H*.5?H*.3:0;if(over)room(p.fill||bg,x,y,W,over);
     const [X,Y,RW,RH]=room(bg,x,y+over,W,H-over),m=Math.min(.03*u,RW*.1);
     if(!sub)continue;
     if(RW<RH*.5&&!jp(sub)){c.save();c.translate(X+RW-m,Y+m);c.rotate(Math.PI/2);d.fit(sub,0,0,RH-2*m,.055*u,{maxEm:.052*u,align:'left',valign:'top',weight:'700'});c.restore()}
     else d.fit(sub,X+m,Y+RH-m-.055*u,RW-2*m,.055*u,{maxEm:.052*u,align:'left',valign:'bottom',weight:'700'});
    }else{const part=.56+.3*a;room(p.fill,x,y,W,H*part);room(bg,x,y+H*part,W,H*(1-part))}
    x+=W;
   }
   y+=H;
  });
 }

 // Psychedelic. The title swells to the rim of a ball and its rings go on waving.
 function swell(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b,t}=d,z=zoom(d);
  const R=Math.min(w*.43,h*(sub?.385:.42))*z,cx=w/2,cy=h*(sub?.465:.5),n=d.chars(title).length,far=Math.hypot(w,h)/2;
  const step=u*.036,ring=Math.ceil((far-R)/step);
  for(let i=ring;i>=1;i--){
   const r=R+step*(i-.25),wave=step*(.25+1.5*b)*Math.min(1,i/6);
   c.beginPath();for(let k=0;k<=240;k++){const q=k/240*tau,p=r+wave*Math.sin(q*8+i*.42-t*.55)*Math.min(3.2,i*.5);c.lineTo(cx+p*Math.cos(q),cy+p*Math.sin(q))}
   c.closePath();c.fillStyle=[accent,bg,accent2,bg][i%4];c.fill();
  }
  c.fillStyle=ink;c.beginPath();c.arc(cx,cy,R,0,tau);c.fill();
  const rows=d.wrap(title,n<2?1:n>18?4:n>8?3:2),power=.12+.36*a;
  const face=wrapped(d,'ball',2*R,2*R,bg,(g,W,H)=>{
   const gap=H*.035,top=H*(rows.length===1?.2:.07),tall=(H-2*top-gap*(rows.length-1))/rows.length;
   rows.forEach((s,i)=>press(d,s,W*.06,top+i*(tall+gap),W*.88,tall,{ctx:g,limit:1.7,color:'#000'}));
  },(x,y)=>{
   const X=2*x-1,Y=2*y-1,r=Math.hypot(X,Y);if(r>.985)return null;
   // Rows keep to the chord of the ball; the middle comes nearer than the rim.
   const k=1-power+power*r*r,half=Math.sqrt(1-Y*Y*.93);return [(X/half*k/(1-power*.12)+1)/2,(Y*k/(1-power*.06)+1)/2];
  },[a,rows.length]);
  c.drawImage(face,cx-R,cy-R,2*R,2*R);
  if(!sub)return;
  const m=d.fit(sub,w*.1,h*.905,w*.8,.05*u,{maxEm:.046*u,weight:'700',measure:true}),pad=.026*u;
  c.fillStyle=ink;c.beginPath();c.roundRect(m.x-pad*1.5,h*.905+.025*u-.036*u,m.w+pad*3,.072*u,.036*u);c.fill();
  d.fit(sub,w*.1,h*.905,w*.8,.05*u,{maxEm:.046*u,weight:'700',color:bg});
 }

 // Polish Poster. An eye cut from three papers; the title looks back out of it.
 function eye(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,a,b}=d,z=zoom(d),H=h*(sub?.88:1),n=d.chars(title).length;
  const wide=Math.min(w*.47,H*.86),open=Math.min(H*.4,wide*(w<h?.8:.72))*(.7+.34*a),cx=w/2,cy=H*.53,hash=i=>opticalArt.random(d.seed%7+1,i);
  // Scissors leave straight cuts, never a curve.
  const lid=(k,rx,ry,turn)=>Array.from({length:k},(_,i)=>{const q=i/k*tau+turn,s=Math.sin(q);return [cx+rx*Math.sign(Math.cos(q))*Math.abs(Math.cos(q))**.86,cy+ry*Math.sign(s)*Math.abs(s)**1.22*(1+.05*(hash(i)-.5))]});
  for(let i=0;i<9;i++){
   const q=-Math.PI*(.13+.74*i/8)+(hash(i+30)-.5)*.05,rx=wide*.97,ry=open*1.03,l=1.17+.13*Math.sin(Math.PI*i/8)+.05*hash(i+40);
   shape(c,ink,[[cx+Math.cos(q-.035)*rx*.9,cy+Math.sin(q-.035)*ry*.9],[cx+Math.cos(q+.035)*rx*.9,cy+Math.sin(q+.035)*ry*.9],[cx+Math.cos(q+.01)*rx*l,cy+Math.sin(q+.01)*ry*(l+.1)]]);
  }
  shape(c,ink,lid(14,wide,open*1.06,.03));
  // On a dark page the eye is open to the night, so that the iris still stands out.
  const white=mix(bg,lit(bg)>5?'#ffffff':'#000000',lit(bg)>5?.45:.3);
  shape(c,white,lid(14,wide*.86,open*.84,.05));
  const r=Math.min(open*.83,wide*.62),ix=cx+(b-.5)*(wide-r)*.5,iris=firm(accent,white,ink,2.8);
  shape(c,iris,Array.from({length:15},(_,i)=>{const q=i/15*tau+.1,p=r*(1+.07*(hash(i+60)-.5));return [ix+p*Math.cos(q),cy+p*Math.sin(q)]}));
  const rows=d.wrap(title,n<2?1:n>14?4:n>8?3:2),k=rows.length,tall=r*(k===1?.95:1.5)*z,row=tall/k;
  c.save();c.translate(ix,cy);c.rotate(-.06);
  rows.forEach((s,i)=>{const y=-tall/2+row*(i+.5),edge=Math.abs(y)+row*.36,W=2*Math.sqrt(Math.max(.1*r*r,(.95*r)**2-edge*edge));press(d,s,-W/2,y-row*.45,W,row*.9,{limit:1.3,color:clearest(iris,white,ink,bg)})});
  c.restore();
  if(sub)d.fit(sub,w*.07,h*.9,w*.86,.056*u,{maxEm:.056*u,tracking:.1});
 }

 // Wayfinding. The title travels on the line which shows the way. Where there is no
 // room to go on to the right, the line winds back and the arrow may stand before the text.
 function route(d){
  const {ctx:c,w,h,u,sub,ink,bg,accent,accent2,a,b}=d,z=zoom(d);
  const arrow=d.title.match(/\s*[→←↑↓↗↘↖↙➡⬅⬆⬇]\s*$/u),title=arrow?d.title.slice(0,arrow.index)||d.title:d.title;
  const back=/[←↖↙⬅]/u.test(arrow?.[0]||''),up=/[↑↗↖⬆]/u.test(arrow?.[0]||''),short=d.chars(title).length<4;
  const body=1.22+.36*(1-a),pad=.06*w,H=h*(sub?.85:1),bend=.35+.5*b,on=clearest(accent,accent2,bg,ink);
  const pair=short?[title]:d.wrap(title,2),m=pair.map(s=>metal(d,s)),second=m[1]?.w||.2;
  const step=Math.min((w-pad)/(m[0].w+second+.5+body*(1.15+bend+1.1)),H*.94/(body*(2.95+bend)));
  // A winding line: each fall is a half circle, its radius r in units of its width.
  const r=.58+.22*b,side=r*.78+.5;let wind=null;
  for(let k=2;k<=4;k++){
   if(back&&k%2)continue;
   const rows=short?[title]:d.wrap(title,k);if(!short&&(rows.length<k||k>2&&!wordsWhole(title,rows)))break;if(short&&k>2)break;
   const size=rows.map(s=>metal(d,s)),right=k%2===1,left=k>2?side*body:0,wide=Math.max(...Array.from({length:k},(_,i)=>(size[i]?.w||.3)+(i<k-1?0:right?body*.9:body*.85)));
   const em=Math.min((w-pad)/(left+wide+.3+(side*body)),H*.86/(body*(1.72+(k-1)*2*r)),h*.34);
   if(!wind||em>wind.em*1.12)wind={k,rows,size,right,left,wide,em};
  }
  c.strokeStyle=c.fillStyle=accent;c.lineCap='butt';c.lineJoin='round';
  if(wind&&(back||wind.em>step*(w>h?1.55:1.25))){
   const {k,rows,size,right,left,wide}=wind,em=wind.em*z,T=em*body,fall=2*r*T,y=i=>(H-(k-1)*fall)/2+i*fall;
   const x0=pad*.7+left*em,x1=x0+(wide+.3)*em,start=i=>x0+(i===k-1&&!right?T*.85:0);
   c.lineWidth=T;c.beginPath();c.moveTo(-T,y(0));
   for(let i=0;i<k-1;i++){const e=i%2?x0:x1,q=i%2?-1:1;c.lineTo(e,y(i));c.bezierCurveTo(e+q*r*T*1.04,y(i),e+q*r*T*1.04,y(i+1),e,y(i+1))}
   const tip=right?x1+T*.3:x0-T*.1,q=right?-1:1;c.lineTo(tip+q*T*.74,y(k-1));c.stroke();
   shape(c,accent,[[tip+q*T*.78,y(k-1)-T*.86],[tip,y(k-1)],[tip+q*T*.78,y(k-1)+T*.86]]);
   rows.forEach((s,i)=>d.fit(s,start(i),y(i)-T/2,size[i].w*em+2,T,{maxEm:em,color:on}));
  }else{
   const em=Math.min(step,h*.34)*z,T=em*body,fall=T*(1.15+bend),top=(H-fall)/2+(sub?h*.02:0),y1=up?H-top:top,y2=up?H-top-fall:top+fall;
   const dir=Math.sign(y2-y1),q=Math.min(T*(.6+bend*.35),fall/2),x=pad+m[0].w*em+.2*em+T*.5+q*.35,end=w-pad*.35-T*.95,from=x+T*.5+.1*em;
   c.lineWidth=T;c.beginPath();c.moveTo(-T,y1);c.lineTo(x-q,y1);c.quadraticCurveTo(x,y1,x,y1+dir*q);c.lineTo(x,y2-dir*q);c.quadraticCurveTo(x,y2,x+q,y2);c.lineTo(end+1,y2);c.stroke();
   shape(c,accent,[[end,y2-T*.9],[end+T*.95,y2],[end,y2+T*.9]]);
   d.fit(pair[0],pad,y1-T/2,m[0].w*em+2,T,{maxEm:em,color:on});
   if(pair[1])d.fit(pair[1],from+Math.max(0,(end+T*.1-from-second*em)/2),y2-T/2,second*em+2,T,{maxEm:em,color:on});
  }
  if(sub)d.fit(sub,pad,h*.89,w-2*pad,.062*u,{align:'left',maxEm:.06*u,weight:'700'});
 }

 // Vienna Secession. A gate of small squares; inside, every line has one width.
 function gate(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,a,b}=d,z=zoom(d),n=d.chars(title).length;
  const H0=h*.89,W0=Math.min(w*.9,H0*(.8+.62*a)),s=Math.min(W0,H0)/Math.round(44-16*b),cols=Math.round(W0/s/2)*2+1,lines=Math.round(H0/s/2)*2+1;
  const W=cols*s,H=lines*s,x=(w-W)/2,y=(h-H)/2;
  c.fillStyle=ink;
  for(let j=0;j<lines;j++)for(let i=0;i<cols;i++)if((i+j)%2===0&&(i<2||j<2||i>cols-3||j>lines-3))c.fillRect(x+i*s,y+j*s,s,s);
  const l=x+4*s,W1=W-8*s,top=y+4*s,low=y+H-4*s,stone=Math.min(W1*.13,H*.1);
  // Two stones and a row of gold between them carry the lintel.
  for(const X of [l,l+W1-stone]){rect(c,accent,X,top,stone,stone);rect(c,bg,X+stone*.2,top+stone*.2,stone*.6,stone*.6);rect(c,accent,X+stone*.38,top+stone*.38,stone*.24,stone*.24)}
  const pearl=stone*.24,span=W1-2*stone-pearl*3,k=Math.max(3,Math.floor(span/(pearl*2.6)));
  for(let i=0;i<k;i++)rect(c,accent,l+stone+pearl*1.5+(span-pearl)*i/(k-1),top+stone*.38,pearl,pearl);
  const cap=sub?.05*u:0,from=top+stone+2.2*s,room=low-from-(sub?cap+1.8*s:0);
  const rows=d.wrap(title,n<2||n<4&&W1>room*.9?1:n>18?4:n>9?3:2),gap=room*.055,most=(room-gap*(rows.length-1))/rows.length*(.9+.1*z);
  // Rows which cannot be drawn out so far stay together in the middle.
  const tall=rows.map(v=>{const m=metal(d,v);return Math.min(most,m.h*W1/m.w*1.9)}),used=tall.reduce((v,p)=>v+p,0)+gap*(rows.length-1);let at=from+(room-used)/2;
  rows.forEach((v,i)=>{press(d,v,l+W1*(1-Math.min(1,z))*.5,at,W1*Math.min(1,z),tall[i],{limit:1.9});at+=tall[i]+gap});
  if(sub)d.fit(sub,l,low-cap,W1,cap,{tracking:.22,maxEm:.044*u,weight:'700'});
 }

 // Edo Lettering. A paper lantern at night: the name bends with the body.
 function lantern(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b,t}=d,z=zoom(d),night=lit(bg)<lit(ink);
  const [dark,paper]=night?[bg,ink]:[ink,bg];
  if(!night)rect(c,dark,0,0,w,h);
  const words=title.split(/\s+/),turned=!jp(title)&&(words.length===1||words.some(s=>s.length>9)),all=turned?[title]:units(d,16);
  const two=!turned&&jp(title)&&all.length>6,half=Math.ceil(all.length/2),cols=two?[all.slice(0,half),all.slice(half)]:[all];
  const beside=sub&&w>h*.95,Hh=h*(sub&&!beside?.375:.4),R=Math.min(w*.42,Hh*(two?.9:!jp(title)&&!turned?.94:.58+.3*a)),cx=w/2,cy=h*(sub&&!beside?.475:.515);
  const bulge=v=>.16+.84*(1-Math.abs(v)**2.9)**.5,breath=.9+.1*Math.sin(t*1.1)*Math.sin(t*.43+1);
  const warm=mix(paper,accent2,.16);
  // Beside a jacket the light is gone before the field ends.
  const glow=c.createRadialGradient(cx,cy,R*.5,cx,cy,wholeWords?Math.min(w/2,h-cy):Hh*2.1);glow.addColorStop(0,mix(accent2,'#ffb04a',.5));glow.addColorStop(1,'transparent');
  c.save();c.globalAlpha=(.2+.42*b)*breath;c.fillStyle=glow;c.fillRect(0,0,w,h);c.restore();
  // Body, light from within, then the ribs under the name.
  const body=new Path2D(),edge=k=>v=>body.lineTo(cx+k*R*bulge(v),cy+v*Hh);
  for(let i=0;i<=80;i++)edge(1)(i/40-1);for(let i=80;i>=0;i--)edge(-1)(i/40-1);body.closePath();
  c.fillStyle=warm;c.fill(body);
  const ribs=Math.round(15+5*Hh/R);c.save();c.clip(body);
  for(let i=1;i<ribs*2;i++){const v=i/ribs-1,y=cy+v*Hh;c.strokeStyle=mix(warm,dark,.2);c.lineWidth=u*.0028;c.beginPath();c.ellipse(cx,y,R*bulge(v),Math.abs(v)*Hh*.05+.01,0,v<0?Math.PI:0,v<0?tau:Math.PI);c.stroke()}
  const name=wrapped(d,'lantern',2*R,2*Hh,mix(dark,'#000000',.35),(g,W,H)=>{
   const x0=W*.17,X=W*.66/cols.length;
   cols.forEach((col,i)=>{
    const x=x0+(cols.length-1-i)*X,top=H*.055,step=H*.89/Math.max(...cols.map(v=>v.length));
    if(turned){g.save();g.translate(x+X,top);g.rotate(Math.PI/2);press(d,title,0,0,H*.89,X,{ctx:g,limit:1.9,color:'#000'});g.restore();return}
    col.forEach((s,j)=>{const wide=X*Math.min(1,z)*(two?.94:1);press(d,s,x+(X-wide)/2,top+step*(j+.5-.465*Math.min(1,z)),wide,step*.93*Math.min(1,z),{ctx:g,limit:1.3,color:'#000'})});
   });
  },(x,y)=>{
   const v=2*y-1,X=(2*x-1)/bulge(v);if(Math.abs(X)>=1)return null;
   return [(Math.asin(X)/(Math.PI/2)*(1.06+.18*(1-a))+1)/2,y];
  },[a,cols.length,turned]);
  c.drawImage(name,cx-R,cy-Hh,2*R,2*Hh);
  const shade=c.createLinearGradient(cx-R,0,cx+R,0),deep=mix(dark,'#000000',.3);
  for(const [p,v] of [[0,.62],[.16,.24],[.38,0],[.62,0],[.84,.24],[1,.62]])shade.addColorStop(p,deep+Math.round(v*255).toString(16).padStart(2,'0'));
  c.fillStyle=shade;c.fillRect(cx-R,cy-Hh,2*R,2*Hh);c.restore();
  // Rims of lacquer keep to the mouth of the body; the cord leaves the page.
  const mouth=R*.58,rim=Hh*.085,lacquer=mix(dark,night?paper:'#000000',night?.3:.45);
  rect(c,lacquer,cx-u*.004,0,u*.008,cy-Hh);
  for(const y of [cy-Hh-rim*.55,cy+Hh-rim*.45]){rect(c,lacquer,cx-mouth,y,2*mouth,rim);rect(c,accent,cx-mouth,y+rim*.36,2*mouth,rim*.2)}
  if(!sub)return;
  if(!beside){d.fit(sub,w*.07,h*.915,w*.86,.056*u,{color:paper,maxEm:.056*u});return}
  const room=w*.94-cx-R,x=w*.94-.055*u,signs=d.chars(sub).filter(s=>s.trim());
  if(jp(sub)){const step=Math.min(.064*u,h*.8/signs.length);signs.forEach((s,i)=>d.fit(s,x-step*.43,h*.1+i*step,step*.86,step*.86,{color:paper,maxEm:step*.9}))}
  else{c.save();c.translate(Math.min(x+.025*u,cx+R+room),h*.1);c.rotate(Math.PI/2);d.fit(sub,0,0,h*.8,.05*u,{align:'left',color:paper,maxEm:.05*u,tracking:.06});c.restore()}
 }
 return {swiss:hang,'riso-print':discs,'art-deco':tower,'de-stijl':rooms,psychedelic:swell,polish:eye,wayfinding:route,secession:gate,'edo-lettering':lantern};
})();
