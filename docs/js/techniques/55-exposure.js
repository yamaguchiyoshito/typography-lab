// 1276–1283: exposure and registration.
(()=>{
const specs=[
 ['回転露光','異なる角度で露光した字形を回転残像として重ねる。','露光枚数','回転幅'],
 ['スリット露光','帯ごとに露光時刻をずらして文字を記録する。','スリット間隔','時間差'],
 ['多重露光の焦点','中心位置を変えた文字を徐々に拡大し重ね合わせる。','焦点位置','拡大差'],
 ['閃光の分節','周期の異なる閃光の連続として字形を分節する。','閃光周期','残光比'],
 ['露光の軌道','文字の各測点から曲線状の露光軌跡を伸ばす。','軌道曲率','露光長'],
 ['像面の転写ずれ','重なる像面に少しずつ異なる位置で字形を転写する。','転写枚数','位置差'],
 ['露光の時間勾配','左右で異なる露光時間により残像の長さを変える。','勾配位置','露光長'],
 ['断続残像の列','一定間隔の離散残像を欠落のある列として構成する。','像の間隔','欠落率']
];
registerTechniques(specs.map((s,i)=>[1276+i,'文字の'+s[0],'露光・残像',s[1],s[2],s[3],'時間差のある複数の字形位置を露光として合成する。']),function(a,b,CX,CY){
 const i=mode-1276,n=3+Math.floor(a*10),D=fs*(.15+b*.85);
 ctx.save();
 switch(i){
 case 0:for(let j=0;j<n;j++){let f=j/(n-1)-.5;whole(CX,CY,1,f*b*.95+Math.sin(t)*.07,.28+(.4/n))}break;
 case 1:{let pitch=fs/(2+a*12);for(let p of pts){let k=Math.floor(p.y/pitch);ctx.globalAlpha=.85;dot(p.x+Math.sin(t+k*.7)*D,p.y,step*.49)}break}
 case 2:{let x=CX+(a-.5)*W*.3;for(let j=0;j<7;j++){let f=j/6;whole(x+(CX-x)*f,CY+D*f*.45,1+b*f*.85,0,.18+f*.2)}break}
 case 3:for(let p of pts){let f=.5+.5*Math.cos(p.x/fs*n+t*2);ctx.globalAlpha=.1+.85*Math.pow(f,1+(1-b)*9);dot(p.x,p.y,step*.53)}break;
 case 4:for(let j=0;j<pts.length;j+=3){let p=pts[j],f=Math.sin(p.x/fs*(1+a*6)+t);ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo(p.x+D*.5,p.y+D*f,p.x+D,p.y+D*f*.5);ctx.stroke()}break;
 case 5:for(let j=0;j<n;j++){let f=j/(n-1);whole(CX+Math.sin(j*2.1)*D*f,CY+Math.cos(j*2.1)*D*f,1,0,.45-f*.28)}break;
 case 6:for(let j=0;j<pts.length;j+=2){let p=pts[j],f=Math.max(.08,Math.min(1,(p.x/W-a+.5)));ctx.globalAlpha=.55;line(p.x,p.y,p.x,p.y+D*f);dot(p.x,p.y,step*.42)}break;
 case 7:{let gap=fs*(.2+a*.55);for(let j=-4;j<=4;j++){if(j!==0&&rand(j+85)<b*.85)continue;whole(CX+j*gap,CY+Math.sin(j+t)*D*.35,.75,0,j===0?.9:.12+(.3*(1-b)))}break}
 }
 ctx.restore();
});
})();

// Neutral source for studying typography and layout without a decorative effect.
registerTechniques([[1284,'文字の原形（無加工）','形態','書体そのものを表示し、文字組みとレイアウトの基準にする。','字形倍率','不透明度','文字マスクを加工せず描画する。']],function(a,b,CX,CY){whole(CX,CY,.5+a,0,.2+.8*b)});
