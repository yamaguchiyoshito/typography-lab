(() => {
  const ns='http://www.w3.org/2000/svg';
  const grid=document.getElementById('grid'),filters=document.getElementById('filters');
  const categories=['すべて',...new Set(silhouetteAssets.map(a=>a.group))];
  function render(group){
    grid.replaceChildren();
    for(const a of silhouetteAssets){
      if(group!=='すべて'&&a.group!==group)continue;
      const link=document.createElement('a');link.className='figure';
      link.href='./lab.html?tech=1285#'+new URLSearchParams({text:'認識のかたち',silhouette:a.id,silLayout:'editorial-person',silInteraction:'behind',silOpacity:100,play:0});
      link.setAttribute('aria-label',a.name+'を実験室で開く');
      const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
      svg.setAttribute('viewBox',[a.x||0,a.y||0,a.w,a.h].join(' '));
      svg.setAttribute('aria-hidden','true');path.setAttribute('d',a.path);path.setAttribute('fill','currentColor');path.setAttribute('fill-rule','evenodd');
      svg.append(path);const caption=document.createElement('span');caption.textContent=a.name;
      link.append(svg,caption);grid.append(link);
    }
    for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===group));
  }
  for(const group of categories){const button=document.createElement('button');button.textContent=group;button.onclick=()=>render(group);filters.append(button)}
  render('すべて');
})();
