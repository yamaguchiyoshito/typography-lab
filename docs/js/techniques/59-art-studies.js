// Public IDs 1320–1344. These compositions draw type and its surroundings
// together. A plain background is intentional: a second texture is optional.
const artStudyFirst=1319;
const artStudyGroups=[
 ['bauhaus','Bauhaus','形の大きさ','軸の位置',[
  ['接線と円','題字の左端を円の接線に、副題を中心線に結ぶ。'],
  ['斜軸構成','斜めの帯と平行に文字を置き、帯の縁で情報を分ける。'],
  ['円弧の内側','円の内側に収まる横幅を一行ずつ測る。']]],
 ['op-art','Op Art','縞の密度','変調の深さ',[
  ['波の屈折','連続する縦縞が字の内側で強くたわむ。'],
  ['線幅の反転','横縞の太さを反転させ、円と文字を浮かせる。'],
  ['交差する格子','二組の斜線が字面で交差し、干渉縞を作る。'],
  ['同心の波紋','一点を巡る楕円の間隔と位相が文字を描く。']]],
 ['japanese-minimalism','Japanese Minimalism','字面の大きさ','余白の配分',[
  ['一字の余白','先頭の一字を取り出し、残りの語と余白を分け合う。'],
  ['二列の間','異なる重さの縦組みを対置し、列の間を広く取る。'],
  ['紙端の署名','片側の端に太い活字を寄せ、一つの重心を作る。']]],
 ['riso-print','Riso Print','インクの濃度','版のずれ',[
  ['二色刷り','一版の網点を別のインクで刷った題字が横切る。'],
  ['重ね活字','傾きの異なる二つの版を重ねて第三の色を作る。'],
  ['分版見本','升目ごとに地と文字を刷るインクを入れ替える。']]],
 ['brutalism','Brutalism','活字の圧縮','面の比率',[
  ['圧縮見出し','行ごとに文字幅を変え、左右の両端を揃える。'],
  ['切断面','端で切れる巨大な一字と全文を並べ、断片と語を行き来する。'],
  ['反転ブロック','字面の幅に合わせた塊から文字を抜く。']]],
 ['cinematic','Cinematic','光の強さ','光の位置',[
  ['残光の水平線','暗い画面に細い光を通し、間を開けた題字を照らす。'],
  ['字面の窓','明暗の異なる遠景を大きな字の中だけに映す。'],
  ['輪郭の灯り','暗い字面の縁から光をにじませる。']]],
 ['organic','Organic','曲線の振幅','流れの密度',[
  ['流線の帯','帯の上下が描く曲線に従って文字を伸縮させる。'],
  ['植物標本','直立した文字の間から細い茎が伸びる。'],
  ['花弁の環','空白の中心を囲んで文字と輪郭のひだが連なる。']]],
 ['glitch','Glitch','破損の範囲','ずれ幅',[
  ['走査のずれ','文字の一部を細い帯にして横へずらす。'],
  ['欠けた画素','一か所の字画が矩形の粒にほどけ、離れた位置に残る。'],
  ['信号の残像','一部分だけ色を分離し、遅れて届く残像を作る。']]]
];
const artStudies=[];
// Numbers between two groups may belong to other techniques.
const isArtStudy=id=>!!artStudies[id-artStudyFirst];
// first: where a direction which already has compositions goes on counting.
function registerArtStudies(firstId,groups,{still=false,first=0,covers=false}={}){
 if(firstId<artStudyFirst+artStudies.length)throw Error('Unexpected Art Direction ID '+firstId);
 artStudies.length=firstId-artStudyFirst;
 const additions=groups.flatMap(([direction,category,p1,p2,styles])=>
  styles.map(([name,description],index)=>({direction,category,index:index+first,name,description,p1,p2,still,covers})));
 artStudies.push(...additions);
 registerTechniques(additions.map((r,i)=>[firstId+i,r.name,r.category,r.description,r.p1,r.p2,'Art Direction · '+r.category+'。'+r.description]),
  (a,b)=>drawArtStudy(artStudies[mode-artStudyFirst],a,b));
}
registerArtStudies(artStudyFirst,artStudyGroups);
