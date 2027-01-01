'use strict';
// A title in Hangul, or in the characters of Taiwan and Hong Kong, is set in faces
// made for it. The Japanese faces of the list lack Hangul and some of those
// characters, and a word would then be pieced together from two faces. Titles in
// Japanese and in Latin letters pass as they are.
const typeRegions=(()=>{
 const faces={
  ko:{sans:['Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR','Noto Sans CJK KR'],serif:['AppleMyungjo','Nanum Myeongjo','Batang','Noto Serif KR','Noto Serif CJK KR'],hand:[]},
  tw:{sans:['PingFang TC','Microsoft JhengHei','Noto Sans TC','Noto Sans CJK TC'],serif:['Songti TC','PMingLiU','Noto Serif TC','Noto Serif CJK TC'],hand:['Kaiti TC','BiauKai','DFKai-SB']},
  hk:{sans:['PingFang HK','PingFang TC','Microsoft JhengHei','Noto Sans HK','Noto Sans CJK HK'],serif:['Songti TC','PMingLiU','Noto Serif HK','Noto Serif CJK HK'],hand:['Kaiti TC','BiauKai','DFKai-SB']}
 };
 // Everyday characters which a title in Japanese does not use.
 const chinese=/[你妳您們這哪嗎吧啦麼沒讓說戀從關聽寫樣幾淚灣歡覺歲嘅咗唔喺佢哋冇啲嘢咁]/u;
 const own=/hiragino|yu ?gothic|yu ?mincho|kyokasho|klee|noto (sans|serif) (jp|cjk jp)|ms (gothic|mincho)|meiryo|m plus|行書|dela gothic|^(sans-serif|serif|monospace|cursive|fantasy|system-ui|ui-[a-z]+)$/i;
 const made=new Map();let region=null;
 const kana=/[\p{Script=Hiragana}\p{Script=Katakana}]/u,hangul=/\p{Script=Hangul}/u,han=/\p{Script=Han}/u;
 // The title decides, and the artist only where the title leaves it open.
 function of(title,artist='',lang=''){
  if(kana.test(title))return null;
  if(hangul.test(title))return 'ko';
  if(!han.test(title))return title&&artist?of(artist,'',lang):null;
  if(kana.test(artist))return null;
  if(/^zh-(hant-)?(hk|mo)/i.test(lang))return 'hk';
  if(/^zh-(hant|tw)/i.test(lang))return 'tw';
  return chinese.test(title)?'tw':null;
 }
 function families(list){
  const key=region+list;if(made.has(key))return made.get(key);
  const names=list.match(/"[^"]*"|'[^']*'|[^,]+/g).map(s=>s.trim()).filter(Boolean),bare=names.map(n=>n.replace(/^["']|["']$/g,''));
  const at=bare.findIndex(n=>own.test(n)),kind=/klee|kyokasho|行書|cursive/i.test(list)?'hand':/mincho|(^|[^-])\bserif|myungjo/i.test(list.replace(/sans-serif|sans serif/gi,''))?'serif':'sans';
  const set=faces[region],add=[...set[kind],...(kind==='hand'?set.serif:[])].map(n=>'"'+n+'"'),where=at<0?names.length:at;
  const result=[...names.slice(0,where),...add,...names.slice(where)].join(', ');
  if(made.size>400)made.clear();made.set(key,result);return result;
 }
 // Every canvas of the renderer asks here, so that measuring and drawing agree.
 const slot=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
 Object.defineProperty(CanvasRenderingContext2D.prototype,'font',{configurable:true,enumerable:slot.enumerable,get:slot.get,set(value){
  if(region){const m=/^(.*?[\d.]+px(?:\/\S+)?\s+)(.+)$/.exec(value),first=m&&faces[region].sans[0];if(m&&!m[2].includes(first)&&!m[2].includes(faces[region].serif[0]))value=m[1]+families(m[2])}
  slot.set.call(this,value);
 }});
 return {of,use(title,artist,lang){region=of(title,artist,lang)},get region(){return region}};
})();
