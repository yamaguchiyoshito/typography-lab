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
 ['condense','横長組み','字形比率','文字の縦横比を横長にする。']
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
 ['editorial-spiral','内から外へ','実験的組版','内側の小さな一行から外側の大きな一行へ、紙面を開く。']
];
function validPreset(rows,id){return rows.some(r=>r[0]===id)?id:'original'}
// Preserve every former ID and its drawing. Only curation/order changes.
const recommendedLayoutIds=['original','editorial-margin','editorial-corner','editorial-asym','editorial-stack','editorial-grid','editorial-cross','editorial-cut','editorial-scale','editorial-block','editorial-islands','editorial-echo','editorial-overlay','editorial-arc','editorial-spiral','vertical','diagonal','split','offset'];
const isRecommendedLayout=id=>recommendedLayoutIds.includes(id);
const orderedLayoutPresets=()=>[...recommendedLayoutIds.map(id=>layoutPresets.find(row=>row[0]===id)),...layoutPresets.filter(row=>!isRecommendedLayout(row[0]))];
function nextPresetId(rows,id){const ids=rows===layoutPresets?recommendedLayoutIds:rows.map(r=>r[0]);return ids[(ids.indexOf(id)+1)%ids.length]}
function fillPresetSelect(el,rows){
 const append=(parent,row)=>{const o=document.createElement('option');o.value=row[0];o.textContent=row[1];parent.append(o)};
 if(rows!==layoutPresets){for(const row of rows)append(el,row);return}
 append(el,layoutPresets[0]);const curated=document.createElement('optgroup'),experimental=document.createElement('optgroup');curated.label='推奨レイアウト';experimental.label='実験的レイアウト（従来）';
 for(const row of orderedLayoutPresets().slice(1))append(isRecommendedLayout(row[0])?curated:experimental,row);
 el.append(curated,experimental);
}
