// Medium and arrangement are independent. Ratios are width / height.
const swissFormatIndex={book:0,magazine:0,album:1,square:1,'mat-square':1,phone:2};
const formatRows=[
 ['screen','フルスクリーン',0,'画面比率','screen',[[1,.5,.50,.84,.28,'center'],[1,.10,.81,.72,.12,'left'],[2,.5,.50,.92,.44,'center']]],
 ['book','書影',2/3,'2:3','book',[[2,.10,.28,.81,.30,'left'],[3,.50,.47,.77,.23,'center'],[1,.87,.75,.80,.14,'right']]],
 ['album','音楽アルバム',1,'1:1','album',[[2,.50,.49,.80,.31,'center'],[1,.09,.12,.78,.10,'left'],[2,.90,.75,.84,.37,'right']]],
 ['phone','スマホ壁紙',9/19.5,'9:19.5','phone',[[2,.50,.68,.81,.26,'center'],[3,.12,.55,.76,.23,'left'],[1,.50,.84,.82,.15,'center']]],
 ['square','スクエア',1,'1:1','plain',[[2,.50,.50,.88,.34,'center'],[1,.50,.50,.91,.24,'center'],[3,.10,.48,.77,.26,'left']]],
 ['mat-square','マットスクエア',1,'1:1','mat',[[2,.50,.50,.78,.28,'center'],[1,.10,.82,.76,.12,'left'],[2,.88,.31,.72,.25,'right']]],
 ['landscape','ランドスケープ',3/2,'3:2','plain',[[1,.50,.50,.81,.28,'center'],[2,.10,.48,.78,.27,'left'],[1,.90,.80,.73,.16,'right']]],
 ['cinema','シネマ',2.39,'2.39:1','plain',[[1,.50,.50,.76,.32,'center'],[1,.09,.62,.64,.29,'left'],[1,.50,.81,.68,.13,'center']]],
 ['poster','ポスター',1/Math.SQRT2,'1:√2','poster',[[3,.10,.43,.87,.39,'left'],[2,.50,.52,.94,.43,'center'],[1,.10,.79,.83,.19,'left']]],
 ['postcard','ポストカード',3/2,'3:2','plain',[[1,.10,.74,.79,.16,'left'],[2,.50,.46,.79,.29,'center'],[1,.89,.23,.76,.14,'right']]],
 ['art-print','アートプリント',4/5,'4:5','frame',[[2,.50,.47,.77,.27,'center'],[1,.10,.83,.74,.12,'left'],[3,.88,.44,.76,.24,'right']]],
 ['banner','ワイドバナー',3,'3:1','plain',[[1,.50,.50,.92,.53,'center'],[1,.08,.49,.80,.41,'left'],[1,.91,.53,.82,.37,'right']]],
 ['magazine','雑誌表紙',3/4,'3:4','book',[[2,.10,.23,.85,.32,'left'],[1,.50,.15,.86,.21,'center'],[3,.90,.64,.76,.29,'right']]],
 ['spread','見開き',3/2,'3:2','spread',[[2,.10,.35,.38,.28,'left'],[2,.90,.58,.39,.30,'right'],[1,.50,.52,.88,.25,'center']]]
];
// Explicit, medium-specific run geometry (x/y/width in artboard fractions;
// em relative to short side). Existing IDs and original plans remain intact.
const HRun=(x,y,w,em,align='left',extra={})=>({x,y,w,em,align,...extra});
const VRun=(x,y,w,em,align='center')=>HRun(x,y,w,em,align,{vertical:true});
const DRun=(x,y,w,em,angle,align='center')=>HRun(x,y,w,em,align,{angle});
const JRun=(x,y,w,em)=>HRun(x,y,w,em,'left',{justify:true});
const formatPlan=(name,...runs)=>({name,runs});
const fmtP=formatPlan,fmtH=HRun,fmtV=VRun,fmtD=DRun,fmtJ=JRun;
const additionalFormatPlans={
 screen:[fmtP('スケールの対照',fmtH(.10,.38,.70,.42),fmtH(.90,.71,.54,.14,'right')),fmtP('対角の余白',fmtH(.10,.20,.48,.18),fmtH(.90,.80,.48,.12,'right'))],
 book:[fmtP('右軸縦組み',fmtV(.77,.40,.67,.22),fmtV(.35,.57,.57,.16)),fmtP('主題の階層',fmtH(.12,.24,.76,.31),fmtH(.12,.63,.66,.13))],
 album:[fmtP('象徴と題字',fmtH(.50,.40,.74,.46,'center'),fmtH(.50,.78,.65,.11,'center')),fmtP('四隅の対角',fmtH(.10,.14,.58,.18),fmtH(.90,.84,.58,.20,'right'))],
 phone:[fmtP('縦の一本軸',fmtV(.50,.57,.66,.25)),fmtP('ロック画面の余白',fmtH(.50,.58,.82,.25,'center'),fmtH(.50,.78,.62,.13,'center'))],
 square:[fmtP('二つの重心',fmtH(.12,.30,.74,.29),fmtH(.88,.72,.67,.28,'right')),fmtP('垂直と水平',fmtV(.23,.50,.68,.22),fmtH(.47,.76,.44,.13))],
 'mat-square':[fmtP('左上の小さな題字',fmtH(.14,.22,.69,.17)),fmtP('中央の縦軸',fmtV(.50,.50,.74,.23))],
 landscape:[fmtP('左右の非対称',fmtH(.10,.42,.49,.30),fmtH(.90,.65,.38,.17,'right')),fmtP('上端と下端',fmtH(.10,.18,.68,.14),fmtH(.90,.82,.61,.20,'right'))],
 cinema:[fmtP('映画的な二段階',fmtH(.50,.39,.67,.36,'center'),fmtH(.50,.69,.65,.13,'center')),fmtP('画面左端の題字',fmtH(.08,.50,.62,.40),fmtH(.93,.76,.31,.15,'right'))],
 poster:[fmtP('縦軸ポスター',fmtV(.69,.44,.72,.30),fmtH(.12,.85,.76,.12)),fmtP('大胆な斜め軸',fmtD(.50,.43,.80,.35,-.17),fmtH(.12,.80,.77,.16))],
 postcard:[fmtP('左余白と右題字',fmtH(.86,.42,.68,.21,'right'),fmtH(.86,.68,.57,.13,'right')),fmtP('文面の二段',fmtH(.12,.40,.74,.17),fmtJ(.12,.68,.72,.16))],
 'art-print':[fmtP('小さな中央像',fmtH(.50,.50,.55,.15,'center')),fmtP('構図の対角',fmtH(.13,.24,.60,.27),fmtH(.87,.77,.59,.16,'right'))],
 banner:[fmtP('左右の量感',fmtH(.08,.50,.49,.49),fmtH(.93,.50,.37,.26,'right')),fmtP('水平二段の題字',fmtH(.50,.27,.88,.35,'center'),fmtH(.50,.75,.76,.30,'center'))],
 magazine:[fmtP('マストヘッドと主題',fmtH(.50,.13,.86,.15,'center'),fmtH(.10,.56,.80,.36)),fmtP('余白をとる縦組み',fmtV(.75,.47,.72,.23),fmtH(.12,.81,.61,.13))],
 spread:[fmtP('左頁の静寂',fmtH(.58,.35,.32,.30),fmtH(.58,.66,.32,.14)),fmtP('左右のベースライン',fmtH(.10,.62,.36,.25),fmtH(.90,.62,.36,.20,'right'))]
};
for(const row of formatRows)row[5].push(...additionalFormatPlans[row[0]]);
formatRows.push(
 ['paperback','文庫本',105/148,'105:148','book',[
 fmtP('縦書きの題字',fmtV(.73,.43,.73,.22),fmtV(.43,.53,.60,.17)),
 fmtP('左上の二段組み',fmtH(.12,.26,.75,.28),fmtH(.12,.57,.68,.17)),
 fmtP('静かな中央組み',fmtH(.50,.43,.76,.23,'center'),fmtH(.50,.64,.65,.16,'center')),
 fmtP('下部の小さな題字',fmtH(.13,.78,.74,.15))]],
 ['shinsho','新書',103/182,'103:182','book',[
 fmtP('縦長の単軸',fmtV(.59,.45,.73,.26)),
 fmtP('上部の主題',fmtH(.12,.19,.76,.32),fmtH(.12,.40,.72,.18)),
 fmtP('下部への重心',fmtH(.50,.65,.77,.27,'center'),fmtH(.50,.81,.63,.12,'center')),
 fmtP('対向する縦組み',fmtV(.74,.34,.55,.22),fmtV(.29,.62,.60,.18))]],
 ['cd-booklet','CDブックレット',2,'2:1','spread',[
 fmtP('両頁の題字',fmtH(.09,.38,.36,.31),fmtH(.91,.65,.36,.23,'right')),
 fmtP('片面のタイトル',fmtH(.56,.36,.37,.27),fmtH(.56,.66,.34,.15)),
 fmtP('見開きの中央軸',fmtH(.50,.50,.86,.37,'center')),
 fmtP('対角のページ構成',fmtH(.08,.18,.35,.17),fmtH(.92,.80,.35,.22,'right'))]],
 ['cassette','カセットJカード',103/65,'103:65','cassette',[
 fmtP('左側の主題',fmtH(.10,.36,.67,.30),fmtH(.10,.64,.67,.15)),
 fmtP('背ラベルとの対比',fmtH(.11,.48,.65,.31),fmtV(.87,.50,.72,.17)),
 fmtP('右寄せの帯',fmtH(.82,.36,.73,.25,'right'),fmtH(.82,.68,.68,.15,'right')),
 fmtP('小さな題字と余白',fmtH(.10,.78,.68,.14))]],
 ['desktop','デスクトップ壁紙',16/9,'16:9','display',[
 fmtP('中央の広い余白',fmtH(.50,.53,.66,.32,'center')),
 fmtP('右下の題字',fmtH(.88,.74,.58,.20,'right')),
 fmtP('左軸の二段',fmtH(.14,.41,.62,.30),fmtH(.14,.66,.54,.15)),
 fmtP('左右の静けさ',fmtH(.10,.22,.46,.20),fmtH(.90,.77,.46,.18,'right'))]],
 ['tablet','タブレット壁紙',4/3,'4:3','display',[
 fmtP('中央の二段',fmtH(.50,.37,.76,.29,'center'),fmtH(.50,.65,.68,.23,'center')),
 fmtP('右端の縦軸',fmtV(.76,.50,.72,.20)),
 fmtP('余白の下部',fmtH(.50,.78,.70,.17,'center')),
 fmtP('対角に響く文字',fmtH(.11,.23,.61,.26),fmtH(.89,.78,.56,.20,'right'))]],
 ['story','SNSストーリー',9/16,'9:16','phone',[
 fmtP('セーフゾーン中央',fmtH(.50,.39,.81,.27,'center'),fmtH(.50,.61,.77,.26,'center')),
 fmtP('縦のメッセージ',fmtV(.50,.49,.61,.25)),
 fmtP('中央下の対比',fmtH(.11,.46,.78,.34),fmtH(.88,.72,.78,.15,'right')),
 fmtP('左右分散',fmtH(.12,.29,.76,.24),fmtH(.88,.65,.76,.22,'right'))]],
 ['social-portrait','SNS縦長投稿',4/5,'4:5','plain',[
 fmtP('面を占める三段',fmtH(.10,.24,.80,.32),fmtH(.10,.50,.80,.29),fmtH(.10,.76,.80,.23)),
 fmtP('余白の中の主題',fmtH(.50,.52,.73,.23,'center')),
 fmtP('大小の非対称',fmtH(.10,.38,.81,.37),fmtH(.90,.73,.70,.14,'right')),
 fmtP('垂直と横の構成',fmtV(.28,.43,.63,.23),fmtH(.50,.76,.40,.17))]],
 ['social-landscape','SNS横長カード',1.91,'1.91:1','plain',[
 fmtP('左右の見出し',fmtH(.10,.49,.48,.32),fmtH(.9,.64,.36,.17,'right')),
 fmtP('中央の太い帯',fmtH(.50,.50,.84,.43,'center')),
 fmtP('上下の視線',fmtH(.11,.22,.78,.19),fmtH(.89,.77,.69,.28,'right')),
 fmtP('片隅の題字',fmtH(.91,.79,.62,.17,'right'))]],
 ['business-card','名刺',91/55,'91:55','card',[
 fmtP('左軸の名刺',fmtH(.11,.43,.78,.23),fmtH(.11,.71,.67,.13)),
 fmtP('右下の余白',fmtH(.88,.74,.72,.19,'right')),
 fmtP('中心のシグネチャ',fmtH(.50,.50,.78,.26,'center')),
 fmtP('左右の情報階層',fmtH(.11,.32,.47,.25),fmtH(.89,.73,.39,.15,'right'))]],
 ['ticket','チケット',5/2,'2.5:1','ticket',[
 fmtP('本券と半券',fmtH(.08,.47,.61,.42),fmtH(.91,.56,.22,.24,'right')),
 fmtP('主題と控え',fmtH(.09,.33,.62,.25),fmtH(.09,.67,.62,.32)),
 fmtP('一本の軸',fmtH(.45,.50,.69,.48,'center')),
 fmtP('下端の小組み',fmtH(.10,.78,.70,.17))]],
 ['strip','短冊',1/3,'1:3','plain',[
 fmtP('縦の一本線',fmtV(.50,.50,.83,.40)),
 fmtP('二列の軸',fmtV(.73,.39,.67,.32),fmtV(.26,.64,.57,.29)),
 fmtP('積層する短い行',fmtH(.50,.24,.83,.34,'center'),fmtH(.50,.49,.83,.34,'center'),fmtH(.50,.74,.83,.34,'center')),
 fmtP('上と下の空白',fmtV(.50,.40,.57,.30),fmtH(.50,.83,.77,.19,'center'))]],
 ['mat-landscape','横長マット',4/3,'4:3','mat',[
 fmtP('中央の静かな一行',fmtH(.50,.50,.74,.22,'center')),
 fmtP('左下の静物的構図',fmtH(.11,.76,.68,.15)),
 fmtP('二段の余白',fmtH(.50,.36,.73,.22,'center'),fmtH(.50,.65,.70,.16,'center')),
 fmtP('右上の小さな題字',fmtH(.88,.22,.67,.16,'right'))]],
 ['mat-portrait','縦長マット',3/4,'3:4','mat',[
 fmtP('中央の縦軸',fmtV(.50,.50,.72,.23)),
 fmtP('上部の空白',fmtH(.50,.40,.75,.27,'center'),fmtH(.50,.67,.68,.16,'center')),
 fmtP('左下の一行',fmtH(.12,.78,.72,.15)),
 fmtP('対角の小さな題字',fmtH(.13,.25,.66,.19),fmtH(.87,.74,.63,.16,'right'))]],
 ['wall-caption','展覧会キャプション',5/2,'2.5:1','sign',[
 fmtP('左揃えの題字',fmtH(.09,.37,.81,.29),fmtH(.09,.69,.70,.17)),
 fmtP('均衡する一行',fmtH(.50,.50,.80,.29,'center')),
 fmtP('主題と補助文字',fmtH(.09,.52,.51,.34),fmtH(.91,.56,.30,.17,'right')),
 fmtP('下端の静かな組み',fmtH(.09,.79,.81,.17))]],
 ['package-label','包装ラベル',5/3,'5:3','label',[
 fmtP('中心のブランド文字',fmtH(.50,.43,.81,.34,'center'),fmtH(.50,.73,.67,.15,'center')),
 fmtP('左右の情報量',fmtH(.10,.41,.51,.29),fmtH(.90,.69,.31,.17,'right')),
 fmtP('枠内の余白',fmtH(.50,.50,.66,.25,'center')),
 fmtP('斜めのアクセント',fmtD(.50,.42,.75,.30,-.12),fmtH(.50,.76,.68,.13,'center'))]]
);
const formatCategories={
 screen:'デジタル',book:'出版・編集',album:'音楽',phone:'デジタル',square:'グラフィック','mat-square':'アート・展示',landscape:'グラフィック',cinema:'デジタル',poster:'グラフィック',postcard:'印刷・プロダクト','art-print':'アート・展示',banner:'デジタル',magazine:'出版・編集',spread:'出版・編集',paperback:'出版・編集',shinsho:'出版・編集','cd-booklet':'音楽',cassette:'音楽',desktop:'デジタル',tablet:'デジタル',story:'SNS','social-portrait':'SNS','social-landscape':'SNS','business-card':'印刷・プロダクト',ticket:'印刷・プロダクト',strip:'グラフィック','mat-landscape':'アート・展示','mat-portrait':'アート・展示','wall-caption':'アート・展示','package-label':'印刷・プロダクト'
};
const formatIds=formatRows.map(r=>r[0]),formatById=new Map(formatRows.map(r=>[r[0],r]));
const formatLayoutSpecs=new Map();
const formatLayoutRows=formatRows.flatMap(([id,name,,,kind,plans])=>plans.map((plan,i)=>{
 const key='editorial-format-'+id+'-'+(i+1);
 const label=plan.name??(id==='spread'?['左右分割','対向配置','中央横断']:id==='phone'?['中央下部','縦方向分散','下端配置']:id==='book'?['上部題字','中央段組み','下部題字']:['主構成','余白構成','対照構成'])[i];
 formatLayoutSpecs.set(key,{id,plan,label});return [key,name+'・'+label,'媒体別 / '+formatCategories[id],name+'の比率に合わせた'+label];
}));
const formatDefault={id:'screen',margin:20,mockup:false,exportMockup:false};
function formatState(v={}){const raw=v.margin,n=raw==null||raw===''?20:Number(raw);return {id:formatById.has(v.id)?v.id:'screen',margin:Number.isFinite(n)?Math.round(Math.max(5,Math.min(35,n))):20,mockup:v.mockup===true||v.mockup==='1',exportMockup:v.exportMockup===true||v.exportMockup==='1'}}
function formatFromParams(p){return formatState({id:p.get('format'),margin:p.get('matMargin'),mockup:p.get('mockup'),exportMockup:p.get('exportMockup')})}
function formatParams(v){return v.id==='screen'&&!v.mockup&&!v.exportMockup&&v.margin===20?{}:{format:v.id,matMargin:v.margin,mockup:v.mockup?'1':'0',exportMockup:v.exportMockup?'1':'0'}}
function formatAutoLayout(id){return id==='screen'?'original':'editorial-format-'+id+'-1'}
