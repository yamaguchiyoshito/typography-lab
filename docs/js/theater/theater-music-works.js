'use strict';
// Which works come up while a song plays: whether its jacket is shown, in which plan
// and on which ground, and with which technique, setting, face and format. This is the
// place to change what is seen too often or too seldom. What may go together is told in
// jacket-layouts.js; the colours come from theater-music-visuals.js.
// `now` is how things stand in theater-music.js: the choice in the panel (mode), the
// size and shape of the jacket (side, ratio), whether it is a pale one, and whether the song tells its time.
function theaterMusicWorks(now) {
 // A page is two choices: the background, and how the jacket stands on it. Half of
 // the works have a background made of the jacket, most of the others calm
 // paper, and a few its colours alone. `npm run sheet -- --shares` counts them.
 const often = {
  colours: 0.06, // its colours alone
  alone: 0.26, // of the others, type alone on the background, the jacket small or not at all
  drop: 0.5, // of those with a jacket, a background made of it
  ground: 0.9, // of the sheets with a jacket, those which are not plain
  over: 0.35, // with an Art Direction whose type can lie on the picture, that it does
  glitch: 0.08, // a work of Glitch; no other draw brings one
  clock: 0.12, // where the song tells its time, a work which shows it
  lab: 0.5, // a technique from the whole Lab, not from the Art Directions
  figure: 0.35 // of those, a figure in place of a line
 };
 const seen = {};
 // Without an Art Direction any technique can come up, most of them made for an
 // empty page. Beside a picture, a composition of one direction leads instead:
 // the locked axes stay, the colours follow from the jacket.
 // What came up lately waits its turn.
 const fresh = (kind, list, span = 36) => {
  const past = (seen[kind] ??= []),
   left = list.filter(v => !past.includes(v)),
   one = (left.length ? left : list)[Math.floor(Math.random() * (left.length || list.length))];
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
   !jacketLeftOut.has(tech) &&
   (artMode === 'random' ? shines(tech) && jacketReads(s.text, tech) : !jacketParts(s.text, tech));
  let next = s;
  for (let i = 0; i < 24 && !good(next.tech); i++) next = directionGenerate(s, [...settings.axes]);
  return good(next.tech) ? next : s;
 };
 // The work is chosen first, and then whether a display face goes with it.
 const composed = (s, id) => {
  const made = arranged(s, id);
  if (
   made === s ||
   localFontName(made.font) ||
   !['font', 'layout', 'typography'].every(k => settings.axes.has(k))
  )
   return made;
  const font = displayFontFor(made.tech, made.text, made.subtitle, jacketOverLayouts.has(id));
  return font ? {...made, font} : made;
 };
 const arranged = (s, id) => {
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
  const glitch = Math.random() < often.glitch;
  if (!glitch && !jacketOverLayouts.has(id) && now.timed() && Math.random() < often.clock) {
   const {lead, artDirection, ...rest} = s;
   return {...rest, tech: fresh('clock', jacketClocks.filter(t => jacketSuits(id, t) && !jacketParts(s.text, t)), 1), layout: 'original', typography: 'original'};
  }
  // Half of the works come from the rest of the Lab, in a setting of their own.
  // On a picture few of them hold, and those few must not come round too often.
  const figure = !jacketOverLayouts.has(id) && Math.random() < often.figure,
   techs = jacketTechsFor(s.text, figure).filter(t => shines(t) && jacketSuits(id, t));
  if (!glitch && Math.random() < Math.min(often.lab, techs.length / 60)) {
   const tech = fresh('tech', techs);
   const {lead, artDirection, ...rest} = s;
   next = {...rest, tech};
   if (axes.includes('layout'))
    next.layout = figure
     ? 'original'
     : fresh(
        'layout',
        jacketSettingsFor(s.text, tech).filter(v => id !== 'veil' || !jacketVeilFades.has(v)),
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
  const made = ArtDirection.activeProfiles.filter(p => p.compositions && (p.id === 'glitch') === glitch);
  let fit = null;
  for (let i = 0; i < 96; i++) {
   const p = made[Math.floor(Math.random() * made.length)];
   next = ArtDirection.generate(s, registry, p.id, {axes});
   if (!shines(next.tech) || !jacketSuits(id, next.tech) || !jacketReads(s.text, next.tech)) continue;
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
 const prepare = (s, renew = false) => {
  // Colours without the picture lie under the letters, as a picture would.
  if (!now.wanted() || albumBackgroundIds.has(now.mode)) {
   const {_albumBg, ...rest} = s;
   return renew && now.wanted() ? composed(rest, 'cross') : rest;
  }
  const kept = jacketLayoutParse(s._albumBg),
   valid = kept
    ? now.mode === 'image-' + kept.id ||
      (['random', 'image'].includes(now.mode) && jacketFits(kept.id, now.side, now.ratio))
    : now.mode === 'random' && albumBackgroundIds.has(s._albumBg);
  if (!renew && valid) return kept ? unmatted(s) : s;
  const draw = list => list[Math.floor(Math.random() * list.length)];
  if (now.mode === 'random' && Math.random() < often.colours)
   return {
    ...(renew ? composed(s, 'cross') : s),
    _albumBg: draw(albumDrawnIds.filter(id => id !== (s._albumBg || current?.state.background)))
   };
  const last = jacketLayoutParse(s._albumBg || current?.state.jacketLayout)?.id,
   fixed = now.placed(now.mode) && now.mode !== 'image';
  const alone = !fixed && Math.random() < often.alone;
  let id = fixed
   ? now.mode.slice(6)
   : alone
     ? 'veil'
     : draw(
        jacketLayoutIds.filter(id => id !== last && id !== 'veil' && jacketFits(id, now.side, now.ratio))
       );
  if (renew && artMode !== 'free') s = directed(s);
  // A work from before the jacket came may not be one for its side.
  if (renew || (!kept && artMode === 'free' && !jacketReads(s.text, s.tech))) s = composed(s, id);
  if (renew && jacketOpens.has(s.tech) && settings.axes.has('params')) {
   const signs = jacketOpened(s.text);
   if (signs.length) s = {...s, a: draw(signs)};
  }
  // Art Direction has already chosen the type. Where it can carry a picture,
  // it often does, or those two plans would hardly ever be seen.
  if (!fixed && artMode !== 'free' && !alone && jacketOverTechs.has(s.tech) && Math.random() < often.over)
   id = last !== 'cross' && jacketFits('cross', now.side, now.ratio) ? 'cross' : 'veil';
  // A work whose type cannot lie on a picture gets a place of its own.
  if (!fixed && (!jacketSuits(id, s.tech) || (jacketOverLayouts.has(id) && !shines(s.tech))))
   id = draw(
    jacketLayoutIds.filter(
     id =>
      id !== last &&
      !jacketOverLayouts.has(id) &&
      jacketSuits(id, s.tech) &&
      jacketFits(id, now.side, now.ratio)
    )
   );
  // The background, whatever stands on it. Some sheets stay plain.
  const drops = jacketDropsOf(id, s.tech),
   free = settings.axes.has('background');
  const paper =
   id === 'veil' || (free && drops.length && Math.random() < often.drop)
    ? '~' + fresh('drop', drops, 2)
    : free && Math.random() < often.ground
      ? '~' + fresh('paper', jacketGroundsOf(id), 3)
      : '';
  return {...unmatted(s), _albumBg: id + '.' + Math.floor(Math.random() * 1000) + paper};
 };
 return {prepare};
}
