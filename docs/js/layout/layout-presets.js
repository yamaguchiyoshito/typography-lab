// Stable string IDs. The two axes are independent, and "original" never changes legacy pixels.
const typographyPresets=[
 ['original','標準','標準','元の文字組みを維持する。'],
 ['wide','疎組み','字間','文字間隔を広げる。'],
 ['tight','密組み','字間','文字間隔を詰める。'],
 ['gradient','字間勾配','字間','左右で間隔を段階的に変える。'],
 ['alternating','交互の字間','字間','長短の間隔を交互に配置する。'],
 ['ascending','漸増サイズ','サイズ','文字を順に拡大する。'],
 ['descending','漸減サイズ','サイズ','文字を順に縮小する。'],
 ['initial','大きな起点文字','サイズ','先頭文字を大きく、後続文字を小さくする。'],
 ['rhythm','大小交互','サイズ','大小が交互に現れる。'],
 ['stair','階段基準線','基準線','基準線を段階的に移動する。'],
 ['wave','波状基準線','基準線','基準線を波状に移動する。'],
 ['stretch','縦長組み','字形比率','文字の縦横比を縦長にする。'],
 ['condense','横長組み','字形比率','文字の縦横比を横長にする。'],
 ['optical-spacing','光学字間','字間','字面の左右の余白を計測し、見た目の間隔を均す。'],
 ['refined-air','静かな疎組み','字間','文字の大きさを保ちながら、一文字ずつ呼吸する余白を与える。'],
 ['compact-ink','字面の密組み','字間','字面の輪郭を基準に間隔を詰め、文字面を凝集させる。'],
 ['word-spaces','語のまとまり','字間','語の境界に余白を置き、語内の字間は締める。'],
 ['kanji-kana','漢字と仮名の対比','サイズ','漢字の骨格を残し、仮名を控えめな尺度にする。'],
 ['keyword-emphasis','主文字群の強調','サイズ','漢字を含む語など、代表的な文字群を選び穏やかな尺度差をつける。'],
 ['scale-junction','大小の接続','サイズ','語の境界で尺度を切り替え、同じ軸上に大小の文字群を接続する。'],
 ['particle-small','助詞の小組み','サイズ','単独の助詞と推定できる仮名を小さくし、主要語を残す。'],
 ['keyword-weight','主文字群のウェイト','ウェイト','代表的な文字群の筆画を強調し、周囲との強弱をつける。'],
 ['script-weight','字種別ウェイト','ウェイト','漢字の筆画を強く、仮名を静かにしてコントラストを作る。'],
 ['optical-baseline','光学的な基準線','基準線','字面の中心を測り、わずかな上下差を補正する。'],
 ['ink-bottom','字面の下端揃え','基準線','字面の下端を揃え、異なる字種を一本の線に乗せる。'],
 ['word-density','語群の密度差','字間','代表的な語を凝集させ、周囲の語をゆったり組む。'],
 ['asymmetric-space','非対称の余白','字間','語の境界に向けて余白を徐々に開き、静かな方向性を作る。'],
 ['punctuation-fit','約物の詰め','和欧混植','句読点・括弧の空きを抑え、本文の字面を連続させる。'],
 ['mixed-script','和欧の字面調和','和欧混植','欧文と数字の尺度を和文の字面に合わせる。'],
 ['contour-kerning','輪郭カーニング','字間','字形の行別輪郭を計測し、隣接文字の衝突を避けながら間隔を詰める。'],
 ['script-boundary','和欧境界調整','和欧混植','和文と欧文が接する境界にだけ余白を加える。'],
 ['proportional-kana','プロポーショナル仮名','字間','仮名の実際の字面幅で送りを調整する。'],
 ['ink-balance','インク量の均衡','ウェイト','字面の黒量を計測して筆画の強さを補正する。'],
 ['area-balance','面積均衡','サイズ','字面面積の大小を穏やかな尺度差で補正する。'],
 ['ink-top','字面の上端揃え','基準線','文字の上端を同じ光学的な線に揃える。'],
 ['mixed-baseline','和欧基準線調整','和欧混植','和文の下端と欧文の基準線を近づける。'],
 ['hanging-punctuation','句読点のぶら下げ','約物','行末の句読点を本文の揃え位置から外へ出す。'],
 ['bracket-hierarchy','括弧内の階層化','約物','括弧で囲まれた文字を小さく控えめに組む。'],
 ['tate-chu-yoko','縦中横','縦組み','縦列内の短い欧数字を横一列にまとめる。'],
 ['vertical-punctuation','約物の方向最適化','縦組み','縦書きの句読点や括弧の位置・方向を調整する。'],
 ['latin-shaping','欧文連字組み','和欧混植','欧文を語単位で組み、原形はブラウザのカーニングと連字を活用する。']
];
const layoutPresets=[
 ['original','標準','標準','元の画面構成を維持する。'],
 ['vertical','縦組み','書字方向','上から下への縦列に配置する。'],
 ['rows','二段組み','行・段','二つの行に折り返す。'],
 ['snake','蛇行組み','行・段','行ごとに方向を反転する。'],
 ['diagonal','対角線','基準線','画面の対角に沿って配置する。'],
 ['arc','弧状配置','曲線','半円弧に沿って配置する。'],
 ['circle','円周配置','曲線','円周に文字を配置する。'],
 ['spiral','螺旋配置','曲線','中心から外側に向かう螺旋を描く。'],
 ['sine','正弦曲線','曲線','横方向の正弦波に沿って配置する。'],
 ['grid','均等グリッド','分割','均等な格子に文字を置く。'],
 ['columns','二カラム','分割','左右の列に文字を振り分ける。'],
 ['split','非対称分割','分割','左右の異なる面積を使う。'],
 ['corners','四隅配置','構図','四隅に文字群を置く。'],
 ['offset','偏心構成','構図','文字群を左上に偏らせる。'],
 ['focus','中央集中','構図','中心に向かって尺度と距離を圧縮する。'],
 ['constellation','星座配置','関係','決定的な準乱数で点在させる。'],
 ['orbit','同心円配置','関係','内周と外周の二つに振り分ける。'],
 ['editorial-margin','余白の中の一行','ミニマリズム','広い余白を残し、左下に小さな一行を置く。'],
 ['editorial-corner','右上の小さな組版','ミニマリズム','右上にまとまった文字列を置き、余白を主役にする。'],
 ['editorial-asym','非対称の見出し','エディトリアル','大きな前半と右寄せの小さな後半で主従を作る。'],
 ['editorial-stack','左軸の段組み','エディトリアル','文字列を複数行に分け、左端を揃えて行の幅に差をつける。'],
 ['editorial-grid','モジュラー組版','モダニズム','等幅の二つのカラムに文字群を左揃えで分配する。'],
 ['editorial-cross','水平と垂直の軸','モダニズム','垂直の主文字群と水平の副文字群を同じ軸で接続する。'],
 ['editorial-arc','弧の見出し','実験的組版','余裕のある弧に沿う、読みやすい緩やかな文字列。'],
 ['editorial-cut','大文字の裁ち落とし','ポスター','最初の文字を画面外へ裁ち落とし、残る文字を小さく置く。'],
 ['editorial-scale','巨大な起点','ポスター','一文字を巨大化し、後続の文字を静かな一行にする。'],
 ['editorial-block','圧縮された文字面','ポスター','大きな文字を二行に組み、密度のある形を作る。'],
 ['editorial-islands','断片と沈黙','詩的構成','三つの文字群を異なる余白と重心で離して配置する。'],
 ['editorial-echo','静かな反復','詩的構成','一つの明瞭な文字列と淡い反復を同じ左軸に置く。'],
 ['editorial-overlay','異なる尺度の重層','空間的構成','巨大な淡い文字面に、小さな明瞭な文字列を重ねる。'],
 ['editorial-spiral','内から外へ','実験的組版','内側の小さな一行から外側の大きな一行へ、紙面を開く。'],
 ['editorial-justify','両端揃えの文字面','モダニズム','複数行の字間を調節して同じ左右端に揃える。'],
 ['editorial-center-stack','中央軸の段組み','モダニズム','異なる幅の行を中央軸に揃える。'],
 ['editorial-right-stack','右軸の段組み','モダニズム','右端を共通軸として異なる幅の行を配置する。'],
 ['editorial-baseline','共通ベースライン','モダニズム','大きな文字群と小さな文字群を同じ下端に置く。'],
 ['editorial-marginalia','欄外注記','エディトリアル','主文字群の横に縦方向の小さな注記を配置する。'],
 ['editorial-spread','見開き構成','エディトリアル','中央に綴じ目の余白を残し左右の紙面を使う。'],
 ['editorial-upper','上部集約','エディトリアル','上側に複数行をまとめ、下側を大きな余白にする。'],
 ['editorial-reading','二段階の読順','エディトリアル','小さな導入から大きな結論へ視線を移す。'],
 ['editorial-void','中央の空白','詩的構成','中央に広い空隙を残して両側へ文字群を分ける。'],
 ['editorial-diagonal-void','対角の余白','詩的構成','左上と右下の小さな文字群の間を空ける。'],
 ['editorial-fullbleed','全面裁ち落とし','ポスター','文字列を大きく二行に広げ、画面の縁で裁ち落とす。'],
 ['editorial-section','断面構成','ポスター','巨大な文字列の一部を画面端で切り取り、別の行に全文を残す。'],
 ['editorial-dual-scale','二重スケール','ポスター','同じ文字列を大小二つの尺度で別々に明瞭に見せる。'],
 ['editorial-symmetry','完全対称','モダニズム','中央軸の両側に同じ文を対称的な量で置く。'],
 ['editorial-depth','奥行きのある文字面','空間的構成','奥の小さな淡い文字群と手前の大きな文字群で遠近を作る。'],
 ['editorial-oblique-cross','交差する二軸','実験的組版','水平と緩い斜めの文字群を交差させる。']
];
if(typeof formatLayoutRows!=='undefined')layoutPresets.push(['format-auto','媒体に合わせる','媒体別レイアウト','選択中のフォーマットに適応する。'],...formatLayoutRows);
function validPreset(rows,id){return rows.some(r=>r[0]===id)?id:'original'}
// Preserve every former ID and its drawing. Only curation/order changes.
const recommendedLayoutIds=['original','editorial-margin','editorial-corner','editorial-asym','editorial-stack','editorial-grid','editorial-cross','editorial-cut','editorial-scale','editorial-block','editorial-islands','editorial-echo','editorial-overlay','editorial-arc','editorial-spiral','vertical','diagonal','split','offset'];
const advancedLayoutIds=layoutPresets.slice(layoutPresets.findIndex(r=>r[0]==='editorial-justify')).map(r=>r[0]);
recommendedLayoutIds.push(...advancedLayoutIds);
const isRecommendedLayout=id=>recommendedLayoutIds.includes(id);
const orderedLayoutPresets=()=>[...recommendedLayoutIds.map(id=>layoutPresets.find(row=>row[0]===id)),...layoutPresets.filter(row=>!isRecommendedLayout(row[0]))];
const recommendedTypographyIds=['original','optical-spacing','refined-air','compact-ink','word-spaces','kanji-kana','keyword-emphasis','scale-junction','particle-small','keyword-weight','script-weight','optical-baseline','ink-bottom','word-density','asymmetric-space','punctuation-fit','mixed-script','wide','tight','initial'];
const advancedTypographyIds=typographyPresets.slice(typographyPresets.findIndex(r=>r[0]==='contour-kerning')).map(r=>r[0]);
recommendedTypographyIds.push(...advancedTypographyIds);
for(const [id,name,desc,,,axis] of metaGlyphSpecs){
 const row=['meta-'+id,name,'字形構成',desc];
 if(axis==='typography'){typographyPresets.push(row);recommendedTypographyIds.push(row[0])}
 else{layoutPresets.push(row);recommendedLayoutIds.push(row[0])}
}
typographyPresets.push(...popTypographyRows);layoutPresets.push(...popLayoutRows);recommendedTypographyIds.push(...popTypographyRows.map(r=>r[0]));recommendedLayoutIds.push(...popLayoutRows.map(r=>r[0]));
typographyPresets.push(...swissTypographyRows);
layoutPresets.push(...swissLayoutRows);
recommendedTypographyIds.push(...swissTypographyRows.map(r=>r[0]));
recommendedLayoutIds.push(...swissLayoutRows.map(r=>r[0]));
const isRecommendedTypography=id=>recommendedTypographyIds.includes(id);
const isEditorialTypography=id=>!id.startsWith('pop-')&&!isMetaPreset(id)&&isRecommendedTypography(id)&&!['original','wide','tight','initial'].includes(id);
const orderedTypographyPresets=()=>[...recommendedTypographyIds.map(id=>typographyPresets.find(row=>row[0]===id)),...typographyPresets.filter(row=>!isRecommendedTypography(row[0]))];
const isAdvancedTypography=id=>advancedTypographyIds.includes(id);
const verticalTypographyLayouts=['vertical','columns','editorial-cross','editorial-marginalia'];
const typographySampleLayout=id=>['tate-chu-yoko','vertical-punctuation'].includes(id)?'vertical':'original';
const advancedSamples={'contour-kerning':'AVATAR かたち','script-boundary':'認識ABCかたち','proportional-kana':'あいうえおのかたち','ink-balance':'認識のかたち','area-balance':'認識のかたち','ink-top':'認識abcかたち','mixed-baseline':'認識 Form','hanging-punctuation':'認識のかたち。','bracket-hierarchy':'認識（かたち）','tate-chu-yoko':'認識12のかたち','vertical-punctuation':'「認識」、かたち。','latin-shaping':'AVATAR office'};
const layoutApplicable=(id,text)=>!advancedLayoutIds.includes(id)||Array.from(text.trim()).length>=2;
function typographyApplicable(id,text,layout){
 const ja=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text),latin=/[A-Za-z0-9]/.test(text),vertical=verticalTypographyLayouts.includes(layout);
 if(id==='original'||isMetaPreset(id))return true;
 const strictlyVertical=['vertical','columns'].includes(layout),runless=['diagonal','split','editorial-arc','circle','spiral','arc','sine','orbit','constellation','corners','grid','snake'].includes(layout);
 if(['contour-kerning','script-boundary','proportional-kana','mixed-baseline','latin-shaping'].includes(id)&&(strictlyVertical||runless))return false;
 if(['mixed-script','script-boundary','mixed-baseline'].includes(id))return ja&&latin;
 if(id==='proportional-kana')return /[ぁ-ゖァ-ヺ]/.test(text);
 if(id==='hanging-punctuation')return /[、。！？,.!?]\s*$/.test(text);
 if(id==='bracket-hierarchy')return /[（(「『【].+?[）)」』】]/.test(text);
 if(id==='tate-chu-yoko')return vertical&&(text.match(/[A-Za-z0-9]+/g)??[]).some(s=>s.length>=2&&s.length<=3);
 if(id==='vertical-punctuation')return vertical&&/[、。！？「」『』（）ー]/.test(text);
 if(id==='latin-shaping')return /[A-Za-z]{2}/.test(text);
 if(id==='punctuation-fit')return /[、。！？「」『』（）・，．：；…]/.test(text);
 return Array.from(text.trim()).length>=2;
}
const typographySample=id=>advancedSamples[id]??(id==='punctuation-fit'?'「認識」、かたち。':id==='mixed-script'?'認識 / FORM 2026':['keyword-weight','script-weight'].includes(id)?'認識のかたちと世界':'認識のかたち');
function nextPresetId(rows,id){const ids=rows===layoutPresets?recommendedLayoutIds:rows===typographyPresets?recommendedTypographyIds:rows.map(r=>r[0]);return ids[(ids.indexOf(id)+1)%ids.length]}
function fillPresetSelect(el,rows){
 const append=(parent,row)=>{const o=document.createElement('option');o.value=row[0];o.textContent=row[1];parent.append(o)};
 const layout=rows===layoutPresets,label=layout?'レイアウト':'文字組み';
 append(el,rows[0]);const curated=document.createElement('optgroup'),experimental=document.createElement('optgroup'),meta=document.createElement('optgroup');meta.label='字形構成';const pop=document.createElement('optgroup');pop.label='Pop Art';curated.label='推奨'+label;experimental.label='実験的'+label+'（従来）';
 const swiss=document.createElement('optgroup');swiss.label='Swiss Modernism';
 const mediaGroups=new Map();
 for(const row of (layout?orderedLayoutPresets():orderedTypographyPresets()).slice(1)){
  if(layout&&row[0]==='format-auto'){append(el,row);continue}
  if(layout&&typeof formatLayoutSpecs!=='undefined'&&formatLayoutSpecs.has(row[0])){
   const id=formatLayoutSpecs.get(row[0]).id;
   if(!mediaGroups.has(id)){const group=document.createElement('optgroup');group.label='媒体 · '+formatById.get(id)[1];mediaGroups.set(id,group)}
   append(mediaGroups.get(id),row);continue
  }
  if(row[0].startsWith('swiss-')){append(swiss,row);continue}
  append(row[0].startsWith('pop-')?pop:isMetaPreset(row[0])?meta:(layout?isRecommendedLayout:isRecommendedTypography)(row[0])?curated:experimental,row);
 }
 el.append(curated,pop,swiss,meta,...mediaGroups.values(),experimental);
}
