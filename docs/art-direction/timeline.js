'use strict';

// Join timeline metadata to the same works, art direction descriptions,
// references and local image files used by the main library.
const regs = { ...timelineRegions, ...japanAreas };
const areaKeys = Object.keys(japanAreas);
const inJapan = r => r === 'JP' || areaKeys.includes(r);
const japanEditions = { jp: 'japan-100', jp2: 'japan-101-200', jp3: 'japan-201-700' };
const isJapanEdition = key => Object.hasOwn(japanEditions, key);
const japanRoutePattern = /^#(japan(?:-201-700|-101-200|-100)?)(?:-(JP[A-Z]))?$/;
const branch = w => w.area || w.r;
// Retain the original history links even when earlier events are inserted.
const historyKeys = [...timelineMilestones, ...japanMilestones];
const milestones = [...historyKeys].sort((a, b) => a.year - b.year);
const directionsById = new Map(filmDirections.map((d) => [d.id, d]));
const items = filmDirections.flatMap((d) =>
  d.works
    .map((w, i) => {
      const uid = i === 0 ? String(d.id) : d.id + '.' + (i + 1);
      const place = timelinePlaces[uid];
      if (!place) return null;
      const [r, city] = place;
      const added = d.edition === 7;
      const frame = w.frames[0];
      return {
        id: d.id,
        set: added ? 'new' : 'old',
        uid,
        r,
        area: japanLibraryAreas[uid],
        place: city,
        title: d.title,
        group: d.group,
        artist: w.artist,
        work: w.title,
        year: Number(w.year),
        dir: w.directors.join(' / '),
        idea: added ? d.principle : w.look,
        principle: d.principle,
        basis: added ? w.basis : '第1〜6集',
        near: added ? d.near : null,
        prior: added ? directionsById.get(d.near)?.title : '',
        proof: w.proof,
        video: w.video,
        backup: w.backup,
        url: w.proofLink,
        more: added ? w.award : w.source !== w.proofLink ? w.source : null,
        imageSource: frame.source,
        image: 'images/' + frame.file,
        live: './index.html#' + d.id + '/' + (i + 1)
      };
    })
    .filter(Boolean)
);
for (const film of japanFilms) {
  items.push({
    ...film,
    id: film.uid,
    r: 'JP',
    set: Number(film.uid.slice(2)) <= 100 ? 'jp' : Number(film.uid.slice(2)) <= 200 ? 'jp2' : 'jp3',
    group: japanAreas[film.area][0],
    basis: film.yearBasis || '作品背景',
    image: 'images/jp/' + film.uid + (Number(film.uid.slice(2)) > 200 ? '.svg' : '.webp')
  });
}

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
const byUid = new Map(items.map((o) => [o.uid, o])),
  get = (n) => byUid.get(String(n)),
  col = (r) => regs[r][2],
  reg = (r) => regs[r][0],
  pick = (sel) => $(sel).value;
const norm = (s) =>
  String(s)
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'‘“.,”・:/\-!?\s]/g, '');
const cover = [325, 396, 324, 405, 489, 526, 454, 596, 402, 799],
  route = [219, 221, 123, 225, 119, 125, 101, 96, 121, 419, 489, 159, 71, 630, 784, 367, 325];
const idx = new Map(
  items.map((w) => [
    w.uid,
    norm([w.artist, w.work, w.dir, w.year, w.place, reg(w.r), w.area && reg(w.area), w.group, w.title, w.idea, w.proof, w.publisher].join(' '))
  ])
);
const keys = Object.keys(timelineRegions),
  opt = (s, a, b) => $(s).add(new Option(b, a));
keys.forEach((r) => opt('#region', r, reg(r)));
const localOptions = document.createElement('optgroup');
localOptions.label = '日本のエリア';
for (const key of areaKeys) localOptions.append(new Option(reg(key), key));
$('#region').append(localOptions);
for (let n = 1970; n <= 2020; n += 10) {
  opt('#decade', n, n + '年代');
  opt('#jump', Math.max(1973, n), n + '年代');
}
opt('#jump', 2026, '2026年');
for (let i = 319; i < 819; i += 100) opt('#span5', i, i + '–' + (i + 99));
for (const s of [...new Set(items.filter((w) => w.set === 'new').map((w) => w.group))].sort((a, b) =>
  a.localeCompare(b, 'ja')
))
  opt('#subject', s, s);
for (const s of ['受賞', '賞の候補', 'メディア選出', '専門誌の個別評']) opt('#proof', s, s);
let seenFrom = null;
let mode = 'tree',
  zoom = 0,
  stars = new Set(),
  visible = [],
  evs = [],
  buckets = [],
  contextArr = [],
  current = -1,
  opened = '',
  origin = '',
  flow = [];
const saveKey = 'hip-hop-timeline.1973-2026.07',
  dlg = $('#panel'),
  view = $('#viewport'),
  stage = $('#stage');
try {
  stars = new Set(JSON.parse(localStorage.getItem(saveKey) || '[]').filter((v) => get(v)));
} catch {}
function reflectStars(root = document) {
  $('#num').textContent = stars.size;
  root.querySelectorAll('[data-fav]').forEach((b) => {
    let yes = stars.has(b.dataset.fav);
    b.textContent = yes ? '★' : '☆';
    b.setAttribute('aria-pressed', yes);
    b.setAttribute('aria-label', yes ? '選択から外す' : '選択に加える');
  });
}
const img = (w, more = '') =>
  `<img data-pid="${w.uid}" src="${esc(w.image)}" alt="${esc(w.artist + ' — ' + w.work)}" ${more}>`;
const fav = (w) =>
  `<button class="fav" data-fav="${w.uid}" aria-label="選択に加える" aria-pressed="${stars.has(w.uid)}">${stars.has(w.uid) ? '★' : '☆'}</button>`;
const filmname = (w) => w.artist + ' — ' + w.work;
const note = (w) => (isJapanEdition(w.set) ? '日本編' : w.set === 'old' ? '第1〜6集' : '第7集');
const scene = w => inJapan(pick('#region')) && w.area ? reg(w.area) : reg(w.r);
const tile = (w) =>
  `<article class="tile" style="--c:${col(w.r)}"><button data-open="${w.uid}"><div class="still">${img(w, 'loading="lazy" decoding="async"')}<span class="tag">${w.uid}</span></div><div class="caption">${w.year}　/　${esc(w.place)}　·　${note(w)}</div><h3>${esc(w.title)}</h3><p>${esc(filmname(w))}</p>${w.dir ? `<p class="by">監督　${esc(w.dir)}</p>` : ''}</button>${fav(w)}</article>`;
const cards = (a) => a.map(tile).join('');
function link(url, label) {
  return /^https:\/\//.test(url || '')
    ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
    : '';
}
const entry = (e) =>
  `<article class="entry" style="--c:${col(e.r)}"><div class="ey">${e.year}<span>${reg(e.r)}</span></div><div><h3>${esc(e.title)}</h3><p>${esc(e.desc)}</p>${link(e.url, e.source)}</div>${e.related ? tile(get(e.related)) : ''}</article>`;
function selectMode(m) {
  mode = m;
  $('#filters').hidden = m === 'history';
  $('#map').hidden = m !== 'tree';
  $$('nav button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.mode === mode));
  draw();
  window.scrollTo(0, 0);
}
const inputs = ['#q', '#collection', '#region', '#decade', '#subject', '#proof', '#span5'];
function clearFilters() {
  for (const k of inputs) $(k).value = '';
  $('#sort').value = 'chrono';
  extra(false);
}
function extra(show) {
  $('#extra').hidden = !show;
  $('#more').setAttribute('aria-expanded', show);
  $('#more').textContent = show ? '詳細条件 −' : '詳細条件 ＋';
}
const serial = (a, b) => a.uid.localeCompare(b.uid, 'en', { numeric: true }),
  chronology = (a, b) => a.year - b.year || serial(a, b),
  dec = (y) => !pick('#decade') || Math.floor(y / 10) * 10 == pick('#decade');
// Keep filters identical for the chart, film list and exported results.
function draw() {
  const q = pick('#q').trim(),
    director = q.startsWith('監督：') ? q.slice(3).trim() : '',
    terms = q.split(/\s+/).filter(Boolean),
    c = pick('#collection'),
    r = pick('#region'),
    g = pick('#subject'),
    b = pick('#proof'),
    s = Number(pick('#span5')),
    sort = pick('#sort');
  const japan = inJapan(r),
    inReg = w => !r || r === w.r || r === w.area,
    dim = g || b || s;
  for (const v of $$('#filters select')) v.classList.toggle('on', !!v.value);
  $('#more').classList.toggle('on', !!dim);
  $('#japanBar').hidden = !japan;
  $('#jpGo').hidden = japan;
  $('#fromYear').textContent = japan ? '1983' : '1973';
  $('#jump').options[1].hidden = $('#decade').options[1].hidden = japan;
  $('.quick [data-to="1973"]').hidden = japan;
  const early = $('.quick button:nth-of-type(2)');
  early.dataset.to = early.textContent = japan ? '1983' : '1984';
  $('#japanAll').setAttribute('aria-pressed', r === 'JP' && !c);
  $('#japanOnly').setAttribute('aria-pressed', r === 'JP' && c === 'jp');
  $('#japanNew').setAttribute('aria-pressed', r === 'JP' && c === 'jp2');
  $('#japan500').setAttribute('aria-pressed', r === 'JP' && c === 'jp3');
  const test = (w) =>
    director
      ? w.dir.split(' / ').some((d) => norm(d) === norm(director))
      : terms.every((z) =>
          /^#?(?:JP\d{3}|\d{2,3}(\.\d)?)$/i.test(z)
            ? [w.uid, String(w.id)].includes(z.replace('#', '').toUpperCase())
            : idx.get(w.uid).includes(norm(z))
        );
  const filtered = items.filter(
    (w) =>
      inReg(w) &&
      dec(w.year) &&
      (!c || c === w.set) &&
      (!dim || w.set === 'new') &&
      (!g || g === w.group) &&
      (!b || b === w.basis) &&
      (!s || (w.id >= s && w.id < s + 100)) &&
      test(w) &&
      (mode !== 'stars' || stars.has(w.uid))
  );
  visible = filtered
    .slice()
    .sort(
      {
        chrono: chronology,
        latest: (a, b) => chronology(b, a),
        num: serial,
        makers: (a, b) => a.dir.localeCompare(b.dir, 'en') || chronology(a, b)
      }[sort]
    );
  evs = milestones.filter(
    (e) =>
      dec(e.year) &&
      (japan ? e.r === 'JP' : inReg(e)) &&
      terms.every(
        (z) =>
          norm(e.year + reg(e.r) + e.title + e.desc).includes(norm(z)) || (e.related && test(get(e.related)))
      )
  );
  if (mode === 'tree') {
    renderMap();
  }
  const hist = mode === 'history',
    active = inputs.some((sel) => !!pick(sel));
  $('#grid').className = hist ? 'hlist' : '';
  $('.outtools').hidden = hist;
  $('#empty').hidden = hist || visible.length > 0;
  $('#empty').textContent =
    mode === 'stars' && !stars.size
      ? '作品カードの☆で、ここに見返したい作品を集められます。'
      : 'この条件の作品はありません。検索語や絞り込みを変更してください。';
  const historyList = japan ? milestones.filter(e => e.r === 'JP') : milestones;
  let heading = hist
    ? (japan ? '日本のヒップホップ　' : 'ヒップホップの歩み　') + historyList.length + 'の節目'
    : (mode === 'stars' ? '選んだ作品' : r ? reg(r) : '作品一覧') + '　' + visible.length + '作品';
  flow = visible;
  if (mode === 'tree' && !active && sort === 'chrono') {
    heading = '映像でたどるヒップホップ　/　1984 — 2026';
    flow = [...route.map(get), ...visible.filter((w) => !route.map(String).includes(w.uid))];
  }
  if (mode === 'tree' && c === 'new' && !q && !r && !g && !b && !s && !pick('#decade') && sort === 'chrono') {
    heading = '追加　500方向　/　319 — 818';
    flow = [...cover.map(get), ...visible.filter((w) => !cover.includes(w.id))];
  }
  if (mode === 'tree' && flow !== visible) {
    $('#sort').options[0].text = '注目作から';
  } else $('#sort').options[0].text = '古い順';
  $('#heading').textContent = heading;
  $('#export').disabled = $('#data').disabled = !visible.length;
  if (!dlg.open && /^#(japan|319-818)/.test(location.hash)) routeHash('');
  $('#grid').innerHTML = hist ? historyList.map(entry).join('') : cards(flow);
  reflectStars();
}
function moveTo(y, smooth = false) {
  const mid = view.clientWidth - layout.left;
  if (!layout.x) return;
  view.scrollTo({ left: layout.x(y) - layout.left - mid * 0.4, behavior: smooth ? 'smooth' : 'auto' });
}
let layout = {};
const st = (x, y) => `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px`;
// Each slot is one region in one year. Film view expands these slots
// vertically, retaining a single year scale across all branches.
function renderMap() {
  const selected = pick('#region'),
    japan = inJapan(selected),
    lane = japan ? branch : w => w.r,
    first = japan ? 1983 : 1973,
    yearsWide = 2026 - first,
    left = parseInt(getComputedStyle(stage).getPropertyValue('--l')),
    ww = view.clientWidth,
    base = (ww - left - 52) / yearsWide,
    unit =
      zoom === 0
        ? Math.max(ww < 780 ? 22 : japan ? 19.5 : 16.7, base)
        : zoom === 1
          ? Math.max(base * 2, 57)
          : Math.max(168, base * 5),
    wide = Math.ceil(unit * yearsWide + left + (zoom === 2 ? 190 : 52)),
    x = (y) => left + (zoom === 2 ? 95 : 26) + (y - first) * unit,
    prevLayout = layout;
  layout = { left, unit, x };
  buckets = [];
  let paths = '',
    things = '',
    labels = '',
    ruler = '',
    lanes = '',
    guides = '';
  const branches = selected === 'JP' ? areaKeys : selected ? [selected] : keys,
    one = branches.length === 1,
    film = zoom === 2;
  const group = {};
  for (const w of visible) (group[lane(w) + '-' + w.year] ??= []).push(w);
  const baseRow = one
    ? 110
    : zoom === 0
      ? Math.max(japan ? 62 : 34, Math.min(japan ? 67 : 47, Math.floor((window.innerHeight - 282) / branches.length)))
      : 61;
  let yOffset = 31;
  const rows = [];
  for (const r of branches) {
    let count = 0,
      m = 0,
      has = evs.filter(e => japan ? (one || r === 'JPM') : e.r === r);
    for (let j = first; j <= 2026; j++) {
      let k = group[r + '-' + j]?.length || 0;
      count += k;
      m = Math.max(m, k);
    }
    const h = film ? Math.max(80, Math.ceil(m / 2) * 77 + 49) : baseRow;
    rows.push({ r, h, y: yOffset + (film ? 24 : Math.floor(h / 2) + (japan ? 0 : 2)), count, has, off: yOffset });
    yOffset += h;
  }
  const H = yOffset + 3,
    startY = rows[0].y;
  for (let y = first; y <= 2026; y++) {
    let major = y % 5 === 0 || y === first || y === 2026;
    if ((unit >= 46 || major) && !(y === 2025 && unit < 42) && !(y === first + 2 && unit < 19)) {
      ruler += `<span class="year ${major ? 'big' : ''}" style="left:${x(y)}px">${y}</span>`;
    }
    guides += `<path stroke="${major ? '#343b35' : '#ffffff09'}" stroke-width="1" stroke-dasharray="${major ? '2 4' : '1 8'}" d="M${x(y)} 31 V${H}"/>`;
  }
  for (const [index, o] of rows.entries()) {
    const { r, h, y, count, has, off } = o,
      c = col(r),
      start = Math.min(
        ...milestones.filter(e => japan ? (one || r === 'JPM') && e.r === 'JP' : e.r === r).map(e => e.year),
        ...items.filter(w => lane(w) === r).map(w => w.year)
      ),
      originX = x(first),
      endX = x(start),
      bendX = Math.min(originX + unit * 6, endX);
    labels += `<button data-r="${r}" class="rbtn" style="--c:${c};top:${y - 31}px" title="${reg(r)}　${count}作品">${regs[r][1]}<b>${count}</b></button>`;
    lanes += `<div class="lane" data-line="${r}" style="--c:${c};top:${off}px;height:${h}px"></div>`;
    let begin =
      one || index === 0
        ? 'M' + (one ? endX : originX) + ' ' + y
        : `M${originX} ${startY} C${bendX} ${startY} ${originX + unit * 0.75} ${y} ${Math.min(endX, x(first + 10))} ${y} H${endX}`;
    paths += `<path data-track="${r}" d="${begin} H${x(2026) + (film ? 62 : 17)}" stroke="${c}" opacity="${count || has.length ? 0.64 : 0.14}" stroke-width="1.45"/>`;
    const busy = [],
      years = Array.from({ length: yearsWide + 1 }, (_, i) => i + first);
    for (const yr of years) {
      let a = group[r + '-' + yr];
      if (!a) continue;
      const j = buckets.length;
      buckets.push(a);
      const px = x(yr),
        n = a.length,
        ev = has.some((e) => e.year === yr),
        d = n === 1 ? 8 : Math.min(unit - 2, 14 + Math.log2(n) * 2.5);
      let ed = years
        .filter((t) => t !== yr && (group[r + '-' + t] || has.some((e) => e.year === t)))
        .map((t) => Math.abs(t - yr) * unit);
      const dist = Math.min(...ed, 2 * (px - left - 4), 2 * (wide - px - 4));
      // Alternate adjacent years above and below the line in dense Japanese scenes.
      // Keep the exact x coordinate and reserve the top row for history labels.
      const stagger = japan && !zoom && !has.length && dist < 37;
      const wi = stagger ? Math.min(41, 2 * unit - 7) : Math.min(zoom === 0 ? 48 : 80, dist - 7),
        hi = Math.min(h - 8, wi * 0.59),
        photo = !film && wi >= 30 && !ev,
        offset = stagger ? (yr % 2 ? -15 : 15) : ev ? 6 : 0;
      if (stagger) paths += `<path d="M${px} ${y} v${offset}" stroke="${c}" stroke-width="1"/>`;
      busy.push([px - (photo ? wi : d) / 2 - 3, px + (photo ? wi : d) / 2 + 3]);
      if (film) {
        paths += `<path d="M${px} ${y} V${y + Math.ceil(n / 2) * 77}" stroke="${c}" stroke-width="1" opacity=".6"/>`;
        a.forEach((w, t) => {
          let py = y + 54 + Math.floor(t / 2) * 77,
            dx = (t % 2 ? 1 : -1) * 39.5;
          things += `<button class="fpoint" data-open="${w.uid}" data-mv="${w.uid}" data-region="${r}" style="--c:${c};width:75px;${st(px + dx, py)}" aria-label="${esc(yr + ' ' + filmname(w))}">${img(w, 'loading="lazy"')}<span>${esc(w.work)}</span></button>`;
        });
      }
      const title = yr + ' ' + reg(r) + ' ' + (n === 1 ? filmname(a[0]) : n + '作品');
      things += `<button class="node ${photo ? 'pic' : n === 1 ? 'solo' : ''}" style="${st(px, y + offset)};--c:${c};--d:${d}px;--wi:${wi}px;--hi:${hi}px" data-b="${j}" data-region="${r}" data-n="${n}" aria-label="${esc(title)}">${photo ? img(a[0], 'loading="lazy"') : ''}${n > 1 ? (photo ? '<strong>' + n + '</strong>' : n) : ''}</button>`;
    }
    has.forEach((e) => busy.push([x(e.year) - 8, x(e.year) + 8]));
    for (const e of has) {
      let j = milestones.indexOf(e),
        xx = x(e.year),
        yy = y - (group[r + '-' + e.year] ? 11 : 0);
      const desc = e.year + ' ' + e.title;
      const a = `data-ev="${j}" data-region="${r}" aria-label="${esc(desc)}"`;
      things += `<button class="diamond" ${a} style="${st(xx, yy)}"></button>`;
      const nearL = Math.max(left + 6, ...busy.filter((t) => t[1] < xx - 7).map((t) => t[1])),
        nearR = Math.min(wide - 6, ...busy.filter((t) => t[0] > xx + 7).map((t) => t[0]));

      const label =
          { 1973: 'ブロンクス', 1979: 'レコード', 1982: '街の声' }[e.year] ||
          (r === 'NE' && e.year === 1989 ? 'ラップ部門で受賞' : e.title),
        sz = Array.from(label).reduce((a, b) => a + (b.charCodeAt(0) > 255 ? 11 : 6.2), 0) + 12,
        roomR = nearR - xx - 13,
        roomL = xx - nearL - 13;
      let maxWidth = Math.max(roomR, roomL),
        right = roomR >= sz || roomR >= roomL,
        full = maxWidth > sz + 50,
        actual = full ? sz + 33 : sz;
      if (maxWidth < sz + 3) {
        continue;
      }
      let pos = right ? xx + 11 : xx - actual - 11;
      if (japan && ww < 600 && e.year === 1983 && pick('#collection') === 'jp') continue;
      if (!one && pos < originX + unit * 5.3 && index > 0) continue;
      busy.push([pos - 5, pos + actual + 4]);
      things += `<button class="hlabel ${e.year === 1973 ? 'root' : ''}" ${a} style="--c:${c};${st(pos, y - 1)}">${full ? '<b>' + e.year + '</b>' : ''}${esc(label)}</button>`;
    }
  }
  stage.style.width = wide + 'px';
  stage.style.height = H + 'px';
  stage.innerHTML = `<div class="axis"><div class="corner">${japan ? 'JAPAN' : 'REGION'}　/　MV</div>${ruler}</div><div class="labels" style="height:${H - 31}px">${labels}</div>${lanes}<svg class="lines" width="${wide}" height="${H}" fill="none" aria-hidden="true">${guides}${paths}</svg>${things}`;
  $('#hc').textContent = evs.length;
  $('#mc').textContent = visible.length;
  $('#hint').textContent = film
    ? '各画像が1作品。縦にスクロールしてほかの地域、横にスクロールして各年代へ。'
    : '地域名で絞り込み、◆で歴史、画像と丸で作品を開きます。';
  $('#roll').hidden = wide <= ww + 2;
  $$('[data-z]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.z) === zoom));
  if (prevLayout.unit && prevLayout.unit !== unit) {
    const center = 1973 + (view.scrollLeft + ww * 0.5 - prevLayout.x(1973)) / prevLayout.unit;
    moveTo(Math.min(2026, Math.max(1973, center)));
  }
}

function showDialog(heading, txt, nav = false) {
  $('#dt').textContent = heading;
  $('#content').innerHTML = txt;
  $('#prev').hidden = $('#next').hidden = $('#pages').hidden = !nav;
  $('#pages').textContent = nav ? current + 1 + ' / ' + contextArr.length : '';
  $('#prev').disabled = current <= 0;
  $('#next').disabled = current >= contextArr.length - 1;
  hideTip();
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  reflectStars(dlg);
}
function routeHash(s) {
  if (!s && inJapan(pick('#region'))) {
    s = japanEditions[pick('#collection')] || 'japan';
    if (areaKeys.includes(pick('#region'))) s += '-' + pick('#region');
  } else if (!s && pick('#collection') === 'new') s = '319-818';
  try {
    history.replaceState(null, '', location.pathname + location.search + (s ? '#' + s : ''));
  } catch {}
}
// The slot, a film and the short history entries use the same dialog.
function openGroup(j) {
  const list = buckets[j];
  if (!list) return;
  if (list.length === 1) {
    openMovie(list[0], visible);
    return;
  }
  contextArr = list;
  current = -1;
  opened = 'bucket';
  origin = j;
  routeHash('');
  const w = list[0];
  showDialog(
    w.year + '　/　' + scene(w) + '　·　' + list.length + '作品',
    `<div class="cards">${cards(list)}</div>`
  );
}
function openHistory(i) {
  const ev = milestones[i];
  if (!ev) return;
  opened = 'event';
  contextArr = inJapan(pick('#region')) && ev.r === 'JP' ? milestones.filter(e => e.r === 'JP') : milestones;
  current = contextArr.indexOf(ev);
  routeHash('history-' + historyKeys.indexOf(ev));
  const nearby = items
    .filter((w) => w.r === ev.r && w.uid !== ev.related)
    .sort((a, b) => Math.abs(a.year - ev.year) - Math.abs(b.year - ev.year) || chronology(a, b));
  let suggestions = ev.related ? [get(ev.related), ...nearby.slice(0, 2)] : nearby.slice(0, 3);
  showDialog(
    'HISTORY　/　' + ev.year + '　' + reg(ev.r),
    `<div class="article"><div class="ey" style="--c:${col(ev.r)}">${ev.year}</div><h2 style="margin:14px 0 8px">${esc(ev.title)}</h2><p>${esc(ev.desc)}</p><div class="links">${link(ev.url, ev.source)}<button data-scene="${ev.r}">この地域へ</button></div><h3 style="margin:26px 0 12px;font-size:14px">${ev.related ? '関連作と、この地域の作品' : 'この地域から収録した作品'}　<small>公開年は各作品に記載</small></h3><div class="cards">${cards(suggestions)}</div></div>`,
    true
  );
}
function openMovie(w, sequence) {
  if (!w) return;
  contextArr = sequence?.includes(w) ? sequence : items;
  current = contextArr.indexOf(w);
  opened = 'film';
  routeHash(w.uid);
  const earlier = w.near ? get(w.near) : null;
  const comp = earlier
    ? `<div class="compare"><small>既存の方向と比較　/　${w.near}</small><button data-open="${earlier.uid}" class="comp">${img(earlier)}<span>${esc(earlier.title)}<small>${esc(earlier.principle)}</small></span></button></div>`
    : '';
  const crew = w.dir
    .split(' / ').filter(Boolean)
    .map((d) => `<button class="maker" data-maker="${esc(d)}">${esc(d)} ↗</button>`)
    .join('　');
  const back = typeof origin === 'number' ? `<button data-b="${origin}">年・地域の一覧に戻る</button>` : '';
  const credits =
    (w.live ? `<a class="library-link" href="${w.live}">ライブラリで見る →</a>` : '') +
    link(w.backup, '別資料') +
    link(w.video, w.backup ? '元の映像リンク' : '作品を見る') +
    link(w.url, isJapanEdition(w.set) ? '作品資料' : w.set === 'old' ? '評価出典' : w.url?.includes('complex.com') ? '選出記事' : '作品記事') +
    link(w.more, w.set === 'new' ? '受賞・候補の資料' : '関連資料') +
    link(w.imageSource, '画像出典');
  const related = items.filter((v) => v.id === w.id && v !== w);
  const ret =
    seenFrom && seenFrom.id !== w.id
      ? '<button data-open="' + seenFrom.uid + '">追加分 ' + seenFrom.id + ' に戻る</button>'
      : '';
  const also = related.length
    ? `<div class="compare"><small>同じ演出の別作品</small><div class="links">${related.map((v) => `<button data-open="${v.uid}">${esc(filmname(v))}</button>`).join('')}</div></div>`
    : '';
  showDialog(
    note(w) + ' ' + w.uid + '　/　' + w.year + '　' + regs[w.r][1],
    `<div class="article film" style="--c:${col(w.r)}"><div class="hero">${img(w)}<h3>${esc(w.work)}</h3><p>${esc(w.artist)}</p>${crew ? `<div style="margin-top:7px"><small>監督　</small>${crew}<div><small>監督名でほかの作品を探す</small></div></div>` : ''}<div class="links">${credits}</div>${w.backup ? '<p class="linknote">元の映像の公開状態を確認できないため、別資料も併記しています。</p>' : ''}</div><div class="details"><div class="filmhead"><span>${esc(w.group)}　/　${esc(w.place)}</span>${fav(w)}</div><h2>${esc(w.title)}</h2><p>${esc(w.idea)}</p><p class="source"><b>${esc(w.basis)}</b>${esc(w.proof)}${w.publisher ? `<br><small>動画掲載元：${esc(w.publisher)}</small>` : ''}</p>${comp}${also}<div class="links"><button data-scene="${w.r}" data-year="${w.year}">${reg(w.r)}の枝へ</button>${ret}${back}</div></div></div>`,
    contextArr.length > 1
  );
}
function step(n) {
  let i = current + n;
  if (i < 0 || i >= contextArr.length) return;
  if (opened === 'event') openHistory(milestones.indexOf(contextArr[i]));
  else if (opened === 'film') openMovie(contextArr[i], contextArr);
}
function hideTip() {
  $('#tip').hidden = true;
  stage.querySelectorAll('.hover').forEach((t) => t.classList.remove('hover'));
}
function popTip(el) {
  if (!el || matchMedia('(hover:none)').matches) return;
  hideTip();
  const tip = $('#tip');
  let text = '',
    r = el.dataset.region || el.dataset.r;
  if ('ev' in el.dataset) {
    const e = milestones[+el.dataset.ev];
    text = `<b>${e.year}　${reg(r)}</b><p>${esc(e.title)}</p>`;
  } else if ('b' in el.dataset || el.dataset.mv) {
    const a = el.dataset.mv ? [get(el.dataset.mv)] : buckets[+el.dataset.b],
      w = a[0];
    text = `<b>${w.year}　${reg(r)}　/　${a.length}作品</b>${img(w)}${a
      .slice(0, 3)
      .map((v) => '<p>' + esc(filmname(v)) + '</p>')
      .join('')}${a.length > 3 ? '<small>ほか' + (a.length - 3) + '件</small>' : ''}`;
  }
  if (r) $$('[data-line="' + r + '"],[data-r="' + r + '"]').forEach((t) => t.classList.add('hover'));
  if (!text) return;
  tip.innerHTML = text;
  tip.style.setProperty('--c', col(r));
  tip.hidden = false;
  let p = el.getBoundingClientRect(),
    th = tip.offsetHeight;
  tip.style.left =
    Math.min(window.innerWidth - 258, Math.max(8, p.right + 260 < innerWidth ? p.right + 11 : p.left - 262)) +
    'px';
  tip.style.top = Math.min(window.innerHeight - th - 9, Math.max(8, p.top - th * 0.5)) + 'px';
}
function follow(r, y) {
  if (dlg.open) dlg.close();
  clearFilters();
  $('#region').value = r;
  routeHash('');
  selectMode('tree');
  view.scrollTop = 0;
  moveTo(y || Math.min(...visible.map((w) => w.year), ...evs.map((e) => e.year)));
}
// Keep the linked film's year and branch in view when the reader closes the detail.
function locateFilm(w) {
  const group = buckets.findIndex((films) => films.includes(w));
  const node = stage.querySelector('[data-mv="' + w.uid + '"]') || stage.querySelector('[data-b="' + group + '"]');
  if (!node) return;
  stage.querySelector('.located')?.classList.remove('located');
  node.classList.add('located');
  view.scrollTop = node.offsetTop - view.clientHeight / 2;
  moveTo(w.year);
  node.scrollIntoView({block: 'nearest', inline: 'nearest'});
}
function showJapan(edition = '', area) {
  clearFilters();
  $('#region').value = areaKeys.includes(area) ? area : 'JP';
  $('#collection').value = edition;
  zoom = 0;
  selectMode('tree');
  routeHash('');
  view.scrollTop = 0;
  if (area && visible.length) moveTo(Math.min(...visible.map(w => w.year)));
  else view.scrollLeft = edition === 'jp' ? Math.max(0, layout.x(1990) - layout.left - 21) : 0;
}
function applyRoute() {
  const hash = location.hash.slice(1);
  // Accept both the shared timeline key (#71.2) and library key (#71/2).
  const uid = hash.toUpperCase().replace(/\/1$/, '').replace('/', '.');
  if (get(uid)) {
    if (isJapanEdition(get(uid).set) && (!inJapan(pick('#region')) || !visible.includes(get(uid)))) {
      clearFilters();
      $('#region').value = 'JP';
      selectMode('tree');
    }
    if (mode === 'tree') locateFilm(get(uid));
    openMovie(get(uid), visible);
    return;
  }
  if (/^history-\d+$/.test(hash)) {
    openHistory(milestones.indexOf(historyKeys[Number(hash.slice(8))]));
    return;
  }
  if (dlg.open) dlg.close();
  const japanRoute = japanRoutePattern.exec(location.hash);
  if (japanRoute) {
    const edition = Object.keys(japanEditions).find(key => japanEditions[key] === japanRoute[1]);
    showJapan(edition, japanRoute[2]);
    return;
  }
  if (hash === '319-818') {
    clearFilters();
    $('#collection').value = 'new';
    selectMode('tree');
    moveTo(Math.min(...visible.map((w) => w.year)));
  }
}

// Export visible metadata only, without copying the reference stills.
function exportWorks(type) {
  const records = visible.map((w) => ({
    uid: w.uid,
    id: w.id,
    collection: note(w),
    year: w.year,
    year_basis: w.yearBasis || '',
    publisher: w.publisher || '',
    source_title: w.sourceTitle || '',
    region: reg(w.r),
    area: w.area ? reg(w.area) : '',
    place: w.place,
    artist: w.artist,
    work: w.work,
    director: w.dir,
    title: w.title,
    subject: w.group,
    idea: w.idea,
    selection: w.basis,
    proof: w.proof,
    near: w.near || '',
    prior: w.prior || '',
    movie: w.video,
    alternate: w.backup || '',
    source: w.url || w.video,
    reference: w.more || '',
    image: w.imageSource,
    library: w.live ? new URL(w.live, location.href).href : '',
    timeline: new URL('#' + w.uid, location.href).href,
    starred: stars.has(w.uid)
  }));
  if (!records.length) return;
  const cell = (s) =>
    '"' +
    String(s)
      .replace(/^[=+@-]/, "'$&")
      .replace(/"/g, '""') +
    '"';
  const data =
    type === 'csv'
      ? '\ufeff' +
        [Object.keys(records[0]), ...records.map(Object.values)]
          .map((r) => r.map(cell).join(','))
          .join('\r\n')
      : JSON.stringify(records, null, 2);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([data], { type: type === 'csv' ? 'text/csv;charset=UTF-8' : 'application/json' })
  );
  a.download = 'HipHop-' + records.length + '.' + type;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2500);
}
function setZoom(n, year) {
  const old = layout,
    left = old.left,
    mid = left + (view.clientWidth - left) / 2;
  let centerYear = year || (view.scrollLeft + mid - old.x(1973)) / old.unit + 1973;
  if (n > 0 && !year && zoom === 0 && (view.scrollWidth <= view.clientWidth + 2 || centerYear < 1983))
    centerYear = visible.length ? visible[Math.floor(visible.length * 0.5)].year : 2000;
  zoom = n;
  view.scrollTop = 0;
  renderMap();
  moveTo(centerYear);
}
document.addEventListener('click', (e) => {
  let el = e.target.closest('button');
  if (!el) {
    if (e.target === dlg) {
      let b = dlg.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dlg.close();
    }
    return;
  }
  let d = el.dataset;
  if ('fav' in d) {
    let k = d.fav;
    stars.has(k) ? stars.delete(k) : stars.add(k);
    try {
      localStorage.setItem(saveKey, JSON.stringify([...stars]));
    } catch {}
    if (mode === 'stars') draw();
    else reflectStars();
    return;
  }
  if (d.to) {
    if (pick('#decade')) {
      $('#decade').value = '';
      draw();
    }
    moveTo(+d.to, true);
    return;
  }
  if (d.mode) {
    selectMode(d.mode);
    return;
  }
  if ('b' in d) {
    if (!dlg.open) origin = '';
    openGroup(+d.b);
    return;
  }
  if (d.open) {
    if (!dlg.open) origin = '';
    let seq =
      dlg.open && ['film', 'bucket'].includes(opened)
        ? contextArr
        : mode === 'tree' && el.closest('#stage')
          ? visible
          : flow;
    if (el.classList.contains('comp')) seenFrom = contextArr[current];
    else seenFrom = null;
    openMovie(get(d.open), seq);
    return;
  }
  if (d.maker) {
    dlg.close();
    clearFilters();
    $('#q').value = '監督：' + d.maker;
    selectMode('tree');
    if (visible.length) moveTo(Math.min(...visible.map((w) => w.year)));
    return;
  }
  if (d.r) {
    if (d.r === 'JP' && pick('#decade') === '1970') $('#decade').value = '';
    const next = pick('#region') === d.r ? (areaKeys.includes(d.r) ? 'JP' : '') : d.r;
    $('#region').value = next;
    routeHash('');
    draw();
    view.scrollTop = 0;
    if (visible.length) moveTo(Math.min(...visible.map(w => w.year)));
    return;
  }
  if ('ev' in d) {
    origin = '';
    openHistory(+d.ev);
    return;
  }
  if (d.scene) {
    follow(d.scene, +d.year);
    return;
  }
  if ('z' in d) {
    setZoom(+d.z);
    return;
  }
  switch (el.id) {
    case 'more':
      extra($('#extra').hidden);
      break;
    case 'jpGo':
    case 'japan500':
      showJapan('jp3');
      break;
    case 'japanNew':
      showJapan('jp2');
      break;
    case 'japanOnly':
      showJapan('jp');
      break;
    case 'japanAll':
      showJapan();
      break;
    case 'world':
      clearFilters();
      zoom = 0;
      selectMode('tree');
      view.scrollTo(0, 0);
      break;
    case 'clear':
      clearFilters();
      zoom = 0;
      draw();
      view.scrollTo(0, 0);
      break;
    case 'prev':
      step(-1);
      break;
    case 'next':
      step(1);
      break;
    case 'close':
      dlg.close();
      break;
    case 'roll':
      view.scrollTo({
        left:
          view.scrollLeft + view.clientWidth + 6 >= view.scrollWidth
            ? 0
            : view.scrollLeft + (view.clientWidth - layout.left) * 0.83,
        behavior: 'smooth'
      });
      break;
    case 'up':
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'export':
      exportWorks('csv');
      break;
    case 'data':
      exportWorks('json');
      break;
    case 'explain':
      opened = 'about';
      showDialog('ABOUT　/　収録範囲・出典', $('#about').innerHTML);
      break;
  }
});
let timer, rez;
$('#q').oninput = () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    draw();
    if (visible.length) moveTo(Math.min(...visible.map((w) => w.year)));
  }, 180);
};
for (const t of $$('#filters select,#sort'))
  t.onchange = () => {
    if (t.id === 'collection' && t.value !== 'new')
      for (const k of ['#subject', '#proof', '#span5']) $(k).value = '';
    if (['subject', 'proof', 'span5'].includes(t.id) && t.value) $('#collection').value = 'new';
    if (t.id === 'collection' && isJapanEdition(t.value)) $('#region').value = 'JP';
    if (t.id === 'region' && !inJapan(t.value) && isJapanEdition(pick('#collection'))) $('#collection').value = '';
    if (inJapan(pick('#region')) && pick('#decade') === '1970') $('#decade').value = '';
    if (t.id === 'collection' || t.id === 'region') routeHash('');
    draw();
    view.scrollTop = 0;
    if (mode === 'tree' && t.id !== 'sort') {
      if (pick('#decade')) moveTo(+pick('#decade') + 2);
      else if (visible.length) moveTo(Math.min(...visible.map((w) => w.year)));
    }
  };
$('#jump').onchange = (e) => {
  if (e.target.value) {
    let year = +e.target.value;
    if (pick('#decade')) {
      $('#decade').value = '';
      draw();
    }
    if (zoom === 0) setZoom(1, year + 2);
    else moveTo(year + 2, true);
    e.target.value = '';
  }
};
dlg.onclose = () => {
  routeHash('');
  origin = '';
  opened = '';
};
document.addEventListener('keydown', (e) => {
  if (dlg.open) {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  } else if (e.key === '/' && !e.target.matches('input,select')) {
    e.preventDefault();
    $('#q').focus();
  }
});
stage.onmouseover = (e) => popTip(e.target.closest('button'));
stage.onmouseout = hideTip;
stage.onfocusin = (e) => popTip(e.target.closest('button'));
stage.onfocusout = hideTip;
view.onscroll = () => {
  hideTip();
  $('#roll').textContent =
    view.scrollLeft + view.clientWidth + 5 >= view.scrollWidth ? '← 初めに戻る' : '年代を送る →';
};
window.addEventListener(
  'scroll',
  () => {
    hideTip();
    $('#up').hidden = scrollY < 670;
  },
  { passive: true }
);
window.addEventListener('resize', () => {
  clearTimeout(rez);
  rez = setTimeout(() => {
    if (mode === 'tree') renderMap();
  }, 180);
});
window.addEventListener('hashchange', applyRoute);
if (location.hash === '#319-818' || japanRoutePattern.test(location.hash)) applyRoute();
else {
  draw();
  applyRoute();
}
