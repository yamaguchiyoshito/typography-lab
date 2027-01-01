import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import vm from 'node:vm';
const sources=['art-looks','art-compositions','art-directions','art-select','art-direction'].map(f=>new URL('../docs/js/'+f+'.js',import.meta.url)),target=new URL('../design/ART_DIRECTION.md',import.meta.url);
const context=vm.createContext({});vm.runInContext(sources.map(f=>readFileSync(f,'utf8')).join('\n;\n'),context);
const profiles=vm.runInContext('ArtDirection.activeProfiles',context);
let doc='# Art Direction — デザイン規則\n\n各方向性は見た目の違いではなく視覚的な判断基準である。方向性が成立する結合レシピだけを使用する。個別軸を固定した場合は手動設定を尊重する。ただし画面全体を描く構図は、固定したレイアウト・文字組みを重ねない。\n\n- 文字表現の原形を残し、主題と余白の関係を明確にする。\n- 一つの方向性で同じ構図・字面・色面・質感の論理を繰り返す。\n- 方向性を増やす前に、既存の作品を見比べて品質を評価する。\n- 主題に漢字・かなを含む場合は和文、それ以外は欧文の候補を使う。Blackletter は欧文を含むときに欧文の書体を使う。\n- 初回と索引は各リストの先頭、変奏は同じリストから選ぶ。Theater で指定したローカル書体と固定した書体を尊重する。\n- 旧方向性は明示された共有URLからのみ再現できる。\n- ユーザーが音響・ジャケット連動などを選んだ場合は明示指定を優先する。\n\n';
for(const p of profiles){const r=p.rule;doc+='## '+p.name+'\n\n';for(const [key,value] of [['設計意図',r.intent],['構図',r.composition],['文字組み・書体',r.type],['書体候補',r.fontGuide],['配色',r.color],['背景・質感',r.surface],['避ける表現',r.avoid],['入力と操作',r.input]])if(value)doc+='- **'+key+'**：'+value+'\n';doc+='\n';}
if(process.argv.includes('--check')){if(readFileSync(target,'utf8')!==doc)throw Error('Run npm run art:sync to update design/ART_DIRECTION.md');}
else{mkdirSync(new URL('../design/',import.meta.url),{recursive:true});writeFileSync(target,doc)}
console.log('Art Direction rules:',profiles.length);
