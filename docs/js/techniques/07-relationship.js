// 関係 — register stable zero-based IDs.
registerTechniques([
[23,"文字の星座化","関係","文字が点と接続線に還元される。","接続閾値","点密度","距離の近い点をグラフとして接続。"],
[28,"文字の意味場形成","関係","共起や隣接による文字間の結合を観察する。","共起結合","結合強度","隣接・同一文字の共起グラフ。意味埋め込みではない。"],
[88,"文字の群集密度図","関係","文字の周囲に局所密度を色と濃淡で表示する。","集計範囲","色の対比","サンプリング点近傍の文字密度を算出。"],
[89,"文字の連結成分","関係","文字をつながった領域に分けて識別する。","成分の分離","色の対比","文字マスクの4近傍連結成分を色分け。"],
[127,"文字点群の最小全域木","関係","字形上の点を最短の接続網に変える。","点の数","接続線幅","サンプル点に対するPrim法の最小全域木。"],
[128,"文字の局所三角網","関係","近接する点を三角形に変換して面をつくる。","点の密度","面の透明度","点の近傍二点を求める局所三角網。Delaunayの厳密実装ではない。"],
[247,"同一文字の対応付け","関係","同じ文字の各出現位置を別列の索引と接続する。","索引列の間隔","接続線の濃さ","各出現を文字種類に紐付ける二部対応図。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 23:{let nodes=pts.filter((_,i)=>i%Math.max(1,Math.floor(20-b*18))===0).slice(0,450),d=7+a*55;for(let i=0;i<nodes.length;i++){let p=nodes[i],x=p.x+Math.sin(i+t)*7*b,y=p.y+Math.cos(i+t)*7*b;ctx.globalAlpha=.85;dot(x,y,1+b*2);ctx.globalAlpha=.20;let links=0;for(let j=i+1;j<nodes.length&&links<5;j++){let q=nodes[j];if(Math.hypot(q.x-p.x,q.y-p.y)<d){line(x,y,q.x+Math.sin(j+t)*7*b,q.y+Math.cos(j+t)*7*b);links++}}}}break;

case 28:{let n=glyphs.length,ns=glyphs.map((g,i)=>({g,i,x:CX+Math.cos(i*TAU/Math.max(1,n)+t*.12)*W*.3,y:CY+Math.sin(i*TAU/Math.max(1,n)+t*.12)*H*.3}));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let k=(ns[i].g.ch===ns[j].g.ch?1:Math.abs(i-j)===1?.85:1/(j-i));if(k>=1-a){ctx.globalAlpha=.1+b*.65;ctx.lineWidth=.5+k*b*3;line(ns[i].x,ns[i].y,ns[j].x,ns[j].y)}}for(let p of ns){ctx.globalAlpha=1;glyph(p.g.ch,p.x,p.y,.65)}}break;

case 88:{let size=5+a*25;for(let y=size/2;y<H;y+=size)for(let x=size/2;x<W;x+=size){let count=0,tot=0;for(let yy=Math.max(0,y-size/2);yy<Math.min(H,y+size/2);yy+=step)for(let xx=Math.max(0,x-size/2);xx<Math.min(W,x+size/2);xx+=step){tot++;if(grid[Math.floor(yy/step)*gw+Math.floor(xx/step)]>0)count++}let v=count/Math.max(1,tot);if(v>.03){ctx.fillStyle='hsl('+Math.round(200-v*150*b)+', '+Math.round(25+b*70)+'%, '+Math.round(25+v*55)+'%)';ctx.fillRect(x-size*.46,y-size*.46,size*.92,size*.92)}}}break;

case 89:{if(!components){let labels=new Int32Array(gw*gh),id=0;for(let j=0;j<labels.length;j++){if(!grid[j]||labels[j])continue;id++;let stack=[j];labels[j]=id;while(stack.length){let k=stack.pop(),x=k%gw,y=Math.floor(k/gw);for(let z of [x>0?k-1:-1,x<gw-1?k+1:-1,y>0?k-gw:-1,y<gh-1?k+gw:-1])if(z>=0&&grid[z]&&!labels[z]){labels[z]=id;stack.push(z)}}}components=labels}for(let p of pts){let id=components[Math.floor(p.y/step)*gw+Math.floor(p.x/step)],q=rand(id)*TAU;ctx.fillStyle='hsl('+Math.round(rand(id+71)*360)+', '+Math.round(15+b*80)+'%, '+Math.round(55+rand(id)*20)+'%)';dot(p.x+Math.cos(q)*a*16,p.y+Math.sin(q)*a*16,step*.66)}}break;


case 127:{let n=Math.min(pts.length,20+Math.floor(a*150)),key='mst'+n;if(!analysisCache[key]&&n){let nodes=Array.from({length:n},(_,i)=>pts[Math.floor(i*pts.length/n)]),vis=new Uint8Array(n),dist=new Float64Array(n).fill(Infinity),from=new Int32Array(n).fill(-1),links=[];dist[0]=0;for(let k=0;k<n;k++){let j=-1;for(let u=0;u<n;u++)if(!vis[u]&&(j<0||dist[u]<dist[j]))j=u;if(j<0)break;vis[j]=1;if(from[j]>=0)links.push([nodes[j],nodes[from[j]]]);for(let u=0;u<n;u++)if(!vis[u]){let d=(nodes[u].x-nodes[j].x)**2+(nodes[u].y-nodes[j].y)**2;if(d<dist[u]){dist[u]=d;from[u]=j}}}analysisCache[key]={nodes,links}}let m=analysisCache[key];if(m){ctx.globalAlpha=.64;ctx.lineWidth=.4+b*2;for(let [p,q] of m.links)line(p.x,p.y,q.x,q.y);ctx.globalAlpha=1;for(let p of m.nodes)dot(p.x,p.y,1.5)}}break;

case 128:{let n=Math.min(pts.length,25+Math.floor(a*125)),key='tri'+n;if(!analysisCache[key]&&n){let nodes=Array.from({length:n},(_,i)=>pts[Math.floor(rand(i+124)*pts.length)]),tris=[];for(let i=0;i<n;i++){let p=nodes[i],near=nodes.map((q,j)=>[j,Math.hypot(q.x-p.x,q.y-p.y)]).filter(([j])=>j!==i).sort((u,v)=>u[1]-v[1]);if(near.length>=2)tris.push([p,nodes[near[0][0]],nodes[near[1][0]]])}analysisCache[key]=tris}for(let tri of analysisCache[key]||[]){ctx.globalAlpha=.15+b*.5;ctx.beginPath();ctx.moveTo(tri[0].x,tri[0].y);ctx.lineTo(tri[1].x,tri[1].y);ctx.lineTo(tri[2].x,tri[2].y);ctx.closePath();ctx.fill();ctx.stroke()}}break;

case 247:{let chars=[...new Set(Array.from(word()))],d=H*(.14+a*.25);for(let g of glyphs){let i=chars.indexOf(g.ch),x=CX+(i-(chars.length-1)/2)*W*.76/Math.max(1,chars.length);glyph(g.ch,g.x,CY-d,.75);ctx.globalAlpha=.15+b*.65;line(g.x,CY-d+fs*.42,x,CY+d-fs*.42)}for(let i=0;i<chars.length;i++)glyph(chars[i],CX+(i-(chars.length-1)/2)*W*.76/Math.max(1,chars.length),CY+d,.75)}break;

 }
});
