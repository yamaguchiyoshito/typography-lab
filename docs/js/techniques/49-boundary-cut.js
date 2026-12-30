// 1220–1229: boundaries and partitions acting on the glyph field.
(()=>{
const specs=[
 ['破断線の開口','斜めの破断線から断片を両側に離す。','破断角','開口幅'],
 ['円弧切断のずれ','円弧境界で切り分けた字形を独立移動する。','切断半径','移動距離'],
 ['分水境界','二つの領域の距離境界で異なる描画を行う。','分水位置','境界幅'],
 ['斜交区画の再接合','斜交格子に分割し断片の位置を接合する。','区画角','接合ずれ'],
 ['反復断層の剥離','周期的な断層で文字の断片を剥がす。','断層間隔','剥離距離'],
 ['三角形の切り抜き','三角形セルの一部を抜き取る。','三角尺度','抜き率'],
 ['溝の掘削','一定間隔の曲線溝を字形に刻む。','溝間隔','溝幅'],
 ['領域境界の移送','細い境界帯の点だけを離れた位置へ移送する。','境界位置','移送距離'],
 ['層の不整合面','上下の地層のように異なる傾きで字形を変位する。','面位置','傾斜差'],
 ['閉曲線による分割','閉曲線の内部と外部を異なる方向へ移す。','曲線の大きさ','方向差']
];
registerTechniques(specs.map((s,i)=>[1220+i,'文字の'+s[0],'境界・切断',s[1],s[2],s[3],'境界や面で字形を分割し、独立操作を適用する。']),function(a,b,CX,CY){
 const i=mode-1220,D=fs*(.08+b*.6),s=Math.max(step*2,fs/(2+a*11)),M=(x,y,op=1)=>{ctx.globalAlpha=op;dot(x,y,step*.46)};
 ctx.save();
 switch(i){
 case 0:{let ang=(a-.5)*Math.PI;for(let p of pts){let d=(p.x-CX)*Math.cos(ang)+(p.y-CY)*Math.sin(ang),k=Math.sign(d);M(p.x+k*D*Math.cos(ang),p.y+k*D*Math.sin(ang))}}break;
 case 1:{let r=fs*(.3+a*2.1);for(let p of pts){let k=Math.hypot(p.x-CX,p.y-CY)<r?-1:1;M(p.x+k*D*.65,p.y+k*D*.3)}}break;
 case 2:{let x=W*(.15+a*.7);for(let p of pts){let k=Math.abs(p.x-x);M(p.x,p.y,k<D?.18:1);if(k<D*.3)M(p.x,p.y+D*.7,.8)}}break;
 case 3:{let ang=a*Math.PI;for(let p of pts){let k=Math.floor((p.x+Math.tan(ang*.42)*p.y)/Math.max(step*3,fs*.35));M(p.x+Math.sin(k*3)*D,p.y+Math.cos(k*3)*D*.4)}}break;
 case 4:for(let p of pts){let j=Math.floor(p.x/s);M(p.x+j%2*D*.6,p.y+Math.sin(j*2.1)*D)}break;
 case 5:for(let p of pts){let x=(p.x%s)/s,y=(p.y%s)/s;if(x+y>b*1.45||x+y<.15)M(p.x,p.y)}break;
 case 6:for(let p of pts){let v=((p.x+Math.sin(p.y/fs*4)*fs*.25)%s+s)%s;if(v>s*b*.85)M(p.x,p.y)}break;
 case 7:{let x=W*(.2+a*.6);for(let p of pts){let k=Math.abs(p.x-x)<fs*.22;M(p.x+(k?D:0),p.y-(k?D:0))}}break;
 case 8:{let y=CY+(a-.5)*fs*1.2;for(let p of pts){let k=p.y>y?1:-1;M(p.x,p.y+k*(p.x-CX)*b*.23)}}break;
 case 9:{let r=fs*(.35+a*2.3);for(let p of pts){let inside=Math.hypot(p.x-CX,p.y-CY)<r;M(p.x+(inside?D:-D*.25),p.y+(inside?-D*.45:D*.2))}break}
 }
 ctx.restore()
});
})();
