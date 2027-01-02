'use strict';
// How often each kind of work comes up while a song plays. Every number is a share of
// all works, in percent, as it will be seen: write 12 and it is about 12 of 100. What
// Theater throws away before it is shown does not count.
// One line of each table takes what the others leave. `npm run sheet -- --shares`
// shows what was asked for beside what comes up.
const musicShares = {
 // The page: how far the jacket itself comes forward.
 page: {
  front: 15, // one jacket, the first thing seen
  several: 8, // the same, several times
  small: 7, // small, beside the type
  backdrop: 12, // no square: the jacket out of focus, as the background
  print: 10, // no square: the title printed with the jacket
  curtain: 7, // no square: straight lines in its hues, from edge to edge
  initial: 5, // no square: one large sign of the title, the picture in it
  colours: 5, // no square: its colours alone, as a soft background
  cover: 8, // no square: the whole page one drawing of the title, in its colours
  names: 4, // title and artist in one size, face to face
  trimmed: 4, // the title larger than the page
  pillar: 4, // the title from the top of the page to its foot
  still: 3, // a small title on one colour
  type: 'rest' // no square: type on paper in a colour of the jacket
 },
 // The paper of the pages which are not made of the jacket already.
 paper: {
  lit: 19, // light, shadow and folds
  jacket: 5, // the jacket out of focus, behind itself
  plain: 'rest'
 },
 // The title once more in another technique. The first three set the letters themselves.
 ornament: {wrap: 7, mirror: 6, turn: 4, field: 6, orbit: 3, crest: 5, none: 'rest'},
 // Where the technique comes from, if the title is not printed, beside
 // a large sign of its own, a page drawn whole, or in such an ornament.
 letters: {
  lab: 14, // a line from the whole Lab; the other three ornaments need one
  figure: 7, // a figure from the Lab
  glitch: 6,
  clock: 1, // the time of the song
  art: 'rest' // a composition of the Art Directions
 }
};
const musicWholePages = ['cover', 'names', 'trimmed', 'pillar', 'still'];
const musicMadePages = ['backdrop', 'print', 'curtain', 'initial', 'colours', ...musicWholePages];
const musicLetterOrnaments = ['wrap', 'mirror', 'turn'];
// The same with the rest worked out. What one table has settled is not for the next.
function musicShareGoals(shares = musicShares) {
 const sum = list => list.reduce((n, v) => n + (+v || 0), 0),
  {page, ornament} = shares,
  settled = {
   page: 0,
   paper: sum(musicMadePages.map(k => page[k])),
   ornament: 0,
   letters: sum([page.print, page.initial, ...musicWholePages.map(k => page[k]), ...musicLetterOrnaments.map(k => ornament[k])])
  };
 return Object.fromEntries(
  Object.entries(shares).map(([name, table]) => {
   const rest = 100 - settled[name] - sum(Object.values(table));
   return [name, Object.fromEntries(Object.entries(table).map(([k, v]) => [k, v === 'rest' ? rest : v]))];
  })
 );
}
// What a work is, in the words of the tables; a table which was settled has no answer.
function musicWorkKinds(s) {
 const place = jacketLayoutParse(s._albumBg || s.jacketLayout),
  ornament = place?.ornament?.kind || 'none',
  presence = place && jacketPresence(place.id, place.seed),
  page = artCoverTechs.has(s.tech)
   ? artTypePages.get(s.tech) || 'cover'
   : !place
   ? 'colours'
   : place.paper === 'print'
     ? 'print'
     : presence === 'none'
       ? {veil: 'backdrop', curtain: 'curtain', initial: 'initial'}[place.id] || 'type'
       : presence === 'small'
         ? 'small'
         : jacketMany.has(place.id) ? 'several' : 'front';
 const {glitches, figures, lines} = (musicWorkKinds.techs ??= {
  glitches: new Set(ArtDirection.byId.get('glitch').compositions.map(v => v.tech ?? artCompositions.get(v).tech)),
  figures: new Set([...jacketOpenFigures, ...jacketFigureTechs]),
  lines: new Set([...jacketOpenClose, ...jacketOpenReach, ...jacketCloseTechs, ...jacketReachTechs, ...jacketLines])
 });
 return {
  page,
  paper: musicMadePages.includes(page)
   ? null
   : /^drop-/.test(place?.paper) ? 'jacket' : place.paper ? 'lit' : 'plain',
  ornament,
  letters:
   ['print', 'initial', ...musicWholePages].includes(page) || musicLetterOrnaments.includes(ornament)
    ? null
    : jacketClocks.includes(s.tech)
      ? 'clock'
      : glitches.has(s.tech)
        ? 'glitch'
        : figures.has(s.tech) ? 'figure' : lines.has(s.tech) ? 'lab' : 'art'
 };
}
// Draws one of those which are possible now. What has come up less often than it
// should is likelier, so the shares hold whatever the conditions leave out. Only the
// last works count, or a kind which a long title shut out would come in a row later.
function musicShareDraw(goals = musicShareGoals()) {
 const ahead = 8, fade = 0.985;
 let past = {};
 return {
  // able: the kinds possible now, and how freely: {lab: 1, art: .5}, or a list.
  pick(name, able) {
   const list = Array.isArray(able) ? able.map(k => [k, 1]) : Object.entries(able),
    {all = 0, ...had} = past[name] ?? {},
    odds = list.map(([k, free]) => {
     const goal = goals[name][k] / 100;
     return free * Math.max(goal * 0.5, goal * (all + ahead) - (had[k] || 0));
    });
   let at = Math.random() * odds.reduce((a, b) => a + b, 0);
   return list[Math.max(0, odds.findIndex(v => (at -= v) < 0))]?.[0];
  },
  count(kinds) {
   for (const [name, kind] of Object.entries(kinds)) {
    const had = (past[name] ??= {all: 0});
    for (const k in had) had[k] *= fade;
    had.all++;
    if (kind) had[kind] = (had[kind] || 0) + 1;
   }
  },
  // What was counted so far, to go back to when the next one is not shown.
  keep: () => structuredClone(past),
  back: kept => (past = kept)
 };
}
