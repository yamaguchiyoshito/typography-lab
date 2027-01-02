'use strict';
const $ = id => document.getElementById(id),
 stage = $('theater'),
 screen = $('screen'),
 ctx = screen.getContext('2d'),
 renderer = $('renderer'),
 origin = location.protocol === 'file:' ? '*' : location.origin;
const paths = {
 prev: 'M6 5v14m13-14-10 7 10 7z',
 next: 'M18 5v14M5 5l10 7-10 7z',
 play: 'M8 5l12 7-12 7z',
 pause: 'M9 5v14m6-14v14',
 favorite: 'M12 20 4.5 12.5a4.8 4.8 0 0 1 7.5-5.9 4.8 4.8 0 0 1 7.5 5.9Z',
 library: 'M4 4h16v16H4zM8 8h8m-8 4h8m-8 4h5',
 share: 'M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m3 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2',
 png: 'M3 6h4l2-3h6l2 3h4v14H3zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 gif: 'M4 5h16v14H4zM8 5v14m8-14v14M4 9h4m-4 6h4m8-6h4m-4 6h4',
 musicSettings: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-3-3h3m12 1a3 3 0 1 1-3-3h3',
 settings: 'M4 6h16M4 12h16M4 18h16M8 3v6m8 0v6m-7 0v6',
 full: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
 exit: 'M3 8h5V3m8 0v5h5M8 21v-5H3m13 5v-5h5',
 close: 'm6 6 12 12M18 6 6 18',
 edit: 'M13 5h6v6m0-6-9 9M10 5H5v14h14v-5'
};
function icon(id, key = id) {
 $(id).innerHTML =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[key] +
  '"/></svg>';
}
for (const id of [
 'prev',
 'next',
 'favorite',
 'library',
 'share',
 'png',
 'gif',
 'settings',
 'musicSettings',
 'full',
 'close',
 'edit'
])
 icon(id);
icon('closeFavorites', 'close');
icon('closeMusic', 'close');
icon('play', 'play');
const durations = [0.2, 0.3, 0.5, 0.75, 1, 1.5, 2, 3, 5, 8, 10, 15, 20, 30, 60],
 transitions = [0, 0.1, 0.2, 0.3, 0.5, 1, 1.5, 2],
 axes = {
  tech: '文字表現',
  font: 'フォント',
  typography: '文字組み',
  layout: 'レイアウト',
  palette: '配色',
  background: '背景',
  format: 'フォーマット',
  params: 'パラメータ',
  silhouette: '人物素材',
  silLayout: '人物構図',
  silInteraction: '人物と文字'
 };
const defaultAxes = Object.keys(axes).filter(k => !['silhouette', 'silLayout', 'silInteraction'].includes(k));
const settings = {
 duration: 2,
 transitionTime: 0,
 transition: 'cut',
 mode: 'random',
 timing: 'fixed',
 motion: true,
 axes: new Set(defaultAxes)
};
const initial = new URLSearchParams(location.search);
for (const [k, v] of new URLSearchParams(location.hash.slice(1))) initial.set(k, v);
let artMode = ArtDirection.validMode(initial.get('artMode')),
 artDirectionUpdating = false,
 artControl = null;
const num = (key, f, min, max) =>
 initial.has(key) && Number.isFinite(+initial.get(key)) ? Math.max(min, Math.min(max, +initial.get(key))) : f;
// Playback preferences are independent of artwork state and live in the URL fragment.
const readChoice = (key, list, fallback) => (list.includes(initial.get(key)) ? initial.get(key) : fallback);
const readNumberChoice = (key, list, fallback) =>
 initial.has(key) && list.includes(Number(initial.get(key))) ? Number(initial.get(key)) : fallback;
settings.duration = readNumberChoice('duration', durations, settings.duration);
settings.transition = readChoice(
 'transition',
 ['cut', 'fade', 'black', 'white', 'blur', 'morph', 'random'],
 settings.transition
);
settings.transitionTime = readNumberChoice('transitionTime', transitions, settings.transitionTime);
// The requested transition length survives a shorter dwell time; only the
// effective length is limited, so passing through 0.2s never loses it.
let wantedTransition = settings.transitionTime;
const fitTransition = v => transitions.filter(n => n <= v && n < settings.duration).at(-1) ?? 0;
settings.transitionTime = settings.transition === 'cut' ? 0 : fitTransition(wantedTransition);
if (!settings.transitionTime) settings.transition = 'cut'; // A zero-length transition is a cut.
settings.mode = readChoice(
 'mode',
 ['random', 'variation', 'single', 'theme', 'media', 'curated'],
 settings.mode
);
settings.timing = readChoice('timing', ['fixed', 'random'], settings.timing);
if (initial.has('motion')) settings.motion = initial.get('motion') !== '0';
if (initial.has('axes')) {
 const selected = initial
  .get('axes')
  .split(',')
  .filter(k => Object.hasOwn(axes, k));
 if (selected.length) settings.axes = new Set(selected);
}
const color = (k, f) => (/^#[0-9a-f]{6}$/i.test(initial.get(k) || '') ? initial.get(k) : f);
const base = {
 tech: Math.round(num('tech', 1285, 1, 1567)),
 text: initial.get('text') ?? 'More For Me, More For You',
 subtitle: initial.get('subtitle') ?? '',
 target: initial.get('target') ?? '世界のかたち',
 font: initial.get('font') ?? 'sans-serif',
 weight: initial.get('weight') ?? '700',
 size: num('size', 100, 40, 140),
 ink: color('ink', '#efe8c9'),
 bg: color('bg', '#161b19'),
 typography: initial.get('typography') ?? 'original',
 layout: initial.get('layout') ?? 'format-auto',
 background: initial.get('background') ?? 'plain',
 bgStrength: num('bgStrength', 30, 0, 100),
 bgScale: num('bgScale', 100, 50, 200),
 bgMotion: num('bgMotion', 50, 0, 100),
 format: initial.get('format') ?? 'screen',
 matMargin: num('matMargin', 20, 5, 35),
 a: num('a', 50, 0, 100),
 b: num('b', 100, 0, 100),
 seed: Math.round(num('seed', 321, 0, 999999)),
 time: num('time', 0.8, 0, 1e7),
 silhouette: initial.get('silhouette') ?? 'none',
 silLayout: initial.get('silLayout') ?? 'center',
 silInteraction: initial.get('silInteraction') ?? 'behind',
 silScale: num('silScale', 100, 20, 200),
 silX: num('silX', 50, 0, 100),
 silY: num('silY', 50, 0, 100),
 silOpacity: num('silOpacity', 65, 0, 100),
 play: '0'
};
if (validArtSpots(initial.get('spots'))) base.spots = validArtSpots(initial.get('spots'));
if (validArtLead(base.tech, initial.get('lead'))) base.lead = validArtLead(base.tech, initial.get('lead'));
if (artMode !== 'free' && ArtDirection.byId.has(initial.get('artDirection')))
 base.artDirection = initial.get('artDirection');
if (songClocks.includes(base.tech) && Number(initial.get('clock')) > 0)
 base.clock = Math.min(86400, Math.round(Number(initial.get('clock'))));
if (jacketFine.has(base.tech) && initial.get('fine') === '1') base.fine = 1;
if (albumToneDecode(initial.get('bgTone')) && albumBackgroundIds.has(base.background)) {
 base.bgTone = initial.get('bgTone');
 if (jacketLayoutParse(initial.get('jacketLayout'))) base.jacketLayout = initial.get('jacketLayout');
}
// A sound background is chosen anew each time; a link or a reload starts without.
if (musicBackgroundIds.has(base.background)) {
 base.background = 'plain';
 base.bgStrength = 30;
}
$('word').value = base.text;
$('subtitle').value = base.subtitle;
let registry = null,
 ready = false,
 playing = false,
 history = [],
 cursor = -1,
 current = null,
 anchor = {...base},
 sequence = 0,
 epoch = 0,
 nextJob = null,
 advanceBusy = false,
 exporting = false,
 deadline = 0,
 started = 0,
 hold = 2000,
 lastMotion = 0,
 motionBusy = false,
 transition = null,
 serial = 0,
 requests = new Map(),
 queue = [],
 workerBusy = false,
 noticeTimer,
 quietTimer,
 fullFallback = false,
 musicTextPending = false,
 fontUpdating = false,
 musicTimeDriven = false,
 musicClock = () => null,
 musicArtworkActive = false,
 lyricsActive = false,
 lyricsUpdating = false,
 lyricsTransform = s => s,
 lyricsPrepare = s => s,
 lyricsTick = () => false,
 lyricsDeadline = () => true,
 lyricsObserve = () => {},
 lyricsConnection = () => {},
 lyricsPlayback = () => {},
 lyricsPublicState = s => s,
 lyricsPublicUrl = u => u,
 audioBgModeActive = false,
 audioBgNormal = () => {},
 audioBgUpdating = false,
 audioBgTransform = s => s,
 audioBgPrepare = s => s,
 audioBgTick = () => false,
 musicArtworkTransform = s => s,
 musicArtworkPrepare = s => s,
 musicArtworkTakeBack = () => {},
 musicTimeTransform = s => s,
 theaterFontPool = () => registry?.fonts.map(r => r[0]) ?? [];
let favorites = [];
try {
 favorites = JSON.parse(localStorage.getItem('typography-theater-favorites-v1') || '[]');
 if (!Array.isArray(favorites)) favorites = [];
} catch {}
function notify(text, ms = 1600) {
 $('notice').textContent = text;
 $('notice').classList.add('visible');
 clearTimeout(noticeTimer);
 noticeTimer = setTimeout(() => $('notice').classList.remove('visible'), ms);
}
function reveal() {
 stage.classList.remove('quiet');
 clearTimeout(quietTimer);
 if (
  (playing || document.fullscreenElement === stage || fullFallback) &&
  $('panel').hidden &&
  $('musicPanel').hidden &&
  $('favoritesPanel').hidden
 )
  quietTimer = setTimeout(() => stage.classList.add('quiet'), 1800);
}
function fitRenderer() {
 const r = stage.getBoundingClientRect(),
  scale = Math.min(1, 960 / Math.max(1, r.width), 700 / Math.max(1, r.height));
 renderer.style.width = Math.max(100, Math.round(r.width * scale)) + 'px';
 renderer.style.height = Math.max(100, Math.round(r.height * scale)) + 'px';
 const dpr = Math.min(2, devicePixelRatio || 1);
 screen.width = Math.round(r.width * dpr);
 screen.height = Math.round(r.height * dpr);
 paint(performance.now());
}
let fitJob = 0;
new ResizeObserver(() => {
 cancelAnimationFrame(fitJob);
 fitJob = requestAnimationFrame(fitRenderer);
}).observe(stage);
fitRenderer();
function drawImage(bitmap, alpha = 1, blur = 0) {
 if (!bitmap) return;
 const w = screen.width,
  h = screen.height,
  scale = Math.min(w / bitmap.width, h / bitmap.height),
  dw = bitmap.width * scale,
  dh = bitmap.height * scale;
 ctx.save();
 ctx.globalAlpha = alpha;
 ctx.filter = blur ? 'blur(' + blur + 'px)' : 'none';
 ctx.drawImage(bitmap, (w - dw) / 2, (h - dh) / 2, dw, dh);
 ctx.restore();
}
function disposeTransition() {
 if (transition?.frames) transition.frames.forEach(b => b.close());
 transition = null;
}
function paint(now) {
 ctx.fillStyle = '#161b19';
 ctx.fillRect(0, 0, screen.width, screen.height);
 if (!current) return;
 if (transition) {
  const q = Math.min(1, (now - transition.start) / transition.ms),
   kind = transition.kind;
  if (kind === 'morph' && transition.frames?.length) {
   const frames = [transition.from.bitmap, ...transition.frames, current.bitmap];
   drawImage(frames[Math.min(frames.length - 1, Math.floor(q * frames.length))]);
  } else if (kind === 'black' || kind === 'white') {
   ctx.fillStyle = kind === 'white' ? '#f3f2ed' : '#141414';
   ctx.fillRect(0, 0, screen.width, screen.height);
   if (q < 0.5) drawImage(shown(transition.from), 1 - q * 2);
   else drawImage(shown(current), (q - 0.5) * 2);
  } else {
   drawImage(shown(transition.from), 1, kind === 'blur' ? q * 14 : 0);
   drawImage(shown(current), q, kind === 'blur' ? (1 - q) * 14 : 0);
  }
  if (q >= 1) {
   if (transition.from !== current && !history.includes(transition.from)) transition.from.bitmap?.close();
   disposeTransition();
  }
 } else drawImage(shown(current));
}
// A moving colour ground is drawn here, between the page and its letters, as
// often as the machine allows; the renderer only sends new letters. Each work
// keeps its own sheet, so that a fade starts from what was on the screen.
const liveSheets = Array.from({length: 2}, () => ({canvas: document.createElement('canvas'), entry: null})),
 calmMotion = matchMedia('(prefers-reduced-motion: reduce)');
let liveAt = 0,
 livePrior = 0,
 liveCost = 0;
const layered = s =>
 albumMovingIds.has(s.background) &&
 s.bgMotion > 0 &&
 s.bgStrength > 0 &&
 !s.jacketLayout &&
 !s.lyricVisual &&
 (!s.silhouette || s.silhouette === 'none');
const liveMotion = () =>
 !!current?.bitmap.letters &&
 settings.motion &&
 !calmMotion.matches &&
 !exporting &&
 (!playing || settings.duration > 0.75);
const shown = entry =>
 liveSheets.find(l => l.entry === entry && entry.bitmap.letters)?.canvas || entry.bitmap;
function paintLive(entry) {
 const {bitmap, state: s} = entry,
  {letters} = bitmap,
  sheet =
   liveSheets.find(l => l.entry === entry) ||
   liveSheets.find(l => l.entry !== transition?.from) ||
   liveSheets[0],
  c = sheet.canvas,
  x = c.getContext('2d');
 if (c.width !== bitmap.width || c.height !== bitmap.height) {
  c.width = bitmap.width;
  c.height = bitmap.height;
 }
 // A mat lies round the page and comes from the finished picture.
 const X = Math.round((c.width - letters.width) / 2),
  Y = Math.round((c.height - letters.height) / 2);
 if (X || Y) x.drawImage(bitmap, 0, 0);
 x.save();
 x.beginPath();
 x.rect(X, Y, letters.width, letters.height);
 x.clip();
 x.translate(X, Y);
 x.fillStyle = s.bg;
 x.fillRect(0, 0, letters.width, letters.height);
 x.scale(letters.width / 240, letters.height / 150);
 paintAlbumBackground(
  s.background,
  {
   c: x,
   W: 240,
   H: 150,
   a: s.bgStrength / 100,
   s: s.bgScale / 100,
   seed: s.seed,
   fg: s.ink,
   bg: s.bg,
   time: ((entry.flow ?? s.time) * s.bgMotion) / 50 / albumRound
  },
  s.bgTone
 );
 x.restore();
 x.drawImage(letters, X, Y);
 sheet.entry = entry;
}
// The ground keeps its own time and never leaps, neither after a pause nor when
// music, which sets the time of the letters once a second, is wound.
function liveTick(now) {
 const dt = Math.min(0.1, (now - livePrior) / 1000);
 livePrior = now;
 if (!liveMotion()) return false;
 current.flow = (current.flow ?? current.state.time) + dt;
 if (!musicTimeDriven) {
  const time = current.state.time + dt;
  current.state = {...current.state, time};
  if (current.rawState) current.rawState = {...current.rawState, time};
 }
 // At most half of the time goes into drawing.
 if (now - liveAt < Math.max(32, liveCost * 2)) return false;
 const start = performance.now();
 paintLive(current);
 liveAt = now;
 liveCost = liveCost * 0.7 + (performance.now() - start) * 0.3;
 return true;
}
function requestRender(state, longSide = 0, priority = false, generation = null, held = false) {
 return new Promise((resolve, reject) => {
  const item = {state: {...state}, longSide, resolve, reject, generation, held};
  priority ? queue.unshift(item) : queue.push(item);
  pump();
 });
}
function pump() {
 if (!ready || workerBusy) return;
 while (queue.length && queue[0].generation !== null && queue[0].generation !== epoch)
  queue.shift().reject(Error('stale'));
 if (!queue.length) return;
 const job = queue.shift(),
  requestId = ++serial;
 workerBusy = true;
 job.timer = setTimeout(() => {
  requests.delete(requestId);
  workerBusy = false;
  job.reject(Error('描画タイムアウト'));
  pump();
 }, 12000);
 requests.set(requestId, job);
 if (jacketBitmap && [job.state.jacket, job.state.jacketBack].includes(jacketBitmap.id)) {
  renderer.contentWindow.postMessage(
   {type: 'theater-jacket', ...jacketBitmap},
   location.protocol === 'file:' ? '*' : location.origin,
   [jacketBitmap.bitmap]
  );
  jacketBitmap = null;
 }
 renderer.contentWindow.postMessage(
  {
   type: 'theater-render',
   requestId,
   state: job.state,
   longSide: job.longSide,
   layers: !job.longSide && layered(job.state),
   held: job.held,
   lang: document.documentElement.lang
  },
  origin
 );
}
// The letters belong to their picture and go with it.
function withLetters({bitmap, quality, letters}) {
 bitmap.quality = quality;
 if (!letters) return bitmap;
 bitmap.letters = letters;
 bitmap.close = () => {
  letters.close();
  ImageBitmap.prototype.close.call(bitmap);
 };
 return bitmap;
}
window.addEventListener('message', e => {
 if (e.source !== renderer.contentWindow || (location.protocol !== 'file:' && e.origin !== location.origin))
  return;
 const d = e.data;
 if (d?.type === 'theater-ready') {
  registry = d.registry;
  ready = true;
  init();
  pump();
  return;
 }
 if (d?.type !== 'theater-result') return;
 const job = requests.get(d.requestId);
 if (!job) {
  d.bitmap?.close();
  d.letters?.close();
  return;
 }
 requests.delete(d.requestId);
 clearTimeout(job.timer);
 workerBusy = false;
 d.error ? job.reject(Error(d.error)) : job.resolve(withLetters(d));
 pump();
});
const pick = a => a[Math.floor(Math.random() * a.length)],
 other = (a, v) => pick(a.filter(x => x !== v)) ?? v,
 clamp = (n, min, max) => Math.max(min, Math.min(max, n));
function brightness(hex) {
 return (
  0.2126 * parseInt(hex.slice(1, 3), 16) +
  0.7152 * parseInt(hex.slice(3, 5), 16) +
  0.0722 * parseInt(hex.slice(5, 7), 16)
 );
}
function colorMix(a, b, t) {
 return (
  '#' +
  [1, 3, 5]
   .map(i =>
    Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
     .toString(16)
     .padStart(2, '0')
   )
   .join('')
 );
}
function randomize(s, axis, soft = false, curated = false) {
 switch (axis) {
  case 'tech': {
   let pool = registry.effects.map((_, i) => i + 1).filter(i => !registry.retired.includes(i));
   if (curated)
    pool = pool.filter(i => i >= 1285 || /輪郭|粒子|波|光|線|文字|形/.test(registry.effects[i - 1][0]));
   s.tech = other(pool, s.tech);
   delete s.spots;
   delete s.lead;
   delete s.clock;
   delete s.fine;
   break;
  }
  case 'font':
   s.font = other(theaterFontPool(), s.font);
   break;
  case 'typography':
   s.typography = other(
    registry.typography
     .filter(r => !curated || r[0] === 'original' || !['基準線', 'サイズ'].includes(r[2]))
     .map(r => r[0]),
    s.typography
   );
   break;
  case 'layout': {
   const own = registry.formatLayouts.filter(r => r[1] === s.format).map(r => r[0]);
   const general = registry.layouts.filter(r => !r[0].startsWith('editorial-format-')).map(r => r[0]);
   s.layout = other(curated && own.length ? ['format-auto', ...own] : [...general, ...own], s.layout);
   break;
  }
  case 'palette': {
   let pool = registry.palettes.filter(r => !curated || Math.abs(brightness(r[1]) - brightness(r[2])) > 95);
   if (settings.duration <= 0.75) pool = pool.filter(r => Math.abs(brightness(r[2]) - brightness(s.bg)) < 48);
   const c = pick(pool.filter(r => r[1] !== s.ink || r[2] !== s.bg));
   if (c) {
    if (soft) {
     const next = ArtDirection.recolour(s, colorMix(s.ink, c[1], 0.23), colorMix(s.bg, c[2], 0.23));
     delete s.spots;
     Object.assign(s, next);
    } else {
     s.ink = c[1];
     s.bg = c[2];
     delete s.spots;
    }
   }
   break;
  }
  case 'background':
   if (soft) {
    s.bgStrength = clamp(s.bgStrength + Math.round((Math.random() - 0.5) * 18), 8, 65);
    s.bgScale = clamp(s.bgScale + Math.round((Math.random() - 0.5) * 20), 50, 200);
   } else {
    s.background = other(
     registry.backgrounds
      .filter(r => !musicBackgroundIds.has(r.id) && !albumBackgroundIds.has(r.id))
      .map(r => r.id),
     s.background
    );
    if (curated) s.bgStrength = 22;
    delete s.bgTone;
    delete s.jacketLayout;
   }
   break;
  case 'format': {
   let pool = registry.formats;
   if (settings.duration <= 0.75) {
    const matte = registry.formats.find(r => r[0] === s.format)?.[4] === 'mat';
    pool = pool.filter(r => (r[4] === 'mat') === matte);
   }
   s.format = other(
    pool.map(r => r[0]),
    s.format
   );
   break;
  }
  case 'silhouette':
  case 'silLayout': {
   // An active figure and its type placement travel together. A change of
   // layout can also switch between the two treatments of the seated figure.
   const choices = registry.silhouettePairs.filter(pair => pair[axis] !== s[axis]);
   Object.assign(s, pick(choices));
   break;
  }
  case 'silInteraction':
   s.silInteraction = other(registry.silhouetteInteractions, s.silInteraction);
   break;
  case 'params':
   s.a = soft
    ? clamp(s.a + Math.round((Math.random() - 0.5) * 18), 0, 100)
    : Math.round(Math.random() * 84 + 10);
   s.b = soft
    ? clamp(s.b + Math.round((Math.random() - 0.5) * 18), 0, 100)
    : Math.round(Math.random() * 84 + 10);
   if (!soft) s.seed = Math.floor(Math.random() * 1000000);
   break;
 }
}
function musicTransform(s) {
 return lyricsTransform(audioBgTransform(musicTimeTransform(musicArtworkTransform(s))));
}
function directionGenerate(s, chosen, rapid = true) {
 return artMode === 'free'
  ? s
  : ArtDirection.generate(s, registry, artMode, {
     axes: chosen,
     fonts: theaterFontPool(true),
     rapid: rapid && settings.duration <= 0.75
    });
}
function generateRaw(from) {
 const s = {...from, text: $('word').value, subtitle: $('subtitle').value},
  selected = [...settings.axes],
  i = ++sequence;
 if (settings.mode === 'media') {
  if (settings.axes.has('format')) {
   const ids = registry.formats.map(r => r[0]);
   s.format = ids[(ids.indexOf(s.format) + 1) % ids.length];
  }
  return artMode === 'random' ? directionGenerate(s, []) : s;
 }
 if (settings.mode === 'theme' && i % 4 === 0) {
  for (const axis of selected) {
   if (axis === 'palette') {
    s.ink = anchor.ink;
    s.bg = anchor.bg;
    if (anchor.spots) s.spots = anchor.spots;
    else delete s.spots;
   } else if (axis === 'tech') {
    s.tech = anchor.tech;
    if (anchor.lead) s.lead = anchor.lead;
    else delete s.lead;
    if (anchor.spots) s.spots = anchor.spots;
    else delete s.spots;
   } else if (axis === 'params') {
    s.a = anchor.a;
    s.b = anchor.b;
    s.seed = anchor.seed;
    if (validArtLead(s.tech, anchor.lead)) s.lead = anchor.lead;
    else delete s.lead;
   } else if (axis === 'background') {
    for (const k of ['background', 'bgStrength', 'bgScale', 'bgMotion']) s[k] = anchor[k];
   } else if (axis === 'silhouette' || axis === 'silLayout') {
    s.silhouette = anchor.silhouette;
    s.silLayout = anchor.silLayout;
   } else s[axis] = anchor[axis];
  }
  return artMode === 'random' ? directionGenerate(s, []) : s;
 }
 let chosen =
  settings.mode === 'single'
   ? selected.length
     ? [pick(selected)]
     : []
   : settings.mode === 'variation'
     ? selected.filter(a => ['params', 'palette', 'background'].includes(a))
     : selected;
 if (settings.mode === 'variation' && !chosen.length && selected.length) chosen = [pick(selected)];
 if (chosen.includes('format')) randomize(s, 'format', false, settings.mode === 'curated');
 for (const axis of chosen.filter(
  a =>
   a !== 'format' &&
   !(a === 'silLayout' && chosen.includes('silhouette')) &&
   (artMode === 'free' || !ArtDirection.allAxes.includes(a))
 ))
  randomize(s, axis, settings.mode === 'variation', settings.mode === 'curated');
 // Each state has a reproducible phase; time is not changed if motion is disabled.
 if (settings.motion) s.time = settings.mode === 'variation' ? from.time + 0.35 : 0.8;
 return directionGenerate(s, chosen);
}
// The jacket itself lives in this tab only, so nothing kept or shared refers to it.
let jacketBitmap = null;
const withoutJacket = ({jacket, jacketBack, ...state}) => state;
function labUrl(s) {
 s = withoutJacket(lyricsPublicState(s));
 delete s.jacketLayout;
 delete s.clock;
 delete s.fine;
 const url = new URL('./lab.html', location.href);
 url.searchParams.set('tech', s.tech);
 const p = new URLSearchParams();
 for (const [k, v] of Object.entries(s)) if (k !== 'tech') p.set(k, String(v));
 if (artMode !== 'free') p.set('artMode', artMode);
 p.set('play', '0');
 url.hash = p.toString();
 return url.href;
}
function theaterUrl(state = current?.state ?? base) {
 state = withoutJacket(lyricsPublicState(state));
 const url = new URL('./theater.html', location.href);
 url.searchParams.set('tech', state.tech);
 const p = new URLSearchParams();
 for (const [k, v] of Object.entries(state)) if (k !== 'tech') p.set(k, String(v));
 p.set('text', $('word').value);
 p.set('subtitle', $('subtitle').value);
 if (artMode !== 'free') p.set('artMode', artMode);
 p.set('play', '0'); // Opening any shared Theater URL requires an explicit play action.
 p.set('duration', String(settings.duration));
 p.set('transition', settings.transition);
 p.set('transitionTime', String(settings.transitionTime));
 p.set('mode', settings.mode);
 p.set('timing', settings.timing);
 p.set('motion', settings.motion ? '1' : '0');
 p.set(
  'axes',
  Object.keys(axes)
   .filter(k => settings.axes.has(k))
   .join(',')
 );
 url.hash = p.toString();
 return lyricsPublicUrl(url.href);
}
function syncTheaterUrl() {
 if (!current) return;
 const url = theaterUrl();
 if (location.href !== url)
  try {
   window.history.replaceState(null, '', url);
  } catch {}
}
function syncState() {
 if (!current) return;
 const albumName = $('albumRandomName');
 if (albumName)
  albumName.textContent = current.state.jacketLayout
   ? '配置 · ' +
     (jacketLayoutRows.find(r => r[0] === jacketLayoutParse(current.state.jacketLayout)?.id)?.[1] || 'なし')
   : albumBackgroundRows.find(r => r[0] === current.state.background)?.[1] || '選択待ち';
 artControl?.sync(artMode, current.state.artDirection);
 $('edit').href = labUrl(current.state);
 $('favorite').setAttribute(
  'aria-pressed',
  String(favorites.some(f => identity(f) === identity(current.state)))
 );
 $('prev').disabled = cursor <= 0;
 $('next').disabled = false;
 if ($('activeFont'))
  $('activeFont').textContent =
   localFontName(current.state.font) ??
   registry?.fonts.find(r => r[0] === current.state.font)?.[1] ??
   legacyFontLabels.get(current.state.font) ??
   current.state.font;
}
function identity(s) {
 const copy = withoutJacket(s);
 delete copy.time;
 return JSON.stringify(copy);
}
function stepDuration() {
 const v = settings.timing === 'random' ? settings.duration * (0.5 + Math.random()) : settings.duration;
 return Math.max(0.2, v) * 1000;
}
function resetClock() {
 started = performance.now();
 hold = stepDuration();
 deadline = started + hold;
 lastMotion = started;
 wake();
}
function transitionKind() {
 if (settings.transitionTime <= 0 || settings.transition === 'cut') return 'cut';
 const pool = settings.duration <= 0.75 ? ['fade', 'blur'] : ['fade', 'black', 'white', 'blur'];
 return settings.transition === 'random'
  ? pick(pool)
  : settings.duration <= 0.75 && ['black', 'white'].includes(settings.transition)
    ? 'fade'
    : settings.transition;
}
function display(entry, animate = true, morphFrames = []) {
 const previous = current;
 disposeTransition();
 current = entry;
 const kind = transitionKind();
 if (animate && previous && previous !== entry && kind !== 'cut')
  transition = {
   from: previous,
   start: performance.now(),
   ms: Math.min(settings.transitionTime * 1000, settings.duration * 1000 * 0.85),
   kind: kind === 'morph' && !morphFrames.length ? 'fade' : kind,
   frames: morphFrames
  };
 else morphFrames.forEach(b => b.close());
 resetClock();
 syncState();
 syncTheaterUrl();
 paint(performance.now());
 slim();
 prefetch();
}
function discardPrefetch() {
 epoch++;
 const pending = nextJob;
 nextJob = null;
 if (pending) pending.promise.then(v => v?.bitmap?.close()).catch(() => {});
}
function averageLuma(bitmap) {
 const c = document.createElement('canvas');
 c.width = 32;
 c.height = 20;
 const x = c.getContext('2d');
 x.fillStyle = '#161b19';
 x.fillRect(0, 0, 32, 20);
 const factor = Math.min(32 / bitmap.width, 20 / bitmap.height),
  w = bitmap.width * factor,
  h = bitmap.height * factor;
 x.drawImage(bitmap, (32 - w) / 2, (20 - h) / 2, w, h);
 const data = x.getImageData(0, 0, 32, 20).data;
 let sum = 0;
 for (let i = 0; i < data.length; i += 4)
  sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
 return sum / 640;
}
function prefetch(force = false) {
 if (
  musicTextPending ||
  fontUpdating ||
  artDirectionUpdating ||
  audioBgUpdating ||
  lyricsUpdating ||
  (!lyricsDeadline() && !force) ||
  (!playing && !force) ||
  !ready ||
  !current ||
  nextJob ||
  exporting ||
  cursor < history.length - 1
 )
  return;
 const generation = epoch,
  from = {
   ...(musicTimeDriven || musicArtworkActive || audioBgModeActive || lyricsActive
    ? (current.rawState ?? current.state)
    : current.state)
  },
  luma = settings.duration <= 0.75 ? averageLuma(current.bitmap) : null;
 const promise = (async () => {
  for (let i = 0; i < 5; i++) {
   let rawState,
    state,
    draws = 0;
   do {
    if (draws) musicArtworkTakeBack();
    rawState = musicArtworkPrepare(lyricsPrepare(audioBgPrepare(generateRaw(from))), true);
    state = musicTransform(rawState);
   } while (++draws < 8 && !jacketStands(state));
   let bitmap = await requestRender(state, 0, false, generation);
   if (generation === epoch) ({rawState, state, bitmap} = await largerType({rawState, state, bitmap}, false, generation));
   if (generation !== epoch) {
    bitmap.close();
    throw Error('stale');
   }
   const steady = luma === null || Math.abs(averageLuma(bitmap) - luma) < 46;
   if (steady && (i === 4 || jacketPageHolds(bitmap.quality))) return {state, rawState, bitmap};
   bitmap.close();
   musicArtworkTakeBack();
  }
  throw Error('rapid luminance change');
 })();
 promise.catch(() => {});
 nextJob = {generation, promise};
}
// Type which is only too small for its place is drawn once more, larger.
async function largerType(work, urgent, generation = epoch) {
 const k = work.state.jacketLayout ? jacketPageGrowth(work.bitmap.quality) : 0;
 if (!k) return work;
 const rawState = {...work.rawState, _larger: Math.round(k * 100) / 100},
  state = musicTransform(rawState),
  bitmap = await requestRender(state, 0, urgent, generation),
  better = jacketPageHolds(bitmap.quality);
 (better ? work.bitmap : bitmap).close();
 return better ? {rawState, state, bitmap} : work;
}
function compatible(a, b) {
 return [
  'tech',
  'text',
  'subtitle',
  'font',
  'weight',
  'typography',
  'layout',
  'background',
  'format',
  'seed',
  'silhouette',
  'silLayout',
  'silInteraction',
  'lead',
  'jacket',
  'jacketBack',
  'jacketLayout',
  'fine'
 ].every(k => a[k] === b[k]);
}
async function morphBetween(a, b) {
 if (settings.transition !== 'morph' || settings.transitionTime < 0.2 || !compatible(a, b)) return [];
 const frames = [];
 try {
  for (let i = 1; i <= 3; i++) {
   const q = i / 4,
    s = {...a};
   for (const k of ['a', 'b', 'bgStrength', 'bgScale', 'bgMotion', 'size', 'time', 'matMargin'])
    s[k] = a[k] + (b[k] - a[k]) * q;
   for (const k of ['ink', 'bg']) s[k] = colorMix(a[k], b[k], q);
   const from = ArtDirection.spotsOf(a),
    to = ArtDirection.spotsOf(b);
   if (from && to)
    s.spots = from
     .split(',')
     .map((c, i) => colorMix(c, to.split(',')[i], q))
     .join(',');
   frames.push(await requestRender(s, 0, true));
  }
  return frames;
 } catch {
  frames.forEach(b => b.close());
  return [];
 }
}
function trim() {
 while (history.length > 30) {
  const removed = history.shift();
  if (removed !== current && removed !== transition?.from) removed.bitmap?.close();
  cursor--;
 }
}
// A work which has gone by keeps its state and not its picture, which is drawn
// again on the way back. Only with a jacket of before is the picture kept: the
// renderer may no longer have that jacket.
function slim() {
 history.forEach((e, i) => {
  if (
   e.bitmap &&
   Math.abs(i - cursor) > 2 &&
   e !== current &&
   e !== transition?.from &&
   ['jacket', 'jacketBack'].every(k => !e.state[k] || e.state[k] === current.state[k])
  ) {
   e.bitmap.close();
   e.bitmap = null;
  }
 });
}
async function revisit(step) {
 const e = history[cursor + step];
 discardPrefetch();
 if (!e.bitmap) {
  const g = epoch,
   bitmap = await requestRender(e.state, 0, true);
  if (g !== epoch) {
   bitmap.close();
   return;
  }
  e.bitmap = bitmap;
 }
 cursor = history.indexOf(e);
 display(e, step > 0);
}
async function advance(dir = 1, manual = false) {
 if (
  !ready ||
  advanceBusy ||
  exporting ||
  musicTextPending ||
  fontUpdating ||
  artDirectionUpdating ||
  audioBgUpdating ||
  lyricsUpdating ||
  !current
 )
  return;
 advanceBusy = true;
 const attempt = epoch;
 try {
  if (dir < 0) {
   if (cursor > 0) await revisit(-1);
   return;
  }
  if (cursor < history.length - 1) {
   await revisit(1);
   return;
  }
  prefetch(manual);
  const job = nextJob;
  if (!job) return;
  const e = await job.promise;
  if (job.generation !== epoch || (!playing && !manual)) {
   if (job === nextJob && job.generation === epoch) return;
   return;
  }
  nextJob = null;
  const g = epoch;
  // Prefetch may be several seconds old. Apply the latest musical envelope at
  // the actual cut, without ever rerandomizing the underlying artwork.
  if ((musicTimeDriven || musicArtworkActive || audioBgModeActive || lyricsActive) && e.rawState) {
   const state = musicTransform(e.rawState);
   if (JSON.stringify(state) !== JSON.stringify(e.state)) {
    let bitmap;
    try {
     bitmap = await requestRender(state, 0, true, g);
    } catch (err) {
     e.bitmap.close();
     throw err;
    }
    if (g !== epoch) {
     bitmap.close();
     e.bitmap.close();
     return;
    }
    // Keep the existing rapid-play luminance guard; a stale safe frame is
    // preferable to introducing a flash during an envelope update.
    if (settings.duration > 0.75 || Math.abs(averageLuma(bitmap) - averageLuma(current.bitmap)) < 46) {
     e.bitmap.close();
     e.bitmap = bitmap;
     e.state = state;
    } else bitmap.close();
   }
  }
  const frames = await morphBetween(current.state, e.state);
  if (g !== epoch) {
   e.bitmap.close();
   frames.forEach(b => b.close());
   return;
  }
  history.push(e);
  cursor = history.length - 1;
  display(e, true, frames);
  trim();
 } catch (e) {
  if (attempt === epoch) {
   discardPrefetch();
   resetClock();
   if (e.message !== 'rapid luminance change') notify('描画を再試行します');
   prefetch();
  }
 } finally {
  advanceBusy = false;
 }
}
function changeSettings(refresh = false) {
 syncTheaterUrl();
 discardPrefetch();
 if (current) {
  anchor = {
   ...(musicTimeDriven || musicArtworkActive || audioBgModeActive || lyricsActive
    ? (current.rawState ?? current.state)
    : current.state)
  };
  sequence = 0;
  if (refresh) {
   history.splice(cursor + 1).forEach(e => e.bitmap?.close());
   const raw = {...(current.rawState ?? current.state), text: $('word').value, subtitle: $('subtitle').value};
   const s = lyricsActive ? musicTransform(raw) : {...current.state, text: raw.text, subtitle: raw.subtitle};
   const g = epoch;
   requestRender(s, 0, true)
    .then(bitmap => {
     if (g !== epoch) {
      bitmap.close();
      return;
     }
     const entry = {state: s, rawState: raw, bitmap};
     history.push(entry);
     cursor = history.length - 1;
     display(entry, false);
     trim();
    })
    .catch(() => notify('文字の更新に失敗しました'));
  } else {
   resetClock();
   prefetch();
  }
 }
}
// Axes the next work will really read, mirroring generateRaw/directionGenerate.
function effectiveAxes() {
 const soft = ['params', 'palette', 'background'];
 let used = Object.keys(axes);
 if (settings.mode === 'media') used = ['format'];
 else if (settings.mode === 'variation' && soft.some(k => settings.axes.has(k))) used = soft;
 return new Set(artMode === 'random' ? used.filter(k => !ArtDirection.allAxes.includes(k)) : used);
}
function axisMessage(used) {
 if (artMode === 'random') return 'Art Directionがランダムのため、薄い項目の指定は使いません';
 if (settings.mode === 'media')
  return settings.axes.has('format')
   ? '媒体巡回で変わるのはフォーマットだけです'
   : 'フォーマットがオフのため、作品は変わりません';
 if (used.size < Object.keys(axes).length) return '連続変奏で変わるのは配色・背景・パラメータだけです';
 return 'オンの要素だけが次の作品で変わります';
}
const sliderPosition = (i, last) =>
 'calc(var(--thumb)/2 + (100% - var(--thumb))*' + (last ? i / last : 0) + ')';
const seconds = n => n + '秒';
function refreshUI() {
 const pressed = (key, value) =>
  document
   .querySelectorAll('[data-' + key + ']')
   .forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-' + key) === value)));
 pressed('mode-choice', settings.mode);
 pressed('timing-choice', settings.timing);
 pressed('transition-choice', settings.transition);
 const rapid = settings.duration <= 0.75,
  cut = settings.transition === 'cut';
 const index = durations.indexOf(settings.duration),
  range =
   settings.timing === 'random'
    ? +Math.max(0.2, settings.duration * 0.5).toFixed(2) +
      '〜' +
      seconds(+(settings.duration * 1.5).toFixed(2))
    : seconds(settings.duration);
 $('duration').value = index;
 $('duration').style.setProperty('--pos', sliderPosition(index, durations.length - 1));
 $('duration').setAttribute('aria-valuetext', range);
 $('durationValue').textContent = range;
 document
  .querySelectorAll('.duration-zones span')
  .forEach(e => (e.dataset.active = String(index >= +e.dataset.from && index <= +e.dataset.to)));
 // Without a transition the slider keeps showing the length it will return to.
 const shown = cut ? fitTransition(wantedTransition || 0.3) : settings.transitionTime,
  at = transitionStops.indexOf(shown),
  limit = transitionStops.filter(n => n < settings.duration).length - 1,
  slider = $('transitionTime');
 slider.disabled = cut;
 slider.value = at;
 slider.style.setProperty('--pos', sliderPosition(at, transitionStops.length - 1));
 slider.style.setProperty(
  '--limit',
  limit === transitionStops.length - 1 ? '100%' : sliderPosition(limit, transitionStops.length - 1)
 );
 slider.setAttribute('aria-valuetext', cut ? 'なし' : seconds(shown));
 $('transitionValue').textContent = cut ? 'なし' : seconds(shown);
 $('transitionDuration').dataset.inactive = String(cut);
 slider.nextElementSibling.querySelectorAll('i').forEach((e, i) => e.classList.toggle('out', i > limit));
 for (const kind of ['black', 'white'])
  document.querySelector('[data-transition-choice=' + kind + ']').dataset.inactive = String(rapid);
 $('transitionNote').textContent =
  rapid && ['black', 'white'].includes(settings.transition) ? '高速送り中はフェードで再生' : '';
 $('modeNote').textContent = modesUi.find(r => r[0] === settings.mode)[2];
 const used = effectiveAxes();
 $('axisCount').textContent = settings.axes.size + ' / ' + Object.keys(axes).length;
 $('axisNote').textContent = axisMessage(used);
 document.querySelectorAll('[data-axis]').forEach(e => {
  e.checked = settings.axes.has(e.dataset.axis);
  e.closest('.check').dataset.inactive = String(!used.has(e.dataset.axis));
 });
 for (const [id, keys] of axisPresets)
  $(id).setAttribute(
   'aria-pressed',
   String(keys.length === settings.axes.size && keys.every(k => settings.axes.has(k)))
  );
 $('mode').value = settings.mode;
 $('timing').value = settings.timing;
 $('transition').value = settings.transition;
 $('motion').checked = settings.motion;
 $('speedNote').textContent = rapid ? '高速送り中は停止' : '送りの停止中も継続';
}
function setPlaying(v) {
 lyricsPlayback(v);
 playing = v;
 if (!v) discardPrefetch();
 if (!v && transition) {
  disposeTransition();
  paint(performance.now());
 }
 icon('play', v ? 'pause' : 'play');
 $('play').setAttribute('aria-label', v ? '作品送りを一時停止' : '作品送りを開始');
 $('play').title = (v ? '作品送りを一時停止' : '作品送りを開始') + ' (Space)';
 if (v) {
  resetClock();
  prefetch();
 } else syncTheaterUrl();
 reveal();
}
// The sequence clock and the artwork motion clock are independent. Pausing
// cancels the next cut but does not freeze time-driven effects in the current work.
// Most works do not change with time. One which was the same for two seconds is
// asked for once a second, and later still less, until it moves again.
const motionPause = () =>
 current.state.clock
  ? 500
  : !(current.still >= 12)
    ? current.state.fine && jacketCoarse.has(current.state.tech)
      ? 400 // letters read on a finer grid take longer to draw
      : 150
    : current.still >= 30 && !liveMotion()
      ? 4000
      : 1000;
// The loop runs while something moves. Otherwise it sleeps until the next work or
// the next look at this one, and no longer than a quarter of a second.
let frameJob = 0,
 frameTimer = 0;
function wake() {
 clearTimeout(frameTimer);
 if (!frameJob) frameJob = requestAnimationFrame(frame);
}
function idleFor(now) {
 if (!current || transition || lyricsActive || audioBgModeActive || liveMotion()) return 0;
 let next = now + 250;
 if (playing) next = Math.min(next, deadline);
 if (settings.motion && !musicTimeDriven) next = Math.min(next, lastMotion + motionPause());
 return next - now - 16;
}
function frame(now) {
 frameJob = 0;
 if (current) {
  const moved = liveTick(now);
  if (transition || moved) paint(now);
  if (
   !exporting &&
   !musicTextPending &&
   !fontUpdating &&
   !artDirectionUpdating &&
   !audioBgUpdating &&
   !lyricsUpdating
  ) {
   if (playing && !lyricsDeadline() && now >= deadline) resetClock();
   if (lyricsTick(now)) {
   } else if (playing && now >= deadline && lyricsDeadline()) advance();
   else if (audioBgTick(now)) {
   } else if (
    !musicTimeDriven &&
    settings.motion &&
    (!playing || settings.duration > 0.75) &&
    !advanceBusy &&
    !motionBusy &&
    !transition &&
    now - lastMotion > motionPause() &&
    (!playing || now < deadline - 160) &&
    queue.length === 0 &&
    !workerBusy
   ) {
    const dt = Math.min(current.still >= 12 ? 5 : 0.35, (now - lastMotion) / 1000);
    lastMotion = now;
    motionBusy = true;
    // Over a live ground the clock already runs, and letters which did not
    // change for two seconds are asked for less often.
    const e = current,
     g = epoch,
     live = liveMotion(),
     s = live ? {...e.state} : {...e.state, time: (e.state.clock ? musicClock() : null) ?? e.state.time + dt};
    requestRender(s, 0, false, g, live)
     .then(bitmap => {
      if (settings.motion && g === epoch && current === e && !exporting) {
       const layered = live && bitmap.letters,
        mark = layered ? hashBitmap(bitmap.letters, 160) : hashBitmap(bitmap, 800);
       e.still = mark === e.mark ? (e.still || 0) + 1 : 0;
       e.mark = mark;
       if (layered) {
        e.bitmap.close();
        e.bitmap = bitmap;
       } else {
        e.bitmap.close();
        e.bitmap = bitmap;
        e.state = s;
        if (e.rawState) e.rawState = {...e.rawState, time: s.time};
        paint(performance.now());
       }
       syncState();
      } else bitmap.close();
     })
     .catch(() => {})
     .finally(() => (motionBusy = false));
   }
  }
 }
 const pause = idleFor(now);
 if (pause > 20 && !frameJob) frameTimer = setTimeout(wake, pause);
 else wake();
}
function init() {
 if (current) return;
 base.tech = clamp(base.tech, 1, registry.effects.length);
 const snapshot = base.artDirection && (artMode === 'random' || base.artDirection === artMode),
  initialState =
   artMode !== 'free' && !snapshot ? directionGenerate(base, ArtDirection.allAxes, false) : {...base};
 requestRender(initialState)
  .then(bitmap => {
   const e = {state: initialState, rawState: {...initialState}, bitmap};
   anchor = {...initialState};
   history = [e];
   cursor = 0;
   display(e, false);
   ShareCode.broken
    ? notify('リンクが途中で切れているため、作品を復元できませんでした', 6000)
    : notify('Space 作品送りの開始・停止 · ← → 手動送り', 2200);
   reveal();
  })
  .catch(() => notify('初期描画に失敗しました', 5000));
}
const modesUi = [
 ['random', '完全ランダム', '複数の要素を一度に変える'],
 ['variation', '連続変奏', '近い表現を少しずつ変える'],
 ['single', '一要素ずつ', '変化の違いを見比べる'],
 ['theme', '主題と変奏', '基準の作品に時々戻る'],
 ['media', '媒体巡回', 'フォーマットを順に切り替える'],
 ['curated', 'キュレーション', '読みやすい候補を優先する']
];
const choose = (key, value) => {
 $(key).value = value;
 $(key).dispatchEvent(new Event('change'));
};
for (const [key, name, description] of modesUi) {
 const b = document.createElement('button'),
  title = document.createElement('strong');
 b.type = 'button';
 b.className = 'mode-card';
 b.dataset.modeChoice = key;
 title.textContent = name;
 b.title = description;
 b.append(title);
 b.onclick = () => choose('mode', key);
 $('modeChoices').append(b);
}
for (const [key, name] of [
 ['fixed', '一定'],
 ['random', 'ゆらぎ']
]) {
 const b = document.createElement('button');
 b.type = 'button';
 b.dataset.timingChoice = key;
 b.textContent = name;
 b.title = key === 'random' ? '選択時間の0.5〜1.5倍' : '選択した秒数で固定';
 b.onclick = () => choose('timing', key);
 $('timingChoices').append(b);
}
for (const [key, name] of [
 ['cut', 'カット'],
 ['fade', 'フェード'],
 ['black', '暗転'],
 ['white', '白転'],
 ['blur', 'ぼかし'],
 ['morph', '補間'],
 ['random', 'ランダム']
]) {
 const b = document.createElement('button'),
  preview = document.createElement('span'),
  label = document.createElement('span');
 b.type = 'button';
 b.className = 'transition-card';
 b.dataset.transitionChoice = key;
 preview.className = 'transition-preview';
 preview.dataset.kind = key;
 preview.setAttribute('aria-hidden', 'true');
 label.textContent = name;
 b.append(preview, label);
 b.onclick = () => choose('transition', key);
 $('transitionChoices').append(b);
}
const transitionStops = transitions.filter(n => n > 0);
function buildSlider(id, stops, apply) {
 const input = $(id);
 input.max = stops.length - 1;
 input.nextElementSibling.replaceChildren(...stops.map(() => document.createElement('i')));
 // Each stop applies immediately, exactly as the former buttons did.
 input.oninput = () => {
  const changed = apply(stops[+input.value]);
  refreshUI();
  if (changed) changeSettings();
 };
}
buildSlider('duration', durations, n => {
 if (n === settings.duration) return false;
 settings.duration = n;
 if (settings.transition !== 'cut') settings.transitionTime = fitTransition(wantedTransition);
 return true;
});
buildSlider('transitionTime', transitionStops, n => {
 const next = fitTransition(n);
 if (next === settings.transitionTime) return false;
 settings.transitionTime = wantedTransition = next;
 return true;
});
{
 let from = 0;
 const zones = document.querySelector('.duration-zones'),
  counts = [];
 for (const [label, test] of [
  ['瞬間', n => n < 1],
  ['短め', n => n >= 1 && n <= 5],
  ['余韻', n => n > 5]
 ]) {
  const values = durations.filter(test),
   e = document.createElement('span');
  e.textContent = label + ' ' + values[0] + '〜' + values.at(-1) + '秒';
  e.dataset.from = from;
  from += values.length;
  e.dataset.to = from - 1;
  counts.push(values.length);
  zones.append(e);
 }
 // Interior zones own half a step beyond each end stop, so borders fall between ticks.
 zones.style.gridTemplateColumns = counts
  .map((n, i) => 'minmax(0,' + (n - (i === 0 || i === counts.length - 1 ? 0.5 : 0)) + 'fr)')
  .join(' ');
}
for (const [name, keys] of [
 ['文字', ['tech', 'font', 'typography', 'layout']],
 ['色・背景', ['palette', 'background']],
 ['媒体', ['format', 'params']],
 ['人物', ['silhouette', 'silLayout', 'silInteraction']]
]) {
 const group = document.createElement('div'),
  title = document.createElement('span'),
  chips = document.createElement('div');
 group.className = 'axis-group';
 title.textContent = name;
 chips.className = 'axis-chips';
 for (const key of keys) {
  const label = document.createElement('label'),
   input = document.createElement('input');
  label.className = 'check';
  input.type = 'checkbox';
  input.checked = settings.axes.has(key);
  input.dataset.axis = key;
  input.onchange = () => {
   input.checked ? settings.axes.add(key) : settings.axes.delete(key);
   if (!settings.axes.size) {
    settings.axes.add(key);
    input.checked = true;
   }
   refreshUI();
   changeSettings();
  };
  label.append(input, document.createTextNode(axes[key]));
  chips.append(label);
 }
 group.append(title, chips);
 $('axes').append(group);
}
function selectAxes(keys) {
 settings.axes = new Set(keys);
 refreshUI();
 changeSettings();
}
const axisPresets = [
 ['defaultAxes', defaultAxes],
 ['textAxis', ['tech']],
 ['allAxes', Object.keys(axes)]
];
for (const [id, keys] of axisPresets) $(id).onclick = () => selectAxes(keys);
for (const key of ['mode', 'timing', 'transition'])
 $(key).onchange = () => {
  settings[key] = $(key).value;
  if (key === 'transition') {
   if (settings.transition === 'cut') settings.transitionTime = 0;
   else {
    wantedTransition ||= settings.duration > 0.5 ? 0.3 : 0.1;
    settings.transitionTime = fitTransition(wantedTransition);
   }
  }
  refreshUI();
  changeSettings();
 };
$('motion').onchange = () => {
 settings.motion = $('motion').checked;
 changeSettings();
};
let textTimer;
for (const id of ['word', 'subtitle'])
 $(id).oninput = () => {
  syncTheaterUrl();
  clearTimeout(textTimer);
  textTimer = setTimeout(() => changeSettings(true), 180);
 };
$('prev').onclick = () => {
 advance(-1, true);
 reveal();
};
$('next').onclick = () => {
 advance(1, true);
 reveal();
};
$('play').onclick = () => setPlaying(!playing);
function saveFavorites() {
 try {
  localStorage.setItem('typography-theater-favorites-v1', JSON.stringify(favorites));
 } catch {
  notify('お気に入りはこのタブ内に保持されます');
 }
}
$('favorite').onclick = () => {
 if (!current) return;
 if (current.state.lyricVisual) {
  notify('歌詞作品はPNG/GIFで保存してください');
  return;
 }
 const key = identity(current.state),
  i = favorites.findIndex(f => identity(f) === key);
 if (i >= 0) {
  favorites.splice(i, 1);
  notify('お気に入りを解除');
 } else {
  favorites.unshift(withoutJacket(current.state));
  favorites = favorites.slice(0, 100);
  notify('お気に入りに保存');
 }
 saveFavorites();
 syncState();
 listFavorites();
};
function listFavorites() {
 const el = $('favoriteList');
 el.replaceChildren();
 if (!favorites.length) {
  el.textContent = 'お気に入りはまだありません';
  return;
 }
 favorites.forEach((s, i) => {
  const row = document.createElement('div'),
   go = document.createElement('button'),
   del = document.createElement('button'),
   small = document.createElement('small');
  row.className = 'favorite-row';
  go.textContent = s.text;
  small.textContent =
   (registry?.effects[s.tech - 1]?.[0] ?? '技法 ' + s.tech) +
   ' / ' +
   (registry?.formats.find(r => r[0] === s.format)?.[1] ?? s.format);
  go.append(small);
  go.onclick = async () => {
   if (musicTextPending) return;
   setPlaying(false);
   discardPrefetch();
   const g = epoch,
    state =
     $('sourceManual').getAttribute('aria-pressed') === 'false'
      ? {...s, text: $('word').value, subtitle: $('subtitle').value}
      : {...s};
   try {
    const bitmap = await requestRender(state, 0, true);
    if (g !== epoch) {
     bitmap.close();
     return;
    }
    history.push({state, bitmap});
    cursor = history.length - 1;
    $('word').value = state.text;
    $('subtitle').value = state.subtitle;
    display(history[cursor], false);
    trim();
    closePanels();
   } catch {
    notify('描画できませんでした');
   }
  };
  del.className = 'delete';
  del.textContent = '×';
  del.setAttribute('aria-label', 'お気に入りから削除');
  del.onclick = () => {
   favorites.splice(i, 1);
   saveFavorites();
   listFavorites();
   syncState();
  };
  row.append(go, del);
  el.append(row);
 });
}
function closePanels() {
 $('panel').hidden = true;
 $('musicPanel').hidden = true;
 $('musicSettings').setAttribute('aria-expanded', 'false');
 $('favoritesPanel').hidden = true;
 $('settings').setAttribute('aria-expanded', 'false');
 reveal();
}
$('settings').onclick = () => {
 const open = $('panel').hidden;
 closePanels();
 $('panel').hidden = !open;
 $('settings').setAttribute('aria-expanded', String(open));
 reveal();
};
$('close').onclick = closePanels;
$('closeMusic').onclick = closePanels;
$('musicSettings').onclick = () => {
 const open = $('musicPanel').hidden;
 closePanels();
 $('musicPanel').hidden = !open;
 $('musicSettings').setAttribute('aria-expanded', String(open));
 reveal();
};
for (const kind of ['general', 'music'])
 for (const button of document.querySelectorAll('[data-' + kind + '-tab]'))
  button.onclick = () => {
   const value = button.dataset[kind + 'Tab'];
   for (const b of document.querySelectorAll('[data-' + kind + '-tab]'))
    b.setAttribute('aria-pressed', String(b === button));
   for (const section of document.querySelectorAll('[data-' + kind + '-section]'))
    section.hidden = section.dataset[kind + 'Section'] !== value;
   button.closest('.panel').querySelector('.panel-content').scrollTop = 0;
  };
$('library').onclick = () => {
 const open = $('favoritesPanel').hidden;
 closePanels();
 $('favoritesPanel').hidden = !open;
 listFavorites();
 reveal();
};
$('closeFavorites').onclick = closePanels;
$('share').onclick = async () => {
 if (!current) return;
 const url = ShareCode.shorten(theaterUrl(current.state));
 syncTheaterUrl();
 try {
  await navigator.clipboard.writeText(url);
  notify('作品と再生設定のURLをコピーしました');
 } catch {
  const t = document.createElement('textarea');
  t.value = url;
  t.style.position = 'fixed';
  t.style.opacity = 0;
  stage.append(t);
  t.select();
  if (document.execCommand('copy')) notify('作品と再生設定のURLをコピーしました');
  else prompt('Theater共有URL', url);
  t.remove();
 }
};
function download(blob, name) {
 const a = document.createElement('a'),
  url = URL.createObjectURL(blob);
 a.href = url;
 a.download = name;
 a.click();
 setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function imageCanvas(bitmap, w = bitmap.width, h = bitmap.height) {
 const c = document.createElement('canvas');
 c.width = w;
 c.height = h;
 c.getContext('2d').drawImage(bitmap, 0, 0, w, h);
 return c;
}
$('png').onclick = async () => {
 if (!current || exporting) return;
 const state = {...current.state};
 setPlaying(false);
 exporting = true;
 try {
  const bitmap = await requestRender({...state, bgTime: current.flow}, 1800, true);
  const c = imageCanvas(bitmap);
  bitmap.close();
  c.toBlob(b => b && download(b, 'Theater-' + state.tech + '-' + state.format + '.png'), 'image/png');
  notify('PNGを保存しました');
 } catch {
  notify('PNGの生成に失敗しました');
 } finally {
  exporting = false;
  prefetch();
 }
};
function hashBitmap(bitmap, side = 24) {
 const c = imageCanvas(bitmap, side, side),
  d = new Uint32Array(c.getContext('2d').getImageData(0, 0, side, side).data.buffer);
 let h = 0;
 for (const v of d) h = Math.imul(h ^ v, 16777619);
 return h;
}
$('gif').onclick = async () => {
 if (!current || exporting) return;
 const state = {...current.state, bgTime: current.flow};
 setPlaying(false);
 exporting = true;
 discardPrefetch();
 $('gif').disabled = true;
 try {
  const probe = albumMovingIds.has(state.background) ? {...state, bgMotion: 0} : state,
   first = await requestRender(probe, 480, true),
   later = await requestRender({...probe, time: state.time + 0.65}, 480, true),
   dynamic = hashBitmap(first) !== hashBitmap(later);
  later.close();
  const scale = Math.min(1, 480 / Math.max(first.width, first.height)),
   w = Math.max(1, Math.round(first.width * scale)),
   h = Math.max(1, Math.round(first.height * scale)),
   gif = new LoopGif(w, h, 8),
   frames = 24;
  first.close();
  for (let i = 0; i < frames; i++) {
   const q = i / frames,
    phase = (1 - Math.cos(q * Math.PI * 2)) * 0.5,
    frameState = {
     ...state,
     time: state.time + phase * 1.2,
     bgTime: state.bgTime === undefined ? undefined : state.bgTime + phase * 1.2
    };
   if (!dynamic) {
    frameState.a = clamp(state.a + (state.a > 65 ? -1 : 1) * 35 * phase, 0, 100);
    frameState.b = clamp(state.b + (state.b > 65 ? -1 : 1) * 28 * phase, 0, 100);
   }
   const bitmap = await requestRender(frameState, 480, true),
    c = imageCanvas(bitmap, w, h);
   bitmap.close();
   gif.frame(c.getContext('2d').getImageData(0, 0, w, h).data);
   notify('GIF生成 ' + Math.round(((i + 1) / frames) * 100) + '%', 2500);
  }
  download(gif.finish(), 'Theater-' + state.tech + '-' + state.format + '.gif');
  notify('ループGIFを保存しました');
 } catch {
  notify('GIFの生成に失敗しました');
 } finally {
  exporting = false;
  $('gif').disabled = false;
  prefetch();
 }
};
$('full').onclick = async () => {
 try {
  if (document.fullscreenElement === stage) await document.exitFullscreen();
  else if (fullFallback) fullFallback = false;
  else if (stage.requestFullscreen) await stage.requestFullscreen();
  else fullFallback = true;
 } catch {
  fullFallback = !fullFallback;
 }
 icon('full', document.fullscreenElement === stage || fullFallback ? 'exit' : 'full');
 reveal();
};
document.addEventListener('fullscreenchange', () => {
 icon('full', document.fullscreenElement === stage ? 'exit' : 'full');
 fitRenderer();
 reveal();
});
for (const event of ['pointermove', 'pointerdown', 'touchstart', 'focusin'])
 stage.addEventListener(event, reveal, {passive: true});
document.addEventListener('keydown', e => {
 if (e.key === 'Escape') {
  closePanels();
  return;
 }
 const slider = e.target.matches('.step-slider');
 if (
  (slider ? /^(Arrow|Page|Home|End)/.test(e.key) : e.target.matches('input,select,textarea')) ||
  e.ctrlKey ||
  e.metaKey ||
  e.altKey
 )
  return;
 if (e.key === ' ') {
  if (e.target.matches('button')) return;
  e.preventDefault();
  setPlaying(!playing);
 } else if (e.key === 'ArrowLeft') {
  e.preventDefault();
  advance(-1, true);
 } else if (e.key === 'ArrowRight') {
  e.preventDefault();
  advance(1, true);
 } else if (e.key.toLowerCase() === 'h') $('favorite').click();
 else if (e.key.toLowerCase() === 'f') $('full').click();
 else if (e.key.toLowerCase() === 's') $('settings').click();
 else if (e.key.toLowerCase() === 'm') $('musicSettings').click();
});
async function applyArtDirection(value) {
 if (
  !ready ||
  !current ||
  exporting ||
  artDirectionUpdating ||
  musicTextPending ||
  fontUpdating ||
  audioBgUpdating ||
  lyricsUpdating
 ) {
  artControl?.sync(artMode, current?.state.artDirection);
  return;
 }
 const previous = current,
  oldMode = artMode;
 artMode = ArtDirection.validMode(value);
 artDirectionUpdating = true;
 discardPrefetch();
 const g = epoch;
 let raw = {...(current.rawState ?? current.state), text: $('word').value, subtitle: $('subtitle').value};
 delete raw.lyricVisual;
 delete raw.artDirection;
 if (artMode !== 'free') raw = directionGenerate(raw, ArtDirection.allAxes, false);
 try {
  raw = musicArtworkPrepare(lyricsPrepare(audioBgPrepare(raw)), true);
  const state = musicTransform(raw),
   bitmap = await requestRender(state, 0, true, g);
  if (g !== epoch || current !== previous) {
   bitmap.close();
   artMode = oldMode;
   return;
  }
  const entry = {state, rawState: raw, bitmap},
   oldEntries = new Set(history);
  if (transition?.from) oldEntries.add(transition.from);
  history = [entry];
  cursor = 0;
  anchor = {...raw};
  sequence = 0;
  display(entry, false);
  oldEntries.forEach(e => e.bitmap?.close());
 } catch {
  artMode = oldMode;
  notify('Art Directionを適用できませんでした');
 } finally {
  artDirectionUpdating = false;
  artControl?.sync(artMode, current?.state.artDirection);
  refreshUI();
  syncTheaterUrl();
  prefetch();
 }
}
artControl = ArtDirection.mount($('theaterArtDirection'), artMode, applyArtDirection, applyArtDirection);
window.addEventListener('hashchange', () => location.reload());
refreshUI();
$('notice').classList.add('visible');
setTimeout(() => {
 if (!ready) notify('描画エンジンを準備できませんでした。ページを再読み込みしてください。', 10000);
}, 15000);
renderer.src = './lab.html?thumbnail=1&theater=1&v=a9a886bf';
wake();
