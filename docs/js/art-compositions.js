'use strict';
// A composition is one technique together with the arrangement and the slider
// range in which it holds up. Directions refer to compositions by ID; two
// compositions may use the same technique with different ranges.
// params: ranges for the two sliders. preview: curated starting values.
// palettes: indices into the look's colours when only some of them fit.
const artCompositions=new Map();
function addArtComposition(composition){
 if(artCompositions.has(composition.id))throw Error('Duplicate Art Direction composition '+composition.id);
 artCompositions.set(composition.id,{layout:'original',typography:'original',background:'plain',maxBg:0,...composition});
}
// Consecutive techniques which draw the whole page and share their ranges.
// IDs are numbered from 1: bauhaus-1, bauhaus-2, bauhaus-3.
function addArtCompositionSeries(name,tech,count,params,preview){
 for(let i=0;i<count;i++)addArtComposition({id:name+'-'+(i+1),tech:tech+i,params,...(preview?{preview}:{})});
}
addArtComposition({id:"swiss-1",tech:1317,layout:"swiss-left",typography:"swiss-type-close",
 params:[[42,66],[38,65]],palettes:[1,0,2]});
addArtComposition({id:"swiss-2",tech:1318,layout:"swiss-baseline",typography:"swiss-type-balanced",
 params:[[42,66],[38,65]],palettes:[2,0,3]});
addArtComposition({id:"swiss-3",tech:1319,layout:"swiss-step",typography:"swiss-type-tight",
 params:[[42,66],[38,65]],palettes:[1,0,4]});
addArtCompositionSeries("bauhaus",1320,3,[[33,73],[25,68]]);
addArtComposition({id:"pop-art-1",tech:1311,layout:"pop-graphic-monumental",typography:"pop-type-optical",
 params:[[32,63],[38,72]],palettes:[0,1,5]});
addArtComposition({id:"pop-art-2",tech:1312,layout:"pop-graphic-serial",typography:"pop-type-tall",
 params:[[32,63],[38,72]],palettes:[1,3,5]});
addArtComposition({id:"pop-art-3",tech:1313,layout:"pop-graphic-field",typography:"pop-type-expanded",
 params:[[32,63],[38,72]],palettes:[0,3,7]});
addArtComposition({id:"pop-art-4",tech:1314,layout:"pop-graphic-print",typography:"pop-type-optical",background:"pop-field-paper",maxBg:18,
 params:[[32,63],[38,72]],palettes:[1,2,7]});
addArtComposition({id:"pop-art-5",tech:1315,layout:"pop-graphic-crop",typography:"pop-type-air",
 params:[[32,63],[38,72]],palettes:[2,4,6]});
addArtComposition({id:"pop-art-6",tech:1316,layout:"pop-graphic-negative",typography:"pop-type-tall",
 params:[[32,63],[38,72]],palettes:[3,4,6]});
addArtCompositionSeries("op-art",1323,4,[[30,69],[35,76]]);
addArtCompositionSeries("japanese-minimalism",1327,3,[[36,70],[29,70]]);
addArtCompositionSeries("riso-print",1330,3,[[48,81],[20,61]]);
addArtCompositionSeries("brutalism",1333,3,[[29,74],[30,66]]);
addArtCompositionSeries("cinematic",1336,3,[[41,79],[25,69]]);
addArtCompositionSeries("organic",1339,3,[[35,71],[31,66]]);
addArtCompositionSeries("glitch",1342,3,[[24,57],[24,64]]);
addArtCompositionSeries("wayfinding",1345,3,[[25,65],[32,68]]);
addArtCompositionSeries("concrete-poetry",1348,3,[[26,58],[35,72]]);
addArtCompositionSeries("art-deco",1351,3,[[26,73],[36,80]]);
addArtCompositionSeries("edo-lettering",1354,3,[[52,84],[32,72]]);
addArtCompositionSeries("blackletter",1357,3,[[32,74],[18,60]]);
addArtCompositionSeries("dada",1360,3,[[35,78],[28,65]]);
addArtCompositionSeries("de-stijl",1363,3,[[31,71],[29,64]]);
addArtCompositionSeries("new-wave",1366,3,[[27,70],[30,76]]);
addArtCompositionSeries("letterpress",1369,3,[[42,78],[22,66]]);
addArtCompositionSeries("constructivism",1372,3,[[34,79],[30,78]]);
addArtCompositionSeries("futurism",1375,3,[[34,69],[33,70]]);
addArtCompositionSeries("psychedelic",1378,3,[[32,77],[15,59]]);
addArtCompositionSeries("chirashi",1381,3,[[35,84],[21,63]]);
addArtCompositionSeries("jazz",1384,3,[[34,78],[16,64]]);
addArtCompositionSeries("map",1387,3,[[28,76],[24,77]]);
addArtCompositionSeries("cartouche",1390,3,[[28,70],[23,65]]);
addArtCompositionSeries("zuan",1393,3,[[24,72],[12,57]]);
addArtCompositionSeries("nouveau",1396,3,[[25,76],[15,62]]);
addArtCompositionSeries("secession",1399,3,[[28,72],[7,49]]);
addArtCompositionSeries("polish",1402,3,[[33,79],[14,76]]);
addArtCompositionSeries("typewriter",1405,3,[[26,86],[18,68]]);
addArtCompositionSeries("isotype",1408,3,[[15,68],[12,65]]);
addArtCompositionSeries("plate",1411,3,[[20,82],[23,69]]);
addArtCompositionSeries("fluxus",1414,3,[[29,85],[11,71]]);
addArtCompositionSeries("erasure",1417,3,[[55,100],[8,85]],[100,54]);
addArtCompositionSeries("perspective",1420,3,[[28,72],[24,86]],[50,72]);
addArtCompositionSeries("micro",1423,3,[[20,77],[24,88]],[44,72]);
addArtCompositionSeries("seal",1426,3,[[9,57],[17,78]],[24,44]);
addArtCompositionSeries("banzuke",1429,3,[[16,76],[21,78]],[38,67]);
addArtCompositionSeries("spine",1432,3,[[26,82],[8,81]],[62,15]);
addArtCompositionSeries("woven",1435,3,[[12,94],[50,96]],[35,82]);
addArtCompositionSeries("calendar",1438,3,[[0,97],[46,99]],[41,87]);
addArtCompositionSeries("light",1441,3,[[5,84],[11,77]],[13,26]);
addArtCompositionSeries("mail",1444,3,[[13,84],[0,89]],[53,25]);
addArtCompositionSeries("neon",1447,3,[[42,100],[21,81]],[100,65]);
addArtCompositionSeries("rebus",1450,3,[[0,100],[22,78]],[20,53]);
addArtCompositionSeries("tempo",1453,3,[[15,85],[18,82]],[42,53]);
addArtCompositionSeries("suspended",1456,3,[[15,85],[18,82]],[37,70]);
addArtCompositionSeries("verso",1459,3,[[15,85],[18,82]],[32,55]);
addArtCompositionSeries("captions",1462,3,[[15,85],[18,82]],[48,66]);
addArtCompositionSeries("gesture",1465,3,[[15,85],[18,82]],[74,62]);
addArtCompositionSeries("signatures",1468,3,[[15,85],[18,82]],[62,33]);
addArtCompositionSeries("vernacular",1471,3,[[15,85],[18,82]],[65,52]);
addArtCompositionSeries("syntax",1474,3,[[15,85],[18,82]],[49,64]);
addArtCompositionSeries("toolpath",1477,3,[[15,85],[18,82]],[71,54]);
addArtCompositionSeries("duplex",1480,3,[[15,85],[18,82]],[88,42]);
addArtCompositionSeries("coalesce",1483,3,[[15,85],[18,82]],[64,50]);
addArtCompositionSeries("lenticular",1486,3,[[15,85],[18,82]],[14,49]);
addArtCompositionSeries("aspect",1489,3,[[15,85],[18,82]],[32,55]);
addArtCompositionSeries("phototone",1492,3,[[15,85],[18,82]],[46,55]);
addArtCompositionSeries("coverage",1495,3,[[15,85],[18,82]],[67,47]);
addArtCompositionSeries("inlay",1498,3,[[15,85],[18,82]],[45,53]);
addArtCompositionSeries("signal",1501,3,[[15,85],[18,82]],[48,64]);
addArtCompositionSeries("decline",1504,3,[[15,85],[18,82]],[20,47]);
addArtCompositionSeries("exposure",1507,3,[[15,85],[18,82]],[76,64]);
addArtCompositionSeries("footnote",1510,3,[[15,85],[18,82]],[22,65]);
addArtCompositionSeries("binding",1513,3,[[15,85],[18,82]],[65,45]);
addArtCompositionSeries("emboss",1516,3,[[15,85],[18,82]],[65,65]);
addArtCompositionSeries("ligature",1519,3,[[15,85],[18,82]],[56,52]);
addArtCompositionSeries("rephrase",1522,3,[[15,85],[18,82]],[85,55]);
