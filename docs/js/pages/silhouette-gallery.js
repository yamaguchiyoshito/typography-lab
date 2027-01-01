(() => {
  const ns='http://www.w3.org/2000/svg';
  const grid=document.getElementById('grid');
  // Show the same paper and ink here and in the opened composition.
  const colors={
    'work-17':['#23241f','#e5e1d5'],
    'work-05':['#1d344c','#cfdde1'],
    'work-11':['#f5eede','#293c35'],
    'work-14':['#f4ede2','#273554'],
    'motion-08':['#2a211e','#eba884'],
    'work-12':['#242520','#d7dcc9']
  };
  const span=(name,text)=>{
    const el=document.createElement('span');el.className=name;el.textContent=text;return el;
  };
  function artwork(asset,number,ink,bg){
    const print=span('print',''),label=span('label','');
    print.style.setProperty('--color',ink);print.style.setProperty('--paper',bg);
    label.append(span('number',String(number).padStart(2,'0')),asset.name);
    const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
    svg.setAttribute('viewBox',[asset.x||0,asset.y||0,asset.w,asset.h].join(' '));
    svg.setAttribute('aria-hidden','true');
    path.setAttribute('d',asset.path);
    path.setAttribute('fill','currentColor');
    path.setAttribute('fill-rule','evenodd');
    svg.append(path);print.append(label,svg);
    return print;
  }
  document.getElementById('count').textContent=silhouetteActiveAssets.length+' 素材 · '+silhouetteLayouts.length+' 構図';
  silhouetteActiveAssets.forEach((asset,i)=>{
    const card=document.createElement('article');
    const [ink,bg]=colors[asset.id]||['#23241f','#e5e1d5'];
    const layouts=silhouetteLayouts.filter(row=>row[4]===asset.id);
    layouts.forEach(([layout,name,,description],index)=>{
      const link=document.createElement('a');
      const state=silhouetteState({id:asset.id,layout,interaction:'behind',opacity:100});
      link.href='./lab.html?tech=1285#'+new URLSearchParams({text:'認識のかたち',ink,bg,play:0,...silhouetteParams(state)});
      link.title=description;
      link.setAttribute('aria-label',asset.name+'「'+name+'」を実験室で開く');
      if(index===0){
        link.className='figure';
        link.append(artwork(asset,i+1,ink,bg));
      }
      link.append(span('composition',name));
      card.append(link);
    });
    grid.append(card);
  });
})();
