// Dependency-free GIF89a encoder, 256-color local palettes, infinite loop.
// Fixed 9-bit LZW dictionary reset before a code-width transition for portability.
class LoopGif {
  constructor(width,height,delay){
    this.width=width;this.height=height;this.delay=delay;
    this.parts=[];this.bytes=[];this.ascii('GIF89a');this.u16(width);this.u16(height);
    this.put(0x70,0,0); // no global color table
    this.put(0x21,0xff,11);this.ascii('NETSCAPE2.0');this.put(3,1,0,0,0);
    this.flush();
  }
  put(...v){this.bytes.push(...v)} u16(n){this.put(n&255,(n>>8)&255)}
  ascii(s){for(let i=0;i<s.length;i++)this.bytes.push(s.charCodeAt(i))}
  flush(){if(this.bytes.length){this.parts.push(Uint8Array.from(this.bytes));this.bytes=[]}}
  frame(data){
    const {palette,index}=LoopGif.quantize(data);
    this.put(0x21,0xf9,4,4);this.u16(this.delay);this.put(0,0);
    this.put(0x2c);this.u16(0);this.u16(0);this.u16(this.width);this.u16(this.height);this.put(0x87);
    this.flush();this.parts.push(palette);this.put(8);
    const compressed=LoopGif.lzw(index);
    for(let i=0;i<compressed.length;i+=255){let chunk=compressed.subarray(i,i+255);this.put(chunk.length);this.flush();this.parts.push(chunk)}
    this.put(0);this.flush();
  }
  finish(){this.put(0x3b);this.flush();return new Blob(this.parts,{type:'image/gif'})}
  static quantize(data){
    // 5-bit bins, averages preserve ink/background accurately; nearest selected color for rare bins.
    const counts=new Uint32Array(32768),R=new Uint32Array(32768),G=new Uint32Array(32768),B=new Uint32Array(32768);
    let bins=new Uint16Array(data.length/4),used=[];
    for(let i=0,j=0;i<data.length;i+=4,j++){
      let r=data[i],g=data[i+1],b=data[i+2],k=(r>>3)*1024+(g>>3)*32+(b>>3);
      if(!counts[k])used.push(k);counts[k]++;R[k]+=r;G[k]+=g;B[k]+=b;bins[j]=k;
    }
    used.sort((a,b)=>counts[b]-counts[a]);let count=Math.min(256,used.length),palette=new Uint8Array(768),map=new Uint8Array(32768);
    for(let j=0;j<count;j++){let k=used[j];palette[j*3]=Math.round(R[k]/counts[k]);palette[j*3+1]=Math.round(G[k]/counts[k]);palette[j*3+2]=Math.round(B[k]/counts[k]);map[k]=j}
    for(let j=count;j<used.length;j++){let k=used[j],r=R[k]/counts[k],g=G[k]/counts[k],b=B[k]/counts[k],best=Infinity,idx=0;for(let v=0;v<count;v++){let d=(r-palette[v*3])**2+(g-palette[v*3+1])**2+(b-palette[v*3+2])**2;if(d<best){best=d;idx=v}}map[k]=idx}
    let index=new Uint8Array(bins.length);for(let j=0;j<bins.length;j++)index[j]=map[bins[j]];
    return {palette,index};
  }
  static lzw(index){
    const output=[];let bits=0,acc=0,dict=new Map(),next=258;
    function code(v){acc|=v<<bits;bits+=9;while(bits>=8){output.push(acc&255);acc>>>=8;bits-=8}}
    code(256);let prefix=index[0];
    for(let i=1;i<index.length;i++){const pixel=index[i],key=prefix*256+pixel,found=dict.get(key);if(found!==undefined){prefix=found;continue}
      code(prefix);
      if(next<511){dict.set(key,next++);}else{code(256);dict.clear();next=258}
      prefix=pixel;
    }
    code(prefix);code(257);if(bits)output.push(acc&255);return Uint8Array.from(output);
  }
}
let gifExporting=false,gifCancelled=false;
function initializeGifExport(){$('saveGif').onclick=()=>{if(gifExporting){gifCancelled=true;return}exportLoopGif()}}
function gifHash(canvas,ctx){ctx.drawImage(canvas,0,0,ctx.canvas.width,ctx.canvas.height);const d=ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height).data;let h=2166136261;for(let i=0;i<d.length;i+=4){h=Math.imul(h^d[i],16777619);h=Math.imul(h^d[i+1],16777619);h=Math.imul(h^d[i+2],16777619)}return h>>>0}
async function exportLoopGif(){
 if(usesBundledFont())await artFontReady;
 await loadDisplayFont($('font').value);
 if(gifExporting)return;gifExporting=true;gifCancelled=false;
 const id=mode,original={t,playing,seed,params:values[id].slice(),size:$('size').value},button=$('saveGif'),status=$('status'),oldStatus=status.textContent,progress=$('gifProgress');
 const seconds=Number($('gifSeconds').value),fps=Number($('gifFps').value),maxSide=Number($('gifSize').value);
 const output=()=>typeof formattedOutput==='function'?formattedOutput():canvas,source=output();
 const scale=Math.min(1,maxSide/Math.max(source.width,source.height)),w=Math.max(1,Math.round(source.width*scale)),h=Math.max(1,Math.round(source.height*scale));
 const sample=document.createElement('canvas');sample.width=w;sample.height=h;const sc=sample.getContext('2d',{willReadFrequently:true});
 const probe=document.createElement('canvas');probe.width=160;probe.height=Math.max(1,Math.round(160*h/w));const pc=probe.getContext('2d',{willReadFrequently:true});
 const delay=Math.max(1,Math.round(100/fps)),count=Math.max(2,Math.round(seconds*100/delay)),encoder=new LoopGif(w,h,delay);
 const velocity=Number($('speed').value)/100,duration=seconds*.5*(velocity||1);
 const lockEls=[...document.querySelectorAll('.lab-editor input,.lab-editor select,.lab-editor button,.lab-topline button,.lab-dock button,.rail button,.rail input,.controls input,.controls select,.controls button,.toolbar button,.arrangement-selectors select,.background-picker button,.background-picker input,.format-picker button,.format-picker input,#formatPreset,.sil-picker input,.sil-picker select,.sil-picker button,#fsSilhouette,#mobileTech,#save,#shareUrl')];
 const oldDisabled=lockEls.map(el=>el.disabled);lockEls.forEach(el=>el.disabled=true);
 // Prevent pointer-dependent effects from receiving interaction while rendering offline.
 document.body.classList.add('exporting');canvas.style.pointerEvents='none';button.textContent='GIF 中止';progress.hidden=false;clearTimeout(progress._hideTimer);playing=false;
 function report(msg){progress.textContent=msg;status.textContent=msg}
 function capture(time,params){t=time;values[id]=params;render();return gifHash(output(),pc)}
 try{
   report('GIF: 動き判定中…');await new Promise(r=>setTimeout(r,0));
   let base=original.params,baseHash=capture(original.t,base);
   // A round of a moving colour ground takes far longer than a GIF. Alone it
   // would look still, so only the lettering decides.
   const ground=currentBackground;let dynamic;
   try{if(albumMovingIds.has(ground.id)){currentBackground={...ground,motion:0};baseHash=capture(original.t,base)}
    dynamic=velocity>0&&[.32,1.1,2.17].some(q=>capture(original.t+q*velocity,base)!==baseHash);
   }finally{if(currentBackground!==ground){currentBackground=ground;baseHash=capture(original.t,base)}}
   let target=null,sizeTarget=null;
   if(!dynamic){
     t=original.t;
     for(let attempt=0;attempt<14;attempt++){
       const p=base.map(v=>Math.max(0,Math.min(100,Math.round(v+(Math.random()<.5?-1:1)*(25+Math.random()*65)))));
       if(capture(original.t,p)!==baseHash){target=p;break}
     }
     if(!target){ // Parameter-independent modes: change the existing global text-size parameter.
       target=base.slice();sizeTarget=Number(original.size)>85?45:135;
     }
   }
   for(let i=0;i<count;i++){
     if(gifCancelled)throw new Error('cancelled');
     if(mode!==id)throw new Error('Technique changed');
     // Cosine progress: no duplicate end frame and smooth forward/reverse closure.
     const phase=(1-Math.cos(2*Math.PI*i/count))/2;
     t=dynamic?original.t+duration*phase:original.t;
     values[id]=target?base.map((v,j)=>v+(target[j]-v)*phase):base.slice();
     if(sizeTarget!==null){$('size').value=String(Math.round(Number(original.size)+(sizeTarget-Number(original.size))*phase));dirty=true}
     render();sc.clearRect(0,0,w,h);sc.drawImage(output(),0,0,w,h);
     encoder.frame(sc.getImageData(0,0,w,h).data);
     report('GIF '+(i+1)+' / '+count+' · '+(dynamic?'時間ループ':'パラメータループ'));
     await new Promise(r=>setTimeout(r,0));
   }
   const blob=encoder.finish(),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='Typography-'+String(id+1).padStart(3,'0')+'.gif';link.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
   report('GIF 保存完了 · '+(dynamic?'時間':'パラメータ')+'ループ');
 }catch(e){report(e.message==='cancelled'?'GIF 出力を中止しました':'GIF 出力失敗: '+e.message);console.error(e)}
 finally{
   values[id]=original.params;t=original.t;seed=original.seed;playing=original.playing;$('size').value=original.size;dirty=true;render();last=performance.now();gifExporting=false;gifCancelled=false;canvas.style.pointerEvents='';button.textContent='GIF 保存';document.body.classList.remove('exporting');lockEls.forEach((el,i)=>el.disabled=oldDisabled[i]);status.textContent=oldStatus;if(document.body.classList.contains('lab-page'))progress._hideTimer=setTimeout(()=>{if(!gifExporting)progress.hidden=true},4000);
 }
}


