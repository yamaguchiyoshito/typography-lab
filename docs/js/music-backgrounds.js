// Coarse, non-reconstructive audio features only: energy, 8 bands, centroid,
// onset and smoothed memory. A small quantized snapshot makes sharing portable.
const musicBackgroundRows=[
 ['music-resonance','共鳴波紋','低域と音量で波紋が広がる。'],
 ['music-terrain','周波数地形','帯域の分布を重なった地形線へ変換。'],
 ['music-gradient','音響勾配','低・中・高域が色面の重心を変える。'],
 ['music-rhythm-grid','リズム格子','音の立ち上がりで格子の間隔が変わる。'],
 ['music-fog','音響霧','音量と帯域密度が光の霧を形成する。'],
 ['music-particles','音の粒子','帯域のエネルギーで粒の密度と大きさが変化。'],
 ['music-interference','音響干渉','低域と高域の周期が交差する。'],
 ['music-flow','音響流線','帯域と重心で流線の方向が変わる。'],
 ['music-silence','静寂の場','静けさに連れて余白が広がる。'],
 ['music-memory','音の残響','平滑化された過去の音響情報を層にする。']
];
const musicBackgroundIds=new Set(musicBackgroundRows.map(r=>r[0]));
const musicClamp=v=>Math.max(0,Math.min(1,Number.isFinite(+v)?+v:0));
function musicSignalEncode(s){
 const v=[s.energy,s.centroid,s.onset,s.memory,...(s.bands||[]).slice(0,8)];
 if(v.length!==12)return '';
 return 'v1.'+v.map(x=>Math.round(musicClamp(x)*100)).join('.')+'.'+Math.max(0,Math.min(9999,Math.round(Number(s.phase)||0)));
}
function musicSignalDecode(token){
 if(typeof token!=='string'||!/^v1(?:\.\d{1,3}){12}\.\d{1,4}$/.test(token))return null;
 const v=token.split('.').slice(1).map(Number);if(v.slice(0,12).some(x=>x>100))return null;
 return {energy:v[0]/100,centroid:v[1]/100,onset:v[2]/100,memory:v[3]/100,bands:v.slice(4,12).map(x=>x/100),phase:v[12]};
}
const musicSilentSignal=musicSignalEncode({energy:0,centroid:0,onset:0,memory:0,bands:Array(8).fill(0),phase:0});
const musicPreviewSignal=musicSignalEncode({energy:.56,centroid:.42,onset:.38,memory:.48,bands:[.72,.59,.43,.62,.31,.48,.25,.16],phase:17});
function paintMusicBackground(id,o,token){
 const {c,W,H,CX,CY,T,a,s,ph,seed,fg,bg,tint,soft,rng,rect,line,circle,dot,radial,linear,poly,curve}=o;
 const f=musicSignalDecode(token)||musicSignalDecode(musicPreviewSignal);
 const B=f.bands,e=f.energy,L=(B[0]+B[1])/2,M=(B[2]+B[3]+B[4])/3,U=(B[5]+B[6]+B[7])/3;
 const time=f.phase*.1+ph,impact=f.onset,cent=f.centroid,mem=f.memory;
 // Keep the foreground dominant. No full-frame flashes or abrupt inversion.
 switch(id){
 case 'music-resonance':
   for(let i=0;i<14;i++){const r=(i+1)*(6+L*5)*s+(time*5%7);circle(CX,CY,r,(.11+e*.8)*(1-i/18),.4+L*.55)}
   radial(CX,CY,(20+e*44)*s,.23+L*.27);break;
 case 'music-terrain':
   for(let row=0;row<10;row++){const pts=[];for(let j=0;j<8;j++)pts.push([j*W/7,22+row*14-B[j]*(9+row*1.4)*s+Math.sin(j*.8+time*.2+row*.4)*3]);c.strokeStyle=soft(.2+e*.55);c.lineWidth=.45+row*.055;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
   break;
 case 'music-gradient':
   radial(W*(.18+cent*.18),H*.28,(58+L*70)*s,.16+L*.75);radial(W*.72,H*.72,(50+M*75)*s,.1+M*.63);radial(W*.87,H*.13,(25+U*75)*s,.1+U*.55);
   break;
 case 'music-rhythm-grid':{
   const step=(8+L*12)*s;
   for(let y=0;y<H+step;y+=step)for(let x=0;x<W+step;x+=step){const j=Math.floor(x/step)%8,r=(.55+impact*2+B[j]*1.8)*s;dot(x+(Math.floor(y/step)%2)*step*.3,y,r,.22+e*.55)}
   for(let k=0;k<8;k++)line(k*W/7,0,k*W/7,H,.08+B[k]*.25,.35);break}
 case 'music-fog':
   for(let i=0;i<12;i++){const b=B[i%8];radial(rng(i*3)*W+Math.sin(time*.24+i)*9,rng(i*3+1)*H,(17+b*46+mem*17)*s,.07+b*.3+e*.1)}
   break;
 case 'music-particles':
   for(let i=0;i<220;i++){const b=B[i%8],chance=.08+b*.75+e*.14;if(rng(i*7)>chance)continue;const x=(rng(i*7+1)*W+Math.sin(time*.4+i)*s*4+W)%W,y=(rng(i*7+2)*H-time*(.5+b)*2+H*100)%H;dot(x,y,(.24+rng(i*7+3)*(.65+b*1.7))*s,.15+b*.65)}
   break;
 case 'music-interference':
   for(let i=-3;i<13;i++)curve(x=>i*12*s+Math.sin(x/(16+L*23)+time*.7+i*.31)*(2+L*13)+Math.sin(x/(7+U*12)-time*.43+i*.67)*(2+U*8),.17+e*.64,.35+M*.4);
   break;
 case 'music-flow':
   for(let i=0;i<22;i++)curve(x=>-12+i*8+ Math.sin(x/(28+M*28)+time*.16+i*.25)*(3+B[i%8]*15)+x*(cent-.5)*.15,.12+e*.55,.4+B[i%8]*.35);
   break;
 case 'music-silence':{
   const openness=1-e;const n=4+Math.round(e*14);
   for(let i=0;i<n;i++){const p=(i+1)/(n+1),x=p*W;const r=(5+e*28)*s;if(Math.abs(x-CX)>W*(.12+openness*.24))circle(x,CY,r,.09+e*.45,.4)}
   line(0,H*.88,W*(.12+e*.56),H*.88,.12+e*.52,.45);break}
 case 'music-memory':
   for(let i=0;i<12;i++){const q=i/11,b=B[i%8],height=(4+mem*23+b*9)*s;poly([[0,H-q*H*.9],[W*.34,H-q*H*.9-height*.7],[W*.7,H-q*H*.9-height],[W,H-q*H*.9-height*.35],[W,H-q*H*.9+2],[0,H-q*H*.9+2]],(.08+mem*.36)*(1-q*.4))}
   break;
 }
}
