// Raster composition: one shared GPU context, per-stage ping-pong textures.
// Source images are rendered by the original Typography Lab renderer.
const compositionOperators=[
 ['wave','波面変位','座標・流動','振幅','周波数'],
 ['curl','カール流動','座標・流動','変位','渦密度'],
 ['shear','環状剪断','座標・流動','剪断量','半径'],
 ['lens','局所レンズ','座標・流動','倍率','範囲'],
 ['fold','鏡像折返し','座標・流動','反復数','回転'],
 ['drift','異方性移流','座標・流動','移流量','方向比'],
 ['blur','斜めブラー','画素・字形','半径','方向'],
 ['sharp','非線形鮮鋭化','画素・字形','半径','強度'],
 ['edge','方向輪郭','画素・字形','間隔','角度'],
 ['mosaic','格子再標本化','画素・字形','格子寸法','縦横比'],
 ['threshold','二重閾値','画素・字形','下限','帯域'],
 ['grain','確率的欠損','画素・字形','欠損率','粒度'],
 ['hue','色軸回転','色調・信号','回転角','変調'],
 ['sat','輝度保持彩度','色調・信号','彩度','変調'],
 ['tone','対数トーン圧縮','色調・信号','圧縮','露出'],
 ['split','明暗別色偏移','色調・信号','色差','閾値'],
 ['levels','シグモイド階調','色調・信号','勾配','中心'],
 ['duo','二色透過','色調・信号','色軸','彩度'],
 ['aniso','異方性反射','光学・物質','方向比','鋭さ'],
 ['chromatic','色収差','光学・物質','分光距離','方向'],
 ['bloom','グレア・発光','光学・物質','半径','光量'],
 ['fresnel','輪郭フレネル反射','光学・物質','輪郭幅','反射率'],
 ['thinfilm','薄膜干渉','光学・物質','膜厚','干渉量'],
 ['absorb','波長別吸収','光学・物質','吸収量','色軸'],
 ['decay','非線形減衰','時間・履歴','保持率','減衰指数'],
 ['trail','履歴移流','時間・履歴','移流距離','保持率'],
 ['spectral','履歴分光移流','時間・履歴','分光距離','保持率'],
 ['diffuse','履歴拡散','時間・履歴','拡散距離','保持率'],
 ['rotate','履歴回転標本化','時間・履歴','回転角','保持率'],
 ['memory','閾値記憶','時間・履歴','閾値','保持率']
];
const compositionTimeModes=['normal','reverse','pingpong','freeze','discrete','ease'];
function mapCompositionTime(x,d,kind,speed=1,offset=0){
 let u=Math.max(0,Math.min(1,x/d));
 if(kind==='reverse')u=1-u;
 else if(kind==='pingpong')u=1-Math.abs(2*u-1);
 else if(kind==='freeze')u=Math.min(u,.4);
 else if(kind==='discrete')u=Math.floor(u*5)/5;
 else if(kind==='ease')u=u*u*(3-2*u);
 return u*d*speed+offset;
}
const compVS=`#version 300 es
out vec2 uv;
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const compFS=`#version 300 es
precision highp float;in vec2 uv;out vec4 color;
uniform sampler2D src,prev,layer;
uniform vec2 res;uniform vec3 bg;uniform float a,b,t,mixAmount,historyValid;uniform int op,blendMode;
const float PI=3.14159265;
vec3 S(vec2 p){return texture(src,clamp(p,vec2(0.),vec2(1.))).rgb;}
vec3 P(vec2 p){return texture(prev,clamp(p,vec2(0.),vec2(1.))).rgb;}
float L(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
mat2 rot(float x){return mat2(cos(x),-sin(x),sin(x),cos(x));}
vec3 around(vec2 p,vec2 d){return (S(p+d)+S(p-d)+2.*S(p)+S(p+d.yx)+S(p-d.yx))/6.;}
vec3 hue(vec3 c,float angle){vec3 k=normalize(vec3(1));return c*cos(angle)+cross(k,c)*sin(angle)+k*dot(k,c)*(1.-cos(angle));}
vec3 mem(vec3 c,vec3 h,float hold){return bg+clamp((c-bg)+(h-bg)*hold,-1.,1.);}
void main(){
 vec2 p=uv,q=p-.5, px=1./res;
 vec3 c=S(p),v=c,h=P(p),d=c-bg;float l=L(c),signal=length(d),r=length(q);
 if(op==0)v=S(p+vec2(sin(p.y*(8.+b*45.)+t*2.),cos(p.x*(5.+b*24.)-t))*a*.075);
 else if(op==1){float f=4.+22.*b;v=S(p+a*.07*vec2(cos(p.y*f+t)*sin(p.x*f),-cos(p.x*f)*sin(p.y*f+t)));}
 else if(op==2)v=S(.5+rot(a*4.*sin(r*(3.+b*12.)-t))*q);
 else if(op==3){vec2 k=q-vec2(.1*sin(t),.07*cos(t));v=S(p-k*a*exp(-dot(k,k)/(0.008+b*.16))*1.7);}
 else if(op==4){vec2 k=rot(b*PI+t*.12)*q;float n=1.+floor(a*7.);v=S(.5+abs(fract((k+.5)*n)-.5)*2.-.5);}
 else if(op==5)v=S(p+vec2(sin(t+p.y*13.)*.12,cos(t*.7+p.x*11.)*.12*b)*a);
 else if(op==6){vec2 k=vec2(cos(b*PI),sin(b*PI))*px*(1.+a*28.);v=(S(p-2.*k)+S(p-k)+c+S(p+k)+S(p+2.*k))/5.;}
 else if(op==7){vec3 diff=c-around(p,px*(1.+a*8.));v=c+sign(diff)*pow(abs(diff),vec3(.78))*(.3+b*2.);}
 else if(op==8){vec2 k=vec2(cos(b*PI*2.),sin(b*PI*2.))*px*(1.+a*12.);float e=length(S(p+k)-S(p-k));v=bg+normalize(abs(d)+.001)*e*1.7;}
 else if(op==9){vec2 n=vec2(12.+(1.-a)*170.,(12.+(1.-a)*170.)*(.35+b*1.6));v=S((floor(p*n)+.5)/n);}
 else if(op==10){float n=length(d);v=bg+d*step(a*.7,n)*(1.-step(a*.7+.1+b*.9,n));}
 else if(op==11){float z=hash(floor(p*res/(1.+b*10.))+floor(t*6.));v=mix(c,bg,step(1.-a*.9,z));}
 else if(op==12)v=hue(c,(a*2.-1.)*PI+b*.55*sin(t));
 else if(op==13)v=mix(vec3(l),c,a*2.4+b*.4*sin(t));
 else if(op==14){float k=.3+a*8.;v=log(1.+c*k*(.5+b*2.))/log(1.+k);}
 else if(op==15)v=c+a*.23*mix(vec3(-.1,.15,.8),vec3(.8,.15,-.15),smoothstep(b-.2,b+.2,l));
 else if(op==16){vec3 s0=1./(1.+exp(-(c-vec3(b))*(2.+a*20.)));v=s0;}
 else if(op==17){vec3 x=hue(vec3(.22,.52,.85),a*6.28),y=hue(vec3(.96,.63,.21),a*6.28);v=mix(vec3(l),mix(x,y,l),b)*(.35+l*.65);}
 else if(op==18){vec2 k=rot(a*PI)*q;float shine=pow(.5+.5*cos(k.x*42.+k.y*5.+t*1.4),2.+b*16.);float e=length(S(p+px*2.)-c);v=c+vec3(1.,.88,.64)*(shine*signal*.5+e*.3);}
 else if(op==19){vec2 k=vec2(cos(b*6.28),sin(b*6.28))*px*a*28.;v=vec3(S(p+k).r,c.g,S(p-k).b);}
 else if(op==20){vec3 halo=around(p,px*(2.+a*24.))-bg;v=c+halo*b*1.6;}
 else if(op==21){float e=length(S(p+px*(1.+a*8.))-S(p-px*(1.+a*8.)));v=c+vec3(.65,.85,1.)*e*b*1.5;}
 else if(op==22){vec3 rainbow=.5+.5*cos(vec3(0.,2.094,4.188)+(signal*12.+r*20.)*(.5+a*3.)+t);v=mix(c,c*.5+rainbow*signal*.7,b);}
 else if(op==23){vec3 absorb=hue(vec3(.35,.85,1.),b*6.28);v=bg+d*exp(-a*3.*abs(absorb));}
 else if(op==24){vec3 hd=h-bg;v=mem(c,bg+sign(hd)*pow(abs(hd),vec3(.65+b*1.9)),a*.95);}
 else if(op==25)v=mem(c,P(p-vec2(a*.025,cos(t)*a*.007)),b*.91);
 else if(op==26){vec2 k=px*(2.+a*25.);v=mem(c,vec3(P(p+k).r,h.g,P(p-k).b),b*.90);}
 else if(op==27){vec2 k=px*(1.+a*12.);v=mem(c,(h*2.+P(p+k)+P(p-k)+P(p+k.yx)+P(p-k.yx))/6.,b*.94);}
 else if(op==28)v=mem(c,P(.5+rot((a-.5)*.25)*q),b*.94);
 else if(op==29)v=mem(c,mix(bg,h,step(a*.9,length(h-bg))),b*.94);
 else if(op==30){vec3 z=texture(layer,p).rgb;float mask=clamp(length(z-bg)*1.8,0.,1.);if(blendMode==5)v=mix(bg,c,mask);else if(blendMode==1)v=1.-(1.-c)*(1.-z);else if(blendMode==2)v=c+z-bg;else if(blendMode==3)v=c*z;else if(blendMode==4)v=abs(c-z);else v=mix(c,z,mask);}
 if(op>=24&&op<=29&&historyValid<.5)v=c;
 color=vec4(clamp(mix(c,v,mixAmount),0.,1.),1.);
}`;
class CompositionGPU {
 constructor(w,h){
  this.canvas=document.createElement('canvas');this.canvas.width=w;this.canvas.height=h;this.w=w;this.h=h;
  const gl=this.gl=this.canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL2を利用できません');
  const compile=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
  let vs=compile(gl.VERTEX_SHADER,compVS),fs=compile(gl.FRAGMENT_SHADER,compFS),pr=this.program=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);gl.bindVertexArray(gl.createVertexArray());
  this.u=Object.fromEntries(['src','prev','layer','res','bg','a','b','t','mixAmount','historyValid','op','blendMode'].map(n=>[n,gl.getUniformLocation(pr,n)]));gl.uniform1i(this.u.src,0);gl.uniform1i(this.u.prev,1);gl.uniform1i(this.u.layer,2);gl.uniform2f(this.u.res,w,h);
  this.base=this.texture();this.layer=this.texture();this.blank=this.texture();this.stages=Array.from({length:7},()=>({pair:[this.target(),this.target()],read:0,valid:false}));this.reset();
 }
 texture(){let g=this.gl,tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,this.w,this.h,0,g.RGBA,g.UNSIGNED_BYTE,null);return tex}
 target(){let g=this.gl,tex=this.texture(),fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tex,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer incomplete');return {tex,fb}}
 reset(){for(const s of this.stages){s.read=0;s.valid=false}this.outputs=[];}
 upload(tex,canvas){let g=this.gl;g.bindTexture(g.TEXTURE_2D,tex);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,canvas)}
 draw(base,steps,source,bg,time,view=-1){
  const g=this.gl,u=this.u;g.useProgram(this.program);g.viewport(0,0,this.w,this.h);g.activeTexture(g.TEXTURE0);this.upload(this.base,base);
  let input=this.base,fb=null;this.outputs=[null];g.uniform3fv(u.bg,[1,3,5].map(i=>parseInt(bg.slice(i,i+2),16)/255));
  for(let i=0;i<steps.length;i++){
   const item=steps[i],s=this.stages[i];if(!item.enabled){this.outputs.push(fb);continue}
   const ix=compositionOperators.findIndex(x=>x[0]===item.op),isLayer=item.op==='layer',history=ix>=24&&ix<=29;
   let out=s.pair[1-s.read];g.bindFramebuffer(g.FRAMEBUFFER,out.fb);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,input);
   g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,history&&s.valid?s.pair[s.read].tex:this.blank);
   g.activeTexture(g.TEXTURE2);if(isLayer)this.upload(this.layer,source(item));else g.bindTexture(g.TEXTURE_2D,this.blank);
   g.uniform1i(u.op,isLayer?30:ix);g.uniform1i(u.blendMode,['normal','screen','add','multiply','difference','mask'].indexOf(item.blend));
   g.uniform1f(u.a,item.a/100);g.uniform1f(u.b,item.b/100);g.uniform1f(u.t,time(item));g.uniform1f(u.mixAmount,item.strength/100);g.uniform1f(u.historyValid,s.valid?1:0);
   g.drawArrays(g.TRIANGLES,0,3);s.read=1-s.read;s.valid=true;input=out.tex;fb=out.fb;this.outputs.push(fb);
  }
  // Base needs its own framebuffer only when viewing it or when all stages are disabled.
  if(!this.baseFB){this.baseFB=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.baseFB);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.base,0)}
  this.present(view);const err=g.getError();if(err!==g.NO_ERROR)throw Error('WebGL error '+err);
 }
 present(view=-1){const g=this.gl,fb=this.outputs[view<0?this.outputs.length-1:Math.min(view,this.outputs.length-1)]||this.baseFB;g.bindFramebuffer(g.READ_FRAMEBUFFER,fb);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null);g.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,g.COLOR_BUFFER_BIT,g.NEAREST);g.bindFramebuffer(g.FRAMEBUFFER,null)}
}
