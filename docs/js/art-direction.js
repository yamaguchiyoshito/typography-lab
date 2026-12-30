'use strict';
// Art directions are curated generators, not new technique IDs. Stable IDs and
// independent candidate pools allow more profiles to be added without renderer changes.
const ArtDirection=(()=>{
 const groups=['構成・秩序','色彩・刺激','余白・静寂','物質・印刷','運動・時間','抽象・実験'];
 // id, title, description, effects (1-based), layouts, type, backgrounds,
 // font family preference, foreground/background pairs, weight/size, effect parameter range, density cap
 const rows=[
 ['swiss','Swiss Modernism','整列・明快な視覚階層','1285 1285 1285 1285 83 47','editorial-grid editorial-stack editorial-baseline editorial-justify','original optical-spacing tight','plain plain grid local-plane','sans','242424/f5f2ea 152a47/f1f4f7 b71c22/fff9eb','600 800 78 110','25 65 14'],
 ['bauhaus','Bauhaus','幾何学的な面と機能性','1285 1285 1285 1285 62 33 46','editorial-cross editorial-grid editorial-asym grid','original compact-ink scale-junction','split diagonal triptych grid','geo','19262f/f5d64a f8efe0/bd302a f9e7c2/214f93','700 900 82 120','30 75 32'],
 ['art-deco','Art Deco','対称性と幾何装飾','1285 1285 1285 1285 32 31 46','editorial-symmetry editorial-center-stack circle editorial-arc','wide optical-spacing refined-air','rings hatch grid plain','serif','d8ba79/222025 f7e2b1/183b38 6a4928/f5e8cf','400 700 65 100','25 65 22'],
 ['constructivism','Constructivism','斜線・力学的配置・強い色面','1285 1285 1285 1285 155 83 62','diagonal editorial-oblique-cross editorial-cut editorial-asym','tight stretch keyword-weight','diagonal split local-plane','bold','f5e8c7/b72d29 171717/e4cf9b ffe9bf/262626','800 900 98 140','40 80 32'],
 ['editorial','Editorial','活字の主従と洗練された誌面','1285 1285 1285 1285 82 83','editorial-asym editorial-stack editorial-reading editorial-spread','optical-spacing keyword-emphasis word-spaces original','plain grain local-plane','editorial','26231f/f6f1e6 4b3140/f8f0e9 18344a/eff4f6','400 800 72 115','20 65 15'],
 ['pop-art','Pop Art','原色・大胆な輪郭・反復','1285 1285 1285 1285 32 33 62 34','editorial-block editorial-fullbleed editorial-dual-scale grid editorial-cut','tight compact-ink rhythm keyword-weight','halftone dots split triptych diagonal misregister','bold','161616/ffdf32 ffe344/d12953 fff1d4/1d4fd1 272727/f5a5d2','800 900 100 140','40 85 46'],
 ['op-art','Op Art','反復の干渉と錯視','1285 1285 1285 1285 21 75 32 35','original grid editorial-symmetry circle','wide tight alternating original','hatch rings grid optic-diffraction interference','mono','f3f2ed/151515 151515/f4f4ed e9e7df/222222','500 900 75 120','35 80 27'],
 ['psychedelic','Psychedelic','連続する曲線と色彩のうねり','1285 1285 4 43 73 32','spiral arc sine circle editorial-spiral','wave rhythm gradient original','liquid optic-film rings diffusion','round','ffdb48/552c98 f39bd4/273ca1 7ce4c2/5a296e','600 900 82 128','40 85 40'],
 ['vaporwave','Vaporwave','人工色とデジタル的郷愁','1285 1285 1285 1285 20 73 49','editorial-overlay editorial-depth grid diagonal offset','wide stretch optical-spacing original','scanlines perspective light-band horizon','geo','ffd1e4/3d246b 91ebf5/27345d 9cf5e9/443053','400 800 75 120','35 80 35'],
 ['neo-pop','Neo Pop','明快な記号と現代的な色面','1285 1285 1285 1285 32 62 34','editorial-scale editorial-dual-scale editorial-fullbleed editorial-block','compact-ink tight initial','plain split asymmetric local-plane','bold','181818/b8f542 f8f1ce/1e67df 262329/ff8bc8','800 900 95 140','35 78 29'],
 ['japanese-minimalism','Japanese Minimalism','間・非対称・控えめな字面','1285 1285 1285 1285 47','editorial-margin editorial-center-stack vertical editorial-islands original','refined-air optical-spacing original','plain plain fiber','mincho','343c33/f2eddf e3ddd0/263a32 44352b/f4e8d7','300 500 48 85','10 48 10'],
 ['minimalism','Minimalism','要素を削ぎ落とした明快さ','1285 1285 1285 1285 47','original editorial-margin editorial-upper editorial-baseline','original refined-air optical-spacing','plain plain plain local-plane','sans','141414/f6f6f2 f0f0eb/181818 333333/eeeeea','300 600 45 85','10 45 8'],
 ['quiet-luxury','Quiet Luxury','低彩度・活字・繊細な質感','1285 1285 1285 1285 47','editorial-margin editorial-center-stack editorial-upper original','refined-air wide optical-spacing','plain grain fiber vignette','serif','5d5144/eee5d5 ddcfba/34322f 43463f/e6e4d8','300 500 48 87','15 45 12'],
 ['monastic','Monastic','静謐・孤立・厳かな余白','1285 1285 1285 1285 31','editorial-margin editorial-center-stack original editorial-upper','wide original refined-air','plain spot vignette','serif','d6cbb5/24241f 3e4039/eae6da ddd9ce/33352e','300 500 44 78','10 42 12'],
 ['nordic','Nordic','自然な均衡・明るい紙面','1285 1285 1285 1285 83','editorial-grid editorial-margin editorial-stack editorial-asym','optical-spacing refined-air word-spaces','plain fiber local-plane grain','sans','35544a/eaf0e7 374452/eaf0f1 66564b/f6eee2','400 700 64 96','20 55 13'],
 ['riso-print','Riso Print','限定色と網点・版ずれ','1285 1285 1285 1285 33 20 65','editorial-block grid editorial-stack editorial-asym','original compact-ink tight','riso halftone misregister paper-wear','bold','a82a39/f2e3bd 2a5285/f2e5c1 9b473b/ecd4b0','600 900 80 125','25 78 39'],
 ['letterpress','Letterpress','紙に押された活字・インク','1285 1285 1285 1285 65 38','editorial-center-stack editorial-stack original editorial-margin','optical-spacing tight original','fiber paper-wear grain plain','serif','31251c/f4e4c3 5b3030/f3e9d3 26443d/e2d9bd','500 800 68 110','25 68 22'],
 ['brutalism','Brutalism','巨大な字面と構造の露出','1285 1285 1285 1285 62 61 34','editorial-fullbleed editorial-block editorial-section editorial-cut','compact-ink tight stretch','plain grain grid split','bold','222222/c4bfb0 e9e2d4/202020 191919/d6cf42','800 900 110 140','30 82 24'],
 ['collage','Collage','断片・切断・異質な文字群','1285 1285 1285 1285 229 34 26','editorial-islands editorial-overlay editorial-asym split','scale-junction rhythm keyword-weight','asymmetric triptych paper-wear misregister','editorial','1d252c/eaddbe f5e7d2/9d3f37 283753/deb69b','500 900 85 128','32 78 35'],
 ['archive','Archive','記録・古紙・時間の蓄積','1285 1285 1285 1285 16 65','editorial-marginalia editorial-grid editorial-stack editorial-spread','original word-spaces optical-spacing','paper-wear time-aging fiber stain','serif','4d3b2c/eee0c1 4b5052/ddd8c8 58443c/e5d3b5','400 700 60 98','20 65 24'],
 ['kinetic','Kinetic','文字の運動を主題に','13 13 13 14 15 47 197','editorial-arc diagonal sine editorial-oblique-cross','wave rhythm ascending','light-band rings plain','sans','f0ede6/272c31 f4d7a6/1d3c3b b1e2e2/263b5b','500 800 82 118','40 80 24'],
 ['futurism','Futurism','速度・加速・方向性','1285 1285 1285 1285 155 26 85','diagonal editorial-oblique-cross editorial-cut editorial-depth','ascending stretch gradient','diagonal perspective light-band scanlines','bold','f8f4e5/222a34 94e4f5/243453 ffd174/3e2b25','700 900 90 138','42 85 34'],
 ['cinematic','Cinematic','奥行き・光景・場面転換','1285 1285 1285 1285 74 19 571','editorial-depth editorial-center-stack editorial-overlay original','wide optical-spacing original','spot vignette mist optic-volume film','serif','f2e6ce/1b242b d0e1e7/142c3c f7c8aa/382627','300 700 64 105','25 72 29'],
 ['musical','Musical','リズム・波動・音響の可視化','13 13 14 43 15 47 199','editorial-echo sine circle editorial-arc','rhythm wave alternating','rings ripples light-band optic-diffraction','round','ffd7b2/392e52 92e6c9/183c44 f4c0db/3c2847','500 800 78 118','35 79 32'],
 ['temporal','Temporal','記憶・消失・残響の時間差','1285 1285 1285 1285 15 79 262','editorial-echo editorial-islands editorial-depth editorial-overlay','wide descending original','time-exposure time-memory time-section echo','serif','dfd2ba/303132 e6c4ae/442e32 c2d6d9/2a3e43','400 700 68 105','25 70 29'],
 ['generative','Generative','生成規則・多尺度・反復','1285 1285 1285 1285 18 46 231','grid editorial-grid circle editorial-spiral','original alternating word-density','org-voronoi org-division info-network grid','mono','d1e6d6/1d3834 eedba2/292b3b 3b5263/e5eeed','400 800 70 112','32 78 35'],
 ['organic','Organic','成長・流体・有機的な曲線','1285 1285 4 43 11 140','arc editorial-arc editorial-islands spiral','wave gradient original','org-branch org-flow org-reaction smoke','round','d9e6b9/304737 f1d7b4/4b4231 b4e5d8/254b49','400 700 68 112','30 76 38'],
 ['glitch','Glitch','誤差・信号・予期しない破綻','1285 1285 50 50 51 26 20','editorial-cut editorial-section split editorial-overlay','tight alternating original','scanlines misregister info-signal grid','mono','b6ff91/202b27 f3b2e2/251d39 94dbff/221f36','600 900 86 130','35 82 33'],
 ['surrealism','Surrealism','尺度・遠近・文脈の非連続','1285 1285 1285 1285 71 85 86','editorial-depth editorial-scale editorial-diagonal-void editorial-overlay','scale-junction ascending original','horizon perspective distant oblique','serif','ead6b8/283f4b 705439/e6d8a9 f1d6bd/493747','400 800 65 118','23 72 25'],
 ['deconstructivism','Deconstructivism','境界・解体・構造の再接続','1285 1285 1285 1285 106 229 26','editorial-oblique-cross editorial-section editorial-islands diagonal','stair asymmetric-space scale-junction','diagonal figure-hollow info-axes split','bold','e4ddd0/343137 242528/d4c8b3 ecd8a7/3c5252','600 900 83 125','35 78 30']
 ];
 const split=s=>s.split(' '),nums=s=>split(s).map(Number);
 const profiles=rows.map((r,i)=>{const [id,name,description,effects,layouts,typography,backgrounds,font,pairs,ws,params,maxBg]=r;return {id,name,description,group:groups[Math.floor(i/5)],effects:nums(effects),layouts:split(layouts),typography:split(typography),backgrounds:split(backgrounds),font,palettes:split(pairs).map(p=>p.split('/').map(c=>'#'+c)),range:nums(ws),params:nums(params),maxBg}});
 const byId=new Map(profiles.map(p=>[p.id,p]));
 const fonts={sans:/ゴシック|Helvetica|Arial|Avenir|Futura|sans-serif/i,geo:/Futura|Avenir|Gill Sans|ゴシック|sans-serif/i,bold:/Impact|Arial Black|極太|ゴシック|sans-serif/i,serif:/明朝|Baskerville|Garamond|Georgia|Times|serif/i,editorial:/明朝|Garamond|Baskerville|Helvetica|serif|sans-serif/i,mincho:/明朝|教科書|serif/i,mono:/等幅|Mono|Courier|Menlo/i,round:/丸|Rounded|Avenir|sans-serif/i};
 const allAxes=['tech','font','typography','layout','palette','background','params'];
 const validMode=v=>v==='random'||byId.has(v)?v:'free';
 const lum=hex=>{const a=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};
 const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 const shade=hex=>.2126*parseInt(hex.slice(1,3),16)+.7152*parseInt(hex.slice(3,5),16)+.0722*parseInt(hex.slice(5,7),16);
 function generate(state,reg,mode,options={}){
   mode=validMode(mode);if(mode==='free'){const s={...state};delete s.artDirection;return s}
   const rand=options.random||Math.random,randomProfile=mode==='random';
   const candidates=profiles.filter(p=>p.id!==state.artDirection),safe=options.rapid?candidates.filter(p=>p.palettes.some(([,b])=>Math.abs(shade(b)-shade(state.bg))<48)):candidates;const available=safe.length?safe:candidates;
   const p=randomProfile?(available[Math.floor(rand()*available.length)]||profiles[0]):byId.get(mode);
   const s={...state,artDirection:p.id},axes=new Set(randomProfile||!options.axes?allAxes:options.axes),int=(a,b)=>Math.round(a+rand()*(b-a));
   const draw=(list,previous)=>{const other=list.filter(v=>v!==previous);const pool=other.length?other:list;return pool[Math.floor(rand()*pool.length)]??previous};
   const ids=rows=>new Set(rows.map(r=>r[0]));
   if(axes.has('tech')){const pool=p.effects.filter(i=>i>0&&i<=reg.effects.length);s.tech=axes.size===1?draw(pool,s.tech):pool[Math.floor(rand()*pool.length)]??s.tech;}
   if(axes.has('font')){
     const pool=options.fonts||reg.fonts.map(r=>r[0]),matches=pool.filter(f=>{const label=reg.fonts.find(r=>r[0]===f)?.[1]||f;return fonts[p.font].test(label.replace(/sans-serif/ig,p.font==='serif'||p.font==='mincho'?'sans':'sans-serif'))||((p.font==='serif'||p.font==='mincho')&&/(^|,\s*)serif$/.test(f))});
     const strong=p.font==='bold'?matches.filter(f=>/Impact|Arial Black|極太|Hiragino Sans|Noto Sans JP/i.test(f+' '+(reg.fonts.find(r=>r[0]===f)?.[1]||''))):[];
     s.font=draw(strong.length?strong:matches.length?matches:pool,s.font);
     const supported=[400,700,900],weights=supported.filter(w=>w>=p.range[0]&&w<=p.range[1]);
     s.weight=String(weights.length?weights[Math.floor(rand()*weights.length)]:supported.reduce((a,b)=>Math.abs(b-p.range[0])<Math.abs(a-p.range[0])?b:a));
     s.size=int(p.range[2],p.range[3]);
   }
   if(axes.has('layout')){let pool=p.layouts.filter(id=>ids(reg.layouts).has(id));if(Array.from((s.text||' ').trim()).length<2)pool=pool.filter(id=>['original','editorial-margin','editorial-corner','vertical'].includes(id));s.layout=draw(pool.length?pool:['original'],s.layout)}
   if(axes.has('typography')){let pool=p.typography.filter(id=>ids(reg.typography).has(id));if(Array.from((s.text||' ').trim()).length<2)pool=['original'];if(['grid','circle','spiral','sine','vertical'].includes(s.layout))pool=pool.filter(id=>!['optical-spacing','word-spaces','word-density'].includes(id));s.typography=draw(pool.length?pool:['original'],s.typography)}
   if(axes.has('palette')){
     let pool=p.palettes.filter(([a,b])=>contrast(a,b)>=3);
     if(options.rapid){const safe=pool.filter(([,b])=>Math.abs(shade(b)-shade(state.bg))<48);if(safe.length)pool=safe}
     const different=pool.filter(([a,b])=>a!==s.ink||b!==s.bg);const pair=draw(different.length?different:pool,null)||p.palettes[0];[s.ink,s.bg]=pair;
   }
   if(axes.has('background')){
     const known=new Set(reg.backgrounds.map(r=>r.id)),pool=p.backgrounds.filter(x=>known.has(x));s.background=draw(pool,s.background);delete s.bgSignal;
     const busy=[33,34,48,75,21,50,51].includes(s.tech)||['grid','editorial-grid','editorial-overlay','editorial-dual-scale'].includes(s.layout);
     const cap=busy?Math.min(p.maxBg,23):p.maxBg;s.bgStrength=s.background==='plain'?0:int(Math.round(cap*.45),cap);s.bgScale=int(80,135);s.bgMotion=['kinetic','futurism','musical','temporal','organic','glitch','psychedelic'].includes(p.id)?int(35,75):int(10,35);
   }
   if(axes.has('params')){s.a=s.tech===1285?int(47,60):int(...p.params);s.b=s.tech===1285?int(90,100):int(...p.params);s.seed=int(0,999999)}
   return s;
 }
 // A compact common selector. The live artwork itself is the authoritative preview.
 function mount(root,initial,onChange,onGenerate){
   const select=root.querySelector('select'),modes=root.querySelectorAll('[data-art-mode]'),preview=root.querySelector('.art-swatch'),desc=root.querySelector('.art-description');
   for(const group of groups){const opt=document.createElement('optgroup');opt.label=group;for(const p of profiles.filter(p=>p.group===group)){const o=document.createElement('option');o.value=p.id;o.textContent=p.name;opt.append(o)}select.append(opt)}
   let mode=validMode(initial),fixed=byId.has(mode)?mode:'pop-art',active=null;
   function sync(value=mode,actual=active){mode=validMode(value);active=actual;if(byId.has(mode))fixed=mode;select.value=fixed;select.disabled=mode==='free'||mode==='random';modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.artMode===(mode==='free'||mode==='random'?mode:'fixed'))));const p=byId.get(mode==='random'?actual:mode);preview.style.background=p?.palettes[0][1]||'';preview.style.color=p?.palettes[0][0]||'';preview.style.fontWeight=p?.range[1]||700;desc.textContent=p?p.name+' · '+p.description:mode==='random'?'作品ごとに30方向性を切り替え':'既存の技法と設定を自由に使用';root.querySelector('[data-art-generate]').disabled=mode==='free'}
   for(const b of modes)b.onclick=()=>{const m=b.dataset.artMode==='fixed'?fixed:b.dataset.artMode;sync(m);onChange(m)};
   select.onchange=()=>{sync(select.value);onChange(select.value)};
   root.querySelector('[data-art-generate]').onclick=()=>onGenerate(mode);
   sync();return {sync};
 }
 return {profiles,groups,byId,validMode,generate,mount,allAxes,contrast};
})();
