// Four ways to give an actual piece of type a body: a sign, a vertical
// name board, a manuscript initial and a wooden printing block.
const letterforms=(()=>{
 const jp=s=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(s);
 const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
 const scale=d=>clamp(.76+.24*d.size,.76,1.1);
 // A single isolated kanji on a wide line would become several times wider
 // than its neighbours. Prefer fewer columns to stretching that glyph.
 function rowsOf(d,s,count){
  let rows=d.wrap(s,count);
  while(jp(s)&&rows.length>1){
   const ns=rows.map(row=>d.chars(row).length);
   if(Math.max(...ns)<=Math.min(...ns)*1.8)break;
   rows=d.wrap(s,rows.length-1);
  }
  return rows;
 }
 const rect=(c,x,y,w,h,ink)=>{c.fillStyle=ink;c.fillRect(x,y,w,h)};
 function frame(c,x,y,w,h,ink,stroke){
  c.strokeStyle=ink;c.lineWidth=stroke;c.strokeRect(x+stroke/2,y+stroke/2,w-stroke,h-stroke);
 }
 // Work in the coordinates of the ink bounds. Horizontal and vertical
 // compression are independent, just as for type cast to different widths.
 function block(d,text,x,y,w,h,opt={}){
  if(!text||w<=0||h<=0)return;
  const c=d.ctx;
  c.save();c.font=(opt.weight||d.weight)+' 256px '+(opt.font||d.font);
  c.textBaseline='alphabetic';c.textAlign='left';
  if('letterSpacing' in c)c.letterSpacing=256*(opt.tracking||0)+'px';
  const m=c.measureText(text),l=m.actualBoundingBoxLeft||0,t=m.actualBoundingBoxAscent||0;
  const iw=Math.max(1,l+(m.actualBoundingBoxRight||m.width)),ih=Math.max(1,t+(m.actualBoundingBoxDescent||0));
  const sw=opt.stroke||0,rise=opt.rise||0;
  c.translate(x,y+rise*h);c.transform(w, -rise*h, 0,h*(1-rise),0,0);
  c.scale(1/(iw+sw),1/(ih+sw));
  c.fillStyle=opt.color||d.ink;
  if(sw){
   c.lineJoin=opt.join||'round';c.lineWidth=sw;c.strokeStyle=c.fillStyle;
   c.strokeText(text,l+sw/2,t+sw/2);
  }
  c.fillText(text,l+sw/2,t+sw/2);
  c.restore();
 }
 const angles={'→':0,'➡':0,'⟶':0,'↘':1,'↓':2,'⬇':2,'↙':3,'←':4,'⬅':4,'⟵':4,'↖':5,'↑':6,'⬆':6,'↗':7};
 function arrow(c,x,y,r,dir,ink){
  c.save();c.translate(x,y);c.rotate(dir*Math.PI/4);c.scale(r,r);
  c.beginPath();c.moveTo(-1,-.15);c.lineTo(.4,-.15);c.lineTo(-.17,-.72);
  c.lineTo(.04,-.93);c.lineTo(.97,0);c.lineTo(.04,.93);c.lineTo(-.17,.72);
  c.lineTo(.4,.15);c.lineTo(-1,.15);c.closePath();c.fillStyle=ink;c.fill();c.restore();
 }
 function sign(d){
  const {ctx:c,title,sub,w,h,u,index:k,ink,accent,accent2,a,b}=d;
  const end=title.match(/([→➡⟶↘↓⬇↙←⬅⟵↖↑⬆↗])[\uFE0E\uFE0F]?$/u);
  const label=end?title.slice(0,end.index).trim():title,dir=end&&angles[end[1]];
  const left=dir>=3&&dir<=5,pad=u*(.065+(end?0:.08*a)),z=scale(d);
  const font=d.font,weight=Math.max(600,Number(d.weight)||700);
  function text(x,y,width,height,valign,rows){
   const lines=rowsOf(d,label,d.chars(label).length<=3?1:rows),count=lines.length;
   const gap=u*.027,ratio=.58-.35*b;
   const total=(height-gap*(count-1+(sub?1.4:0)))/(count+(sub?ratio:0)),cap=total*Math.min(.99,(.79+.14*b)*z);
   const options={font,weight,tracking:-.017+.023*(1-b),measure:true};
   const em=Math.min(...lines.map(s=>d.fit(s,0,0,width*(.93+.07*b),cap,options).em));
   const boxes=lines.map(s=>d.fit(s,0,0,width,cap,{...options,maxEm:em}));
   const small={weight:'500',tracking:.012,maxEm:em*ratio};
   const sh=sub?d.fit(sub,0,0,width,total*ratio,{...small,measure:true}).h:0;
   const size=boxes.reduce((n,r)=>n+r.h,0)+gap*(count-1)+(sub?sh+gap*1.4:0);
   let ty=y+(height-size)*valign;
   lines.forEach((s,i)=>{
    d.fit(s,x,ty,width,cap,{...options,measure:false,maxEm:em,align:'left',valign:'top'});
    ty+=boxes[i].h+gap;
   });
   if(sub)d.fit(sub,x,ty+gap*.4,width,total*ratio,{...small,align:'left',valign:'top'});
  }
  if(end&&!label){
   arrow(c,w/2,h*(sub?.42:.5),u*(.19+.16*a)*(sub?1:.89+.11*b),dir,ink);
   if(sub)d.fit(sub,pad,h*.79,w-pad*2,u*(.15-.075*b));
   return;
  }
  if(k===0){
   const field=end?Math.min(w*(.18+.16*a),u*(.34+.29*a)):0;
   const x=left?field:0;
   if(end){
    rect(c,left?0:w-field,0,field,h,accent);
    arrow(c,left?field/2:w-field/2,h/2,field*.346,dir,accent2);
   }
   text(x+pad,pad,w-field-pad*2,h-2*pad,.5,w<h&&label.length>10?2:1);
  }else if(k===1){
   const side=end?u*(.205+.17*a):0;
   rect(c,pad,pad,w-pad*2,u*.014,ink);
   text(pad,pad+u*.05,w-2*pad,h-2*pad-side-u*.09,0,2);
   if(end){
    const x=left?pad+side/2:w-pad-side/2,y=h-pad-side/2;
    c.fillStyle=accent;c.beginPath();c.arc(x,y,side/2,0,Math.PI*2);c.fill();
    arrow(c,x,y,side*.31,dir,accent2);
   }
  }else{
   const side=end?u*(.27+.16*a):0;
   if(end){
    const x=left?0:w-side;
    rect(c,x,0,side,side,accent);arrow(c,x+side/2,side*.5,side*.345,dir,accent2);
   }
   const wide=end&&w>h*1.13;
   const x=pad+(wide&&left?side:0),y=pad+(wide?0:side),width=w-pad*2-(wide?side:0);
   rect(c,x,h-pad,width,u*.012,ink);
   text(x,y,width,h-pad*1.5-y-u*.015,1,w>h*1.6?1:2);
  }
 }
 function edo(d){
  const {ctx:c,w,h,u,title,sub,ink,bg,accent,accent2,a,b,index:k}=d;
  const latin=!jp(title),z=scale(d),n=d.chars(title).length;
  const target=k===1?2:k===0?5:6;
  const count=latin?Math.ceil(n/13):Math.ceil(n/target);
  const rows=rowsOf(d,title,clamp(count,1,Math.min(6,Math.ceil(n/2))));
  const cols=rows.length,len=Math.max(...rows.map(s=>d.chars(s).length));
  const tall=Math.min(.94,.88*z),height=h*tall;
  const ratio=(latin?1/Math.max(1.4,len*.52):1/Math.max(1.38,len));
  const colwidth=height*ratio*(1.18+.49*b),spine=sub?.17+.32*(1-b):0;
  const width=Math.min(w*(.84+.1*b),colwidth*(cols+spine)*(k===2?1.19:1.09));
  const X=(w-width)/2,Y=(h-height)/2,unit=Math.min(width,height);
  const heavy=unit*.032,fine=unit*.006;
  let x=X,y=Y,bw=width,bh=height;
  function inset(px){x+=px;y+=px;bw-=2*px;bh-=2*px}
  function column(s,cx,cy,cw,ch,color,minor=false){
   const latinRun=!jp(s),stroke=minor?1:k===0?11:k===1?7:9;
   const rise=minor?0:k===1?.115:0,weight=minor?'700':d.weight;
   if(latinRun){
    c.save();c.translate(cx+cw,cy);c.rotate(Math.PI/2);
    block(d,s,0,0,ch,cw,{weight,color,stroke,tracking:.064-.095*a,rise});
    c.restore();return;
   }
   const chars=d.chars(s);
   if(minor){
    const bounded=Math.min(cw,ch/chars.length*1.38);
    cx+=(cw-bounded)/2;cw=bounded;
   }
   const gap=ch*(.155-.141*a)/chars.length;
   const cell=(ch+gap)/chars.length;
   chars.forEach((chara,i)=>{
    if(!chara.trim())return;
    const cy0=cy+cell*i,hh=cell-gap;
    if(/^[ー〜（）「」／―…]$/u.test(chara)){
     c.save();c.translate(cx+cw,cy0);c.rotate(Math.PI/2);
     d.fit(chara,0,0,hh,cw,{color,weight});c.restore();
    }else if(/^[・･]$/u.test(chara)){
     d.fit(chara,cx,cy0,cw,hh,{color,weight,maxEm:Math.min(cw,hh)});
    }else if(/^[、。,.]$/u.test(chara)){
     d.fit(chara,cx+.57*cw,cy0,.38*cw,.36*hh,{color,weight});
    }else{
     const size=chara.match(/^[っゃゅょぁぃぅぇぉッャュョァィゥェォ]$/u)?.72:1;
     const inner=chars.length===1?hh*(.88+.12*a):hh;
     block(d,chara,cx+cw*(1-size),cy0+(hh-inner)/2,cw*size,inner*size,{color,weight,rise,stroke});
    }
   });
  }
  if(k===0){
   const band=bh*.077;
   rect(c,x,y,bw,band,accent);rect(c,x,y+bh-band,bw,band,accent2);
   frame(c,x,y,bw,bh,ink,fine*1.3);
   inset(unit*.039);y+=band;bh-=band*2;
  }else if(k===1){
   frame(c,x,y,bw,bh,accent,heavy);
   inset(heavy+fine*1.8);
   frame(c,x,y,bw,bh,ink,fine*.9);
   inset(unit*.035);
  }else{
   frame(c,x,y,bw,bh,ink,heavy);inset(heavy+fine*2);
   frame(c,x,y,bw,bh,ink,fine*1.4);inset(fine*3);
   rect(c,x,y,bw,bh,ink);inset(unit*.032);
  }
  const gap=unit*(.044-.029*a),cw=(bw-(cols-1+(sub?1:0))*gap)/(cols+spine);
  if(sub){
   const sw=cw*spine,dy=Math.min(.18*bh,sw*.28);
   if(k===1){
    rect(c,x,y,sw,bh,accent);
    column(sub,x+sw*.1,y+dy,sw*.8,bh-2*dy,bg,true);
   }else{
    column(sub,x+sw*.05,y+dy,sw*.82,bh-2*dy,k===0?accent:bg,true);
    rect(c,x+sw+gap*.32,y,fine*.68,bh,k===0?ink:bg);
   }
  }
  rows.forEach((s,i)=>{
   const cx=x+bw-cw-i*(cw+gap);
   if(i&&k===1)rect(c,cx+cw+gap*.4,y,gap*.15,bh,ink);
   column(s,cx,y,cw,bh,k===2?bg:ink);
  });
 }
 function black(d){
  const {ctx:c,title,w,h,u,sub,ink,bg,accent,accent2,index:k,a,b}=d;
  const font=d.font==='sans-serif'?'"UnifrakturMaguntia", "Hiragino Mincho ProN", "Yu Mincho", serif':d.font;
  const opts=s=>({font,weight:/UnifrakturMaguntia/.test(font)&&!jp(s)?'400':d.weight,
   tracking:(jp(s)?-.045:-.014)+b*.117,stroke:jp(s)?2.3:0,join:'bevel'});
  const [head,...tail]=d.chars(title),rest=tail.join('').trim();
  const z=scale(d),width=w*Math.min(.94,(k===2?.9:.84)*z),height=h*(sub?.69:.83)*z;
  const x=(w-width)/2,y=(h-height-(sub?u*.095:0))/2;
  const gap=u*(.01+.035*b);
  function initial(cx,cy,size){
   const stroke=size*.009;
   const diamond=(dx,dy,r,ink)=>{
    c.save();c.translate(dx,dy);c.rotate(Math.PI*.25);
    rect(c,-r,-r,r*2,r*2,ink);c.restore();
   };
   frame(c,cx,cy,size,size,accent,stroke*1.6);
   frame(c,cx+stroke*3,cy+stroke*3,size-6*stroke,size-6*stroke,accent2,stroke*.55);
   for(const i of [0,1])for(const j of [0,1]){
    const xx=cx+(i?.967:.033)*size,yy=cy+(j?.967:.033)*size;
    diamond(xx,yy,stroke*3.3,accent);diamond(xx,yy,stroke*1.7,bg);
    diamond(xx,yy,stroke*.95,accent2);
   }
   const margin=.095+b*.06;
   const inner=size*(1-2*margin);
   d.fit(head,cx+margin*size,cy+margin*size,inner,inner,{...opts(head),color:ink});
  }
  const caption=(xx,yy,ww,align='center')=>{
   if(sub)d.fit(sub,xx,yy,ww,u*.05,{weight:'500',align,tracking:.18,font:'"Hiragino Mincho ProN", "Yu Mincho", Georgia, serif'});
  };
  if(k===1){
   const side=Math.min(width,height)*(rest?.43+.25*a:.6+.36*a);
   const lines=rowsOf(d,rest,rest.length>(jp(rest)?8:14)?2:1);
   const mainH=rest?Math.min(height-side-gap,u*(.18+.13*b)*lines.length):0;
   const top=y+(height-side-mainH-(rest?gap:0))/2;
   initial((w-side)/2,top,side);
   if(rest)lines.forEach((line,i)=>{
    const lineH=mainH/lines.length;
    d.fit(line,x,top+side+gap+i*lineH,width,lineH*.94,opts(line));
   });
   caption(x,top+side+mainH+gap+u*.042,width);
  }else if(k===0){
   const iw=Math.min(height,width)*(rest?.265+.31*a:(.48+.43*a)*(.95+.1*b));
   const rows=rowsOf(d,rest,rest.length>(jp(rest)?8:14)||w<h*.86?2:1);
   const ind=d.fit(head,0,0,iw,iw,{...opts(head),measure:true});
   const rw=width-ind.w-gap;
   const rh=Math.min(height,ind.h*(.87-.22*a)*rows.length);
   const sizes=rest?rows.map(s=>d.fit(s,0,0,rw,rh/rows.length,{...opts(s),measure:true})):[];
   const rightW=Math.max(0,...sizes.map(m=>m.w));
   const rightH=sizes.reduce((n,r)=>n+r.h,0)+(rows.length-1)*gap;
   const left=(w-ind.w-(rest?rightW+gap:0))/2;
   const bottom=y+(height+Math.max(rightH,ind.h))/2;
   d.fit(head,left,bottom-ind.h,ind.w,ind.h,{...opts(head),color:accent});
   let ty=bottom-rightH;
   sizes.forEach((m,i)=>{
    d.fit(rows[i],left+ind.w+gap,ty,rw,m.h,{...opts(rows[i]),align:'left'});
    ty+=m.h+gap;
   });
   caption(left,bottom+u*.047,w-left*2,'left');
  }else{
   const lines=rowsOf(d,title,Math.min(4,Math.ceil(d.chars(title).length*h/w/(jp(title)?9:16))));
   const tail=d.chars(lines[0]).slice(1).join('').trim();
   const nch=d.chars(tail).length,base=Math.min(width,height);
   const span=Math.min(width,base*((jp(title)?.315:.205)+.075*b)*(nch+1.6));
   const sx=(w-span)/2,capacity=(jp(title)?2.45:4.9)*span/(nch+1);
   const full=Math.min(height,capacity*lines.length);
   const top=y+(height-full)/2;
   const lead=tail?clamp((1+a*1.1)/(nch+1+a*1.1),.052,.58)*span:span*(.67+.3*a);
   const margin=Math.min(gap,span*.04,full*.042);
   const lineH=(full-(lines.length-1)*margin)/lines.length;
   const tx=tail?sx:(w-lead)/2;
   const cap=tail?0:.125*(1-b)*lineH;
   block(d,head,tx,top+cap,lead,lineH-cap*2,opts(head));
   if(tail){
    const offset=lineH*(.015+.1*a);
    block(d,tail,sx+lead+margin,top+offset,span-lead-margin,lineH-offset,opts(tail));
   }
   lines.slice(1).forEach((s,i)=>block(d,s,sx,top+(lineH+margin)*(i+1),span,lineH,opts(s)));
   const line=top+full+u*.024;
   rect(c,tx,line,w-2*tx,u*.005,accent);
   rect(c,tx,line+u*.01,w-2*tx,u*.0019,accent);
   caption(tx,line+u*.039,w-2*tx,'right');
  }
 }
 // A small, stationary field sampled in the printing block's own coordinates.
 // Each grapheme has its own offset; a repeated sort carries the same chips.
 const papers=new Map();
 function inked(c,color,wear){
  wear=Math.round(100*wear)/100;
  if(!wear)return ()=>color;
  const key=color+'|'+wear;
  let tile=papers.get(key);
  if(!tile){
   tile=document.createElement('canvas');tile.width=tile.height=384;
   const p=tile.getContext('2d');rect(p,0,0,384,384,color);
   let state=18711;
   const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
   p.globalCompositeOperation='destination-out';p.fillStyle='#000';
   for(let i=0;i<14800;i++){
    const x=rand()*384,y=rand()*384,r=rand()**5;
    p.globalAlpha=wear*(.3+rand()*.7);
    p.fillRect(x,y,.5+r*(1+wear*1.6),.42+r*(.9+wear*1.8));
   }
   for(let i=0;i<148;i++){
    const x=rand()*384,y=rand()*384;
    p.globalAlpha=wear*(.4+rand()*.6);
    p.fillRect(x,y,rand()*1.4+.32,rand()*33+4);
   }
   if(papers.size>8)papers.clear();
   papers.set(key,tile);
  }
  const pattern=c.createPattern(tile,'repeat');
  return ch=>{
   let hash=0;
   for(const cp of ch)hash=31*hash+cp.codePointAt(0)|0;
   pattern.setTransform(new DOMMatrix().translate(hash*113%384,hash*43%384));
   return pattern;
  };
 }
 function wood(d){
  const {ctx:c,w,h,u,title,sub,ink,accent,index:k,a,b}=d;
  const z=scale(d),n=d.chars(title).length;
  const count=Math.max(1,Math.min(5,Math.ceil(n/(jp(title)?4:9)),Math.ceil(n/2)));
  const rows=rowsOf(d,title,Math.max(count,n>=3?k===0?2:3:1));
  const length=rows.length;
  const font=d.font==='sans-serif'?'Rockwell, "American Typewriter", Georgia, "Yu Mincho", serif':d.font;
  const weight=d.weight;
  const types=new Map(),black=inked(c,ink,b),color=inked(c,accent,b);
  c.save();c.font=weight+' 256px '+font;c.textBaseline='alphabetic';c.textAlign='left';
  if('letterSpacing' in c)c.letterSpacing='0px';
  function measure(s){
   if(types.has(s))return types.get(s);
   const m=c.measureText(s),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
   const glyph={s,w:Math.max(1,mw||m.width),top:m.actualBoundingBoxAscent||0,low:m.actualBoundingBoxDescent||0};
   types.set(s,glyph);return glyph;
  }
  const text=rows.map((r,i)=>{
   const glyphs=d.chars(r).map(measure);
   const top=Math.max(...glyphs.map(g=>g.top)),low=Math.max(...glyphs.map(g=>g.low));
   const width=glyphs.reduce((sum,g)=>sum+g.w,0);
   const strength=k===0?(i%2?-.38:.19):k===1?(i%2?-.65:.3):(.21-i*.16);
   return {glyphs,top,height:Math.max(1,top+low),factor:1+strength*a,width};
  });
  c.restore();
  const wide=Math.min(w*.94,w*(k===0?.82:.88)*z);
  const x=(w-wide)/2,margin=u*(k===0?.03:.022);
  const space=h*(sub?.714:.82)*z;
  const total=Math.min(space,wide*length*(jp(title)?1.34:1.6)/(Math.max(...rows.map(r=>d.chars(r).length))*.47));
  const mainH=length===1?total*(.62+.37*a):total;
  const span=(mainH-(length-1)*margin)/text.reduce((s,r)=>s+r.factor,0);
  let y=(h-mainH-(sub?u*.106:0))/2;
  if(k===1){
   rect(c,x,y-u*.021,wide,u*.009,ink);
   rect(c,x,y-u*.032,wide,u*.003,ink);
  }
  text.forEach(({glyphs,top,height,factor,width},i)=>{
   const indent=k===2?wide*(.08+.22*a)*(length===1?.5:i/(length-1)):0;
   const inset=k===1&&i%2?wide*(.06+.11*a):0;
   const rw=wide-indent-inset*2;
   const rh=span*factor,tracking=(k===1?8:5)+(1-a)*12;
   const multiplier=rw/(width+(glyphs.length-1)*tracking);
   const paint=(k===1&&i%2)||(k===2&&i===0)?color:black;
   let xx=x+indent+inset;
   for(const g of glyphs){
    if(g.s.trim()){
     const y0=y+rh*(top-g.top)/height,hh=rh*(g.top+g.low)/height;
     block(d,g.s,xx,y0,g.w*multiplier,hh,{font,weight,color:paint(g.s),stroke:jp(g.s)?5:9,join:'bevel'});
    }
    xx+=(g.w+tracking)*multiplier;
   }
   y+=rh+margin;
  });
  y-=margin;
  if(k===1||sub)rect(c,x,y+u*.016,wide,u*(k===1?.009:.004),ink);
  if(sub)d.fit(sub,x,y+u*.045,wide,u*.065,{font,weight:'700',tracking:.12,align:k===2?'right':'center'});
 }
 return {sign,edo,black,wood};
})();
function paintWayfinding(d){letterforms.sign(d)}
function paintEdo(d){letterforms.edo(d)}
function paintBlackletter(d){letterforms.black(d)}
function paintLetterpress(d){letterforms.wood(d)}
