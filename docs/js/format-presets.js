// Medium and arrangement are independent. Ratios are width / height.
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
const formatIds=formatRows.map(r=>r[0]),formatById=new Map(formatRows.map(r=>[r[0],r]));
const formatLayoutSpecs=new Map();
const formatLayoutRows=formatRows.flatMap(([id,name,,,kind,plans])=>plans.map((plan,i)=>{
 const key='editorial-format-'+id+'-'+(i+1);
 const label=(id==='spread'?['左右分割','対向配置','中央横断']:id==='phone'?['中央下部','縦方向分散','下端配置']:id==='book'?['上部題字','中央段組み','下部題字']:['主構成','余白構成','対照構成'])[i];
 formatLayoutSpecs.set(key,{id,plan});return [key,name+'・'+label,'媒体別レイアウト',name+'の比率に合わせた'+label];
}));
const formatDefault={id:'screen',margin:20,mockup:false,exportMockup:false};
function formatState(v={}){const raw=v.margin,n=raw==null||raw===''?20:Number(raw);return {id:formatById.has(v.id)?v.id:'screen',margin:Number.isFinite(n)?Math.round(Math.max(5,Math.min(35,n))):20,mockup:v.mockup===true||v.mockup==='1',exportMockup:v.exportMockup===true||v.exportMockup==='1'}}
function formatFromParams(p){return formatState({id:p.get('format'),margin:p.get('matMargin'),mockup:p.get('mockup'),exportMockup:p.get('exportMockup')})}
function formatParams(v){return v.id==='screen'&&!v.mockup&&!v.exportMockup&&v.margin===20?{}:{format:v.id,matMargin:v.margin,mockup:v.mockup?'1':'0',exportMockup:v.exportMockup?'1':'0'}}
function formatAutoLayout(id){return id==='screen'?'original':'editorial-format-'+id+'-1'}
