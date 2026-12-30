// 都市・建築 — register stable zero-based IDs.
registerTechniques([
[360,"文字の都市街区","都市・建築","字形の内部を密集する街区と道路に見立てる。","街区サイズ","道路幅","矩形街区と細街路を文字マスク内に配置。"],
[361,"文字のマンハッタン街路","都市・建築","文字を直交する都市道路のネットワークにする。","街路間隔","幹線幅","文字領域内の直交線を強調。"],
[362,"文字の路線図","都市・建築","文字の内部を通る複数の路線と駅を描く。","路線間隔","駅の密度","行方向の連続占有区間を色別の路線に変換。"],
[363,"文字の都市ランドマーク","都市・建築","文字の構成領域を塔や広場として可視化する。","ランドマークサイズ","接続濃度","連結成分の重心と面積でランドマークを配置。"],
[364,"文字のスカイライン","都市・建築","字形の列方向の高さをビル群に変換する。","ビル幅","高さ倍率","列の占有数を建築の高さへ変換。"],
[365,"文字の建築立面","都市・建築","字形に建物の窓・床・柱の反復構造を与える。","階数","窓の開口率","字形内で規則的な垂直水平格子を描画。"],
[366,"文字の住戸の灯窓","都市・建築","文字が夜の集合住宅の窓明かりになる。","住戸密度","点灯率","街区格子と決定的な点灯パターン。"],
[367,"文字の建築断面","都市・建築","文字を階ごとの内部空間として切り分ける。","階層間隔","床厚","字形に床の水平帯と内部の垂直構造を描画。"],
[368,"文字の都市高架橋","都市・建築","離れた字形の断片を高架の経路で接続する。","橋の高さ","橋の本数","近接する文字位置を高架状の直線と支柱で結ぶ。"],
[369,"文字の駅勢圏","都市・建築","文字上の駅から到達可能な範囲を面として示す。","駅の数","到達範囲","標本点から最寄り駅への距離を色分けする。"],
[370,"文字の都市夜景","都市・建築","文字を夜間に見える都市の明かりの集合へ変える。","灯火密度","明暗差","粒状の灯火と弱い道路線による夜景風表現。"],
[371,"文字の都市空中庭園","都市・建築","建築の層の間に緑地と通路を混在させる。","庭園サイズ","緑地率","セル単位の緑地と建物色を切り替える。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 360:{let gap=8+a*35;for(let p of pts){let x=p.x%gap,y=p.y%gap,road=gap*(.06+b*.22);if(x>road&&y>road){let id=Math.floor(p.x/gap)+Math.floor(p.y/gap)*71;ctx.fillStyle='hsl('+Math.round(34+rand(id)*32)+',30%,'+Math.round(36+rand(id+2)*35)+'%)';dot(p.x,p.y,step*.75)}else{ctx.globalAlpha=.35;ctx.fillStyle=ink();dot(p.x,p.y,step*.45);ctx.globalAlpha=1}}}break;

case 361:{let gap=5+a*25;for(let p of pts){let x=p.x%gap,y=p.y%gap,main=(Math.floor(p.x/gap)%4===0||Math.floor(p.y/gap)%4===0),w=main?1+b*step*2:step*.75;if(x<w||y<w){ctx.globalAlpha=main?1:.52;dot(p.x,p.y,step*.64)}}}break;

case 362:{let stride=1+Math.floor(a*5);for(let y=0;y<gh;y+=stride){let start=-1;ctx.strokeStyle='hsl('+Math.round((y*29)%360)+',65%,65%)';for(let x=0;x<=gw;x++){let g=x<gw&&grid[y*gw+x]>0;if(g&&start<0)start=x;if(!g&&start>=0){ctx.globalAlpha=.85;ctx.lineWidth=1.15;line(start*step,y*step,x*step,y*step);ctx.fillStyle=ctx.strokeStyle;for(let k=start;k<x;k+=Math.max(2,Math.floor(8-b*6)))dot(k*step,y*step,1.3);start=-1}}}}break;

case 363:{let f=compStats();ctx.globalAlpha=.13;whole(CX,CY,1,0,.13);for(let i=0;i<f.length;i++){let p=f[i],r=2+Math.sqrt(p.n)*a*.65;ctx.fillStyle=i%2?'#91cad0':'#dcb888';ctx.globalAlpha=.83;ctx.fillRect(p.x-r,p.y-r,r*2,r*2);if(i){ctx.globalAlpha=b*.7;line(f[i-1].x,f[i-1].y,p.x,p.y)}}}break;

case 364:{let stride=2+Math.floor(a*9),base=H*.72;for(let x=0;x<gw;x+=stride){let n=rectCount(x,0,Math.min(stride,gw-x),gh);if(!n)continue;let h=n/stride*step*b*2.6;ctx.globalAlpha=.65+.35*rand(x);ctx.fillRect(x*step,base-h,stride*step*.82,h);ctx.fillStyle=ink();ctx.globalAlpha=.55;for(let y=base-h+5;y<base;y+=7)ctx.fillRect(x*step+2,y,Math.max(1,stride*step*.42),2)}}break;

case 365:{let gap=6+a*20;for(let p of pts){let u=p.x%gap/gap,v=p.y%(gap*.7)/(gap*.7);ctx.globalAlpha=u<.15||v<.13?.85:u<b*.7+.15&&v<b*.7+.15?.35:.76;dot(p.x,p.y,step*.72)}}break;

case 366:{let gap=5+a*14;for(let y=gap/2;y<H;y+=gap*.85)for(let x=gap/2;x<W;x+=gap){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;let id=Math.floor(x/gap)+Math.floor(y/(gap*.85))*179,lit=rand(id)<b;ctx.fillStyle=lit?'#f4cd7c':'#506972';ctx.globalAlpha=lit?.8:.26;ctx.fillRect(x-gap*.34,y-gap*.28,gap*.68,gap*.56)}}break;

case 367:{let gap=5+a*22;for(let p of pts){let u=p.y%gap,v=p.x%(gap*.8);ctx.globalAlpha=u<step*(1+b)?1:v<step*.7?.64:.17;dot(p.x,p.y,step*.69)}}break;

case 368:{whole(CX,CY,1,0,.35);let n=Math.max(1,Math.round((glyphs.length-1)*b));for(let i=0;i<n&&i<glyphs.length-1;i++){let g=glyphs[i],h=glyphs[i+1],y=CY-fs*(.25+a*.55);ctx.globalAlpha=.8;line(g.x,y,h.x,y);ctx.globalAlpha=.45;line(g.x,y,g.x,CY+fs*.5);line(h.x,y,h.x,CY+fs*.5)}}break;

case 369:{let n=2+Math.floor(a*12),nodes=Array.from({length:n},(_,i)=>pts[Math.floor(i/Math.max(1,n-1)*Math.max(0,pts.length-1))]).filter(Boolean),r=15+b*W*.19;for(let p of pts){let d=Infinity,k=0;for(let i=0;i<nodes.length;i++){let v=Math.hypot(p.x-nodes[i].x,p.y-nodes[i].y);if(v<d){d=v;k=i}}if(d<r){ctx.fillStyle='hsl('+Math.round(k*57%360)+',55%,62%)';ctx.globalAlpha=.25+.75*(1-d/r);dot(p.x,p.y,step*.7)}}ctx.globalAlpha=1;for(let p of nodes){ctx.fillStyle=ink();dot(p.x,p.y,3)}}break;

case 370:{for(let i=0;i<pts.length;i++){let p=pts[i];if(rand(i)<.08+a*.45){ctx.fillStyle=rand(i+2)>.6?'#f0ce81':'#7fc2d4';ctx.globalAlpha=.25+b*.7*rand(i+7);dot(p.x,p.y,step*(.3+rand(i+4)*.5))}}}break;

case 371:{let gap=6+a*27;for(let p of pts){let id=Math.floor(p.x/gap)+Math.floor(p.y/gap)*173,u=rand(id),road=p.x%gap<step||p.y%gap<step;ctx.fillStyle=road?'#d4d5b9':u<b?'#77ae80':'#b39673';ctx.globalAlpha=road?.8:.5+u*.45;dot(p.x,p.y,step*.74)}}break;

 }
});
