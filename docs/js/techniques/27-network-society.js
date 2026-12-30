// Network models (stable IDs 660–689). Category-local helpers.
(()=>{
// graph edges [u,v,weight]; graph construction is deterministic for a given seed.
const edgeKey=(u,v)=>u<v?u+':'+v:v+':'+u;
function ring(n,r=.36){return Array.from({length:n},(_,i)=>{let u=i/n*TAU-Math.PI/2;return [W/2+Math.cos(u)*Math.min(W*.43,H*.49)*r/.46,H/2+Math.sin(u)*H*r]})}
function clusters(n,sep=.24){return Array.from({length:n},(_,i)=>{let side=i%2,k=Math.floor(i/2),m=Math.ceil(n/2),u=k/m*TAU;return [W/2+(side?1:-1)*W*sep+Math.cos(u)*W*.13,H/2+Math.sin(u)*H*.29]})}
function graph(n,prob=.25,base=true){let E=[],seen=new Set();function add(u,v,w){if(u===v||seen.has(edgeKey(u,v)))return;seen.add(edgeKey(u,v));E.push([u,v,w||1+Math.floor(rand(u*917+v*157+3)*9)])}if(base)for(let i=0;i<n;i++)add(i,(i+1)%n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand(i*1217+j*317+93)<prob)add(i,j);return E}
function adjacency(n,E){let A=Array.from({length:n},()=>[]);for(let [u,v,w] of E){A[u].push([v,w]);A[v].push([u,w])}return A}
function nodeLabel(i){return glyphs[i%glyphs.length]?.ch||'・'}
function drawNode(p,i,scale=.36,alpha=1,color=ink()){glyph(nodeLabel(i),p[0],p[1],scale,0,alpha,color)}
function drawEdges(P,E,alpha=.28,weight=0){for(let [u,v,w] of E){ctx.globalAlpha=alpha;ctx.lineWidth=.7+weight*w*.43;line(...P[u],...P[v])}ctx.lineWidth=1;ctx.globalAlpha=1}
function drawNodes(P,scale=.36,alpha=1){P.forEach((p,i)=>drawNode(p,i,scale,alpha))}
function pathInfo(A,root,weighted=false){let n=A.length,d=Array(n).fill(Infinity),previous=Array(n).fill(-1),seen=new Set();d[root]=0;for(let k=0;k<n;k++){let u=-1;for(let i=0;i<n;i++)if(!seen.has(i)&&(u<0||d[i]<d[u]))u=i;if(u<0||!Number.isFinite(d[u]))break;seen.add(u);for(let [v,w] of A[u]){let q=d[u]+(weighted?w:1);if(q<d[v]){d[v]=q;previous[v]=u}}}return {d,previous,order:[...seen]}}
function components(A,removed=new Set()){let c=Array(A.length).fill(-1),id=0;for(let i=0;i<A.length;i++){if(c[i]>=0||removed.has(i))continue;let queue=[i];c[i]=id;for(let j=0;j<queue.length;j++)for(let [v] of A[queue[j]])if(c[v]<0&&!removed.has(v)){c[v]=id;queue.push(v)}id++}return {c,count:id}}
function betweenness(A){let n=A.length,B=Array(n).fill(0);for(let s=0;s<n;s++){let P=Array.from({length:n},()=>[]),d=Array(n).fill(-1),sig=Array(n).fill(0),q=[s];d[s]=0;sig[s]=1;for(let k=0;k<q.length;k++){let u=q[k];for(let [v] of A[u]){if(d[v]<0){d[v]=d[u]+1;q.push(v)}if(d[v]===d[u]+1){sig[v]+=sig[u];P[v].push(u)}}}let delta=Array(n).fill(0);for(let k=q.length-1;k>=0;k--){let v=q[k];for(let u of P[v])delta[u]+=sig[u]/sig[v]*(1+delta[v]);if(v!==s)B[v]+=delta[v]}}return B.map(v=>v/2)}
function stateColor(v){return 'hsl('+Math.round(210-180*clamp(v))+',68%,62%)'}
function groupGraph(n,inside,outside){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand(i*1217+j*317+93)<(i%2===j%2?inside:outside))E.push([i,j,1+Math.floor(rand(i*73+j*31)*8)]);return E}
function arrow(p,q,sz){let angle=Math.atan2(q[1]-p[1],q[0]-p[0]),x=q[0]-Math.cos(angle)*fs*.25,y=q[1]-Math.sin(angle)*fs*.25;line(p[0],p[1],x,y);line(x,y,x-sz*Math.cos(angle-.43),y-sz*Math.sin(angle-.43));line(x,y,x-sz*Math.cos(angle+.43),y-sz*Math.sin(angle+.43))}

registerTechniques([
[660, "文字の環状格子ネットワーク", "ネットワーク・社会", "各文字が環上の近傍と規則的に接続される。", "近傍数", "環の大きさ", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[661, "文字のランダムグラフ", "ネットワーク・社会", "独立した確率で文字間の辺を生成する。", "接続確率", "ノード数", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[662, "文字のスモールワールド", "ネットワーク・社会", "環状格子の辺を確率的に付け替える。", "再配線確率", "近傍数", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[663, "文字の優先的選択ネットワーク", "ネットワーク・社会", "接続の多い文字ほど新規文字から選ばれやすい。", "新規接続数", "成長段階", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[664, "文字の二部グラフ", "ネットワーク・社会", "二つの文字集合の間だけに辺を生成する。", "接続確率", "集合間隔", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[665, "文字の多層ネットワーク", "ネットワーク・社会", "同じ文字を二層に配置して層内・層間の関係を示す。", "層内接続率", "層間距離", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[666, "文字の有向グラフ", "ネットワーク・社会", "方向のある文字間関係を矢印で描く。", "接続確率", "矢印サイズ", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[667, "文字の重み付きグラフ", "ネットワーク・社会", "文字間の関係に重みを割り当てる。", "接続確率", "線幅の差", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[668, "文字のコミュニティ構造", "ネットワーク・社会", "集団内と集団間の接続確率が異なるネットワーク。", "内部接続率", "外部接続率", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[669, "文字の橋の切断", "ネットワーク・社会", "集団をつないでいた辺が取り除かれる。", "橋の数", "切断の強さ", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[670, "文字の隣接行列", "ネットワーク・社会", "生成されたグラフを隣接行列へ変換する。", "接続確率", "セル間隔", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[671, "文字の次数分布", "ネットワーク・社会", "文字ノードごとの辺の数を頻度分布として表示する。", "接続確率", "ノード数", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[672, "文字の次数中心性", "ネットワーク・社会", "接続の多いノードを大きく描く。", "接続確率", "強調倍率", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[673, "文字の近接中心性", "ネットワーク・社会", "他のノードへの平均的な距離が短いノードを強調する。", "接続確率", "強調倍率", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[674, "文字の媒介中心性", "ネットワーク・社会", "多くの最短経路を中継するノードを強調する。", "接続確率", "強調倍率", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[675, "文字のk-core分解", "ネットワーク・社会", "次数の小さいノードを反復削除し密な核を抽出する。", "接続確率", "次数閾値", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[676, "文字の関節点", "ネットワーク・社会", "取り除くと連結成分が増える文字ノードを検出する。", "接続確率", "強調倍率", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[677, "文字の幅優先探索", "ネットワーク・社会", "起点から近い文字を順に訪問する。", "探索起点", "探索速度", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[678, "文字の深さ優先探索", "ネットワーク・社会", "分岐を深くたどってから戻る過程を描く。", "探索起点", "探索速度", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[679, "文字のダイクストラ経路", "ネットワーク・社会", "重み付きグラフの最短経路を求める。", "起点と終点", "経路強調", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[680, "文字の感染拡散", "ネットワーク・社会", "接続関係を介して感染状態が伝播する単純なSIモデル。", "感染確率", "進行速度", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[681, "文字の閾値カスケード", "ネットワーク・社会", "近傍の活性化割合が閾値を超えると状態が変わる。", "活性化閾値", "初期活性数", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[682, "文字の合意形成", "ネットワーク・社会", "近傍との平均化によって文字ノードの状態が変化する。", "同調の強さ", "更新速度", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[683, "文字の投票者モデル", "ネットワーク・社会", "選ばれた近傍の状態を確率的に模倣する。", "接続確率", "更新速度", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[684, "文字の限定信頼モデル", "ネットワーク・社会", "状態が近い相手とのみ意見を平均化する。", "信頼範囲", "同調の強さ", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[685, "文字の同類選好", "ネットワーク・社会", "似た属性を持つ文字が優先的に接続される。", "同類接続率", "集団の分離", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[686, "文字の意見分極", "ネットワーク・社会", "二集団の平均化と接触率の違いを視覚化する。", "初期状態の差", "集団間接触", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[687, "文字のネットワーク輻輳", "ネットワーク・社会", "文字のパケットが共有経路に集中して待ち行列を作る。", "流入量", "処理能力", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[688, "文字のネットワーク耐性", "ネットワーク・社会", "ノード除去後の連結成分を色分けして表示する。", "除去率", "標的除去の割合", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"],
[689, "文字の関係再配線", "ネットワーク・社会", "文字間の関係が保持・消失・再生成される。", "再配線率", "更新速度", "入力文字から作る合成ネットワークによる視覚実験。実社会の予測モデルではない。"]
],function draw(a,b,CX,CY){
const n0=Math.max(12,Math.min(24,glyphs.length*3));let n=n0,E,P,A;
switch(mode){
case 660:{P=ring(n,.23+b*.19);E=[];let k=1+Math.floor(a*5);for(let i=0;i<n;i++)for(let j=1;j<=k;j++)E.push([i,(i+j)%n,1]);drawEdges(P,E,.33);drawNodes(P,.38)}break;
case 661:{n=8+Math.floor(b*24);P=ring(n);E=graph(n,.04+a*.58,false);drawEdges(P,E);drawNodes(P,.34)}break;
case 662:{P=ring(n);E=[];let k=1+Math.floor(b*4),seen=new Set();for(let i=0;i<n;i++)for(let j=1;j<=k;j++){let v=(i+j)%n;if(rand(i*113+j*223)<a){let tries=0;do{v=Math.floor(rand(i*317+j*67+tries++)*n)}while((v===i||seen.has(edgeKey(i,v)))&&tries<50)}if(v!==i&&!seen.has(edgeKey(i,v))){seen.add(edgeKey(i,v));E.push([i,v,1])}}drawEdges(P,E,.35);drawNodes(P,.36)}break;
case 663:{n=7+Math.floor(b*23);P=ring(n);E=[[0,1,1],[1,2,1],[0,2,1]];let degree=Array(n).fill(0);degree[0]=degree[1]=degree[2]=2;for(let i=3;i<n;i++){let k=Math.min(i,1+Math.floor(a*4)),used=new Set();for(let j=0;j<k;j++){let total=degree.slice(0,i).reduce((s,v,u)=>s+(used.has(u)?0:v+1),0),q=rand(i*211+j*19)*total,v=0;for(;v<i-1;v++){if(used.has(v))continue;q-=degree[v]+1;if(q<0)break}if(used.has(v))v=Array.from({length:i},(_,k)=>k).find(k=>!used.has(k));used.add(v);E.push([i,v,1]);degree[i]++;degree[v]++}}drawEdges(P,E,.37);P.forEach((p,i)=>drawNode(p,i,.25+degree[i]/Math.max(...degree)*.5))}break;
case 664:{P=Array.from({length:n},(_,i)=>[CX+(i%2?1:-1)*W*(.12+b*.25),H*.11+Math.floor(i/2)/(Math.ceil(n/2)-1)*H*.78]);E=groupGraph(n,0,.08+a*.75);drawEdges(P,E,.32);drawNodes(P,.35)}break;
case 665:{n=Math.min(n,14);let P1=ring(n,.12),P2=ring(n,.12),gap=H*(.12+b*.24);P1=P1.map(([x,y])=>[x,y-gap]);P2=P2.map(([x,y])=>[x,y+gap]);drawEdges(P1,graph(n,.04+a*.35),.35);drawEdges(P2,graph(n,.08+a*.18),.35);for(let i=0;i<n;i++){ctx.globalAlpha=.22;line(...P1[i],...P2[i]);drawNode(P1[i],i,.28,1,'#79a9bb');drawNode(P2[i],i,.28)}}break;
case 666:{P=ring(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&rand(i*913+j*431)<a*.32+.03){ctx.globalAlpha=.37;arrow(P[i],P[j],3+b*9)}drawNodes(P,.36)}break;
case 667:{P=ring(n);E=graph(n,.04+a*.48);drawEdges(P,E,.4,b*1.4);drawNodes(P,.36)}break;
case 668:{P=clusters(n);E=groupGraph(n,.12+a*.8,.025+b*.32);drawEdges(P,E,.3);P.forEach((p,i)=>drawNode(p,i,.38,1,i%2?'#79a9bb':'#dfaa66'))}break;
case 669:{P=clusters(n);E=groupGraph(n,.55,0);let bridges=1+Math.floor(a*10);for(let i=0;i<bridges;i++){let u=(i*2)%n,v=(i*4+1)%n;if(v%2===0)v=(v+1)%n;E.push([u,v,1])}drawEdges(P,E.filter(([u,v])=>u%2===v%2),.3);let links=E.filter(([u,v])=>u%2!==v%2);for(let i=0;i<links.length;i++){let [u,v]=links[i];ctx.globalAlpha=i<Math.floor(b*links.length)?.07:.9;ctx.strokeStyle='#dfaa66';line(...P[u],...P[v])}ctx.strokeStyle=ink();drawNodes(P,.37)}break;
case 670:{n=Math.min(n,18);E=graph(n,.03+a*.62);A=adjacency(n,E);let sp=Math.min(W*.76,H*.76)/(n+1),gap=sp*(.03+b*.3);for(let i=0;i<n;i++){drawNode([CX+(i-(n-1)/2)*sp,CY-(n+1)/2*sp],i,Math.min(.28,sp/fs*.65));drawNode([CX-(n+1)/2*sp,CY+(i-(n-1)/2)*sp],i,Math.min(.28,sp/fs*.65));for(let j=0;j<n;j++){let on=A[i].some(([v])=>v===j);ctx.globalAlpha=on?.9:.08;ctx.fillRect(CX+(j-n/2)*sp+gap,CY+(i-n/2)*sp+gap,sp-gap*2,sp-gap*2)}}}break;
case 671:{n=10+Math.floor(b*26);E=graph(n,.03+a*.62,false);A=adjacency(n,E);let h=Array(n).fill(0);A.forEach(v=>h[v.length]++);let max=Math.max(...h),sp=W*.8/n;for(let i=0;i<n;i++){let x=W*.1+i*sp,y=H*.72-h[i]/max*H*.47;ctx.globalAlpha=.65;ctx.fillRect(x,y,sp*.72,H*.72-y);if(h[i]){glyph(String(i),x+sp*.36,H*.77,.17);glyph(String(h[i]),x+sp*.36,y-fs*.16,.18)}}}break;
case 672:case 673:case 674:{P=ring(n);E=graph(n,.03+a*.38);A=adjacency(n,E);let score=mode===672?A.map(v=>v.length):mode===673?A.map((_,i)=>{let {d}=pathInfo(A,i);return (n-1)/Math.max(1,d.reduce((s,v)=>s+v,0))}):betweenness(A);let max=Math.max(1e-9,...score);drawEdges(P,E,.26);P.forEach((p,i)=>{let q=score[i]/max;drawNode(p,i,.27+q*(.12+b*.55),.5+q*.5,stateColor(q))})}break;
case 675:{P=ring(n);E=graph(n,.03+a*.55);A=adjacency(n,E);let k=1+Math.floor(b*8),keep=new Set(Array.from({length:n},(_,i)=>i)),changed=true;while(changed){changed=false;for(let i of [...keep])if(A[i].filter(([v])=>keep.has(v)).length<k){keep.delete(i);changed=true}}drawEdges(P,E,.1);drawEdges(P,E.filter(([u,v])=>keep.has(u)&&keep.has(v)),.6);P.forEach((p,i)=>drawNode(p,i,keep.has(i)?.53:.28,keep.has(i)?1:.21))}break;
case 676:{P=clusters(n);E=groupGraph(n,.12+a*.44,0);for(let side=0;side<2;side++){let group=Array.from({length:n},(_,i)=>i).filter(i=>i%2===side);for(let j=0;j<group.length;j++){let u=group[j],v=group[(j+1)%group.length];if(!E.some(e=>edgeKey(e[0],e[1])===edgeKey(u,v)))E.push([u,v,1])}}E.push([0,1,1]);A=adjacency(n,E);let count=components(A).count;drawEdges(P,E,.35);P.forEach((p,i)=>{let important=components(A,new Set([i])).count>count;drawNode(p,i,important?.4+b*.5:.32,important?1:.5,important?'#dfaa66':ink());if(important)astroCircle(p[0],p[1],fs*(.23+b*.24),.8)})}break;
case 677:case 678:{P=ring(n);E=graph(n,.14);A=adjacency(n,E);let root=Math.floor(a*(n-1)),order=[],visited=new Set(),pred=Array(n).fill(-1);if(mode===677){let result=pathInfo(A,root);order=result.order;pred=result.previous}else{function dfs(u,parent){if(visited.has(u))return;visited.add(u);pred[u]=parent;order.push(u);for(let [v] of A[u])dfs(v,u)}dfs(root,-1)}let count=1+Math.floor(t*(1+b*8)+b*n*.4)%n,active=new Set(order.slice(0,count));drawEdges(P,E,.22);for(let i=1;i<count;i++){let v=order[i],u=pred[v];if(u>=0){ctx.globalAlpha=.8;ctx.strokeStyle='#dfaa66';line(...P[u],...P[v])}}ctx.strokeStyle=ink();P.forEach((p,i)=>drawNode(p,i,active.has(i)?.46:.31,active.has(i)?1:.24))}break;
case 679:{P=ring(n);E=graph(n,.16);A=adjacency(n,E);let root=Math.floor(a*(n-1)),end=(root+Math.floor(n*.55))%n,{previous}=pathInfo(A,root,true),path=[end];while(path.at(-1)!==root&&previous[path.at(-1)]>=0)path.push(previous[path.at(-1)]);drawEdges(P,E,.17);for(let i=1;i<path.length;i++){ctx.globalAlpha=.95;ctx.lineWidth=1+b*5;ctx.strokeStyle='#dfaa66';line(...P[path[i-1]],...P[path[i]])}ctx.lineWidth=1;ctx.strokeStyle=ink();P.forEach((p,i)=>drawNode(p,i,path.includes(i)?.48:.3,path.includes(i)?1:.3))}break;
case 680:case 681:{P=ring(n);E=graph(n,.12);A=adjacency(n,E);let active=Array(n).fill(false),initial=mode===680?1:1+Math.floor(b*5);for(let i=0;i<initial;i++)active[Math.floor(i*n/initial)]=true;let frames=mode===680?1+Math.floor(t*(.2+b*1.8))%6:1+Math.floor(t*2)%12;for(let k=0;k<frames;k++){let next=active.slice();for(let i=0;i<n;i++){if(active[i])continue;let count=A[i].filter(([v])=>active[v]).length;if(mode===680){if(count&&rand(i*73+k*319)<1-Math.pow(1-a*.65,count))next[i]=true}else if(count&&count/Math.max(1,A[i].length)>.08+a*.82)next[i]=true}active=next}drawEdges(P,E,.27);P.forEach((p,i)=>drawNode(p,i,active[i]?.54:.3,active[i]?1:.37,active[i]?'#dfaa66':ink()))}break;
case 682:case 683:case 684:case 686:{P=mode===686?clusters(n):ring(n);E=mode===686?groupGraph(n,.6,.02+b*.40):graph(n,mode===683?.02+a*.42:.15);A=adjacency(n,E);let states=Array.from({length:n},(_,i)=>mode===683?+(rand(i+72)>.5):mode===686?.5+(i%2?1:-1)*a*.48:rand(i+72));let steps=1+Math.floor((t+.3)*(2+b*18))%70;for(let k=0;k<steps;k++){if(mode===683){let u=Math.floor(rand(k*517+1)*n),v=A[u][Math.floor(rand(k*811+1)*A[u].length)]?.[0];if(v!=null)states[u]=states[v]}else{let next=states.slice(),mu=mode===682?.05+a*.85:mode===684?.05+b*.8:.2;for(let i=0;i<n;i++){let near=A[i].filter(([v])=>mode!==684||Math.abs(states[i]-states[v])<.02+a*.95);if(near.length){let mean=near.reduce((s,[v])=>s+states[v],0)/near.length;next[i]=states[i]+mu*(mean-states[i])}}states=next}}drawEdges(P,E,.24);P.forEach((p,i)=>drawNode(p,i,.38+Math.abs(states[i]-.5)*.35,.92,stateColor(states[i])))}break;
case 685:{P=clusters(n,.13+b*.2);E=groupGraph(n,.12+a*.86,.4*(1-a));drawEdges(P,E,.35);P.forEach((p,i)=>drawNode(p,i,.38,1,i%2?'#79a9bb':'#dfaa66'))}break;
case 687:{let flow=2+Math.floor(a*16),cap=1+Math.floor(b*15),slots=12,queue=Math.min(slots,Math.max(0,flow-cap)+Math.floor(t*flow*.4)%4);let x0=W*.12,x1=W*.88;ctx.globalAlpha=.44;line(x0,CY-H*.16,x1,CY-H*.16);line(x0,CY+H*.16,x1,CY+H*.16);for(let i=0;i<queue;i++)glyph(nodeLabel(i),CX-W*.03-i*W*.034,CY,.28,0,.95,'#dfaa66');for(let i=0;i<cap;i++){let u=(i/cap+t*.25)%1;glyph(nodeLabel(i),CX+u*W*.34,CY,.28,0,.82)}ctx.globalAlpha=.65;line(CX,CY-H*.16,CX,CY+H*.16);glyph(String(flow)+' → '+String(cap),CX,CY-H*.25,.35)}break;
case 688:{P=ring(n);E=graph(n,.13);A=adjacency(n,E);let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>(A[j].length*b+rand(j)*(1-b)*n)-(A[i].length*b+rand(i)*(1-b)*n)),removed=new Set(order.slice(0,Math.floor(a*n*.85))),{c}=components(A,removed);drawEdges(P,E.filter(([u,v])=>!removed.has(u)&&!removed.has(v)),.35);P.forEach((p,i)=>drawNode(p,i,removed.has(i)?.27:.45,removed.has(i)?.15:1,removed.has(i)?ink():astroHue((c[i]*.23)%1)))}break;
case 689:{P=ring(n);let frame=Math.floor(t*(.5+b*6)+b*5),base=graph(n,.13),changed=base.filter(([u,v])=>rand(u*17+v*93+frame*131)>a).concat(graph(n,a*.24,false).filter(([u,v])=>rand(u*71+v*117+frame*37)<.5));drawEdges(P,base,.1);drawEdges(P,changed,.55);drawNodes(P,.37)}break;
}

});
})();
