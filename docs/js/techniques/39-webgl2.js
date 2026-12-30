// WebGL2 Lab: selected mask, optical and bounded history operations.
// Registry is usable without a DOM; the GPU is allocated only on first draw.
(()=>{
const specs=[
 ['字形の二重閾値輪郭','画素・字形処理','近傍勾配の二つのしきい値で輪郭の濃淡を選択する。','下限','上限'],
 ['字形の非線形鮮鋭化','画素・字形処理','近傍平均との差を非線形に増幅し、字形の細部を強調する。','半径','強度'],
 ['字形の中央値平滑化','画素・字形処理','3×3近傍の中央値で字形の局所的な凹凸を整理する。','間隔','混合率'],
 ['字形の高周波成分抽出','画素・字形処理','字形の近傍平均との差から細かな構造だけを抽出する。','周波数帯','増幅率'],
 ['字形の交互再標本化','画素・字形処理','交互セルごとにサンプリング座標をずらす。','セル密度','変位量'],
 ['字形の周期的欠損','画素・字形処理','周期的な二次元マスクによって文字の内部を開閉する。','周期','開口率'],
 ['字形の局所ジッタ','画素・字形処理','セル別の疑似乱数で字形の標本位置をずらす。','セル寸法','乱れ'],
 ['字形の局所色差輪郭','画素・字形処理','方向の異なるマスク勾配を色成分に分配する。','色差距離','増幅率'],
 ['文字の集光模様','光学・物質表現','重なる屈折波の集光模様を字形内に描く。','波密度','鋭さ'],
 ['文字の異方性反射','光学・物質表現','方向ごとに異なる鏡面反射幅を字形に与える。','方向比','鋭さ'],
 ['文字の散乱透過','光学・物質表現','複数方向の乱れたサンプルで半透明の散乱像をつくる。','散乱密度','散乱距離'],
 ['文字の透過色影','光学・物質表現','位置の異なる色付き字形を減法的に積層する。','積層数','吸収量'],
 ['文字の微小鏡面反射','光学・物質表現','微小面の反射方向をランダムに変え、光点を生む。','粒度','反射指数'],
 ['文字の斑状照明','光学・物質表現','斑状の遮蔽と距離減衰を持つ照明を字形に当てる。','遮蔽密度','光源範囲'],
 ['文字の環境光遮蔽','光学・物質表現','字形の近接領域を近似的に暗くする。','近接距離','遮蔽強度'],
 ['文字のノイズ発光輪郭','光学・物質表現','輪郭勾配に時間変化するノイズをかけて発光させる。','輪郭幅','ノイズ密度'],
 ['文字の閾値記憶','時間・履歴処理','強度がしきい値を超えた過去の像だけを残す。','保持率','閾値'],
 ['文字の分光記憶','時間・履歴処理','RGB成分ごとに異なる減衰で過去の像を分離する。','保持率','色別減衰差'],
 ['文字の異方性記憶','時間・履歴処理','横方向と縦方向で異なる履歴の拡散を行う。','拡散距離','方向比'],
 ['文字の減算残響','時間・履歴処理','新旧の像の重複部分を減算して残響をつくる。','保持率','減算量'],
 ['文字の非線形減衰','時間・履歴処理','履歴の濃度に応じて非線形な減衰を行う。','保持率','減衰指数'],
 ['文字の記憶分岐','時間・履歴処理','過去像を異なる尺度に分岐させる。','尺度差','保持率'],
 ['文字の位置依存時間','時間・履歴処理','位置ごとに異なる時刻の字形を重ねる。','時間勾配','変位幅'],
 ['文字の履歴エッジ保存','時間・履歴処理','局所の色差を重みとし輪郭を保存しながら履歴を拡散する。','拡散距離','エッジ保存']
];
const VS=`#version 300 es
out vec2 uv;
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const FS=`#version 300 es
precision highp float;
in vec2 uv;out vec4 color;
uniform sampler2D maskTex,hist;
uniform vec2 res;
uniform vec3 ink,bg;
uniform float a,b,time,seed;
uniform int mode,pass;
float M(vec2 p){if(any(lessThan(p,vec2(0)))||any(greaterThan(p,vec2(1))))return 0.;return texture(maskTex,p).a;}
vec3 H(vec2 p){if(any(lessThan(p,vec2(0)))||any(greaterThan(p,vec2(1))))return vec3(0);return texture(hist,p).rgb;}
float rnd(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed*.01)*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}
float mean9(vec2 p,vec2 h){float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=M(p+vec2(x,y)*h);return s/9.;}
vec2 grad(vec2 p,vec2 h){return vec2(M(p+vec2(h.x,0))-M(p-vec2(h.x,0)),M(p+vec2(0,h.y))-M(p-vec2(0,h.y)));}
vec3 shade(float q){return mix(bg,ink,clamp(q,0.,1.));}
vec3 tint(vec3 c,float q){return mix(bg,c,clamp(q,0.,1.));}
float motion(vec2 p,float tm,float amp){return M(p+amp*vec2(sin(tm*2.3+p.y*6.),cos(tm*1.7+p.x*4.)*.45));}
void main(){
 if(pass==2){vec3 h=H(uv);color=vec4(clamp(bg*(1.-max(max(h.r,h.g),h.b))+ink*h,0.,1.),1.);return;}
 vec2 p=uv,h=(1.+a*18.)/res;float m=M(p),v=m;vec3 c=shade(m);
 if(mode==0){float g=length(grad(p,h));float lo=.015+.38*a,hi=lo+.06+.85*b;v=smoothstep(lo,lo+.04,g)*(1.-smoothstep(hi,hi+.08,g));c=shade(v);}
 else if(mode==1){float d=m-mean9(p,h);v=clamp(m+d*(.5+5.*b)*(1.+abs(d)),0.,1.);c=shade(v);}
 else if(mode==2){float s[9];int k=0;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){s[k]=M(p+vec2(x,y)*h);k++;}for(int i=0;i<9;i++)for(int j=i+1;j<9;j++){if(s[j]<s[i]){float z=s[j];s[j]=s[i];s[i]=z;}}c=shade(mix(m,s[4],b));}
 else if(mode==3){float d=abs(m-mean9(p,h));c=shade(clamp(d*(1.+5.*b),0.,1.));}
 else if(mode==4){vec2 n=vec2(6.+a*44.,(6.+a*44.)*res.y/res.x),g=floor(p*n);float k=mod(g.x+g.y,2.)*2.-1.;c=shade(M(p+k*vec2(b*.09,b*.045)*sin(time+1.3+g.y*.1)));}
 else if(mode==5){vec2 f=fract(p*vec2(8.+a*70.,(8.+a*70.)*res.y/res.x)+vec2(time*.26,0));c=shade(m*smoothstep(.5*(1.-b),.5*(1.-b)+.04,abs(f.x-.5))*smoothstep(.5*(1.-b),.5*(1.-b)+.04,abs(f.y-.5)));}
 else if(mode==6){vec2 n=vec2(6.+a*75.,(6.+a*75.)*res.y/res.x),g=floor(p*n);vec2 r=vec2(rnd(g),rnd(g+19.))-.5;c=shade(M(p+r*b*.12*(.65+.35*sin(time+g.x))));}
 else if(mode==7){vec2 g=abs(grad(p,h));vec3 chrom=vec3(g.x,(g.x+g.y)*.5,g.y);c=clamp(shade(m*.45)+chrom*(.2+2.6*b),0.,1.);}
 else if(mode==8){vec2 q=p*(8.+a*38.);float s=abs(sin(q.x+sin(q.y*1.3+time)*1.7)+sin(q.y-sin(q.x+time*.8)*1.8));v=pow(1.-min(s*.5,1.),2.+b*14.);c=tint(mix(ink*.42,mix(ink,vec3(1),.55),v),m);}
 else if(mode==9){vec2 q=p-.5;float ang=time*.33+.7;vec2 r=vec2(cos(ang)*q.x-sin(ang)*q.y,sin(ang)*q.x+cos(ang)*q.y);float l=exp(-pow(r.x*(2.+a*13.),2.)-pow(r.y*2.,2.));float fine=.77+.23*sin(r.y*res.y*1.5);c=tint(mix(ink*.24,vec3(1),pow(l,1.+b*12.)*fine),m);}
 else if(mode==10){vec3 s=vec3(0);float amp=.003+b*.05;for(int i=0;i<9;i++){float k=float(i);vec2 q=p+amp*(vec2(noise(p*(5.+a*55.)+k*3.+time*.1),noise(p*(5.+a*55.)+k*7.-time*.1))-.5);s+=vec3(M(q));}c=shade(s.r/9.);}
 else if(mode==11){vec3 trans=vec3(1.);float count=2.+floor(a*7.);for(int i=0;i<9;i++){if(float(i)>=count)break;float z=float(i);vec2 shift=vec2(cos(z*2.4+time*.2),sin(z*2.4+time*.2))*(.012+.016*z);vec3 dye=mix(vec3(.16,.65,.85),vec3(.85,.24,.4),fract(z*.61));trans*=mix(vec3(1),dye,M(p+shift)*(.2+.7*b));}c=mix(bg,ink,1.-dot(trans,vec3(.333)))+(.8*b)*(1.-trans)*.4;}
 else if(mode==12){vec2 g=floor(p*(25.+a*170.));float s=pow(max(0.,sin(rnd(g)*6.283+time*1.5)),2.+b*26.);c=tint(mix(ink*.3,vec3(1),s),m);}
 else if(mode==13){float n=noise(p*(4.+a*45.)+vec2(time*.17,0));vec2 center=.5+vec2(sin(time*.55),cos(time*.41))*.25;float l=exp(-dot(p-center,p-center)/(0.015+b*.45));c=tint(ink*(.15+.85*smoothstep(.25,.8,n)*l),m);}
 else if(mode==14){float occ=mean9(p,h*1.5);float edge=length(grad(p,h));c=tint(ink*(1.-(.15+.82*b)*occ*.75)+vec3(.12)*edge,m);c=mix(c,bg,clamp(occ-m,0.,1.)*b);}
 else if(mode==15){float edge=length(grad(p,h));float n=noise(p*(10.+b*120.)+time*.7);c=tint(mix(ink,vec3(1),.5),clamp(edge*1.5*n+.10*m,0.,1.));}
 else{
 float now=time,source=motion(p,now,.07),keep=.68+.29*a;vec3 prev=H(p),fresh=vec3(source);
 if(mode==16){prev*=smoothstep(.08+b*.6,.18+b*.6,max(max(prev.r,prev.g),prev.b))*keep;c=max(fresh,prev);}
 else if(mode==17){prev*=clamp(vec3(keep,keep-.43*b,keep-.75*b),0.,1.);c=max(fresh,prev);}
 else if(mode==18){vec2 d=vec2((1.+a*15.)*(.2+b), (1.+a*15.)*(1.15-b))/res;prev=(H(p+d)+H(p-d)+H(p+vec2(d.x,-d.y))+H(p+vec2(-d.x,d.y)))*.25;c=max(fresh,prev*.94);}
 else if(mode==19){c=clamp(abs(prev*keep-fresh*(.35+b*.65))+.18*fresh,0.,1.);}
 else if(mode==20){c=max(fresh,pow(max(prev,vec3(0)),vec3(1.+b*1.8))*keep);}
 else if(mode==21){vec2 q=p-.5;prev=max(H(q*(1.+a*.11)+.5),H(q*(1.-a*.14)+.5));c=max(fresh,prev*(.63+b*.34));}
 else if(mode==22){source=motion(p,now-(p.x-.5)*(1.+a*9.),.025+b*.17);c=max(vec3(source),prev*.76);}
 else {vec2 d=vec2(1.+a*16.)/res;vec3 s=prev;float weight=1.;for(int i=0;i<4;i++){float ang=float(i)*1.5707963;vec3 q=H(p+vec2(cos(ang),sin(ang))*d);float w=exp(-length(q-prev)*(1.+b*30.));s+=w*q;weight+=w;}c=max(fresh,s/weight*.94);}
 }
 color=vec4(clamp(c,0.,1.),1.);
}`;
let gpu=null,unavailable=false;
function setup(){
 const surface=document.createElement('canvas'),gl=surface.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL2 非対応');
 const compile=(type,source)=>{let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
 const vs=compile(gl.VERTEX_SHADER,VS),fs=compile(gl.FRAGMENT_SHADER,FS),program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.deleteShader(vs);gl.deleteShader(fs);
 gl.useProgram(program);gl.bindVertexArray(gl.createVertexArray());
 const u={};for(let n of ['maskTex','hist','res','ink','bg','a','b','time','seed','mode','pass'])u[n]=gl.getUniformLocation(program,n);
 const texture=()=>{let x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x};
 const maskTexture=texture(),history=[texture(),texture()],fb=[gl.createFramebuffer(),gl.createFramebuffer()];
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();gpu=null;unavailable=true});surface.addEventListener('webglcontextrestored',()=>{gpu=null;unavailable=false});
 return {surface,gl,u,maskTexture,history,fb,w:0,h:0,key:'',last:''};
}
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
function drawGPU(a,b){
 if(unavailable){glyphFallback();return}
 try{
 const g=gpu||(gpu=setup()),{gl,u,surface,maskTexture,history,fb}=g,m=mode-1000;
 const cap=m>=16?480:900,scale=Math.min(1,cap/Math.max(W,H)),w=Math.max(1,Math.round(W*scale)),h=Math.max(1,Math.round(H*scale));
 if(w!==g.w||h!==g.h){surface.width=g.w=w;surface.height=g.h=h;gl.viewport(0,0,w,h);g.key='';g.last='';for(let i=0;i<2;i++){gl.bindTexture(gl.TEXTURE_2D,history[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb[i]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,history[i],0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer incomplete');}gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
 const key=JSON.stringify([W,H,word(),$('weight').value,$('font').value,$('size').value,mask.width,mask.height,typeof maskRevision==='number'?maskRevision:0]);
 if(key!==g.key){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,maskTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);g.key=key;g.last='';}
 const stamp=JSON.stringify([key,m,a,b,t,seed,ink(),bg()]);
 if(g.last!==stamp){
 gl.uniform1i(u.maskTex,0);gl.uniform1i(u.hist,1);gl.uniform2f(u.res,w,h);gl.uniform3fv(u.ink,rgb(ink()));gl.uniform3fv(u.bg,rgb(bg()));gl.uniform1f(u.a,a);gl.uniform1f(u.b,b);gl.uniform1i(u.mode,m);gl.uniform1f(u.seed,seed);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,maskTexture);gl.activeTexture(gl.TEXTURE1);
 if(m<16){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,history[0]);gl.uniform1i(u.pass,0);gl.uniform1f(u.time,t);gl.drawArrays(gl.TRIANGLES,0,3);}
 else{
 // Deterministic bounded history: replay 10 samples over 1.2 seconds.
 // Reversing time, thumbnail requests and GIF exports cannot leak old frames.
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb[0]);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 let read=0;gl.uniform1i(u.pass,1);
 for(let i=0;i<10;i++){let write=1-read;gl.bindFramebuffer(gl.FRAMEBUFFER,fb[write]);gl.bindTexture(gl.TEXTURE_2D,history[read]);gl.uniform1f(u.time,t-(9-i)*.1333333);gl.drawArrays(gl.TRIANGLES,0,3);read=write;}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,history[read]);gl.uniform1i(u.pass,2);gl.drawArrays(gl.TRIANGLES,0,3);
 }
 const error=gl.getError();if(error!==gl.NO_ERROR)throw Error('WebGL error '+error);
 g.last=stamp;
 }
 ctx.drawImage(surface,0,0,W,H);
 }catch(error){console.warn('Typography WebGL2:',error);unavailable=true;glyphFallback();}
}
function glyphFallback(){ctx.fillStyle=ink();ctx.font=font(fs);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(word(),W/2,H/2);ctx.font='12px sans-serif';ctx.fillText('WebGL2 を利用できません',W/2,H-20);}
registerTechniques(specs.map(([name,category,desc,p1,p2],i)=>[1000+i,name,category,desc,p1,p2,'WebGL2 Labからの移植。'+(i>=16?'10回の固定サンプル履歴を再構成するため、時間逆行・GIF出力でも再現可能。':'文字マスクへのGLSL画素処理。光学表現は視覚的近似。')]),drawGPU);
})();
