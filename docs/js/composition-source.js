let compositionSourceKey="";
function renderCompositionSource(recipe,s,clock,width,height){
 if($('font').value!==recipe.font)ensureLegacyFont($('font'),recipe.font);
 for(const id of ["word","font","weight","size","ink","bg"]){const k=id==="word"?"text":id;const node=$(id);if(node.value!==String(recipe[k]))node.value=String(recipe[k])}
 const key=JSON.stringify([recipe.text,recipe.font,recipe.weight,recipe.size,width,height]);
 if(key!==compositionSourceKey){compositionSourceKey=key;dirty=true}
 if(W!==width||H!==height||DPR!==1||canvas.width!==width){W=width;H=height;DPR=1;canvas.width=W;canvas.height=H;ctx.setTransform(1,0,0,1,0,0);dirty=true}
 mode=s.tech;t=clock;seed=recipe.seed;
 const modulation=s.mod*.35*Math.sin(clock*2.2);
 values[mode]=[clamp(s.a+modulation,0,100),s.b];
 ctx.save();try{ctx.setTransform(1,0,0,1,0,0);render()}finally{ctx.restore()}
 return canvas;
}
function compositionMapped(recipe,s,clock){let global=mapCompositionTime(clock,recipe.duration,recipe.time);return mapCompositionTime(global,recipe.duration,s.time,s.speed,s.offset)}
