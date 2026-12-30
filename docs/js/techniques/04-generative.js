// 生成 — register stable zero-based IDs.
registerTechniques([
[17,"文字の再帰的生成","生成","文字の内側に小さな文字が生まれる。","再帰深度","縮小率","文字マスク内に縮小文字を再帰配置。"],
[21,"文字のフラクタル化","生成","縮小された文字の反復から文字が立ち上がる。","縮小率","反復数","反復変換による自己相似パターン。"],
[47,"文字の小型反復","生成","小さな文字の集合で大きな文字を構成する。","小文字サイズ","密度","字形マスクの内部に入力文字を反復。"],
[57,"セル分割","生成","文字を多面体状のセルに分解する。","セル密度","境界幅","近傍のシード点への距離で色分けするボロノイ風表現。"],
[108,"三角形メッシュ","生成","字形を三角形の小片で敷き詰める。","分割サイズ","隙間","三角格子を文字マスク内で描画。"],
[113,"文字の雨","生成","文字が雨滴の軌跡として降り注ぐ。","雨量","落下速度","文字位置に結び付いた反復落下軌跡。"],
[131,"文字の浸水","生成","文字に沿って色が下から満ちていく。","水位","波の高さ","文字マスクを水位で切り分ける。"],
[132,"文字のライフゲーム","生成","字形を初期状態にセルの生死を繰り返す。","世代速度","初期密度","ConwayのB3/S23規則による実際のセル更新。"],
[133,"文字の拡散場","生成","濃度が字形から周囲に拡散していく。","拡散量","濃度対比","隣接セルの平均化による離散拡散の近似。"],
[137,"リサージュ文字","生成","異なる周期の振動が文字の軌道を形成する。","周波数比","軌道半径","正弦波の組合せによるリサージュ曲線。"],
[138,"ハーモノグラフ文字","生成","減衰する振動の合成で軌跡を描く。","減衰量","振動の位相差","振動を合成した曲線に文字を反復配置。"],
[160,"鏡像タイル","生成","文字を左右上下に反転してタイルを敷き詰める。","反復数","鏡像率","隣接タイルを交互に反転。"],
[161,"ペンローズ風文字タイル","生成","菱形の向きと色を変えて字形を充填する。","菱形サイズ","方向差","非周期性を保証しない菱形パターン。"],
[162,"ヒルベルト走査","生成","平面の再帰曲線で文字領域をたどる。","再帰次数","線幅","ヒルベルト曲線を生成し文字領域を強調。"],
[188,"文字の回転対称化","生成","字形を回転複製して中心対称の形をつくる。","対称次数","複製距離","中心まわりの回転群を適用。"],
[200,"文字のL-system分岐","生成","文字の輪郭から文法規則で枝を成長させる。","展開世代","分岐角","F→F[+F]F[-F]Fの置換とタートル描画。"],
[201,"文字の反応拡散模様","生成","字形を初期条件として反応と拡散の模様を育てる。","反応係数","生成速度","Gray-Scottモデルの離散更新を限定した格子で実行。"],
[202,"文字の侵入パーコレーション","生成","隣接するセルへ不均一に浸透する形を描く。","浸透率","隣接粗さ","文字領域から閾値付きの近傍伝播を反復。"],
[207,"文字の輪郭反復スタンプ","生成","輪郭の位置に小さな字形を押し重ねる。","スタンプ間隔","スタンプサイズ","境界点に入力した文字を反復配置。"],
[220,"文字の距離ランク","生成","文字内部を深さの順位で段階的に着色する。","階級数","色相幅","距離場の順位分位を離散化する。"],
[221,"文字のボロノイ境界骨格","生成","離れた代表点間の境界を字形内に残す。","代表点数","境界厚さ","最近接点と第二近接点の距離差による近似境界。"],
[315,"ペンプロッタ走査","生成","細いペンが文字を線単位で描画する。","描画速度","線幅","占有区間を走査順に描く。"],
[316,"輪郭巡回スタンプ","生成","輪郭を順番にたどって印を残す。","巡回速度","印の大きさ","行順の境界標本を順次描画。厳密な閉輪郭追跡ではない。"],
[317,"文字のストローク積層","生成","筆画の塊が一段ずつ重なるように描く。","出現速度","層のずれ","連結成分を固定順序で段階的に提示。筆順の復元ではない。"],
[318,"文字の成長前線","生成","選んだ文字点から形の内部を伝って成長する。","成長速度","前線幅","最大連結成分の測地距離に基づく領域拡張。"],
[320,"文字の弧線パッキング","生成","文字面を細い弧線の集合で充填する。","弧の半径","弧の密度","マスク標本へ回転した円弧を描く。"],
[321,"文字の六角セル充填","生成","六角形のタイルで文字の面を仕切る。","セルサイズ","隙間","六角格子をマスク中心点でサンプリング。"],
[342,"ターゲット文字の縞状混合","生成","二つの文字の断片を交互の帯で合成する。","帯幅","混合位相","二つのマスクから交互の領域を選択。"],
[343,"ターゲット文字の円環混合","生成","二つの文字像を中心から円環状に選択して合成する。","円環幅","混合位相","中心からの距離の周期で二つのマスクを選択。"],
[344,"ターゲット文字の市松混合","生成","二つの文字像を市松状のパネルに割り当てる。","パネルサイズ","混合比","市松セルで条件を変えてマスクを選択。"]
], function draw(a,b,CX,CY){
 switch(mode){
case 17:{let levels=1+Math.floor(a*4),shrink=.22+b*.4;for(let level=0;level<levels;level++){let count=Math.min(180,Math.pow(4,level)),s=Math.pow(shrink,level),source=pts.length?pts:[{x:CX,y:CY}];for(let i=0;i<count;i++){let p=source[Math.floor(rand(i+level*89)*source.length)];whole(level?p.x:CX,level?p.y:CY,s,0,level?.55:.13)}}}break;

case 21:{let n=1+Math.floor(b*5),s=.25+a*.43;for(let level=0;level<n;level++){let k=Math.min(200,Math.pow(3,level));for(let i=0;i<k;i++){let angle=TAU*i/k+t*.12;whole(CX+Math.cos(angle)*W*.28*(1-Math.pow(s,level)),CY+Math.sin(angle)*H*.27*(1-Math.pow(s,level)),Math.pow(s,level),angle*.15,level===0?.18:.67)}}}break;

case 47:{let sz=5+a*17,chars=Array.from(word());ctx.font=font(sz);ctx.textAlign='center';ctx.textBaseline='middle';for(let y=sz/2;y<H;y+=sz*(.9+(1-b)*.55))for(let x=sz/2;x<W;x+=sz*(.9+(1-b)*.55)){if(grid[Math.floor(y/step)*gw+Math.floor(x/step)]>0){ctx.globalAlpha=.6+rand(x+y)*.4;ctx.fillText(chars[Math.floor(rand(x*17+y)*chars.length)],x,y)}}}break;

case 57:{let spacing=12+(1-a)*55;for(let p of pts){let cx=Math.floor(p.x/spacing),cy=Math.floor(p.y/spacing),best=1e9,second=1e9,id=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){let k=(cx+i)*131+(cy+j)*713,sx=(cx+i+.15+.7*rand(k))*spacing,sy=(cy+j+.15+.7*rand(k+1))*spacing,d=Math.hypot(p.x-sx,p.y-sy);if(d<best){second=best;best=d;id=k}else if(d<second)second=d}if(second-best>1+b*spacing*.22){ctx.globalAlpha=.35+rand(id)*.65;dot(p.x,p.y,step*.65)}}}break;

case 108:{let gap=6+a*25,hh=gap*.866,r=1-b*.65;for(let y=0;y<H;y+=hh)for(let x=0;x<W;x+=gap){let cx=x+gap/2,cy=y+hh/2;if(!grid[Math.floor(cy/step)*gw+Math.floor(cx/step)])continue;ctx.globalAlpha=.35+rand(x+y)*.6;ctx.beginPath();ctx.moveTo(cx-gap*.5*r,cy+hh*.5*r);ctx.lineTo(cx+gap*.5*r,cy+hh*.5*r);ctx.lineTo(cx,cy-hh*.5*r);ctx.closePath();ctx.fill()}}break;

case 113:{let n=Math.min(pts.length,Math.floor(100+a*1800));for(let i=0;i<n;i++){let p=pts[Math.floor(rand(i)*pts.length)];if(!p)continue;let q=(t*(.3+b*1.8)+rand(i+91))%1,y=p.y+q*H*.4;if(y<H){ctx.globalAlpha=(1-q)*.63;line(p.x,y,p.x,y-3-q*20);dot(p.x,y,step*.45)}}for(let i=0;i<pts.length;i+=4){ctx.globalAlpha=.3;dot(pts[i].x,pts[i].y,step*.55)}}break;

case 131:{let water=CY+(a-.5)*fs*1.7;for(let p of pts){let y=water+Math.sin(p.x*.045+t*2)*b*fs*.25;ctx.fillStyle=p.y>y?'#54bdc5':ink();ctx.globalAlpha=p.y>y?.95:.35;dot(p.x,p.y,step*.73)}}break;

case 132:{let key='life'+Math.round(b*100),generation=Math.floor(t*(.5+a*10))%23,m=analysisCache[key];if(!m||m.gen>generation){let arr=new Uint8Array(gw*gh);for(let p of pts){let k=Math.floor(p.y/step)*gw+Math.floor(p.x/step);if(rand(k)<.2+b*.8)arr[k]=1}m={gen:0,arr};analysisCache[key]=m}while(m.gen<generation){let next=new Uint8Array(gw*gh);for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){let j=y*gw+x,n=m.arr[j-1]+m.arr[j+1]+m.arr[j-gw]+m.arr[j+gw]+m.arr[j-gw-1]+m.arr[j-gw+1]+m.arr[j+gw-1]+m.arr[j+gw+1];if(n===3||(m.arr[j]&&n===2))next[j]=1}m.arr=next;m.gen++}ctx.globalAlpha=.12;for(let i=0;i<pts.length;i+=3)dot(pts[i].x,pts[i].y,step*.45);ctx.globalAlpha=1;for(let j=0;j<m.arr.length;j++)if(m.arr[j])ctx.fillRect(j%gw*step,Math.floor(j/gw)*step,step*.86,step*.86)}break;

case 133:{let key='diff',gen=Math.floor(a*18),m=analysisCache[key];if(!m||m.gen>gen){m={gen:0,arr:Float32Array.from(grid,d=>d>0?1:0)};analysisCache[key]=m}while(m.gen<gen){let next=new Float32Array(gw*gh);for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){let j=y*gw+x;next[j]=m.arr[j]*.4+(m.arr[j-1]+m.arr[j+1]+m.arr[j-gw]+m.arr[j+gw])*.15}m.arr=next;m.gen++}for(let j=0;j<m.arr.length;j++){let v=m.arr[j];if(v>.035){ctx.globalAlpha=clamp(Math.pow(v,.4+b*1.4));dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.68)}}}break;

case 137:{let n=glyphs.length,r=Math.min(W,H)*(.12+b*.33),ratio=1+Math.floor(a*5);for(let i=0;i<n;i++){let q=t*.6+i*TAU/Math.max(1,n);glyph(glyphs[i].ch,CX+Math.sin(q*ratio)*r,CY+Math.cos(q*(ratio+1))*r,.66)}}break;

case 138:{let n=70+Math.floor((1-a)*130),r=Math.min(W,H)*.43,chars=Array.from(word());for(let i=0;i<n;i++){let q=i/n*TAU*4,decay=Math.exp(-q*(.018+a*.07)),x=CX+r*decay*Math.sin(q*2+t*.1),y=CY+r*decay*Math.sin(q*3+b*TAU);ctx.globalAlpha=.22+.5*decay;glyph(chars[i%chars.length],x,y,.17+decay*.12,0,.2+.6*decay)}}break;

case 160:{let n=2+Math.floor(a*7),rows=Math.ceil(n*.7);for(let y=0;y<rows;y++)for(let x=0;x<n;x++){ctx.save();ctx.translate((x+.5)*W/n,(y+.5)*H/rows);ctx.scale(x%2&&b>.1?-1:1,y%2&&b>.5?-1:1);glyph(word(),0,0,Math.min(.8,.95/n),0,.75);ctx.restore()}}break;

case 161:{let gap=6+a*25,co=Math.cos(b*Math.PI*.45),si=Math.sin(b*Math.PI*.45),size=gap*.48;for(let y=0;y<H;y+=gap*.8)for(let x=0;x<W;x+=gap){let xx=x+(Math.floor(y/(gap*.8))%2)*gap*.5;if(!grid[Math.floor(y/step)*gw+Math.floor(xx/step)]||xx>W)continue;ctx.save();ctx.translate(xx,y);ctx.rotate((rand(x+y)>.5?1:-1)*Math.atan2(si,co));ctx.globalAlpha=.4+rand(x*3+y)*.55;ctx.beginPath();ctx.moveTo(-size,0);ctx.lineTo(0,-size*.7);ctx.lineTo(size,0);ctx.lineTo(0,size*.7);ctx.closePath();ctx.fill();ctx.restore()}}break;

case 162:{let n=2**(3+Math.floor(a*5)),size=Math.min(W,H)*.82,scale=size/n,ox=CX-size/2,oy=CY-size/2,prev=null;ctx.lineWidth=.5+b*2;for(let i=0;i<n*n;i++){let [u,v]=hilbert(n,i),x=ox+(u+.5)*scale,y=oy+(v+.5)*scale,active=grid[Math.floor(y/step)*gw+Math.floor(x/step)]>0;if(prev){ctx.globalAlpha=active&&prev.active?.92:.025;line(prev.x,prev.y,x,y)}prev={x,y,active}}}break;

case 188:{let n=2+Math.floor(a*10),r=Math.min(W,H)*b*.3;for(let i=0;i<n;i++){let q=i*TAU/n+t*.09;glyph(word(),CX+Math.cos(q)*r,CY+Math.sin(q)*r,Math.min(.85,.55+1/n),q,.55)}}break;

case 200:{let gen=1+Math.floor(a*3),str='F';for(let i=0;i<gen;i++)str=str.replaceAll('F','F[+F]F[-F]F');let count=Math.min(12,edges.length),len=2+fs*.10/(gen+1),ang=.15+b*1.1;ctx.globalAlpha=.12;whole(CX,CY,1,0,.12);for(let i=0;i<count;i++){let p=edges[Math.floor(i*edges.length/count)],x=p.x,y=p.y,q=rand(i)*TAU,stack=[];ctx.globalAlpha=.65;for(let c of str){if(c==='F'){let X=x+Math.cos(q)*len,Y=y+Math.sin(q)*len;line(x,y,X,Y);x=X;y=Y}else if(c==='+')q+=ang;else if(c==='-')q-=ang;else if(c==='[')stack.push([x,y,q]);else if(c===']')[x,y,q]=stack.pop()}}}break;

case 201:{let nx=Math.ceil(gw/2),ny=Math.ceil(gh/2),N=nx*ny,key='rd'+Math.round(a*100),m=analysisCache[key],gen=Math.floor(t*(8+b*38))%150;if(!m||m.gen>gen){let u=new Float32Array(N).fill(1),v=new Float32Array(N);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)if(grid[Math.min(gh-1,y*2)*gw+Math.min(gw-1,x*2)]>0){u[y*nx+x]=.5;v[y*nx+x]=.27+rand(x+y*nx)*.15}m={u,v,gen:0};analysisCache[key]=m}let feed=.025+a*.035,kill=.058;while(m.gen<gen){let u=new Float32Array(m.u),v=new Float32Array(m.v);for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){let j=y*nx+x,U=m.u[j],V=m.v[j],lu=m.u[j-1]+m.u[j+1]+m.u[j-nx]+m.u[j+nx]-4*U,lv=m.v[j-1]+m.v[j+1]+m.v[j-nx]+m.v[j+nx]-4*V,re=U*V*V;u[j]=clamp(U+.16*lu-re+feed*(1-U));v[j]=clamp(V+.08*lv+re-(feed+kill)*V)}m.u=u;m.v=v;m.gen++}for(let j=0;j<N;j++){let v=m.v[j];if(v>.012){ctx.globalAlpha=clamp(v*3.2);ctx.fillStyle='hsl('+Math.round(190-v*180)+',73%,65%)';dot((j%nx+.5)*step*2,(Math.floor(j/nx)+.5)*step*2,step*1.25)}}}break;

case 202:{let range=1+Math.floor(a*13),key='perc'+range+'-'+Math.round(b*100),m=analysisCache[key];if(!m){let depth=new Uint8Array(gw*gh),queue=[];for(let j=0;j<depth.length;j++)if(grid[j]){depth[j]=1;queue.push(j)}for(let k=0;k<queue.length;k++){let j=queue[k],d=depth[j],x=j%gw,y=Math.floor(j/gw);if(d>range)continue;for(let z of [x>0?j-1:-1,x<gw-1?j+1:-1,y>0?j-gw:-1,y<gh-1?j+gw:-1])if(z>=0&&!depth[z]&&rand(z)<.92-b*.65){depth[z]=d+1;queue.push(z)}}m=analysisCache[key]=depth}for(let j=0;j<m.length;j++)if(m[j]){ctx.globalAlpha=.23+.77*(1-(m[j]-1)/(range+1));dot((j%gw+.5)*step,(Math.floor(j/gw)+.5)*step,step*.65)}}break;

case 207:{let inc=3+Math.floor(a*30),chars=Array.from(word());for(let i=0;i<edges.length;i+=inc){let p=edges[i];glyph(chars[i%chars.length],p.x,p.y,.035+b*.16,(rand(i)-.5)*.7,.85)}}break;

case 220:{let n=2+Math.floor(a*9);if(!analysisCache.ranks)analysisCache.ranks=pts.map(p=>p.d).sort((a,b)=>a-b);let ranks=analysisCache.ranks;for(let p of pts){let lo=0,hi=ranks.length;while(lo<hi){let mid=(lo+hi)>>1;if(ranks[mid]<p.d)lo=mid+1;else hi=mid}let k=Math.min(n-1,Math.floor(lo/Math.max(1,ranks.length)*n));ctx.fillStyle='hsl('+Math.round(200-k*b*180/n)+',68%,'+Math.round(38+k*45/n)+'%)';dot(p.x,p.y,step*.72)}}break;

case 221:{let n=4+Math.floor(a*45),nodes=Array.from({length:n},(_,i)=>pts[Math.floor(rand(i*17)*pts.length)]).filter(Boolean);for(let p of pts){let d1=Infinity,d2=Infinity;for(let q of nodes){let d=(p.x-q.x)**2+(p.y-q.y)**2;if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}let gap=Math.sqrt(d2)-Math.sqrt(d1);ctx.globalAlpha=gap<1+b*11?1:.07;dot(p.x,p.y,step*.7)}}break;

case 315:{let scan=((t*(.1+a*.7))%1)*gh;ctx.lineWidth=.6+b*step;for(let y=0;y<gh;y+=2){let start=-1;for(let x=0;x<=gw;x++){let g=x<gw&&grid[y*gw+x]>0;if(g&&start<0)start=x;if(!g&&start>=0){ctx.globalAlpha=y<scan?1:.13;line(start*step,y*step,x*step,y*step);start=-1}}}}break;

case 316:{let n=edges.length,amount=Math.floor(n*((t*(.08+a*.7))%1));for(let i=0;i<n;i+=2){let p=edges[i];ctx.globalAlpha=i<amount?1:.12;dot(p.x,p.y,.5+b*step*.9)}}break;

case 317:{let {lab,sizes}=compInfo(),n=sizes.length-1,vis=Math.floor((t*(.5+a*5))%Math.max(1,n+1));for(let p of pts){let id=lab[Math.floor(p.y/step)*gw+Math.floor(p.x/step)];ctx.globalAlpha=id<=vis?1:.15;dot(p.x+(rand(id)-.5)*b*14,p.y+(rand(id+5)-.5)*b*20,step*.69)}}break;

case 318:{let {lab,sizes}=compInfo(),id=sizes.indexOf(Math.max(...sizes)),m=geoDist(lab.indexOf(id)),limit=Math.max(1,m.dist[m.far]),r=(t*(2+a*18))%(limit+4),width=1+b*12;for(let p of pts){let d=m.dist[Math.floor(p.y/step)*gw+Math.floor(p.x/step)];ctx.globalAlpha=d<0?.14:d<r?1:Math.max(.1,.7*Math.exp(-(d-r)/width));dot(p.x,p.y,step*.67)}}break;

case 320:{let stride=2+Math.floor((1-b)*11),r=2+a*step*4;for(let i=0;i<pts.length;i+=stride){let p=pts[i],q=rand(i)*TAU;ctx.globalAlpha=.5+rand(i+4)*.4;ctx.beginPath();ctx.arc(p.x,p.y,r,q,q+Math.PI*.65);ctx.stroke()}}break;

case 321:{let r=3+a*13,dx=r*Math.sqrt(3),dy=r*1.5,rr=r*(.96-b*.55);for(let row=0,y=r;y<H;y+=dy,row++)for(let x=r+row%2*dx*.5;x<W;x+=dx){if(!grid[Math.floor(y/step)*gw+Math.floor(x/step)])continue;ctx.globalAlpha=.7+rand(x+y)*.3;ctx.beginPath();for(let k=0;k<6;k++){let q=k*TAU/6+Math.PI/6;k?ctx.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr):ctx.moveTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr)}ctx.closePath();ctx.fill()}}break;

case 342:case 343:case 344:{let tg=targetGrid(),gap=2+Math.floor(a*16);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let j=y*gw+x,q=mode===342?Math.floor((x+b*gap*2)/gap):mode===343?Math.floor((Math.hypot(x-gw/2,y-gh/2)+b*gap*2)/gap):Math.floor(x/gap)+Math.floor(y/gap)+(rand(j)<b*.3?1:0),use=q%2===0;if(use?grid[j]>0:tg[j]){ctx.fillStyle=use?ink():'#79c5cc';dot((x+.5)*step,(y+.5)*step,step*.7)}}}break;

 }
});
