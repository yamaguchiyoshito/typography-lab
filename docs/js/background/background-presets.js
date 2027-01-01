// Independent background registry: stable IDs, palette-derived drawing, no external assets.
const backgroundGroups=[
 ['無地',[['plain','標準（無地）']]],
 ['光',[['spot','中央光'],['vignette','周辺減光'],['oblique','斜光'],['light-band','光の帯'],['backlight','逆光']]],
 ['色面',[['split','二分割'],['triptych','三分割'],['diagonal','斜め分割'],['asymmetric','非対称分割'],['local-plane','局所色面']]],
 ['素材',[['grain','微粒子'],['fiber','紙繊維'],['film','フィルムグレイン'],['sand','砂目'],['stain','インク染み']]],
 ['幾何',[['dots','ドット'],['grid','細線グリッド'],['rings','同心円'],['hatch','斜線'],['contours','等高線']]],
 ['空間',[['mist','霧'],['distant','遠景光'],['horizon','地平線'],['perspective','透視グリッド'],['depth','奥行きレイヤー']]],
 ['印刷',[['halftone','網点'],['riso','リソグラフ'],['paper-wear','紙のかすれ'],['misregister','版ずれ'],['scanlines','走査線']]],
 ['流体',[['smoke','煙霧'],['liquid','液体勾配'],['diffusion','色の浸透'],['ripples','波紋'],['interference','光の干渉']]],
 ['文字連動',[['projection','文字の投影'],['halo','文字周辺の発光'],['echo','輪郭の残響'],['repulsion','文字による粒子反発'],['oversize','拡大字形']]],
 ['Pop Art',popBackgroundRows],
 ...expandedBackgroundGroups,
 ['音響連動',musicBackgroundRows],['ジャケット色調',albumBackgroundRows]
];
const backgroundRows=backgroundGroups.flatMap(([group,rows])=>rows.map(([id,name,description])=>({id,name,group,description})));
const backgroundIds=backgroundRows.map(x=>x.id),backgroundResponsive=new Set(['projection','halo','echo','repulsion','oversize',...expandedResponsive]);
const backgroundAnimated=new Set(['light-band','mist','distant','film','scanlines','smoke','liquid','diffusion','ripples','interference','repulsion',...expandedAnimated,...musicBackgroundIds,...albumMovingIds]);
const backgroundDefault={id:'plain',strength:30,scale:100,motion:50};
function validBackground(id){return backgroundIds.includes(id)?id:'plain'}
function backgroundState(v={}){const n=(x,d,min,max)=>x===null||x===''||x===undefined||!Number.isFinite(Number(x))?d:Math.max(min,Math.min(max,Math.round(Number(x))));const state={id:validBackground(v.id),strength:n(v.strength,30,0,100),scale:n(v.scale,100,50,200),motion:n(v.motion,50,0,100)};if(musicBackgroundIds.has(state.id)&&musicSignalDecode(v.signal))state.signal=v.signal;if(albumBackgroundIds.has(state.id)&&albumToneDecode(v.tone))state.tone=v.tone;return state}
function backgroundFromParams(p){return backgroundState({id:p.get('background'),strength:p.get('bgStrength'),scale:p.get('bgScale'),motion:p.get('bgMotion'),signal:p.get('bgSignal'),tone:p.get('bgTone')})}
function backgroundParams(s){return s.id==='plain'&&s.strength===30&&s.scale===100&&s.motion===50?{}:{background:s.id,bgStrength:s.strength,bgScale:s.scale,bgMotion:s.motion,...(s.signal?{bgSignal:s.signal}:{}),...(s.tone?{bgTone:s.tone}:{})}}
function bgRGB(hex){const n=parseInt(hex.slice(1),16);return [n>>16&255,n>>8&255,n&255]}
function bgTint(base,fore,a){return 'rgb('+base.map((x,i)=>Math.round(x+(fore[i]-x)*Math.max(0,Math.min(1,a)))).join(',')+')'}
function paintBackground(c,w,h,state,fg,bg,time=0,seed=321,shape=null){
 const {id,strength,scale,motion}=state, a=strength/100,s=scale/100, ph=time*motion/50, R=bgRGB(bg),F=bgRGB(fg);
 const tint=k=>bgTint(R,F,k*a*.58),soft=k=>'rgba('+F.join(',')+','+(k*a*.55)+')',rng=n=>{let x=Math.sin(n*127.1+seed*19.19)*43758.5453;return x-Math.floor(x)};
 c.save();c.fillStyle=bg;c.fillRect(0,0,w,h);if(id==='plain'||!a){c.restore();return}
 c.scale(w/240,h/150);const W=240,H=150,CX=120,CY=75,T=Math.PI*2;
 const rect=(x,y,ww,hh,k)=>{c.fillStyle=tint(k);c.fillRect(x,y,ww,hh)};
 const line=(x,y,X,Y,k=.5,l=.5)=>{c.strokeStyle=soft(k);c.lineWidth=l;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
 const circle=(x,y,r,k=.6,l=.6)=>{c.strokeStyle=soft(k);c.lineWidth=l;c.beginPath();c.arc(x,y,r,0,T);c.stroke()};
 const dot=(x,y,r,k=.5)=>{c.fillStyle=soft(k);c.beginPath();c.arc(x,y,r,0,T);c.fill()};
 const radial=(x,y,r,k)=>{let g=c.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,soft(k));g.addColorStop(1,soft(0));c.fillStyle=g;c.fillRect(0,0,W,H)};
 const linear=(x,y,X,Y,stops)=>{let g=c.createLinearGradient(x,y,X,Y);for(const [p,k] of stops)g.addColorStop(p,tint(k));c.fillStyle=g;c.fillRect(0,0,W,H)};
 const poly=(pts,k)=>{c.fillStyle=tint(k);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
 const curve=(fn,k=.6,l=.7)=>{c.strokeStyle=soft(k);c.lineWidth=l;c.beginPath();for(let x=-10;x<=250;x+=3){let y=fn(x);x===-10?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()};
 const texture=(n,r,k)=>{for(let i=0;i<n;i++)dot(rng(i*3)*W,rng(i*3+1)*H,Math.max(.15,r*s*(.35+rng(i*3+2))),k*(.35+rng(i*7+5)*.65))};
 const silhouette=(x,y,zoom,opacity,blur=0)=>{c.save();c.globalAlpha=opacity*a*.6;c.filter=blur?'blur('+blur+'px)':'none';if(shape?.canvas)c.drawImage(shape.canvas,x+(1-zoom)*W/2,y+(1-zoom)*H/2,W*zoom,H*zoom);else{c.fillStyle=fg;c.font='bold 48px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Aa',CX+x,CY+y)}c.restore()};
 if(id.startsWith('pop-')){paintPopBackground(id,c,a,s,fg,bg);c.restore();return}
 switch(id){
 case 'spot':radial(CX,CY,130*s,.95);break;
 case 'vignette':{let g=c.createRadialGradient(CX,CY,35*s,CX,CY,120*s);g.addColorStop(0,tint(.75));g.addColorStop(1,bg);c.fillStyle=g;c.fillRect(0,0,W,H)}break;
 case 'oblique':linear(0,0,W*s,H*s,[[0,.95],[.53,.17],[1,0]]);break;
 case 'light-band':linear(0,H,240,0,[[0,0],[.22+Math.sin(ph)*.12,0],[.48+Math.sin(ph)*.12,.9],[.71+Math.sin(ph)*.12,0],[1,0]]);break;
 case 'backlight':radial(CX,CY+35,55*s,1);radial(CX,CY+35,120*s,.35);break;
 case 'split':rect(0,0,W*(.5+(s-1)*.19),H,.72);break;
 case 'triptych':{let width=W*(.24+.09*s);rect(0,0,width,H,.42);rect(W-width,0,width,H,.9)};break;
 case 'diagonal':poly([[0,0],[W*(.62+.16*s),0],[W*(.18+.11*s),H],[0,H]],.8);break;
 case 'asymmetric':rect(0,0,W*(.13+.11*s),H,.85);rect(W*(.9-.06*s),0,W*(.1+.06*s),H,.26);break;
 case 'local-plane':rect(W*.13,H*.18,W*Math.min(.8,.34*s),H*Math.min(.8,.64*s),.7);break;
 case 'grain':texture(3500,.4,.45);break;
 case 'fiber':for(let i=0;i<700;i++){let x=rng(i)*W,y=rng(i+1000)*H;line(x,y,x+(.8+rng(i+3000)*4)*s,y+(rng(i+4000)-.5)*2,.32,.18)}break;
 case 'film':texture(2600,.36,.5);for(let i=0;i<700;i++)dot(rng(i+Math.floor(ph*5)*997)*W,rng(i+173)*H,.4*s,.35);break;
 case 'sand':texture(1800,.8,.72);break;
 case 'stain':for(let i=0;i<13;i++)radial(rng(i)*W,rng(i+42)*H,(9+rng(i+84)*30)*s,.22);break;
 case 'dots':for(let y=6;y<H;y+=8*s)for(let x=6;x<W;x+=8*s)dot(x,y,.8*s,.62);break;
 case 'grid':for(let x=0;x<W;x+=12*s)line(x,0,x,H,.5);for(let y=0;y<H;y+=12*s)line(0,y,W,y,.5);break;
 case 'rings':for(let r=12*s;r<150;r+=12*s)circle(CX,CY,r,.55);break;
 case 'hatch':for(let x=-H;x<W;x+=8*s)line(x,H,x+H,0,.48,.45);break;
 case 'contours':for(let i=-5;i<15;i++)curve(x=>i*12*s+Math.sin(x/30/s+i*.25)*9*s+Math.sin(x/48)*5,.58);break;
 case 'mist':for(let i=0;i<6;i++)radial(30+i*39+Math.sin(ph+i)*15,90+Math.sin(i*2)*25,50*s,.33);break;
 case 'distant':radial(35+Math.sin(ph*.4)*15,98,43*s,.65);radial(180,60,25*s,.4);for(let i=0;i<20;i++)dot(rng(i)*W,80+rng(i+20)*35, .4+rng(i+40),.5);break;
 case 'horizon':linear(0,0,0,H,[[0,.15],[.65,0],[.68,.7],[1,.1]]);line(0,101,W,101,.5);break;
 case 'perspective':for(let x=-240;x<=480;x+=30*s)line(CX,59,x,H,.55);for(let y=7;y<91;y*=1.4)line(0,59+y,W,59+y,.55);break;
 case 'depth':for(let i=0;i<6;i++)poly([[0,75+i*11],[70,60+i*13],[165,86+i*9],[240,65+i*12],[240,75+i*11+18],[0,75+i*11+18]],.12+i*.12);break;
 case 'halftone':for(let y=0;y<H;y+=7*s)for(let x=0;x<W;x+=7*s)dot(x,y,(.35+2.1*x/W)*s,.72);break;
 case 'riso':rect(0,0,W*.43,H,.16);texture(4500,.28,.7);for(let y=0;y<H;y+=5*s)line(0,y,W,y,.13,.3);break;
 case 'paper-wear':for(let i=0;i<800;i++){let f=rng(i),x=rng(i+40)*W,y=rng(i+400)*H;if(x<18||x>222||y<13||y>137)dot(x,y,(.4+f*1.4)*s,.6)}break;
 case 'misregister':for(let y=10;y<H;y+=20*s)for(let x=10;x<W;x+=20*s){circle(x,y,4*s,.4);circle(x+2*s,y-1*s,4*s,.35)}break;
 case 'scanlines':for(let y=(ph*2)%(4*s);y<H;y+=4*s)line(0,y,W,y,.56,.7);break;
 case 'smoke':for(let i=0;i<8;i++)radial(20+i*28+Math.sin(ph+i)*12,72+Math.sin(i*.8+ph)*30,25*s,.52);break;
 case 'liquid':radial(50+Math.sin(ph)*20,25,100*s,.9);radial(190,120+Math.cos(ph)*20,120*s,.6);break;
 case 'diffusion':for(let i=0;i<9;i++)radial(120+Math.sin(i*5+ph*.3)*80,75+Math.cos(i*3+ph*.3)*45,22*s+i*3,.33);break;
 case 'ripples':for(let i=0;i<14;i++)circle(150,82,Math.max(.1,(i*10*s+ph*5)%(140*s)),.65,1);break;
 case 'interference':for(let i=-6;i<15;i++)curve(x=>i*10*s+Math.sin(x/23/s+ph)*9+Math.sin(x/12+ph*.8+i*.34)*4,.6,.85);break;
 case 'projection':silhouette(12*s,12*s,1,.8,2*s);break;
 case 'halo':silhouette(0,0,1,1,5*s);break;
 case 'echo':for(let i=1;i<=4;i++)silhouette(0,0,1+i*.12*s,.36,0);break;
 case 'repulsion':{const b=shape?.bounds??{x:70,y:51,w:100,h:48};for(let i=0;i<410;i++){let x=rng(i*2)*W,y=rng(i*2+1)*H,dx=(x-b.x-b.w/2)/Math.max(10,b.w*.62),dy=(y-b.y-b.h/2)/Math.max(10,b.h*.72),d=Math.hypot(dx,dy);if(d>.95){let drift=Math.sin(ph+i)*s;dot(x+drift,y,.45*s,.55)}}break}
 case 'oversize':silhouette(-35,10,2.6*s,.65);break;
 default:if(albumBackgroundIds.has(id))paintAlbumBackground(id,{c,W,H,a,s,seed,fg,bg,...(motion?{time:ph/albumRound}:{})},state.tone);else if(musicBackgroundIds.has(id))paintMusicBackground(id,{c,W,H,CX,CY,T,a,s,ph,seed,fg,bg,tint,soft,rng,rect,line,circle,dot,radial,linear,poly,curve},state.signal);else paintExpandedBackground(id,{c,W,H,CX,CY,T,a,s,ph,seed,fg,bg,tint,soft,rng,rect,line,circle,dot,radial,linear,poly,curve,silhouette,shape});
 }
 c.restore();
}
// A single compact picker used on both pages; only the selected thumbnail is
// drawn until the popover is opened.
function mountBackgroundPicker(root,{getColors,onChange,initial=backgroundDefault,inline=false}){
 let state=backgroundState(initial),recommendations=[];
 root.innerHTML='<button type="button" class="background-trigger" aria-expanded="false"><canvas width="54" height="34" aria-hidden="true"></canvas><span></span><span aria-hidden="true">⌄</span></button><div class="background-panel" hidden><div class="background-panel-top"><strong>背景表現</strong><button type="button" class="background-close" aria-label="閉じる">×</button></div><div class="background-options"></div><div class="background-sliders"></div></div>';
 const trigger=root.querySelector('.background-trigger'),panel=root.querySelector('.background-panel'),options=root.querySelector('.background-options'),sliders=root.querySelector('.background-sliders');
 const draw=(cv,id)=>{const [f,b]=getColors(),key=JSON.stringify([id,state.strength,state.scale,state.motion,state.signal,state.tone,f,b]);if(cv.dataset.previewKey===key)return;paintBackground(cv.getContext('2d'),cv.width,cv.height,{...state,id},f,b,.7,321);cv.dataset.previewKey=key};
 function sync(){trigger.querySelector('span').textContent=backgroundRows.find(x=>x.id===state.id).name;trigger.setAttribute('aria-label','背景：'+trigger.querySelector('span').textContent);draw(trigger.querySelector('canvas'),state.id);for(const b of options.querySelectorAll('button')){b.setAttribute('aria-pressed',String(b.dataset.id===state.id));if(!panel.hidden)draw(b.querySelector('canvas'),b.dataset.id)}for(const el of sliders.querySelectorAll('input')){el.value=state[el.dataset.field];el.nextElementSibling.textContent=el.value+'%';el.disabled=state.id==='plain'||el.dataset.field==='motion'&&!backgroundAnimated.has(state.id)}}
 function set(v,notify=false){state=backgroundState(v);sync();if(notify)onChange({...state})}
 function close(focus=false){panel.hidden=true;trigger.setAttribute('aria-expanded','false');if(focus)trigger.focus()}
 function open(){if(!options.children.length){for(const [group,rows] of [...(recommendations.length?[['Art Direction',recommendations.map(id=>[id,backgroundRows.find(r=>r.id===id).name])]]:[]),...backgroundGroups.map(([group,rows])=>[group,rows.filter(([id])=>!recommendations.includes(id))])]){if(!rows.length)continue;const h=document.createElement('h4');h.textContent=group;const grid=document.createElement('div');grid.className='background-grid';for(const [id,name] of rows){const b=document.createElement('button');b.type='button';b.dataset.id=id;const cv=document.createElement('canvas');cv.width=144;cv.height=90;cv.setAttribute('aria-hidden','true');const label=document.createElement('span');label.textContent=name;b.append(cv,label);b.onclick=()=>set({...state,id},true);grid.append(b)}options.append(h,grid)}}panel.hidden=false;trigger.setAttribute('aria-expanded','true');sync()}
 for(const [field,label,min,max] of [['strength','強度',0,100],['scale','スケール',50,200],['motion','動き',0,100]]){const l=document.createElement('label'),input=document.createElement('input'),v=document.createElement('output');l.append(document.createTextNode(label),input,v);input.type='range';input.min=min;input.max=max;input.dataset.field=field;input.oninput=()=>set({...state,[field]:Number(input.value)},true);sliders.append(l)}
 trigger.onclick=()=>panel.hidden?open():close();root.querySelector('.background-close').onclick=()=>close(true);
 document.addEventListener('pointerdown',e=>{if(!inline&&!panel.hidden&&!root.contains(e.target))close()});document.addEventListener('keydown',e=>{if(!inline&&e.key==='Escape'&&!panel.hidden){e.preventDefault();close(true)}});
 function recommend(ids=[]){const next=[...new Set(ids)].filter(id=>backgroundIds.includes(id));if(next.join('|')===recommendations.join('|'))return;recommendations=next;options.replaceChildren();if(!panel.hidden)open()}
 sync();return {get:()=>({...state}),set,refresh:sync,close,open,recommend};
}
