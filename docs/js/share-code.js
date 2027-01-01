'use strict';
// A whole link in one short word: theater.html#z=…
// The settings are squeezed into the link itself. Nothing is stored or sent, so
// it works without a server, and a page reads it before anything else looks at
// the address. Every setting is kept as it was, also those added in the future.
// The model below starts from a typical link. Both are part of the format: a
// change makes every link in the world unreadable, so a new one needs a new key.
const ShareCode=(()=>{
 const NUL='\0',letters='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
 const names={
  font:'sans-serif|serif|monospace|system-ui, sans-serif|ui-rounded, "Hiragino Maru Gothic ProN", "Arial Rounded MT Bold", sans-serif|"Hiragino Sans", "Hiragino Kaku Gothic ProN", sans-serif|"Yu Gothic", "YuGothic", sans-serif|"Noto Sans JP", "Noto Sans CJK JP", sans-serif|"MS Gothic", monospace|"Hiragino Maru Gothic ProN", "Hiragino Maru Gothic Pro", "M PLUS Rounded 1c", sans-serif|"Hiragino Mincho ProN", "Hiragino Mincho Pro", serif|"Yu Mincho", "YuMincho", serif|"Noto Serif JP", "Noto Serif CJK JP", serif|"MS Mincho", serif|"YuKyokasho", "Yu Kyokasho", "UD Digi Kyokasho N-R", serif|"Klee", "Klee One", cursive|"HGP行書体", "HG行書体", "YuKyokasho", cursive|"Helvetica Neue", Helvetica, Arial, sans-serif|Arial, sans-serif|"Avenir Next", Avenir, sans-serif|Futura, "Century Gothic", sans-serif|"Gill Sans", "Gill Sans MT", sans-serif|Georgia, serif|"Times New Roman", Times, serif|Baskerville, "Baskerville Old Face", serif|Garamond, "Cormorant Garamond", serif|Palatino, "Palatino Linotype", serif|Impact, "Arial Black", sans-serif|"Arial Black", Impact, sans-serif|"Courier New", Courier, monospace|Menlo, Consolas, "DejaVu Sans Mono", monospace|"OCR A Extended", "OCR A Std", monospace|"UnifrakturMaguntia", "Hiragino Mincho ProN", "Yu Mincho", serif|"Dela Gothic One", "Hiragino Sans", "Yu Gothic", sans-serif|"Alfa Slab One", Georgia, "Yu Mincho", serif',
  typography:'original|wide|tight|gradient|alternating|ascending|descending|initial|rhythm|stair|wave|stretch|condense|optical-spacing|refined-air|compact-ink|word-spaces|kanji-kana|keyword-emphasis|scale-junction|particle-small|keyword-weight|script-weight|optical-baseline|ink-bottom|word-density|asymmetric-space|punctuation-fit|mixed-script|contour-kerning|script-boundary|proportional-kana|ink-balance|area-balance|ink-top|mixed-baseline|hanging-punctuation|bracket-hierarchy|tate-chu-yoko|vertical-punctuation|latin-shaping|meta-fill|meta-anisotropic|meta-vertical|meta-uneven|meta-stroke|meta-density|meta-size-gradient|meta-tone|meta-self|meta-fractal|meta-nested|meta-circulation|pop-type-optical|pop-type-expanded|pop-type-tall|pop-type-air|swiss-type-close|swiss-type-balanced|swiss-type-tight',
  background:'plain|spot|vignette|oblique|light-band|backlight|split|triptych|diagonal|asymmetric|local-plane|grain|fiber|film|sand|stain|dots|grid|rings|hatch|contours|mist|distant|horizon|perspective|depth|halftone|riso|paper-wear|misregister|scanlines|smoke|liquid|diffusion|ripples|interference|projection|halo|echo|repulsion|oversize|pop-field-edge|pop-field-paper|pop-field-register|arch-corridor|arch-columns|arch-opening|arch-threshold|arch-floating|arch-shadow|material-strata|material-marble|material-wood|material-sediment|material-laminate|material-erosion|optic-caustics|optic-film|optic-diffraction|optic-focus|optic-refraction|optic-volume|time-exposure|time-section|time-aging|time-cycles|time-memory|time-erosion|info-density|info-levels|info-network|info-axes|info-probability|info-signal|org-reaction|org-voronoi|org-branch|org-division|org-flow|org-crystal|figure-hollow|figure-negative|figure-ambiguous|figure-reverse|figure-vanish|figure-gradient|glyph-gravity|glyph-pressure|glyph-terrain|glyph-seep|glyph-growth|glyph-warp|music-resonance|music-terrain|music-gradient|music-rhythm-grid|music-fog|music-particles|music-interference|music-flow|music-silence|music-memory|album-field|album-pigment|album-atmosphere|album-planes|album-strata|album-veil|album-contours|album-current|album-horizon|album-mosaic|album-radial|album-spectrum|album-flute|album-discs|album-weave',
  format:'screen|book|album|phone|square|mat-square|landscape|cinema|poster|postcard|art-print|banner|magazine|spread|paperback|shinsho|cd-booklet|cassette|desktop|tablet|story|social-portrait|social-landscape|business-card|ticket|strip|mat-landscape|mat-portrait|wall-caption|package-label'
 };
 const lesson=[
  'tech=211|v=1|text=ありがとう、さよならのうた。|subtitle=いろはにほへと ちりぬるを|a=50|b=50|ink=#ffffff|bg=#101418|font="Yu Gothic", "YuGothic", sans-serif|weight=700|size=100|speed=100|seed=321|target=世界のかたち|artMode=swiss|background=pop-graphic-print|bgStrength=30|bgScale=100|bgMotion=50|typography=original|layout=format-auto|format=phone|matMargin=20|silhouette=work-14|silLayout=body-flow|silInteraction=front|silScale=100|silX=50|silY=50|silOpacity=65|play=0|time=12.345678|',
  'tech=96|v=1|text=認識のかたち|a=60|b=45|ink=#efe8c9|bg=#161b19|font=sans-serif|weight=700|size=100|speed=100|seed=321|target=世界のかたち|typography=original|layout=original|play=1|time=0|',
  'tech=1317|text=アイウエオ カキクケコ サシスセソ タチツテト ナニヌネノ ハヒフヘホ マミムメモ ヤユヨ ラリルレロ ワヲン|subtitle=The Long Summer and Other Stories|target=世界のかたち|font="Yu Mincho", "YuMincho", serif|weight=900|size=100|ink=#161616|bg=#f4f0e6|typography=bracket-hierarchy|layout=swiss-column|background=optic-focus|bgStrength=30|bgScale=100|bgMotion=0|format=paperback|matMargin=20|a=76|b=56|seed=329115|time=0.8|silhouette=none|silLayout=center|silInteraction=behind|silScale=100|silX=50|silY=50|silOpacity=65|play=0|spots=#c8202c,#2040c0|artDirection=pop-art|bgTone=|jacketLayout=plate.137.900~ground-window|artMode=mix|duration=5|transition=fade|transitionTime=0.5|mode=variation|timing=random|motion=1|axes=tech,font,typography,layout,palette,background,format,params,silhouette,silLayout,silInteraction|albumBgMode=image|',
  'tech=1285|text=More For Me, More For You|subtitle=|target=世界のかたち|font=sans-serif|weight=700|size=100|ink=#efe8c9|bg=#161b19|typography=original|layout=format-auto|background=plain|bgStrength=30|bgScale=100|bgMotion=50|format=screen|matMargin=20|a=50|b=100|seed=886155|time=0.8|silhouette=none|silLayout=center|silInteraction=behind|silScale=100|silX=50|silY=50|silOpacity=65|play=0|duration=2|transition=cut|transitionTime=0|mode=random|timing=fixed|motion=1|axes=tech,font,typography,layout,palette,background,format,params|'
 ].map(s=>s.replaceAll('|',NUL)+NUL);
 const school=Object.entries(names).map(([k,v])=>v.split('|').map(n=>k+'='+n+NUL).join('')).join('')+lesson.join('');
 // Chances of the next bit from what followed the same last bytes before, the
 // longer the match the more it counts. Plain sums and products only, which are
 // equal to the last digit in every browser.
 function model(){
  const counts=new Map(),weight=[1,4,16,36,64,100,80];let past=[],inKey=true,key=0,start=0,bits=1,slots=[],hashes=[];
  const mix=(h,v)=>Math.imul(h^v,16777619)>>>0;
  const turn=()=>{const n=past.length;hashes=[];let h=2166136261;for(let o=0;o<=5;o++){hashes.push(h);h=mix(h,(past[n-1-o]??0)+1)}let f=mix(2166136261,key);for(let i=start;i<n;i++)f=mix(f,past[i]);hashes.push(f)};
  turn();
  return {
   chance(){slots=hashes.map((h,o)=>{const at=mix(h,bits+1000)*8+o;let s=counts.get(at);if(!s)counts.set(at,s=[0,0]);return s});
    let one=.4,all=.8;for(let o=0;o<7;o++){const [a,b]=slots[o],n=a+b;if(!n)continue;const w=weight[o]*(!a||!b?3:1);one+=b*w;all+=n*w}
    return Math.max(32,Math.min(65504,Math.floor(one/all*65536)))},
   learn(bit){for(const s of slots){s[bit]+=1;if(s[1-bit]>2)s[1-bit]=s[1-bit]/2+1}
    bits=bits*2+bit;if(bits<256)return;const byte=bits-256;bits=1;past.push(byte);
    if(byte===0){inKey=true;key=7;start=past.length}else if(inKey&&byte===61){key=2166136261;for(let i=start;i<past.length;i++)key=mix(key,past[i]);inKey=false;start=past.length}
    turn()}
  };
 }
 const bytes=s=>[...new TextEncoder().encode(s)];
 const taught=()=>{const m=model();for(const b of bytes(school))for(let i=7;i>=0;i--){m.chance();m.learn(b>>i&1)}return m};
 const check=data=>data.reduce((h,b)=>Math.imul(h^b,16777619)>>>0,2166136261)%3844;
 function squeeze(data){
  const m=taught(),out=[];let lo=0,hi=4294967295;
  for(const b of [...data,0])for(let i=7;i>=0;i--){const bit=b>>i&1,mid=lo+Math.floor((hi-lo)*m.chance()/65536);if(bit)hi=mid;else lo=mid+1;m.learn(bit);while(Math.floor(lo/16777216)===Math.floor(hi/16777216)){out.push(Math.floor(lo/16777216));lo=lo%16777216*256;hi=hi%16777216*256+255}}
  for(let size=16777216,k=1;k<=4;k++,size/=256){const v=Math.ceil(lo/size)*size;if(v<=hi){for(let j=0,r=v;j<k;j++,r=r%16777216*256)out.push(Math.floor(r/16777216));break}}
  return out;
 }
 function unfold(code,most=6000){
  const m=taught(),out=[];let lo=0,hi=4294967295,x=0,at=0;const next=()=>code[at++]??0;for(let i=0;i<4;i++)x=x*256+next();
  while(out.length<most){let byte=0;for(let i=0;i<8;i++){const mid=lo+Math.floor((hi-lo)*m.chance()/65536),bit=x<=mid?1:0;if(bit)hi=mid;else lo=mid+1;m.learn(bit);byte=byte*2+bit;while(Math.floor(lo/16777216)===Math.floor(hi/16777216)){lo=lo%16777216*256;hi=hi%16777216*256+255;x=x%16777216*256+next()}}
   if(byte===0&&(!out.length||out.at(-1)===0))return out;out.push(byte)}
  return null;
 }
 const word=data=>{let n=1n,out='';for(const b of squeeze(data))n=n*256n+BigInt(b);for(;n;n/=62n)out=letters[Number(n%62n)]+out;const c=check(data);return out+letters[Math.floor(c/62)]+letters[c%62]};
 const data=code=>{let n=0n;for(const c of code.slice(0,-2))n=n*62n+BigInt(letters.indexOf(c));const hex=n.toString(16);if(hex[0]!=='1'||hex.length%2===0)return null;
  const out=unfold((hex.slice(1).match(/../g)||[]).map(v=>parseInt(v,16))),c=out&&check(out);return out&&code.slice(-2)===letters[Math.floor(c/62)]+letters[c%62]?out:null};
 const pattern=/^#z=([0-9A-Za-z]{3,8000})$/;
 // null: a code which lost a part on its way. Any other link comes back as it is.
 function expand(href){
  const url=new URL(href);if(!url.hash.startsWith('#z='))return href;
  const found=pattern.exec(url.hash),list=found&&data(found[1]);if(!list)return null;
  const p=new URLSearchParams();url.search='';
  for(const pair of new TextDecoder().decode(new Uint8Array(list)).split(NUL)){const at=pair.indexOf('=');if(at<1)continue;const k=pair.slice(0,at),v=pair.slice(at+1);if(k==='tech')url.searchParams.set(k,v);else p.set(k,v)}
  url.hash=p.toString();return url.href;
 }
 function shorten(href){
  const url=new URL(href),p=new URLSearchParams(url.search);for(const [k,v] of new URLSearchParams(url.hash.slice(1)))p.set(k,v);
  const list=bytes([...p].filter(([k])=>k).map(([k,v])=>(k+'='+v).replaceAll(NUL,'')+NUL).join(''));if(!list.length||list.length>5900)return href;
  url.search='';url.hash='z='+word(list);return expand(url.href)===null?href:url.href;
 }
 // The address is unfolded before the page reads it, also when a link is opened
 // in a tab which already shows a work.
 let broken=false;
 const open=()=>{const href=expand(location.href);broken=href===null;if(href===location.href)return;const to=href??location.href.split('#')[0];try{history.replaceState(history.state,'',to)}catch{location.replace(to)}};
 if(typeof location!=='undefined'){open();addEventListener('hashchange',open)}
 return {shorten,expand,get broken(){return broken}};
})();
