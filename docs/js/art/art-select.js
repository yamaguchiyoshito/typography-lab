'use strict';
// Turns a direction into one artwork state. Locked axes, variation, rapid
// playback and contrast are decided here, never in the directions themselves.
const ArtSelection=(()=>{
 const hasJapanese=text=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text||'');
 function fontChoices(profile,text,allowed){
   if(!profile?.fonts)return [];
   const ja=hasJapanese(text);
   const mixedBlackletter=profile.id==='blackletter'&&/\p{Script=Latin}/u.test(text||'');
   const names=ja&&!mixedBlackletter?profile.fonts.ja:profile.fonts.latin;
   const stackByName=new Map(),local=[];
   for(const value of allowed){
     if(value.startsWith('local:')){local.push(value);continue}
     const primary=value.split(',')[0].trim().replace(/^["']|["']$/g,'');
     stackByName.set(primary,value);
   }
   const matches=names.map(name=>stackByName.get(name)).filter(Boolean);
   // Theater can explicitly request local-only or mixed pools. Its tokens
   // remain opaque so choosing a local face never needs any extra permission.
   return [...matches,...local];
 }
 const suitsTitle=({minGlyphs=1,maxParts=Infinity,script},text)=>{
   const title=(text||'').replace(/\s/g,''),n=Array.from(title).length,words=(text||'').trim().split(/\s+/).length;
   return n>=minGlyphs&&(words>1&&!hasJapanese(title)?words:n)<=maxParts&&(script!=='ja'||hasJapanese(title));
 };
 const allAxes=['tech','font','typography','layout','palette','background','params'];
 const lum=hex=>{const a=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};
 const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 const shade=hex=>.2126*parseInt(hex.slice(1,3),16)+.7152*parseInt(hex.slice(3,5),16)+.0722*parseInt(hex.slice(5,7),16);
 function generate({activeProfiles,byId},state,reg,mode,options={}){
   if(mode==='free'){const s={...state};delete s.artDirection;return s}
   const rand=options.random||Math.random,randomProfile=mode==='random';
   const candidates=activeProfiles.filter(p=>p.id!==state.artDirection),safe=options.rapid?candidates.filter(p=>p.palettes.some(([,b])=>Math.abs(shade(b)-shade(state.bg))<48)):candidates;const available=safe.length?safe:candidates;
   const p=randomProfile?(available[Math.floor(rand()*available.length)]||activeProfiles[0]):byId.get(mode);
   const s={...state,artDirection:p.id},axes=new Set(randomProfile||!options.axes?allAxes:options.axes),int=(a,b)=>Math.round(a+rand()*(b-a));
   const draw=(list,previous)=>{const other=list.filter(v=>v!==previous);const pool=other.length?other:list;return pool[Math.floor(rand()*pool.length)]??previous};
   const ids=rows=>new Set(rows.map(r=>r[0]));
   const arranged=['tech','layout','typography','background'];
   let composition=null;
   if(p.compositions){
     // An explicit choice is always honoured. Otherwise the title has to suit it.
     const known=p.compositions.filter(c=>c.tech<=reg.effects.length&&ids(reg.layouts).has(c.layout)&&ids(reg.typography).has(c.typography)&&reg.backgrounds.some(b=>b.id===c.background));
     const usable=known.filter(c=>suitsTitle(c,s.text));
     const match=c=>arranged.filter(k=>!axes.has(k)&&s[k]===c[k]).length;
     // Swiss styles have a one-to-one relationship between effect, layout and type.
     // For a single unlocked axis, prefer a real change before scoring locked settings.
     const changed=c=>arranged.some(k=>axes.has(k)&&s[k]!==c[k]);
     const alternatives=p.id==='swiss'?usable.filter(changed):[];
     // A locked layout or lettering limits the choice to compositions that accept it.
     const accepting=axes.has('tech')?usable.filter(c=>['layout','typography'].every(k=>axes.has(k)||artAccepts(c.tech,k,s[k]))):[];
     const eligible=[alternatives,accepting,usable].find(list=>list.length)||[];
     const highest=Math.max(...eligible.map(match)),matched=eligible.filter(c=>match(c)===highest);
     const different=matched.filter(changed),pool=different.length?different:matched;
     composition=Number.isInteger(options.recipeIndex)?known[options.recipeIndex]||pool[0]:pool[Math.floor(rand()*pool.length)]||null;
   }

   if(axes.has('tech')){const pool=p.effects.filter(i=>i>0&&i<=reg.effects.length);s.tech=composition?composition.tech:axes.size===1?draw(pool,s.tech):pool[Math.floor(rand()*pool.length)]??s.tech;}
   // Ranges belong to the composition on screen, even when its technique is locked.
   const shown=p.compositions&&(composition?.tech===s.tech?composition:p.compositions.find(c=>c.tech===s.tech)||composition||p.compositions[0]);
   // Without such a composition, the one which is shown decides.
   for(const k of ['layout','typography'])if(!axes.has(k)&&!artAccepts(s.tech,k,s[k]))s[k]='original';
   if(axes.has('palette')||state.artDirection!==p.id)delete s.spots;
   if(axes.has('font')){
     const allowed=options.fonts||reg.fonts.map(r=>r[0]);
     const choices=fontChoices(p,s.text,allowed);
     // Match the catalog on first selection. Variations rotate the remaining
     // compatible faces and never replace a locked font or a local-only pool.
     const first=!randomProfile&&s.artDirection!==state.artDirection&&!allowed.some(f=>f.startsWith('local:'));
     s.font=first&&choices.length?choices[0]:draw(choices.length?choices:allowed,s.font);
     const supported=[400,700,900],weights=supported.filter(w=>w>=p.range[0]&&w<=p.range[1]);
     s.weight=p.weights?draw(p.weights,s.weight):String(weights.length?weights[Math.floor(rand()*weights.length)]:supported.reduce((a,b)=>Math.abs(b-p.range[0])<Math.abs(a-p.range[0])?b:a));
     s.size=int(p.range[2],p.range[3]);
   }
   // Only explicit compositions use the curated starting values. Variations keep the full ranges.
   const preview=Number.isInteger(options.recipeIndex)&&shown?.preview;
   // A composition already suits a single glyph. Loose pools need narrowing.
   const singleGlyph=!p.compositions&&Array.from((s.text||' ').trim()).length<2;
   if(axes.has('layout')){let pool=p.layouts.filter(id=>ids(reg.layouts).has(id));if(singleGlyph)pool=pool.filter(id=>['original','editorial-margin','editorial-corner','vertical'].includes(id));s.layout=composition&&pool.includes(composition.layout)?composition.layout:draw(pool.length?pool:['original'],s.layout)}
   if(axes.has('typography')){let pool=p.typography.filter(id=>ids(reg.typography).has(id));if(singleGlyph)pool=['original'];if(['grid','circle','spiral','sine','vertical'].includes(s.layout))pool=pool.filter(id=>!['optical-spacing','word-spaces','word-density'].includes(id));s.typography=composition&&pool.includes(composition.typography)?composition.typography:draw(pool.length?pool:['original'],s.typography)}
   if(axes.has('palette')){
     const pairs=composition?.palettes?.map(i=>p.palettes[i])||p.palettes;
     let pool=pairs.filter(([a,b])=>contrast(a,b)>=3);
     if(options.rapid){
       const near=([,b])=>Math.abs(shade(b)-shade(state.bg))<48;
       const safe=pool.filter(near);
       if(safe.length)pool=safe;
       else if(p.id==='swiss'){
         // In rapid playback keep a compatible ground across a change of composition.
         const compatible=p.palettes.filter(near);
         if(compatible.length)pool=compatible;
       }
     }
     const different=pool.filter(([a,b])=>a!==s.ink||b!==s.bg);const pair=preview?pairs[0]:draw(different.length?different:pool,null)||p.palettes[0];[s.ink,s.bg]=pair;
   }
   if(axes.has('background')){
     const known=new Set(reg.backgrounds.map(r=>r.id)),pool=p.backgrounds.filter(x=>known.has(x));s.background=composition&&pool.includes(composition.background)?composition.background:draw(pool,s.background);delete s.bgSignal;delete s.bgTone;
     const busy=[33,34,48,75,21,50,51].includes(s.tech)||['grid','editorial-grid','editorial-overlay','editorial-dual-scale'].includes(s.layout);
     const cap=busy?Math.min(p.maxBg,23):p.maxBg;s.bgStrength=s.background==='plain'?0:int(Math.round(cap*.55),cap);s.bgScale=int(80,135);s.bgMotion=['kinetic','futurism','musical','temporal','organic','glitch','psychedelic'].includes(p.id)?int(35,75):int(10,35);
   }
   if(axes.has('params')){
     const [first,second]=shown?.params??(s.tech===1285?[[47,60],[90,100]]:[p.params,p.params]);
     [s.a,s.b]=preview||[int(...first),int(...second)];s.seed=int(0,999999);
     // An explicit composition starts from the first character, like its example.
     const leads=Number.isInteger(options.recipeIndex)||!artLeadTechs.has(s.tech)?[]:artLeadOptions(s.text||'').filter(r=>r.strong);
     s.lead=leads.length?draw(leads.map(r=>r.n),s.lead||1):0;
   }
   if(!validArtLead(s.tech,s.lead)||s.lead===1)delete s.lead;
   return s;
 }
 return {allAxes,contrast,fontChoices,suitsTitle,generate};
})();
