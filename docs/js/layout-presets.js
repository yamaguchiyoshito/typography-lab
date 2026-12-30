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
 ['orbit','同心円配置','関係','内周と外周の二つに振り分ける。']
];
function validPreset(rows,id){return rows.some(r=>r[0]===id)?id:'original'}
function fillPresetSelect(el,rows){for(const [id,name,cat] of rows){const o=document.createElement('option');o.value=id;o.textContent=name;el.append(o)}}
