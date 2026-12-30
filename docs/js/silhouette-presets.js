// Stable independent layer; coordinates are normalized to the artwork rather than viewport.
const silhouetteDefault={id:'none',layout:'center',interaction:'behind',scale:100,x:50,y:50,opacity:65};
const silhouetteLegacyLayouts=[
 ['center','中央','単体',[[.5,.5,.78]]],['left','左寄せ','単体',[[.27,.5,.78]]],['right','右寄せ','単体',[[.73,.5,.78]]],['top','上方','単体',[[.5,.25,.52]]],['bottom','下方','単体',[[.5,.76,.52]]],
 ['top-left','左上','余白',[[.21,.23,.42]]],['top-right','右上','余白',[[.79,.23,.42]]],['bottom-left','左下','余白',[[.21,.77,.42]]],['bottom-right','右下','余白',[[.79,.77,.42]]],['tiny','遠景','余白',[[.5,.75,.23]]],
 ['large','巨大','切断',[[.5,.5,1.5]]],['crop-left','左端断片','切断',[[.03,.5,1.3]]],['crop-right','右端断片','切断',[[.97,.5,1.3]]],['crop-top','上端断片','切断',[[.5,.08,1.15]]],['crop-bottom','下端断片','切断',[[.5,.94,1.15]]],
 ['pair','対面','複数',[[.3,.55,.65],[.7,.55,.65,0,-1]]],['parallel','並行','複数',[[.3,.55,.65],[.7,.55,.65]]],['asymmetry','大小対比','複数',[[.25,.6,.49],[.71,.51,.94]]],['stack','上下対比','複数',[[.5,.25,.45],[.5,.75,.45,0,-1]]],['cross','交差','複数',[[.42,.5,.85,-25],[.58,.5,.85,25,-1]]],
 ['trio','三人','反復',[[.2,.55,.48],[.5,.55,.6],[.8,.55,.48]]],['row','横列','反復',Array.from({length:5},(_,i)=>[.1+i*.2,.6,.4])],['column','縦列','反復',Array.from({length:4},(_,i)=>[.5,.13+i*.24,.23])],['grid','格子','反復',Array.from({length:9},(_,i)=>[.17+i%3*.33,.17+Math.floor(i/3)*.33,.29])],['crowd','群衆','反復',Array.from({length:12},(_,i)=>[.08+i%6*.17,.35+Math.floor(i/6)*.37,.42,0,i%2?-1:1])],
 ['diagonal','対角線','軌跡',Array.from({length:5},(_,i)=>[.12+i*.19,.8-i*.15,.36])],['ascending','上昇','軌跡',Array.from({length:5},(_,i)=>[.12+i*.19,.83-i*.15,.22+i*.065])],['descending','下降','軌跡',Array.from({length:5},(_,i)=>[.12+i*.19,.17+i*.15,.48-i*.06])],['arc','弧','軌跡',Array.from({length:5},(_,i)=>[.12+i*.19,.28+Math.pow((i-2)/2,2)*.42,.33])],['orbit','環','軌跡',Array.from({length:8},(_,i)=>[.5+.33*Math.cos(i*Math.PI/4),.5+.33*Math.sin(i*Math.PI/4),.28,i*45])],
 ['echo','残像','時間',Array.from({length:6},(_,i)=>[.2+i*.12,.5,.72,0,1,.18+i*.16])],['recede','遠近','時間',Array.from({length:5},(_,i)=>[.15+i*.18,.75-i*.1,.9-i*.16,0,1,1-i*.14])],['fan','扇','時間',Array.from({length:5},(_,i)=>[.5,.64,.65,-60+i*30,1,.56])],['wave','波列','時間',Array.from({length:7},(_,i)=>[.08+i*.14,.5+.21*Math.sin(i),.3])],['scatter','散在','時間',[[.14,.2,.3,12],[.78,.19,.35,-10],[.44,.48,.45],[.22,.8,.26,-22],[.84,.75,.42,15]]],
 ['tilt-left','左傾斜','方向',[[.5,.5,.8,-32]]],['tilt-right','右傾斜','方向',[[.5,.5,.8,32]]],['horizontal','横転','方向',[[.5,.5,.9,90]]],['upside-down','反転','方向',[[.5,.5,.78,180]]],['mirror','鏡像','方向',[[.5,.5,.78,0,-1]]]
];
// Editorial compositions are meaningful relationships, not arbitrary transforms.
// Legacy IDs remain renderable through URLs, but are not exposed in new selections.
const silhouetteLayouts=[
 ['gaze','視線の先','視線','横顔の向く先に見出しを配置し、視線で文字へ導く。','work-04'],
 ['editorial-person','人物と余白','主役','人物を主役にし、残された余白に文字を組む。','human-21'],
 ['body-motion','動きの先','運動','歩行・走行・伸腕の方向へ文字を展開する。','work-05'],
 ['human-scale','文字のスケール','尺度','巨大な文字に対して小さく立つ人を置く。','human-20'],
 ['body-contact','文字に腰掛ける','接地','座った人物の支持位置を文字ブロックの上端に揃える。','work-12'],
 ['body-void','身体の余白','負形','腕・脚の動きが囲む負の空間に文字を収める。','motion-08'],
 ['body-flow','文字でできた人物','字形','人物輪郭を組版領域として、文字列を内側に流し込む。','work-15'],
 ['body-title','人物の中の主題','字形','人物の胴体などの広い内側に主題を反転色で収める。','human-20']
];
const silhouettePose={
 'work-03':{face:0},'work-04':{face:1},'work-05':{face:1,motion:1},'work-06':{face:1,motion:1},'work-07':{face:1,motion:1},'work-08':{face:0},'work-09':{face:0},'work-10':{face:1,motion:1},
 'work-11':{face:1,contact:true},'work-12':{face:1,contact:true},'work-13':{face:1,contact:true},'work-14':{face:1,motion:1},'work-15':{face:1},'work-16':{face:0},'work-17':{face:1},
 'motion-02':{face:1,motion:1},'motion-07':{face:1,motion:1},'motion-08':{face:-1,motion:1,void:[.54,.48,.96,.83]},'motion-10':{face:1},'human-20':{face:1},'human-21':{face:1},'human-22':{face:1,motion:-1,void:[.54,.42,.96,.82]},'human-23':{face:1,motion:1},'human-24':{face:0}
};
const silhouetteCuratedIds=silhouetteLayouts.map(r=>r[0]);
const silhouetteLegacyIds=silhouetteLegacyLayouts.map(r=>r[0]);
function silhouetteCompatible(id,layout){
 if(!silhouetteCuratedIds.includes(layout)||id==='none')return true;
 const a=silhouetteAssets.find(a=>a.id===id),p=silhouettePose[id]||{};
 if(!a)return false;
 if(layout==='gaze')return !!p.face;
 if(layout==='body-motion')return !!p.motion;
 if(layout==='human-scale')return ['立ち姿','歩行'].includes(a.group);
 if(layout==='body-contact')return !!p.contact;
 if(layout==='body-void')return !!p.void;
 return true;
}
function silhouetteOptionsFor(id){return ['center',...silhouetteCuratedIds.filter(l=>silhouetteCompatible(id,l))]}
const silhouetteInteractions=[
 ['behind','文字の背後'],['front','文字の前面'],['outline','輪郭線'],['double','二重輪郭'],['cutout','切り抜き'],['inside-text','文字による充填'],['ink-invert','反転色'],['hatch','斜線'],['vertical','縦線'],['horizontal','横線'],['dots','点描'],['checker','格子'],['gradient','濃淡'],['glow','光彩'],['shadow','影'],['echo','版ずれ'],['contour','等高線'],['scan','走査線'],['noise','粒状'],['negative','輪郭内の反転']
];
const silhouetteIds=['none',...silhouetteAssets.map(a=>a.id)],silhouetteLayoutIds=['center',...silhouetteCuratedIds],silhouetteInteractionIds=silhouetteInteractions.map(r=>r[0]);
function silhouetteState(s={}){const num=(v,d,min,max)=>v==null||v===''||!Number.isFinite(+v)?d:Math.max(min,Math.min(max,+v));const id=silhouetteIds.includes(s.id)?s.id:'none';let layout=silhouetteLayoutIds.includes(s.layout)||silhouetteLegacyIds.includes(s.layout)?s.layout:'center';if(!silhouetteCompatible(id,layout))layout='editorial-person';return {id,layout,interaction:silhouetteInteractionIds.includes(s.interaction)?s.interaction:'behind',scale:num(s.scale,100,20,200),x:num(s.x,50,0,100),y:num(s.y,50,0,100),opacity:num(s.opacity,65,0,100)}}
function silhouetteFromParams(p){return silhouetteState({id:p.get('silhouette'),layout:p.get('silLayout'),interaction:p.get('silInteraction'),scale:p.get('silScale'),x:p.get('silX'),y:p.get('silY'),opacity:p.get('silOpacity')})}
function silhouetteParams(s){return s.id==='none'&&JSON.stringify(s)===JSON.stringify(silhouetteDefault)?{}:{silhouette:s.id,silLayout:s.layout,silInteraction:s.interaction,silScale:s.scale,silX:s.x,silY:s.y,silOpacity:s.opacity}}
