'use strict';
// Explicitly opt-in local metadata and artwork. Shared URLs contain only the
// rendered ordinary Lab parameters, never artwork or a live local connection.
// With the jacket in the type, exported PNG and GIF show the picture as seen.
(() => {
 const local = 'http://127.0.0.1:8765/v1/';
 const pollInterval = 1000;
 const byId = id => document.getElementById(id);
 const manual = byId('sourceManual'),
  info = byId('musicInfo');
 const status = byId('musicStatus'),
  trackLabel = byId('musicTrack'),
  meta = byId('musicMeta');
 const transport = byId('musicTransport'),
  transportToggle = byId('musicPlayPause'),
  upgrade = byId('musicControlUpgrade');
 const artOptions = byId('musicArtOptions'),
  timeOptions = byId('musicTimeOptions'),
  preview = byId('musicArtPreview');
 const request = async (path, options) => {
  const res = await fetch(local + path, {
   mode: 'cors',
   cache: 'no-store',
   credentials: 'omit',
   redirect: 'error',
   ...options
  });
  if (!res.ok) throw Error('bridge HTTP');
  return res.json();
 };
 // The program on the Mac or on Windows speaks for both apps, each below an address of its own.
 const onMac = (name, app, path, more) => ({
  name,
  item: '曲',
  now: signal => request(path + 'now-playing', {method: 'GET', signal}),
  artwork: signal => request(path + 'artwork', {signal}),
  control: (command, signal) =>
   request(path + 'control', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({command}),
    signal
   }),
  says: data =>
   data.state === 'not-running'
    ? app + 'アプリの起動を待っています'
    : data.state === 'stopped'
      ? '接続済み · 曲の再生を待っています'
      : data.reason === 'permission'
        ? 'Macの' + app + '操作許可を確認してください'
        : app + 'の再生情報を取得できません',
  lost: '未接続 · 連携プログラムを確認',
  failed: app + 'の操作に失敗しました。連携を確認してください。',
  noTime: '再生位置なし · 連携v2を確認',
  ...more
 });
 const spotify = onMac('Spotify', 'Spotify', 'spotify/', {button: byId('sourceSpotify')}),
  readSpotify = spotify.now;
 let heard = null;
 spotify.now = async signal => {
  let data;
  try {
   data = await readSpotify(signal);
  } catch (error) {
   // Programs before v4 refuse Spotify, but still answer for Music.
   if (signal.aborted) throw error;
   await request('now-playing', {method: 'GET', signal});
   throw Object.assign(Error('old bridge'), {says: '連携プログラムをv4に更新してください'});
  }
  // An advertisement is not the song. What was there before it stays.
  if (/^spotify:ad\b/.test(data.id || '')) return heard || {...data, state: 'stopped'};
  heard = data.state === 'playing' || data.state === 'paused' ? data : null;
  return data;
 };
 // To Windows, Spotify hands its cover of 234 pixels in a frame of 300 with its own
 // name below. Only that frame is taken away, and only where it is found: both sides of
 // one colour, or of none, and the cover beginning at once beside them.
 if (onWindows) {
  const framed = spotify.artwork;
  spotify.artwork = async signal => {
   const result = await framed(signal);
   if (!result.available || typeof result.image !== 'string') return result;
   const image = new Image();
   image.src = 'data:' + result.mime + ';base64,' + result.image;
   await image.decode();
   if (image.naturalWidth !== 300 || image.naturalHeight !== 300) return result;
   const c = document.createElement('canvas'),
    x = c.getContext('2d', {willReadFrequently: true});
   c.width = c.height = 300;
   x.drawImage(image, 0, 0);
   const side = x.getImageData(0, 0, 1, 1).data,
    like = (left, top, w, h) => {
     const d = x.getImageData(left, top, w, h).data;
     let same = 0;
     for (let i = 0; i < d.length; i += 4) same += [0, 1, 2, 3].every(k => Math.abs(d[i + k] - side[k]) < 7);
     return same / (w * h);
    };
   if (like(0, 0, 31, 300) < 1 || like(269, 0, 31, 300) < 1 || like(34, 0, 1, 234) > 0.5 || like(265, 0, 1, 234) > 0.5)
    return result;
   c.width = c.height = 234;
   x.drawImage(image, -33, 0);
   return {...result, blob: await new Promise(done => c.toBlob(done, 'image/png'))};
  };
 }
 // Three players and a shelf, one manner: what is on, its picture, four commands.
 const sources = {
  apple: onMac('Apple Music', onWindows ? 'Apple Music' : 'Music', '', {button: byId('sourceMusic')}),
  spotify,
  youtube: {
   name: 'YouTube',
   item: '動画',
   button: byId('sourceYoutube'),
   now: TheaterYoutube.now,
   artwork: TheaterYoutube.artwork,
   control: TheaterYoutube.control,
   says: data =>
    data.state === 'stopped'
     ? '接続済み · 動画の再生を待っています'
     : 'YouTubeのタブを再読み込みしてください',
   lost: '未接続 · 拡張機能を追加し、このページを再読み込み',
   failed: 'YouTubeの操作に失敗しました。動画のタブを確認してください。',
   noTime: '再生位置なし · 生配信など'
  },
  shelf: {
   name: '作品の棚',
   item: '作品',
   button: byId('sourceShelf'),
   now: TheaterShelf.now,
   artwork: TheaterShelf.artwork,
   control: TheaterShelf.control,
   says: () => '棚に映画か本を置いてください',
   lost: '棚を開けません',
   failed: '棚の操作に失敗しました。',
   noTime: ''
  }
 };
 let source = sources.apple;
 // Each system has a program of its own; only that one is offered.
 byId('musicSetup').dataset.system = onWindows ? 'windows' : 'mac';
 // Where the song stands now, between two answers of the player.
 musicClock = () =>
  selected && validTime(latest)
   ? Math.min(
      latest.duration,
      latest.position + (latest.state === 'playing' ? (performance.now() - latestAt) / 1000 : 0)
     )
   : null;
 let selected = false,
  session = 0,
  timer = 0,
  controller = null,
  artController = null,
  trackKey = null,
  updateVersion = 0;
 let transportState = 'unknown',
  transportCompatible = false,
  commandBusy = false,
  commandController = null;
 let lent = false,
  preset = 'track',
  textSource = 'track',
  paletteStyle = 'dominant',
  envelope = 'cinematic';
 // 'image' places the jacket itself, by any plan or by one of them. The state is
 // a tonal field, the plan and the number of the picture, so that a link without
 // the picture keeps the composition and the field.
 const placements = ['image', ...jacketLayoutIds.map(id => 'image-' + id)],
  placed = mode => placements.includes(mode);
 let albumBgMode = [...placements, ...albumBackgroundIds, 'random'].includes(initial.get('albumBgMode'))
  ? initial.get('albumBgMode')
  : /^image-/.test(initial.get('albumBgMode') || '')
    ? 'image'
    : 'off';
 let latest = null,
  latestAt = 0,
  profile = null,
  artKey = null,
  artAttempt = null,
  artUrl = null,
  visualBase = null,
  dirty = true,
  lastTime = -1,
  artRevision = 0,
  jacketId = 0,
  jacketSide = 0,
  jacketRatio = 1,
  jacketThumb = null;
 const wantsPalette = () => selected && ['album', 'fusion'].includes(preset);
 const wantsAlbumBg = () => selected && albumBgMode !== 'off';
 const wantsArt = () => wantsPalette() || wantsAlbumBg();
 const timed = () => source !== sources.shelf && settings.motion && validTime(latest);
 // What comes up is chosen in theater-music-works.js, from how things stand here.
 const works = theaterMusicWorks({
  get mode() {
   return albumBgMode;
  },
  get side() {
   return jacketSide;
  },
  get ratio() {
   return jacketRatio;
  },
  // The side on which the page of this jacket lies.
  get pale() {
   return pale();
  },
  wanted: wantsAlbumBg,
  placed,
  timed
 });
 const pale = () =>
  !!profile && parseInt(TheaterMusicVisuals.pagePalette(profile, 0.1, true).bg.slice(3, 5), 16) > 128;
 const originalUrl = theaterUrl;
 theaterUrl = function (state = current?.state ?? base) {
  const u = new URL(originalUrl(state)),
   p = new URLSearchParams(u.hash.slice(1));
  if (albumBgMode !== 'off') p.set('albumBgMode', albumBgMode);
  if (byId('musicJacketInk').checked) p.set('jacketInk', '1');
  u.hash = p.toString();
  return u.href;
 };
 const wantsTime = () => selected && ['time', 'fusion'].includes(preset);
 const setStatus = (message, connected = false) => {
  if (status.textContent !== message) status.textContent = message;
  status.dataset.connected = String(connected);
  byId('musicSettings').dataset.connected = String(connected);
 };
 const truncate = (value, length) =>
  Array.from(
   String(value ?? '')
    .replace(/[\r\n\u0000-\u001f]+/g, ' ')
    .trim()
  )
   .slice(0, length)
   .join('');
 const trackIdentity = d => JSON.stringify([d.id ?? '', d.title, d.artist]);
 const albumIdentity = d => (d.album ? JSON.stringify([d.album, d.artist]) : trackIdentity(d));
 const validTime = d =>
  typeof d?.position === 'number' &&
  typeof d?.duration === 'number' &&
  Number.isFinite(d.position) &&
  Number.isFinite(d.duration) &&
  d.duration > 0 &&
  d.position >= 0;
 const fmt = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');
 function albumBgText() {
  if (!wantsAlbumBg()) return 'ジャケットを紙面に置く。または色だけから背景を描く';
  if (!profile) return 'ジャケットの取得を待っています';
  if (albumBgMode === 'image') return '置き場・文字・紙の色を一組で選び、作品ごとに変える';
  if (placed(albumBgMode)) return jacketLayoutRows.find(r => 'image-' + r[0] === albumBgMode)[2];
  return albumToneDecode(profile.albumTone).entries.length + '色 · 面積比・明暗・色の広がりを反映';
 }
 function setArtStatus(text) {
  byId('musicArtStatus').textContent = text;
 }
 let previewTone;
 function updateAlbumPreviews() {
  const token = profile?.albumTone || albumPreviewTone;
  const look = token + jacketSide + 'x' + jacketRatio;
  if (look === previewTone) return;
  previewTone = look;
  const palette = profile ? TheaterMusicVisuals.tonePage(profile, 0.5) : {ink: '#fff8df', bg: '#374057'};
  for (const card of document.querySelectorAll('.album-cards [data-album-bg]')) {
   card.hidden = card.dataset.albumBg === 'image-sleeve' && jacketRatio !== 1;
   const canvas = card.querySelector('canvas');
   if (!canvas) continue;
   if (placed(card.dataset.albumBg)) {
    paintPlacement(canvas, card.dataset.albumBg);
    continue;
   }
   paintAlbumBackground(
    card.dataset.albumBg,
    {
     c: canvas.getContext('2d'),
     W: canvas.width,
     H: canvas.height,
     a: 1,
     s: 1,
     seed: 321,
     fg: palette.ink,
     bg: palette.bg
    },
    palette.tone || token
   );
  }
 }
 // The plan itself is the picture of the choice: jacket, slip, and bars of type.
 function paintPlacement(canvas, mode) {
  const c = canvas.getContext('2d'),
   {width: w, height: h} = canvas,
   colours = profile
    ? TheaterMusicVisuals.pagePalette(
       profile,
       0.1,
       ['image-cross', 'image-veil'].includes(mode),
       mode === 'image-veil'
      )
    : {ink: '#26302b', bg: '#efeee8'};
  c.globalAlpha = 1;
  c.fillStyle = colours.bg;
  c.fillRect(0, 0, w, h);
  const draw = (id, x, y, pw, ph) => {
   const plan = {...jacketPlan(id, 3, pw, ph, jacketSide, jacketRatio), veil: false};
   c.save();
   c.translate(x, y);
   c.beginPath();
   c.rect(0, 0, pw, ph);
   c.clip();
   if (id === 'veil') {
    const s = Math.max(pw / jacketRatio, ph);
    c.globalAlpha = 0.34;
    c.fillStyle = colours.ink;
    if (jacketThumb)
     c.drawImage(jacketThumb, (pw - s * jacketRatio) / 2, (ph - s) / 2, s * jacketRatio, s);
    else c.fillRect(0, 0, pw, ph);
    c.globalAlpha = 1;
   }
   drawJacketPictures(
    c,
    plan,
    jacketThumb,
    profile ? {...colours, accent: colours.spots.split(',')[0]} : {ink: '#8fa79a', bg: colours.bg}
   );
   const {curtain: b, initial: sign} = plan;
   if (b) {
    const tones = (profile && albumToneDecode(profile.albumTone)?.entries) || [{color: [143, 167, 154], weight: 1}],
     some = tones.slice(0, 6),
     sum = some.reduce((n, e) => n + e.weight, 0);
    let at = 0;
    for (const e of some) {
     const size = e.weight / sum;
     c.fillStyle = 'rgb(' + e.color.join() + ')';
     if (b.falls) c.fillRect(Math.floor(b.x + at * b.w), b.y, Math.ceil(size * b.w) + 1, b.h);
     else c.fillRect(b.x, Math.floor(b.y + at * b.h), b.w, Math.ceil(size * b.h) + 1);
     at += size;
    }
   }
   if (sign) {
    const g = document.createElement('canvas').getContext('2d');
    g.canvas.width = sign.w;
    g.canvas.height = sign.h;
    g.font = '900 ' + sign.h * 1.1 + 'px sans-serif';
    g.textAlign = 'center';
    g.fillText('字', sign.w / 2, sign.h * 0.94);
    g.globalCompositeOperation = 'source-in';
    if (jacketThumb) g.drawImage(jacketThumb, 0, 0, sign.w, sign.h);
    // A shade keeps the sign clear of paper in the colour of the jacket.
    g.globalCompositeOperation = 'source-atop';
    g.globalAlpha = 0.28;
    g.fillStyle = colours.ink;
    g.fillRect(0, 0, sign.w, sign.h);
    c.drawImage(g.canvas, sign.x, sign.y);
   }
   if (plan.slip) {
    c.fillStyle = colours.bg;
    c.fillRect(plan.slip.x, plan.slip.y, plan.slip.w, plan.slip.h);
   }
   const t = plan.type || plan.types.at(-1),
    bar = Math.min(t.h * 0.2, t.w * 0.16, ph * 0.13);
   c.fillStyle = colours.ink;
   for (const [i, part] of [0.76, 0.5].entries())
    c.fillRect(t.x + t.w * 0.12, t.y + t.h / 2 + (i ? bar * 0.35 : -bar * 1.35), t.w * part, bar);
   c.restore();
  };
  if (mode !== 'image') {
   draw(mode.slice(6), 0, 0, w, h);
   return;
  }
  ['half', 'plate', 'sleeve', 'row', 'stamp', 'veil']
   .filter(id => jacketFits(id, jacketSide, jacketRatio))
   .slice(0, 4)
   .forEach((id, i) =>
    draw(id, (i % 2) * (w / 2 + 1), Math.floor(i / 2) * (h / 2 + 1), w / 2 - 1, h / 2 - 1)
   );
 }
 function updateSwatches() {
  updateAlbumPreviews();
  byId('musicSwatches').replaceChildren();
  if (profile)
   for (const e of albumToneDecode(profile.albumTone).entries) {
    const color = '#' + e.color.map(v => v.toString(16).padStart(2, '0')).join('');
    const s = document.createElement('span');
    s.style.background = color;
    s.style.flexGrow = e.weight * 100;
    s.title = color + ' · ' + Math.round(e.weight * 100) + '%';
    byId('musicSwatches').append(s);
   }
 }

 function renderTransport() {
  const available =
   selected && transportCompatible && ['playing', 'paused', 'stopped'].includes(transportState);
  transport.hidden = !available;
  const isPlaying = transportState === 'playing',
   label = source.name + ' ' + (isPlaying ? '一時停止' : '再生');
  for (const [id, which] of [
   ['musicPrev', '前の'],
   ['musicNext', '次の']
  ])
   byId(id).title = byId(id).ariaLabel = source.name + ' ' + which + source.item;
  transport.ariaLabel = source.name + 'の操作';
  transportToggle.setAttribute('aria-label', label);
  transportToggle.title = label;
  transportToggle.innerHTML =
   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
   (isPlaying ? 'M9 5v14m6-14v14' : 'M8 5l12 7-12 7z') +
   '"/></svg>';
  for (const button of transport.querySelectorAll('button')) button.disabled = commandBusy || !available;
  upgrade.hidden = !(selected && transportState !== 'unknown' && !transportCompatible);
 }
 function readTransport(data) {
  transportCompatible = Number(data.bridge) >= 3;
  transportState = data.state;
  renderTransport();
 }
 async function commandMusic(command) {
  if (!selected || !transportCompatible || commandBusy || transport.hidden) return;
  const token = session,
   abort = new AbortController();
  commandController = abort;
  commandBusy = true;
  renderTransport();
  const timeout = setTimeout(() => abort.abort(), 8000);
  try {
   const data = await source.control(command, abort.signal);
   if (!selected || session !== token) return;
   if (data.ok !== true) throw Error('Music command');
   if (['playing', 'paused', 'stopped'].includes(data.state)) transportState = data.state;
   else if (command === 'pause') transportState = 'paused';
   else if (command === 'play') transportState = 'playing';
  } catch {
   if (selected && session === token) notify(source.failed);
  } finally {
   clearTimeout(timeout);
   if (commandController === abort) {
    commandController = null;
    commandBusy = false;
    renderTransport();
   }
  }
 }
 function refreshControls() {
  for (const b of document.querySelectorAll('[data-music-preset]'))
   b.setAttribute('aria-pressed', String(b.dataset.musicPreset === preset));
  for (const b of document.querySelectorAll('[data-music-text]'))
   b.setAttribute('aria-pressed', String(b.dataset.musicText === textSource));
  for (const b of document.querySelectorAll('[data-music-palette]'))
   b.setAttribute('aria-pressed', String(b.dataset.musicPalette === paletteStyle));
  for (const b of document.querySelectorAll('[data-music-envelope]'))
   b.setAttribute('aria-pressed', String(b.dataset.musicEnvelope === envelope));
  artOptions.hidden = !wantsArt();
  byId('musicArtSummary').hidden = !wantsArt();
  byId('musicDisconnected').hidden = selected;
  timeOptions.hidden = !wantsTime();
  for (const b of document.querySelectorAll('[data-album-bg]'))
   b.setAttribute('aria-pressed', String(b.dataset.albumBg === albumBgMode));
  document.querySelector('.music-palette-choice').hidden = !wantsPalette();
  byId('musicComposition').closest('label').hidden = !wantsPalette();
  byId('albumRandomName').hidden = !['random', 'image'].includes(albumBgMode);
  byId('albumBgStatus').textContent = albumBgText();
  musicArtworkActive = wantsArt();
  musicTimeDriven = wantsTime();
  musicTimeTransform = s =>
   wantsTime() && validTime(latest)
    ? TheaterMusicVisuals.timeState(s, latest.position, latest.duration, envelope, settings.motion)
    : s;
  musicArtworkPrepare = works.prepare;
  musicArtworkTakeBack = works.takeBack;
  musicArtworkTransform = s => {
   const {_albumBg, _larger, jacket, jacketBack, jacketLayout, clock, fine, ...raw} = s;
   s = raw;
   if (!wantsArt() || !profile) return s;
   let spots;
   let result = {...s, ...(wantsPalette() ? TheaterMusicVisuals.palette(profile, paletteStyle) : {})};
   if (wantsAlbumBg()) {
    const ids = albumDrawnIds,
     cover = artCoverTechs.has(s.tech),
     place = cover ? null : jacketLayoutParse(_albumBg);
    const palette = place
     ? TheaterMusicVisuals.pagePalette(
        profile,
        (place.seed * 0.618034) % 1,
        jacketOverLayouts.has(place.id) || jacketDropIds.has(place.paper),
        place.id === 'veil' || jacketDropIds.has(place.paper),
        // Printed on a deep ground the picture keeps its light colours.
        jacketGlows.has(s.tech) || ((place.paper === 'print' || place.id === 'initial') && !pale() && place.seed % 4 > 0)
       )
     : cover
      ? TheaterMusicVisuals.pagePalette(profile, ((Number(s.seed) || 0) * 0.618034) % 1, false, false, artCoverNights.has(s.tech))
     : TheaterMusicVisuals.tonePage(profile, ((Number(s.seed) || 0) * 0.618034) % 1, jacketGlows.has(s.tech));
    result.bg = palette.bg;
    result.ink = palette.ink;
    spots = palette.spots;
    result.background = place || cover
     ? 'album-field'
     : albumBackgroundIds.has(albumBgMode)
       ? albumBgMode
       : albumBackgroundIds.has(_albumBg)
         ? _albumBg
         : ids[(Number(s.seed) || 0) % ids.length];
    if (place) {
     const [head, ...papers] = _albumBg.split('~');
     result.jacketBack = jacketId;
     result.jacketLayout =
      head +
      '.' +
      (jacketRatio === 1
       ? jacketSide
       : jacketRatio > 1
         ? jacketSide + 'x' + Math.round(jacketSide / jacketRatio)
         : Math.round(jacketSide * jacketRatio) + 'x' + jacketSide) +
      papers.map(v => '~' + v).join('');
     if (jacketFine.has(s.tech)) result.fine = 1;
     if (_larger) result.size = Math.min(140, Math.round((Number(s.size) || 100) * _larger));
    }
    if (artCoverPictures.has(s.tech)) result.jacketBack = jacketId;
    result.bgTone = palette.tone || profile.albumTone;
    // Such a page is drawn with the tones of the jacket, and has no background.
    result.bgStrength = cover ? 0 : 100;
    result.bgScale = 105;
    result.bgMotion = !place && albumMovingIds.has(result.background) ? 50 : 0;
    delete result.bgSignal;
   }
   if (songClocks.includes(s.tech) && timed()) {
    result.clock = Math.round(latest.duration);
    result.time = musicClock();
   }
   result = ArtDirection.withSpots(result, spots || ArtDirection.recolour(s, result.ink, result.bg).spots);
   // Only as it is drawn: the next work takes its weight from this one.
   if (jacketPrinted(result)) result.weight = '900';
   if ((byId('musicJacketInk').checked || jacketPrinted(result)) && jacketId && !artCoverTechs.has(s.tech)) result.jacket = jacketId;
   if (
    wantsPalette() &&
    byId('musicComposition').checked &&
    (!s.artDirection || ArtDirection.accepts(s.tech, 'layout', profile.layout)) &&
    registry?.layouts.some(r => r[0] === profile.layout)
   )
    result.layout = profile.layout;
   return result;
  };
  updateSwatches();
  syncState();
 }
 function cancelUpdate() {
  updateVersion++;
  if (musicTextPending) {
   musicTextPending = false;
   resetClock();
   prefetch();
  }
 }
 function stopPolling() {
  session++;
  clearTimeout(timer);
  controller?.abort();
  controller = null;
  commandController?.abort();
  commandController = null;
  commandBusy = false;
  transportState = 'unknown';
  transportCompatible = false;
  renderTransport();
  artController?.abort();
  artController = null;
  cancelUpdate();
 }
 function clearArtwork() {
  artController?.abort();
  artController = null;
  artRevision++;
  profile = null;
  jacketThumb = null;
  jacketSide = 0;
  jacketRatio = 1;
  artAttempt = null;
  if (artUrl) URL.revokeObjectURL(artUrl);
  artUrl = null;
  preview.hidden = true;
  preview.removeAttribute('src');
  byId('albumBgStatus').textContent = albumBgText();
  byId('musicArtFile').value = '';
  updateSwatches();
 }
 async function acceptArtwork(blob, key, token, revision) {
  if (blob.size > 8 * 1024 * 1024) throw Error('image too large');
  const [result, bitmap] = await Promise.all([
   TheaterMusicVisuals.imageProfile(blob),
   TheaterMusicVisuals.printBitmap(blob)
  ]);
  if (!selected || token !== session || key !== artKey || revision !== artRevision || !wantsArt()) {
   bitmap.close();
   return;
  }
  jacketBitmap?.bitmap.close();
  jacketBitmap = {id: ++jacketId, bitmap};
  jacketSide = Math.max(bitmap.width, bitmap.height);
  jacketRatio = jacketRatioOf(bitmap.width, bitmap.height);
  jacketThumb = document.createElement('canvas');
  jacketThumb.width = 240;
  jacketThumb.height = Math.max(1, Math.round((240 * bitmap.height) / bitmap.width));
  {
   const c = jacketThumb.getContext('2d');
   c.imageSmoothingQuality = 'high';
   c.drawImage(bitmap, 0, 0, jacketThumb.width, jacketThumb.height);
  }
  if (artUrl) URL.revokeObjectURL(artUrl);
  artUrl = URL.createObjectURL(blob);
  preview.src = artUrl;
  preview.hidden = false;
  profile = result;
  dirty = true;
  byId('albumBgStatus').textContent = albumBgText();
  setArtStatus('ジャケット解析済み');
  updateSwatches();
  discardPrefetch();
 }
 async function fetchArtwork(data, token) {
  if (!wantsArt() || !data || !selected || token !== session) return;
  const key = albumIdentity(data);
  if (artKey !== key) {
   clearArtwork();
   artKey = key;
  }
  if (profile || artAttempt === key) return;
  artAttempt = key;
  if (Number(data.bridge) < 2 || !Number.isFinite(Number(data.bridge))) {
   setArtStatus('連携プログラムv2が必要です');
   return;
  }
  const abort = new AbortController(),
   revision = ++artRevision;
  artController = abort;
  const timeout = setTimeout(() => abort.abort(), 8500);
  setArtStatus('ジャケット取得中…');
  try {
   const result = await source.artwork(abort.signal);
   if (!selected || token !== session || key !== artKey || revision !== artRevision || abort.signal.aborted)
    return;
   if (!result.available || albumIdentity(result) !== key) throw Error('artwork unavailable');
   if (result.blob) {
    await acceptArtwork(result.blob, key, token, revision);
    return;
   }
   if (
    !['image/jpeg', 'image/png', 'image/gif'].includes(result.mime) ||
    typeof result.image !== 'string' ||
    result.image.length > 12 * 1024 * 1024
   )
    throw Error('artwork unavailable');
   const binary = atob(result.image),
    bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
   await acceptArtwork(new Blob([bytes], {type: result.mime}), key, token, revision);
  } catch {
   if (selected && token === session && key === artKey && revision === artRevision && !profile && wantsArt())
    setArtStatus('取得できません' + (byId('musicArtFile').disabled ? '' : ' · 画像を指定'));
  } finally {
   clearTimeout(timeout);
   if (artController === abort) artController = null;
  }
 }
 function updateMetadata(data) {
  meta.hidden = false;
  meta.textContent = [
   data.album,
   data.genre,
   data.composer && data.composer !== data.artist ? data.composer : ''
  ]
   .filter(Boolean)
   .join(' · ');
  byId('musicTimeStatus').textContent = validTime(data)
   ? fmt(data.position) + ' / ' + fmt(data.duration)
   : source.noTime;
  byId('musicPhase').textContent = validTime(data)
   ? TheaterMusicVisuals.envelope(data.position, data.duration, envelope).phase
   : '';
 }
 // A music tick only refreshes the current work if the renderer has spare
 // capacity. It never resets the artwork deadline, clears the history, or
 // cancels the next prefetched artwork. Fast sequences use the latest envelope
 // at each cut instead.
 async function refreshTime(data, token, positionTick) {
  if (
   exporting ||
   artDirectionUpdating ||
   fontUpdating ||
   audioBgUpdating ||
   lyricsUpdating ||
   !current ||
   advanceBusy ||
   motionBusy ||
   transition ||
   workerBusy ||
   queue.length ||
   (playing && performance.now() + 100 >= deadline)
  )
   return;
  const entry = current,
   raw = entry.rawState ?? {...entry.state},
   state = musicTransform(raw),
   g = epoch,
   version = updateVersion;
  if (JSON.stringify(state) === JSON.stringify(entry.state)) {
   lastTime = positionTick;
   return;
  }
  motionBusy = true;
  try {
   const bitmap = await requestRender(state, 0, false, g, liveMotion());
   if (
    !selected ||
    !wantsTime() ||
    exporting ||
    session !== token ||
    current !== entry ||
    g !== epoch ||
    version !== updateVersion
   ) {
    bitmap.close();
    return;
   }
   if (
    playing &&
    settings.duration <= 0.75 &&
    Math.abs(averageLuma(bitmap) - averageLuma(entry.bitmap)) >= 46
   ) {
    bitmap.close();
    return;
   }
   entry.bitmap.close();
   entry.bitmap = bitmap;
   entry.state = state;
   entry.rawState = raw;
   lastTime = positionTick;
   paint(performance.now());
   syncState();
   syncTheaterUrl();
  } catch {
  } finally {
   motionBusy = false;
  }
 }
 async function applyTrack(data, token) {
  if (
   !current ||
   exporting ||
   !selected ||
   token !== session ||
   musicTextPending ||
   artDirectionUpdating ||
   fontUpdating ||
   audioBgUpdating ||
   lyricsUpdating
  )
   return;
  const title = truncate(textSource === 'album' ? data.album || data.title : data.title, 32),
   artist = truncate(data.artist, 64);
  if (!title) return;
  const key = trackIdentity(data),
   newTrack = key !== trackKey;
  const sourceState = lyricsActive ? (current.rawState ?? current.state) : current.state;
  const sourceChanged = sourceState.text !== title || sourceState.subtitle !== artist;
  const positionTick = validTime(data) ? Math.floor(data.position * 2) : -1;
  const timeUpdate = wantsTime() && data.state === 'playing' && validTime(data) && positionTick !== lastTime;
  if (!newTrack && !sourceChanged && !dirty) {
   if (timeUpdate) await refreshTime(data, token, positionTick);
   return;
  }
  const underlying = current.rawState ?? current.state;
  if (!visualBase || newTrack)
   visualBase =
    wantsArt() && visualBase
     ? {...ArtDirection.copyColours(underlying, visualBase), layout: visualBase.layout}
     : {...underlying};
  // Track mode has exactly the old behavior: no unnecessary render.
  if (preset === 'track' && !wantsAlbumBg() && newTrack && !sourceChanged && trackKey === null) {
   trackKey = key;
   dirty = false;
   return;
  }
  let rawState = {...(current.rawState ?? current.state), text: title, subtitle: artist};
  if (wantsArt() && !profile && visualBase)
   rawState = {...ArtDirection.copyColours(rawState, visualBase), layout: visualBase.layout};
  rawState = musicArtworkPrepare(rawState, newTrack);
  let state = musicTransform(rawState);
  if (!newTrack && !sourceChanged && JSON.stringify(state) === JSON.stringify(current.state)) {
   dirty = false;
   lastTime = positionTick;
   return;
  }
  const version = ++updateVersion;
  dirty = false;
  musicTextPending = true;
  clearTimeout(textTimer);
  discardPrefetch();
  try {
   let bitmap = await requestRender(state, 0, true);
   const stale = () => !selected || session !== token || version !== updateVersion;
   // The first sheet with a new placement is chosen with the same care.
   if (state.jacketLayout && state.jacketLayout !== current.state.jacketLayout)
    for (let i = 0; i < 12 && !stale(); i++) {
     const suits = jacketStands(state);
     if (suits) ({rawState, state, bitmap} = await largerType({rawState, state, bitmap}, true));
     if (suits && jacketPageHolds(bitmap.quality)) break;
     musicArtworkTakeBack();
     const nextRaw = musicArtworkPrepare({...generateRaw(rawState), text: title, subtitle: artist}, true),
      next = musicTransform(nextRaw);
     if (!jacketStands(next)) continue;
     const drawn = await requestRender(next, 0, true);
     bitmap.close();
     bitmap = drawn;
     rawState = nextRaw;
     state = next;
    }
   if (stale()) {
    bitmap.close();
    return;
   }
   byId('word').value = title;
   byId('subtitle').value = artist;
   const entry = {state, rawState, bitmap};
   if (newTrack || sourceChanged) {
    const previous = new Set(history);
    if (transition?.from) previous.add(transition.from);
    history = [entry];
    cursor = 0;
    anchor = {...rawState};
    sequence = 0;
    display(entry, false);
    previous.forEach(e => {
     if (e !== entry) e.bitmap?.close();
    });
   } else {
    const previous = current;
    const abandoned = transition?.from && !history.includes(transition.from) ? transition.from : null;
    history[cursor] = entry;
    display(entry, false);
    previous.bitmap?.close();
    abandoned?.bitmap?.close();
   }
   trackKey = key;
   lastTime = positionTick;
  } catch {
   if (selected && session === token && version === updateVersion) {
    dirty = true;
    setStatus('文字の更新を再試行します', true);
   }
  } finally {
   if (version === updateVersion) {
    musicTextPending = false;
    resetClock();
    prefetch();
   }
  }
 }
 async function poll(token) {
  if (!selected || token !== session) return;
  const abort = new AbortController();
  controller = abort;
  const timeout = setTimeout(() => abort.abort(), 8000);
  try {
   const data = await source.now(abort.signal);
   if (!selected || token !== session) return;
   if (data.version !== 1 || !['playing', 'paused', 'stopped', 'not-running', 'error'].includes(data.state))
    throw Error('bridge response');
   // An in-flight command owns the button state until its response arrives.
   if (!commandBusy) readTransport(data);
   if (data.state === 'playing' || data.state === 'paused') {
    if (typeof data.title !== 'string' || typeof data.artist !== 'string') throw Error('track metadata');
    latest = data;
    latestAt = performance.now();
    if (source !== sources.shelf) lyricsObserve(data);
    setStatus(data.state === 'playing' ? '接続済み · 再生中' : '接続済み · 一時停止中', true);
    const label = [data.title, data.artist].filter(Boolean).join(' — ');
    if (trackLabel.textContent !== label) trackLabel.textContent = label;
    trackLabel.hidden = !label;
    updateMetadata(data);
    // The shelf is at hand: a work comes with its picture, not before it.
    if (wantsArt()) {
     const arriving = fetchArtwork(data, token);
     if (source === sources.shelf) {
      await arriving;
      if (!selected || token !== session) return;
     }
    }
    if (data.title) await applyTrack(data, token);
   } else {
    lyricsObserve(null);
    setStatus(source.says(data), data.state !== 'error');
   }
  } catch (error) {
   if (selected && token === session) {
    lyricsObserve(null);
    setStatus(error.says || source.lost);
    transportState = 'unknown';
    renderTransport();
   }
  } finally {
   clearTimeout(timeout);
   if (controller === abort) controller = null;
   if (selected && token === session) timer = setTimeout(() => poll(token), pollInterval);
  }
 }
 function selectMusic(enabled, next = source) {
  stopPolling();
  source = next;
  selected = enabled;
  lyricsConnection(enabled && next !== sources.shelf);
  if (current && !lyricsActive) delete current.rawState;
  trackKey = null;
  latest = null;
  visualBase = null;
  lastTime = -1;
  dirty = true;
  clearArtwork();
  artKey = null;
  manual.setAttribute('aria-pressed', String(!enabled));
  for (const s of Object.values(sources))
   s.button.setAttribute('aria-pressed', String(enabled && s === source));
  const shelf = enabled && source === sources.shelf;
  byId('shelf').hidden = !shelf;
  // Posters and covers are what the shelf is for. Music gets its choice back.
  if (shelf && albumBgMode === 'off') {
   albumBgMode = 'image';
   lent = true;
  } else if (!shelf && lent) {
   if (albumBgMode === 'image') albumBgMode = 'off';
   lent = false;
  }
  byId('musicSetup').hidden = shelf || (enabled && source === sources.youtube);
  byId('youtubeSetup').hidden = enabled && source !== sources.youtube;
  byId('musicRetry').hidden = shelf;
  document.querySelector('.music-text-choice').hidden = shelf;
  byId('musicArtFile').closest('label').hidden = shelf;
  info.hidden = !enabled;
  meta.hidden = true;
  byId('word').readOnly = enabled;
  byId('subtitle').readOnly = enabled;
  refreshControls();
  renderTransport();
  discardPrefetch();
  resetClock();
  prefetch();
  if (enabled) {
   setStatus('接続中…');
   trackLabel.hidden = true;
   poll(session);
  } else {
   setStatus('未接続');
   trackLabel.hidden = true;
  }
 }
 function choosePreset(value) {
  if (value === preset) return;
  cancelUpdate();
  visualBase = current ? {...(current.rawState ?? current.state)} : null;
  preset = value;
  dirty = true;
  lastTime = -1;
  if (!wantsArt()) {
   artController?.abort();
   artController = null;
   artRevision++;
   artAttempt = null;
  }
  refreshControls();
  discardPrefetch();
  resetClock();
  prefetch();
  if (latest && wantsArt()) fetchArtwork(latest, session);
  if (latest) applyTrack(latest, session);
 }
 function changeVisual() {
  cancelUpdate();
  dirty = true;
  refreshControls();
  discardPrefetch();
  if (latest) applyTrack(latest, session);
  syncTheaterUrl();
 }
 for (const b of document.querySelectorAll('[data-album-bg]'))
  b.onclick = () => {
   albumBgMode = b.dataset.albumBg;
   if (albumBgMode !== 'off') audioBgNormal();
   if (current?.rawState) delete current.rawState._albumBg;
   changeVisual();
   if (latest && wantsArt()) fetchArtwork(latest, session);
  };
 for (const b of document.querySelectorAll('[data-music-preset]'))
  b.onclick = () => choosePreset(b.dataset.musicPreset);
 for (const b of document.querySelectorAll('[data-music-text]'))
  b.onclick = () => {
   textSource = b.dataset.musicText;
   changeVisual();
  };
 for (const b of document.querySelectorAll('[data-music-palette]'))
  b.onclick = () => {
   paletteStyle = b.dataset.musicPalette;
   changeVisual();
  };
 for (const b of document.querySelectorAll('[data-music-envelope]'))
  b.onclick = () => {
   envelope = b.dataset.musicEnvelope;
   changeVisual();
  };
 byId('musicComposition').onchange = changeVisual;
 byId('musicJacketInk').checked = initial.get('jacketInk') === '1';
 byId('musicJacketInk').onchange = changeVisual;
 byId('musicArtFile').onchange = async e => {
  const file = e.target.files?.[0];
  if (!file || !wantsArt() || !latest) return;
  artController?.abort();
  artController = null;
  artKey = albumIdentity(latest);
  artAttempt = artKey;
  const token = session,
   key = artKey,
   revision = ++artRevision;
  try {
   await acceptArtwork(file, key, token, revision);
   if (token === session && key === artKey && latest) changeVisual();
  } catch {
   if (token === session && key === artKey) setArtStatus('画像を読み込めません（8MB以下）');
  }
 };
 byId('musicPrev').onclick = () => commandMusic('previous');
 byId('musicNext').onclick = () => commandMusic('next');
 transportToggle.onclick = () => commandMusic(transportState === 'playing' ? 'pause' : 'play');
 manual.addEventListener('click', () => {
  if (selected) selectMusic(false);
 });
 for (const s of Object.values(sources))
  s.button.addEventListener('click', () => {
   if (!selected || source !== s) selectMusic(true, s);
  });
 byId('musicRetry').addEventListener('click', () => {
  if (selected) selectMusic(true);
 });
 window.addEventListener('pagehide', stopPolling);
 window.addEventListener('pageshow', event => {
  if (event.persisted && selected) selectMusic(true);
 });
 refreshControls();
 renderTransport();
})();
