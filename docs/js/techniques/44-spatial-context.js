// 1164–1179: spatial context and environmental geometry.
(()=>{
const specs=[
['地形への埋没','文字の下半分が起伏のある地形に隠れる。','地形周波数','埋没深さ'],
['遮蔽物への投影','文字の投影を斜めの面に映す。','投影角','投影距離'],
['空間を横断する字形','文字位置を奥行きの曲線へ沿わせる。','横断曲率','深度'],
['視点による成立','分割面を視点位置に応じて整列させる。','視点位置','面間隔'],
['地形の等高境界','文字の下に地形の断面線を描く。','等高線間隔','起伏量'],
['反射面との境界','床面より下に歪む反射像を描く。','反射角','反射距離'],
['空間の文字門','文字を奥行きのある門の柱に配置する。','門数','遠近幅'],
['部屋の三面展開','文字を床と左右の壁の三面に割り付ける。','視点偏り','面の深さ'],
['光が通る窓','空間の格子を通して文字の影を落とす。','窓間隔','影角度'],
['遠近の多層漂流','奥行きが異なる文字片が異速度で漂う。','層数','視差'],
['文字と地平線','文字を地平線から離れる距離で縮める。','地平位置','遠近深度'],
['斜面の文字列','文字を連続的な斜面に沿って並べる。','斜面角','起伏'],
['地形の切通し','字形が空間に開ける谷間を描く。','谷の幅','深さ'],
['面の折り目','字形の平面を複数の斜めの面へ折る。','折り面数','折り角'],
['観測点の立体視差','二つの観測点からの字形を重ねる。','観測間隔','視差の濃度'],
['空間の文字軌跡','地面から立ち上がる文字の軌跡を描く。','軌跡曲率','高さ']
];
registerTechniques(specs.map((s,i)=>[1164+i,'文字の'+s[0],'空間・環境との関係',s[1],s[2],s[3],'Canvas上で空間・投影・遮蔽を幾何的に模擬する。']),function(a,b,CX,CY){
 const P=Math.PI,i=mode-1164,n=3+Math.round(a*12),D=fs*(.1+b*.9),r=Math.min(W,H)*.32;
 const M=(x,y,op=1)=>{ctx.globalAlpha=op;dot(x,y,step*.44)};
 ctx.save();
 switch(i){
 case 0:{const ground=x=>CY+Math.sin(x/W*TAU*n)*fs*.15-(b-.5)*fs;for(let p of pts)if(p.y<ground(p.x))M(p.x,p.y);ctx.globalAlpha=.5;ctx.beginPath();for(let x=0;x<=W;x+=4){if(x)ctx.lineTo(x,ground(x));else ctx.moveTo(x,ground(x))}ctx.stroke()}break;
 case 1:whole(CX,CY-fs*.18,.9,0,1);for(let p of pts){let y=CY+fs*.7+(p.y-CY)*.35,x=p.x+(p.y-CY)*Math.tan((a-.5)*1.4)+D;M(x,y,.25+b*.45)}break;
 case 2:for(let j=0;j<glyphs.length;j++){let g=glyphs[j],u=j/Math.max(1,glyphs.length-1),s=.45+b*.55*(1-u);glyph(g.ch,g.x,CY+Math.sin(u*P*2*a)*r*.55,s,0,.95)}break;
 case 3:for(let p of pts){let k=Math.floor(p.x/(W/6));M(p.x+(k-3)*(a-.5)*D,p.y+Math.sin(k)*D*.25)}break;
 case 4:whole(CX,CY-fs*.3,.93);ctx.globalAlpha=.32;for(let j=0;j<n;j++){ctx.beginPath();for(let x=0;x<=W;x+=6){let y=CY+fs*.45+j*fs*.11+Math.sin(x/W*TAU*1.5+j*.25)*D*.45;if(x)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke()}break;
 case 5:whole(CX,CY-fs*.25,.9);for(let p of pts)M(p.x+Math.sin(p.y*.07+t)*a*D*.23,CY+fs*.62+(CY-p.y)*(.3+b*.55),.43);break;
 case 6:for(let j=n-1;j>=0;j--){let z=1/(1+j*(.18+b*.3)),w=W*.62*z,h=H*.68*z;ctx.globalAlpha=.2;ctx.strokeRect(CX-w/2,CY-h/2,w,h);glyph(glyphs[j%glyphs.length].ch,CX+w*.5,CY,h/fs*.23,0,.8)}break;
 case 7:for(let p of pts){let q=(p.x-CX)/(W*.4),s=q<0?-(1-a):a;M(p.x+(p.y-CY)*s*.7,CY+(p.y-CY)*(.65+b*.35)+Math.abs(q)*D*.5)}break;
 case 8:whole(CX,CY,1,0,.8);for(let j=0;j<n;j++){let x=W*j/n;ctx.globalAlpha=.38;ctx.strokeRect(x,CY-fs*.85,W/n*.7,fs*1.7);ctx.globalAlpha=.3;line(x,CY+fs*.85,x+D,CY+fs*(.9+b))}break;
 case 9:for(let j=0;j<pts.length;j++){let p=pts[j],k=Math.floor(rand(j)*n),f=k/n;M(CX+(p.x-CX)*(.8+f*.3)+Math.sin(t*(.2+f)+k)*D*f,p.y+f*D*.4,.45+f*.5)}break;
 case 10:{let y=CY+(a-.5)*H*.5;ctx.globalAlpha=.3;line(W*.06,y,W*.94,y);for(let j=0;j<glyphs.length;j++){let g=glyphs[j],u=j/Math.max(1,glyphs.length-1);glyph(g.ch,g.x,y+fs*(.4+b*u),.3+u*b*.9,0,.88)}}break;
 case 11:for(let g of glyphs){let u=(g.x-CX)/(W*.5),ang=(a-.5)*1.45;glyph(g.ch,g.x,CY+u*H*Math.sin(ang)*.6+Math.sin(u*TAU)*D*.4,.9,ang*.5,.95)}break;
 case 12:whole(CX,CY-fs*.2,.85);for(let j=0;j<12;j++){let k=j/11,x=CX+r*(.4+a*.8)*k,y=CY+fs*.4+D*k;ctx.globalAlpha=.24;line(CX-r,y,CX-x,y+fs*.2);line(CX+x,y+fs*.2,CX+r,y)}break;
 case 13:for(let p of pts){let k=Math.floor(p.x/(W/n)),x=(p.x%(W/n))/(W/n);M(p.x,p.y+Math.sin(x*P)*D*(k%2?1:-1))}break;
 case 14:whole(CX-a*D,CY,.95,0,.25+b*.55);whole(CX+a*D,CY,.95,0,.92-b*.3);break;
 case 15:for(let j=0;j<glyphs.length;j++){let g=glyphs[j],u=j/Math.max(1,glyphs.length-1);glyph(g.ch,g.x,CY+Math.sin(u*P*(.5+a))*D*(1-b*-.5),.8,0,.9);ctx.globalAlpha=.2;line(g.x,CY+fs*.9,g.x,CY+Math.sin(u*P*(.5+a))*D)}break;
 }
 ctx.restore()
});
})();

// 1543 redraws 1170 with whole letters: the further from the shore, the more the
// reflection is broken by the waves.
registerTechniques([[1542,'水際の題字','空間・環境との関係','水際に立つ題字が、揺れながら足元に映る。','波の大きさ','映り込みの深さ','題字の輪郭を上下に返し、水際から離れるほど大きく横へ揺らす。']],function(a,b,CX,CY){
 const box=ctx.save()||(ctx.font=font(fs),ctx.textBaseline='middle',ctx.measureText(word())),foot=box.actualBoundingBoxDescent,tall=foot+box.actualBoundingBoxAscent;ctx.restore();
 const s=.9,deep=.4+.45*b,top=CY-tall*s*(1+deep)/2,shore=top+tall*s+fs*.045;
 whole(CX,shore-fs*.045-foot*s,s);
 ctx.save();
 const fade=ctx.createLinearGradient(0,shore,0,shore+tall*s*deep);fade.addColorStop(0,ink());fade.addColorStop(1,ink()+'30');
 ctx.fillStyle=fade;ctx.globalAlpha=.62;
 bentWord((x,y)=>{const z=(foot-y)*s*deep,v=z/fs,wave=Math.sin(v*(26-9*v)-t*1.5)+.5*Math.sin(v*41+t*1.1);return [CX+x*s+wave*fs*(.008+.07*a)*(.25+1.6*v),shore+fs*.045+z]});
 ctx.globalAlpha=.4;ctx.lineWidth=Math.max(.7,fs*.007);line(CX-W*.45,shore,CX+W*.45,shore);ctx.restore();
});
