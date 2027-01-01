const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const library = pathToFileURL(path.resolve(__dirname, '../../docs/art-direction/index.html')).href;
const timeline = new URL('timeline.html', library).href;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1280, height: 840 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', req => { if (/^https?:/.test(req.url())) errors.push(req.url()); });
    const count = selector => page.locator(selector).count();
    const click = selector => page.locator(selector).first().click();
    const fits = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto(library);
    await click('header .timeline');
    await page.waitForURL(timeline);
    await fits();
    assert.equal(await count('.rbtn'), 15);
    assert.equal(await count('.diamond'), 46);
    assert.equal(await count('#grid .tile'), 1497);
    assert.equal(await page.locator('.node').evaluateAll(nodes =>
      nodes.reduce((total, node) => total + Number(node.dataset.n), 0)), 1497);
    await click('[data-ev="0"]');
    assert.match(await page.textContent('#content'), /Kool Herc/);
    await page.keyboard.press('ArrowRight');
    assert.match(await page.textContent('#dt'), /1979/);
    await page.keyboard.press('Escape');
    await click('[data-z="2"]');
    const points = await page.locator('.fpoint').evaluateAll(nodes =>
      nodes.map(n => [n.dataset.mv, n.querySelector('img').getAttribute('src')]).sort());
    const catalog = await page.evaluate(() => filmDirections.flatMap(d => d.works.map((w, i) =>
      [i ? d.id + '.' + (i + 1) : String(d.id), 'images/' + w.frames[0].file])).sort());
    assert.equal(points.length, 1497);
    assert.deepEqual(points.filter(([key]) => !key.startsWith('JP')), catalog);
    const japan = await page.evaluate(() => japanFilms.map(f => [f.uid, 'images/jp/' + f.uid + (Number(f.uid.slice(2)) > 200 ? '.svg' : '.webp')]).sort());
    assert.equal(japan.length, 700);
    assert.deepEqual(points.filter(([key]) => key.startsWith('JP')), japan);
    const videoIds = await page.evaluate(() => items.map(w =>
      w.video.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/)?.[1] || w.video));
    assert.equal(new Set(videoIds).size, 1497, 'A video was added twice');
    await click('[data-z="0"]');
    await click('.node[data-n="2"]');
    assert.equal(await count('#content .tile'), 2);
    await click('#content [data-open]');
    await click('#next');
    assert.match(await page.textContent('#pages'), /2 \/ 2/);
    await click('#close');
    await page.goto(timeline + '#319-818');
    await page.waitForFunction(() => document.querySelectorAll('#grid .tile').length === 500);
    assert.equal(await page.inputValue('#collection'), 'new');
    await page.selectOption('#collection', 'old');
    assert.equal(await count('#grid .tile'), 297);
    await click('#clear');
    await page.selectOption('#region', 'JP');
    await page.selectOption('#decade', '2020');
    assert.equal(await count('.rbtn'), 10);
    assert.equal(await count('#grid [data-open="325"]'), 1);
    await click('#japanAll');
    assert.equal(new URL(page.url()).hash, '#japan');
    assert.equal(await count('#grid .tile'), 715);
    assert.equal(await count('.diamond'), 6);
    assert.equal(await page.locator('.node').evaluateAll(nodes =>
      nodes.reduce((total, node) => total + Number(node.dataset.n), 0)), 715);
    await click('[data-r="JPC"]');
    assert.equal(await count('.rbtn'), 1);
    assert.equal(await count('#grid [data-open="JP089"]'), 1);
    await click('[data-r="JPC"]');
    await click('#japanOnly');
    assert.equal(new URL(page.url()).hash, '#japan-100');
    assert.equal(await count('#grid .tile'), 100);
    await click('[data-z="2"]');
    assert.equal(await count('.fpoint'), 100);
    const scanFilms = () => page.evaluate(async () => {
      const films = visible.slice(), years = [], ids = [], sources = [], pictures = [];
      for (const w of films) {
        openMovie(w, films);
        const pic = document.querySelector('#panel .hero img');
        await pic.decode();
        if (!pic.naturalWidth || !w.proof || !w.idea || !w.title || !w.area || !w.place ||
            document.querySelector('#panel .library-link') ||
            document.querySelector('#panel .hero h3').textContent !== w.work ||
            !document.querySelector('#panel .hero a[href="' + w.video + '"]') ||
            !document.querySelector('#panel .hero a[href="' + w.imageSource + '"]') ||
            /undefined|null/.test(document.querySelector('#panel').innerText)) {
          throw Error('Invalid MV ' + w.uid);
        }
        ids.push(w.uid);
        years.push(w.year);
        pictures.push(pic.src);
        sources.push(w.video);
      }
      return { ids: ids.sort(), years, pictures, sources };
    });
    const scan = await scanFilms();
    assert.deepEqual(scan.ids, Array.from({length: 100}, (_, i) => 'JP' + String(i + 1).padStart(3, '0')));
    assert.equal(new Set(scan.pictures).size, 100);
    assert.equal(new Set(scan.sources).size, 100);
    assert.equal(Math.min(...scan.years), 1993);
    assert.equal(Math.max(...scan.years), 2026);
    await click('#close');
    await click('#japanNew');
    assert.equal(new URL(page.url()).hash, '#japan-101-200');
    assert.equal(await page.inputValue('#collection'), 'jp2');
    assert.equal(await count('#grid .tile'), 100);
    await click('[data-z="2"]');
    assert.equal(await count('.fpoint'), 100);
    const second = await scanFilms();
    assert.deepEqual(second.ids, Array.from({ length: 100 }, (_, i) => 'JP' + (i + 101)));
    assert.equal(new Set([...scan.pictures, ...second.pictures]).size, 200);
    assert.equal(new Set([...scan.sources, ...second.sources]).size, 200);
    assert.equal(Math.min(...second.years), 1984);
    assert.equal(Math.max(...second.years), 2026);
    await click('#close');
    await click('[data-r="JPH"]');
    assert.equal(new URL(page.url()).hash, '#japan-101-200-JPH');
    assert.equal(await count('#grid [data-open="JP189"]'), 1);
    await page.reload();
    assert.equal(await count('.rbtn'), 1);
    assert.equal(await count('#grid [data-open="JP188"]'), 1);
    await click('[data-mode="history"]');
    assert.equal(await count('#grid .entry'), 6);
    await click('#world');
    assert.equal(await count('#grid .tile'), 1497);
    await page.goto('about:blank');
    await page.goto(timeline + '#japan-100');
    assert.equal(await count('#grid .tile'), 100);
    await page.fill('#q', 'JP089');
    await page.waitForFunction(() => document.querySelectorAll('#grid .tile').length === 1);
    await click('#grid [data-open="JP089"]');
    await click('#panel [data-fav]');
    await click('#close');
    await click('[data-mode="stars"]');
    assert.equal(await count('#grid .tile'), 1);
    const [download] = await Promise.all([page.waitForEvent('download'), click('#data')]);
    const [film] = JSON.parse(require('node:fs').readFileSync(await download.path(), 'utf8'));
    assert.equal(film.uid, 'JP089');
    assert.equal(film.library, '');
    assert.equal(film.timeline, timeline + '#JP089');
    await page.goto('about:blank');
    await page.goto(timeline + '#JP089');
    assert.equal(await page.textContent('#panel .hero h3'), 'チーム友達（東海 Remix）');
    await click('#close');
    await page.waitForSelector('#stage .located');
    await click('#world');
    await click('#jpGo');
    assert.equal(await count('#grid .tile'), 500);
    assert.equal(new URL(page.url()).hash, '#japan-201-700');
    assert.equal(await page.inputValue('#collection'), 'jp3');
    await click('[data-z="2"]');
    assert.equal(await count('.fpoint'), 500);
    const third = await scanFilms();
    assert.deepEqual(third.ids, Array.from({length: 500}, (_, i) => 'JP' + (i + 201)));
    assert.equal(new Set([...scan.pictures, ...second.pictures, ...third.pictures]).size, 700);
    assert.equal(new Set([...scan.sources, ...second.sources, ...third.sources]).size, 700);
    assert.equal(Math.min(...third.years), 1995);
    assert.equal(Math.max(...third.years), 2026);
    await click('#close');
    await click('[data-r="JPC"]');
    assert.equal(new URL(page.url()).hash, '#japan-201-700-JPC');
    assert.equal(await count('#grid .tile'), 41);
    await page.reload();
    assert.equal(await count('#grid .tile'), 41);
    await click('#japan500');
    const [thirdDownload] = await Promise.all([page.waitForEvent('download'), click('#data')]);
    const records = JSON.parse(require('node:fs').readFileSync(await thirdDownload.path(), 'utf8'));
    assert.equal(records.length, 500);
    assert(records.every(w => w.year_basis && w.publisher && w.source_title));
    await page.goto(timeline + '#JP700');
    assert.equal(await page.locator('#panel .hero img').evaluate(img => img.decode().then(() => img.naturalWidth > 0)), true);
    await click('#close');
    await page.setViewportSize({ width: 320, height: 760 });
    await fits();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(timeline + '#JP200');
    assert.equal(await page.textContent('#panel .hero h3'), 'So Far');
    await click('#close');
    await page.selectOption('#region', '');
    assert.equal(await page.inputValue('#collection'), '');
    assert.equal(await count('#grid .tile'), 1497);
    await page.selectOption('#collection', 'jp2');
    assert.equal(await page.inputValue('#region'), 'JP');
    assert.equal(await count('#grid .tile'), 100);
    await fits();
    await click('#japanAll');
    await fits();
    await click('#world');
    await fits();
    for (const [route, key] of [['71/2','71.2'], ['325/1','325'], ['818/1','818']]) {
      await page.goto(library + '#' + route);
      const work = '#work-' + route.split('/')[1];
      const title = await page.textContent(work + ' h2');
      await click(work + ' .chronology');
      await page.waitForURL(timeline + '#' + key);
      await page.waitForSelector('#panel[open]');
      assert.equal(await page.textContent('#content .hero h3'), title);
      await page.locator('#content .hero img').evaluate(img => img.decode());
      await fits();
      await click('.library-link');
      await page.waitForURL(library + '#' + route);
      assert.equal(await page.textContent(work + ' h2'), title);
    }
    await page.goto(timeline + '#325');
    assert.equal(await count('.comp[data-open="132"]'), 1);
    await click('#close');
    assert.equal(await count('#stage .located'), 1);
    await fits();
    assert.deepEqual(errors, []);
    console.log('film timeline: 15 branches, 46 milestones, all 1497 plots including 715 Japan films in 10 areas, filters and mobile round trips passed');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
