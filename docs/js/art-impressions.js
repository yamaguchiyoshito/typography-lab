// Japanese impressions, rankings and picture riddles. Measure the selected
// font once per distinct run, then set its ink directly on the output canvas.
const {paintSeal,paintBanzuke,paintRebus}=(()=>{
 const eastAsian=s=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(s);
 const resize=d=>Math.min(1.075,.76+.24*d.size);
 function rect(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function typeCase(d){
  const c=d.ctx,metrics=new Map();
  c.font=d.weight+' 192px '+d.font;c.textAlign='left';c.textBaseline='alphabetic';c.lineJoin='round';
  function block(s,x,y,w,h,color=d.ink,stroke=0){
   if(!s.trim()||w<=0||h<=0)return;
   if(!metrics.has(s))metrics.set(s,c.measureText(s));
   const m=metrics.get(s),l=m.actualBoundingBoxLeft,t=m.actualBoundingBoxAscent;
   const width=l+m.actualBoundingBoxRight,height=t+m.actualBoundingBoxDescent;
   if(!width||!height)return;
   // Punctuation keeps its intrinsic proportions, even in a full-height cell.
   if(/^[\p{P}\p{S}]+$/u.test(s)){
    const f=Math.min(w/width,h/height);
    x+=(w-width*f)/2;y+=(h-height*f)/2;w=width*f;h=height*f;
   }
   c.save();c.translate(x,y);c.scale(w/(width+stroke),h/(height+stroke));
   c.fillStyle=color;c.fillText(s,l+stroke/2,t+stroke/2);
   if(stroke){c.strokeStyle=color;c.lineWidth=stroke;c.strokeText(s,l+stroke/2,t+stroke/2)}
   c.restore();
  }
  function column(s,x,y,w,h,color,stroke){
   if(!eastAsian(s)&&s.length>1){
    c.save();c.translate(x+w,y);c.rotate(Math.PI/2);
    block(s,0,0,h,w,color,stroke);c.restore();return;
   }
   const chars=d.chars(s),step=Math.min(h/chars.length,w*2.5);
   const top=y+(h-step*chars.length)/2;
   chars.forEach((g,i)=>block(g,x,top+step*(i+.034),w,step*.932,color,stroke));
  }
  return {block,column};
 }

 function paintSeal(d){
  const {ctx:c,w,h,u,index,title,sub,ink,bg,a,b}=d;
  const {block}=typeCase(d),vertical=eastAsian(title);
  const chars=d.chars(title).filter(s=>s.trim());
  const size=resize(d),margin=.04+.097*a;
  // Read from the upper right in vertical script. For a Latin phrase, give
  // each line a whole word or a group of words before dividing a single word.
  function face(text,x,y,W,H,white,framed=true){
   const side=Math.min(W,H),line=.025*side;
   const col=white?bg:ink,stroke=(white?1.4:0)+b*(white?7:6);
   if(white||framed)rect(c,ink,x,y,W,H);
   if(!white&&framed)rect(c,bg,x+line,y+line,W-2*line,H-2*line);
   const inset=side*(margin+(white?0:.015));
   x+=inset;y+=inset;W-=2*inset;H-=2*inset;
   const n=text.length;
   if(!n)return;
   if(!vertical&&text.some(s=>/\s/u.test(s))){
    const lines=d.wrap(text.join(''),Math.min(5,Math.ceil(Math.sqrt(n*H/W)*.85)));
    const step=H/lines.length;
    lines.forEach((s,i)=>block(s,x,y+(i+.045)*step,W,step*.91,col,stroke));return;
   }
   const count=Math.min(n,Math.max(1,Math.ceil(Math.sqrt(n*(vertical?W/H:H/W))-.15)));
   for(let k=0;k<count;k++){
    const start=Math.round(k*n/count),end=Math.round((k+1)*n/count);
    const cw=W/(vertical?count:end-start),ch=H/(vertical?end-start:count);
    for(let j=start;j<end;j++){
     const gx=vertical?count-k-1:j-start,gy=vertical?j-start:k;
     block(text[j],x+(gx+.025)*cw,y+(gy+.02)*ch,.95*cw,.96*ch,col,stroke);
    }
   }
  }
  const text=vertical?chars:d.chars(title);
  const height=h-(sub?.095*u:0),cx=w*.5,cy=height*.5;
  if(index===0){
   const stacked=height>w,side=Math.min(Math.min(w,height)*.79,Math.max(w,height)*.424)*size;
   for(let j=0;j<2;j++){
    const move=side*(j?1:-1)*.548;
    c.save();c.translate(cx+(stacked?0:move),cy+(stacked?move:0));c.rotate(j?.011:-.017);
    face(text,-side/2,-side/2,side,side,j===1);c.restore();
   }
  }else if(index===1){
   const side=Math.min(w,height)*.818*size,x=cx-side/2,y=cy-side/2;
   rect(c,ink,x,y,side,side);rect(c,bg,x+.02*side,y+.02*side,.96*side,.96*side);
   // The first character gets its own negative seal. Flow the remaining
   // characters into the narrow strip below, then into the larger left field.
   const pad=side*(.042+.057*a),inner=side-2*pad;
   const key=inner*.55,gap=side*.025;
   if(chars.length===1){
    face(chars,x,y,side,side,false);
    c.save();c.beginPath();c.rect(x+side-pad-key,y+pad,key,key);c.clip();
    face(chars,x,y,side,side,true);c.restore();
   }else if(vertical){
    const split=1+Math.round((chars.length-1)*.36);
    face(chars.slice(0,1),x+pad+inner-key,y+pad,key,split===1?inner:key,true);
    face(chars.slice(1,split),x+pad+inner-key,y+pad+key+gap,key,inner-key-gap,false,false);
    face(chars.slice(split),x+pad,y+pad,inner-key-gap,inner,false,false);
   }else{
    const words=title.split(/\s+/),split=1+Math.round((chars.length-1)*.36);
    const [first,next,rest]=words.length>1
     ?[d.chars(words[0]),d.chars(words.length>2?words[1]:''),d.chars(words.slice(words.length>2?2:1).join(' '))]
     :[chars.slice(0,1),chars.slice(1,split),chars.slice(split)];
    face(first,x+pad,y+pad,next.length?key:inner,key,true);
    face(next,x+pad+key+gap,y+pad,inner-key-gap,key,false,false);
    face(rest,x+pad,y+pad+key+gap,inner,inner-key-gap,false,false);
   }
  }else{
   const tall=vertical||height>1.3*w;
   const side=Math.min(tall?height:w,(tall?w:height)*1.78)*size*.844;
   const W=tall?side*.525:side,H=tall?side:side*.525,x=cx-W/2,y=cy-H/2;
   c.save();c.translate(cx,cy);c.rotate(-.009);c.translate(-cx,-cy);
   face(text,x,y,W,H,true);
   const edge=side*.023;
   c.strokeStyle=ink;c.lineWidth=side*.008;c.strokeRect(x-edge,y-edge,W+2*edge,H+2*edge);
   c.restore();
  }
  if(sub)d.fit(sub,w*.11,height+.009*u,w*.78,u*.044,{tracking:.09,weight:'400'});
 }

 function paintBanzuke(d){
  const {ctx:c,w,h,u,index,title,sub,ink,bg,a,b}=d;
  const {column,block}=typeCase(d);
  const frame=resize(d),width=w*.925*frame,height=(h*.92-(sub?.082*u:0))*frame;
  const x=(w-width)/2,y=(h-height-(sub?.082*u:0))/2,line=u*.006;
  const center=width*(.1+.159*a),wing=(width-center)/2,mid=x+wing;
  // Each wing draws its own sequence from the submitted words. Down the
  // sheet, each rank has a smaller point size and more entries on both sides.
  const glyphs=d.chars(title).filter(g=>g.trim()),latin=!eastAsian(title);
  const names=latin?title.split(/\s+/):glyphs.length<3?[glyphs.join('')]:glyphs.slice(1).map((g,i)=>glyphs[i]+g);
  const pick=i=>names[i%names.length];
  const heading=index===2?height*.185:0,body=height-heading;
  const header=body*(index===2?.075:.105),top=y+heading;
  c.lineWidth=line*1.65;c.strokeStyle=ink;c.strokeRect(x,y,width,height);
  if(heading){
   rect(c,ink,x,y,width,heading);
   d.fit(title,x+width*.055,y+.16*heading,width*.89,heading*.68,{color:bg,tracking:.06});
  }
  if(index===1){
   c.lineWidth=line;c.strokeStyle=ink;c.strokeRect(mid,top,center,body);
   column(title,mid+center*.13,top+body*.06,center*.74,body*.88,ink,1);
  }else{
   rect(c,ink,mid,top,center,body);
   column(index===2?'番付':title,mid+center*.102,top+body*.028,center*.796,body*.944,bg,1);
  }
  const dense=Math.round(9+b*9),rows=[
   [[3,.35],[5,.24],[8,.18],[dense,.125]],
   [[2,.47],[4,.26],[dense-3,.165]],
   [[4,.255],[7,.21],[dense,.18],[dense+3,.15],[dense+8,.13]]
  ][index];
  for(let side=0;side<2;side++){
   const left=side?mid+center:x;
   d.fit(side?'東':'西',left,top+header*.17,wing,header*.66);
   let py=top+header;
   rows.forEach(([n,fraction],row)=>{
    const rh=body*fraction,cw=wing/n;
    rect(c,ink,left,py,wing,line);
    for(let i=0;i<n;i++){
     const base=left+cw*(side?i:n-i-1),s=pick(i+side*(row+1)+row*2);
     const ranked=row<2&&cw>u*.035;
     const accent=index===1&&row===0&&i===0;
     if(accent)rect(c,ink,base,py,cw,rh);
     const color=accent?bg:ink;
     column(s,base+cw*.084,py+rh*.094,cw*(ranked?.715:.832),rh*.84,color,row===0?1.4:0);
     if(ranked)column(row===0?'一之番':'二之番',base+cw*.838,py+rh*.095,cw*.11,rh*.55,color);
    }
    py+=rh;
   });
  }
  if(sub)d.fit(sub,x,y+height+.024*u,width,u*.042,{tracking:.055});
 }

 // A rebus is a reading, not a random substitution. Apply compounds before
 // individual characters and match Latin homophones only as whole words.
 const jpClues=[
  ['認識','に ん しき','二 ん @eq'],['にんしき','に ん しき','二 ん @eq'],
  ['かたち','かた ち','@shoulder ち'],['カタチ','かた ち','@shoulder チ'],['形','かた ち','@shoulder ち'],
  ['太陽','たいよう','@sun'],['晴れ','はれ','@sun'],['三日月','みかづき','@moon'],
  ['山','やま','@mountain'],['海','うみ','@wave'],['波','なみ','@wave'],['目','め','@eye'],
  ['月','つき','@moon'],['雨','あめ','@rain'],['魚','さかな','@fish'],['肩','かた','@shoulder'],
  ['花','はな','@flower'],['空','そら','@sky'],['星','ほし','@star'],['雪','ゆき','@snow']
 ];
 const enClues=new Map(Object.entries({
  i:'@eye',eye:'@eye',sea:'@wave',see:'@wave',wave:'@wave',sun:'@sun',son:'@sun',
  rain:'@rain',moon:'@moon',fish:'@fish',sky:'@sky',star:'@star',snow:'@snow',
  flower:'@flower',mountain:'@mountain',shoulder:'@shoulder',
  for:'4',four:'4',to:'2',two:'2',too:'2',you:'U',why:'Y',are:'R',be:'B',bee:'B',tea:'T'
 }));
 function parts(d){
  const result=[],chars=d.chars(d.title);
  for(let i=0;i<chars.length;){
   const g=chars[i];
   if(!g.trim()){i++;continue}
   if(/^\p{Script=Latin}/u.test(g)){
    let word=g;i++;
    while(i<chars.length&&/^[\p{Script=Latin}’'-]/u.test(chars[i]))word+=chars[i++];
    result.push({hint:word,clue:enClues.get(word.toLowerCase())||word});continue;
   }
   const match=jpClues.find(([key])=>chars.slice(i,i+key.length).join('')===key);
   if(match){
    const [key,reading,clues]=match,tokens=clues.split(' ');
    reading.split(' ').forEach((hint,j)=>result.push({hint,clue:tokens[j]}));
    i+=key.length;
   }else{result.push({hint:g,clue:g});i++}
  }
  return result;
 }
 const drawings={
  shoulder:['M-40 -55 Q-38 -21 -13 -17 C17 -12 46 -11 43 32 L42 55 M-49 -2 Q-28 14 -19 14 Q-8 22 -7 55 M-26 12 Q4 12 12 4','M39 -3 A18 18 0 1 0 3 -3 A18 18 0 1 0 39 -3Z'],
  sun:['M0 -51 V-39 M0 51 V39 M-51 0 H-39 M51 0 H39 M-37 -37 L-28 -28 M37 -37 L28 -28 M-37 37 L-28 28 M37 37 L28 28','M28 0 A28 28 0 1 0 -28 0 A28 28 0 1 0 28 0Z'],
  eye:['M-52 0 Q0 -54 52 0 Q0 54 -52 0Z M23 0 A23 23 0 1 0 -23 0 A23 23 0 1 0 23 0Z','M9 0 A9 9 0 1 0 -9 0 A9 9 0 1 0 9 0Z'],
  wave:['M-51 5 C-23 8 -23 -23 0 -23 C19 -23 21 -5 13 -3 Q5 -8 0 4 Q-11 27 -44 24 M5 24 Q20 20 23 7 Q36 24 52 23','M30 -34 L37 -42 M39 -21 L52 -25'],
  fish:['M-51 0 C-37 -28 -8 -35 26 -6 L50 -25 Q40 0 50 25 L26 6 C-8 35 -37 28 -51 0Z M-19 -19 Q-7 0 -19 19','M-28 -4 A4 4 0 1 0 -36 -4 A4 4 0 1 0 -28 -4Z'],
  mountain:['M-54 32 L-9 -38 L36 32 M17 2 L31 -15 L54 32','M-28 -8 L-19 -11 L-12 -4 L-5 -13 L8 -11'],
  rain:['M-28 -4 Q-61 -12 -40 -35 Q-32 -42 -19 -36 C-12 -62 23 -60 28 -32 C53 -35 55 -4 31 -4Z','M-24 11 L-38 41 M0 11 L-14 41 M24 11 L10 41 M47 11 L33 41'],
  moon:['M18 -44 A46 46 0 1 0 41 24 Q-17 23 18 -44Z','M29 -12 H47 M38 -21 V-3'],
  star:['M0 -50 L12 -13 L51 -13 L20 10 L32 47 L0 24 L-32 47 L-20 10 L-51 -13 L-12 -13Z','M0 -28 V0 L17 25'],
  sky:['M-51 16 H49 M-39 34 H20 M-42 -3 Q-28 -20 -11 -12 Q6 -47 24 -19 Q44 -26 50 -3Z','M-42 -36 Q-34 -38 -31 -30 Q-26 -38 -19 -37'],
  snow:['M0 -50 V50 M-43 -25 L43 25 M43 -25 L-43 25 M-11 -43 L0 -32 L11 -43 M-11 43 L0 32 L11 43','M-38 -9 L-28 -16 L-25 -31 M38 -9 L28 -16 L25 -31 M-38 9 L-28 16 L-25 31 M38 9 L28 16 L25 31'],
  flower:['M0 50 V20 Q-32 32 -35 12 Q-42 -8 -22 -12 Q-39 -44 -7 -43 Q0 -43 4 -37 Q31 -55 34 -30 Q35 -16 26 -10 Q51 9 28 23 Q15 29 0 20 M0 50 Q28 52 36 34 Q10 30 0 50','M13 -10 A13 13 0 1 0 -13 -10 A13 13 0 1 0 13 -10Z']
 };
 function picture(d,clue,x,y,side){
  const c=d.ctx;
  if(!clue.startsWith('@')||!drawings[clue.slice(1)]){
   const equation=clue==='@eq';
   if(/^\p{P}$/u.test(clue)){y+=side*.34;side*=.27}
   d.fit(equation?'1+1=2':clue,x-side*.5,y-side*.5,side,side,{color:equation?d.accent:d.ink});
   return;
  }
  c.save();c.translate(x,y);c.scale(side/116,side/116);
  c.lineJoin='round';c.lineCap='round';
  drawings[clue.slice(1)].forEach((path,i)=>{
   c.strokeStyle=i?d.accent:d.ink;c.lineWidth=i?3.5:4;c.stroke(new Path2D(path));
  });
  c.restore();
 }

 function paintRebus(d){
  const {ctx:c,index,w,h,u,ink,accent,title,sub,a,b}=d;
  const items=parts(d),n=items.length;
  if(!n)return;
  const split=index===1,margin=index===2,wide=w>=h;
  const footer=sub?.106*u:0,side=margin&&wide?u*.205:0,answer=margin&&!wide?u*.17:0;
  const width=(w-side)*.904,height=(h-footer-answer)*.77;
  const cx=(w-side)*.5,cy=(h-footer-answer)*(margin?.5:.47);
  const capacity=Math.max(3,Math.ceil(Math.sqrt(n*width/height)*1.2));
  const rows=Math.max(split&&n>1?2:1,Math.ceil(n/(index===0&&wide&&n<=9?n:capacity)));
  const pitch=height/rows,columns=Math.ceil(n/rows);
  const step=Math.min(pitch*.69,width/columns)*(.73+.27*b);
  const tile=Math.min(pitch*.59,step*.86,u*.32)*resize(d)*(.93+.07*b);
  if(margin){
   // Keep a separate answer key; unknown words remain exactly as entered.
   if(wide){
    rect(c,ink,w-side,h*.13,.002*u,h*.74);
    c.save();c.translate(w-side*.5,h*.5);c.rotate(Math.PI/2);
    c.globalAlpha=a;d.fit(title,-h*.35,-.047*u,h*.7,.094*u,{color:accent});c.restore();
   }else{
    rect(c,ink,w*.12,h-footer-answer,w*.76,.002*u);
    c.save();c.globalAlpha=a;d.fit(title,w*.105,h-footer-answer*.78,w*.79,.073*u,{color:accent});c.restore();
   }
  }else{
   d.fit(eastAsian(title)?'絵 解 き':'REBUS',w*.3,.086*u,w*.4,.035*u,{tracking:.18,weight:'400'});
   if(!sub)rect(c,accent,w*.5-.009*u,h-.114*u,.018*u,.018*u);
  }
  for(let i=0;i<rows;i++){
   const start=Math.round(n*i/rows),end=Math.round(n*(i+1)/rows);
   const y=cy+(i-(rows-1)*.5)*pitch*(split?.93:1);
   const offset=split?(i%2?.5:-.5)*Math.min(step*.3,width-(end-start)*step):0;
   for(let j=start;j<end;j++){
    const {hint,clue}=items[j];
    const x=cx+offset+(j-(start+end-1)/2)*step;
    picture(d,clue,x,split&&n===1?y-tile*.21:y,tile);
    if(!margin){
     c.save();c.globalAlpha=a;
     d.fit(hint,x-.44*step,y+tile*.77,.88*step,tile*.224,{color:accent,tracking:.03});
     c.restore();
    }
   }
  }
  if(split&&n===1)rect(c,accent,cx-.1*u,cy+tile*.54,.2*u,.004*u);
  if(sub)d.fit(sub,cx-width*.42,h-footer*.85,width*.84,.046*u,{tracking:.055});
 }
 return {paintSeal,paintBanzuke,paintRebus};
})();
