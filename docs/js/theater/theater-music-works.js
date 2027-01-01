'use strict';
// Which works come up while a song plays: whether its jacket is shown, in which plan
// and on which ground, and with which technique, setting, face and format. This is the
// place to change what is seen too often or too seldom. What may go together is told in
// jacket-layouts.js; the colours come from theater-music-visuals.js.
// `now` is how things stand in theater-music.js: the choice in the panel (mode), the
// size and shape of the jacket (side, ratio), whether it is a pale one, and whether the song tells its time.
function theaterMusicWorks(now) {
 // A page is two choices: how far the jacket comes forward, and the background. Where
 // the jacket stands as a picture the paper is mostly plain, so that it is the only
 // photograph there; as a backdrop it mostly goes without the picture.
 // `npm run sheet -- --shares` counts them.
 const often = {
  colours: 0.06, // its colours alone
  front: 0.36, // of the others, the jacket as the first thing seen, never three times in a row
  small: 0.16, // the jacket small beside the type, never twice in a row; all the rest go without the picture
  many: 0.25, // of those in front, the jacket several times
  veil: 0.5, // of those small or without the picture, a background made of the jacket
  print: 0.7, // of those with nothing but type, the title printed with the jacket
  drop: 0.15, // the same behind a jacket in front
  ground: 0.35, // of the sheets left, those on lit or folded paper; the others are plain
  over: 0.35, // with an Art Direction whose type can lie on the picture, that it does
  glitch: 0.08, // a work of Glitch; no other draw brings one
  clock: 0.03, // where the song tells its time, a work which shows it: once in a while
  lab: 0.35, // a technique from the whole Lab, not from the Art Directions
  figure: 0.35, // of those, a figure in place of a line
  // The title once more as an ornament, of all works with a jacket. Beside the letters:
  wrap: 0.07,
  mirror: 0.06,
  turn: 0.04,
  // and on the page:
  field: 0.07,
  orbit: 0.03,
  crest: 0.05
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
  const glitch = !line && Math.random() < often.glitch;
  if (!glitch && !line && !jacketOverLayouts.has(id) && now.timed() && Math.random() < often.clock) {
   const {lead, artDirection, ...rest} = s;
   return {...rest, tech: fresh('clock', jacketClocks.filter(t => jacketSuits(id, t) && !jacketParts(s.text, t)), 3), layout: 'original', typography: 'original'};
  }
  // Half of the works come from the rest of the Lab, in a setting of their own.
  // On a picture few of them hold, and those few must not come round too often.
  const figure = !line && !jacketOverLayouts.has(id) && Math.random() < often.figure,
   techs = jacketTechsFor(s.text, figure).filter(t => shines(t) && jacketSuits(id, t) && (!line || jacketLines.has(t)));
  if (techs.length && !glitch && (line || Math.random() < Math.min(often.lab, techs.length / 60))) {
   const tech = fresh('tech', techs);
   const {lead, artDirection, ...rest} = s;
   next = {...rest, tech};
   if (axes.includes('layout'))
    next.layout = figure
     ? 'original'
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
    (!fixed || (jacketOrnamentPlans[k] ? jacketOrnamentPlans[k].includes(fixed) : fixed !== 'cross'));
  let at = Math.random();
  const kind = kinds.find(k => (at -= often[k]) < 0),
   own = able(kind) ? kind : kind && kinds.find(able);
  return own ? {kind: own, tech: +fresh(own, Object.keys(jacketOrnaments[own].techs), 1)} : null;
 };
 // The title printed with the jacket: large, and in no other setting.
 const printed = s => {
  const techs = [...jacketPrints].filter(t => jacketReads(s.text, t));
  if (artMode !== 'free' || !techs.length || !['random', 'curated'].includes(settings.mode)) return null;
  if (!['tech', 'typography', 'layout', 'background'].every(k => settings.axes.has(k))) return null;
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
  const about = renew ? adorned(s, fixed && now.mode.slice(6)) : null,
   worn = !!about && jacketOrnaments[about.kind].letters,
   plans = jacketOrnamentPlans[about?.kind] || jacketLayoutIds;
  // First how far the jacket comes forward, then the plan which does that.
  const free = settings.axes.has('background');
  let share = Math.random();
  const presence =
    about?.kind === 'orbit' || ((share -= often.front) < 0 && !tired())
     ? 'front'
     : share >= 0 && share < often.small && !jacketSmall.has(last)
       ? 'small'
       : 'none';
  const places = suits => {
   const all = plans.filter(
     id => jacketFits(id, now.side, now.ratio) && !(about && id === 'cross') && (!suits || suits(id))
    ),
    front = all.filter(id => !jacketBare.has(id) && !jacketSmall.has(id)),
    many = Math.random() < often.many,
    left =
     presence === 'front'
      ? front.filter(id => jacketMany.has(id) === many)
      : all.filter(id => (presence === 'small' ? jacketSmall : jacketBare).has(id));
   if (presence !== 'front' && left.length > 1)
    return free && !about && Math.random() < often.veil ? 'veil' : left.find(id => id !== 'veil');
   return (
    draw(left.filter(id => id !== last)) ||
    draw(presence === 'front' ? front.filter(id => id !== last) : left) ||
    draw(presence === 'front' && front.length ? front : all)
   );
  };
  let id = fixed ? now.mode.slice(6) : places() || 'type';
  if (renew && artMode !== 'free') s = directed(s);
  const print = renew && id === 'type' && !about && !fixed && Math.random() < often.print ? printed(s) : null;
  // A work from before the jacket came may not be one for its side.
  if (print) s = print;
  else if (worn) s = lettered(s, about);
  else if (renew || (!kept && artMode === 'free' && !jacketReads(s.text, s.tech))) s = composed(s, id, !!about);
  if (renew && !worn && jacketOpens.has(s.tech) && settings.axes.has('params')) {
   const signs = jacketOpened(s.text);
   if (signs.length) s = {...s, a: draw(signs)};
  }
  // Art Direction has already chosen the type. Where it can carry a picture,
  // it often does, or those two plans would hardly ever be seen.
  if (!fixed && artMode !== 'free' && presence === 'front' && jacketOverTechs.has(s.tech) && Math.random() < often.over && last !== 'cross' && jacketFits('cross', now.side, now.ratio))
   id = 'cross';
  // A work whose type cannot lie on a picture gets a place of its own.
  if (!fixed && !worn && (!jacketSuits(id, s.tech) || (jacketOverLayouts.has(id) && !shines(s.tech))))
   id = places(id => !jacketOverLayouts.has(id) && jacketSuits(id, s.tech)) || 'type';
  // The background, whatever stands on it. Most sheets stay plain, and one thing
  // is enough: an ornament does not lie on a picture out of focus as well.
  const drops = jacketDropsOf(id, s.tech);
  const paper = print
   ? '~print'
   : id === 'veil' || (free && !about && drops.length && Math.random() < often.drop)
    ? '~' + fresh('drop', drops, 4)
    : free && Math.random() < often.ground
      ? '~' + fresh('paper', jacketGroundsOf(id), 3)
      : '';
  const lies = about && (worn || (jacketLines.has(s.tech) && plans.includes(id) && !/full|fade|double/.test(paper)));
  // The number decides, among other things, whether a backdrop has the picture too.
  let seed = Math.floor(Math.random() * 1000);
  for (let i = 0; i < 40 && id === 'veil' && !fixed && jacketPresence(id, seed) !== presence; i++)
   seed = Math.floor(Math.random() * 1000);
  if (renew) {
   seen.ornament = lies ? about.kind : '';
   seen.front = [...(seen.front ?? []), jacketPresence(id, seed) === 'front'].slice(-2);
  }
  return {...unmatted(s), _albumBg: id + '.' + seed + paper + (lies ? '~' + about.kind + '.' + about.tech : '')};
 };
 return {prepare};
}
