'use strict';
// Most faces are asked for by the names they have on a Mac, and a name is part of every
// shared link. On Windows many of these lead to one and the same substitute, and a face
// written by hand to Comic Sans. There such a name is lent to a face which Windows has.
// A link stays the same, and a face which is installed under its own name is kept.
const onWindows=/Windows/.test(navigator.userAgent);
// The name, and for its weights the faces to try, by their full names.
const windowsFaces=[
 ['Hiragino Sans',{'100 500':['BIZ UDGothic','Yu Gothic Medium'],'600 900':['BIZ UDGothic Bold','Yu Gothic Bold']}],
 ['Hiragino Mincho ProN',{'100 500':['BIZ UDMincho Medium','BIZ UDMincho','Yu Mincho Regular'],'600 900':['Yu Mincho Demibold']}],
 ['Noto Sans JP',{'100 500':['Yu Gothic Medium'],'600 900':['Yu Gothic Bold']}],
 ['Noto Serif JP',{'100 500':['Yu Mincho Regular'],'600 900':['Yu Mincho Demibold']}],
 ['YuKyokasho',{'100 500':['UD Digi Kyokasho N-R'],'600 900':['UD Digi Kyokasho N-B']}],
 ['Klee',{'100 500':['UD Digi Kyokasho NK-R'],'600 900':['UD Digi Kyokasho NK-B']}],
 ['Avenir Next',{'100 500':['Segoe UI'],'600 900':['Segoe UI Bold']}],
 ['Futura',{'100 500':['Century Gothic','Bahnschrift'],'600 900':['Century Gothic Bold','Bahnschrift']}],
 ['Gill Sans',{'100 500':['Gill Sans MT','Trebuchet MS'],'600 900':['Gill Sans MT Bold','Trebuchet MS Bold']}],
 ['Baskerville',{'100 500':['Baskerville Old Face','Cambria'],'600 900':['Cambria Bold']}],
 ['Garamond',{'100 500':['Garamond','Constantia'],'600 900':['Garamond Bold','Constantia Bold']}]
];
// Settled once every name has its face, or has been left as it is.
const windowsFontReady=!onWindows||typeof FontFace==='undefined'||!document.fonts?Promise.resolve([]):Promise.all(windowsFaces.flatMap(([name,weights])=>Object.entries(weights).map(async([weight,faces])=>{
 for(const local of [name,...faces])try{
  const face=await new FontFace(name,'local("'+local+'")',{weight}).load();
  document.fonts.add(face);return name+' '+weight+': '+local;
 }catch{}
 return null;
})));
