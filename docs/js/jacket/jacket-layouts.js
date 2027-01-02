'use strict';
// Where the jacket stands on the page, and where that leaves the type. Every
// plan is one decision: picture, type and caption share edges and margins.
// Used by the renderer and by the choices in Theater; knows nothing of either.
// The jacket is always shown whole: never cropped, cut, enlarged or covered
// by another sheet. Only letters may cross it, in one plan. That is the jacket as
// the cover. As the material of a background it is another thing: jacket-drops.js.
const jacketLayoutRows=[
 ['half','角いっぱい','ジャケットを紙面の角まで広げ、残りを文字に渡す。'],
 ['plate','図版','一枚の図版と文字が、上下の端を揃えて並ぶ。'],
 ['center','中央','ジャケットを中央に据え、題字を上か下に通す。'],
 ['stamp','小片','大きな文字の隅に、小さなジャケットを置く。'],
 ['cross','重なり','ジャケット全体の上を、文字が横切る。'],
 ['slip','題簽','ジャケットの辺に、題名の札を継ぐ。'],
 ['sleeve','盤','ジャケットの後ろから、レコードが半分のぞく。'],
 ['row','連続','同じジャケットを、等しい大きさで並べる。'],
 ['steps','大中小','三つの大きさのジャケットが、下端を揃えて並ぶ。'],
 ['split','色面','紙面を二つの色に割り、境目にジャケットを据える。'],
 ['mat','額装','色の台紙にジャケットを収め、その外に文字を組む。'],
 ['chips','色票','ジャケットの隣に、そこから採った色の帯を並べる。'],
 ['column','縦列','同じジャケットを、縦に等しく連ねる。'],
 ['stair','階段','ジャケットが対角に下り、空いた角に文字が入る。'],
 ['corners','四隅','四隅の小さなジャケットが、大きな文字を囲む。'],
 ['rules','罫','ジャケットの辺を延ばした線が、紙面を割る。'],
 ['veil','背景素材','ジャケットを背景の素材にして、その上に文字を組む。'],
 ['type','文字だけ','ジャケットから採った色の紙に、文字だけを組む。'],
 ['curtain','色の線','ジャケットの色だけの直線を、紙面の端まで引く。'],
 ['initial','大字','題名の一字を大きく置き、その中に絵を見せる。']
];
const jacketLayoutIds=jacketLayoutRows.map(r=>r[0]);
// How far the jacket itself comes forward: not at all, small beside the type, or as the
// first thing seen, and then once or several times. A backdrop has both of the first two.
const jacketBare=new Set(['type','veil','curtain','initial']),jacketSmall=new Set(['stamp','veil']),jacketMany=new Set(['row','steps','column','stair','corners']);
const jacketPresence=(id,seed)=>!jacketPlan(id,seed,1600,1000).pictures.length?'none':jacketSmall.has(id)?'small':'front';
// Two are made of the jacket and stand on plain paper, with nothing added: see jacket-windows.js.
const jacketWindows=new Set(['curtain','initial']);
// The sign of the title which is the window to the picture: a kanji with some strokes, or the
// first letter of a word, unless it is a mere stroke. A kana says nothing so large.
function jacketInitialsOf(text){
 const signs=Array.from(text||'').filter(v=>v.trim());if(signs.length<2)return [];
 const kanji=signs.filter(v=>/\p{Script=Han}/u.test(v)&&!/[々〇一二三十人入八ノ卜]/.test(v));if(kanji.length)return kanji;
 const word=(text.match(/[\p{L}\p{N}]+/gu)||[]).find(v=>!/^(the|a|an)$/i.test(v)),first=word&&Array.from(word)[0].toUpperCase();
 return first&&!jacketMute.test(first)&&!/[IJL1]/.test(first)?[first]:[];
}
const jacketMute=/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
const jacketInitialOf=(text,seed)=>{const all=jacketInitialsOf(text);return all[(seed*7+3)%all.length]||''};
// Two set type on the picture or its veil. Only solid lettering carries that, so hairlines,
// tables and veils are kept for the plans with a ground of their own.
const jacketOverLayouts=new Set(['cross','veil']);
const jacketOverTechs=new Set([13,28,74,82,155,192,233,261,1144,1154,1166,1186,1208,1311,1312,1316,1317,1318,1320,1322,1327,1329,1330,1333,1334,1335,1342,1345,1346,1347,1353,1355,1357,1358,1359,1363,1364,1365,1369,1370,1371,1374,1381,1383,1394,1395,1400,1401,1411,1426,1427,1428,1447,1450,1452,1454,1466,1472,1473,1475,1486,1489,1491,1493,1494,1496,1500,1525,1528,1533,1535,1545]);
// Left out: colours of their own, which no jacket has chosen, and three which
// print a note when the title has no reading in kana. Of Glitch: a title cut in two,
// one behind a box of bands, and one in signs which are not its own.
const jacketLeftOut=new Set([1313,1314,1315,1432,1433,1434,1435,1436,1437,1516,1517,1518,1527,1529,1532]);
// Taken up again. The Lab reads the letters of these on a grid of three points, and
// enlarged beside a jacket their edges were steps: here they are read on a finer one.
// The second have colours of their own, which give way to those of the page. Both are
// told in the work, as fine=1, so that a link from before opens as it was. See jacket-retouch.js.
const jacketFineClose=[147,298],jacketFineReach=[146,203,641,1255,90,154,373,374,1083];
const jacketTinted=new Set([90,147,154,298,373,374,1083]);
const jacketFine=new Set([...jacketFineClose,...jacketFineReach]);
const jacketCoarse=new Set([...jacketFine].filter(t=>t!==1083));
// Beside a picture a technique needs a title which can be read, no colours but
// those of the page, and weight. Of all in the Lab, drawn beside six covers, these
// carry it besides the compositions of the Art Directions. A line of type stands
// small in the middle by itself, so it takes one of the settings. Letters which
// reach beyond their own place would be cut by a narrow one; a figure is whole.
const jacketCloseTechs=[27,39,98,247,440,468,471,504,1032,1044,1048,1121,1126,...jacketFineClose];
const jacketReachTechs=[1138,...jacketFineReach,4,13,14,38,74,76,82,93,151,192,200,232,256,261,282,283,286,328,350,438,447,474,581,586,1004,1005,1011,1018,1019,1021,1023,1024,1056,1058,1064,1065,1066,1069,1075,1078,1079,1084,1085,1086,1095,1133,1136,1137,1149,1151,1154,1158,1162,1179,1180,1184,1186,1188,1197,1200,1206,1208,1220,1235,1251,1253,1282];
const jacketFigureTechs=[28,46,47,50,84,95,101,124,127,139,152,189,190,195,231,233,248,254,255,392,425,451,472,478,480,494,496,500,517,526,595,614,616,664,667,668,690,692,957,1026,1027,1028,1050,1141,1143,1146,1169,1192,1232,1238,1277,1279,1284,1289,1292,1294,1297,1299,1300,1301,7,15,92,196,658,1060,1150,1176,1537,1541,1542,1543,1544];
// Divided into lines, such letters would be cut where the lines part.
const jacketReachSettings=['original','editorial-dual-scale','editorial-echo'];
const jacketSettings=[...jacketReachSettings,'format-auto','editorial-block','editorial-scale','editorial-overlay','grid','diagonal','arc','editorial-asym','editorial-justify','editorial-center-stack','editorial-right-stack','editorial-baseline'];
// Kanji have four times the strokes of a letter. Doubled, sheared, smeared or
// drawn out to a width of their own they close up, and a sign apart from its word
// is no longer read. Hangul is as dense. For a title in either these stay, seen with two titles: in
// the first list every sign keeps its place, so a line may be divided anywhere.
const jacketJapanese=text=>/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}\p{Script=Hangul}]/u.test(text||'');
const jacketOpenClose=[39,98,247,471,504,1126];
const jacketOpenReach=[11,1138,...jacketFine,13,74,82,93,192,232,282,438,1133,1136,1137,1154,1180,1184,1186,1188,1206,1208,1235];
const jacketOpenFigures=[47,95,101,124,127,231,233,248,254,255,425,451,480,494,496,500,517,595,664,690,692,1141,1146,1169,1192,7,15,92,196,658,1060,1176,1537,1541,1543,1544];
// Trails and letters on a slope are read in one line only.
const jacketOwnSettings={11:['original'],1083:['original']};
const jacketOpenSettings=['format-auto','editorial-block','editorial-dual-scale','editorial-echo','editorial-overlay','editorial-asym','editorial-center-stack','editorial-right-stack','editorial-baseline'];
// The compositions of the Art Directions which do the same to them.
const jacketClosed=new Set([45,199,1155,1193,1220,1326,1333,1335,1339,1355,1360,1364,1365,1369,1370,1371,1385,1387,1389,1393,1394,1395,1405,1406,1407,1411,1412,1413,1419,1423,1424,1425,1429,1430,1431,1440,1441,1442,1443,1444,1445,1446,1448,1449,1456,1457,1458,1478,1484,1485,1486,1487,1488,1491,1496,1497,1503,1504,1505,1506,1520,1521,1524]);
// What the Lab offers beside a jacket: a line, or a figure, and its settings.
function jacketTechsFor(text,figure){
 const open=jacketJapanese(text);
 return (figure?(open?jacketOpenFigures:jacketFigureTechs):open?[...jacketOpenClose,...jacketOpenReach]:[...jacketCloseTechs,...jacketReachTechs]).filter(t=>!jacketParts(text,t));
}
function jacketSettingsFor(text,tech){
 const japanese=jacketJapanese(text),divides=japanese?jacketOpenClose:jacketCloseTechs;
 return jacketOwnSettings[tech]||(!divides.includes(tech)?jacketReachSettings:japanese?jacketOpenSettings:jacketSettings);
}
// These set sign after sign on a grid, which parts the words of a longer title. The
// afterimages of 15 run into one another in a line of more than twelve, the slope of 11 and
// the trails of 1083 sooner, and the strip of 1454 has room for ten signs. The beam of 1394
// joins two words with a third; of more the order is lost.
const jacketGrids=new Set([46,84,478,1332,1427,1471,1473,1516]);
const jacketLongest={11:6,15:12,1083:text=>jacketJapanese(text)?6:12,1454:10,1394:text=>!jacketJapanese(text)&&text.trim().split(/\s+/).length>3?0:Infinity};
const jacketParts=(text,tech)=>{const most=jacketLongest[tech]??(jacketGrids.has(tech)?8:Infinity);return Array.from(text||'').length>(typeof most==='function'?most(text):most)};
// These print words or figures of their own, or change the title: a key of
// pictograms, the ranks of a sumo sheet, a calendar, a postcard, a rebus, clocks,
// shares and frequencies, a page number, a numbered note, and two forms of one word. Most
// await a subtitle written for them. Beside a jacket it is the artist, set apart.
const jacketForeign=new Set([125,508,1234,1408,1409,1410,1429,1430,1431,1438,1439,1440,1444,1445,1446,1450,1451,1452,1453,1454,1455,1474,1475,1476,1490,1495,1496,1497,1501,1504,1505,1506,1510,1519,1520,1521,1522,1523,1524]);
// These show a time. With the length of the song and where it stands they tell
// it truly and come up as well; without it they would show a time of nothing.
const jacketClocks=[1453,1454,1455,1474,1476];
// With them two pages which go on with the song and name no time.
const songClocks=[...jacketClocks,1559,1562];
// These open one sign of the title as large as the page. A kanji carries that; a kana, or the r
// of a word, says nothing, so such titles stay away. The sign is chosen with a, in percent.
const jacketOpens=new Set([1511,1512,1513,1514,1515]);
function jacketOpened(text){
 const signs=Array.from(text||'').filter(v=>v.trim()),n=signs.length;
 return n<2||n>8?[]:signs.flatMap((v,i)=>/\p{Script=Han}/u.test(v)&&v!=='々'?[Math.round((i+.5)/n*100)]:[]);
}
// Labels and leaves in flat colour, with words in the colour of the page, which are holes to what lies
// under them: no picture goes there. In a strip over or under a
// row of pictures those with one large sign are too flat, and the trails of 1083 are cut off.
const jacketPanels=new Set([1453,1454,1455,...jacketOpens]);
const jacketStrips=new Set(['center','slip','row','steps','chips','stair','corners']);
// Light itself: on a middle or pale ground it has nothing to shine in.
const jacketGlows=new Set([1441,1442,1443,1447,1448,1449,1552,1555]);
const jacketReads=(text,tech)=>!jacketForeign.has(tech)&&!jacketParts(text,tech)&&!(jacketJapanese(text)&&jacketClosed.has(tech))&&!(jacketOpens.has(tech)&&!jacketOpened(text).length);
// The grounds of a page: see jacket-grounds.js, where they are drawn.
const jacketGroundRows=[
 ['grain','紙肌','細かな紙の粒だけ。'],
 ['fold','折り目','折り畳んだ紙の、わずかな面の明暗。'],
 ['window','窓明かり','窓から差す斜めの光。'],
 ['glow','残光','絵の色が、絵の中と同じ位置から紙へ染み出す。'],
 ['dusk','濃淡','絵の側から題字の側へ、色相がゆっくり移る。'],
 ['plane','二面','絵の縁を境に、紙を二つの面に分ける。'],
 ['band','帯','絵の高さの帯が、紙面を横切る。'],
 ['sun','円','絵の角か中心を通る、大きな円がひとつ。'],
 ['slant','対角','絵の角から紙の角へ、一本の斜線で分ける。'],
 ['steps','階調','絵の縁から離れるほど幅と濃さが変わる段。'],
 ['stripe','縞','ジャケットの色の面積比を、縞の幅に写す。'],
 ['echo','輪郭','絵の輪郭が、間隔を広げながら外へ響く。'],
 ['orbit','軌道','絵の中心を軸に、外接円から始まる細い円。'],
 ['marks','見当','絵の寸法で割った格子の、交点の十字だけ。'],
 ['staff','罫','絵の高さを等分した細い罫。'],
 ['dots','網点','紙の端から題字へ向けて消えていく網点。'],
 ['tiles','積木','絵の半分の大きさの、四分円の列。'],
 ['cast','長い影','絵が紙に落とす、長く柔らかい影。'],
 ['shelf','卓上','絵が立つ面と、足元の影。']
];
// The jacket as a print in the paper: see jacket-veils.js, where they are drawn.
// None comes up any more: embossed, in coarse dots or lines, cut off where the
// square ends, they were ugly. They stay for the links which carry them.
const jacketVeilRows=[
 ['mono','単色刷り','ジャケットの色ひとつで、絵の濃淡を刷る。'],
 ['dots','網点','大きな点の大小で絵を描く。'],
 ['lines','彫刻線','紙幣のように、線の太さで絵を描く。'],
 ['twice','二版ずらし','二色の版を、わずかにずらして重ねる。'],
 ['relief','すき入れ','色を使わず、紙の厚みだけで絵を見せる。'],
 ['sheet','並べ刷り','絵全体を二列か三列に並べて刷る。']
];
// The jacket as the material of a background: see jacket-drops.js.
const jacketDropRows=[
 ['blur','大きなぼけ','絵の色だけが、大きくにじむ。'],
 ['close','寄り','絵の一部に近づき、焦点を外す。'],
 ['full','二色写真','絵を紙面いっぱいに、ジャケットの二色で刷る。'],
 ['fade','溶け込み','絵が紙面の端から紙へ溶ける。'],
 ['pan','流し撮り','カメラを振ったように、色が一方向へ流れる。'],
 ['zoom','ズームの残像','露光の途中で近づいたように、色がジャケットから放射状に流れる。'],
 ['spin','回転の残像','盤が回るように、色がジャケットを中心に弧を描く。'],
 ['marble','墨流し','水に浮かべた絵の具のように、絵がゆるく流れて混じる。'],
 ['stretch','引き伸ばし','絵の途中の一列が、字の側へ端まで引き伸ばされる。'],
 ['double','二重露光','全体と寄りを、ジャケットの二色で重ねて刷る。']
];
const jacketDropIds=new Set(jacketDropRows.map(r=>'drop-'+r[0]));
// Mere colour goes behind every plan which has no planes of its own. Where the
// picture can still be made out, it would stand twice beside a large jacket, and
// only solid lettering is read on it. Drawn out, bent or made to stream, a picture looks
// worked over: 'stretch', 'marble', 'pan', 'zoom' and 'spin' stay for the links which
// carry them.
const jacketDropsOf=(id,tech)=>['type','split','mat'].includes(id)||jacketWindows.has(id)||id!=='veil'&&jacketPanels.has(tech)?[]:['drop-blur','drop-close',...(jacketOverTechs.has(tech)?{veil:['drop-full','drop-fade','drop-double'],stamp:['drop-full','drop-fade','drop-double'],plate:['drop-fade','drop-double']}[id]||[]:[])];
// The title printed with the jacket, 'type.137.600~print': its letters are the only place where
// the picture is seen. They have to be wide and close, or too little of it is left.
const jacketPrints=new Set([1311,1316,1317,1333,1334,1335,1359,1363,1369,1370,1371,1394,1395,1426,1427,1428,1489,1545]);
const jacketPrinted=state=>jacketLayoutParse(state?.jacketLayout)?.paper==='print';
const jacketVeilIds=new Set(jacketVeilRows.map(r=>'veil-'+r[0]));
// Letters which fade, by themselves or in the echo of a setting, mix with a print,
// and so does one which takes the hue of the print itself.
const jacketVeilFades=new Set([1186,1357,1466,'editorial-echo']);
// What comes up by itself beside a jacket is light, paper and shadow. Planes,
// stripes, lines and dots have nothing to do with the picture and cross the type;
// they stay for the links which carry them.
const jacketGroundsOf=id=>{
 if(jacketWindows.has(id))return [];
 const quiet=['grain','fold','window','glow','dusk'],more={chips:['grain','fold','window'],plate:[...quiet,'cast','shelf'],center:[...quiet,'cast','shelf'],stamp:[...quiet,'cast'],steps:[...quiet,'shelf']}[id]||quiet;
 return more.map(v=>'ground-'+v);
};
const jacketGroundIds=new Set(jacketGroundRows.map(r=>'ground-'+r[0]));
const jacketSuits=(id,tech)=>!id||!jacketLeftOut.has(tech)&&!artCoverTechs.has(tech)&&(!jacketOverLayouts.has(id)||jacketOverTechs.has(tech))&&!(id==='veil'&&jacketVeilFades.has(tech))
 &&(id!=='initial'||jacketLevel.has(tech))&&(id!=='curtain'||jacketLines.has(tech)||jacketOverTechs.has(tech))&&!(jacketStrips.has(id)&&(tech===1083||tech===1453||jacketOpens.has(tech)));
// Ornaments: the title once more, see jacket-ornaments.js. aim: how far one stands out from
// the ground, as a contrast; the title itself has five and more. For the letters a technique
// has the ranges its two settings are drawn from, for the page the settings themselves.
const jacketOrnaments={
 wrap:{name:'まとう',letters:true,aim:1.7,techs:{1081:[[36,48],[50,60]],1022:[[40,60],[45,60]],374:[[60,80],[50,70]],146:[[50,70],[60,80]],77:[[35,55],[40,60]]}},
 mirror:{name:'映り込み',letters:true,aim:2.1,techs:{1057:[[40,60],[22,36]],651:[[40,60],[40,60]],276:[[6,13],[20,40]]}},
 turn:{name:'ほどける',letters:true,aim:3,techs:{1022:[[45,60],[45,60]],77:[[45,60],[40,60]],115:[[45,60],[40,60]]}},
 field:{name:'巨大',aim:1.32,techs:{79:[50,50],1057:[50,50],1062:[50,50]}},
 orbit:{name:'囲む',aim:1.75,techs:{777:[50,50],661:[50,50]}},
 crest:{name:'紋',aim:2.4,techs:{738:[50,50],391:[50,50],778:[50,50]}}
};
// An ornament for the page goes with a quiet line of type, clear letters without a trail or a
// halo of their own, not with a figure or a composition, and not with a setting which says the title over and over by itself. It needs a place free of planes.
const jacketLines=new Set([13,14,39,82,90,98,147,192,232,282,286,298,438,504,1064,1065,1126,1133,1136,1137,1138,1154,1180,1206,1208,1235]);
// Of these, the ones which stand on a straight line: beside one very large sign any other form is too much.
const jacketLevel=new Set([13,39,82,90,147,298,504,1126,1136,1137]);
const jacketOrnamentPlans={field:['type','plate','center','stamp','sleeve','column','stair','corners','rules','veil'],orbit:['center'],crest:['type','plate','center','stamp','sleeve','half','mat','stair','veil']};
const jacketOrnamentSettings=new Set(['editorial-echo','editorial-overlay']);
// A title which comes apart halfway has to be short enough to be guessed.
const jacketTurns=text=>Array.from(text||'').length>=3&&Array.from(text).length<=(jacketJapanese(text)?9:18);
// Whether a whole state may stand beside its jacket.
function jacketStands(state){
 const place=jacketLayoutParse(state.jacketLayout);if(!place)return true;
 return jacketOrnaments[jacketOrnamentOf(state)?.kind]?.letters?place.id!=='cross'&&!jacketWindows.has(place.id):jacketSuits(place.id,state.tech);
}
function jacketOrnamentOf(state){
 const o=jacketLayoutParse(state?.jacketLayout)?.ornament;if(!o)return null;
 return (jacketOrnaments[o.kind].letters?o.tech===state.tech&&state.layout==='original'&&state.typography==='original':jacketLines.has(state.tech))?o:null;
}
// Jackets are often small files. These plans live from a large picture and come
// up by themselves only when the file, in pixels along its longer side, has it.
const jacketNeeds={half:850,cross:560,slip:400,plate:240,center:240,sleeve:240,steps:240,split:400,mat:240,chips:400,stair:240,rules:400,initial:400};
// A still of 16:9 and an upright poster or book have plans of their own under the
// same names. They fill a page in another way, and no record has such a shape.
const jacketShapedNeeds={half:900,cross:900,slip:700,plate:480,center:480,steps:480,split:700,mat:480,chips:640,stair:480,rules:640,initial:400};
// These are drawn by one rule for both shapes.
const jacketAnyShape=new Set(['type','curtain','initial','split','mat','chips','column','stair','corners','rules']);
const jacketFits=(id,side,ratio=1)=>!(ratio!==1&&id==='sleeve')&&(!side||side>=((ratio!==1?jacketShapedNeeds:jacketNeeds)[id]||0));
const jacketRatioOf=(w,h)=>w/h>=1.25&&w/h<=2.6||w/h>=.5&&w/h<=.84?w/h:1;
// 'plate.137.600': the plan, the number from which its variation is drawn, and
// the pixels of the file, 'plate.137.1280x720', width first, when it is not a
// square. With them a link repeats the page without the picture. A pattern of the
// paper may follow: 'plate.137.600~rings', and last an ornament and its technique:
// 'plate.137.600~ground-grain~field.1057'. '.n' after it keeps the ornament clear of the
// name of the artist; links from before it was there stay as they were.
function jacketLayoutParse(token){
 const [,id,n,side,high,paper,kind,tech,clear]=/^([a-z]+)\.(\d{1,3})(?:\.(\d{1,4})(?:x(\d{1,4}))?)?(?:~([a-z-]{1,24}))?(?:~([a-z]{1,12})\.(\d{1,4})(\.n)?)?$/.exec(token||'')||[];
 return jacketLayoutIds.includes(id)?{id,seed:+n,side:Math.max(+side||0,+high||0),ratio:+high?jacketRatioOf(+side,+high):1,paper:paper||'',ornament:jacketOrnaments[kind]?.techs[tech]?{kind,tech:+tech,clear:!!clear}:null}:null;
}
// Coordinates are in pixels of a page w × h; pictures have the given ratio of
// width to height, 1 or that of a still or a poster. over: type
// may touch a picture, and types are the places it can take; the calmest part
// of the picture wins. pixels: longer side of the file, 0 for any size.
function jacketPlan(id,seed,w,h,pixels=0,ratio=1){
 const r=k=>{const x=Math.sin(seed*12.9898+k*78.233+1)*43758.5453;return x-Math.floor(x)};
 const pick=(k,...list)=>list[Math.floor(r(k)*list.length)];
 const wide=w>h*1.12,tall=h>w*1.12,u=Math.min(w,h),m=u*.075,cap=Math.max(u*.03,Math.sqrt(w*h)*.021),flip=r(1)<.5;
 // No pixel of the file grows beyond one point of a 1600 × 1000 screen showing
 // the page. This is a share of the page, so an export keeps the arrangement.
 const limit=pixels?Math.max(u*.2,pixels*Math.max(w/1600,h/1000))*Math.min(1,ratio):Infinity,fit=s=>Math.min(s,limit);
 const box=(x,y,bw,bh)=>({x,y,w:bw,h:bh}),pic=(x,y,size)=>({x,y,w:size,h:size/ratio});
 const mirror=b=>({...b,x:w-b.x-b.w}),side=b=>flip?mirror(b):b;
 const note=(x,y,o={})=>({x,y,size:cap,align:'left',max:w*.4,...o});
 // A caption on the picture's near edge follows it to the other side.
 const sideNote=n=>flip?{...n,x:w-n.x,align:n.align==='left'?'right':'left'}:n;
 // Type beside a small picture takes half the height of the page all the same.
 const beside=(y,s,air)=>{const size=Math.max(s+air*2,h*.5);return [Math.max(m*.4,Math.min(h-m*.4-size,y+s/2-size/2)),size]};
 const flat=w>h*1.12,up=ratio<1;
 let plan;
 switch(ratio!==1&&!jacketAnyShape.has(id)?'shaped-'+(id==='sleeve'?'plate':id):id){
 case 'half':
  if(w>h*1.25){
   const s=fit(w>h*1.5?h:w*.58),top=r(2)<.5;
   plan={pictures:[side(pic(0,top?0:h-s,s))],type:side(box(s,0,w-s,h-m-cap*1.6)),caption:sideNote(note(w-m*.8,h-m*.8,{align:'right',max:w-s-m*1.6}))};
  }else if(h>w*1.5){
   const s=fit(w),top=r(2)<.5;
   plan={pictures:[side(pic(0,top?0:h-s,s))],type:box(0,top?s:m*.3+cap*2,w,h-s-cap*2-m*.5),caption:note(m*.8,top?h-m*.7:m*.7+cap,{max:w*.84})};
  }else{
   // Near a square page: in a corner, with the type across the rest.
   const s=fit(Math.min(w*(tall?.76:.6),h*.6)),top=r(2)<.5;
   plan={pictures:[side(pic(0,top?0:h-s,s))],type:box(0,top?s:0,w,h-s),caption:tall?note(m*.8,top?h-m*.7:m*.7+cap,{max:w*.84}):sideNote(note(s+m*.4,top?s-m*.1:h-m*.6,{max:w-s-m}))};
  }
  break;
 case 'plate':
  if(!tall){
   const s=fit(Math.min(h*pick(2,.52,.6,.68),w*.42)),x=m*1.3,y=pick(3,(h-s)/2-cap,(h-s)/2-cap,h-s-m*1.3-cap*1.8),[ty,th]=beside(y,s,m*.4);
   plan={pictures:[side(pic(x,y,s))],type:side(box(x+s+m*.5,ty,w-x-s-m*1.1,th)),caption:sideNote(note(x,y+s+cap*1.9,{max:s}))};
  }else{
   const s=fit(w*pick(2,.5,.6,.7)),x=pick(3,m*1.1,w-s-m*1.1,(w-s)/2),y=m*1.3;
   plan={pictures:[pic(x,y,s)],type:box(m*.5,y+s+cap*3,w-m,h-y-s-cap*3-m*.8),caption:note(x,y+s+cap*1.9,{max:s})};
  }
  break;
 case 'stamp':{
  const s=fit(u*pick(2,.17,.21,.25)),low=r(3)<.7,x=m,y=low?h-m-s:m;
  plan={pictures:[side(pic(x,y,s))],type:box(m*.3,low?m*.4:y+s+m*.3,w-m*.6,h-s-m*1.9),caption:sideNote(note(x+s+m*.45,low?h-m:y+cap*.8,{max:w*.5}))};
  break}
 case 'center':{
  const s=fit(tall?Math.min(w*pick(2,.6,.7),h*.46):h*pick(2,.46,.54)),x=(w-s)/2,low=flip,y=low?h-m*1.1-cap*2-s:m;
  plan={pictures:[pic(x,y,s)],type:low?box(m*.5,m*.4,w-m,y-m*.8):box(m*.5,y+s+cap*3,w-m,h-y-s-cap*3-m*.5),caption:note(x,y+s+cap*1.9,{max:s})};
  break}
 case 'cross':{
  const share=pick(2,.7,.82,1),s=fit(u*(tall?Math.min(1,share+.06):share)),part=s<u*.99?Math.min(share,.82):1,room=(w-s)/2,x=pick(3,room,part<1?m:0,w-s-(part<1?m:0)),y=tall?(part<1?h*.1:pick(5,0,(h-s)*.4)):part<1?(h-s)*.36:0;
  plan={over:true,pictures:[pic(tall&&part<1?room:Math.max(0,Math.min(w-s,x)),y,s)],caption:note(m,h-m*(tall?1:.7),{max:w*.45}),
   types:tall?[0,.3,.62,.8].map(at=>box(0,Math.min(h*.6,Math.max(m*.3,y+s*at-m*.3)),w,h*.34)):[.03,.2,.38].map(at=>box(m*.3,h*at,w-m*.6,h*.5))};
  break}
 case 'slip':
  if(!tall){
   const s=fit(Math.min(h*pick(2,.7,.8),w*.52)),x=Math.max(m*pick(3,1.1,1.8),(w*.5-s)/2),y=(h-s)/2,px=x+s,pw=Math.min(w-m-px,w*.5),ph=h*pick(4,.34,.44),py=pick(5,y+s-ph,y);
   plan={pictures:[side(pic(x,y,s))],slip:side(box(px,py,pw,ph)),type:side(box(px,py,pw,ph-cap*2)),caption:sideNote(note(px+m*.5,py+ph-cap*1.1,{max:pw-m}))};
  }else{
   const s=fit(Math.min(w*pick(2,.76,.86),h*.56)),x=pick(3,m*.8,w-s-m*.8),y=m*1.2,pw=Math.max(w*.6,s*pick(4,.84,1)),ph=h*.28,px=x<w-s-x?x:x+s-pw,py=y+s;
   plan={pictures:[pic(x,y,s)],slip:box(px,py,pw,ph),type:box(px,py,pw,ph-cap*2),caption:note(px+m*.5,py+ph-cap*1.1,{max:pw-m})};
  }
  break;
 case 'sleeve':
  // The record stands half out of its sleeve, towards the type.
  if(!tall){
   const s=fit(Math.min(h*pick(2,.58,.68),w*.35)),x=m*1.2,y=(h-s)/2-cap,edge=x+s*1.47,[ty,th]=beside(y,s,m*.3);
   plan={pictures:[side(pic(x,y,s))],disc:{x:flip?w-x-s:x+s,y:y+s/2,r:s*.47},type:side(box(edge+m*.3,ty,w-edge-m*.8,th)),caption:sideNote(note(x,y+s+cap*1.9,{max:s}))};
  }else{
   const s=fit(Math.min(w*.56,h*.46)),x=m,y=m*1.2;
   plan={pictures:[side(pic(x,y,s))],disc:{x:flip?w-x-s:x+s,y:y+s/2,r:s*.47},type:box(m*.4,y+s+cap*3,w-m*.8,h-y-s-cap*3-m*.8),caption:sideNote(note(x,y+s+cap*1.9,{max:s}))};
  }
  break;
 case 'row':{
  const gap=m*pick(2,.3,.5,.8),n=Math.max(3,Math.min(8,Math.round(w/h*2.6)),Math.ceil((w-m*2+gap)/(limit+gap))),s=(w-m*2-gap*(n-1))/n,low=r(3)<.5,y=low?h-m-cap*2.1-s:m;
  plan={pictures:Array.from({length:n},(_,i)=>pic(m+i*(s+gap),y,s)),
   type:low?box(m*.3,m*.2,w-m*.6,y-m*.5):box(m*.3,y+s+cap*2.6,w-m*.6,h-y-s-cap*2.6-m*.3),caption:note(m,y+s+cap*1.9,{max:w*.6})};
  break}
 case 'veil':{
  // Alone, or with the whole jacket small in a corner.
  const s=fit(u*pick(2,0,.2,.24)),x=m,y=h-m-s;
  plan={over:true,veil:true,pictures:s?[side(pic(x,y,s))]:[],types:[box(m*.3,m*.4,w-m*.6,h-Math.max(s,cap*1.6)-m*1.9)],caption:s?sideNote(note(x+s+m*.45,h-m,{max:w*.5})):note(m,h-m*.8,{max:w*.6})};
  break}
 case 'type':
  plan={pictures:[],type:box(m*.7,m*.7,w-m*1.4,h-m*2.2-cap*1.6),caption:sideNote(note(m,h-m*.9,{max:w*.6}))};
  break;
 case 'curtain':{
  // falls: from edge to edge, its lines upright; else at one side, its lines level.
  const part=pick(2,.3,.4,.52),low=r(4)<.7,foot=h-m*.9;
  if(wide&&(w>h*2.2||r(3)<.5)){const s=w*part*.86;plan={pictures:[],curtain:side(box(0,0,s,h)),type:side(box(s+m*.7,m*.7,w-s-m*1.4,foot-m*1.4-cap*1.4)),caption:sideNote(note(s+m,foot,{max:w-s-m*2}))}}
  else{const s=h*part*(tall?1.1:1),top=low?0:s;plan={pictures:[],curtain:{...box(0,low?h-s:0,w,s),falls:true},type:box(m*.7,top+m*.6,w-m*1.4,h-s-m*1.9-cap*1.4),caption:sideNote(note(m,top+h-s-m*.75,{max:w*.6}))}}
  break}
 case 'initial':{
  // far: the sign keeps to the outer edge, whatever its width.
  if(wide){
   const s=h-m*1.7,bw=Math.min(s*1.02,w*.54),b=side(box(m*.9,m*.85,bw,s)),left=m*.9+bw+m*.5,at=pick(2,.16,.34,.46);
   plan={pictures:[],initial:{...b,far:flip},type:side(box(left,h*at,w-left-m*.7,h*.36)),caption:sideNote(note(w-m*.9,h-m*.9,{align:'right',max:w-left-m}))};
  }else{
   const bw=w-m*1.8,s=Math.min(bw,h*(tall?.6:.58)),top=m*.9+s+m*.5;
   plan={pictures:[],initial:{...box(m*.9,m*.9,bw,s),far:flip},type:box(m*.6,top,w-m*1.2,Math.min(h*.3,h-top-m*1.5-cap*1.3)),caption:sideNote(note(m*.9,h-m*.9,{max:w*.7}))};
  }
  break}
 case 'steps':{
  const gap=m*.35,s=fit(Math.min((w-m*2-gap*2)/2,h*(tall?.5:.46))),sizes=[s,s*.618,s*.382],foot=h-m-cap*2.1;let x=m;
  plan={pictures:sizes.map(v=>{const p=pic(x,foot-v,v);x+=v+gap;return side(p)}),type:box(m*.3,m*.3,w-m*.6,foot-s-m*.7),caption:sideNote(note(m,foot+cap*1.9,{max:w*.6}))};
  break}
 // Here a picture is s wide and p high, whatever its shape.
 case 'split':
  if(flat){
   const s=fit(Math.min(h*(up?pick(2,.68,.76):pick(2,.5,.58,.64))*ratio,w*(ratio>1?.44:.4))),p=s/ratio,x=Math.max(m*.9,w*.17-s*.1),y=pick(3,(h-p)/2,(h-p)/2,m*1.3,h-p-m*1.3),b=x+s*pick(4,.5,.62),left=x+s+m*.4;
   plan={fields:[side(box(0,0,b,h))],pictures:[side(pic(x,y,s))],type:side(box(left,m*.6,w-left-m*.5,h-m*1.9-cap*1.6)),caption:sideNote(note(left+m*.3,h-m*.9,{max:w-left-m}))};
  }else{
   const s=fit(Math.min(w*(ratio>1?.84:pick(2,.58,.66)),h*.48*ratio)),p=s/ratio,x=pick(3,(w-s)/2,m*1.1,w-s-m*1.1),y=m*1.2,b=y+p*pick(4,.5,.62),low=y+p+m*.3,over=r(5)<.35;
   plan={fields:[box(0,0,w,b)],pictures:[pic(x,y,s)],type:box(m*.4,low,w-m*.8,h-low-m*.9-cap*1.9),caption:note(m,h-m*.9,{max:w*.8})};
   // Upside down: the coloured half below, the type above it.
   if(over){const turn=b=>({...b,y:h-b.y-b.h});plan={fields:plan.fields.map(turn),pictures:plan.pictures.map(turn),type:turn(plan.type),caption:{...plan.caption,y:m*.9+cap*.8}}}
  }
  break;
 case 'mat':{
  const f=u*pick(2,.05,.08,.11);
  if(flat){
   const s=fit(Math.min((h*.84-f*2)*ratio*pick(3,.86,1),w*.5-f*2)),p=s/ratio,mw=s+f*2,mh=p+f*2.3,x=m,y=(h-mh)/2-cap*.9,left=x+mw+m*.5,[ty,th]=beside(y,mh,m*.2);
   plan={fields:[side(box(x,y,mw,mh))],pictures:[side(pic(x+f,y+f,s))],type:side(box(left,ty,w-left-m*.6,th)),caption:sideNote(note(x,y+mh+cap*1.8,{max:mw}))};
  }else{
   const s=fit(Math.min(w-m*2-f*2,h*(tall?.44:.4)*ratio)),p=s/ratio,mw=w-m*2,mh=p+f*2.3,y=m,top=y+mh+cap*2.8;
   plan={fields:[box(m,y,mw,mh)],pictures:[pic((w-s)/2,y+f,s)],type:box(m*.5,top,w-m,h-top-m*.4),caption:note(m,y+mh+cap*1.8,{max:mw})};
  }
  break}
 case 'chips':{
  // The colours run from the picture to the far edge, the most frequent first.
  const s=fit(Math.min(h*(up?pick(2,.5,.56):pick(2,.4,.46))*ratio,w*(ratio>1?.66:.6))),p=s/ratio,low=r(3)<.5,y=low?h-p:0,rest=w-s;let x=s;
  plan={pictures:[side(pic(0,y,s))],chips:[.38,.26,.17,.12,.07].map(q=>{const c=box(x,y,rest*q,p);x+=c.w;return side(c)}),
   type:low?box(m*.4,m*.4,w-m*.8,y-m*.5-cap*2.6):box(m*.4,p+cap*2.9,w-m*.8,h-p-cap*2.9-m*.5),caption:sideNote(note(m,low?y-cap*1.1:p+cap*1.9,{max:w*.7}))};
  break}
 case 'column':{
  const gap=m*pick(2,.25,.45,.7),room=h-m*2+gap,aim=Math.min(h*.29,w*(ratio>1?.4:.3)/ratio,limit/ratio);
  let n=Math.max(2,Math.min(9,Math.round(room/(aim+gap))));while((room/n-gap)*ratio>Math.min(w*.46,limit)&&n<14)n++;
  const p=room/n-gap,s=p*ratio,left=m+s+m*.5;
  plan={pictures:Array.from({length:n},(_,i)=>side(pic(m,m+i*(p+gap),s))),type:side(box(left,m*.6,w-left-m*.5,h-m*1.7-cap*1.8)),caption:sideNote(note(left+m*.2,h-m,{max:w-left-m}))};
  break}
 case 'stair':{
  const n=3,s=fit(tall?Math.min((w-m*2)/n,h*.56/n*ratio):Math.min((h-m*2)/n*ratio,w*(flat?.24:.22))),p=s/ratio,y=h-m-p*n,left=m+s*2;
  plan={pictures:Array.from({length:n},(_,i)=>side(pic(m+i*s,y+i*p,s))),
   type:tall?box(m*.4,m*.5,w-m*.8,y-m*.8):side(box(left+m*.2,m*.5,w-left-m*.7,h-p-m*1.8)),caption:sideNote(note(m,h-m,{max:s*2-m*.3}))};
  break}
 case 'corners':{
  const s=fit(u*(up?pick(2,.13,.16):ratio>1?h>w*2?.22:pick(2,.24,.3):pick(2,.15,.19))),p=s/ratio,x=w-m-s,y=h-m-p;
  plan={pictures:[pic(m,m,s),pic(x,m,s),pic(m,y,s),pic(x,y,s)],type:box(m*.4,m*1.4+p,w-m*.8,h-p*2-m*2.8),caption:note(m*1.4+s,h-m,{max:w-s*2-m*2.8})};
  break}
 case 'rules':
  if(flat){
   const s=fit(Math.min(h*(up?pick(2,.66,.74):pick(2,.5,.58,.66))*ratio,w*(ratio>1?.52:.44))),p=s/ratio,x=m*pick(4,1,1.8),low=p<h*.36,top=!low&&r(3)<.35,y=top?m*1.9:h-m*1.4-p;
   plan={pictures:[side(pic(x,y,s))],lines:[[0,y,w,y],[0,y+p,w,y+p],...[x,x+s].map(v=>flip?w-v:v).map(v=>[v,0,v,h])],
    type:side(low?box(x+s+m*.3,m*.5,w-x-s-m*.7,y-m*.6-cap*2.4):box(x+s+m*.3,y+m*.15,w-x-s-m*.7,p-m*.3)),caption:sideNote(note(x+s+m*.45,top?y+p+cap*1.7:y-cap*.9,{max:w-x-s-m}))};
  }else{
   const s=fit(Math.min(w*(ratio>1?.84:pick(2,.56,.68)),h*.46*ratio)),p=s/ratio,x=pick(3,m,w-m-s),y=m*1.5,foot=y+p;
   plan={pictures:[pic(x,y,s)],lines:[[0,y,w,y],[0,foot,w,foot],[x,0,x,foot],[x+s,0,x+s,foot],[0,h-m*.9-cap*1.9,w,h-m*.9-cap*1.9]],
    type:box(m*.4,foot+m*.2,w-m*.8,h-m*1.3-cap*1.9-foot),caption:note(m,h-m*.8,{max:w*.8})};
  }
  break;
 // The same decisions for a wide still and for an upright poster (up), which
 // stands beside the type as high as the page allows. A still on an upright page it runs from edge to
 // edge; on a wide one the type has the strip under or over it, or its side.
 case 'shaped-half':{
  const s=fit(up?Math.min(w*(flat?.6:.72),h*(flat?1:tall?.64:.62)*ratio):flat?Math.min(w*pick(2,.6,.68),h*.6*ratio):Math.min(w,h*.7*ratio)),p=s/ratio,top=r(3)<.5,picture=side(pic(0,top?0:h-p,s));
  if(flat&&w-s>w*.45)plan={pictures:[picture],type:side(box(s,0,w-s,h-m-cap*1.6)),caption:sideNote(note(w-m*.8,h-m*.8,{align:'right',max:w-s-m*1.6}))};
  else plan={pictures:[picture],type:box(0,top?p:0,w,h-p),caption:flat||up&&w-s>w*.34?sideNote(note(s+m*.4,top?p-m*.1:h-m*.6,{max:w-s-m})):note(m*.8,top?h-m*.7:m*.7+cap,{max:w*.84})};
  break}
 case 'shaped-plate':
  if(flat){
   const s=fit(Math.min(w*pick(2,.46,.5,.54),h*(up?pick(4,.7,.78):.66)*ratio)),p=s/ratio,x=m*1.3,y=pick(3,(h-p)/2-cap,(h-p)/2-cap,h-p-m*1.3-cap*1.8),[ty,th]=beside(y,p,m*.4);
   plan={pictures:[side(pic(x,y,s))],type:side(box(x+s+m*.5,ty,w-x-s-m*1.1,th)),caption:sideNote(note(x,y+p+cap*1.9,{max:Math.max(s,cap*8)}))};
  }else{
   const s=fit(Math.min(w*pick(2,.7,.78,.84),h*.56*ratio)),p=s/ratio,x=pick(3,m*1.1,w-s-m*1.1,(w-s)/2),y=m*1.3;
   plan={pictures:[pic(x,y,s)],type:box(m*.5,y+p+cap*3,w-m,h-y-p-cap*3-m*.8),caption:note(x,y+p+cap*1.9,{max:Math.max(s,cap*8)})};
  }
  break;
 case 'shaped-center':{
  const s=fit(Math.min(w*(flat?pick(2,.5,.56):.8),h*pick(4,.44,.5)*ratio)),p=s/ratio,x=(w-s)/2,low=flip,y=low?h-m*1.1-cap*2-p:m;
  plan={pictures:[pic(x,y,s)],type:low?box(m*.5,m*.4,w-m,y-m*.8):box(m*.5,y+p+cap*3,w-m,h-y-p-cap*3-m*.5),caption:note(x,y+p+cap*1.9,{max:Math.max(s,cap*8)})};
  break}
 case 'shaped-stamp':{
  const s=fit(u*(up?pick(2,.15,.18,.22):pick(2,.28,.34,.4))),p=s/ratio,low=r(3)<.7,x=m,y=low?h-m-p:m;
  plan={pictures:[side(pic(x,y,s))],type:box(m*.3,low?m*.4:y+p+m*.3,w-m*.6,h-p-m*1.9),caption:sideNote(note(x+s+m*.45,low?h-m:y+cap*.8,{max:w*.5}))};
  break}
 case 'shaped-cross':{
  const share=pick(2,.74,.86,1),whole=Math.min(w,h*ratio),s=fit(whole*share),p=s/ratio,full=s>whole*.99,room=(w-s)/2,x=full?room:pick(3,room,Math.min(m,room),w-s-Math.min(m,room)),y=tall?(full?pick(5,0,(h-p)*.4):h*.12):(h-p)*(full?.5:.36);
  plan={over:true,pictures:[pic(x,y,s)],caption:note(m,h-m*(tall?1:.7),{max:w*.45}),
   types:tall?[-.2,.2,.55,.8].map(at=>box(0,Math.min(h*.6,Math.max(m*.3,y+p*at-m*.3)),w,h*.34)):[.03,.2,.38].map(at=>box(m*.3,h*at,w-m*.6,h*.5))};
  break}
 case 'shaped-slip':
  if(flat){
   const s=fit(Math.min(w*pick(2,.54,.6),h*.76*ratio)),p=s/ratio,x=Math.max(m*1.1,(w*.5-s)/2),y=(h-p)/2,px=x+s,pw=Math.min(w-m-px,w*.5),ph=h*pick(4,.34,.44),py=pick(5,Math.max(m,y+p-ph),y);
   plan={pictures:[side(pic(x,y,s))],slip:side(box(px,py,pw,ph)),type:side(box(px,py,pw,ph-cap*2)),caption:sideNote(note(px+m*.5,py+ph-cap*1.1,{max:pw-m}))};
  }else{
   const s=fit(Math.min(w*pick(2,.8,.88),h*.54*ratio)),p=s/ratio,x=pick(3,m*.8,w-s-m*.8),pw=Math.max(w*.6,s*pick(4,.7,1)),ph=h*(tall?.34:.3),y=Math.max(m*1.2,(h-p-ph)*.42),px=x<w-s-x?x:x+s-pw,py=y+p;
   plan={pictures:[pic(x,y,s)],slip:box(px,py,pw,ph),type:box(px,py,pw,ph-cap*2),caption:note(px+m*.5,py+ph-cap*1.1,{max:pw-m})};
  }
  break;
 case 'shaped-row':{
  const gap=m*pick(2,.2,.35,.5),n=Math.max(up?3:2,Math.min(up?10:6,Math.round(w/h*(up?pick(4,3,3.6):1.8))),up?Math.ceil((w-m*2+gap)/(h*.44*ratio+gap)):0,Math.ceil((w-m*2+gap)/(limit+gap))),s=(w-m*2-gap*(n-1))/n,p=s/ratio,low=r(3)<.5,y=low?h-m-cap*2.1-p:m;
  plan={pictures:Array.from({length:n},(_,i)=>pic(m+i*(s+gap),y,s)),
   type:low?box(m*.3,m*.2,w-m*.6,y-m*.5):box(m*.3,y+p+cap*2.6,w-m*.6,h-y-p-cap*2.6-m*.3),caption:note(m,y+p+cap*1.9,{max:w*.6})};
  break}
 case 'shaped-veil':{
  const s=fit(u*(up?pick(2,0,.15,.18):pick(2,0,.3,.38))),x=m,y=h-m-s/ratio;
  plan={over:true,veil:true,pictures:s?[side(pic(x,y,s))]:[],types:[box(m*.3,m*.4,w-m*.6,h-Math.max(s/ratio,cap*1.6)-m*1.9)],caption:s?sideNote(note(x+s+m*.45,h-m,{max:w*.5})):note(m,h-m*.8,{max:w*.6})};
  break}
 case 'shaped-steps':{
  const gap=m*.35,s=fit(Math.min((w-m*2-gap*2)/2,h*.46*ratio)),sizes=[s,s*.618,s*.382],foot=h-m-cap*2.1;let x=m;
  plan={pictures:sizes.map(v=>{const p=pic(x,foot-v/ratio,v);x+=v+gap;return side(p)}),type:box(m*.3,m*.3,w-m*.6,foot-s/ratio-m*.7),caption:sideNote(note(m,foot+cap*1.9,{max:w*.6}))};
  break}
 }
 // The caption keeps a line of its own, whatever the format: it ends before the
 // next picture, and the type gives way to it.
 const c=plan.caption,right=c.align==='right',air=c.size*.5;c.max=Math.min(c.max,right?c.x-m*.3:w-c.x-m*.3);
 if(!plan.over){
  const top=c.y-c.size-air,low=c.y+c.size*.2+air,level=b=>b.y<low&&b.y+b.h>top;
  for(const p of plan.slip?[]:plan.pictures)if(level(p)){
   if(!right&&p.x>=c.x)c.max=Math.min(c.max,p.x-c.x-air);if(right&&p.x+p.w<=c.x)c.max=Math.min(c.max,c.x-p.x-p.w-air);
  }
  const t=plan.type,from=right?c.x-c.max:c.x;
  if(level(t)&&t.x<from+c.max&&t.x+t.w>from){if(c.y>t.y+t.h/2)t.h=top-t.y;else{t.h-=low-t.y;t.y=low}}
 }
 return plan;
}
// Measured by the renderer in the type's own area: share of ink, and how far it
// reaches. Too faint, too small or a closed mass is passed over in Theater.
// A plain title is smaller than most techniques, and what is about it counts as well;
// a line from edge to edge is thin, and as large as it can be.
const jacketFaintest=q=>q.plain||q.width>=.7?.03:.045;
function jacketPageHolds(q){
 return !q||q.mass>=jacketFaintest(q)&&q.mass<=(q.plain?.7:.6)&&q.width*q.height>=.12&&(q.width>=.42&&q.height>=.16||q.width>=.18&&q.height>=.6);
}
// How much larger the type has to be to hold, when that is all it lacks and its area
// has the room; otherwise 0.
function jacketPageGrowth(q){
 if(!q?.mass||q.mass>=.3||jacketPageHolds(q))return 0;
 const k=Math.max(1.05,Math.sqrt(jacketFaintest(q)*1.25/q.mass),Math.sqrt(.13/Math.max(.001,q.width*q.height)));
 return k<=1.4&&q.width*k<=.94&&q.height*k<=.92?k:0;
}
// How much goes on in a part of the page: contrast between neighbours, on a
// small grid. All measures are shares of the page.
function jacketUnrest(page){
 const n=40,c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.canvas.width=c.canvas.height=n;
 c.imageSmoothingQuality='high';c.drawImage(page,0,0,n,n);const d=c.getImageData(0,0,n,n).data,at=v=>Math.max(0,Math.min(n-1,Math.round(v*n)));
 return (x,y,w,h)=>{
  let sum=0,count=0;
  for(let j=at(y);j<=at(y+h);j++)for(let i=at(x);i<=at(x+w);i++){
   let e=.4;for(const [u,v] of [[1,0],[0,1]])if(i+u<n&&j+v<n)for(let k=0;k<3;k++)e+=Math.abs(d[(j*n+i)*4+k]-d[((j+v)*n+i+u)*4+k])/255;
   sum+=Math.min(1.6,e);count++;
  }
  return sum/count;
 };
}
// The colours of a picture by their share, each clearly another than the ones
// before. A picture of few colours repeats them in other lightness.
function jacketOwnColours(image,count=5){
 const n=24,c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.canvas.width=c.canvas.height=n;c.imageSmoothingQuality='high';c.drawImage(image,0,0,n,n);
 const d=c.getImageData(0,0,n,n).data,bins=new Map();
 for(let i=0;i<d.length;i+=4){const k=(d[i]>>5)*64+(d[i+1]>>5)*8+(d[i+2]>>5),b=bins.get(k)||[0,0,0,0];b[0]++;for(let j=0;j<3;j++)b[j+1]+=d[i+j];bins.set(k,b)}
 const all=[...bins.values()].sort((a,b)=>b[0]-a[0]).map(b=>[1,2,3].map(j=>b[j]/b[0])),found=[];
 for(const far of [90,55,30])for(const v of all)if(found.length<count&&found.every(f=>Math.hypot(...f.map((x,j)=>x-v[j]))>=far))found.push(v);
 for(let i=0;found.length<count;i++){const v=found[i%found.length],to=i%2?0:255;found.push(v.map(x=>x+(to-x)*.3))}
 return found.map(v=>'rgb('+v.map(Math.round).join()+')');
}
// Of some tones the first on which the edge of the picture shows, else the best.
// sides: where they meet, of 'lrtb'.
function jacketEdgeTone(image,tones,sides='lrtb'){
 if(!image)return tones[0];
 const n=20,c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});c.canvas.width=c.canvas.height=n;c.drawImage(image,0,0,n,n);
 const d=c.getImageData(0,0,n,n).data,at={l:i=>i*n,r:i=>i*n+n-1,t:i=>i,b:i=>(n-1)*n+i},edge=[...sides].flatMap(k=>Array.from({length:n},(_,i)=>at[k](i)*4));
 const shown=tones.map(tone=>{const t=tone[0]==='#'?[1,3,5].map(i=>parseInt(tone.slice(i,i+2),16)):tone.match(/\d+/g).map(Number);return edge.filter(k=>Math.hypot(d[k]-t[0],d[k+1]-t[1],d[k+2]-t[2])>70).length/edge.length});
 const first=shown.findIndex(v=>v>=.85);return tones[first<0?shown.indexOf(Math.max(...shown)):first];
}
// image: any canvas source, or null for a plain block. It is shown as a whole:
// one of another shape stands inside the place which the plan gives it.
function drawJacketPictures(c,plan,image,{ink='#777777',bg='#eeeeee',accent=ink,tones=[accent,ink],line=ink}={}){
 if(plan.fields){c.fillStyle=jacketEdgeTone(image,tones);for(const f of plan.fields)c.fillRect(f.x,f.y,f.w,f.h)}
 // Whole pixels, so that no seam shows between two colours. The one beside the
 // picture is clearly not a part of it.
 if(plan.chips){
  let own=plan.chips.map((_,i)=>i%2?accent:ink);
  if(image){own=jacketOwnColours(image,plan.chips.length);const near=jacketEdgeTone(image,own,plan.chips[0].x<plan.pictures[0].x?'l':'r');own=[near,...own.filter(v=>v!==near)]}
  plan.chips.forEach((f,i)=>{const x=Math.floor(f.x),y=Math.floor(f.y);c.fillStyle=own[i];c.fillRect(x,y,Math.ceil(f.x+f.w)-x,Math.ceil(f.y+f.h)-y)});
 }
 if(plan.lines){c.save();c.strokeStyle=line;c.lineWidth=Math.max(.6,Math.min(c.canvas.width,c.canvas.height)*.0018);c.globalAlpha=.7;c.beginPath();for(const [x,y,u,v] of plan.lines){c.moveTo(x,y);c.lineTo(u,v)}c.stroke();c.restore()}
 if(plan.disc){
  const {x,y,r}=plan.disc,ring=(q,fill)=>{c.beginPath();c.arc(x,y,r*q,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}else c.stroke()};
  c.save();ring(1,ink);c.strokeStyle=bg;c.lineWidth=Math.max(.5,r*.004);
  for(let i=0;i<16;i++){c.globalAlpha=i%5===4?.5:.16;ring(.43+.53*i/15)}
  c.globalAlpha=1;ring(.34,accent);ring(.035,bg);c.restore();
 }
 if(plan.veil){
  const {width:pw,height:ph}=c.canvas;
  c.save();c.globalAlpha=.24;c.imageSmoothingQuality='high';
  if(image){
   // A small file, this much enlarged, turns into soft colour, not into pixels.
   let k=Math.max(pw/image.width,ph/image.height);
   if(k>Math.max(pw/1600,ph/1000)*1.2){const blur=k*.8;c.filter='blur('+blur+'px)';k*=1+blur*5/Math.min(pw,ph)}
   const iw=image.width*k,ih=image.height*k;c.drawImage(image,(pw-iw)/2,(ph-ih)/2,iw,ih)}else{c.fillStyle=ink;c.fillRect(0,0,pw,ph)}
  c.restore();
 }
 for(const p of plan.pictures){
  if(!image){c.fillStyle=ink;c.fillRect(p.x,p.y,p.w,p.h);continue}
  const scale=Math.min(p.w/image.width,p.h/image.height),w=image.width*scale,h=image.height*scale;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(image,p.x+(p.w-w)/2,p.y+(p.h-h)/2,w,h);
 }
}
