'use strict';

// The collection is local. Search strings never become markup or network requests.
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const unique = list => [...new Set(list)];
const pad = n => String(n).padStart(2, '0');
const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const link = (url, label, style = '') =>
  `<a href="${esc(url)}" class="${style}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const works = filmDirections.flatMap(d => d.works);
const directors = unique(works.flatMap(w => w.directors)).sort((a,b) => a.localeCompare(b, 'en'));
const byId = new Map(filmDirections.map(d => [d.id,d]));
const pairs = filmPairs.map(({ids,name,comment},i) => ({
  number:i+1, name, comment, directions:ids.map(id => byId.get(id))
}));
const pairById = new Map(pairs.flatMap(pair => pair.directions.map(d => [d.id,pair])));
// Each new study points back to an earlier work. Keep that work’s own
// comparison (or its original set of two or three films) intact.
for (const d of filmDirections.filter(d => d.edition === 7)) {
  const other = byId.get(d.near);
  const pair = {
    number:pairs.length + 1, name:d.title, directions:[d,other],
    comment:d.id + '　' + d.principle + '\n' + other.id + '　' + other.works[0].look
  };
  pairs.push(pair);
  pairById.set(d.id,pair);
}
const pairedDirectors = new Set(pairs.flatMap(p => p.directions.flatMap(d => d.works[0].directors)));
// Keep the original shared links for the second edition.
const editions = [
  {id:7, range:'319-818'},
  {id:6, range:'219-318'},
  {id:5, range:'119-218'},
  {id:4, range:'107-118'},
  {id:3, range:'95-106'},
  {id:2, range:'83-94', alias:'new'},
  {id:1, range:'71-82'}
];
const editionOf = d => d.edition ?? 1;
const pairedEditions = new Set(pairs.map(p => editionOf(p.directions[0])));
const totalFrames = works.reduce((sum,w) => sum + w.frames.length, 0);
const viewer = $('#viewer');
const comparison = $('#comparison');
const info = $('#info');
const collectionTitle = document.title;
const initialFilters = {mode:'directions', edition:0, group:'', director:'', search:''};
let filters = {...initialFilters};
let activeImages = [];
let frameIndex = 0;
let lastCard;

function normalize(s) {
  return s.normalize('NFKC').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC').replace(/[\s’'$.,!?・_＆&-]/g, '');
}
const index = new Map();
for (const d of filmDirections) {
  for (const w of d.works) {
    index.set(w, normalize([d.id, d.group, d.title, d.short, d.principle, d.ask, w.title,
      w.artist, ...w.directors, w.basis, w.crew, w.year, w.focus, w.look, w.note, w.proof,
      ...w.frames.map(f => f.caption)].join(' ')));
  }
}

const features = [
  [325,0],[324,0],[526,0],[799,0],[689,0],[454,0],[405,0],[596,0],[396,0],[402,0],
  [234,0],[294,0],[282,0],[311,0],[317,0],[303,0],[297,0],[281,0],[308,0],[318,0],
  [172,0],[132,0],[197,0],[198,0],[214,0],[176,0],[142,0],[165,0],
  [108,1],[114,1],[118,1],[110,0],[95,1],[99,0],[98,0],[103,1],
  [86,0],[89,0],[87,1],[94,0],[76,0],[73,0],[81,0],[82,1],[72,0],[71,0]
];
let featured = 0;
function showFeature(step) {
  featured = (featured + step + features.length) % features.length;
  const [id, which] = features[featured];
  const d = byId.get(id);
  const w = d.works[which];
  const f = w.frames[0];
  $('#cover').innerHTML = `<img data-id="${id}" src="images/${f.file}" alt="${esc(f.caption)}" fetchpriority="high">`;
  const a = $('#feature-link');
  a.href = '#' + d.id;
  a.innerHTML = `<span>${esc(w.artist)}　/　${esc(w.title)}</span><strong>${d.id}　${esc(d.title)}&nbsp;↗</strong>`;
}

function card(d, selected) {
  const single = filters.mode === 'works';
  const w = selected[0];
  const part = single ? '/' + (d.works.indexOf(w)+1) : '';
  const title = single ? w.title : d.title;
  const directors = unique(selected.flatMap(v => v.directors)).join(' / ');
  const byline = single ? w.artist + '　·　' + w.year : directors;
  const context = single ? d.title : d.group;
  return `<a class="card" href="#${d.id}${part}">
    <div class="still">
      <img loading="lazy" src="images/${w.frames[0].file}" alt="${esc(w.artist + ' — ' + w.title)}">
      <span>${d.id}</span>
    </div>
    <div class="category">${esc(context)}</div>
    <h2>${esc(title)}</h2>
    <p>${esc(byline)}</p>
    ${single ? `<p class="director">監督　${esc(directors)}</p>` : ''}
  </a>`;
}

function pairCard(pair) {
  const {number,name,directions} = pair;
  const stills = directions.map(d => {
    const w = d.works[0];
    return `<span class="still"><img loading="lazy" src="images/${w.frames[0].file}" alt="${esc(w.title)}"><span>${d.id}</span></span>`;
  }).join('');
  const titles = directions.map(d =>
    `<a href="#${d.id}" aria-label="${d.id}　${esc(d.title)}">${esc(d.works[0].title)} ↗</a>`).join('　×　');
  return `<article class="card pair">
    <button data-pair="${number}" aria-haspopup="dialog" aria-controls="comparison">
      <span class="diptych">${stills}</span>
      <span class="category">PAIR ${pad(number)}　/　${esc(directions[0].group)}</span>
      <strong>${esc(name)}</strong>
    </button>
    <p>${titles}</p>
  </article>`;
}

function renderGrid() {
  const {mode, director, group, search, edition} = filters;
  // A plain number can also be a song (e.g. 212). Match titles and IDs,
  // but don't return every work mentioned in a top-150 list.
  const query = search.trim().normalize('NFKC');
  const exact = /^#?\d+$/.test(query) && byId.get(Number(query.replace('#','')));
  const terms = exact ? [] : query.split(/\s+/).map(normalize).filter(Boolean);
  const matchesNumber = d => !exact || d === exact || d.works.some(w => w.title === query);
  const cards = [];
  const paired = mode === 'pairs';
  if (paired) {
    for (const pair of pairs) {
      if (edition && editionOf(pair.directions[0]) !== edition) continue;
      if (!pair.directions.some(matchesNumber)) continue;
      if (group && group !== pair.directions[0].group) continue;
      const videos = pair.directions.map(d => d.works[0]);
      if (director && !videos.some(w => w.directors.includes(director))) continue;
      const description = normalize(pair.name + pair.comment);
      if (terms.every(t => description.includes(t) || videos.some(w => index.get(w).includes(t)))) {
        cards.push(pairCard(pair));
      }
    }
  } else {
    for (const d of filmDirections) {
      if (!matchesNumber(d) || (edition && editionOf(d) !== edition)) continue;
      if (group && group !== d.group) continue;
      const matches = d.works.filter(w => (!director || w.directors.includes(director))
        && terms.every(term => index.get(w).includes(term)));
      if (!matches.length) continue;
      if (mode === 'works') {
        for (const w of matches) cards.push(card(d,[w]));
      } else cards.push(card(d,matches));
    }
  }
  if ($('[data-mode="pairs"]').getAttribute('aria-pressed') !== String(paired)) {
    for (const section of all('#theme optgroup')) {
      section.disabled = section.hidden = paired && !pairedEditions.has(Number(section.dataset.edition));
    }
    for (const opt of $('#director').options) opt.disabled = opt.hidden = paired && !!opt.value && !pairedDirectors.has(opt.value);
  }
  for (const button of all('[data-mode]')) button.setAttribute('aria-pressed',button.dataset.mode === mode);
  $('[data-group=""]').setAttribute('aria-pressed',!edition && !group);
  for (const button of all('button[data-edition]')) {
    const id = Number(button.dataset.edition);
    button.hidden = paired && !pairedEditions.has(id);
    button.setAttribute('aria-pressed',id === edition);
  }
  $('#theme').value = group;
  $('#grid').innerHTML = cards.join('');
  $('#none').hidden = !!cards.length;
  $('#count').textContent = cards.length + (paired ? ' 組' : mode === 'works' ? ' 作品' : ' 方向');
  $('#reset').hidden = !(group || search || director || edition);
}

function listHash() {
  const edition = editions.find(e => e.id === filters.edition);
  const prefix = filters.mode === 'directions' ? '' : filters.mode;
  if (!edition) return '#' + (prefix || 'index');
  return '#' + (prefix ? prefix + '-' : '') + (edition.alias || edition.range);
}

function setFilters(values) {
  Object.assign(filters,values);
  $('#director').value = filters.director;
  if ($('#search').value !== filters.search) $('#search').value = filters.search;
  renderGrid();
  history.replaceState({filters}, '', listHash());
}

function workPanel(d,w,i) {
  const sources = new Map();
  if (w.source && ![w.video,w.crewLink,w.noteLink,w.proofLink].includes(w.source)) sources.set(w.source,'制作資料');
  if (w.backup) sources.set(w.backup,'別資料');
  if (w.award) sources.set(w.award,'受賞・候補の記録');
  if (w.review) sources.set(w.review,'批評・解説');
  if (w.credit) sources.set(w.credit,'監督表記');
  const credits = w.directors.map(name =>
    `<a class="name" href="#works/${encodeURIComponent(name)}" title="この監督の作品を探す">${esc(name)}</a>`).join(' / ');
  const pictures = w.frames.map((f,k) => `<button class="shot" data-frame="${f.file}"
       aria-label="${esc(w.title)}　図版${k+1}を拡大">
       <img src="images/${f.file}" alt="${esc(f.caption)}"><span>${pad(k+1)} ＋</span>
    </button>`).join('');
  const swatches = w.colors.map(c => `<span style="background:${c}" title="${c}"></span>`).join('');
  const videoLabel = w.videoLabel || (w.video.includes('vimeo.com/') ? '監督版MV' : '公式MV');
  const timelineId = i ? d.id + '.' + (i+1) : d.id;
  return `<article class="work" id="work-${i+1}">
    <div>
      <div class="shots n${w.frames.length}">${pictures}</div>
      <div class="swatches" aria-label="先頭の図版の参考色　${w.colors.join(' ')}">${swatches}</div>
    </div>
    <div class="description">
      <div class="artist">${w.year}　/　${esc(w.artist)}</div>
      <h2><a href="#${d.id}/${i+1}">${esc(w.title)}</a></h2>
      <div class="credits">監督　${credits}</div>
      ${w.crew ? `<div class="credits crew">${link(w.crewLink,w.crew)}</div>` : ''}
      <p class="observation">${esc(w.look || w.frames[0].caption)}</p>
      ${w.note ? `<p class="note">${link(w.noteLink,'制作の背景')}　${esc(w.note)}</p>` : ''}
      <p class="proof">${w.basis ? `<b>${esc(w.basis)}</b>　` : ''}${esc(w.proof)} ${w.proofLink !== w.video ? link(w.proofLink,'出典') : ''}</p>
      ${w.backup ? '<p class="availability">元の映像の公開状態を確認できないため、別資料も掲載しています。</p>' : ''}
      <div class="links">${link(w.video,videoLabel,'mv')}
        ${[...sources].map(([url,label]) => link(url,label)).join('')}
        <a class="chronology" href="./timeline.html#${timelineId}">年表で見る →</a>
        <span>図版　${w.frames.map((f,k) => link(f.source,k+1)).join('　')}</span>
      </div>
    </div>
  </article>`;
}

function relatedPanel(d) {
  const other = byId.get(d.near);
  if (!other || d.edition === 7) return '';
  return `<section class="related">
    <a href="#${other.id}"><img src="images/${other.works[0].frames[0].file}" alt="" loading="lazy">
      <span><small>関連する方向　 /　${other.id}</small>${esc(other.title)} →</span></a>
    <p>${esc(d.difference)}</p>
  </section>`;
}

function readingPanel(d,pair) {
  if (!pair) return `<section class="reading">
    <div><h2>画面をつくるもの</h2><p>${esc(d.principle)}</p></div>
    <div><h2>見比べるところ</h2><p>${esc(d.compare)}</p></div>
  </section>`;
  const other = pair.directions.find(item => item !== d);
  const reference = d.edition === 7;
  const heading = reference ? other.works[0].artist + ' — ' + other.works[0].title : pair.name;
  const note = reference ? other.works[0].look : pair.comment;
  return `<section class="reading paired">
    <a href="#${other.id}"><img src="images/${other.works[0].frames[0].file}" alt="" loading="lazy">
      <span><small>比較する方向　 /　${other.id}</small>${esc(other.title)} →</span></a>
    <div><h2>${esc(heading)}</h2><p>${esc(note)}</p>
      <button class="compare-link" aria-haspopup="dialog" aria-controls="comparison">2作品を並べて見る ↗</button></div>
  </section>`;
}

// Earlier studies compare works within a direction. New ones share a comparison
// across two directions, without counting either film twice in the works index.
function showComparison(d, pair) {
  const entries = pair
    ? [d, pair.directions.find(other => other !== d)].map(item => ({item,w:item.works[0]}))
    : d.works.map(w => ({item:d,w}));
  $('#comparison-title').textContent = pair ? 'PAIR ' + pad(pair.number) + '　' + pair.name : d.id + '　' + d.title;
  $('#comparison-images').innerHTML = entries.map(({item,w}) => {
    const frame = w.frames[0];
    const heading = pair ? `<a class="direction-link" href="#${item.id}">${item.id}　${esc(item.title)} →</a>` : '';
    return `<figure><img src="images/${frame.file}" alt="${esc(frame.caption)}">
      <figcaption>${heading}${link(frame.source,w.title)}　${esc(w.artist)}</figcaption></figure>`;
  }).join('');
  $('#comparison-note').textContent = pair ? pair.comment : d.compare;
  comparison.showModal();
  comparison.scrollTop = 0;
}

function renderDetail(d, work) {
  activeImages = d.works.flatMap(w => w.frames.map(frame => ({w,frame})));
  $('#viewer .arrows').hidden = activeImages.length < 2;
  const pair = pairById.get(d.id);
  const idx = filmDirections.indexOf(d);
  const prev = filmDirections[(idx+filmDirections.length-1)%filmDirections.length];
  const next = filmDirections[(idx+1)%filmDirections.length];
  document.title = [work?.title, d.title, 'Art Direction Library'].filter(Boolean).join(' — ');
  $('#detail').innerHTML = `<div class="wrap">
    <div class="path">
      <a class="back" href="${listHash()}">← 一覧へ</a>
      <button id="compare" aria-haspopup="dialog" aria-controls="comparison">図版を比較</button>
      <div class="steps"><a href="#${prev.id}" aria-label="前の方向　${esc(prev.title)}">←</a>
      <span>${pad(idx+1)} / ${filmDirections.length}</span>
      <a href="#${next.id}" aria-label="次の方向　${esc(next.title)}">→</a></div>
    </div>
    <div class="title-block">
      <div><p class="category"><b>${d.id}</b> ${esc(d.group)}</p>
      <h1 tabindex="-1">${esc(d.title)}</h1></div><p>${esc(d.short || d.principle)}</p>
    </div>
    <div class="works size-${d.works.length}">${d.works.map((w,i) => workPanel(d,w,i)).join('')}</div>
    ${readingPanel(d,pair)}
    ${relatedPanel(d)}
    ${d.ask ? `<p class="question">${esc(d.ask)}</p>` : ''}
    <nav class="end"><a href="#${prev.id}">← ${prev.id}　${esc(prev.title)}</a>
    <a href="#${next.id}">${next.id}　${esc(next.title)} →</a></nav>
  </div>`;
  for (const button of all('#detail [aria-controls="comparison"]')) {
    button.onclick = () => showComparison(d,pair);
  }
  $('#detail h1').focus({preventScroll:true});
  if (work) {
    const panel = $('#work-'+(d.works.indexOf(work)+1));
    panel.classList.add('selected');
    if (matchMedia('(max-width: 760px)').matches) panel.scrollIntoView();
  }
}

function showFrame(i) {
  frameIndex = (i+activeImages.length)%activeImages.length;
  const {frame,w} = activeImages[frameIndex];
  $('#photo-title').textContent = w.title;
  $('#photo-credit').textContent = w.artist + '　/　' + w.year;
  $('#photo').src = 'images/'+frame.file;
  $('#photo').alt = frame.caption;
  $('#caption').textContent = frame.caption;
  $('#original').href = frame.source;
  $('#position').textContent = pad(frameIndex+1)+' / '+pad(activeImages.length);
}
$('#detail').addEventListener('click', e => {
  const shot = e.target.closest('.shot');
  if (!shot) return;
  showFrame(activeImages.findIndex(({frame}) => frame.file === shot.dataset.frame));
  viewer.showModal();
});
$('#left').onclick = () => showFrame(frameIndex-1);
$('#right').onclick = () => showFrame(frameIndex+1);
viewer.onkeydown = e => {
  if (activeImages.length > 1 && ['ArrowRight','ArrowLeft'].includes(e.key)) {
    e.preventDefault();
    showFrame(frameIndex + (e.key === 'ArrowRight' ? 1 : -1));
  }
};
comparison.addEventListener('click', e => {
  const anchor = e.target.closest('.direction-link');
  if (!anchor) return;
  comparison.close();
  if (!$('#browse').hidden) rememberCard($('#grid a[href="'+anchor.hash+'"]'));
});
$('#about').onclick = () => info.showModal();
for (const dialog of [info,viewer,comparison]) {
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
  };
}

function route() {
  viewer.close();
  comparison.close();
  info.close();
  const [key,part] = location.hash.slice(1).split('/');
  const d = filmDirections.find(item => String(item.id) === key);
  $('#browse').hidden = !!d;
  $('#detail').hidden = !d;
  window.scrollTo(0,0);
  if (d) {
    renderDetail(d,d.works[Number(part)-1]);
    return;
  }
  const choice = key === 'works' && directors.find(name => encodeURIComponent(name) === part);
  const state = history.state?.filters || (lastCard ? filters : initialFilters);
  const mode = key.match(/^(works|pairs)(?:-|$)/)?.[1] || 'directions';
  const scope = key.replace(/^(works|pairs)-/, '');
  const requested = editions.find(e => e.range === scope || e.alias === scope)?.id || 0;
  const edition = mode === 'pairs' && !pairedEditions.has(requested) ? 0 : requested;
  filters = {...state,edition,mode};
  if (choice) filters = {...initialFilters,mode:'works',director:choice};
  document.title = collectionTitle;
  $('#detail').replaceChildren();
  $('#director').value = filters.director;
  $('#search').value = filters.search;
  renderGrid();
  if (!$('#cover img')) showFeature(0);
  if (lastCard && !choice) {
    const card = all('#grid a').find(a => a.hash === lastCard.hash);
    if (card) {
      card.focus({preventScroll:true});
      window.scrollTo(0,card.getBoundingClientRect().top-lastCard.offset);
    }
  } else if (choice || edition || mode === 'pairs') $('#catalog').scrollIntoView();
  lastCard = null;
}

history.scrollRestoration = 'manual';
function rememberCard(card) {
  if (card) lastCard = {hash:card.hash,offset:card.getBoundingClientRect().top};
}
$('#grid').onclick = e => {
  const button = e.target.closest('[data-pair]');
  if (button) {
    const pair = pairs[Number(button.dataset.pair)-1];
    showComparison(pair.directions[0],pair);
  } else rememberCard(e.target.closest('a'));
};
$('.stats').textContent = filmDirections.length+' 方向　 /　 '+works.length+' 作品　 /　 '+totalFrames+' 図版';
$('[data-mode="directions"] span').textContent = filmDirections.length;
$('[data-mode="works"] span').textContent = works.length;
$('[data-mode="pairs"] span').textContent = pairs.length+'組';
for (const name of directors) $('#director').add(new Option(name,name));
for (const {id,range} of editions) {
  const section = document.createElement('optgroup');
  section.dataset.edition = id;
  section.label = range.replace('-', '〜');
  const themes = unique(filmDirections.filter(d => editionOf(d) === id).map(d => d.group));
  for (const theme of themes) section.append(new Option(theme,theme));
  $('#theme').append(section);
  const button = $('#groups [data-edition="'+id+'"]');
  button.onclick = () => setFilters({edition:filters.edition === id ? 0 : id,group:''});
}
for (const button of all('[data-mode]')) button.onclick = () => {
  const mode = button.dataset.mode;
  if (mode !== 'pairs') return setFilters({mode});
  const group = pairs.some(p => p.directions[0].group === filters.group) ? filters.group : '';
  const director = pairedDirectors.has(filters.director) ? filters.director : '';
  const edition = pairedEditions.has(filters.edition) ? filters.edition : 0;
  setFilters({mode,group,director,edition});
};
$('[data-group=""]').onclick = () => setFilters({group:'',edition:0});
$('#theme').onchange = e => {
  const group = e.target.value;
  const source = Number(e.target.selectedOptions[0].parentElement.dataset.edition);
  setFilters({group,edition:!group || source === filters.edition ? filters.edition : 0});
};
$('#reset').onclick = () => setFilters({...initialFilters,mode:filters.mode});
$('#search').oninput = e => setFilters({search:e.target.value});
$('#director').onchange = e => setFilters({director:e.target.value});
$('#prev').onclick = () => showFeature(-1);
$('#next').onclick = () => showFeature(1);
window.addEventListener('hashchange', route);
route();
