// 1132–1147: relational typography, without linguistic inference.
(()=>{
const specs=[
['隣接変形伝播','中心から隣接文字へ変形量を順番に伝える。','伝播速度','変形量'],
['境界交渉','隣接する文字の占有幅を交互に交換する。','交渉周期','幅の偏り'],
['字形の相互侵入','隣接文字を部分的に重ね、共有領域を強調する。','重なり','濃度差'],
['文字の空間配分','文字間の空間資源を重みで再配分する。','配分の偏り','文字拡大'],
['隣接の張力線','文字の距離に応じた弧で張力を表示する。','弧の高さ','張力強度'],
['文字の引力と斥力','字形間の引力と斥力を位置変化で表す。','引力','斥力'],
['関係の階層樹','隣接文字を二分木の葉に配置する。','階層数','枝の長さ'],
['関係のハブ','中心文字と周辺文字の放射状の関係を作る。','中心文字','半径'],
['相互参照の弦','円上の文字を異なる間隔の弦で結ぶ。','接続間隔','弦の濃さ'],
['文字間の距離行列','文字位置の差を小さな行列へ変換する。','距離尺度','セル間隔'],
['関係の二部グラフ','偶数・奇数位置を二群に分け接続する。','接続密度','群の距離'],
['橋渡し文字','二群の間に橋渡しになる文字を浮かべる。','橋の位置','群間隔'],
['文字群の凝集','連続する文字を小群にまとめて配置する。','群サイズ','凝集度'],
['文字の周回依存','先行文字の位置から次の位置を導く。','位相差','振幅'],
['関係の消長','文字間の接続を順次出現・消失させる。','接続速度','残存率'],
['文字の重心交渉','重みを変えながら共通重心から位置を調整する。','重みの偏り','広がり']
];
registerTechniques(specs.map((s,i)=>[1132+i,'文字の'+s[0],'文字間の関係構造',s[1],s[2],s[3],'入力順序と字形位置に基づく関係構造。意味解析は行わない。']),function(a,b,CX,CY){
 const i=mode-1132,n=glyphs.length,r=Math.min(W,H)*(.16+b*.22),n1=Math.max(1,n-1);
 const pos=glyphs.map((g,j)=>({g,j,x:W*.12+W*.76*j/n1,y:CY}));
 const G=(p,s=1,o=1)=>glyph(p.g.ch,p.x,p.y,s,0,o);const L=(p,q,op=.45)=>{ctx.globalAlpha=op;line(p.x,p.y,q.x,q.y)};
 if(!n)return;
 ctx.save();ctx.lineWidth=1+b*1.3;
 switch(i){
 case 0:for(let p of pos){let z=Math.sin(t*(.5+a*3)-p.j*.8);p.y+=z*fs*b*.55;G(p,.75+b*.25*z)}break;
 case 1:for(let p of pos){let k=Math.sin(p.j*2+t*(.5+a*4))*b;ctx.save();ctx.translate(p.x,p.y);ctx.scale(1+k*.7,1);glyph(p.g.ch,0,0,.9,0,.9);ctx.restore()}break;
 case 2:for(let p of pos){p.x=mix(p.x,CX,a*.8);G(p,.95,p.j%2?.3+b*.6:1)}break;
 case 3:{let weights=pos.map(p=>1+a*Math.sin(p.j*1.7)),sum=weights.reduce((x,y)=>x+y,0),x=W*.1;for(let p of pos){let w=W*.8*weights[p.j]/sum;p.x=x+w/2;x+=w;G(p,.45+b*.65*weights[p.j])}}break;
 case 4:for(let p of pos)G(p,.76);for(let j=1;j<n;j++){let p=pos[j-1],q=pos[j];ctx.globalAlpha=.25+b*.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo((p.x+q.x)/2,CY-fs*(.35+a*1.2),q.x,q.y);ctx.stroke()}break;
 case 5:for(let p of pos){p.x=CX+(p.x-CX)*(1-.6*a+.35*b);p.y+=Math.cos(p.j*2+t)*b*fs*.45;G(p,.88)}break;
 case 6:{let depth=1+Math.round(a*4);for(let p of pos){p.y=CY+r*.65;G(p,.6);let q=p;for(let k=1;k<=depth;k++){let group=2**k,j=Math.floor(p.j/group)*group+(group-1)/2,x=W*.12+W*.76*Math.min(n-1,j)/n1,y=CY+r*.65-k*fs*(.15+b*.22);L(q,{x,y},.4);q={x,y}}}}break;
 case 7:{let hub=Math.min(n-1,Math.round(a*n1)),z=pos[hub];z.x=CX;z.y=CY;for(let p of pos){if(p===z){G(p,1.15);continue}let ang=p.j*TAU/Math.max(1,n);p.x=CX+r*Math.cos(ang);p.y=CY+r*Math.sin(ang);L(z,p,.4);G(p,.65)}}break;
 case 8:{for(let p of pos){let ang=p.j*TAU/Math.max(1,n);p.x=CX+r*Math.cos(ang);p.y=CY+r*Math.sin(ang);G(p,.65)}for(let p of pos)L(p,pos[(p.j+1+Math.round(a*Math.max(1,n-2)))%n],.2+b*.7)}break;
 case 9:{let d=Math.min(H*.65,W*.7)/Math.max(1,n),gap=d*b*.65;for(let y=0;y<n;y++)for(let x=0;x<n;x++){ctx.globalAlpha=.12+.85*(1-Math.pow(Math.abs(x-y)/n1,.2+a*3));ctx.fillRect(CX+(x-n/2)*d+gap/2,CY+(y-n/2)*d+gap/2,d-gap,d-gap)}for(let p of pos)glyph(p.g.ch,CX+(p.j-n/2+.5)*d,CY-n*d/2-d*.45,.32,0,.8)}break;
 case 10:for(let p of pos){p.x=W*.2+W*.6*Math.floor(p.j/2)/Math.max(1,Math.ceil(n/2)-1);p.y=CY+(p.j%2?1:-1)*r;G(p,.65)}for(let p of pos)for(let q of pos)if(p.j%2!==q.j%2&&p.j<q.j&&rand(p.j*31+q.j)<.15+a*.8)L(p,q,.35);break;
 case 11:{let k=Math.round(a*n1);for(let p of pos){p.y=CY+(p.j<k?-1:p.j>k?1:0)*r*.7;p.x+=p.j===k?0:(p.j<k?-1:1)*fs*b*.18;G(p,p.j===k?1.2:.65)}for(let j=1;j<n;j++)L(pos[j-1],pos[j],.4)}break;
 case 12:{let k=2+Math.floor(a*5);for(let p of pos){let group=Math.floor(p.j/k),first=pos[group*k].x;p.x=mix(p.x,first,b*.7);p.y+=Math.sin(group*2)*r*.35;G(p,.8)}}break;
 case 13:for(let p of pos){p.y+=r*.65*Math.sin(t+p.j*(.2+a*2));G(p,.8);if(p.j)L(pos[p.j-1],p,.25)}break;
 case 14:for(let p of pos)G(p,.75);for(let j=1;j<n;j++)if((Math.sin(t*(1+a*5)-j)+1)/2<b*.9+.08)L(pos[j-1],pos[j],.8);break;
 case 15:{let total=pos.reduce((s,p)=>s+1+a*p.j,0),center=pos.reduce((s,p)=>s+p.x*(1+a*p.j),0)/total;for(let p of pos){p.x=CX+(p.x-center)*(.6+b*.7);G(p,.85);L({x:CX,y:CY+fs},p,.3)}ctx.globalAlpha=.9;dot(CX,CY+fs,4)}break;
 }
 ctx.restore()
});
})();
