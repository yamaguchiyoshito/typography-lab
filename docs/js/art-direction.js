'use strict';
// Art directions are curated generators, not new technique IDs. Stable IDs and
// independent candidate pools allow more profiles to be added without renderer changes.
const ArtDirection=(()=>{
 const groups=['構成・秩序','色彩・刺激','余白・静寂','物質・印刷','運動・時間','抽象・実験'];
 // id, title, description, effects (1-based), layouts, type, backgrounds,
 // font family preference, foreground/background pairs, weight/size, effect parameter range, density cap
 const rows=[
 ['swiss','Swiss Modernism','左端・基線・行末で主題と副題を結ぶ','1317 1318 1319','swiss-left swiss-baseline swiss-step','swiss-type-close swiss-type-balanced swiss-type-tight','plain','sans','171816/f0efe9 161616/ffffff 132943/e9edf1 171816/ef4027 f5f2e9/20201f','700 700 97 106','42 66 0'],
 ['bauhaus','Bauhaus','幾何学的な面と機能性','1285 1285 1285 1285 62 33 46','editorial-cross editorial-grid editorial-asym grid','original compact-ink scale-junction','split diagonal triptych grid','geo','19262f/f5d64a f8efe0/bd302a f9e7c2/214f93','700 900 82 120','30 75 32'],
 ['art-deco','Art Deco','対称性と幾何装飾','1285 1285 1285 1285 32 31 46','editorial-symmetry editorial-center-stack circle editorial-arc','wide optical-spacing refined-air','rings hatch grid plain','serif','d8ba79/222025 f7e2b1/183b38 6a4928/f5e8cf','400 700 65 100','25 65 22'],
 ['constructivism','Constructivism','斜線・力学的配置・強い色面','1285 1285 1285 1285 155 83 62','diagonal editorial-oblique-cross editorial-cut editorial-asym','tight stretch keyword-weight','diagonal split local-plane','bold','f5e8c7/b72d29 171717/e4cf9b ffe9bf/262626','800 900 98 140','40 80 32'],
 ['editorial','Editorial','活字の主従と洗練された誌面','1285 1285 1285 1285 82 83','editorial-asym editorial-stack editorial-reading editorial-spread','optical-spacing keyword-emphasis word-spaces original','plain grain local-plane','editorial','26231f/f6f1e6 4b3140/f8f0e9 18344a/eff4f6','400 800 72 115','20 65 15'],
 ['pop-art','Pop Art','巨大な活字・特色面・反復','1311 1312 1313 1314 1315 1316','pop-graphic-monumental pop-graphic-serial pop-graphic-field pop-graphic-print pop-graphic-crop pop-graphic-negative','pop-type-optical pop-type-expanded pop-type-tall pop-type-air','plain pop-field-paper','sans','20201e/ef805d 2340ac/f5edda a22d35/fae5aa 203485/edb8c8 fff0d8/205941 222126/dce75b fff1dc/523b82 182f59/b9dcdf','700 900 94 108','30 75 18'],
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
 const profiles=rows.map((r,i)=>{const [id,name,description,effects,layouts,typography,backgrounds,font,pairs,ws,params]=r;const [minParam,maxParam,maxBg]=nums(params);return {id,name,description,group:groups[Math.floor(i/5)],effects:nums(effects),layouts:split(layouts),typography:split(typography),backgrounds:split(backgrounds),font,palettes:split(pairs).map(p=>p.split('/').map(c=>'#'+c)),range:nums(ws),params:[minParam,maxParam],maxBg}});
 // Active art directions are deliberately limited. Each recipe couples an effect,
 // a composition, a typography treatment and a surface. Archived IDs still open
 // old shared URLs but do not participate in the picker or random direction.
 const curation={
 swiss:{
   intent:'主題と副題が共有する軸で、視線を次の行へ送る。',
   composition:'左端揃えは主題と副題の左端を揃える。共通基線は主題の一行目と右の副題の基線を合わせる。行末折り返しは上段の右端から下段を始め、その左端に副題を置く。副題が空なら主題だけで組み直す。',
   type:'太い角ゴシックとサンセリフ。字面の端を実測し、和文の助詞や欧文の単語が不自然に分かれない位置で改行する。主題が小さくなりすぎる場合は副題を折り返す。',
   color:'生成り・白・淡い灰青に黒や濃紺を置く。朱のアクセント、朱地、暗い地に紙白を使う構成を含む五組。単色でも揃えの規則を保つ。',
   surface:'無地。文字の位置と余白だけで段組みを示す。書影では上下の距離、正方形では左右の均衡、スマホ壁紙では上部の空きを重視する。',
   avoid:'罫線によるグリッドの強調、助詞だけの行、回転や影、画面外への裁ち落とし。',
   size:[97,106],weights:['700'],maxBg:0,params:[[42,66],[38,65]],
   recipes:[
    [1317,'swiss-left','swiss-type-close','plain'],
    [1318,'swiss-baseline','swiss-type-balanced','plain'],
    [1319,'swiss-step','swiss-type-tight','plain']
   ],paletteMap:[[1,0,2],[2,0,3],[1,0,4]]
 },
 bauhaus:{intent:'文字と幾何学的な面を等価な造形要素として扱う。',composition:'非対称の軸と明快な二分割・斜線。主題は面の重心を作る。',type:'幾何学的なゴシック、太字。文字群を凝集させる。',color:'赤・青・黄を中心に、黒・生成りと強く対比。色面は二〜三領域に抑える。',surface:'斜めの色面、二分割、グリッド。平面的で明瞭。',avoid:'写実的な光、ぼかし、微粒子、複雑な装飾。',size:[98,128],weights:['700','900'],maxBg:36,recipes:[
 [1285,'editorial-asym','original','diagonal'],[1285,'editorial-grid','compact-ink','grid'],[1285,'editorial-block','compact-ink','split']]},
 'pop-art':{intent:'活字そのものを大衆印刷の強い像へ変える。平面色、余白、反復、尺度、正負の関係で成立させる。',composition:'Monumental / Serial / Color Field / Screenprint / Cropped / Negative の六つの造形規則。裁ち落とし以外は全文の判読を保つ。裁ち落としには全文の小さな活字面を残す。',type:'太いサンセリフ。実測した行幅とインク境界で組む。文字の不規則な大小・回転は行わない。',color:'8組の限定特色。彩度は高くても色数を抑え、各色面の文字コントラストを確保する。',surface:'無地を原則とし、必要なときだけ紙の微細な粒子を加える。色面自体が構図であり装飾ではない。',avoid:'太い縁取り、二重輪郭、擬似立体影、漫画の集中線、放射、ジグザグ、全面網点、跳ねる基線。',size:[96,110],weights:['900'],maxBg:18,recipes:[
 [1311,'pop-graphic-monumental','pop-type-optical','plain'],
 [1312,'pop-graphic-serial','pop-type-tall','plain'],
 [1313,'pop-graphic-field','pop-type-expanded','plain'],
 [1314,'pop-graphic-print','pop-type-optical','pop-field-paper'],
 [1315,'pop-graphic-crop','pop-type-air','plain'],
 [1316,'pop-graphic-negative','pop-type-tall','plain']
 ],params:[[32,63],[38,72]],paletteMap:[[0,1,5],[1,3,5],[0,3,7],[1,2,7],[2,4,6],[3,4,6]]},
 'op-art':{intent:'色の情報を削り、周期性・反転・干渉そのものを知覚させる。',composition:'中央対称、等間隔、反復。視覚の中心は一つ。',type:'均質なサンセリフ。輪郭は連続し、文字の反復間隔を明確にする。',color:'黒と白に近い無彩色。色相ではなく明暗差で成立させる。',surface:'斜線、同心円、干渉縞。反復密度を管理する。',avoid:'多色、ランダムな粒子、装飾的な曲線、過剰な変形。',size:[92,124],weights:['700','900'],maxBg:29,recipes:[
 [1285,'editorial-symmetry','original','hatch'],[1285,'original','tight','rings'],[32,'original','wide','hatch'],[1285,'grid','wide','interference']]},
 'japanese-minimalism':{intent:'文字のある場所ではなく、文字の周囲に残る間を構図の主役とする。',composition:'非対称の余白、静かな縦組み、左下または上部の小さな重心。',type:'明朝を基準に、標準ウェイトと自然な字間。行や字の間を広く保つ。',color:'墨、紙、深緑、茶。低彩度で色数を制限する。',surface:'無地、微かな紙繊維。余白は均質に保つ。',avoid:'極太字、高彩度、全面充填、強い影、密集する装飾。',size:[58,88],weights:['400'],maxBg:10,recipes:[
 [1285,'editorial-margin','refined-air','plain'],[1285,'vertical','original','fiber'],[1285,'editorial-upper','optical-spacing','plain']]},
 'riso-print':{intent:'機械的に完璧でない印刷の色重なりと紙の手触りを作品の個性にする。',composition:'明快な二段・左揃え。印刷面を大きく、その外側に紙の余白を残す。',type:'太字ゴシック。太い筆画の中に小さな印刷の欠けを許す。',color:'温かい紙色と赤・青・赤茶のインク。純白・ネオンは使わない。',surface:'リソグラフ、網点、版ずれ、紙のかすれ。機械的な繰り返しを残す。',avoid:'光沢、金属的な立体、強いぼかし、デジタル発光色。',size:[94,125],weights:['700','900'],maxBg:39,recipes:[
 [1285,'editorial-stack','compact-ink','riso'],[1285,'editorial-block','original','paper-wear'],[1285,'editorial-asym','tight','misregister']]},
 brutalism:{intent:'字の重さと裁ち落としを建築的な量塊として見せる。',composition:'巨大な文字面、画面端の裁ち落とし、断面。別の行を残して意味を読ませる。',type:'極太サンセリフ。字間を詰め、主要文字を巨大化。',color:'黒・コンクリート色・生成り。警告色の黄は例外。',surface:'無地、粗い紙、細いグリッド。構造を隠さない。',avoid:'繊細な明朝、飾り罫、甘いグラデーション、均等な小文字群。',size:[122,140],weights:['900'],maxBg:23,recipes:[
 [1285,'editorial-section','tight','grid'],[1285,'editorial-cut','compact-ink','plain'],[62,'editorial-block','compact-ink','grain']]},
 cinematic:{intent:'映画のタイトルカードのように、静かな広がりと時間の予感を作る。',composition:'大きな中央の題、または遠近を持つ二層の文字面。余白を画角として扱う。',type:'明朝・セリフ。標準〜太字、整った字間。',color:'深い青・黒・赤褐色に、暖かい白または淡い光。',surface:'柔らかな中央光、周辺減光、霧、フィルム。明部を限定する。',avoid:'極端な裁ち落とし、網点、格子、ビビッド原色、切断された字形。',size:[96,124],weights:['400','700'],maxBg:37,recipes:[
 [1285,'original','wide','vignette'],[1285,'editorial-center-stack','optical-spacing','spot'],[1285,'editorial-depth','original','mist']]},
 organic:{intent:'文字と背景を有機的な流れの中に置き、規則的な反復から離れる。',composition:'緩い弧、連続する流線、非対称な重心。読み順を大きく崩さない。',type:'丸みのあるゴシック。自然な字間と穏やかな伸縮。',color:'深緑、土色、水色、淡い生成り。自然由来の低〜中彩度。',surface:'流れ、枝分かれ、拡散。滑らかな曲線を重ねる。',avoid:'鋭角の格子、ネオン、硬い直線、文字の飛散。',size:[94,124],weights:['400','700'],maxBg:34,recipes:[
 [1285,'editorial-arc','original','org-flow'],[13,'original','wave','org-branch'],[4,'arc','original','org-reaction']]},
 glitch:{intent:'情報伝達の破綻を見せながら、元のメッセージの痕跡を残す。',composition:'水平断層、部分的なずれ、明瞭な主文字群と別尺度の断片。',type:'等幅または太いゴシック。原形の一部は必ず読めるようにする。',color:'暗い無彩色に緑・ピンク・シアン。強い信号色は局所に限定。',surface:'走査線、信号、版ずれ。小面積の誤差を反復する。',avoid:'全面ノイズ、過度なランダム飛散、白い発光点滅、全文字の消失。',size:[98,130],weights:['700','900'],maxBg:30,recipes:[
 [50,'original','tight','scanlines'],[26,'original','tight','info-signal'],[1285,'editorial-overlay','tight','misregister']]}
 };
 for(const p of profiles){const rule=curation[p.id];if(!rule)continue;p.rule=rule;p.effects=[...new Set(rule.recipes.map(r=>r[0]))];p.layouts=[...new Set(rule.recipes.map(r=>r[1]))];p.typography=[...new Set(rule.recipes.map(r=>r[2]))];p.backgrounds=[...new Set(rule.recipes.map(r=>r[3]))];p.maxBg=rule.maxBg;p.range=[Math.min(...rule.weights.map(Number)),Math.max(...rule.weights.map(Number)),...rule.size];}
 // Curated order balances restrained, expressive, print and digital choices.
 const activeProfiles=Object.keys(curation).map(id=>profiles.find(p=>p.id===id));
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
   const candidates=activeProfiles.filter(p=>p.id!==state.artDirection),safe=options.rapid?candidates.filter(p=>p.palettes.some(([,b])=>Math.abs(shade(b)-shade(state.bg))<48)):candidates;const available=safe.length?safe:candidates;
   const p=randomProfile?(available[Math.floor(rand()*available.length)]||activeProfiles[0]):byId.get(mode);
   const s={...state,artDirection:p.id},axes=new Set(randomProfile||!options.axes?allAxes:options.axes),int=(a,b)=>Math.round(a+rand()*(b-a));
   const draw=(list,previous)=>{const other=list.filter(v=>v!==previous);const pool=other.length?other:list;return pool[Math.floor(rand()*pool.length)]??previous};
   const ids=rows=>new Set(rows.map(r=>r[0]));
   const recipeKeys=['tech','layout','typography','background'];
   let recipe=null;
   if(p.rule){
     const recipes=p.rule.recipes.filter(r=>r[0]<=reg.effects.length&&ids(reg.layouts).has(r[1])&&ids(reg.typography).has(r[2])&&reg.backgrounds.some(b=>b.id===r[3]));
     const match=r=>recipeKeys.reduce((sum,k,i)=>sum+(!axes.has(k)&&s[k]===r[i]?1:0),0);
     // Swiss styles have a one-to-one relationship between effect, layout and type.
     // For a single unlocked axis, prefer a real change before scoring locked settings.
     const changed=r=>recipeKeys.some((k,i)=>axes.has(k)&&s[k]!==r[i]);
     const alternatives=p.id==='swiss'?recipes.filter(changed):[];
     const eligible=alternatives.length?alternatives:recipes;
     const highest=Math.max(...eligible.map(match)),matched=eligible.filter(r=>match(r)===highest);
     const different=matched.filter(changed),pool=different.length?different:matched;
     recipe=Number.isInteger(options.recipeIndex)?recipes[options.recipeIndex]||pool[0]:pool[Math.floor(rand()*pool.length)]||null;
   }

   if(axes.has('tech')){const pool=p.effects.filter(i=>i>0&&i<=reg.effects.length);s.tech=recipe?recipe[0]:axes.size===1?draw(pool,s.tech):pool[Math.floor(rand()*pool.length)]??s.tech;}
   if(axes.has('font')){
     const pool=options.fonts||reg.fonts.map(r=>r[0]),matches=pool.filter(f=>{const label=reg.fonts.find(r=>r[0]===f)?.[1]||f;return fonts[p.font].test(label.replace(/sans-serif/ig,p.font==='serif'||p.font==='mincho'?'sans':'sans-serif'))||((p.font==='serif'||p.font==='mincho')&&/(^|,\s*)serif$/.test(f))});
     // Match the first family, not the sans-serif fallback of display faces.
     // Preserve explicitly selected local families, including mixed Theater pools.
     let strong=[];
     if(p.id==='swiss')strong=pool.filter(f=>/^(?:local:|sans-serif$|system-ui\b|["']?(?:Helvetica|Arial(?! Black)|Hiragino Sans|Noto Sans|Yu Gothic)\b)/i.test(f));
     else if(p.id==='pop-art')strong=matches.filter(f=>/Noto Sans|Hiragino Sans|Helvetica|Arial|ゴシック|sans-serif/i.test(f+' '+(reg.fonts.find(r=>r[0]===f)?.[1]||''))&&!/Impact|Arial Black|丸|Rounded/i.test(f));
     else if(p.font==='bold')strong=matches.filter(f=>/Impact|Arial Black|極太|Hiragino Sans|Noto Sans JP/i.test(f+' '+(reg.fonts.find(r=>r[0]===f)?.[1]||'')));
     s.font=draw(strong.length?strong:matches.length?matches:pool,s.font);
     const supported=[400,700,900],weights=supported.filter(w=>w>=p.range[0]&&w<=p.range[1]);
     s.weight=p.rule?draw(p.rule.weights,s.weight):String(weights.length?weights[Math.floor(rand()*weights.length)]:supported.reduce((a,b)=>Math.abs(b-p.range[0])<Math.abs(a-p.range[0])?b:a));
     s.size=int(p.range[2],p.range[3]);
   }
   const singleGlyph=!['swiss','pop-art'].includes(p.id)&&Array.from((s.text||' ').trim()).length<2;
   if(axes.has('layout')){let pool=p.layouts.filter(id=>ids(reg.layouts).has(id));if(singleGlyph)pool=pool.filter(id=>['original','editorial-margin','editorial-corner','vertical'].includes(id));s.layout=recipe&&pool.includes(recipe[1])?recipe[1]:draw(pool.length?pool:['original'],s.layout)}
   if(axes.has('typography')){let pool=p.typography.filter(id=>ids(reg.typography).has(id));if(singleGlyph)pool=['original'];if(['grid','circle','spiral','sine','vertical'].includes(s.layout))pool=pool.filter(id=>!['optical-spacing','word-spaces','word-density'].includes(id));s.typography=recipe&&pool.includes(recipe[2])?recipe[2]:draw(pool.length?pool:['original'],s.typography)}
   if(axes.has('palette')){
     let pairs=p.palettes;if(p.rule?.paletteMap&&recipe){const indices=p.rule.paletteMap[p.rule.recipes.indexOf(recipe)];if(indices)pairs=indices.map(i=>p.palettes[i])}
     let pool=pairs.filter(([a,b])=>contrast(a,b)>=3);
     if(options.rapid){
       const near=([,b])=>Math.abs(shade(b)-shade(state.bg))<48;
       const safe=pool.filter(near);
       if(safe.length)pool=safe;
       else if(p.id==='swiss'){
         // In rapid playback keep a compatible ground across a change of composition.
         const compatible=p.palettes.filter(near);
         if(compatible.length)pool=compatible;
       }
     }
     const different=pool.filter(([a,b])=>a!==s.ink||b!==s.bg);const pair=draw(different.length?different:pool,null)||p.palettes[0];[s.ink,s.bg]=pair;
   }
   if(axes.has('background')){
     const known=new Set(reg.backgrounds.map(r=>r.id)),pool=p.backgrounds.filter(x=>known.has(x));s.background=recipe&&pool.includes(recipe[3])?recipe[3]:draw(pool,s.background);delete s.bgSignal;delete s.bgTone;
     const busy=[33,34,48,75,21,50,51].includes(s.tech)||['grid','editorial-grid','editorial-overlay','editorial-dual-scale'].includes(s.layout);
     const cap=busy?Math.min(p.maxBg,23):p.maxBg;s.bgStrength=s.background==='plain'?0:int(Math.round(cap*(p.rule?.maxBg>=30?.75:.55)),cap);s.bgScale=int(80,135);s.bgMotion=['kinetic','futurism','musical','temporal','organic','glitch','psychedelic'].includes(p.id)?int(35,75):int(10,35);
   }
   if(axes.has('params')){
     const [first,second]=p.rule?.params??(s.tech===1285?[[47,60],[90,100]]:p.rule?[[18,38],[36,65]]:[p.params,p.params]);
     s.a=int(...first);s.b=int(...second);s.seed=int(0,999999);
   }
   return s;
 }
 // A compact common selector. The live artwork itself is the authoritative preview.
 function mount(root,initial,onChange,onGenerate){
   const select=root.querySelector('select'),modes=root.querySelectorAll('[data-art-mode]'),preview=root.querySelector('.art-swatch'),desc=root.querySelector('.art-description');
   for(const group of groups){const members=activeProfiles.filter(p=>p.group===group);if(!members.length)continue;const opt=document.createElement('optgroup');opt.label=group;for(const p of members){const o=document.createElement('option');o.value=p.id;o.textContent=p.name;opt.append(o)}select.append(opt)}
   let mode=validMode(initial),fixed=byId.has(mode)?mode:'pop-art',active=null;
   function addLegacy(id){if(!byId.has(id)||activeProfiles.some(p=>p.id===id)||[...select.options].some(o=>o.value===id))return;let o=document.createElement('option');o.value=id;o.textContent=byId.get(id).name+'（旧方向性）';select.append(o)}
   addLegacy(fixed);
   function sync(value=mode,actual=active){mode=validMode(value);active=actual;if(byId.has(mode)){fixed=mode;addLegacy(fixed)}select.value=fixed;select.disabled=mode==='free'||mode==='random';modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.artMode===(mode==='free'||mode==='random'?mode:'fixed'))));const p=byId.get(mode==='random'?actual:mode);preview.style.background=p?.palettes[0][1]||'';preview.style.color=p?.palettes[0][0]||'';preview.style.fontWeight=p?.range[1]||700;desc.textContent=p?p.name+' · '+p.description:mode==='random'?'作品ごとに'+activeProfiles.length+'方向性を切り替え':'既存の技法と設定を自由に使用';root.querySelector('[data-art-generate]').disabled=mode==='free'}
   for(const b of modes)b.onclick=()=>{const m=b.dataset.artMode==='fixed'?fixed:b.dataset.artMode;sync(m);onChange(m)};
   select.onchange=()=>{sync(select.value);onChange(select.value)};
   root.querySelector('[data-art-generate]').onclick=()=>onGenerate(mode);
   sync();return {sync};
 }
 return {profiles,activeProfiles,groups,byId,validMode,generate,mount,allAxes,contrast};
})();
