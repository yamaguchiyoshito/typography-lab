// 1285–1309: microtype builds the macro glyph. Metadata is shared with both
// arrangement selectors; IDs remain stable across all pages.
const metaGlyphSpecs=[
 ['fill','文字充填','字形内部を反復文字で埋める。','文字密度','字間','typography'],
 ['anisotropic','異方性充填','字形内部の文字方向を場所ごとに変える。','文字密度','回転幅','typography'],
 ['vertical','垂直充填','縦組みの文字列で大きな字形を構成する。','列密度','縦間隔','typography'],
 ['uneven','不均一充填','大小の文字を混在させる。','文字密度','大小差','typography'],
 ['outline','輪郭追従','字形の外周を小さな文字で輪郭化する。','文字間隔','輪郭幅','layout'],
 ['double','二重輪郭','字形の内外の輪郭を独立した文字列にする。','文字間隔','輪郭間隔','layout'],
 ['repeat-outline','輪郭反復','輪郭に沿う文字列を多層化する。','文字密度','輪郭間隔','layout'],
 ['skeleton','骨格追従','筆画の中心線を文字で構成する。','文字間隔','骨格幅','layout'],
 ['stroke','筆画追従','局所的な筆画の接線方向に文字を流す。','文字密度','接線方向','typography'],
 ['terminal','筆画端点','筆画の端に小文字を集約する。','文字密度','端点領域','layout'],
 ['density','密度勾配','文字の疎密で字形の階調を作る。','文字密度','勾配','typography'],
 ['size-gradient','サイズ勾配','文字の大きさを連続的に変える。','文字密度','大小差','typography'],
 ['tone','階調表現','文字の太さと透明度で字形の階調を作る。','文字密度','階調差','typography'],
 ['negative','ネガティブスペース','文字のない領域で大きな字形を形成する。','文字密度','余白幅','layout'],
 ['inverse','反転充填','字形の内外で文字方向と密度を切り替える。','文字密度','内外差','layout'],
 ['hollow','文字の空洞','文字の欠落と輪郭周辺の疎密で字形を表す。','文字密度','空洞幅','layout'],
 ['horizontal-strata','水平断層','文字列の水平帯をずらして字形を分割する。','帯密度','横ずれ','layout'],
 ['vertical-strata','垂直断層','縦方向の文字帯をずらして字形を再構成する。','帯密度','縦ずれ','layout'],
 ['sediment','文字地層','弧を描く文字列の積層で字形を表す。','層密度','層の曲率','layout'],
 ['self','自己相似文字','主題の字形を同一の文字で反復構成する。','反復密度','大小差','typography'],
 ['fractal','フラクタル文字','複数の解像度の文字を再帰的に配置する。','階層密度','階層差','typography'],
 ['nested','入れ子文字','大きな字形の内部に小さな文字列を包含する。','文字密度','包含尺度','typography'],
 ['coalesce','字形への凝集','散在する文字が大きな字形へ収束する。','粒度','凝集距離','layout'],
 ['dispersion','字形からの離散','字形を構成する文字が外へ分解する。','粒度','離散距離','layout'],
 ['circulation','文字の循環','小さな文字が字形内部を移動する。','文字密度','移動量','typography']
];
const metaGlyphById=new Map(metaGlyphSpecs.map((r,i)=>['meta-'+r[0],i]));
const isMetaPreset=id=>metaGlyphById.has(id),isMetaMode=id=>id>=1285&&id<1285+metaGlyphSpecs.length;
registerTechniques(metaGlyphSpecs.map((r,i)=>[1285+i,r[1],'字形構成',r[2],r[3],r[4],'主題の大きな字形を小さな文字の集合で構成する。副題がある場合は小文字の素材に利用する。']),function(a,b){paintMetaGlyph(mode-1285,a,b)});
// The most even way to part a title into so many rows between its words.
function metaRows(text,rows){
 const inside=wordInsides(text),places=[];let i=0;for(const ch of text){if(i&&ch.trim()&&!inside.has(i))places.push(i);i+=ch.length}
 let best=null;const long=row=>Array.from(row).reduce((n,ch)=>n+(ch.charCodeAt(0)>255?2:1),0);
 const part=(from,left,done)=>{
  if(left===1){const out=[...done,text.slice(from).trim()],most=Math.max(...out.map(long));if(!best||most<best.most)best={most,out};return}
  for(const at of places)if(at>from)part(at,left-1,[...done,text.slice(from,at).trim()]);
 };
 if(places.length<=24)part(0,rows,[]);return best?.out||null;
}
let metaSurface=null,metaSurfaceCtx=null,metaMaskCache=null;
function metaMacro(a,b,source=null){
 const mw=Math.max(1,Math.min(720,Math.round(W))),mh=Math.max(1,Math.round(H*mw/W)),rx=mw/W,ry=mh/H;
 const key=source?null:JSON.stringify([W,H,wholeWords,word(),$('font').value,$('weight').value,$('size').value]);
 if(key&&metaMaskCache?.key===key)return metaMaskCache;
 if(!metaSurface){metaSurface=document.createElement('canvas');metaSurfaceCtx=metaSurface.getContext('2d',{willReadFrequently:true})}
 metaSurface.width=mw;metaSurface.height=mh;const c=metaSurfaceCtx,spans=[];
 if(source){const sh=Math.min(source.height,Math.round(H*DPR));c.drawImage(source,0,0,source.width,sh,0,0,mw,mh)}
 else{
  c.setTransform(rx,0,0,ry,0,0);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
  const chars=Array.from(word().trim()||' ');let best=null;
  for(let rows=1;rows<=Math.min(4,chars.length);rows++){
   const count=Math.ceil(chars.length/rows),lines=[];for(let i=0;i<chars.length;i+=count)lines.push(chars.slice(i,i+count).join(''));
   if(wholeWords&&!wordsWhole(chars.join(''),lines)){const whole=metaRows(chars.join(''),rows);if(!whole)continue;lines.splice(0,lines.length,...whole)}
   c.font=font(100);const max=Math.max(1,...lines.map(x=>c.measureText(x).width));
   const size=Math.min(W*.87/max*100,H*.83/(lines.length*1.03))*Number($('size').value)/100;
   if(!best||size>best.size)best={lines,size};
  }
  c.font=font(Math.max(6,best.size));const gap=best.size*1.03;best.lines.forEach((str,i)=>{
   const m=c.measureText(str),centerY=H/2+(i-(best.lines.length-1)/2)*gap,y=centerY+((m.actualBoundingBoxAscent||0)-(m.actualBoundingBoxDescent||0))/2;
   c.fillText(str,W/2,y);let x=W/2-m.width/2;for(const ch of Array.from(str)){const width=c.measureText(ch).width;spans.push({ch,x0:x,x1:x+width,y0:centerY-gap/2,y1:centerY+gap/2});x+=width}
  });
 }
 const data=c.getImageData(0,0,mw,mh).data,inkBits=new Uint8Array(mw*mh),dist=new Float32Array(mw*mh);
 const hex=parseInt(bg().slice(1),16),R=hex>>16,G=hex>>8&255,B=hex&255;
 let inside=0;for(let i=0,j=0;i<inkBits.length;i++,j+=4){const v=source?Math.abs(data[j]-R)+Math.abs(data[j+1]-G)+Math.abs(data[j+2]-B)>24:data[j+3]>110;inkBits[i]=v?1:0;inside+=inkBits[i]}
 // Distance to the nearest different region: a cheap, deterministic chamfer
 // transform. Interior ridges approximate stroke skeletons, not font paths.
 for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const i=y*mw+x,v=inkBits[i];dist[i]=(x>0&&inkBits[i-1]!==v||x<mw-1&&inkBits[i+1]!==v||y>0&&inkBits[i-mw]!==v||y<mh-1&&inkBits[i+mw]!==v)?0:1e5}
 for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){let i=y*mw+x;dist[i]=Math.min(dist[i],x?dist[i-1]+1:1e5,y?dist[i-mw]+1:1e5,x&&y?dist[i-mw-1]+1.414:1e5)}
 for(let y=mh-1;y>=0;y--)for(let x=mw-1;x>=0;x--){let i=y*mw+x;dist[i]=Math.min(dist[i],x<mw-1?dist[i+1]+1:1e5,y<mh-1?dist[i+mw]+1:1e5,x<mw-1&&y<mh-1?dist[i+mw+1]+1.414:1e5)}
 const m={key,mw,mh,rx,ry,inkBits,dist,inside,spans};if(key)metaMaskCache=m;return m;
}
function paintMetaGlyph(pattern,a,b,source=null,overlay=false,stencil=null){
 const m=stencil??metaMacro(a,b,source);if(!m.inside){if(!overlay){ctx.save();ctx.fillStyle=bg();ctx.fillRect(0,0,W,H);ctx.restore()}return}
 const {mw,mh,rx,ry,inkBits,dist}=m,at=(x,y)=>Math.max(0,Math.min(mw-1,Math.round(x*rx)))+Math.max(0,Math.min(mh-1,Math.round(y*ry)))*mw;
 const chars=Array.from((pattern===19?word():(typeof subtitleText==='function'&&subtitleText()||word())).replace(/\s+/g,'')||'字'),pitch=Math.max(4,Math.min(W,H)*(.023-.014*a)),size=pitch*(.65+.22*b),phase=t;
 const get=(x,y)=>{const i=at(x,y);return (inkBits[i]?1:-1)*dist[i]/rx};
 ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;if(!overlay){ctx.fillStyle=bg();ctx.fillRect(0,0,W,H)}ctx.fillStyle=ink();ctx.textAlign='center';ctx.textBaseline='middle';
 let n=0;const text=(ch,x,y,sz,angle=0,alpha=1,weight=$('weight').value)=>{if(x<-sz||x>W+sz||y<-sz||y>H+sz)return;ctx.save();ctx.translate(x,y);if(angle)ctx.rotate(angle);ctx.globalAlpha=(overlay?.55:1)*alpha;ctx.font=weight+' '+Math.max(2,sz)+'px '+$('font').value;ctx.fillText(ch,0,0);ctx.restore()};
 const distAt=(x,y)=>get(x,y);
 // Iterate an artboard-relative lattice. The micro glyphs are drawn as text
 // directly into the target Canvas, so Retina and enlarged outputs stay sharp.
 for(let row=0,y=pitch*.5;y<H;y+=pitch,row++)for(let col=0,x=pitch*.5;x<W;x+=pitch,col++){
  const id=row*10007+col,index=at(x,y),inside=!!inkBits[index],d=dist[index]/rx,sg=inside?d:-d,random=rand(id+8401),u=x/W,v=y/H,ch=chars[(n++)%chars.length];
  let show=inside,X=x,Y=y,z=size,ang=0,alpha=.95,weight=$('weight').value;
  const band=pitch*(.6+b*1.8),gx=distAt(x+pitch*.7,y)-distAt(x-pitch*.7,y),gy=distAt(x,y+pitch*.7)-distAt(x,y-pitch*.7),tangent=Math.atan2(gy,gx)+Math.PI/2;
  switch(pattern){
   case 0:z=size*(.85+.22*b);break;
   case 1:ang=Math.sin(y/H*6+x/W*5)*b*Math.PI/2;break;
   case 2:show=inside&&col%3!==2;Y+=pitch*.22;z=size*(.9+.25*b);break;
   case 3:z=size*(.6+random*(.5+b*1.3));show=inside&&random>.08;break;
   case 4:show=d<band*.7;ang=tangent;break;
   case 5:show=Math.abs(d-band*.72)<pitch*.5;ang=inside?tangent:0;alpha=inside?1:.55+.4*b;break;
   case 6:show=d<band*3.1&&Math.floor(d/Math.max(1,band*.9))%2===0;alpha=inside?.9:.42+.3*b;break;
   case 7:{const n1=Math.max(distAt(x-pitch,y),distAt(x+pitch,y)),n2=Math.max(distAt(x,y-pitch),distAt(x,y+pitch));show=inside&&d>pitch*.18&&(d>=n1-pitch*b*.4||d>=n2-pitch*b*.4);z=size*(1+b*.3);ang=tangent;break}
   case 8:ang=tangent*b;show=inside;break;
   case 9:show=inside&&d<pitch*(1+b)&&Math.abs(gx)<pitch*1.1&&Math.abs(gy)<pitch*1.1;z=size*(1+b*.6);break;
   case 10:show=inside&&random<.35+(1-b)*.45+b*(1-u)*.55;break;
   case 11:z=size*(.55+(u*.8+v*.2)*(.65+b*1.5));break;
   case 12:weight=u>b*.85?'900':'400';alpha=.35+.65*Math.pow(1-v,.6+b*2);break;
   case 13:show=!inside&&d>pitch*b*1.25;alpha=.56+.4*b;break;
   case 14:show=inside||random<.12+.25*b;ang=inside?0:Math.PI/2;alpha=inside?.97:.28+.2*b;z=size*(inside?1:.72);break;
   case 15:show=!inside&&d<band*3.5;alpha=.28+.72*(1-Math.min(1,d/(band*3.5)));z=size*(.85+b*.45);break;
   case 16:show=inside&&row%4!==3;X+=(Math.floor(row/4)%2?1:-1)*pitch*b*2.8;break;
   case 17:show=inside&&col%4!==3;Y+=(Math.floor(col/4)%2?1:-1)*pitch*b*2.8;ang=Math.PI/2;break;
   case 18:show=inside&&row%3!==2;Y+=Math.sin(u*6+row*.2)*pitch*b*1.4;ang=Math.cos(u*6+row*.2)*b*.35;break;
   case 19:z=size*(.7+(col%3===0?b*.8:.12));break;
   case 20:show=inside;z=size*(col%4===0&&row%4===0?1+b*1.6:.55+b*.25);alpha=col%4===0&&row%4===0?1:.5+.3*b;break;
   case 21:show=inside&&(row%3!==1||col%3!==1);z=size*(row%3===0&&col%3===0?1+b*1.2:.52);break;
   case 22:{const f=(1-Math.cos(phase*1.7))/2;X+=(random-.5)*W*.5*b*f;Y+=(rand(id+3)-.5)*H*.6*b*f;alpha=1-f*.35;break}
   case 23:{const f=(1+Math.sin(phase*1.5))/2;X+=(x-W/2)*b*f*.8;Y+=(y-H/2)*b*f*.8;ang=f*b*(random-.5)*2;alpha=1-f*.5;break}
   case 24:{const shift=Math.sin(phase*2+y/pitch*.2)*pitch*b;X+=shift;Y+=Math.cos(phase*1.7+x/pitch*.21)*pitch*b*.55;show=inside&&get(X,Y)>=0;break}
  }
  if(show){
   // Reuse the same fractional font sizes on the first paint and on
   // export. Near-identical sizes can rasterize differently in Chromium.
   if(pattern===3||pattern===11)z=Math.round(z*16)/16;
   const macroChar=pattern===19?m.spans.find(r=>x>=r.x0&&x<r.x1&&y>=r.y0&&y<r.y1)?.ch:null;
   text(macroChar||ch,X,Y,z,ang,alpha,weight);
   if(pattern===20&&col%4===0&&row%4===0&&inside){for(let q=0;q<4;q++){const angle=q*Math.PI/2;text(ch,X+Math.cos(angle)*pitch*.65,Y+Math.sin(angle)*pitch*.65,size*.38,angle,.8)}}
  }
 }
 ctx.restore();
}
