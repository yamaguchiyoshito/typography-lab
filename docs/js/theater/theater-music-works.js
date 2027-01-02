'use strict';
// Which works come up while a song plays: the page, the ground, the technique, the
// setting, the face and the format. How often each kind is seen is told in
// theater-music-shares.js, and only there; what may go together is told in
// jacket-layouts.js; the colours come from theater-music-visuals.js.
// `now` is how things stand in theater-music.js: the choice in the panel (mode), the
// size and shape of the jacket (side, ratio), whether it is a pale one, and whether the song tells its time.
function theaterMusicWorks(now) {
 // First the ornament, for few pages suit one; then how far the jacket comes forward,
 // where it stands, the technique, and last the paper.
 const shares = musicShareDraw(),
  over = 0.35; // with an Art Direction whose type can lie on the picture, that it does
 const seen = {};
 // Without an Art Direction any technique can come up, most of them made for an
 // empty page. Beside a picture, a composition of one direction leads instead:
 // the locked axes stay, the colours follow from the jacket.
 // What came up lately waits its turn; once all have been, those of longest ago are next.
 const fresh = (kind, list, span = 80) => {
  const past = (seen[kind] ??= []),
   left = list.filter(v => !past.includes(v)),
   old = () => [...list].sort((a, b) => past.lastIndexOf(a) - past.lastIndexOf(b)).slice(0, Math.ceil(list.length / 3)),
   next = left.length ? left : old(),
   one = next[Math.floor(Math.random() * next.length)];
  past.push(one);
  if (past.length > span) past.shift();
  return one;
 };
 // A lamp needs the dark, and a page follows its jacket.
 const shines = tech => !now.pale || !jacketGlows.has(tech);
 // With Art Direction a work which is not for the side of a jacket makes way for
 // another. One direction alone has few, and was asked for with its own words, its
 // calendar or its clock: there only those go which nobody can read.
 const directed = s => {
  if (!['random', 'curated'].includes(settings.mode) || !settings.axes.has('tech')) return s;
  const good = tech =>
   (artCoverTechs.has(tech) ? artCoverSuits(s.text, tech, s.subtitle || '') : !jacketLeftOut.has(tech)) &&
   (artMode === 'random' ? shines(tech) && jacketReads(s.text, tech) : !jacketParts(s.text, tech));
  let next = s;
  for (let i = 0; i < 24 && !good(next.tech); i++) next = directionGenerate(s, [...settings.axes]);
  return good(next.tech) ? next : s;
 };
 // The work is chosen first, and then whether a display face goes with it.
 const composed = (s, id, line) => {
  const made = arranged(s, id, line);
  if (
   made === s ||
   localFontName(made.font) ||
   !['font', 'layout', 'typography'].every(k => settings.axes.has(k))
  )
   return made;
  const font = displayFontFor(made.tech, made.text, made.subtitle, jacketOverLayouts.has(id));
  return font ? {...made, font} : made;
 };
 // line: a line of type from the Lab, in a setting which leaves room for an ornament.
 const arranged = (s, id, line) => {
  const axes = ['tech', 'typography', 'layout', 'params'].filter(k => settings.axes.has(k));
  if (artMode !== 'free' || !['random', 'curated'].includes(settings.mode) || !axes.includes('tech'))
   return s;
  let next = s;
  // A Japanese title takes a face which has its signs, or one the user added.
  if (settings.axes.has('font') && jacketJapanese(s.text)) {
   const own = theaterFontPool().filter(f => japaneseFonts.has(f) || localFontName(f));
   if (own.length) s = {...s, font: fresh('font', own, Math.min(5, own.length - 1))};
   next = s;
  }
  const onPicture = jacketOverLayouts.has(id),
   // In the column beside a large sign a long title takes two lines.
   stacked = id === 'initial' && Array.from(s.text).length > (jacketJapanese(s.text) ? 8 : 12),
   lines = jacketTechsFor(s.text, false).filter(
    t =>
     shines(t) &&
     jacketSuits(id, t) &&
     (!line || jacketLines.has(t)) &&
     (!stacked || jacketSettingsFor(s.text, t).includes('editorial-block'))
   ),
   figures = onPicture ? [] : jacketTechsFor(s.text, true).filter(t => shines(t) && jacketSuits(id, t)),
   clocks = onPicture || !now.timed() ? [] : jacketClocks.filter(t => jacketSuits(id, t) && !jacketParts(s.text, t));
  // On a picture few of them hold, and those few must not come round too often.
  const from = line
   ? 'lab'
   : shares.pick('letters', {
      art: 1,
      glitch: 1,
      clock: clocks.length ? 1 : 0,
      lab: Math.min(1, lines.length / 60),
      figure: Math.min(1, figures.length / 20)
     });
  if (from === 'clock') {
   const {lead, artDirection, ...rest} = s;
   return {...rest, tech: fresh('clock', clocks, 3), layout: 'original', typography: 'original'};
  }
  const figure = from === 'figure',
   techs = figure ? figures : lines;
  if (['lab', 'figure'].includes(from) && techs.length) {
   const tech = fresh('tech', techs);
   const {lead, artDirection, ...rest} = s;
   next = {...rest, tech};
   if (axes.includes('layout'))
    next.layout = figure || id === 'initial'
     ? stacked ? 'editorial-block' : 'original'
     : fresh(
        'layout',
        jacketSettingsFor(s.text, tech).filter(
         v => (id !== 'veil' || !jacketVeilFades.has(v)) && !(line && jacketOrnamentSettings.has(v))
        ),
        4
       );
   if (axes.includes('typography')) next.typography = 'original';
   if (axes.includes('params')) {
    next.a = 35 + Math.floor(Math.random() * 40);
    next.b = 40 + Math.floor(Math.random() * 40);
    next.seed = 1 + Math.floor(Math.random() * 999);
   }
   return next;
  }
  const made = ArtDirection.activeProfiles.filter(p => p.compositions && (p.id === 'glitch') === (from === 'glitch'));
  let fit = null;
  for (let i = 0; i < 96; i++) {
   const p = made[Math.floor(Math.random() * made.length)];
   next = ArtDirection.generate(s, registry, p.id, {axes});
   if (!shines(next.tech) || !jacketSuits(id, next.tech) || !jacketReads(s.text, next.tech)) continue;
   // The time of the song has a share of its own.
   if (jacketClocks.includes(next.tech)) continue;
   fit = next;
   if (!seen.tech?.includes(next.tech)) break;
  }
  next = fit || next;
  fresh('tech', [next.tech]);
  delete next.artDirection;
  return next;
 };
 // A white mat around a page with a jacket leaves both too small to be seen. The
 // round of the formats goes on to the next one; a locked format stays.
 const unmatted = s => {
  const all = registry.formats,
   at = all.findIndex(r => r[0] === s.format);
  if (all[at]?.[4] !== 'mat' || !settings.axes.has('format')) return s;
  const whole = [...all.slice(at), ...all.slice(0, at)].filter(r => r[4] !== 'mat').map(r => r[0]),
   shown = (current?.rawState ?? current?.state)?.format;
  const format = settings.mode === 'media' ? whole[0] : other(whole, shown);
  const own =
   settings.axes.has('layout') && registry.formatLayouts.some(r => r[0] === s.layout && r[1] === s.format);
  return {...s, format, ...(own ? {layout: 'format-auto'} : {})};
 };
 // The jacket stood in front of the last two works.
 const tired = () => seen.front?.length > 1 && seen.front.every(Boolean);
 // Which ornament, if any: never the same twice in a row. It is chosen first, and the
 // place and the type after it, for few of them would suit one by chance.
 const adorned = (s, fixed) => {
  if (artMode !== 'free' || !['random', 'curated'].includes(settings.mode)) return null;
  if (!['tech', 'typography', 'layout', 'background'].every(k => settings.axes.has(k))) return null;
  const kinds = Object.keys(jacketOrnaments),
   able = k =>
    k !== seen.ornament &&
    (k !== 'orbit' || !tired()) &&
    (k !== 'turn' || jacketTurns(s.text)) &&
    (!fixed || (jacketOrnamentPlans[k] ? jacketOrnamentPlans[k].includes(fixed) : fixed !== 'cross' && !jacketWindows.has(fixed)));
  const own = shares.pick('ornament', ['none', ...kinds.filter(able)]);
  return own !== 'none' ? {kind: own, tech: +fresh(own, Object.keys(jacketOrnaments[own].techs), 1)} : null;
 };
 // Nothing of the page is held by the user.
 const unbound = () =>
  artMode === 'free' &&
  ['random', 'curated'].includes(settings.mode) &&
  ['tech', 'typography', 'layout', 'background'].every(k => settings.axes.has(k));
 // The title printed with the jacket: large, and in no other setting.
 const printable = s => unbound() && [...jacketPrints].some(t => jacketReads(s.text, t));
 const printed = s => {
  const techs = [...jacketPrints].filter(t => jacketReads(s.text, t));
  const {lead, artDirection, ...rest} = s,
   own = theaterFontPool().filter(f => !jacketJapanese(s.text) || japaneseFonts.has(f) || localFontName(f)),
   late = seen.tech?.slice(-10) ?? [],
   tech = fresh('print', techs.some(t => !late.includes(t)) ? techs.filter(t => !late.includes(t)) : techs, 6);
  fresh('tech', [tech]);
  return {
   ...rest,
   tech,
   layout: 'original',
   typography: 'original',
   ...(settings.axes.has('font') && own.length ? {font: fresh('font', own, Math.min(5, own.length - 1))} : {})
  };
 };
 // The whole page one drawing of the title: nothing stands beside it.
 const coversOf = (s, page) => [...artCoverTechs].filter(t => (artTypePages.get(t) || 'cover') === page && artCoverSuits(s.text, t, s.subtitle || ''));
 const covered = (s, page) => {
  const techs = coversOf(s, page),
   {lead, artDirection, ...rest} = s,
   tech = techs.length > 1 ? fresh('cover', techs, Math.min(5, techs.length - 1)) : techs[0],
   own = theaterFontPool().filter(f => !jacketJapanese(s.text) || japaneseFonts.has(f) || localFontName(f)),
   next = {...rest, tech, layout: 'original', typography: 'original'};
  fresh('tech', [tech]);
  if (settings.axes.has('font') && own.length) next.font = fresh('font', own, Math.min(5, own.length - 1));
  if (settings.axes.has('params'))
   [next.a, next.b] = [...artCompositions.values()].find(c => c.tech === tech).params.map(([a, b]) => a + Math.floor(Math.random() * (b - a + 1)));
  return next;
 };
 // The title set plain, with the technique about it.
 const lettered = (s, {kind, tech}) => {
  const within = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1)),
   {lead, artDirection, ...rest} = s,
   next = {...rest, tech, layout: 'original', typography: 'original'};
  if (settings.axes.has('params')) [next.a, next.b] = jacketOrnaments[kind].techs[tech].map(within);
  const own = theaterFontPool().filter(f => !jacketJapanese(s.text) || japaneseFonts.has(f) || localFontName(f));
  if (settings.axes.has('font') && own.length) next.font = fresh('font', own, Math.min(5, own.length - 1));
  return next;
 };
 // A work which was made and is not shown leaves no trace in the shares, nor in what
 // must not come twice in a row. What was tried lately still waits its turn.
 let before = null;
 const takeBack = () => {
  if (!before) return;
  shares.back(before.shares);
  seen.ornament = before.ornament;
  seen.front = before.front;
  before = null;
 };
 const prepare = (s, renew = false) => {
  // The type was made larger for the last work only.
  if (renew && s._larger) {
   const {_larger, ...rest} = s;
   s = rest;
  }
  if (renew) before = {shares: shares.keep(), ornament: seen.ornament, front: seen.front};
  // Colours without the picture lie under the letters, as a picture would.
  if (!now.wanted() || albumBackgroundIds.has(now.mode)) {
   const {_albumBg, ...rest} = s;
   return renew && now.wanted() ? composed(rest, 'cross') : rest;
  }
  const kept = jacketLayoutParse(s._albumBg),
   valid = kept
    ? now.mode === 'image-' + kept.id ||
      (['random', 'image'].includes(now.mode) && jacketFits(kept.id, now.side, now.ratio))
    : now.mode === 'random' && (albumBackgroundIds.has(s._albumBg) || (s._albumBg === 'cover' && artCoverTechs.has(s.tech)));
  if (!renew && valid) return kept ? unmatted(s) : s;
  const draw = list => list[Math.floor(Math.random() * list.length)];
  const last = jacketLayoutParse(s._albumBg || current?.state.jacketLayout)?.id,
   fixed = now.placed(now.mode) && now.mode !== 'image',
   free = settings.axes.has('background');
  const about = renew ? adorned(s, fixed && now.mode.slice(6)) : null,
   worn = !!about && jacketOrnaments[about.kind].letters,
   plans = jacketOrnamentPlans[about?.kind] || jacketLayoutIds;
  // The places of each kind of page, for this jacket, this ornament and this technique.
  const places = suits => {
   const all = plans.filter(
     id => jacketFits(id, now.side, now.ratio) && !(about && (id === 'cross' || jacketWindows.has(id))) && (!suits || suits(id))
    ),
    front = tired() ? [] : all.filter(id => !jacketBare.has(id) && !jacketSmall.has(id));
   return {
    front: front.filter(id => !jacketMany.has(id)),
    several: front.filter(id => jacketMany.has(id)),
    small: jacketSmall.has(last) ? [] : all.filter(id => jacketSmall.has(id) && !(about && id === 'veil')),
    backdrop: about || !free ? [] : all.filter(id => id === 'veil'),
    curtain: free && last !== 'curtain' ? all.filter(id => id === 'curtain') : [],
    initial: free && last !== 'initial' && artMode === 'free' && jacketInitialsOf(s.text).length ? all.filter(id => id === 'initial') : [],
    type: all.filter(id => id === 'type')
   };
  };
  const open = places();
  const page = fixed
   ? null
   : shares.pick('page', [
      ...Object.keys(open).filter(k => open[k].length),
      ...(!about && now.mode === 'random' ? ['colours'] : []),
      ...(!about && now.mode === 'random' && renew && unbound() ? musicWholePages.filter(k => coversOf(s, k).length) : []),
      ...(!about && renew && printable(s) ? ['print'] : [])
     ]) || 'type';
  if (page === 'colours') {
   const made = {
    ...(renew ? composed(s, 'cross') : s),
    _albumBg: draw(albumDrawnIds.filter(id => id !== (s._albumBg || current?.state.background)))
   };
   if (renew) {
    shares.count(musicWorkKinds(made));
    seen.front = [];
   }
   return made;
  }
  const whole = s => {
   const made = {...unmatted(s), _albumBg: 'cover'};
   shares.count({...musicWorkKinds(made), ...(fixed ? {page: null} : {})});
   seen.ornament = '';
   seen.front = [];
   return made;
  };
  if (musicWholePages.includes(page)) return whole(covered(s, page));
  const placed = list => list?.length && draw(list.length > 1 ? list.filter(id => id !== last) : list);
  let id = fixed ? now.mode.slice(6) : placed(open[page]) || 'type';
  if (renew && artMode !== 'free') s = directed(s);
  // One Art Direction may bring such a page of its own.
  if (renew && artCoverTechs.has(s.tech) && artMode !== 'free') return whole(s);
  // A work from before the jacket came may not be one for its side.
  if (page === 'print') s = printed(s);
  else if (worn) s = lettered(s, about);
  else if (renew || (!kept && artMode === 'free' && (artCoverTechs.has(s.tech) || !jacketReads(s.text, s.tech)))) s = composed(s, id, !!about || id === 'initial');
  if (renew && !worn && jacketOpens.has(s.tech) && settings.axes.has('params')) {
   const signs = jacketOpened(s.text);
   if (signs.length) s = {...s, a: draw(signs)};
  }
  // Art Direction has already chosen the type. Where it can carry a picture,
  // it often does, or those two plans would hardly ever be seen.
  if (!fixed && artMode !== 'free' && ['front', 'several'].includes(page) && jacketOverTechs.has(s.tech) && Math.random() < over && last !== 'cross' && jacketFits('cross', now.side, now.ratio))
   id = 'cross';
  // A work whose type cannot lie on a picture gets a place of its own.
  if (!fixed && !worn && (!jacketSuits(id, s.tech) || (jacketOverLayouts.has(id) && !shines(s.tech))))
   id = placed(places(id => !jacketOverLayouts.has(id) && jacketSuits(id, s.tech))[page]) || 'type';
  // The background, whatever stands on it. One thing is enough: an ornament does not
  // lie on a picture out of focus as well.
  const drops = jacketDropsOf(id, s.tech),
   sheet =
    page === 'print' || id === 'veil' || jacketWindows.has(id) || !free
     ? null
     : shares.pick('paper', ['plain', 'lit', ...(!about && drops.length ? ['jacket'] : [])]);
  const paper =
   page === 'print'
    ? '~print'
    : id === 'curtain'
     ? '~lines'
    : id === 'veil' || sheet === 'jacket'
      ? '~' + fresh('drop', drops, 2)
      : sheet === 'lit'
        ? '~' + fresh('paper', jacketGroundsOf(id), 3)
        : '';
  const lies = about && (worn || (jacketLines.has(s.tech) && plans.includes(id) && !/full|fade|double/.test(paper)));
  // The number decides, among other things, whether a backdrop has the picture too.
  let seed = Math.floor(Math.random() * 1000);
  const presence = page === 'small' ? 'small' : 'none';
  for (let i = 0; i < 40 && id === 'veil' && !fixed && jacketPresence(id, seed) !== presence; i++)
   seed = Math.floor(Math.random() * 1000);
  const made = {
   ...unmatted(s),
   _albumBg: id + '.' + seed + paper + (lies ? '~' + about.kind + '.' + about.tech + (jacketOrnaments[about.kind].letters ? '' : '.n') : '')
  };
  if (renew) {
   seen.ornament = lies ? about.kind : '';
   seen.front = [...(seen.front ?? []), jacketPresence(id, seed) === 'front'].slice(-2);
   const kinds = musicWorkKinds(made);
   shares.count(fixed ? {...kinds, page: null} : kinds);
  }
  return made;
 };
 return {prepare, takeBack};
}
