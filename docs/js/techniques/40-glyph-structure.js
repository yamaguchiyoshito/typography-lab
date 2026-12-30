// 1096–1115: operations on glyph interiors and segmented strokes.
(()=>{
const specs=[
['画の独立移動','画を帯状に分節し、個別に移動する。','分節数','移動幅'],
['骨格の架橋','骨格点を近傍の別の骨格点へ架橋する。','接続間隔','線の太さ'],
['交点の発芽','骨格の分岐部を起点に細い枝を増やす。','枝数','枝長'],
['内部空洞の育成','字形の厚い部分から空洞を広げる。','空洞閾値','縁の幅'],
['輪郭の内外交換','輪郭点を字形の中心方向と外方向へ交互に移す。','移動距離','切替間隔'],
['画の交互置換','隣り合う字形の断片を交互に差し替える。','分割数','置換量'],
['骨格の可変節','骨格に大小の節を連続的に配置する。','節の間隔','節の径'],
['画の断面標本','文字の縦断面を複数の標本として並べる。','断面数','標本間隔'],
['字形内部の区画','縦横の格子で字形内側を区画する。','区画尺度','区画余白'],
['字形の縫い代','輪郭から内側へ短い縫い代を描く。','縫い間隔','縫い長'],
['輪郭の分岐点','輪郭の方向変化に応じて枝線を挿入する。','検出間隔','枝の開き'],
['骨格の連珠','骨格距離に応じて粒の大きさを変える。','珠の間隔','粒径差'],
['字形の横断層','各横断帯の位置を階段状にずらす。','層数','段差'],
['画の折り返し','字形内の点を折り目で鏡映する。','折り目','折返し幅'],
['骨格の局所回転','骨格近傍の画を小領域ごとに回転する。','領域尺度','回転角'],
['輪郭の間隙','輪郭の一定区間を欠落させて刻みを作る。','欠落周期','開口率'],
['内部の方向別繊維','字形内部を異なる方位の細線で充たす。','繊維方向','繊維長'],
['画の伸長端','字形の左右端に伸びる細い端部を描く。','伸長密度','伸長距離'],
['内側の等距離殻','字形内側の距離値に応じた層だけを表示する。','殻数','殻厚'],
['字形片の再結合','分割した字形を異なる順序から再結合する。','断片数','再結合率']
];
const P=Math.PI,sg=Math.sign;function mark(x,y,r=1,alpha=1){ctx.globalAlpha=alpha;dot(x,y,r)}
registerTechniques(specs.map((s,i)=>[1096+i,'文字の'+s[0],'字形の内部構造',s[1],s[2],s[3],'字形点群・輪郭・骨格を用いる局所構造操作。']),function(a,b,CX,CY){
 const i=mode-1096,N=2+Math.round(a*14),amp=fs*(.07+b*.65),cells= Math.max(step*2,fs/(3+a*12)),edge=edges.length?edges:pts,sk=skeleton.length?skeleton:edge;
 ctx.save();ctx.strokeStyle=ink();ctx.fillStyle=ink();
 switch(i){
 case 0:for(let p of pts){let k=Math.floor(p.y/cells);mark(p.x+Math.sin(k*2.1+t*.6)*amp,p.y+Math.cos(k)*amp*.15,step*.46)}break;
 case 1:{let d=2+Math.round(a*12);ctx.lineWidth=.5+b*3;ctx.globalAlpha=.75;for(let j=0;j<sk.length;j+=d){let p=sk[j],q=sk[Math.min(sk.length-1,j+d)];if(Math.hypot(p.x-q.x,p.y-q.y)<fs*.5)line(p.x,p.y,q.x,q.y);dot(p.x,p.y,.7+b*1.8)}}break;
 case 2:for(let j=0;j<sk.length;j+=Math.max(2,Math.round(14-a*11))){let p=sk[j];for(let k=0;k<3;k++){let ang=k*TAU/3+rand(j)*TAU;line(p.x,p.y,p.x+Math.cos(ang)*amp*.4,p.y+Math.sin(ang)*amp*.4)}}break;
 case 3:for(let p of pts){if(p.d<=1+a*4+b*.8)mark(p.x,p.y,step*(.18+b*.34));else if(p.d<2+a*5)mark(p.x,p.y,step*.15,.35)}break;
 case 4:for(let j=0;j<edge.length;j++){let p=edge[j],d=(Math.floor(j/(2+b*15))%2?1:-1)*a*fs*.25;mark(p.x+sg(p.x-CX)*d,p.y+sg(p.y-CY)*d,step*.43)}break;
 case 5:{let n=Math.max(1,glyphs.length),d=W*.6/n;for(let p of pts){let k=Math.floor(p.y/cells),s=Math.floor(p.x/d);mark(p.x+(k%2?1:-1)*b*d*.55,p.y+Math.sin(s+k)*a*step*2,step*.45)}}break;
 case 6:for(let j=0;j<sk.length;j+=2+Math.round(a*9)){let p=sk[j];mark(p.x,p.y,step*(.45+b*2.2)*(1+.38*Math.cos(j*.1+t)))}break;
 case 7:{let n=4+Math.round(a*18),x0=W*.12,dx=W*.76/n;for(let j=0;j<n;j++){let x=x0+j*dx;for(let p of pts){if(Math.abs(p.x-x)<dx*.5){mark(x+(p.x-x)*(.7-b*.55),p.y+Math.sin(j)*amp*.35,step*.5)}}ctx.globalAlpha=.15;line(x,CY-fs*.85,x,CY+fs*.85)}}break;
 case 8:for(let p of pts){let x=p.x%cells,y=p.y%cells;if(x>cells*b*.35&&y>cells*b*.35)mark(p.x,p.y,step*.48)}break;
 case 9:for(let j=0;j<edge.length;j+=2+Math.round(a*12)){let p=edge[j],vx=CX-p.x,vy=CY-p.y,d=Math.hypot(vx,vy)||1;line(p.x,p.y,p.x+vx/d*amp*.4,p.y+vy/d*amp*.4)}break;
 case 10:for(let j=0;j<edge.length;j+=3+Math.round(a*10)){let p=edge[j],q=edge[Math.min(edge.length-1,j+1)],ang=Math.atan2(q.y-p.y,q.x-p.x);for(let k of [-1,1])line(p.x,p.y,p.x+Math.cos(ang+k*(.2+b*1.5))*fs*.12,p.y+Math.sin(ang+k*(.2+b*1.5))*fs*.12)}break;
 case 11:for(let j=0;j<sk.length;j+=1+Math.round(a*8)){let p=sk[j];mark(p.x,p.y,Math.max(.7,step*(.4+b*p.d*.72)),.9)}break;
 case 12:for(let p of pts){let k=Math.floor((p.y-CY)/Math.max(step,fs/N));mark(p.x+k*amp*.1,p.y+k*b*step*.4,step*.44)}break;
 case 13:{let fold=CX+(a-.5)*W*.55;for(let p of pts){let x=p.x>fold?mix(p.x,2*fold-p.x,b):p.x;mark(x,p.y,step*.45)}}break;
 case 14:for(let p of pts){let x=Math.floor(p.x/cells)*cells+cells/2,y=Math.floor(p.y/cells)*cells+cells/2,ang=(rand(Math.floor(x)+Math.floor(y)*97)-.5)*b*P;mark(x+(p.x-x)*Math.cos(ang)-(p.y-y)*Math.sin(ang),y+(p.x-x)*Math.sin(ang)+(p.y-y)*Math.cos(ang),step*.47)}break;
 case 15:for(let j=0;j<edge.length;j++){let p=edge[j];if((j%(4+Math.round(a*40)))/(4+Math.round(a*40))>b*.85)mark(p.x,p.y,step*.45)}break;
 case 16:ctx.lineWidth=step*.35;for(let j=0;j<pts.length;j+=3){let p=pts[j],ang=a*P+Math.floor(p.y/cells)%2*P/2;line(p.x,p.y,p.x+Math.cos(ang)*amp*.28,p.y+Math.sin(ang)*amp*.28)}break;
 case 17:for(let j=0;j<edge.length;j+=2+Math.round((1-a)*12)){let p=edge[j],d=sg(p.x-CX)||1;line(p.x,p.y,p.x+d*amp*.5,p.y+Math.sin(j)*step)}break;
 case 18:for(let p of pts){let q=(p.d*(.6+a*2.4))%1;mark(p.x,p.y,step*(.22+b*.28),q<b*.75+.15?.95:.12)}break;
 case 19:for(let p of pts){let k=Math.floor((p.x-CX)/cells),offset=(rand(k+71)-.5)*fs;mark(p.x+offset*(1-b),p.y+Math.sin(k)*amp*(1-b),step*.44)}break;
 }
 ctx.restore();
});
})();
