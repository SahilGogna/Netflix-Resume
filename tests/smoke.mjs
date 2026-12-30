import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFile } from 'node:fs/promises';
import { launch } from '../scripts/browser.mjs';

const browser = await launch();
const faults = [];
const file = (name) => pathToFileURL(resolve('dist', name + '.html')).href;
const scroll = (page, selector, offset = 0) =>
  page.evaluate(
    ([sel, amount]) => {
      let node = document.querySelector(sel);
      if (!node) throw new Error('Missing ' + sel);
      let y = amount;
      while (node) {
        y += node.offsetTop;
        node = node.offsetParent;
      }
      window.scrollTo(0, y);
    },
    [selector, offset],
  );
const closed = (page) => page.locator('[aria-modal="true"]').waitFor({ state: 'detached' });
const home = (page) => page.locator('[data-home]').waitFor();
const checkOrder = async (page, order) => {
  const sections = await page.locator('main > section[id]').evaluateAll((nodes) => nodes.map((n) => n.id));
  assert.deepEqual(sections, ['top', ...order.split(' '), 'contact']);
  assert.equal(await page.locator('[data-episode]').count(), 7);
};
const recruiter = 'story moments skills originals about journey picks';

async function tab(width, height, touch = false, reduced = false) {
  const page = await browser.newPage({
    offline: true,
    viewport: { width, height },
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
    acceptDownloads: true,
  });
  page.setDefaultTimeout(8500);
  page.on('pageerror', (e) => faults.push(e.message.slice(0, 250)));
  page.on('request', (r) => {
    if (/^https?:/.test(r.url())) faults.push(r.url().slice(0, 140));
  });
  return page;
}

async function checkPdf(page, person) {
  await page.locator('#top button').filter({ hasText: 'View Resume' }).click();
  const modal = page.getByRole('dialog', { name: 'Resume', exact: true });
  await modal.waitFor();
  await page.waitForFunction(() => document.querySelector('[data-home]').inert);
  const link = modal.getByRole('link', { name: /Download/ });
  const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
  const filename = person === 'sahil' ? 'Sahil_Gogna_Resume.pdf' : 'Sushmita_Dasari_Resume.pdf';
  assert.equal(download.suggestedFilename(), filename);
  const actual = await readFile(await download.path());
  const source = await readFile('src/assets/' + person + '/' + filename);
  assert(actual.equals(source), 'PDF differs from the source');
  if (page.viewportSize().width > 767) {
    assert.match(await modal.locator('iframe').getAttribute('src'), /^blob:.*#view=FitH/);
  } else {
    assert(await modal.locator('article').isVisible());
    assert(await modal.locator('[data-lenis-prevent]').evaluate((node) => node.scrollHeight > node.clientHeight));
  }
  await modal.getByRole('button', { name: 'Close resume' }).click();
  await closed(page);
  await page.waitForFunction(() => !document.querySelector('[data-home]').inert);
}

async function checkPortrait(page, selector) {
  const portrait = await page
    .locator(selector)
    .first()
    .evaluate(async (img) => {
      await img.decode();
      const style = getComputedStyle(img);
      return {
        size: [img.naturalWidth, img.naturalHeight],
        masked: style.maskImage.includes('url('),
        ratio: img.clientWidth / img.clientHeight,
      };
    });
  assert.deepEqual(portrait.size, [4000, 6000], selector + ' should use the Sony original');
  assert(portrait.masked, selector + ' should use the silhouette');
  assert(Math.abs(portrait.ratio - 1) < 0.02, selector + ' should preserve the square framing');
}

async function desktop() {
  const page = await tab(1440, 900);
  await page.goto(file('index'));
  await page.waitForSelector('[data-play]:enabled');
  await checkPortrait(page, '.title-portrait');
  await page.locator('[data-play]').click();
  await checkPortrait(page, '.avatar-portrait');
  await page.locator('[data-profile="recruiter"]').click();
  await home(page);
  await page.waitForTimeout(1700);
  await checkOrder(page, recruiter);
  assert.equal(await page.locator('#top h1').innerText(), 'SAHIL');
  await checkPortrait(page, '.hero-portrait');
  assert(
    await page.evaluate(() =>
      ['400 96px "Bebas Neue"', '600 18px Inter', 'italic 32px "Instrument Serif"'].every((face) =>
        document.fonts.check(face),
      ),
    ),
  );
  await checkPdf(page, 'sahil');
  console.log('✓ Sahil intro, recruiter order, all fonts and byte-identical PDF');
  await page.locator('#top button').filter({ hasText: 'Play Intro' }).click();
  await checkPortrait(page, '.intro-portrait');
  await page.getByRole('button', { name: 'Pause' }).waitFor();
  await page.keyboard.press('Space');
  await page.getByRole('dialog').getByRole('button', { name: 'Resume', exact: true }).waitFor();
  await page.keyboard.press('ArrowRight');
  await page.getByRole('heading', { name: 'Montréal' }).waitFor();
  await page.keyboard.press('Escape');
  await closed(page);
  await scroll(page, '[aria-labelledby="continue-title"]', -170);
  await page.waitForTimeout(740);
  const rail = page.locator('[aria-labelledby="continue-title"] .rail');
  await page.locator('[data-episode="moments"]').hover();
  await page.locator('[aria-labelledby="continue-title"] [aria-label="Scroll right"]').click();
  await page.waitForFunction(() => document.querySelector('[aria-labelledby="continue-title"] .rail').scrollLeft > 100);
  await page.waitForTimeout(670);
  assert((await rail.evaluate((n) => n.scrollLeft)) > 200);
  await page.locator('[aria-labelledby="continue-title"] [aria-label="Scroll left"]').click();
  await page.waitForTimeout(800);
  await page.locator('[data-episode="skills"]').click();
  await page.waitForFunction(() => Math.abs(document.querySelector('#skills').getBoundingClientRect().top) < 110);
  await page.waitForTimeout(760);
  await page.locator('[data-skill="backend"]').click();
  await page.getByText('MCP', { exact: true }).last().waitFor();
  assert.equal(await page.locator('[data-skill="backend"]').getAttribute('aria-selected'), 'true');
  console.log('✓ Highlight playback, pause, navigation, episode shelf and skill tabs');
  await scroll(page, '#originals');
  await page.waitForTimeout(1200);
  await page.mouse.move(252, 454);
  await page.mouse.wheel(0, 720);
  await page.waitForFunction(() => document.querySelector('[data-track]').getBoundingClientRect().left < -460);
  const pinTop = await page.locator('.originals-pin').evaluate((el) => el.getBoundingClientRect().top);
  assert(Math.abs(pinTop) < 3, 'Project section did not pin. Top was ' + pinTop);
  await page.locator('[aria-label="Open ORU Community"]').click();
  const project = page.getByRole('dialog', { name: 'ORU Community' });
  await project.waitFor();
  await project.getByRole('button', { name: /RBC Assist/ }).click();
  await page.getByRole('dialog', { name: 'RBC Assist' }).waitFor();
  await page.keyboard.press('Escape');
  await closed(page);
  console.log('✓ Pinned project movement, project detail and switching projects');
  await scroll(page, '#about');
  await checkPortrait(page, '.about-portrait');
  console.log('✓ The HD photo and its silhouette load in all five locations');
  await scroll(page, '#journey');
  await page.locator('[aria-label="Seasons"] button').nth(1).click();
  await page.getByRole('button', { name: 'Play The Classroom' }).click();
  await page
    .getByRole('dialog', { name: 'Journey episodes' })
    .getByRole('heading', { name: 'The Classroom' })
    .waitFor();
  await page.keyboard.press('Escape');
  await closed(page);
  await scroll(page, '#contact');
  await page.getByRole('button', { name: /WATCH AGAIN/ }).click();
  await page.waitForFunction(() => window.scrollY < 5);
  for (const [id, order] of [
    ['creative', 'journey picks originals moments about skills story'],
    ['developer', 'originals skills journey moments about picks story'],
    ['main', 'about journey originals picks skills moments story'],
    ['recruiter', recruiter],
  ]) {
    await page.locator('[data-switcher]').click();
    await page.locator('[data-switch="' + id + '"]').click();
    await page.locator('[data-switcher][aria-expanded=false]').waitFor();
    await checkOrder(page, order);
  }
  assert.equal(await page.locator('#picks .rail > div').count(), 10);
  await scroll(page, '#contact');
  await page.getByRole('button', { name: /REPLAY OPENING/ }).click();
  await page.locator('.opening').waitFor();
  await page.keyboard.press('Enter');
  await page.locator('[data-profile="recruiter"]').waitFor();
  await page.close();
  console.log('✓ Episodes, four profiles, ten picks, watch again and replay');
}

async function reel() {
  const page = await tab(1512, 945);
  await page.goto(file('Reel'));
  await page.waitForSelector('[data-play]:enabled');
  await page.mouse.wheel(0, 270);
  await page.locator('.profiles').waitFor();
  await page.waitForTimeout(850);
  await page.mouse.wheel(0, 240);
  await home(page);
  await page.waitForTimeout(1700);
  await checkOrder(page, recruiter);
  assert.equal(await page.locator('#top h1').innerText(), 'SUSHMITA');
  assert.equal(await page.locator('#moments article').count(), 5);
  assert.equal(await page.locator('#moments .rail a').count(), 16);
  assert.equal(await page.locator('#originals article').count(), 3);
  assert.equal(await page.locator('#skills [role=tab]').count(), 7);
  await checkPdf(page, 'original');
  await page.close();
  console.log('✓ Scroll-only entry, original layout, credentials and original PDF');
}

async function mobile() {
  const page = await tab(390, 844, true);
  await page.goto(file('index'));
  const cdp = await page.context().newCDPSession(page);
  const swipe = async () => {
    await page.waitForTimeout(900);
    for (const [type, y] of [
      ['touchStart', 600],
      ['touchMove', 440],
      ['touchEnd', 0],
    ]) {
      await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: y ? [{ x: 150, y }] : [] });
    }
  };
  await swipe();
  await page.locator('.profiles').waitFor();
  await swipe();
  await home(page);
  await page.waitForTimeout(1800);
  await checkPortrait(page, '.hero-portrait');
  await checkOrder(page, recruiter);
  await checkPdf(page, 'sahil');
  await page.getByRole('button', { name: 'Open menu' }).tap();
  await page.locator('nav:visible button').filter({ hasText: 'Resume' }).tap();
  await page.waitForFunction(() => Math.abs(document.querySelector('#story').getBoundingClientRect().top) < 115);
  await page.waitForTimeout(700);
  await page.getByRole('button', { name: /Read the full story/ }).tap();
  assert.equal(await page.getByRole('button', { name: /Read the full story/ }).count(), 0);
  await scroll(page, '#skills');
  await page.locator('#skills [aria-expanded]').first().tap();
  assert.equal(await page.locator('#skills [aria-expanded]').first().getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('#originals .rail').count(), 1);
  assert.equal(await page.locator('.custom-pointer').count(), 0);
  await page.close();
  console.log('✓ Touch entry, phone PDF, navigation, expanded sheet, tap targets and swipe rail');
}

async function sizes() {
  for (const name of ['Reel', 'index']) {
    const page = await tab(320, 568, false, true);
    await page.goto(file(name));
    await page.locator('[data-play]:enabled').waitFor({ timeout: 2000 });
    await page.getByRole('button', { name: /Skip intro/i }).click();
    await page.locator('[data-profile="recruiter"]').click();
    await home(page);
    await page.waitForTimeout(1200);
    for (const [width, height] of [
      [320, 568],
      [375, 667],
      [844, 390],
      [768, 1024],
      [1024, 768],
      [1280, 720],
      [1920, 1080],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(180);
      const details = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        nav: document.querySelector('.site-nav').scrollWidth,
        backdrop: document.querySelectorAll('img').length,
        cardCollisions: [...document.querySelectorAll('.project-card')]
          .filter(
            (card) =>
              card.lastElementChild.getBoundingClientRect().top < card.children[1].getBoundingClientRect().bottom - 10,
          )
          .map((c) => c.ariaLabel),
      }));
      assert(
        details.width <= width + 1 && details.nav <= width + 1,
        name + ' width ' + width + ': ' + JSON.stringify(details),
      );
      assert.equal(
        details.cardCollisions.length,
        0,
        name + ' at ' + width + '×' + height + ': ' + JSON.stringify(details.cardCollisions),
      );
      assert.equal(details.backdrop, 2);
    }
    assert.equal(await page.locator('.custom-pointer').count(), 0);
    await page.close();
  }
  console.log('✓ Both layouts across seven viewport sizes with reduced motion');
}

async function tour() {
  const page = await tab(1440, 900);
  const root = pathToFileURL(resolve('index.html')).href;
  await page.goto(root + '#recruiter', { waitUntil: 'commit' });
  await home(page);
  assert.equal(page.url(), file('index') + '#recruiter');
  await checkOrder(page, recruiter);
  await page.keyboard.press('t');
  await page.locator('html[data-touring]').waitFor({ state: 'attached' });
  await page.locator('.opening').waitFor();
  await page.mouse.wheel(0, 1);
  await page.locator('html[data-touring]').waitFor({ state: 'detached' });
  assert.equal(await page.locator('.tour-pointer').count(), 0);
  await page.goto(file('Watch-Sahil'), { waitUntil: 'commit' });
  await page.locator('html[data-touring]').waitFor({ state: 'attached' });
  assert.equal(page.url(), file('index') + '#tour');
  await page.keyboard.press('Escape');
  await page.locator('html[data-touring]').waitFor({ state: 'detached' });
  await page.goto(file('Watch-Reel'), { waitUntil: 'commit' });
  await page.locator('html[data-touring]').waitFor({ state: 'attached' });
  assert.equal(page.url(), file('Reel') + '#tour');
  await page.locator('[data-switcher][aria-label*="Recruiter"]').waitFor();
  await page.waitForFunction(() => scrollY > window.innerHeight);
  await page.waitForFunction(
    () => document.querySelector('#skills [data-skill="databases"]')?.getAttribute('aria-selected') === 'true',
  );
  await page.waitForFunction(() => document.querySelector('#contact').getBoundingClientRect().top < 100);
  await page.locator('[data-switcher][aria-label*="Creative"]').waitFor();
  await page.locator('html[data-touring]').waitFor({ state: 'detached' });
  assert.equal(await page.evaluate(() => window.scrollY), 0);
  await checkOrder(page, 'journey picks originals moments about skills story');
  await page.close();
  console.log('✓ Finder launcher, tour shortcut, interruption and complete timed journey to Creative');
}

try {
  const tasks = { desktop, reel, mobile, sizes, tour };
  const results = await Promise.allSettled(
    (process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(tasks)).map((key) => tasks[key]()),
  );
  for (const r of results) if (r.status === 'rejected') console.error(r.reason);
  assert.deepEqual(faults, [], 'Browser errors or unexpected external requests: ' + JSON.stringify(faults));
  assert(
    results.every((r) => r.status === 'fulfilled'),
    'See failed scenarios above.',
  );
  console.log('All scenarios passed in ' + browser.version() + ', offline.');
} finally {
  await browser.close();
}
