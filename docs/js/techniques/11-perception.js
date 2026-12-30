// 知覚 — register stable zero-based IDs.
registerTechniques([
[90,"部分遮蔽","知覚","障害物で文字の一部を隠しても形を補完できるか。","遮蔽率","遮蔽帯数","文字を複数の不透明帯で隠す。"],
[91,"周辺視野ぼかし","知覚","注視位置から離れた文字ほど不鮮明になる。","ぼかし強度","鮮明範囲","ポインターからの距離に応じて局所的にぼかす。"],
[92,"視覚的クラウディング","知覚","隣接文字や記号が認識を妨げる状況をつくる。","妨害文字密度","妨害文字距離","入力文字の周囲に小さな妨害文字を配置する。"],
[93,"カモフラージュ","知覚","字形の粒子を背景の似た粒子に紛れ込ませる。","背景密度","文字と背景の差","同じ粒子形状の濃度差で字形を形成。"],
[94,"局所的な図地反転","知覚","領域に応じて文字と背景の関係を反転する。","反転領域","境界の傾き","色面を二分し字形と背景を相互反転。"],
[95,"視野の窓","知覚","狭い窓を動かして全体像を探索する。","窓サイズ","移動速度","ポインターまたは自動移動する矩形窓で文字を開示。"],
[96,"遮蔽断片の補完","知覚","離れた文字断片から元の形を想像する。","断片数","断片間隔","水平方向に分離した文字領域を配置。"],
[97,"鏡文字の混在","知覚","正像と鏡像の境界を連続的に変更する。","反転範囲","反転軸","一部の文字を水平方向または垂直方向に反転。"],
[98,"視覚的プライミング","知覚","別の文字像が弱く先行・重畳する。","先行像の濃さ","表示周期","入力文字の順序を逆転した像と元の字形を交互に強調する視覚デモ。"],
[99,"文字の反復飽和","知覚","同じ文字が反復される密度を操作する。","反復数","中心強調","画面に入力文字を繰り返し配置する。心理実験の測定ではない。"],
[100,"等幅錯視","知覚","周囲のガイドの配置で相対的な文字幅を比較する。","ガイド角度","ガイド長","同じ文字を並べ異なる角度のガイドを付加する。"],
[101,"トロクスラー風消退","知覚","中心から離れた文字像のコントラストが徐々に減る。","減衰速度","中心範囲","視野位置に応じた透明度アニメーション。実際の知覚現象の測定ではない。"],
[265,"文字の局所解像度","知覚","中心だけを細かく描き周囲を粗いブロックにする。","高解像度範囲","周辺の粗さ","注視位置によって標本間隔を変える。"],
[266,"文字の視覚ピラミッド","知覚","同じ文字を複数の解像度で階層的に比較する。","階層数","低解像度倍率","異なる間隔で字形を標本化。"],
[267,"文字の関心領域マスク","知覚","文字の選んだ領域だけを濃くする。","選択領域サイズ","外側の濃さ","矩形の局所コントラスト制御。"],
[268,"文字の先行輪郭","知覚","字形の輪郭と内部を時間差で提示する。","輪郭先行時間","内部の濃さ","輪郭から内部へ順に表示する。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 90:{whole();let n=2+Math.floor(b*12),w=W/n;ctx.fillStyle=bg();for(let i=0;i<n;i++)ctx.fillRect(i*w+w*.5,CY-fs*.8,w*a*.85,fs*1.6)}break;

case 91:{let m=pointer||{x:CX+Math.sin(t*.6)*W*.22,y:CY};for(let g of glyphs){let d=Math.hypot(g.x-m.x,CY-m.y),v=clamp((d-b*W*.25)/(W*.4));ctx.filter='blur('+(v*a*12).toFixed(2)+'px)';glyph(g.ch,g.x,CY,1,0,1-v*.45)}ctx.filter='none'}break;

case 92:{whole();let n=Math.floor(a*45),chars=Array.from(word());for(let i=0;i<n;i++){let g=glyphs[i%glyphs.length];if(!g)continue;let q=rand(i+8)*TAU,r=fs*(.3+b*.95)*(.7+rand(i));glyph(chars[i%chars.length],g.x+Math.cos(q)*r,CY+Math.sin(q)*r,.2+rand(i+1)*.22,0,.5+rand(i+4)*.5)}}break;

case 93:{let n=Math.floor(a*5000);for(let i=0;i<n;i++){ctx.globalAlpha=.13+(1-b)*.63;dot(rand(i+10)*W,rand(i+330)*H,step*.64)}for(let p of pts){ctx.globalAlpha=.45+b*.55;dot(p.x,p.y,step*.64)}}break;

case 94:{whole();let x=W*a,slant=(b-.5)*H;ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x+slant,0);ctx.lineTo(x-slant,H);ctx.lineTo(0,H);ctx.closePath();ctx.clip();ctx.fillStyle=ink();ctx.fillRect(0,0,W,H);whole(CX,CY,1,0,1,bg());ctx.restore()}break;

case 95:{let m=pointer||{x:CX+Math.sin(t*(.15+b*1.6))*W*.35,y:CY},w=20+a*W*.45,h=Math.max(fs*1.3,H*.38);whole(CX,CY,1,0,.075);ctx.save();ctx.beginPath();ctx.rect(m.x-w/2,m.y-h/2,w,h);ctx.clip();whole();ctx.restore();ctx.globalAlpha=.5;ctx.strokeRect(m.x-w/2,m.y-h/2,w,h)}break;

case 96:{let count=2+Math.floor(a*12),w=W/count;for(let p of pts){let i=Math.floor(p.x/w);dot(p.x+(i-(count-1)/2)*b*5,p.y+(i%2?1:-1)*b*H*.1,step*.67)}}break;

case 97:for(let i=0;i<glyphs.length;i++){let g=glyphs[i];ctx.save();ctx.translate(g.x,CY);if(rand(i)<a){if(b<.5)ctx.scale(-1,1);else ctx.scale(1,-1)}glyph(g.ch,0,0);ctx.restore()}break;

case 98:{let u=(1+Math.sin(t*(.15+b*2)))/2;glyph(Array.from(word()).reverse().join(''),CX,CY,1.12,0,a*(1-u)*.65);whole(CX,CY,1,0,.35+.65*u)}break;

case 99:{let n=2+Math.floor(a*12),rows=Math.ceil(n*.7);for(let i=0;i<rows;i++)for(let j=0;j<n;j++){let x=(j+.5)*W/n,y=(i+.5)*H/rows,d=Math.hypot(x-CX,y-CY);whole(x,y,Math.min(.8,1.1/n),0,.2+b*.8*clamp(1-d/Math.max(W,H)))}}break;

case 100:{let yy=H*(.20+b*.14),len=fs*(.5+b*.7),angle=(a-.5)*2.3;whole(CX,CY-yy/2,.7);whole(CX,CY+yy/2,.7);let left=CX-W*.35,right=CX+W*.35;for(let j=0;j<2;j++){let y=CY+(j?1:-1)*yy/2;for(let sign of [-1,1]){let q=sign===-1?left:right,ang=(j?1:-1)*angle;line(q,y,q+sign*Math.cos(ang)*len,y-Math.sin(ang)*len);line(q,y,q+sign*Math.cos(ang)*len,y+Math.sin(ang)*len)}}}break;

case 101:{let age=(t*(.05+a*.5))%2;for(let g of glyphs){let d=Math.abs(g.x-CX)/Math.max(1,W*.5),fade=clamp(1-age*clamp((d-b*.5)*2));glyph(g.ch,g.x,CY,1,0,.1+.9*fade)}ctx.globalAlpha=.8;dot(CX,CY,2)}break;

case 265:{let m=pointer||{x:CX+Math.sin(t*.65)*W*.25,y:CY},r=15+a*Math.min(W,H)*.45,gap=2+Math.floor(b*5);for(let p of pts){let d=Math.hypot(p.x-m.x,p.y-m.y),x=Math.floor(p.x/step),y=Math.floor(p.y/step);if(d<r)dot(p.x,p.y,step*.68);else if(x%gap===0&&y%gap===0){ctx.globalAlpha=.58;ctx.fillRect(p.x-step,p.y-step,step*gap*.65,step*gap*.65);ctx.globalAlpha=1}}}break;

case 266:{let n=2+Math.floor(a*5),width=W/n;for(let i=0;i<n;i++){let skip=1+Math.floor(i*b*4),scale=.9/n;for(let j=0;j<pts.length;j+=skip){let p=pts[j];dot((i+.5)*width+(p.x-CX)*scale,CY+(p.y-CY)*scale,Math.max(.4,step*scale*(.7+skip*.13)))}}}break;

case 267:{let m=pointer||{x:CX+Math.sin(t*.55)*W*.25,y:CY},w=15+a*W*.4,h=fs*1.5;for(let p of pts){let inRegion=Math.abs(p.x-m.x)<w*.5&&Math.abs(p.y-m.y)<h*.5;ctx.globalAlpha=inRegion?1:.05+b*.6;dot(p.x,p.y,step*.7)}ctx.globalAlpha=.45;ctx.strokeRect(m.x-w*.5,m.y-h*.5,w,h)}break;

case 268:{let cycle=(t*.8)%3,u=clamp((cycle-a*1.9)/1.1);ctx.globalAlpha=.3+b*.7*u;for(let p of pts)dot(p.x,p.y,step*.55);ctx.globalAlpha=1-u*.55;for(let p of edges)dot(p.x,p.y,step*.66)}break;

 }
});
