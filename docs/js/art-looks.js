'use strict';
// Colour and lettering of each Art Direction, independent of any composition.
// colors: ink, ground and (when a composition draws with them) two spot colours.
// fonts: primary CSS family names. A fallback at the end of a display face's
// stack (e.g. sans-serif) must never qualify that face for a style.
const artLooks={
 swiss:{
  colors:[["#171816","#f0efe9"],["#161616","#ffffff"],["#132943","#e9edf1"],["#171816","#ef4027"],["#f5f2e9","#20201f"]],
  fonts:{ja:["sans-serif","Hiragino Sans","Noto Sans JP"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[97,106]
 },
 bauhaus:{
  colors:[["#1c2021","#f3e8cb","#d43c25","#254683"],["#161918","#f1c238","#ce3120","#19375b"],["#f7eed9","#17396b","#ea5537","#f2bd35"]],
  fonts:{ja:["Yu Gothic","Noto Sans JP"],latin:["Futura","Avenir Next"]},
  weights:["700","900"],size:[96,106]
 },
 "pop-art":{
  colors:[["#20201e","#ef805d"],["#2340ac","#f5edda"],["#a22d35","#fae5aa"],["#203485","#edb8c8"],["#fff0d8","#205941"],["#222126","#dce75b"],["#fff1dc","#523b82"],["#182f59","#b9dcdf"]],
  fonts:{ja:["Dela Gothic One","Hiragino Sans"],latin:["Arial Black","Helvetica Neue"]},
  weights:["900"],size:[96,110]
 },
 "op-art":{
  colors:[["#121211","#faf8ee","#23221e","#555552"],["#101d47","#f8f7f0","#243581","#31487f"],["#f2ede3","#161615","#eee6cb","#dadada"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Futura","Arial Black"]},
  weights:["700","900"],size:[96,106]
 },
 "japanese-minimalism":{
  colors:[["#18251f","#f3efe4","#bd3d27","#66736b"],["#171916","#fcfcf8","#b72614","#697478"],["#f8f3e7","#173027","#f49270","#a4bca7"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN","Noto Serif JP"],latin:["Garamond","Baskerville"]},
  weights:["400","700"],size:[96,106]
 },
 "riso-print":{
  colors:[["#1245c9","#fbf4dc","#ff4934","#f83686"],["#213579","#fff5ea","#fa357b","#ff8e10"],["#005b62","#f5efdd","#ff6432","#e03996"]],
  fonts:{ja:["Hiragino Sans","Noto Sans JP"],latin:["Arial Black","Gill Sans"]},
  weights:["700","900"],size:[96,106]
 },
 brutalism:{
  colors:[["#181916","#d7d2c6","#b0260e","#312e29"],["#171816","#e5ef39","#111111","#464932"],["#f1efe6","#1c1c1b","#d7ed53","#fcfbf4"]],
  fonts:{ja:["Dela Gothic One","Noto Sans JP"],latin:["Impact","Arial Black"]},
  weights:["900"],size:[96,106]
 },
 cinematic:{
  colors:[["#f8e6be","#160d13","#e94825","#f58c46"],["#e4f2ef","#071320","#50acba","#aac8e1"],["#f5e7de","#160a0e","#a31836","#fb683c"]],
  fonts:{ja:["Hiragino Mincho ProN","Yu Mincho"],latin:["Baskerville","Times New Roman","Palatino"]},
  weights:["700","900"],size:[96,106]
 },
 organic:{
  colors:[["#143c30","#eeeed4","#4d7950","#bc6031"],["#ffefbf","#102c26","#61bf89","#e79b60"],["#2c2362","#f5dfcc","#9361a4","#c24234"]],
  fonts:{ja:["Hiragino Maru Gothic ProN","ui-rounded"],latin:["ui-rounded","Avenir Next"]},
  weights:["700","900"],size:[96,106]
 },
 glitch:{
  colors:[["#f6f4e8","#12111b","#24e6dc","#fa4371"],["#d7f9b1","#121814","#83ec73","#f7b9df"],["#dfe7fb","#14102f","#61bfff","#ff568d"]],
  fonts:{ja:["MS Gothic","monospace"],latin:["Menlo","OCR A Extended","monospace"]},
  weights:["700","900"],size:[96,106]
 },
 wayfinding:{
  colors:[["#f8faf9","#12171d","#ffd52d","#131713"],["#132332","#f5f4eb","#1264ab","#ffffff"],["#ffffff","#073c77","#e3f55c","#142433"]],
  fonts:{ja:["Hiragino Sans","Yu Gothic","Noto Sans JP"],latin:["Helvetica Neue","Gill Sans","Arial"]},
  weights:["700","900"],size:[96,106]
 },
 "concrete-poetry":{
  colors:[["#162019","#fbf9f0","#a03923","#575b50"],["#0e2748","#e6ecf0","#1e4fa0","#4c6577"],["#242218","#f3cb52","#812c16","#524622"]],
  fonts:{ja:["monospace","MS Gothic"],latin:["Courier New","Menlo"]},
  weights:["700"],size:[96,106]
 },
 "art-deco":{
  colors:[["#f9ebc9","#102d40","#e4b268","#386984"],["#f9e6bc","#3c232a","#d69864","#924345"],["#fff1c5","#14332e","#e6bb72","#367966"]],
  fonts:{ja:["Yu Gothic","Hiragino Sans"],latin:["Futura","Gill Sans"]},
  weights:["700","900"],size:[96,106]
 },
 "edo-lettering":{
  colors:[["#211711","#fff4cf","#b5311f","#edb637"],["#191b16","#f9f2de","#1b574c","#eda231"],["#fff0cf","#271c1b","#c83b23","#ebc05a"]],
  fonts:{ja:["Hiragino Mincho ProN","Noto Serif JP"],latin:["Georgia","Palatino"]},
  weights:["900"],size:[96,106]
 },
 blackletter:{
  colors:[["#181511","#f7f0dc","#b12521","#896226"],["#f1eace","#161816","#f3654d","#c3a362"],["#161932","#f2eedf","#2857a4","#b13529"]],
  fonts:{ja:["Hiragino Mincho ProN","Yu Mincho"],latin:["UnifrakturMaguntia"]},
  weights:["700","900"],size:[96,106]
 },
 dada:{
  colors:[["#211e19","#f1e6cc","#c4311c","#433d32"],["#1e201c","#f3c453","#a12516","#3e382a"],["#151827","#f0eddb","#2641aa","#35354b"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Arial Black","Impact"]},
  weights:["900"],size:[96,106]
 },
 "de-stijl":{
  colors:[["#161713","#f4f0df","#d53621","#163e87"],["#111619","#efece2","#1744a4","#d22f1b"],["#121311","#faf6e8","#edb711","#243c73"]],
  fonts:{ja:["Hiragino Sans","Yu Gothic"],latin:["Futura","Arial Black"]},
  weights:["900"],size:[96,106]
 },
 "new-wave":{
  colors:[["#1c1934","#f5edd8","#f04b41","#4d79e2"],["#e6f9fa","#151638","#fa553e","#94ddaf"],["#1b1a1e","#ecebe5","#f8c92f","#315ebe"]],
  fonts:{ja:["Noto Sans JP","Yu Gothic"],latin:["Helvetica Neue","Avenir Next"]},
  weights:["700","900"],size:[96,106]
 },
 letterpress:{
  colors:[["#211c16","#f3e5bf","#b62f1c","#845730"],["#152c41","#f6e9cb","#e44520","#85453c"],["#e9dcba","#212624","#ff6946","#e6b551"]],
  fonts:{ja:["Noto Serif JP","Hiragino Mincho ProN"],latin:["Alfa Slab One","Georgia"]},
  weights:["900"],size:[96,106]
 },
 constructivism:{
  colors:[["#19191a","#f4e4c6","#d43221","#a78e66"],["#f7edcd","#ad251a","#15171b","#e99a56"],["#f6eacf","#202222","#df4123","#a8a797"]],
  fonts:{ja:["Dela Gothic One","Hiragino Sans"],latin:["Impact","Futura"]},
  weights:["900"],size:[96,106]
 },
 futurism:{
  colors:[["#1b1b18","#eba834","#972711","#45352a"],["#221e19","#f4ebd4","#c23119","#675143"],["#ede4c8","#142137","#f17449","#c1b79f"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Impact","Gill Sans"]},
  weights:["900"],size:[96,106]
 },
 psychedelic:{
  colors:[["#ffdb65","#42155e","#f46278","#e879c9"],["#f9cddd","#192974","#fb6743","#72e2d4"],["#251440","#f7ac4f","#ba214e","#6e2a7d"]],
  fonts:{ja:["ui-rounded","Hiragino Maru Gothic ProN"],latin:["ui-rounded","Futura"]},
  weights:["900"],size:[96,106]
 },
 chirashi:{
  colors:[["#282529","#f6f2e8","#b69451","#61766e"],["#212520","#f0ebd8","#b39457","#6c776f"],["#302333","#f5eef1","#b19058","#795c72"]],
  fonts:{ja:["HGP行書体","Yu Mincho","YuKyokasho"],latin:["Garamond","Palatino"]},
  weights:["400"],size:[96,106]
 },
 jazz:{
  colors:[["#111719","#f4ecdc","#dc391d","#a02a15"],["#0b1521","#f1ecdc","#1161ab","#00376b"],["#211521","#f3dec5","#c5264c","#8b1834"]],
  fonts:{ja:["Hiragino Sans","Yu Gothic"],latin:["Helvetica Neue","Arial Black"]},
  weights:["700","900"],size:[96,106]
 },
 map:{
  colors:[["#142725","#f5f0df","#a12f1a","#075356"],["#102b41","#f5efde","#b13422","#156465"],["#1f281c","#f6f4e9","#86370e","#354c86"]],
  fonts:{ja:["Yu Gothic","Hiragino Sans"],latin:["Avenir Next","Helvetica Neue"]},
  weights:["700"],size:[96,106]
 },
 cartouche:{
  colors:[["#142c3a","#f3ebcd","#b93a21","#447582"],["#192d3c","#f4ecd6","#c54325","#386684"],["#28372d","#eee3c8","#943225","#527260"]],
  fonts:{ja:["Hiragino Mincho ProN","HGP行書体"],latin:["Baskerville","Palatino"]},
  weights:["700"],size:[96,106]
 },
 zuan:{
  colors:[["#19273b","#f7df9e","#c54922","#235440"],["#102a38","#f6e6bd","#c04024","#18513d"],["#2b1a13","#ecd6b7","#ad2019","#334680"]],
  fonts:{ja:["Dela Gothic One","Hiragino Sans"],latin:["Futura","Arial Black"]},
  weights:["900"],size:[96,106]
 },
 nouveau:{
  colors:[["#3b2819","#f4e3bf","#697344","#b58547"],["#263721","#f5e9ce","#68744c","#b78844"],["#382131","#f8e6d6","#974f53","#927340"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Garamond","Baskerville"]},
  weights:["700"],size:[96,106]
 },
 secession:{
  colors:[["#1e1b16","#faf4e8","#a78038","#8c3626"],["#171711","#f7f3e8","#a38139","#813929"],["#19272c","#f2ecda","#95712f","#8d3828"]],
  fonts:{ja:["Hiragino Sans","Yu Gothic"],latin:["Futura","Gill Sans"]},
  weights:["700","900"],size:[96,106]
 },
 polish:{
  colors:[["#181410","#f4e8cd","#d43124","#245858"],["#231919","#f5ecd4","#c92716","#34445a"],["#17241f","#f0ead7","#14518a","#c62b1e"]],
  fonts:{ja:["Klee","HGP行書体"],latin:["Palatino","Georgia"]},
  weights:["700"],size:[96,106]
 },
 typewriter:{
  colors:[["#2c2420","#f5ead7","#96281d","#243e73"],["#262827","#f7f4e9","#9d3029","#2b4768"],["#2b3047","#e7ecf0","#9e1c35","#22365a"]],
  fonts:{ja:["MS Gothic","monospace"],latin:["Courier New","Menlo"]},
  weights:["400","700"],size:[96,106]
 },
 isotype:{
  colors:[["#1b2224","#f6eedd","#b02c18","#165380"],["#12262d","#f5efdf","#b5321c","#155a8a"],["#17171d","#f1f1eb","#0b5e54","#963613"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Gill Sans","Helvetica Neue"]},
  weights:["700"],size:[96,106]
 },
 plate:{
  colors:[["#21251f","#f3edd9","#953a20","#344564"],["#192a2b","#f5efdf","#933e23","#25465b"],["#25232e","#f3f0e7","#6e342e","#274c52"]],
  fonts:{ja:["Hiragino Mincho ProN","Yu Mincho"],latin:["Baskerville","Garamond"]},
  weights:["400","700"],size:[96,106]
 },
 fluxus:{
  colors:[["#23211b","#f5efdc","#22201c","#46413c"],["#1e1f20","#f6f4ec","#1e1f20","#48493f"],["#252b28","#e8edeb","#252b28","#424645"]],
  fonts:{ja:["Yu Mincho","YuKyokasho"],latin:["Courier New","Menlo"]},
  weights:["400"],size:[96,106]
 },
 erasure:{
  colors:[["#171711","#f1ebdb","#8a3523","#50473e"],["#12263d","#e6ecec","#784932","#4a6572"],["#efe3be","#292823","#c59772","#e6ba76"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Baskerville","Georgia"]},
  weights:["400","700"],size:[96,106]
 },
 perspective:{
  colors:[["#fffbe7","#1127ae","#4563ef","#738df1"],["#ffffff","#9a2416","#df4428","#ea896c"],["#fff6da","#143632","#307462","#559b89"]],
  fonts:{ja:["Hiragino Sans","Noto Sans JP"],latin:["Helvetica Neue","Arial"]},
  weights:["700","900"],size:[96,106]
 },
 micro:{
  colors:[["#132733","#e0ebec","#b33223","#25445b"],["#33241d","#f6eace","#953628","#79523b"],["#ffedc0","#211d2f","#f57960","#b8ace3"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Garamond","Baskerville"]},
  weights:["400","700"],size:[96,106]
 },
 seal:{
  colors:[["#ae2519","#ede5d0","#852216","#b53b25"],["#192521","#f3ebd9","#384439","#78664e"],["#7e261a","#f5e1c6","#be4326","#69332a"]],
  fonts:{ja:["Hiragino Mincho ProN","Yu Mincho"],latin:["Garamond","Palatino"]},
  weights:["700"],size:[96,106]
 },
 banzuke:{
  colors:[["#152537","#f4d58e","#953d20","#203749"],["#27231b","#f5ecd7","#8a2016","#464438"],["#eeebd4","#172d40","#f4c970","#b3c2c1"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Baskerville","Georgia"]},
  weights:["700"],size:[96,106]
 },
 spine:{
  colors:[["#171818","#f6efd9","#d94b2e","#598e9d"],["#261628","#f6e7e4","#c44466","#687bb3"],["#111e25","#ecf0e1","#ebb548","#178e7b"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Garamond","Baskerville"]},
  weights:["700"],size:[96,106]
 },
 woven:{
  colors:[["#213340","#e8e1c6","#e9b347","#108684"],["#2d1b31","#f4dab7","#cb4928","#46759d"],["#172d29","#f8dcce","#e0678e","#62924e"]],
  fonts:{ja:["Hiragino Sans","Yu Gothic"],latin:["Arial Black","Helvetica Neue"]},
  weights:["700","900"],size:[96,106]
 },
 calendar:{
  colors:[["#191817","#fbf8ed","#ce3322","#893023"],["#101a2e","#e5edf7","#1949b5","#8d2616"],["#f6f3e5","#181a1e","#943622","#f69863"]],
  fonts:{ja:["Hiragino Sans","Noto Sans JP"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 light:{
  colors:[["#ff551f","#100f0e","#83ece9","#e83f19"],["#85edca","#0c181c","#ed6849","#1a8e9d"],["#eeeec5","#121028","#a697ff","#6c92eb"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700","900"],size:[96,106]
 },
 mail:{
  colors:[["#18385a","#ede5d2","#ba2b16","#486859"],["#2a281e","#f9eace","#943111","#3d6080"],["#193623","#e8e7de","#a5272f","#975620"]],
  fonts:{ja:["Yu Mincho","MS Gothic"],latin:["Courier New","Menlo"]},
  weights:["400","700"],size:[96,106]
 },
 neon:{
  colors:[["#e4dcff","#120f1b","#9b52ff","#ff3748"],["#ffe2bc","#1a0f12","#ff642a","#4fd9ff"],["#d5fff4","#08151e","#1fb897","#ff5496"]],
  fonts:{ja:["Hiragino Sans","Yu Gothic"],latin:["Helvetica Neue","Arial"]},
  weights:["400","700"],size:[96,106]
 },
 rebus:{
  colors:[["#272622","#f6f0e1","#b63724","#293b51"],["#141b24","#e5eded","#963830","#1b4e70"],["#efdaac","#2c2330","#f07843","#a6cfdb"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Baskerville","Garamond"]},
  weights:["400","700"],size:[96,106]
 },
 tempo:{
  colors:[["#191d21","#faf7ec","#e74427","#212a67"],["#122131","#e4eff3","#1968cb","#081d38"],["#fbf6e8","#141520","#ffb348","#fbefd8"]],
  fonts:{ja:["Noto Serif JP","Yu Mincho"],latin:["Baskerville","Georgia"]},
  weights:["700"],size:[96,106]
 },
 suspended:{
  colors:[["#20212b","#f6f2ea","#db4229","#147e81"],["#ecffed","#0c221f","#e8ba51","#61cdc0"],["#251b48","#eee8fc","#6253d2","#b21f52"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 verso:{
  colors:[["#192032","#f9f6ec","#235aa0","#c44a2c"],["#372a24","#efe5d7","#9e3429","#175b48"],["#15362f","#e5f2e8","#405983","#903942"]],
  fonts:{ja:["Noto Serif JP","Yu Mincho"],latin:["Baskerville","Georgia"]},
  weights:["400"],size:[96,106]
 },
 captions:{
  colors:[["#fff8e9","#10151f","#ffd065","#82dbe8"],["#271634","#fff2ef","#9b2355","#2653be"],["#fffcec","#0d251e","#e0f471","#f69f88"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 gesture:{
  colors:[["#221333","#ff9178","#942052","#fff0c3"],["#ffead8","#3a175a","#ffa985","#ed6397"],["#142124","#e2ff73","#0a6871","#91ce9c"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 signatures:{
  colors:[["#231b32","#fff5dd","#ce3333","#334cbd"],["#122c20","#e9f4ee","#126452","#b6401b"],["#ffebde","#251932","#ff9fc3","#9db9ff"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 vernacular:{
  colors:[["#143731","#f3ead4","#c13826","#256a9b"],["#25292e","#eee9df","#9a393a","#24765e"],["#1c2853","#fcf2e0","#ab5822","#325aab"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 syntax:{
  colors:[["#c2ff8a","#101e1d","#e6ffd4","#45b89a"],["#12203d","#eaf1fa","#263bbb","#15727d"],["#fef5e3","#271619","#ffae49","#f86f78"]],
  fonts:{ja:["MS Gothic","Noto Sans JP"],latin:["Menlo","Courier New"]},
  weights:["700"],size:[96,106]
 },
 toolpath:{
  colors:[["#ffedc6","#18262b","#ef6d42","#8cc6b4"],["#16293f","#f6efdc","#b3472d","#306d63"],["#f1f2ff","#171b43","#ff97a1","#8bb6ff"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 duplex:{
  colors:[["#17191c","#f8f5ed","#ca3228","#2256ac"],["#efede3","#201e30","#e7a452","#a5b5f6"],["#222f53","#f5ebdf","#ab342b","#3455a6"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["400"],size:[96,106]
 },
 coalesce:{
  colors:[["#1e242d","#f2ede0","#dc452d","#2542bd"],["#e4f7fb","#111e2a","#64d6c6","#f9aa58"],["#261b3f","#fee7dc","#aa2c37","#5130ac"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 lenticular:{
  colors:[["#e0f7ff","#111531","#ff9754","#7599fb"],["#131d39","#e9eceb","#c0402f","#26599e"],["#fdf0d5","#2d1b31","#f5829d","#a885fd"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 aspect:{
  colors:[["#102341","#f2e9d7","#c52f1a","#879598"],["#e3f1d6","#1b3438","#f4be55","#73bfba"],["#3f1b35","#fce6ed","#b32645","#7b68ad"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700","400"],size:[96,106]
 },
 phototone:{
  colors:[["#192231","#f6efdf","#db462a","#1e848b"],["#eff3e0","#1e3248","#fdac69","#60c7b7"],["#2c103c","#ffc9cf","#742785","#38614b"]],
  fonts:{ja:["Dela Gothic One","Noto Sans JP"],latin:["Arial Black","Impact"]},
  weights:["900"],size:[96,106]
 },
 coverage:{
  colors:[["#153b28","#ece9d8","#cc412b","#a7bd9a"],["#fcf4da","#172742","#f56e54","#8a9ddf"],["#2a2225","#f6c559","#923431","#1b6154"]],
  fonts:{ja:["Dela Gothic One","Noto Sans JP"],latin:["Arial Black","Impact"]},
  weights:["900"],size:[96,106]
 },
 inlay:{
  colors:[["#f6e8b8","#111e30","#fa7256","#6fcced"],["#283251","#f9f0da","#bb3926","#218a94"],["#bcebd9","#221532","#fcce82","#f57db0"]],
  fonts:{ja:["Dela Gothic One","Noto Sans JP"],latin:["Arial Black","Impact"]},
  weights:["900"],size:[96,106]
 },
 signal:{
  colors:[["#f5efa9","#17152d","#f561a8","#8a7fff"],["#1a3130","#ecf2da","#8a2258","#1168a0"],["#dbfff5","#182422","#fbb656","#49cdd8"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700","900"],size:[96,106]
 },
 decline:{
  colors:[["#e7f6fc","#0a2544","#69dbeb","#e57280"],["#25375d","#e7eff1","#137f76","#b1402a"],["#fcdee4","#301b39","#ffa071","#ca8de7"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["900"],size:[96,106]
 },
 exposure:{
  colors:[["#691e18","#faf0d8","#c94826","#ffca83"],["#23356b","#f5d7cb","#9f416a","#f1b4b8"],["#192915","#ddc797","#457055","#c29242"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700","900"],size:[96,106]
 },
 footnote:{
  colors:[["#192724","#f4f2e9","#c83821","#2b7478"],["#13243d","#f1e7cd","#264f9c","#ac5332"],["#fff4d9","#2f243a","#ff9472","#7fd0cd"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Baskerville","Georgia"]},
  weights:["700"],size:[96,106]
 },
 binding:{
  colors:[["#223926","#efe8d6","#b53d20","#606734"],["#eee6cd","#152f31","#eebc6d","#78beb0"],["#271c38","#e9dded","#8b1c49","#34427a"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Baskerville","Georgia"]},
  weights:["700"],size:[96,106]
 },
 emboss:{
  colors:[["#102f45","#ddf0ef","#007780","#b53c32"],["#fff3dd","#192734","#72dbbe","#ff9f88"],["#31213b","#f7ecf8","#9d3572","#32579c"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 },
 ligature:{
  colors:[["#261437","#f6eade","#b02665","#1859ad"],["#fff3b8","#211640","#f69acb","#8cb5ff"],["#102c31","#d7f3d0","#ad3f1d","#06735d"]],
  fonts:{ja:["Yu Mincho","Hiragino Mincho ProN"],latin:["Baskerville","Georgia"]},
  weights:["700"],size:[96,106]
 },
 rephrase:{
  colors:[["#1d2023","#f9efdd","#bc301c","#2451af"],["#fbf7ed","#1e223e","#fca34a","#60d7d1"],["#20231f","#f4f69b","#7e2c48","#315678"]],
  fonts:{ja:["Noto Sans JP","Hiragino Sans"],latin:["Helvetica Neue","Arial"]},
  weights:["700"],size:[96,106]
 }
};
// Four-colour looks. Swiss and Pop Art derive their accents from ink and ground.
const artStudyColors=Object.fromEntries(Object.entries(artLooks)
 .filter(([,look])=>look.colors[0].length===4).map(([id,look])=>[id,look.colors]));
// The two spot colours travel as one value, "#accent,#accent2". An artwork stores
// it only once its ink and ground no longer belong to the look; otherwise the
// matching set supplies them and old shared URLs stay as they are.
const validArtSpots=value=>/^#[0-9a-f]{6},#[0-9a-f]{6}$/i.test(value??'')?value.toLowerCase():'';
function artLookSpots(look,ink,bg){
 const colors=artStudyColors[look];
 if(!colors)return '';
 return (colors.find(c=>c[0]===ink.toLowerCase()&&c[1]===bg.toLowerCase())||colors[0]).slice(2).join(',');
}
// Changing ink or ground by hand keeps the accents in use. Choosing one of the
// look's own sets brings all four of its colours.
function holdArtSpots(look,[ink,bg,spots],nextInk,nextBg){
 const colors=artStudyColors[look];
 if(!colors||colors.some(c=>c[0]===nextInk.toLowerCase()&&c[1]===nextBg.toLowerCase()))return '';
 const held=validArtSpots(spots)||artLookSpots(look,ink,bg);
 return held===artLookSpots(look,nextInk,nextBg)?'':held;
}
