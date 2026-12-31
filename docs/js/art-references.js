// Observation prompts by Typography Lab. These are comparative sources, not
// claims of historical classification. Low-resolution reference images only.
const artReferences={
 'swiss':[
  {"title":"Der Film · 1960","credit":"Josef Müller-Brockmann / MoMA","note":"題字の重なりを追い、上下に離れた小さな文字の左端を比べる。","url":"https://www.moma.org/collection/works/4882"},
  {"title":"Musica Viva · 1957","credit":"Josef Müller-Brockmann / MoMA","note":"演奏会の情報をどの順で読ませるか。題と小さな文字の距離を見る。","url":"https://www.moma.org/collection/works/4885"},
  {"title":"Musica Viva · 1958","credit":"Josef Müller-Brockmann / MoMA","note":"前年の作例と並べ、文字と図形の向き、余白の取り方を比べる。","url":"https://www.moma.org/collection/works/7233"},
  {"title":"Giselle · 1959","credit":"Armin Hofmann / MoMA","note":"写真の動きと静かな活字の対比を、画面の重心から読む。","url":"https://www.moma.org/collection/works/6775"}
 ],
 'bauhaus':[
  {"title":"Staatliches Bauhaus Ausstellung · 1923","credit":"Joost Schmidt / MoMA","note":"斜めの軸に沿って文字と図形がどの位置で接するかを追う。","url":"https://www.moma.org/collection/works/6235"},
  {"title":"Bauhaus Exhibition, Weimar · 1923","credit":"Herbert Bayer / MoMA","note":"未実現のポスター案。文字の大きさと図形が占める面積を比べる。","url":"https://www.moma.org/collection/works/220977"}
 ],
 'pop-art':[
  {"title":"LOVE · 1967","credit":"Robert Indiana / MoMA","note":"文字を密に組んだとき、内部の白と外形がどう一つの像になるか。","url":"https://www.moma.org/collection/works/68726"},
  {"title":"Marilyn Monroe · 1967","credit":"Andy Warhol / MoMA","note":"髪・肌・背景の色面と黒い版の境界を追い、視線の動きを見る。","url":"https://www.moma.org/collection/works/61240"}
 ],
 'op-art':[
  {"title":"Current · 1964","credit":"Bridget Riley / MoMA","note":"一本の線を追い、隣り合う線の間隔と曲率の変化を見る。","url":"https://www.moma.org/audio/playlist/297/4821"},
  {"title":"Untitled (Fragment 1) · 1965","credit":"Bridget Riley / MoMA","note":"白と黒の面積比が、奥行きや動きの感覚にどう関わるか。","url":"https://www.moma.org/collection/works/99701"}
 ],
 'japanese-minimalism':[
  {"title":"無印良品「地平線」· 2003","credit":"原研哉 / 日本デザインコミッティー","note":"「代表作品」を参照。広い空間に対する文字の大きさと置き場所を読む。","url":"https://www.designcommittee.jp/member/hara_kenya.html"},
  {"title":"無印良品の企業広告 2003–2025 展","credit":"ATELIER MUJI","note":"言葉を置く量と、見る人に解釈を委ねる余白の関係を考える。","url":"https://atelier.muji.com/jp-ja/exhibition/260404_osk/"}
 ],
 'riso-print':[
  {"title":"Riso colors and overprint","credit":"Studio Misprint","note":"二つのインクを重ねた領域だけに生まれる第三の色を見る。","url":"https://www.studiomisprint.nl/post/riso-colors-and-overprint-so-many-colors-from-a-few-inks"},
  {"title":"Risograph Sample Pack","credit":"RISOTTO Studio","note":"紙の上の色見本で、インクの濃度と重なりを比較する。","url":"https://risottostudio.com/products/risograph-sample-pack"}
 ],
 'brutalism':[
  {"title":"Typography as (Painting) · 1971–74","credit":"Wolfgang Weingart / MoMA","note":"文字の密度と、画面の端まで続く黒い面の働きを見る。","url":"https://www.moma.org/collection/works/86507"},
  {"title":"The Public Theater, 95–96 Season","credit":"Paula Scher / MoMA","note":"太さや幅の異なる活字がどこまで詰まっても読み順が残るか。","url":"https://www.moma.org/collection/works/8840"}
 ],
 'cinematic':[
  {"title":"Alien · 1979","credit":"Art of the Title","note":"タイトルが読み取れる瞬間まで、字の断片と空白がどう変化するか。","url":"https://www.artofthetitle.com/title/alien/"},
  {"title":"Vertigo · 1958","credit":"Art of the Title","note":"視線の中心と題字の置き場所、動き始める順序を観察する。","url":"https://www.artofthetitle.com/title/vertigo/"}
 ],
 'organic':[
  {"title":"Flow Fields","credit":"Tyler Hobbs","note":"一つの流れから、密な線と何も描かない領域が生まれる仕組みを読む。","url":"https://www.tylerxhobbs.com/words/flow-fields"},
  {"title":"Floraform","credit":"Nervous System","note":"場所ごとに異なる成長速度と、輪郭のひだが生まれる関係を見る。","url":"https://n-e-r-v-o-u-s.com/projects/floraform/"}
 ],
 'glitch':[
  {"title":"Magnet TV · 1965","credit":"Nam June Paik / Whitney Museum","note":"局所的な介入が、同じ画面の中の像をどのように歪めるか。","url":"https://whitney.org/collection/works/6139"},
  {"title":"A Vernacular of File Formats","credit":"Rosa Menkman","note":"ファイル形式の違いに応じて、画像の崩れ方が変わる例を比べる。","url":"https://beyondresolution.info/A-Vernacular-of-File-Formats-1"}
 ]
};

function referenceList(direction){
 const list=document.createElement('ul');
 for(const [i,ref] of artReferences[direction].entries()){
  const row=document.createElement('li'),link=document.createElement('a'),by=document.createElement('small'),note=document.createElement('p');
  const image=new Image(),label=document.createElement('span');
  image.className='ref-image';image.loading='lazy';image.decoding='async';
  image.alt=ref.title+'（'+ref.credit+'）';
  image.src='./assets/references/'+direction+'-'+i+'.webp';
  link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';
  label.textContent=ref.title+' ↗';link.append(image,label);
  by.textContent=ref.credit;note.textContent=ref.note;row.append(link,by,note);list.append(row);
 }
 return list;
}
function referenceDisclosure(direction){
 const refs=artReferences[direction],panel=document.createElement('details');
 panel.className='art-refs';
 panel.open=new URLSearchParams(location.hash.slice(1)).get('refs')==='all';
 const label=document.createElement('summary');label.textContent='参考作品・資料（'+refs.length+'）';
 panel.append(label,referenceList(direction));return panel;
}
function referenceGallery(entry){
 const section=document.createElement('section'),heading=document.createElement('h3'),lab=document.createElement('a');
 section.className='art-refs ref-direction';
 if(artReferences[entry.preset].length>2)section.classList.add('ref-wide');
 heading.textContent=entry.name;
 lab.href=artLink(entry.sample);lab.target='typography-lab-preview';
 lab.textContent='実験室で試す ↗';lab.setAttribute('aria-label',entry.name+'を実験室で試す');
 heading.append(lab);section.append(heading,referenceList(entry.preset));return section;
}
