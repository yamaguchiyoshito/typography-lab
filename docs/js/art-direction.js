'use strict';
// Ink, ground and two spot colours. Rendering and the shared URL resolve
// secondary colours from the same pair, so exports need no extra state.
const artStudyColors={
 bauhaus:[['#1c2021','#f3e8cb','#d43c25','#254683'],['#161918','#f1c238','#ce3120','#19375b'],['#f7eed9','#17396b','#ea5537','#f2bd35']],
 'op-art':[['#121211','#faf8ee','#23221e','#555552'],['#101d47','#f8f7f0','#243581','#31487f'],['#f2ede3','#161615','#eee6cb','#dadada']],
 'japanese-minimalism':[['#18251f','#f3efe4','#bd3d27','#66736b'],['#171916','#fcfcf8','#b72614','#697478'],['#f8f3e7','#173027','#f49270','#a4bca7']],
 'riso-print':[['#1245c9','#fbf4dc','#ff4934','#f83686'],['#213579','#fff5ea','#fa357b','#ff8e10'],['#005b62','#f5efdd','#ff6432','#e03996']],
 brutalism:[['#181916','#d7d2c6','#b0260e','#312e29'],['#171816','#e5ef39','#111111','#464932'],['#f1efe6','#1c1c1b','#d7ed53','#fcfbf4']],
 cinematic:[['#f8e6be','#160d13','#e94825','#f58c46'],['#e4f2ef','#071320','#50acba','#aac8e1'],['#f5e7de','#160a0e','#a31836','#fb683c']],
 organic:[['#143c30','#eeeed4','#4d7950','#bc6031'],['#ffefbf','#102c26','#61bf89','#e79b60'],['#2c2362','#f5dfcc','#9361a4','#c24234']],
 glitch:[['#f6f4e8','#12111b','#24e6dc','#fa4371'],['#d7f9b1','#121814','#83ec73','#f7b9df'],['#dfe7fb','#14102f','#61bfff','#ff568d']],
 "wayfinding":[["#f8faf9","#12171d","#ffd52d","#131713"],["#132332","#f5f4eb","#1264ab","#ffffff"],["#ffffff","#073c77","#e3f55c","#142433"]],
 "concrete-poetry":[["#162019","#fbf9f0","#a03923","#575b50"],["#0e2748","#e6ecf0","#1e4fa0","#4c6577"],["#242218","#f3cb52","#812c16","#524622"]],
 "art-deco":[["#f9ebc9","#102d40","#e4b268","#386984"],["#f9e6bc","#3c232a","#d69864","#924345"],["#fff1c5","#14332e","#e6bb72","#367966"]],
 "edo-lettering":[["#211711","#fff4cf","#b5311f","#edb637"],["#191b16","#f9f2de","#1b574c","#eda231"],["#fff0cf","#271c1b","#c83b23","#ebc05a"]],
 "blackletter":[["#181511","#f7f0dc","#b12521","#896226"],["#f1eace","#161816","#f3654d","#c3a362"],["#161932","#f2eedf","#2857a4","#b13529"]],
 "dada":[["#211e19","#f1e6cc","#c4311c","#433d32"],["#1e201c","#f3c453","#a12516","#3e382a"],["#151827","#f0eddb","#2641aa","#35354b"]],
 "de-stijl":[["#161713","#f4f0df","#d53621","#163e87"],["#111619","#efece2","#1744a4","#d22f1b"],["#121311","#faf6e8","#edb711","#243c73"]],
 "new-wave":[["#1c1934","#f5edd8","#f04b41","#4d79e2"],["#e6f9fa","#151638","#fa553e","#94ddaf"],["#1b1a1e","#ecebe5","#f8c92f","#315ebe"]],
 "letterpress":[["#211c16","#f3e5bf","#b62f1c","#845730"],["#152c41","#f6e9cb","#e44520","#85453c"],["#e9dcba","#212624","#ff6946","#e6b551"]],
 "constructivism":[["#19191a","#f4e4c6","#d43221","#a78e66"],["#f7edcd","#ad251a","#15171b","#e99a56"],["#f6eacf","#202222","#df4123","#a8a797"]],
 "futurism":[["#1b1b18","#eba834","#972711","#45352a"],["#221e19","#f4ebd4","#c23119","#675143"],["#ede4c8","#142137","#f17449","#c1b79f"]],
 "psychedelic":[["#ffdb65","#42155e","#f46278","#e879c9"],["#f9cddd","#192974","#fb6743","#72e2d4"],["#251440","#f7ac4f","#ba214e","#6e2a7d"]]
};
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
 // Each study owns its geometry, lettering, and ground as one composition.
 const study=(start,font,weights,params,count=3)=>({
   font,weights,params,size:[96,106],maxBg:0,
   recipes:Array.from({length:count},(_,i)=>[start+i,'original','original','plain'])
 });
 const curation={
 swiss:{
   intent:'離れた文字の端や基線を揃えて、視線を次の行へ送る。',
   composition:'《Der Film》の離れた活字の左端を手掛かりにする。左端揃えは主題と副題の左端を揃える。共通基線は主題の一行目と右の副題の基線を合わせる。行末折り返しは上段の右端から下段を始め、その左端に副題を置く。副題が空なら主題だけで組み直す。',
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
 bauhaus:{
   ...study(1320,'geo',['700','900'],[[33,73],[25,68]]),
   intent:'円や帯の形から、題字が始まる場所と一行の長さを決める。',
   composition:'《Bauhaus Exhibition》の円と文字の接点に注目。接線に揃える、帯に沿って傾ける、円の内側で行幅を変える、の三構図。',
   type:'均一な太さのゴシック。副題の位置も主題と同じ軸で決める。',
   color:'生成り、黄、群青の地。朱を基準に、黒や青の面で釣り合いを取る。',
   surface:'輪郭をくっきり切り分ける。色面の境界を文字の基準線として使う。',
   avoid:'文字と接点を持たない図形、立体的な陰影、飾りの罫線。'
 },
 'pop-art':{intent:'一語を画面いっぱいに拡大したり、同じ形を刷り重ねたりして、活字を一枚の絵にする。',composition:'《OOF》の一語が占める面積と《Marilyn Monroe》の色の置換に着目。Monumental / Serial / Color Field / Screenprint / Cropped / Negative の六つの造形規則。裁ち落とし以外は全文の判読を保つ。裁ち落としには全文の小さな活字面を残す。',type:'太いサンセリフ。実測した行幅とインク境界で組む。文字の不規則な大小・回転は行わない。',color:'8組の限定特色。彩度は高くても色数を抑え、各色面の文字コントラストを確保する。',surface:'無地を原則とし、必要なときだけ紙の微細な粒子を加える。色面自体が構図であり装飾ではない。',avoid:'太い縁取り、二重輪郭、擬似立体影、漫画の集中線、放射、ジグザグ、全面網点、跳ねる基線。',size:[96,110],weights:['900'],maxBg:18,recipes:[
 [1311,'pop-graphic-monumental','pop-type-optical','plain'],
 [1312,'pop-graphic-serial','pop-type-tall','plain'],
 [1313,'pop-graphic-field','pop-type-expanded','plain'],
 [1314,'pop-graphic-print','pop-type-optical','pop-field-paper'],
 [1315,'pop-graphic-crop','pop-type-air','plain'],
 [1316,'pop-graphic-negative','pop-type-tall','plain']
 ],params:[[32,63],[38,72]],paletteMap:[[0,1,5],[1,3,5],[0,3,7],[1,2,7],[2,4,6],[3,4,6]]},
 'op-art':{
   ...study(1323,'sans',['700','900'],[[30,69],[35,76]],4),
   intent:'縞の太さと間隔の変化だけで、文字を地から浮かび上がらせる。',
   composition:'《Current》では線の屈曲、《Capella 4B》では密度の変化を追う。縦縞、横縞、交差する格子、同心の波紋の四構図。',
   type:'太いサンセリフの字面を境に、線が曲がる量や太る場所を反転する。',
   color:'黒と紙白、紺と白、墨地と白の三組。線と地の明度差を大きく取る。',
   surface:'画面の端から端まで線を通す。小さい画面では縞の本数を抑える。',
   avoid:'文字の外側だけを覆う縞、独立した影、細かすぎて潰れる線。'
 },
 'japanese-minimalism':{
   ...study(1327,'mincho',['400','700'],[[36,70],[29,70]]),
   intent:'一字の重みと、そこから次の文字までの空白を読む。',
   composition:'《JAPAN HOUSE》の文字のまとまりと無印良品「地平線」の空きに着目。一字を離す、二列に間を取る、紙端に寄せる。',
   type:'明朝を軸に、強い一字と細い行を対置する。副題は小さく離す。',
   color:'紙白、生成りに墨を置く。濃緑の地では主従の明暗を返す。',
   surface:'平らな地を広く残し、視線の止まる場所を一つに絞る。',
   avoid:'余白を埋める小物、飾りの落款、均等な全面配置。'
 },
 'riso-print':{
   ...study(1330,'sans',['700','900'],[[48,81],[20,61]]),
   intent:'紙の上で二つの版が重なる場所に、第三の色を生む。',
   composition:'《Riso colors and overprint》の重なりを、網点を横切る題字、傾きの違う二版、分版見本の三通りに展開。',
   type:'太い字の中に網点や下の版が見える面積を確保する。',
   color:'生成りの紙に、青と朱、紺と桃、深緑と橙の二色を組む。',
   surface:'インクを重ねた領域の濃さと、紙が見える版の縁を描き分ける。',
   avoid:'一律の色収差、発光、紙全体を一様に汚すノイズ。'
 },
 brutalism:{
   ...study(1333,'bold',['900'],[[29,74],[30,66]]),
   intent:'活字を押し縮め、行の密度と画面の端に緊張を作る。',
   composition:'《The Public Theater, 95–96 Season》の太さと幅の衝突に着目。両端を揃える圧縮、巨大な一字の切断、文字を抜く反転ブロック。',
   type:'極太字の幅を行ごとに変える。一字を裁ち落とすときは別の位置に全文を残す。',
   color:'墨と灰白、黄緑と黒、黒地と生成り。文字と面を明確に分ける。',
   surface:'文字の外縁をそのまま面の境界に使う。',
   avoid:'装飾のための破損、細い飾り線、全文の裁ち落とし。'
 },
 cinematic:{
   ...study(1336,'serif',['700','900'],[[41,79],[25,69]]),
   intent:'暗い画面のどこに光を通すかで、題字の現れ方を変える。',
   composition:'《Alien》の離れた文字と《The Dead Zone》の文字型の窓に注目。水平線の残光、字面から見える遠景、縁に残る光の三構図。',
   type:'セリフ体の字間を開ける。窓になる字には奥の景色が見える太い画を使う。',
   color:'深い紺や赤褐色に、青白い光、琥珀、赤を一系統ずつ組む。',
   surface:'暗部を広く残し、光源と文字の距離で明るさを変える。',
   avoid:'全面の白い光、字幕を模した余計な文字、均一なドロップシャドウ。'
 },
 organic:{
   ...study(1339,'round',['700','900'],[[35,71],[31,66]]),
   intent:'文字と葉脈や花弁が一続きに見えるよう、輪郭を同じ曲線に沿わせる。',
   composition:'《Floraform》の縁のうねりと《The Yardbirds, The Doors》の曲線を、流線の帯、茎が伸びる縦の構図、花弁の環へ展開。',
   type:'丸みのある字を、曲線の間隔に従って伸縮させる。中心に抜けを残す。',
   color:'草木の濃淡と生成り、紫と桃色。隣り合う色の明度をずらす。',
   surface:'曲線の間隔や分岐を少しずつ変え、文字から背景に同じ流れを通す。',
   avoid:'均一な波形、文字から離れた植物の飾り、読めないほどの飛散。'
 },
 glitch:{
   ...study(1342,'mono',['700','900'],[[24,57],[24,64]]),
   intent:'情報のずれを一部に集め、残った文字から何が欠けたかを感じさせる。',
   composition:'《Magnet TV》の局所変形と《Se7en》の残像に注目。走査のずれ、欠けた画素、信号の残像を別々に扱う。',
   type:'太い等幅書体を基準に、切断や遅れの前後で同じ字形を追える範囲を残す。',
   color:'暗い地に明るい主文字。青緑、桃、緑などの信号色はずれた断片に絞る。',
   surface:'横帯、矩形の粒、色のずれを局所的に動かす。',
   avoid:'全面の点滅、全行を覆うノイズ、常時三重に見える字。'
 }
 };
 // Keep the old profile IDs for saved links. The five returning directions
 // only acquire their new recipes when generating a new composition.
 const editions=[
  {
   id:"wayfinding",name:"Wayfinding",group:groups[0],example:["北口 →","North Exit"],
   ...study(1345,"sans",["700","900"],[[25,65],[32,68]]),
   intent:"遠くから行き先と方向を読み、近づくと補足を読めるようにする。",
   composition:"《JR新宿駅サイン計画》の案内欄を手がかりに、横長の標識、駅入口の標札、縦の誘導柱を組む。",
   type:"主題は太いゴシックでまとめ、副題の先頭を主題と揃える。",
   color:"文字と地の明暗を分け、方向を知らせる欄にだけ色を差す。",
   surface:"矢印の線と地の境をくっきり保ち、反射や影を加えない。",
   avoid:"入力にない駅名・番号・矢印の補完、飾りの路線記号。"
  },
  {
   id:"concrete-poetry",name:"Concrete Poetry",group:groups[2],example:["ここではきものをぬぐ",""],
   ...study(1348,"mono",["700"],[[26,58],[35,72]]),
   intent:"同じ文字列に空白を開け、区切り方から別の読みを引き出す。",
   composition:"《alleinsein》の動く空白、《Acrobats》の飛び石、《Forsythia》の枝分かれから三つの読み筋を作る。",
   type:"等幅を軸に一字ずつの位置を決める。副題は反復の外に一度だけ置く。",
   color:"紙白に墨、薄青に紺、黄に焦茶を置く。区切りの一字だけに色を引く。",
   surface:"文字が置かれていない部分にも、行をまたいで追える輪郭を残す。",
   avoid:"文字の外に描く図形、読み順を失う散布、意味のない記号の挿入。"
  },
  {
   id:"art-deco",name:"Art Deco",group:groups[0],example:["NIGHT EXPRESS","夜行便"],
   ...study(1351,"geo",["700","900"],[[26,73],[36,80]]),
   intent:"手前の題字と遠くの一点を結び、画面の奥行きを作る。",
   composition:"《Étoile du Nord》の線路が集まる一点を起点に、正面の遠近、片側からの斜光、扇状の広がりを描く。",
   type:"幾何学的なサンセリフ。太い見出しの字間を測り、副題は細く外縁に配する。",
   color:"深い紺・葡萄色・緑を地に、明るい象牙色と黄銅色を置く。",
   surface:"一点に集まる明暗の面と、細く先細りする線で距離を示す。",
   avoid:"金属の縁取り、題字から離れた飾り罫、均一な放射線。"
  },
  {
   id:"edo-lettering",name:"Edo Lettering",group:groups[3],example:["花見小路","春の寄席"],
   ...study(1354,"mincho",["900"],[[52,84],[32,72]]),
   intent:"縦札いっぱいに名前を組み、隣り合う字の間に細い白を残す。",
   composition:"《浅草歌舞伎の看板》の列の高さ、《人形町・末廣のビラ》の右肩上がり、《木版千社札》の白抜きを使い分ける。",
   type:"見出しの筆画を太らせ、脇の細い列に副題を通す。",
   color:"墨と紙の二色を軸に、朱や深緑は札の一部に絞る。",
   surface:"内へ丸めた字面と右肩を持ち上げた字面を別々に組む。",
   avoid:"架空の屋号や落款、入力した名前の無意味な反復。"
  },
  {
   id:"blackletter",name:"Blackletter",group:groups[3],example:["Midnight","夜半"],
   ...study(1357,"blackletter",["700","900"],[[32,74],[18,60]]),
   intent:"太い縦画とその間の細い白を、単語の端までリズムよく連ねる。",
   composition:"《Biblia latina》の彩色頭文字、《Gothique Composée》の装飾頭字、《Kinzig》の狭い字幅を三つの組みに分ける。",
   type:"頭字と後続の文字に寸法差をつけ、和文の副題は下端に小さく組む。",
   color:"墨と生成りを基本に、朱または青を頭字や細い罫に置く。",
   surface:"縦画の太さを保ちながら横幅を詰め、筆端の折れを揃える。",
   avoid:"意味のない紋章、読めないほど重なった縦画、和文の欧字への置換。"
  },
  {
   id:"dada",name:"Dada",group:groups[5],example:["声を出す 声を消す","YES NO"],
   ...study(1360,"bold",["900"],[[35,78],[28,65]]),
   intent:"声の違う活字を衝突させ、主題を読む順番に揺さぶりをかける。",
   composition:"《Kleine Dada Soirée》の斜めの大文字と黒い活字の交差を、語の衝突、切り抜き、欄外の応答に展開。",
   type:"太い見出しと細いセリフ体を語のまとまりで切り替え、全文を一度は通して読めるようにする。",
   color:"紙色に黒を置き、声の大きな語だけ朱か群青で刷る。",
   surface:"見出し、切り抜きの縁、余白の短い活字が異なる角度で接する。",
   avoid:"無作為な一字ごとの散乱、画素の欠け、入力にない記号の追加。"
  },
  {
   id:"de-stijl",name:"De Stijl",group:groups[0],example:["水平と垂直","HORIZONTAL VERTICAL"],
   ...study(1363,"bold",["900"],[[31,71],[29,64]]),
   intent:"文字の縦画と横画を、紙面を分割する線の一部にする。",
   composition:"《De Stijl》の誌名と図形に共通する線幅、《NB 73/74》の交差を手がかりに、字画、直交する語、紙端を分割する。",
   type:"太い活字に縦横の切れ目を通す。漢字は細い画が残る幅で切る。",
   color:"温かい白に墨を置き、一つの区画にだけ赤、青、黄のいずれかを差す。",
   surface:"水平線と垂直線の太さを揃え、紙端へつながる大きな余白を取る。",
   avoid:"斜線、曲線の飾り、無関係な色面の散布、細い画を消す分割。"
  },
  {
   id:"new-wave",name:"New Wave Typography",group:groups[1],example:["別の読み方","SECOND READING"],
   ...study(1366,"sans",["700","900"],[[27,70],[30,76]]),
   intent:"同じ言葉を異なる角度と密度で二度読ませる。",
   composition:"《The Modern Poster》にある二つの題名を手掛かりに、回転する活字、網点の斜面、粗い画素と精細な文字を対置する。",
   type:"水平な主題は太く、もう一つの主題は字間を広げて傾ける。副題は二つの読み筋の隙間に置く。",
   color:"紙色に赤と青、紺に朱と薄緑、灰白に黄と青を重ねる。",
   surface:"網点の粗さと画素の大きさを変え、活字の置かれた層を読み分ける。",
   avoid:"意味のない記号、両方の題名を覆うノイズ、文字列の欠落。"
  },
  {
   id:"letterpress",name:"Letterpress",group:groups[3],example:["PRINT THE PRINT","一枚ずつ刷る"],
   ...study(1369,"serif",["900"],[[42,78],[22,66]]),
   intent:"段ごとの字幅の違いと、同じ活字に繰り返し現れる欠けを見せる。",
   composition:"《Type Specimen: Aldine》の太い段組、《Diamond Wooden Type Works 見本帳》の大小、《Power of the Press》の段送りを使い分ける。",
   type:"語ごとに活字の縦横比を変え、副題は版の下端に小さく置く。",
   color:"紙と墨の二色を基本に、強調する一段に別色を刷る。",
   surface:"字形ごとに固定した欠けをインクの内側だけに残す。",
   avoid:"紙全体の汚し、時間でちらつく傷、単語の途中での改行。"
  },
  {
   id:"constructivism",name:"Constructivism",group:groups[0],example:["声を届ける","遠くまで"],
   ...study(1372,"bold",["900"],[[34,79],[30,78]]),
   intent:"一字から広がる見出しで、声の届く方向を示す。",
   composition:"《Rechevik. Stikhi》の斜線と題字の尺度に着目。拡声器のように開く面、交差する二つの軸、縦帯から立ち上がる見出しを使い分ける。",
   type:"極太のゴシック。起点に置く一字と、斜線に沿って大きさの変わる文字を組む。",
   color:"紙色・墨・朱の三色。人の目を引く朱を、声が広がる面か一字に集中させる。",
   surface:"切り出した平面と斜線。副題は外縁で向きを変える。",
   avoid:"字ごとにばらばらの傾き、影、無関係な記号。"
  },
  {
   id:"futurism",name:"Futurism",group:groups[4],example:["ドン ドン ドン","遠雷"],
   ...study(1375,"bold",["900"],[[34,69],[33,70]]),
   intent:"発音の反復から、遠ざかる音の距離と速度を描く。",
   composition:"《Zang Tumb Tumb》の小さくなる音と《Vive la France》の曲がる文字列を、斜めの反響、扇形の放射、弧を描く軌道に展開。",
   type:"太い活字を起点に置き、字間を広げながら反復ごとに字幅と高さを絞る。",
   color:"黄土や紙白に黒と赤錆、濃紺に生成りと橙を合わせる。",
   surface:"紙面の起点に副題を残し、文字の進行先へ空白を広げる。",
   avoid:"進行方向の混在、飾りの速度線、画面全体の揺れ。"
  },
  {
   id:"psychedelic",name:"Psychedelic",group:groups[1],example:["波のうえ 波のした","TIDAL FORMS"],
   ...study(1378,"round",["900"],[[32,77],[15,59]]),
   intent:"上下の行の輪郭を噛み合わせ、言葉を一枚の模様にする。",
   composition:"《Eric Burdon and the Animals》の頭飾りに沿う文字から、上下に波を分け合う行、渦のふくらみ、中央のくびれを展開する。",
   type:"丸みのある太字。隣の行が伸びた部分で一方を縮め、字の内側に空間を残す。",
   color:"紫と黄、青と桃、橙と濃紫。文字と地の明度差を保ち、境界に別の色を通す。",
   surface:"輪郭が続く曲面に文字を刷り、副題を波の外へ出す。",
   avoid:"一字ずつの不規則な回転、読めないほどの圧縮、激しい明滅。"
  }
 ];
 for(const {id,name,group,example,...rule} of editions){
  let profile=profiles.find(p=>p.id===id);
  if(!profile){profile={id};profiles.push(profile)}
  Object.assign(profile,{name,group,example,collection:'editions',params:rule.params[0]});
  curation[id]=rule;
 }
 for(const p of profiles){const rule=curation[p.id];if(!rule)continue;
   p.rule=rule;p.description=rule.intent;
   if(artStudyColors[p.id]){
     p.font=rule.font;
     p.palettes=artStudyColors[p.id].map(row=>row.slice(0,2));
   }
   p.effects=[...new Set(rule.recipes.map(r=>r[0]))];p.layouts=[...new Set(rule.recipes.map(r=>r[1]))];p.typography=[...new Set(rule.recipes.map(r=>r[2]))];p.backgrounds=[...new Set(rule.recipes.map(r=>r[3]))];p.maxBg=rule.maxBg;p.range=[Math.min(...rule.weights.map(Number)),Math.max(...rule.weights.map(Number)),...rule.size];}
 // Curated order balances restrained, expressive, print and digital choices.
 const activeProfiles=Object.keys(curation).map(id=>profiles.find(p=>p.id===id));
 const byId=new Map(profiles.map(p=>[p.id,p]));
 // Keys are primary CSS family names. A fallback (e.g. sans-serif at the
 // end of a display face's stack) must never qualify that face for a style.
 const pair=(ja,latin)=>({ja,latin});
 const families={
   swiss:pair(['sans-serif','Hiragino Sans','Noto Sans JP'],['Helvetica Neue','Arial']),
   bauhaus:pair(['Yu Gothic','Noto Sans JP'],['Futura','Avenir Next']),
   'pop-art':pair(['Dela Gothic One','Hiragino Sans'],['Arial Black','Helvetica Neue']),
   'op-art':pair(['Noto Sans JP','Hiragino Sans'],['Futura','Arial Black']),
   'japanese-minimalism':pair(['Yu Mincho','Hiragino Mincho ProN','Noto Serif JP'],['Garamond','Baskerville']),
   'riso-print':pair(['Hiragino Sans','Noto Sans JP'],['Arial Black','Gill Sans']),
   brutalism:pair(['Dela Gothic One','Noto Sans JP'],['Impact','Arial Black']),
   cinematic:pair(['Hiragino Mincho ProN','Yu Mincho'],['Baskerville','Times New Roman','Palatino']),
   organic:pair(['Hiragino Maru Gothic ProN','ui-rounded'],['ui-rounded','Avenir Next']),
   glitch:pair(['MS Gothic','monospace'],['Menlo','OCR A Extended','monospace']),
   wayfinding:pair(['Hiragino Sans','Yu Gothic','Noto Sans JP'],['Helvetica Neue','Gill Sans','Arial']),
   'concrete-poetry':pair(['monospace','MS Gothic'],['Courier New','Menlo']),
   'art-deco':pair(['Yu Gothic','Hiragino Sans'],['Futura','Gill Sans']),
   'edo-lettering':pair(['Hiragino Mincho ProN','Noto Serif JP'],['Georgia','Palatino']),
   blackletter:pair(['Hiragino Mincho ProN','Yu Mincho'],['UnifrakturMaguntia']),
   dada:pair(['Noto Sans JP','Hiragino Sans'],['Arial Black','Impact']),
   'de-stijl':pair(['Hiragino Sans','Yu Gothic'],['Futura','Arial Black']),
   'new-wave':pair(['Noto Sans JP','Yu Gothic'],['Helvetica Neue','Avenir Next']),
   letterpress:pair(['Noto Serif JP','Hiragino Mincho ProN'],['Alfa Slab One','Georgia']),
   constructivism:pair(['Dela Gothic One','Hiragino Sans'],['Impact','Futura']),
   futurism:pair(['Noto Sans JP','Hiragino Sans'],['Impact','Gill Sans']),
   psychedelic:pair(['ui-rounded','Hiragino Maru Gothic ProN'],['ui-rounded','Futura'])
 };
 // Archived directions retain their broad families, without inheriting any
 // bundled display faces. Keep their saved CSS stacks intact on URL restore.
 const archivedFamilies={editorial:'cinematic',serif:'cinematic',sans:'swiss',
   geo:'bauhaus',bold:'dada',mono:'concrete-poetry',round:'organic'};
 for(const p of profiles){
   p.fonts=families[p.id]||families[archivedFamilies[p.font]];
   if(p.rule){
     const {ja,latin}=p.fonts;
     p.rule.fontGuide='和文 '+ja.join(' / ')+'。欧文 '+latin.join(' / ')+'。';
   }
 }
 function fontChoices(profile,text,allowed){
   if(!profile?.fonts)return [];
   const ja=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text||'');
   const mixedBlackletter=profile.id==='blackletter'&&/\p{Script=Latin}/u.test(text||'');
   const names=ja&&!mixedBlackletter?profile.fonts.ja:profile.fonts.latin;
   const stackByName=new Map(),local=[];
   for(const value of allowed){
     if(value.startsWith('local:')){local.push(value);continue}
     const primary=value.split(',')[0].trim().replace(/^["']|["']$/g,'');
     stackByName.set(primary,value);
   }
   const matches=names.map(name=>stackByName.get(name)).filter(Boolean);
   // Theater can explicitly request local-only or mixed pools. Its tokens
   // remain opaque so choosing a local face never needs any extra permission.
   return [...matches,...local];
 }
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
     const allowed=options.fonts||reg.fonts.map(r=>r[0]);
     const choices=fontChoices(p,s.text,allowed);
     // Match the catalog on first selection. Variations rotate the remaining
     // compatible faces and never replace a locked font or a local-only pool.
     const first=!randomProfile&&s.artDirection!==state.artDirection&&!allowed.some(f=>f.startsWith('local:'));
     s.font=first&&choices.length?choices[0]:draw(choices.length?choices:allowed,s.font);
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
 return {profiles,activeProfiles,groups,byId,validMode,generate,mount,allAxes,contrast,fontChoices};
})();
