// 1148–1163: time as structure; deterministic from seed and time.
(()=>{
const specs=[
['遅延する影','現在像と遅れた影を時間差で移動する。','遅延量','影の距離'],
['未来像の先行','本体より先に現れる半透明の像を描く。','先行時間','先行濃度'],
['履歴の分岐','同一の起点から複数の過去像を分岐させる。','分岐数','分岐角'],
['不可逆な消失','一定の時間までに失われる断片を描く。','消失速度','断片尺度'],
['局所時間の逆転','文字内の領域ごとに時間方向を逆にする。','領域数','変位量'],
['因果の伝播波','前の文字の変形が次の文字へ遅れて届く。','伝播遅延','波の幅'],
['時間の分層','異なる時刻を縦の層として同時に見る。','時刻数','層間隔'],
['分岐未来の収束','離れた複数の可能な像が一つへ収束する。','可能性数','収束速度'],
['時間の不連続面','文字の両側で時刻を飛躍させる。','不連続位置','時刻差'],
['時間の圧縮束','離れた時刻を重ねて一本の束に圧縮する。','記録数','圧縮率'],
['回顧的な再編集','過去の断片の配置を現在の規則で並べ替える。','編集間隔','編集強度'],
['因果の待ち行列','文字ごとに異なる待ち時間を挿入する。','待ち時間','残存時間'],
['時間の波形窓','文字の各位置に別の時間窓を設定する。','窓周波数','開放時間'],
['時間の重み勾配','新旧の像が異なる速度で薄くなる。','履歴長','減衰率'],
['記憶の固定点','一部を固定し、その周囲だけ時間進行させる。','固定範囲','運動幅'],
['生成と消去の非対称','生成と消去の速度が異なる周期を描く。','生成速度','消去速度']
];
registerTechniques(specs.map((s,i)=>[1148+i,'文字の'+s[0],'時間・因果構造',s[1],s[2],s[3],'時刻を入力とする決定的な描画。実際の履歴録画ではない。']),function(a,b,CX,CY){
 const i=mode-1148,n=3+Math.round(a*8),D=fs*(.1+b*.8),wave=(time,k=0)=>Math.sin(time+k),phase=(t*.55)%1;
 const M=(x,y,r=step*.45,o=1)=>{ctx.globalAlpha=o;dot(x,y,r)};
 ctx.save();
 switch(i){
 case 0:whole(CX+wave(t-a*4)*D,CY+D*.28,1,0,.25+b*.28);whole(CX+wave(t)*D,CY);break;
 case 1:whole(CX+wave(t+a*4)*fs*.5,CY-fs*.12,1,0,.15+b*.6);whole(CX+wave(t)*fs*.5,CY,1,0,.95);break;
 case 2:for(let j=0;j<n;j++){let q=j/(n-1)-.5;whole(CX+q*D*2,CY+q*q*fs,1-q*q*.4,q*b*.8,.6/n+.09)}whole(CX,CY,1,0,.85);break;
 case 3:{let cut=Math.min(.94,(t*(.15+a*.55))%1),s=Math.max(step,fs*(.05+b*.25));for(let p of pts){let k=Math.floor(p.x/s)+Math.floor(p.y/s)*97;if(rand(k)>cut)M(p.x,p.y)}}break;
 case 4:for(let p of pts){let k=Math.floor(p.x/(W/n));M(p.x,p.y+Math.sin((k%2?-t:t)+k*.8)*D*.6)}break;
 case 5:for(let j=0;j<glyphs.length;j++){let g=glyphs[j];glyph(g.ch,g.x,CY+Math.sin(t-j*(.2+a*1.6))*D,.9,0,.9)}break;
 case 6:for(let j=0;j<n;j++){let y=CY+(j-(n-1)/2)*fs*(.12+b*.2);whole(CX+Math.sin(t-j*.25)*fs*.3,y,.45,0,.75)}break;
 case 7:{let convergence=(1+Math.cos(t*(.3+b*2)))*.5;for(let j=0;j<n;j++){let q=j*TAU/n;whole(CX+Math.cos(q)*D*convergence*1.3,CY+Math.sin(q)*D*convergence*1.3,.85,0,.78/n+.1)}}break;
 case 8:{let x=W*(.2+a*.6);for(let p of pts)M(p.x,p.y+Math.sin(t+(p.x>=x?b*4:0))*fs*.35)}break;
 case 9:for(let j=0;j<n;j++)whole(CX+j*(1-b)*fs*.1,CY+Math.sin(t-j*.4)*(1-b)*fs*.45,.85,0,.55);break;
 case 10:for(let p of pts){let k=Math.floor(p.x/(W/n)),x=p.x+(rand(k+Math.floor(t*.6))-.5)*D;M(x,p.y+Math.sin(k)*D*.45)}break;
 case 11:for(let j=0;j<glyphs.length;j++){let g=glyphs[j],z=((t*.6-j*(.07+a*.3))%1+1)%1;glyph(g.ch,g.x,CY,.92,0,z<b*.85+.1?.95:.13)}break;
 case 12:for(let p of pts)if((Math.sin(p.x/W*TAU*n-t)+1)/2<b*.85+.08)M(p.x,p.y);break;
 case 13:for(let j=n-1;j>=0;j--)whole(CX+Math.sin(t-j*.18)*fs*.5,CY+j*fs*.055,.9,0,Math.exp(-j*(.15+b*.5))*.9);break;
 case 14:for(let p of pts){let f=Math.max(0,Math.abs(p.x-CX)/(W*.4)-a*.65);M(p.x,p.y+Math.sin(t+p.x*.04)*D*f)}break;
 case 15:{let q=(t*.4)%1,turn=.15+a*.65,f=q<turn?q/turn:Math.max(0,1-(q-turn)/Math.max(.07,(1-turn)*(1-b*.85)));for(let j=0;j<pts.length;j++)if(rand(j)<.12+f*.88)M(pts[j].x,pts[j].y,step*(.35+b*.22),.95)}break;
 }
 ctx.restore()
});
})();
