const blends=['normal','screen','add','multiply','difference','mask'];
const opInfo=key=>compositionOperators.find(x=>x[0]===key);
const baseStage=(tech=370,a=65,b=50)=>({op:'base',tech,a,b,strength:100,enabled:true,blend:'normal',time:'normal',speed:1,offset:0,mod:0});
const stageEffect=(op,a=50,b=50,strength=70)=>({...baseStage(370,a,b),op,strength});
const stageName=s=>s.op==='base'||s.op==='layer'?modes[s.tech][0]:opInfo(s.op)?.[1]||'演算';
const preset=(name,tech,steps,extra={})=>({version:1,name,text:'認識のかたち',font:'sans-serif',weight:'700',size:100,ink:'#e8d6b0',bg:'#101820',seed:321,duration:4,time:'normal',stages:[baseStage(tech),...steps],...extra});
const presets=[
 preset('都市の記憶',370,[stageEffect('decay',78,62,65),stageEffect('aniso',42,70,85)]),
 preset('認識的残響',30,[stageEffect('spectral',65,78,82),stageEffect('drift',40,60,50)]),
 preset('光の堆積',0,[stageEffect('trail',60,74,82),stageEffect('bloom',65,70,80)]),
 preset('流れる記号',3,[stageEffect('curl',65,58,80),stageEffect('chromatic',38,62,62)]),
 preset('時間の結晶',5,[stageEffect('thinfilm',64,70,85),stageEffect('memory',40,70,40)],{time:'discrete'}),
 preset('霧の中の認識',1010,[stageEffect('blur',50,42,50),stageEffect('absorb',45,60,75)]),
 preset('二重の都市',370,[{...baseStage(370,38,85),op:'layer',blend:'screen',strength:65,time:'reverse',mod:25},stageEffect('bloom',50,68,63)]),
 preset('光の窓',370,[{...baseStage(0,50,55),op:'layer',blend:'mask',strength:85,time:'pingpong'},stageEffect('fresnel',48,72,80)])
];
presets[0].stages[0].mod=24;
const copy=x=>JSON.parse(JSON.stringify(x)),num=(v,d,min,max)=>typeof v==='number'&&Number.isFinite(v)?Math.min(max,Math.max(min,v)):d;
const validHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
function normalizeRecipe(raw,fontValues){
 if(!raw||raw.version!==1||!Array.isArray(raw.stages)||raw.stages.length<1||raw.stages.length>8)throw Error('対応するレシピ形式ではありません');
 const p=presets[0],r={version:1,name:typeof raw.name==='string'?raw.name.slice(0,80):p.name,text:typeof raw.text==='string'?Array.from(raw.text).slice(0,32).join(''):p.text,font:fontValues.includes(raw.font)||legacyFontLabels.has(raw.font)?raw.font:p.font,weight:['400','700','900'].includes(raw.weight)?raw.weight:p.weight,size:num(raw.size,100,40,140),ink:validHex(raw.ink)?raw.ink:p.ink,bg:validHex(raw.bg)?raw.bg:p.bg,seed:Math.round(num(raw.seed,321,0,999999)),duration:[2,4,6,8].includes(raw.duration)?raw.duration:4,time:compositionTimeModes.includes(raw.time)?raw.time:'normal',stages:[]};
 r.stages=raw.stages.map((s,i)=>{
  if(!s||typeof s!=='object'||(i===0&&s.op!=='base')||(i>0&&s.op!=='layer'&&!opInfo(s.op)))throw Error('不明な演算です');
  return {op:s.op,tech:Math.round(num(s.tech,370,0,modes.length-1)),a:num(s.a,50,0,100),b:num(s.b,50,0,100),strength:i?num(s.strength,75,0,100):100,enabled:i?s.enabled!==false:true,blend:blends.includes(s.blend)?s.blend:'normal',time:compositionTimeModes.includes(s.time)?s.time:'normal',speed:num(s.speed,1,0,2),offset:num(s.offset,0,-2,2),mod:num(s.mod,0,0,100)};
 });return r;
}
const favoriteKey='typography-composition-recipes-v1';function getFavorites(){try{const a=JSON.parse(localStorage.getItem(favoriteKey)||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.name==='string'):[]}catch{return []}}


// Seeded variation is independent of rendering, browser globals and storage.
const compositionVariationModes=['all','operators','order','parameters'];
const compositionCuratedBases=[0,1,3,5,10,14,18,30,31,36,40,47,49,59,62,71,72,80,108,112,115,136,147,171,200,205,257,280,298,369,370,366,375,379,385,391,418,720,780,840,1000,1008,1010,1034,1058,1063,1082,1086];
function compositionRng(seed,index=0){
 let state=(Math.trunc(seed)^(Math.imul(index+1,0x9e3779b9)))>>>0;
 return ()=>{state=(state+0x6d2b79f5)>>>0;let x=state;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61);return ((x^x>>>14)>>>0)/4294967296};
}
function compositionShuffle(items,rng){let v=items.slice();for(let i=v.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[v[i],v[j]]=[v[j],v[i]]}return v}
function compositionRecipeSignature(r){return JSON.stringify([r.text,r.font,r.weight,r.size,r.ink,r.bg,r.seed,r.duration,r.time,r.stages]);}
function randomizeComposition(input,config,seed,index=0){
 const r=copy(input),rng=compositionRng(seed,index),kind=compositionVariationModes.includes(config.kind)?config.kind:'all';
 const int=(min,max)=>min+Math.floor(rng()*(max-min+1));
 const pick=a=>a[int(0,a.length-1)];
 const pool=compositionOperators.filter(o=>!config.family||o[2]===config.family);
 if(!pool.length)throw Error('演算カテゴリが見つかりません');
 if(kind==='all'){
  if(config.base==='curated')r.stages[0].tech=pick(compositionCuratedBases.filter(i=>i<modes.length));
  else if(config.base==='all')do r.stages[0].tech=int(0,modes.length-1);while(retiredTechniques.has(r.stages[0].tech));
  r.seed=int(0,999999);
  if(config.colors==='random'&&Array.isArray(config.palettes)&&config.palettes.length){const p=pick(config.palettes);r.ink=p[1];r.bg=p[2]}
 }
 if(kind==='all'){
  const count=Math.max(1,Math.min(7,pool.length,Math.round(Number(config.count)||3)));
  const ids=compositionShuffle(pool,rng).slice(0,count);
  r.stages=[r.stages[0],...ids.map(([id],j)=>{
   const old=r.stages[j+1];return old&&old.op!=='layer'?{...old,op:id,enabled:true}:stageEffect(id);
  })];
 }
 if(kind==='operators'){
  // Change only effect identifiers; keep base, independent layers, order and each slot's settings.
  let bag=compositionShuffle(pool,rng);
  r.stages=r.stages.map((s,i)=>{
   if(i===0||s.op==='layer')return s;
   if(!bag.length)bag=compositionShuffle(pool,rng);
   let at=bag.findIndex(o=>o[0]!==s.op);if(at<0)at=0;
   return {...s,op:bag.splice(at,1)[0][0]};
  });
  if(!r.stages.some((s,i)=>i>0&&s.op!=='layer')&&r.stages.length<8)r.stages.push(stageEffect(pick(pool)[0]));
 }
 if(kind==='order'){
  const steps=r.stages.slice(1);if(steps.length>1){
   let order=compositionShuffle(steps,rng);
   if(JSON.stringify(order)===JSON.stringify(steps))order=[...order.slice(1),order[0]];
   r.stages=[r.stages[0],...order];
  }
 }
 if(kind==='all'||kind==='parameters'){
  r.stages=r.stages.map((s,i)=>({...s,a:int(12,88),b:int(12,88),strength:i?int(35,90):100,
   mod:s.op==='base'||s.op==='layer'?int(0,45):s.mod,
   speed:int(5,16)/10,offset:int(-5,5)/10,
   time:kind==='all'&&rng()<.25?pick(compositionTimeModes):s.time}));
 }
 return r;
}

function compositionOrderPermutations(ref,rng){
 // Build each distinct permutation exactly once; at most 7! = 5,040.
 const src=ref.stages.slice(1),out=[],seen=new Set(),original=JSON.stringify(src);
 function walk(rest,acc){
  if(!rest.length){const k=JSON.stringify(acc);if(!seen.has(k)){seen.add(k);if(k!==original)out.push(acc)}return}
  const used=new Set();for(let i=0;i<rest.length;i++){const key=JSON.stringify(rest[i]);if(used.has(key))continue;used.add(key);walk([...rest.slice(0,i),...rest.slice(i+1)],[...acc,rest[i]])}
 }
 walk(src,[]);return compositionShuffle(out,rng);
}

// Evolution: local, bounded mutations; the parent and its text/font are never modified.
function compositionEvolutionCandidates(parent,{distance='medium',colors=false,palettes=[]}={},seed=321,count=6){
 let failedSlot=0;const out=[],seen=new Set([compositionRecipeSignature(parent)]),range=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 for(let attempt=0;out.length<count&&attempt<500;attempt++){
  const rng=compositionRng(seed,attempt),pick=a=>a[Math.floor(rng()*a.length)],r=copy(parent),slot=out.length;
  let label='質感・動き',kind=distance==='near'?'local':distance==='wide'?(slot%3===2?'base':'all'):['local','operator','order','local','operator','base-only'][slot%6];
  if(colors&&slot%3===2&&palettes.length&&failedSlot<8)kind='palette';if(failedSlot>=8)kind='local';
  let result=r;
  if(kind==='palette'){
   const p=pick(palettes.filter(([,f,b])=>f!==r.ink||b!==r.bg));if(!p){failedSlot++;continue;}[,r.ink,r.bg]=p;label='配色';
  }else if(kind==='base-only'){
   const choices=compositionCuratedBases.filter(i=>i<modes.length&&i!==r.stages[0].tech);if(choices.length){r.stages[0].tech=pick(choices);label='ベース技法'}else kind='local';
  }else if(kind==='all'||kind==='base'){
   result=randomizeComposition(r,{kind:'all',count:Math.max(1,r.stages.length-1),base:kind==='base'?'curated':'keep'},seed,attempt);
   label=kind==='base'?'ベースと組合せ':'新しい組合せ';
  }else if(kind==='operator'){
   const indices=r.stages.map((s,i)=>i>0&&s.op!=='layer'?i:-1).filter(i=>i>=0);
   if(indices.length){const i=pick(indices),op=pick(compositionOperators.filter(([id])=>id!==r.stages[i].op));r.stages[i].op=op[0];label='技法を1つ変更'}
   else if(r.stages.length<8){r.stages.push(stageEffect(pick(compositionOperators)[0]));label='技法を1つ追加'}
   else kind='local';
  }else if(kind==='order'){
   const p=compositionOrderPermutations(r,rng);
   if(p.length){r.stages=[r.stages[0],...copy(p[0])];label='演算順序'}else kind='local';
  }
  if(kind==='local'){
   const indices=r.stages.map((s,i)=>s.enabled?i:-1).filter(i=>i>=0);
   const limit=distance==='near'?12:30,change=v=>{const d=5+Math.floor(rng()*(limit-4));return range(v+(rng()<.5?-d:d),0,100)};
   for(let j=0;j<(distance==='near'?1:2);j++){const i=pick(indices),s=r.stages[i],key=pick(i>0?['a','b','strength']:['a','b','mod']);s[key]=change(s[key])}
  }
  const sig=compositionRecipeSignature(result);if(seen.has(sig)){failedSlot++;continue;}seen.add(sig);out.push({recipe:result,label});failedSlot=0;
 }
 return out;
}

// Describe actual recipe differences, not a guess based on the generator's category.
function compositionDescribeChanges(before,after){
 const changes=[],fmt=v=>typeof v==='number'?String(Math.round(v*100)/100):String(v);
 const stepName=s=>stageName(s),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const x=before.stages,y=after.stages;
 const effectA=x.slice(1),effectB=y.slice(1),ordered=a=>a.map(s=>JSON.stringify(s)).sort();
 const reordered=effectA.length===effectB.length&&!same(effectA,effectB)&&same(ordered(effectA),ordered(effectB));
 if(reordered)changes.push('加工順序：'+effectA.map(stepName).join(' → ')+' から '+effectB.map(stepName).join(' → '));
 if(x.length!==y.length)changes.push('加工の数：'+(x.length-1)+' → '+(y.length-1));
 const timeNames={normal:'通常',reverse:'逆再生',pingpong:'往復',freeze:'停止',discrete:'コマ送り',ease:'緩急'};
 function compareStep(a,b,i){
  if(!a||!b){if(b)changes.push('追加：'+stepName(b));if(a)changes.push('削除：'+stepName(a));return}
  if(a.op!==b.op||(['base','layer'].includes(a.op)&&a.tech!==b.tech)){changes.push((i===0?'元になる表現：':'加工の入れ替え：')+stepName(a)+' → '+stepName(b));return}
  const info=['base','layer'].includes(b.op)?modes[b.tech]:opInfo(b.op);
  const keys=[['a',info?.[3]||'調整1'],['b',info?.[4]||'調整2'],['strength','加工の強さ'],['mod','時間変調'],['speed','動きの速さ'],['offset','動きの開始位置'],['time','時間の進み方'],['blend','重ね方'],['enabled','加工の有効状態']];
  for(const [k,label] of keys)if(a[k]!==b[k]){
   const value=v=>k==='time'?(timeNames[v]||v):k==='enabled'?(v?'有効':'無効'):fmt(v);
   changes.push(stepName(b)+'・'+label+'：'+value(a[k])+' → '+value(b[k]));
  }
 }
 compareStep(x[0],y[0],0);
 if(!reordered)for(let i=1;i<Math.max(x.length,y.length);i++)compareStep(x[i],y[i],i);
 if(before.ink!==after.ink||before.bg!==after.bg)changes.push('配色：'+before.ink+'/'+before.bg+' → '+after.ink+'/'+after.bg);
 if(before.seed!==after.seed)changes.push('ランダムな模様の種：'+before.seed+' → '+after.seed);
 for(const [k,label] of [['text','文字列'],['font','書体'],['weight','太さ'],['size','文字サイズ'],['duration','再生時間'],['time','全体の時間設定']])if(before[k]!==after[k])changes.push(label+'：'+fmt(before[k])+' → '+fmt(after[k]));
 return changes;
}
