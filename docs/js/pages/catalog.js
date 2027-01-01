/* Catalog uses the same stable technique and Art Direction registries as the lab. */
validateRegistry();
const $=id=>document.getElementById(id);
const tagRules=[
 ['Pop Art',/Pop Art|ポップアート/],['Swiss Modernism',/Swiss Modernism|スイスモダニズム/],
 ['粒子・点群',/粒子|点群|ドット|点描|標本|散布|粒状/],['線・輪郭',/線|輪郭|境界|エッジ|骨格/],['光・色',/光|色彩|色相|発光|配色|陰影|スペクトル|透過/],['時間・運動',/時間|運動|速度|周期|反復|回転|移動|動き|成長/],['形状・変形',/変形|形状|歪|射影|曲面|伸縮|変位/],['空間・立体',/空間|立体|奥行|三次元|四次元|格子|投影/],['自然・物質',/自然|地質|鉱物|材料|物質|生物|流体|結晶|宇宙|海|植物/],['数理・統計',/数学|数理|確率|統計|分布|回帰|変換|幾何|関数|位相|非線形|カオス/],['波・信号',/波|信号|周波数|干渉|振動|伝播|回折/],['関係・ネットワーク',/関係|ネットワーク|接続|隣接|経路|グラフ/],['組版・読解',/組版|読解|読書|編集|文字列|行間|字間|書字/],['印刷・描画',/印刷|描画|筆|版画|インク|紙/],['相互作用',/相互作用|ポインター|クリック|操作|応答|入力|マイク/],['場・力学',/物理|重力|電場|磁場|電磁|流れ|力学|速度場|電流/],['記憶・情報',/記憶|情報|データ|符号|圧縮|符号化|伝達/],['確率・ランダム',/ランダム|乱数|確率|ノイズ|不確実|標本/],['認識・注意',/知覚|認識|注視|注意|可読|判読|錯視|補完/],['字形の内部',/字形の内部|骨格|画の|断面|空洞|交点/],['生成・因果',/因果|生成行為|制作工程|不可逆|分岐未来/]
];
const normalize=s=>String(s).normalize('NFKC').toLowerCase();
const effectEntries=modes.map(([name,category,description,p1,p2,detail],id)=>{let source=[name,category,description,p1,p2,detail].join(' '),tags=tagRules.filter(([,re])=>re.test(source)).map(([tag])=>tag);return {id:id+1,name,category,description,p1,p2,tags,search:normalize([id+1,String(id+1).padStart(3,'0'),source,...tags].join(' '))}});
const axisEntries=(rows,axis)=>rows.filter(r=>r[0]!=='original'&&r[0]!=='format-auto').map(([id,name,category,description],i)=>{const source=[name,category,description,axis==='typography'?'文字組み':'レイアウト'].join(' '),tags=tagRules.filter(([,re])=>re.test(source)).map(([tag])=>tag);return {id:axis+'-'+id,number:i+1,name,category,description,tags,axis,preset:id,search:normalize(source)}})
const backgroundEntries=backgroundRows.map(({id,name,group,description:detail},i)=>{const description=detail??group+'の背景表現：'+name,source=[name,group,description,'背景',backgroundAnimated.has(id)?'動き 時間':'静止'].join(' '),tags=tagRules.filter(([,re])=>re.test(source)).map(([tag])=>tag);return {id:'background-'+id,number:i+1,name,category:group,description,tags,axis:'background',preset:id,search:normalize(source)}});
const formatEntries=formatRows.map(([id,name,ratio,label],i)=>({id:'format-'+id,number:i+1,name,category:formatCategories[id]??'その他',description:label+' · '+name,tags:[],axis:'format',preset:id,search:normalize(name+' '+label+' '+formatCategories[id]+' '+(ratio===0?'可変':ratio===1?'正方形':ratio<1?'縦長':'横長'))}));
// Make the seven relationships the first comparison. Material cards open the
// same figure at its intended position, including a choice of two seated studies.
const silEntries=[
 ...silhouetteLayouts.map(([id,name,group,description,sample])=>({
  id:'silLayout-'+id,name,category:'人物構図',description,axis:'silLayout',preset:id,sample,
  tags:[silhouetteActiveAssets.find(a=>a.id===sample).name,group]
 })),
 ...silhouetteActiveAssets.map(a=>({
  id:'silhouette-'+a.id,name:a.name,category:'人物素材',
  description:silhouetteLayouts.filter(row=>row[4]===a.id).map(row=>row[1]).join(' ／ '),
  axis:'silhouette',preset:a.id,tags:[a.group]
 })),
 ...silhouetteInteractions.map(([id,name])=>({
  id:'silInteraction-'+id,name,category:'人物と文字',description:'人物と文字の重なり方',
  axis:'silInteraction',preset:id,tags:[]
 }))
].map((e,i)=>({...e,number:i+1,search:normalize([e.name,e.category,e.description,...e.tags].join(' '))}));
function silPreview(e){
 if(!e.axis?.startsWith('sil'))return;
 if(e.axis==='silInteraction')return silhouetteState({id:'work-12',layout:'center',interaction:e.preset});
 const id=e.sample||e.preset;
 return silhouetteState({id,layout:e.axis==='silLayout'?e.preset:silhouetteDefaultLayout(id),opacity:100});
}
// A representative, reproducible composition per direction. The same snapshot powers
// both its actual Canvas thumbnail and the Lab link. No second rendering implementation.
const artAliases={
 aspect:"可変書体 長体 平体 仮想ボディ 縦横比 和文",
 phototone:"画像 写真 網点 ハーフトーン 肖像 陰影 濃度",
 coverage:"塗り率 面積率 省インク 反射 屋根 被覆率",
 inlay:"巻き線 螺旋 ループ カリグラフィー 多面体",
 signal:"波形 脈拍 テンポ 音楽 ロゴ 信号",
 decline:"欠損 残量 海氷 気候 変化 データ",
 exposure:"褪色 退色 露光 日焼け 光と影 経年変化",
 footnote:"注釈 欄外 参照 索引",
 binding:"目次 索引 背表紙 製本 装丁",
 emboss:"点字 触覚 活字 凹凸 ブレイル Braille",
 ligature:"合字 語形 分岐 ジェンダー 書記体系",
 rephrase:"言い換え 置換 原文 辞書 星印",
 erasure:"Erasure Poetry 消去詩 抹消 黒塗り 墨消し blackout poetry 行間",
 perspective:"Anamorphic Type 空間文字 錯視 遠近法 遠近 透視図法 アナモルフォーシス 建築 サイン",
 micro:"Micrography 微細書 微小文字 極小文字 文字絵 マイクログラフィー 輪郭 筆写",
 seal:"Seal Impressions 印章 朱文 白文 印譜 朱印 蔵書印 落款 篆刻",
 banzuke:"Banzuke 番附 番付 ばんづけ 相撲 みたて 見立番付 江戸 階層",
 spine:"Book Spines 背表紙 書架 装丁 叢書 本棚 平積み ペンギンブックス",
 woven:"Letter Embroidery 刺繍 格子 縫い目 織物 タペストリー アリギエロ ボエッティ Arazzi",
 calendar:"Calendar Type 暦 日めくり 万年暦 年表 カレンダー 日付 日曜 週間 月間 日付組み",
 light:"LED Text 電光掲示板 LED 点灯 残像 マトリクス メッセージ 電飾 スクロール",
 mail:"Mail Art 郵便 消印 往復書簡 ポストカード メールアート はがき 切手",
 neon:"Neon Script ネオン ネオン管 看板 ガラス管 光跡 手書き 発光",
 tempo:"TIME 時間 二つの速度 タイマー 速報 掲示 固定欄 更新",
 suspended:"GRAVITY 重力 ビーズ 振り子 糸 暖簾 シャンデリア 吊り文字",
 verso:"PAPER 紙 透過 薄紙 裏刷り 折り目 透け 袋とじ",
 captions:"VOICE 声 字幕 話者 会話 発話 抑揚 応答",
 gesture:"GESTURE 身体 動作 ドラッグ 指揮 合図 連動 遅延",
 signatures:"IDENTITY 個人 署名 書き手 異口同聲 筆跡 個性",
 vernacular:"PLACE 地域 看板 町 街路 採集 アーカイブ ヴァナキュラー",
 syntax:"SYNTAX 機械 時計 記法 残り時間 カウントダウン 角括弧 格子 時刻",
 toolpath:"TOOLPATH 工具 切削 刺繍 彫刻 織り機 糸 経路",
 duplex:"DENSITY デュプレックス 控え 濃淡 文字密度 明暗 送り幅 太さ 段落",
 coalesce:"EMERGENCE 粒子 創発 結合 自動組版 形成 記号 生成",
 lenticular:"VIEWPOINT 視点 傾 視角 指向性 レンチキュラー 立体 ひだ ドラッグ",
 rebus:"Rebus 判じ絵 はんじえ 判じ物 絵解き なぞなぞ 音 ことば 絵文字",
 chirashi:"散し書き 散らし書き 仮名 和歌 古筆 色紙 Chirashigaki Scattered Kana",
 jazz:"ジャズジャケット レコード アルバム ジャズ スリーブ Blue Note Jazz album covers",
 map:"文字地図 活字地図 地形 街路 川 都市 タイポグラフィックマップ",
 cartouche:"浮世絵の題簽 題箋 錦絵 広重 北斎 Ukiyo-e Cartouches",
 zuan:"近代図案文字 昭和初期 大正モダン 杉浦非水 Japanese Display Lettering Zuan Moji",
 nouveau:"アールヌーボー アール・ヌーヴォー アールヌーヴォー ミュシャ 植物 曲線 蔓 花",
 secession:"ウィーン分離派 ウイーン分離派 分離派 建築 正方形",
 polish:"ポーランドのポスター ポーランド派 ポーランドポスター 映画 演劇 切り絵",
 typewriter:"タイプライターアート タイプライター タイプ打ち 打鍵 等幅 紙送り",
 isotype:"アイソタイプ 図統計 統計図表 ピクトグラム 絵文字 字数",
 plate:"博物図譜 標本 自然図譜 細部 解剖 拡大 図版",
 fluxus:"フルクサス イベント スコア 指示カード 指示書 ジョージ ブレクト event score",
 wayfinding:'交通サイン 道案内 駅 サイン計画 ウェイファインディング',
 'concrete-poetry':'具体詩 コンクリートポエトリー 視覚詩',
 'edo-lettering':'江戸文字 勘亭流 寄席文字 千社札',blackletter:'ブラックレター フラクトゥール 黒文字',
 dada:'ダダ ダダイズム','de-stijl':'デ・ステイル デステイル デ・スティル デスティル',
 'new-wave':'ニューウェーブ ニューウェイブ ニューウェーヴ ニュー・ウェイヴ',
 swiss:'スイスモダニズム スイススタイル スイス 国際タイポグラフィ様式',bauhaus:'バウハウス','art-deco':'アールデコ アール・デコ',constructivism:'構成主義',editorial:'エディトリアル',
 'pop-art':'ポップアート','op-art':'オプアート',psychedelic:'サイケデリック',vaporwave:'ヴェイパーウェイヴ ベイパーウェイブ','neo-pop':'ネオポップ',
 'japanese-minimalism':'和風 日本 ミニマリズム',minimalism:'ミニマリズム', 'quiet-luxury':'クワイエットラグジュアリー',monastic:'モナスティック 静寂',nordic:'北欧 ノルディック',
 'riso-print':'リソグラフ リソ印刷',letterpress:'活版 レタープレス 木活字 木版ポスター',brutalism:'ブルータリズム',collage:'コラージュ',archive:'アーカイブ',
 kinetic:'キネティック',futurism:'未来派 フューチャリズム',cinematic:'映画 シネマティック',musical:'音楽 ミュージカル',temporal:'テンポラル 時間',
 generative:'ジェネラティブ 生成',organic:'オーガニック',glitch:'グリッチ',surrealism:'シュルレアリスム 超現実主義',deconstructivism:'脱構築主義 デコンストラクティビズム'
};
function artSample(p,recipeIndex=0){
 const reg={effects:modes,layouts:layoutPresets,typography:typographyPresets,backgrounds:backgroundRows,fonts:fontPresets};
 let [text,subtitle]=p.example||['認識のかたち',''];
 // Some techniques show nothing with a title of one glyph.
 if(!ArtDirection.suitsTitle(p.compositions?.[recipeIndex]||{},text))text='認識のかたち';
 const s=ArtDirection.generate({text,time:.8},reg,p.id,{random:()=>.41,recipeIndex});
 if(subtitle)s.subtitle=subtitle;
 if(p.id==='swiss')s.subtitle='Forms of Perception';
 return s;
}
const artEntries=ArtDirection.activeProfiles.map((p,i)=>{
 const sample=artSample(p),source=[p.name,p.id,p.id.replace(/-/g,' '),artAliases[p.id]||'',...(p.example||[]),p.group,p.description,...['intent','composition','type','fontGuide','color','surface','input'].map(k=>p.rule[k]||''),'Art Direction',...p.effects.map(id=>modes[id-1]?.[0]),...p.layouts.map(id=>layoutPresets.find(r=>r[0]===id)?.[1]),...p.backgrounds.map(id=>backgroundRows.find(r=>r.id===id)?.name)].join(' ');
 const tags=tagRules.filter(([,re])=>re.test(source)).map(([tag])=>tag);
 const profileSearch=normalize(source+' '+tags.join(' '));
 const references=(artReferences[p.id]||[]).map((r,index)=>({index,work:normalize(r.title+' '+r.credit),search:normalize([r.title,r.credit,r.note,...(r.captions||[])].join(' '))}));
 return {id:'artDirection-'+p.id,number:i+1,name:p.name,category:p.group,description:p.rule.intent,tags,rule:p.rule,axis:'artDirection',preset:p.id,sample,profileSearch,references,search:[profileSearch,...references.map(r=>r.search)].join(' ')};
});
function artPreview(s){return {id:s.tech,text:s.text,subtitle:s.subtitle,font:s.font,weight:s.weight,size:s.size,ink:s.ink,bg:s.bg,typography:s.typography,layout:s.layout,background:{...backgroundDefault,id:s.background,strength:s.bgStrength,scale:s.bgScale,motion:s.bgMotion},params:[s.a,s.b],seed:s.seed,time:s.time,previewWidth:640}}
function artLink(s,play=0){
 const {tech,...params}=s;
 return './lab.html?tech='+tech+'#'+new URLSearchParams({...params,artMode:s.artDirection,play});
}
const paletteEntries=paletteGroups.flatMap(([group,rows])=>rows.map(([name,fg,bg])=>({name,group,fg,bg}))).map((p,i)=>({id:'palette-'+i,number:i+1,name:p.name,category:p.group,description:p.fg.toUpperCase()+' / '+p.bg.toUpperCase(),axis:'palette',preset:p.fg+'|'+p.bg,tags:['Pop Art','Swiss Modernism'].includes(p.group)?[p.group,'光・色']:['光・色'],search:normalize(p.name+' '+p.group+' '+p.fg+' '+p.bg),fg:p.fg,bg:p.bg}));
// Use the same title, subtitle and font for all three structures. Change one
// axis at a time when the reader is comparing spacing or colour swatches.
function swissCatalogSample(e){
 if(e.category!=='Swiss Modernism')return null;
 const profile=ArtDirection.byId.get('swiss');
 const index=profile.rule.recipes.findIndex(r=>e.axis==='layout'?r[1]===e.preset:r[0]===e.id);
 const s=artSample(profile,Math.max(0,index));
 if(e.axis==='typography')s.typography=e.preset;
 if(e.axis==='palette'){s.ink=e.fg;s.bg=e.bg}
 return s;
}
function popCatalogSample(e){
 if(e.category!=='Pop Art')return null;
 const p=ArtDirection.byId.get('pop-art'),index=!e.axis?p.rule.recipes.findIndex(r=>r[0]===e.id):e.axis==='layout'?p.rule.recipes.findIndex(r=>r[1]===e.preset):0,s=artSample(p,Math.max(0,index));
 if(e.axis==='typography'){s.tech=1311;s.typography=e.preset;s.layout='pop-graphic-monumental';s.background='plain';s.bgStrength=0}
 else if(e.axis==='layout'){s.layout=e.preset}
 else if(e.axis==='background'){s.tech=1311;s.layout='pop-graphic-print';s.typography='pop-type-optical';s.background=e.preset;s.bgStrength=e.preset==='pop-field-paper'?45:35}
 else if(e.axis==='palette'){s.tech=1311;s.layout='pop-graphic-monumental';s.typography='pop-type-optical';s.background='plain';s.bgStrength=0;s.ink=e.fg;s.bg=e.bg}
 return s;
}
function catalogSample(e){
 if(e.borrowed)return e.sample;
 if(!e.axis&&isArtStudy(e.id-1)){
  const study=artStudies[e.id-1-artStudyFirst];
  return artSample(ArtDirection.byId.get(study.direction),study.index);
 }
 if(e.axis==='background'&&albumBackgroundIds.has(e.preset))return {tech:1285,text:'認識のかたち',ink:'#fff9e8',bg:'#35374a',typography:'original',layout:'original',background:e.preset,bgStrength:100,bgScale:100,bgMotion:0,font:'sans-serif',weight:'700',size:100,a:50,b:100,time:.8,seed:321};return e.axis==='artDirection'?e.sample:swissCatalogSample(e)??popCatalogSample(e)??(e.axis==='palette'?{tech:1285,text:'認識のかたち',ink:e.fg,bg:e.bg,typography:'original',layout:'original',background:'plain',bgStrength:0,font:'sans-serif',weight:'700',size:100,a:50,b:100,time:.8,seed:321}:null)}
function catalogSampleLink(s){if(s.artDirection==='swiss'||artStudyColors[s.artDirection])return artLink(s);const {tech,...params}=s;delete params.artDirection;return './lab.html?tech='+tech+'#'+new URLSearchParams({...params,play:0})}
const libraries={palette:paletteEntries,artDirection:artEntries,silhouette:silEntries,format:formatEntries,effect:effectEntries,typography:axisEntries(orderedTypographyPresets(),'typography'),layout:axisEntries(orderedLayoutPresets(),'layout'),background:backgroundEntries};
let entries=effectEntries,cats=[],axis='effect';
// A direction also uses techniques filed under another category. They join its
// own ones only while that direction is the chosen category.
const borrowedEntries=ArtDirection.activeProfiles.flatMap(p=>p.compositions.flatMap((c,i)=>{
 const e=effectEntries[c.tech-1];
 return e.category===p.name?[]:[{...e,id:'borrowed-'+p.id+'-'+e.id,number:e.id,borrowed:true,category:p.name,sample:artSample(p,i)}];
}));
const visibleLibrary=key=>key==='layout'&&!$('showExperimentalLayouts').checked?libraries.layout.filter(e=>isRecommendedLayout(e.preset)):key==='typography'&&!$('showExperimentalTypography').checked?libraries.typography.filter(e=>isRecommendedTypography(e.preset)):key==='effect'?effectEntries.filter(e=>!retiredTechniques.has(e.id-1)):libraries[key];
const allEntries=new Map([...Object.values(libraries).flat(),...borrowedEntries].map(e=>[String(e.id),e]));
for(const p of ArtDirection.activeProfiles){
 for(const e of allEntries.values())if(e.category===p.name)e.search+=' '+normalize(artAliases[p.id]||'');
}
const refFilter=$('refDirection');
const collections=new Map([['conditions','新着12方向｜ジャンルになる前。Ⅱ'],['emerging','第5弾の12方向｜ジャンルになる前。'],['readings','第4弾の12方向'],['folios','第3弾の12方向'],['editions','第2弾の12方向']]);
for(const [id,label] of collections)refFilter.append(new Option(label,id));
refFilter.append(new Option('東京TDC賞2027 全11作','tokyo'));
for(const e of artEntries)refFilter.append(new Option(e.name,e.preset));
refFilter.onchange=()=>{
 if(refFilter.value==='tokyo'){state.view='references';state.tags.clear()}
 state.category='';$('category').value='';saveCatalogView();render()};
const state={category:'',query:'',sort:'category',tags:new Set(),view:'grid'};
function button(text,cl,action){let el=document.createElement('button');el.type='button';el.className=cl;el.textContent=text;el.addEventListener('click',action);return el}
function selectAxis(next){const previous=axis;axis=next;refFilter.value='';
 $('showReferences').hidden=axis!=='artDirection';
 $('query').placeholder=axis==='artDirection'?'方向性・作品名・作家名・着眼点':'技法名・説明・番号・パラメータ・タグ';
 if(axis!=='artDirection'&&state.view==='references')state.view='grid';
 if(axis==='artDirection'&&previous!=='artDirection'&&state.sort==='category'){state.sort='number';$('sort').value='number'}entries=visibleLibrary(axis);$('layoutScope').hidden=axis!=='layout';$('typographyScope').hidden=axis!=='typography';cats=Array.from(new Set(entries.map(e=>e.category)));state.category='';state.query='';state.tags.clear();$('query').value='';$('category').replaceChildren(new Option('すべて',''));$('tags').replaceChildren();
 $('overviewStats').textContent=axis==='silhouette'?silhouetteActiveAssets.length+'素材 · '+silhouetteLayouts.length+'構図 · '+silhouetteInteractions.length+'種の重ね方':entries.length+(axis==='artDirection'?'方向性':'技法')+' · '+cats.length+'カテゴリ';
 for(let c of cats)$('category').append(new Option(c+'（'+(axis==='effect'?[...entries,...borrowedEntries]:entries).filter(e=>e.category===c).length+'）',c));
 for(let [tag] of tagRules){let n=entries.filter(e=>e.tags.includes(tag)).length;if(!n)continue;let btn=button(tag,'tag',()=>{state.tags.has(tag)?state.tags.delete(tag):state.tags.add(tag);render()});btn.dataset.tag=tag;let count=document.createElement('small');count.textContent=n;btn.append(count);$('tags').append(btn)}
 for(const b of document.querySelectorAll('[data-axis]'))b.setAttribute('aria-pressed',String(b.dataset.axis===axis));render();
}
for(const b of document.querySelectorAll('[data-axis]')){b.textContent+=' '+visibleLibrary(b.dataset.axis).length;b.onclick=()=>{selectAxis(b.dataset.axis);saveCatalogView()}}
$('showExperimentalLayouts').onchange=()=>{document.querySelector('[data-axis="layout"]').textContent='レイアウト '+visibleLibrary('layout').length;selectAxis('layout')};
$('showExperimentalTypography').onchange=()=>{document.querySelector('[data-axis="typography"]').textContent='文字組み '+visibleLibrary('typography').length;selectAxis('typography')};
// One hidden isolated renderer, actual Canvas snapshots, lazy by viewport.
const previews=new Map(),queued=new Set();let previewFrame=null,previewReady=false,previewBusy=null,previewTimer=null;
const targetOrigin=location.protocol==='file:'?'*':location.origin;
function initPreviewFrame(){if(previewFrame)return;previewFrame=document.createElement('iframe');previewFrame.className='preview-frame';previewFrame.setAttribute('aria-hidden','true');previewFrame.tabIndex=-1;previewFrame.title='技法サムネイル生成';previewFrame.src='./lab.html?thumbnail=1&v=f772fd05';document.body.append(previewFrame)}
function applyPreview(el,id){const image=previews.get(id);if(!image)return;const thumb=el.querySelector('.entry-thumb');if(!thumb||thumb.tagName==='IMG')return;const img=document.createElement('img');img.className='entry-thumb';img.alt='技法 '+id+' のプレビュー';img.src=image;thumb.replaceWith(img)}
function pump(){if(!previewReady||previewBusy!==null)return;for(let id of queued){queued.delete(id);if(previews.has(id))continue;previewBusy=id;const entry=allEntries.get(id);previewFrame.contentWindow.postMessage({type:'typography-preview',id:entry.axis?1285:entry.id,requestId:id,text:entry.axis==='typography'?typographySample(entry.preset):entry.axis?'認識のかたち':undefined,typography:entry.axis==='typography'?entry.preset:undefined,format:entry.axis==='format'?{...formatDefault,id:entry.preset}:formatLayoutSpecs.has(entry.preset)?{...formatDefault,id:formatLayoutSpecs.get(entry.preset).id}:undefined,layout:entry.axis==='format'?'format-auto':entry.axis==='layout'?entry.preset:entry.axis==='typography'?typographySampleLayout(entry.preset):undefined,silhouette:silPreview(entry),background:entry.axis==='background'?{...backgroundDefault,id:entry.preset,strength:60}:undefined,...(catalogSample(entry)?artPreview(catalogSample(entry)):{})},targetOrigin);previewTimer=setTimeout(()=>{previewBusy=null;pump()},8000);return}}
const observer=new IntersectionObserver(records=>{for(let rec of records){if(!rec.isIntersecting)continue;const el=rec.target,id=el.dataset.id;observer.unobserve(el);if(previews.has(id))applyPreview(el,id);else queued.add(id)}if(queued.size){initPreviewFrame();pump()}},{rootMargin:'250px'});
window.addEventListener('message',e=>{if(!previewFrame||e.source!==previewFrame.contentWindow||(location.protocol!=='file:'&&e.origin!==location.origin))return;if(e.data?.type==='typography-preview-ready'){previewReady=true;pump();return}if(e.data?.type!=='typography-preview-result'||e.data.requestId!==previewBusy)return;clearTimeout(previewTimer);const id=previewBusy;previewBusy=null;if(typeof e.data.image==='string'&&/^data:image\/(webp|png);base64,/.test(e.data.image)){previews.set(id,e.data.image);document.querySelectorAll('.entry[data-id="'+id+'"]').forEach(el=>applyPreview(el,id))}else{document.querySelectorAll('.entry[data-id="'+id+'"] .thumb-placeholder').forEach(el=>el.textContent='プレビュー未取得')}pump()});
function card(e){let a=document.createElement('a');a.className='entry';a.href=e.axis==='artDirection'?artLink(e.sample):catalogSample(e)?catalogSampleLink(catalogSample(e)):e.axis?'./lab.html?tech=1285#'+new URLSearchParams({[e.axis]:e.preset,...(silPreview(e)?{text:'認識のかたち',...silhouetteParams(silPreview(e))}:{}),...(e.axis==='format'?{layout:'format-auto',play:0}:formatLayoutSpecs.has(e.preset)?{format:formatLayoutSpecs.get(e.preset).id,play:0}:{}),...(e.axis==='background'?{bgStrength:60,play:0,time:.8}:{}),...(e.axis==='typography'?{text:typographySample(e.preset),...(typographySampleLayout(e.preset)!=='original'?{layout:typographySampleLayout(e.preset)}:{})}:{})}):'./lab.html?tech='+e.id;a.target='typography-lab-preview';a.dataset.id=e.id;let top=document.createElement('div');top.className='entry-top';let num=document.createElement('span');num.className='num';num.textContent=String(e.number??e.id).padStart(3,'0');let title=document.createElement('strong');title.textContent=e.name;top.append(num,title);let desc=document.createElement('p');desc.className='entry-desc';desc.textContent=e.description;let meta=document.createElement('div');meta.className='entry-meta';for(let s of [e.axis==='artDirection'?e.category:null,e.p1,e.p2,...e.tags.slice(0,e.axis==='artDirection'?1:2)].filter(Boolean)){let span=document.createElement('span');span.textContent=s;meta.append(span)}let preview=document.createElement('div');preview.className='entry-thumb thumb-placeholder';preview.textContent='プレビュー生成中';if(e.axis==='artDirection'||e.axis==='palette'){const s=catalogSample(e);preview.style.backgroundColor=s.bg;preview.style.color=s.ink}let content=document.createElement('div');content.className='entry-content';content.append(top,desc,meta);a.append(preview,content);if(previews.has(String(e.id)))applyPreview(a,String(e.id));if(e.axis!=='artDirection')return a;
 const article=document.createElement('article');article.className='art-card';const details=document.createElement('details');details.className='art-rules';const summary=document.createElement('summary');summary.textContent='生成ルール';details.append(summary);const dl=document.createElement('dl');for(const [label,value] of [['設計意図',e.rule.intent],['構図',e.rule.composition],['文字組み・書体',e.rule.type+' '+e.rule.fontGuide],['配色',e.rule.color],['背景・質感',e.rule.surface],['避ける表現',e.rule.avoid],['入力と操作',e.rule.input]]){if(!value)continue;const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;dl.append(dt,dd)}details.append(dl);const styles=document.createElement('a');
 styles.href='./catalog.html#'+new URLSearchParams({axis:'effect',category:e.name});
 styles.className='art-compositions';styles.textContent='構図を比較する（'+e.rule.recipes.length+'）';
 styles.setAttribute('aria-label',e.name+' の構図を比較する');
 if(fieldReferences[e.preset]&&!artStudies[e.sample.tech-1-artStudyFirst].still){
  const play=document.createElement('a');
  play.href=artLink(e.sample,1);play.className='study-play';play.target='typography-lab-preview';
  play.textContent='▶ 再生';play.setAttribute('aria-label',e.name+'を実験室で再生');
  const actions=document.createElement('div');actions.className='study-actions';
  actions.append(styles,play);article.append(a,actions,details);
 }else article.append(a,styles,details);
 if(artReferences[e.preset]?.length)article.append(referenceDisclosure(e.preset));
 return article;
}
function render(){const words=normalize(state.query.trim()).split(/\s+/).filter(Boolean);let list=(axis==='effect'&&state.category?[...entries,...borrowedEntries]:entries).filter(e=>(!state.category||e.category===state.category)&&words.every(w=>e.search.includes(w))&&[...state.tags].every(tag=>e.tags.includes(tag)));if(state.sort==='newest')list.sort((a,b)=>(b.number??b.id)-(a.number??a.id));else if(state.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'ja'));else if(state.sort==='category')list.sort((a,b)=>cats.indexOf(a.category)-cats.indexOf(b.category)||!!a.borrowed-!!b.borrowed||(a.number??a.id)-(b.number??b.id));
 const gallery=state.view==='references',tokyo=refFilter.value==='tokyo';
 const nav=document.querySelector('.field-links');
 nav.hidden=axis!=='artDirection';
 for(const link of nav.children){
  const q=new URLSearchParams(link.hash.slice(1));
  if(q.get('direction')===refFilter.value&&q.has('refs')===gallery)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 $('results').closest('.browse').classList.toggle('tokyo-selection',tokyo);
 refFilter.hidden=axis!=='artDirection';
 if(collections.has(refFilter.value))list=list.filter(e=>ArtDirection.byId.get(e.preset)?.collection===refFilter.value);
 else if(refFilter.value)list=list.filter(e=>e.preset===refFilter.value);
 $('results').closest('.browse').classList.toggle('has-refs',axis==='artDirection');
 // A direction match includes all its works. Other terms must match the
 // same work, so a title never picks up another work's attribution.
 if(gallery){
  list=list.map(e=>{
   // A work may also be named in the composition notes. In that case,
   // matching its title or creator should not pull in the other work.
   const terms=words.filter(w=>!e.profileSearch.includes(w)||e.references.some(r=>r.work.includes(w)));
   const indices=e.references.filter(r=>terms.every(w=>r.search.includes(w))).map(r=>r.index);
   return {...e,indices};
  }).filter(e=>e.indices.length);
 }
 if(tokyo){
  const indices=tokyoSelection.map((r,i)=>({i,search:normalize([r.title,r.credit,r.note,...(r.captions||[])].join(' '))}))
   .filter(r=>words.every(w=>r.search.includes(w))).map(r=>r.i);
  list=indices.length?[{preset:'tokyo',name:'東京TDC賞2027',category:'受賞作品',indices}]:[];
 }
 $('resultCount').textContent=tokyo?(list[0]?.indices.length||0)+' / 11 作品':gallery?list.length+'方向・'+list.reduce((n,e)=>n+e.indices.length,0)+'点':list.length+' / '+entries.length+(axis==='artDirection'?' 方向性':' 技法');$('noResults').hidden=list.length>0;$('results').className='results '+state.view;const groups=new Map();for(let e of list){let key=state.sort==='category'?e.category:'一覧';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(e)}let fragment=document.createDocumentFragment();for(let [name,items] of groups){let group=document.createElement('section');group.className='group';let h=document.createElement('h3');h.textContent=name+' · '+items.length+'件';let wrap=document.createElement('div');wrap.className='group-items';for(let e of items)wrap.append(gallery?referenceGallery(e,e.indices):card(e));if(axis==='artDirection'&&state.sort!=='category')group.append(wrap);else group.append(h,wrap);fragment.append(group)}observer.disconnect();queued.clear();$('results').replaceChildren(fragment);for(let el of $('results').querySelectorAll('.entry'))if(!previews.has(el.dataset.id))observer.observe(el);for(let btn of document.querySelectorAll('.tags button'))btn.setAttribute('aria-pressed',String(state.tags.has(btn.dataset.tag)));for(let btn of document.querySelectorAll('[data-view]'))btn.setAttribute('aria-pressed',String(btn.dataset.view===state.view))}
let pending; $('query').addEventListener('input',e=>{state.query=e.target.value;clearTimeout(pending);pending=setTimeout(render,100)});
function saveCatalogView(){
 const u=new URL(location.href),params=new URLSearchParams();
 if(axis!=='effect'||state.category)params.set('axis',axis);
 if(state.category)params.set('category',state.category);
 if(state.view==='references')params.set('refs','images');
 if(axis==='artDirection'&&refFilter.value)params.set('direction',refFilter.value);
 u.hash=params.toString();history.replaceState(null,'',u);
}
$('category').onchange=e=>{refFilter.value='';state.category=e.target.value;saveCatalogView();render()};
$('sort').onchange=e=>{state.sort=e.target.value;render()};
$('clear').onclick=()=>{refFilter.value='';state.category='';state.query='';state.tags.clear();$('category').value='';$('query').value='';saveCatalogView();render()};
for(let btn of document.querySelectorAll('[data-view]'))btn.onclick=()=>{
 state.view=btn.dataset.view;
 if(refFilter.value==='tokyo'&&state.view!=='references')refFilter.value='emerging';
 if(axis==='artDirection')saveCatalogView();
 render();
};
$('backTop').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});$('backTop').hidden=true;window.addEventListener('scroll',()=>{$('backTop').hidden=scrollY<450},{passive:true});function restoreCatalogHash(){const p=new URLSearchParams(location.hash.slice(1)),initialAxis=p.get('axis');if(initialAxis==='artDirection'&&p.get('refs')==='images')state.view='references';
 else if(state.view==='references')state.view='grid';
 selectAxis(Object.hasOwn(libraries,initialAxis)?initialAxis:'effect');
 const direction=p.get('direction'),category=p.get('category');
 if(axis==='artDirection'&&direction==='tokyo'){state.view='references';refFilter.value='tokyo';render()}
 else if(axis==='artDirection'&&(collections.has(direction)||artEntries.some(e=>e.preset===direction))){refFilter.value=direction;render()}
 else if(cats.includes(category)){state.category=category;$('category').value=category;render()}
}
window.addEventListener('hashchange',restoreCatalogHash);restoreCatalogHash();

