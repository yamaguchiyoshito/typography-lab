// 1192–1199: visual traces of material generation.
(()=>{
const specs=[
['削り出しの工程','字形の一側から削り出した面と工具跡を描く。','加工進行','工具間隔'],
['筆圧の蓄積','重なる筆圧の層を点の密度として表す。','圧力','積層量'],
['乾燥による収縮','材料が局所単位で収縮する状態を模擬する。','収縮率','区画尺度'],
['修復の継ぎ目','断片をずらした継ぎ目を金属色風の線で補修する。','亀裂数','修復幅'],
['制作工程の重層','下書き・下地・完成像を位置差のある層で表示する。','工程位置','層の差'],
['版の剥離','文字を転写した版の一部が持ち上がる。','剥離位置','持ち上げ幅'],
['堆積と研磨','粒の堆積に対する研磨の深さを表す。','堆積量','研磨深さ'],
['刻印の重ね打ち','繰り返し位置をずらして押す工程を描く。','押印回数','位置誤差']
];
registerTechniques(specs.map((s,i)=>[1192+i,'文字の'+s[0],'素材・生成行為',s[1],s[2],s[3],'制作・加工の痕跡を字形の点と層で模擬する。']),function(a,b,CX,CY){
 const i=mode-1192,n=2+Math.round(a*12),D=fs*(.05+b*.55),M=(x,y,r=step*.45,o=1)=>{ctx.globalAlpha=o;dot(x,y,r)};
 ctx.save();
 switch(i){
 case 0:{let x=W*(.15+a*.7),s=step*(2+b*8);for(let p of pts)if(p.x<x)M(p.x,p.y);for(let j=0;j<edges.length;j+=Math.round(2+b*8)){let p=edges[j];if(p.x>=x)line(p.x,p.y,p.x+s,p.y+s*.25)}}break;
 case 1:for(let j=0;j<pts.length;j++){let p=pts[j];if(rand(j)<.2+a*.8)for(let k=0;k<1+Math.round(b*4);k++)M(p.x+(rand(j+k*31)-.5)*step*2,p.y+(rand(j+k*91)-.5)*step*2,step*(.2+a*.45),.42)}break;
 case 2:{let s=step*(3+b*12);for(let p of pts){let x=Math.floor(p.x/s)*s+s/2,y=Math.floor(p.y/s)*s+s/2;M(mix(p.x,x,a*.65),mix(p.y,y,a*.65))}}break;
 case 3:for(let p of pts){let k=Math.floor(p.x/(W/n));M(p.x+Math.sin(k)*D*.4,p.y+Math.cos(k)*D*.4)}ctx.globalAlpha=.65;ctx.strokeStyle=ink();ctx.lineWidth=.5+b*3;for(let j=1;j<n;j++){let x=W*j/n;line(x-fs*.08,CY-fs*.48,x+fs*.08,CY+fs*.48)}break;
 case 4:whole(CX-D,CY-D*.5,.96,0,.22);whole(CX+D*.5,CY+D*.3,.96,0,.25+a*.25);whole(CX,CY,.95,0,.25+a*.75);break;
 case 5:{let x=W*(.1+a*.8);for(let p of pts){let u=Math.max(0,p.x-x)/W;M(p.x-u*D,p.y-u*D*3)}ctx.globalAlpha=.3;line(x,CY-fs*.65,x,CY+fs*.65)}break;
 case 6:for(let j=0;j<pts.length;j++){let p=pts[j];if(rand(j)<.25+a*.75&&p.d>b*2.5)M(p.x,p.y,step*(.4+a*.65),.6+b*.4)}break;
 case 7:for(let j=0;j<n;j++)whole(CX+(rand(j)-.5)*D,CY+(rand(j+17)-.5)*D,1,0,.24+(j/n)*.28);break;
 }
 ctx.restore()
});
})();
