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
 "psychedelic":[["#ffdb65","#42155e","#f46278","#e879c9"],["#f9cddd","#192974","#fb6743","#72e2d4"],["#251440","#f7ac4f","#ba214e","#6e2a7d"]],
 chirashi:[["#282529","#f6f2e8","#b69451","#61766e"],["#212520","#f0ebd8","#b39457","#6c776f"],["#302333","#f5eef1","#b19058","#795c72"]],
 jazz:[["#111719","#f4ecdc","#dc391d","#a02a15"],["#0b1521","#f1ecdc","#1161ab","#00376b"],["#211521","#f3dec5","#c5264c","#8b1834"]],
 map:[["#142725","#f5f0df","#a12f1a","#075356"],["#102b41","#f5efde","#b13422","#156465"],["#1f281c","#f6f4e9","#86370e","#354c86"]],
 cartouche:[["#142c3a","#f3ebcd","#b93a21","#447582"],["#192d3c","#f4ecd6","#c54325","#386684"],["#28372d","#eee3c8","#943225","#527260"]],
 zuan:[["#19273b","#f7df9e","#c54922","#235440"],["#102a38","#f6e6bd","#c04024","#18513d"],["#2b1a13","#ecd6b7","#ad2019","#334680"]],
 nouveau:[["#3b2819","#f4e3bf","#697344","#b58547"],["#263721","#f5e9ce","#68744c","#b78844"],["#382131","#f8e6d6","#974f53","#927340"]],
 secession:[["#1e1b16","#faf4e8","#a78038","#8c3626"],["#171711","#f7f3e8","#a38139","#813929"],["#19272c","#f2ecda","#95712f","#8d3828"]],
 polish:[["#181410","#f4e8cd","#d43124","#245858"],["#231919","#f5ecd4","#c92716","#34445a"],["#17241f","#f0ead7","#14518a","#c62b1e"]],
 typewriter:[["#2c2420","#f5ead7","#96281d","#243e73"],["#262827","#f7f4e9","#9d3029","#2b4768"],["#2b3047","#e7ecf0","#9e1c35","#22365a"]],
 isotype:[["#1b2224","#f6eedd","#b02c18","#165380"],["#12262d","#f5efdf","#b5321c","#155a8a"],["#17171d","#f1f1eb","#0b5e54","#963613"]],
 plate:[["#21251f","#f3edd9","#953a20","#344564"],["#192a2b","#f5efdf","#933e23","#25465b"],["#25232e","#f3f0e7","#6e342e","#274c52"]],
 fluxus:[["#23211b","#f5efdc","#22201c","#46413c"],["#1e1f20","#f6f4ec","#1e1f20","#48493f"],["#252b28","#e8edeb","#252b28","#424645"]],
 erasure:[["#171711","#f1ebdb","#8a3523","#50473e"],["#12263d","#e6ecec","#784932","#4a6572"],["#efe3be","#292823","#c59772","#e6ba76"]],
 perspective:[["#fffbe7","#1127ae","#4563ef","#738df1"],["#ffffff","#9a2416","#df4428","#ea896c"],["#fff6da","#143632","#307462","#559b89"]],
 micro:[["#132733","#e0ebec","#b33223","#25445b"],["#33241d","#f6eace","#953628","#79523b"],["#ffedc0","#211d2f","#f57960","#b8ace3"]],
 seal:[["#ae2519","#ede5d0","#852216","#b53b25"],["#192521","#f3ebd9","#384439","#78664e"],["#7e261a","#f5e1c6","#be4326","#69332a"]],
 banzuke:[["#152537","#f4d58e","#953d20","#203749"],["#27231b","#f5ecd7","#8a2016","#464438"],["#eeebd4","#172d40","#f4c970","#b3c2c1"]],
 spine:[["#171818","#f6efd9","#d94b2e","#598e9d"],["#261628","#f6e7e4","#c44466","#687bb3"],["#111e25","#ecf0e1","#ebb548","#178e7b"]],
 woven:[["#213340","#e8e1c6","#e9b347","#108684"],["#2d1b31","#f4dab7","#cb4928","#46759d"],["#172d29","#f8dcce","#e0678e","#62924e"]],
 calendar:[["#191817","#fbf8ed","#ce3322","#893023"],["#101a2e","#e5edf7","#1949b5","#8d2616"],["#f6f3e5","#181a1e","#943622","#f69863"]],
 light:[["#ff551f","#100f0e","#83ece9","#e83f19"],["#85edca","#0c181c","#ed6849","#1a8e9d"],["#eeeec5","#121028","#a697ff","#6c92eb"]],
 mail:[["#18385a","#ede5d2","#ba2b16","#486859"],["#2a281e","#f9eace","#943111","#3d6080"],["#193623","#e8e7de","#a5272f","#975620"]],
 neon:[["#e4dcff","#120f1b","#9b52ff","#ff3748"],["#ffe2bc","#1a0f12","#ff642a","#4fd9ff"],["#d5fff4","#08151e","#1fb897","#ff5496"]],
 tempo:[["#191d21","#faf7ec","#e74427","#212a67"],["#122131","#e4eff3","#1968cb","#081d38"],["#fbf6e8","#141520","#ffb348","#fbefd8"]],
 suspended:[["#20212b","#f6f2ea","#db4229","#147e81"],["#ecffed","#0c221f","#e8ba51","#61cdc0"],["#251b48","#eee8fc","#6253d2","#b21f52"]],
 verso:[["#192032","#f9f6ec","#235aa0","#c44a2c"],["#372a24","#efe5d7","#9e3429","#175b48"],["#15362f","#e5f2e8","#405983","#903942"]],
 captions:[["#fff8e9","#10151f","#ffd065","#82dbe8"],["#271634","#fff2ef","#9b2355","#2653be"],["#fffcec","#0d251e","#e0f471","#f69f88"]],
 gesture:[["#221333","#ff9178","#942052","#fff0c3"],["#ffead8","#3a175a","#ffa985","#ed6397"],["#142124","#e2ff73","#0a6871","#91ce9c"]],
 signatures:[["#231b32","#fff5dd","#ce3333","#334cbd"],["#122c20","#e9f4ee","#126452","#b6401b"],["#ffebde","#251932","#ff9fc3","#9db9ff"]],
 vernacular:[["#143731","#f3ead4","#c13826","#256a9b"],["#25292e","#eee9df","#9a393a","#24765e"],["#1c2853","#fcf2e0","#ab5822","#325aab"]],
 syntax:[["#c2ff8a","#101e1d","#e6ffd4","#45b89a"],["#12203d","#eaf1fa","#263bbb","#15727d"],["#fef5e3","#271619","#ffae49","#f86f78"]],
 toolpath:[["#ffedc6","#18262b","#ef6d42","#8cc6b4"],["#16293f","#f6efdc","#b3472d","#306d63"],["#f1f2ff","#171b43","#ff97a1","#8bb6ff"]],
 duplex:[["#17191c","#f8f5ed","#ca3228","#2256ac"],["#efede3","#201e30","#e7a452","#a5b5f6"],["#222f53","#f5ebdf","#ab342b","#3455a6"]],
 coalesce:[["#1e242d","#f2ede0","#dc452d","#2542bd"],["#e4f7fb","#111e2a","#64d6c6","#f9aa58"],["#261b3f","#fee7dc","#aa2c37","#5130ac"]],
 lenticular:[["#e0f7ff","#111531","#ff9754","#7599fb"],["#131d39","#e9eceb","#c0402f","#26599e"],["#fdf0d5","#2d1b31","#f5829d","#a885fd"]],
 aspect:[["#102341","#f2e9d7","#c52f1a","#879598"],["#e3f1d6","#1b3438","#f4be55","#73bfba"],["#3f1b35","#fce6ed","#b32645","#7b68ad"]],
 phototone:[["#192231","#f6efdf","#db462a","#1e848b"],["#eff3e0","#1e3248","#fdac69","#60c7b7"],["#2c103c","#ffc9cf","#742785","#38614b"]],
 coverage:[["#153b28","#ece9d8","#cc412b","#a7bd9a"],["#fcf4da","#172742","#f56e54","#8a9ddf"],["#2a2225","#f6c559","#923431","#1b6154"]],
 inlay:[["#f6e8b8","#111e30","#fa7256","#6fcced"],["#283251","#f9f0da","#bb3926","#218a94"],["#bcebd9","#221532","#fcce82","#f57db0"]],
 signal:[["#f5efa9","#17152d","#f561a8","#8a7fff"],["#1a3130","#ecf2da","#8a2258","#1168a0"],["#dbfff5","#182422","#fbb656","#49cdd8"]],
 decline:[["#e7f6fc","#0a2544","#69dbeb","#e57280"],["#25375d","#e7eff1","#137f76","#b1402a"],["#fcdee4","#301b39","#ffa071","#ca8de7"]],
 exposure:[["#691e18","#faf0d8","#c94826","#ffca83"],["#23356b","#f5d7cb","#9f416a","#f1b4b8"],["#192915","#ddc797","#457055","#c29242"]],
 footnote:[["#192724","#f4f2e9","#c83821","#2b7478"],["#13243d","#f1e7cd","#264f9c","#ac5332"],["#fff4d9","#2f243a","#ff9472","#7fd0cd"]],
 binding:[["#223926","#efe8d6","#b53d20","#606734"],["#eee6cd","#152f31","#eebc6d","#78beb0"],["#271c38","#e9dded","#8b1c49","#34427a"]],
 emboss:[["#102f45","#ddf0ef","#007780","#b53c32"],["#fff3dd","#192734","#72dbbe","#ff9f88"],["#31213b","#f7ecf8","#9d3572","#32579c"]],
 ligature:[["#261437","#f6eade","#b02665","#1859ad"],["#fff3b8","#211640","#f69acb","#8cb5ff"],["#102c31","#d7f3d0","#ad3f1d","#06735d"]],
 rephrase:[["#1d2023","#f9efdd","#bc301c","#2451af"],["#fbf7ed","#1e223e","#fca34a","#60d7d1"],["#20231f","#f4f69b","#7e2c48","#315678"]],
 rebus:[["#272622","#f6f0e1","#b63724","#293b51"],["#141b24","#e5eded","#963830","#1b4e70"],["#efdaac","#2c2330","#f07843","#a6cfdb"]]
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
 const folios=[
  {
   id:"chirashi",name:"かなの散らし書き",group:groups[2],example:["なつのよはまだ宵ながら","月のありか"],
   ...study(1381,"mincho",["400"],[[35,84],[21,63]]),
   intent:"行頭の高低差で、右上から左下へと次の句を探す時間をつくる。",
   composition:"《継色紙》の離れた行頭に倣い、二行の間、三段の雁行、中央から折り返す結びを使い分ける。",
   type:"行書体や明朝体で句ごとにまとめて組む。短い句の周りには筆を置く間を残す。",
   color:"温かな紙、淡い黄、薄い紅を地に、墨の濃さを保つ。",
   surface:"句と句の空白が一筋の流れに見えるように、高さと間隔を決める。",
   avoid:"文字ごとの無作為な散布、偽の落款、入力にない和歌の挿入。"
  },
  {
   id:"jazz",name:"Jazz Sleeves",group:groups[1],example:["BLUE HOURS","Midnight Session"],
   ...study(1384,"sans",["700","900"],[[34,78],[16,64]]),
   intent:"一字の拡大像と題名が占める面積を入れ替えて、演奏の強弱を見せる。",
   composition:"《Blue Train》の近接した像と《Hub-Tones》の反復を、片側の拡大像、縦の切れ目、上下のコーラスへ展開する。",
   type:"太いサンセリフで一字を大胆に裁ち落とし、別の位置に題名の全文を置く。",
   color:"墨と紙の間に鮮やかな青、赤、紅のうち一色を選ぶ。",
   surface:"写真の役を拡大した字面に持たせる。小さな副題は題名から一段離す。",
   avoid:"架空のレーベル、演奏者の補完、楽器のアイコン、題名全体の裁ち落とし。"
  },
  {
   id:"map",name:"Typographic Maps",group:groups[5],example:["街の記憶","CITY OF WORDS"],
   ...study(1387,"sans",["700"],[[28,76],[24,77]]),
   intent:"遠くからは街路、近くからは言葉が見える密度で、文字の街区を組む。",
   composition:"《Boston Typographic Map》の水際を手がかりに、両岸の文字、環状の街区、分岐する水路を組み立てる。",
   type:"大きな題名を幹線に、繰り返す小さな語を支線に見立てる。",
   color:"淡い地に墨や濃紺を置き、主な道を朱や深い青緑で分ける。",
   surface:"川や広場の形は文字を置かない帯で示す。",
   avoid:"実在しない地名や縮尺の補完、どこを見ても同じ密度の反復。"
  },
  {
   id:"cartouche",name:"浮世絵の題簽",group:groups[3],example:["大橋あたけの夕立","名所江戸百景"],
   ...study(1390,"mincho",["700"],[[28,70],[23,65]]),
   intent:"風景に残った余白を選んで主札と脇札を差し、絵と字の読み順を作る。",
   composition:"《大はしあたけの夕立》の橋、《神奈川沖浪裏》の波に着目。橋の斜線、波の縁、山の稜線と札を対置する。",
   type:"明朝体を縦に組む。主札を太く、脇の列を細く扱う。",
   color:"藍や深緑を風景に使い、札の朱で視線を止める。",
   surface:"紙の色を残し、重なる面を限られた色で分ける。",
   avoid:"版元や署名の創作、札の無関係な増殖、主札で風景を隠す構図。"
  },
  {
   id:"zuan",name:"近代図案文字",group:groups[0],example:["認識のかたち","都市と文字"],
   ...study(1393,"bold",["900"],[[24,72],[12,57]]),
   intent:"語と語の間にある小さな一字を、看板の柱や梁に見立てて画面をつなぐ。",
   composition:"杉浦非水の地下鉄開通ポスターで建物と字の縦軸が重なる点に注目。縦の柱、横の梁、二枚の扉に展開する。",
   type:"太いゴシックで両側の語を揃え、「の」などの小さな接続部を区別する。",
   color:"黄味の紙に濃紺、柿色、深緑。接続する一字の地を切り替える。",
   surface:"字画と色面が同じ辺を共有するように合わせる。",
   avoid:"入力にない助詞や屋号、陰影による擬似的な厚み。"
  },
  {
   id:"nouveau",name:"Art Nouveau",group:groups[1],example:["FLORA BELLA","夜の庭"],
   ...study(1396,"serif",["700"],[[25,76],[15,62]]),
   intent:"曲線の内側を文字の基線にし、題名で一つの空間を包む。",
   composition:"《Salon des Cent》の輪郭と題字の関係から、上下の弧、片側へ流れる蔓、左右の葉を組む。",
   type:"縦横に強弱のある書体を使い、文字の向きを曲線に沿わせる。",
   color:"生成りの地にオリーブとくすんだ金、または赤茶を差す。",
   surface:"文字と輪郭の間に細い空白を保ち、中央を開く。",
   avoid:"意味のない額縁、文字を覆い尽くす植物、金属光沢。"
  },
  {
   id:"secession",name:"Vienna Secession",group:groups[0],example:["SECESSION WIEN","Ausstellung"],
   ...study(1399,"geo",["700","900"],[[28,72],[7,49]]),
   intent:"揃えた活字の面から一画だけを伸ばし、空白の広さを測る。",
   composition:"分離派展ポスターの文字の塊を正方形の一辺に合わせ、下から上、上から下、横から内へ線を延ばす。",
   type:"幾何学的な角ゴシックで段の幅を揃え、行間を狭く取る。",
   color:"白に近い紙に墨。渋金と赤茶で線や面を分ける。",
   surface:"四角い活字面と、その外に残す広い余白の割合を変える。",
   avoid:"全面に広がる金の装飾、文字の端を揃えない配置。"
  },
  {
   id:"polish",name:"Polish Poster",group:groups[1],example:["声の入口","THE VOICE"],
   ...study(1402,"serif",["700"],[[33,79],[14,76]]),
   intent:"題名から一字を取り出して大きな形に変え、縁に沿う小さな文字で読み直す。",
   composition:"《Wozzeck》の強い一形を手がかりに、切り抜き、折れた座面、裂け目の入口へ展開する。",
   type:"クレーや行書体の揺れを活かし、小さい題字には元の一字も含めて全文を残す。",
   color:"紙色と墨に朱または青の強い一色を加える。",
   surface:"色面を切った隙間に紙を見せる。",
   avoid:"意味の異なる記号の寄せ集め、均一な汚し、元の題の欠落。"
  },
  {
   id:"typewriter",name:"Typewriter Art",group:groups[3],example:["AFTER IMAGE","打鍵のあと"],
   ...study(1405,"mono",["400","700"],[[26,86],[18,68]]),
   intent:"打鍵を重ねたところだけを黒くして、文字の集まりから大きな図を浮かべる。",
   composition:"《ACHE》の行の密度と《Typed Writings》の反復に着目し、頭文字の像、波の稜線、対角線の折り返しを打つ。",
   type:"一打の幅を揃え、行の送りを変えて文字の重なりを作る。",
   color:"紙の白と墨の濃淡を基本に、リボンの赤や青を添える。",
   surface:"一字ごとの跡が読み取れる大きさを保つ。",
   avoid:"無関係な記号で作る濃淡、文字を潰すぼかし、打鍵幅のばらつき。"
  },
  {
   id:"isotype",name:"Isotype",group:groups[0],example:["ことば の かたち","WORDS IN UNITS"],
   ...study(1408,"sans",["700"],[[15,68],[12,65]]),
   intent:"語の長さを同じ大きさの記号に置き換え、一文字ずつ数えられるようにする。",
   composition:"《Handelsmarinen der Erde》の同じ単位の反復に着目し、横に並べる、積む、一続きにする構図を使い分ける。",
   type:"語と対応する記号を近づけ、句切りと一段の上限を区別する。",
   color:"紙地と墨に赤・青、または緑・茶を差し、語の境を示す。",
   surface:"記号の面積を固定し、入り切らない列は折り返す。",
   avoid:"記号自体の大小による量の表現、無関係な統計値の創作。"
  },
  {
   id:"plate",name:"Specimen Plates",group:groups[0],example:["識の標本","Anatomy of Type"],
   ...study(1411,"serif",["400","700"],[[20,82],[23,69]]),
   intent:"一字を標本として眺め、部分を拡大して元の字画と見比べる。",
   composition:"《Kunstformen der Natur》の全体図と部分図の配置から、片側に並べる、取り囲む、下段にまとめる三通りを作る。",
   type:"線の強弱がわかる明朝体やセリフ体を選び、見出しで入力した語に戻る。",
   color:"温かな紙に墨と弁柄、藍。番号と標本の関係を色で示す。",
   surface:"余白を使って接写と全体の縮尺を分ける。",
   avoid:"原字と対応しない装飾図、根拠のない学名や単位、拡大時の画素の荒れ。"
  },
  {
   id:"fluxus",name:"Fluxus Event Cards",group:groups[2],example:["Listen to the room","耳をすます"],
   ...study(1414,"mono",["400"],[[29,85],[11,71]]),
   intent:"一行のあとで手を止める時間を、次の行までの空白で示す。",
   composition:"《Water Yam》の短いカードから、一つの指示、段階的な字下げ、左右の応答を作る。",
   type:"小さな活字で入力順を保ち、署名の位置は任意の副題に使う。",
   color:"墨と紙の二色。白、生成り、青みのある淡い紙を使う。",
   surface:"黒丸、空行、字下げだけで視線の方向を作る。",
   avoid:"指示文の自動補完、架空の署名、装飾的なアイコン。"
  }
 ];
 const readings=[
  {
   id:"erasure",name:"消去詩",group:groups[2],example:["認識のかたち",""],
   ...study(1417,"mincho",["400","700"],[[55,100],[8,85]]),preview:[100,54],
   intent:"隠した文章の隙間に言葉を残し、行をまたぐ一文を読ませる。",
   composition:"《A Humument》の通路と《Nets》の薄い本文を手掛かりに、段落の中、欄外、見開きに読み口を作る。",
   type:"入力を読む順に区切り、窓の幅を語ごとに測る。副題は本文と離して添える。",
   color:"紙と墨、薄い青と濃紺、暗い紙と生成りの三組。",
   surface:"帯の下に細かい活字を置き、墨の濃さで読める量を変える。",
   avoid:"語順の変更、主題にかかる墨、無関係な引用。"
  },
  {
   id:"perspective",name:"視点でつながる文字",group:groups[5],example:["認識のかたち",""],
   ...study(1420,"sans",["700","900"],[[28,72],[24,86]]),preview:[50,72],
   intent:"手前と奥に分けた言葉を、正面の一点でつなぐ。",
   composition:"《Réalité》の柱の列と《Eureka Carpark》の壁を手掛かりに、折れ壁、柱列、床で文字を分割する。",
   type:"太い角ゴシックで、同じ一行を面ごとに切り分ける。視点の左右を50に合わせると文字がつながる。",
   color:"群青、赤土、深緑の面から明るい文字を浮かせる。",
   surface:"壁の向きごとに明暗を変え、奥ほど視点によるずれを大きくする。",
   avoid:"正面での字画のずれ、主題と接しない装飾。"
  },
  {
   id:"micro",name:"微細書",group:groups[5],example:["認識のかたち",""],
   ...study(1423,"mincho",["400","700"],[[20,77],[24,88]]),preview:[44,72],
   intent:"離れると輪郭、近づくと一字ずつ読める文章になる。",
   composition:"《Rothschild Pentateuch》の細かな字の縁と《The Burrow》の折り返しから、眼、気流、向き合う横顔を組む。",
   type:"曲線の接線に向きを合わせ、表と裏で字が重ならない間隔を取る。",
   color:"濃紺と水色、焦茶と紙色、淡黄と濃紫。中心に一色を添える。",
   surface:"塗りつぶしを使わず、小さな文字の列だけで輪郭と陰影を描く。",
   avoid:"輪郭を代用する太線、判別できない密集。"
  },
  {
   id:"seal",name:"朱文と白文",group:groups[3],example:["認識のかたち",""],
   ...study(1426,"mincho",["700"],[[9,57],[17,78]]),preview:[24,44],
   intent:"印面の字と地を反転し、細い余白の通り方を比べる。",
   composition:"《官藩公印譜》の反転を、対の印、一字と残りの入れ子、細長い印に移す。",
   type:"既存書体の字面を印面に合わせ、詰めても穴が残るように調整する。",
   color:"朱または墨と、温かな紙色で輪郭を立てる。",
   surface:"外枠と文字のあいだを狭め、朱と白の面積を調整する。",
   avoid:"篆書の模倣、無関係な落款、判読を妨げる欠け。"
  },
  {
   id:"banzuke",name:"番付",group:groups[0],example:["認識のかたち",""],
   ...study(1429,"mincho",["700"],[[16,76],[21,78]]),preview:[38,67],
   intent:"左右の同じ高さを同じ順位として、上段から下段へ字を細くする。",
   composition:"《儒者競》の左右の対応を、東西の対、柱を挟む三段、下段の密集として組む。",
   type:"中央の太い縦書きと両脇の小さな列の字幅を変える。",
   color:"黄味の紙と藍、生成りと墨、濃藍と白。",
   surface:"一段の列数が多いほど一人分の幅を小さく取る。",
   avoid:"架空の順位や実名の追加、すべての段を同じ字幅にすること。"
  },
  {
   id:"spine",name:"連作の背表紙",group:groups[0],example:["認識のかたち",""],
   ...study(1432,"serif",["700"],[[26,82],[8,81]]),preview:[62,15],
   intent:"各巻の背をひと続きの面にし、巻をまたいで一行を読む。",
   composition:"《Penguin Drop Caps》の色の順と《Little Clothbound Classics》の横積みを、縦、横、抜き出しへ展開する。",
   type:"巻ごとの厚みに合わせて主題を分け、文字の位置を隣の巻と揃える。",
   color:"暖色から寒色への移り変わりを、共通の活字色でつなぐ。",
   surface:"本の境目と横断する文字列を同時に見せる。",
   avoid:"入力にない書名や著者名、過度な立体影。"
  },
  {
   id:"woven",name:"文字の刺繍格子",group:groups[1],example:["認識のかたち",""],
   ...study(1435,"sans",["700","900"],[[12,94],[50,96]]),preview:[35,82],
   intent:"文字の内側と外側で色を受け渡し、語と模様を交互に読ませる。",
   composition:"《Ordine e disordine》の四角い文字面を、一節、縦糸、九枚の組として構成する。",
   type:"角ゴシックの字面を升に合わせ、列の中では読む順を保つ。",
   color:"濃紺、生成り、黄土や青緑を軸に、隣の字と地の色を交換する。",
   surface:"細い縫い目を残し、文字の穴も小さな色面として扱う。",
   avoid:"無関係な柄の重ね掛け、隣り合う文字の同化。"
  },
  {
   id:"calendar",name:"暦の文字組み",group:groups[0],example:["認識のかたち",""],
   ...study(1438,"sans",["700"],[[0,97],[46,99]]),preview:[41,87],
   intent:"定期的に折り返す日付の列に文字を入れ、次の語を探す。",
   composition:"《Stendig Calendar》の曜日の柱と《Formosa》の独立した日付から、月間、二桁、年表を作る。",
   type:"太い数字と文字の中心を揃える。副題に YYYY-MM を入れると対象月を切り替えられる。",
   color:"黒と白に朱赤、淡い青と濃紺、黒地と白。",
   surface:"七日ごとの区切りと先頭の空白に年月の違いを表す。",
   avoid:"曜日と日付の食い違い、端末の今日の日付に依存した表示。"
  },
  {
   id:"light",name:"電光の列",group:groups[4],example:["認識のかたち",""],
   ...study(1441,"sans",["700","900"],[[5,84],[11,77]]),preview:[13,26],
   intent:"同じ言葉を少しずつ異なる時刻に流し、隣の列でも読めるようにする。",
   composition:"《Installation for Bilbao》の並行する表示板を、横帯、縦の柱、周回する行に置き換える。",
   type:"小さな発光点で一字の太さを保ち、帯ごとの送りをずらす。",
   color:"暗い地に橙と青緑、青緑と珊瑚色、淡黄と薄紫。",
   surface:"点のない暗い余白で帯の境目を作る。",
   avoid:"高速の点滅、無関係なノイズ、白飛び。"
  },
  {
   id:"mail",name:"メールアート",group:groups[3],example:["認識のかたち",""],
   ...study(1444,"mono",["400","700"],[[13,84],[0,89]]),preview:[53,25],
   intent:"固定した宛名の上に印が重なる順序で、時間の経過を見せる。",
   composition:"《I Got Up...》の定位置の反復と《Viaggi postali》の切手の列を、一通の往信、消印の列、折り返す返信に使う。",
   type:"整った宛名と回転する日付印の字間を分ける。",
   color:"朱の消印と濃い宛名が別の層に見える紙色を使う。",
   surface:"掛け合わせた位置では線と文字が透ける。",
   avoid:"実在の住所、ランダムな汚れ、無関係な地名。"
  },
  {
   id:"neon",name:"ネオン管の筆跡",group:groups[1],example:["認識のかたち",""],
   ...study(1447,"sans",["400","700"],[[42,100],[21,81]]),preview:[100,65],
   intent:"管がどこから点き、どこで折り返すかで、文字を書く順序を見せる。",
   composition:"《Save Me》の下線と《Rückenfigur》の字ごとの反転に倣い、二色、折り返し、反転の三通りで線をつなぐ。",
   type:"選んだ書体の輪郭を生かし、字の内側に暗い空間を残す。",
   color:"青紫と赤、橙と水色、青緑と桃色。",
   surface:"明るい芯と周囲の淡い光を分ける。",
   avoid:"激しい点滅、面全体を覆うにじみ、安易な鏡文字の連続。"
  },
  {
   id:"rebus",name:"判じ絵",group:groups[5],example:["認識のかたち",""],
   ...study(1450,"mincho",["400","700"],[[0,100],[22,78]]),preview:[20,53],
   intent:"絵と字を順に音へ戻すと、主題が浮かぶ。",
   composition:"《江戸名所はんじもの》の絵と仮名の接続を、一列の謎、二段の問い、欄外の答えに移す。",
   type:"登録した語だけを絵や記号に置き換え、残りは入力のまま読む。",
   color:"墨の字と朱の手掛かりを紙の上で離す。",
   surface:"語の切れ目に空きを取り、読み仮名の濃度を変える。",
   avoid:"未登録語の当て推量、勝手な語順の変更、無関係な記号。"
  }
 ];
 const emerging=[
  {
   id:"tempo",name:"二つの速度で読む",group:groups[4],example:["いつもの場所で","朝の便り"],
   ...study(1453,"mincho",["700"],[[15,85],[18,82]]),preview:[42,53],
   intent:"変わらない主題の隣で、短い知らせだけを更新する。",
   composition:"《Yale School of Art Website》の常設欄と掲示を分ける発想を、側欄、下端、余白に移す。",
   type:"主題を明朝で固定し、時刻と文字の断片を別の書体で組む。",
   color:"強い色は更新欄に限る。",
   surface:"主題に細い罫を添え、掲示が移っても余白を守る。",
   avoid:"更新に合わせて主題まで動かすこと。"
  },
  {
   id:"suspended",name:"吊られた文字",group:groups[4],example:["風のかたち",""],
   ...study(1456,"sans",["700"],[[15,85],[18,82]]),preview:[37,70],
   intent:"吊った粒が揺れから戻る瞬間に、言葉を読ませる。",
   composition:"《Beads》の糸と《Swing Display》の結晶を手掛かりに、上辺に支点を並べる。",
   type:"厚みのある字画を、間隔を保った粒に置き換える。",
   color:"墨と朱、緑と金、紫と紅の組。",
   surface:"糸の長さに応じて振れ方を変える。",
   avoid:"支点まで流すこと、粒が重なって隙間を塞ぐこと。"
  },
  {
   id:"verso",name:"裏側まで組む",group:groups[3],example:["紙のむこう","水の記憶"],
   ...study(1459,"mincho",["400"],[[15,85],[18,82]]),preview:[32,55],
   intent:"表の余白に、向こう側に刷った言葉を透かす。",
   composition:"《Ourouboros Wings》の袋とじと《Picalso》の薄紙から、縦、横、蛇腹の折り方を試す。",
   type:"表の主題は正立、裏の副題は折り目を軸に反転。",
   color:"紙色の上に墨と薄い藍を重ねる。",
   surface:"厚みを増すと裏刷りだけが薄くなる。",
   avoid:"表裏を一緒にぼかすこと。"
  },
  {
   id:"captions",name:"声の調子を読む字幕",group:groups[4],example:["そこにいる？","ここにいるよ。"],
   ...study(1462,"sans",["700"],[[15,85],[18,82]]),preview:[48,66],
   intent:"声の持ち主を色で、発話が続く時間を線で示す。",
   composition:"《Caption with Intention》と《Drafts》から、対話、円弧、一行の三つの位置関係を試す。",
   type:"主題と副題を二人の台詞と見立て、行ごとに発話を示す。",
   color:"二つの声には別々の色を割り当てる。",
   surface:"入力文を一定の周期で交互に読む字幕の試作。",
   avoid:"実音声を分析したかのような波形や単語ごとの時刻表示。"
  },
  {
   id:"gesture",name:"身振りで組む",group:groups[4],example:["合図を送る",""],
   ...study(1465,"sans",["700"],[[15,85],[18,82]]),preview:[74,62],
   intent:"最初の一字の身振りを、距離に応じた遅れで伝える。",
   composition:"《Orkest Phion》の指揮をヒントに、直線、弧、二列に合図を送る。",
   type:"先頭の色と角度を変え、後ろの字が順番に応える。",
   color:"合図を送る字だけ差し色を使う。",
   surface:"画面の左右にドラッグすると指の動きを追う。",
   avoid:"全ての字が一斉に傾くこと、動作に手話の意味を付けること。"
  },
  {
   id:"signatures",name:"一人ひとりの字形",group:groups[5],example:["ひとつの声","凪 × 澪"],
   ...study(1468,"sans",["700"],[[15,85],[18,82]]),preview:[62,33],
   intent:"書き手ごとに違う線の癖を、一語の中に残す。",
   composition:"《Tattour》と《Common Sounds》に着想を得て、交互の字、二行、見本帳で個性を比べる。",
   type:"副題を識別に使い、同じ書き手の傾きや印を揃える。",
   color:"書き手が変わると差し色も替える。",
   surface:"同じ字面を違う筆致に見立てて組む。",
   avoid:"実在の人物の筆跡と取り違える表記。"
  },
  {
   id:"vernacular",name:"街から一字ずつ採集",group:groups[3],example:["まちの記憶","通りの看板"],
   ...study(1471,"sans",["700"],[[15,85],[18,82]]),preview:[65,52],
   intent:"一つの通りに集まった看板の違いを一字ずつ読む。",
   composition:"《The ABCC of CACB》と《Kingston Riverside》から、軒先、袖看板、活字箱へ文字を移す。",
   type:"主題の各字を看板に見立てる。実際に採集した地名や日付は副題に入力できる。",
   color:"木や琺瑯を思わせる紙色に二色の塗り。",
   surface:"板の高低差を残しながら、読む順を揃える。",
   avoid:"採集していない地名や日付を補うこと。"
  },
  {
   id:"syntax",name:"機械の記法で組む",group:groups[0],example:["残り時間","COUNTDOWN"],
   ...study(1474,"mono",["700"],[[15,85],[18,82]]),preview:[49,64],
   intent:"括弧の間隔で残り時間を見積もれるようにする。",
   composition:"《SHAPESHIFT Festival》の格子と《OpenAI DevDay 2025》の時計から、記号で残量を示す。",
   type:"等幅数字を固定し、その外側で括弧を動かす。",
   color:"明るい色が残量を、暗い色が経過分を示す。",
   surface:"実験室の再生時刻から秒数を計算して繰り返す。",
   avoid:"動く括弧で数字を押し潰すこと。"
  },
  {
   id:"toolpath",name:"道具の通り道で描く",group:groups[3],example:["線を彫る",""],
   ...study(1477,"sans",["700"],[[15,85],[18,82]]),preview:[71,54],
   intent:"刃先や糸がどこを通ったか、線からたどれるようにする。",
   composition:"《Milling》の平行な切削と《Radical Textiles》の折り返しを、一本の道筋から描き分ける。",
   type:"太い字画に細い経路を通す。",
   color:"暗い面と明るい線の組み合わせを基本とする。",
   surface:"刃先の丸みと隣り合う線の隙間を残す。",
   avoid:"加工用データと誤認させる寸法の付記。"
  },
  {
   id:"duplex",name:"改行を保ったまま濃淡を動かす",group:groups[4],example:["言葉の間を光が渡る。",""],
   ...study(1480,"sans",["400"],[[15,85],[18,82]]),preview:[88,42],
   intent:"句読点と改行の位置を動かさずに、段落に明暗を走らせる。",
   composition:"《Pezzi》と《Marjoree》の送り幅を保つ発想から、斜め、同心、折り返しの波を作る。",
   type:"字を置く位置を先に決め、見かけの太さを変える。",
   color:"紙と墨の差を広く取る。",
   surface:"波の幅を変えても文字の基線を保つ。",
   avoid:"太さが変わるたびに組み直すこと。"
  },
  {
   id:"coalesce",name:"字になる途中を見せる",group:groups[5],example:["生まれる文字",""],
   ...study(1483,"sans",["700"],[[15,85],[18,82]]),preview:[64,50],
   intent:"集まり始めた粒を、いつ文字として読めるか試す。",
   composition:"《cosmo-typesetting automaton》の粒と《Symbol Proliferation》の反復を手掛かりに、結合を段階的に見せる。",
   type:"太めの字形を着地点にする。",
   color:"結合点と散った粒を二色で分ける。",
   surface:"一字の内部と語全体で、集まり方を変える。",
   avoid:"一瞬で完成させて、読み取れる境目を失うこと。"
  },
  {
   id:"lenticular",name:"読む位置を選ぶ文字",group:groups[5],example:["こちらから","むこうへ"],
   ...study(1486,"sans",["700"],[[15,85],[18,82]]),preview:[14,49],
   intent:"同じ面から、見る位置に応じて二つの言葉を届ける。",
   composition:"《傾》と《Sasu 28》から、縦のひだ、針、両側の見本を作る。",
   type:"左に主題、右に副題を割り当てる。副題が空なら同じ語を使う。",
   color:"二つの言葉に異なる色を割り当てる。",
   surface:"左右へドラッグするか、画面を選択して左右キーで動かす。中央が点列になる。",
   avoid:"一方の語しか読めない構図に固定すること。"
  }
 ];
 const conditions=[
  {
   id:"aspect",name:"和文の正方形をほどく",group:groups[0],example:["認識のかたち","字の余白"],
   ...study(1489,"sans",["700","400"],[[15,85],[18,82]]),preview:[32,55],
   intent:"背の縦組みと帯の横組みで、一字の幅と高さを反対向きに変える。",
   composition:"《百千鳥》と『書評飛行』から、背・帯・表紙、三つの字幅、連続する升の組み方を試す。",
   type:"正方形から縦長・横長に動かし、線の太さを別に調整して内側の白を守る。",
   color:"紙と墨を基本に、基準となる面や一字だけに差し色を置く。",
   surface:"同じ入力を組み直す。字形の補正は画面上の近似で、百千鳥の書体データは使わない。",
   avoid:"一つの方向に縮め続けて、かなの輪を閉じること。"
  },
  {
   id:"phototone",name:"写真が一画の太さを決める",group:groups[5],example:["光と影","LIGHT / SHADE"],
   ...study(1492,"bold",["900"],[[15,85],[18,82]]),preview:[46,55],
   intent:"写真を横切る一画の中で、明るさに応じて点径と線幅を変える。",
   composition:"《A Type of Image》の一画の細部と《Photomaton》の肖像を手掛かりに、網点・平行線・二色で濃度を移す。",
   type:"太い画線の中に、写真の明部と暗部を一緒に収める。",
   color:"明部には地色を残し、暗部では点を大きくする。",
   surface:"「写真を選ぶ」で手元の画像を使える。未選択時は明暗を生成する。選んだ写真はこのタブだけで使い、共有URLには入らない。",
   avoid:"全体を同じ太さにして一字の途中の変化を消すこと。"
  },
  {
   id:"coverage",name:"塗る面積から字を逆算する",group:groups[3],example:["余白","INK"],
   ...study(1495,"bold",["900"],[[15,85],[18,82]]),preview:[67,47],
   intent:"字の内側を削るか外側を広げるかを、先に決めた塗り率から逆算する。",
   composition:"《Sans Waste》では元の字の内側、《Chillboards》では屋根の全面に着目。二つの分母で同じ割合を比べる。",
   type:"細い白を残せる太い字を選ぶ。",
   color:"字と地の境界を明瞭にし、計測の印を第三の色で置く。",
   surface:"塗り率は画面上の面積を使う。実物のインク消費量や反射率の測定には使えない。",
   avoid:"分母の違う割合を直接比較すること。"
  },
  {
   id:"inlay",name:"一画の中に、もう一本の線を引く",group:groups[5],example:["&","INSIDE"],
   ...study(1498,"bold",["900"],[[15,85],[18,82]]),preview:[45,53],
   intent:"字の骨格を保ちながら、画線の内部で別の線を巻き、面を折る。",
   composition:"Underware の《Herby》と《Flux》を手掛かりに、輪の反復と小さな面の切り替わりを作る。",
   type:"一字か短い語を大きく置き、輪郭と内側の線の二つを見せる。",
   color:"内部の線や面に二つの差し色を使う。",
   surface:"反復数と線幅を動かし、内側だけを変えても大きな字が読める境目を探す。",
   avoid:"内部の模様を画線の外まで均一に延ばすこと。"
  },
  {
   id:"signal",name:"音や脈を、固有の字形にする",group:groups[4],example:["響","PULSE STUDIES"],
   ...study(1501,"sans",["700","900"],[[15,85],[18,82]]),preview:[48,64],
   intent:"速さや強弱の異なる信号を、字幅・傾き・太さの違いに置き換える。",
   composition:"《Rejenerated》と《Types per Minute》の複数の入力を、一列、円、時差のある反復に写す。",
   type:"同じ語の輪郭を基準に、信号の違いだけを見せる。",
   color:"波形と対応する字の色を揃える。",
   surface:"三つの模擬信号を使う。マイクや身体のセンサーは使用しない。",
   avoid:"信号と変形の対応が分からない無関係な揺れを加えること。"
  },
  {
   id:"decline",name:"失われる量を、字の残り方で示す",group:groups[4],example:["氷","移ろう輪郭"],
   ...study(1504,"sans",["900"],[[15,85],[18,82]]),preview:[20,47],
   intent:"同じ輪郭から段階ごとに粒を減らし、残量を読める部分の違いとして示す。",
   composition:"《Zael》の段階と《The Climate Crisis Font》の比較から、標本・境界・地層を組む。",
   type:"元の形を覚えていられるよう、同じ言葉を同じ位置や幅で反復する。",
   color:"欠けた部分に地色を通し、比較する位置だけに色を置く。",
   surface:"数値は実験用の模擬値。最終段の残量と粒の大きさを変えられる。",
   avoid:"統計や視覚の症状を再現したものとして扱うこと。"
  },
  {
   id:"exposure",name:"光に当たった履歴を残す",group:groups[3],example:["記憶","陽のあたる場所"],
   ...study(1507,"sans",["700","900"],[[15,85],[18,82]]),preview:[76,64],
   intent:"同じ文字に二度光を当て、途中で覆いを動かした跡を残す。",
   composition:"《HEATWAVE》の折り返しと《Certified by the Sun》の看板から、帯・窓・円の影を作る。",
   type:"覆いの境界が複数の字の途中を通るように組む。",
   color:"光が当たった回数ごとに紙と印刷面の濃さを変える。",
   surface:"一度目の位置を固定し、二度目だけをずらす。二回分の露光を画面上で合成する。",
   avoid:"一律に色を薄くして置かれた場所の差を消すこと。"
  },
  {
   id:"footnote",name:"脚注が本文を追い越す",group:groups[2],example:["海まで歩いた","潮が満ちるまで"],
   ...study(1510,"mincho",["700"],[[15,85],[18,82]]),preview:[22,65],
   intent:"注の出発点を本文の一字に残し、注そのものに一頁分の面積を与える。",
   composition:"《Footnote》の一行への応答と《Size Matters》の脚注を、引き出し線・見開き・欄外で読み替える。",
   type:"主題を本文、副題を大きな注として組む。副題が空のときは選んだ一字を使う。",
   color:"添字と本文の参照位置を同じ差し色で結ぶ。",
   surface:"最初のつまみで出発点を移し、次のつまみで本文と注の力関係を変える。",
   avoid:"どの字から始まった注なのか分からなくすること。"
  },
  {
   id:"binding",name:"背を開くと、目次になる",group:groups[0],example:["窓・波・夜・灯","光の目次"],
   ...study(1513,"mincho",["700"],[[15,85],[18,82]]),preview:[65,45],
   intent:"一冊の背を索引にして、選んだ語を隣の見開きで読む。",
   composition:"《Anthology for Listening Vol. II》の背の内側と《Everything Is a Projection》の背の外側を手掛かりに綴じ目を組む。",
   type:"主題は「・」で項目に分ける。区切りがない場合は一字が一項目になる。",
   color:"選んだ項目と対応する本文に同じ差し色を使う。",
   surface:"背をドラッグして見開きを送り、背の幅を変えて一覧と本文の配分を決める。",
   avoid:"見開きを切り替えたときに目次まで隠すこと。"
  },
  {
   id:"emboss",name:"点字と活字を一枚に組む",group:groups[3],example:["ひかり","hikari"],
   ...study(1516,"sans",["700"],[[15,85],[18,82]]),preview:[65,65],
   intent:"点の位置を保ち、盛り上がる面とその下の活字の関係を比べる。",
   composition:"《点字フォント》と《The Unsceen》から、浮き上がる版・縦の照合・打刻見本を作る。",
   type:"かな・英字などを一字ずつ六点と対照する。未対応の文字は×で示す。",
   color:"光と影の対で凹凸を見せる。",
   surface:"点と文字の位置を見るための画面模型。文章の点訳や触読性の検証には使えない。",
   avoid:"未対応の文字に架空の点字をあてること。"
  },
  {
   id:"ligature",name:"二つの語形を一字に編む",group:groups[5],example:["lecteur","lectrice"],
   ...study(1519,"serif",["700"],[[15,85],[18,82]]),preview:[56,52],
   intent:"二つの綴りを比べ、異なる部分だけを同じ字面の中で分岐させる。",
   composition:"《LEADER PRIDE 2》と《Multi-Gender Hebrew》を手掛かりに、二つの語形を分岐・縞・合流で組む。",
   type:"主題と副題に二つの綴りを入力。共通する語頭や語尾を一度だけ組む。",
   color:"分岐する部分に二色、共通部分には一色を使う。",
   surface:"文字を重ねて見る試作。参考作品の合字や言語ごとの文法規則を自動生成する機能は持たない。",
   avoid:"元の二つの綴りを見失わせること。"
  },
  {
   id:"rephrase",name:"書体が言葉を言い換える",group:groups[5],example:["ぜったい、晴れる","ぜったい→たぶん"],
   ...study(1522,"sans",["700"],[[15,85],[18,82]]),preview:[85,55],
   intent:"原文を残したまま、指定した一語だけを別の語や記号に置き換えて読ませる。",
   composition:"《NotWithMyType》の星印と《The Polite Type》の置き換えから、表示と原文の間を往復する。",
   type:"副題に「原語→置換語」と書く。一語だけなら主題全体と対にする。",
   color:"元の語と置き換えた箇所を差し色で区別する。",
   surface:"つまみで表示を戻せる。入力欄の原文は変更しない。",
   avoid:"原文を隠したまま言い換えを自動適用すること。"
  }
 ];
 for(const [collection,entries] of Object.entries({editions,folios,readings,emerging,conditions}))for(const {id,name,group,example,...rule} of entries){
  let profile=profiles.find(p=>p.id===id);
  if(!profile){profile={id};profiles.push(profile)}
  Object.assign(profile,{name,group,example,collection,params:rule.params[0]});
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
   psychedelic:pair(['ui-rounded','Hiragino Maru Gothic ProN'],['ui-rounded','Futura']),
   chirashi:pair(["HGP行書体","Yu Mincho","YuKyokasho"],["Garamond","Palatino"]),
   jazz:pair(["Hiragino Sans","Yu Gothic"],["Helvetica Neue","Arial Black"]),
   map:pair(["Yu Gothic","Hiragino Sans"],["Avenir Next","Helvetica Neue"]),
   cartouche:pair(["Hiragino Mincho ProN","HGP行書体"],["Baskerville","Palatino"]),
   zuan:pair(["Dela Gothic One","Hiragino Sans"],["Futura","Arial Black"]),
   nouveau:pair(["Yu Mincho","Hiragino Mincho ProN"],["Garamond","Baskerville"]),
   secession:pair(["Hiragino Sans","Yu Gothic"],["Futura","Gill Sans"]),
   polish:pair(["Klee","HGP行書体"],["Palatino","Georgia"]),
   typewriter:pair(["MS Gothic","monospace"],["Courier New","Menlo"]),
   isotype:pair(["Noto Sans JP","Hiragino Sans"],["Gill Sans","Helvetica Neue"]),
   plate:pair(["Hiragino Mincho ProN","Yu Mincho"],["Baskerville","Garamond"]),
   fluxus:pair(["Yu Mincho","YuKyokasho"],["Courier New","Menlo"]),
   erasure:pair(["Yu Mincho","Hiragino Mincho ProN"],["Baskerville","Georgia"]),
   perspective:pair(["Hiragino Sans","Noto Sans JP"],["Helvetica Neue","Arial"]),
   micro:pair(["Yu Mincho","Hiragino Mincho ProN"],["Garamond","Baskerville"]),
   seal:pair(["Hiragino Mincho ProN","Yu Mincho"],["Garamond","Palatino"]),
   banzuke:pair(["Yu Mincho","Hiragino Mincho ProN"],["Baskerville","Georgia"]),
   spine:pair(["Yu Mincho","Hiragino Mincho ProN"],["Garamond","Baskerville"]),
   woven:pair(["Hiragino Sans","Yu Gothic"],["Arial Black","Helvetica Neue"]),
   calendar:pair(["Hiragino Sans","Noto Sans JP"],["Helvetica Neue","Arial"]),
   light:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   mail:pair(["Yu Mincho","MS Gothic"],["Courier New","Menlo"]),
   neon:pair(["Hiragino Sans","Yu Gothic"],["Helvetica Neue","Arial"]),
   tempo:pair(["Noto Serif JP","Yu Mincho"],["Baskerville","Georgia"]),
   suspended:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   verso:pair(["Noto Serif JP","Yu Mincho"],["Baskerville","Georgia"]),
   captions:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   gesture:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   signatures:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   vernacular:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   syntax:pair(["MS Gothic","Noto Sans JP"],["Menlo","Courier New"]),
   toolpath:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   duplex:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   coalesce:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   lenticular:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   aspect:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   phototone:pair(["Dela Gothic One","Noto Sans JP"],["Arial Black","Impact"]),
   coverage:pair(["Dela Gothic One","Noto Sans JP"],["Arial Black","Impact"]),
   inlay:pair(["Dela Gothic One","Noto Sans JP"],["Arial Black","Impact"]),
   signal:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   decline:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   exposure:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   footnote:pair(["Yu Mincho","Hiragino Mincho ProN"],["Baskerville","Georgia"]),
   binding:pair(["Yu Mincho","Hiragino Mincho ProN"],["Baskerville","Georgia"]),
   emboss:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   ligature:pair(["Yu Mincho","Hiragino Mincho ProN"],["Baskerville","Georgia"]),
   rephrase:pair(["Noto Sans JP","Hiragino Sans"],["Helvetica Neue","Arial"]),
   rebus:pair(["Yu Mincho","Hiragino Mincho ProN"],["Baskerville","Garamond"])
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
   // Only explicit compositions use the curated starting values. Variations keep the full ranges.
   const preview=Number.isInteger(options.recipeIndex)&&p.rule?.preview;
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
     const different=pool.filter(([a,b])=>a!==s.ink||b!==s.bg);const pair=preview?pairs[0]:draw(different.length?different:pool,null)||p.palettes[0];[s.ink,s.bg]=pair;
   }
   if(axes.has('background')){
     const known=new Set(reg.backgrounds.map(r=>r.id)),pool=p.backgrounds.filter(x=>known.has(x));s.background=recipe&&pool.includes(recipe[3])?recipe[3]:draw(pool,s.background);delete s.bgSignal;delete s.bgTone;
     const busy=[33,34,48,75,21,50,51].includes(s.tech)||['grid','editorial-grid','editorial-overlay','editorial-dual-scale'].includes(s.layout);
     const cap=busy?Math.min(p.maxBg,23):p.maxBg;s.bgStrength=s.background==='plain'?0:int(Math.round(cap*(p.rule?.maxBg>=30?.75:.55)),cap);s.bgScale=int(80,135);s.bgMotion=['kinetic','futurism','musical','temporal','organic','glitch','psychedelic'].includes(p.id)?int(35,75):int(10,35);
   }
   if(axes.has('params')){
     const [first,second]=p.rule?.params??(s.tech===1285?[[47,60],[90,100]]:p.rule?[[18,38],[36,65]]:[p.params,p.params]);
     [s.a,s.b]=preview||[int(...first),int(...second)];s.seed=int(0,999999);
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
