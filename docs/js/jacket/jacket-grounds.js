'use strict';
// The ground of a page with a jacket. A wallpaper knows neither the picture nor
// the type; these are built from both: they start at an edge of the picture, run
// along the axis to the type, and take their colours from the jacket, at nearly
// the lightness of the paper. One form each, and never in front of the picture.
const jacketLab=c=>{
 const [r,g,b]=c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s];
};
const jacketUnlab=([L,a,b])=>{
 const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
 return [4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>Math.round(255*Math.max(0,Math.min(1,v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))));
};
const jacketGroundSheet=typeof document==='undefined'?null:document.createElement('canvas').getContext('2d');
let jacketNoise=null;
// Fine grain keeps long gradients from showing steps and gives flat paper a skin.
function jacketGrain(c,w,h,amount,light){
 if(!jacketNoise){
  jacketNoise=document.createElement('canvas');jacketNoise.width=jacketNoise.height=512;
  const g=jacketNoise.getContext('2d'),d=g.createImageData(512,512);let x=2463534242;
  for(let i=0;i<d.data.length;i+=4){x^=x<<13;x^=x>>>17;x^=x<<5;const v=(x>>>0)/4294967296;d.data[i]=d.data[i+1]=d.data[i+2]=v<.5?0:255;d.data[i+3]=Math.abs(v-.5)*2*255}
  g.putImageData(d,0,0);
 }
 // Whole pixels: a grain between two sizes shows a weave.
 const k=Math.max(1,Math.round(Math.min(w,h)/1000));c.save();c.imageSmoothingEnabled=false;c.globalAlpha=amount*(light?1:.8);const p=c.createPattern(jacketNoise,'repeat');p.setTransform(new DOMMatrix().scale(k));c.fillStyle=p;c.fillRect(0,0,w,h);c.restore();
}

function paintJacketGround(c,id,plan,{seed,tone,caption,ink:fore,ground,w,h}){
 const r=k=>{const x=Math.sin(seed*7.1713+k*41.77+3)*24634.6345;return x-Math.floor(x)},pick=(k,...list)=>list[Math.floor(r(k)*list.length)];
 const u=Math.min(w,h),base=jacketLab(bgRGB(ground)),type=jacketLight(fore),up=base[0]<.55?1:-1,light=up<0;
 const clear=v=>{const l=jacketLight(jacketHex(...v));return (Math.max(l,type)+.05)/(Math.min(l,type)+.05)},least=Math.min(4.6,clear(bgRGB(ground))*.94);
 // Back towards the paper until small type stays legible on it.
 const safe=lab=>{for(let q=0;q<=1;q+=.1){const v=jacketUnlab(lab.map((x,i)=>x+(base[i]-x)*q));if(clear(v)>=least)return 'rgb('+v.join()+')'}return ground};
 // A darker paper of the same colour, or a lighter one in the dark.
 const shade=k=>safe([base[0]+up*k,base[1]*(1+k*2),base[2]*(1+k*2)]);
 // A hairline may be stronger than a plane: little of it lies under a letter.
 const thin=k=>'rgb('+jacketUnlab([Math.max(.08,Math.min(.97,base[0]+up*k)),base[1]*1.3,base[2]*1.3]).join()+')';
 // Hues of the jacket which the paper does not have yet, at its lightness. A
 // coloured paper takes only its neighbours, and a dark one no yellow: it turns
 // to mud there.
 const turn=(a,b)=>Math.abs((a-b+540)%360-180),angle=l=>(Math.atan2(l[2],l[1])*180/Math.PI+360)%360,rich=Math.hypot(base[1],base[2])>.045;
 const goes=l=>(!rich||turn(angle(l),angle(base))<48)&&(light||turn(angle(l),92)>42||rich&&turn(angle(l),angle(base))<25);
 const own=(albumToneDecode(tone)?.entries||[]).map(e=>({...e,lab:jacketLab(e.color)})),hues=[...own].sort((a,b)=>Math.hypot(b.lab[1],b.lab[2])*Math.sqrt(b.weight)-Math.hypot(a.lab[1],a.lab[2])*Math.sqrt(a.weight)).filter(e=>Math.hypot(e.lab[1],e.lab[2])>.04&&Math.hypot(e.lab[1]-base[1],e.lab[2]-base[2])>.035&&goes(e.lab));
 const hue=(lab,k,most=light?.055:.06)=>{const C=Math.hypot(lab[1],lab[2])||1,q=rich?Math.hypot(base[1],base[2])/C:Math.min(1,most/C);return [base[0]+up*k,...[1,2].map(i=>rich?(lab[i]*q+base[i])/2:lab[i]*q)]};
 const other=(n,k)=>hues.length?safe(hue(hues[n%Math.min(3,hues.length)].lab,k)):shade(k+.02);
 const tint=(k,n=0)=>r(20+n)<.55?other(Math.floor(r(30+n)*3),k*.6):shade(k);
 // Where no picture stands, the light falls from about a corner.
 const pics=plan.pictures.length?plan.pictures:[{x:w*pick(40,.08,.72),y:h*pick(41,.08,.68),w:u*.2,h:u*.2}],spread=pics.length>3&&Math.max(...pics.map(p=>p.y))-Math.min(...pics.map(p=>p.y))>h*.5&&Math.max(...pics.map(p=>p.x))-Math.min(...pics.map(p=>p.x))>w*.5;
 const x0=Math.min(...pics.map(p=>p.x)),y0=Math.min(...pics.map(p=>p.y)),box={x:x0,y:y0,w:Math.max(...pics.map(p=>p.x+p.w))-x0,h:Math.max(...pics.map(p=>p.y+p.h))-y0};
 const P=spread?pics[0]:box,T=plan.type||{x:0,y:0,w,h},px=P.x+P.w/2,py=P.y+P.h/2,tx=T.x+T.w/2,ty=T.y+T.h/2;
 // The axis from the picture to the type, and its direction.
 const across=Math.abs(tx-px)/w>=Math.abs(ty-py)/h,to=across?(tx>=px?1:-1):(ty>=py?1:-1),length=across?w:h;
 const near=across?(to>0?P.x+P.w:P.x):(to>0?P.y+P.h:P.y);
 // A slice of the page, from and to measured along the axis.
 const slice=(a,b,fill)=>{const lo=Math.round(Math.min(a,b)),hi=Math.round(Math.max(a,b));c.fillStyle=fill;if(across)c.fillRect(lo,0,hi-lo,h);else c.fillRect(0,lo,w,hi-lo)};
 const end=to>0?length:0,line=Math.max(.6,u*.0016);
 const ramp=(x,y,X,Y,stops)=>{const g=c.createLinearGradient(x,y,X,Y);for(const [q,col] of stops)g.addColorStop(q,col);c.fillStyle=g;c.fillRect(0,0,w,h)};
 const ease=(from,into,n=8)=>Array.from({length:n+1},(_,i)=>{const q=i/n,t=q*q*(3-2*q);return [q,safe(from.map((v,k)=>v+(into[k]-v)*t))]});
 const soft=(draw,blur)=>{const g=jacketGroundSheet,k=Math.min(1,480/Math.max(w,h));g.canvas.width=Math.ceil(w*k);g.canvas.height=Math.ceil(h*k);g.setTransform(k,0,0,k,0,0);g.filter='blur('+Math.max(.5,blur*k)+'px)';draw(g);g.filter='none';c.save();c.imageSmoothingQuality='high';c.drawImage(g.canvas,0,0,w,h);c.restore()};
 const rgba=(col,a)=>col.startsWith('#')?'rgba('+bgRGB(col).join()+','+a+')':col.replace('rgb(','rgba(').replace(')',','+a+')');
 let skin=.022;
 c.save();
 // Lines and dots leave room for the small type.
 if(caption&&/echo|orbit|marks|staff|dots/.test(id)){
  const n=plan.caption,wide=Math.min(n.max,n.size*Array.from(caption).reduce((a,v)=>a+(v>'\u2e80'?1:.6),0)),pad=n.size*.6,x=n.align==='right'?n.x-wide:n.align==='center'?n.x-wide/2:n.x;
  c.beginPath();c.rect(0,0,w,h);for(const at of plan.types?[x,w-x-wide]:[x])c.rect(at-pad,n.y-n.size*1.1-pad*.6,wide+pad*2,n.size*1.4+pad*1.2);c.clip('evenodd');
 }
 switch(id.slice(7)){
 case 'grain':ramp(0,0,w,h,ease([base[0]-up*.008,base[1],base[2]],[base[0]+up*.022,base[1],base[2]]));skin=.05;break;
 case 'fold':{
  const nx=w>h*1.5?pick(2,3,4):2,ny=h>w*1.5?pick(3,3,4):2;
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
   const x=w*i/nx,y=h*j/ny,ww=w/nx,hh=h/ny,k=((i+j)%2?.030:.006)+r(40+i*5+j)*.010,g=c.createLinearGradient(x,y,x+ww,y+hh*.35);
   g.addColorStop(0,shade(k+.014));g.addColorStop(.16,shade(k));g.addColorStop(.9,shade(k*.6));g.addColorStop(1,shade(0));c.fillStyle=g;c.fillRect(x,y,ww+1,hh+1);
  }
  skin=.035;break}
 case 'window':{
  // On paper the room is darker than the light; in the dark the light is all.
  const room=shade(light?.06:0),pane=light?ground:tint(.085),lean=pick(2,-.42,.42,.6),cols=pick(3,2,3),rows=3,ww=w*pick(4,.34,.46)/cols,hh=h*.34;
  c.fillStyle=room;c.fillRect(0,0,w,h);
  soft(g=>{g.fillStyle=pane;const X=(across?near+to*w*.30:w*.5)-ww*cols/2,Y=-h*.06;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=X+i*ww*1.09,y=Y+j*hh*1.07,at=v=>x+(v-h/2)*lean;g.beginPath();g.moveTo(at(y),y);g.lineTo(at(y)+ww,y);g.lineTo(at(y+hh)+ww,y+hh);g.lineTo(at(y+hh),y+hh);g.fill()}},u*.011);
  break}
 case 'glow':{
  const list=(hues.length?hues:own.filter(e=>goes(e.lab))).slice(0,4);
  if(!list.length)list.push({x:.5,y:.5,spread:.6,lab:[0,base[1],base[2]],lift:.05});
  list.forEach((e,i)=>{const x=P.x+P.w*(.5+((e.x??.5)-.5)*1.5),y=P.y+P.h*(.5+((e.y??.5)-.5)*1.5),R=Math.hypot(w,h)*(.34+.30*(e.spread??.4)+.08*i),col=safe(hue(e.lab,e.lift||.018,light?.075:.085)),g=c.createRadialGradient(x,y,0,x,y,R);
   for(let q=0;q<=8;q++){const t=q/8;g.addColorStop(t,rgba(col,(.5+.5*Math.cos(Math.PI*t))*.85))}c.fillStyle=g;c.fillRect(0,0,w,h)});
  break}
 case 'dusk':{const far=hues.length?hue(hues[Math.floor(r(2)*Math.min(3,hues.length))].lab,.045,light?.085:.09):[base[0]+up*.09,base[1],base[2]],a=ease(base,far),b=pick(3,false,true)?a:ease(far,base);if(across)ramp(to>0?0:w,0,to>0?w:0,h*.25,b);else ramp(0,to>0?0:h,w*.25,to>0?h:0,b);break}
 case 'plane':{const at=pick(2,near,across?px:py,near);r(3)<.5?slice(at,end,tint(.075)):slice(length-end,at,tint(.075));break}
 case 'band':{const k=pick(2,1,.618,.382),size=(across?P.h:P.w)*k,at=(across?P.y:P.x)+((across?P.h:P.w)-size)*pick(3,.5,1,0);c.fillStyle=tint(.08);if(across)c.fillRect(0,Math.round(at),w,Math.round(size));else c.fillRect(Math.round(at),0,Math.round(size),h);break}
 case 'sun':{const R=u*pick(2,.42,.6,.85),x=pick(3,px,across?near:P.x,across?near+to*R*.5:px),y=pick(4,py,P.y,P.y+P.h);c.fillStyle=tint(.085);c.beginPath();c.arc(x,y,R,0,Math.PI*2);c.fill();break}
 case 'slant':{
  const X=to>0===across?P.x+P.w:P.x,Y=P.y+P.h,top=r(2)<.5,ex=across?(to>0?w:0):(r(3)<.5?w:0),ey=top?0:h,dx=ex-X,dy=ey-Y,far=Math.hypot(w,h)*2/Math.max(1,Math.hypot(dx,dy));
  c.beginPath();c.moveTo(X-dx*far,Y-dy*far);c.lineTo(X+dx*far,Y+dy*far);c.lineTo(X+dx*far+dy*far,Y+dy*far-dx*far);c.lineTo(X-dx*far+dy*far,Y-dy*far-dx*far);c.closePath();c.fillStyle=tint(.075);c.fill();break}
 case 'steps':{const n=pick(2,5,7,9),q=pick(3,1,.78,1.3),sum=Array.from({length:n},(_,i)=>q**i).reduce((a,b)=>a+b,0),into=hues.length&&r(4)<.6?hue(hues[0].lab,.085,.08):[base[0]+up*.12,base[1],base[2]];let at=near;for(let i=0;i<n;i++){const next=at+(end-near)*q**i/sum;slice(at,next,safe(base.map((v,k)=>v+(into[k]-v)*(i+1)/n)));at=next}break}
 case 'stripe':{const list=own.slice(0,6),sum=list.reduce((a,e)=>a+Math.sqrt(e.weight),0)||1,span=pick(2,1,.5),start=r(3)<.5?0:1-span;let at=start*length;list.forEach((e,i)=>{const next=at+length*span*Math.sqrt(e.weight)/sum;slice(at,next,goes(e.lab)?safe(hue(e.lab,.012+.05*(i%2),light?.032:.045)):shade(.015+.055*(i%2)));at=next});break}
 case 'echo':{let d=u*.022;c.lineWidth=line;c.strokeStyle=thin(.26);for(let i=0;i<16&&d<Math.max(w,h);i++){c.globalAlpha=Math.max(.12,.95-i*.085);c.strokeRect(P.x-d,P.y-d,P.w+d*2,P.h+d*2);d+=u*.022*1.22**(i+1)}break}
 case 'orbit':{let R=Math.hypot(P.w,P.h)/2*1.03;c.lineWidth=line;c.strokeStyle=thin(.26);for(let i=0;i<14;i++){c.globalAlpha=Math.max(.14,.95-i*.08);c.beginPath();c.arc(px,py,R,0,Math.PI*2);c.stroke();R+=u*.030*1.2**i}break}
 case 'marks':{const n=pick(2,2,3),s=Math.max(u*.16,Math.min(P.w,P.h)/n),a=u*.011;c.strokeStyle=thin(.42);c.lineWidth=line;c.beginPath();for(let x=P.x%s-s;x<w+s;x+=s)for(let y=P.y%s-s;y<h+s;y+=s){c.moveTo(x-a,y);c.lineTo(x+a,y);c.moveTo(x,y-a);c.lineTo(x,y+a)}c.stroke();break}
 case 'staff':{const n=pick(2,8,12,16),s=Math.max(u*.03,P.h/n);c.strokeStyle=thin(.17);c.lineWidth=line;c.beginPath();const a=across?(to>0?near:0):0,b=across?(to>0?w:near):w,from=across?P.y:to>0?near:0,until=across?P.y+P.h:to>0?h:near;for(let y=from;y<=until+1;y+=s){c.moveTo(a,y);c.lineTo(b,y)}c.stroke();break}
 case 'dots':{
  const s=u*pick(2,.016,.022,.03),corner=pick(3,0,1),X=across?end:(corner?w:0),Y=across?(corner?h:0):end,reach=Math.hypot(w,h)*.72;c.fillStyle=tint(.13);c.beginPath();
  for(let j=-1;j<h/s*2+1;j++)for(let i=-1;i<w/s+1;i++){const x=(i+(j%2)*.5)*s,y=j*s/2,q=1-Math.hypot(x-X,y-Y)/reach;if(q<=.04)continue;const R=s*.36*q**.8;c.moveTo(x+R,y);c.arc(x,y,R,0,Math.PI*2)}c.fill();break}
 case 'tiles':{
  const s=Math.max(u*.12,Math.min(P.w,P.h)/2),n=Math.ceil((across?h:w)/s)+1,cols=[shade(.055),tint(.10,1),tint(.085,2)],first=across?P.y%s-s:P.x%s-s;
  for(let i=0;i<n+1;i++){const x=across?(to>0?w-s:0):first+i*s,y=across?first+i*s:(to>0?h-s:0),turn=Math.floor(r(50+i)*5);c.fillStyle=cols[i%3];if(turn>3){c.fillRect(x,y,s,s);continue}const cx=x+(turn%2?s:0),cy=y+(turn>1?s:0);c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,s,[0,.5,1.5,1][turn]*Math.PI,[.5,1,2,1.5][turn]*Math.PI);c.closePath();c.fill()}
  break}
 case 'cast':{
  const sx=across?to:(r(2)<.5?1:-1),d=u*pick(3,.5,.75,1);for(const p of pics)soft(g=>{const x=sx>0?p.x+p.w:p.x,o=sx>0?p.x:p.x+p.w,gr=g.createLinearGradient(x,0,x+sx*d,d*.55),col=safe([base[0]-.10,base[1],base[2]]);gr.addColorStop(0,rgba(col,1));gr.addColorStop(.45,rgba(col,.5));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.beginPath();g.moveTo(x,p.y+u*.006);g.lineTo(x+sx*d,p.y+d*.55);g.lineTo(x+sx*d,p.y+p.h+d*.55);g.lineTo(o+sx*d,p.y+p.h+d*.55);g.lineTo(o+sx*u*.006,p.y+p.h);g.lineTo(x,p.y+p.h);g.fill()},u*.014);break}
 case 'shelf':{
  const y=P.y+P.h,table=tint(.07);c.fillStyle=table;c.fillRect(0,y,w,h-y);
  const g=c.createLinearGradient(0,y,0,h);g.addColorStop(0,rgba(shade(.13),.9));g.addColorStop(Math.min(.9,.16),rgba(shade(.13),0));
  c.save();c.beginPath();for(const p of pics)c.rect(p.x-u*.01,y,p.w+u*.02,h-y);c.clip();c.fillStyle=g;c.fillRect(0,y,w,h-y);c.restore();break}
 }
 c.restore();jacketGrain(c,w,h,skin,light);
}
