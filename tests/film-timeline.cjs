const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const library = pathToFileURL(path.resolve(__dirname, '../docs/art-direction/index.html')).href;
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
    assert.equal(await count('.diamond'), 42);
    assert.equal(await count('#grid .tile'), 797);
    assert.equal(await page.locator('.node').evaluateAll(nodes =>
      nodes.reduce((total, node) => total + Number(node.dataset.n), 0)), 797);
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
    assert.equal(points.length, 797);
    assert.deepEqual(points, catalog);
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
    assert.equal(await count('.rbtn'), 1);
    assert.equal(await count('#grid [data-open="325"]'), 1);
    await page.setViewportSize({ width: 390, height: 844 });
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
    console.log('film timeline: 15 branches, 42 milestones, all 797 plots, filters and mobile round trips passed');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
