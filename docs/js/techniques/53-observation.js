// 1260–1267: observation and measurement as visual grammar.
(()=>{
const specs=[
 ['走査標本','移動する観測窓の内部だけを細密描画し、外側を粗く記録する。','観測窓位置','窓幅'],
 ['断面測定','水平断面ごとの文字の占有幅を目盛として抽出する。','測定間隔','目盛の伸長'],
 ['測点の誤差楕円','字形の測点に方向性のある誤差楕円を重ねる。','測点密度','誤差幅'],
 ['標本の拡大窓','文字の一部を拡大した独立した観測窓を描く。','観測位置','拡大率'],
 ['密度の柱状標本','各列の字形密度を高さに変換して字形と重ねる。','標本幅','柱の高さ'],
 ['輪郭の測距線','字形の輪郭から中心線までを細い測距線で結ぶ。','抽出間隔','測距長'],
 ['偏光標本','測点の方位ごとに異なる透過率で字形を観測する。','偏光角','方向選択性'],
 ['標本の座標札','文字の測点を短い座標値で標識する。','標識間隔','標識の離れ']
];
registerTechniques(specs.map((s,i)=>[1260+i,'文字の'+s[0],'標本・計測',s[1],s[2],s[3],'字形の点群・輪郭から観測結果を構成する図法。']),function(a,b,CX,CY){
 const i=mode-1260,n=2+Math.floor(a*9),D=fs*(.2+b*1.1),q=Math.max(step*2,fs/(3+a*10));
 ctx.save();
 switch(i){
 case 0:{let x=W*(.15+.7*a),r=fs*(.45+b*1.8);ctx.globalAlpha=.28;whole(CX,CY);for(let p of pts)if(Math.abs(p.x-x)<r)dot(p.x,p.y,step*.6);ctx.globalAlpha=.7;ctx.strokeRect(x-r,CY-fs*.85,r*2,fs*1.7);break}
 case 1:{let pitch=Math.max(step,Math.round(fs/(3+a*12)/step)*step);for(let y=CY-fs;y<CY+fs;y+=pitch){let row=pts.filter(p=>Math.abs(p.y-y)<pitch*.5);if(!row.length)continue;let l=Math.min(...row.map(p=>p.x)),r=Math.max(...row.map(p=>p.x));line(l-D*.25,y,r+D*.25,y);line(l,y-3,l,y+3);line(r,y-3,r,y+3)}break}
 case 2:for(let j=0;j<pts.length;j+=n){let p=pts[j];ctx.globalAlpha=.64;ctx.beginPath();ctx.ellipse(p.x,p.y,step*(1+b*4),step*(.5+b),Math.sin(j)*2,0,TAU);ctx.stroke()}break;
 case 3:{let x=W*(.16+.68*a),r=fs*.38,k=1.5+2*b;whole(CX,CY,1,0,.48);ctx.strokeRect(x-r,CY-r,r*2,r*2);let X=CX,Y=CY-fs*1.1;ctx.save();ctx.beginPath();ctx.rect(X-r*k,Y-r*k,r*k*2,r*k*2);ctx.clip();ctx.fillStyle=bg();ctx.fillRect(X-r*k,Y-r*k,r*k*2,r*k*2);ctx.fillStyle=ink();for(let p of pts)if(Math.abs(p.x-x)<=r&&Math.abs(p.y-CY)<=r)dot(X+(p.x-x)*k,Y+(p.y-CY)*k,step*k*.45);ctx.restore();ctx.strokeRect(X-r*k,Y-r*k,r*k*2,r*k*2);break}
 case 4:{let cols=new Map();for(let p of pts){let k=Math.floor(p.x/q);cols.set(k,(cols.get(k)||0)+1)}whole(CX,CY,1,0,.23);for(let [k,c] of cols){let h=Math.min(H*.36,c*step*.65*(.3+b));ctx.globalAlpha=.8;ctx.fillRect(k*q,CY+fs*.65,q*.7,h)}break}
 case 5:whole(CX,CY,1,0,.25);for(let j=0;j<edges.length;j+=n){let p=edges[j];ctx.globalAlpha=.55;line(p.x,p.y,p.x+(CX-p.x)*b*.25,CY+Math.sign(p.y-CY)*D);dot(p.x,p.y,step*.5)}break;
 case 6:for(let p of pts){let f=Math.abs(Math.cos(Math.atan2(p.y-CY,p.x-CX)-a*TAU));ctx.globalAlpha=.1+.9*Math.pow(f,1+b*12);dot(p.x,p.y,step*.49)}break;
 case 7:whole(CX,CY,1,0,.32);ctx.font=Math.max(8,fs*.09)+'px monospace';ctx.textAlign='left';for(let j=0;j<edges.length;j+=n*9){let p=edges[j],x=p.x+Math.sin(j)*D*.27,y=p.y+Math.cos(j)*D*.27;ctx.globalAlpha=.7;line(p.x,p.y,x,y);ctx.fillText(Math.round(p.x/W*99)+':'+Math.round(p.y/H*99),x,y)}break;
 }
 ctx.restore();
});
})();
