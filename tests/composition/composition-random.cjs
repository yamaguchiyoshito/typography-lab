const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../docs/js'),scope=vm.createContext({});
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
vm.runInContext(read('core/registry.js'),scope);
for(const f of fs.readdirSync(path.join(root,'techniques')).sort())vm.runInContext(read('techniques/'+f),scope);
for(const f of ['composition/composition-engine.js','composition/composition-recipes.js'])vm.runInContext(read(f),scope);
const result=vm.runInContext(`(()=>{
 const failures=[],assert=(ok,msg)=>{if(!ok)failures.push(msg)},input=copy(presets[6]),original=JSON.stringify(input);
 const sig=compositionRecipeSignature, seen=new Set();
 for(let seed=0;seed<500;seed++){
  const cfg={kind:'all',count:1+seed%7,base:'all'},a=randomizeComposition(input,cfg,seed),b=randomizeComposition(input,cfg,seed);
  assert(JSON.stringify(a)===JSON.stringify(b),'determinism '+seed);
  assert(a.stages.length===cfg.count+1&&a.stages[0].tech>=0&&a.stages[0].tech<modes.length,'range '+seed);
  assert(new Set(a.stages.slice(1).map(s=>s.op)).size===cfg.count,'distinct ops '+seed);
  assert(a.stages.every(s=>s.a>=0&&s.a<=100&&s.b>=0&&s.b<=100&&s.strength>=0&&s.strength<=100),'parameter range '+seed);
  seen.add(sig(a));
  const ops=randomizeComposition(input,{kind:'operators'},seed),params=randomizeComposition(input,{kind:'parameters'},seed),order=randomizeComposition(input,{kind:'order'},seed);
  assert(ops.stages[0].tech===input.stages[0].tech&&ops.stages.length===input.stages.length,'operator structure '+seed);
  assert(JSON.stringify(ops.stages[1])===JSON.stringify(input.stages[1]),'layer preserved '+seed);
  assert(ops.stages.every((s,i)=>s.a===input.stages[i].a&&s.b===input.stages[i].b&&s.strength===input.stages[i].strength),'operator parameters '+seed);
  assert(params.stages.map(s=>s.op).join()===input.stages.map(s=>s.op).join()&&params.seed===input.seed,'parameter operator/order '+seed);
  assert(sig(params)!==sig(input),'parameter difference '+seed);
  assert(JSON.stringify(order.stages[0])===JSON.stringify(input.stages[0]),'order base '+seed);
  assert(JSON.stringify(order.stages.slice(1).map(s=>JSON.stringify(s)).sort())===JSON.stringify(input.stages.slice(1).map(s=>JSON.stringify(s)).sort()),'order stage settings '+seed);
  assert(sig(order)!==sig(input),'order difference '+seed);
 }
 assert(JSON.stringify(input)===original,'input mutation');
 const three=copy(presets[0]);three.stages.push(stageEffect('wave'));
 assert(compositionOrderPermutations(three,compositionRng(1)).length===5,'3-op distinct permutations');
 const duplicate=copy(presets[0]);duplicate.stages.push(copy(duplicate.stages[1]));
 assert(compositionOrderPermutations(duplicate,compositionRng(1)).length===2,'duplicate permutations');
 const noops=copy(presets[0]);noops.stages=[noops.stages[0]];
 assert(compositionOrderPermutations(noops,compositionRng(1)).length===0,'no permutations');
 assert(randomizeComposition(noops,{kind:'operators'},9).stages.length===2,'one operation from empty');
 const group=randomizeComposition(input,{kind:'all',count:7,family:'光学・物質'},9);
 assert(group.stages.length===7&&group.stages.slice(1).every(s=>opInfo(s.op)[2]==='光学・物質'),'family pool cap');
 for(const distance of ['near','medium','wide'])for(let seed=0;seed<100;seed++){
  const c=compositionEvolutionCandidates(input,{distance},seed),d=compositionEvolutionCandidates(input,{distance},seed);
  assert(c.length===6,'evolution size '+distance+seed);
  assert(new Set(c.map(x=>sig(x.recipe))).size===6,'evolution uniqueness '+distance+seed);
  assert(JSON.stringify(c)===JSON.stringify(d),'evolution determinism '+distance+seed);
  for(const {recipe:r} of c){
   assert(sig(r)!==sig(input)&&r.text===input.text&&r.font===input.font&&r.ink===input.ink&&r.bg===input.bg,'evolution preserved material');
   assert(r.stages.every(s=>s.a>=0&&s.a<=100&&s.b>=0&&s.b<=100&&s.strength>=0&&s.strength<=100),'evolution bounds');
   if(distance==='near')assert(r.stages.every((s,i)=>s.op===input.stages[i].op&&s.tech===input.stages[i].tech&&Math.abs(s.a-input.stages[i].a)<=12&&Math.abs(s.b-input.stages[i].b)<=12&&Math.abs(s.strength-input.stages[i].strength)<=12),'near mutation bounds');
  }
 }
 const colors=compositionEvolutionCandidates(input,{distance:'near',colors:true,palettes:[['test','#ffffff','#000000']]},321);
 assert(colors.length===6&&colors.some(x=>x.recipe.ink==='#ffffff'),'palette mutation');
 assert(JSON.stringify(input)===original,'evolution parent immutable');
 const one=copy(presets[0]);one.stages[1].a=55;
 const oneDiff=compositionDescribeChanges(presets[0],one);
 assert(oneDiff.length===1&&oneDiff[0].includes('保持率')&&oneDiff[0].includes('78 → 55'),'exact parameter explanation');
 const order=copy(presets[0]);order.stages=[order.stages[0],order.stages[2],order.stages[1]];
 const orderDiff=compositionDescribeChanges(presets[0],order);
 assert(orderDiff.length===1&&orderDiff[0].startsWith('加工順序：'),'order explanation without false replacements');
 const changed=copy(presets[0]);changed.stages[0].tech=3;
 assert(compositionDescribeChanges(presets[0],changed)[0].includes('文字の液状化'),'base explanation');
 assert(compositionDescribeChanges(input,input).length===0,'unchanged explanation');
 for(let seed=0;seed<50;seed++)for(const {recipe:r} of compositionEvolutionCandidates(input,{distance:'medium'},seed))assert(compositionDescribeChanges(input,r).length>0,'every candidate has a change explanation');

 return {failures,distinct:seen.size,iterations:500}
})()`,scope);
assert.equal(result.failures.length,0,result.failures.slice(0,8).join('\n'));assert.equal(result.distinct,500);console.log('Random composition:',result.iterations,'seeds,',result.distinct,'distinct recipes; axis invariants, permutation counts, immutability and 300 evolution batches passed');
