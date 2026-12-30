// 1268–1275: textile-like structures.
(()=>{
const specs=[
 ['経糸の浮き沈み','長い縦糸と横糸を交互の重なりとして描く。','糸間隔','浮き沈み'],
 ['編み目の連鎖','字形の点を隣接するループに置換する。','編み幅','ループの高さ'],
 ['斜文織の綾','斜め方向に連続する浮き糸を抽出する。','綾周期','糸の太さ'],
 ['房糸の垂下','輪郭の下端から異なる長さの房糸を垂らす。','房の密度','房の長さ'],
 ['刺繍の渡り糸','字形の近傍点を斜めの縫い目で結ぶ。','縫い間隔','渡り幅'],
 ['結び目の配列','字形を大小の交差した結び目で構成する。','結び間隔','結びの大きさ'],
 ['折り畳む布目','周期的な折り目で字形を圧縮し陰影を与える。','折り数','折り深さ'],
 ['縫い合わせの継ぎ目','水平の継ぎ目の両側で文字をずらし、縫って接続する。','継ぎ目位置','ずれ幅']
];
registerTechniques(specs.map((s,i)=>[1268+i,'文字の'+s[0],'織り・編み',s[1],s[2],s[3],'糸の交差・縫合・折りから字形を再構成する。']),function(a,b,CX,CY){
 const i=mode-1268,n=2+Math.floor(a*8),pitch=Math.max(step,Math.round(fs/(3+a*12)/step)*step),D=fs*(.08+b*.55);
 ctx.save();
 switch(i){
 case 0:for(let p of pts){let x=Math.floor(p.x/pitch),y=Math.floor(p.y/pitch);ctx.globalAlpha=(x+y)%2?.95:.4;ctx.lineWidth=step*(.2+b*.65);if((x+y)%2)line(p.x,p.y-step,p.x,p.y+step);else line(p.x-step,p.y,p.x+step,p.y)}break;
 case 1:for(let j=0;j<pts.length;j+=n){let p=pts[j];ctx.beginPath();ctx.ellipse(p.x,p.y,step*.95,step*(.7+b*2.6),.2,0,TAU);ctx.stroke()}break;
 case 2:for(let p of pts){let f=(Math.floor(p.x/step)+Math.floor(p.y/step))%n;ctx.globalAlpha=f<Math.ceil(n/2)?1:.28;ctx.lineWidth=.5+b*step*.8;line(p.x-step*.6,p.y+step*.6,p.x+step*.6,p.y-step*.6)}break;
 case 3:whole(CX,CY,1,0,.7);for(let j=0;j<edges.length;j+=n){let p=edges[j];if(p.y<CY)continue;ctx.globalAlpha=.55;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo(p.x+Math.sin(j+t)*D*.35,p.y+D*.4,p.x+Math.sin(j+t)*D*.5,p.y+D*(.4+rand(j)));ctx.stroke()}break;
 case 4:for(let j=0;j<pts.length;j+=n){let p=pts[j],l=step*(.7+b*3);ctx.lineWidth=step*.65;line(p.x-l,p.y+l*.5,p.x+l,p.y-l*.5);ctx.globalAlpha=.5+.5*rand(j)}break;
 case 5:for(let j=0;j<pts.length;j+=n*2){let p=pts[j],r=step*(.7+b*1.7);for(let k of [-1,1]){ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.42,k*Math.PI/4,0,TAU);ctx.stroke()}}break;
 case 6:for(let p of pts){let f=Math.sin((p.x-CX)/fs*n);ctx.globalAlpha=.35+.65*(f+1)/2;dot(p.x+f*D*.4,p.y+Math.cos((p.x-CX)/fs*n)*D*.2,step*.49)}break;
 case 7:{let y=CY+(a-.5)*fs*1.2;for(let p of pts)dot(p.x+Math.sign(p.y-y)*D*.6,p.y,step*.48);ctx.globalAlpha=.6;for(let x=W*.12;x<W*.88;x+=pitch*.7){line(x,y-4,x+pitch*.35,y+4);line(x+pitch*.35,y+4,x+pitch*.7,y-4)}break}
 }
 ctx.restore();
});
})();
