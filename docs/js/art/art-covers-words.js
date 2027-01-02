'use strict';
// Four more covers, see art-covers.js. Words as the houses of a town, a title among
// rooms full of its own pieces, letters which rise from lines, and three rows of one
// width over a picture which comes out of the dark. No word is added to what was given.
Object.assign(artCovers,(()=>{
 const {jp,clamp,zoom,random,css,hex,chroma,toned,tones,distinct,ratioOf,sheet,lay,once,heavy,face,capital,packed,write,label,upright}=artCoverKit;
 const mixed=(p,q,k)=>p.map((v,i)=>v+(q[i]-v)*k),signsOf=s=>Array.from(s).filter(v=>v.trim());
 // Broken between words only, as beside a jacket.
 function whole(d,s,n){const was=wholeWords;wholeWords=true;try{return d.wrap(s,n).filter(Boolean)}finally{wholeWords=was}}
 // A word drawn from edge to edge of its plot.
 function filled(g,s,x,y,w,h,font){
  g.save();g.font='900 200px '+font;g.textAlign='left';g.textBaseline='alphabetic';const m=g.measureText(s),l=-m.actualBoundingBoxLeft,a=m.actualBoundingBoxAscent;
  g.translate(x,y);g.scale(w/Math.max(1,m.actualBoundingBoxRight-l),h/Math.max(1,a+m.actualBoundingBoxDescent));g.fillText(s,-l,a);g.restore();
 }

 // Typographic Maps. Every word fills its plot, black streets lean between the columns,
 // and an empty sky holds the crowd. The broad street over the top of the hill reads the
 // title and the name from above; the others repeat their words, and those of the song.
 function town(d){
  const {ctx:c,w,h,u,a,b,t,seed}=d,ratio=ratioOf(d),all=tones(d),font=face(d,d.title),title=capital(d.title.trim()),sub=capital(d.sub.trim()),up=hex(d.bg)[0]<.55;
  const parts=(s,n)=>jp(s)?whole(d,s,n):s.split(/\s+/);
  const hues=distinct(all,.13,6).map(e=>e.v),main=hues[0];while(hues.length<4)hues.push(toned(main,[.5,.34,.72,.56][hues.length],.5));
  const paper=toned(main,.95,.15,.018),soot=toned(main,.15,.3,.02),paint=hues.map(v=>toned(v,clamp(v[0],.38,.84),1.25,.19));
  const coats=paint.map(v=>[v,v[0]>.63?soot:paper]);for(const v of paint.slice(0,3))coats.push(v[0]<.62?[paper,v]:[soot,v]);coats.push([soot,paper]);
  const step=Math.floor(t/1.5),sung=artLyrics.map(capital),key=[seed,a,b,title,sub,font,sung,d.size,all.map(e=>e.v),up,document.fonts?.size];
  const says=s=>!jp(s)||signsOf(s).length>1||/\p{Script=Han}/u.test(s);
  const plots=(()=>{
   const q=random(seed),n=clamp(Math.round((2.6+2.2*w/u)*(.72+.62*a)),3,12),peak=w*(.38+.24*q()),hill=x=>h*(.38-.2*b+(.22+.14*b)*Math.pow(Math.abs(x-peak)/w*(w>h?1:.8),1.4)),foot=w*(.35+.3*q());
   // The street of the title is the broad one.
   const at=clamp(Math.floor((peak/w)*n),0,n-1),sizes=Array.from({length:n},(_,i)=>i===at?1.9*zoom(d):.82+.36*q()),sum=sizes.reduce((p,v)=>p+v,0)*.88;let x=-.06*w;
   const edges=[x];for(const v of sizes)edges.push(x+=v/sum*w);
   const bag=[];for(const s of [title,sub].filter(Boolean)){const long=signsOf(s).length,whole=parts(s,1),two=parts(s,2);if(!jp(s)||long<7)bag.push(s);bag.push(...two,...whole.length>1?whole:[]);if(jp(s))bag.push(...signsOf(s).filter(v=>/\p{Script=Han}/u.test(v)))}
   bag.push(...sung);const words=[...new Set(bag)].filter(s=>says(s)&&signsOf(s).length<=(jp(s)?8:14));if(!words.length)words.push(...signsOf(title));
   // The title in as many parts as make its signs neither flat nor tall, none a lone kana.
   const street=edges[at+1]-edges[at]-u*.014,room=h*.985-hill((edges[at]+edges[at+1])/2),tail=!sub?[]:jp(sub)?parts(sub,signsOf(sub).length>6?2:1):[sub],full=(s,cw)=>cw/signsOf(s).length*(jp(s)?1.02:1.68);let best=null;
   for(let m=1;m<=5;m++)for(const list of /^\p{Script=Han}{2,3}$/u.test(title)&&m===signsOf(title).length?[signsOf(title)]:[parts(title,m)]){
    if(!list.every(says))continue;const high=list.map(s=>full(s,street)),low=Math.min(...high);high.push(...tail.map(s=>Math.min(full(s,street),Math.max(low*.7,u*.07))));
    const k=room/high.reduce((p,v)=>p+v+u*.009,0),off=Math.abs(Math.log(k));if(!best||off<best.off-.02)best={all:[...list,...tail],high,k,off,n:list.length};
   }
   best??={all:[title],high:[full(title,street)],k:1,n:1};const f=clamp(best.k,.5,1.5);best.high=best.high.map(v=>v*f);const cap=Math.min(...best.high.slice(0,best.n))*1.45;
   const out=[];let last=-1,k=0,no=0,turn=Math.floor(q()*words.length);
   for(let i=0;i<n;i++){
    const l=edges[i]+u*.007,r=edges[i+1]-u*(i%3===1?.02:.007),cw=r-l,mid=(l+r)/2,lean=clamp((hill(r)-hill(l))/cw,-.32,.32),top=hill(mid);let y=top;
    const plot=(s,high,own)=>{do k=Math.floor(q()*coats.length);while(k===last);last=k;out.push({s,l,r,y,h:high,lean,k,own,no:no++});y+=high+u*.009};
    const want=(s,f)=>cw/signsOf(s).length*(jp(s)?f:f*1.65);
    if(i===at)best.all.forEach((s,i)=>plot(s,best.high[i],true));
    turn+=3;
    while(y<h*1.06){const s=words[turn++%words.length];plot(s,clamp(want(s,.9+.5*q()),u*.05,Math.max(u*.05,Math.min(cw*1.05,u*.27,cap))),false)}
   }
   return {out,hill,foot};
  })();
  // A house changes its paint now and then; the title keeps its own.
  const g=once('town',d,ratio,[key,step],g=>{
   const q=random(seed+7),{out,hill,foot}=plots,big=currentBackground.tone?all.reduce((p,e)=>e.weight>p.weight?e:p).v:hex(d.accent2),sky=toned(chroma(big)>.03?big:main,up?.36:.84,1,.085);
   g.fillStyle=css(sky);g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.globalAlpha=.16;g.fillStyle=css([sky[0]+(q()-.5)*.16,sky[1]*1.2,sky[2]*1.2]);g.fillRect(q()*w,(q()*1.1-.1)*h*.75,u*(.002+.004*q()),u*(.02+.09*q()))}g.globalAlpha=1;
   const bend=(x,y)=>{const k=(y-h*.3)/(h*.7);return x+(foot-x)*.15*k*Math.abs(k)+Math.sin(x/w*5+k*1.6)*u*.024*k};
   g.fillStyle=css(soot);g.beginPath();g.moveTo(-5,h+5);for(let i=0;i<=60;i++){const x=w*(i/30-.5);g.lineTo(x,hill(x)-u*(.018+.006*Math.sin(i*1.3)))}g.lineTo(w*1.5,h+5);g.fill();
   const house=sheets.house;
   for(const p of out){
    const cw=p.r-p.l,[ground,ink]=coats[p.own?p.k:(p.k+Math.floor((step+p.no*5)/23))%coats.length];
    house.canvas.width=Math.max(1,Math.ceil(cw*ratio));house.canvas.height=Math.max(1,Math.ceil(p.h*ratio));house.setTransform(ratio,0,0,ratio,0,0);house.fillStyle=css(ground);house.fillRect(0,0,cw+1,p.h+1);house.fillStyle=css(ink);filled(house,p.s,cw*.055,p.h*.11,cw*.89,p.h*.78,font);
    // The brush.
    const r=random(p.no+seed);for(let i=0;i<cw*p.h/u/u*900;i++){g.globalAlpha=1;house.globalAlpha=.09;house.fillStyle=r()<.5?'#000':'#fff';house.fillRect(r()*cw,r()*p.h,u*(.004+.018*r()),u*.0018)}house.globalAlpha=1;
    const N=Math.max(2,Math.ceil(p.h/(u*.006))),W=house.canvas.width,H=house.canvas.height,mid=(bend(p.l,p.y)+bend(p.r,p.y))/2;g.save();g.transform(1,p.lean,0,1,0,-p.lean*mid);
    for(let j=0;j<N;j++){const y=p.y+p.h*j/N,l=bend(p.l,y),r=bend(p.r,y);g.drawImage(house.canvas,0,j*H/N,W,H/N,l,y,r-l,p.h/N+.5)}g.restore();
   }
  });
  lay(c,g,d);
 }
 const sheets={house:document.createElement('canvas').getContext('2d')};

 // New Wave. The title whole and upright in the middle; about it rooms without walls, in
 // each a piece of the same signs, turned, cut off by the room, shaded from ink to paper.
 function rooms(d){
  const {ctx:c,w,h,u,a,b,t,seed}=d,q=random(seed),paper=hex(d.bg),ink=hex(d.ink),title=d.title.trim(),signs=d.chars(title).filter(s=>s.trim()),down=jp(title),font=d.font,tone=k=>css(mixed(ink,paper,k));
  c.fillStyle=css(paper);c.fillRect(0,0,w,h);
  // The title, and the place it needs.
  let box,put;
  if(down){
   const cols=signs.length>7?signs.length>14?3:2:1,rows=whole(d,title,cols).map(s=>d.chars(s).filter(v=>v.trim())),per=Math.max(...rows.map(r=>r.length)),E=Math.min(h*.86/per,w*.5/(rows.length*1.14),u*.36)*zoom(d);
   box={w:E*rows.length*1.14,h:E*per};box.x=(w-box.w)/2;box.y=(h-box.h)/2;
   put=()=>{c.font='900 '+E*.95+'px '+font;rows.forEach((r,i)=>r.forEach((s,k)=>upright(c,s,box.x+box.w-E*1.14*(i+.5),box.y+E*(k+.5),E)))};
  }else{
   const room={x:w*(w>h?.16:.08),y:h*.3,w:w*(w>h?.68:.84),h:h*.4},set=packed(d,[title],room,font);c.font='900 '+set.em+'px '+font;
   const wide=Math.max(...set.rows.map(r=>r.at(-1).x+c.measureText(r.at(-1).s).width-room.x)),off=(room.w-wide)/2,tops=set.rows[0][0].y-set.em*.78,foot=set.rows.at(-1)[0].y+set.em*.24;
   box={x:room.x+off,y:tops,w:wide,h:foot-tops};put=()=>{for(const r of set.rows)for(const p of r)p.x+=off;write(c,set,font,undefined,css(ink))};
  }
  // Cut the page again and again, never through the title.
  const list=[],pad=u*.022,edge=u*.034,least=u*(.36-.2*a),cut=(x,y,W,H,n)=>{
   if(W<u*.03||H<u*.03)return;if(n<=0||Math.max(W,H)<least){list.push([x,y,W,H]);return}
   if(W>H*(.75+.5*q())){const k=W*(.3+.4*q());cut(x,y,k,H,n-1);cut(x+k,y,W-k,H,n-1)}else{const k=H*(.3+.4*q());cut(x,y,W,k,n-1);cut(x,y+k,W,H-k,n-1)}
  };
  if(down){cut(edge,0,box.x-pad-edge,h,6);cut(box.x+box.w+pad,0,w-edge-box.x-box.w-pad,h,6)}
  else{cut(edge,0,w-edge*2,box.y-pad,6);cut(edge,box.y+box.h+pad,w-edge*2,h-box.y-box.h-pad,6)}
  list.forEach(([x,y,W,H],k)=>{
   const roll=q(),s=signs[(k+seed)%signs.length],own=q()<.5?font:heavy,size=Math.max(W,H)*(.9+.5*q()+.55*b),turn=q()>.25+.45*b?0:q()<.5?Math.PI/2:-Math.PI/2,dx=(q()-.5)*.34,dy=(q()-.5)*.34,way=q()<.5,dark=q()<.5,pace=.16+.2*q(),from=q()*6;
   // Some rooms stay empty, or the page has no air.
   if(roll<.15)return;
   c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.translate(x+W*(.5+dx+.05*Math.sin(t*pace+from)),y+H*(.5+dy+.05*Math.cos(t*pace+from)));c.rotate(turn);c.font='900 '+size+'px '+own;c.textAlign='center';c.textBaseline='middle';
   if(roll<.34){c.fillStyle=tone(.84);c.fillText(s,0,0)}
   else{const g=way?c.createLinearGradient(-size*.45,0,size*.45,0):c.createLinearGradient(0,-size*.45,0,size*.45);g.addColorStop(0,tone(dark?.04:.62));g.addColorStop(1,tone(dark?.62:.04));c.fillStyle=tone(.82);c.fillText(s,size*.055,size*.042);c.fillStyle=g;c.fillText(s,0,0)}
   c.restore();
  });
  c.fillStyle=css(ink);put();
  // The scale from ink to paper, by which the pieces are shaded.
  for(let i=0;i<20;i++){c.fillStyle=tone(i/19);c.fillRect(u*.01,i*h/20,u*.013,h/20+.6);c.fillRect(w-u*.023,h-(i+1)*h/20,u*.013,h/20+.6)}
  if(d.sub){const v=hex(d.accent);label(d,d.sub,w-u*.05,h-u*.05,u*.034,css(v),css(toned(v,v[0]>.62?.16:.97,.3,.03)),jp(d.sub)?heavy:font,'right')}
 }

 // 音や脈を、固有の字形にする. Level lines, one before the other; where the title lies they
 // rise and hide what is behind them. Each line is a moment of the song: those to come lie
 // low, those which have been stand up.
 function ridges(d){
  const {ctx:c,w,h,u,a,b,t,seed}=d,title=capital(d.title.trim()),font=face(d,title),wide=w>h*1.1,box={w:w*(wide?.74:.84),h:h*(wide?.7:.6)};box.x=(w-box.w)/2;box.y=(h-box.h)/2+h*.01;
  const n=Math.round(44+34*a),step=box.h/n,cols=Math.min(520,Math.round(box.w/u*330)),ja=jp(title),room={w:box.w*.92,h:box.h*.9};
  // Tall letters have more lines to rise from: as many rows as leave them so.
  c.font='900 100px '+font;let best=null;for(let m=1;m<=(ja?3:4);m++){const rows=ja?whole(d,title,m):d.wrap(title,m),each=room.h/rows.length,long=Math.max(...rows.map(s=>c.measureText(s).width))/100,wide=Math.min(room.w,each*.86*long*(ja?1.08:1.35)),high=Math.min(each*.84,wide/long*(ja?1.15:1.9));if(!best||wide*high*rows.length>best.size*1.12)best={rows,each,long,wide:wide*zoom(d),high:high*zoom(d),size:wide*high*rows.length}}
  // How much of a letter lies at each place of each line.
  const key=JSON.stringify([w,h,title,font,best.wide,best.high,n,document.fonts?.size]);
  if(ridges.key!==key){
   const k=700/Math.max(w,h),g=sheet('ridge',d,k),{rows,each,long,wide:W0,high}=best;rows.forEach((r,i)=>{g.font='900 100px '+font;const own=W0*g.measureText(r).width/100/long;filled(g,r,box.x+(box.w-own)/2,box.y+box.h/2+(i-rows.length/2+.5)*Math.min(each,high*1.16)-high/2+step*.8,own,high,font)});const W=g.canvas.width,H=g.canvas.height,p=g.getImageData(0,0,W,H).data,map=new Float32Array((n+1)*(cols+1)),reach=Math.max(1,Math.round(best.high*.022*k));
   for(let i=0;i<=n;i++)for(let j=0;j<=cols;j++){const X=Math.round((box.x+box.w*j/cols)*k),Y=Math.min(H-1,Math.round((box.y+i*step)*k));let v=0;for(let m=-reach;m<=reach;m++){const x=X+m;if(x>=0&&x<W)v+=p[(Y*W+x)*4+3]/255}map[i*(cols+1)+j]=v/(2*reach+1)}
   ridges.key=key;ridges.map=map;
  }
  const ground=hex(d.bg),line=hex(d.ink),now=artClock>0?clamp(t/artClock):1,rise=Math.min(Math.max(step*1.5,u*.018)*(.8+1.1*b),best.high*(.09+.07*b))*(ja?.66:1),peaks=34,q=random(seed+3),low=css(mixed(line,ground,.6)),dim=css(mixed(line,ground,.16));
  c.fillStyle=css(ground);c.fillRect(0,0,w,h);c.lineJoin='round';
  for(let i=0;i<=n;i++){
   const own=clamp((now*(n+1)-i)*.6),bumps=Array.from({length:peaks+1},()=>{const from=q()*6.3,pace=.5+1.3*q();return (.5+.5*Math.sin(from+t*pace*.8))**1.6}),y0=box.y+i*step,ys=[];
   for(let j=0;j<=cols;j++){const v=ridges.map[i*(cols+1)+j],z=j/cols*peaks,k=Math.min(peaks-1,z|0),f=z-k,m=bumps[k]*(1-f)+bumps[k+1]*f;ys.push(y0-rise*(v*(.6+(.05+.95*m)*own)+(1-v)*.05*m))}
   const X=j=>box.x+box.w*j/cols;
   c.beginPath();c.moveTo(X(0),y0+step*1.2);ys.forEach((y,j)=>c.lineTo(X(j),y));c.lineTo(X(cols),y0+step*1.2);c.fillStyle=css(ground);c.fill();
   c.beginPath();ys.forEach((y,j)=>j?c.lineTo(X(j),y):c.moveTo(X(j),y));c.strokeStyle=low;c.lineWidth=u*.0015;c.stroke();
   // The letters are the brighter part of the same line.
   c.beginPath();let on=false;ys.forEach((y,j)=>{const v=ridges.map[i*(cols+1)+j]>.3;if(v){if(on)c.lineTo(X(j),y);else c.moveTo(X(j),y)}on=v});c.strokeStyle=own>.5?css(line):dim;c.lineWidth=u*(.0021+.0013*own);c.stroke();
  }
  if(d.sub)d.fit(d.sub,box.x,Math.min(h-u*.1,box.y+box.h+u*.045),box.w,u*.04,{align:'left',valign:'top',maxEm:.03*u,weight:'500'});
 }

 // Letterpress. Title, rule and caption are brought to one width, and the wood has worn.
 // Beside a song its picture comes out of the dark below; alone the type stands in the middle.
 function ruled(d){
  const {ctx:c,w,h,u,a,b,seed}=d,ratio=ratioOf(d),title=capital(d.title.trim()),sub=capital(d.sub),own=face(d,title),wide=w>h*1.1,image=typeof jacketMaterial!=='undefined'&&jacketMaterial,far=signsOf(title).length,ja=jp(title);
  const rows=ja?whole(d,title,far>(wide?9:5)?2:1):far>(wide?16:11)?d.wrap(title,far>26?3:2):[title],longest=Math.max(...rows.map(s=>signsOf(s).length)),most=w*(wide?.66:.82);
  let high=ja?most/longest*(1.15+.6*b):Math.min(most/longest*(1.7+.9*b),h*.34);high=Math.min(high,h*(image?.36:.5)/rows.length);
  // Two signs are not pulled apart to fill the line: the line is as long as they are.
  const width=Math.min(most,high*longest*(ja?1.06:1.1))*zoom(d);high*=zoom(d);
  const gap=u*.03,size=clamp(width*.055,u*.026,u*.05),foot=sub?gap*1.1+size*2.1:gap,block=rows.length*high+(rows.length-1)*gap*.7+foot,x=(w-width)/2,y=image?h*.085:(h-block)/2;
  const ground=hex(d.bg),dim=d.accent;c.fillStyle=css(ground);c.fillRect(0,0,w,h);
  if(image){
   const tone=currentBackground.tone,key=[seed,tone,d.bg,d.ink,image.width,image.height,Math.round(block)];
   lay(c,once('dark',d,ratio,key,g=>{const W=g.canvas.width,H=g.canvas.height;g.setTransform(1,0,0,1,0,0);paintJacketDrop(g,'drop-fade',{pictures:[],type:{x:0,y:0,w:W,h:(y+block)*ratio}},image,{seed,tone,ink:d.ink,ground:d.bg,w:W,h:H})}),d);
  }
  lay(c,once('worn',d,ratio,[title,own,rows,width,high,x,y,a,d.ink,seed,document.fonts?.size],g=>{
   g.fillStyle=d.ink;rows.forEach((s,i)=>filled(g,s,x,y+i*(high+gap*.7),width,high,own));
   // What the press did not reach: where the wood is low, and a few scratches.
   const q=random(seed+1),all=rows.length*(high+gap*.7),low=(X,Y)=>Math.sin(X/u*17+seed)*Math.sin(Y/u*23+X/u*9)+.6*Math.sin(X/u*51-Y/u*43);g.globalCompositeOperation='destination-out';
   for(let i=0;i<width*all/u/u*(6000+30000*a);i++){const X=x+q()*width,Y=y+q()*all;if(q()<clamp(.18+.5*low(X,Y)+.35*a)){g.globalAlpha=.3+.6*q();g.fillRect(X,Y,u*(.001+.0042*q()),u*(.001+.0034*q()))}}
   g.globalAlpha=1;g.globalCompositeOperation='source-over';
  }),d);
  c.fillStyle=dim;let Y=y+rows.length*high+(rows.length-1)*gap*.7+gap;c.fillRect(x,Y,width,u*.0026);
  if(sub){
   // Spaced out to the same two edges.
   c.fillRect(x,Y+size*2.1,width,u*.0026);const list=d.chars(sub);let px=size;const set=()=>{c.font='600 '+px+'px '+(jp(sub)?heavy:own);return list.map(s=>c.measureText(s).width)};let each=set(),sum=each.reduce((p,v)=>p+v,0);if(sum>width*.97){px*=width*.97/sum;each=set();sum=each.reduce((p,v)=>p+v,0)}
   const open=Math.min(list.length>1?(width-sum)/(list.length-1):0,size*(jp(sub)?2.4:1.7));let X=x+(width-sum-open*(list.length-1))/2;c.textAlign='left';c.textBaseline='middle';list.forEach((s,i)=>{c.fillText(s,X,Y+size*1.1);X+=each[i]+open});
  }
  c.save();c.globalAlpha=.45;c.strokeStyle=dim;c.lineWidth=u*.0018;c.strokeRect(u*.02,u*.02,w-u*.04,h-u*.04);c.restore();
 }
 return {map:town,'new-wave':rooms,signal:ridges,letterpress:ruled};
})());
